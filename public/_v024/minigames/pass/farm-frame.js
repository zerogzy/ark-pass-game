// 把农庄（farm/，单独的网页）嵌在主页里：进了主页就趁空闲先载好，点「农庄」马上显示，回来也不用重新载入主页。
// 农庄那边的对接在 farm/js/app.js 的 host；直接打开 farm/ 时它照样是一个完整的网页。
import { glide } from './motion.js?v=20261229-85';

const root = document.documentElement;
/** 刘海和手势条留的边，嵌在里面的网页读不到，由主页量好了告诉它。 */
const EDGES = ['top', 'right', 'bottom', 'left'];

function edges() {
  const probe = document.createElement('i');
  probe.style.cssText = `position:fixed;visibility:hidden;padding:${EDGES.map((side) => `env(safe-area-inset-${side}, 0px)`).join(' ')}`;
  document.body.append(probe);
  const style = getComputedStyle(probe);
  const found = Object.fromEntries(EDGES.map((side) => [side, style.getPropertyValue(`padding-${side}`)]));
  probe.remove();
  return found;
}

/** onLeave(balance) 在回到主页时调用，balance 是农庄里最新的缘元；onExpired() 在登录过期时调用。 */
export function createFarmFrame({ onLeave, onExpired }) {
  let frame = null;
  let shown = false;
  const farm = () => frame?.contentWindow?.arkFarm;

  function show(on) {
    if (shown === on || !frame) return;
    shown = on;
    glide(() => {
      root.classList.toggle('farm-open', on);
      if (on) frame.focus({ preventScroll: true });
    }, on ? 'in' : 'out');
    farm()?.awake(on);
  }

  const host = {
    isOpen: () => shown,
    edges,
    leave(balance) {
      show(false);
      onLeave(balance);
    },
    expired() {
      drop();
      onExpired();
    },
  };
  window.arkFarmHost = host;

  /** 先载好放着，不显示。 */
  function load() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.className = 'farm-frame';
    frame.title = '缘缘农庄';
    frame.src = './farm/';
    document.body.append(frame);
  }

  /** 换账号、退出登录时扔掉，下次重新载入。 */
  function drop() {
    shown = false;
    root.classList.remove('farm-open');
    frame?.remove();
    frame = null;
  }

  return {
    load,
    drop,
    open() {
      load();
      show(true);
    },
    /** 返回键：交给农庄处理，没显示时返回 false。 */
    back() {
      if (!shown) return false;
      if (farm()) farm().back();
      else show(false);
      return true;
    },
  };
}
