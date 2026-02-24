const RecvPacket = require('../RecvPacket')
const { Id } = require('../../../data-types')

class PlayerDisappearPacket extends RecvPacket {

    constructor(data) {
        super()
        this.playerId = Id.fromData(data.slice(3, 3+4))
    }

    updateDataStore(dataStore) {
        dataStore.removePlayer(this.playerId)
    }
}

module.exports = PlayerDisappearPacket