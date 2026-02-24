const RecvPacket = require('../RecvPacket')
const { PlayerStat } = require('../../../data-types')

class StrStatChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newStrStat = PlayerStat.fromData(data.slice(4, 4+2))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.stats.str = this.newStrStat
    }
}

module.exports = StrStatChangedPacket