// 九宫对弈和残响远征共用的外壳，两个玩法的页面只引用这一个文件。引用之后顶栏、声音、返回键和主站的对接就都接好了。
import { back, backDepth, connect, host, isAwake, leave, onHide, onShow, pushBack } from './host.js?v=20261229-85';
import { icon } from './icons.js?v=20261229-85';
import { api, requestId, setPlayer } from './net.js?v=20261229-85';
import { ask, closeSheets, esc, openSheet, toast } from './sheet.js?v=20261229-85';
import { sound } from './sound.js?v=20261229-85';

export {
  api, ask, back, backDepth, closeSheets, esc, icon, isAwake, leave, onHide, onShow, openSheet, pushBack, requestId, sound, toast,
};

const still = matchMedia('(prefers-reduced-motion: reduce)');
/** 玩家是不是要求减少动态效果。 */
export const isStill = () => still.matches;

/** 缘元等数量的短写法，和主站顶栏一致：12345 → 1.23万。 */
export function money(value) {
  const amount = Math.trunc(Number(value) || 0);
  const trim = (number) => number.toFixed(2).replace(/\.?0+$/, '');
  if (Math.abs(amount) >= 1e8) return `${trim(amount / 1e8)}亿`;
  if (Math.abs(amount) >= 1e4) return `${trim(amount / 1e4)}万`;
  return String(amount);
}

const rolls = new WeakMap();
/** 数字从现在的值滚到 to。连着调用时从滚到一半的地方接着滚。 */
export function rollNumber(node, to, { format = String, ms = 700 } = {}) {
  const from = rolls.get(node)?.at ?? to;
  cancelAnimationFrame(rolls.get(node)?.frame);
  const start = performance.now();
  const step = (time) => {
    const done = still.matches || from === to ? 1 : Math.min(1, Math.max(0, time - start) / ms);
    const at = Math.round(from + (to - from) * (1 - (1 - done) ** 4));
    node.textContent = format(at);
    rolls.set(node, { at, frame: done < 1 ? requestAnimationFrame(step) : 0 });
  };
  step(start);
}

let balance;
/** 更新顶栏的缘元，回主站时带回去。quiet 为真时直接换数字，不滚动。 */
export function setBalance(next, { quiet = false } = {}) {
  if (!Number.isFinite(next)) return;
  balance = next;
  for (const node of document.querySelectorAll('[data-balance]')) {
    if (quiet) rolls.delete(node);
    rollNumber(node, next, { format: money });
  }
}
export const getBalance = () => balance;

let working = false;
/**
 * 跑一次操作：进行中不接受第二次，按钮置灰；出错用提示条说明。成功返回结果，出错或者被挡下时返回 undefined。
 * button 可以是 null。整页同一时间只有一个操作在跑。
 */
export async function run(button, task) {
  if (working) return undefined;
  working = true;
  if (button) {
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
  }
  try {
    return await task();
  } catch (error) {
    if (error.status === undefined) console.error(error);
    if (error.status !== 401) toast(error.status === undefined ? '出了点问题，稍后再试。' : error.message, 'bad');
    return undefined;
  } finally {
    working = false;
    if (button) {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  }
}

/** 底部导航：点了调用 onPick(名字)，返回 set(名字) 用来切换高亮。按钮的名字写在 data-tab。 */
export function createTabs(nav, onPick) {
  const tabs = [...nav.querySelectorAll('[data-tab]')];
  nav.style.setProperty('--count', tabs.length);
  const set = (name) => {
    const index = tabs.findIndex((tab) => tab.dataset.tab === name);
    if (index < 0) return;
    nav.style.setProperty('--at', index);
    for (const tab of tabs) {
      tab.classList.toggle('is-active', tab === tabs[index]);
      if (tab === tabs[index]) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }
  };
  nav.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-tab]');
    if (tab) onPick(tab.dataset.tab);
  });
  return set;
}

function paintSound() {
  for (const button of document.querySelectorAll('[data-sound]')) {
    button.innerHTML = icon(sound.muted ? 'mute' : 'sound');
    button.setAttribute('aria-pressed', String(!sound.muted));
    button.setAttribute('aria-label', sound.muted ? '打开声音' : '关闭声音');
  }
}

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-leave]')) {
    event.preventDefault();
    leave();
    return;
  }
  if (event.target.closest('[data-sound]')) {
    sound.toggle();
    paintSound();
    return;
  }
  // 按钮音：data-sfx 可以换成别的音，写 none 就不响。
  const button = event.target.closest('[data-sfx], .btn, .pl-tab, .pl-top-btn');
  if (button && !button.disabled) sound.play(button.dataset.sfx || 'tap');
}, true);

onShow(() => {
  window.applyPlayTheme();
  paintSound();
  if (host) setBalance(host.balance(), { quiet: true });
});
onHide(() => sound.rest());
connect(() => balance);

// 单独打开时没有主站可问，自己取一次玩家编号和余额。
if (!host) {
  api('state').then((state) => {
    setPlayer(state.player);
    if (balance === undefined) setBalance(state.balance, { quiet: true });
  }).catch((error) => toast(error.message, 'bad'));
}
