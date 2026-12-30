/** 联动牌：link 里的两位都在队里才会出现，打出时两位一起出手。写法同 ops/ 里的牌。 */
import { attack, aura, block, draw, gain, hit, lose, per, power, skill } from './ops/kit.js';
import { LINK_CARDS_B } from './links-b.js';

const link = (a, b, card) => ({ tier: 2, ...card, link: [a, b] });
const UNSHEATHE = { op: 'unsheathe' };

export const LINK_CARDS = [
  link('exusiai', 'texas', skill('link_exusiai_texas', '企鹅物流，使命必达', 1, 2, [
    { op: 'discard', how: 'all' }, { op: 'load', n: 0, per: per('tossed', 1), refined: [0, 1] },
  ])),
  link('chen', 'hoshiguma', skill('link_chen_hoshiguma', '近卫局联手', 1, 2, [
    { op: 'taunt' }, { op: 'sword', n: 2, per: per('block', [25, 40]) },
  ])),
  link('w', 'exusiai', power('link_w_exusiai', '光环与犄角', 1, 2, [
    aura('shots', [{ op: 'plant', n: 8, left: 1, to: 'random' }], { every: [5, 4] }),
  ])),
  link('w', 'chen', attack('link_w_chen', '旧账', 1, 2, [
    UNSHEATHE, { op: 'detonate' }, hit(4, { per: per('drawn', [2, 3]) }),
  ])),
  link('hoshiguma', 'surtr', skill('link_hoshiguma_surtr', '鬼与火', 1, 2, [
    lose(4), gain('thorns', 1, { per: per('missing', [10, 15]) }), draw(1),
  ])),
  link('hoshiguma', 'exusiai', skill('link_hoshiguma_exusiai', '龙门外卖', 1, 2, [
    block([5, 8]), aura('taken', [{ op: 'load', n: 1 }], { until: 'next' }),
  ])),
  link('chen', 'texas', attack('link_chen_texas', '龙门追车', 1, 2, [
    hit(3, { times: [2, 3] }), draw(1, { when: 'sword5' }),
  ], { nimble: true })),
  link('chen', 'surtr', attack('link_chen_surtr', '赤与焰', 2, 2, [
    { op: 'enterDusk', n: 1 }, UNSHEATHE, hit(6, { per: per('drawn', 3) }),
  ], { up: { cost: 1 } })),
  ...LINK_CARDS_B,
];
