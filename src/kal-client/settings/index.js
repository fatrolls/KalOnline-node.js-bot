const Mobs = require('../data-static/Mobs')
const SpeedHackValues = require('../data-static/SpeedHackValues')
const libui = require('libui-node')
const TeleportPoints = require('../data-static/TeleportPoints')
const MissionLetters = require('../data-static/items/MissionLetters')
const DailyQuests = require('../data-static/DailyQuests')
const TeleportStatues = require('../data-static/TeleportStatues')
const RepeatableQuests = require('../data-static/RepeatableQuests')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

class KalClientSettings {

    constructor(kalClient) {
        this.daemons = kalClient.daemons
        this.socket = kalClient.socket
        this.dataStore = kalClient.dataStore
        this.kalClient = kalClient
        this.attackHack = true
        this.useAttackHackProtection = true //use attack hack protection not to attack monsters too far away with attack hack
        this.noSkillsLowMana = true //don't use skills if mana less then 25%, protection against auto-bans
        this.noMultiSkillAttack = true //don't use all 3 phases for multi-skills like PWW, only uses last skill in PWW.
        this.useAutoUnderground = true
        this.pickUpDrop = true
        this.moveToDropsAround = false
        this.pickUpDropNoCooldown = false
        this.autoBeheading = true
        this.beheadOnlyTarget = false
        this.autoAFKWalker = false
        this.isWoodenBoxOpener = false
        this.autoRebuff = false
        this.areaBot = false
        this.useSingleMobSkillsWithAreaBot = false
        this.antiDie = true
        this.useTargetMonster = true
        //this.useSkillsGameFunction = false
        this.singleMobBotNoMoveAnimation = false
        this.noNormalAttack = false
        this.autoSellItems = false
        this.autoSendItems = false
        this.autoUseMedicines = true
        this.autoRevive = true
        this.autoPimpWeapon = false
        this.autoPimpArmor = false
        this.singleMobBot = false
        this.safeSingleMobBot = false
        this.healBot = false
        this.healBotPlayer = ""
        this.speedHack = false
        this.singleMobSelection = "21 Demon Water Dragon"
        this.beheadingDelay = 200 //200 milliseconds per behead.
        this.pickupDropDelay = 300 //300 milliseconds per pickup attempt.
        this.maxPickRange = 50 //50 x,y coordinates max pickup radius
        this.maxMoveToDropsRange = 200 //200 x,y coordinates max pickup radius for auto move to drops (will move)
        this.maxBeheadingRange = 200 //200 x,y coordinates max beheading radius.
        this.maxAttackHackRange = 50 //x,y coordinates when attackhack will activate (setting this too high will autoban on global)
        this.singleMobbotMaxDistanceWalk = 50 //how far do you have to be from target mob to walk again to it. (fix to walking too far glitch)
        this.maxAskDuelRange = 200
        this.areaBotMaxDistance = 200
        this.goUndergroundCoordVal = -120
        this.moveCoordVal = 30
        this.inventoryCapacity = 60
        this.speedHackValue = SpeedHackValues[3]
        this.visibleRange = 2500
        this.timeTickInterval = 5
        this.missionLettersAmount = 20
        this.teleportSpeedDelay = 450
        this.skillAnimationCooldownDelay = 1000
        this.skillCooldownOverwriteDelay = 0
        this.missionLettersSelectionIndex = 8
        this.autoLurer = false
        this.autoLurerMaxRange = 220
        this.autoLurerMinRange = 130
        this.spamKick = false
        this.spamKickPlayer = ""
        this.sendItemsMailBoxPlayerName = ""
        this.saveStatueNpcId = 13993
        this.missionLettersSelection = MissionLetters.keys()[this.missionLettersSelectionIndex]
        this.turnOffAllHacks = this.turnOffAllHacks.bind(this)
    }

