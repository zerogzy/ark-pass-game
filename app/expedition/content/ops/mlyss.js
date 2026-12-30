/** 缪尔赛思：流形。让最值得的人多出一次手，或者照着敌人把招式还回去。 */
import { all, attack, block, draw, energy, hit, inflict, power, rule, skill } from './kit.js';

const mend = (n, more = {}) => ({ op: 'mend', n, ...more });

export const MLYSS = {
  code: 'mlyss',
  id: 'char_249_mlyss',
  name: '缪尔赛思',
  mech: { name: '流形', text: '水做的分身会把队友每回合的第一张牌再演一遍，数值减半。' },
  talent: { name: '净水即生命', text: '流形凝出来时抽 1 张牌。它照着近战的替你挡伤害，照着远程的多打一段。' },
  paths: [
    { name: '再来一次', text: '照着王牌最狠的那位，围着 TA 组牌。' },
    { name: '水幕', text: '照着近战，把流形的生命养厚，水压收尾。' },
    { name: '原样奉还', text: '照着敌人，把它的重击打回它自己身上。' },
  ],
  deck: ['mlyss_bolt', 'mlyss_veil', 'mlyss_shape', 'mlyss_bolt', 'mlyss_veil', 'mlyss_bolt', 'mlyss_veil', 'mlyss_press', 'mlyss_veil', 'mlyss_bolt'],
  summons: [{ id: 'flow', name: '流形', model: 'token_10030_mlyss_wtrman', hp: 14, max: 1, act: [] }],

  cards: [
    attack('mlyss_bolt', '水箭', 1, 0, [hit(6), hit(3, { when: 'fresh' })], { up: { fx: [hit(6), hit(6, { when: 'fresh' })] } }),
    skill('mlyss_veil', '水幕', 1, 0, [block([6, 8]), mend(3, { wake: [0, 1] })]),
    skill('mlyss_shape', '塑形', 0, 0, [{ op: 'shape', again: [0, 1] }, draw(1)]),

    skill('mlyss_moist', '渐进性润化', 1, 1, [energy(1), { op: 'moist', n: [2, 3] }], { skill: true }),
    skill('mlyss_couple', '生态耦合', 0, 1, [{ op: 'moreReplay', n: 1 }, draw([1, 2])], { skill: true }),
    skill('mlyss_sip', '分一杯水', 0, 1, [draw(1), draw(1, { when: 'hasFlow' }), { op: 'sip', n: [4, 2] }]),
    attack('mlyss_press', '水压', 1, 1, [{ op: 'pressure' }], { up: { fx: [{ op: 'pressure' }, mend(3)] } }),
    attack('mlyss_splash', '泼洒', 1, 1, [all(6), all(6, { when: 'noFlow' })], { up: { fx: [all(6), all(6, { when: 'noFlow' }), mend(4, { wake: 1 })] } }),
    skill('mlyss_mirror', '倒影', 0, 1, [{ op: 'mirror' }], { up: { fx: [{ op: 'mirror' }, draw(1)] } }),
    skill('mlyss_tide', '涨潮', 1, 1, [block(7), mend(5, { when: 'near' }), draw(1, { when: 'far' })], { up: { fx: [block(7), mend(5), draw(1)] } }),
    attack('mlyss_sample', '样本采集', 1, 1, [hit([7, 9]), { op: 'sample' }], { up: { fx: [hit(9), { op: 'sample' }, inflict('weak', 1)] } }),
    skill('mlyss_aftertaste', '回甘', 0, 1, [{ op: 'aftertaste' }], { exhaust: true, up: { keep: true } }),

    skill('mlyss_entropy', '浅层非熵适应', 1, 2, [
      inflict('bind', 1, { to: 'foes', when: 'near' }), inflict('weak', 1, { to: 'foes', when: 'near' }), { op: 'flowHits', n: 5, times: 4, when: 'far' },
    ], { skill: true, up: { cost: 0 } }),
    power('mlyss_spring', '源头活水', 1, 2, [rule('spring', '流形散开时，所有敌人失去 9 点生命；在你的回合里散开就得 1 点费用', { n: 1, short: '流形散开全体9' })], {
      up: { fx: [rule('spring', '流形散开时，所有敌人失去 9 点生命，下回合就凝回来；在你的回合里散开就得 1 点费用', { n: 2, short: '散开全体9就凝回' })] },
    }),
    power('mlyss_faces', '两副面孔', 1, 2, [rule('faces', '流形既替你挡伤害，重演攻击时也多打一段', { short: '流形又挡又多打' })], { up: { cost: 0 } }),
    power('mlyss_thrift', '开源节流', 1, 2, [rule('thrift', '流形照着的人，每回合前 {n} 张牌费用 −1', { n: [1, 2], short: ['每回合1张减1费', '每回合2张减1费'] })]),
    power('mlyss_endless', '生生不息', 1, 2, [rule('endless', '流形每重演一次恢复 3 点生命，满血时改为抽 1 张牌', { short: '重演后流形回3' })], { up: { cost: 0 } }),

    skill('mlyss_standin', '替你赴约', 1, 3, [{ op: 'standIn' }], { exhaust: true, up: { cost: 0 } }),
    power('mlyss_twin', '第二个我', 2, 3, [rule('twin', '流形的重演不再减半', { short: '重演不再减半' })], { up: { cost: 1 } }),
    skill('mlyss_confluence', '万流归一', 0, 3, [{ op: 'confluence' }], { exhaust: true, up: { keep: true } }),
  ],
};
