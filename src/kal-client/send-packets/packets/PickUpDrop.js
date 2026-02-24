const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, UInt32, Id, Coord } = require('../../data-types')

class PickUpDrop extends Packet {

    constructor(dropId, dropX, dropY) {
        super()
        this.dropId = dropId
        this.dropX = dropX
        this.dropY = dropY
    }

    static fromData(data) {
        const dropId = Id.fromData(data.slice(3, 3+4))
        const dropX = Coord.fromValue(UInt32.fromData(data.slice(7, 7+4)).value * 32)
        const dropY = Coord.fromValue(UInt32.fromData(data.slice(11, 11+4)).value * 32)
        return new this(dropId, dropX, dropY)
    }

    static drop(drop) {
        return new this(drop.Id, drop.X, drop.Y)
    }

    updateDataStore(dataStore) {
        dataStore.removeDrop(this.dropId)
    }

    getPacketHeader() {
        return Headers.PICKUP_DROP
    }

    getPacketData() {
        const dropIdData = this.dropId.data
        const dropXprepared = this.coordToPacketArg(this.dropX)
        const dropYprepared = this.coordToPacketArg(this.dropY)
        const trailingZero = UInt8.fromValue(0).data
        return Buffer.concat([dropIdData, dropXprepared, dropYprepared, trailingZero])
    }

    coordToPacketArg(coord) {
        return UInt32.fromValue(coord.value / 32).data
    }
}

module.exports = PickUpDrop