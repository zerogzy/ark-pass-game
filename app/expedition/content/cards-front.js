/**
 * 先锋、近卫、重装、狙击的牌。数值写成 [原版, 精修后]，效果的写法见 engine/effects.js。
 * slot：a 攻击、d 防守、t 特长，每位干员开局各带一张；r 是稀有牌，只在途中拿到。
 */
export const FRONT_CARDS = [
  // 先锋：回费、抽牌
  { id: 'pioneer_vanguard', prof: 'pioneer', slot: 'a', kind: 'attack', name: '开路', cost: 1,
    fx: [{ op: 'hit', n: [7, 9] }, { op: 'draw', n: 1 }] },
  { id: 'pioneer_first', prof: 'pioneer', slot: 'a', kind: 'attack', name: '先登', cost: 0, fx: [{ op: 'hit', n: [6, 9] }] },
  { id: 'pioneer_hold', prof: 'pioneer', slot: 'd', kind: 'skill', name: '稳住阵脚', cost: 1,
    fx: [{ op: 'block', n: [7, 9] }, { op: 'energy', n: 1, when: 'firstCard' }] },
  { id: 'pioneer_rotate', prof: 'pioneer', slot: 'd', kind: 'skill', name: '轮换掩护', cost: 1,
    fx: [{ op: 'block', n: [6, 9] }, { op: 'draw', n: 1 }] },
  { id: 'pioneer_charge', prof: 'pioneer', slot: 't', kind: 'skill', name: '冲锋号令', cost: 0, exhaust: true,
    fx: [{ op: 'energy', n: [1, 2] }, { op: 'draw', n: 1 }] },
  { id: 'pioneer_plan', prof: 'pioneer', slot: 't', kind: 'skill', name: '战术调度', cost: 1, fx: [{ op: 'draw', n: [3, 4] }] },
  { id: 'pioneer_supply', prof: 'pioneer', slot: 'r', kind: 'power', name: '后勤线', cost: [2, 1],
    fx: [{ op: 'aura', on: 'turnStart', fx: [{ op: 'draw', n: 1 }] }] },
  { id: 'pioneer_advance', prof: 'pioneer', slot: 'r', kind: 'attack', name: '全线推进', cost: 2,
    fx: [{ op: 'hit', n: [10, 14], to: 'foes' }, { op: 'energy', n: 1 }, { op: 'draw', n: 1 }] },

  // 近卫：连击、高伤
  { id: 'warrior_double', prof: 'warrior', slot: 'a', kind: 'attack', name: '连斩', cost: 1, fx: [{ op: 'hit', n: [4, 5], times: [2, 2] }] },
  { id: 'warrior_cleave', prof: 'warrior', slot: 'a', kind: 'attack', name: '重劈', cost: 2, fx: [{ op: 'hit', n: [15, 20] }] },
  { id: 'warrior_parry', prof: 'warrior', slot: 'd', kind: 'skill', name: '架刀', cost: 1,
    fx: [{ op: 'block', n: [6, 8] }, { op: 'status', id: 'thorns', n: 1, to: 'self' }] },
  { id: 'warrior_riposte', prof: 'warrior', slot: 'd', kind: 'attack', name: '还手', cost: 1,
    fx: [{ op: 'block', n: [5, 7] }, { op: 'hit', n: [3, 5] }] },
  { id: 'warrior_fervor', prof: 'warrior', slot: 't', kind: 'power', name: '战意', cost: 1,
    fx: [{ op: 'status', id: 'strength', n: [1, 2], to: 'self' }] },
  { id: 'warrior_pursue', prof: 'warrior', slot: 't', kind: 'attack', name: '追击', cost: 1,
    fx: [{ op: 'hit', n: [5, 7], per: { what: 'attacks', n: [3, 4] } }] },
  { id: 'warrior_flurry', prof: 'warrior', slot: 'r', kind: 'attack', name: '乱舞', cost: 2,
    fx: [{ op: 'hit', n: [5, 6], times: [4, 5], to: 'random' }] },
  { id: 'warrior_execute', prof: 'warrior', slot: 'r', kind: 'attack', name: '处决', cost: 2,
    fx: [{ op: 'hit', n: [12, 16] }, { op: 'hit', n: [12, 16], when: 'foeHalf' }] },

  // 重装：护盾、反击
  { id: 'tank_bash', prof: 'tank', slot: 'a', kind: 'attack', name: '盾击', cost: 1,
    fx: [{ op: 'hit', n: [5, 7] }, { op: 'block', n: [4, 5] }] },
  { id: 'tank_edge', prof: 'tank', slot: 'a', kind: 'attack', name: '以盾为刃', cost: 1,
    fx: [{ op: 'hit', n: [4, 6], per: { what: 'block', n: [50, 75] } }] },
  { id: 'tank_guard', prof: 'tank', slot: 'd', kind: 'skill', name: '固守', cost: 1, fx: [{ op: 'block', n: [8, 11] }] },
  { id: 'tank_wall', prof: 'tank', slot: 'd', kind: 'skill', name: '铁壁', cost: 2, fx: [{ op: 'block', n: [14, 19] }] },
  { id: 'tank_spikes', prof: 'tank', slot: 't', kind: 'power', name: '尖刺甲', cost: 1,
    fx: [{ op: 'status', id: 'thorns', n: [2, 3], to: 'self' }] },
  { id: 'tank_taunt', prof: 'tank', slot: 't', kind: 'skill', name: '叫阵', cost: 1,
    fx: [{ op: 'block', n: [4, 6] }, { op: 'status', id: 'weak', n: [1, 2] }] },
  { id: 'tank_mountain', prof: 'tank', slot: 'r', kind: 'power', name: '不动如山', cost: 2,
    fx: [{ op: 'aura', on: 'turnEnd', fx: [{ op: 'block', n: [4, 6] }] }] },
  { id: 'tank_quake', prof: 'tank', slot: 'r', kind: 'attack', name: '震地', cost: 2,
    fx: [{ op: 'hit', n: [8, 11], to: 'foes' }, { op: 'status', id: 'bind', n: 1, to: 'foes' }, { op: 'block', n: [7, 9] }] },

  // 狙击：单体、破甲
  { id: 'sniper_shot', prof: 'sniper', slot: 'a', kind: 'attack', name: '点射', cost: 1, fx: [{ op: 'hit', n: [9, 12] }] },
  { id: 'sniper_pierce', prof: 'sniper', slot: 'a', kind: 'attack', name: '破甲弹', cost: 1,
    fx: [{ op: 'hit', n: [6, 8] }, { op: 'status', id: 'vulnerable', n: [1, 2] }] },
  { id: 'sniper_move', prof: 'sniper', slot: 'd', kind: 'skill', name: '转移阵地', cost: 1,
    fx: [{ op: 'block', n: [6, 9] }, { op: 'draw', n: 1, when: 'firstCard' }] },
  { id: 'sniper_suppress', prof: 'sniper', slot: 'd', kind: 'attack', name: '压制射击', cost: 1,
    fx: [{ op: 'hit', n: [3, 4], times: 2 }, { op: 'block', n: [5, 7] }] },
  { id: 'sniper_mark', prof: 'sniper', slot: 't', kind: 'skill', name: '点名', cost: 0, fx: [{ op: 'status', id: 'vulnerable', n: [1, 2] }] },
  { id: 'sniper_weakspot', prof: 'sniper', slot: 't', kind: 'attack', name: '弱点狙击', cost: 2,
    fx: [{ op: 'hit', n: [13, 17] }, { op: 'energy', n: 1, when: 'foeVulnerable' }, { op: 'draw', n: 1, when: 'foeVulnerable' }] },
  { id: 'sniper_cloud', prof: 'sniper', slot: 'r', kind: 'attack', name: '穿云', cost: 2, fx: [{ op: 'hit', n: [20, 27], pierce: true }] },
  { id: 'sniper_eye', prof: 'sniper', slot: 'r', kind: 'power', name: '鹰眼', cost: 1,
    fx: [{ op: 'aura', on: 'playAttack', every: [3, 2], limit: 2, fx: [{ op: 'draw', n: 1 }] }] },
];
