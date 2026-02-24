const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const Point = require('../data-static/Point')
const SpeedHackValues = require('../data-static/SpeedHackValues')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const Utils = require('../use-cases/Utils')

module.exports = class SpeedHack extends Daemon {

    isActive() {
        return this.kalClient.settings.speedHack
    }

    onActivated() {
        this.kalClient.usecases.ApplySpeedHackValue()
    }

    onDeActivated() {
        const gui = this.kalClient.settings.gui
        gui.speedHackCombobox.setSelected(0)
        this.kalClient.settings.speedHackValue = 0
        this.kalClient.usecases.ApplySpeedHackValue()
    }

    onRecvPacketReaction(packet) {
        if (!this.isActive()) return
        const {usecases, dataStore} = this.kalClient
        const {myPlayer} = dataStore
        if (!myPlayer) return

        if (packet instanceof RecvPackets.SomeoneSpeedChangedPacket ||
            (packet instanceof RecvPackets.PlayerAppearPacket && packet.playerId.value === myPlayer.Id.value)) {
            this.kalClient.usecases.ApplySpeedHackValue()
        }
    }

    onValueChanged() {
        if (!this.isActive()) return

        this.kalClient.usecases.ApplySpeedHackValue()
    }
}