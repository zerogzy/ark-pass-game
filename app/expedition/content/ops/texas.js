/** 缄默德克萨斯：抽牌、弃牌，灵动的牌被弃掉就自己打出去。 */
import { all, attack, aura, block, draw, energy, hit, inflict, lose, per, pick, power, rule, skill } from './kit.js';

export const TEXAS = {
  code: 'texas',
  id: 'char_1028_texas2',
  name: '缄默德克萨斯',
  mech: { name: '灵动', text: '灵动的牌被效果弃掉时，自动免费打出。' },
  talent: { name: '德克萨斯剑术', triggers: [{ on: 'discard', limit: 1, fx: [draw(1)] }] },
  paths: [
    { name: '灵动连打', text: '每次弃牌都弃灵动牌，等于白打。' },
    { name: '一次弃光', text: '把灵动牌攒在手里，用一张牌全放出去。' },
    { name: '弃牌换血', text: '弃得越多，细雨无声和了结越疼。' },
  ],
  deck: ['texas_cut', 'texas_step', 'texas_swap', 'texas_rain', 'texas_cut', 'texas_step', 'texas_swap', 'texas_cut', 'texas_step', 'texas_cover'],

  cards: [
    attack('texas_cut', '切入', 1, 0, [hit([6, 7])], { up: { nimble: true } }),
    skill('texas_step', '侧身', 1, 0, [block([5, 8])], { nimble: true }),
    skill('texas_swap', '换刀', 0, 0, [draw([1, 2]), pick('discard', 1)]),

    skill('texas_shower', '阵雨连绵', 1, 1, [draw(3), pick('discard', 1)], { skill: true, up: { cost: 0 } }),
    attack('texas_rain', '剑雨', 1, 1, [all([4, 6])], { nimble: true }),
    attack('texas_dagger', '飞刃', 2, 1, [hit([12, 16])], { nimble: true }),
    skill('texas_cover', '断后', 1, 1, [pick('discard', 1), block([9, 12])]),
    attack('texas_back', '背刺', 0, 1, [pick('discard', 1), hit([8, 11])]),
    skill('texas_redeploy', '快速再部署', 1, 1, [{ op: 'discard', how: 'all' }, draw(0, { per: per('tossed', 1) })], {
      up: { fx: [{ op: 'discard', how: 'all' }, draw(1, { per: per('tossed', 1) })] },
    }),
    attack('texas_mute', '无声', 1, 1, [hit(4), inflict('weak', 1)], {
      nimble: true, up: { fx: [hit(4), inflict('weak', 1), inflict('vulnerable', 1)] },
    }),
    skill('texas_choco', '巧克力棒', 2, 1, [energy(2)], { nimble: true, up: { fx: [energy(2), draw(1)] } }),
    skill('texas_uturn', '折返', 1, 1, [{ op: 'recover', n: [1, 2] }], { nimble: true, exhaust: true }),
    skill('texas_feint', '虚晃一枪', 0, 1, [{ op: 'discard', n: 1 }, { op: 'discount', kind: 'attack', n: 1 }], {
      up: { fx: [draw(1), { op: 'discard', n: 1 }, { op: 'discount', kind: 'attack', n: 1 }] },
    }),

    attack('texas_finish', '了结', 1, 2, [hit(5, { per: per('discards', [4, 6]) })]),
    skill('texas_sort', '清点货物', 1, 2, [pick('discard', 10, { upTo: true }), draw(0, { per: per('tossed', 1) })], { up: { cost: 0 } }),
    skill('texas_wait', '等红灯', 0, 2, [pick('keep', 2, { upTo: true }), { op: 'later', fx: [draw(1)] }], {
      up: { fx: [pick('keep', 3, { upTo: true }), { op: 'later', fx: [draw(2)] }] },
    }),
    power('texas_drizzle', '细雨无声', 1, 2, [aura('discard', [lose([4, 6], 'random')])], { skill: true }),
    power('texas_express', '急件', 1, 2, [aura('turnStart', [draw([1, 2]), pick('discard', 1)])]),
    power('texas_drift', '车技', 1, 2, [aura('discard', [energy(1), draw(1)], { every: 3 })], { up: { cost: 0 } }),
    power('texas_tradition', '德克萨斯传统', 2, 2, [rule('tradition', '回合结束时，手里的灵动牌也会自动打向生命最低的敌人', { short: '回合末灵动全放' })], { up: { cost: 1 } }),

    attack('texas_downpour', '剑雨滂沱', 2, 3, [{ op: 'discard', how: 'all' }, all([5, 7], { times: 0, timesPer: per('tossed', 1) })], { skill: true }),
    skill('texas_syracusa', '叙拉古的雨', 1, 3, [{ op: 'unleash' }, draw(0, { per: per('tossed', 1) })], { keep: true, up: { cost: 0 } }),
    power('texas_solo', '独行', 2, 3, [rule('solo', '自动打出的灵动牌会打两次', { short: '自动牌打两次' })], { up: { cost: 1 } }),
    skill('texas_last', '最后一趟', 0, 3, [{ op: 'recover', n: [3, 5], only: 'nimble' }], { exhaust: true }),
  ],
};
