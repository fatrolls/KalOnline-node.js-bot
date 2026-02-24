const Utils = require('./Utils')
const SkillCaster = require('./SkillCaster')
const NoCdSkillCaster = require('./NoCdSkillCaster')
const ItemUser = require('./ItemUser')
const ButtonActions = require('./ButtonActions')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const { MoveCoord, Coord, SkillId, PlayerStat } = require('../data-types')
const Mobs = require('../data-static/Mobs')
const Dungeons = require('../data-static/Dungeons')
const Citys = require('../data-static/Citys')
const Point = require('../data-static/Point')
const Area = require('../data-static/Area')
const ItemsToSellIndexes = require('../data-static/ItemsToSellIndexes')
const CommonSkills = require('../data-static/skills/CommonSkills')

const isMobTargetedByOthers = require('./isMobTargetedByOthers')
const sleep = ms => new Promise(res => setTimeout(res, ms));

class KalClientUseCases {

    constructor(kalClient) {
        this.socket = kalClient.socket
        this.dataStore = kalClient.dataStore
        this.settings = kalClient.settings
        this.kalClient = kalClient
        this.CastSkill = new SkillCaster(this.socket, this.dataStore, this.settings, this)
        this.CastSkillNoCd = new NoCdSkillCaster(this.socket, this.dataStore, this.settings, this)
        this.UseItem = new ItemUser(this.socket, this.dataStore, this.settings)
        this.ItemUser = this.UseItem
        this.ButtonActions = new ButtonActions(this.socket, this.dataStore, this.settings, this)
        this.PickUpDrop = this.PickUpDrop.bind(this)
        this.GetDungeonImIn = this.GetDungeonImIn.bind(this)
        this.GetMobForSingleMobBot = this.GetMobForSingleMobBot.bind(this)
        this.GetMobForSingleMobBotRetry = this.GetMobForSingleMobBotRetry.bind(this)
        this.GetClosetWoodenBox = this.GetClosetWoodenBox.bind(this)   
        this.GetClosestMob = this.GetClosestMob.bind(this)
        this.goToNearestCity = this.goToNearestCity.bind(this)
    }

    ApplySpeedHackValue() {
        const myPlayer = this.dataStore.myPlayer
        const newSpeed = PlayerStat.fromValue(this.settings.speedHackValue)
        
        if (!myPlayer) return

        RecvPackets.SomeoneSpeedChangedPacket.simulate(myPlayer.Id, newSpeed, this.socket, this.dataStore)
    }

    PickDropsAroundMe() {
        this.dataStore.drops.forEach(this.PickUpDrop)
    }

    GetMyPosition() {
        const myPlayer = this.dataStore.myPlayer
        if (!myPlayer) return

        return new Point(Coord.fromValue(myPlayer.X.value), Coord.fromValue(myPlayer.Y.value), Coord.fromValue(myPlayer.Z.value))
    }

    GetPlayerForSpamKick() {
        const myPlayer = this.dataStore.myPlayer
        if (!myPlayer) return

        const playerName = this.settings.spamKickPlayer
        const maxDistance = this.settings.maxAskDuelRange
        const player = Array.from(this.dataStore.players.values()).find(player => player.Name.value === playerName)
        if (!player) return
        if (this.GetDistanceFrom(player) < maxDistance) return player
    }

    BeheadMobsAroundMe() {
        this.dataStore.mobs.forEach(mob => {
            if(this.dataStore.getMobBehead(mob)) {
                this.CastSkill.Beheading(mob) 
            }     
        })
    }

    GetDungeonImIn() {
        const myPosition = this.GetMyPosition()
        if (!myPosition) return

        try {
            Dungeons.forEach(dungeon => {
                if (dungeon.area.containsPoint(myPosition))
                    throw dungeon
            })
        } catch(dungeon) {
            return dungeon
        }
    }
    
    IsInD3LordRoom(savedPosition) {
        if (!savedPosition) return false
        if(Area.D3LordRoom().containsPoint(savedPosition))
            return true
        return false
    }
    
    IsDungeonCoords(coords) {
        if (!coords) return false

        try {
            Dungeons.forEach(dungeon => {
                if (dungeon.area.containsPoint(coords))
                    return true
            })
        } catch(dungeon) {
            return false
        }
    }

    goToNearestCity() {
        const nearestCity = this.GetNearestCity()
        if (!nearestCity) {
            this.GoToTarget(nearestCity)
        }
    }

    GetNearestCity() {
        const myPosition = this.GetMyPosition()
        if (!myPosition) return

        let minDistance = Number.MAX_SAFE_INTEGER
        let nearestCity
        Citys.forEach(city => {
            if (Utils.DistanceBetween2D(myPosition, city) < minDistance) {
                minDistance = Utils.DistanceBetween2D(myPosition, city)
                nearestCity = city
            }
        })
        return nearestCity
    }

