const Daemon = require('./Daemon')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const Utils = require('../use-cases/Utils')

module.exports = class AutoLurer extends Daemon {

    constructor(kalClient) {
        super(kalClient)
        this.alreadyLuredMobs = []
    }

    isActive() {
        return this.kalClient.settings.autoLurer
    }

    onTimeTick() {
        if (!this.isActive()) return
        if (!this.kalClient.dataStore.myPlayer) return

        const myPlayer = this.kalClient.dataStore.myPlayer
        const maxRange = this.kalClient.settings.autoLurerMaxRange
        const minRange = this.kalClient.settings.autoLurerMinRange
        const { usecases, settings, socket, dataStore } = this.kalClient

        this.alreadyLuredMobs = this.alreadyLuredMobs.filter(mob => this.kalClient.dataStore.mobs.has(mob.Id.value) && 
        !(mob.Class.value == 291 || mob.Class.value == 292 || mob.Class.value == 293 || mob.Class.value == 294 || mob.Class.value == 295 || mob.Class.value == 296 || mob.Class.value == 297 || mob.Class.value == 212 || mob.Class.value == 213 || mob.Class.value == 214 || mob.Class.value == 221 || mob.Class.value == 222 || mob.Class.value == 223 || mob.Class.value == 224 || mob.Class.value == 225 || mob.Class.value == 226 || mob.Class.value == 227) )

        Array.from(this.kalClient.dataStore.mobs.values()).filter(mob => {
            const distanceToMob = Utils.DistanceBetween2D(myPlayer, mob)
            return distanceToMob < maxRange &&
                distanceToMob > minRange &&
                !this.alreadyLuredMobs.includes(mob) &&
                !(mob.Class.value == 291 || mob.Class.value == 292 || mob.Class.value == 293 || mob.Class.value == 294 || mob.Class.value == 295 || mob.Class.value == 296 || mob.Class.value == 297 || mob.Class.value == 212 || mob.Class.value == 213 || mob.Class.value == 214 || mob.Class.value == 221 || mob.Class.value == 222 || mob.Class.value == 223 || mob.Class.value == 224 || mob.Class.value == 225 || mob.Class.value == 226 || mob.Class.value == 227)
        }).forEach(mob => {
        
            //if(mob && settings.useTargetMonster)
            //    SendPackets.TargetedSomeone.setTarget(mob.Id).send(socket, dataStore)

            //Mage and Shaman and Knight skills for auto-luring.
            if (usecases.CastSkill.FireMagic(mob) ||
                usecases.CastSkill.IceMagic(mob) ||
                usecases.CastSkill.LightningMagic(mob) ||
                usecases.CastSkill.GhostBlade(mob) ||
                usecases.CastSkill.PainofSoul(mob) ||
                usecases.CastSkill.Mockery(mob) ||
                usecases.CastSkill.Provocation(mob)) {
                    this.alreadyLuredMobs.push(mob)
              }
        })
    }
}