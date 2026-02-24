class ServerSettings {

    constructor(daemons) {
        this.teleportWhenGmAppears = true
    }

    setupGui(gui) {
        this.gui = gui
        this.setupBoolOption(gui, "teleportWhenGmAppearsCheckbox", "teleportWhenGmAppears")
    }

    setupBoolOption(gui, checkboxKey, boolKey) {
        const checkbox = gui[checkboxKey]
        checkbox.checked = this[boolKey]
        checkbox.onToggled(()=>this[boolKey] = checkbox.checked)
    }
}

module.exports = ServerSettings