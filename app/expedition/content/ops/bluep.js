/** 蓝毒：神经毒素。一段一层，段数越多毒得越快；翻倍和引爆要赶在回合结束前。 */
import { all, attack, aura, block, draw, hit, inflict, per, power, rule, skill } from './kit.js';

const venom = (n, more = {}) => ({ op: 'venom', n, ...more });

export const BLUEP = {
  code: 'bluep',
  id: 'char_129_bluep',
  name: '蓝毒',
  mech: { name: '毒素', text: '她的攻击每命中一段加 1 层毒素；回合结束时敌人失去等同层数的生命，然后减半。' },
  talent: { name: '皮肤之下', text: '所有人的攻击打中毒的敌人，每段多 1 点伤害。' },
  paths: [
    { name: '快射叠层', text: '蛙步配多段攻击，一回合叠十几层。' },
    { name: '一剂到位', text: '叠厚了翻倍，再让它提前发作。' },
    { name: '满场传染', text: '毒倒一个，毒素传给下一个。' },
  ],
  deck: [
    'bluep_double', 'bluep_touch', 'bluep_coat', 'bluep_double', 'bluep_touch', 'bluep_quick', 'bluep_touch', 'bluep_double', 'bluep_touch', 'bluep_coat',
  ],

  cards: [
    attack('bluep_double', '二重射击', 1, 0, [hit([3, 4], { times: 2 })], { skill: true, up: { fx: [hit(3, { times: 2 }), hit(3, { to: 'random' })] } }),
    skill('bluep_touch', '别碰我', 1, 0, [block([6, 7]), { op: 'prick', n: [1, 2] }]),
    skill('bluep_coat', '涂毒', 1, 0, [venom(3, { fresh: 6 })], { up: { cost: 0 } }),

    attack('bluep_quick', '速射', 0, 1, [hit(2, { times: [1, 2] }), draw(1)]),
    skill('bluep_sweets', '手作甜点', 1, 1, [draw([1, 2], { per: per('poisoned', 1) })]),
    attack('bluep_spray', '散射', 1, 1, [all(2, { times: [2, 3] })]),
    skill('bluep_hop', '蛙步', 0, 1, [{ op: 'hop', n: 2 }], { up: { keep: true } }),
    skill('bluep_numb', '麻痹', 1, 1, [inflict('weak', 1), { op: 'numb', per6: [6, 4] }]),
    skill('bluep_extract', '提取', 0, 1, [{ op: 'extract', n: 2 }], { up: { fx: [{ op: 'extract', n: 2 }, draw(1)] } }),
    skill('bluep_onset', '发作', 1, 1, [{ op: 'onset' }], { up: { cost: 0 } }),
    attack('bluep_pierce', '穿心', 2, 1, [hit(5, { times: [3, 4] })], { cheaper: per('deepVenom', 2) }),
    skill('bluep_antidote', '以毒攻毒', 1, 1, [{ op: 'antidote', n: 4 }]),

    skill('bluep_catalyze', '催化', 1, 2, [{ op: 'amplify', id: 'venom', n: [2, 3] }], { exhaust: true }),
    skill('bluep_spread', '传染', 1, 2, [{ op: 'contagion', n: 5 }], { up: { cost: 0 } }),
    power('bluep_gland', '毒腺', 2, 2, [rule('gland', '毒素发作后不再减半，改为少 4 层', { n: 1 })], {
      up: { fx: [rule('gland', '毒素发作后不再减半，改为少 3 层', { n: 2 })] },
    }),
    power('bluep_quiver', '共用箭袋', 1, 2, [
      rule('quiver', '队友的攻击每段也加 1 层毒素；每打出一张技巧牌，随机敌人毒素 +{n}', { n: [1, 2] }),
    ]),
    power('bluep_string', '上弦', 1, 2, [aura('turnStart', [{ op: 'hop', n: [1, 2] }])]),
    power('bluep_relay', '遗毒', 1, 2, [rule('relay', '中毒的敌人倒下时，毒素全转给生命最高的敌人，抽 1 张牌', { n: 1 })], {
      up: { fx: [rule('relay', '中毒的敌人倒下时，毒素全转给生命最高的敌人，抽 1 张牌，得 1 点费用', { n: 2 })] },
    }),

    attack('bluep_venom', '毒液散射', 2, 3, [hit(3, { to: 'random', times: 5, timesPer: per('attacks', 1) })], { skill: true, up: { cost: 1 } }),
    skill('bluep_block', '神经阻断', 2, 3, [{ op: 'onset', to: 'foes', n: 2 }], {
      exhaust: true, up: { exhaust: false, fx: [{ op: 'onset', to: 'foes', n: 1 }] },
    }),
    skill('bluep_lethal', '致命剂量', 1, 3, [rule('lethal', '加上的毒素都翻倍', { until: 'turn' })], { exhaust: true, up: { cost: 0 } }),
  ],
};
