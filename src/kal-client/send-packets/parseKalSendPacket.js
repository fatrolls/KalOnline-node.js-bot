const Headers = require('./headers')
const Packet = require('./packets/Packet')

const SendPackets = require('./packets')

function parseKalSendPacket(data) {
    const packetHeader = data[2]
    switch (packetHeader) {
        case Headers.PICKUP_DROP:
            return SendPackets.PickUpDrop.fromData(data)
        case Headers.MOVE:
            return SendPackets.PlayerMove.fromData(data)
        case Headers.MOVE_STOP:
            return SendPackets.PlayerMoveStop.fromData(data)
        case Headers.CAST_SKILL:
            return SendPackets.CastSkill.fromData(data)
        case Headers.SIT:
            return SendPackets.Sit.fromData(data)
        case Headers.NORMAL_ATTACK:
            return SendPackets.NormalAttack.fromData(data)
        case Headers.USE_ITEM:
            return SendPackets.UseItem.fromData(data)
        case Headers.USE_ON_ITEM:
            return SendPackets.UseOnItem.fromData(data)
        case Headers.TARGETED_SOMEONE:
            return SendPackets.TargetedSomeone.fromData(data)
        case Headers.OPEN_WOODEN_BOX:
            return SendPackets.OpenWoodenBox.fromData(data)
        case Headers.BUY_ITEM:
            return SendPackets.BuyItem.fromData(data)
        case Headers.SELL_ITEM:
            return SendPackets.SellItem.fromData(data)
        case Headers.ABANDON_QUEST:
            return SendPackets.AbandonQuest.fromData(data)
        case Headers.TAKE_OR_FINISH_QUEST:
            return SendPackets.TakeOrFinishQuest.fromData(data)
        case Headers.CLICK_WINDOW_DIALOG:
            return SendPackets.ClickWindowDialog.fromData(data)
        case Headers.CLICK_NPC:
            return SendPackets.ClickNpc.fromData(data)
        case Headers.SAVE_STATUE:
            return SendPackets.SaveStatue.fromData(data)
        case Headers.LOGIN:
            return SendPackets.Login.fromData(data)
        case Headers.ASK_DUEL:
            return SendPackets.AskDuel.fromData(data)
        case Headers.ASK_TRADE:
            return SendPackets.AskTrade.fromData(data)
        case Headers.SEND_CHAT_MESSAGE:
            return SendPackets.SendChatMessage.fromData(data)
        case Headers.SEND_ITEM_MAILBOX:
            return SendPackets.SendItemMailBox.fromData(data)
        default:
            //console.log("send: ");console.log(data)
            //console.log(`Header ${data[2].toString(16)}`)
            break;
    }
    return new Packet()
}

module.exports = parseKalSendPacket