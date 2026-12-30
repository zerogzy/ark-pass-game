/** 行商：买牌、收藏品和芯片，删牌；有的分队还能卖牌、换一轮货。每层第一次遇到时有一件半价。 */
import { HttpError } from '../../errors.js';
import { PRICES, SHOP_RELICS } from '../content/balance.js';
import { CARDS } from '../content/cards.js';
import { choice, deckCard, pay } from './actions.js';
import { gainChip, rollChips } from './items.js';
import { gainCard, gainRelic, rollCards, rollRelics } from './loot.js';
import { note } from './notes.js';
import { pickOne, random } from './rng.js';
import { changeSupply, removeCard } from './run-effects.js';
import { modOf } from './values.js';

/** 卖牌之后至少要留这么多张。 */
const DECK_MIN = 6;
const GOODS = ['cards', 'relics', 'chips'];

const wobble = (run, base) => Math.round(base * (0.9 + random(run) * 0.2));
const discounted = (run, base) => Math.round(base * Math.max(0.3, 1 + modOf(run, 'price')));

export const priceOf = (run, item) => discounted(run, item.price * (item.sale ? 0.5 : 1));
export const removePrice = (run) => discounted(run, (PRICES.remove + PRICES.removeStep * run.removed) * Math.max(0.3, 1 + modOf(run, 'removeCost')));

const cardPrice = (id) => [PRICES.card, PRICES.card, PRICES.rareCard, PRICES.aceCard][CARDS.get(id).tier];
/** 卖出价：越难得越值钱，精修过的多一半，装着芯片的再加一点。杂音没人要。 */
export const sellPrice = (card) => Math.round(PRICES.sell[CARDS.get(card.id).tier || 0] * (card.up ? 1.5 : 1)) + (card.chip ? PRICES.sellChip : 0);
export const sellable = (run, card) => CARDS.get(card.id).kind !== 'junk' && run.deck.length > DECK_MIN && run.shop.sold < modOf(run, 'sell');
export const refreshes = (run) => Math.max(0, modOf(run, 'refresh') - run.shop.refreshed);

function stock(run) {
  const priced = (item, base) => ({ ...item, price: wobble(run, base), sold: false });
  return {
    cards: rollCards(run, 'shop', 5).map((card) => priced(card, cardPrice(card.id))),
    relics: rollRelics(run, SHOP_RELICS).map((id) => priced({ id }, PRICES.relic)),
    chips: rollChips(run, 2).map((id) => priced({ id }, PRICES.chip)),
  };
}

export function openShop(run) {
  run.shop = { ...stock(run), removed: false, sold: 0, refreshed: 0, spent: 0 };
  if (run.flags.sale === run.act) return;
  run.flags.sale = run.act;
  pickOne(run, GOODS.flatMap((kind) => run.shop[kind])).sale = true;
}

function buy(run, kind, index, events) {
  const item = choice(run.shop[kind], index, '没有这件货。');
  if (item.sold) throw new HttpError(400, '已经卖出去了。');
  const price = priceOf(run, item);
  pay(run, price, events);
  item.sold = true;
  run.shop.spent += price;
  if (kind === 'cards') gainCard(run, item, events);
  else if (kind === 'chips') gainChip(run, item.id, events);
  else gainRelic(run, item.id, events);
}

/** 行商画面的动作，leave 由局面流程接着处理。 */
export const SHOP_ACTIONS = {
  buy_card: (run, { index }, events) => buy(run, 'cards', index, events),
  buy_relic: (run, { index }, events) => buy(run, 'relics', index, events),
  buy_chip: (run, { index }, events) => buy(run, 'chips', index, events),

  buy_remove(run, { uid }, events) {
    if (run.shop.removed) throw new HttpError(400, '这里只能删一张。');
    const card = deckCard(run, uid);
    const price = removePrice(run);
    pay(run, price, events);
    removeCard(run, card, events);
    run.removed += 1;
    run.shop.spent += price;
    run.shop.removed = true;
  },

  sell(run, { uid }, events) {
    if (!modOf(run, 'sell')) throw new HttpError(400, '这位行商不收牌。');
    const card = deckCard(run, uid, (item) => sellable(run, item));
    run.shop.sold += 1;
    removeCard(run, card, events);
    changeSupply(run, sellPrice(card), events);
  },

  refresh(run, action, events) {
    if (!refreshes(run)) throw new HttpError(400, '没有别的货了。');
    Object.assign(run.shop, stock(run), { refreshed: run.shop.refreshed + 1 });
    events.push({ type: 'shop_refresh' });
  },
};

export function closeShop(run, events) {
  const { spent } = run.shop;
  run.shop = null;
  note(run, 'shop_left', { spent }, events);
}
