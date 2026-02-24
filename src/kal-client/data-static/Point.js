const { Coord } = require('../data-types')

module.exports = class Point {
    constructor(coordX, coordY, coordZ) {
        this.X = coordX
        this.Y = coordY
        this.Z = coordZ
    }
    //Fixed all Z Coords -HighGamer
    static D1LeftDownEnd() { return new this(Coord.fromValue(50050), Coord.fromValue(33831), Coord.fromValue(19993)) }
    static D1TopRightEnd() { return new this(Coord.fromValue(52922), Coord.fromValue(41617), Coord.fromValue(19993)) }
    static D1Entrance() { return new this(Coord.fromValue(282488), Coord.fromValue(236800), Coord.fromValue(19405)) }
    static D1Exit() { return new this(Coord.fromValue(50100), Coord.fromValue(34100), Coord.fromValue(20476)) }
    
    static D2LeftDownEnd() { return new this(Coord.fromValue(900), Coord.fromValue(1063), Coord.fromValue(19993)) }
    static D2TopRightEnd() { return new this(Coord.fromValue(7652), Coord.fromValue(11000), Coord.fromValue(19993)) }
    static D2Entrance() { return new this(Coord.fromValue(242742), Coord.fromValue(298052), Coord.fromValue(34739)) }
    static D2Exit() { return new this(Coord.fromValue(920), Coord.fromValue(1332), Coord.fromValue(20476)) }
    
    static D3LeftDownEnd() { return new this(Coord.fromValue(5000), Coord.fromValue(7500), Coord.fromValue(30002)) }
    static D3TopRightEnd() { return new this(Coord.fromValue(60000), Coord.fromValue(40000), Coord.fromValue(30002)) } 
    static D3Entrance() { return new this(Coord.fromValue(281321), Coord.fromValue(250226), Coord.fromValue(16260)) }
    static D3Exit() { return new this(Coord.fromValue(53120), Coord.fromValue(17856), Coord.fromValue(30002)) }
    
    static D3LordRoomLeftDownEnd() { return new this(Coord.fromValue(55845), Coord.fromValue(7590), Coord.fromValue(30799)) }
    static D3LordRoomTopRightEnd() { return new this(Coord.fromValue(58785), Coord.fromValue(10470), Coord.fromValue(30799)) }
    static D3LordTeleportMonument() { return new this(Coord.fromValue(57369), Coord.fromValue(7708), Coord.fromValue(29999)) }
    
    static Geum() { return new this(Coord.fromValue(265280), Coord.fromValue(285281), Coord.fromValue(22650)) }
    static Fort() { return new this(Coord.fromValue(268147), Coord.fromValue(242539), Coord.fromValue(19630)) }
    static StatueNearD3() { return new this(Coord.fromValue(280968), Coord.fromValue(248913), Coord.fromValue(16390)) }
    static Pub() { return new this(Coord.fromValue(255563), Coord.fromValue(289434), Coord.fromValue(27070)) }

    static fromValues(x, y, z) { return new this(Coord.fromValue(x), Coord.fromValue(y), Coord.fromValue(z))}
}