module.exports = class ItemStaticData {

    constructor(index, useCooldown = 0, healValue = 0) {
        this.Index = index
        this.useCooldown = useCooldown
        this.healValue = healValue
    }
}