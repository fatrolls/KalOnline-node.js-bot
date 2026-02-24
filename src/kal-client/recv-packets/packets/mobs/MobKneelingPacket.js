const RecvPacket = require('../RecvPacket')
const SendPackets = require('../../../send-packets/packets')

class MobKneelingPacket extends RecvPacket {
    constructor(mobId) {
        super()
        this.mobId = mobId
    }

    updateDataStore(dataStore) {
        const mob = dataStore.getMob(this.mobId)
        if (mob)
            mob.isKneeling = true
    }

    reaction(kalClient) {
    }
}

module.exports = MobKneelingPacket