/** 冻结、浮空共用的规矩：刚被拦住一次的敌人，下一次行动拦不住，免得几种控制轮着来，敌人整场动不了。 */

/** 记下这名敌人这一回合没能行动。束缚跳过时由 battle.js 记同一个字段。 */
export const markHeld = (battle, foe) => { foe.heldTurn = battle.turn; };

/** 现在给它挂上「跳过行动」有没有用。 */
export const canHold = (battle, foe) => foe.heldTurn === undefined || foe.heldTurn < battle.turn - 1;