    setupGui(gui) {
        this.gui = gui
        this.kalClient.gui = gui
        this.setupBoolOption(gui, "useAutoUndergroundCheckbox", "useAutoUnderground")
        this.setupDaemonActivator(gui, "attackHackCheckbox", "attackHack", "AttackHack")
        this.setupBoolOption(gui, "useAttackHackProtectionCheckbox", "useAttackHackProtection")
        this.setupBoolOption(gui, "noMultiSkillAttackCheckbox", "noMultiSkillAttack")
        this.setupBoolOption(gui, "noSkillsLowManaCheckbox", "noSkillsLowMana")
        this.setupDaemonActivator(gui, "pickUpDropCheckbox", "pickUpDrop", "PickUpDrop")
        this.setupBoolOption(gui, "moveToDropsAroundCheckbox", "moveToDropsAround")
        this.setupBoolOption(gui, "pickUpDropNoCooldownCheckbox", "pickUpDropNoCooldown")
        this.setupDaemonActivator(gui, "autoBeheadingCheckbox", "autoBeheading", "AutoBeheading")
        this.setupDaemonActivator(gui, "autoAFKWalkerCheckbox", "autoAFKWalker", "AutoAFKWalker")
        this.setupDaemonActivator(gui, "woodenBoxOpenerCheckbox", "isWoodenBoxOpener", "WoodenBoxOpener")
        this.setupBoolOption(gui, "beheadOnlyTargetCheckbox", "beheadOnlyTarget")
        this.setupDaemonActivator(gui, "autoRebuffCheckbox", "autoRebuff", "AutoRebuff")
        this.setupDaemonActivator(gui, "areaBotCheckbox", "areaBot", "AreaBot")
        this.setupBoolOption(gui, "useSingleMobSkillsWithAreaBotCheckbox", "useSingleMobSkillsWithAreaBot")
        this.setupBoolOption(gui, "antiDieCheckbox", "antiDie")
        this.setupBoolOption(gui, "useTargetMonster", "useTargetMonster")
        //this.setupBoolOption(gui, "useSkillsGameFunction", "useSkillsGameFunction")    
        this.setupBoolOption(gui, "singleMobBotNoMoveAnimationCheckbox", "singleMobBotNoMoveAnimation")
        this.setupBoolOption(gui, "noNormalAttackCheckbox", "noNormalAttack")
        this.setupDaemonActivator(gui, "autoSellItemsCheckbox", "autoSellItems", "AutoSellItems")
        this.setupDaemonActivator(gui, "autoSendItemsCheckbox", "autoSendItems", "AutoSendItems")
        this.setupDaemonActivator(gui, "autoUseMedicinesCheckbox", "autoUseMedicines", "AutoUseMedicines")
        this.setupDaemonActivator(gui, "autoReviveCheckbox", "autoRevive", "AutoRevive")
        this.setupDaemonActivator(gui, "autoPimpWeaponCheckbox", "autoPimpWeapon", "AutoPimp")
        this.setupDaemonActivator(gui, "autoPimpArmorCheckbox", "autoPimpArmor", "AutoPimp")
        this.setupDaemonActivator(gui, "singleMobBotCheckbox", "singleMobBot", "SingleMobBot")
        this.setupDaemonActivator(gui, "safeSingleMobBotCheckbox", "safeSingleMobBot", "SingleMobBot")
        this.setupDaemonActivator(gui, "speedHackCheckbox", "speedHack", "SpeedHack")
        this.setupDaemonActivator(gui, "healBotCheckbox", "healBot", "HealBot")
        this.setupDaemonActivator(gui, "autoLureCheckbox", "autoLurer", "AutoLurer")
        this.setupDaemonActivator(gui, "spamKickCheckbox", "spamKick", "SpamKick")

        gui.teleportPointsCombobox.onSelected(async () => {
            if (gui.teleportPointsCombobox.getSelected() == -1) return
            const selectedTeleportName = TeleportPoints.getAtIndexName(gui.teleportPointsCombobox.getSelected())
            
            //Can't teleport to dungeons if you already inside one.
            if((selectedTeleportName == "D1 Entrance" 
            || selectedTeleportName == "D2 Entrance"
            || selectedTeleportName == "D3 Entrance") 
            && this.kalClient.usecases.GetDungeonImIn()) return
            //Can't teleport to dungeons exit if you are outside dungeon.
            if((selectedTeleportName == "D1 Exit" 
            || selectedTeleportName == "D2 Exit"
            || selectedTeleportName == "D3 Exit")
            && !this.kalClient.usecases.GetDungeonImIn()) return
            
            if(selectedTeleportName == "D3 Lord") {
            	if(!this.kalClient.usecases.GetDungeonImIn()) {
            	    const D3Entrance = TeleportPoints.getAtIndex(TeleportPoints.getIndexOfKey("D3 Entrance"))
            	    this.daemons.get("WaitTeleport").waitingForTeleport = true
            	    this.kalClient.usecases.GoToTarget(D3Entrance)
            	    await this.daemons.get("WaitTeleport").waitForTeleport()
            	}
            }
            
            this.kalClient.usecases.GoToTarget(TeleportPoints.getAtIndex(gui.teleportPointsCombobox.getSelected()))
            this.kalClient.usecases.ButtonActions.syncPosition()
            gui.teleportPointsCombobox.setSelected(-1)
        })

        gui.skillAnimationTimeEntry.text = this.skillAnimationCooldownDelay
        gui.skillAnimationTimeEntry.onChanged(() => {
            this.skillAnimationCooldownDelay = parseInt(gui.skillAnimationTimeEntry.text)
        })
        
        gui.skillCooldownTimeEntry.text = this.skillCooldownOverwriteDelay
        gui.skillCooldownTimeEntry.onChanged(() => {
            this.skillCooldownOverwriteDelay = parseInt(gui.skillCooldownTimeEntry.text)
        })
        
        gui.singleMobSelectionCombobox.setSelected(Mobs.getIndexOfKey(this.singleMobSelection))
        gui.singleMobSelectionCombobox.onSelected(()=>{
            this.singleMobSelection = Mobs.getAtIndex(gui.singleMobSelectionCombobox.getSelected()).name
        })
        gui.speedHackCombobox.setSelected(SpeedHackValues.indexOf(this.speedHackValue))
        gui.speedHackCombobox.onSelected(() => {
            this.speedHackValue = SpeedHackValues[gui.speedHackCombobox.getSelected()]
            this.daemons.get("SpeedHack").onValueChanged()
        })
        gui.autoDailyQuestsCombobox.onSelected(() => {
            this.dailyQuest = Array.from(DailyQuests.values())[gui.autoDailyQuestsCombobox.getSelected()]
            this.daemons.get("AutoDailyQuests").setDailyQuest(this.dailyQuest)
        })
        gui.teleportSpeedEntry.text = this.teleportSpeedDelay
        gui.teleportSpeedEntry.onChanged(() => {
            this.teleportSpeedDelay = parseInt(gui.teleportSpeedEntry.text)
        })
        gui.missionLettersEntry.text = this.missionLettersAmount
        gui.missionLettersCombobox.setSelected(this.missionLettersSelectionIndex)
        gui.missionLettersButton.onClicked(() => {
            this.daemons.get("MissionLettersUser")
                .use(
                    Array.from(MissionLetters.values())[gui.missionLettersCombobox.getSelected()],
                    parseInt(gui.missionLettersEntry.text)
                )
        })
        gui.sendItemsPlayerEntry.onChanged(() => {
            this.sendItemsMailBoxPlayerName = gui.sendItemsPlayerEntry.text
        })
        gui.healBotPlayerEntry.onChanged(() => {
            this.healBotPlayer = gui.healBotPlayerEntry.text
        })
        gui.spamKickPlayerEntry.onChanged(() => {
            this.spamKickPlayer = gui.spamKickPlayerEntry.text
        })
        gui.repeatableQuestsCombobox.onSelected(() => {
            //Fake item spoofs
            //RecvPackets.NewItemInInventoryPacket.simulate(1618, 0, 1, this.socket, this.dataStore)
            //RecvPackets.NewItemInInventoryPacket.simulate(1619, 0, 1, this.socket, this.dataStore)
            //RecvPackets.NewItemInInventoryPacket.simulate(1620, 0, 1, this.socket, this.dataStore)
            this.repeatableQuest = Array.from(RepeatableQuests.values())[gui.repeatableQuestsCombobox.getSelected()]
            SendPackets.TakeOrFinishQuest.repeatableQuest(this.repeatableQuest.questId, this.repeatableQuest.questValueTwo).send(this.socket, this.dataStore)
        })
        gui.teleportStatueNpcIdEntry.text = this.saveStatueNpcId
        gui.teleportStatuesCombobox.onSelected(() => {
            this.teleportStatue = Array.from(TeleportStatues.values())[gui.teleportStatuesCombobox.getSelected()]
            console.log(this.teleportStatue)
            SendPackets.SaveStatue.Save(parseInt(this.teleportStatue), parseInt(gui.teleportStatueNpcIdEntry.text)).send(this.socket, this.dataStore)
        })
    }

    setupDaemonActivator(gui, checkboxKey, boolKey, daemonKey) {
        const checkbox = gui[checkboxKey]
        checkbox.checked = this[boolKey]
        checkbox.onToggled(()=>{
            if (checkbox.checked) this.daemons.get(daemonKey).onActivated()
            if (!checkbox.checked) this.daemons.get(daemonKey).onDeActivated()
            this[boolKey] = checkbox.checked
        })
    }

    setupBoolOption(gui, checkboxKey, boolKey) {
        const checkbox = gui[checkboxKey]
        checkbox.checked = this[boolKey]
        checkbox.onToggled(()=>this[boolKey] = checkbox.checked)
    }

    turnOffAllHacks() {
        this.speedHackValue = SpeedHackValues[0]
        this.daemons.get("SpeedHack").onValueChanged()
        Object.keys(this).forEach(key => {
            if (typeof(this[key]) === "boolean") {
                this[key] = false
            }
        })
        Object.keys(this.gui).forEach(key => {
            if (this.gui[key] instanceof libui.UiCheckbox) {
                this.gui[key].checked = false
            }
        })
    }
}

module.exports = KalClientSettings