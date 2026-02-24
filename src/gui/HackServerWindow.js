const libui = require('libui-node')

class HackServerWindow extends libui.UiWindow {

    constructor() {
        super("KalOnline", 300, 300, false)
        this.onClosingHandler = this.onClosingHandler.bind(this)
        this.onShouldQuitHandler = this.onShouldQuitHandler.bind(this)
        this.onClosing(this.onClosingHandler)
        libui.Ui.onShouldQuit(this.onShouldQuitHandler)
    }

    onShouldQuitHandler() {
        this.window.close()
        libui.stopLoop()
    }

    onClosingHandler() {
        this.close()
        process.exit()
    }
}

module.exports = HackServerWindow