const Daemon = require('./Daemon')
const InventoryItem = require('../data-store/InventoryItem')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class MissionLettersUser extends Daemon {

    constructor(kalClient) {
        super(kalClient)
        this.use = this.use.bind(this)
    }

    isActive() {
        return this.letterInfo != undefined
    }

    onTimeTick() {
        if (!this.isActive()) return

        if (this.kalClient.usecases.ItemUser.useItem(this.letterInfo)) {
            this.currentInventorySize--
        }
    }

    onRecvPacketReaction(packet) {
        if (!this.isActive()) return

        if (packet instanceof RecvPackets.ItemAmountUpdatedInInventoryPacket) {
            this.buyNextItem()
        }
    }

    use(letterInfo, count) {
        this.lettersLeft = count
        this.letterInfo = letterInfo
        this.currentInventorySize = this.kalClient.dataStore.inventoryItems.size
        this.buyNextItem()
    }

    buyNextItem() {
        const { usecases, dataStore, socket, settings} = this.kalClient
        const { inventoryItems } = dataStore
        const nearestNpc = usecases.GetNearestNpc()
        if (!nearestNpc) return

        while(this.currentInventorySize < settings.inventoryCapacity && this.lettersLeft > 0 ) {
            SendPackets.BuyItem.fromNpc(nearestNpc.Id, this.letterInfo.Index).send(socket, dataStore)
            this.currentInventorySize++
            this.lettersLeft--
        }
    }
}