    GetNearestNpc() {
        const myPosition = this.GetMyPosition()
        if (!myPosition) return

        let minDistance = Number.MAX_SAFE_INTEGER
        let nearestNpc
        this.dataStore.npcs.forEach(npc => {
            if (Utils.DistanceBetween2D(myPosition, npc) < minDistance) {
                minDistance = Utils.DistanceBetween2D(myPosition, npc)
                nearestNpc = npc
            }
        })
        return nearestNpc
    }

    GetGeonsAmount() {
    	let geonsAmount
        this.dataStore.inventoryItems.forEach(item => {
            if (item.Index.value == 31)
                geonsAmount = item.Amount.value
        })
        return geonsAmount
    }
    
    SubtractGeonsAmount(amountLost) {
        this.dataStore.inventoryItems.forEach(item => {
            if (item.Index.value == 31) {
            	if(item.Amount.value >= amountLost.value)
            		item.Amount = ItemAmount.minus(item.Amount, this.itemAmount)
            	else
            		item.Amount = 0
            	this.dataStore.addInventoryItem(item)
            }
        })
    }

    SellItemsToNpc(npcId) {
        this.dataStore.inventoryItems.forEach(item => {
            if (!item.isEquipped && !item.isBounded && ItemsToSellIndexes.includes(item.Index.value) && item.Index.value != 31) {
                SendPackets.SellItem.To(npcId, item).send(this.socket, this.dataStore)
            }
        })
    }

    SendItemsToMailBox(playerName) {
        this.dataStore.inventoryItems.forEach(item => {
            let startSendTime = Date.now()
            while(true) {
                if(Date.now() - startSendTime < 450) continue
                startSendTime = Date.now()
                if (!item.isEquipped && !item.isBounded && ItemsToSellIndexes.includes(item.Index.value) && item.Index.value != 31) {
            	    if(this.GetGeonsAmount() >= 100) {
	                SendPackets.SendItemMailBox.Mail(playerName, item).send(this.socket, this.dataStore)
	                this.SubtractGeonsAmount(100)
                    }
                }
                break
            }
        })
    }

    GetMobForSingleMobBot() {
        const singleMobSelection = Mobs.get(this.settings.singleMobSelection)
        const { kalClient, settings, socket, dataStore } = this
        const mobCondition = (mob) => 
            (mob.Class.value === singleMobSelection.classValue || singleMobSelection.classValue == 0) &&
            !(mob.Class.value == 291 || mob.Class.value == 292 || mob.Class.value == 293 || mob.Class.value == 294 || mob.Class.value == 295 || mob.Class.value == 296 || mob.Class.value == 297 || mob.Class.value == 212 || mob.Class.value == 213 || mob.Class.value == 214 || mob.Class.value == 221 || mob.Class.value == 222 || mob.Class.value == 223 || mob.Class.value == 224 || mob.Class.value == 225 || mob.Class.value == 226 || mob.Class.value == 227) &&
            !isMobTargetedByOthers(kalClient, mob)
	let mob = this.GetClosestMob(mobCondition)
	
        return mob
    }
    
    GetMobForSingleMobBotRetry(currentTargets) {
        const singleMobSelection = Mobs.get(this.settings.singleMobSelection);
        const { kalClient, settings, socket, dataStore } = this;

        // Define the mobCondition with the new check for currentTargets array
        const mobCondition = (mob) => 
        (mob.Class.value === singleMobSelection.classValue || singleMobSelection.classValue === 0) &&
        !(mob.Class.value === 291 || mob.Class.value === 292 || mob.Class.value === 293 || 
          mob.Class.value === 294 || mob.Class.value === 295 || mob.Class.value === 296 || 
          mob.Class.value === 297 || mob.Class.value === 212 || mob.Class.value === 213 || 
          mob.Class.value === 214 || mob.Class.value === 221 || mob.Class.value === 222 || 
          mob.Class.value === 223 || mob.Class.value === 224 || mob.Class.value === 225 || 
          mob.Class.value === 226 || mob.Class.value === 227) &&
        !isMobTargetedByOthers(kalClient, mob) &&
        !currentTargets.some(target => target.Id && target.Id === mob.Id); // Check if mob.Id is in the array

        // Use the updated mobCondition
        let mob = this.GetClosestMob(mobCondition);

        return mob;
    }

