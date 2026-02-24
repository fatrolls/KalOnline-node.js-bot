const Area = require('./Area')
const Point = require('./Point')

class Dungeon {

    constructor(area, entrance, exit) {
        this.area = area
        this.entrance = entrance
        this.exit = exit
    }

    static D1() { return new this(Area.D1(), Point.D1Entrance(), Point.D1Exit()) }
    static D2() { return new this(Area.D2(), Point.D2Entrance(), Point.D2Exit()) }
    static D3() { return new this(Area.D3(), Point.D3Entrance(), Point.D3Exit()) }
    static D3LordRoom() { return new this(Area.D3LordRoom(), Point.D3Entrance(), Point.D3Exit()) }
}

module.exports = [
    Dungeon.D1(),
    Dungeon.D2(),
    Dungeon.D3(),
    Dungeon.D3LordRoom()
]