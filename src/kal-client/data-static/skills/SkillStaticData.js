const { SkillId } = require('../../data-types')

module.exports = class SkillStaticData {
    constructor({skillIdValue, skillType, isBuff, needSkillAnimation, needItem, needCoords, needZCoord, cooldownInMillis, healValue}) {
        this.skillId = SkillId.fromValue(skillIdValue)
        this.skillIdValue = skillIdValue
        this.skillType = skillType
        this.isBuff = isBuff ? true : false
        this.needZCoord = needZCoord ? true : false
        this.needSkillAnimation = needSkillAnimation ? true : false
        this.needCoords = needCoords ? true : false
        this.needItem = needItem ? true : false
        this.cooldownInMillis = cooldownInMillis ? cooldownInMillis : () => 0
        this.healValue = healValue ? healValue : 0
    }
}