const RecvPacket = require('./RecvPacket')

const { Id, MoveCoord } = require('../../data-types')

class MovePacket extends RecvPacket {
    constructor(data) {
        super()
        this.mobOrPlayerId = new Id(data.slice(3, 3 + 4))
        this.moveX = new MoveCoord(data.slice(7, 7+1))
        this.moveY = new MoveCoord(data.slice(8, 8+1))
        this.moveZ = new MoveCoord(data.slice(9, 9+1))
    }
}

module.exports = MovePacket