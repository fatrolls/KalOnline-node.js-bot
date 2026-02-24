const PlayerClass = require('../../data-types/PlayerClass')
const CommonSkills = require('./CommonSkills')
const KnightSkills = require('./KnightSkills')
const MageSkills = require('./MageSkills')
const ArcherSkills = require('./ArcherSkills')
const ThiefSkills = require('./ThiefSkills')
const ShamanSkills = require('./ShamanSkills')
const SwordTricksterSkills = require('./SwordTricksterSkills')

const AllSkills = new Map(
    Array.from(CommonSkills.entries()).concat(
        Array.from(KnightSkills.entries()),
        Array.from(MageSkills.entries()),
        Array.from(ThiefSkills.entries()),
        Array.from(ArcherSkills.entries()),
        Array.from(ShamanSkills.entries()),
        Array.from(SwordTricksterSkills.entries())
    )
)

function getSkillFromArray(skillId, array) {
    return array.find(({skillIdValue}) => skillIdValue === skillId.value)
}

AllSkills.getForClass = (playerClass, skillId) => {
    const commonSkill = getSkillFromArray(skillId, Array.from(CommonSkills.values()))
    if (commonSkill) return commonSkill

    switch (playerClass.value) {
        case PlayerClass.Knight().value:
            return getSkillFromArray(skillId, Array.from(KnightSkills.values()))
        case PlayerClass.Mage().value:
            return getSkillFromArray(skillId, Array.from(MageSkills.values()))
        case PlayerClass.Archer().value:
            return getSkillFromArray(skillId, Array.from(ArcherSkills.values()))
        case PlayerClass.Thief().value:
            return getSkillFromArray(skillId, Array.from(ThiefSkills.values()))
        case PlayerClass.Shaman().value:
            return getSkillFromArray(skillId, Array.from(ShamanSkills.values()))
        case PlayerClass.SwordTrickster().value:
            return getSkillFromArray(skillId, Array.from(SwordTricksterSkills.values()))
    }
}

AllSkills.forEach((skill, skillName) => {
    skill.name = skillName
})

module.exports = AllSkills