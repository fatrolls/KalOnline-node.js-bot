const RecvPacket = require('../RecvPacket')
const { ItemIndex, Id, Coord, ItemAmount } = require('../../../data-types')
const Drop = require('../../../data-store/Drop')

class DropAppearPacket extends RecvPacket {
    constructor(data) {
        super()
        if(data.length <= 24) {
            this.itemIndex = 0
            this.dropId = 0
            this.dropX = 0
            this.dropY = 0
            this.itemAmount = 0
            return
        }
        this.itemIndex = new ItemIndex(data.slice(3, 3+2))
        this.dropId = new Id(data.slice(5, 5+4))
        this.dropX = new Coord(data.slice(9, 9+4))
        this.dropY = new Coord(data.slice(13, 13+4))
        this.itemAmount = new ItemAmount(data.slice(21, 21+4))
    }

    updateDataStore(dataStore) {
        if(this.dropId != 0)
            dataStore.addDrop(new Drop(this.dropId, this.dropX, this.dropY))
    }

    reaction(kalClient) {
    }
}

module.exports = DropAppearPacket