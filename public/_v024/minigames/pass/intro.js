// 入场：载入画面（剪影随进度灌满）→ 标题画面，停在这里等人点 → 没登录的滑出账号面板，登录过的化开进主页。
// 登录、注册、游客的逻辑仍在 app.js，这里只负责画面。载入画面写在 index.html 里，其余内容在引用这个模块时放好，app.js 随后才去取里面的元素。
import { CAST, artOf, createIntroScene } from './intro-scene.js?v=20261230-88';
import { BIG, SMALL } from './intro-title.js?v=20261230-88';

const $ = (selector) => document.querySelector(selector);
const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
/** 载入画面最少放多久，网再快也让人看清剪影灌满。 */
const LEAST = 2300;
/** 标题落定要多久，和 intro.css 里大标题的过渡对得上；进主页的化开也按这里的时间收尾。 */
const SETTLED = 1500;
const MELT = 900;
const NOTES = ['正在接通终端', '正在读取立绘', '正在核对身份', '正在同步档案', '正在整理卡册', '准备就绪'];

const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

/** 大标题：一刀斜切成上下两半，错开一点；下面是色块里的“通行证”。 */
const titleArt = `<svg class="in-logo" viewBox="-70 -960 3110 1650" aria-hidden="true">
  <defs>
    <path id="inBig" d="${BIG.path}"/>
    <clipPath id="inUpper"><path d="M-300-1300H3400V-566L-300-248Z"/></clipPath>
    <clipPath id="inLower"><path d="M-300-206L3400-524V600H-300Z"/></clipPath>
  </defs>
  <g class="in-half in-upper"><g clip-path="url(#inUpper)"><use href="#inBig" x="28"/></g></g>
  <g class="in-half in-lower"><g clip-path="url(#inLower)"><use href="#inBig" x="-16"/></g></g>
  <g class="in-plate">
    <path class="in-plate-back" d="M32 236H1492L1436 636H-24Z"/>
    <path class="in-plate-word" transform="translate(128 556) scale(.39)" d="${SMALL.path}"/>
    <path class="in-plate-dark" d="M1492 236H${BIG.wide + 22}L${BIG.wide - 34} 636H1436Z"/>
    <text class="in-latin" x="1574" y="428" textLength="1300">YUANYUANZHUANG</text>
    <text class="in-latin in-latin-thin" x="1558" y="556" textLength="1300">PASS TERMINAL / 2026</text>
  </g>
</svg>`;

const panel = `<div class="entry-card">
  <header class="in-head"><h1 id="entryTitle">账号登录</h1><span>ACCOUNT ACCESS</span></header>
  <div class="in-body">
    <div class="auth-tabs" role="tablist" aria-label="账号方式">
      <button id="authLoginTab" class="auth-tab active" type="button" role="tab" aria-selected="true">登录</button>
      <button id="authRegisterTab" class="auth-tab" type="button" role="tab" aria-selected="false">注册</button>
    </div>
    <form id="authForm" class="auth-form" novalidate>
      <div class="auth-field">${icon('mail')}<input id="authEmail" type="email" inputmode="email" autocomplete="email" maxlength="254" placeholder="邮箱" aria-label="邮箱" required></div>
      <div class="auth-field">${icon('lock')}<input id="authPassword" type="password" autocomplete="current-password" maxlength="128" placeholder="密码" aria-label="密码" required></div>
      <div id="authConfirmWrap" class="auth-field hidden">${icon('lock')}<input id="authConfirm" type="password" autocomplete="new-password" maxlength="128" placeholder="再输一次密码" aria-label="确认密码"></div>
      <div id="authError" class="form-error" role="alert"></div>
      <button id="authSubmit" class="in-go" type="submit">登录</button>
    </form>
    <button id="guestButton" class="in-guest" type="button">先逛逛，游客进入</button>
    <div class="entry-links">
      <button id="recoverLink" class="link-btn" type="button">找回密码</button>
      <a id="entryApp" class="link-btn hidden" href="./api/app_download">下载安卓 APP</a>
    </div>
    <p class="entry-note">游客存档只存在这台设备上，之后可以绑定邮箱。</p>
  </div>
</div>`;

$('#entry .in-view').insertAdjacentHTML('afterend', `<div class="in-hud" aria-hidden="true">
    <div class="in-tag"><b>YYZ</b><span>PASS<br>TERMINAL</span></div>
    <div class="in-side">YUANYUANZHUANG PASS</div>
    <i class="in-cross in-cross-a"></i><i class="in-cross in-cross-b"></i>
  </div>
  <button id="entryTheme" class="entry-theme" type="button" aria-label="切换明暗">${icon('moon')}${icon('sun')}</button>
  ${titleArt}`);
$('#entry').insertAdjacentHTML('beforeend', `<div class="in-tap"><span>点击任意位置进入</span></div>${panel}`);

/** 每个阶段人物站在哪、多大，色块在哪、多宽；都以画面高度为 1。wide 是画面宽高比。 */
function seatFor(phase, wide, aside) {
  const broad = wide > 0.95;
  const spots = broad ? {
    load: { x: wide * 0.36, y: 0.045, tall: 0.93, slabX: wide * 0.36, slabWide: 0 },
    title: { x: wide * 0.66, y: -0.64, tall: 1.62, slabX: wide * 0.66, slabWide: 0.2 },
    auth: { x: wide * 0.3, y: -0.7, tall: 1.7, slabX: wide * 0.3, slabWide: 0.27 },
  } : {
    load: { x: wide * 0.5, y: 0.2, tall: 0.72, slabX: wide * 0.5, slabWide: 0 },
    title: { x: wide * 0.5, y: 0.02, tall: 0.96, slabX: wide * 0.52, slabWide: wide * 0.24 },
    auth: { x: wide * 0.5, y: 0.1, tall: 0.92, slabX: wide * 0.52, slabWide: wide * 0.3 },
  };
  const spot = spots[phase] || spots.title;
  return { ...spot, x: spot.x + aside * spot.tall };
}

