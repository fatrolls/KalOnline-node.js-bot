const RecvPacket = require('../RecvPacket')
const { PlayerStat } = require('../../../data-types')

class IntStatChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newIntStat = PlayerStat.fromData(data.slice(4, 4+2))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.stats.int = this.newIntStat
    }
}

module.exports = IntStatChangedPacket