const UInt8 = require('./UInt8')
const Comparable = require('./Comparable')

class StringNT extends Comparable {

    constructor(data) {
        super()
        let i = 0
        while (data[i++] != 0x00);
        this.data = data.slice(0, i)
        this.value = this.data.slice(0, i-1).toString()
    }

    static fromData(data) {
        return new this(data)
    }

    static fromValue(value) {
        const data = Buffer.concat([Buffer.from(value), UInt8.fromValue(0).data])
        return new this(data)
    }
}

module.exports = StringNT