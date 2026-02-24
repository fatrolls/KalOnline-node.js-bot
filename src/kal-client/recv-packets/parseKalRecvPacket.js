const Headers = require('./headers')
const RecvPacket = require('./packets/RecvPacket')
const RecvPackets = require('./packets')

const PlayerOrMobStateChangedPacket = require('./creators/PlayerOrMobStateChangedPacket')
const CharacterInfoChangedPacket = require('./creators/CharacterInfoChangedPacket')
const SomeonePropertyChangedPacket = require('./creators/SomeonePropertyChangedPacket')

function parseKalRecvPacket(data) {
    const packetHeader = data[2]

    switch (packetHeader) {
        case Headers.PING:
        case Headers.PING_2:
        case Headers.PROBABLY_XTRAP:
            return new RecvPacket(data)
        case Headers.MOB_MOVE:
        case Headers.MOB_MOVE_STOP:
            return new RecvPackets.MobMovePacket(data)
        case Headers.PLAYER_MOVE:
        case Headers.PLAYER_MOVE_STOP:
            return new RecvPackets.PlayerMovePacket(data)
        case Headers.PLAYER_OR_MOB_STATE_CHANGE:
            return PlayerOrMobStateChangedPacket.create(data)
        case Headers.PLAYER_APPEAR:
            return new RecvPackets.PlayerAppearPacket(data)
        case Headers.MOB_APPEAR:
            return new RecvPackets.MobAppearPacket(data)
        case Headers.PLAYER_DISAPPEAR:
            return new RecvPackets.PlayerDisappearPacket(data)
        case Headers.MOB_DISAPPEAR:
            return new RecvPackets.MobDisappearPacket(data)
        case Headers.ON_LOGIN_CHARACTER_INFO:
            return new RecvPackets.OnLoginCharacterInfoPacket(data) 
        case Headers.ON_LOGIN_INVENTORY:
            return new RecvPackets.OnLoginInventoryPacket(data)
        case Headers.GO_TO_SELECT_CHARACTER:
            return new RecvPackets.GoToSelectCharacterPacket(data)
        case Headers.ON_LOGIN_SKILLS:
            return new RecvPackets.OnLoginSkillsPacket(data)
        case Headers.CHARACTER_INFO_CHANGE:
            return CharacterInfoChangedPacket.create(data)
        case Headers.SKILL_GRADE_CHANGED:
            return new RecvPackets.SkillGradeChangedPacket(data)
        case Headers.NEW_ITEM_IN_INVENTORY:
            return new RecvPackets.NewItemInInventoryPacket(data)
        case Headers.ITEM_AMOUNT_UPDATED_IN_INVENTORY:
            return new RecvPackets.ItemAmountUpdatedInInventoryPacket(data)
        case Headers.PLAYER_TELEPORTED_OR_REVIVED:
            return new RecvPackets.PlayerTeleportedOrRevivedPacket(data)
        case Headers.PLAYER_COORDS_SYNC:
            return new RecvPackets.PlayerCoordsSyncPacket(data)
        case Headers.ITEM_REMOVED_FROM_INVENTORY:
            return new RecvPackets.ItemRemovedFromInventoryPacket(data)
        case Headers.DROP_APPEAR:
            return new RecvPackets.DropAppearPacket(data)
        case Headers.DROP_DISAPPEAR:
            return new RecvPackets.DropDisappearPacket(data)
        case Headers.TARGET_DIED:
            return new RecvPackets.TargetDiedPacket(data)
        case Headers.NPC_APPEAR:
            return new RecvPackets.NpcAppearPacket(data)
        case Headers.NPC_DISAPPEAR:
            return new RecvPackets.NpcDisappearPacket(data)
        case Headers.ITEM_EQUIPPED:
            return new RecvPackets.PlayerEquippedItemPacket(data)
        case Headers.ITEM_UNEQUIPPED:
            return new RecvPackets.PlayerUnequippedItemPacket(data)
        case Headers.SOMEBODY_ATTACKS_SOMEONE:
            return new RecvPackets.SomebodyAttacksSomeonePacket(data)
        case Headers.PROPERTY_CHANGED:
            return SomeonePropertyChangedPacket.create(data)
        case Headers.SKILL_COOLDOWN_RESET:
            return new RecvPackets.SkillCooldownReset(data)
        case Headers.QUEST_PROGRESS:
            return new RecvPackets.QuestProgressPacket(data)
        case Headers.FINISHED_LOADING:
            return new RecvPackets.FinishedLoading(data)
        default:
            //console.log("recv: ");console.log(data)
            //console.log(`Header ${data[2].toString(16)}`)
            break;
    }

    return new RecvPacket()
}

module.exports = parseKalRecvPacket