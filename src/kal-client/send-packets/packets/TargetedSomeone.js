const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, Coord, SkillId, Id } = require('../../data-types')

class TargetedSomeone extends Packet {

    constructor(targetId) {
        super()
        this.targetId = targetId
    }

    static fromData(data) {
        const targetId = Id.fromData(data.slice(3, 3+4))
        return new this(targetId)
    }

    static setTarget(targetId) { 
        return new this(targetId)
    }

    updateDataStore(dataStore) {
    }

    getPacketHeader() {
        return Headers.TARGETED_SOMEONE
    }

    getPacketData() {
        return this.targetId.data
    }
}

module.exports = TargetedSomeone