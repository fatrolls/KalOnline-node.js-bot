const Packet = require('./Packet')
const { MoveCoord } = require('../../data-types')
const Headers = require('../headers')

const ZeroMove = MoveCoord.fromValue(0)

class PlayerMove extends Packet {

    constructor(moveX, moveY, moveZ) {
        super()
        this.moveX = moveX
        this.moveY = moveY
        this.moveZ = moveZ
    }

    static byCoords(moveX, moveY, moveZ) {
        return new this(moveX, moveY, moveZ)
    }

    static byX(moveX) {
        return new this(moveX, ZeroMove, ZeroMove)
    }

    static byY(moveY) {
        return new this(ZeroMove, moveY, ZeroMove)
    }

    static byZ(moveZ) {
        return new this(ZeroMove, ZeroMove, moveZ)
    }

    static fromData(data) {
        const moveX = MoveCoord.fromData(data.slice(3, 3+1))
        const moveY = MoveCoord.fromData(data.slice(4, 4+1))
        const moveZ = MoveCoord.fromData(data.slice(5, 5+1))
        return new this(moveX, moveY, moveZ)
    }

    updateDataStore(dataStore) {
        if (dataStore.myPlayer) {
            dataStore.myPlayer.updateCoordsByMove(this.moveX, this.moveY, this.moveZ)
            dataStore.myPlayer.hasMoved = true
        }
    }

    reaction(kalClient) {
    }

    getPacketHeader() {
        return Headers.MOVE 
    }

    getPacketData() {
        return Buffer.concat([this.moveX.data, this.moveY.data, this.moveZ.data])
    }
}

module.exports = PlayerMove