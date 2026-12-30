/** 途中的收获：拿牌的三选一、收藏品、行商的货。 */
import { LOOT, PRICES } from '../content/balance.js';
import { ACE, CARDS, cardsOf, linksOf, neutralsOf } from '../content/cards.js';
import { BOSS_RELICS, NORMAL_RELICS, RELICS } from '../content/relics.js';
import { runOp } from './run-effects.js';
import { pickOne, pickSome, pickWeighted, random } from './rng.js';
import { modOf } from './values.js';

const NEUTRAL_POWER = 1;

/** 这张牌归谁、多强；中立牌没有归属，联动牌归名字在前的那位。 */
function ownedCard(run, id, up) {
  const def = CARDS.get(id);
  const code = def.link ? def.link[0] : def.op;
  const member = run.squad.find((item) => item.code === code);
  return { id, key: member?.key || '', up, power: member?.power || NEUTRAL_POWER };
}

/** 队里谁的牌还少，就多出一点谁的，免得一位干员整局凑不出套路。 */
function ownerWeights(run) {
  const count = (code) => run.deck.filter((card) => CARDS.get(card.id).op === code).length;
  return run.squad.map((member) => [member.code, 10 + Math.min(12, count(member.code) * 2)]);
}

/** 随机一张牌的代号。王牌只从干员自己的牌里出。 */
function rollId(run, kind) {
  const [tier] = [pickWeighted(run, LOOT.tiers[kind].map((weight, index) => [index + 1, weight]))];
  if (tier < ACE) {
    const roll = random(run);
    const links = linksOf(run.squad.map((member) => member.code));
    if (links.length && roll < LOOT.link) return pickOne(run, links);
    if (roll > 1 - LOOT.neutral) return pickOne(run, neutralsOf(tier));
  }
  return pickOne(run, cardsOf(pickWeighted(run, ownerWeights(run)), tier));
}

/** 几张各不相同的牌。 */
export function rollCards(run, kind, count) {
  const used = new Set();
  const cards = [];
  for (let tries = 0; cards.length < count && tries < 200; tries += 1) {
    const id = rollId(run, kind);
    if (!id || used.has(id)) continue;
    used.add(id);
    cards.push(ownedCard(run, id, random(run) < LOOT.refined[run.act - 1]));
  }
  return cards;
}

/** 收藏品要的干员在不在场；不写 needs 的谁都能用。 */
const usable = (run, id) => {
  const { needs } = RELICS.get(id);
  return !needs || run.squad.some((member) => member.code === needs);
};

export function rollRelics(run, count, boss = false) {
  const owned = new Set([...run.relics.map((relic) => relic.id), ...(run.shop?.relics || []).map((item) => item.id)]);
  return pickSome(run, (boss ? BOSS_RELICS : NORMAL_RELICS).filter((id) => !owned.has(id) && usable(run, id)), count);
}

export function gainRelic(run, id, events) {
  run.relics.push({ id, n: 0 });
  events.push({ type: 'relic_gain', id });
  for (const fx of RELICS.get(id).pickup || []) runOp(run, fx, null, events);
}

export function gainCard(run, card, events) {
  const { id, key, up, power, chip, grown, notch } = card;
  const own = { uid: run.nextUid, id, key, up, power, ...(chip ? { chip } : {}), ...(grown ? { grown } : {}), ...(notch ? { notch } : {}) };
  run.nextUid += 1;
  run.deck.push(own);
  events.push({ type: 'card_gain', uid: own.uid, id });
  return own;
}

export const priceOf = (run, base) => Math.round(base * Math.max(0.3, 1 + modOf(run, 'price')));
export const removePrice = (run) => priceOf(run, PRICES.remove + PRICES.removeStep * run.removed);

const cardPrice = (id) => [PRICES.card, PRICES.card, PRICES.rareCard, PRICES.aceCard][CARDS.get(id).tier];

/** 行商：五张牌、三件收藏品，价格上下浮动一成。 */
export function openShop(run) {
  const wobble = () => 0.9 + random(run) * 0.2;
  const cards = rollCards(run, 'shop', 5).map((card) => ({ ...card, price: Math.round(cardPrice(card.id) * wobble()), sold: false }));
  const relics = rollRelics(run, 3).map((id) => ({ id, price: Math.round(PRICES.relic * wobble()), sold: false }));
  run.shop = { cards, relics, removed: false };
}
