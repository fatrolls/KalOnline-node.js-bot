const Daemon = require('./Daemon')
const Point = require('../data-static/Point')
const Drop = require('../data-store/Drop')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')

module.exports = class AreaBot extends Daemon {

    isActive() {
        return this.kalClient.settings.areaBot
    }

    onActivated() {
        const { usecases, settings, dataStore } = this.kalClient
        const { myPlayer } = dataStore
        
        this.startPosition = null
        if(!myPlayer) return
        myPlayer.SavedZ = myPlayer.Z
        this.oldClosestMob = null;
    }
    
    onDeActivated() {
        this.startPosition = null
    }

    onTimeTick() {
        if (!this.isActive()) return
        const { usecases, settings, socket, dataStore } = this.kalClient
        const { myPlayer } = dataStore

        const closestMob = usecases.GetClosestMob()
        //console.log("closestMob = " + JSON.stringify(closestMob));
        if (!closestMob || usecases.GetDistanceFrom(closestMob) > settings.areaBotMaxDistance) return

        //Create targetted mob packet.
        if(this.oldClosestMob != closestMob && closestMob && settings.useTargetMonster)
            SendPackets.TargetedSomeone.setTarget(closestMob.Id).send(socket, dataStore)
            
        this.oldClosestMob = closestMob
        
        //Anti Die code
        if(settings.antiDie) {
            const myPlayerHealthPercentage = dataStore.myCharacterInfo.getHealthPercentage()
            if (myPlayerHealthPercentage < 35) {
                if(!myPlayer) return
                this.startPosition = closestMob
                let safeCoords = Point.fromValues(closestMob.X.value - 100, closestMob.Y.value - 100, myPlayer.Z)
                if(settings.useAutoUnderground)
                    usecases.GoToTarget(safeCoords, 1)
                else
                    usecases.GoToTarget(safeCoords)
                return
            }
            if (myPlayerHealthPercentage > 55 && this.startPosition) {
                if(settings.useAutoUnderground)
                    usecases.GoToTarget(this.startPosition, 1)
                else
                    usecases.GoToTarget(this.startPosition)
                this.startPosition = null
            }
        }

        //Mage Skills
        usecases.CastSkill.FireBlow(closestMob)
        usecases.CastSkill.SoulDestruction(closestMob)
        usecases.CastSkill.Hypnotism(closestMob)
        usecases.CastSkill.SplashyIce()
        usecases.CastSkill.ColdBinding()
        usecases.CastSkill.ChainLightning(closestMob)
        usecases.CastSkill.IceRestriction(closestMob)
        usecases.CastSkill.ExplosiveBurst()
        usecases.CastSkill.ThunderStorm()
        usecases.CastSkill.IceStorm()
        usecases.CastSkill.FireStorm()
        usecases.CastSkill.FlameInjection(closestMob)
        usecases.CastSkill.Icicle()
        usecases.CastSkill.LightningArrow(closestMob)
        usecases.CastSkill.Fireball(closestMob)
        usecases.CastSkill.IceArrow(closestMob)
        usecases.CastSkill.Thunderbolt(closestMob)
        usecases.CastSkill.EnergyExplosionOne(closestMob)
        usecases.CastSkill.EnergyExplosionTwo(closestMob)
        usecases.CastSkill.Bombing()
        usecases.CastSkill.Incapacitation()
        usecases.CastSkill.Punishment(closestMob)

        //Shaman Skills
        usecases.CastSkill.PainofSoul(closestMob) 
        usecases.CastSkill.AmplificationofBlood(closestMob)
        usecases.CastSkill.DeadmansHandOne(closestMob)
        usecases.CastSkill.DeadmansHandTwo(closestMob)
        usecases.CastSkill.DrainBlood(closestMob)
        usecases.CastSkill.WaveofEmperor(closestMob)  
        usecases.CastSkill.Hurricane(closestMob)  
        usecases.CastSkill.Collapse(closestMob)  
        usecases.CastSkill.SoulBlow(closestMob)	

        //Archer Skills
        usecases.CastSkill.PoisonCloud(closestMob)
        usecases.CastSkill.ArrowExplosion(closestMob)
        usecases.CastSkill.ArrowRain()
	usecases.CastSkill.VirulentArrow(closestMob)
        usecases.CastSkill.PowerfulArrowBaptism(closestMob)  
	usecases.CastSkill.MultipleShotsOne(closestMob)
        usecases.CastSkill.MultipleShotsTwo(closestMob)
	usecases.CastSkill.MassiveFire(closestMob)
	usecases.CastSkill.SpiritOfTheArrows(closestMob)
	usecases.CastSkill.BlowupArrow(closestMob)
		
	//Thief Skills
	usecases.CastSkill.SpinAttack(closestMob)
	usecases.CastSkill.StrongSword(closestMob)
	usecases.CastSkill.SpinBlade()

        if (settings.useSingleMobSkillsWithAreaBot) {
            //Mage skills
            usecases.CastSkill.FireMagic(closestMob)
            usecases.CastSkill.IceMagic(closestMob)
            usecases.CastSkill.LightningMagic(closestMob)
            usecases.CastSkill.LightningBlow(closestMob)
            usecases.CastSkill.ShockWave(closestMob)
            usecases.CastSkill.LightningSummons(closestMob)
            usecases.CastSkill.Hail(closestMob)
            usecases.CastSkill.Thunder(closestMob)
            usecases.CastSkill.SoulDestruction(closestMob)
            usecases.CastSkill.Fireball(closestMob)
            usecases.CastSkill.IceArrow(closestMob)
            usecases.CastSkill.Thunderbolt(closestMob)

            //Thief skills
            usecases.CastSkill.DanceOfKilling()
            usecases.CastSkill.DualShadow(closestMob)
            usecases.CastSkill.Confusion(closestMob)
            usecases.CastSkill.ArmorBreaker(closestMob)
            usecases.CastSkill.SpinAttack(closestMob)
            usecases.CastSkill.ShadowSlashOne(closestMob)
            usecases.CastSkill.ShadowSlashTwo(closestMob)
            usecases.CastSkill.CounterAttack()
            usecases.CastSkill.FatalWound(closestMob)
            usecases.CastSkill.VitalStrike(closestMob)
            usecases.CastSkill.Rupture(closestMob)
            usecases.CastSkill.TwinBladeStrike(closestMob)
            usecases.CastSkill.LightningSlashThief(closestMob)
            usecases.CastSkill.CriticalStrike(closestMob)
            usecases.CastSkill.Sting(closestMob)
            usecases.CastSkill.Swipe(closestMob)
		      
            //Knight Skills
            usecases.CastSkill.FlashingSlash(closestMob)
            usecases.CastSkill.WideningWound(closestMob)
            usecases.CastSkill.LightningSlash(closestMob)
            usecases.CastSkill.Pierce(closestMob)
            usecases.CastSkill.SwordPower(closestMob)
            usecases.CastSkill.UpwardSlash(closestMob)
            usecases.CastSkill.TranscendentalBlow(closestMob)
            usecases.CastSkill.PowerfulWideningWound(closestMob)
            usecases.CastSkill.PowerfulUpwardSlash(closestMob)
            usecases.CastSkill.BrutalAttack(closestMob)
            usecases.CastSkill.HalfSwing(closestMob)
            usecases.CastSkill.SpinSlash()
            usecases.CastSkill.ShieldOffense(closestMob)
            usecases.CastSkill.ProvocationOfBlow(closestMob)
            usecases.CastSkill.AwakenLightningSlash(closestMob)
            usecases.CastSkill.HellFire(closestMob)
            usecases.CastSkill.SwordDance(closestMob)
            
            //Archer Skills
            usecases.CastSkill.StaggeringBlow(closestMob)
            usecases.CastSkill.PassiveAttack(closestMob)
            usecases.CastSkill.FlamyArrow(closestMob)
            usecases.CastSkill.HeartBreaker(closestMob)
            usecases.CastSkill.PoisonArrow(closestMob)
            usecases.CastSkill.BlowupArrow(closestMob)
            usecases.CastSkill.FocusShot(closestMob)
            usecases.CastSkill.LifeAbsorption(closestMob)
            usecases.CastSkill.Pain(closestMob)
            usecases.CastSkill.MysteriousArrow(closestMob)
            usecases.CastSkill.SpeedOfAttackReducer(closestMob)
            usecases.CastSkill.SightInterruption(closestMob)
            usecases.CastSkill.PowerfulArrowOfSilence(closestMob)
            usecases.CastSkill.DecreaseOfTargetRange(closestMob) 
            usecases.CastSkill.MPVaporization(closestMob) 
            usecases.CastSkill.CurseOfCriticalHit(closestMob)
            usecases.CastSkill.CurseOfStrength(closestMob)
            usecases.CastSkill.CurseOfHealth(closestMob)
            usecases.CastSkill.CurseOfAgility(closestMob)
            usecases.CastSkill.CurseOfIntellegence(closestMob)
            usecases.CastSkill.CurseOfWisdom(closestMob)
            usecases.CastSkill.CurseOfDefense(closestMob)
            usecases.CastSkill.LossOfConfidence(closestMob)
            usecases.CastSkill.SightBlockade(closestMob)
            usecases.CastSkill.BuffRemover(closestMob)
            usecases.CastSkill.MultipleShotsOne(closestMob)
            usecases.CastSkill.MultipleShotsTwo(closestMob)
            usecases.CastSkill.OneHitStrike(closestMob)
            usecases.CastSkill.MassiveFire(closestMob)
            usecases.CastSkill.ArrowsOfTheMaster(closestMob)
            usecases.CastSkill.SpiritOfTheArrows(closestMob)
            usecases.CastSkill.CombativeSpirit(closestMob)
            usecases.CastSkill.VirulentArrow(closestMob)

            //Shaman skills
            usecases.CastSkill.SpearofPain(closestMob)
            usecases.CastSkill.GhostBlade(closestMob)
            usecases.CastSkill.GhostFlash(closestMob)
            usecases.CastSkill.Wave(closestMob)
            usecases.CastSkill.GhostSpear(closestMob)

            //Trickster Skills
            usecases.CastSkill.ShootingSword(closestMob)
            usecases.CastSkill.CrossSlash(closestMob)
            usecases.CastSkill.MultipleSlash(closestMob)
            usecases.CastSkill.FlyingSword(closestMob)
            usecases.CastSkill.HeavenSword(closestMob)
            usecases.CastSkill.LightningSword(closestMob)
            usecases.CastSkill.InhaleSword(closestMob)
            usecases.CastSkill.PullingSword(closestMob)
            usecases.CastSkill.InfiniteBlade(closestMob)
            usecases.CastSkill.IllusionBlade(closestMob)
            usecases.CastSkill.WingofPheonix(closestMob)
            
            //Common Skill
            usecases.CastSkill.NormalAttack(closestMob)
        }
    }
}