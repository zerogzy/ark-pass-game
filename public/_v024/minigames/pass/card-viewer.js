/**
 * 通行证检视：仓库、图鉴、抽卡结果和公开展示页共用。
 *
 * 用的是开盒时那张立体通行证（pass-model.js）。拖动旋转，点一下翻面，双指或滚轮放大；
 * 放大后拖动是平移，用来看磨损。没有 WebGL2 时换成平面版，仍能翻面和看到划痕。
 */
import { FINISHES, PRISM_TINTS, WEAR_GRADES, colorOf, finishOf, flatMarks, seatOf, seedOf, stageOf, starsOf, toneOf, wearGrade } from './pass-traits.js?v=20261229-85';
import { coverSystemBars } from './motion.js?v=20261229-85';
import { openShare } from './share-card.js?v=20261229-85';
import { quality } from './quality.js?v=20261229-85';

const loadStage = () => Promise.all([import('./pass-inspect.js?v=20261229-85'), import('./pass-press.js?v=20261229-85')]);

/** 进了页面、画面稳下来以后调用：趁空闲把模型代码、后台线程和着色器都备好，点开第一张卡就不用等。 */
export function warmViewer() {
  loadStage().then(([, { openPress }]) => {
    openPress();
    return import('./pass-pool.js?v=20261229-85');
  }).then(({ warmPool }) => warmPool()).catch(() => {});
}
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const svg = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const ICON = {
  back: svg('M15 5l-7 7 7 7'),
  share: svg('M12 15V4M8 7.500 12 3.500l4 4M6 11H5v9h14v-9h-1'),
  flip: svg('M12 4v16M8.500 7H4v10h4.500M15.500 7H20v10h-4.500'),
  light: svg('M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400'),
  close: svg('M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 20 20M10.500 8v5M8 10.500h5'),
};
const pad = (value, width) => String(value ?? '').padStart(width, '0');
/** 伤痕的种子由卡号和钢印号决定，开盒、仓库和展示页看到的一致。 */
export const passSeed = (key, serial) => seedOf(`${key}#${Number(serial) || 0}`);

let active = null;

/** 一张卡在检视里的样子：抽到时的分档、款式、磨损和伤痕，以及 passArt() 要的那份说明 spec。 */
function looksOf(card, item) {
  const held = item && (item.instance_id != null || item.serial_number != null) ? item : null;
  const rarity = held?.rarity || card.rarity || 'common'; // 干员的分档会调整，已经抽到的卡保持当时的样子
  const wear = held ? Number(held.wear_float) || 0 : 0;
  const seed = passSeed(card.key, held?.serial_number);
  const tone = toneOf({ ...card, rarity });
  const style = finishOf(tone, held, seed);
  const spec = {
    rarity,
    stars: card.stars,
    prism: card.prism,
    finish: style,
    name: card.name || '',
    title: card.title,
    sub: held ? `No.${pad(held.serial_number, 4)}` : '',
    image: card.face || card.art,
    serial: held?.serial_number,
    fallback: `./media/cards/${card.id}.jpg`,
    cutout: card.art,
    pair: card.pair,
    wear,
    seed,
  };
  return { held, rarity, wear, tone, style, spec };
}

/** 按下去就先备着的那张卡。 */
let early = null;

/** 备一张卡的贴图；和刚才按下时备的是同一张就直接接着用。 */
async function artFor(spec) {
  const name = JSON.stringify(spec);
  const ready = early;
  early = null;
  if (ready?.name === name) return ready.art;
  const [, { passArt }] = await loadStage();
  return passArt(spec);
}

/**
 * 手指按在卡上、还没松开就开始备卡，点击算数的时候已经做了一截。find(按到的元素) 返回 { card, item }，按的不是卡返回空。
 * 按下就滑走的是在翻列表，不备。
 */
