const {UInt16, UInt8 } = require('../../data-types')

class RecvPacket {

    constructor(data) {
        this.data = data
    }

    static simulate(packetData, packetHeader, emitter) {
        const packetHeaderData = UInt8.fromValue(packetHeader).data
        const packetLength = UInt16.fromValue(2 + 1 + packetData.length).data
        const totalLength = UInt16.fromValue(packetData.length + 2 + 1 + 2 + 1).data
        const recvPacketType = UInt8.fromValue(0).data //recv

        emitter.write(Buffer.concat([totalLength, recvPacketType, packetLength, packetHeaderData, packetData])) //simulaterecv
        //emitter.emit("simulaterecv", Buffer.concat([packetLength, packetHeaderData, packetData]))
    }

    updateDataStore(dataStore) {
    }

    reaction(kalClient) {
    }

    static packetHeader() {
    }
}

module.exports = RecvPacket