/** 圣聆初雪：积雪。少出手，让雪替她打；攒满推下去，或者冻住再敲。 */
import { all, attack, aura, block, draw, energy, hit, inflict, later, per, power, rule, skill } from './kit.js';

const snow = (n, more = {}) => ({ op: 'snow', n, ...more });
const cold = (n, to = 'foe', more = {}) => ({ op: 'cold', n, to, ...more });
const melt = (more = {}) => ({ op: 'melt', ...more });
const QUIET = { when: 'quiet' };

export const SBELL = {
  code: 'sbell',
  id: 'char_1046_sbell2',
  name: '圣聆初雪',
  mech: { name: '积雪', text: '每回合积 1 层雪，敌人每次行动前踩雪掉血，踩多了会冻住。' },
  talent: { name: '圣山的祝福', text: '至多打 1 张攻击牌的回合结束时，护盾 +2、积雪 +1。每场一次，致命伤后留 1 点生命，冻住所有敌人。' },
  paths: [
    { name: '静候落雪', text: '每回合至多出手一次，让雪越积越厚。' },
    { name: '一场雪崩', text: '攒满积雪，一次全推下去。' },
    { name: '冻住再敲', text: '寒冷叠满，趁冻结打三倍的冰棱。' },
  ],
  deck: ['sbell_ring', 'sbell_curtain', 'sbell_fall', 'sbell_curtain', 'sbell_ring', 'sbell_curtain', 'sbell_shove', 'sbell_fall', 'sbell_curtain', 'sbell_ring'],

  cards: [
    attack('sbell_ring', '摇铃', 1, 0, [{ op: 'ring', n: 6, need: [4, 2] }], { up: { cost: 0 } }),
    skill('sbell_curtain', '雪帘', 1, 0, [block([6, 7]), { ...later(draw(1)), ...QUIET }], { up: { fx: [block(7), { ...later(draw(1), energy(1)), ...QUIET }] } }),
    skill('sbell_fall', '落雪', 1, 0, [snow(2)], { up: { fx: [snow(2), draw(1)] } }),

    attack('sbell_chime', '铃音吹雪', 1, 1, [all(4), cold(1, 'foes'), { op: 'echoBell' }], { skill: true, up: { cost: 0 } }),
    attack('sbell_shove', '推雪', 1, 1, [melt({ n: 3 }), hit(0, { per: per('melted', 9) })], {
      up: { fx: [melt({ n: 3 }), hit(0, { per: per('melted', 9) }), { op: 'refreeze', when: 'foeDown' }] },
    }),
    skill('sbell_wait', '静候', 0, 1, [energy(1), draw([1, 2]), { op: 'hush' }]),
    skill('sbell_blind', '雪盲', 1, 1, [inflict('weak', 1, { to: 'foes' }), cold(1, 'weakest')], {
      up: { fx: [inflict('weak', 1, { to: 'foes' }), cold(1, 'foes')] },
    }),
    skill('sbell_prayer', '祷词', 0, 1, [draw(1), draw([1, 2], QUIET)]),
    skill('sbell_tread', '踏雪', 0, 1, [{ op: 'slippery' }], { up: { fx: [snow(1), { op: 'slippery' }] } }),
    attack('sbell_icicle', '冰棱', 1, 1, [hit(7), hit(7, { times: 2, when: 'foeFrozen' })], {
      up: { fx: [hit(7), hit(7, { times: 2, when: 'foeFrozen' }), cold(1, 'foe', { when: 'foeWarm' })] },
    }),
    skill('sbell_hearth', '围炉', 0, 1, [melt({ n: 2 }), block(0, { per: per('melted', 6) })], { up: { fx: [melt({ n: 2 }), block(0, { per: per('melted', 6) }), draw(1)] } }),
    skill('sbell_bough', '积雪压枝', 1, 1, [snow([1, 2], { waited: 1 })], { keep: true }),
    skill('sbell_offering', '供品', 0, 1, [energy([1, 2]), later(snow(2))], { exhaust: true }),

    power('sbell_frost', '霜涛覆岭', 2, 2, [
      rule('deepSnow', '积雪没有上限', { short: '积雪没有上限' }), aura('turnStart', [cold(1, 'foes')], { when: 'snowDeep' }),
    ], { skill: true, up: { cost: 1 } }),
    power('sbell_endless', '无垠的雪景', 1, 2, [rule('flurry', '每积 1 层雪，所有敌人失去 2 点生命', { n: 1, short: '每积1雪全体2' })], {
      up: { fx: [rule('flurry', '每积 1 层雪，所有敌人失去 2 点生命，冻结的失去 4 点', { n: 2, short: '全体2冻住的4' })] },
    }),
    power('sbell_mount', '不动的圣山', 1, 2, [rule('mount', '至多打 1 张攻击牌的回合过后，护盾不清空', { short: '少攻击护盾留着' })], { up: { cost: 0 } }),
    power('sbell_thaw', '解冻的声音', 1, 2, [rule('thawing', '敌人解冻时失去最大生命的 12%，首领最多 25 点', { n: 1, short: '解冻再掉12%血' })], {
      up: { fx: [rule('thawing', '敌人解冻时失去最大生命的 12%，首领最多 25 点；其他敌人失去一半', { n: 2, short: '解冻时全场掉血' })] },
    }),
    skill('sbell_gaze', '圣女的注视', 1, 2, [{ op: 'freeze', n: 3 }], { exhaust: true, up: { cost: 0 } }),

    skill('sbell_bow', '群山俯首', 1, 3, [{ op: 'trample', n: [1, 2] }], { skill: true }),
    attack('sbell_avalanche', '雪崩', 1, 3, [melt(), all(0, { per: per('melted', 6) })], { up: { cost: 0 } }),
    power('sbell_winter', '永冬', 2, 3, [rule('winter', '冻结的敌人也会踩雪；冻住时寒冷不清零', { short: '冻住也会踩雪' })], { up: { cost: 1 } }),
  ],
};
