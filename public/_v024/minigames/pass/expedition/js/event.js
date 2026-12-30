// 问号房间：左边是在场的人，右边是话、棋盘和选项。棋盘怎么画在 boards.js，刚才那一步的动静在 event-fx.js。
import { esc, sound } from '../../play/shell.js?v=20261230-87';
import { figure } from './art.js?v=20261230-87';
import { BOARDS } from './boards.js?v=20261230-87';
import { playRoom, haulOf } from './event-fx.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { idTone } from './ops.js?v=20261230-87';
import { game } from './store.js?v=20261230-87';
import { faceTile } from './tiles.js?v=20261230-87';
import { pickCards, pickThing } from './views.js?v=20261230-87';

const stage = document.querySelector('#stage');
let send = () => undefined;
/** 密码拨到一半的几位，试出去或换了房间就清掉。 */
let dial = [];
/** 翻错的牌要先亮一下再盖上，得记着上一步棋盘的样子。 */
let before = null;

const room = () => game.run.event;
const optionOf = (id) => room().options.find((option) => option.id === id);

/* ---------- 画面 ---------- */

/** 没有人在场的房间，用一个大图标撑住画面。 */
const MARKS = { fight: 'elite', chest: 'chest', auction: 'supply', barter: 'shop', mimic: 'chest', path: 'route' };

function sceneHtml({ who, name, kind }) {
  const cast = who
    ? `<img src="${figure(`${who}:1`)}" alt="" draggable="false">`
    : `<span class="ex-scene-mark">${icon(MARKS[kind] || 'event')}</span>`;
  return `<div class="ex-scene is-half" style="--tone:${idTone(who || name)}"><div class="ex-scene-cast">${cast}</div><h1>${esc(name)}</h1></div>`;
}

/** 得失的颜色：带减号、失去、杂音算失，其余算得。 */
const effect = (text) => (
  `<span class="${/−|-|失去|杂音/.test(text) && !/移除|清除/.test(text) ? 'is-loss' : 'is-gain'}">${esc(text)}</span>`);

function optionHtml({ id, label, effects, hint, locked }) {
  const more = locked ? `<span>${esc(locked)}</span>` : effects.map(effect).join('') + (hint ? `<small>${esc(hint)}</small>` : '');
  return `<button type="button" data-choose="${id}" ${locked ? 'disabled' : ''}><b>${esc(label)}</b>${more ? `<span class="ex-effects">${more}</span>` : ''}</button>`;
}

/** 棋盘上已经能点的选项，下面不再出按钮。 */
const onBoard = (html, id) => html.includes(`data-opt="${id}"`) || html.includes(`data-claims="${id}"`);

function pageHtml(event, haul) {
  const { kind, text, log, board, options, done } = event;
  const boardHtml = board && BOARDS[kind] ? BOARDS[kind](board, options, dial) : '';
  const rest = options.filter(({ id }) => !onBoard(boardHtml, id));
  const got = haul.length ? `<div class="ex-haul">${haul.map((face) => faceTile(face)).join('')}</div>` : '';
  return `${sceneHtml(event)}<div class="ex-talk" aria-live="polite"><p>${esc(log.at(-1) || text)}</p>${got}</div>
    <div class="ex-board is-${kind}">${boardHtml}</div>
    ${done ? '' : `<div class="ex-opts${rest.length > 2 ? ' is-many' : ''}">${rest.map(optionHtml).join('')}</div>`}`;
}

/* ---------- 点击 ---------- */

/** 要拿收藏品或芯片去换的，格子不在棋盘上，另外弹一层选。 */
function stockOf(id) {
  const trader = room().board?.traders?.[Number(id.replace('trade', ''))];
  return trader && /芯片/.test(trader.wants) ? { type: 'chip', list: game.run.chips } : { type: 'relic', list: game.run.relics };
}

async function choose(id, slot) {
  const option = optionOf(id);
  if (!option || option.locked) return;
  const action = { type: 'choose', id };
  if (slot !== undefined) action.index = slot;
  else if (option.slots) {
    const { type, list } = stockOf(id);
    action.index = await pickThing(option.label, option.slots.map((index) => ({ index, face: { type, ...list[index] } })));
    if (action.index === null) return;
  }
  if (option.pick) {
    const { uids, text, min, max } = option.pick;
    const cards = await pickCards({ title: text || option.label, cards: game.run.deck.filter((card) => uids.includes(card.uid)), min, max });
    if (!cards) return;
    action.uids = cards.map((card) => card.uid);
  }
  before = room().board;
  dial = [];
  send(action, 'flip');
}

/** 拨号盘：拨满三位才能试，格子的编号就是这三位数。 */
function turnDial({ dial: symbol, undo }) {
  sound.play('tap');
  if (undo !== undefined) dial = dial.filter((_, index) => index !== Number(undo));
  else if (dial.length < room().board.length) dial = [...dial, Number(symbol)];
  if (dial.length === room().board.length) {
    const index = dial.reduce((sum, digit) => sum * 5 + digit, 0);
    if (optionOf('guess')?.slots?.includes(index)) {
      choose('guess', index);
      return;
    }
    dial = [];
  }
  stage.querySelector('.ex-board').innerHTML = BOARDS.vault(room().board, room().options, dial);
}

stage.addEventListener('click', (event) => {
  if (!stage.classList.contains('ex-event')) return;
  const node = event.target.closest('[data-opt], [data-choose], [data-dial], [data-undo]');
  if (!node || node.disabled) return;
  if (node.dataset.dial !== undefined || node.dataset.undo !== undefined) turnDial(node.dataset);
  else if (node.dataset.opt) choose(node.dataset.opt, Number(node.dataset.slot));
  else choose(node.dataset.choose);
});

/** 画房间。events 是刚才那一步发生的事，画完以后在棋盘上放一遍。 */
export function showEvent(act, { fresh, events }) {
  send = act;
  if (fresh) {
    before = null;
    dial = [];
  }
  const { scrollTop } = stage;
  stage.className = `pl-stage ex-room ex-event${fresh ? ' is-fresh' : ''}`;
  stage.innerHTML = pageHtml(room(), haulOf(events, game.run));
  stage.classList.toggle('is-plain', !stage.querySelector('.ex-board').childElementCount);
  stage.scrollTop = fresh ? 0 : scrollTop;
  playRoom(stage.querySelector('.ex-board'), events, before);
}
