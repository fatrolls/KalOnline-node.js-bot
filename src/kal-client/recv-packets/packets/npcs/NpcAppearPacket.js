const RecvPacket = require('../RecvPacket')
const Npc = require('../../../data-store/Npc')
const { NpcIndex, Id, Coord } = require('../../../data-types')

class NpcAppearPacket extends RecvPacket {

    constructor(data) {
        super()
        this.npcId = Id.fromData(data.slice(3, 3+4))
        this.npcIndex = NpcIndex.fromData(data.slice(7, 7+2))
        this.npcX = Coord.fromData(data.slice(10, 10+4))
        this.npcY = Coord.fromData(data.slice(14, 14+4))
        this.npcZ = Coord.fromData(data.slice(18, 18+4))
        if (this.npcId.value === 13784) console.log(this)
        //console.log("npc appear: ");console.log(data)
        //console.log(`Header ${data[2].toString(16)}`)
        //console.log(this)
    }

    updateDataStore(dataStore) {
        dataStore.addNpc(new Npc(this.npcId, this.npcIndex, this.npcX, this.npcY, this.npcZ))
    }
}

module.exports = NpcAppearPacket