// 手牌：扇形排在底下。按住左右滑可以挨张看，抬起放大；往上拖打出，要选目标的牵一条线到敌人身上。
import { sound } from '../../play/shell.js?v=20261230-88';
import { cardElement, cardFace } from './card.js?v=20261230-88';
import { centerOf, fly, move } from './fx.js?v=20261230-88';

/** 往上拖过这么多像素才算要打出去。 */
const LIFT = 34;
const TAP = 8;
/** 选弃牌时拎起来的高度，再高就压住上面的按钮。 */
const PICKED = 11;

/**
 * root 是手牌区，focusBox 放放大的那张，aim 是指向线的 svg。
 * on 是回调：focus(牌或 null)、play(uid, 敌人 uid 或 null)、choose(uid)、over(敌人 uid 或 null)、foeAt(x, y)、alone() 只剩一名敌人时返回它的 uid。
 */
export function createHand({ root, focusBox, aim, on }) {
  const items = new Map();
  let order = [];
  let focused = null;
  let press = null;
  let picking = null;

  /** 手牌区和一张牌的大小，量一次记住，窗口变了再量。 */
  let size = null;
  function measure() {
    if (!size && root.firstElementChild) {
      const box = root.getBoundingClientRect();
      const card = root.firstElementChild;
      size = { width: root.clientWidth, middle: box.left + box.width / 2, top: box.top + card.offsetTop, card: card.offsetWidth, tall: card.offsetHeight };
    }
    return size || { width: root.clientWidth, card: 108 };
  }

  const cardOf = (uid) => items.get(uid)?.card;

  function place(index, count) {
    const { width, card } = measure();
    const gap = Math.min(card * 0.9, (width - card - 30) / Math.max(1, count - 1));
    const middle = index - (count - 1) / 2;
    const turn = middle * Math.min(2.6, 13 / count);
    return { x: middle * gap, y: Math.abs(middle) ** 1.7 * Math.min(2, 9 / count), turn };
  }

  const shape = ({ x, y, turn }) => `translate(calc(-50% + ${x.toFixed(1)}px), ${y.toFixed(1)}px) rotate(${turn.toFixed(2)}deg)`;

  function layout() {
    // 牌挤到互相盖住时，宽牌也只写要点，露出来的一条就能看懂。
    const step = order.length > 1 ? place(1, order.length).x - place(0, order.length).x : Infinity;
    root.classList.toggle('is-tight', step < measure().card * 0.86);
    order.forEach((uid, index) => {
      const item = items.get(uid);
      item.at = place(index, order.length);
      const chosen = picking?.chosen.includes(uid) || picking?.uid === uid;
      item.el.style.transform = shape(chosen ? { ...item.at, y: item.at.y - PICKED } : item.at);
      item.el.style.zIndex = index + 1;
      item.el.classList.toggle('is-held', picking?.uid === uid);
      item.el.classList.toggle('is-chosen', Boolean(picking?.chosen.includes(uid)));
      item.el.classList.toggle('is-lifted', focused === uid);
    });
  }

  /* ---------- 牌的进出 ---------- */

  const signature = (card) => JSON.stringify([card.live, card.cost, card.playable, card.refined]);

  function fill(item, card) {
    const next = signature(card);
    item.card = card;
    if (item.sign === next) return;
    item.sign = next;
    item.el.innerHTML = cardFace(card);
    item.el.classList.toggle('is-off', card.playable === false);
  }

  /** 加一张牌，from 是从哪里飞来的屏幕位置。 */
  function add(card, from) {
    if (items.has(card.uid)) return;
    const el = cardElement(card, { attrs: `data-uid="${card.uid}"` });
    const item = { el, sign: '', card };
    items.set(card.uid, item);
    order.push(card.uid);
    root.append(el);
    fill(item, card);
    layout();
    if (!from) return;
    const { middle, top, tall } = measure();
    move(el, [
      { transform: `translate(calc(-50% + ${from.x - middle}px), ${from.y - top - tall / 2}px) rotate(-20deg) scale(.3)`, opacity: 0.3 },
      { transform: shape(item.at), opacity: 1 },
    ], 260);
  }

  /** 拿走一张牌，飞到 to；没给就直接消失。 */
  function remove(uid, to, options) {
    const item = items.get(uid);
    if (!item) return null;
    if (focused === uid) focus(null, { quiet: true });
    const { middle, top, card: width, tall } = measure();
    const from = { x: middle + item.at.x, y: top + tall / 2 + item.at.y, width, height: tall };
    items.delete(uid);
    order = order.filter((other) => other !== uid);
    item.el.style.transform = '';
    item.el.style.zIndex = '';
    if (to) fly(item.el, from, to, options);
    else item.el.remove();
    layout();
    return item.card;
  }

  /** 按服务器给的手牌对齐：多的拿掉，少的补上，数值重写。 */
  function sync(cards) {
    const keep = new Set(cards.map((card) => card.uid));
    for (const uid of [...order]) if (!keep.has(uid)) remove(uid);
    for (const card of cards) {
      if (items.has(card.uid)) fill(items.get(card.uid), card);
      else add(card);
    }
    order = cards.map((card) => card.uid);
    layout();
    if (focused !== null) paintFocus();
  }

  /* ---------- 放大的那张 ---------- */

  function paintFocus() {
    const card = cardOf(focused);
    const el = cardElement(card, { cls: card.playable === false ? 'is-off' : '' });
    if (card.reason) el.insertAdjacentHTML('beforeend', `<span class="ex-card-why">${card.reason.replace(/。$/, '')}</span>`);
    focusBox.replaceChildren(el);
  }

  function focus(uid, { quiet = false } = {}) {
    if (uid === focused) return;
    focused = uid;
    if (uid === null) focusBox.replaceChildren();
    else {
      paintFocus();
      const item = items.get(uid);
      // 窄屏放正中，两边的费用和结束回合都不会被盖住。
      const { width } = measure();
      const limit = width < 700 ? 0 : (width - focusBox.offsetWidth) / 2 - 8;
      focusBox.style.setProperty('--x', `${Math.max(-limit, Math.min(limit, item.at.x))}px`);
      move(focusBox.firstElementChild, [{ transform: 'translateY(70px) scale(.62)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], 170);
      if (!quiet) sound.play('tap');
    }
    layout();
    on.focus(uid === null ? null : cardOf(uid));
  }

  /* ---------- 指向线 ---------- */

  function drawAim(x, y) {
    const from = centerOf(focusBox);
    const top = from.y - from.height / 2 + 14;
    const [edge, path, head] = aim.children;
    const bend = Math.min(top, y) - 40;
    for (const line of [edge, path]) line.setAttribute('d', `M${from.x} ${top}Q${from.x} ${bend} ${x} ${y}`);
    const angle = Math.atan2(y - bend, x - from.x) * (180 / Math.PI);
    head.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`);
    aim.classList.add('is-on');
  }

  function endDrag() {
    aim.classList.remove('is-on');
    focusBox.style.translate = '';
    focusBox.classList.remove('is-dragging');
    on.over(null);
  }

  /* ---------- 手势 ---------- */

  /** 手指底下是第几张：牌叠着时看露出来的那一条。 */
  function under(x) {
    const { middle, card } = measure();
    let found = null;
    for (const uid of order) {
      if (x >= middle + items.get(uid).at.x - card / 2) found = uid;
    }
    return found ?? order[0];
  }

  function down(event) {
    if (event.button || press) return;
    const el = event.target.closest('[data-uid]');
    const uid = el ? Number(el.dataset.uid) : focused;
    if (uid === null || !items.has(uid)) return;
    if (picking) {
      on.choose(uid);
      return;
    }
    press = { id: event.pointerId, uid, x: event.clientX, y: event.clientY, again: focused === uid, drag: false, slid: false };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch { /* 手指已经离开了 */ }
    focus(uid);
  }

  function slide(event) {
    if (!press || event.pointerId !== press.id) return;
    const [dx, dy] = [event.clientX - press.x, event.clientY - press.y];
    const card = cardOf(press.uid);
    if (!card) return;
    if (!press.drag && dy < -LIFT && -dy > Math.abs(dx) * 0.6 && card.playable !== false) {
      press.drag = true;
      focusBox.classList.add('is-dragging');
    }
    if (press.drag) {
      if (card.target) {
        drawAim(event.clientX, event.clientY);
        on.over(on.foeAt(event.clientX, event.clientY));
      } else focusBox.style.translate = `${dx}px ${dy}px`;
      return;
    }
    if (Math.abs(dx) > TAP) {
      press.slid = true;
      const next = under(event.clientX);
      if (next !== press.uid && Math.abs(dy) < 70) {
        Object.assign(press, { uid: next, x: event.clientX, y: event.clientY, again: false });
        focus(next);
      }
    }
  }

  function up(event) {
    if (!press || event.pointerId !== press.id) return;
    const { uid, drag, again, slid, y } = press;
    const card = cardOf(uid);
    press = null;
    endDrag();
    if (!card || event.type === 'pointercancel') return;
    const alone = on.alone();
    if (drag) {
      const foe = card.target ? on.foeAt(event.clientX, event.clientY) || alone : null;
      if (event.clientY < y - LIFT && (!card.target || foe)) on.play(uid, foe);
      return;
    }
    if (!again || slid) return;
    if (card.playable !== false && (!card.target || alone)) on.play(uid, card.target ? alone : null);
    else focus(null);
  }

  for (const node of [root, focusBox]) {
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', slide);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
  }
  const watcher = new ResizeObserver(() => {
    size = null;
    layout();
  });
  watcher.observe(root);

  return {
    add, remove, sync, focus, layout,
    has: (uid) => items.has(uid),
    get focused() {
      return focused;
    },
    order: () => order,
    /** 进入选牌：{ uid 要打的牌, chosen 已选的 }，传 null 结束。 */
    pick(next) {
      picking = next;
      root.classList.toggle('is-picking', Boolean(next));
      layout();
    },
    /** 打出去时从哪里起飞：放大的牌在就从那里。 */
    spot: () => (focusBox.firstElementChild ? centerOf(focusBox.firstElementChild) : null),
    destroy: () => watcher.disconnect(),
  };
}
