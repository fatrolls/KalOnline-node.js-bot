const libui = require('libui-node')
const Mobs = require('../data-static/Mobs')
const DailyQuests = require('../data-static/DailyQuests')
const RepeatableQuests = require('../data-static/RepeatableQuests')
const TeleportStatues = require('../data-static/TeleportStatues')
const SpeedHackValues = require('../data-static/SpeedHackValues')
const TeleportPoints = require('../data-static/TeleportPoints')
const MissionLetters = require('../data-static/items/MissionLetters')

class KalClientTab extends libui.UiHorizontalBox {

    constructor(kalClient, tabName) {
        super()
        this.tab1 = new libui.UiForm()
        this.tab2 = new libui.UiForm()
        this.append(this.tab1, false)
        this.append(this.tab2, false)
        this.kalClient = kalClient
        this.tabName = tabName
        const { usecases } = kalClient
        this.padded = true
        this.setupNewCheckbox2("useAutoUndergroundCheckbox", "Auto Underground")
        this.setupNewCheckbox2("attackHackCheckbox", "Attack hack")
        this.setupNewCheckbox2("useAttackHackProtectionCheckbox", "Use Attack hack Protection")
        this.setupNewCheckbox2("noSkillsLowManaCheckbox", "No skills if [Mana < 25%]")
        this.setupNewCheckbox2("noMultiSkillAttackCheckbox", "Dont use Multi-Skill Attack")
        this.setupNewCheckbox2("pickUpDropCheckbox", "Pick up")
        this.setupNewCheckbox2("moveToDropsAroundCheckbox", "Move to drops around")
        this.setupNewCheckbox2("pickUpDropNoCooldownCheckbox", "Pick up [No Delay Can DC]")
        this.setupNewCheckbox2("autoBeheadingCheckbox", "Auto beheading")
        this.setupNewCheckbox2("beheadOnlyTargetCheckbox", "Behead only target mob")
        this.setupNewCheckbox2("autoRebuffCheckbox", "Auto rebuff")
        this.setupNewCheckbox2("areaBotCheckbox", "Area bot")
        this.setupNewCheckbox2("autoLureCheckbox", "Auto lure")
        this.setupNewCheckbox2("useSingleMobSkillsWithAreaBotCheckbox", "Use single mob skills with area bot")
        this.setupNewCheckbox2("autoSellItemsCheckbox", "Auto sell items")
        this.setupNewCheckbox2("autoSendItemsCheckbox", "Auto Send Items MailBox")
        this.setupNewCheckbox2("autoUseMedicinesCheckbox", "Auto use medicines")
        this.setupNewCheckbox2("autoReviveCheckbox", "Auto revive when dead")
        this.setupNewCheckbox2("antiDieCheckbox", "Anti Die")
        this.setupNewCheckbox2("autoPimpWeaponCheckbox", "Auto Pimp Weapon [Drop item]")
        this.setupNewCheckbox2("autoPimpArmorCheckbox", "Auto Pimp Armor [Drop item]")
        this.setupNewCheckbox2("singleMobBotNoMoveAnimationCheckbox", "Single Mob Bot [No Walk Animation]")
        this.setupNewCheckbox2("noNormalAttackCheckbox", "No Normal Attack")
        this.setupNewCheckbox2("autoAFKWalkerCheckbox", "Auto AFK Walker")
        this.setupNewCheckbox2("useTargetMonster", "Use Target Monster")
        //this.setupNewCheckbox2("useSkillsGameFunction", "Use In Game Skills [DONT USE THIS]")
        this.setupNewCheckbox2("woodenBoxOpenerCheckbox", "Wooden Box Opener")
        this.setupNewCheckbox("singleMobBotCheckbox", "Single mob bot")
        this.setupNewCheckbox("safeSingleMobBotCheckbox", "Safe Single mob bot")
        this.singleMobSelection()
        this.autoDailyQuest()
        this.repeatableQuests()
        this.teleportStatues()
        this.setupNewCheckbox("speedHackCheckbox", "Speed hack")
        this.speedHackCombobox()
        this.teleportPoints()
        this.missionLetters()
        this.autoSendItemsTextBox()
        this.healBot()
        this.spamKick()
        this.forceParty()
        this.forceDuel()
        this.setupNewButton("syncPositionButton", "Sync position", usecases.ButtonActions.syncPosition)
        this.setupNewButton("goOvergroundButton", "Go overground", usecases.ButtonActions.goOverground)
        this.setupNewButton("goUndergroundButton", "Go underground", usecases.ButtonActions.goUnderground)
        this.setupNewButton("moveLeftButton", "Move left", usecases.ButtonActions.moveLeft)
        this.setupNewButton("moveRightButton", "Move right", usecases.ButtonActions.moveRight)
        this.setupNewButton("moveUpButton", "Move up", usecases.ButtonActions.moveUp)
        this.setupNewButton("moveDownButton", "Move down", usecases.ButtonActions.moveDown)
        this.setupNewButton("dancePartyButton", "Test Sell/Buy Items", usecases.ButtonActions.danceParty)
        this.kalClient.settings.setupGui(this)
    }

