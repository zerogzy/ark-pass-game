/** 「角色互换」里我方手上的牌：整合运动的招式。只在那一场里用，别处拿不到。写法同 cards-front.js。 */
const card = (id, name, kind, cost, ...fx) => ({ id: `foe_${id}`, name, kind, cost, tier: 0, fx, room: true });
const hit = (n, more = {}) => ({ op: 'hit', n, ...more });
const inflict = (id, n, to = 'foe') => ({ op: 'status', id, n, to });

export const ROOM_CARDS = [
  card('bite', '猎狗扑咬', 'attack', 0, hit(5)),
  card('volley', '弩手齐射', 'attack', 1, hit(4, { times: 3 })),
  card('shield', '盾墙', 'skill', 1, { op: 'block', n: 12 }),
  card('roar', '暴徒怒吼', 'skill', 1, inflict('strength', 2, 'self'), { op: 'draw', n: 1 }),
  card('spell', '术师咒法', 'attack', 1, hit(6), inflict('vulnerable', 2)),
  card('crush', '重装碾压', 'attack', 2, hit(19)),
  card('burst', '源石虫自爆', 'attack', 1, { op: 'lose', n: 3, to: 'self' }, hit(11, { to: 'foes' })),
  card('order', '集结号令', 'skill', 0, { op: 'draw', n: 2 }),
];

/** 换到手里的整副牌。 */
export const SWAP_DECK = ['bite', 'bite', 'volley', 'volley', 'shield', 'shield', 'shield', 'roar', 'spell', 'crush', 'burst', 'order'].map((id) => `foe_${id}`);
