const SendPackets = require('../send-packets/packets')
const Utils = require('./Utils')
const SkillTypes = require('../data-static/skills/SkillTypes')
const CommonSkills = require('../data-static/skills/CommonSkills')
const KnightSkills = require('../data-static/skills/KnightSkills')
const MageSkills = require('../data-static/skills/MageSkills')
const ArcherSkills = require('../data-static/skills/ArcherSkills')
const ThiefSkills = require('../data-static/skills/ThiefSkills')
const ShamanSkills = require('../data-static/skills/ShamanSkills')
const SwordTricksterSkills = require('../data-static/skills/SwordTricksterSkills')
const { SkillId, PlayerClass } = require('../data-types')

module.exports = class SkillCaster {

    constructor(socket, dataStore, settings, usecases) {
        this.canUseSkill = true
        this.socket = socket
        this.dataStore = dataStore
        this.settings = settings
        this.usecases = usecases
        this.castSkill = this.castSkill.bind(this)
        this.isSkillOnCooldown = this.isSkillOnCooldown.bind(this)
        this.playerHasSkill = this.playerHasSkill.bind(this)

        CommonSkills.forEach((skillStaticData, skillName) => {
            this[skillName] = (target, enable) => {
                if (this.dataStore.myPlayer) this.castSkill(skillStaticData, skillName, target)
            }
        })

        const classesSkills = [
            { playerClass: PlayerClass.Knight(), skills: KnightSkills },
            { playerClass: PlayerClass.Mage(), skills: MageSkills },
            { playerClass: PlayerClass.Archer(), skills: ArcherSkills },
            { playerClass: PlayerClass.Thief(), skills: ThiefSkills },
            { playerClass: PlayerClass.Shaman(), skills: ShamanSkills },
            { playerClass: PlayerClass.SwordTrickster(), skills: SwordTricksterSkills },
        ]

        classesSkills.forEach(({ playerClass, skills }) => {
            skills.forEach((skillStaticData, skillName) => {
                this[skillName] = (target, enable) => {
                    if (!this.playerHasSkill(skillStaticData.skillId)) return
                    if (this.dataStore.myPlayer && this.dataStore.myPlayer.Class.value === playerClass.value)
                        return this.castSkill(skillStaticData, skillName, target, enable)
                }
            })
        })
    }

    castSkill(skillStaticData, skillName, target, enable) {
        const { skillType, isBuff, needSkillAnimation, needCoords, needZCoord, needItem } = skillStaticData
        let { skillId } = skillStaticData
        const { usecases, dataStore, settings } = this
        const { myPlayer } = dataStore
	
        if (this.isSkillOnCooldown(skillId)) return
        //Don't use any skills while a skill animation is set.. wait for that skill to finish.
        if (!this.canUseSkill) return
	this.newSkillAnimationCooldown = settings.skillAnimationCooldownDelay
        if (skillType === SkillTypes.ACTIVE_USE) {
            switch (skillName) {
                case "Beheading":
                    if (!target || target.Id.value === 0 || !target.isKneeling) return
                    if (Utils.DistanceBetween2D(myPlayer, target) > this.settings.maxBeheadingRange) return
                    SendPackets.CastSkill.activeUse(skillId, target.Id, false).send(this.socket, this.dataStore)
                    return
                case "SpeedUp":
                    this.newSkillAnimationCooldown = 2500
                    break
                default:
        	    if (target && target.Id.value !== 0 && target.isKneeling) return
            }
        }
        
        //Little anti-ban don't use skills if your Mana is less then 25%.. because it will send skill packets when you can't really use skills.
        if(settings.noSkillsLowMana) {
            const myPlayerManaPercentage = dataStore.myCharacterInfo.getManaPercentage()
            if(myPlayerManaPercentage < 25) {
                //Can't use skill use normal attack instead.
                if((target && target.Id.value !== 0) || !settings.noNormalAttack)
                    usecases.NormalAttack(target)
                    return
            }
        }
        
        //This is for skills like Powerful Widening Wound which does 3 different skills, Widening Wound does 3 different skills as well, Upward Slash does 2 different skills.
        skillId = this.getNextMultiSkill(skillName, skillId)

        switch (skillType) {
            case SkillTypes.ACTIVE_ONCE:
            	if(!needSkillAnimation) {
            	    if(isBuff && target && target.Id.value !== 0) {
                        SendPackets.CastSkill.activeUse(skillId, target.Id, isBuff).send(this.socket, this.dataStore)
            	    } else if(isBuff) {
                        SendPackets.CastSkill.chantOnce(skillId, isBuff).send(this.socket, this.dataStore)
                    } else if (needCoords) {
                        SendPackets.CastSkill.activeOnceCoords(skillId, myPlayer.X, myPlayer.Y).send(this.socket, this.dataStore)
                    } else if(needCoords && needZCoord) {
                        SendPackets.CastSkill.activeOnceCoordsZ(skillId, myPlayer.X, myPlayer.Y, myPlayer.Z).send(this.socket, this.dataStore)
                    } else if(target && target.Id.value !== 0) {
                        SendPackets.CastSkill.activeUse(skillId, target.Id, false).send(this.socket, this.dataStore)
                    }
                    return
            	} else if(needSkillAnimation) {
                    if(!this.canUseSkill) {
                        return
                    } else {
	                //If you are about to use a skill animation, then reset Multi-skills for less likely to get banned.
	                //We are lucky all the MultiSkills so far don't use skill animation so we can reset it without a problem.
                        this.dataStore.resetMultiSkill()
                        this.canUseSkill = false
                        SendPackets.CastSkillAnimation.newCastSkillAnimation(skillId, myPlayer.Id).send(this.socket, this.dataStore)
                        setTimeout(() => {
                            //If a player has moved, don't cast skill after sending skill animation it's not possible to do this in game.
                            if(this.dataStore.myPlayer.hasMoved) {
                                //Can't use skill use normal attack instead.
                            	if((target && target.Id.value !== 0) || !settings.noNormalAttack)
                            	    usecases.NormalAttack(target)
                            	this.dataStore.myPlayer.hasMoved = false
                            	this.canUseSkill = true
                            	return
                            }
                            
                            if(isBuff && target && target.Id.value !== 0) {
                                SendPackets.CastSkill.activeUse(skillId, target.Id, isBuff).send(this.socket, this.dataStore)
                            } else if(isBuff) {
                                SendPackets.CastSkill.chantOnce(skillId, isBuff).send(this.socket, this.dataStore)
                            } else if (needCoords) {
                                SendPackets.CastSkill.activeOnceCoords(skillId, myPlayer.X, myPlayer.Y).send(this.socket, this.dataStore)
                            } else if(needCoords && needZCoord) {
                                SendPackets.CastSkill.activeOnceCoordsZ(skillId, myPlayer.X, myPlayer.Y, myPlayer.Z).send(this.socket, this.dataStore)
                            } else if(target && target.Id.value !== 0) {
                                SendPackets.CastSkill.activeUse(skillId, target.Id, false).send(this.socket, this.dataStore)
                            }
                            this.canUseSkill = true
                        }, this.newSkillAnimationCooldown)
                    }
                }
                break
            case SkillTypes.ACTIVE_USE:
                //Ignore ACTIVE_USE's if target is empty I guess?
        	if(!target || target.Id.value === 0)
	            return
            	if(!needSkillAnimation) {
            	    if(isBuff && target && target.Id.value !== 0) {
                        SendPackets.CastSkill.activeUse(skillId, target.Id, isBuff).send(this.socket, this.dataStore)
            	    } else if(isBuff) {
                        SendPackets.CastSkill.chantOnce(skillId, isBuff).send(this.socket, this.dataStore)
                    } else {
                        SendPackets.CastSkill.activeUse(skillId, target.Id, false).send(this.socket, this.dataStore)
                    }
                    return
            	} else if(needSkillAnimation) {
                    if(!this.canUseSkill) {
	                return
	            } else {
	                //If you are about to use a skill animation, then reset Multi-skills for less likely to get banned.
	                //We are lucky all the MultiSkills so far don't use skill animation so we can reset it without a problem.
                        this.dataStore.resetMultiSkill()
                        this.canUseSkill = false
                        SendPackets.CastSkillAnimation.newCastSkillAnimation(skillId, target.Id).send(this.socket, this.dataStore)
                        setTimeout(() => {
                            //If a player has moved, don't cast skill after sending skill animation it's not possible to do this in game.
                            if(this.dataStore.myPlayer.hasMoved) {
                                //Can't use skill use normal attack instead.
                            	if(target || target.Id.value !== 0 || !settings.noNormalAttack)
                            	    usecases.NormalAttack(target)
                            	this.dataStore.myPlayer.hasMoved = false
                            	this.canUseSkill = true
                            	return
                            }
                            //const isTargetPlayer = this.dataStore.getPlayer(target.Id)
                            const isTargetMonster = this.dataStore.getMob(target.Id)
                            //if (isTargetPlayer) //Players use cast option 0 with skill animations.
                            //    SendPackets.CastSkill.activeUse(skillId, target.Id, true).send(this.socket, this.dataStore)
                            /*else */
                            if (isTargetMonster) { //Monsters use cast option 1 with skill animations.
                                SendPackets.CastSkill.activeUse(skillId, target.Id, false).send(this.socket, this.dataStore)
                    	    } else if(isBuff && target && target.Id.value !== 0) {
                        	SendPackets.CastSkill.activeUse(skillId, target.Id, isBuff).send(this.socket, this.dataStore)
                            } else if(isBuff) {
                        	SendPackets.CastSkill.chantOnce(skillId, isBuff).send(this.socket, this.dataStore)
                            }
                            this.canUseSkill = true
                        }, this.newSkillAnimationCooldown)
	            }
	        }
                break
            case SkillTypes.CHANT_ONCE:
                SendPackets.CastSkill.chantOnce(skillId, enable).send(this.socket, this.dataStore)
                break
            case SkillTypes.NORMAL_ATTACK:
                if(!target || target.Id.value === 0 || settings.noNormalAttack)
	            return
	        SendPackets.CastSkill.normalAttack(target.Id, this.dataStore.myPlayer.Z).send(this.socket, this.dataStore)
                break
        }
        return true
    }

    DefensiveIncantation() {
        const { myPlayer } = this.dataStore
        if (!myPlayer) return
        if (myPlayer.Class.value !== PlayerClass.Mage().value) return
        const skills = [
            MageSkills.get("DefensiveIncantation6"),
            MageSkills.get("DefensiveIncantation5"),
            MageSkills.get("DefensiveIncantation4"),
            MageSkills.get("DefensiveIncantation3"),
            MageSkills.get("DefensiveIncantation2"),
            MageSkills.get("DefensiveIncantation1")
        ]
        const bestSkillStaticData = skills.find(skillStaticData => this.playerHasSkill(skillStaticData.skillId))
        if (!bestSkillStaticData) return
        this.castSkill(bestSkillStaticData)
    }

    isSkillOnCooldown(skillId) {
        return this.dataStore.getSkillCooldown(skillId)
    }
    
    getNextMultiSkill(skillName, skillId) {
        return this.dataStore.getNextMultiSkill(skillName, skillId)
    }

    playerHasSkill(skillId) {
        return this.dataStore.myCharacterInfo.hasSkill(skillId)
    }
}