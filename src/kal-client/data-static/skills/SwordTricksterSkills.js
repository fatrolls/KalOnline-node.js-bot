const SkillStaticData = require('./SkillStaticData')
const SkillTypes = require('./SkillTypes')

module.exports = new Map([
    ["Meridian", new SkillStaticData({skillIdValue: 12, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 22000})],
    ["TrickSlashAdd", new SkillStaticData({ skillIdValue: 14, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 15000 })],
    ["SwordBarrier", new SkillStaticData({skillIdValue: 15, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 175000})],
    ["SwordStackCharge", new SkillStaticData({skillIdValue: 16, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 115000})],
    ["ShootingSword", new SkillStaticData({ skillIdValue: 17, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 3000 })],
    ["CrossSlash", new SkillStaticData({skillIdValue: 18, skillType: SkillTypes.ACTIVE_USE, cooldownInMillis: () => 8000})],
    ["MultipleSlash", new SkillStaticData({skillIdValue: 19, skillType: SkillTypes.ACTIVE_USE, cooldownInMillis: () => 15000})],
    ["FlyingSword", new SkillStaticData({ skillIdValue: 20, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 10000 })],
    ["RedDragonStance", new SkillStaticData({skillIdValue: 41, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 55000})],
    ["BlueDragonStance", new SkillStaticData({ skillIdValue: 42, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 55000})],
    ["HeavenSword", new SkillStaticData({ skillIdValue: 43, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 25000})],
    ["LightningSword", new SkillStaticData({skillIdValue: 44, skillType: SkillTypes.ACTIVE_ONCE, needSkillAnimation: true, needCoords: true, cooldownInMillis: () => 15000})],
    ["CycloneStormSword", new SkillStaticData({skillIdValue: 45, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 115000})],
    ["InhaleSword", new SkillStaticData({skillIdValue: 46, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 295000})],
    ["SwordArea", new SkillStaticData({skillIdValue: 47, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 295000})],
    ["PullingSword", new SkillStaticData({skillIdValue: 48, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 55000})],
    ["BarrierFormation", new SkillStaticData({skillIdValue: 49, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: true, cooldownInMillis: () => 295000})],
    ["InfiniteBlade", new SkillStaticData({skillIdValue: 71, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 15000})],
    ["IllusionBlade", new SkillStaticData({skillIdValue: 90, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 195000})],
    ["WingofPheonix", new SkillStaticData({skillIdValue: 92, skillType: SkillTypes.ACTIVE_USE, needSkillAnimation: true, cooldownInMillis: () => 195000})],
    ["WalkontheAir", new SkillStaticData({skillIdValue: 88, skillType: SkillTypes.CHANT_ONCE, isBuff: true, cooldownInMillis: () => 5000})],
    ["Passion", new SkillStaticData({skillIdValue: 190, skillType: SkillTypes.ACTIVE_ONCE, isBuff: true, needSkillAnimation: false, cooldownInMillis: () => 22000})]
])