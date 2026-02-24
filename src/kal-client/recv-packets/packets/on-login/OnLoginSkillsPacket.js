const RecvPacket = require('../RecvPacket')
const { UInt8, SkillId, SkillGrade } = require('../../../data-types')
const LearntSkill = require('../../../data-store/LearntSkill')

class OnLoginSkillsPacket extends RecvPacket {

    constructor(data) {
        super()
        console.log("Skills")
        if(data.length <= 4) return
        
        const sizeOfSkills = data.length - 4;
        const countOfSkills = UInt8.fromData(data.slice(3, 3 + 1)).value
        this.skills = []
        let placeInData = 4
        let increaseBy = 2
        let i = 0
        
        //if 6 = [Skill ID | Skill Level then 4 00 00 00 00] then increment by 6.
        increaseBy = (sizeOfSkills / countOfSkills)

        //for (let i = 0; i < countOfSkills; ++i) {
        while(i < countOfSkills) {
            let skillId = SkillId.fromData(data.slice(placeInData, placeInData + 1))
            let skillGrade = SkillGrade.fromData(data.slice(placeInData + 1, placeInData + 2))

            this.skills.push(new LearntSkill(skillId, skillGrade))
            console.log("skill ID = " + skillId.value + " skill Grade = " + skillGrade.value)
            i++
            placeInData += increaseBy
        }
    }

    updateDataStore(dataStore) {
        this.skills.forEach(skill => {
            dataStore.myCharacterInfo.updateLearntSkill(skill)
        })
    }
}

module.exports = OnLoginSkillsPacket