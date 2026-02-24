const Packet = require('./Packet')
const Headers = require('../headers')
const { UInt8, UInt16, UInt32, ItemAmount, Id, ItemIndex, StringNT } = require('../../data-types')

class SendItemMailBox extends Packet {

    constructor({message, playerName, itemId, itemIndex, itemAmount, mailIndex, viewMailBoxItem, refreshMailBox, takeMailBoxItem, deleteMailBoxItem}) {
        super()
        if(message)
        	this.message = message
        if(playerName)
        	this.playerName = playerName
        if(itemId)
        	this.itemIdSent = itemId
        if(itemIndex)
        	this.itemIndexSent = itemIndex
        if(itemAmount)
        	this.itemAmountSent = itemAmount
        if(viewMailBoxItem)
        	this.viewMailBoxItem = true
        if(mailIndex)
        	this.mailIndex = mailIndex
        if(refreshMailBox)
        	this.refreshMailBox = true
        if(takeMailBoxItem)
        	this.takeMailBoxItem = true
        if(deleteMailBoxItem)
        	this.deleteMailBoxItem = true
        console.log(this)
    }

    static fromData(data) {
    
    console.log(data)
    console.log("len = " + data.length)
        if (data.length == 4)
            //Refresh Mailbox.
            /*
                Sending Packet:
                000000: 04 00 3a 02
            */
            return new this({refreshMailBox: true})
        else if (data.length == 8 && UInt8.fromData(data.slice(3, 3+1)).value === 6)
            //Retieving mailbox message.
            
            /*
                Sending Packet:
                000000: 08 00 3a 06 6b 69 0a 00
            */
            return new this({viewMailBoxItem: true, mailIndex: UInt32.fromData(data.slice(4, 4+4))})
        else if ((data.length == 8 && UInt8.fromData(data.slice(3, 3+1)).value === 9) ||
                 (data.length >= 8 && UInt8.fromData(data.slice(3, 3+1)).value === 12))
            //Delete mailbox item message.
            
            /*
                Sending Packet:
                000000: 08 00 3a 09 47 6c 0a 00
                or multiple deletes at once.
                Sending Packet:
                000000: 10 00 3a 0c 02 00 00 00 6a 6c 0a 00 75 6c 0a 00
            */
            return new this({deleteMailBoxItem: true, mailIndex: UInt32.fromData(data.slice(4, 4+4))})
        else if (data.length == 8 && UInt8.fromData(data.slice(3, 3+1)).value === 10)
            //Take mailbox item message.
            
            /*
                Sending Packet:
                000000: 08 00 3a 0a 6b 69 0a 00
            */
            return new this({takeMailBoxItem: true, mailIndex: UInt32.fromData(data.slice(4, 4+4))})
        else if(data.length > 5 && UInt16.fromData(data.slice(3, 3+2)).value === 0) {
            //Sending plain letter.
            
            /*
                Sending Packet:            messge     spacer    send to person
                000000: 12 00 3a 00 00 [74 65 73 74] [00 01] [66 6c 74 65 73 74 00]
            */
            
            const message = StringNT.fromData(data.slice(5))
            const messageLengthIndex = 5+message.data.length+1; //+1 [01] spacer and one ahead.
            
            if(data.length > messageLengthIndex) {
                const playerName = StringNT.fromData(data.slice(messageLengthIndex))
                return new this({message: message, playerName: playerName})
            } else {
                return new this({})
            }
        } else if(data.length > 5 && UInt16.fromData(data.slice(3, 3+2)).value === 256) {
            //Sending item in mailbox
            const message = StringNT.fromData(data.slice(5))
            const messageLengthIndex = 5+message.data.length //+5 for header strip
            const playerName = StringNT.fromData(data.slice(messageLengthIndex))
            const playerNameLengthIndex = messageLengthIndex+playerName.data.length
            
            /*
                Sending Packet:        msg 'a'  fltest = sender name    item iid          amount items
                000000: 1d 00 3a 00 01 [61 00] [66 6c 74 65 73 74 00] [ea cc 35 80 c0] 00 [00 0a] 00 00 00 00 00 00 00
            */

            if(data.length >= (playerNameLengthIndex + 4 + 2 + 2)) { //item iid = 4 in size + item index = 2 in size, item amount = 2 in size
                const itemId = Id.fromData(data.slice(playerNameLengthIndex, playerNameLengthIndex+4))
                const itemIndex = ItemIndex.fromData(data.slice(playerNameLengthIndex+4, playerNameLengthIndex+4+2))
                const itemAmount = ItemAmount.fromData(data.slice(playerNameLengthIndex+7, playerNameLengthIndex+7+2))                                           
                return new this({message: message, playerName: playerName, itemId: itemId, itemIndex: itemIndex, itemAmount: itemAmount})
            }
        } else {
            console.log("Unknown mailbox packet")
            //All failed return null mailbox class
            return new this({})
        }
    }

    updateDataStore(dataStore) {
        if(this.itemIdSent == undefined || this.itemAmountSent == undefined) return
        const item = dataStore.getInventoryItem(this.itemIdSent)
        if (item && item.Amount.value > this.itemAmountSent.value )
            item.Amount = ItemAmount.minus(item.Amount, this.itemAmountSent)
        else
            dataStore.removeInventoryItem(this.itemIdSent)
            
        //console.log("mailbox inv packet")
	//console.log(JSON.stringify(Array.from(dataStore.inventoryItems.entries()))) //remove later 
    }

    getPacketHeader() {
        return Headers.SEND_ITEM_MAILBOX
    }

    getPacketData() {
        return Buffer.concat([UInt8.fromValue(0).data, UInt8.fromValue(1).data, this.message.data, this.playerName.data, this.itemIdSent.data, this.itemIndexSent.data, UInt8.fromValue(0).data, ItemAmount.fromValueShort(this.itemAmountSent.value).data, UInt32.fromValue(0).data, UInt16.fromValue(0).data])
    }
    
    static Mail(playerName, item) {
    	const messageToSendToMailBox = StringNT.fromValue("a");
    	const playerToSendToMailBox = StringNT.fromValue(playerName);
    	//{message, playerName, itemId, itemIndex, itemAmount, mailIndex, viewMailBoxItem, refreshMailBox, takeMailBoxItem, deleteMailBoxItem}
        return new this({message: messageToSendToMailBox, playerName: playerToSendToMailBox, itemId: item.Id, itemIndex: item.Index, itemAmount: item.Amount})
    }
}

module.exports = SendItemMailBox