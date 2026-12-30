// 问号房间：铺满的场景里站着在场的人，中间是棋盘，旁边是话和选项。棋盘怎么画在 boards.js，刚才那一步的动静在 event-fx.js。
import { esc, isStill, sound, toast } from '../../play/shell.js?v=20261230-89';
import { boardOf, isShow } from './boards.js?v=20261230-89';
import { playRoom, haulOf } from './event-fx.js?v=20261230-89';
import { clearMinis, showMinis, showPet } from './minis.js?v=20261230-89';
import { playMoment } from './moments.js?v=20261230-89';
import { idTone } from './ops.js?v=20261230-89';
import { setHtml } from './scenes.js?v=20261230-89';
import { game } from './store.js?v=20261230-89';
import { taleOf } from './tales.js?v=20261230-89';
import { spotIn } from './tales-kit.js?v=20261230-89';
import { faceTile } from './tiles.js?v=20261230-89';
import { pickCards, pickThing } from './views.js?v=20261230-89';

const stage = document.querySelector('#stage');
let send = () => undefined;
/** 密码拨到一半的几位，试出去或换了房间就清掉。 */
let dial = [];
/** 翻错的牌要先亮一下再盖上，得记着上一步棋盘的样子。 */
let before = null;

/** 在场景里直接点中的牌；sent 是交出去的那几张和它们原来的位置，演的时候要用。 */
let marks = [];
let sent = { cards: [], spots: [], choice: null };

const room = () => game.run.event;
const optionOf = (id) => room().options.find((option) => option.id === id);

/* ---------- 画面 ---------- */

/** 主体摆中间、话和选项靠右的几种；其余的棋盘宽，话在上、选项在下。主体铺满画面的见 boards.js 的 isShow。 */
const SIDE = ['seek', 'field', 'wires'];
const layoutOf = (event) => (isShow(event) && 'show') || (SIDE.includes(event.kind) ? 'side' : 'wide');

const sceneHtml = ({ id, who, name, kind }) => setHtml({ id: kind === 'chest' ? 'chest' : id, who, tone: idTone(who || name), title: name });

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
  const { kind, text, log, options, done } = event;
  const tale = taleOf(event.id);
  const boardHtml = tale ? tale.board(event, game.run) : boardOf(event, dial);
  const rest = options.filter(({ id }) => !onBoard(boardHtml, id));
  // 有东西到手、房间又没另外说话时，开场白已经看过，不再占地方。
  const words = log.at(-1) || (haul.length ? '' : text);
  const got = haul.length ? `<div class="ex-haul">${haul.map((face) => faceTile(face)).join('')}</div>` : '';
  return `${sceneHtml(event)}<div class="ex-talk" aria-live="polite">${words ? `<p>${esc(words)}</p>` : ''}${got}</div>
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
  sent = { cards: [], spots: [], choice: action };
  if (option.pick && taleOf(room().id)) {
    if (marks.length < option.pick.min) {
      toast('先点几张牌');
      return;
    }
    action.uids = marks;
    sent.cards = marks.map((uid) => game.run.deck.find((card) => card.uid === uid));
    sent.spots = marks.map((uid) => spotIn(stage.querySelector('.ex-board'), stage.querySelector(`[data-mark="${uid}"]`)));
  } else if (option.pick) {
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
  stage.querySelector('.ex-board').innerHTML = boardOf(room(), dial);
}

/** 点一张牌选上，再点一次放下；选满了就顶掉最早的那张。 */
function mark(node) {
  const { id, label, pick } = room().options.find((option) => option.pick);
  const uid = Number(node.dataset.mark);
  marks = marks.includes(uid) ? marks.filter((other) => other !== uid) : [...marks.slice(marks.length >= pick.max ? 1 : 0), uid];
  sound.play('flip');
  for (const card of stage.querySelectorAll('[data-mark]')) card.classList.toggle('is-marked', marks.includes(Number(card.dataset.mark)));
  stage.querySelector(`[data-choose="${id}"] b`).textContent = marks.length ? `${label} ${marks.length} 张` : label;
  taleOf(room().id).marked?.(stage.querySelector('.ex-board'), marks.map((one) => game.run.deck.find((card) => card.uid === one)));
}

/** 剧情自己演刚才那一步，演完再亮结果。 */
function playTale(tale, events, haul) {
  const context = { stage, box: stage.querySelector('.ex-board'), events, before, board: room().board, sent: sent.cards, spots: sent.spots, choice: sent.choice };
  tale.after?.(context);
  const ms = events.length ? tale.play(context) : 0;
  sent = { cards: [], spots: [], choice: null };
  setTimeout(() => playMoment(stage, events, haul, room()), isStill() ? 0 : ms);
}

stage.addEventListener('click', (event) => {
  if (!stage.classList.contains('ex-event')) return;
  const card = event.target.closest('[data-mark]');
  if (card) {
    mark(card);
    return;
  }
  const node = event.target.closest('[data-opt], [data-choose], [data-dial], [data-undo]');
  if (!node || node.disabled) return;
  if (node.dataset.dial !== undefined || node.dataset.undo !== undefined) turnDial(node.dataset);
  else if (node.dataset.opt) choose(node.dataset.opt, Number(node.dataset.slot));
  else choose(node.dataset.choose);
});

/** 没有人在场的房间，自己的队伍站过来。 */
function showCrowd() {
  const crowd = document.createElement('div');
  crowd.className = 'ex-crowd';
  stage.querySelector('.ex-set').append(crowd);
  showMinis(crowd, game.run.squad);
}

/** 画房间。events 是刚才那一步发生的事，画完以后在棋盘上放一遍。 */
export function showEvent(act, { fresh, events }) {
  send = act;
  if (fresh) {
    before = null;
    dial = [];
  }
  marks = [];
  const { scrollTop } = stage;
  stage.className = `pl-stage ex-room ex-event${fresh ? ' is-fresh' : ''}`;
  const haul = haulOf(events, game.run);
  clearMinis();
  stage.innerHTML = pageHtml(room(), haul);
  const { id, kind } = room();
  const tale = taleOf(id);
  const bare = !stage.querySelector('.ex-board').childElementCount;
  stage.classList.add(tale ? 'is-tale' : (bare && 'is-plain') || `is-${layoutOf(room())}`, `at-${kind}`, `in-${id}`);
  const pet = stage.querySelector('[data-pet]');
  const mirror = stage.querySelector('[data-crowd]');
  if (pet) showPet(pet, room().did?.id);
  else if (mirror) showMinis(mirror, game.run.squad);
  else if (!room().who) showCrowd();
  stage.scrollTop = fresh ? 0 : scrollTop;
  if (tale) {
    playTale(tale, events, haul);
    return;
  }
  playRoom(stage.querySelector('.ex-board'), events, before, room());
  playMoment(stage, events, haul, room());
}
