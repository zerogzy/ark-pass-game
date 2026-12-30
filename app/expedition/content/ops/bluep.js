/** 蓝毒：神经毒素。一段一层，段数越多毒得越快；翻倍和引爆要赶在回合结束前。 */
import { all, attack, aura, block, draw, hit, inflict, per, power, rule, skill } from './kit.js';

const venom = (n, more = {}) => ({ op: 'venom', n, ...more });

export const BLUEP = {
  code: 'bluep',
  id: 'char_129_bluep',
  name: '蓝毒',
  mech: { name: '毒素', text: '她的攻击每命中一段加 1 层毒素；回合结束时敌人失去等同层数的生命，然后减少三分之一。' },
  talent: { name: '皮肤之下', text: '打中毒的敌人，每段多 1 点伤害；中毒的敌人打你，每段少 2 点。' },
  paths: [
    { name: '快射叠层', text: '蛙步配多段攻击，一回合叠十几层。' },
    { name: '一剂到位', text: '叠厚了翻倍，再让它提前发作。' },
    { name: '满场传染', text: '毒倒一个，毒素传给下一个。' },
  ],
  deck: [
    'bluep_double', 'bluep_touch', 'bluep_coat', 'bluep_double', 'bluep_touch', 'bluep_quick', 'bluep_touch', 'bluep_double', 'bluep_touch', 'bluep_coat',
  ],

  cards: [
    attack('bluep_double', '二重射击', 1, 0, [hit(4, { times: 2 })], { skill: true, up: { fx: [hit(4, { times: 2 }), hit(4, { to: 'random' })] } }),
    skill('bluep_touch', '别碰我', 1, 0, [block([10, 12]), { op: 'prick', n: [2, 3] }]),
    skill('bluep_coat', '涂毒', 1, 0, [venom(6, { fresh: 9 })], { up: { cost: 0 } }),

    attack('bluep_quick', '速射', 0, 1, [hit(3, { times: [1, 2] }), draw(1)]),
    skill('bluep_sweets', '手作甜点', 0, 1, [draw([1, 2], { per: per('poisoned', 1) })]),
    attack('bluep_spray', '散射', 1, 1, [all(3, { times: [2, 3] })]),
    skill('bluep_hop', '蛙步', 0, 1, [{ op: 'hop', n: 2 }], { up: { keep: true } }),
    skill('bluep_numb', '麻痹', 1, 1, [inflict('weak', 1), { op: 'numb', per6: [6, 4] }]),
    skill('bluep_extract', '提取', 0, 1, [{ op: 'extract', n: 2 }, draw([1, 2])]),
    skill('bluep_onset', '发作', 0, 1, [{ op: 'onset' }], { up: { fx: [{ op: 'onset' }, draw(1)] } }),
    attack('bluep_pierce', '穿心', 2, 1, [hit(6, { times: [3, 4] })], { cheaper: per('deepVenom', 2) }),
    skill('bluep_antidote', '以毒攻毒', 1, 1, [{ op: 'antidote', n: [5, 8] }, { op: 'cleanse' }]),

    skill('bluep_catalyze', '催化', 1, 2, [{ op: 'amplify', id: 'venom', n: [2, 3] }, draw(1)], { exhaust: true }),
    skill('bluep_spread', '传染', 0, 2, [{ op: 'contagion', n: [5, 9] }]),
    power('bluep_gland', '毒腺', 1, 2, [rule('gland', '毒素发作后最多只少 {n} 层', { n: [3, 2], short: ['毒最多退3层', '毒最多退2层'] })]),
    power('bluep_quiver', '共用箭袋', 1, 2, [
      rule('quiver', '队友的攻击每段也加 1 层毒素；每打出一张技巧牌，随机敌人毒素 +{n}', { n: [2, 3], short: ['技巧牌上毒2', '技巧牌上毒3'] }),
    ]),
    power('bluep_string', '上弦', 1, 2, [aura('turnStart', [{ op: 'hop', n: [2, 3] }])]),
    power('bluep_relay', '遗毒', 1, 2, [rule('relay', '中毒的敌人倒下时，毒素全转给生命最高的敌人，抽 1 张牌', { n: 1, short: '倒下毒转走抽1' })], {
      up: { fx: [rule('relay', '中毒的敌人倒下时，毒素全转给生命最高的敌人，抽 1 张牌，得 1 点费用', { n: 2, short: '毒转走抽1得1费' })] },
    }),

    attack('bluep_venom', '毒液散射', 2, 3, [hit(3, { to: 'random', times: 5, timesPer: per('attacks', 1) })], { skill: true, up: { cost: 1 } }),
    skill('bluep_block', '神经阻断', 0, 3, [{ op: 'onset', to: 'foes', n: 2 }], {
      exhaust: true, up: { exhaust: false, fx: [{ op: 'onset', to: 'foes', n: 1 }] },
    }),
    skill('bluep_lethal', '致命剂量', 1, 3, [rule('lethal', '加上的毒素都翻倍', { until: 'turn', short: '本回合毒翻倍' })], { exhaust: true, up: { cost: 0 } }),
  ],
};
