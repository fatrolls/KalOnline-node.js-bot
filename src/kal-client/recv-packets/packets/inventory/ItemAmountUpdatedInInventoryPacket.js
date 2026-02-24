const RecvPacket = require('../RecvPacket')
const { ItemAmount, Id } = require('../../../data-types')

class ItemAmountUpdatedInInventoryPacket extends RecvPacket {

    constructor(data) {
        super()
        
        const packetLength = data.length
        if(packetLength >= 11) {
            this.itemId = Id.fromData(data.slice(3, 3+4))
            this.newItemAmount = ItemAmount.fromData(data.slice(7, 7+4))
        } else {
            this.itemId = 0;
            this.newItemAmount = 0;
        }
    }

    updateDataStore(dataStore) {
        const item = dataStore.getInventoryItem(this.itemId)
        //if (!item) return  //old code maybe it's bad? -HighGamer
        if (!item || this.newItemAmount === 0)
            dataStore.removeInventoryItem(this.itemId)
        else
            item.Amount = this.newItemAmount
            
        //console.log("update inv packet")
	//console.log(JSON.stringify(Array.from(dataStore.inventoryItems.entries()))) //remove later 
    }
}

module.exports = ItemAmountUpdatedInInventoryPacket