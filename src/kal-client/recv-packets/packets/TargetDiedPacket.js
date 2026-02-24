const RecvPacket = require('./RecvPacket')
const { Id } = require('../../data-types')

class TargetDiedPacket extends RecvPacket {

    constructor(data) {
        super(data)
        this.mobId = Id.fromData(data.slice(3, 3+4))
    }

    updateDataStore(dataStore) {
        const mob = dataStore.getMob(this.mobId)
        if (mob)
            mob.isKneeling = true
    }
}

module.exports = TargetDiedPacket