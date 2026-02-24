const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const Point = require('../data-static/Point')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const Utils = require('../use-cases/Utils')

module.exports = class PickUpDrop extends Daemon {

    isActive() {
        return this.kalClient.settings.pickUpDrop
    }

    onTimeTick() {
        if (!this.isActive() && !this.kalClient.settings.moveToDropsAround) return
        const { dataStore, settings, socket, usecases } = this.kalClient
        const { myPlayer, drops } = dataStore
        if (!myPlayer || myPlayer.isKneeling) return

        const position = usecases.GetMyPosition()
        this.didMovingPickup = false
        
        drops.forEach(drop => {
            //cooldown -HighGamer
	    if(!dataStore.getDrop(drop) || !drop)
	        return
	    
            drop.dontUseZCoordinate = false
            if(!drop.Z && myPlayer.SavedZ.value > 0) 
                drop.Z = myPlayer.SavedZ //Quickfix by HighGamer
            else if(!drop.Z && myPlayer.Z.value > 0)
                drop.Z = myPlayer.Z //Quickfix by HighGamer
            else if(!drop.Z)
                drop.dontUseZCoordinate = true //fix -HighGamer
            
            const distance = Utils.DistanceBetween2D(myPlayer, drop)
            
            if (!myPlayer.isKneeling && distance < settings.maxPickRange) {
            	SendPackets.PickUpDrop.drop(drop).send(socket, dataStore)
            } else if (!myPlayer.isKneeling && settings.moveToDropsAround && distance > settings.maxPickRange && distance < settings.maxMoveToDropsRange) {
                if(settings.useAutoUnderground)
                    usecases.GoToTarget(drop, 1) //1, so players don't see me when I PickUp drops
                else
                    usecases.GoToTarget(drop) //1, so players don't see me when I PickUp drops
                SendPackets.PickUpDrop.drop(drop).send(socket, dataStore)
                this.didMovingPickup = true
            }
        })
        
        if(settings.moveToDropsAround && this.didMovingPickup)
            usecases.GoToTarget(position) //Now, players can see me after I picked up the drops.
    }

    onSendPacketReaction(packet) {
        if (!this.isActive()) return
        if (packet instanceof SendPackets.PlayerMove) {
            this.kalClient.usecases.PickDropsAroundMe()
        }
    }

    onRecvPacketReaction(packet) {
        if (!this.isActive()) return
        if (packet instanceof RecvPackets.DropAppearPacket) {
            this.kalClient.usecases.PickUpDrop(new Drop(packet.dropId, packet.dropX, packet.dropY))
        }
    }
}