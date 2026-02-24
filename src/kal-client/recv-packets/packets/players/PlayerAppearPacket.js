const RecvPacket = require('../RecvPacket')
const Player = require('../../../data-store/Player')
const { Id, UInt8, UInt16, StringNT, Coord, PlayerClass } = require('../../../data-types')

class PlayerAppearPacket extends RecvPacket {

    constructor(data) {
        super()
        
        const packetLength = data.length
        //console.log("appearpacketsize = " + packetLength);      
        if(packetLength < 8) {
            this.playerId = Id.fromData(data.slice(3, 3+4))
	    this.playerName = StringNT.fromValue("a")
	    this.playerClass = 0
	    this.playerX = 0
	    this.playerY = 0
	    this.playerZ = 0
	    this.fake = true
	    return
        }
        
        this.playerId = Id.fromData(data.slice(3, 3+4))
        this.playerName = StringNT.fromData(data.slice(7))
        const playerClassIndex = 7+this.playerName.data.length

        if(packetLength >= playerClassIndex+9+4) {
            this.playerClass = PlayerClass.fromData(data.slice(playerClassIndex, playerClassIndex+1))
            this.playerX = Coord.fromData(data.slice(playerClassIndex+1, playerClassIndex+1+4))
            this.playerY = Coord.fromData(data.slice(playerClassIndex+5, playerClassIndex+5+4))
            this.playerZ = Coord.fromData(data.slice(playerClassIndex+9, playerClassIndex+9+4))
            this.fake = false
        } else {
            this.playerClass = 0
            this.playerX = 0
            this.playerY = 0
            this.playerZ = 0
            this.fake = true
        }
    }

    updateDataStore(dataStore) {
        if (!this.fake)
            dataStore.addPlayer(Player.fromPlayerAppearPacket(this))
    }
}

module.exports = PlayerAppearPacket