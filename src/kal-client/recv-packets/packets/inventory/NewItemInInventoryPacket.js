const RecvPacket = require('../RecvPacket')
const { UInt8, UInt16, UInt32, ItemAmount, ItemIndex, Id } = require('../../../data-types')
const InventoryItem = require('../../../data-store/InventoryItem')
const Headers = require('../../headers')

class NewItemInInventoryPacket extends RecvPacket {

    constructor(data) {
        super()
        const packetLength = data.length
        if(packetLength >= 18) {
            this.itemIndex = ItemIndex.fromData(data.slice(3, 3+2))
            this.itemId = Id.fromData(data.slice(5, 5+4))
            this.itemAmount = ItemAmount.fromData(data.slice(14, 14+4))
            this.isBounded = UInt8.fromData(data.slice(10, 10+1)).value === 0x80
        } else {
            this.itemIndex = 0
            this.itemId = 0
            this.itemAmount = 0
            this.isBounded = 0
        }
    }

    updateDataStore(dataStore) {
        console.log("item index: " + this.itemIndex.value + " id: " + this.itemId.value + " amount: " + this.itemAmount.value + " isEquipped: false isBound: " + this.isBounded)
        dataStore.addInventoryItem(new InventoryItem(this.itemIndex, this.itemId, this.itemAmount, false, this.isBounded))
    }
    
    static packetHeader() { return Headers.NEW_ITEM_IN_INVENTORY }
        
    static simulate(itemIndex, itemId, itemAmount, emitter, dataStore) {
        const packetData = Buffer.concat([UInt16.fromValue(itemIndex).data, UInt32.fromValue(itemId).data, UInt32.fromValue(0).data, UInt8.fromValue(0).data, UInt32.fromValue(itemAmount).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data, UInt32.fromValue(0).data])
        super.simulate(packetData, this.packetHeader(), emitter)
    }
}

module.exports = NewItemInInventoryPacket