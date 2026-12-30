// 干员剧情的零件：物件图、满屏的雨雪、会飞的牌、枪火和碎片。每间怎么拼在 tales.js 和 tales-b.js。
import { cardHtml } from './card.js?v=20261230-87';
import { boxOf } from './field.js?v=20261230-87';
import { move } from './fx.js?v=20261230-87';
import { faceArt, toneOf } from './tiles.js?v=20261230-87';
import { esc } from '../../play/shell.js?v=20261230-87';

export const prop = (name, cls = '') => `<img class="ta-prop ${cls}" src="../media/expedition/props/${name}.webp?v=20261230-87" alt="" draggable="false">`;

/** 铺满屏的天气，慢慢地动：rain、snow、ash、petal、dust。 */
export const weather = (kind) => `<div class="ta-weather is-${kind}" aria-hidden="true"><i></i><i></i></div>`;

/** 选项能点时给物件写上的属性；这个选项就不再另出按钮。 */
export function acts(options, id) {
  const option = options.find((item) => item.id === id);
  return option && !option.locked ? `data-choose="${id}" data-claims="${id}"` : 'disabled';
}

/** 直接在场景里点着选的牌。 */
export const markCard = (card, able, cls = '') => cardHtml(card, { tag: 'button', cls, attrs: able ? `data-mark="${card.uid}"` : 'disabled' });

/** 一样东西，只有图样和名字，挂在物件旁边。 */
export const tagOf = (face) => `<span class="ta-tag ${toneOf(face)}"><i>${faceArt(face)}</i><b>${esc(face.name)}</b></span>`;

export const wait = (ms) => new Promise((resolve) => {
  setTimeout(resolve, ms);
});

/** 在 box 里放一个临时的东西，frames 播完就拿掉。 */
export function flash(box, html, cls, frames, ms, options = {}) {
  const el = document.createElement('div');
  el.className = cls;
  el.innerHTML = html;
  box.append(el);
  move(el, frames, ms, { ...options, fill: 'both', then: () => el.remove() });
  return el;
}

/** 元素中心在 box 里的位置。 */
export function spotIn(box, node) {
  const [outer, inner] = [boxOf(box), boxOf(node)];
  return { x: inner.x - outer.left, y: inner.y - outer.top, width: inner.width, height: inner.height };
}

/** 一把碎片朝外飞。at 是 box 里的位置，tone 是颜色。 */
export function scatter(box, at, { tone = '#fff', count = 14, far = 1.6, ms = 700, cls = '' } = {}) {
  for (let i = 0; i < count; i += 1) {
    const turn = (i / count) * Math.PI * 2 + (i % 3) * 0.4;
    const reach = far * (0.5 + ((i * 37) % 50) / 100);
    const el = flash(box, '', `ta-bit ${cls}`, [
      { transform: 'none', opacity: 1 },
      { transform: `translate(${Math.cos(turn) * reach}rem, ${Math.sin(turn) * reach}rem) rotate(${i * 97}deg) scale(.5)`, opacity: 0 },
    ], ms);
    el.style.cssText = `left:${at.x}px;top:${at.y}px;background:${tone}`;
  }
}

/** 把牌抛起来，在空中斜着切成两半落下去。 */
export function slice(box, card, at, delay = 0) {
  const halves = [['polygon(0 0, 100% 0, 100% 34%, 0 66%)', -1], ['polygon(0 66%, 100% 34%, 100% 100%, 0 100%)', 1]];
  for (const [shape, way] of halves) {
    const up = { transform: 'translate(-50%, -140%) rotate(200deg)', opacity: 1 };
    const el = flash(box, cardHtml(card), 'ta-thrown', [
      { transform: 'translate(-50%, -50%)', opacity: 1 }, { ...up, offset: 0.45 }, { ...up, offset: 0.55 },
      { transform: `translate(${-50 + way * 90}%, 70%) rotate(${200 + way * 130}deg)`, opacity: 0 },
    ], 950, { delay });
    el.style.cssText = `left:${at.x}px;top:${at.y}px;width:${at.width}px;clip-path:${shape}`;
  }
}

/** 牌烧成灰，往 to 那边飘。 */
export function burnTo(box, card, from, to, delay = 0) {
  const el = flash(box, `${cardHtml(card)}<u></u>`, 'ta-thrown is-burning', [
    { transform: 'translate(-50%, -50%)', opacity: 1, filter: 'none' },
    { transform: 'translate(-50%, -60%) scale(.9)', opacity: 1, filter: 'sepia(1) brightness(1.6)', offset: 0.4 },
    { transform: `translate(calc(-50% + ${to.x - from.x}px), calc(-50% + ${to.y - from.y}px)) scale(.12) rotate(40deg)`, opacity: 0.4, filter: 'grayscale(1) brightness(.4)' },
  ], 820, { delay });
  el.style.cssText = `left:${from.x}px;top:${from.y}px;width:${from.width}px`;
}

/** 整屏闪一种颜色。 */
export const flood = (box, tone, ms = 500, peak = 1) => {
  flash(box, '', 'ta-flood', [{ opacity: 0 }, { opacity: peak, offset: 0.18 }, { opacity: 0 }], ms).style.background = tone;
};

/** 场景里的人往前凑一下、笑一下、退一步。 */
export function react(stage, kind = 'nod') {
  const who = stage.querySelector('.ex-set-cast');
  if (!who) return;
  const ways = {
    nod: [{ transform: 'none' }, { transform: 'translateY(2%)' }, { transform: 'none' }],
    lean: [{ transform: 'none' }, { transform: 'translateX(14%) scale(1.12)' }, { transform: 'none' }],
    laugh: [0, -1.5, 0, -1.5, 0, -1, 0].map((y) => ({ transform: `translateY(${y}%)` })),
    back: [{ transform: 'none' }, { transform: 'translateX(-8%)' }, { transform: 'none' }],
  };
  move(who, ways[kind], kind === 'laugh' ? 900 : 560);
}
