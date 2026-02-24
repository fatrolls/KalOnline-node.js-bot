const Daemon = require('./Daemon')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class AttackHack extends Daemon {

    isActive() {
        return this.kalClient.settings.attackHack
    }

    onTimeTick() {
        if (!this.isActive()) return

        const { usecases, settings } = this.kalClient
        
        const currentTarget = this.currentTarget
        if (!currentTarget || (settings.useAttackHackProtection && usecases.GetDistanceFrom(currentTarget) > settings.maxAttackHackRange)) return

        //Mage Skills
        usecases.CastSkill.FireMagic(currentTarget)
        usecases.CastSkill.IceMagic(currentTarget)
        usecases.CastSkill.LightningMagic(currentTarget)
        usecases.CastSkill.LightningBlow(currentTarget)
        usecases.CastSkill.ShockWave(currentTarget)
        usecases.CastSkill.LightningSummons(currentTarget)
        usecases.CastSkill.Frost(currentTarget)
        usecases.CastSkill.Hail(currentTarget)
        usecases.CastSkill.Thunder(currentTarget)
        usecases.CastSkill.SoulDestruction(currentTarget)
        usecases.CastSkill.Hypnotism(currentTarget)
        usecases.CastSkill.FlameInjection(currentTarget)
        usecases.CastSkill.Icicle()
        usecases.CastSkill.LightningArrow(currentTarget)
        usecases.CastSkill.Fireball(currentTarget)
        usecases.CastSkill.IceArrow(currentTarget) 
        usecases.CastSkill.Thunderbolt(currentTarget) 
        usecases.CastSkill.EnergyExplosionOne(currentTarget)
        usecases.CastSkill.EnergyExplosionTwo(currentTarget)
        usecases.CastSkill.Bombing()
        usecases.CastSkill.Incapacitation()
        usecases.CastSkill.ColdBinding()  //TODO needs checking
        
        //Knight Skills
        usecases.CastSkill.FlashingSlash(currentTarget)
        usecases.CastSkill.WideningWound(currentTarget)
        usecases.CastSkill.LightningSlash(currentTarget)
        usecases.CastSkill.Pierce(currentTarget)
        usecases.CastSkill.SwordPower(currentTarget)
        usecases.CastSkill.UpwardSlash(currentTarget)
        usecases.CastSkill.TranscendentalBlow(currentTarget)
        usecases.CastSkill.PowerfulWideningWound(currentTarget)
        usecases.CastSkill.PowerfulUpwardSlash(currentTarget)
        usecases.CastSkill.BrutalAttack(currentTarget)
        usecases.CastSkill.HalfSwing(currentTarget)
        usecases.CastSkill.SpinSlash()
        usecases.CastSkill.ShieldOffense(currentTarget)
        usecases.CastSkill.ProvocationOfBlow(currentTarget)
        usecases.CastSkill.AwakenLightningSlash(currentTarget)
        usecases.CastSkill.HellFire(currentTarget)
        usecases.CastSkill.BattleRage(currentTarget)
        usecases.CastSkill.SwordDance(currentTarget)
            
        //Archer Skills
        usecases.CastSkill.PoisonCloud(currentTarget)
        usecases.CastSkill.ArrowExplosion(currentTarget)
        usecases.CastSkill.ArrowRain()
        usecases.CastSkill.StaggeringBlow(currentTarget)
        usecases.CastSkill.PassiveAttack(currentTarget)
        usecases.CastSkill.FlamyArrow(currentTarget)
        usecases.CastSkill.HeartBreaker(currentTarget)
        usecases.CastSkill.PoisonArrow(currentTarget)
        usecases.CastSkill.BlowupArrow(currentTarget)
        usecases.CastSkill.FocusShot(currentTarget)
        usecases.CastSkill.LifeAbsorption(currentTarget)
        usecases.CastSkill.Pain(currentTarget)
        usecases.CastSkill.MysteriousArrow(currentTarget)
        usecases.CastSkill.SpeedOfAttackReducer(currentTarget)
        usecases.CastSkill.SightInterruption(currentTarget)
        usecases.CastSkill.PowerfulArrowOfSilence(currentTarget)
        usecases.CastSkill.DecreaseOfTargetRange(currentTarget) 
        usecases.CastSkill.MPVaporization(currentTarget) 
        usecases.CastSkill.CurseOfCriticalHit(currentTarget)
        usecases.CastSkill.CurseOfStrength(currentTarget)
        usecases.CastSkill.CurseOfHealth(currentTarget)
        usecases.CastSkill.CurseOfAgility(currentTarget)
        usecases.CastSkill.CurseOfIntellegence(currentTarget)
        usecases.CastSkill.CurseOfWisdom(currentTarget)
        usecases.CastSkill.CurseOfDefense(currentTarget)
        usecases.CastSkill.LossOfConfidence(currentTarget)
        usecases.CastSkill.SightBlockade(currentTarget)
        usecases.CastSkill.BuffRemover(currentTarget)
        usecases.CastSkill.MultipleShotsOne(currentTarget)
        usecases.CastSkill.MultipleShotsTwo(currentTarget)
        usecases.CastSkill.OneHitStrike(currentTarget)
        usecases.CastSkill.MassiveFire(currentTarget)
        usecases.CastSkill.ArrowsOfTheMaster(currentTarget)
        usecases.CastSkill.SpiritOfTheArrows(currentTarget)
        usecases.CastSkill.CombativeSpirit(currentTarget)
        usecases.CastSkill.VirulentArrow(currentTarget)
        usecases.CastSkill.PowerfulArrowBaptism(currentTarget)
        
        //Thief skills
        usecases.CastSkill.DanceOfKilling()
        usecases.CastSkill.Confusion(currentTarget)
        usecases.CastSkill.SpinAttack(currentTarget)
        usecases.CastSkill.ShadowSlashOne(currentTarget)
        usecases.CastSkill.ShadowSlashTwo(currentTarget)
        usecases.CastSkill.DualShadow(currentTarget)
        usecases.CastSkill.ArmorBreaker(currentTarget)
        usecases.CastSkill.FatalWound(currentTarget)
        usecases.CastSkill.Rupture(currentTarget)
        usecases.CastSkill.SpinAttack(currentTarget)
        usecases.CastSkill.CounterAttack()
        usecases.CastSkill.VitalStrike(currentTarget)
        usecases.CastSkill.StrongSword(currentTarget)
        usecases.CastSkill.TwinBladeStrike(currentTarget)
        usecases.CastSkill.LightningSlashThief(currentTarget)
        usecases.CastSkill.IntangibleSlash(currentTarget)
        usecases.CastSkill.SpinBlade()
        usecases.CastSkill.CriticalStrike(currentTarget)
        usecases.CastSkill.Sting(currentTarget)
        usecases.CastSkill.Swipe(currentTarget)
		
        //Shaman Skills
        usecases.CastSkill.GhostBlade(currentTarget)
        usecases.CastSkill.PainofSoul(currentTarget)
        usecases.CastSkill.DeadmansHandOne(currentTarget)
        usecases.CastSkill.DeadmansHandTwo(currentTarget)
        
        //Trickster Skills
        usecases.CastSkill.ShootingSword(currentTarget)
        usecases.CastSkill.CrossSlash(currentTarget)
        usecases.CastSkill.MultipleSlash(currentTarget)
        usecases.CastSkill.FlyingSword(currentTarget)
        usecases.CastSkill.HeavenSword(currentTarget)
        usecases.CastSkill.LightningSword(currentTarget)
        usecases.CastSkill.InhaleSword(currentTarget)
        usecases.CastSkill.PullingSword(currentTarget)
        usecases.CastSkill.InfiniteBlade(currentTarget)
        usecases.CastSkill.IllusionBlade(currentTarget)
        usecases.CastSkill.WingofPheonix(currentTarget)
        
        //Common Skill
        usecases.CastSkill.NormalAttack(currentTarget)
    }

    onSendPacketReaction(packet) {
        if (!this.isActive()) return
        const { dataStore } = this.kalClient

        if (packet instanceof SendPackets.TargetedSomeone)
            this.currentTarget = dataStore.getMob(packet.targetId)
    }

    onRecvPacketReaction(packet) {
        if (!this.isActive()) return

        if (packet instanceof RecvPackets.TargetDiedPacket ||
            packet instanceof RecvPackets.MobDestroyedPacket ||
            packet instanceof RecvPackets.MobDisappearPacket) {
            if (this.currentTarget && packet.mobId.value == this.currentTarget.Id.value) {
                this.currentTarget = null
            }
        } else if (packet instanceof RecvPackets.PlayerTeleportedOrRevivedPacket) {
            this.currentTarget = null
        }
    }
}