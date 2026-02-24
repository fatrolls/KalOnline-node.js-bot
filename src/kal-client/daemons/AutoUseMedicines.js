const Daemon = require('./Daemon')
const InventoryItem = require('../data-store/InventoryItem')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class AutoUseMedicines extends Daemon {

    isActive() {
        return this.kalClient.settings.autoUseMedicines
    }

    onTimeTick() {
        if (!this.isActive()) return
        const {usecases} = this.kalClient
        
        usecases.UseItem.useAllMedicines()
    }
}