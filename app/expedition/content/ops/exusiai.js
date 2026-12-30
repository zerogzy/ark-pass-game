/** 能天使：子弹。0 费小牌，一回合打得越多越强。 */
import { attack, aura, block, draw, energy, hit, inflict, per, pick, power, rule, skill } from './kit.js';

const load = (n, more = {}) => ({ op: 'load', n, ...more });

export const EXUSIAI = {
  code: 'exusiai',
  id: 'char_103_angel',
  name: '能天使',
  mech: { name: '弹药', text: '子弹是 0 费小牌，打出后消耗。一回合打得越多越强。' },
  talent: { name: '快速弹匣', triggers: [{ on: 'turnStart', fx: [load(2)] }] },
  paths: [
    { name: '一回合倾泻', text: '攒够子弹，过载模式里一次打光。' },
    { name: '留着更疼', text: '公证所认证让子弹越放越疼，挑回合全射。' },
    { name: '弹链循环', text: '子弹不再消耗，洗回来接着打。' },
  ],
  deck: [
    'exusiai_shot', 'exusiai_cover', 'exusiai_reload', 'exusiai_burst', 'exusiai_cover',
    'exusiai_shot', 'exusiai_cover', 'exusiai_reload', 'exusiai_cover', 'exusiai_shot',
  ],

  cards: [
    attack('exusiai_shot', '点射', 1, 0, [hit([5, 6]), load([1, 2])]),
    skill('exusiai_cover', '掩体', 1, 0, [block([8, 10], { per: per('shots', [1, 2]) })]),
    skill('exusiai_reload', '装填', 1, 0, [load([3, 4])]),

    attack('exusiai_burst', '冲锋模式', 1, 1, [hit(4, { times: [3, 4] })], { skill: true }),
    attack('exusiai_spray', '扫射模式', 1, 1, [{ op: 'emptyMag', n: [2, 3] }], { skill: true, up: { cost: 0 } }),
    skill('exusiai_mag', '换弹', 0, 1, [pick('discard', 10, { upTo: true }), load(0, { per: per('tossed', 1) })], {
      up: { fx: [pick('discard', 10, { upTo: true }), load(0, { per: per('tossed', 1) }), draw(1)] },
    }),
    skill('exusiai_shell', '回收弹壳', 1, 1, [{ op: 'reclaim', n: [4, 6] }], { exhaust: true }),
    attack('exusiai_tracer', '曳光弹', 0, 1, [hit(3), inflict('vulnerable', [1, 2])]),
    skill('exusiai_guard', '守护铳', 1, 1, [block(0, { per: per('bullets', [3, 4]) }), draw(1)]),
    skill('exusiai_bless', '天使的祝福', 2, 1, [draw([3, 4])], { cheaper: per('shots3', 1) }),
    skill('exusiai_pie', '苹果派！', 1, 1, [draw(2), energy(1)], { exhaust: true, up: { cost: 0 } }),
    skill('exusiai_party', '开派对吧', 1, 1, [load(1), { op: 'later', fx: [load([3, 4])] }]),

    attack('exusiai_ricochet', '跳弹', 1, 2, [hit([3, 4], { to: 'random', timesPer: per('shots', 1) })]),
    power('exusiai_ap', '穿甲弹头', 1, 2, [rule('ap', '子弹无视护盾，伤害 +{n}', { short: ['子弹穿盾 +2', '子弹穿盾 +3'], n: [2, 3] })]),
    power('exusiai_barrel', '过热枪管', 1, 2, [aura('shots', [draw(1)], { every: [4, 3], limit: 4 })]),
    power('exusiai_belt', '无限弹链', 1, 2, [rule('belt', '子弹不再消耗，打完进弃牌堆', { short: '子弹不消耗' })], { up: { cost: 0 } }),
    power('exusiai_notary', '公证所认证', 1, 2, [rule('notary', '没打完的子弹留到下回合，每留一回合伤害 +2', { short: '子弹留着变强' })], { up: { cost: 0 } }),
    power('exusiai_faith', '铳与信仰', 1, 2, [rule('faith', '每次获得子弹时，多得 1 颗', { short: '多得 1 颗子弹' })], { up: { cost: 0 } }),

    attack('exusiai_overload', '过载模式', 2, 3, [rule('overload', '每颗子弹打两次', { short: '子弹打两次', until: 'turn' }), hit(3, { times: [4, 6] })], { skill: true }),
    skill('exusiai_heaven', '天降火力', 'x', 3, [load(0, { per: per('spent', 3), refined: [0, 1] })], { exhaust: true }),
    attack('exusiai_addict', '开火成瘾症', 1, 3, [hit(4, { per: per('shotsAll', [1, 2]) })]),
  ],

  tokens: [
    attack('bullet', '子弹', 0, 0, [{ op: 'shoot', n: [4, 6] }], { exhaust: true }),
  ],
};
