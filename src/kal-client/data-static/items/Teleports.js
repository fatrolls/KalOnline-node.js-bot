const ItemStaticStata = require('./ItemStaticData')
const {ItemIndex} = require('../../data-types')

function teleportWithIndex(itemIndexValue) {
    return new ItemStaticStata(ItemIndex.fromValue(itemIndexValue))
}

module.exports = new Map([
    ["Magic Scroll to Narootuh [For Party]", teleportWithIndex(187)],
    ["Magic Scroll to Jook-Suh Cargo Station [For Party]", teleportWithIndex(188)],
    ["Magic Scroll to Geum-Oh Mine [For Party]", teleportWithIndex(189)],
    ["Magic Scroll to Pub of the Giant Bird [For Party]", teleportWithIndex(190)],
    ["Magic Scroll to Temporary Fort of Geum-Ohee Castle [For Party]", teleportWithIndex(191)],
    ["Magic Scroll to Narootuh [Individual]", teleportWithIndex(192)],
    ["Magic Scroll to Jook-Suh Cargo Station [Individual]", teleportWithIndex(193)],
    ["Magic Scroll to Geum-Oh Mine [Individual]", teleportWithIndex(194)],
    ["Magic Scroll to Pub of the Giant Bird [Individual]", teleportWithIndex(195)],
    ["Magic Scroll to Temporary Fort of Geum-Ohee Castle [Individual]", teleportWithIndex(196)],
])