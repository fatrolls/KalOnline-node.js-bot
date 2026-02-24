const UInt = require('./UInt')

class UInt16 extends UInt {
    constructor(data) {
        super(data)
        if (data.length != 2) throw new Error("invalid UInt16 data")
        this.value = data.readUInt16LE(0)
    }

    static fromValue(value) {
        const data = Buffer.alloc(2)
        data.writeUInt16LE(value, 0)
        return new this(data)
    }
}

module.exports = UInt16