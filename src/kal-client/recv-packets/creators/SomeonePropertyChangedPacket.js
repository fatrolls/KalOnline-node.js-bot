const { UInt8 } = require('../../data-types')
RecvPacket = require('../packets/RecvPacket')
PropertyChangePackets = require('../packets/property-change')

class SomeonePropertyChangedPacket {

    static create(data) {
        const whatChanged = UInt8.fromData(data.slice(7, 7+1))
        switch (whatChanged.value) {
            case PropertyChangePackets.SomeoneSpeedChangedPacket.whatChanged().value:
                return new PropertyChangePackets.SomeoneSpeedChangedPacket(data)
            default:
                return new RecvPacket()
        }
    }
}

module.exports = SomeonePropertyChangedPacket