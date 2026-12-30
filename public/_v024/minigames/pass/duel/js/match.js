// 一局对弈：接住操作，先在本地把自己这一步演出来，再接着演服务器给的对手那一步，最后按服务器的局面校准。
// 和谁下由 driver 决定：正式对局是 serverDriver，引导里的练习局在 lesson.js。
import { JOBS, jobIcon } from '../../play/icons.js?v=20261230-88';
import { api, ask, esc, onShow, openSheet, pushBack, setBalance, sound, toast } from '../../play/shell.js?v=20261230-88';
import { info, nameOf, store } from './data.js?v=20261230-88';
import { pieceHtml } from './piece.js?v=20261230-88';
import { bindPointer } from './pointer.js?v=20261230-88';
import { applyEvent, playOut } from './rules.js?v=20261230-88';
import { boostPieces, deal, dropPiece, flipWave, shout, sleep } from './table-motion.js?v=20261230-88';
import { paintPrompt, syncTable, tableHtml, warmArt } from './table-view.js?v=20261230-88';

/** 对手至少想这么久，不然看不清自己刚翻了什么。 */
const THINK_MS = 720;
let game = null;

export const inMatch = () => Boolean(game);

export const serverDriver = {
  move: (body) => api('duel/move', body, { retry: true }),
  current: async () => (await api('duel/match', {}, { retry: true })).match,
  forfeit: (id) => api('duel/forfeit', { match_id: id }, { retry: true }),
};

const el = (selector) => game.root.querySelector(selector);

// ---------- 选牌和预览 ----------

function clearAim() {
  if (!game) return;
  game.aimed = null;
  game.root.classList.remove('is-aiming');
  el('.is-ghost')?.remove();
  for (const cell of game.root.querySelectorAll('.is-aimed, .will-flip')) cell.classList.remove('is-aimed', 'will-flip');
}

/** 预览把选中的牌放到 cell：格子里先摆个淡的，会翻的棋子歪一下。 */
function aim(cell) {
  if (game.aimed === cell) return;
  clearAim();
  if (cell === null || game.picked === null) return;
  game.aimed = cell;
  game.root.classList.add('is-aiming');
  const [place, ...rest] = playOut(game.view, 'me', keyOf(game.picked), cell, info);
  const spot = el(`.du-cell[data-cell="${cell}"]`);
  spot.classList.add('is-aimed');
  spot.insertAdjacentHTML('beforeend', pieceHtml(place.key, { side: 'me', edges: place.edges }));
  spot.lastElementChild.classList.add('is-ghost');
  const turned = rest.filter(({ type }) => type === 'flip').flatMap(({ cells }) => cells);
  for (const at of turned) el(`.du-cell[data-cell="${at}"]`).classList.add('will-flip');
}

const keyOf = (slot) => game.view.hand.find((card) => card.slot === slot)?.key;
const hint = () => game.driver.hint?.(game.view) || null;

function paintTurn() {
  const { picked, root } = game;
  const tip = hint();
  for (const slot of root.querySelectorAll('.du-hand.is-mine .du-slot')) {
    const mine = Number(slot.dataset.slot);
    slot.classList.toggle('is-picked', mine === picked);
    slot.classList.toggle('is-hinted', Boolean(tip) && picked === null && mine === tip.slot);
  }
  for (const cell of root.querySelectorAll('.du-cell')) {
    const at = Number(cell.dataset.cell);
    cell.classList.toggle('is-hinted', Boolean(tip) && picked !== null && at === tip.cell);
  }
  root.classList.toggle('is-choosing', picked !== null);
  if (tip) paintPrompt(root, tip.text, 'me');
  else paintPrompt(root, picked === null ? '轮到你了' : `${nameOf(keyOf(picked))} 落在哪`, 'me');
}

function pick(slot) {
  const tip = hint();
  if (tip && tip.slot !== slot) return;
  if (game.picked !== slot) sound.play('tap');
  clearAim();
  game.picked = slot;
  paintTurn();
}

function unpick() {
  clearAim();
  game.picked = null;
  paintTurn();
}

const isFree = (cell) => {
  const tip = hint();
  return !game.view.board[cell] && (!tip || tip.cell === cell);
};

// ---------- 演出 ----------

