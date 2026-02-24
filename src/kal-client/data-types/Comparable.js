class Comparable {

    isEqualTo(other) {
        return JSON.stringify(this) == JSON.stringify(other)
    }
}

module.exports = Comparable