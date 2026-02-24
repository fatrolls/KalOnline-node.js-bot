const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const AllSkills = require('../data-static/skills')
const SkillTypes = require('../data-static/skills/SkillTypes')

module.exports = class SpamKick extends Daemon {

    isActive() {
        return this.kalClient.settings.spamKick
    }

    onTimeTick() {
        if (!this.isActive()) return

        const prevPlayer = this.playerToKick
        this.playerToKick = this.kalClient.usecases.GetPlayerForSpamKick()
        if (this.playerToKick) {
            if (!prevPlayer)
                for (let i = 0; i < 10; ++i)
                    SendPackets.AskDuel.playerId(this.playerToKick.Id).send(this.kalClient.socket, this.kalClient.dataStore)
            SendPackets.AskDuel.playerId(this.playerToKick.Id).send(this.kalClient.socket, this.kalClient.dataStore)
        }
    }
}