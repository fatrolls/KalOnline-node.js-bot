const RecvPacket = require('./RecvPacket')
const { SkillId } = require('../../data-types')

class SkillCooldownReset extends RecvPacket {

    constructor(data) {
        super(data)
        this.skillId = SkillId.fromData(data.slice(3, 3+1))
    }

    updateDataStore(dataStore) {
        dataStore.removeSkillCooldown(this.skillId)
    }
}

module.exports = SkillCooldownReset