const { Coord, PlayerStat } = require('../data-types')
class Player {

    constructor(Id, Name, Class, X, Y, Z, Speed = PlayerStat.fromValue(0)) {
        this.Id = Id
        this.Name = Name
        this.Class = Class
        this.X = X
        this.Y = Y
        this.Z = Z
        this.SavedZ = Z
        this.Speed = Speed
        this.isKneeling = false
        this.isRevived = false
        this.isReviving = false
        this.dontUseZCoordinate = false
        this.hasMoved = false
        this.isMovementProcessed = true
    }

    static fromPlayerAppearPacket(packet) {
        return new this(packet.playerId, packet.playerName, packet.playerClass, packet.playerX, packet.playerY, packet.playerZ)
    }
    
    updateCoordsByMove(moveX, moveY, moveZ) {
        this.X = Coord.plus(this.X, moveX)
        this.Y = Coord.plus(this.Y, moveY)
        this.Z = Coord.plus(this.Z, moveZ)
        this.isMovementProcessed = true
    }

    updateCoords(newX, newY, newZ) {
        this.X = newX
        this.Y = newY
        this.Z = newZ
        this.isMovementProcessed = true
    }
}

module.exports = Player