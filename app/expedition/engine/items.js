/**
 * 局里能到手的一样东西：补给、芯片、收藏品、牌、杂音、生命。房间、行商和任务都用同一种写法：
 * { type, n } 或 { type, id } 或 { type: 'card', card }。faceOf 是给前端看的样子，takeItem 是真的拿到手。
 */
import { CARDS } from '../content/cards.js';
import { CHIP_IDS, CHIPS } from '../content/chips.js';
import { gainCard, gainRelic, rollCards, rollRelics } from './loot.js';
import { pickSome, randomInt } from './rng.js';
import { changeHp, changeMaxHp, changeSupply } from './run-effects.js';
import { relicView } from './describe.js';
import { cardView } from './view.js';

/** 拿东西的数字随层数涨一点。 */
export const scaleBy = (run, n) => Math.round(n * (1 + 0.25 * (run.act - 1)));

export function gainChip(run, id, events) {
  run.chips.push({ id });
  events.push({ type: 'chip_gain', id });
}

export function chipView(id) {
  if (!id) return null;
  const { name, text } = CHIPS.get(id);
  return { id, name, text };
}

/** 不重样的几枚芯片。 */
export const rollChips = (run, count, not = []) => pickSome(run, CHIP_IDS.filter((id) => !not.includes(id)), count);

const signed = (n) => (n > 0 ? `+${n}` : `−${-n}`);

const KINDS = {
  supply: { name: ({ n }) => `补给 ${signed(n)}`, take: (run, { n }, events) => changeSupply(run, n, events) },
  heal: { name: ({ n }) => `生命 +${n}`, take: (run, { n }, events) => changeHp(run, n, events) },
  hp: { name: ({ n }) => `生命 ${signed(n)}`, take: (run, { n }, events) => hurt(run, -n, events) },
  maxHp: { name: ({ n }) => `生命上限 ${signed(n)}`, take: (run, { n }, events) => changeMaxHp(run, n, events) },
  chip: { name: ({ id }) => CHIPS.get(id).name, text: ({ id }) => CHIPS.get(id).text, take: (run, { id }, events) => gainChip(run, id, events) },
  relic: { name: ({ id }) => relicView(id).name, text: ({ id }) => relicView(id).text, take: (run, { id }, events) => gainRelic(run, id, events) },
  card: {
    name: ({ card }) => CARDS.get(card.id).name,
    text: ({ card }) => cardView(card).text,
    take: (run, { card }, events) => gainCard(run, card, events),
  },
  noise: {
    name: ({ n }) => `${n} 张杂音`,
    text: () => '打不出去，只会占手牌。',
    take(run, { n }, events) {
      for (let i = 0; i < n; i += 1) gainCard(run, { id: 'noise', key: '', up: false, power: 1 }, events);
    },
  },
  bomb: { name: () => '炸药', take: () => {} },
  none: { name: () => '空的', take: () => {} },
};

/** 房间里受的伤不会要命，最少留 1 点。 */
export function hurt(run, n, events) {
  changeHp(run, -Math.min(n, run.hp - 1), events);
}

export const itemName = (item) => KINDS[item.type].name(item);

export function faceOf(item) {
  const { type, id = null, n = null, card } = item;
  const { name, text = () => '' } = KINDS[type];
  return { type, id, n, name: name(item), text: text(item), ...(card ? { card: cardView(card) } : {}) };
}

export const takeItem = (run, item, events) => KINDS[item.type].take(run, item, events);

/** 随机一样东西。what：chip、relic、card、rare（难得的牌）、supply（n 是大概的数）。没得给时换成补给。 */
export function rollItem(run, what, n = 40) {
  if (what === 'chip') return { type: 'chip', id: rollChips(run, 1)[0] };
  if (what === 'relic' || what === 'bossRelic') {
    const [id] = rollRelics(run, 1, what === 'bossRelic');
    return id ? { type: 'relic', id } : { type: 'supply', n: scaleBy(run, 90) };
  }
  if (what === 'card' || what === 'rare') {
    const [card] = rollCards(run, what === 'rare' ? 'rare' : 'battle', 1);
    return card ? { type: 'card', card } : { type: 'supply', n: scaleBy(run, 40) };
  }
  return { type: 'supply', n: scaleBy(run, randomInt(run, Math.round(n * 0.85), Math.round(n * 1.15))) };
}
