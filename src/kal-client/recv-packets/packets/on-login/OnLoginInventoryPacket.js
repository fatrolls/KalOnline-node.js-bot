const RecvPacket = require('../RecvPacket')
const { UInt16, UInt8, ItemAmount, ItemIndex, Id } = require('../../../data-types')
const InventoryItem = require('../../../data-store/InventoryItem')

class OnLoginInventoryPacket extends RecvPacket {

    constructor(data) {
        super()
        const numberOfItems = UInt8.fromData(data.slice(3, 3 + 1)).value
        this.items = []
        let placeInData = 4
        let placeInDataOffset = 63
        let finish = false
        let firstFail = false
        let secondFail = false
        
        console.log("num of items in inventory = " + numberOfItems)

        if(numberOfItems == 0 || (data.length + 4) < 63) return
        
        while(true) {
            for (let i = 0; i < numberOfItems; ++i) {
                let itemIndex = ItemIndex.fromData(data.slice(placeInData, placeInData + 2))
                let itemId = Id.fromData(data.slice(placeInData + 2, placeInData + 6))
                let isEquipped = UInt8.fromData(data.slice(placeInData + 7, placeInData + 8)).value === 1
                let isEquippedAndBounded =  UInt8.fromData(data.slice(placeInData + 7, placeInData + 8)).value === 0x81
                let isBounded =  UInt8.fromData(data.slice(placeInData + 7, placeInData + 8)).value === 0x80
                if(isEquippedAndBounded) {
                    isEquipped = true
                    isBounded = true
                }
                let itemAmountIndex = placeInData + 6 + 5
                let itemAmount = ItemAmount.fromData(data.slice(itemAmountIndex, itemAmountIndex + 4))
                this.items.push(new InventoryItem(itemIndex, itemId, itemAmount, isEquipped, isBounded))
                placeInData += placeInDataOffset
                if(((itemIndex.value == 0 || itemIndex.value > 65535) || (itemAmount.value > 10000 && !itemIndex.value == 31)) && !firstFail) {
                    placeInData = 5
                    placeInDataOffset = 67
                    this.items = []
                    console.log("bug found.. newer engine, restarting")
                    firstFail = true;
                    break;
                }
                
                if(((itemIndex.value == 0 || itemIndex.value > 65535) || (itemAmount.value > 10000 && !itemIndex.value == 31)) && firstFail && !secondFail) {
                    placeInData = 5
                    placeInDataOffset = 63
                    this.items = []
                    console.log("bug 2x found.. newer engine, restarting")
                    secondFail = true;
                    break;
                }

                if(((itemIndex.value == 0 || itemIndex.value > 65535) || (itemAmount.value > 10000 && !itemIndex.value == 31)) && firstFail && secondFail) {
                    finish = true;
                }
                
                if(i + 1 >= numberOfItems) finish = true
            }
            //console.log("stuck")
            if(finish) break;
    	}
    }

    updateDataStore(dataStore) {
        this.items.forEach(item => {
            console.log("item index: " + item.Index.value + " id: " + item.Id.value + " amount: " + item.Amount.value + " isEquipped: " + item.isEquipped + " isBound: " + item.isBounded)
            dataStore.addInventoryItem(item)
        })
    }
}

module.exports = OnLoginInventoryPacket