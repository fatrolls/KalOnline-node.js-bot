const Packet = require('./Packet')
const NormalAttack = require('./NormalAttack')
const Headers = require('../headers')
const Skills = require('../../data-static/skills')
const { UInt8, SkillId, Id, Coord } = require('../../data-types')
const SkillTypes = require('../../data-static/skills/SkillTypes')

const CastOption = {
    ON: UInt8.fromValue(1),
    OFF: UInt8.fromValue(0)
}

class CastSkill extends Packet {

    constructor(skillId, targetId, castOption, coordX, coordY, coordZ) {
        super()
        this.skillId = skillId
        this.targetId = targetId
        this.castOption = castOption
        this.coordX = coordX
        this.coordY = coordY
        this.coordZ = coordZ
    }

    static fromData(data) {
        const skillId = SkillId.fromData(data.slice(3, 3+1))
        let castOption
        let targetId
        let coordX
        let coordY
        let coordZ
        if (data.length >= 5) castOption = UInt8.fromData(data.slice(4, 4+1))
        if (data.length >= 9) targetId = Id.fromData(data.slice(5, 5+4))
        if (data.length >= 13) coordX = Coord.fromData(data.slice(9, 9+4))
        if (data.length >= 17) coordY = Coord.fromData(data.slice(13, 13+4))
        if (data.length >= 21) coordZ = Coord.fromData(data.slice(17, 17+4))
        return new this(skillId, targetId, castOption, coordX, coordY, coordZ)
    }

    updateDataStore(dataStore) {
        const skillEntry = Array.from(Skills.entries()).find(entry => entry[1].skillIdValue === this.skillId.value)
        if(skillEntry == undefined) return
        
        const skillName = skillEntry[0]
        const skill = skillEntry[1]

        if (skillName === "Beheading") {
            dataStore.removeMob(this.targetId)
            dataStore.resetMultiSkill()
        }
        dataStore.setSkillCooldown(this.skillId)
        if (skill.healValue > 0 && dataStore.myPlayer && this.targetId) {
            if (skill.skillType == SkillTypes.ACTIVE_ONCE || this.targetId.value === dataStore.myPlayer.value)
                dataStore.myCharacterInfo.healBy(skill.healValue)
        }
        
        //this.playerClass = dataStore.myPlayer.Class
        //this.useSkillsGameFunction = dataStore.kalClient.settings.useSkillsGameFunction
    }

    getPacketHeader() {
        return Headers.CAST_SKILL
    }

    getPacketData() {
        const dataElements = [this.skillId.data]
        //Ignore Beheading skill use old packet way for that.
        //if (this.useSkillsGameFunction && this.skillId.value != 1) dataElements.push(this.playerClass.data)
        if (this.castOption) dataElements.push(this.castOption.data)
        if (this.targetId) dataElements.push(this.targetId.data)
        if (this.coordX) dataElements.push(this.coordX.data)
        if (this.coordY) dataElements.push(this.coordY.data)
        if (this.coordZ) dataElements.push(this.coordZ.data)
        return Buffer.concat(dataElements)
    }

    static activeUse(skillId, targetId, isBuff = false) {
    	const castOption = isBuff ? CastOption.OFF : CastOption.ON
        	
        return new this(skillId, targetId, castOption)
    }
    
    static activeOnceCoords(skillId, coordX, coordY) {
        return new this(skillId, null, null, coordX, coordY)
    }

    static activeOnceNoBuff(skillId, targetId = null) {
        const castOption = CastOption.ON
        return new this(skillId, targetId, castOption)
    }
    
    static activeOnceCoordsZ(skillId, coordX, coordY, coordZ) {
        return new this(skillId, null, null, coordX, coordY, coordZ)
    }

    static chantOnce(skillId, enable = true) {
        const castOption = enable ? CastOption.ON : CastOption.OFF
        return new this(skillId, null, null)
    }
    
    static normalAttack(targetId, coordZ) {
        return NormalAttack.Attack(targetId, coordZ)
    }
}

module.exports = CastSkill