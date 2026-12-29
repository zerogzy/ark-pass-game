// 对局里的动画：发牌、落子、翻面、大字提示、比分拉锯。都只动 transform 和 opacity，减少动态效果时直接到位。
import { isStill, sound } from '../../play/shell.js?v=20261230-86';
import { dressPiece, pieceHtml } from './piece.js?v=20261230-86';
import { paintScore } from './table-view.js?v=20261230-86';

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const OUT = 'cubic-bezier(.2, .8, .3, 1)';

/** 播一段动画，等它播完；元素中途被拿掉也不会卡住。 */
function move(node, frames, options) {
  if (isStill() || !node?.isConnected) return Promise.resolve();
  return node.animate(frames, { easing: OUT, ...options }).finished.catch(() => undefined);
}

/** 从 from 那个位置和大小移到 node 现在的地方，要用的变换。 */
function between(from, node) {
  const to = node.getBoundingClientRect();
  return {
    x: from.left + from.width / 2 - (to.left + to.width / 2),
    y: from.top + from.height / 2 - (to.top + to.height / 2),
    scale: from.width / to.width,
  };
}

/** 开局发牌：双方的牌各从自己那边滑进来。 */
export function deal(root) {
  const slots = (side) => [...root.querySelectorAll(`.du-hand.${side} .du-piece`)];
  for (const [side, shift] of [['is-foe', -60], ['is-mine', 80]]) {
    slots(side).forEach((node, at) => move(node, [{ transform: `translateY(${shift}px) rotate(${(at - 2) * 4}deg)`, opacity: 0 }, {}], {
      duration: 420, delay: 60 + at * 60, fill: 'backwards',
    }));
  }
  sound.play('draw');
}

/** 棋盘中间的大字：先手、同数、加算、连锁。side 决定颜色。 */
export async function shout(root, text, side, hold = 420) {
  const node = root.querySelector('.du-shout');
  node.innerHTML = `<b>${text}</b>`;
  node.dataset.side = side;
  node.classList.add('is-on');
  await move(node.firstElementChild, [
    { transform: 'translateX(-18%) skewX(-8deg) scale(1.25)', opacity: 0 },
    { transform: 'translateX(0) skewX(-8deg) scale(1)', opacity: 1 },
  ], { duration: 200 });
  await sleep(hold);
  move(node.firstElementChild, [{ opacity: 1 }, { opacity: 0, transform: 'translateX(12%) skewX(-8deg)' }], { duration: 160, fill: 'forwards' })
    .then(() => {
      if (node.textContent === text) node.classList.remove('is-on');
    });
}

/** 落子：从手牌（或者手指松开的地方）飞到格子上，压下去，棋盘跟着一沉。 */
export async function dropPiece(root, { side, slot, cell, key, edges }, origin) {
  const home = root.querySelector(`.du-hand.${side === 'me' ? 'is-mine' : 'is-foe'} .du-slot[data-slot="${slot}"]`);
  const from = origin || (home.firstElementChild || home).getBoundingClientRect();
  const spot = root.querySelector(`.du-cell[data-cell="${cell}"]`);
  home.replaceChildren();
  spot.querySelector('.is-ghost')?.remove();
  spot.insertAdjacentHTML('beforeend', pieceHtml(key, { side, edges }));
  const piece = spot.lastElementChild;
  const { x, y, scale } = between(from, piece);
  const dragged = Boolean(origin);

  spot.classList.add('is-landing');
  await move(piece, [
    { transform: `translate(${x}px, ${y}px) scale(${scale})`, easing: 'cubic-bezier(.3, .7, .3, 1)' },
    { transform: 'translate(0, -10px) scale(1.12)', offset: dragged ? 0.4 : 0.66, easing: 'cubic-bezier(.6, 0, .9, .4)' },
    { transform: 'none' },
  ], { duration: dragged ? 220 : 340 });
  sound.play('place');
  spot.classList.remove('is-landing');

  const ring = document.createElement('i');
  ring.className = 'du-ring';
  ring.dataset.side = side;
  spot.append(ring);
  move(ring, [{ transform: 'scale(.9)', opacity: 0.9 }, { transform: 'scale(1.3)', opacity: 0 }], { duration: 380 }).then(() => ring.remove());
  move(root.querySelector('.du-board'), [{ transform: 'none' }, { transform: 'translateY(4px)' }, { transform: 'none' }], { duration: 190, easing: 'ease-out' });
}

/** 从 from 那一格往 to 翻，翻的方向跟着走。 */
function axisOf(from, to) {
  if (to === from + 1) return ['rotateY', 1];
  if (to === from - 1) return ['rotateY', -1];
  return ['rotateX', to > from ? -1 : 1];
}

async function flipOne(root, cell, from, piece) {
  const node = root.querySelector(`.du-cell[data-cell="${cell}"] .du-piece:not(.is-ghost)`);
  const [axis, sign] = axisOf(from, cell);
  const spot = node.parentElement;
  spot.classList.add('is-landing');
  await move(node, [
    { transform: 'perspective(700px) none' },
    { transform: `perspective(700px) scale(1.14) ${axis}(${sign * 90}deg)` },
  ], { duration: 150, easing: 'ease-in' });
  dressPiece(node, piece);
  await move(node, [
    { transform: `perspective(700px) scale(1.14) ${axis}(${sign * -90}deg)` },
    { transform: 'perspective(700px) none' },
  ], { duration: 210, easing: 'cubic-bezier(.2, .8, .3, 1.2)' });
  spot.classList.remove('is-landing');
}

const WORDS = { same: '同数', plus: '加算', chain: '连锁' };

/** 一批翻面。同数、加算、连锁先喊一声；几枚一起翻时错开一点。 */
export async function flipWave(root, event, view) {
  if (WORDS[event.reason]) await shout(root, WORDS[event.reason], event.side, event.reason === 'chain' ? 160 : 380);
  paintTug(root, view);
  await Promise.all(event.cells.map(async (cell, at) => {
    await sleep(isStill() ? 0 : at * 95);
    sound.play('flip');
    await flipOne(root, cell, event.from, view.board[cell]);
  }));
}

/** 比分条拉过去，数字弹一下；同分归谁换了手，标记也弹一下。 */
export function paintTug(root, view) {
  const mark = root.querySelector('.du-tie');
  const moved = mark.dataset.side !== view.tie;
  paintScore(root, view);
  for (const node of root.querySelectorAll('.du-count')) {
    move(node, [{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 300 });
  }
  if (moved) {
    const shift = view.tie === 'me' ? 26 : -26;
    move(mark, [{ transform: `translateX(calc(-50% + ${shift}px)) scale(1.3)` }, { transform: 'translateX(-50%) scale(1)' }], { duration: 420 });
  }
}

/** 共鸣改了别的棋子的点数：数字换掉，跳一下。 */
export async function boostPieces(root, event, view) {
  for (const { cell } of event.cells) {
    const node = root.querySelector(`.du-cell[data-cell="${cell}"] .du-piece:not(.is-ghost)`);
    dressPiece(node, view.board[cell]);
    for (const mark of node.querySelectorAll('.du-edge')) move(mark, [{ scale: 1 }, { scale: 1.5 }, { scale: 1 }], { duration: 320 });
  }
  await sleep(isStill() ? 0 : 200);
}
