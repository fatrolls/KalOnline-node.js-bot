const Daemon = require('./Daemon')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class AutoBeheading extends Daemon {

    isActive() {
        return this.kalClient.settings.autoBeheading
    }

   onTimeTick() {
        if (!this.isActive()) return

        const { dataStore, settings, socket, usecases } = this.kalClient
        const { myPlayer, mobs } = dataStore
	    
        usecases.BeheadMobsAroundMe()
    }
    
    onSendPacketReaction(packet) {
        if (!this.isActive()) return
        
        if (packet instanceof SendPackets.PlayerMove)
            if (!this.kalClient.settings.beheadOnlyTarget) this.kalClient.usecases.BeheadMobsAroundMe()
    }

    onRecvPacketReaction(packet) {
        if (!this.isActive()) return

        if ((packet instanceof RecvPackets.MobKneelingPacket && !this.kalClient.settings.beheadOnlyTarget) ||
            packet instanceof RecvPackets.TargetDiedPacket) {

            const target = this.kalClient.dataStore.getMob(packet.mobId)
            if (!target)
                return

            //Behead all monsters in area.
            this.kalClient.dataStore.addMobBehead(packet.mobId)
        }
    }
}