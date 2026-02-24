const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, Id } = require('../../data-types')

module.exports = class AcceptParty extends Packet {

    constructor(accepted, playerId) {
        super()
        this.accepted = accepted
        this.playerId = playerId
    }

    static fromData(data) {
        const accepted = UInt8.fromData(data.slice(3, 3+1))
        const playerId = Id.fromData(data.slice(4, 4+4))
        return new this(accepted, playerId)
    }

    static accept(playerId) {
        return new this(UInt8.fromValue(1), playerId)
    }

    static playerId(playerId) {
        return new this(UInt8.fromValue(1), playerId)
    }

    updateDataStore(dataStore) {
    }

    getPacketHeader() {
        return Headers.ACCEPT_PARTY
    }

    getPacketData() {
        return Buffer.concat([this.accepted.data, this.playerId.data])
    }
}