const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, UInt32, Coord, SkillId, Id } = require('../../data-types')

class CastSkillAnimation extends Packet {

    constructor(skillId, targetId) {
        super()
        this.skillId = skillId
        this.targetId = targetId
    }

    static newCastSkillAnimation(skillId, targetId) {
        return new this(skillId, targetId)
    }
    
    updateDataStore(dataStore) {
        //this.playerClass = dataStore.myPlayer.Class
        //this.useSkillsGameFunction = dataStore.kalClient.settings.useSkillsGameFunction
    }

    getPacketHeader() {
        return Headers.CAST_SKILL_ANIMATION
    }

    getPacketData() {
        const dataElements = [this.skillId.data]
        //if (this.useSkillsGameFunction) dataElements.push(this.playerClass.data)
        if (this.targetId) dataElements.push(this.targetId.data)
        return Buffer.concat(dataElements)
    }
}

module.exports = CastSkillAnimation