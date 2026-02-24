const RecvPacket = require('../RecvPacket')
const Mob = require('../../../data-store/Mob')
const { MobClass, Id, Coord } = require('../../../data-types')

class MobAppearPacket extends RecvPacket {

    constructor(data) {
        super()
        this.mobClass = MobClass.fromData(data.slice(3, 3+2))
        this.mobId = Id.fromData(data.slice(5, 5+4))
        this.mobX = Coord.fromData(data.slice(9, 9+4))
        this.mobY = Coord.fromData(data.slice(13, 13+4))
        //TODO: Mobs don't appear with Z coord -HighGamer
        //console.log("mob appear: ");console.log(data)
        //console.log(`Header ${data[2].toString(16)}`)
    }

    updateDataStore(dataStore) {
        const { myPlayer } = dataStore
        if(!myPlayer) return
        this.mobZ = myPlayer.Z //TODO: Quickfix by HighGamer :D
        dataStore.addMob(Mob.fromMobAppearPacket(this))
    }
}

module.exports = MobAppearPacket