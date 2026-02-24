const UInt = require('./UInt')

class UInt32 extends UInt {
    constructor(data) {
        super(data)
        if (data.length != 4) throw new Error("invalid UInt32 data")
        this.value = data.readUInt32LE(0)
    }

    static fromValue(value) {
        const data = Buffer.alloc(4)
        data.writeUInt32LE(value, 0)
        return new this(data)
    }
}

module.exports = UInt32