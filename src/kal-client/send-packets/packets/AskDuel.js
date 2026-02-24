const Packet = require('./Packet')
const Headers = require('../headers')
const { Id } = require('../../data-types')

class AskDuel extends Packet {

    constructor(playerId) {
        super()
        this.playerId = playerId
    }

    static fromData(data) {
        const playerId = Id.fromData(data.slice(3, 3+4))
        return new this(playerId)
    }

    static playerId(playerId) {
        return new this(playerId)
    }

    getPacketHeader() {
        return Headers.ASK_DUEL
    }

    getPacketData() {
        return this.playerId.data
    }
}

module.exports = AskDuel