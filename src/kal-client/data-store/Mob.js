const { Coord } = require('../data-types')
class Mob {

    constructor(Id, Class, X, Y, Z) {
        this.Id = Id
        this.Class = Class
        this.X = X
        this.Y = Y
        this.Z = Z
        this.isKneeling = false
    }

    static fromMobAppearPacket(packet) {
        return new this(packet.mobId, packet.mobClass, packet.mobX, packet.mobY, packet.mobZ)
    }

    updateCoordsByMove(moveX, moveY, moveZ) {
        this.X = Coord.plus(this.X, moveX)
        this.Y = Coord.plus(this.Y, moveY)
        this.Z = Coord.plus(this.Z, moveZ)
    }
}

module.exports = Mob