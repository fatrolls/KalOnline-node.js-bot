class CharacterStats {

    constructor(str, hp, int, wis, agi) {
        this.str = str
        this.hp = hp
        this.int = int
        this.wis = wis
        this.agi = agi
    }

    static empty() {
        return new this(null, null, null, null, null)
    }
}

module.exports = CharacterStats