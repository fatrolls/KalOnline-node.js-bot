const Packet = require('./Packet')
const Headers = require('../headers')
const CommonSkills = require('../../data-static/skills/CommonSkills')
const { UInt8, Coord, SkillId, Id } = require('../../data-types')

class NormalAttack extends Packet {

    constructor(option, targetId, coordZ) {
        super()
        this.option = option
        this.targetId = targetId
        this.coordZ = coordZ
    }

    static fromData(data) {
        const option = UInt8.fromData(data.slice(3, 3+1))
        const targetId = Id.fromData(data.slice(4, 4+4))
        const coordZ = Coord.fromData(data.slice(8, 8+4))
        return new this(option, targetId, coordZ)
    }

    updateDataStore(dataStore) {
        const skill = CommonSkills.get("NormalAttack")
        dataStore.setSkillCooldown(skill.skillId)
    }

    getPacketHeader() {
        return Headers.NORMAL_ATTACK
    }

    getPacketData() {
        return Buffer.concat([this.option.data, this.targetId.data, this.coordZ.data])
    }
    
    static Attack(targetId, coordZ) {
        return new this(UInt8.fromValue(1), targetId, coordZ)
    }
}

module.exports = NormalAttack