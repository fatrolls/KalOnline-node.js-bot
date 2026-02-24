module.exports = {
    GoToSelectCharacterPacket: require('./GoToSelectCharacterPacket'),
    TargetDiedPacket: require('./TargetDiedPacket'),
    SomebodyAttacksSomeonePacket: require('./SomebodyAttacksSomeonePacket'),
    SkillCooldownReset: require('./SkillCooldownReset'),
    QuestProgressPacket: require('./QuestProgressPacket'),
    FinishedLoading: require('./FinishedLoading'),
    ...require('./char-info-change'),
    ...require('./drops'),
    ...require('./inventory'),
    ...require('./mobs'),
    ...require('./on-login'),
    ...require('./players'),
    ...require('./npcs'),
    ...require('./property-change')
}