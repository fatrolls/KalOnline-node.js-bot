const RecvPacket = require('../RecvPacket')
const { ManaPoints } = require('../../../data-types')

class ManaPointsChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newManaPoints = ManaPoints.fromData(data.slice(4, 4+2))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.manaPoints = this.newManaPoints
    }
}

module.exports = ManaPointsChangedPacket