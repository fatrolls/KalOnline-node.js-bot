const ItemStaticStata = require('./ItemStaticData')
const {ItemIndex} = require('../../data-types')

module.exports = new Map([
    ["Small Magic Potion [KalEvolved]", new ItemStaticStata(ItemIndex.fromValue(1318), 1300, 100)], 
    ["Medium Magic Potion [KALCORE][KalEvolved]", new ItemStaticStata(ItemIndex.fromValue(1319), 1300, 300)],
    ["Large Magic Potion [KalEntropia]", new ItemStaticStata(ItemIndex.fromValue(2306), 1300, 600)],
    ["350er Mana Points [SuperKal Reloaded 2000]", new ItemStaticStata(ItemIndex.fromValue(982), 1300, 350)], 
    ["800er Mana Points [SuperKal Reloaded 2000]", new ItemStaticStata(ItemIndex.fromValue(2648), 1300, 800)], 
    ["150er Mana Points [KalX]", new ItemStaticStata(ItemIndex.fromValue(1667), 1300, 150)],
    ["Small Magic Potion [Mythical]", new ItemStaticStata(ItemIndex.fromValue(268), 1300, 300)],
])