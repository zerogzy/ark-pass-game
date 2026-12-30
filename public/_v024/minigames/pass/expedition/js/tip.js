// 小说明：点一下状态、收藏品、敌人时贴着它冒出来的气泡，再点别处就收起。
import { esc, pushBack } from '../../play/shell.js?v=20261230-88';

let shown = null;

export function closeTip() {
  if (!shown) return;
  shown.release();
  shown.el.remove();
  shown = null;
}

/** 点 anchor 冒出来，贴着 at 显示。lines 是 [{ title, text, icon }]，icon 是图标的 HTML。 */
export function showTip(anchor, lines, at = anchor) {
  const same = shown?.anchor === anchor;
  closeTip();
  if (same || !lines.length) return;
  const el = document.createElement('div');
  el.className = 'ex-tip';
  el.setAttribute('role', 'tooltip');
  el.innerHTML = lines.map(({ title, text, icon = '' }) => `<p>${icon}<b>${esc(title)}</b><span>${esc(text)}</span></p>`).join('');
  document.body.append(el);
  const spot = at.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = el;
  const left = Math.min(innerWidth - width - 10, Math.max(10, spot.left + spot.width / 2 - width / 2));
  const above = spot.top - height - 10;
  el.style.left = `${left}px`;
  el.style.top = `${above > 8 ? above : Math.min(innerHeight - height - 10, spot.bottom + 10)}px`;
  shown = { el, anchor, release: pushBack(closeTip) };
}

// 点别处就收起；点的正好是冒泡的那个，由 showTip 自己收。
document.addEventListener('pointerdown', (event) => {
  if (shown && !shown.anchor.contains(event.target)) closeTip();
}, true);
