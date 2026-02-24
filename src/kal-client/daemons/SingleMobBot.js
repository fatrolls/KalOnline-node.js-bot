const Daemon = require('./Daemon')
const Point = require('../data-static/Point')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const Utils = require('../use-cases/Utils')

module.exports = class SingleMobBot extends Daemon {

    constructor(kalClient) {
        super(kalClient)
        this.kalClient = kalClient
    }

    isActive() {
        return this.kalClient.settings.singleMobBot || this.kalClient.settings.safeSingleMobBot
    }

    onActivated() {
        const { usecases, settings, dataStore } = this.kalClient
        const { myPlayer } = dataStore
        
        this.howLongBeenDead = 0
        this.howLongAttackingMob = new Date().getTime()
        this.lastCurrentTarget = null
        this.alreadyLuredMobs = []
        this.countResetLuredMobsList = 0
        this.currentTarget = null
        this.oldClosestMob = null
        this.startPosition = null
        this.spotPosition = this.kalClient.usecases.GetMyPosition()
        this.whichDungeonImIn = this.kalClient.usecases.GetDungeonImIn()
        if (!myPlayer) {
            console.log("myPlayer not found!")
            return
        }
        myPlayer.SavedZ = myPlayer.Z
    }

    onDeActivated() {
        this.currentTarget = null
        this.startPosition = null
        this.spotPosition = null
    }

    async onTimeTick() {
        if (!this.isActive()) return
        
        if(this.kalClient.exclusiveDaemon && this.kalClient.exclusiveDaemon.constructor.name !== "SingleMobBot") {
            this.currentTarget = null
            return
        }
        
        const { usecases, settings, dataStore } = this.kalClient
        const { myPlayer } = dataStore
        
        if(!myPlayer) return
        if (this.currentTarget && this.currentTarget.isKneeling) this.currentTarget = null
        if (this.currentTarget && !dataStore.getMob(this.currentTarget.Id)) this.currentTarget = null
        if (!this.currentTarget) this.currentTarget = usecases.GetMobForSingleMobBot()
        //Create targetted mob packet.
	if(this.currentTarget && this.oldClosestMob != this.currentTarget && settings.useTargetMonster)
            SendPackets.TargetedSomeone.setTarget(this.currentTarget.Id).send(this.kalClient.socket, dataStore)
        this.oldClosestMob = this.currentTarget
        
        //Check if stuck on mob for long time.
        if(this.currentTarget == this.lastCurrentTarget && (new Date().getTime() - this.howLongAttackingMob) > 10000) {
            this.alreadyLuredMobs.push(this.currentTarget)
            this.currentTarget = usecases.GetMobForSingleMobBotRetry(this.alreadyLuredMobs)
            //Create targetted mob packet.
	    if(this.currentTarget && this.oldClosestMob != this.currentTarget && settings.useTargetMonster)
                SendPackets.TargetedSomeone.setTarget(this.currentTarget.Id).send(this.kalClient.socket, dataStore)
            this.oldClosestMob = this.currentTarget
            this.howLongAttackingMob = new Date().getTime()
        } else if(this.currentTarget != this.lastCurrentTarget) {
            this.howLongAttackingMob = new Date().getTime()
            this.countResetLuredMobsList += 1
            if(this.countResetLuredMobsList > 20) {
                this.alreadyLuredMobs = []
                this.countResetLuredMobsList = 0
            }
        }
        
        if(this.justSoldItems) {
            //Quickfix to not attack monsters after auto-selling that are too far away.
            if (!this.currentTarget || usecases.GetDistanceFrom(this.currentTarget) > 1000) {
                this.currentTarget == null
                console.log("player just sold items no more botting.")
                return
            }
            this.justSoldItems = false
        }
        
        //if you dead.. then SingleMobBot not work anymore.
        if((dataStore.myCharacterInfo.healthPoints && dataStore.myCharacterInfo.healthPoints.value <= 0) || 
            myPlayer.isKneeling || myPlayer.isReviving ) {
            this.currentTarget = null
            console.log("player is dead no more botting for now")
            return
        }
        
	//Wait 5 seconds until moving back to spot.
	if(myPlayer.isRevived) {
	    if (this.kalClient.exclusiveDaemon) return
            this.kalClient.exclusiveDaemon = this
	    this.howLongBeenDead = new Date().getTime()
	    myPlayer.isRevived = false
	    myPlayer.isReviving = false
	    this.currentTarget = null
	    console.log("player revived")
	}
	
        //Wait 5 seconds after you are dead.. until you can start moving.
        if (this.howLongBeenDead != 0 && (new Date().getTime() - this.howLongBeenDead) > 5000) {
            if (this.whichDungeonImIn) {
	        this.waitingForTeleport = true
                usecases.GoToTarget(this.whichDungeonImIn.entrance)
                await this.waitForTeleport()
	        for(let i=0 ; i<4 ; i++) usecases.ButtonActions.goUnderground()
	        if(usecases.IsInD3LordRoom(this.spotPosition)) {
	            usecases.GoToTarget(Point.D3LordTeleportMonument())
	            const npcId = Array.from(dataStore.npcs.values()).find(npc=>npc.Index.value === 396)
	            if(npcId) {
	                SendPackets.ClickNpc.click(npcId.Id).send(this.kalClient.socket, dataStore)
	                SendPackets.ClickWindowDialog.click(npcId.Id).send(this.kalClient.socket, dataStore)
	            } else if(this.D3LordTeleportMonumentNpcId) {
	                SendPackets.ClickNpc.click(this.D3LordTeleportMonumentNpcId).send(this.kalClient.socket, dataStore)
	                SendPackets.ClickWindowDialog.click(this.D3LordTeleportMonumentNpcId).send(this.kalClient.socket, dataStore)
	            }
	        } else {
	            usecases.GoToTarget(this.spotPosition)
	        }
            } else if(!this.whichDungeonImIn) {
	        usecases.GoToTarget(this.spotPosition)
	    }
            //Utils.DistanceBetween2D(this.kalClient.usecases.GetMyPosition(), this.spotPosition) != 0;
            this.currentTarget = null
            this.howLongBeenDead = 0
            this.kalClient.exclusiveDaemon = null
            console.log("player teleported back")
            return
        }
        
        if(this.howLongBeenDead != 0) return
        //Release the exclusiveDaemon
        if( this.howLongBeenDead == 0 && this.kalClient.exclusiveDaemon && this.kalClient.exclusiveDaemon.constructor.name === "SingleMobBot" ) {
            this.kalClient.exclusiveDaemon = null
        }
  
        //Anti Die code
        if(settings.antiDie) {
            const myPlayerHealthPercentage = dataStore.myCharacterInfo.getHealthPercentage()
            if (myPlayerHealthPercentage > 55 && this.startPosition) {
                if(settings.useAutoUnderground)
                    usecases.GoToTarget(this.startPosition, 1)
                else
                    usecases.GoToTarget(this.startPosition)
                this.startPosition = null
            }
        }
        
        const currentTarget = this.currentTarget
        if (!currentTarget || (settings.safeSingleMobBot && usecases.GetDistanceFrom(currentTarget) > 1000)) {
            this.currentTarget == null
            console.log("target removed too far or not existing")
            return
        }
        
        //Anti Die code
        if(settings.antiDie) {
            const myPlayerHealthPercentage = dataStore.myCharacterInfo.getHealthPercentage()
            if (myPlayerHealthPercentage < 35) {
                this.startPosition = currentTarget
                let safeCoords = Point.fromValues(currentTarget.X.value - 100, currentTarget.Y.value - 100, myPlayer.Z)
                if(settings.useAutoUnderground)
                    usecases.GoToTarget(safeCoords, 1)  //1, so people don't see me!
                else
                    usecases.GoToTarget(safeCoords)
                return
            }
        }
        
        if(usecases.GetDistanceFrom(currentTarget) > settings.singleMobbotMaxDistanceWalk) {
            if(settings.useAutoUnderground)
                usecases.GoToTarget(currentTarget, 1) //1, so people don't see me!
            else
                usecases.GoToTarget(currentTarget)
        }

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
        
        //Thief Skills
        usecases.CastSkill.DanceOfKilling()
        usecases.CastSkill.Confusion(currentTarget)
        usecases.CastSkill.SpinAttack(currentTarget)
        usecases.CastSkill.ShadowSlashOne(currentTarget)
        usecases.CastSkill.ShadowSlashTwo(currentTarget)
        usecases.CastSkill.CounterAttack()
        usecases.CastSkill.DualShadow(currentTarget)
        usecases.CastSkill.ArmorBreaker(currentTarget)
        usecases.CastSkill.FatalWound(currentTarget)
        usecases.CastSkill.VitalStrike(currentTarget)
        usecases.CastSkill.Rupture(currentTarget)
        usecases.CastSkill.SpinAttack(currentTarget)
        usecases.CastSkill.StrongSword(currentTarget)
        usecases.CastSkill.TwinBladeStrike(currentTarget)
        usecases.CastSkill.IntangibleSlash(currentTarget)
        usecases.CastSkill.LightningSlashThief(currentTarget)
        usecases.CastSkill.SpinBlade()
        usecases.CastSkill.CriticalStrike(currentTarget)
        usecases.CastSkill.Sting(currentTarget)
	usecases.CastSkill.Swipe(currentTarget)
		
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
        usecases.CastSkill.Hypnotism(currentTarget)
        usecases.CastSkill.FlameInjection(currentTarget)
        usecases.CastSkill.SoulDestruction(currentTarget)
	usecases.CastSkill.Punishment(currentTarget)
        usecases.CastSkill.Icicle()
        usecases.CastSkill.LightningArrow(currentTarget)
        usecases.CastSkill.Fireball(currentTarget)
        usecases.CastSkill.IceArrow(currentTarget) 
        usecases.CastSkill.Thunderbolt(currentTarget)
        usecases.CastSkill.EnergyExplosionOne(currentTarget)
        usecases.CastSkill.EnergyExplosionTwo(currentTarget)
        usecases.CastSkill.Bombing()
        usecases.CastSkill.Incapacitation()
        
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
        
        //Shaman Skills
        usecases.CastSkill.GhostBlade(currentTarget)
        usecases.CastSkill.PainofSoul(currentTarget)
        usecases.CastSkill.DeadmansHandOne(currentTarget)
        usecases.CastSkill.DeadmansHandTwo(currentTarget)
        usecases.CastSkill.DrainBlood(currentTarget)
        usecases.CastSkill.AmplificationofBlood(currentTarget)
        usecases.CastSkill.WaveofEmperor(currentTarget)  
        usecases.CastSkill.Hurricane(currentTarget)  
        usecases.CastSkill.Collapse(currentTarget)  
        usecases.CastSkill.SoulBlow(currentTarget)  
        usecases.CastSkill.SpearofPain(currentTarget)
        usecases.CastSkill.GhostFlash(currentTarget)
        usecases.CastSkill.Wave(currentTarget)
        usecases.CastSkill.GhostSpear(currentTarget)
        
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
        
        this.lastCurrentTarget = currentTarget
    }
    
    onRecvPacketReaction(packet) {
        if (packet instanceof RecvPackets.TargetDiedPacket ||
            packet instanceof RecvPackets.MobDestroyedPacket ||
            packet instanceof RecvPackets.MobDisappearPacket) {
            if (this.currentTarget && packet.mobId.value == this.currentTarget.Id.value) {
                this.currentTarget = null
            }
        } else if (packet instanceof RecvPackets.PlayerTeleportedOrRevivedPacket) {
            this.currentTarget = null
        } else if (packet instanceof RecvPackets.NpcAppearPacket) {
          //Doggebi Lord Teleport Monument npc spawned.
           if (packet.npcIndex.value == 396)
              this.D3LordTeleportMonumentNpcId = packet.npcId
        } else if (packet instanceof RecvPackets.FinishedLoading) {
            this.waitingForTeleport = false
        }
    }
}