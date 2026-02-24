const SkillCaster = require('./SkillCaster')

module.exports = class NoCdSkillCaster extends SkillCaster {

    isSkillOnCooldown(skillId) {
        console.log("false")
        return false
    } 
}