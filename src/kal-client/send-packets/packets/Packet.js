const { UInt8, UInt16 } = require('../../data-types')

class Packet {

    send(emitter, dataStore) {
        this.updateDataStore(dataStore) //update DataStore before sending packet for CastSkill / CastSkillAnimation for access to dataStore before sending.
        const packetData = this.getPacketData()
        const packetHeader = UInt8.fromValue(this.getPacketHeader()).data
        const packetLength = UInt16.fromValue(2 + 1 + packetData.length).data
        const totalLength = UInt16.fromValue(packetData.length + 2 + 1 + 2 + 1).data
        const sendPacketType = UInt8.fromValue(1).data
        
        emitter.write(Buffer.concat([totalLength, sendPacketType, packetLength, packetHeader, packetData])) //sendpacket
        //emitter.emit("sendpacket", Buffer.concat([packetLength, packetHeader, packetData]))
        //this.updateDataStore(dataStore)
    }

    updateDataStore(dataStore) {
    }

    reaction(kalClient) {
    }
    
    getPacketHeader() {
        throw new Error("getPacketHeader not implemented")
    }

    getPacketData() {
        throw new Error("getPacketData not implemented")
    }
}

module.exports = Packet