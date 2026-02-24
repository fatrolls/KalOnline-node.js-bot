const ClientDataStore = require('./data-store/ClientDataStore')
const KalClientSettings = require('./settings')
const KalClientUseCases = require('./use-cases')
const Daemons = require('./daemons')

const parseKalRecvPacket = require('./recv-packets/parseKalRecvPacket')
const parseKalSendPacket = require('./send-packets/parseKalSendPacket')

const SendPackets = require('./send-packets/packets')
const RecvPackets = require('./recv-packets/packets')

class KalClient {

    constructor(socket, serverGui, serverDaemons) {
        this.onTimeTick = this.onTimeTick.bind(this)
        this.socket = socket
        this.serverGui = serverGui
        this.serverDaemons = serverDaemons
        this.getOtherClients = () => serverGui.kalClientTabs.map(tab=>tab.kalClient)
        this.dataStore = new ClientDataStore(this)
        this.daemons = new Map()
        this.exclusiveDaemon = null
        this.settings = new KalClientSettings(this)
        this.usecases = new KalClientUseCases(this)
        this.isDestroyed = false
        this.initializeSocketListeners()
        this.initializeDaemons()
        this.onTimeTick()
    }

    initializeSocketListeners() {
        this.onKalSend = this.onKalSend.bind(this)
        this.onKalRecv = this.onKalRecv.bind(this)
        
        //      this.socket.on("kalsend", this.onKalSend)
        //	this.socket.on("kalrecv", this.onKalRecv)
        
        var onKalSend = this.onKalSend.bind(this)
        var onKalRecv = this.onKalRecv.bind(this)
        
        var buffer = new Buffer(0);
        var current_buffer_size = 0;
        var totalSize = 0;
    
        // When receive client data.
	this.socket.on('data', function (data) {		
		totalSize = data.length;
		
		if(totalSize > 0) {
			var tmpBuffer = new Buffer(totalSize + current_buffer_size)
			buffer.copy(tmpBuffer, 0, 0, buffer.length) //copy the buffer of old data
			data.copy( tmpBuffer, current_buffer_size, 0, data.length) //copy new data to buffer
			buffer = tmpBuffer;
			current_buffer_size += totalSize;
		}
		
		var packetLength = buffer.readUInt16LE(0)
		
		while(packetLength <= current_buffer_size) {
			packetLength = buffer.readUInt16LE(0) //read the size
			var kalPacket_type = buffer[2];
			var kalPacket_size = buffer.readUInt16LE(3)
			var KalPacket = new Buffer(kalPacket_size)
			buffer.copy(KalPacket, 0, 3, 3 + kalPacket_size)
			
			if(kalPacket_type == 1) //send
				onKalSend(KalPacket)
			else if(kalPacket_type == 0)
				onKalRecv(KalPacket)

			if(buffer.length >= packetLength) {
				var newBuffer = new Buffer(buffer.length - packetLength);
				buffer.copy(newBuffer, 0, packetLength, packetLength + buffer.length);
				buffer = newBuffer;
				current_buffer_size -= packetLength;
			} else {
				console.log('not enough data')
			}
		}
	})

    }

    initializeDaemons() {
        Object.keys(Daemons).forEach(daemonKey => {
            this.daemons.set(daemonKey, new Daemons[daemonKey](this))
        })
    }

    async onTimeTick() {
        if (this.isDestroyed) return
        /*if(this.exclusiveDaemon) {
            console.log(this.exclusiveDaemon.constructor.name)
        }*/
        if (this.exclusiveDaemon) await this.exclusiveDaemon.onTimeTick() //fixed big bug by adding await in front of exclusiveDaemon's -HighGamer!
        else this.daemons.forEach(daemon => daemon.onTimeTick())
        setTimeout(this.onTimeTick, this.settings.timeTickInterval)
    }

    onKalSend(data) {
        const packet = parseKalSendPacket(data)
        packet.updateDataStore(this.dataStore)
        packet.reaction(this)
        this.serverDaemons.forEach(daemon => daemon.onSendPacketReaction(this, packet))
        this.daemons.forEach(daemon => daemon.onSendPacketReaction(packet))
    }

    onKalRecv(data) {
        const packet = parseKalRecvPacket(data)
        packet.updateDataStore(this.dataStore)
        packet.reaction(this)
        this.serverDaemons.forEach(daemon => daemon.onRecvPacketReaction(this, packet))
        this.daemons.forEach(daemon => daemon.onRecvPacketReaction(packet))
    }

    destroy() {
        this.isDestroyed = true
    }
}

module.exports = KalClient