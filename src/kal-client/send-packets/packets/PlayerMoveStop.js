const PlayerMove = require('./PlayerMove')
const Headers = require('../headers')

class PlayerMoveStop extends PlayerMove {

    getPacketHeader() {
        return Headers.MOVE_STOP
    }
}

module.exports = PlayerMoveStop