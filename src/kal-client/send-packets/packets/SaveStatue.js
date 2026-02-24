const Packet = require('./Packet')
const Headers = require('../headers')
const { QuestId, Id, UInt8, UInt16, UInt32 } = require('../../data-types')

module.exports = class SaveStatue extends Packet {

    constructor(teleportLocationByte, npcId) {
        super()
        this.teleportLocationByte = teleportLocationByte
        this.npcId = npcId
        console.log(this)
    }

    static fromData(data) {
        const teleportLocationByte = UInt8.fromData(data.slice(3, 3+1))
        const npcId = UInt32.fromData(data.slice(4, 4+4))
        
        return new this(teleportLocationByte, npcId)
    }

    static Save(teleportLocationByte, npcId) { 
        return new this(UInt8.fromValue(teleportLocationByte),UInt32.fromValue(npcId))
    }

    getPacketHeader() {
        return Headers.SAVE_STATUE
    }

    getPacketData() {
        return Buffer.concat([ this.teleportLocationByte.data, this.npcId.data ])
    }
}
