const RecvPacket = require('../RecvPacket')
const { PlayerStat } = require('../../../data-types')

class AgiStatChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newAgiStat = PlayerStat.fromData(data.slice(4, 4+2))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.stats.agi = this.newAgiStat
    }
}

module.exports = AgiStatChangedPacket