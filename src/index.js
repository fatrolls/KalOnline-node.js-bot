var net = require('net')

const KalClient = require('./kal-client')
const ServerSettings = require('./ServerSettings')
const ServerDaemons = require('./daemons')
const HackServerGui = require('./gui')
const UseCases = require('./usecases')

const serverSettings = new ServerSettings()
const kalClients = []
const serverGui = new HackServerGui(kalClients, serverSettings)
const usecases = new UseCases(kalClients)
const daemons = Object.keys(ServerDaemons)
    .map(daemonKey => new ServerDaemons[daemonKey](kalClients, serverGui, serverSettings, usecases))

var server = net.createServer(function(socket) {
  let kalClient = new KalClient(socket, serverGui, daemons)
    kalClients.push(kalClient)
    serverGui.newClientConnected(kalClient)

    // When client send data complete.
    socket.on('end', function () {
        console.log('Client disconnect.')

	const index = kalClients.indexOf(kalClient)
        kalClients.splice(index, 1)
        kalClient.destroy()
        serverGui.clientDisconnected(kalClient)
        
        // Get current connections count.
        server.getConnections(function (err, count) {
            if(!err)
            {
                // Print current connection count in server console.
                console.log("There are %d connections now. ", count)
            }else
            {
                console.error(JSON.stringify(err))
            }

        })
    })

    // When client timeout.
    socket.on('timeout', function () {
        console.log('Client request time out. ')
        const index = kalClients.indexOf(kalClient)
        kalClients.splice(index, 1)
        kalClient.destroy()
        serverGui.clientDisconnected(kalClient)
    })
    
    socket.on('error', function(err){
    	console.log("Error: " + err.message)
    	const index = kalClients.indexOf(kalClient)
        kalClients.splice(index, 1)
        kalClient.destroy()
        serverGui.clientDisconnected(kalClient)
    })
})

// Make the server a TCP server listening on port 3000.
server.listen(3000, function () {

    // Get server address info.
    var serverInfo = server.address()

    var serverInfoJson = JSON.stringify(serverInfo)

    console.log('TCP server listen on address : ' + serverInfoJson)

    server.on('close', function () {
        console.log('TCP server socket is closed.')
    })

    server.on('error', function (error) {
        console.error(JSON.stringify(error))
    })

})