const SkillStaticData = require('./SkillStaticData')
const SkillTypes = require('./SkillTypes')
const PlayerClass = require('../../data-types/PlayerClass')

module.exports = new Map([
    ["Run", new SkillStaticData({skillIdValue: 0, skillType: SkillTypes.CHANT_ONCE, })],
    ["Beheading", new SkillStaticData({skillIdValue: 1, skillType: SkillTypes.ACTIVE_USE, cooldownInMillis: () => 500 })],
    ["NormalAttack", new SkillStaticData({skillIdValue: 255, skillType: SkillTypes.NORMAL_ATTACK, cooldownInMillis: (myPlayer) => {
        switch (myPlayer.Class.value) {
            case PlayerClass.Knight().value:
                return 700
            case PlayerClass.Mage().value:
                return 1000
            case PlayerClass.Archer().value:
                return 800
            case PlayerClass.Thief().value:
                return 500
            case PlayerClass.Shaman().value:
                return 1000
            case PlayerClass.SwordTrickster().value:
                return 700 
            default:
                return 1000
        }
    }})],
])