/** 死芒：悲叹的仆役。拿自己的牌喂，或者献祭，或者只养一个大的。 */
import { attack, aura, block, draw, energy, hit, inflict, lose, per, pick, power, rule, skill } from './kit.js';

const doom = (turns, more = {}) => ({ op: 'doom', turns, ...more });

export const NECRAS = {
  code: 'necras',
  id: 'char_450_necras',
  name: '死芒',
  mech: { name: '仆役', text: '敌人倒下，或每回合前 5 张牌被消耗，都会化成一名仆役替你打人；最多三名，再来就升级。' },
  talent: { name: '回光黯淡', text: '开场自带一名仆役。她和仆役打生命不足六成的敌人，伤害 +25%。' },
  paths: [
    { name: '烧牌喂养', text: '越烧牌组越薄，仆役越强。' },
    { name: '召来就炸', text: '一批批献祭，噩愿让每次出现都疼。' },
    { name: '加冕', text: '所有升级都给一名，让它横扫全场。' },
  ],
  deck: [
    'necras_wither', 'necras_shroud', 'necras_call', 'necras_wither', 'necras_shroud', 'necras_whisper', 'necras_shroud', 'necras_wither', 'necras_shroud', 'necras_call',
  ],
  summons: [{ id: 'servant', name: '悲叹的仆役', model: 'token_10043_necras_skeltn', hp: 1, max: 3, auto: true, act: [{ op: 'gnaw' }] }],

  cards: [
    attack('necras_wither', '凋零', 1, 0, [hit([5, 6]), pick('exhaust', 1, { upTo: true }), hit([5, 6], { when: 'burnt' })], {
      up: { fx: [hit(6), pick('exhaust', 1, { upTo: true }), hit(6, { when: 'burnt' }), draw(1, { when: 'burnt' })] },
    }),
    skill('necras_shroud', '裹尸布', 1, 0, [block(5, { per: per('servants', 2) })], { up: { fx: [block(5, { per: per('levels', 2) })] } }),
    skill('necras_call', '唤起', 0, 0, [pick('exhaust', 1), draw([1, 2], { when: 'burnt' })]),

    skill('necras_send', '差遣', 1, 1, [{ op: 'send' }], { up: { cost: 0 } }),
    skill('necras_offer', '献祭', 0, 1, [{ op: 'offer' }, lose(0, 'foes', { per: per('tribute', 8) })], {
      up: { fx: [{ op: 'offer' }, lose(0, 'foes', { per: per('tribute', 8) }), draw(1)] },
    }),
    skill('necras_vigil', '守灵', 0, 1, [{ op: 'offer', empty: [0, 1] }, block(5, { per: per('tribute', 6) })]),
    skill('necras_grave', '陪葬', 0, 1, [energy([1, 2]), draw(1)], { exhaust: true }),
    skill('necras_dig', '掘墓', 1, 1, [{ op: 'dig', n: 2 }]),
    attack('necras_whisper', '低语', 1, 1, [hit([3, 4], { to: 'random', times: 2, timesPer: per('servants', 1) })], {
      up: { fx: [hit(3, { to: 'random', times: 2, timesPer: per('levels', 1) })] },
    }),
    attack('necras_debt', '未了的债', 1, 1, [hit([5, 6], { per: per('exhausted', 2) })], { up: { cheaper: per('deepGrave', 1) } }),
    skill('necras_elegy', '悼词', 1, 1, [{ op: 'elegy', cut: [1, 9] }], { exhaust: true }),
    attack('necras_mare', '噩梦', 1, 1, [hit(7), inflict('weak', 1), doom(1, { level: [1, 2] })]),

    skill('necras_decay', '折朽', 1, 2, [inflict('bind', 2), doom(3, { n: 2 })], { skill: true, up: { cost: 0 } }),
    power('necras_malice', '噩愿', 1, 2, [rule('malice', '仆役每出现或升级一次，所有敌人失去 2 点生命', { n: 1, short: '仆役来就全体2' })], {
      skill: true, up: { fx: [rule('malice', '仆役每出现或升级一次，所有敌人失去 3 点生命；刚出现的立刻行动', { n: 2, short: '仆役来就全体3' })] },
    }),
    power('necras_rekindle', '复燃', 1, 2, [aura('turnStart', [draw(1), pick('exhaust', 1)])], {
      up: { fx: [aura('turnStart', [draw(1), pick('exhaust', 1, { upTo: true })])] },
    }),
    power('necras_restless', '不得安息', 1, 2, [rule('restless', '每回合前 {n} 次献祭，仆役降为 1 级留下', { n: [1, 2], short: ['献祭后留1级', '两次献祭留1级'] })]),
    power('necras_crown', '加冕', 1, 2, [{ op: 'crown', n: [0, 2] }]),

    skill('necras_coronation', '冠死以冕', 1, 3, [lose(14, 'foes'), { op: 'merge' }], { skill: true, up: { cost: 0 } }),
    skill('necras_requiem', '万灵同葬', 1, 3, [{ op: 'offerAll', n: 6 }, draw(0, { per: per('offeredCount', 1) })], {
      up: { fx: [{ op: 'offerAll', n: 6 }, draw(0, { per: per('offeredCount', 1) }), { op: 'raise' }] },
    }),
    skill('necras_tara', '塔拉的长夜', 1, 3, [{ op: 'longNight', cut: [0, 1] }], { exhaust: true }),
  ],
};
