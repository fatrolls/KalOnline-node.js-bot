const { Id } = require('../../data-types')
const { MobKneelingPacket, MobDestroyedPacket } = require('../packets')
const RecvPacket = require('../packets/RecvPacket')

const SimpleStates = {
    KNEELING: 0x08,
    DESTROYED: 0x0a,
    DESTROYED_BY_OTHER: 0x00,
    DESTROYED_AFTER_TIME: 0x09,
    DESTROYED_ALSO: 0x02,
}

class PlayerOrMobStateChangedPacket {

    static create(data) {
        switch (data.length) {
            case 8:
                return this.simpleStateChange(data)
            default:
                return new RecvPacket()
        }
    }

    static simpleStateChange(data) {
        const state = data[7]
        const playerOrMobId = Id.fromData(data.slice(3, 3+4))
        switch (state) {
            case SimpleStates.KNEELING:
                return new MobKneelingPacket(playerOrMobId, true)
            case SimpleStates.DESTROYED:
                return new MobDestroyedPacket(playerOrMobId, true)
            case SimpleStates.DESTROYED_BY_OTHER:
                return new MobDestroyedPacket(playerOrMobId, false)
            case SimpleStates.DESTROYED_AFTER_TIME:
                return new MobDestroyedPacket(playerOrMobId, true)
            case SimpleStates.DESTROYED_ALSO:
                return new MobDestroyedPacket(playerOrMobId, true)
            default:
                console.log(data)
                console.log(playerOrMobId)
                return new RecvPacket()
        }
    }
}

module.exports = PlayerOrMobStateChangedPacket