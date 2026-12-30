/** 全部牌，以及「某位干员的牌」「这支队伍能拿到的牌」怎么取。 */
import { ROOM_CARDS } from './cards-room.js';
import { CardBook } from './fuse.js';
import { LINK_CARDS } from './links.js';
import { NEUTRAL_CARDS } from './neutral.js';
import { OPERATOR_LIST } from './ops/index.js';

const own = OPERATOR_LIST.flatMap((op) => op.cards.map((card) => ({ ...card, op: op.code })));
const tokens = OPERATOR_LIST.flatMap((op) => (op.tokens || []).map((card) => ({ ...card, op: op.code, token: true })));
const JUNK = [{ id: 'noise', name: '杂音', kind: 'junk', cost: 0, tier: 0, fx: [], unplayable: true }];

const every = [...own, ...LINK_CARDS, ...NEUTRAL_CARDS, ...tokens, ...ROOM_CARDS, ...JUNK];

/** 取牌面一律走 CARDS.get(id)：双生炉焊出来的牌是现拼的，见 fuse.js。 */
export const CARDS = new CardBook(every.map((card) => [card.id, card]));

/** 图录里列的牌：小牌和杂音不算。 */
export const CARD_IDS = [...own, ...LINK_CARDS, ...NEUTRAL_CARDS].map((card) => card.id);

/** 王牌、少见、常见各一档。 */
export const ACE = 3;

/** 一位干员的牌。tier 不写就是能在途中拿到的全部（不含起始的三种），写 0–3 只要那一档。 */
export const cardsOf = (code, tier = null) => (
  own.filter((card) => card.op === code && (tier === null ? card.tier > 0 : card.tier === tier)).map((card) => card.id)
);

/** 这几位凑在一起才有的联动牌。 */
export const linksOf = (codes) => LINK_CARDS.filter((card) => card.link.every((code) => codes.includes(code))).map((card) => card.id);
export const neutralsOf = (tier) => NEUTRAL_CARDS.filter((card) => card.tier === tier).map((card) => card.id);

/** 几位上场时，每位带几张起始牌。 */
const SHARE = { 1: 10, 2: 5, 3: 4, 4: 3 };

export const startingCards = (code, size) => OPERATOR_LIST.find((op) => op.code === code).deck.slice(0, SHARE[size]);
