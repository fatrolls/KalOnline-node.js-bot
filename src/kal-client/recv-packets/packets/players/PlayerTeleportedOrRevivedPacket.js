const RecvPacket = require('../RecvPacket')
const Player = require('../../../data-store/Player')
const { Coord } = require('../../../data-types')

class PlayerTeleportedOrRevivedPacket extends RecvPacket {

    constructor(data) {
        super()
        this.newX = Coord.fromData(data.slice(4, 4+4))
        this.newY = Coord.fromData(data.slice(8, 8+4))
        this.newZ = Coord.fromData(data.slice(12, 12+4)) //not working - they send 0 sometimes.
        //console.log("player teleported or revived: ");console.log(data)
        //console.log(`Header ${data[2].toString(16)}`)
    }

    updateDataStore(dataStore) {
        if (dataStore.myPlayer) {
            if(this.newZ.value == 0)
                dataStore.myPlayer.dontUseZCoordinate = true
            else if(this.newZ.value > 0)
                dataStore.myPlayer.dontUseZCoordinate = false
                
            if(dataStore.myPlayer.SavedZ.value > 0)
                this.newZ = dataStore.myPlayer.SavedZ //Quickfix by HighGamer
            else if(dataStore.myPlayer.Z.value > 0)
                this.newZ = dataStore.myPlayer.Z //Quickfix by HighGamer
            else
                this.newZ = Coord.fromData(1000) //Quickfix by HighGamer
            dataStore.myPlayer.updateCoords(this.newX, this.newY, this.newZ)
        }
        dataStore.clearLocationData()
    }
}

module.exports = PlayerTeleportedOrRevivedPacket