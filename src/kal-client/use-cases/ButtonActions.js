const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const { Coord, MoveCoord, QuestId, Id, ItemIndex, UInt8, UInt16, UInt32 } = require('../data-types')
const Npcs = require('../data-static/npcs')

module.exports = class ButtonActions {

    constructor(socket, dataStore, settings, usecases) {
        this.socket = socket
        this.dataStore = dataStore
        this.settings = settings
        this.usecases = usecases
        this.syncPosition = this.syncPosition.bind(this)
        this.goOverground = this.goOverground.bind(this)
        this.goUnderground = this.goUnderground.bind(this)
        this.moveLeft = this.moveLeft.bind(this)
        this.moveRight = this.moveRight.bind(this)
        this.moveUp = this.moveUp.bind(this)
        this.moveDown = this.moveDown.bind(this)
        this.danceParty = this.danceParty.bind(this)
    }

    syncPosition() {
        SendPackets.PlayerMove.byX(MoveCoord.fromValue(5)).send(this.socket, this.dataStore)
        SendPackets.Sit.Down().send(this.socket, this.dataStore)
        SendPackets.PlayerMove.byX(MoveCoord.fromValue(5)).send(this.socket, this.dataStore)
        SendPackets.Sit.Up().send(this.socket, this.dataStore)
        SendPackets.PlayerMoveStop.byX(MoveCoord.fromValue(-5)).send(this.socket, this.dataStore)
        console.log("My Position = [" + this.dataStore.myPlayer.X.value + "]["+ this.dataStore.myPlayer.Y.value + "][" + this.dataStore.myPlayer.Z.value + "]")
    }

    goOverground() {
        SendPackets.PlayerMove.byZ(MoveCoord.fromValue(-this.settings.goUndergroundCoordVal)).send(this.socket, this.dataStore)
        SendPackets.PlayerMoveStop.byZ(MoveCoord.fromValue(-this.settings.goUndergroundCoordVal)).send(this.socket, this.dataStore)
    }

    goUnderground() {
        SendPackets.PlayerMove.byZ(MoveCoord.fromValue(this.settings.goUndergroundCoordVal)).send(this.socket, this.dataStore)
        SendPackets.PlayerMoveStop.byZ(MoveCoord.fromValue(this.settings.goUndergroundCoordVal)).send(this.socket, this.dataStore)
    }

    moveLeft() {
        SendPackets.PlayerMove.byX(MoveCoord.fromValue(-this.settings.moveCoordVal)).send(this.socket, this.dataStore)
        SendPackets.PlayerMoveStop.byX(MoveCoord.fromValue(-this.settings.moveCoordVal)).send(this.socket, this.dataStore)
    }

    moveRight() {
        SendPackets.PlayerMove.byX(MoveCoord.fromValue(this.settings.moveCoordVal)).send(this.socket, this.dataStore)
        SendPackets.PlayerMoveStop.byX(MoveCoord.fromValue(this.settings.moveCoordVal)).send(this.socket, this.dataStore)
    }

    moveUp() {
        SendPackets.PlayerMove.byY(MoveCoord.fromValue(this.settings.moveCoordVal)).send(this.socket, this.dataStore)
        SendPackets.PlayerMoveStop.byY(MoveCoord.fromValue(this.settings.moveCoordVal)).send(this.socket, this.dataStore)
    }

    moveDown() {
        SendPackets.PlayerMove.byY(MoveCoord.fromValue(-this.settings.moveCoordVal)).send(this.socket, this.dataStore)
        SendPackets.PlayerMoveStop.byY(MoveCoord.fromValue(-this.settings.moveCoordVal)).send(this.socket, this.dataStore)
    }
    
    danceParty() {
    	/*
    	this.skillId = UInt8.fromValue(1)
        for(var player of this.dataStore.players.entries()) {
            var key = player[0],
                value = player[1];
        	SendPackets.CastSkillAnimation.newCastSkillAnimation(this.skillId, UInt32.fromValue(key)).send(this.socket, this.dataStore)
        }
        */
        
        //console.log("moving")
        //this.usecases.GoToXYZ(Coord.fromValue(269700), Coord.fromValue(240000), Coord.fromValue(10000))
        const nearestNpc = this.usecases.GetNearestNpc()
        this.usecases.GoToTarget(nearestNpc)
        //Sell all items
        this.usecases.SellItemsToNpc(nearestNpc.Id)
        
        let startBuyTime = Date.now()
        
        while(true) {
            //Sleep 2000 milliseconds per buy.
            if(Date.now() - startWalkTime < 2000) continue 
                startWalkTime = Date.now()

            //Polish stones + defense / evasion / accuracy
            if(counter == 0)
                SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(481), 1).send(this.socket, this.dataStore)
            if(counter == 1)
                SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(220), 1).send(this.socket, this.dataStore)
            if(counter == 2)
                SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(221), 1).send(this.socket, this.dataStore)
            if(counter == 3)
                SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(222), 1).send(this.socket, this.dataStore)

            //Polish stones + defense / evasion / accuracy, 100 tax
            if(counter == 4)
                SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(481), 1, 100).send(this.socket, this.dataStore)
            if(counter == 5)
                SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(220), 1, 100).send(this.socket, this.dataStore)
            if(counter == 6)
               SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(221), 1, 100).send(this.socket, this.dataStore)
            if(counter == 7)
               SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(222), 1, 100).send(this.socket, this.dataStore)
            //magic / attack talisman
            if(counter == 8)
               SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(218), 1).send(this.socket, this.dataStore)
            if(counter == 9)
               SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(219), 1).send(this.socket, this.dataStore)
            if(counter == 10)
               SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(218), 1, 100).send(this.socket, this.dataStore)
            if(counter == 11)
               SendPackets.BuyItem.fromNpc(nearestNpc.Id, ItemIndex.fromValue(219), 1, 100).send(this.socket, this.dataStore)
            counter++
            if(counter > 11) break
        }
    }

    forceParty(playerName) {
        const player = this.dataStore.getPlayerByName(playerName)
        if (!player) return
        SendPackets.AcceptParty.accept(player.Id).send(this.socket, this.dataStore)
    }

    forceDuel(playerName) {
        const player = this.dataStore.getPlayerByName(playerName)
        if (!player) return
        SendPackets.AskDuel.playerId(player.Id).send(this.socket, this.dataStore)
        SendPackets.AcceptDuel.accept(player.Id).send(this.socket, this.dataStore)
    }
}