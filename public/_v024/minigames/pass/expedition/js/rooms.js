// 不打架的节点：行商、休整、际遇。都是一张场景图，加几个能做的选择。
import { ask, esc, sound, toast } from '../../play/shell.js?v=20261230-87';
import { bust } from './art.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { showEvent } from './event.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { restScene, shopScene } from './scenes.js?v=20261230-87';
import { game } from './store.js?v=20261230-87';
import { bigTile } from './tiles.js?v=20261230-87';
import { confirmCard, pickCard, relicMark } from './views.js?v=20261230-87';

const stage = document.querySelector('#stage');
let send = () => undefined;

const page = (name, html, fresh) => {
  stage.className = `pl-stage ex-room ex-${name}${fresh ? ' is-fresh' : ''}`;
  stage.innerHTML = html;
  if (fresh) stage.scrollTop = 0;
};
const deckOf = (uids) => game.run.deck.filter((card) => uids.includes(card.uid));

/* ---------- 行商 ---------- */

const price = (item) => (item.sold ? '<span class="ex-price is-sold">售出</span>'
  : `<span class="ex-price${item.affordable ? '' : ' is-short'}">${icon('supply')}${item.price}</span>`);

const tag = (item) => (item.sale && !item.sold ? '<em class="ex-sale">半价</em>' : '');

/** 一件能买的小东西：收藏品、芯片。 */
const ware = (kind, item, index) => `<button class="ex-buy${item.sold ? ' is-sold' : ''}" type="button" data-room="${kind}" data-index="${index}" ${item.sold ? 'disabled' : ''}>
  ${kind === 'chip' ? `<i class="ex-relic is-chip">${icon('chip')}</i>` : relicMark(item)}<b>${esc(item.name)}</b>${price(item)}${tag(item)}</button>`;

const service = (kind, name, label, item) => `<button class="ex-buy is-service${item.sold ? ' is-sold' : ''}" type="button" data-room="${kind}" ${item.sold ? 'disabled' : ''}>
  <i class="ex-relic">${icon(name)}</i><b>${label}</b>${item.price === undefined ? `<span class="ex-price">${item.note}</span>` : price(item)}</button>`;

function shopHtml() {
  const { cards, relics, chips, remove, sell, sell_left: left, refresh } = game.run.shop;
  const goods = cards.map((card, index) => `<div class="ex-good${card.sold ? ' is-sold' : ''}">
    ${cardHtml(card, { tag: 'button', attrs: `data-room="card" data-index="${index}"${card.sold ? ' disabled' : ''}` })}${price(card)}${tag(card)}</div>`).join('');
  return `${shopScene('')}
    <div class="ex-goods">${goods}</div>
    <div class="ex-wares">${relics.map((relic, index) => ware('relic', relic, index)).join('')}${chips.map((chip, index) => ware('chip', chip, index)).join('')}
      ${service('remove', 'scissors', '删一张牌', remove)}
      ${left && sell.length ? service('sell', 'supply', '卖一张牌', { note: `还能卖 ${left} 张` }) : ''}
      ${refresh ? service('refresh', 'loop', '换一批货', { note: `还能换 ${refresh} 次` }) : ''}
    </div>`;
}

const short = (item) => {
  if (item.affordable) return false;
  toast('补给不够。');
  return true;
};

async function buyCard(index) {
  const card = game.run.shop.cards[index];
  if (short(card)) return;
  if (await confirmCard(card, `花 ${card.price} 买下`)) send({ type: 'buy_card', index }, 'coin');
}

const SHOP = {
  card: (index) => buyCard(index),
  async relic(index) {
    const relic = game.run.shop.relics[index];
    if (short(relic)) return;
    if (await ask({ title: relic.name, text: relic.text, ok: `花 ${relic.price} 买下` })) send({ type: 'buy_relic', index }, 'coin');
  },
  async chip(index) {
    const chip = game.run.shop.chips[index];
    if (short(chip)) return;
    if (await ask({ title: `${chip.name}芯片`, text: chip.text, ok: `花 ${chip.price} 买下` })) send({ type: 'buy_chip', index }, 'coin');
  },
  async sell() {
    const { sell } = game.run.shop;
    const cards = deckOf(sell.map(({ uid }) => uid)).map((card) => ({ ...card, sellFor: sell.find(({ uid }) => uid === card.uid).price }));
    const card = await pickCard({ title: '卖一张牌', cards, ok: (item) => `卖 ${item.sellFor} 补给` });
    if (card) send({ type: 'sell', uid: card.uid }, 'coin');
  },
  refresh: () => send({ type: 'refresh' }, 'flip'),
  async remove() {
    const { remove } = game.run.shop;
    if (short(remove)) return;
    const card = await pickCard({ title: '删一张牌', cards: game.run.deck, ok: '删掉', danger: true });
    if (card) send({ type: 'buy_remove', uid: card.uid }, 'flip');
  },
};

