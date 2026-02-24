const Packet = require('./Packet')
const Headers = require('../headers')
const { QuestId, Id, UInt8, UInt16 } = require('../../data-types')

class ClickNpc extends Packet {

    constructor(npcId) {
        super()
        this.npcId = npcId
        console.log(this)
    }

    static fromData(data) {
        const npcId = Id.fromData(data.slice(3, 3+4))
        return new this(npcId)
    }

    static click(npcId) { return new this(npcId) }
    
    getPacketHeader() {
        return Headers.CLICK_NPC
    }

    getPacketData() {
        return this.npcId.data
    }
}

module.exports = ClickNpc