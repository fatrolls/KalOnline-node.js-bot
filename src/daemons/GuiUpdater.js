const Daemon = require('./Daemon')
const SendPackets = require('../kal-client/send-packets/packets')
const RecvPackets = require('../kal-client/recv-packets/packets')

module.exports = class GuiUpdater extends Daemon {

    isActive() {
        return true 
    }

    onRecvPacketReaction(kalClient, packet) {
        const {dataStore} = kalClient
        const {myPlayer} = dataStore
        const gui = kalClient.settings.gui

        if (packet instanceof RecvPackets.PlayerAppearPacket) {
            if (myPlayer && myPlayer.Id.value === packet.playerId.value && packet.playerName.value !== '') {
                gui.tabName = myPlayer.Name.value
                this.serverGui.renderTabs()
            }
        }
    }

    onTimeTick() {
    }
}