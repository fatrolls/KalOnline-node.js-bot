const RecvPacket = require('../RecvPacket')
const { SkillId, SkillGrade } = require('../../../data-types')
const LearntSkill = require('../../../data-store/LearntSkill')

class SkillGradeChangedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.skillId = SkillId.fromData(data.slice(3, 3+1))
        this.newSkillGrade = SkillGrade.fromData(data.slice(4, 4+1))
    }

    updateDataStore(dataStore) {
        dataStore.myCharacterInfo.updateLearntSkill(new LearntSkill(this.skillId, this.skillGrade))
    }
}

module.exports = SkillGradeChangedPacket