const Packet = require('./Packet')
const Headers = require('../headers')
const { StringNT, UInt8} = require('../../data-types')

class AskTeacher extends Packet {

    constructor(playerName) {
        super()
        this.playerName = playerName
    }

    static fromData(data) {
        const playerName = StringNT.fromData(data.slice(3))
        return new this(playerName)
    }

    static playerName(playerName) {
        return new this(playerName)
    }

    getPacketHeader() {
        return Headers.ASK_TEACHER
    }

    getPacketData() {
        return Buffer.concat([UInt8.fromValue(0).data,this.playerName.data])
    }
}

module.exports = AskTeacher