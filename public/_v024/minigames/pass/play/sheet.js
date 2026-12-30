// 弹层和提示条。弹层手机上从底下升起来，电脑上居中；点外面、返回键、Esc 都能关。
import { onHide, pushBack } from './host.js?v=20261230-88';
import { icon } from './icons.js?v=20261230-88';

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

const open = [];
let toasts = null;

/** 只有最上面的弹层能操作，底下的页面和弹层都不接收焦点。 */
function guardFocus() {
  const top = open.at(-1)?.el;
  for (const node of document.body.children) {
    if (node.matches('script, .pl-toasts')) continue;
    node.inert = Boolean(top) && node !== top;
  }
}

function fill(node, content) {
  if (content instanceof Node) node.replaceChildren(content);
  else node.innerHTML = content;
}

/**
 * 打开一个弹层，返回 { el, body, close, update }。
 * title、note 是纯文字；body、foot 是 HTML 或节点，里面的玩家昵称等要先用 esc() 转义。
 * actions 按 data-act 分发点击：{ 名字: (按钮, 弹层) => {} }，data-act="close" 自带。
 * locked 为真时点外面和返回键都关不掉，只能走按钮。onClose 在关掉后执行一次。
 */
export function openSheet({ title = '', note = '', body = '', foot = '', wide = false, locked = false, actions = {}, onClose } = {}) {
  const el = document.createElement('div');
  el.className = 'pl-scrim';
  el.innerHTML = `<section class="pl-sheet${wide ? ' is-wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}" tabindex="-1">
    <header class="pl-sheet-head"><h2>${esc(title)}</h2><span>${esc(note)}</span>
      ${locked ? '' : `<button class="pl-sheet-close" type="button" data-act="close" aria-label="关闭">${icon('close')}</button>`}
    </header>
    <div class="pl-sheet-body"></div>
    <footer class="pl-sheet-foot"></footer>
  </section>`;
  const content = el.querySelector('.pl-sheet-body');
  const footer = el.querySelector('.pl-sheet-foot');
  const cameFrom = document.activeElement;
  let closed = false;

  const sheet = {
    el,
    body: content,
    /** 换内容，不重播打开的动画，滚动位置不变。 */
    update(next) {
      if (next.title !== undefined) el.querySelector('h2').textContent = next.title;
      if (next.note !== undefined) el.querySelector('.pl-sheet-head span').textContent = next.note;
      if (next.body !== undefined) fill(content, next.body);
      if (next.foot !== undefined) fill(footer, next.foot);
    },
    /** now 为真时直接拿掉，不播收起的动画。 */
    close(now = false) {
      if (closed) return;
      closed = true;
      release();
      open.splice(open.indexOf(sheet), 1);
      guardFocus();
      if (cameFrom?.isConnected) cameFrom.focus({ preventScroll: true });
      el.classList.add('is-closing');
      const moving = now === true ? [] : el.getAnimations({ subtree: true });
      Promise.allSettled(moving.map((animation) => animation.finished)).then(() => el.remove());
      onClose?.();
    },
  };
  const release = pushBack(() => {
    if (locked) return false;
    sheet.close();
    return true;
  });

  el.addEventListener('click', (event) => {
    if (event.target === el) {
      if (!locked) sheet.close();
      return;
    }
    const button = event.target.closest('[data-act]');
    if (!button || button.disabled) return;
    if (button.dataset.act === 'close') sheet.close();
    else actions[button.dataset.act]?.(button, sheet);
  });
  fill(content, body);
  fill(footer, foot);
  document.body.append(el);
  open.push(sheet);
  guardFocus();
  el.firstElementChild.focus({ preventScroll: true });
  return sheet;
}

/** 关掉所有弹层。 */
export function closeSheets() {
  for (const sheet of [...open].reverse()) sheet.close(true);
}

/** 问一句，点了确认是 true，点取消、点外面、按返回都是 false。 */
export function ask({ title, text = '', ok = '确定', cancel = '取消', danger = false }) {
  return new Promise((resolve) => {
    let answer = false;
    openSheet({
      title,
      body: `<p class="pl-text">${esc(text)}</p>`,
      foot: `<button class="btn" type="button" data-act="close">${esc(cancel)}</button>
        <button class="btn ${danger ? 'danger' : 'primary'}" type="button" data-act="ok">${esc(ok)}</button>`,
      actions: {
        ok(button, sheet) {
          answer = true;
          sheet.close();
        },
      },
      onClose: () => resolve(answer),
    });
  });
}

/** 提示条。tone 可以是 good、bad，不写就是普通的。 */
export function toast(message, tone = '') {
  if (!message) return;
  if (!toasts) {
    toasts = document.createElement('div');
    toasts.className = 'pl-toasts';
    toasts.setAttribute('role', 'status');
    document.body.append(toasts);
  }
  const line = document.createElement('p');
  line.className = `pl-toast${tone ? ` is-${tone}` : ''}`;
  line.textContent = message;
  toasts.append(line);
  while (toasts.children.length > 3) toasts.firstElementChild.remove();
  setTimeout(() => {
    line.classList.add('is-out');
    setTimeout(() => line.remove(), 260);
  }, 2600);
}

onHide(closeSheets);
