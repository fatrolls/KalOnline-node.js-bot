const Point = require('./Point')

module.exports = class Area {

    constructor(leftDownPoint, topRightPoint) {
        this.leftDownPoint = leftDownPoint
        this.topRightPoint = topRightPoint
    }

    containsPoint(point) {
        return point.X.value > this.leftDownPoint.X.value &&
            point.Y.value > this.leftDownPoint.Y.value &&
            point.X.value < this.topRightPoint.X.value &&
            point.Y.value < this.topRightPoint.Y.value
    }

    static D1() { return new this(Point.D1LeftDownEnd(), Point.D1TopRightEnd()) }
    static D2() { return new this(Point.D2LeftDownEnd(), Point.D2TopRightEnd()) }
    static D3() { return new this(Point.D3LeftDownEnd(), Point.D3TopRightEnd()) }
    static D3LordRoom() { return new this(Point.D3LordRoomLeftDownEnd(), Point.D3LordRoomTopRightEnd()) }
}