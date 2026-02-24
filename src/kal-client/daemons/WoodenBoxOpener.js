const Daemon = require('./Daemon')
const Point = require('../data-static/Point')    
const Utils = require('../use-cases/Utils')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const { MoveCoord } = require('../data-types')

module.exports = class WoodenBoxOpener extends Daemon {

    isActive() {
        return this.kalClient.settings.isWoodenBoxOpener
    }

    onActivated() {
        const { usecases, settings, dataStore } = this.kalClient
        const { myPlayer } = dataStore

        this.currentTarget = null
        this.oldClosestMob = null;
        this.foundBox = false
        this.pickUpDrops = false
        
        if (!myPlayer) {
            console.log("myPlayer not found!")
            return
        }
    }
    
    onTimeTick() {
        if (!this.isActive()) return
    	
        const { usecases, settings, dataStore, socket } = this.kalClient
        const { myPlayer } = dataStore
    	
        if(!myPlayer) return
    	
    	if(this.foundBox) return
    	
    	if (!this.currentTarget) this.currentTarget = usecases.GetClosetWoodenBox()
    	if (!this.currentTarget) return

    	//if you dead.. then SingleMobBot not work anymore.
        if((dataStore.myCharacterInfo.healthPoints && dataStore.myCharacterInfo.healthPoints.value <= 0) || 
            myPlayer.isKneeling || myPlayer.isReviving ) {
            this.currentTarget = null
            console.log("player is dead no more botting for now")
            return
        }
        
        usecases.GoToTarget(this.currentTarget)
        if(this.oldClosestMob != this.currentTarget)
            SendPackets.TargetedSomeone.setTarget(this.currentTarget.Id).send(socket, dataStore)
        this.oldClosestMob = this.currentTarget
        SendPackets.OpenWoodenBox.setTarget(this.currentTarget.Id).send(socket, dataStore)
        this.foundBox = true
        this.pickUpDrops = true
    }
    
    onSendPacketReaction(packet) {
    }

    onRecvPacketReaction(packet) {
        const { dataStore, settings, socket, usecases } = this.kalClient
        const { myPlayer, drops } = dataStore
        
        if (packet instanceof RecvPackets.TargetDiedPacket ||
            packet instanceof RecvPackets.MobDestroyedPacket ||
            packet instanceof RecvPackets.MobDisappearPacket) {
            if (this.currentTarget && packet.mobId.value == this.currentTarget.Id.value) {
                this.currentTarget = null
                this.foundBox = false
            }
        } else if (packet instanceof RecvPackets.PlayerTeleportedOrRevivedPacket) {
            this.currentTarget = null
            this.foundBox = false
        } else if (packet instanceof RecvPackets.DropAppearPacket) {
            usecases.PickDropsAroundMe()
            this.pickUpDrops = false
            this.foundBox = false
        }
    }
}