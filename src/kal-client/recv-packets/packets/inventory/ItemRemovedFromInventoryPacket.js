const RecvPacket = require('../RecvPacket')
const { ItemAmount, Id } = require('../../../data-types')

class ItemRemovedFromInventoryPacket extends RecvPacket {

    constructor(data) {
        super() 
        this.itemId = Id.fromData(data.slice(3, 3+4))
    }

    updateDataStore(dataStore) {
        dataStore.removeInventoryItem(this.itemId)
    }
}

module.exports = ItemRemovedFromInventoryPacket