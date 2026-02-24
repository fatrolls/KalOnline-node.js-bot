const Daemon = require('./Daemon')
const InventoryItem = require('../data-store/InventoryItem')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class AutoRevive extends Daemon {

    constructor(kalClient) {
        super(kalClient)
        this.kalClient = kalClient
    }

    isActive() {
        return this.kalClient.settings.autoRevive
    }

    async onTimeTick() {
        if (!this.isActive()) return
        const {dataStore} = this.kalClient
        const { myPlayer } = dataStore
        
        if(!myPlayer) return
                
        //if you dead.. then auto revive your character.
        if((dataStore.myCharacterInfo.healthPoints && dataStore.myCharacterInfo.healthPoints.value <= 0) || myPlayer.isKneeling) {
            //Exclusive Daemon so no other scripts will run while this script is running.
            if (this.kalClient.exclusiveDaemon) return
            this.kalClient.exclusiveDaemon = this
            
            myPlayer.isKneeling = false
            this.waitingForTeleport = true
            myPlayer.isReviving = true
            SendPackets.DeadRevive.send(this.kalClient.socket, dataStore)
            await this.waitForTeleport()
            myPlayer.isRevived = true
            myPlayer.isReviving = false
            //Run all other scripts now
            this.kalClient.exclusiveDaemon = null
        }
    }
}