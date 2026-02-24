const RecvPacket = require('../RecvPacket')
const { ItemAmount, Id } = require('../../../data-types')

class PlayerUnequippedItemPacket extends RecvPacket {

    constructor(data) {
        super() 
        this.playerId = Id.fromData(data.slice(3, 3+4))
        this.itemId = Id.fromData(data.slice(7, 7+4))
    }

    updateDataStore(dataStore) {
        const item = dataStore.getInventoryItem(this.itemId)
        if (!item) return
        item.isEquipped = false
    }
}

module.exports = PlayerUnequippedItemPacket