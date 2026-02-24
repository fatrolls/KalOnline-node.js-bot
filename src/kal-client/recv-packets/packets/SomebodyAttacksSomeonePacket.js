const RecvPacket = require('./RecvPacket')
const { Id, Damage } = require('../../data-types')

class SomebodyAttacksSomeonePacket extends RecvPacket {

    constructor(data) {
        super(data)
        this.attackerId = Id.fromData(data.slice(3, 3+4))
        this.targetId = Id.fromData(data.slice(7, 7+4))
        this.damage = Damage.fromData(data.slice(11, 11+4))
    }

    updateDataStore(dataStore) {
        const { myPlayer } = dataStore
        if (!myPlayer) return
        if (this.targetId.value === myPlayer.Id.value) {
            dataStore.myCharacterInfo.damaged(this.damage.value)
        }
    }
}

module.exports = SomebodyAttacksSomeonePacket