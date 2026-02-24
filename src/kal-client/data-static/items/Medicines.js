const ItemStaticStata = require('./ItemStaticData')
const {ItemIndex} = require('../../data-types')

module.exports = new Map([
    ["Small Medicine", new ItemStaticStata(ItemIndex.fromValue(47), 1300, 100)],
    ["Medium Medicine 1", new ItemStaticStata(ItemIndex.fromValue(48), 1300, 300)],
    ["Medium Medicine 2", new ItemStaticStata(ItemIndex.fromValue(2221), 1300, 300)],
    ["Medium Medicine 3", new ItemStaticStata(ItemIndex.fromValue(4601), 1300, 300)],
    ["Medium Medicine KalX", new ItemStaticStata(ItemIndex.fromValue(1564), 1300, 300)],
    ["[Event] Medium Medicine 1", new ItemStaticStata(ItemIndex.fromValue(7506), 1300, 300)],
    ["Large Medicine 4", new ItemStaticStata(ItemIndex.fromValue(2055), 1300, 500)],
    ["Large Medicine 5", new ItemStaticStata(ItemIndex.fromValue(2932), 1300, 500)],
    ["[Event] Large Medicine 2", new ItemStaticStata(ItemIndex.fromValue(4615), 1300, 500)],
    ["[Event] Large Medicine 3", new ItemStaticStata(ItemIndex.fromValue(7507), 1300, 500)],
    ["Medium Medicine [KalCORE]", new ItemStaticStata(ItemIndex.fromValue(2046), 1300, 300)],
    ["Extra Large Medicine [CurelKal]", new ItemStaticStata(ItemIndex.fromValue(2305), 1300, 700)],
    ["Small Medicine [Mythical]", new ItemStaticStata(ItemIndex.fromValue(269), 1300, 300)],
])