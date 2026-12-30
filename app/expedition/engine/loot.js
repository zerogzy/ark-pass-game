/** 途中的收获：拿牌的三选一和收藏品。 */
import { LOOT, RELIC_FIT } from '../content/balance.js';
import { ACE, CARDS, cardsOf, linksOf, neutralsOf } from '../content/cards.js';
import { BOSS_RELICS, NORMAL_RELICS, OP_TAGS, RELICS, suitsSquad } from '../content/relics.js';
import { runOp } from './run-effects.js';
import { pickOne, pickWeighted, random } from './rng.js';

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

/** 已经有的持续牌不再给：同名的叠着大多没用，拿到只会卡手。 */
const ownedPower = (run, id) => CARDS.get(id).kind === 'power' && run.deck.some((card) => card.id === id);

/** 几张各不相同的牌。 */
export function rollCards(run, kind, count) {
  const used = new Set();
  const cards = [];
  for (let tries = 0; cards.length < count && tries < 50; tries += 1) {
    const id = rollId(run, kind);
    if (!id || used.has(id) || ownedPower(run, id)) continue;
    used.add(id);
    cards.push(ownedCard(run, id, random(run) < LOOT.refined[run.act - 1]));
  }
  return cards;
}

/** 收藏品要的干员在不在场、要搭着用的那件有没有；没写的谁都能用。 */
const usable = (run, id) => {
  const { after = [] } = RELICS.get(id);
  return suitsSquad(RELICS.get(id), run.squad) && (!after.length || run.relics.some((relic) => after.includes(relic.id)));
};

/** 干员自己的多出一点；手里已经有同一流派的，再多出一点，几件才凑得到一起。 */
function relicWeight(run, id) {
  const { needs, tag } = RELICS.get(id);
  const mates = run.relics.filter((relic) => RELICS.get(relic.id).tag === tag).length;
  return (needs ? 20 : 10) + 5 * Math.min(2, mates);
}

/** 这件是队里某位专属的，或者和队里某位的流派对得上。 */
export function fitsSquad(id, squad) {
  const { needs = [], tag } = RELICS.get(id);
  const owners = [needs].flat();
  return squad.some(({ code }) => owners.includes(code) || OP_TAGS[code].includes(tag));
}

/** 三件里挑的时候，至少一件和本队有关；其余每件一半的机会从有关的里挑。 */
export function rollRelics(run, count, boss = false) {
  const owned = new Set([...run.relics.map((relic) => relic.id), ...(run.shop?.relics || []).map((item) => item.id)]);
  let left = (boss ? BOSS_RELICS : NORMAL_RELICS).filter((id) => !owned.has(id) && usable(run, id));
  const picked = [];
  while (left.length && picked.length < count) {
    const fitting = left.filter((id) => fitsSquad(id, run.squad));
    const must = picked.length === 2 && !picked.some((id) => fitsSquad(id, run.squad));
    const from = fitting.length && (must || random(run) < RELIC_FIT) ? fitting : left;
    const id = boss ? pickOne(run, from) : pickWeighted(run, from.map((item) => [item, relicWeight(run, item)]));
    picked.push(id);
    left = left.filter((item) => item !== id);
  }
  return picked;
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
