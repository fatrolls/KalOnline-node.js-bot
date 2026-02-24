const Packet = require('./Packet')
const Headers = require('../headers')
const { QuestId, Id, UInt8, UInt16 } = require('../../data-types')

class ClickWindowDialog extends Packet {

    constructor(npcId, zero, one) {
        super()
        this.npcId = npcId
        this.zero = zero
        this.one = one
        console.log(this)
    }

    static fromData(data) {
        const npcId = Id.fromData(data.slice(3, 3+4))
        const zero = UInt8.fromData(data.slice(7, 7+1))
        let one = null
        if(data.length == 9)
            one = UInt8.fromData(data.slice(8, 8+1))
        return new this(npcId, zero, one)
    }

    static click(npcId) { return new this(npcId, UInt8.fromValue(0), UInt8.fromValue(1)) }
    
    getPacketHeader() {
        return Headers.CLICK_WINDOW_DIALOG
    }

    getPacketData() {
        const dataElements = [this.npcId.data]
        if (this.zero) dataElements.push(this.zero.data)
        if (this.one) dataElements.push(this.one.data)
        return Buffer.concat(dataElements)
    }
}

module.exports = ClickWindowDialog