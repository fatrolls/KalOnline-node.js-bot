const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, UInt16, ItemAmount, Id } = require('../../data-types')

class SellItem extends Packet {

    constructor(npcId, option, itemId, itemAmount) {
        super()
        this.npcId = npcId
        this.option = option
        this.itemIdSell = itemId
        this.itemAmountSell = itemAmount
        console.log(this)
    }

    static fromData(data) {
        const npcId = Id.fromData(data.slice(3, 3+4))
        const option = UInt8.fromData(data.slice(7, 7+1))
        const itemId = Id.fromData(data.slice(8, 8+4))
        const itemAmount = ItemAmount.fromData(data.slice(12, 12+4))
        return new this(npcId, option, itemId, itemAmount)
    }

    updateDataStore(dataStore) {
        const item = dataStore.getInventoryItem(this.itemIdSell)
        if (item && item.Amount.value > this.itemAmountSell.value)
            item.Amount = ItemAmount.minus(item.Amount, this.itemAmountSell)
        else
            dataStore.removeInventoryItem(this.itemIdSell)
    }

    getPacketHeader() {
        return Headers.SELL_ITEM
    }

    getPacketData() {
        return Buffer.concat([this.npcId.data, this.option.data, this.itemIdSell.data, ItemAmount.fromValueShort(this.itemAmountSell.value).data])
    }
    
    static To(npcId, item) {
        return new this(npcId, UInt8.fromValue(1), item.Id, item.Amount)
    }
}

module.exports = SellItem