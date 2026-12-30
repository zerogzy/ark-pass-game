/** 特殊作战里专用的敌人，写法同 enemies-normal.js，不会在别处遇到。 */
export const ROOM_ENEMIES = [
  // 拿着我方牌组的对手：攻击和护盾每回合由抽到的牌决定，见 engine/fates.js。
  { id: 'mirror', op: 'char_4132_ascln:1', hp: [66, 70], loop: ['mimic'], starts: [0], moves: { mimic: ['照着打', { op: 'hit', n: 1 }] } },
];
