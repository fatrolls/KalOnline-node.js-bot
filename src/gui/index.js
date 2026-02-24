const libui = require("libui-node")
const HackServerWindow = require('./HackServerWindow')
const KalClientTab = require('../kal-client/gui')
const ServerSettingsTab = require('./ServerSettingsTab')

class HackServerGui {

    constructor(kalClients, serverSettings) {
        this.kalClients = kalClients
        this.window = new HackServerWindow()
        this.window.show()
        this.serverSettingsTab = new ServerSettingsTab(serverSettings, "Server settings")
        this.kalClientTabs = []
        this.tabComponent = new libui.UiTab()
        this.window.setChild(this.tabComponent)
        this.renderTabs()
        this.startEventLoop()
    }

    startEventLoop() {
        libui.startLoop()
    }

    newClientConnected(kalClient) {
        this.kalClientTabs.push(new KalClientTab(kalClient, "New client"))
        this.renderTabs()
    }

    clientDisconnected(kalClient) {
        const index = this.kalClientTabs.indexOf(kalClient.settings.gui)
        this.kalClientTabs.splice(index, 1)
        this.renderTabs()
    }

    renderTabs() {
        while (this.tabComponent.numPages() !== 0) {
            this.tabComponent.deleteAt(this.tabComponent.numPages() -1)
        }
        this.tabComponent.append(this.serverSettingsTab.tabName, this.serverSettingsTab)
        this.kalClientTabs.forEach(tab => {
            this.tabComponent.append(tab.tabName, tab)
        })
    }
}

module.exports = HackServerGui