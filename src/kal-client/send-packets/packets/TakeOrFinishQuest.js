const Packet = require('./Packet')
const Headers = require('../headers')
const { QuestId, Id, UInt16 } = require('../../data-types')

module.exports = class TakeOrFinishQuest extends Packet {

    constructor(something = undefined, questId, npcId) {
        super()
        this.something = something
        this.questId = questId
        this.npcId = npcId
        console.log(this)
    }

    static fromData(data) {
        const something = UInt16.fromData(data.slice(3, 3+2))
        const questId = QuestId.fromData(data.slice(5, 5+2))
        const npcId = Id.fromValue(UInt16.fromData(data.slice(7, 7+2)).value) //takes 2 bytes less for some reason
        return new this(something, questId, npcId)
    }

    static questToNpc(questId, npcId) { return new this(UInt16.fromValue(1), questId, npcId)}
    
    static repeatableQuest(questId, questNumberTwo) { return new this(UInt16.fromValue(questNumberTwo), questId, UInt16.fromValue(0))}
    
    getPacketHeader() {
        return Headers.TAKE_OR_FINISH_QUEST
    }

    getPacketData() {
        if (this.something)
            return Buffer.concat([ this.something.data, this.questId.data, this.npcId.data.slice(0, 2)])
            
        return Buffer.concat([ this.questId.data, this.npcId.data.slice(0, 2)])
    }
}