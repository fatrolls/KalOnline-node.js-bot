const Headers = {
    MOVE: 0x5E,  /* fixed */
    MOVE_STOP: 0x92,  /* fixed */
    PICKUP_DROP: 0xAE,  /* fixed */
    CAST_SKILL: 0x75,  /* fixed */
    CAST_SKILL_ANIMATION: 0x51,  /* fixed */
    SIT: 0x30,  /* fixed */
    NORMAL_ATTACK: 0x10,  /* fixed */
    SELL_ITEM: 0x7D,  /* fixed */
    USE_ITEM: 0x40, /* fixed */
    USE_ON_ITEM: 0x19, /* fixed */
    SEND_ITEM_MAILBOX: 0x38, /* fixed */
    AUTO_REVIVE_DEAD: 0x47,
    TARGETED_SOMEONE: 0xb1, /* fixed */
    BUY_ITEM: 0x78, /* fixed */
    ABANDON_QUEST: 0x65, /* fixed */
    TAKE_OR_FINISH_QUEST: 0x4E, /* fixed */
    CLICK_NPC: 0xA5, /* fixed */
    CLICK_WINDOW_DIALOG: 0x18, /* fixed */
    SAVE_STATUE: 0x49, /* fixed */
    LOGIN: 0x08, /* fixed */
    ACCEPT_PARTY: 0x11, /* fixed */
    ACCEPT_DUEL: 0x1e, /* fixed */
    ASK_PARTY: 0x5a, /* fixed */
    ASK_DUEL: 0x2a, /* fixed */
    ASK_TRADE: 0x6f, /* fixed */
    ASK_TEACHER: 0x33, /* fixed */
    LEAVE_PARTY: 0x58, /* fixed */
    SEND_CHAT_MESSAGE: 0x29, /* fixed */
    OPEN_WOODEN_BOX: 0x9d, /* fixed */
}

module.exports = Headers