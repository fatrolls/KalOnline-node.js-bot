const UInt8 = require('./UInt8')

class PlayerClass extends UInt8 {

    static fromData(data) {
        const value = UInt8.fromData(data).value
        if (value >= 128)
            return this.fromValue(value - 128)
        
        return this.fromValue(value)
    }

    static Knight() {
        return this.fromValue(0)
    }

    static Mage() {
        return this.fromValue(1)
    }

    static Archer() {
        return this.fromValue(2)
    }

    static Thief() {
        return this.fromValue(3)
    }

    static Shaman() {
        return this.fromValue(4)
    }

    static SwordTrickster() {
        return this.fromValue(5)
    }
}

module.exports = PlayerClass