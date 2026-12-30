/** 羽毛笔：收割和渐入佳境。便宜的横扫收人头，越打越疼；单打首领时换高速切割。 */
import { all, attack, aura, block, draw, energy, hit, inflict, lose, per, power, rule, skill } from './kit.js';

const back = (more = {}) => ({ op: 'comeBack', ...more });

export const CROW = {
  code: 'crow',
  id: 'char_421_crow',
  name: '羽毛笔',
  mech: { name: '收割', text: '她的攻击每打中一名敌人回 1 点生命，每回合最多 4 点；击倒的敌人越多，她整局越打越疼。' },
  talent: { name: '残血', text: '她打生命不足一半的敌人，伤害 +30%。' },
  paths: [
    { name: '横扫收人头', text: '一扫一片，击倒就回手再扫。' },
    { name: '首领快刀', text: '专注加高速切割，盯着一个打。' },
    { name: '以血换血', text: '快意让每次回复都变成伤害。' },
  ],
  deck: ['crow_sweep', 'crow_skim', 'crow_cut', 'crow_skim', 'crow_sweep', 'crow_cut', 'crow_skim', 'crow_flick', 'crow_skim', 'crow_cut'],

  cards: [
    attack('crow_sweep', '横扫', 1, 0, [all([5, 6]), draw(1, { when: 'felled' })], {
      up: { fx: [all(6), draw(1, { when: 'felled' }), back({ when: 'felled', once: true })] },
    }),
    skill('crow_skim', '掠身', 1, 0, [block([6, 7]), draw(1, { when: 'anyLow' })], { up: { fx: [block(7), draw(1, { when: 'anyLow' }), energy(1, { when: 'anyLow' })] } }),
    attack('crow_cut', '高速切割', 1, 0, [hit(4, { times: 2 })], { skill: true, up: { fx: [hit(4, { times: 2 }), hit(4, { when: 'alone' })] } }),

    attack('crow_flick', '顺手', 0, 1, [hit([3, 5]), energy(1, { when: 'foeDown' }), draw(1, { when: 'foeDown' })]),
    attack('crow_hunt', '追猎', 1, 1, [hit(8), back({ when: 'foeNearly', cut: [0, 1] })]),
    attack('crow_clear', '收拾残局', 2, 1, [{ op: 'cull', n: 9 }], { up: { cost: 1, fx: [{ op: 'cull', n: 7 }] } }),
    skill('crow_reach', '展臂', 0, 1, [{ op: 'reach' }], { up: { fx: [{ op: 'reach' }, draw(1)] } }),
    skill('crow_mark', '圈点', 0, 1, [{ op: 'circle' }], { up: { fx: [inflict('vulnerable', 1), { op: 'circle' }] } }),
    skill('crow_lift', '腾笔', 1, 1, [draw(2, { per: per('kills', 1) })], { up: { cost: 0 } }),
    skill('crow_warmth', '余温', 0, 1, [block([3, 5], { per: per('reaped', 2) })]),
    skill('crow_ink', '蘸血', 0, 1, [lose(3), { op: 'ink' }], { exhaust: true, up: { fx: [lose(3), { op: 'ink' }, draw(1)] } }),
    attack('crow_weakest', '弱者先行', 1, 1, [{ op: 'pass', n: 9, chain: [1, 9] }]),

    attack('crow_drain', '汲取', 1, 2, [hit([8, 11]), { op: 'drink', n: 50 }], { exhaust: true }),
    power('crow_flow', '渐入佳境', 1, 2, [rule('rhythm', '每回合打出第 3 张攻击牌时，得 1 点费用，抽 2 张牌', { n: 1, short: '第3击得费抽2' })], {
      up: { fx: [rule('rhythm', '每回合打出第 2 张攻击牌时，得 1 点费用，抽 2 张牌', { n: 2, short: '第2击得费抽2' })] },
    }),
    power('crow_relish', '快意', 1, 2, [rule('relish', '收割每回复 1 点，随机敌人失去 {n} 点生命，满血也算', { n: [1, 2], short: ['收割回血打1', '收割回血打2'] })]),
    power('crow_focus', '专注', 1, 2, [rule('focus', '她只打中一名敌人的攻击牌多打一段', { short: '单体攻击多1段' })], { up: { cost: 0 } }),
    power('crow_season', '收割季', 1, 2, [rule('season', '打得敌人第一次生命不足一半时，抽 1 张牌，下一张攻击牌费用 −1', { n: 1, short: '首次残血抽1减费' })], {
      up: { fx: [rule('season', '打得敌人第一次生命不足一半时，抽 1 张牌，下一张攻击牌免费', { n: 2, short: '首次残血抽1免费' })] },
    }),

    attack('crow_reap', '收割', 2, 3, [all([6, 8]), { op: 'mow', n: [6, 8] }], { skill: true }),
    attack('crow_pen', '永不落笔', 1, 3, [hit(8), { op: 'engrave', n: [3, 5], when: 'foeDown' }], { exhaust: true }),
    power('crow_coda', '尾声', 1, 3, [aura('kill', [all(4, { per: per('flowLevel', 1) })])], { up: { cost: 0 } }),
  ],
};
