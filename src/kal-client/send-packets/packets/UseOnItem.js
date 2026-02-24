const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, UInt32, Id, Coord } = require('../../data-types')
const AllItemsStaticData = require('../../data-static/items')

class UseOnItem extends Packet {

    constructor(useItemId, itemId, blank) {
        super()
        this.useItemId = useItemId
        this.itemId = itemId
        this.blank = blank
    }

    static fromData(data) {
        const useItemId = Id.fromData(data.slice(3, 3+4))
        const itemId = Id.fromData(data.slice(7, 7+4))
        let blank = null
        if (data.length == 14) blank = UInt32.fromValue(0)
        return new this(useItemId, itemId, blank)
    }

    static itemId(useItemId, itemId, blank = null) { 
        if(blank)
            return new this(useItemId.Id, itemId.Id, blank)//UInt32.fromValue(blank))
        else
            return new this(useItemId.Id, itemId.Id, blank)
    }

    updateDataStore(dataStore) {
        const item = dataStore.getInventoryItem(this.itemId)
        if (!item) return
        const attackOrMagicTalisman = dataStore.getInventoryItem(this.useItemId)
        if (!attackOrMagicTalisman) return
                
        if (attackOrMagicTalisman.Amount > 0)
            attackOrMagicTalisman.Amount = ItemAmount.fromValue(attackOrMagicTalisman.Amount.value - 1)
        else
            dataStore.removeInventoryItem(attackOrMagicTalisman.Id)
            
        if(attackOrMagicTalisman.Amount == 0)
            dataStore.removeInventoryItem(attackOrMagicTalisman.Id)
    }

    getPacketHeader() {
        return Headers.USE_ON_ITEM
    }

    getPacketData() {
        let dataElements = [this.useItemId.data, this.itemId.data]
        if (this.blank == 0 && this.blank != null) dataElements.push(UInt32.fromValue(this.blank).data)
        return Buffer.concat(dataElements)
    }
}

module.exports = UseOnItem