const Packet = require('./Packet')
const Headers = require('../headers')
const { StringNT } = require('../../data-types')

class SendChatMessage extends Packet {

    constructor(message) {
        super()
        this.message = message
        console.log(this)
    }

    static fromData(data) {
        const message = StringNT.fromData(data.slice(3))
        return new this(message)
    }

    static message(messageString) {
        return new this(StringNT.fromValue(messageString))
    }

    getPacketHeader() {
        return Headers.SEND_CHAT_MESSAGE
    }

    getPacketData() {
        return this.message.data
    }
}

module.exports = SendChatMessage