/** 把一串事件挨个演完。中途退出对局就停下，返回 false。 */
async function perform(events, origin) {
  const mine = game;
  const { root, view } = mine;
  for (const event of events) {
    if (game !== mine) return false;
    applyEvent(view, event);
    if (event.type === 'place') await dropPiece(root, event, origin);
    else if (event.type === 'boost') await boostPieces(root, event, view);
    else if (event.type === 'flip') await flipWave(root, event, view);
  }
  return game === mine;
}

/** 网络没通时停在这里等玩家点重试，用同样的内容重发，服务器不会多走一步。 */
async function reach(send) {
  const mine = game;
  for (;;) {
    try {
      return await send();
    } catch (error) {
      if (game !== mine) return null;
      const again = error.status === 0 || error.status === 429 || error.status >= 500;
      if (!again) throw error;
      paintPrompt(mine.root, error.message, 'wait', '<button class="btn small primary" type="button" data-do="retry">重试</button>');
      await new Promise((resolve) => {
        mine.retry = resolve;
      });
      if (game !== mine) return null;
      paintPrompt(mine.root, '正在连上', 'wait');
    }
  }
}

/** 局面和服务器对不上时整个重取。 */
async function resync(message) {
  const mine = game;
  if (message) toast(message, 'bad');
  const view = await reach(() => mine.driver.current()).catch(() => null);
  if (game !== mine) return;
  if (!view || view.id !== mine.view.id) {
    closeMatch();
    return;
  }
  mine.view = view;
  mine.busy = false;
  mine.picked = null;
  clearAim();
  syncTable(mine.root, view);
  if (view.result) finish(view.result);
  else paintTurn();
}

async function place(cell, origin) {
  const mine = game;
  const { view, picked: slot, driver } = mine;
  const key = keyOf(slot);
  mine.busy = true;
  mine.picked = null;
  clearAim();
  mine.root.classList.remove('is-choosing');
  paintPrompt(mine.root, '', 'me');
  for (const node of mine.root.querySelectorAll('.is-picked, .is-hinted')) node.classList.remove('is-picked', 'is-hinted');

  const body = { match_id: view.id, turn: view.turn, hand: slot, cell };
  const events = playOut(view, 'me', key, cell, info);
  events[0].slot = slot;
  const sent = driver.move(body);
  sent.catch(() => undefined);
  if (!await perform(events, origin)) return;
  if (view.turn < 9) paintPrompt(mine.root, '对方在想', 'foe');

  try {
    let first = sent;
    const [answer] = await Promise.all([
      reach(() => {
        const request = first || driver.move(body);
        first = null;
        return request;
      }),
      sleep(view.turn < 9 ? THINK_MS : 260),
    ]);
    if (!answer || game !== mine) return;
    if (view.turn < 9) paintPrompt(mine.root, '对方在想', 'foe');
    const reply = answer.events.findIndex((event) => event.side === 'foe' || event.type === 'end');
    if (reply >= 0 && !await perform(answer.events.slice(reply))) return;
    mine.view = answer.match;
    mine.balance = answer.balance;
    syncTable(mine.root, answer.match);
    if (answer.match.result) {
      await sleep(520);
      if (game === mine) finish(answer.match.result);
      return;
    }
    mine.busy = false;
    paintTurn();
  } catch (error) {
    if (error.status === undefined) console.error(error);
    if (game === mine) await resync(error.status === 401 ? '' : error.message || '出了点问题，稍后再试。');
  }
}

// ---------- 开始和结束 ----------

function finish(result) {
  const { view, done, balance } = game;
  if (Number.isFinite(balance)) setBalance(balance);
  paintPrompt(game.root, result.outcome === 'win' ? '你赢了' : '你输了', result.outcome === 'win' ? 'me' : 'foe');
  game.busy = true;
  done(view, closeMatch);
}

/** 本局规约的说明；有地形时把用到的职业也列出来。 */
export function showRules(rules, terrain) {
  const rows = rules.map((code) => {
    const { name, text } = store.table.rules[code];
    return `<div class="du-rule"><i class="pl-tag is-coat">${name}</i><p>${esc(text)}</p></div>`;
  }).join('');
  const jobs = [...new Set(terrain.filter(Boolean))].map((job) => `<span>${jobIcon(job)}${JOBS[job]}</span>`).join('');
  openSheet({
    title: '本局规约',
    body: `${rows}${jobs ? `<div class="du-jobs">${jobs}</div>` : ''}<div class="du-rule"><i class="pl-tag">同分</i><p>${esc(store.table.tie)}</p></div>`,
  });
}

