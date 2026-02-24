const Packet = require('./Packet')
const Headers = require('../headers')
const { QuestId } = require('../../data-types')

module.exports = class AbandonQuest extends Packet {

    constructor(questId) {
        super()
        this.questId = questId
    }

    static fromData(data) {
        const questId = QuestId.fromData(data.slice(3, 3+2))
        return new this(questId)
    }

    static questId(questId) { return new this(questId) }

    getPacketHeader() {
        return Headers.ABANDON_QUEST
    }

    getPacketData() {
        return this.questId.data
    }
}