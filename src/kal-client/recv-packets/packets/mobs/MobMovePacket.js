const MovePacket = require('../MovePacket')

class MobMovePacket extends MovePacket {

    constructor(data) {
        super(data)
        this.mobId = this.mobOrPlayerId
    }

    updateDataStore(dataStore) {
        const mobToUpdate = dataStore.getMob(this.mobId)
        if (mobToUpdate)
            mobToUpdate.updateCoordsByMove(this.moveX, this.moveY, this.moveZ)
    }
}

module.exports = MobMovePacket