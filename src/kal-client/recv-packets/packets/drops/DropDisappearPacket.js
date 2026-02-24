const RecvPacket = require('../RecvPacket')
const { Id } = require('../../../data-types')

class DropDisappearPacket extends RecvPacket {
    constructor(data) {
        super()
        this.dropId = new Id(data.slice(3, 3+4))
    }

    updateDataStore(dataStore) {
        dataStore.removeDrop(this.dropId)
    }
}

module.exports = DropDisappearPacket