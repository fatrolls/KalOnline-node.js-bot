const RecvPacket = require('../RecvPacket')
const { PlayerStat, HealthPoints, ManaPoints, StatPoints, SkillPoints } = require('../../../data-types')
const CharacterInfo = require('../../../data-store/CharacterInfo')
const CharacterStats = require('../../../data-store/CharacterStats')

class OnLoginCharacterInfoPacket extends RecvPacket {
    
    constructor(data) {
        super()
        this.strStat = PlayerStat.fromData(data.slice(8, 8+2))
        this.hpStat = PlayerStat.fromData(data.slice(10, 10+2))
        this.intStat = PlayerStat.fromData(data.slice(12, 12+2))
        this.wisStat = PlayerStat.fromData(data.slice(14, 14+2))
        this.agiStat = PlayerStat.fromData(data.slice(16, 16+2))
        this.healthPoints = HealthPoints.fromData(data.slice(18, 18+4))
        this.maxHealthPoints = HealthPoints.fromData(data.slice(22, 22+4))
        this.manaPoints = ManaPoints.fromData(data.slice(26, 26+2))
        this.maxManaPoints = ManaPoints.fromData(data.slice(28, 28+2))
        this.statPoints = StatPoints.fromData(data.slice(53, 53+2))
        this.skillPoints = StatPoints.fromData(data.slice(55, 55+2))
    }

    updateDataStore(dataStore) {
        const stats = new CharacterStats(
            this.strStat,
            this.hpStat,
            this.intStat,
            this.wisStat,
            this.agiStat
        )
        dataStore.myCharacterInfo.stats = stats
        dataStore.myCharacterInfo.healthPoints = this.healthPoints
        dataStore.myCharacterInfo.maxHealthPoints = this.maxHealthPoints
        dataStore.myCharacterInfo.manaPoints = this.manaPoints
        dataStore.myCharacterInfo.maxManaPoints = this.maxManaPoints
        dataStore.myCharacterInfo.statPoints = this.statPoints
        dataStore.myCharacterInfo.skillPoints = this.skillPoints
    }
}

module.exports = OnLoginCharacterInfoPacket