const RecvPacket = require('../RecvPacket')
const { StatPoints } = require('../../../data-types')

class StatPointsChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newStatPoints = StatPoints.fromData(data.slice(4, 4+2))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.statPoints = this.newStatPoints
    }
}

module.exports = StatPointsChangedPacket