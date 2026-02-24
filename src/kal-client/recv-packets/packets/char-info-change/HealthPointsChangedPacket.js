const RecvPacket = require('../RecvPacket')
const { UInt16, HealthPoints } = require('../../../data-types')

class HealthPointsChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        if(data.length == 6)
            this.newHealthPoints = UInt16.fromData(data.slice(4, 4+2))
        else if(data.length >= 8)
            this.newHealthPoints = HealthPoints.fromData(data.slice(4, 4+4))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.healthPoints = this.newHealthPoints
    }
}

module.exports = HealthPointsChangedPacket