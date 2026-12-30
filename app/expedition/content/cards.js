/** 全部牌，以及每位干员固定带哪三张。 */
import { BACK_CARDS } from './cards-back.js';
import { FRONT_CARDS } from './cards-front.js';
import { ROOM_CARDS } from './cards-room.js';
import { SIGNATURE_CARDS } from './cards-signature.js';
import { CardBook } from './fuse.js';

const all = [...FRONT_CARDS, ...BACK_CARDS, ...SIGNATURE_CARDS];
/** 房间里专用的牌只查得到牌面，不会从别处拿到。 */
export const CARDS = new CardBook([...all, ...ROOM_CARDS].map((card) => [card.id, card]));
export const CARD_IDS = all.filter((card) => card.kind !== 'junk').map((card) => card.id);

const signatures = new Map(SIGNATURE_CARDS.map((card) => [card.op, card.id]));
export const signatureOf = (operatorId) => signatures.get(operatorId) || null;

const slots = (profession, slot) => all.filter((card) => card.prof === profession && card.slot === slot).map((card) => card.id);

/** 干员 id 换成固定的数，同一位干员永远分到同样的牌。 */
function hash(text) {
  let value = 2166136261;
  for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619) >>> 0;
  return (value ^ (value >>> 15)) >>> 0;
}

/** 开局带的三张：攻击、防守、特长各一；有专属牌的用它代替特长。 */
export function startingCards({ id, profession }) {
  const value = hash(id);
  return ['a', 'd', 't'].map((slot, index) => {
    if (slot === 't' && signatures.has(id)) return signatures.get(id);
    const list = slots(profession, slot);
    return list[(value >>> (index * 3)) % list.length];
  });
}

/** 途中能拿到的牌：普通的三类，或稀有的（专属牌也算）。 */
export function lootCards({ id, profession }, rare) {
  if (!rare) return ['a', 'd', 't'].flatMap((slot) => slots(profession, slot));
  return [...slots(profession, 'r'), ...(signatures.has(id) ? [signatures.get(id)] : [])];
}
