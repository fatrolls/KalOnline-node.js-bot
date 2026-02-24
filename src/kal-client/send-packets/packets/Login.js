const Packet = require('./Packet')
const Headers = require('../headers')
const { StringNT } = require('../../data-types')

module.exports = class Login extends Packet {

    constructor(loginId) {
        super()
        this.loginId = loginId
    }

    static fromData(data) {
        const loginId = StringNT.fromData(data.slice(3))
        return new this(loginId)
    }

    updateDataStore(dataStore) {
    }

    getPacketHeader() {
        return Headers.LOGIN
    }

    getPacketData() {
    }
}