// 不打架的节点：行商、休整、际遇。都是一张场景图，加几个能做的选择。
import { ask, esc, sound, toast } from '../../play/shell.js?v=20261229-85';
import { cardHtml } from './card.js?v=20261229-85';
import { icon } from './icons.js?v=20261229-85';
import { eventScene, restScene, shopScene } from './scenes.js?v=20261229-85';
import { game } from './store.js?v=20261229-85';
import { confirmCard, pickCard, relicRow } from './views.js?v=20261229-85';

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

function shopHtml() {
  const { cards, relics, remove } = game.run.shop;
  const goods = cards.map((card, index) => `<div class="ex-good${card.sold ? ' is-sold' : ''}">
    ${cardHtml(card, { tag: 'button', attrs: `data-room="card" data-index="${index}"${card.sold ? ' disabled' : ''}` })}${price(card)}</div>`).join('');
  const rows = relics.map((relic, index) => `<button class="ex-buy${relic.sold ? ' is-sold' : ''}" type="button" data-room="relic" data-index="${index}"
    ${relic.sold ? 'disabled' : ''}>${relicRow(relic, price(relic))}</button>`).join('');
  return `${shopScene(`<span class="ex-purse">${icon('supply')}<b>${game.run.supply}</b></span>`)}
    <div class="ex-goods">${goods}</div>
    <section class="pl-panel"><div class="pl-rows">${rows}
      <button class="ex-buy${remove.sold ? ' is-sold' : ''}" type="button" data-room="remove" ${remove.sold ? 'disabled' : ''}>
        <div class="pl-row ex-relic-row"><i class="ex-relic">${icon('scissors')}</i>
        <span class="ex-row-copy"><b>删一张牌</b><small>牌组越薄，越容易抽到想要的。</small></span>${price(remove)}</div></button>
    </div></section>`;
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
  async remove() {
    const { remove } = game.run.shop;
    if (short(remove)) return;
    const card = await pickCard({ title: '删一张牌', cards: game.run.deck, ok: '删掉', danger: true });
    if (card) send({ type: 'buy_remove', uid: card.uid }, 'flip');
  },
};

/* ---------- 休整 ---------- */

const restHtml = () => {
  const { heal, refine } = game.run.rest;
  const real = Math.min(heal, game.run.max_hp - game.run.hp);
  return `${restScene()}<div class="ex-choices is-pair">
    <button type="button" data-room="heal">${icon('heart')}<b>歇一会儿</b><span class="is-gain">生命 +${real}</span></button>
    <button type="button" data-room="refine" ${refine.length ? '' : 'disabled'}>${icon('hammer')}<b>精修</b><span class="is-gain">一张牌变强</span></button>
  </div>`;
};

const REST = {
  heal: () => send({ type: 'rest' }, 'guard'),
  async refine() {
    const card = await pickCard({ title: '精修一张牌', cards: deckOf(game.run.rest.refine), ok: '精修', refine: true });
    if (card) send({ type: 'refine', uid: card.uid }, 'win');
  },
};

/* ---------- 际遇 ---------- */

/** 得失的颜色：带减号、失去、杂音算失，其余算得。 */
const effect = (text) => `<span class="${/−|-|失去|杂音/.test(text) && !/移除|清除/.test(text) ? 'is-loss' : 'is-gain'}">${esc(text)}</span>`;

function optionHtml({ index, label, effects, odds, locked }) {
  const lines = odds
    ? `<span class="is-odds">${odds.chance}%</span>${odds.win.map(effect).join('')}<span class="is-odds">否则</span>${odds.lose.map(effect).join('')}`
    : effects.map(effect).join('');
  return `<button type="button" data-room="choose" data-index="${index}" ${locked ? 'disabled' : ''}>
    <b>${esc(label)}</b><span class="ex-effects">${locked ? `<span>${esc(locked)}</span>` : lines || '<span>无事发生</span>'}</span></button>`;
}

/** 选完以后实际发生了什么。 */
function outcomeHtml(events) {
  const { deck, relics } = game.run;
  const signed = (label, n) => `${label} ${n > 0 ? '+' : '−'}${Math.abs(n)}`;
  const lines = events.flatMap((item) => {
    if (item.type === 'hp' && item.n) return signed('生命', item.n);
    if (item.type === 'max_hp') return signed('生命上限', item.n);
    if (item.type === 'supply') return signed('补给', item.n);
    if (item.type === 'relic_gain') return relics.find((relic) => relic.id === item.id)?.name || [];
    if (item.type === 'card_gain') return `得到 ${deck.find((card) => card.uid === item.uid)?.name || '一张牌'}`;
    if (item.type === 'card_refine') return `精修 ${deck.find((card) => card.uid === item.uid)?.name || '一张牌'}`;
    return item.type === 'card_remove' ? '移除一张牌' : [];
  });
  return lines.length ? `<div class="ex-effects ex-outcome">${lines.map(effect).join('')}</div>` : '';
}

let outcome = '';

function eventHtml() {
  const { id, name, text, options, done } = game.run.event;
  return `${eventScene(id, esc(name))}
    <p class="ex-story">${esc(done ? done.text : text)}</p>${done ? outcome : ''}
    <div class="ex-choices">${done ? '' : options.map(optionHtml).join('')}</div>`;
}

const PICKS = {
  remove: { title: '移除哪一张', ok: '移除', danger: true },
  refine: { title: '精修哪一张', ok: '精修', refine: true },
  swap: { title: '换掉哪一张', ok: '换掉' },
  copy: { title: '复制哪一张', ok: '复制' },
};
const EVENT = {
  async choose(index) {
    const { pick } = game.run.event.options[index];
    if (!pick) {
      send({ type: 'choose', index }, 'flip');
      return;
    }
    const card = await pickCard({ ...(PICKS[pick.mode] || { title: '选一张牌', ok: '就这张' }), cards: deckOf(pick.uids) });
    if (card) send({ type: 'choose', index, uid: card.uid }, 'flip');
  },
};

const ROOMS = {
  shop: { html: shopHtml, actions: SHOP, leave: () => '离开' },
  rest: { html: restHtml, actions: REST, leave: () => '' },
  event: { html: eventHtml, actions: EVENT, leave: () => (game.run.event.done ? '继续走' : '') },
};

/** 底下那条按钮，没有字就不显示。 */
function paintFoot(label) {
  const foot = document.querySelector('#go');
  foot.hidden = !label;
  foot.innerHTML = label ? `<button class="btn primary" type="button" data-room="leave">${label}</button>` : '';
}

function handle(event) {
  const button = event.target.closest('[data-room]');
  if (!button || button.disabled || !ROOMS[game.run?.screen]) return;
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
  outcome = game.run.screen === 'event' ? outcomeHtml(events) : '';
  const { screen } = game.run;
  page(screen, ROOMS[screen].html(), fresh);
  paintFoot(ROOMS[screen].leave());
}
