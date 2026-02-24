const Mobs = require('../data-static/Mobs')
const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const Utils = require('../use-cases/Utils')

module.exports = class AutoDailyQuests extends Daemon {

    isActive() {
        return this.dailyQuest !== undefined
    }

    onTimeTick() {
        if (!this.isActive()) return

        const { settings, dataStore, usecases } = this.kalClient
        const { myPlayer } = dataStore
        if (!myPlayer || this.mobsLeft > 0) return
        if (this.kalClient.exclusiveDaemon) return
        this.kalClient.exclusiveDaemon = this
        this.finishQuest()
    }

    onRecvPacketReaction(packet) {
        super.onRecvPacketReaction(packet)
        if (!this.isActive()) return
        
        if (packet instanceof RecvPackets.QuestProgressPacket) {
            if (packet.questId.value === this.dailyQuest.questId.value)
                this.mobsKilled[packet.subType.value] = packet.killedMobsCount.value;
                
                var totalMobsKilled = 0;
                for(var mob in this.mobsKilled)
                    totalMobsKilled += this.mobsKilled[mob];
                 
                 //Switch to next monster for daily quest
                 if(this.dailyQuest.requireKills.length > (this.onMobs + 1) && this.dailyQuest.requireKills[this.onMobs] == packet.killedMobsCount.value) {
                     this.onMobs += 1;
 
                     if(this.dailyQuest.mobsToKill !== undefined && this.dailyQuest.mobsToKill.length >= (this.onMobs + 1)) {
                         var mob = Array.from(Mobs.values()).find(mob => mob.classValue == (this.dailyQuest.mobsToKill.length > 0 ? this.dailyQuest.mobsToKill[this.onMobs] : 0))
                         if(mob !== undefined) {
                             var mobSelected = Mobs.getIndexOfKey(mob.name)
                             this.kalClient.settings.gui.singleMobSelectionCombobox.setSelected(mobSelected)
                         }
                     }
                 }
                 
                this.mobsLeft = this.dailyQuest.numberOfMobs - totalMobsKilled;    
        } else if (packet instanceof RecvPackets.NpcAppearPacket) {
            if (!this.dailyQuest) return
            if (packet.npcIndex.value === this.dailyQuest.npcStaticData.npcIndex.value) {
                this.waitingForNpcAppear = false
            }
        } else if (packet instanceof RecvPackets.FinishedLoading) {
            this.waitingForTeleport = false
        }
    }

    setDailyQuest(dailyQuest) {
        this.dailyQuest = dailyQuest
        this.kalClient.exclusiveDaemon = this

        //Set the monster correctly to the first you need to kill.
        if(this.dailyQuest.mobsToKill !== undefined && this.dailyQuest.mobsToKill.length > 0) {
            var mob = Array.from(Mobs.values()).find(mob => mob.classValue == (this.dailyQuest.mobsToKill.length > 0 ? this.dailyQuest.mobsToKill[0] : 0))
                        
            if(mob != undefined) {
            	var mobSelected = Mobs.getIndexOfKey(mob.name)
                this.kalClient.settings.gui.singleMobSelectionCombobox.setSelected(mobSelected)
            }
        }
        
        this.finishQuest()
    }

    async finishQuest() {
        const { settings, dataStore, socket,  usecases } = this.kalClient
        const { myPlayer, inventoryItems } = dataStore
        const dailyQuest = this.dailyQuest
        const npcStaticData = dailyQuest.npcStaticData
        const previousPosition = usecases.GetMyPosition()
        
        const dungeon = usecases.GetDungeonImIn()
        if (dungeon) {
            this.waitingForTeleport = true
            usecases.GoToTarget(dungeon.exit)
            await this.waitForTeleport()
        }
        
        usecases.GoToXYZ(npcStaticData.npcX, npcStaticData.npcY, npcStaticData.npcZ)
        let questNpc = this.findQuestNpc()
        if (!questNpc) await this.waitForNpcAppear()
        questNpc = this.findQuestNpc()
        if (!questNpc) throw "Kurwa nie ma npca"
        SendPackets.TakeOrFinishQuest.questToNpc(dailyQuest.questId, questNpc.Id).send(socket, dataStore)
        SendPackets.TakeOrFinishQuest.questToNpc(dailyQuest.questId, questNpc.Id).send(socket, dataStore)
        SendPackets.AbandonQuest.questId(dailyQuest.questId).send(socket, dataStore)
        SendPackets.TakeOrFinishQuest.questToNpc(dailyQuest.questId, questNpc.Id).send(socket, dataStore)
        this.mobsLeft = dailyQuest.numberOfMobs
        this.mobsKilled = new Array()
        this.onMobs = 0;
        
        //Setup first-monseter to kill
        if(this.dailyQuest.mobsToKill != undefined && this.dailyQuest.mobsToKill.length > 0) {
            var mob = Array.from(Mobs.values()).find(mob => mob.classValue == (this.dailyQuest.mobsToKill.length > 0 ? this.dailyQuest.mobsToKill[0] : 0))
                        
            if(mob != undefined) {
            	var mobSelected = Mobs.getIndexOfKey(mob.name)
                this.kalClient.settings.gui.singleMobSelectionCombobox.setSelected(mobSelected)
            }
        }
        
        if (dungeon) {
            this.waitingForTeleport = true
            usecases.GoToTarget(dungeon.entrance)
            await this.waitForTeleport()
            for(let i=0 ; i<4 ; i++) usecases.ButtonActions.goUnderground()
        }

        usecases.GoToTarget(previousPosition)
        this.kalClient.exclusiveDaemon = null
    }

    findQuestNpc() {
        const dataStore = this.kalClient.dataStore
        if (!this.dailyQuest) return
        const neededIndex = this.dailyQuest.npcStaticData.npcIndex
        return Array.from(dataStore.npcs.values()).find(npc=>npc.Index.value === neededIndex.value)
    }

    waitForNpcAppear() {
        return new Promise((resolve, reject) => {
            this.waitingForNpcAppear = true
            const interval = setInterval(() => {
                if (!this.waitingForNpcAppear) {
                    clearInterval(interval)
                    resolve()
                }
            }, 0)
        })
    }
}