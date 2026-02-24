const RecvPacket = require('../RecvPacket')
const Headers = require('../../headers')
const { PlayerStat, Id, UInt8 } = require('../../../data-types')

class SomeoneSpeedChangedPacket extends RecvPacket {

    constructor(data) {
        super(data)
        this.someoneId = Id.fromData(data.slice(3, 3+4))
        this.whatChanged = UInt8.fromData(data.slice(7, 7+1))
        this.newSpeed = PlayerStat.fromData(data.slice(8, 8+2))
    }

    updateDataStore(dataStore) {
        SomeoneSpeedChangedPacket.staticUpdateDataStore(dataStore, this.someoneId, this.newSpeed)
    }

    static staticUpdateDataStore(dataStore, someoneId, newSpeed) {
        if (dataStore.myPlayer && dataStore.myPlayer.Id.value === someoneId.value) {
            dataStore.myPlayer.Speed = newSpeed
        }
    }

    static simulate(someoneId, newSpeed, emitter, dataStore) {
        const packetData = Buffer.concat([someoneId.data, this.whatChanged().data, newSpeed.data])
        super.simulate(packetData, this.packetHeader(), emitter)
        this.staticUpdateDataStore(dataStore, someoneId, newSpeed)
    }

    static whatChanged() { return UInt8.fromValue(32) }

    static packetHeader() { return Headers.PROPERTY_CHANGED }
}

module.exports = SomeoneSpeedChangedPacket