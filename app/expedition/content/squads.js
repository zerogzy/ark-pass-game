/** 队伍加成：同职业、同阵营凑够 2 位、3 位。写法和收藏品一样，说明文字由效果生成。 */
const start = (...fx) => [{ on: 'battleStart', fx }];
const status = (id, n, to = 'self') => ({ op: 'status', id, n, to });

/** 凑够 3 位时用第二档，不和第一档叠加。 */
export const PROFESSION_BONUS = {
  pioneer: [start({ op: 'energy', n: 1 }), start({ op: 'energy', n: 1 }, { op: 'draw', n: 1 })],
  warrior: [start(status('strength', 1)), start(status('strength', 2))],
  tank: [start({ op: 'block', n: 6 }), start({ op: 'block', n: 8 }, status('thorns', 1))],
  sniper: [start(status('vulnerable', 1, 'random')), start(status('vulnerable', 1, 'foes'))],
  caster: [start(status('burn', 2, 'foes')), start(status('burn', 3, 'foes'))],
  medic: [
    [{ on: 'battleEnd', fx: [{ op: 'heal', n: 2 }] }],
    [{ on: 'battleEnd', fx: [{ op: 'heal', n: 4 }] }],
  ],
  support: [start(status('weak', 1, 'random')), start(status('weak', 1, 'foes'))],
  special: [start({ op: 'draw', n: 1 }), start({ op: 'draw', n: 2 })],
};

/** 同阵营加的是生命上限和开局补给。 */
export const TEAM_BONUS = [{ maxHp: 4, supply: 0 }, { maxHp: 8, supply: 40 }];

/** 不够 4 位时用来补位的借用干员，每个职业一位。 */
export const BORROWED = [
  'char_123_fang:1',
  'char_208_melan:1',
  'char_209_ardign:1',
  'char_124_kroos:1',
  'char_121_lava:1',
  'char_120_hibisc:1',
  'char_278_orchid:1',
  'char_237_gravel:1',
];
