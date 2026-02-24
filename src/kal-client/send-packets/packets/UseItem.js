const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, UInt32, Id, Coord } = require('../../data-types')
const AllItemsStaticData = require('../../data-static/items')

class UseItem extends Packet {

    constructor(itemId) {
        super()
        this.itemId = itemId
    }

    static fromData(data) {
        const itemId = Id.fromData(data.slice(3, 3+4))
        return new this(itemId)
    }

    static itemId(itemId) { return new this(itemId) }

    updateDataStore(dataStore) {
        const item = dataStore.getInventoryItem(this.itemId)
        if (!item) return
        dataStore.setItemCooldown(item.Index)
        const itemInfo = AllItemsStaticData.getByIndex(item.Index)
        if (itemInfo) {
            var isHp = AllItemsStaticData.IsHealth(item.Index)     //Mana
            var isMana = AllItemsStaticData.IsMana(item.Index)     //HP
            var isBuff = AllItemsStaticData.IsBuff(item.Index)     //Buff

            if(isHp)
                dataStore.myCharacterInfo.healBy(itemInfo.healValue)
            else if(isMana)
                dataStore.myCharacterInfo.healManaBy(itemInfo.healValue)
            else if(isBuff)
                return //don't remove buff from inventory it's a item that can be used unlimited times!
        }
        if (item.Amount.value === 1) dataStore.removeInventoryItem(item.Id)
    }

    getPacketHeader() {
        return Headers.USE_ITEM
    }

    getPacketData() {
        return this.itemId.data
    }
}

module.exports = UseItem