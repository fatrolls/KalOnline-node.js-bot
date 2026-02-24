const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8 } = require('../../data-types')

class Option extends UInt8 {

    static Up() { return this.fromValue(0) }
    static Down() { return this.fromValue(1) }
}

class Sit extends Packet {

    constructor(option) {
        super()
        this.option = option
    }

    static fromData(data) {
        const option = Option.fromData(data.slice(3, 3+1))
        return new this(option)
    }

    static Up() { return new this(Option.Up()) }
    static Down() { return new this(Option.Down()) }

    getPacketHeader() {
        return Headers.SIT
    }

    getPacketData() {
        return this.option.data
    }
}

module.exports = Sit