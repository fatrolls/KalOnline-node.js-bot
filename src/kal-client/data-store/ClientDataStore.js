const CharacterInfo = require('./CharacterInfo')
const ItemsStaticData = require('../data-static/items')
const Skills = require('../data-static/skills')
const Utils = require('../use-cases/Utils')
const Point = require('../data-static/Point')
const { Coord, SkillId } = require('../data-types')

class ClientDataStore {

    constructor(kalClient) {
        this.kalClient = kalClient
        this.clearAllData()
    }

    addPlayer(player) {
        if (!this.myPlayer && player.Id.value < 0xFF000000)
            this.myPlayer = player
        else
            this.players.set(player.Id.value, player)
    }

    addMob(mob) {
        this.mobs.set(mob.Id.value, mob)
    }
    
    addMobBehead(mobId) {
        this.mobBeheadCooldowns.set(mobId.value, false)
        setTimeout(() => this.mobBeheadCooldowns.set(mobId.value, true), this.kalClient.settings.beheadingDelay) //300 ms per behead of mob.
    }

    addInventoryItem(item) {
        this.inventoryItems.set(item.Id.value, item)
    }

    addDrop(drop) {
        if(!this.kalClient.settings.pickUpDropNoCooldown) {
            this.dropPickupCooldowns.set(drop.Id.value, false)
            setTimeout(() => this.dropPickupCooldowns.set(drop.Id.value, true), this.kalClient.settings.pickupDropDelay) //100 ms per pickup of drop.
        }
        this.drops.set(drop.Id.value, drop)
    }

    addNpc(npc) {
        this.npcs.set(npc.Id.value, npc)
    }

    setCooldown(skillId, timeInMillis) {
        if (timeInMillis == 0) return

        this.cooldowns.set(skillId.value, true)
        setTimeout(()=>{
            this.cooldowns.set(skillId.value, false)
        }, timeInMillis)
    }

    setSkillCooldown(skillId) {
        if (!this.myPlayer) return
        const skill = Skills.getForClass(this.myPlayer.Class, skillId)
        
        if (!skill) return
        let skillCooldown = skill.cooldownInMillis(this.myPlayer, this.myCharacterInfo)
        
        //Skill cooldown overwrite delay value :D -HighGamer
        if(typeof(this.kalClient.settings.skillCooldownOverwriteDelay) === 'number' && this.kalClient.settings.skillCooldownOverwriteDelay > 0) 
            skillCooldown = this.kalClient.settings.skillCooldownOverwriteDelay

        if (skillCooldown == 0) return
        
        const currentTimeout = this.getSkillCooldown(skillId)
        if (currentTimeout) {
            clearTimeout(currentTimeout)
        }

        const skillTimeout = setTimeout(() => {
            this.skillCooldowns.delete(skillId.value)
        }, skillCooldown)
        this.skillCooldowns.set(skillId.value, skillTimeout)
    }
    
    setItemCooldown(itemIndex) {
        ItemsStaticData.forEach(item => {
            if (item.Index.value === itemIndex.value && item.useCooldown > 0) {
                this.itemCooldowns.set(itemIndex.value, true)
                setTimeout(() => this.itemCooldowns.set(itemIndex.value, false), item.useCooldown)
            }
        })
    }

    removePlayer(playerId) {
        if (this.myPlayer && this.myPlayer.Id.value === playerId.value) {
            console.log("Loaded the hack too late, reload kalonline for better experience.")
            // this.myPlayer = null
        } else {
            this.players.delete(playerId.value)
        }
    }

    removeMob(mobId) {
    	if(mobId) {
            this.mobBeheadCooldowns.delete(mobId.value)
            this.mobs.delete(mobId.value)
        }
    }

    removeInventoryItem(itemId) {
        if(itemId)
            this.inventoryItems.delete(itemId.value)
    }

    removeDrop(dropId) {
        if(dropId) {
    	    this.dropPickupCooldowns.delete(dropId.value)
            this.drops.delete(dropId.value)
        }
    }

    removeNpc(npcId) {
        if(npcId)
            this.npcs.delete(npcId.value)
    }

    removeSkillCooldown(skillId) {
        const currentTimeout = this.getSkillCooldown(skillId)
        if (currentTimeout) {
            clearTimeout(currentTimeout)
            this.skillCooldowns.delete(skillId.value)
        }
    }

