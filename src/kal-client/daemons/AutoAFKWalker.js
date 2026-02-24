const Daemon = require('./Daemon')
const Point = require('../data-static/Point')
const Utils = require('../use-cases/Utils')
const SendPackets = require('../send-packets/packets')
const RecvPackets = require('../recv-packets/packets')
const { MoveCoord } = require('../data-types')

module.exports = class AutoAFKWalker extends Daemon {

    isActive() {
        return this.kalClient.settings.autoAFKWalker
    }

    onActivated() {
        this.timer = 0
        this.originalPosition = null
        this.isReturning = false
        this.angle = 0
        this.a = 250 // Semi-major axis elipse 320
        this.b = 250 // Semi-minor axis elipse 870
        // a=b makes a circle
        this.lastMoveTime = Date.now()
        this.ellipseCompleted = false
        this.pauseAfterEllipse = false
    }
    
    onTimeTick() {
        if (!this.isActive()) return
        
        const { usecases, settings, dataStore, daemons, gui } = this.kalClient
        const { myPlayer } = dataStore
        
        if(!myPlayer) return
        
        const now = Date.now()
        const elapsed = now - this.lastMoveTime

        if (!this.areaBotDisabled && !this.ellipseCompleted && !this.pauseAfterEllipse) {
            const areaBot = this.kalClient.daemons.get("AreaBot");
            if (areaBot) areaBot.onDeActivated();
            this.kalClient.settings.areaBot = false;

            const gui = this.kalClient.settings.gui;
            if (gui && gui.areaBotCheckbox) gui.areaBotCheckbox.checked = false;

            this.areaBotDisabled = true; 
            //console.log(`DISABLED!`)
        }

        // Debugging logs to track the state
        //console.log(`Elapsed: ${elapsed}, Ellipse Completed: ${this.ellipseCompleted}, Pause After Ellipse: ${this.pauseAfterEllipse}, Angle: ${this.angle}`)

        // Move to the next point on the ellipse every 2 seconds
        if (elapsed >= 1000 && !this.ellipseCompleted && !this.pauseAfterEllipse) {
            if (!this.originalPosition) {
                // Store original position at the start
                this.originalPosition = Point.fromValues(myPlayer.X.value, myPlayer.Y.value)
			}

            // Calculate new position using trigonometric functions to create an ellipse
            const newX = this.originalPosition.X.value + this.a * Math.cos(this.angle)
            const newY = this.originalPosition.Y.value + this.b * Math.sin(this.angle)
            const newCoords = Point.fromValues(newX, newY)
            
            // Move to the new position
            usecases.GoToTarget(newCoords)
            
            // Increment the angle to get the next point on the ellipse
            this.angle += Math.PI / 4 // Move to the next point (adjust the angle increment as needed)
            if (this.angle >= 2 * Math.PI) {
                this.ellipseCompleted = true // Set flag to indicate ellipse completed
                this.angle = 0 // Reset angle after a full ellipse
            }
            
            // Update last move time
            this.lastMoveTime = now
        } 
        else if (this.ellipseCompleted && !this.pauseAfterEllipse) {
            // Return to original position after completing the ellipse
            usecases.GoToTarget(this.originalPosition)
			
            const areaBot = this.kalClient.daemons.get("AreaBot")
            if (areaBot) areaBot.onActivated()
            this.kalClient.settings.areaBot = true
            //console.log(`ENABLED!`)

            const gui = this.kalClient.settings.gui
            if (gui && gui.areaBotCheckbox) {
                gui.areaBotCheckbox.checked = true
            }
			
            this.pauseAfterEllipse = true // Set flag to indicate pause after ellipse
            setTimeout(() => {
                // Reset flags after 3-second pause
                this.ellipseCompleted = false
                this.pauseAfterEllipse = false
                this.lastMoveTime = Date.now() // Update last move time after pause
                this.areaBotDisabled = false;
            }, 45000)
        }
    }
    
    onSendPacketReaction(packet) {
    }

    onRecvPacketReaction(packet) {
    }
}