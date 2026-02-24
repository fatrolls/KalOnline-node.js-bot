const Medicines = require('./Medicines')
const Manas = require('./Mana')
const Buffs = require('./Buffs')

const allItems = new Map()

require('./Medicines').forEach((value, key) => allItems.set(key, value))
require('./Mana').forEach((value, key) => allItems.set(key, value))
require('./Buffs').forEach((value, key) => allItems.set(key, value))
require('./Teleports').forEach((value, key) => allItems.set(key, value))
require('./MissionLetters').forEach((value, key) => allItems.set(key, value))



allItems.getByIndex = (itemIndex) => {
    try {
        allItems.forEach(item => {
            if (item.Index.value === itemIndex.value) throw item
        })
    } catch (item) {
        return item
    }
}

allItems.IsMana = (itemIndex) => {
    try {
        Manas.forEach(item => {
            if (item.Index.value === itemIndex.value) throw item
        })
    } catch (item) {
        return item
    }
}

allItems.IsHealth = (itemIndex) => {
    try {
        Medicines.forEach(item => {
            if (item.Index.value === itemIndex.value) throw item
        })
    } catch (item) {
        return item
    }
}

allItems.IsBuff = (itemIndex) => {
    try {
        Buffs.forEach(item => {
            if (item.Index.value === itemIndex.value) throw item
        })
    } catch (item) {
        return item
    }
}

module.exports = allItems