export function createIntro() {
  const root = $('#entry');
  const refs = {
    canvas: root.querySelector('.in-view'), count: root.querySelector('.in-count b'), bar: root.querySelector('.in-bar i'),
    note: root.querySelector('.in-note'), card: root.querySelector('.entry-card'),
  };
  const actor = CAST[Math.floor(Math.random() * CAST.length)];
  let scene = null;
  let phase = '';
  let real = 0;
  let seen = 0;
  let skipped = false;
  let ticker = 0;
  let filledUp = null;
  let onTap = null;

  try {
    scene = createIntroScene(refs.canvas);
  } catch {
    scene = null; // 着色器编译不过就用静止图
  }
  if (!scene) {
    root.classList.add('in-plain');
    root.style.setProperty('--actor', `url("${artOf(actor.id).figure}")`);
  }

  function place(jump = false) {
    if (!scene) return;
    scene.aim(seatFor(phase, scene.ratio, actor.aside), jump);
    scene.refresh();
  }

  function enter(next) {
    phase = next;
    root.dataset.phase = next;
    refs.card.inert = next !== 'auth';
    if (scene && next !== 'load') scene.aim({ filled: 1, shown: 1, formed: 1 });
    place();
  }

  /** 进度条匀速往真实进度追，最快也要放够 LEAST 毫秒；点屏幕就不等了。 */
  function tick(stamp) {
    const pass = tick.last ? Math.min(80, stamp - tick.last) : 16;
    tick.last = stamp;
    seen = Math.min(real, seen + (skipped || quiet.matches ? 1 : pass / LEAST));
    const percent = Math.round(seen * 100);
    refs.count.textContent = String(percent).padStart(3, '0');
    refs.bar.style.transform = `scaleX(${seen})`;
    refs.note.textContent = NOTES[Math.min(NOTES.length - 1, Math.floor(seen * (NOTES.length - 1)))];
    scene?.aim({ filled: seen });
    if (seen >= 1) filledUp?.();
    else ticker = requestAnimationFrame(tick);
  }

  function wake() {
    scene?.start(quiet.matches);
  }

  function sleep() {
    cancelAnimationFrame(ticker);
    scene?.stop();
  }

  root.addEventListener('click', (event) => {
    if (event.target.closest('.entry-theme, .entry-card')) return;
    if (phase === 'load') skipped = true;
    else if (onTap) onTap();
    else if (phase === 'title') enter('auth');
    else if (phase === 'auth' && scene?.ratio <= 0.95) enter('title');
  });
  root.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse') scene?.lookAt(event.clientX / window.innerWidth * 2 - 1, 1 - event.clientY / window.innerHeight * 2);
  });
  window.addEventListener('resize', () => root.classList.contains('hidden') || place());
  document.addEventListener('keydown', (event) => {
    if (root.classList.contains('hidden') || (event.key !== 'Enter' && event.key !== ' ')) return;
    if (phase !== 'load' && phase !== 'title') return;
    event.preventDefault();
    root.click();
  });

  return {
    /** 打开页面时调用：接着页面里的第一帧放载入画面，同时去取立绘。 */
    start() {
      enter('load');
      place(true);
      wake();
      ticker = requestAnimationFrame(tick);
      const urls = artOf(actor.id);
      const jobs = scene ? Object.keys(urls).map((name) => scene.load(name, urls[name]).catch(() => {})) : [];
      Promise.all(jobs.slice(0, 2)).then(() => scene?.aim({ formed: 1 }));
      return Promise.race([Promise.all(jobs), pause(6000)]).then(() => this.progress(0.45));
    },
    /** 真实进度，0–1，只增不减。 */
    progress(value) {
      real = Math.max(real, value);
    },
    /** 等进度条走满。 */
    full() {
      real = 1;
      return seen >= 1 ? Promise.resolve() : new Promise((resolve) => {
        filledUp = resolve;
      });
    },
    /** 显示标题画面；direct 为真直接到账号面板（退出登录、登录过期）。 */
    show(direct = false) {
      root.classList.remove('hidden', 'in-away');
      enter(direct || quiet.matches ? 'auth' : 'title');
      wake();
    },
    /**
     * 离开入场画面：swap 先在底下把主页换好，画面再推近、化开，露出来的就是已经画完的主页。
     * hold 为真时停在标题画面让人看，点一下才走；主页趁这段时间备好，点了马上能进。
     */
    async leave(swap, hold = false) {
      if (root.classList.contains('hidden')) {
        swap();
        return;
      }
      const game = $('#game');
      game.inert = true;
      const tapped = hold ? new Promise((resolve) => { onTap = resolve; }) : null;
      if (hold) {
        enter('title');
        await Promise.race([tapped, pause(SETTLED)]);
      }
      try {
        swap();
        await tapped;
      } finally {
        onTap = null;
        game.inert = false;
      }
      if (!quiet.matches) {
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        root.classList.add('in-away');
        game.classList.add('arriving');
        await pause(MELT);
      }
      sleep();
      root.classList.add('hidden');
      root.classList.remove('in-away');
      game.classList.remove('arriving');
    },
    setDark(dark) {
      scene?.setDark(dark);
    },
  };
}
