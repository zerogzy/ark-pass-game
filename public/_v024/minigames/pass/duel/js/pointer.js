// 对局的操作：点牌再点格子、直接拖、鼠标悬停和手指按住时预览、键盘。只判断玩家想做什么，能不能做、做了什么由 match.js 决定。
import { pieceHtml } from './piece.js?v=20261230-88';

/** 手指移动超过这么多像素才算拖，不然算点。 */
const DRAG_FROM = 8;
/** 手指拖着时牌抬高一点，不被手指挡住。 */
const LIFT = 46;

const slotOf = (node) => node?.closest('.du-hand.is-mine .du-piece')?.parentElement.dataset.slot;
const cellOf = (node) => node?.closest('.du-cell')?.dataset.cell;

/**
 * table 要提供：root、ready()、picked()、pick(slot)、drop()、aim(cell 或 null)、isFree(cell)、place(cell, 起点)、keyOf(slot)、slots()。
 * 返回取消函数。
 */
export function bindPointer(table) {
  const { root } = table;
  let press = null;
  let ghost = null;

  function lift(event) {
    const { width } = press.rect;
    ghost = document.createElement('div');
    ghost.className = 'du-ghost';
    ghost.style.width = `${width}px`;
    ghost.innerHTML = pieceHtml(table.keyOf(press.slot), { side: 'me' });
    root.append(ghost);
    press.home.classList.add('is-away');
    follow(event);
  }

  function follow({ clientX, clientY, pointerType }) {
    const { width, height } = press.rect;
    press.x = clientX;
    press.y = clientY - (pointerType === 'touch' ? LIFT : 0);
    ghost.style.transform = `translate(${press.x - width / 2}px, ${press.y - height / 2}px) scale(1.12)`;
  }

  /** 指着哪一格：空格才算。 */
  function target(x, y) {
    const cell = cellOf(document.elementFromPoint(x, y));
    return cell !== undefined && table.isFree(Number(cell)) ? Number(cell) : null;
  }

  function letGo() {
    ghost?.remove();
    ghost = null;
    press?.home?.classList.remove('is-away');
    press = null;
  }

  function onDown(event) {
    if (event.button > 0 || press || !table.ready()) return;
    const slot = slotOf(event.target);
    const cell = cellOf(event.target);
    if (slot !== undefined) {
      const home = event.target.closest('.du-slot');
      press = {
        slot: Number(slot), home, id: event.pointerId, startX: event.clientX, startY: event.clientY,
        again: table.picked() === Number(slot), rect: home.firstElementChild.getBoundingClientRect(),
      };
      table.pick(Number(slot));
    } else if (cell !== undefined && table.picked() !== null && table.isFree(Number(cell))) {
      press = { cell: Number(cell), id: event.pointerId };
      table.aim(Number(cell));
    } else return;
    // 触屏默认会把后面的移动都算给按下的那个元素，松开才好知道停在哪
    event.target.releasePointerCapture?.(event.pointerId);
  }

  function onMove(event) {
    if (!press) {
      if (event.pointerType === 'mouse' && table.ready() && table.picked() !== null) table.aim(target(event.clientX, event.clientY));
      return;
    }
    if (event.pointerId !== press.id) return;
    if (press.home) {
      if (!ghost && Math.hypot(event.clientX - press.startX, event.clientY - press.startY) < DRAG_FROM) return;
      if (!ghost) lift(event);
      follow(event);
      table.aim(target(press.x, press.y));
    } else table.aim(target(event.clientX, event.clientY));
  }

  function onUp(event) {
    if (!press || event.pointerId !== press.id) return;
    const { home, again } = press;
    const dragged = Boolean(ghost);
    const cell = home ? (dragged ? target(press.x, press.y) : null) : target(event.clientX, event.clientY);
    // 拖到格子上时牌已经吸进去了，从格子上直接按下
    const origin = dragged && cell !== null ? root.querySelector(`.du-cell[data-cell="${cell}"]`).getBoundingClientRect() : null;
    letGo();
    if (cell !== null) table.place(cell, origin);
    else if (home && again && !dragged) table.drop();
    else table.aim(null);
  }

  function onCancel() {
    if (!press) return;
    letGo();
    table.aim(null);
  }

  /** 读屏软件和键盘的回车只会发 click，没有指针事件。 */
  function onClick(event) {
    if (event.detail !== 0 || !table.ready()) return;
    const slot = slotOf(event.target);
    const cell = cellOf(event.target);
    if (slot !== undefined) table.pick(Number(slot));
    else if (cell !== undefined && table.picked() !== null && table.isFree(Number(cell))) table.place(Number(cell));
  }

  const ARROWS = { ArrowUp: -3, ArrowDown: 3, ArrowLeft: -1, ArrowRight: 1 };
  let cursor = null;

  function onKey(event) {
    if (!table.ready() || document.querySelector('.pl-scrim') || event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^[1-5]$/.test(event.key)) {
      const slot = table.slots()[Number(event.key) - 1];
      if (slot === undefined) return;
      table.pick(slot);
      if (cursor !== null && table.isFree(cursor)) table.aim(cursor);
    } else if (event.key in ARROWS && table.picked() !== null) {
      event.preventDefault();
      cursor = step(cursor, ARROWS[event.key]);
      table.aim(cursor);
    } else if (event.key === 'Enter' && !event.target.closest?.('[data-do]') && cursor !== null && table.picked() !== null && table.isFree(cursor)) {
      event.preventDefault();
      table.place(cursor);
    }
  }

  /** 光标往一个方向走，跳过有棋子的格子；那边没有空格就到最近的空格。 */
  function step(from, by) {
    const free = [...Array(9).keys()].filter(table.isFree);
    if (from === null) return free.includes(4) ? 4 : free[0];
    for (let at = from + by; at >= 0 && at < 9; at += by) {
      if (Math.abs(by) === 1 && Math.floor(at / 3) !== Math.floor(from / 3)) break;
      if (table.isFree(at)) return at;
    }
    const ahead = free.filter((at) => (by > 0 ? at > from : at < from));
    if (ahead.length) return by > 0 ? ahead[0] : ahead.at(-1);
    return table.isFree(from) ? from : free[0];
  }

  root.addEventListener('pointerdown', onDown);
  root.addEventListener('click', onClick);
  const away = [['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onCancel], ['keydown', onKey]];
  for (const [type, run] of away) window.addEventListener(type, run);
  return () => {
    letGo();
    for (const [type, run] of away) window.removeEventListener(type, run);
  };
}
