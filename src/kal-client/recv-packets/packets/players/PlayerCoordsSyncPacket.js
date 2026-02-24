const RecvPacket = require('../RecvPacket')
const Headers = require('../../headers')
const Player = require('../../../data-store/Player')
const { Coord, Id, UInt32 } = require('../../../data-types')

class PlayerCoordsSyncPacket extends RecvPacket {

    constructor(data) {
        super()
        
        const packetLength = data.length
        if(packetLength > 15) {
            this.playerId = Id.fromData(data.slice(3, 3+4))
            this.newX = Coord.fromData(data.slice(7, 7+4))
            this.newY = Coord.fromData(data.slice(11, 11+4))
            this.newZ = Coord.fromData(data.slice(15, 15+4))
        } else {
            this.playerId = 0
            this.newX = 0
            this.newY = 0
            this.newZ = 0
        }
    }

    updateDataStore(dataStore) {
        const player = dataStore.getPlayer(this.playerId)
        if (player)
            player.updateCoords(this.newX, this.newY, this.newZ)
    }
    
    static packetHeader() { return Headers.PLAYER_COORDS_SYNC }
        
    
    static simulate(emitter, dataStore) {
        const myPlayer = dataStore.myPlayer
        const packetData = Buffer.concat([myPlayer.Id.data, myPlayer.X.data, myPlayer.Y.data, myPlayer.Z.data])
        super.simulate(packetData, this.packetHeader(), emitter)
    }
}

module.exports = PlayerCoordsSyncPacket