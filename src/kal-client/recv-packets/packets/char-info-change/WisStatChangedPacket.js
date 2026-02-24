const RecvPacket = require('../RecvPacket')
const { PlayerStat, ManaPoints } = require('../../../data-types')

class WisStatChangedPacket extends RecvPacket {
    
    constructor(data) {
        super()
        this.newWisStat = PlayerStat.fromData(data.slice(4, 4+2))
        this.newManaPoints = ManaPoints.fromData(data.slice(6, 6+2))
        this.newMaxManaPoints = ManaPoints.fromData(data.slice(8, 8+2))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.stats.wis = this.newWisStat
        dataStore.myCharacterInfo.manaPoints = this.newManaPoints
        dataStore.myCharacterInfo.maxManaPoints = this.newMaxManaPoints
    }
}

module.exports = WisStatChangedPacket