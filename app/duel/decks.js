/** 组牌：检查五张牌能不能用，存取三套牌组和守阵。 */
import { HttpError } from '../errors.js';
import { costOf, duelCard } from './points.js';
import { BUDGET, DECK_SLOTS, HAND_SIZE, LOAN_KEYS } from './values.js';

/** 玩家手里有哪些卡（每款只列一次）和多少缘元。卡多的存档有几百 KB，在这里解析一次比让 SQLite 逐张取快得多。 */
export async function holdings(conn, playerId) {
  const [[row]] = await conn.execute('SELECT state_json FROM players WHERE player_id = ?', [playerId]);
  const { instances, balance } = row ? JSON.parse(row.state_json) : {};
  return { owned: new Set((instances || []).flatMap(({ key }) => key || [])), balance: Number(balance || 0) };
}

export const ownedKeys = async (conn, playerId) => (await holdings(conn, playerId)).owned;

/** 不合规就报错；合规返回其中借来的牌。自己有的不算借。 */
export function checkDeck(cards, owned) {
  if (!Array.isArray(cards) || cards.length !== HAND_SIZE) throw new HttpError(400, `要选满 ${HAND_SIZE} 张牌。`);
  const picked = cards.map((key) => (typeof key === 'string' ? duelCard(key) : null));
  if (picked.some((card) => !card)) throw new HttpError(400, '牌组里有不认识的牌。');
  if (new Set(picked.map((card) => card.id)).size !== HAND_SIZE) throw new HttpError(400, '同一位干员只能带一张。');
  if (costOf(cards) > BUDGET) throw new HttpError(400, `费用超了，最多 ${BUDGET}。`);

  const loans = cards.filter((key) => !owned.has(key));
  if (loans.some((key) => !LOAN_KEYS.includes(key))) throw new HttpError(409, '有的牌你还没有，换一张吧。');
  return loans;
}

export function readSlot(value) {
  if (!Number.isInteger(value) || value < 0 || value >= DECK_SLOTS) throw new HttpError(400, '没有这套牌组。');
  return value;
}

/** 空的牌组是 null。loan 只给借用牌；既没有也不能借的不标，前端按不能带处理。 */
export const decksView = (decks, owned) => decks.map((cards, slot) => cards && {
  slot,
  cost: costOf(cards),
  cards: cards.map((key) => ({ key, loan: !owned.has(key) && LOAN_KEYS.includes(key) })),
});

/** 改一套牌组：cards 传空数组是清空，defense 为真时顺便设成守阵。直接改 row，由调用方存。 */
export function editDeck(row, body, owned) {
  const slot = readSlot(body.slot);
  const clear = Array.isArray(body.cards) && !body.cards.length;
  if (!clear) checkDeck(body.cards, owned);
  row.decks[slot] = clear ? null : body.cards;
  if (clear && row.defense === slot) row.defense = null;
  if (!clear && body.defense === true) row.defense = slot;
}

export function setDefense(row, body) {
  const slot = readSlot(body.slot);
  if (!row.decks[slot]) throw new HttpError(400, '这套牌组还是空的。');
  row.defense = slot;
}
