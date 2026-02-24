const Daemon = require('./Daemon')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class SaveStatueValueChanger extends Daemon {

    isActive() {
        return true
    }

    onSendPacketReaction(packet) {
        if (packet instanceof SendPackets.SaveStatue) {
            const gui = this.kalClient.settings.gui
            gui.teleportStatueNpcIdEntry.text = packet.npcId.value
        }
    }
}