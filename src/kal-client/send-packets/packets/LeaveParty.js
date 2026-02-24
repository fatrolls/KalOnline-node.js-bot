const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8 } = require('../../data-types')

class LeaveParty extends Packet {

    static fromData(data) {
        return new this()
    }

    static send(emitter, dataStore) {
        (new this()).send(emitter, dataStore)
    }

    getPacketHeader() {
        return Headers.LEAVE_PARTY
    }

    getPacketData() {
        return new Buffer("")
    }
}

module.exports = LeaveParty