/* ---------- 休整：五件事只做一样 ---------- */

const restHtml = () => {
  const { heal, refine, trim, chips, talks } = game.run.rest;
  const real = Math.min(heal, game.run.max_hp - game.run.hp);
  const box = chips.map((chip, index) => bigTile({ type: 'chip', ...chip }, `data-room="chip" data-index="${index}"`)).join('');
  const words = talks.map(({ key, name, line, boon }, index) => `<button type="button" data-room="talk" data-index="${index}">
    <i class="ex-head"><img src="${bust(key)}" alt=""></i><span><b>${esc(name)}</b>${esc(line)}<small class="is-gain">${esc(boon.text)}</small></span></button>`).join('');
  return `${restScene()}<p class="ex-rest-head">只能做一件事</p><div class="ex-choices is-trio">
    <button type="button" data-room="heal">${icon('heart')}<b>歇一会儿</b><span class="is-gain">生命 +${real}</span></button>
    <button type="button" data-room="refine" ${refine.length ? '' : 'disabled'}>${icon('hammer')}<b>精修</b><span class="is-gain">一张牌变强</span></button>
    <button type="button" data-room="trim" ${trim.length ? '' : 'disabled'}>${icon('scissors')}<b>精简</b><span class="is-gain">删一张牌</span></button>
  </div>
  <div class="ex-rest-more"><section><h3>工具箱里拿一枚</h3><div class="ex-row-offer">${box}</div></section>
    <section><h3>聊一会儿</h3><div class="ex-talks">${words}</div></section></div>`;
};

const REST = {
  heal: () => send({ type: 'rest' }, 'guard'),
  chip: (index) => send({ type: 'chip', index }, 'coin'),
  talk: (index) => send({ type: 'talk', code: game.run.rest.talks[index].code }, 'place'),
  async trim() {
    const card = await pickCard({ title: '删一张牌', cards: deckOf(game.run.rest.trim), ok: '删掉', danger: true });
    if (card) send({ type: 'trim', uid: card.uid }, 'flip');
  },
  async refine() {
    const card = await pickCard({ title: '精修一张牌', cards: deckOf(game.run.rest.refine), ok: '精修', refine: true });
    if (card) send({ type: 'refine', uid: card.uid }, 'win');
  },
};

const ROOMS = {
  shop: { html: shopHtml, actions: SHOP, leave: () => '离开' },
  rest: { html: restHtml, actions: REST, leave: () => '' },
};

/** 底下那条按钮，没有字就不显示。 */
function paintFoot(label) {
  const foot = document.querySelector('#go');
  foot.hidden = !label;
  foot.innerHTML = label ? `<button class="btn primary" type="button" data-room="leave">${label}</button>` : '';
}

function handle(event) {
  const button = event.target.closest('[data-room]');
  if (!button || button.disabled || !['shop', 'rest', 'event'].includes(game.run?.screen)) return;
  if (button.dataset.room === 'leave') {
    send({ type: 'leave' }, 'tap');
    return;
  }
  sound.play('tap');
  ROOMS[game.run.screen].actions[button.dataset.room]?.(Number(button.dataset.index));
}
stage.addEventListener('click', handle);
document.querySelector('#go').addEventListener('click', handle);

/** 画行商、休整或际遇。fresh 为假时原地更新，滚动位置不变。 */
export function showRoom(act, { fresh = true, events = [] } = {}) {
  send = act;
  const { screen } = game.run;
  if (screen === 'event') {
    showEvent(act, { fresh, events });
    paintFoot(game.run.event.done ? '继续走' : '');
    return;
  }
  page(screen, ROOMS[screen].html(), fresh);
  paintFoot(ROOMS[screen].leave());
}
