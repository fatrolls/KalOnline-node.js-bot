const SkillId = require('./SkillId')
const UInt = require('./UInt')
const UInt8 = require('./UInt8')
const Int8 = require('./Int8')
const UInt16 = require('./UInt16')
const UInt32 = require('./UInt32')
const StringNT = require('./StringNT')
const PlayerClass = require('./PlayerClass')
const MobClass = require('./MobClass')

class Id extends UInt32 {}
class ItemAmount extends UInt {
   constructor(data) {
        super(data)
        if (data.length != 4 && data.length != 2) throw new Error("invalid UInt32 or UInt16 data")
        if(data.length == 4)
            this.value = data.readUInt32LE(0)
        else if(data.length == 2)
            this.value = data.readUInt16LE(0)
    }

    static fromValue(value) {
        const data = Buffer.alloc(4)
        data.writeUInt32LE(value, 0)
        return new this(data)
    }
    
    static fromValueShort(value) {
        const data = Buffer.alloc(2)
        data.writeUInt16LE(value, 0)
        return new this(data)
    }
}
class ItemIndex extends UInt16 {}
class NpcIndex extends UInt16 {}
class Coord extends UInt32 {}
class MoveCoord extends Int8 {}
class PlayerStat extends UInt16 {}
class HealthPoints extends UInt32 {}
class ManaPoints extends UInt16 {}
class StatPoints extends UInt16 {}
class SkillPoints extends UInt16 {}
class SkillGrade extends UInt8 {}
class Damage extends UInt32 {}

class QuestId extends UInt16 {}

module.exports = {
    Int8,
    UInt8,
    UInt16,
    UInt32,
    ItemAmount,
    Coord,
    MoveCoord,
    Id,
    ItemIndex,
    SkillId,
    StringNT,
    PlayerClass,
    MobClass,
    PlayerStat,
    HealthPoints,
    ManaPoints,
    StatPoints,
    SkillPoints,
    SkillGrade,
    NpcIndex,
    Damage,
    QuestId
}