    speedHackCombobox() {
        this.speedHackCombobox = new libui.UiCombobox()
        SpeedHackValues.map(item=>item.toString())
            .forEach(value => this.speedHackCombobox.append(value))
        this.tab1.append("Speed hack value", this.speedHackCombobox, false)
    }

    singleMobSelection() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.skillAnimationTimeEntry = new libui.UiEntry()
        this.skillCooldownTimeEntry = new libui.UiEntry()
        this.singleMobSelectionCombobox = new libui.UiCombobox()
        Mobs.forEach(mob => this.singleMobSelectionCombobox.append(mob.name))
        
        const coolDownLabel = new libui.UiLabel()
        coolDownLabel.text = "Skills Cooldown:"
        horizontalBox.append(this.skillAnimationTimeEntry, false)
        horizontalBox.append(coolDownLabel, false)
        horizontalBox.append(this.skillCooldownTimeEntry, false)
        this.tab1.append("Skill Animation:", horizontalBox, false)
        const horizontalBox2 = new libui.UiHorizontalBox()
        horizontalBox2.append(this.singleMobSelectionCombobox, true)
        this.tab1.append("Select mob", horizontalBox2, false)
    }
    
    autoDailyQuest() {
        this.autoDailyQuestsCombobox = new libui.UiCombobox()
        DailyQuests.forEach((value, key) => this.autoDailyQuestsCombobox.append(key))
        this.tab1.append("Auto daily quest", this.autoDailyQuestsCombobox, false)
    }
    
    repeatableQuests() {
        this.repeatableQuestsCombobox = new libui.UiCombobox()
        RepeatableQuests.forEach((value, key) => this.repeatableQuestsCombobox.append(key))
        this.tab1.append("Lvl 70 Repeatable Quests", this.repeatableQuestsCombobox, false)
    }

    teleportStatues() {
        const horizontalBox = new libui.UiHorizontalBox()
        const npcIdLabel = new libui.UiLabel()
        npcIdLabel.text = "Statue Npc Id"
        this.teleportStatuesCombobox = new libui.UiCombobox()
        this.teleportStatueNpcIdEntry = new libui.UiEntry()
        TeleportStatues.forEach((value, key) => this.teleportStatuesCombobox.append(key))
        horizontalBox.append(this.teleportStatuesCombobox, true)
        horizontalBox.append(npcIdLabel, false)
        horizontalBox.append(this.teleportStatueNpcIdEntry, false)
        this.tab1.append("Save Statues", horizontalBox, false)
    }

    teleportPoints() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.teleportPointsCombobox = new libui.UiCombobox()
        this.teleportSpeedEntry = new libui.UiEntry()
        TeleportPoints.forEach((point, name) => this.teleportPointsCombobox.append(name))
        horizontalBox.append(this.teleportSpeedEntry, false)
        horizontalBox.append(this.teleportPointsCombobox, true)
        this.tab1.append("Teleport", horizontalBox, false)
    }

    autoSendItemsTextBox() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.sendItemsPlayerEntry = new libui.UiEntry()
        horizontalBox.append(this.sendItemsPlayerEntry, false)
        this.tab1.append("Mailbox Playername", horizontalBox, false)
    }

    healBot() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.healBotPlayerEntry = new libui.UiEntry()
        this.healBotCheckbox = new libui.UiCheckbox()
        horizontalBox.append(this.healBotPlayerEntry, false)
        horizontalBox.append(this.healBotCheckbox, false)
        this.tab1.append("Heal bot", horizontalBox, false)
    }

    spamKick() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.spamKickPlayerEntry = new libui.UiEntry()
        this.spamKickCheckbox = new libui.UiCheckbox()
        horizontalBox.append(this.spamKickPlayerEntry, false)
        horizontalBox.append(this.spamKickCheckbox, false)
        this.tab1.append("Spam kick", horizontalBox, false)
    }

    missionLetters() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.missionLettersEntry = new libui.UiEntry()
        this.missionLettersCombobox = new libui.UiCombobox()
        this.missionLettersButton = new libui.UiButton()
        MissionLetters.forEach((item, name) => this.missionLettersCombobox.append(name))
        this.missionLettersButton.text = "Buy and use"
        horizontalBox.append(this.missionLettersEntry, false)
        horizontalBox.append(this.missionLettersCombobox, false)
        horizontalBox.append(this.missionLettersButton, false)
        this.tab1.append("Use Mission letters", horizontalBox, false)
    }

    forceParty() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.forcePartyPlayerEntry = new libui.UiEntry()
        this.forcePartyButton = new libui.UiButton()
        this.forcePartyButton.text = "Force party"
        this.forcePartyButton.onClicked(() =>this.kalClient.usecases.ButtonActions.forceParty(this.forcePartyPlayerEntry.text))
        horizontalBox.append(this.forcePartyPlayerEntry, false)
        horizontalBox.append(this.forcePartyButton, false)
        this.tab1.append("Force party", horizontalBox, false)
    }

    forceDuel() {
        const horizontalBox = new libui.UiHorizontalBox()
        this.forceDuelPlayerEntry = new libui.UiEntry()
        this.forceDuelButton = new libui.UiButton()
        this.forceDuelButton.text = "Force duel"
        this.forceDuelButton.onClicked(() =>this.kalClient.usecases.ButtonActions.forceDuel(this.forceDuelPlayerEntry.text))
        horizontalBox.append(this.forceDuelPlayerEntry, false)
        horizontalBox.append(this.forceDuelButton, false)
        this.tab1.append("Force duel", horizontalBox, false)
    }

    setupNewCheckbox(checkboxKey, text) {
        this[checkboxKey] = new libui.UiCheckbox()
        this.tab1.append(text, this[checkboxKey], false)
    }

    setupNewButton(buttonKey, text, onClicked) {
        this[buttonKey] = new libui.UiButton()
        this[buttonKey].text = text
        this[buttonKey].onClicked(onClicked)
        this.tab1.append("", this[buttonKey], false)
    }

    setupNewCheckbox2(checkboxKey, text) {
        this[checkboxKey] = new libui.UiCheckbox()
        this.tab2.append(text, this[checkboxKey], false)
    }

    setupNewButton2(buttonKey, text, onClicked) {
        this[buttonKey] = new libui.UiButton()
        this[buttonKey].text = text
        this[buttonKey].onClicked(onClicked)
        this.tab2.append("", this[buttonKey], false)
    }
}

module.exports = KalClientTab