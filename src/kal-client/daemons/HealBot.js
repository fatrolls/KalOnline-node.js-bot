const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const AllSkills = require('../data-static/skills')
const SkillTypes = require('../data-static/skills/SkillTypes')

module.exports = class HealBot extends Daemon {

    constructor(kalClient) {
        super(kalClient)
        this.healingSkills = Array.from(AllSkills.values()).filter(skill => skill.healValue > 0)
    }

    isActive() {
        return this.kalClient.settings.healBot
    }

    onTimeTick() {
        if (!this.isActive()) return
        
        const {usecases, dataStore} = this.kalClient
        const {myPlayer} = dataStore
        
        let playerToHeal
        let playerHealthMissing
        let myPlayerHealthPercentage
        const otherClients = this.kalClient.getOtherClients()
        const playerToHealClient = otherClients
            .find(client => client.dataStore.myPlayer && client.dataStore.myPlayer.Name.value === this.kalClient.settings.healBotPlayer)
        if (playerToHealClient) {
            playerToHeal = playerToHealClient.dataStore.myPlayer
            playerHealthMissing = playerToHealClient.dataStore.myCharacterInfo.getHealthMissing()
            myPlayerHealthPercentage = this.kalClient.dataStore.myCharacterInfo.getHealthPercentage()
        } else {
            playerToHeal = this.kalClient.dataStore.getPlayerByName(this.kalClient.settings.healBotPlayer)
            //temp lols until i can load up HP's of players around me.
            playerHealthMissing = 9999
            myPlayerHealthPercentage = 64
        }
        
        //Buff player with mage skills
        if (playerToHeal) {
           this.kalClient.usecases.CastSkill.Meditation(playerToHeal)
           this.kalClient.usecases.CastSkill.DefensiveIncantation(playerToHeal)
           this.kalClient.usecases.CastSkill.DefenseImprovement(playerToHeal)
           this.kalClient.usecases.CastSkill.BlessingOfStrength(playerToHeal)
           this.kalClient.usecases.CastSkill.BlessingOfHealth(playerToHeal)
           this.kalClient.usecases.CastSkill.BlessingOfAgility(playerToHeal)
           this.kalClient.usecases.CastSkill.BlessingOfIntelligence(playerToHeal)
           this.kalClient.usecases.CastSkill.IncreaseOfCriticalHit(playerToHeal)
           this.kalClient.usecases.CastSkill.Blessing(playerToHeal)
           this.kalClient.usecases.CastSkill.RefiningWeapon(playerToHeal)   
        }
        
        this.healingSkills.forEach(skill => {
            if (playerToHeal != myPlayer && skill.skillType == SkillTypes.ACTIVE_USE && skill.healValue < playerHealthMissing)
                this.kalClient.usecases.CastSkill[skill.name](playerToHeal)
            else if (playerToHeal == myPlayer && skill.skillType == SkillTypes.ACTIVE_ONCE && myPlayerHealthPercentage < 65)
                this.kalClient.usecases.CastSkill[skill.name]()
        })
    }
}