const SendPackets = require('../send-packets/packets')
const Utils = require('./Utils')
const AllItems = require('../data-static/items')
const Medicines = require('../data-static/items/Medicines')
const Manas = require('../data-static/items/Mana')
const Buffs = require('../data-static/items/Buffs')
const Teleports = require('../data-static/items/Teleports')
const { SkillId, ItemAmount } = require('../data-types')

module.exports = class ItemUser {

    constructor(socket, dataStore, settings) {
        this.socket = socket
        this.dataStore = dataStore
        this.settings = settings
        this.useAllMedicines = this.useAllMedicines.bind(this)
        this.teleportToAnyTown = this.teleportToAnyTown.bind(this)
        this.everyThreeUseMana = 0;
    }
    
    useAllMedicines() {
        const myPlayerHealthPercentage = this.dataStore.myCharacterInfo.getHealthPercentage()
        const myPlayerManaPercentage = this.dataStore.myCharacterInfo.getManaPercentage()
	
	this.everyThreeUseMana++;
	
	if((this.everyThreeUseMana % 3) > 0 && myPlayerHealthPercentage <= 75) {
		Medicines.forEach(medicine => this.useItemHealth(medicine)) //HP
		return
	}
	
	if((this.everyThreeUseMana % 3) == 0 && myPlayerManaPercentage <= 75) {
		Manas.forEach(mana => this.useItemMana(mana)) //Mana
		return
	}
    }
    
    useAllBuffs() {
        Buffs.forEach(buff => this.useItemBuff(buff)) //buffs
    }

    teleportToAnyTown() {
        try {
            Teleports.forEach(teleport => {
                if (this.useItem(teleport)) throw true
            })
        } catch (xd) {
            return true
        }
        return false
    }

    useItem(itemInfo) {
        const item = this.getItemByIndex(itemInfo.Index)
        if (!item) return
        SendPackets.UseItem.itemId(item.Id).send(this.socket, this.dataStore)
        return true
    }

    useItemHealth(itemInfo) {
        const item = this.getItemByIndex(itemInfo.Index)
        if (!item) return
        if (this.canUseItemHealth(item, itemInfo)) {
            SendPackets.UseItem.itemId(item.Id).send(this.socket, this.dataStore)
            return true
        }
    }

    useItemMana(itemInfo) {
        const item = this.getItemByIndex(itemInfo.Index)
        if (!item) return
        if (this.canUseItemMana(item, itemInfo)) {
            SendPackets.UseItem.itemId(item.Id).send(this.socket, this.dataStore)
            return true
        }
    }
    
    useItemBuff(itemInfo) {
        const item = this.getItemByIndex(itemInfo.Index)
        if (!item) return
        if (this.canUseItemBuff(item, itemInfo)) {
            SendPackets.UseItem.itemId(item.Id).send(this.socket, this.dataStore)
            return true
        }
    }

    getItemByIndex(itemIndex) {
        try {
            this.dataStore.inventoryItems.forEach(item => {
                if (item.Index.value === itemIndex.value) throw item
            })
        } catch (item) {
            return item
        }
    }
    
    getItemById(itemId) {
        try {
            this.dataStore.inventoryItems.forEach(item => {
                if (item.Id.value === itemId.value) throw item
            })
        } catch (item) {
            return item
        }
    }

    canUseItemHealth(item, itemInfo) {
        const hpMissing = this.dataStore.myCharacterInfo.getHealthMissing()
        return !this.dataStore.getItemCooldown(item.Index) && hpMissing >= itemInfo.healValue
    }
    
    canUseItemMana(item, itemInfo) {
        const manaMissing = this.dataStore.myCharacterInfo.getManaMissing()
        return !this.dataStore.getItemCooldown(item.Index) && manaMissing >= itemInfo.healValue
    }
    
    canUseItemBuff(item, itemInfo) {
        //this.dataStore.myCharacterInfo.level //TODO: Get my characters Level!. -HighGamer
        //itemInfo.healValue //actually this is Level cap for this buff.
        return !this.dataStore.getItemCooldown(item.Index)
    }
}