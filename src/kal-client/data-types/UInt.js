const Comparable = require('./Comparable')

class UInt extends Comparable {
    constructor(data) {
        super()
        this.data = data
    }

    static plus(first, second) {
        let newValue = first.value + second.value
        if (newValue < 0) newValue = 0
        return this.fromValue(newValue)
    }
    
    static minus(first, second) {
        let newValue = first.value - second.value
        if (newValue < 0) newValue = 0
        return this.fromValue(newValue)
    }

    static fromData(data) {
        return new this(data)
    }

    static fromValue(value) {
        throw new Error("UInt fromValue not implemented")
    }
}

module.exports = UInt