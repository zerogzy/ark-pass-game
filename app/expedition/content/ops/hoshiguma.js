/** 星熊：护盾留一半，反击不消失，敌人打她就是她在输出。 */
import { all, attack, aura, block, draw, energy, gain, hit, inflict, later, lose, per, power, rule, skill } from './kit.js';

const taunt = (to) => ({ op: 'taunt', to });
const NEXT = { until: 'next' };

export const HOSHIGUMA = {
  code: 'hoshiguma',
  id: 'char_136_hsguma',
  name: '星熊',
  mech: { name: '般若', text: '反击整场不消失。嘲讽会让敌人放下手里的事来打你。' },
  talent: { name: '战术装甲', text: '回合开始时，护盾保留一半。' },
  paths: [
    { name: '越打越疼', text: '堆反击，嘲讽所有人来打。' },
    { name: '举盾砸人', text: '护盾攒厚了，地狱变和投盾直接砸。' },
    { name: '全挡下来', text: '以牙还牙，挡住多少还多少。' },
  ],
  deck: [
    'hoshiguma_bash', 'hoshiguma_guard', 'hoshiguma_thorns', 'hoshiguma_clash', 'hoshiguma_guard',
    'hoshiguma_bash', 'hoshiguma_guard', 'hoshiguma_clash', 'hoshiguma_guard', 'hoshiguma_bash',
  ],

  cards: [
    attack('hoshiguma_bash', '盾击', 1, 0, [hit([7, 9], { per: per('block', [40, 60]) })]),
    skill('hoshiguma_guard', '举盾', 1, 0, [block([9, 12])]),
    skill('hoshiguma_thorns', '荆棘', 1, 0, [gain('thorns', 2), draw(1)], { skill: true, up: { fx: [gain('thorns', 3), draw(1)] } }),

    skill('hoshiguma_hannya', '般若', 1, 1, [taunt('foe'), block(6)], { up: { fx: [taunt('foes'), block(8)] } }),
    attack('hoshiguma_clash', '硬碰硬', 1, 1, [hit([5, 7]), hit([5, 7], { when: 'foeAttacks' }), energy(1, { when: 'block8' })]),
    skill('hoshiguma_will', '战意', 0, 1, [{ op: 'spendBlock', n: 8, when: 'block8' }, draw([2, 3], { when: 'spentBlock' })], { skill: true }),
    attack('hoshiguma_throw', '投盾', 1, 1, [hit(0, { per: per('block', [100, 140]) }), { op: 'spendBlock' }, draw(1)]),
    attack('hoshiguma_shove', '反手推击', 0, 1, [hit(2, { per: per('thorns', [1, 2]) })]),
    skill('hoshiguma_watch', '守夜', 1, 1, [block([6, 8])], { keep: true, grow: 4 }),
    skill('hoshiguma_seize', '夺盾', 1, 1, [{ op: 'steal' }, draw([1, 2])]),
    skill('hoshiguma_mask', '鬼面', 1, 1, [block([6, 8]), aura('taken', [later(draw(1))], { ...NEXT, limit: 3 })]),
    skill('hoshiguma_order', '近卫局办案', 1, 1, [inflict('weak', 2), draw(1)], { up: { fx: [inflict('weak', 2, { to: 'foes' }), draw(1)] } }),

    attack('hoshiguma_saw', '力之锯', 1, 2, [all([4, 6], { per: per('thorns', [2, 3]) })], { skill: true }),
    skill('hoshiguma_swell', '加固', 1, 2, [{ op: 'swell', n: 2 }], { up: { cost: 0 } }),
    power('hoshiguma_face', '般若之面', 1, 2, [rule('mask', '回合开始时护盾不再减少', { short: '护盾不再减少' })], { up: { cost: 0 } }),
    power('hoshiguma_riposte', '以牙还牙', 1, 2, [
      aura('blocked', [lose(0, 'foe', { per: per('blockedNow', [50, 100]) })], { when: 'wholeBlock' }),
    ]),
    power('hoshiguma_blood', '鬼之血', 1, 2, [aura('guard', [lose([3, 5], 'random')])]),
    power('hoshiguma_squad', '特种作战策略', 1, 2, [aura('turnStart', [taunt('idle')])], { up: { cost: 0 } }),

    attack('hoshiguma_hell', '地狱变', 2, 3, [all(0, { per: per('block', 100) })], { up: { cost: 1 } }),
    skill('hoshiguma_parade', '百鬼夜行', 1, 3, [{ op: 'harden', n: [20, 30] }, taunt('foes')], { exhaust: true }),
    skill('hoshiguma_mountain', '山岳', 1, 3, [block([8, 10], { per: per('struckAll', [1, 2]) })]),
  ],
};
