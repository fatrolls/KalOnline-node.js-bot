const { UInt8 } = require('../../data-types')
RecvPacket = require('../packets/RecvPacket')
InfoChangePackets = require('../packets/char-info-change')

class CharacterInfoChangedPacket {

    static create(data) {
        const whatChanged = UInt8.fromData(data.slice(3, 3+1))
        switch (whatChanged.value) {
            case 0:
                return new InfoChangePackets.StrStatChangedPacket(data)
            case 1:
                return new InfoChangePackets.HpStatChangedPacket(data)
            case 2:
                return new InfoChangePackets.IntStatChangedPacket(data)
            case 3:
                return new InfoChangePackets.WisStatChangedPacket(data)
            case 4:
                return new InfoChangePackets.AgiStatChangedPacket(data)
            case 7:
                return new InfoChangePackets.HealthPointsChangedPacket(data)
            case 8:
                return new InfoChangePackets.ManaPointsChangedPacket(data)
            case 24:
                return new InfoChangePackets.SkillPointsChangedPacket(data)
            case 48:
                return new InfoChangePackets.StatPointsChangedPacket(data)
            default:
                return new RecvPacket()
        }
    }
}

module.exports = CharacterInfoChangedPacket