    GetClosestMob(additionalMobCondition = (mob) => true) {
        const myPlayer = this.dataStore.myPlayer
        if (!myPlayer) return
        let closestMob
        let minDistance = Number.MAX_SAFE_INTEGER
        this.dataStore.mobs.forEach(mob => {
            const distance = Utils.DistanceBetween2D(myPlayer, mob)
            if (!mob.isKneeling && distance < minDistance && additionalMobCondition(mob) &&
             !(mob.Class.value == 291 || mob.Class.value == 292 || mob.Class.value == 293 || mob.Class.value == 294 || mob.Class.value == 295 || mob.Class.value == 296 || mob.Class.value == 297 || mob.Class.value == 212 || mob.Class.value == 213 || mob.Class.value == 214 || mob.Class.value == 221 || mob.Class.value == 222 || mob.Class.value == 223 || mob.Class.value == 224 || mob.Class.value == 225 || mob.Class.value == 226 || mob.Class.value == 227)) {
                minDistance = distance
                closestMob = mob
            }
        })
        return closestMob
    }

    GetClosetWoodenBox() {
        const myPlayer = this.dataStore.myPlayer
        if (!myPlayer) return
        let closestMob
        let minDistance = Number.MAX_SAFE_INTEGER
        this.dataStore.mobs.forEach(mob => {
            const distance = Utils.DistanceBetween2D(myPlayer, mob)
            if (!mob.isKneeling && distance < minDistance &&
             (mob.Class.value == 291 || mob.Class.value == 292 || mob.Class.value == 293 || mob.Class.value == 294 || mob.Class.value == 295 || mob.Class.value == 296 || mob.Class.value == 297 || mob.Class.value == 212 || mob.Class.value == 221 || mob.Class.value == 222 || mob.Class.value == 223 || mob.Class.value == 224 || mob.Class.value == 225 || mob.Class.value == 226 || mob.Class.value == 227)) {
                minDistance = distance
                closestMob = mob
            }
        })
        return closestMob
    }

    GetDistanceFrom(mob) {
        const myPlayer = this.dataStore.myPlayer
        if (!myPlayer) return
        return Utils.DistanceBetween2D(myPlayer, mob)
    }

    PickUpDrop(drop) {
        const { dataStore, settings, socket } = this
        const { myPlayer } = dataStore
        if (!myPlayer || myPlayer.isKneeling)
            return
	
	//cooldown -HighGamer
	if(!dataStore.getDrop(drop))
	    return

        if (!myPlayer.isKneeling && Utils.DistanceBetween2D(myPlayer, drop) < settings.maxPickRange)
            SendPackets.PickUpDrop.drop(drop).send(socket, dataStore)
    }

    NormalAttack(target) {
        const { myPlayer } = this.dataStore
        if (!myPlayer || !target) return
        
        const skill = CommonSkills.get("NormalAttack")

        if (!this.CastSkill.isSkillOnCooldown(skill.skillId) && target && target.Id.value !== 0)
            SendPackets.NormalAttack.Attack(target.Id, myPlayer.Z).send(this.socket, this.dataStore)
    }


    GoToXYZ(coordX, coordY, coordZ) {
        this.GoToTarget(new Point(coordX, coordY, coordZ))
    }

