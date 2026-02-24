const RecvPacket = require('../RecvPacket')

class MobDestroyedPacket extends RecvPacket {
    constructor(mobId, isKneeling) {
        super()
        this.mobId = mobId
        this.isKneeling = isKneeling
    }

    updateDataStore(dataStore) {
        dataStore.removeMob(this.mobId)
        const { myPlayer } = dataStore
        if (!myPlayer) return
        
        if (this.isKneeling && this.mobId.value === myPlayer.Id.value)
            myPlayer.isKneeling = true
    }
}

module.exports = MobDestroyedPacket