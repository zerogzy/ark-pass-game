/** 中立牌：不属于任何人，补运转、救急和过渡。写法同 ops/ 里的牌。 */
import { attack, aura, block, draw, energy, gain, heal, hit, inflict, per, pick, power, skill } from './ops/kit.js';

export const NEUTRAL_CARDS = [
  skill('any_regroup', '重整', 1, 1, [draw([2, 3])]),
  skill('any_bandage', '应急包扎', 1, 1, [heal([5, 8])], { exhaust: true }),
  skill('any_flash', '闪光弹', 1, 1, [inflict('weak', [1, 2], { to: 'foes' }), draw(1)]),
  skill('any_ration', '压缩干粮', 0, 1, [energy([1, 2])], { exhaust: true }),
  skill('any_trim', '轻装', 1, 1, [pick('exhaust', 1), draw([2, 3])]),
  skill('any_swap', '临时换阵', 0, 1, [draw([1, 2]), pick('top', 1)]),
  skill('any_mark', '标记弹', 0, 1, [inflict('vulnerable', [2, 3])]),
  skill('any_hold', '固守待援', 2, 1, [block([14, 18]), { op: 'later', fx: [energy(1)] }]),
  attack('any_first', '抢先手', 1, 1, [hit([7, 9]), energy(1, { when: 'firstCard' })]),
  attack('any_last', '最后一颗', 1, 1, [hit([6, 8]), hit([10, 13], { when: 'emptyHand' })]),

  skill('any_smoke', '烟幕', 1, 2, [gain('dodge', [1, 2])], { exhaust: true }),
  skill('any_net', '捕网', 1, 2, [inflict('bind', [2, 3])], { exhaust: true }),
  skill('any_backup', '备份', 1, 2, [pick('copy', 1)], { exhaust: true, up: { fx: [pick('copy', 1), draw(1)] } }),
  skill('any_drill', '磨合', 1, 2, [pick('hone', 1), draw(1)], { up: { fx: [{ op: 'hone', how: 'all' }, draw(1)] } }),
  skill('any_cleanse', '净化装置', 0, 2, [{ op: 'cleanse' }, draw(1)], { up: { keep: true } }),
  skill('any_gamble', '孤注一掷', 0, 2, [{ op: 'discard', how: 'all' }, draw(5)], { exhaust: true, up: { fx: [{ op: 'discard', how: 'all' }, draw(6)] } }),
  power('any_radio', '通讯频道', 1, 2, [aura('play', [draw(1)], { every: [5, 4] })]),
  attack('any_support', '呼叫支援', 2, 2, [hit([20, 27], { pierce: true })], { exhaust: true }),

  power('any_overdrive', '超负荷运转', 3, 3, [aura('turnStart', [energy(1), pick('exhaust', 1)])], { up: { cost: 2 } }),
  attack('any_allin', '倾巢而出', 'x', 3, [hit([7, 9], { to: 'random', times: 0, timesPer: per('spent', 2) })]),
];
