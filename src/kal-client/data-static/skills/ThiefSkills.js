const SkillStaticData = require('./SkillStaticData')
const SkillTypes = require('./SkillTypes')

module.exports = new Map([
    ["Confusion", new SkillStaticData({skillIdValue: 9, skillType: SkillTypes.ACTIVE_USE, cooldownInMillis: () => 30000 })],
    ["DualShadow", new SkillStaticData({skillIdValue: 12, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 41000 })],
    ["DanceOfKilling", new SkillStaticData({skillIdValue: 13, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, cooldownInMillis: () => 41000 })],
    ["FatalWound", new SkillStaticData({skillIdValue: 14, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 20000 })],
    ["VitalStrike", new SkillStaticData({skillIdValue: 16, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 20000 })],
    ["Rupture", new SkillStaticData({skillIdValue: 17, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 30000 })],
    ["SpinAttack", new SkillStaticData({skillIdValue: 19, skillType: SkillTypes.ACTIVE_USE, cooldownInMillis: () => 20000 })],
    ["CounterAttack", new SkillStaticData({skillIdValue: 20, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, cooldownInMillis: () => 60000 })],
    ["CounterOffensive", new SkillStaticData({skillIdValue: 63, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, cooldownInMillis: () => 90000 })],
    ["StrongSword", new SkillStaticData({skillIdValue: 21, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 7000 })],
    ["ArmorBreaker", new SkillStaticData({skillIdValue: 22, skillType: SkillTypes.ACTIVE_USE, cooldownInMillis: () => 30000 })],
    ["TwinBladeStrike", new SkillStaticData({skillIdValue: 23, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 60000 })],
    ["LightningSlashThief", new SkillStaticData({skillIdValue: 28, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 10000 })],
    ["IntangibleSlash", new SkillStaticData({skillIdValue: 32, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 10000 })],
    ["SpinBlade", new SkillStaticData({skillIdValue: 36, skillType: SkillTypes.ACTIVE_ONCE, cooldownInMillis: () => 12000 })],
    ["ShadowSlashOne", new SkillStaticData({skillIdValue: 72, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 15000 })],
    ["ShadowSlashTwo", new SkillStaticData({skillIdValue: 73, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 15000 })],   
    ["CriticalStrike", new SkillStaticData({skillIdValue: 90, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 15000 })],
    ["Sting", new SkillStaticData({skillIdValue: 191, skillType: SkillTypes.ACTIVE_USE, cooldownInMillis: () => 400 })],  
    ["Swipe", new SkillStaticData({skillIdValue: 192, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 1000 })],
])