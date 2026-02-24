const libui = require('libui-node')

class ServerSettingsTab extends libui.UiForm {

    constructor(serverSettings, tabName) {
        super()
        this.serverSettings = serverSettings
        this.tabName = tabName
        this.padded = true
        this.setupNewCheckbox("teleportWhenGmAppearsCheckbox", "Teleport when gm appears")
        this.serverSettings.setupGui(this)
    }

    setupNewCheckbox(checkboxKey, text) {
        this[checkboxKey] = new libui.UiCheckbox()
        this.append(text, this[checkboxKey], false)
    }

    setupNewButton(buttonKey, text, onClicked) {
        this[buttonKey] = new libui.UiButton()
        this[buttonKey].text = text
        this[buttonKey].onClicked(onClicked)
        this.append("", this[buttonKey], false)
    }
}

module.exports = ServerSettingsTab