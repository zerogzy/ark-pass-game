/** 陈：剑势。多段快剑攒，拔刀一次花光。 */
import { all, attack, aura, block, draw, energy, hit, per, power, rule, skill } from './kit.js';

const UNSHEATHE = { op: 'unsheathe' };
const sword = (n, more = {}) => ({ op: 'sword', n, ...more });

export const CHEN = {
  code: 'chen',
  id: 'char_010_chen',
  name: '陈',
  mech: { name: '剑势', text: '每打中一段攻击攒 1 点剑势，拔刀牌一次花光，花得越多越狠。' },
  talent: { name: '呵斥', triggers: [{ on: 'playSkill', limit: 1, fx: [sword(3)] }] },
  paths: [
    { name: '蓄满一刀', text: '多段攻击攒满，用一刀两断收尾。' },
    { name: '横扫', text: '云裂让每次拔刀都打所有敌人。' },
    { name: '收刀', text: '归鞘换护盾，借势换牌，攻守来回切。' },
  ],
  deck: ['chen_sheath', 'chen_stance', 'chen_draw', 'chen_test', 'chen_stance', 'chen_sheath', 'chen_wrist', 'chen_draw', 'chen_stance', 'chen_sheath'],

  cards: [
    attack('chen_sheath', '鞘击', 1, 0, [hit(3, { times: [3, 4] })], { skill: true }),
    skill('chen_stance', '格斗架势', 1, 0, [block([7, 9]), energy(1, { when: 'sword5' })]),
    attack('chen_draw', '拔刀', 1, 0, [UNSHEATHE, hit(5, { per: per('drawn', [3, 4]) })]),

    attack('chen_combo', '连斩', 1, 1, [hit([3, 4], { times: 4 })]),
    attack('chen_test', '试探', 0, 1, [hit(2, { times: [2, 3] }), draw(1, { when: 'sword5' })]),
    attack('chen_edge', '刀气', 1, 1, [all([5, 7])]),
    attack('chen_reverse', '反手', 1, 1, [hit([5, 6], { times: 2 }), energy(1, { when: 'lastSkill' })]),
    skill('chen_return', '归鞘', 0, 1, [UNSHEATHE, block(2, { per: per('drawn', [2, 3]) })]),
    skill('chen_borrow', '借势', 0, 1, [UNSHEATHE, draw(0, { per: per('drawn3', 1) })], {
      up: { fx: [UNSHEATHE, draw(0, { per: per('drawn2', 1) })] },
    }),
    skill('chen_wrist', '转腕', 0, 1, [draw([1, 2]), sword(1), rule('halfDraw', '下一次拔刀只花一半剑势', { short: '拔刀只花一半', until: 'turn' })]),
    skill('chen_focus', '凝神', 1, 1, [sword(2, { each: 'attack' })], { up: { cost: 0 } }),
    attack('chen_step', '踏前斩', 1, 1, [hit([5, 7]), { op: 'discount', kind: 'skill', n: 1 }]),

    attack('chen_judge', '断念', 1, 2, [hit([6, 8], { timesPer: per('debuffs', 1) })]),
    attack('chen_unsheathe', '赤霄·拔刀', 1, 2, [UNSHEATHE, all([4, 6], { per: per('drawn', [2, 3]) })], { skill: true }),
    power('chen_naked', '无鞘', 1, 2, [rule('sheath', '拔刀后剑势留下 {n} 点', { short: ['拔刀后留 3 点', '拔刀后留 5 点'], n: [3, 5] })]),
    power('chen_hum', '剑鸣', 1, 2, [aura('sword', [draw(1)], { every: [8, 6] })]),
    power('chen_cloud', '云裂', 1, 2, [rule('cloud', '拔刀牌的单体攻击改为打所有敌人', { short: '拔刀打全体' })], { up: { cost: 0 } }),
    power('chen_longmen', '龙门剑法', 1, 2, [rule('longmen', '打出技巧牌后，下一张攻击牌多打 {n} 段', { short: '技巧后多打一段', n: 1 })], { up: { cost: 0 } }),

    attack('chen_shadow', '赤霄·绝影', 3, 3, [hit(3, { times: 10 })], { skill: true, up: { cost: 2 } }),
    skill('chen_clear', '剑心', 0, 3, [rule('calm', '拔刀不花剑势', { short: '拔刀不花剑势', until: 'turn' })], { exhaust: true, up: { exhaust: false } }),
    attack('chen_sever', '一刀两断', 1, 3, [UNSHEATHE, hit(3, { per: per('drawn', [3, 4]) }), { op: 'resheathe', when: 'foeDown' }]),
  ],
};