export function readyOnPress(find) {
  let timer = 0;
  const cancel = () => clearTimeout(timer);
  document.addEventListener('pointerdown', (event) => {
    cancel();
    const hit = event.isPrimary && !active && find(event.target);
    if (!hit?.card) return;
    timer = setTimeout(async () => {
      const [, { passArt }] = await loadStage();
      const { spec } = looksOf(hit.card, hit.item);
      const name = JSON.stringify(spec);
      if (early?.name === name || active) return;
      early = { name, art: passArt(spec) };
    }, 30);
  }, { passive: true, capture: true });
  for (const type of ['pointercancel', 'scroll']) document.addEventListener(type, cancel, { passive: true, capture: true });
}

/** 平面版：两张图叠在一起翻面，盖一层划痕。 */
function flatStage(stage, art, [front, rear]) {
  const board = document.createElement('div');
  board.className = 'cv-flat';
  for (const [index, canvas] of [front, rear].entries()) {
    const side = document.createElement('div');
    // 褪色要加在每一面上：加在整块上浏览器会把两面压成一层，翻过去看到的还是正面。
    side.style.filter = `sepia(${(art.wear * 0.4).toFixed(2)}) saturate(${(1 - art.wear * 0.35).toFixed(2)})`;
    side.append(canvas, flatMarks(art.seed + index * 977, art.wear));
    board.append(side);
  }
  stage.replaceChildren(board);
  const flip = () => board.classList.toggle('back');
  stage.onclick = flip;
  return {
    flip,
    snapshot(width, height) {
      const canvas = Object.assign(document.createElement('canvas'), { width, height });
      const tall = height * 0.88;
      canvas.getContext('2d').drawImage(front, (width - tall / 2) / 2, height * 0.08, tall / 2, tall);
      return canvas;
    },
    dispose: () => stage.replaceChildren(),
  };
}

/** 文字大约多宽，以一个英文字母为 1，用来定字号；汉字更宽。 */
const spanOf = (text) => [...text].reduce((sum, char) => sum + (char > '\u2e80' ? 1.6 : 1), 0);

function factsOf({ card, context, owned }) {
  const issue = Number(card.issue || card.number || 0);
  return [
    ['期数', issue ? `第 ${pad(issue, 2)} 期` : '混盒'],
    ['阶段', card.hidden ? '精二大隐藏' : stageOf(card)],
    ['来自', context.boxLabel || (owned ? '仓库' : '图鉴')],
  ];
}

function wearBlock(item) {
  if (!item) return '<p class="cv-note">还没有这张通行证，看到的是全新的样子。</p>';
  const wear = Math.min(1, Math.max(0, Number(item.wear_float) || 0));
  const raw = Math.min(5, Math.max(0.000001, wear * 5)).toFixed(6);
  const marks = WEAR_GRADES.slice(1).map(({ low }) => `<u style="left:${low * 100}%"></u>`).join('');
  return `<div class="cv-wear">
    <p><b>${wearGrade(wear)}</b><span>磨损 ${raw}</span><small>${(wear * 100).toFixed(2)}%</small></p>
    <div class="cv-scale" aria-hidden="true">${marks}<i style="left:${(wear * 100).toFixed(2)}%"></i></div>
  </div>`;
}

