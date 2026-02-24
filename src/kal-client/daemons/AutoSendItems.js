const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const Utils = require('../use-cases/Utils')

module.exports = class AutoSendItems extends Daemon {

    isActive() {
        return this.kalClient.settings.autoSendItems
    }

    onTimeTick() {
        if (!this.isActive()) return

        const { settings, dataStore, usecases } = this.kalClient
        const { myPlayer, inventoryItems } = dataStore
        
        if (!myPlayer || inventoryItems.size < settings.inventoryCapacity) return
        
        if(settings.sendItemsMailBoxPlayerName == undefined) return
        if(settings.sendItemsMailBoxPlayerName.length == 0) return
        usecases.SendItemsToMailBox(settings.sendItemsMailBoxPlayerName)
    }
}