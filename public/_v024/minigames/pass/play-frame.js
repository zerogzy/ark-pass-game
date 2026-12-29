// 把农庄和两个新玩法（farm/、duel/、expedition/，都是单独的网页）嵌在主页里，点开马上显示，回来也不用重新载入主页。
// 农庄进了主页就趁空闲先载好；两个新玩法只先取脚本和样式，点开时先放一个外框，用过后留着，同时只留一个。
// 那边的对接：农庄在 farm/js/app.js 的 host，新玩法在 play/host.js；直接打开它们的网址时照样是完整的网页。
import { glide } from './motion.js?v=20261230-87';

const root = document.documentElement;
/** 刘海和手势条留的边，嵌在里面的网页读不到，由主页量好了告诉它。 */
const EDGES = ['top', 'right', 'bottom', 'left'];

const FARM = { farm: { title: '缘缘农庄', src: './farm/' } };
const PLAY = {
  duel: { title: '九宫对弈', src: './duel/' },
  expedition: { title: '残响远征', src: './expedition/' },
};

function edges() {
  const probe = document.createElement('i');
  probe.style.cssText = `position:fixed;visibility:hidden;padding:${EDGES.map((side) => `env(safe-area-inset-${side}, 0px)`).join(' ')}`;
  document.body.append(probe);
  const style = getComputedStyle(probe);
  const found = Object.fromEntries(EDGES.map((side) => [side, style.getPropertyValue(`padding-${side}`)]));
  probe.remove();
  return found;
}

/** 玩法的网页还没载好时先看到的外框，样子和 play/shell.css 的顶栏、骨架一致。 */
function createCover(mode, title, onLeave) {
  const cover = document.createElement('div');
  cover.className = 'play-cover';
  cover.dataset.mode = mode;
  cover.innerHTML = `<header><button type="button" aria-label="返回">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
      <img src="./face.webp?v=20261230-87" alt=""><b>${title}</b>
    </button></header>
    <div><i></i><i></i><i></i></div>`;
  cover.querySelector('button').addEventListener('click', onLeave);
  return cover;
}

/**
 * 一个放网页的位置，同时只放一个网页。name 决定样式名（name-frame、name-open），
 * hostKey 是主页给里面用的对接口的名字，pageKey 是里面给主页用的。covered 为真时没载好先放外框，info 是另外告诉里面的东西。
 */
function createSlot({ name, hostKey, pageKey, pages, covered = false, info = {}, onLeave, onExpired, onFail }) {
  const openClass = `${name}-open`;
  let frame = null;
  let cover = null;
  let current = '';
  let shown = false;

  function page() {
    try {
      return frame?.contentWindow?.[pageKey];
    } catch {
      return undefined; // 没载成功，停在浏览器自己的出错页上
    }
  }

  function show(on) {
    if (shown === on || !frame) return;
    shown = on;
    glide(() => {
      root.classList.toggle(openClass, on);
      if (on) frame.focus({ preventScroll: true });
    }, on ? 'in' : 'out');
    page()?.awake(on);
  }

  function uncover() {
    cover?.remove();
    cover = null;
    frame?.classList.remove('is-loading');
  }

  /** 先载好放着，不显示。 */
  function load(key = Object.keys(pages)[0]) {
    if (frame && current === key) return;
    drop();
    current = key;
    const { title, src } = pages[key];
    const next = document.createElement('iframe');
    next.className = `${name}-frame`;
    next.title = title;
    next.src = src;
    if (covered) {
      next.classList.add('is-loading');
      cover = createCover(key, title, () => show(false));
      document.body.append(cover);
      next.addEventListener('load', () => {
        if (frame !== next || page()) return;
        const open = shown;
        drop();
        if (open) onFail(`${title}没有打开，稍后再试。`);
      });
    }
    frame = next;
    document.body.append(next);
  }

  /** 换账号、退出登录时扔掉，下次重新载入。 */
  function drop() {
    shown = false;
    root.classList.remove(openClass);
    uncover();
    frame?.remove();
    frame = null;
  }

  window[hostKey] = {
    ...info,
    isOpen: () => shown,
    edges,
    ready: uncover,
    leave(balance) {
      show(false);
      onLeave(balance);
    },
    expired() {
      drop();
      onExpired();
    },
  };

  return {
    load,
    drop,
    open(key) {
      load(key);
      show(true);
    },
    /** 返回键：交给里面的网页处理，没显示时返回 false。 */
    back() {
      if (!shown) return false;
      if (page()) page().back();
      else show(false);
      return true;
    },
  };
}

let warmed = false;
/** 趁空闲把新玩法的网页和它引用的脚本、样式先取一遍放进缓存，点开时就不用等网络。取不到也没关系。 */
async function warm() {
  if (warmed || navigator.connection?.saveData) return;
  warmed = true;
  const files = new Set();
  const grab = async (url) => (await fetch(url, { priority: 'low' })).text();
  try {
    for (const { src } of Object.values(PLAY)) {
      const base = new URL(src, location.href);
      const page = new DOMParser().parseFromString(await grab(base), 'text/html');
      for (const node of page.querySelectorAll('link[rel="stylesheet"], link[rel="modulepreload"], link[rel="preload"], script[src]')) {
        files.add(new URL(node.getAttribute('href') || node.getAttribute('src'), base).href);
      }
    }
    for (const url of files) await grab(url);
  } catch {
    warmed = false; // 下次进主页再试
  }
}

/**
 * onLeave(balance) 在回到主页时调用，balance 是里面最新的缘元；onExpired() 在登录过期时调用；onFail(提示) 在新玩法没打开时调用。
 * player()、balance() 给新玩法用：现在的玩家编号和缘元。
 */
export function createFrames({ onLeave, onExpired, onFail, player, balance }) {
  const farm = createSlot({ name: 'farm', hostKey: 'arkFarmHost', pageKey: 'arkFarm', pages: FARM, onLeave, onExpired });
  const play = createSlot({
    name: 'play', hostKey: 'arkPlayHost', pageKey: 'arkPlay', pages: PLAY, covered: true, info: { player, balance }, onLeave, onExpired, onFail,
  });

  return {
    /** 是嵌在主页里的网页就打开，返回 true；其他页面返回 false。 */
    open(view) {
      if (view in FARM) farm.open(view);
      else if (view in PLAY) play.open(view);
      else return false;
      return true;
    },
    /** 进了主页以后趁空闲准备：农庄整个载好，新玩法只取文件。 */
    prepare() {
      farm.load();
      const idle = window.requestIdleCallback || ((run) => setTimeout(run, 1500));
      idle(warm, { timeout: 6000 });
    },
    drop() {
      farm.drop();
      play.drop();
    },
    back: () => farm.back() || play.back(),
  };
}
