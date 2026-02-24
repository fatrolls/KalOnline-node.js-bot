const Packet = require('./Packet')
const Headers = require('../headers')
const { Id } = require('../../data-types')

class AskTrade extends Packet {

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
        return Headers.ASK_TRADE
    }

    getPacketData() {
        return this.playerId.data
    }
}

module.exports = AskTrade