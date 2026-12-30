/** 联动牌的另一半：缪尔赛思、霍尔海雅、圣聆初雪、羽毛笔、死芒、蓝毒排在前面的。写法同 links.js。 */
import { all, attack, draw, gain, hit, lose, per, power, rule, skill } from './ops/kit.js';

const link = (a, b, card) => ({ ...card, link: [a, b] });
const cold = (n, to) => ({ op: 'cold', n, to });
const UNSHEATHE = { op: 'unsheathe' };

export const LINK_CARDS_B = [
  link('mlyss', 'heyak', skill('link_mlyss_heyak', '莱茵旧同事', 1, 2, [{ op: 'seek', n: [4, 5], flow: true }])),
  link('mlyss', 'chen', attack('link_mlyss_chen', '水镜拔刀', 2, 2, [
    UNSHEATHE, hit(4, { per: per('drawn', 3) }), { op: 'flowCut', n: 4, more: 3, rate: [50, 100] },
  ])),
  link('mlyss', 'exusiai', skill('link_mlyss_exusiai', '双倍快乐', 1, 2, [{ op: 'flowBullets' }, { op: 'load', n: [3, 4] }])),
  link('mlyss', 'sbell', skill('link_mlyss_sbell', '冰封的溪流', 1, 2, [{ op: 'burstFlow' }, { op: 'snow', n: 2 }], {
    up: { fx: [{ op: 'burstFlow' }, { op: 'snow', n: 2 }, cold(1, 'foes')] },
  })),
  link('heyak', 'chen', attack('link_heyak_chen', '乘风一刀', 2, 2, [
    hit(8), { op: 'airDraw', when: 'foeAfloat' }, hit(0, { per: per('drawn', 3), when: 'foeAfloat' }),
  ], { up: { cost: 1 } })),
  link('heyak', 'texas', skill('link_heyak_texas', '纸页如雨', 1, 2, [{ op: 'seek', n: [3, 4], play: true }])),
  link('heyak', 'necras', skill('link_heyak_necras', '死者之书', 1, 2, [{ op: 'bury', n: 4 }], { up: { fx: [{ op: 'bury', n: 4 }, draw(1)] } })),
  link('sbell', 'w', skill('link_sbell_w', '冰里的礼物', 1, 2, [{ op: 'gift', n: 10, left: 3 }, cold(2)], {
    up: { fx: [{ op: 'gift', n: 10, left: 3 }, cold(2), cold(1, 'foes')] },
  })),
  link('sbell', 'hoshiguma', skill('link_sbell_hoshiguma', '雪中立盾', 1, 2, [{ op: 'taunt', to: 'foes' }, { op: 'slippery' }], {
    up: { fx: [{ op: 'taunt', to: 'foes' }, { op: 'slippery' }, gain('thorns', 2)] },
  })),
  link('crow', 'surtr', attack('link_crow_surtr', '以血为墨', 1, 2, [lose(4), { op: 'gorge' }, all(7)], {
    up: { fx: [lose(4), { op: 'gorge' }, all(7), gain('surge', 0, { per: per('reaped', 1) })] },
  })),
  link('crow', 'bluep', attack('link_crow_bluep', '蓝色墨水', 1, 2, [
    rule('inked', '中毒的敌人都算生命不足一半', { until: 'turn', short: '中毒的算残血' }), all(4), { op: 'onset', to: 'foes' },
  ], {
    up: { fx: [rule('inked', '中毒的敌人都算生命不足一半', { until: 'turn', short: '中毒的算残血' }), { op: 'venom', n: 1, to: 'foes' }, all(4), { op: 'onset', to: 'foes' }] },
  })),
  link('crow', 'texas', attack('link_crow_texas', '雨夜清场', 1, 2, [all(5), { op: 'recover', n: [1, 2], only: 'nimble', when: 'felled' }], { nimble: true })),
  link('necras', 'texas', skill('link_necras_texas', '灰烬与剑雨', 1, 2, [{ op: 'unleash' }, { op: 'burnHand' }, draw([2, 4])])),
  link('necras', 'surtr', skill('link_necras_surtr', '余烬不熄', 1, 2, [lose(4), { op: 'raise', per: per('wounds', 1) }], {
    up: { fx: [{ op: 'raise', level: 2, per: per('wounds', 1) }] },
  })),
  link('bluep', 'exusiai', power('link_bluep_exusiai', '过载毒弹', 1, 2, [rule('toxicShot', '子弹每段加 1 层毒素', { short: '子弹每段毒1' })], { up: { cost: 0 } })),
  link('bluep', 'w', skill('link_bluep_w', '小心轻放', 1, 2, [{ op: 'venomBlast', n: [3, 2] }])),
];