/** 打开检视。card 是图鉴里的卡，item 是仓库里的那一张；没有 item 时按全新的展示。 */
export function openCardViewer({ card, item = null, context = {}, onClose = null } = {}) {
  if (!card) return null;
  active?.close(false);
  const { held, rarity, wear, tone, style, spec } = looksOf(card, item);
  const owned = context.owned ?? Boolean(held);
  const { name: title } = spec;
  const finish = FINISHES[tone][style];
  const color = colorOf(card, rarity);
  const stars = starsOf(card);

  const root = document.createElement('div');
  root.className = tone === 'prism' ? 'cv cv-prism' : tone === 'ultimate' ? 'cv cv-crimson' : 'cv'; // 大隐藏有自己的展台底色
  root.tabIndex = -1;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', `${title} 通行证检视`);
  root.style.setProperty('--tier', color);
  if (card.prism) root.style.setProperty('--badge', `linear-gradient(100deg, ${PRISM_TINTS.join(', ')})`);
  root.innerHTML = `
    <header class="cv-head">
      <button type="button" data-close aria-label="返回">${ICON.back}</button>
      <button type="button" data-share aria-label="分享">${ICON.share}</button>
    </header>
    <div class="cv-stage"><span class="cv-word" style="--n:${Math.max(4, spanOf(title))}" aria-hidden="true">${esc(title)}</span><div class="cv-poster"><img src="${esc(card.thumb || spec.image)}" alt=""></div></div>
    <p class="cv-hint" aria-hidden="true">拖动旋转 · 点击翻面 · 双指放大</p>
    <div class="cv-tools" role="group" aria-label="检视方式">
      <button type="button" data-tool="flip">${ICON.flip}翻面</button>
      <button type="button" data-tool="light" aria-pressed="false">${ICON.light}对光</button>
      <button type="button" data-tool="close" aria-pressed="false">${ICON.close}看磨损</button>
    </div>
    <section class="cv-info">
      <div class="cv-title">
        <div>
          <p class="cv-tier"><b>${stars}</b><span>${stageOf(card)} · ${finish}</span>${owned ? '' : `<span>${held ? '已自动售卖' : '未拥有'}</span>`}</p>
          <h1 style="--w:${Math.max(...title.split(/\s+/).map(spanOf))}">${esc(title)}</h1>
        </div>
        ${held ? `<p class="cv-serial"><small>钢印</small><b>${pad(held.serial_number, 4)}</b></p>` : ''}
      </div>
      ${wearBlock(held)}
      <dl class="cv-facts">${factsOf({ card, context, owned }).map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
      ${context.note ? `<p class="cv-note">${esc(context.note)}</p>` : ''}
    </section>
    <p class="cv-toast" role="status" aria-live="polite"></p>`;
  document.body.append(root);
  coverSystemBars(true);
  document.body.classList.add('card-viewer-open');
  const find = (selector) => root.querySelector(selector);
  const stage = find('.cv-stage');
  const poster = find('.cv-poster');
  // 垫图用列表里的小图，和立体的是同一套画法，摆在立体通行证要出现的位置；立体的没好之前有光从上面扫过。
  const seat = seatOf(stage.clientWidth, stage.clientHeight);
  for (const key of ['width', 'height', 'top']) poster.style[key] = `${seat[key]}px`;
  const cover = poster.firstElementChild;
  cover.addEventListener('error', () => {
    cover.src = `./media/cards/${card.id}.jpg`;
  }, { once: true });
  const back = document.activeElement;

  let viewer = null;
  let toastTimer;
  const toast = (text) => {
    clearTimeout(toastTimer);
    find('.cv-toast').textContent = text;
    toastTimer = setTimeout(() => {
      find('.cv-toast').textContent = '';
    }, 1800);
  };
  const press = (tool, on) => find(`[data-tool="${tool}"]`).setAttribute('aria-pressed', String(on));

  function close(notify = true) {
    if (active !== handle) return;
    active = null;
    clearTimeout(toastTimer);
    document.removeEventListener('keydown', onKey, true);
    viewer?.dispose();
    root.remove();
    coverSystemBars(false);
    document.body.classList.remove('card-viewer-open');
    back?.focus?.({ preventScroll: true });
    if (notify) onClose?.();
  }

  let closeShare = null;
  function share() {
    if (closeShare || !viewer) return;
    const state = held ? `No.${pad(held.serial_number, 4)} · ${wearGrade(wear)} ${(wear * 100).toFixed(2)}%` : '图鉴预览';
    closeShare = openShare(root, {
      title, tier: `${stars} · ${finish}`, color, tints: card.prism ? PRISM_TINTS : null, lines: [state, '缘缘庄通行证'],
    }, `${title}（${stageOf(card)}） · ${stars}（${finish}） · ${state} | 缘缘庄通行证`, (width, height) => viewer.snapshot(width, height), {
      toast,
      onClose() {
        closeShare = null;
        find('[data-share]').focus({ preventScroll: true });
      },
    });
  }

  const tools = {
    flip: () => viewer?.flip(),
    light: () => viewer?.light && press('light', viewer.light()),
    close: () => viewer?.closeUp && press('close', viewer.closeUp()),
  };
  function onKey(event) {
    if (event.key === 'Escape') handle.back();
    else if (closeShare && event.key !== 'Tab') return;
    else if (event.key === 'f' || event.key === 'F') tools.flip();
    else if (event.key === 'Tab') {
      const items = [...(root.querySelector('.cv-share') || root).querySelectorAll('button:not(:disabled, [hidden])')];
      const edge = event.shiftKey ? items[0] : items.at(-1);
      if (document.activeElement !== edge) return;
      (event.shiftKey ? items.at(-1) : items[0]).focus();
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }
  document.addEventListener('keydown', onKey, true);
  root.addEventListener('click', (event) => {
    const { dataset } = event.target.closest('button') || {};
    if (!dataset || event.target.closest('.cv-share')) return;
    if (dataset.close !== undefined) close();
    else if (dataset.share !== undefined) share();
    else tools[dataset.tool]?.();
  });

  const handle = {
    close,
    /** 返回键：先收起分享面板，再关检视。 */
    back: () => (closeShare ? closeShare() : close()),
  };
  active = handle;
  root.focus({ preventScroll: true });

  /** 摆上立体的通行证；again 表示画面丢过一次，这是重摆。 */
  async function mount(again = false) {
    const [[{ createInspect }, { fineArt }], art] = await Promise.all([loadStage(), artFor(spec)]);
    if (active !== handle) return;
    // 平面版要在页面里另做一份：后台线程交回来的是给显卡用的像素。
    const flat = async () => {
      const { composeArt, flatFaces } = await import('./pass-art.js?v=20261229-85');
      const own = await composeArt(spec);
      if (active !== handle) return;
      viewer = flatStage(stage, own, flatFaces(own));
      for (const tool of ['light', 'close']) find(`[data-tool="${tool}"]`).disabled = true;
    };
    // 等垫图弹到位、停稳了，立体的在同一个位置淡入，再把垫图撤掉；这期间两张都不动，叠在一起看不出来。
    const onReady = async () => {
      await Promise.allSettled(poster.getAnimations().map(({ finished }) => finished));
      stage.classList.add('live');
      await new Promise((resolve) => setTimeout(resolve, 200));
      poster.remove();
    };
    // 浏览器中途收走画面时重摆一次，再丢就换平面版。
    const lost = () => {
      viewer = null;
      for (const tool of ['light', 'close']) press(tool, false);
      setTimeout(() => active === handle && (again ? flat() : mount(true)), 500);
    };
    try {
      viewer = createInspect(stage, art, { color, onZoom: (on) => press('close', on), onReady, lost, fine: quality().hd ? fineArt(spec) : null });
    } catch (error) {
      console.warn('3D 检视不可用，改用平面版：', error.message);
      await flat();
    }
  }
  mount().catch((error) => {
    // 模型代码没取回来：留着原画，翻面这些按钮先停用。
    console.warn('检视加载失败：', error.message);
    for (const button of root.querySelectorAll('[data-tool]')) button.disabled = true;
  });
  return handle;
}

export const isCardViewerOpen = () => Boolean(active);

/** 返回键：收起分享面板或关闭检视器；本来就没打开返回 false。 */
export function closeCardViewer() {
  if (!active) return false;
  active.back();
  return true;
}
