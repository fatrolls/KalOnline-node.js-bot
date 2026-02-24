const Npcs = require('./npcs')
const {QuestId} = require('../data-types')

class RepeatableQuest {
    constructor(questIdValue, questValueTwo) {
        this.questId = QuestId.fromValue(questIdValue)
        this.questValueTwo = questValueTwo
    }
}

module.exports = new Map([
    ["Enterance to D6 Floor 2 or Floor 3 [1 minute limit]", new RepeatableQuest(1200, 1)],
    ["Enterance to VOD", new RepeatableQuest(1200, 3,)],
    ["Stone of Birth", new RepeatableQuest(7000, 3)],
    ["[Repeat] Kill Crazy Demon Worker", new RepeatableQuest(30006, 0)],
    ["[Repeat] Attack from Crazy Demons", new RepeatableQuest(30007, 0,)],
    ["[Repeat] Born of mutant soldier", new RepeatableQuest(30008, 0)],
    ["[Repeat] Troublesome Deset Scorpions", new RepeatableQuest(20000, 0)],
    ["[Repeat] Suspicious Movement", new RepeatableQuest(20001, 0)],
    ["[Repeat] Twisted Demon Warrior's Retaliation.", new RepeatableQuest(20002, 0)],
    ["[Repeat] Xill Eradication.", new RepeatableQuest(20003, 0)],
    ["[Repeat] Monster Solution", new RepeatableQuest(20004, 0)],
    ["[Repeat] Intruder of Hondel", new RepeatableQuest(20005, 0)],
    ["[Repeat] Reducing the number of the Master Wraith", new RepeatableQuest(20006, 0)],
])