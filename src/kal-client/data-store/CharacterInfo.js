const CharacterStats = require('./CharacterStats')
const { HealthPoints, ManaPoints, SkillId } = require('../data-types')

class CharacterInfo {

    constructor(
        stats, healthPoints, maxHealthPoints, manaPoints,
        maxManaPoints, statPoints, skillPoints, learntSkills
    ) {
        this.stats = stats
        this.healthPoints = healthPoints
        this.maxHealthPoints = maxHealthPoints
        this.manaPoints = manaPoints
        this.maxManaPoints = maxManaPoints
        this.statPoints = statPoints
        this.skillPoints = skillPoints
        this.learntSkills = learntSkills
    }

    static empty() {
        console.log("Empty all character info")
        return new this(CharacterStats.empty(), null, null, null, null, null, null, new Map())
    }

    updateLearntSkill(learntSkill) {
        this.learntSkills.set(learntSkill.skillId.value, learntSkill)
    }

    hasSkill(skillId) {
        return this.learntSkills.has(skillId.value)
    }

    healBy(healValue) {
        let newValue
        if (this.maxHealthPoints < this.healthPoints.value + healValue) 
            newValue = this.maxHealthPoints.value
        else 
            newValue = this.healthPoints.value + healValue
        this.healthPoints = HealthPoints.fromValue(newValue)
    }

    healManaBy(healValue) {
        let newValue
        if (this.maxManaPoints < this.manaPoints.value + healValue) 
            newValue = this.maxManaPoints.value
        else 
            newValue = this.manaPoints.value + healValue
        this.manaPoints = ManaPoints.fromValue(newValue)
    }

    damaged(damageValue) {
        if (!this.healthPoints) return
        let newValue = this.healthPoints.value - damageValue
        if (newValue < 0) newValue = 0
        this.healthPoints = HealthPoints.fromValue(newValue)
    }

    getHealthMissing() {
        if (!this.maxHealthPoints || !this.healthPoints) return 0
        return this.maxHealthPoints.value - this.healthPoints.value
    }

    getHealthPercentage() {
        if (!this.maxHealthPoints || !this.healthPoints) return 0
        return this.healthPoints.value / this.maxHealthPoints.value * 100
    }
    
    getManaMissing() {
        if (!this.maxManaPoints || !this.manaPoints) return 0
        return this.maxManaPoints.value - this.manaPoints.value
    }

    getManaPercentage() {
        if (!this.maxManaPoints || !this.manaPoints) return 0
        return this.manaPoints.value / this.maxManaPoints.value * 100
    }
}

module.exports = CharacterInfo