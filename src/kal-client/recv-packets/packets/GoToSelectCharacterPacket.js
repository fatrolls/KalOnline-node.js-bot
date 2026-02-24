const RecvPacket = require('./RecvPacket')

class GoToSelectCharacterPacket extends RecvPacket {

    updateDataStore(dataStore) {
        dataStore.clearAllData()
    }
}

module.exports = GoToSelectCharacterPacket