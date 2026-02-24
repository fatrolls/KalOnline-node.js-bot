const RecvPacket = require('./RecvPacket')
const { QuestId, UInt32, UInt8 } = require('../../data-types')

module.exports = class QuestProgressPacket extends RecvPacket {

    constructor(data) {
        super(data)
        this.questId = QuestId.fromData(data.slice(5, 5+2))
        this.subType = UInt8.fromData(data.slice(7, 7+1))
        this.killedMobsCount = UInt32.fromData(data.slice(11, 11+4))
    }

    updateDataStore(dataStore) {
    }
}