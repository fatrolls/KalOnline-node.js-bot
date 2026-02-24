class InventoryItem {

    constructor(Index, Id, Amount, isEquipped, isBounded) {
        this.Index = Index
        this.Id = Id
        this.Amount = Amount
        this.isEquipped = isEquipped
        this.isBounded = isBounded
        this.onCooldown = false
    }
}

module.exports = InventoryItem