const UInt = require('./UInt')

class UInt8 extends UInt {
    constructor(data) {
        super(data)
        if (data.length != 1) throw new Error("invalid UInt8 data")
        this.value = data.readUInt8(0)
    }

    static fromValue(value) {
        const data = Buffer.alloc(1)
        data.writeUInt8(value, 0)
        return new this(data)
    }
}

module.exports = UInt8