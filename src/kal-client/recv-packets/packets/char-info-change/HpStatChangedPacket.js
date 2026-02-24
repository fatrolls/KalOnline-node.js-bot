const RecvPacket = require('../RecvPacket')
const { PlayerStat, HealthPoints } = require('../../../data-types')

class HpStatChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newHpStat = PlayerStat.fromData(data.slice(4, 4+2))
        this.newHealthPoints = HealthPoints.fromData(data.slice(6, 6+4))
        this.newMaxHealthPoints = HealthPoints.fromData(data.slice(10, 10+4))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.stats.hp = this.newHpStat
        dataStore.myCharacterInfo.healthPoints = this.newHealthPoints
        dataStore.myCharacterInfo.maxHealthPoints = this.newMaxHealthPoints
    }
}

module.exports = HpStatChangedPacket