async function forfeit() {
  const mine = game;
  if (mine.busy) return;
  const sure = await ask({ title: '认输吗', text: '这一局会算输。', ok: '认输', cancel: '接着下', danger: true });
  if (!sure || game !== mine || mine.busy) return;
  mine.busy = true;
  try {
    const answer = await reach(() => mine.driver.forfeit(mine.view.id));
    if (!answer || game !== mine) return;
    mine.view = answer.match;
    mine.balance = answer.balance;
    finish(answer.match.result);
  } catch (error) {
    if (game === mine) await resync(error.message);
  }
}

const ACTIONS = {
  leave: () => closeMatch(),
  skip: () => closeMatch(),
  rules: () => showRules(game.view.rules, game.view.terrain),
  forfeit,
  retry() {
    game.retry?.();
    game.retry = null;
  },
};

export function closeMatch() {
  if (!game) return;
  const { root, release, unbind, onClose, retry } = game;
  game = null;
  release();
  unbind();
  retry?.();
  root.remove();
  document.body.classList.remove('is-playing');
  onClose();
}

/**
 * 进入对局。opening 是 { match, events }，接着下时 events 为空。
 * done(局面, 关掉对局) 在下完后调用；onClose() 在对局画面收起后调用。
 */
export async function openMatch(opening, { driver = serverDriver, practice = false, done, onClose, resumed = false }) {
  if (game) closeMatch();
  const { match, events } = opening;
  // 对手先手时，局面里已经有它的第一步，先退回去再演出来
  const first = events.find((event) => event.type === 'place');
  const view = structuredClone(match);
  if (first) {
    view.board[first.cell] = null;
    view.turn -= 1;
    // 双方各盖两张，剩下的不到两张说明打出来的这张原来是盖着的
    const veiled = view.rules.includes('hidden') && view.foe_hand.filter((card) => card.covered).length < 2;
    view.foe_hand.push(veiled ? { slot: first.slot, covered: true } : { slot: first.slot, key: first.key, covered: false });
    view.foe_hand.sort((one, other) => one.slot - other.slot);
  }

  const root = document.createElement('section');
  root.className = 'du-match';
  root.setAttribute('aria-label', '对局');
  root.innerHTML = tableHtml(view, { practice });
  document.body.append(root);
  document.body.classList.add('is-playing');
  const mine = { root, view, driver, done, onClose, picked: null, aimed: null, busy: true, release: pushBack(() => closeMatch()) };
  game = mine;
  warmArt(match);
  mine.unbind = bindPointer({
    root,
    ready: () => game === mine && !mine.busy,
    picked: () => mine.picked,
    pick,
    drop: unpick,
    aim,
    isFree,
    place,
    keyOf,
    slots: () => mine.view.hand.map(({ slot }) => slot),
  });
  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-do]');
    if (button && game === mine) ACTIONS[button.dataset.do]?.(button);
  });
  syncTable(root, view);

  if (match.result) {
    finish(match.result);
    return;
  }
  if (!resumed) {
    paintPrompt(root, match.first === 'me' ? '你先手' : '对方先手', match.first);
    deal(root);
    await sleep(380);
    if (game !== mine) return;
    if (!practice) await shout(root, match.first === 'me' ? '你先手' : '对方先手', match.first, 620);
  }
  if (first) {
    await sleep(THINK_MS / 2);
    if (game !== mine || !await perform(events)) return;
    mine.view = match;
    syncTable(root, match);
  }
  if (game !== mine) return;
  mine.busy = false;
  paintTurn();
}

/** 切走再回来：换过设备或者别处走过了，就按服务器的局面重画。 */
onShow(async () => {
  const mine = game;
  if (!mine || mine.busy || mine.driver !== serverDriver) return;
  const view = await serverDriver.current().catch(() => null);
  if (!view || game !== mine || mine.busy) return;
  if (view.id !== mine.view.id || view.turn !== mine.view.turn || view.result) await resync('');
});

