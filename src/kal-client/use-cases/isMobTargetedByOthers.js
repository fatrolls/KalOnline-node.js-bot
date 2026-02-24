module.exports = function (kalClient, mob) {
    const otherClients = kalClient.getOtherClients()
    try {
        otherClients.forEach(client => {
            const singleMobBotDaemon = client.daemons.get("SingleMobBot")
            const target = singleMobBotDaemon.currentTarget
            if (target && target.Id.value === mob.Id.value) throw ""
        })
    } catch (xd) {
        return true
    }
    return false
}