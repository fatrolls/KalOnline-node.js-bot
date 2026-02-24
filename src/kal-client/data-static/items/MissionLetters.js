const ItemStaticData = require('./ItemStaticData')
const {ItemIndex} = require('../../data-types')

const missionLettersArray = []

const names = {
    "1299": "Collect 25 Big Handed Inhabitant's dead bodies.",
    "1300": "Collect 15 Big Handed Inhabitant's dead bodies.",
    "1301": "Collect 10 Deamon soldier's heads.",
    "1302": "Collect 10 Demon Throwing Soldier’s Heads.",
    "1303": "Collect 10 Wild Demon Soldier’s Heads.",
    "1304": "Collect 10 Demon Shock Trooper’s Heads.",
    "1305": "Collect 10 Demon Flag Bearer’s Heads.",
    "1306": "Collect 10 Demon Band's Heads.",
    "1307": "Collect 10 Water Dragons' heads.",
    "1308": "Collect 10 Demon Armored Knight’s Heads.",
    "1309": "Collect 10 Crazy Demon Warrior's heads.",
    "1310": "Collect 5 Demon Commander’s Heads.",
    "1311": "Collect 20 Devil Soldier’s heads.",
    "1312": "Collect 10 Devil Soldier Twin Blades' Heads.",
    "1313": "Collect 10 Devil Soldier Bow's Heads.",
    "1314": "Collect 5 Devil Soldier Sword's Heads.",
    "1315": "Collect 5 Devil Soldier Spear's Heads.",
    "1316": "Collect 10 Devil Soldier Sub-boss' Heads.",
    "1317": "Collect 5 Devil Soldier Boss' Heads.",
    "1328": "Collect 53 Devil Troop of Jealousy Masks",
    "1329": "Collect 40 Devil Troop of Hatred Masks",
    "1330": "Collect 40 Devil Troop of Madness Masks",
    "1331": "Collect 45 Devil Troop of Anger Masks",
    "1332": "Collect 15 Devil Troop of Absorbing Green Masks",
    "1333": "Collect 60 The Cave of The Giant Bird Demon's Heads",
    "1334": "Collect 30 Rotten Skeletons of Warrior of the Royal Tomb",
    "1335": "Collect 20 Doggebi of Monster Face Fire",
    "1336": "Collect 10 Doggebi with a Gong Fire",
    "1337": "Collect 20 Drunken Doggebi Fire",
    "1338": "Collect 20 Doggebi with a Mask of Black Fire",
    "1339": "Collect 20 Doggebi with a Mask of Black Panther Fire",
    "1340": "Collect 40 Giant Doggebi Fire",
    "1341": "Collect 20 High Class Doggebi with a Gong Fire",
    "1342": "Collect 10 The Royal Tobm Keeper's first certificates",
    "1343": "Collect 5 High Class Drunken Doggebi  Fire",
    "1344": "Collect 10 The Royal Tobm Keeper's second certificates",
    "1345": "Collect 5 High Class Doggebi with a Mask of Black Crow Fire",
    "1346": "Collect 20 Demon Crack Soldier's heads",
    "1347": "Collect 20 Traitor Warrior's Talismans",
    "1338": "Collect 40 Chief of Demon Crack Troop's heads",
}

for (let i = 1299; i < 1349 ; ++i) {
    if (names[i]) {
        missionLettersArray.push([names[i], new ItemStaticData(ItemIndex.fromValue(i))])
    }
}

const MissionLetters = new Map(missionLettersArray)

MissionLetters.getAtIndex = (index) => {
    const iterator = MissionLetters.values()
    let value = iterator.next().value
    for(let i = 0 ; i < index ; ++i )
        value = iterator.next().value
    return value
}

MissionLetters.getIndexOfKey = (key) => {
    const iterator = MissionLetters.keys()
    let curKey = iterator.next().value
    let index = 0
    while(curKey != key) {
        ++index
        curKey = iterator.next().value
    }
    return index
}

module.exports = MissionLetters