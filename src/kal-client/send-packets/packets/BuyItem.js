const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, UInt16, UInt32, NpcIndex, Id, ItemAmount, ItemIndex } = require('../../data-types')
const AllItemsStaticData = require('../../data-static/items')

class BuyItem extends Packet {

    constructor(npcId, itemIndex, itemAmount, tax = null, valueOne = null) {
        super()
        this.npcId = npcId
        this.itemIndex = itemIndex
        this.itemAmount = itemAmount
        this.tax = tax
        this.valueOne = valueOne
        console.log(this)
    }

    static fromData(data) {
        if(data.length == 13) {
           let npcId = Id.fromData(data.slice(3, 3+4))
           let tax = UInt8.fromData(data.slice(7, 7+1))
           let valueOne = UInt8.fromData(data.slice(8, 8+1))
           let itemIndex = ItemIndex.fromData(data.slice(9, 9+2))
           let itemAmount = UInt16.fromData(data.slice(11, 11+2))
           return new this(npcId, itemIndex, itemAmount, tax, valueOne)
        } else {
           let npcId = Id.fromData(data.slice(3, 3+4))
           let itemIndex = ItemIndex.fromData(data.slice(7, 7+2))
           let itemAmount = UInt16.fromData(data.slice(9, 9+2))
           return new this(npcId, itemIndex, itemAmount)
        }
    }

    static fromNpc(npcId, itemIndex, amount = 1, tax = null) {
        if(!tax)
            return new this(npcId, itemIndex, UInt16.fromValue(amount))
        else
            return new this(npcId, itemIndex, UInt16.fromValue(amount), UInt8.fromValue(tax), UInt8.fromValue(1))
    }

    updateDataStore(dataStore) {
    }

    getPacketHeader() {
        return Headers.BUY_ITEM
    }

    getPacketData() {
        const dataElements = [this.npcId.data]
        if (this.tax) dataElements.push(this.tax.data)
        if (this.valueOne) dataElements.push(this.valueOne.data)
        dataElements.push(this.itemIndex.data)
        dataElements.push(this.itemAmount.data)
        return Buffer.concat(dataElements)
        //return Buffer.concat([this.npcId, this.itemIndex, this.itemAmount].map(it=>it.data))
    }
}

module.exports = BuyItem