    GoToTarget(target, modZ = 0) {
        const { dataStore, settings } = this
        const { myPlayer } = dataStore
        
        if (!myPlayer || !target) return
        if (!target.Z) target.Z = myPlayer.Z //Quickfix - HighGamer :D
        if (!target.Z || !myPlayer.Z) {
            console.log("bad GoToTarget ignored, will cause connection loss")
            console.log(target)
            console.log(myPlayer)
            return
        }
        
        /*
        console.log("------------------------------------------------------")
        console.log("distances: " + Utils.DifferenceX(target, myPlayer) + ","+ Utils.DifferenceY(target, myPlayer) +","+Utils.DifferenceZ(target, myPlayer)+" : " + target.X.value + ","+target.Y.value+","+target.Z.value+ " : " + myPlayer.X.value+","+myPlayer.Y.value+","+myPlayer.Z.value)
                        let diffXz = Utils.DifferenceX(target, myPlayer),
                      diffYz = Utils.DifferenceY(target, myPlayer),
                      distz = Utils.DistanceBetween2D(myPlayer, target)
        console.log("DistanceBetween2D: " + Utils.DistanceBetween2D(myPlayer, target) + ": " + Math.round(diffXz / distz * 35), ","+Math.round(diffYz / distz * 35))
        */
        
        //Modified Z so people don't see me!
        let useUG = false
        if(modZ) {
            target.Z = myPlayer.SavedZ
            useUG = true
        } else {
            useUG = false
        }
        
        if(!useUG || (("dontUseZCoordinate" in myPlayer && myPlayer.dontUseZCoordinate) && ("dontUseZCoordinate" in target && target.dontUseZCoordinate)))
            if (Utils.DistanceBetween2D(myPlayer, target) == 0) return
        else if ((("dontUseZCoordinate" in myPlayer && !myPlayer.dontUseZCoordinate) && ("dontUseZCoordinate" in target && !target.dontUseZCoordinate)))
            if (Utils.DistanceBetween3D(myPlayer, target) == 0) return
        
        if(!useUG || (("dontUseZCoordinate" in myPlayer && myPlayer.dontUseZCoordinate) && ("dontUseZCoordinate" in target && target.dontUseZCoordinate))) {
            //console.log("using 2d")
            let startWalkTime = Date.now()
            
            while (Utils.DistanceBetweenX(myPlayer, target) > 35 || Utils.DistanceBetweenY(myPlayer, target) > 35) {
            	if(myPlayer.isMovementProcessed) {
	            const diffX = Utils.DifferenceX(target, myPlayer),
	                  diffY = Utils.DifferenceY(target, myPlayer),
	                  distance = Utils.DistanceBetween2D(myPlayer, target),
	                  moveX = MoveCoord.fromValue(Math.round(diffX / distance * 35)),
	                  moveY = MoveCoord.fromValue(Math.round(diffY / distance * 35))

	            //Sleep 450 milliseconds per walk.
                    if(Date.now() - startWalkTime < settings.teleportSpeedDelay) continue 
                    startWalkTime = Date.now()
                    
                    myPlayer.isMovementProcessed = false
	            SendPackets.PlayerMove.byCoords(moveX, moveY, MoveCoord.fromValue(0)).send(this.socket, this.dataStore)
	            if(!settings.singleMobBotNoMoveAnimation)
	                RecvPackets.PlayerCoordsSyncPacket.simulate(this.socket, this.dataStore)
                }
            }
            
            startWalkTime = Date.now()
            
            while(true) {
                //Sleep 450 milliseconds per walk.
                if(Date.now() - startWalkTime < settings.teleportSpeedDelay) continue 
                startWalkTime = Date.now()
                
                if(myPlayer.isMovementProcessed) {
                    const moveX = MoveCoord.fromValue(Utils.DifferenceX(target, myPlayer)),
                          moveY = MoveCoord.fromValue(Utils.DifferenceY(target, myPlayer))
                    
                    myPlayer.isMovementProcessed = false
                    SendPackets.PlayerMoveStop.byCoords(moveX, moveY, MoveCoord.fromValue(0)).send(this.socket, this.dataStore)
                }
                break
            }
        } else {
            //console.log("using 3d")
            let startWalkTime = Date.now()
            
            while (Utils.DistanceBetweenX(myPlayer, target) > 35 || Utils.DistanceBetweenY(myPlayer, target) > 35 || Utils.DistanceBetweenZ(myPlayer, target) > 35) {
                if(myPlayer.isMovementProcessed) {
                    const diffX = Utils.DifferenceX(target, myPlayer),
                          diffY = Utils.DifferenceY(target, myPlayer),
                          diffZ = Utils.DifferenceZ(target, myPlayer),
                          distance = Utils.DistanceBetween3D(myPlayer, target),
                          moveX = MoveCoord.fromValue(Math.round(diffX / distance * 35)),
                          moveY = MoveCoord.fromValue(Math.round(diffY / distance * 35)),
                          moveZ = MoveCoord.fromValue(Math.round(diffZ / distance * 35))
	            
	            //Sleep 450 milliseconds per walk.
                    if(Date.now() - startWalkTime < settings.teleportSpeedDelay) continue 
                    startWalkTime = Date.now()
                    
            	    myPlayer.isMovementProcessed = false
                    SendPackets.PlayerMove.byCoords(moveX, moveY, moveZ).send(this.socket, this.dataStore)
                    if(!settings.singleMobBotNoMoveAnimation)
                        RecvPackets.PlayerCoordsSyncPacket.simulate(this.socket, this.dataStore)
                }
            }
            
            startWalkTime = Date.now()
            
            while(true) {
                //Sleep 450 milliseconds per walk.
                if(Date.now() - startWalkTime < settings.teleportSpeedDelay) continue 
                startWalkTime = Date.now()
                
                if(myPlayer.isMovementProcessed) {
                    const moveX = MoveCoord.fromValue(Utils.DifferenceX(target, myPlayer)),
                          moveY = MoveCoord.fromValue(Utils.DifferenceY(target, myPlayer)),
                          moveZ = MoveCoord.fromValue(Utils.DifferenceZ(target, myPlayer))

                    myPlayer.isMovementProcessed = false
                    SendPackets.PlayerMoveStop.byCoords(moveX, moveY, moveZ).send(this.socket, this.dataStore)
                }
                break
            }
        }
//console.log("------------------------------------------------------")
    }
}

module.exports = KalClientUseCases