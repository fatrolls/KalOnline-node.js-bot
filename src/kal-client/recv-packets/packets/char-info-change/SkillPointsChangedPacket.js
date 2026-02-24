const RecvPacket = require('../RecvPacket')
const { SkillPoints } = require('../../../data-types')

class SkillPointsChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newSkillPoints = SkillPoints.fromData(data.slice(4, 4+2))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.skillPoints = this.newSkillPoints
    }
}

module.exports = SkillPointsChangedPacket