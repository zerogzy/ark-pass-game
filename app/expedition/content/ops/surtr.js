/** 史尔特尔：黄昏。攻击大涨，代价是越来越快地失去生命。 */
import { all, attack, aura, block, draw, energy, heal, hit, lose, per, power, rule, skill } from './kit.js';

const dusk = (n) => ({ op: 'enterDusk', n });

export const SURTR = {
  code: 'surtr',
  id: 'char_350_surtr',
  name: '史尔特尔',
  mech: { name: '黄昏', text: '黄昏中攻击伤害 +50%，但每回合开始失去 2、4、6……点生命。' },
  talent: { name: '余烬', text: '每场一次，本该倒下时留 1 点生命，撑到下个回合结束；那时生命不到 10 就倒下。' },
  paths: [
    { name: '抢在前面', text: '进黄昏，用便宜的攻击几回合打完。' },
    { name: '越残越狠', text: '主动失血，用剑痕和焚尽把它还回去。' },
    { name: '进进出出', text: '冷却离开黄昏，回一口血再进。' },
  ],
  deck: [
    'surtr_slash', 'surtr_guard', 'surtr_ember', 'surtr_scar', 'surtr_guard',
    'surtr_slash', 'surtr_guard', 'surtr_slash', 'surtr_guard', 'surtr_chop',
  ],

  cards: [
    attack('surtr_slash', '烈焰挥斩', 1, 0, [hit([8, 10]), hit([8, 10], { when: 'lowHp' })]),
    skill('surtr_guard', '持剑', 1, 0, [block([7, 10]), energy(1, { when: 'inDusk' })]),
    skill('surtr_ember', '余火', 0, 0, [dusk(1), draw(1)], { up: { fx: [dusk(1), draw(2)] } }),

    attack('surtr_scar', '灼痕', 0, 1, [lose(2), hit([8, 11])]),
    attack('surtr_core', '熔核', 1, 1, [lose(2), all([6, 8]), all([6, 8], { when: 'alone' })]),
    attack('surtr_chop', '斩开', 1, 1, [hit(6, { per: per('wounds', [5, 7]) }), energy(1, { when: 'bled' })]),
    skill('surtr_drink', '饮火', 0, 1, [lose(3), draw([2, 3])]),
    skill('surtr_burn', '燃命', 0, 1, [lose([4, 3]), energy(2)], { exhaust: true, up: { fx: [lose(3), energy(2), draw(1)] } }),
    skill('surtr_tough', '强撑', 1, 1, [block(6, { per: per('missing', [25, 35]) })]),
    skill('surtr_icecream', '冰淇淋', 1, 1, [heal([5, 7]), heal([5, 7], { when: 'inDusk' })], { exhaust: true }),
    skill('surtr_cool', '冷却', 0, 1, [{ op: 'leaveDusk' }, heal(0, { per: per('left', [4, 5]) }), draw(1)], { exhaust: true }),
    skill('surtr_forget', '想不起来', 0, 1, [pickDiscard(), draw(1), draw(1, { when: 'bled' })], {
      up: { fx: [draw(1), pickDiscard(), draw(1, { when: 'bled' })] },
    }),

    attack('surtr_blade', '烈焰魔剑', 1, 2, [hit([12, 14]), energy(1, { when: 'foeDown' })], { skill: true }),
    attack('surtr_mark', '剑痕', 1, 2, [hit(4, { per: per('missing', [25, 35]) })]),
    power('surtr_steady', '不灭', 1, 2, [rule('steady', '黄昏的失血不再增加', { short: '失血不再增加' })], { up: { cost: 0 } }),
    power('surtr_sunset', '残阳', 1, 2, [aura('hurt', [draw(2)], { limit: 1 })], { up: { cost: 0 } }),
    power('surtr_memory', '火之记忆', 1, 2, [aura('kill', [{ op: 'calmDusk', n: 1 }, heal([4, 7])], { when: 'inDusk' })]),
    power('surtr_laevatain', '莱万汀', 1, 2, [rule('cleave', '攻击打掉的生命，其他敌人也失去 {n}%', { short: '其他敌人受一半', n: 50 })], { up: { cost: 0 } }),

    skill('surtr_twilight', '黄昏', 2, 3, [heal(0, { per: per('missing', 40) }), dusk([3, 1])], { skill: true, exhaust: true, up: { cost: 1 } }),
    attack('surtr_giant', '熔核巨影', 2, 3, [hit([9, 11], { to: 'random', times: 3 }), all([9, 11], { when: 'inDusk' })], { skill: true }),
    skill('surtr_immolate', '焚尽', 0, 3, [{ op: 'sacrifice' }, lose(0, 'foes', { per: per('offered', [120, 160]) })], { exhaust: true }),
  ],
};

function pickDiscard() {
  return { op: 'pick', mode: 'discard', n: 1 };
}