    getPlayer(playerId) {
        if (this.myPlayer && this.myPlayer.Id.isEqualTo(playerId))
            return this.myPlayer
        else
            return this.players.get(playerId.value)
    }

    getPlayerByName(playerName) {
        const players = Array.from(this.players.values())
        if (this.myPlayer) players.push(this.myPlayer)
        return players.find(player => player.Name.value === playerName)
    }

    getMob(mobId) {
        return this.mobs.get(mobId.value)
    }
    
    getMobBehead(mob) {
        if(this.mobBeheadCooldowns.get(mob.Id.value))
            return this.mobs.get(mob.Id.value)
        else
            return
    }

    getInventoryItem(itemId) {
        return this.inventoryItems.get(itemId.value)
    }

    getDrop(drop) {
        if(!this.kalClient.settings.pickUpDropNoCooldown && this.dropPickupCooldowns.get(drop.Id.value))
            return this.drops.get(drop.Id.value)
        else if(this.kalClient.settings.pickUpDropNoCooldown)
            return this.drops.get(drop.Id.value)
        else
            return
    }

    getNpc(npcId) {
        return this.npcs.get(npcId.value)
    }
    
    getNearestNpc() {
        const myPlayer = this.myPlayer
        if (!myPlayer) return

        const myPosition = new Point(Coord.fromValue(myPlayer.X.value), Coord.fromValue(myPlayer.Y.value), Coord.fromValue(myPlayer.Z.value))
        if (!myPosition) return

        let minDistance = Number.MAX_SAFE_INTEGER
        let nearestNpc
        this.npcs.forEach(npc => {
            if (Utils.DistanceBetween2D(myPosition, npc) < minDistance) {
                minDistance = Utils.DistanceBetween2D(myPosition, npc)
                nearestNpc = npc
            }
        })
        return nearestNpc
    }
    
    getCooldown(skillId) {
        return this.cooldowns.get(skillId.value)
    }

    getItemCooldown(itemIndex) {
        return this.itemCooldowns.get(itemIndex.value)
    }

    getSkillCooldown(skillId) {
        return this.skillCooldowns.get(skillId.value)
    }
    
    getNextMultiSkill(skillName, skillId) {
        const lastMultiSkillId = this.skillNextMultiSkill.get(skillId.value)
        
        switch (skillName) {
        case "Beheading":
            //Reset all multi-skills if beheading is done.
            this.resetMultiSkill()
            return skillId
        case "UpwardSlash":
            if (!lastMultiSkillId)
                this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(3))
            else if(lastMultiSkillId.value === 3)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(7))
            else if(lastMultiSkillId.value === 7)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(3))
            return this.skillNextMultiSkill.get(skillId.value)
        case "WideningWound":
            if (!lastMultiSkillId)
                this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(3))
            else if(lastMultiSkillId.value === 3)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(7))
            else if(lastMultiSkillId.value === 7)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(13))
            else if(lastMultiSkillId.value === 13)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(3))
            return this.skillNextMultiSkill.get(skillId.value)
        case "PowerfulWideningWound":
            if (!lastMultiSkillId)
                this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(3))
            else if(lastMultiSkillId.value === 3)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(7))
            else if(lastMultiSkillId.value === 7)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(41))
            else if(lastMultiSkillId.value === 41)
                 this.skillNextMultiSkill.set(skillId.value, SkillId.fromValue(3))
            return this.skillNextMultiSkill.get(skillId.value)
        default:
            //Reset all multi-skills if beheading is done.
            this.resetMultiSkill()
            return skillId
        }
        return (!lastMultiSkillId) ? skillId : lastMultiSkillId
    }
    
    resetMultiSkill() {
        //Reset all multi-skills if beheading is done.
        this.skillNextMultiSkill = new Map()
    }
    
    clearAllData() {
        console.log("Clear all player data")
        this.myPlayer = null
        this.myCharacterInfo = CharacterInfo.empty()
        this.inventoryItems = new Map()
        this.cooldowns = new Map()
        this.skillCooldowns = new Map()
        this.itemCooldowns = new Map()
        this.npcs = new Map()
        this.clearLocationData()
    }

    clearLocationData() {
        this.players = new Map()
        this.mobs = new Map()
        this.drops = new Map()
        this.dropPickupCooldowns = new Map()
        this.mobBeheadCooldowns = new Map()
        this.skillNextMultiSkill = new Map()
    }
}

module.exports = ClientDataStore