// 战斗里的动画零件：跳数字、击中、飞牌、横幅。只动位移、缩放和透明度；玩家要求减少动态时都直接略过。
import { esc, isStill } from '../../play/shell.js?v=20261230-87';
import { boxOf, field, onField } from './field.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { pace } from './store.js?v=20261230-87';

const EASE = 'cubic-bezier(.2, .8, .3, 1)';
/** 快放时时间减半。 */
export const span = (ms) => (pace.fast ? ms * 0.5 : ms);

/** 播一段动画，播完再执行 then；减少动态时直接执行。 */
export function move(el, frames, ms, { easing = EASE, then, fill = 'none', delay = 0 } = {}) {
  if (isStill() || !el.isConnected) {
    then?.();
    return null;
  }
  const animation = el.animate(frames, { duration: span(ms), easing, fill, delay: span(delay) });
  if (then) animation.finished.then(then, then);
  return animation;
}

/** 元素在场地里的中心和大小。 */
export const centerOf = (el) => {
  const { x, y, width, height } = boxOf(el);
  return { x, y, width, height };
};

let spots = new WeakMap();
/** 牌堆、按钮在一场战斗里基本不动，位置量一次就记住：动画里边改边量，慢手机会卡。 */
export function spotOf(el) {
  if (!spots.has(el)) spots.set(el, centerOf(el));
  return { ...spots.get(el) };
}
/** 画面校准过或者窗口变了，位置要重新量。 */
export const forgetSpots = () => {
  spots = new WeakMap();
};
onField(forgetSpots);

let layer = null;
/** 特效都画在这一层，盖在战斗画面上，不挡点击。 */
export const useLayer = (el) => {
  layer = el;
};

function spawn(cls, html, { x, y }) {
  const el = document.createElement('div');
  el.className = cls;
  el.innerHTML = html;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  layer.append(el);
  return el;
}
const later = (el, ms) => setTimeout(() => el.remove(), span(ms));

let drift = 0;
/** 跳出一个数字。kind 决定颜色和图标：hit、block、heal、burn、lose、word。 */
export function pop(at, text, kind = 'hit') {
  drift = (drift + 1) % 3;
  const el = spawn(`ex-pop is-${kind}`, `${['block', 'burn', 'heal'].includes(kind) ? icon(kind) : ''}<b>${esc(text)}</b>`, {
    x: at.x + (drift - 1) * 18 * field.unit, y: at.y,
  });
  move(el, [
    { transform: 'translate(-50%, -30%) scale(1.7)', opacity: 0 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.18 },
    { transform: 'translate(-50%, -80%) scale(1)', opacity: 1, offset: 0.68 },
    { transform: 'translate(-50%, -140%) scale(.9)', opacity: 0 },
  ], 820);
  later(el, 820);
}

/** 击中的爆点：一块实心的星形加一道宽斜条。 */
export function burst(at, kind = 'hit') {
  if (isStill()) return;
  const el = spawn(`ex-burst is-${kind}`, '<i></i><i></i>', at);
  const [star, bar] = el.children;
  const turn = Math.random() * 60 - 30;
  move(star, [
    { transform: `rotate(${turn}deg) scale(.2)`, opacity: 1 },
    { transform: `rotate(${turn + 14}deg) scale(1.1)`, opacity: 1, offset: 0.5 },
    { transform: `rotate(${turn + 20}deg) scale(1.3)`, opacity: 0 },
  ], 260);
  move(bar, [
    { transform: 'rotate(-38deg) scaleX(0)', opacity: 1 },
    { transform: 'rotate(-38deg) scaleX(1)', opacity: 1, offset: 0.45 },
    { transform: 'rotate(-38deg) scaleX(1.1) scaleY(.1)', opacity: 0 },
  ], 280);
  later(el, 280);
}

export function shake(el, size = 8) {
  const far = size * field.unit;
  move(el, [0, -far, far * 0.8, -far * 0.5, far * 0.3, 0].map((x) => ({ transform: `translateX(${x}px)` })), 260, { easing: 'linear' });
}

/** 把一张牌从 from 送到 to，缩小着飞，到了就消失。 */
export function fly(el, from, to, { ms = 260, scale = 0.3, spin = 12, then } = {}) {
  el.classList.add('is-flying');
  layer.append(el);
  Object.assign(el.style, { left: `${from.x - from.width / 2}px`, top: `${from.y - from.height / 2}px`, width: `${from.width}px` });
  const done = () => {
    el.remove();
    then?.();
  };
  move(el, [
    { transform: 'none', opacity: 1 },
    { transform: `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(${scale}) rotate(${spin}deg)`, opacity: 0.2 },
  ], ms, { easing: 'cubic-bezier(.4, 0, .7, .6)', then: done, fill: 'forwards' });
}

/** 打出能力牌：全屏压暗停一拍，干员特写从右边压进来，左边是牌名和它做什么。点一下就收走，再执行 onSkip。返回停留的毫秒数。 */
export function powerBeat({ name, line, owner, art, tone, onSkip }, ms = 1050) {
  if (isStill()) return banner({ title: name, line }, 900);
  layer.querySelector('.ex-power')?.remove();
  const el = spawn('ex-power', `<i></i><s></s>${owner ? `<img src="${owner}" alt="">` : `<div>${art}</div>`}<span><b>${esc(name)}</b><em>${esc(line)}</em></span>`, { x: 0, y: 0 });
  el.style.setProperty('--tone', tone);
  el.addEventListener('pointerdown', () => {
    el.remove();
    onSkip?.();
  });
  const [, stripe, who, words] = el.children;
  move(el, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.82 }, { opacity: 0 }], ms, { easing: 'linear' });
  move(stripe, [{ transform: 'translateX(60%)' }, { transform: 'none', offset: 0.22 }, { transform: 'translateX(-3%)' }], ms);
  move(who, [{ transform: 'translateX(46%)' }, { transform: 'none', offset: 0.26 }, { transform: 'translateX(-3%)' }], ms);
  move(words, [{ transform: 'translateX(-60%)', opacity: 0 }, { transform: 'none', opacity: 1, offset: 0.28 }, { transform: 'translateX(2%)', opacity: 1 }], ms);
  later(el, ms);
  return ms;
}

/** 横幅：斜切的色带上印大字，art 是半身像。首领登场、换阶段、专属牌都用它。返回停留的毫秒数。 */
export function banner({ stamp = '', title, line = '', art = '', cls = '' }, ms = 1100) {
  layer.querySelector('.ex-banner')?.remove();
  const el = document.createElement('div');
  el.className = `ex-banner ${cls}`;
  el.innerHTML = `<i></i>${art ? `<img src="${art}" alt="">` : ''}
    <span>${stamp ? `<small class="pl-stamp">${esc(stamp)}</small>` : ''}<b>${esc(title)}</b>${line ? `<em>${esc(line)}</em>` : ''}</span>`;
  layer.append(el);
  move(el, [
    { transform: 'translateX(-104%)' },
    { transform: 'none', offset: 0.2, easing: 'linear' },
    { transform: 'translateX(1.5%)', offset: 0.82, easing: 'cubic-bezier(.6, 0, .9, .4)' },
    { transform: 'translateX(104%)' },
  ], ms, { easing: 'cubic-bezier(.1, .8, .2, 1)' });
  later(el, ms);
  return ms;
}
