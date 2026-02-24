const Daemon = require('./Daemon')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class WaitTeleport extends Daemon {
    isActive() {
        return true
    }
}