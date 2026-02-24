const Point = require('./Point')
const MobAreas = require('./MobAreas')

const teleportPointsArray = [
    ["D1 Entrance", Point.D1Entrance()],
    ["D1 Exit", Point.D1Exit()],
    ["D2 Entrance", Point.D2Entrance()],
    ["D2 Exit", Point.D2Exit()],
    ["D3 Entrance", Point.D3Entrance()],
    ["D3 Exit", Point.D3Exit()],
    ["Geum", Point.Geum()],
    ["Fort", Point.Fort()],
]

const TeleportPoints = new Map(
    teleportPointsArray.concat(Array.from(MobAreas.entries()))
)

TeleportPoints.getAtIndex = (index) => {
    const iterator = TeleportPoints.values()
    let value = iterator.next().value
    for(let i = 0 ; i < index ; ++i )
        value = iterator.next().value
    return value
}

TeleportPoints.getAtIndexName = (index) => {
    const iterator = TeleportPoints.keys()
    let value = iterator.next().value
    for(let i = 0 ; i < index ; ++i )
        value = iterator.next().value
    return value
}

TeleportPoints.getIndexOfKey = (key) => {
    const iterator = TeleportPoints.keys()
    let curKey = iterator.next().value
    let index = 0
    while(curKey != key) {
        ++index
        curKey = iterator.next().value
    }
    return index
}

module.exports = TeleportPoints