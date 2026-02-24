const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const Utils = require('../use-cases/Utils')
const ItemsToSellIndexes = require('../data-static/ItemsToSellIndexes')
const { UInt16 } = require('../data-types')

module.exports = class AutoSellItems extends Daemon {

    isActive() {
        return this.kalClient.settings.autoSellItems
    }

    async onTimeTick() {
        if (!this.isActive()) return

        const { settings, dataStore, usecases } = this.kalClient
        const { myPlayer, inventoryItems } = dataStore
        
        if (!myPlayer || inventoryItems.size < settings.inventoryCapacity) return
        
        //Without this the AutoRevive could stop working
        if(myPlayer.isReviving || myPlayer.isRevived || myPlayer.isKneeling || (dataStore.myCharacterInfo.healthPoints && dataStore.myCharacterInfo.healthPoints.value <= 0)) {
            this.kalClient.exclusiveDaemon = null
            return
        }
        //Items that are geon or equipped or bounded or not in the list to sell.. make inventory size too big
        let badItemCount = Array.from(dataStore.inventoryItems.values()).filter(item => item.Index.value == 31 || item.isEquipped || item.isBounded || !ItemsToSellIndexes.includes(item.Index.value)).length
        let goodItemCount = inventoryItems.size - badItemCount
                
        if(goodItemCount == 0 && (badItemCount >= settings.inventoryCapacity)) return
        
        if (this.kalClient.exclusiveDaemon) return
        this.kalClient.exclusiveDaemon = this
        this.kalClient.daemons.get("SingleMobBot").justSoldItems = true //quickfix for SingleMobBot getting glitched in non-stop molving loop -HighGamer
        await this.sell()
    }

    async sell() {
        const { settings, dataStore, usecases } = this.kalClient
        const { myPlayer, inventoryItems } = dataStore
        const previousPosition = usecases.GetMyPosition()
        
        //Without this the AutoRevive could stop working
        if(myPlayer.isReviving || myPlayer.isRevived || myPlayer.isKneeling || (dataStore.myCharacterInfo.healthPoints && dataStore.myCharacterInfo.healthPoints.value <= 0)) {
            this.kalClient.exclusiveDaemon = null
            return
        }
        
        //Items that are geon or equipped or bounded or not in the list to sell.. make inventory size too big
        let badItemCount = Array.from(dataStore.inventoryItems.values()).filter(item => item.Index.value == 31 || item.isEquipped || item.isBounded || !ItemsToSellIndexes.includes(item.Index.value)).length
        let goodItemCount = inventoryItems.size - badItemCount
        
        if(badItemCount >= settings.inventoryCapacity && goodItemCount == 0) {
            this.kalClient.exclusiveDaemon = null
            return
        }
                
        //Get what dungeon im in before doing any teleports or anything.
        let dungeon = usecases.GetDungeonImIn()
        
        //For RequiemKal, teleport to Temp Fort.
        this.waitingForTeleport = true
        SendPackets.TakeOrFinishQuest.questToNpc(UInt16.fromValue(20044), UInt16.fromValue(2291)).send(this.kalClient.socket, dataStore)
        await this.waitForTeleport(5000) //5 second timeout
         
        //Without this the AutoRevive could stop working
        if(myPlayer.isReviving || myPlayer.isRevived || myPlayer.isKneeling || (dataStore.myCharacterInfo.healthPoints && dataStore.myCharacterInfo.healthPoints.value <= 0)) {
            this.kalClient.exclusiveDaemon = null
            return
        }
         
        const firstNearestNpc = usecases.GetNearestNpc()
        
        if (firstNearestNpc && Utils.DistanceBetween2D(myPlayer, firstNearestNpc) < settings.visibleRange) {
            usecases.GoToTarget(firstNearestNpc)
            usecases.SellItemsToNpc(firstNearestNpc.Id)
            
            let isDungeonNow = usecases.GetDungeonImIn()
                
            if (!isDungeonNow && dungeon) {
	        this.waitingForTeleport = true
                usecases.GoToTarget(dungeon.entrance)
                await this.waitForTeleport()
	        for(let i=0 ; i<4 ; i++) usecases.ButtonActions.goUnderground()
            }
            usecases.GoToTarget(previousPosition)
            this.kalClient.exclusiveDaemon = null
            return
        }

        //Without this the AutoRevive could stop working
        if(myPlayer.isReviving || myPlayer.isRevived || myPlayer.isKneeling || (dataStore.myCharacterInfo.healthPoints && dataStore.myCharacterInfo.healthPoints.value <= 0)) {
            this.kalClient.exclusiveDaemon = null
            return
        }

        let isDungeonNow = usecases.GetDungeonImIn()
        if (isDungeonNow && dungeon) {
            this.waitingForTeleport = true
            usecases.GoToTarget(dungeon.exit)
            await this.waitForTeleport()
        }

        const nearestCity = usecases.GetNearestCity()
        usecases.GoToTarget(nearestCity)
        const nearestNpc = await this.getNearestNpcAfterMove()
        usecases.GoToTarget(nearestNpc)
        usecases.ButtonActions.syncPosition()
        usecases.SellItemsToNpc(nearestNpc.Id)
        let isDungeonNow2 = usecases.GetDungeonImIn()
        
        if (!isDungeonNow2 && dungeon) {
            this.waitingForTeleport = true
            usecases.GoToTarget(dungeon.entrance)
            await this.waitForTeleport()
            for(let i=0 ; i<4 ; i++) usecases.ButtonActions.goUnderground()
        }
        usecases.GoToTarget(previousPosition)
        this.kalClient.exclusiveDaemon = null
    }

    getNearestNpcAfterMove() {
        const { settings, dataStore, usecases } = this.kalClient
        const { myPlayer, inventoryItems } = dataStore
        return new Promise((resolve, reject) => {
            let nearestNpc
            const interval = setInterval(() => {
                nearestNpc = usecases.GetNearestNpc()
                if (nearestNpc && Utils.DistanceBetween2D(myPlayer, nearestNpc) < settings.visibleRange) {
                    clearInterval(interval)
                    resolve(nearestNpc)
                }
            }, 0)
        })
    }
}