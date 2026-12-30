/**
 * 战斗之外的效果：际遇的选项和收藏品拿到时的一次性效果。
 * op：hp 生命增减、hpPct 按生命上限的百分比、maxHp、supply、relic、card、noise、removeNoise、refineRandom，
 * remove / refine / copy 作用在玩家选中的那张牌上。TEXTS 给每一种生成得失说明。
 */
import { CARDS } from '../content/cards.js';
import { gainCard, gainRelic, rollCards, rollRelics } from './loot.js';
import { pickSome } from './rng.js';

export const refinable = (card) => CARDS.get(card.id).kind !== 'junk' && !card.up;

export function changeHp(run, n, events) {
  const before = run.hp;
  run.hp = Math.min(run.maxHp, Math.max(0, run.hp + n));
  if (run.hp !== before) events.push({ type: 'hp', n: run.hp - before, value: run.hp, max: run.maxHp });
}

export function changeSupply(run, n, events) {
  const before = run.supply;
  run.supply = Math.max(0, run.supply + n);
  if (run.supply !== before) events.push({ type: 'supply', n: run.supply - before, value: run.supply });
}

export function changeMaxHp(run, n, events) {
  run.maxHp = Math.max(1, run.maxHp + n);
  run.hp = Math.min(run.maxHp, run.hp + Math.max(0, n));
  events.push({ type: 'max_hp', n, value: run.maxHp, hp: run.hp });
}

export function removeCard(run, card, events) {
  run.deck = run.deck.filter((item) => item !== card);
  events.push({ type: 'card_remove', uid: card.uid, id: card.id });
}

export function refineCard(card, events) {
  card.up = true;
  events.push({ type: 'card_refine', uid: card.uid, id: card.id });
}

const percent = (run, n) => Math.max(1, Math.round((run.maxHp * n) / 100));

const OPS = {
  hp: (run, fx, card, events) => changeHp(run, fx.n, events),
  hpPct: (run, fx, card, events) => changeHp(run, percent(run, fx.n), events),
  supply: (run, fx, card, events) => changeSupply(run, fx.n, events),
  maxHp: (run, fx, card, events) => changeMaxHp(run, fx.n, events),
  relic(run, fx, card, events) {
    const [id] = rollRelics(run, 1);
    if (id) gainRelic(run, id, events);
  },
  card(run, fx, card, events) {
    const [gained] = rollCards(run, fx.rare ? 'rare' : 'battle', 1);
    if (gained) gainCard(run, gained, events);
  },
  noise(run, fx, card, events) {
    for (let i = 0; i < fx.n; i += 1) gainCard(run, { id: 'noise', key: '', up: false, power: 1 }, events);
  },
  removeNoise(run, fx, card, events) {
    for (const junk of run.deck.filter((item) => item.id === 'noise')) removeCard(run, junk, events);
  },
  refineRandom(run, fx, card, events) {
    for (const item of pickSome(run, run.deck.filter(refinable), fx.n)) refineCard(item, events);
  },
  remove: (run, fx, card, events) => removeCard(run, card, events),
  refine: (run, fx, card, events) => refineCard(card, events),
  copy: (run, fx, card, events) => gainCard(run, card, events),
};

export const runOp = (run, fx, card, events) => OPS[fx.op](run, fx, card, events);

const signed = (label, n) => (n > 0 ? `${label} +${n}` : `${label} −${-n}`);

const TEXTS = {
  hp: (fx) => signed('生命', fx.n),
  hpPct: (fx, run) => signed('生命', run ? percent(run, fx.n) : fx.n),
  supply: (fx) => signed('补给', fx.n),
  maxHp: (fx) => signed('生命上限', fx.n),
  relic: () => '得到一件收藏品',
  card: (fx) => (fx.rare ? '得到一张难得的牌' : '得到一张牌'),
  noise: (fx) => `牌组混入 ${fx.n} 张杂音`,
  removeNoise: () => '清除牌组里的杂音',
  refineRandom: (fx) => `随机精修 ${fx.n} 张牌`,
  remove: () => '移除一张牌',
  refine: () => '精修一张牌',
  copy: () => '复制一张牌',
};

/** 一组效果的得失说明，每项一句。run 用来把百分比换成实际数字。 */
export const effectTexts = (list, run = null) => list.map((fx) => TEXTS[fx.op](fx, run));
