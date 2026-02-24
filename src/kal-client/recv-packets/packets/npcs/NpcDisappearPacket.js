const RecvPacket = require('../RecvPacket')
const { Id } = require('../../../data-types')

class NpcDisappearPacket extends RecvPacket {

    constructor(data) {
        super()
        this.npcId = Id.fromData(data.slice(3, 3+4))
    }
}

module.exports = NpcDisappearPacket