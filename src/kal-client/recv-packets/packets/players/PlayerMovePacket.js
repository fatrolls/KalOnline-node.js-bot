const MovePacket = require('../MovePacket')

class PlayerMovePacket extends MovePacket {

    constructor(data) {
        super(data)
        this.playerId = this.mobOrPlayerId
    }

    updateDataStore(dataStore) {
        const playerToUpdate = dataStore.getPlayer(this.playerId)
        if (playerToUpdate)
            playerToUpdate.updateCoordsByMove(this.moveX, this.moveY, this.moveZ)
    }
}

module.exports = PlayerMovePacket