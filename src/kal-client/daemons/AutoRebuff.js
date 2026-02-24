const Daemon = require('./Daemon')
const Drop = require('../data-store/Drop')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class AutoRebuff extends Daemon {

    isActive() {
        return this.kalClient.settings.autoRebuff
    }

    onTimeTick() {
        if (!this.isActive()) return
        const {usecases, dataStore} = this.kalClient
        const {myPlayer} = dataStore
        if (!myPlayer) return
        
        usecases.UseItem.useAllBuffs()
        
        //Mage Buffs
        this.kalClient.usecases.CastSkill.Meditation()
        this.kalClient.usecases.CastSkill.DefensiveIncantation()
        this.kalClient.usecases.CastSkill.SpeedUp(myPlayer)
        this.kalClient.usecases.CastSkill.LongRangeProtection(myPlayer) //TODO needs checking
        this.kalClient.usecases.CastSkill.DefenseImprovement(myPlayer)
        this.kalClient.usecases.CastSkill.BlessingOfStrength(myPlayer)
        this.kalClient.usecases.CastSkill.BlessingOfHealth(myPlayer)
        this.kalClient.usecases.CastSkill.BlessingOfAgility(myPlayer)
        this.kalClient.usecases.CastSkill.BlessingOfIntelligence(myPlayer)
        this.kalClient.usecases.CastSkill.IncreaseOfCriticalHit(myPlayer)
        this.kalClient.usecases.CastSkill.Blessing(myPlayer)
        this.kalClient.usecases.CastSkill.RefiningWeapon(myPlayer)
        this.kalClient.usecases.CastSkill.MagicIntensification()
        this.kalClient.usecases.CastSkill.CounterDamage()
        this.kalClient.usecases.CastSkill.TherapeuticTouch(myPlayer)
        
        //Shaman Buffs
        this.kalClient.usecases.CastSkill.SoulShield(myPlayer)
        this.kalClient.usecases.CastSkill.DivineShield(myPlayer)
        this.kalClient.usecases.CastSkill.JigukKing(myPlayer)
        this.kalClient.usecases.CastSkill.JeungjangKing(myPlayer)
        
        //Thief Buffs
        this.kalClient.usecases.CastSkill.CounterAttack(myPlayer)
        this.kalClient.usecases.CastSkill.CounterOffensive(myPlayer)
        
        //Knight Buffs
        this.kalClient.usecases.CastSkill.IncreasingConcentration()
        this.kalClient.usecases.CastSkill.ForceOfDefense()
        this.kalClient.usecases.CastSkill.CallOfDefense()
        this.kalClient.usecases.CastSkill.CallOfRecovery()
        this.kalClient.usecases.CastSkill.Berserk(myPlayer)
        this.kalClient.usecases.CastSkill.CallOfLightningDefense()
        this.kalClient.usecases.CastSkill.CallOfIceDefense()
        this.kalClient.usecases.CastSkill.CallOfFireDefense()
        this.kalClient.usecases.CastSkill.CallOfOnTargetPoint()
        this.kalClient.usecases.CastSkill.CallOfPhysicalAttack()
        this.kalClient.usecases.CastSkill.SurvivalInstinct()
        this.kalClient.usecases.CastSkill.ElasticShield()
        this.kalClient.usecases.CastSkill.PerfectDefense(myPlayer)
        this.kalClient.usecases.CastSkill.ShoutOfDefense(myPlayer)
        this.kalClient.usecases.CastSkill.ShoutOfFightingSpirit(myPlayer)
        this.kalClient.usecases.CastSkill.TheBoomOfEarth()
        this.kalClient.usecases.CastSkill.TheWaveOfEarth()
        this.kalClient.usecases.CastSkill.BattleRage()
            
        //Archer Buffs
        this.kalClient.usecases.CastSkill.ChanceCapture()
        this.kalClient.usecases.CastSkill.MuscleSolidation()
        this.kalClient.usecases.CastSkill.LightningResistance()
        this.kalClient.usecases.CastSkill.IceResistance() 
        this.kalClient.usecases.CastSkill.FireResistance() 
        this.kalClient.usecases.CastSkill.CurseResistance() 
        this.kalClient.usecases.CastSkill.NonAttributionResistance() 
        this.kalClient.usecases.CastSkill.sharpness() 
        this.kalClient.usecases.CastSkill.EmergencyEscape()
        
        //Trickster Buff Skills
        //this.kalClient.usecases.CastSkill.TrickSlashAdd()
        this.kalClient.usecases.CastSkill.SwordBarrier()
        this.kalClient.usecases.CastSkill.SwordStackCharge()
        this.kalClient.usecases.CastSkill.RedDragonStance()
        this.kalClient.usecases.CastSkill.BlueDragonStance()
        this.kalClient.usecases.CastSkill.CycloneStormSword()
        this.kalClient.usecases.CastSkill.SwordArea()
        this.kalClient.usecases.CastSkill.BarrierFormation()
        this.kalClient.usecases.CastSkill.WalkontheAir(myPlayer)
    }
}