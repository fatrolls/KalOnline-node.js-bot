const Daemon = require('./Daemon')
const SendPackets = require('../kal-client/send-packets/packets')
const RecvPackets = require('../kal-client/recv-packets/packets')

const GM_NAME_PREFIX = "[GM]"
const GM_2_NAME = "GM"
const GM_3_NAME = "<A>"
const GM_4_NAME = "<GM>"
const GM_5_NAME = "<SP>"
const GM_6_NAME = "<GS>"

module.exports = class TeleportWhenGmAppears extends Daemon {

    isActive() {
        return this.serverSettings.teleportWhenGmAppears
    }

    onRecvPacketReaction(kalClient, packet) {
        if (!this.isActive()) return
        const {dataStore} = kalClient
        const gui = kalClient.settings.gui

        if (packet instanceof RecvPackets.PlayerAppearPacket) {        
            if (packet.playerName &&
                (packet.playerName.value.startsWith(GM_NAME_PREFIX) ||
                packet.playerName.value.includes(GM_2_NAME) ||
                packet.playerName.value.includes(GM_3_NAME) ||
                packet.playerName.value.includes(GM_4_NAME) ||
                packet.playerName.value.includes(GM_5_NAME) ||
                packet.playerName.value.includes(GM_6_NAME))) {
                console.log("Seen a GM or Admin, turned off Hack! Name: " + packet.playerName.value)
                this.usecases.turnOffAllHacks()
                this.usecases.teleportOrMoveAllToAnyTown()
            }
        }
    }

    onTimeTick() {
    }
}