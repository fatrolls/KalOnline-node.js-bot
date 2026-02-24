const RecvPacket = require('../RecvPacket')
const { Id } = require('../../../data-types')

class MobDisappearPacket extends RecvPacket {

    constructor(data) {
        super()
        this.mobId = Id.fromData(data.slice(3, 3+4))
    }

    updateDataStore(dataStore) {
        dataStore.removeMob(this.mobId)
    }
}

module.exports = MobDisappearPacket