const { NpcIndex, Coord} = require('../../data-types')

module.exports = class NpcStaticData {
    constructor(npcIndexValue, npcXValue, npcYValue, npcZValue) {
        this.npcIndex = NpcIndex.fromValue(npcIndexValue)
        this.npcX = Coord.fromValue(npcXValue)
        this.npcY = Coord.fromValue(npcYValue)
        this.npcZ = Coord.fromValue(npcZValue)
    }
}