const Comparable = require('./Comparable')

class Int8 extends Comparable {
    constructor(data) {
        super()
        if (data.length != 1) throw new Error("invalid Int8 data")
        this.data = data
        this.value = data.readInt8(0)
    }

    static fromData(data) {
        return new this(data)
    }

    static fromValue(value) {
        const data = Buffer.alloc(1)
        data.writeInt8(value, 0)
        return new this(data)
    }
}

module.exports = Int8