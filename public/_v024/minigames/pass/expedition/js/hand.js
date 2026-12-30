// 手牌：扇形排在底下，平时只露出上半截。按住左右滑可以挨张看，鼠标悬停也放大；往上拖打出，要选目标的牵一条线到敌人身上。
import { sound } from '../../play/shell.js?v=20261230-87';
import { cardElement, cardFace } from './card.js?v=20261230-87';
import { boxOf, field, onField, pointOf } from './field.js?v=20261230-87';
import { centerOf, fly, move } from './fx.js?v=20261230-87';

/** 都是设计稿上的像素。往上拖过 LIFT 才算要打出去，动得比 TAP 少算点。 */
const LIFT = 30;
/** 滑到一张牌上停这么久（毫秒），算是在看它。 */
const DWELL = 160;
const TAP = 7;
/** 选弃牌时拎起来的高度。 */
const PICKED = 20;

/**
 * root 是手牌区，focusBox 放放大的那张，aim 是指向线的 svg。
 * on 是回调：focus(牌或 null)、play(uid, 敌人 uid 或 null)、choose(uid)、over(敌人 uid 或 null)、foeAt(x, y)、alone() 只剩一名敌人时返回它的 uid，edge() 最左边那名敌人的左边缘。
 */
export function createHand({ root, focusBox, aim, on }) {
  const items = new Map();
  let order = [];
  let focused = null;
  let press = null;
  let picking = null;

  /** 手指按着、点过以后留着没放下的是 held；鼠标只是停在上面的不算。 */
  let held = false;

  /** 手牌区和一张牌的大小，量一次记住，场地变了再量。 */
  let size = null;
  function measure() {
    if (!size && root.firstElementChild) {
      const box = boxOf(root);
      const card = root.firstElementChild;
      size = { width: box.width, middle: box.x, top: box.top + card.offsetTop, card: card.offsetWidth, tall: card.offsetHeight };
    }
    return size || { width: root.clientWidth, card: 106 * field.unit };
  }

  const cardOf = (uid) => items.get(uid)?.card;

  function place(index, count) {
    const { width, card } = measure();
    const gap = Math.min(card * 0.94, (width - card) / Math.max(1, count - 1));
    const middle = index - (count - 1) / 2;
    const turn = middle * Math.min(2, 10 / count);
    return { x: middle * gap, y: Math.abs(middle) ** 1.7 * Math.min(1.6, 7 / count) * field.unit, turn };
  }

  const shape = ({ x, y, turn }) => `translate(calc(-50% + ${x.toFixed(1)}px), ${y.toFixed(1)}px) rotate(${turn.toFixed(2)}deg)`;

  function layout() {
    // 后面的牌会盖住前面的右半边，要点只写在露出来的这么宽里。
    const step = order.length > 1 ? place(1, order.length).x - place(0, order.length).x : 0;
    root.style.setProperty('--show', `${Math.round(step)}px`);
    root.classList.toggle('is-tight', step > 0 && step < 78 * field.unit);
    order.forEach((uid, index) => {
      const item = items.get(uid);
      item.at = place(index, order.length);
      const chosen = picking?.chosen.includes(uid) || picking?.uid === uid;
      item.el.style.transform = shape(chosen ? { ...item.at, y: item.at.y - PICKED * field.unit } : item.at);
      item.el.style.zIndex = index + 1;
      item.el.classList.toggle('is-held', picking?.uid === uid);
      item.el.classList.toggle('is-chosen', Boolean(picking?.chosen.includes(uid)));
      item.el.classList.toggle('is-lifted', focused === uid);
    });
  }

  /* ---------- 牌的进出 ---------- */

  const signature = (card) => JSON.stringify([card.live, card.cost_now, card.playable, card.refined, card.chip]);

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

  /** 大牌往左让：右边缘不越过最左边的敌人，不然点敌人会点在牌上。 */
  function roomFor(x) {
    const half = focusBox.offsetWidth / 2;
    const most = Math.min(-45 * field.unit, on.edge() - half - 8 * field.unit - measure().middle);
    return Math.max(Math.min(most, -115 * field.unit), Math.min(most, x));
  }

  /** 放大一张；hover 为真是鼠标停在上面，移开就收。 */
  function focus(uid, { quiet = false, hover = false } = {}) {
    held = uid !== null && !hover;
    focusBox.classList.toggle('is-held', held);
    if (uid === focused) return;
    focused = uid;
    if (uid === null) focusBox.replaceChildren();
    else {
      paintFocus();
      // 大牌停在两队中间偏我方：敌人和他们的意图一直露着，我方的生命写到上面去。
      focusBox.style.setProperty('--x', `${roomFor(items.get(uid).at.x)}px`);
      if (!hover) move(focusBox.firstElementChild, [{ transform: 'translateY(30%) scale(.62)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], 150);
      if (!quiet && !hover) sound.play('tap');
    }
    layout();
    on.focus(uid === null ? null : cardOf(uid));
  }

  /* ---------- 指向线 ---------- */

  function drawAim(x, y) {
    const from = centerOf(focusBox);
    const top = from.y - from.height / 2 + 14 * field.unit;
    const [edge, path, head] = aim.children;
    const bend = Math.min(top, y) - 40 * field.unit;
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
    press = { id: event.pointerId, uid, ...pointOf(event), again: focused === uid && held, drag: false, slid: false, pick: uid, since: event.timeStamp };
    press.low = press.y;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch { /* 手指已经离开了 */ }
    focus(uid);
  }

  /** 鼠标停在哪张上就放大哪张，移开收起；点过的那张不受影响。 */
  function hover(event) {
    if (event.pointerType !== 'mouse' || held || picking) return;
    const over = event.type !== 'pointerleave' && event.target.closest('[data-uid]');
    focus(over ? Number(over.dataset.uid) : null, { hover: true });
  }

  /** 手指离开手牌区就是要打：用按住的那张，或者滑过去后停下来看过的那张，一路扫过的不算。 */
  function aimWith(uid) {
    if (cardOf(uid)?.playable === false) return;
    press.uid = uid;
    press.drag = true;
    focus(uid);
    focusBox.classList.add('is-dragging');
  }

  function slide(event) {
    if (!press) hover(event);
    if (!press || event.pointerId !== press.id) return;
    const { x, y } = pointOf(event);
    const { unit } = field;
    const [dx, dy] = [x - press.x, y - press.y];
    if (event.timeStamp - press.since > DWELL) press.pick = press.uid;
    if (!press.drag && y < measure().top && dy < -LIFT * unit * 0.5) aimWith(press.pick);
    const card = cardOf(press.uid);
    if (!card) return;
    if (!press.drag && dy < -LIFT * unit && -dy > Math.abs(dx) * 0.6) aimWith(press.uid);
    if (press.drag) {
      if (card.target) {
        drawAim(x, y);
        on.over(on.foeAt(x, y));
      } else focusBox.style.translate = `${dx}px ${dy}px`;
      return;
    }
    if (Math.abs(dx) > TAP * unit) {
      press.slid = true;
      const next = under(x);
      if (next !== press.uid && Math.abs(dy) < 70 * unit) {
        Object.assign(press, { uid: next, x, y, again: false, since: event.timeStamp });
        focus(next);
      }
    }
  }

  function up(event) {
    if (!press || event.pointerId !== press.id) return;
    const { uid, drag, again, slid, low } = press;
    const at = pointOf(event);
    const card = cardOf(uid);
    press = null;
    endDrag();
    if (!card || event.type === 'pointercancel') return;
    const alone = on.alone();
    if (drag) {
      const hit = card.target ? on.foeAt(at.x, at.y) : null;
      // 松在敌人身上一定算；别处要抬得够高，免得收回来时误打。
      if (hit || (at.y < low - LIFT * field.unit && (!card.target || alone))) on.play(uid, hit || (card.target ? alone : null));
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
  root.addEventListener('pointerleave', (event) => !press && hover(event));
  const release = onField(() => {
    size = null;
    layout();
  });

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
    destroy: release,
  };
}
