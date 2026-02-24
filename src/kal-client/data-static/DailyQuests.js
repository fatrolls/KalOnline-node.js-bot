const Npcs = require('./npcs')
const {QuestId} = require('../data-types')

class DailyQuest {
    constructor(numberOfMobs, questIdValue, mobsToKill, requireKills, npcStaticData) {
        this.numberOfMobs = numberOfMobs
        this.questId = QuestId.fromValue(questIdValue)
        this.mobsToKill = mobsToKill
        this.requireKills = requireKills
        this.npcStaticData = npcStaticData
    }
}

module.exports = new Map([
    ["20GhostOfYoungWoman32Lvl", new DailyQuest(20, 122, [31], [20], Npcs.get("MissionAnnouncerFort"))],
    ["25DevilSoldier34Lvl", new DailyQuest(25, 123, [37], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DevilSoldierWithTwinBlades36Lvl", new DailyQuest(25, 124, [38], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DevilSoldierWithSword38Lvl", new DailyQuest(25, 125, [40], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DevilTroopOfDesire40Lvl", new DailyQuest(25, 126, [52], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DevilTroopOfGreed42Lvl", new DailyQuest(25, 127, [54], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DoggebiOfMonsterFace44Lvl", new DailyQuest(25, 128, [44], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DevilTroopOfAnger46Lvl", new DailyQuest(25, 129, [58], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DoggebiWithAGong48Lvl", new DailyQuest(25, 130, [45], [25], Npcs.get("MissionAnnouncerFort"))],
    ["25DrunkenDoggebi50Lvl", new DailyQuest(25, 131, [46], [25], Npcs.get("MissionAnnouncerFort"))],
    ["RottenSkeleton20Sword20Lance56Lvl", new DailyQuest(40, 134, [78, 79], [20, 20], Npcs.get("MissionAnnouncerPub"))],
    ["Minister20Maid2058Lvl", new DailyQuest(40, 135, [80, 81], [20, 20], Npcs.get("MissionAnnouncerPub"))],
    ["Keeper15Sword15Spear15IronHammer60Lvl", new DailyQuest(45, 136, [82, 84, 85], [15, 15, 15], Npcs.get("MissionAnnouncerPub"))],
    ["50HighClassDrunkenDoggebi61Lvl", new DailyQuest(50, 137, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["50HighClassDoggebiWithMaskCrow62Lvl", new DailyQuest(50, 138, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["50DemonCrackSoldier63Lvl", new DailyQuest(50, 139, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["50WarriorOfShadowTroop64Lvl", new DailyQuest(50, 140, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["50HookOfShadowTroop65Lvl", new DailyQuest(50, 141, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["50ChiefOfDemonCrackTroop66Lvl", new DailyQuest(50, 142, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["50WatcherOfShadowTroop67Lvl", new DailyQuest(50, 143, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["68Lvl", new DailyQuest(50, 144, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["69Lvl", new DailyQuest(50, 145, [], [], Npcs.get("MissionAnnouncerPub"))],
    ["70Lvl", new DailyQuest(50, 146, [], [], Npcs.get("MissionAnnouncerPub"))],
])