const Daemon = require('./Daemon')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class WindowTitleChanger extends Daemon {

    isActive() {
        return true
    }

    onSendPacketReaction(packet) {
        if (packet instanceof SendPackets.Login) {
            this.kalClient.socket.emit('changewindowtitle', packet.loginId.value)
        }
    }
}