
module.exports = class UseCases {

    constructor(kalClients) {
        this.kalClients = kalClients
        this.turnOffAllHacks = this.turnOffAllHacks.bind(this)
        this.teleportOrMoveAllToAnyTown = this.teleportOrMoveAllToAnyTown.bind(this)
    }

    turnOffAllHacks() {
        this.kalClients.forEach(client => {
            client.settings.turnOffAllHacks()
        })
    }

    teleportOrMoveAllToAnyTown() {
        this.kalClients.forEach(client => async() => {
            if (!client.usecases.ItemUser.teleportToAnyTown()) {
                client.usecases.goToNearestCity()
            }
        })
    }
}