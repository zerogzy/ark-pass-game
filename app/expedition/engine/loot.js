/** 途中的收获：拿牌的三选一、收藏品、行商的货。 */
import { getCard } from '../../catalog.js';
import { LOOT, PRICES } from '../content/balance.js';
import { lootCards } from '../content/cards.js';
import { BOSS_RELICS, NORMAL_RELICS, RELICS } from '../content/relics.js';
import { runOp } from './run-effects.js';
import { pickOne, pickSome, random } from './rng.js';
import { memberOf } from './squad.js';
import { modOf } from './values.js';

/** 一次摆出来的牌里，同一位干员最多几张。 */
const SAME_OWNER = 2;

/** 随机一张牌：先定是谁的牌，再从这位干员的牌里挑。guest 表示来自没带来的干员。 */
function rollCard(run, kind, used, crowded) {
  const rare = random(run) < LOOT.rare[kind];
  const guest = run.guests.length > 0 && random(run) < LOOT.guest;
  const owner = guest ? memberOf(getCard(pickOne(run, run.guests))) : pickOne(run, run.squad);
  if (crowded(owner.key)) return null;
  const pool = lootCards(owner, rare).filter((id) => !used.has(id));
  if (!pool.length) return null;
  const id = pickOne(run, pool);
  used.add(id);
  return { id, key: owner.key, up: random(run) < LOOT.refined[run.act - 1], power: owner.power, guest };
}

/** 几张各不相同的牌，同一位干员最多两张：队伍只有四人，纯随机时偶尔会摆出三四张同一个人的。 */
export function rollCards(run, kind, count) {
  const used = new Set();
  const cards = [];
  const crowded = (key) => cards.filter((card) => card.key === key).length >= SAME_OWNER;
  for (let tries = 0; cards.length < count && tries < 200; tries += 1) {
    const card = rollCard(run, kind, used, crowded);
    if (card) cards.push(card);
  }
  return cards;
}

export function rollRelics(run, count, boss = false) {
  const owned = new Set([...run.relics.map((relic) => relic.id), ...(run.shop?.relics || []).map((item) => item.id)]);
  return pickSome(run, (boss ? BOSS_RELICS : NORMAL_RELICS).filter((id) => !owned.has(id)), count);
}

export function gainRelic(run, id, events) {
  run.relics.push({ id, n: 0 });
  events.push({ type: 'relic_gain', id });
  for (const fx of RELICS.get(id).pickup || []) runOp(run, fx, null, events);
}

export function gainCard(run, card, events) {
  const { id, key, up, power, chip, notch } = card;
  const own = { uid: run.nextUid, id, key, up, power, ...(chip ? { chip } : {}), ...(notch ? { notch } : {}) };
  run.nextUid += 1;
  run.deck.push(own);
  events.push({ type: 'card_gain', uid: own.uid, id });
  return own;
}

export const priceOf = (run, base) => Math.round(base * Math.max(0.3, 1 + modOf(run, 'price')));
export const removePrice = (run) => priceOf(run, PRICES.remove + PRICES.removeStep * run.removed);

/** 行商：五张牌、三件收藏品，价格上下浮动一成。 */
export function openShop(run) {
  const wobble = () => 0.9 + random(run) * 0.2;
  const cards = rollCards(run, 'shop', 5).map((card) => {
    const base = lootCards(memberOf(getCard(card.key)), true).includes(card.id) ? PRICES.rareCard : PRICES.card;
    return { ...card, price: Math.round(base * wobble()), sold: false };
  });
  const relics = rollRelics(run, 3).map((id) => ({ id, price: Math.round(PRICES.relic * wobble()), sold: false }));
  run.shop = { cards, relics, removed: false };
}
