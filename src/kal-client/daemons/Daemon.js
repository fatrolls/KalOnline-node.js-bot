const RecvPackets = require('../recv-packets/packets')

module.exports = class Daemon {

    constructor(kalClient) {
        this.kalClient = kalClient
    }

    isActive() {
        return false
    }

    onActivated() {
    }

    onDeActivated() {
    }

    onTimeTick() {
    }

    onSendPacketReaction(packet) {
    }

    onRecvPacketReaction(packet) {
        if (packet instanceof RecvPackets.FinishedLoading) {
            this.waitingForTeleport = false
        }
    }

    waitForTeleport(timeout = 0) {
        this.timeoutTimer = new Date().getTime()
        return new Promise((resolve, reject) => {
            const interval = setInterval(() => {
                if (!this.waitingForTeleport || (timeout != 0 && (new Date().getTime() - this.timeoutTimer) > timeout)) {
                    clearInterval(interval)
                    resolve()
                }
            }, 0)
        })
    }
}