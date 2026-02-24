module.exports = class Daemon {

    constructor(kalClients, serverGui, serverSettings, usecases) {
        this.kalClients = kalClients
        this.serverGui = serverGui
        this.serverSettings = serverSettings
        this.usecases = usecases
    }

    isActive() {
        return false
    }

    onTimeTick() {
    }

    onSendPacketReaction(kalClient, packet) {
    }

    onRecvPacketReaction(kalClient, packet) {
    }
}