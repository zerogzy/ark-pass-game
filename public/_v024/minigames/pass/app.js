import { closeCardViewer, isCardViewerOpen, openCardViewer, passSeed } from './card-viewer.js?v=20261229-79';
import { createMarketView } from './market.js?v=20261229-79';
import { createHomeView } from './home.js?v=20261229-79';
import { coatOf } from './box-art.js?v=20261229-79';
import { createDrawStage } from './draw-stage.js?v=20261229-79';
import { playReveal, preloadReveal } from './reveal.js?v=20261229-79';
import { createUpdater } from './update.js?v=20261229-79';
import { avatarElement } from './avatar.js?v=20261229-79';
import { openProfileEditor } from './profile-edit.js?v=20261229-79';
import { copyText } from './copy.js?v=20261229-79';
import { createTabGlide, glide, setSystemBars } from './motion.js?v=20261229-79';
import { FINISHES, TIERS, TIER_NAME, finishOf, rankOf, stageOf, starCount, starsOf, tierClass, toneOf, wearGrade } from './pass-traits.js?v=20261229-79';

const $ = (selector, root = document) => root.querySelector(selector);

const DEFAULT_AUTO_SELL = {
  enabled: false,
  tiers: {
    common: { enabled: true, keep_wear_lt: 0 },
    rare: { enabled: true, keep_wear_lt: 0.9 },
    epic: { enabled: true, keep_wear_lt: 0.9 },
    legendary: { enabled: false, keep_wear_lt: 0.7 },
    ultimate: { enabled: false, keep_wear_lt: 0.7 },
  },
  protect_serial_lte: 10,
  protect_heavy: false,
  keep_last: false,
};

const GUIDE_SLIDES = [
  {
    badge: '农庄',
    title: '缘缘农庄开张',
    desc: '种田、养鱼、开客栈，还能去好友家串门',
    cta: '去种田',
    action: 'farm',
  },
  {
    badge: '赛事',
    title: '缘缘庄杯周赛',
    desc: '周末晚 8 点开赛，冠军领取限定外观',
    cta: '立即报名',
    detail: '缘缘庄杯周赛报名信息：周末晚 8 点开赛，冠军可领取限定外观。\n赛事入口筹备中，敬请期待。',
  },
  {
    badge: '股市',
    title: '模拟股市开盘',
    desc: '15 个标的 · 最高 50 倍杠杆 · 小心诱多诱空',
    cta: '进场看盘',
    action: 'market',
  },
  {
    badge: '活动',
    title: '冬日签到',
    desc: '12.20 - 12.31 · 累计领取 800 缘元',
    cta: '查看活动',
    detail: '冬日签到：12.20 - 12.31 活动期间，累计签到可领取 800 缘元。\n活动入口筹备中，敬请期待。',
  },
  {
    badge: '公告',
    title: '「通行证抽卡」页面调整说明',
    desc: '新的引导页与通行证入口已上线',
    cta: '查看公告',
    detail: '新版引导页已上线：首页提供活动广告、系统公告和活动入口。\n抽卡入口在底部导航，抽卡改为每次独立概率。',
  },
  {
    badge: '通行证',
    title: '缘缘庄通行证',
    desc: '十连抽 · 每日精选 · 现在就去抽卡',
    cta: '前往抽卡',
    action: 'draw',
  },
];

const GUIDE_NOTICES = [
  {
    kind: '更新',
    title: '星级改为官方星级，六星红卡和棱彩卡改为大隐藏',
    date: '12.29',
    detail: '卡面和界面上的星星改为干员的官方星级，从 1 星到 6 星；同一位干员的精一和精二星级相同，另外标明阶段。\n红色和白色棱彩的六星卡改为大隐藏：抽到六星干员或阿米娅的精二，并且出了特殊款式时，才有机会变成大隐藏，概率见抽卡页的概率说明。大隐藏不会被自动售卖。\n图鉴总数改为 784 款，不含大隐藏；抽到过的大隐藏会显示在图鉴里。\n已经拿到的通行证都还在，磨损和回收价不变。\n大隐藏的默认款式也有了立体感，猩红、日冕和流火重新做过。红色大隐藏不再有特殊款式，棱彩的只留幻晶；取消的款式里，熔金换成日冕，红卡的换回猩红，棱彩的换成幻晶。\n挂带改为从卡顶的长孔里穿过去。\n猩红再次重做：背景压成深红，一道道红光慢慢淌下来，人物带一圈轮廓光，歪过去背景会泛金；还有一滴滴血贴着卡面滑下来，走走停停，滑过就没了，不挡脸和字。\n点开看的卡面不再切画面：所有的卡，画面和人物的腿一直铺到卡底，没有单独一块文字栏，下面也不压暗；精一换成了全身立绘，从头到脚都有，棱彩卡下面也不再淡成白纸（列表里的小图不变）。\n名字、钢印号这些字和右上角的星星是最上面的一层，做成有厚度的立体样子，转动卡片时会错开、露出侧面，影子留在卡面上，所有的卡都有。字重新排过，整体放大了；星星比原来大了近一半，换成更浓更亮的颜色，每颗镶一圈亮边，用旧了也不容易发灰；名字和钢印号的侧边镶成金色（6 星精二和猩红卡）、彩虹色（棱彩卡）或钢蓝色。画面本身前后错开的，仍然是特殊款式和大隐藏。\n猩红卡的人物从头到脚都是原来的颜色，背景从上到下一样红，腿上不再有横着的分界线和过渡。',
  },
  {
    kind: '更新',
    title: '农庄换成新版，多了加工台、游商和客栈营业',
    date: '12.29',
    detail: '农庄搬到单独的页面，从底部导航进入。收成先在加工台做成半成品，再到客栈做菜招待客人；游商会定期上门收购。\n作物不会枯死，离线时照常生长。施肥把剩下的时间减半，每茬一次。\n旧农庄的存档会自动换过来：互相关注的变成好友，只有一方关注的变成待处理的申请。',
  },
  {
    kind: '更新',
    title: '五星干员全部有了六星卡',
    date: '12.28',
    detail: '六星卡从 24 张增加到 278 张：139 位有五星卡的干员，每位都有红色和白色棱彩两种。\n每一期卡池现在都能抽到六星卡，六星的总概率不变，概率见抽卡页的概率说明。',
  },
  {
    kind: '更新',
    title: '钢印号改为随机，同一款不会重复',
    date: '12.28',
    detail: '新抽到的通行证，钢印号从 0001 到 9999 随机，同一款不会重复，号码越小越难出，0520、1314 这类有特殊含义的号也更难出。\n小于 0100 的钢印只出现在特殊款式上。\n已经拿到的通行证，钢印号不变。\n六星红卡和棱彩卡的默认款式改名为「猩红」和「殿堂」。',
  },
  {
    kind: '更新',
    title: '卡面换新，改为 2–6 星，新增六星卡',
    date: '12.27',
    detail: '通行证改用星级，从 ★★ 到 ★★★★★★。\n新增 24 张六星卡：12 位干员各有红色和白色棱彩两种，混盒池和有六星卡的单期池都能抽到，概率见抽卡页的概率说明。\n全部卡面换新；每抽有小概率出特殊款式，成色更好，磨损最高 50%。\n仓库、图鉴等处的干员名字改用中文。',
  },
  {
    kind: '更新',
    title: '逐张揭晓、十二种卡面工艺，界面全面翻新',
    date: '12.27',
    detail: '十连、百连改为一张张翻开，点一下看下一张，点跳过直接看全部。\n三星以上各有四种工艺：镭射、极光、星河、日冕、流火等，检视和开盒时的光效都不同。\n通行证可以生成图片分享或保存。登录页跟随系统明暗，换了新图标，页面切换更顺。\n农庄修复田地状态错乱，牧场可以放走动物。',
  },
  {
    kind: '更新',
    title: '农庄开张，股市和通行证检视换新',
    date: '12.27',
    detail: '农庄上线：种田、养殖、鱼塘、客栈和好友串门，每天最多净赚 300 缘元，做完当日庄务另领 80。\n股市改版：行情列表带当日走势，新增分时图、布林带、MACD、RSI、KDJ、自选和全屏看图。\n通行证检视改为立体实物，磨损会直接显示在卡面上，三星以上带镭射效果。',
  },
  {
    kind: '公告',
    title: '「通行证抽卡」页面调整说明',
    date: '12.24',
    detail: '引导页、轮播位和系统公告已加入首页；抽卡入口在底部导航。',
  },
  {
    kind: '更新',
    title: '12 月 24 日例行维护公告',
    date: '12.21',
    detail: '12 月 24 日例行维护：账号、抽卡、图鉴与自动售卖数据已同步；测试数据已清理。',
  },
  {
    kind: '活动',
    title: '冬日签到开始，累计领 800 缘元',
    date: '12.20',
    detail: '12.20 - 12.31 活动期间，累计签到可领取 800 缘元。活动入口筹备中。',
  },
];

const GUIDE_EVENTS = [
  {
    badge: '每日',
    title: '每日签到与低保',
    period: '每天 0 点刷新 · 50 缘元起',
    detail: '每天签到领 50 缘元，有机会额外多领，最多 20 缘元。余额低于 20 且没有持仓时，每周可领 100 缘元低保。',
    action: 'welfare',
  },
  {
    badge: '签到',
    title: '冬日签到',
    period: '12.20 - 12.31 · 领 800 缘元',
    detail: '12.20 - 12.31 活动期间，累计签到可领取 800 缘元。活动入口筹备中。',
  },
  {
    badge: '抽奖',
    title: '幸运轮盘',
    period: '12.15 - 12.25 · 每日免费 1 次',
    detail: '12.15 - 12.25 活动期间，每日免费参与 1 次幸运轮盘。活动入口筹备中。',
  },
];

const SHOWCASE_CARD_IDS = [
  'char_002_amiya',
  'char_113_cqbw',
  'char_400_weedy',
  'char_010_chen',
  'char_003_kalts',
  'char_4247_oxi',
];

// 仓库和图鉴是二级页面，底部导航上归在「我的」。
const SUB_VIEWS = new Set(['inventory', 'collection']);

const refs = {
  boot: $('#boot'),
  entry: $('#entry'),
  game: $('#game'),
  content: $('.content'),
  authLoginTab: $('#authLoginTab'),
  authRegisterTab: $('#authRegisterTab'),
  authForm: $('#authForm'),
  authEmail: $('#authEmail'),
  authPassword: $('#authPassword'),
  authConfirmWrap: $('#authConfirmWrap'),
  authConfirm: $('#authConfirm'),
  authError: $('#authError'),
  authSubmit: $('#authSubmit'),
  guestButton: $('#guestButton'),
  recoverLink: $('#recoverLink'),
  balanceWrap: $('#balanceWrap'),
  balanceButton: $('#balanceButton'),
  balance: $('#balance'),
  balancePopover: $('#balancePopover'),
  balanceExact: $('#balanceExact'),
  playerLine: $('#playerLine'),
  bindButton: $('#bindButton'),
  deleteGuestButton: $('#deleteGuestButton'),
  logoutButton: $('#logoutButton'),
  meAvatar: $('#meAvatar'),
  meName: $('#meName'),
  meStats: $('#meStats'),
  meInventory: $('#meInventory'),
  meCollection: $('#meCollection'),
  meAutoSell: $('#meAutoSell'),
  fullscreenButton: $('#fullscreenButton'),
  themeToggle: $('#themeToggle'),
  entryTheme: $('#entryTheme'),
  themeWash: $('#themeWash'),
  navLinks: [...document.querySelectorAll('.tab-link')],
  viewGuide: $('#view-guide'),
  guideTrack: $('#guideTrack'),
  guideCarousel: $('.guide-carousel'),
  guideViewport: $('.guide-carousel-viewport'),
  guideDots: $('#guideDots'),
  guideCounter: $('#guideCounter'),
  noticeList: $('#noticeList'),
  noticeMore: $('#noticeMore'),
  eventList: $('#eventList'),
  eventMore: $('#eventMore'),
  viewDraw: $('#view-draw'),
  viewMarket: $('#view-market'),
  viewInventory: $('#view-inventory'),
  viewCollection: $('#view-collection'),
  viewMe: $('#view-me'),
  poolList: $('#poolList'),
  drawPoolNote: $('#drawPoolNote'),
  drawTitle: $('#drawTitle'),
  drawLede: $('#drawLede'),
  drawBox: $('#drawBox'),
  drawShowcase: $('#drawShowcase'),
  drawRoster: $('#drawRoster'),
  drawRosterLit: $('#drawRosterLit'),
  drawCodexBtn: $('#drawCodexBtn'),
  singleBtn: $('#singleBtn'),
  tenBtn: $('#tenBtn'),
  manyBtn: $('#manyBtn'),
  drawWarehouseBtn: $('#drawWarehouseBtn'),
  autoSellBtn: $('#autoSellBtn'),
  oddsBtn: $('#oddsBtn'),
  drawResultsPanel: $('#drawResultsPanel'),
  drawResultsClose: $('#drawResultsClose'),
  resultSummary: $('#resultSummary'),
  results: $('#results'),
  inventorySummary: $('#inventorySummary'),
  inventoryList: $('#inventoryList'),
  collectionSummary: $('#collectionSummary'),
  collectionIssue: $('#collectionIssue'),
  collectionGrid: $('#collectionGrid'),
  collectionShowcase: $('#collectionShowcase'),
  drawConfirm: $('#drawConfirm'),
  drawConfirmTitle: $('#drawConfirmTitle'),
  drawConfirmPool: $('#drawConfirmPool'),
  drawConfirmCost: $('#drawConfirmCost'),
  drawConfirmLeft: $('#drawConfirmLeft'),
  drawConfirmClose: $('#drawConfirmClose'),
  drawConfirmCancel: $('#drawConfirmCancel'),
  drawConfirmOk: $('#drawConfirmOk'),
  modal: $('#modal'),
  modalTitle: $('#modalTitle'),
  modalBody: $('#modalBody'),
  modalClose: $('#modalClose'),
  toast: $('#toast'),
};

const S = {
  state: null,
  catalog: null,
  cardMap: new Map(),
  issueMap: new Map(),
  selectedSeries: 0,
  lastResults: [],
  lastCost: 0,
  resultsOpen: false,
  pendingDraw: null,
  subReturnView: 'me',
  busy: false,
  view: 'guide',
  guideSlide: 0,
  theme: 'dark',
  authMode: 'login',
  collectionIssue: '0',
  collectionSelectBuilt: false,
  serverClockOffset: 0,
  rotationRefreshFor: null,
};

let toastTimer = null;
let drawStage = null;
let themeWashTimer = null;
let fullscreenPending = false;
let guideDrag = null;
let guideAutoHoldUntil = 0;

let marketView = null;
let homeView = null;
let updater = null;
let moveTab = null;

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

function applyServerState(next) {
  S.state = next || null;
  const serverTime = Number(next && next.server_time);
  if (Number.isFinite(serverTime) && serverTime > 0) {
    S.serverClockOffset = serverTime - Date.now() / 1000;
  }
}

function nextDailyResetFallback() {
  const shifted = Date.now() / 1000 + 8 * 3600;
  const startOfDay = Math.floor(shifted / 86400) * 86400;
  const boundary = startOfDay + 4 * 3600;
  return (shifted < boundary ? boundary : boundary + 86400) - 8 * 3600;
}

function updateRotationCountdown() {
  const node = refs.drawPoolNote;
  if (!node) return;
  if (!S.state) {
    node.textContent = '';
    return;
  }
  const resetAt = Number(S.state.reset_at);
  const target = Number.isFinite(resetAt) && resetAt > 0 ? resetAt : nextDailyResetFallback();
  const now = Date.now() / 1000 + S.serverClockOffset;
  const remaining = Math.max(0, Math.ceil(target - now));
  const hours = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');
  node.textContent = `${hours}:${minutes}:${seconds}`;
  if (remaining <= 0 && Number.isFinite(resetAt) && resetAt > 0 && S.rotationRefreshFor !== resetAt) {
    S.rotationRefreshFor = resetAt;
    refreshState().catch(() => {});
  }
}

function pad(value, width) {
  return String(value).padStart(width, '0');
}

function requestId() {
  try {
    if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
      return globalThis.crypto.randomUUID();
    }
  } catch {
    /* fall through to the random-bytes path */
  }
  const bytes = new Uint8Array(16);
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const DEVICE_STORAGE_KEY = 'ark-device-id';
const DEVICE_COOKIE_NAME = 'ark_device_id';
let deviceIdCache = '';

function randomHex(bytes = 32) {
  const data = new Uint8Array(bytes);
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(data);
  } else {
    for (let i = 0; i < data.length; i++) data[i] = Math.floor(Math.random() * 256);
  }
  return [...data].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readCookieValue(name) {
  try {
    for (const item of document.cookie.split(';')) {
      const index = item.indexOf('=');
      if (index < 0) continue;
      if (item.slice(0, index).trim() === name) return decodeURIComponent(item.slice(index + 1).trim());
    }
  } catch {
    /* ignore cookie reads */
  }
  return '';
}

function ensureDeviceId() {
  if (deviceIdCache) return deviceIdCache;
  let local = '';
  try { local = localStorage.getItem(DEVICE_STORAGE_KEY) || ''; } catch { local = ''; }
  const fromCookie = readCookieValue(DEVICE_COOKIE_NAME);
  const valid = (value) => /^[0-9a-f]{32,128}$/.test(value);
  const id = valid(local) ? local : valid(fromCookie) ? fromCookie : randomHex(32);
  deviceIdCache = id;
  try { if (local !== id) localStorage.setItem(DEVICE_STORAGE_KEY, id); } catch { /* ignore */ }
  if (fromCookie !== id) {
    try {
      const secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${DEVICE_COOKIE_NAME}=${id}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    } catch {
      /* ignore cookie writes */
    }
  }
  return id;
}

function showToast(message, tone = '') {
  if (toastTimer) clearTimeout(toastTimer);
  refs.toast.textContent = message;
  refs.toast.className = `toast${tone ? ` ${tone}` : ''}`;
  toastTimer = setTimeout(() => {
    refs.toast.classList.add('hidden');
    toastTimer = null;
  }, 2600);
}

async function api(path, body = {}) {
  const headers = { 'Content-Type': 'application/json' };
  headers['X-RI-Device'] = ensureDeviceId();
  if (S.state && S.state.player) headers['X-RI-Player'] = S.state.player;
  let response;
  try {
    response = await fetch(`./api/${path}`, {
      method: 'POST',
      credentials: 'same-origin',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout?.(25000), // 网络卡死时要有个头，不然后面的操作全被堵住
    });
  } catch {
    const error = new Error('网络连接失败，请稍后再试。');
    error.status = 0;
    throw error;
  }
  const text = await response.text();
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: '服务器返回了异常数据。' };
    }
  }
  if (!response.ok) {
    const error = new Error(data && data.error ? data.error : `请求失败（${response.status}）`);
    error.status = response.status;
    throw error;
  }
  return data;
}

async function loadCatalog() {
  let response;
  try {
    response = await fetch('./api/catalog', { credentials: 'same-origin', cache: 'no-store' });
  } catch {
    throw new Error('卡池资料加载失败。');
  }
  if (!response.ok) throw new Error('卡池资料加载失败。');
  const payload = await response.json();
  S.catalog = payload;
  S.cardMap = new Map((payload.cards || []).map((card) => [card.key, card]));
  S.issueMap = new Map((payload.issues || []).map((issue) => [Number(issue.number), issue]));
}

function costFor(series = S.selectedSeries) {
  const costs = S.state && S.state.costs ? S.state.costs : {};
  return series === 0 ? Number(costs.mixed ?? 10) : Number(costs.series ?? 25);
}

function mixedLeft() {
  if (!S.state) return 0;
  const max = Number(S.state.mixed_max_draws || 0);
  const used = Number(S.state.mixed_draws || 0);
  return max > 0 ? Math.max(0, max - used) : Infinity;
}

function poolName(series = S.selectedSeries) {
  return series === 0 ? '混盒池' : `第 ${series} 期`;
}

/** 给盒面和开盒动画用的卡池资料，格式见 reveal.js 的 playReveal()。 */
function poolInfo(series = S.selectedSeries) {
  const issue = S.issueMap.get(series);
  const cards = getPoolCards(series);
  const editions = new Map();
  for (const card of cards) editions.set(card.name, (editions.get(card.name) || 0) + 1);
  return {
    name: poolName(series),
    number: series,
    tint: issue ? issue.tint : '',
    issues: S.issueMap.size,
    cards: cards.length,
    operators: series ? [...editions].map(([name, count]) => ({ name, editions: count })) : [],
  };
}

function cardFaceSrc(card) {
  return (card && (card.face || card.thumb)) || '';
}

function cardImageFallback(card) {
  return card ? `./media/cards/${card.id}.jpg` : '';
}

function cardFaceHtml(card, lazy = true) {
  if (!card) return '';
  return `<img src="${esc(cardFaceSrc(card))}" alt="${esc(displayName(card))}" loading="${lazy ? 'lazy' : 'eager'}" decoding="async" draggable="false" onerror="this.onerror=null;this.src='${esc(cardImageFallback(card))}'">`;
}

function wearParts(wearFloat) {
  const wear = Math.min(1, Math.max(0, Number(wearFloat) || 0));
  const raw = Math.min(5, Math.max(0.000001, wear * 5));
  return { raw: raw.toFixed(6), percent: `${(raw / 5 * 100).toFixed(2)}%`, rawNumber: raw };
}

/** 界面上一律用干员的中文名；英文名 card.title 只印在卡面和卡背上。 */
function displayName(card, fallback = '') {
  return card?.name || fallback;
}

function ownedInstances() {
  return S.state && Array.isArray(S.state.instances) ? S.state.instances : [];
}

function bestInstanceFor(cards = null) {
  const allowed = cards ? new Set(cards) : null;
  const items = ownedInstances().filter((item) => !allowed || allowed.has(item.key));
  if (!items.length) return null;
  return [...items].sort((a, b) => {
    const wearA = Number(a.wear_float || 0);
    const wearB = Number(b.wear_float || 0);
    if (wearA !== wearB) return wearA - wearB;
    const cardA = S.cardMap.get(a.key);
    const cardB = S.cardMap.get(b.key);
    const rankA = rankOf(cardA && cardA.rarity);
    const rankB = rankOf(cardB && cardB.rarity);
    if (rankA !== rankB) return rankB - rankA;
    return Number(b.instance_id || 0) - Number(a.instance_id || 0);
  })[0];
}

function latestShowcaseSlot() {
  const showcase = S.state && S.state.showcase;
  if (!showcase || showcase.instance_id == null) return null;
  const instanceId = Number(showcase.instance_id);
  if (!Number.isFinite(instanceId)) return null;
  return ownedInstances().find((item) => Number(item.instance_id) === instanceId) || null;
}

function openItemViewer(card, item, context = {}) {
  if (!card) return;
  openCardViewer({ card, item, context, onClose: typeof context.onClose === 'function' ? context.onClose : null });
}

function openInventoryViewer(instanceId) {
  const item = ownedInstances().find((entry) => Number(entry.instance_id) === Number(instanceId));
  if (!item) return;
  const card = S.cardMap.get(item.key);
  if (card) openItemViewer(card, item, { owned: true, boxLabel: '仓库持有' });
}

function absoluteOdds(series) {
  const state = S.state || {};
  const base = state.base_odds && (series === 0 ? state.base_odds.mixed : state.base_odds.series);
  const source = Array.isArray(base) && base.length === 4
    ? base.map(Number)
    : (series === 0 ? [73.3, 21, 4.5, 1.2] : [70, 27, 2.75, 0.25]);
  const cleaned = source.map((w) => (Number.isFinite(w) && w > 0 ? w : 0));
  const sum = cleaned.reduce((a, b) => a + b, 0);
  if (!(sum > 0)) return series === 0 ? [0.733, 0.21, 0.045, 0.012] : [0.7, 0.27, 0.0275, 0.0025];
  return cleaned.map((w) => w / sum);
}

/** 一个卡池里各档的款数和概率。卡池里没有的档不参与，其余按比例补足，规则和 app/draw.js 的 buildPool 一致。 */
function poolOdds(series, cards) {
  const rows = absoluteOdds(series).map((weight, index) => {
    const count = cards.filter((card) => card.rarity === TIERS[index]).length;
    return { tier: TIERS[index], count, odds: count ? weight : 0 };
  });
  const sum = rows.reduce((total, row) => total + row.odds, 0) || 1;
  return rows.map((row) => ({ ...row, odds: row.odds / sum }));
}

/** 一个卡池里能直接抽到的卡，0 是混盒。大隐藏不算在内。 */
function getPoolCards(series) {
  if (!S.catalog) return [];
  if (series === 0) return (S.catalog.cards || []).filter((card) => !card.hidden);
  const issue = S.issueMap.get(Number(series));
  if (!issue) return [];
  return (issue.cards || []).map((key) => S.cardMap.get(key)).filter(Boolean);
}

function formatPercent(value) {
  const percent = value * 100;
  if (percent >= 1) return `${percent.toFixed(2)}%`;
  return `${percent > 0 && percent < 0.001 ? percent.toFixed(6) : percent.toFixed(4)}%`;
}

/** 用户选过明暗就用选的，没选过跟随系统。返回 light、dark 或 null（没选过）。 */
function chosenTheme() {
  try {
    const theme = localStorage.getItem('ark-theme');
    return theme === 'light' || theme === 'dark' ? theme : null;
  } catch {
    return null;
  }
}

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
function readStoredTheme() {
  // 安卓 APP 里的网页读不到系统明暗，由外壳告诉它。
  return chosenTheme() || ((window.ArkApp?.isNight?.() ?? systemDark.matches) ? 'dark' : 'light');
}

function applyTheme(theme, persist = true) {
  S.theme = theme === 'light' ? 'light' : 'dark';
  const dark = S.theme === 'dark';
  document.body.classList.toggle('theme-dark', dark);
  document.body.classList.toggle('theme-light', !dark);
  if (refs.themeToggle) refs.themeToggle.setAttribute('aria-checked', String(dark));
  setSystemBars(dark);
  if (marketView) marketView.redraw();
  if (persist) {
    try { localStorage.setItem('ark-theme', S.theme); } catch { /* ignore */ }
  }
}

function animateThemeWash(targetTheme) {
  if (!refs.themeWash) return;
  const wash = refs.themeWash;
  wash.style.background = targetTheme === 'light'
    ? 'linear-gradient(135deg, rgba(255,255,255,.98) 0%, rgba(236,238,240,.95) 60%, rgba(198,183,255,.6) 100%)'
    : 'linear-gradient(135deg, rgba(8,9,11,.98) 0%, rgba(22,25,30,.95) 60%, rgba(143,212,255,.4) 100%)';
  wash.classList.remove('active');
  void wash.offsetWidth;
  wash.classList.add('active');
  window.clearTimeout(themeWashTimer);
  themeWashTimer = window.setTimeout(() => wash.classList.remove('active'), 980);
}

function toggleTheme() {
  const next = S.theme === 'dark' ? 'light' : 'dark';
  animateThemeWash(next);
  applyTheme(next);
}

function formatCompactAmount(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '0';
  const trim = (n) => n.toFixed(2).replace(/\.?0+$/, '');
  if (Math.abs(amount) >= 100000000) return `${trim(amount / 100000000)}亿`;
  if (Math.abs(amount) >= 10000) return `${trim(amount / 10000)}万`;
  return String(Math.trunc(amount));
}

function formatExactAmount(value) {
  const amount = Number(value);
  return Number.isFinite(amount) ? String(Math.trunc(amount)) : '0';
}

function toggleBalancePopover(forceOpen) {
  if (!refs.balancePopover) return;
  const open = typeof forceOpen === 'boolean'
    ? forceOpen
    : refs.balancePopover.classList.contains('hidden');
  refs.balancePopover.classList.toggle('hidden', !open);
  refs.balanceButton.classList.toggle('open', open);
  refs.balanceButton.setAttribute('aria-expanded', String(open));
}

function closeBalancePopover() {
  toggleBalancePopover(false);
}

function renderHeader() {
  if (!S.state) return;
  const balance = Number(S.state.balance ?? 0);
  refs.balance.textContent = formatCompactAmount(balance);
  refs.balanceExact.textContent = formatExactAmount(balance);
  const registered = Boolean(S.state.account && S.state.account.registered);
  refs.playerLine.textContent = `${S.state.player} · ${registered ? `已绑定 ${S.state.account.email_hint || '账号'}` : '游客存档，仅本机'}`;
  refs.meName.textContent = ownerLabel();
  refs.meAvatar.replaceChildren(avatarElement(S.state.profile, avatarGlyph()));
  refs.bindButton.classList.toggle('hidden', registered);
  refs.deleteGuestButton.classList.toggle('hidden', registered);
}

/** 自己对外显示的名字，和服务器 app/profile.js 的 ownerLabel 一致。 */
function ownerLabel() {
  const { profile, player } = S.state;
  return profile?.nickname || `PASS-${String(player || '').replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase()}`;
}
const avatarGlyph = () => [...(S.state.profile?.nickname || '缘')][0];

function openProfileModal() {
  if (!S.state) return;
  openProfileEditor({
    api, esc, openModal, closeModal, modalBody: refs.modalBody, state: S.state, glyph: avatarGlyph(),
    onSaved(profile) {
      S.state.profile = profile;
      renderHeader();
      renderActiveView();
      showToast('资料已保存。', 'success');
    },
  });
}

function setBalance(balance) {
  if (!S.state) return;
  S.state.balance = balance;
  renderHeader();
}

/** 图鉴进度，大隐藏单独计数（hidden）。 */
function codexProgress() {
  const keys = Array.isArray(S.state?.unlocked) ? S.state.unlocked : [];
  const hidden = keys.filter((key) => S.cardMap.get(key)?.hidden).length;
  return { unlocked: keys.length - hidden, hidden, total: getPoolCards(0).length || 784 };
}

function renderMeView() {
  if (!S.state) return;
  const { unlocked, total } = codexProgress();
  const autoOn = Boolean(S.state.auto_sell_cfg && S.state.auto_sell_cfg.enabled);
  refs.meStats.innerHTML = [
    ['缘元', formatCompactAmount(S.state.balance)],
    ['累计抽取', Number(S.state.draws || 0)],
    ['图鉴进度', `${(unlocked / total * 100).toFixed(1)}%`],
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  refs.meInventory.textContent = `${ownedInstances().length} 张`;
  refs.meCollection.textContent = `${unlocked} / ${total}`;
  refs.meAutoSell.textContent = autoOn ? '开' : '关';
}

/** 仓库里最近入手的若干张，供首页展示。 */
function recentCards(limit) {
  return [...ownedInstances()]
    .sort((a, b) => Number(b.instance_id || 0) - Number(a.instance_id || 0))
    .slice(0, limit)
    .map((item) => {
      const card = S.cardMap.get(item.key);
      return { id: item.instance_id, name: displayName(card, item.key), tier: tierClass(card, item.rarity || card?.rarity), html: cardFaceHtml(card, false) };
    });
}

function renderPoolBar() {
  const featured = Array.isArray(S.state?.featured)
    ? S.state.featured.map(Number)
    : [];
  if (S.selectedSeries !== 0 && !featured.includes(S.selectedSeries)) S.selectedSeries = 0;
  refs.poolList.innerHTML = [0, ...featured].map((number) => {
    const active = S.selectedSeries === number;
    const coat = number ? ` style="--coat:${esc(coatOf(poolInfo(number)).base)}"` : '';
    return `<button class="draw-pool${number ? '' : ' mix'}" type="button" role="tab" aria-selected="${active}" aria-label="${poolName(number)}" data-series="${number}"${coat}>${number ? `#${number}` : 'MIX'}</button>`;
  }).join('');
  refs.poolList.querySelector('[aria-selected="true"]').scrollIntoView({ block: 'nearest', inline: 'nearest' });
  updateRotationCountdown();
}

function poolNumbers() {
  const featured = Array.isArray(S.state?.featured)
    ? S.state.featured.map(Number).filter((n) => Number.isInteger(n))
    : [];
  return [0, ...featured];
}

function selectPool(series) {
  if (S.busy || !S.state) return;
  const number = Number(series);
  if (!poolNumbers().includes(number)) return;
  S.selectedSeries = number;
  S.lastResults = [];
  S.resultsOpen = false;
  S.lastCost = 0;
  renderDrawView();
}

function showcaseCards() {
  const catalog = (S.catalog?.cards || []).filter((card) => !card.retired);
  const byId = new Map();
  for (const card of catalog) {
    const existing = byId.get(card.id);
    if (!existing || Number(card.stage) > Number(existing.stage)) byId.set(card.id, card);
  }
  const picks = [];
  const seen = new Set();
  if (S.selectedSeries !== 0) {
    for (const card of getPoolCards(S.selectedSeries)) {
      if (!card || seen.has(card.id)) continue;
      seen.add(card.id);
      picks.push(byId.get(card.id) || card);
      if (picks.length >= 6) break;
    }
  }
  for (const id of SHOWCASE_CARD_IDS) {
    if (picks.length >= 6) break;
    const card = byId.get(id);
    if (card && !seen.has(card.id)) {
      seen.add(card.id);
      picks.push(card);
    }
  }
  if (picks.length < 6) {
    for (const card of byId.values()) {
      if (picks.length >= 6) break;
      if (!seen.has(card.id)) {
        seen.add(card.id);
        picks.push(card);
      }
    }
  }
  return picks.slice(0, 6);
}

function renderDrawShowcase() {
  if (!S.state) return;
  const pool = poolInfo();
  const unlocked = new Set(Array.isArray(S.state.unlocked) ? S.state.unlocked : []);
  const lit = getPoolCards(S.selectedSeries).filter((card) => unlocked.has(card.key)).length;
  refs.drawTitle.textContent = pool.name;
  refs.drawLede.textContent = pool.number
    ? pool.operators.map((operator) => operator.name).join('、')
    : `${pool.issues} 期通行证混装，每盒随机 1 款`;
  refs.drawRoster.textContent = `本池 ${pool.cards} 款`;
  refs.drawRosterLit.textContent = `已点亮 ${lit}`;
  refs.drawCodexBtn.setAttribute('aria-label', `本池 ${pool.cards} 款，已点亮 ${lit} 款，打开图鉴`);
  refs.drawShowcase.innerHTML = showcaseCards().map((card) => `<span class="${esc(tierClass(card))}">${cardFaceHtml(card, false)}</span>`).join('');
  if (S.view === 'draw') drawStage.show(pool);
}

function renderActions() {
  if (!S.state) return;
  const series = S.selectedSeries;
  const cost = costFor();
  const balance = Number(S.state.balance || 0);
  const mixLeft = series === 0 ? mixedLeft() : Infinity;
  const autoOn = Boolean(S.state.auto_sell_cfg && S.state.auto_sell_cfg.enabled);

  // 钱不够时按钮照样能点，点了再说差多少；只把价格标红，不在页面上挂提示。
  for (const [button, count] of [[refs.singleBtn, 1], [refs.tenBtn, 10], [refs.manyBtn, 100]]) {
    button.querySelector('b').textContent = (cost * count).toLocaleString('zh-CN');
    button.classList.toggle('lack', balance < cost * count || mixLeft < count);
    button.disabled = S.busy;
  }
  refs.autoSellBtn.querySelector('span').textContent = `自动售卖 ${autoOn ? '开' : '关'}`;
  refs.autoSellBtn.setAttribute('aria-pressed', String(autoOn));
  refs.autoSellBtn.disabled = S.busy;
  refs.oddsBtn.disabled = S.busy;
}

/** 仓库和抽卡结果共用的小卡片：卡面、名字、钢印和磨损等级。attrs 是定位用的 data 属性。 */
function passTile(card, item, { key, attrs, fresh = false, sold = 0, lazy = true }) {
  const rarity = item.rarity || (card && card.rarity) || 'common';
  const name = displayName(card, key);
  const tone = toneOf({ ...card, rarity });
  const finish = finishOf(tone, item, passSeed(key, item.serial_number));
  return `<article class="pass-tile ${esc(tierClass(card, rarity))}" tabindex="0" role="button" ${attrs} aria-label="查看 ${esc(name)} 的 3D 通行证">
    <div class="art">${cardFaceHtml(card, lazy)}${fresh ? '<span class="tag-new">新</span>' : ''}${finish || card?.hidden ? `<span class="tile-finish">${FINISHES[tone][finish]}</span>` : ''}${sold ? `<span class="tile-sold">已回收 +${sold}</span>` : ''}</div>
    <h3 title="${esc(name)}">${esc(name)}</h3>
    <p><b>${starsOf(card)}</b><span>${stageOf(card)}</span></p>
    <p class="tile-serial"><span>${wearGrade(Number(item.wear_float) || 0)}</span><span>#${pad(Number(item.serial_number || 0), 4)}</span></p>
  </article>`;
}

function renderResults() {
  const results = Array.isArray(S.lastResults) ? S.lastResults : [];
  if (!results.length || !S.resultsOpen) {
    refs.drawResultsPanel.classList.add('hidden');
    if (!results.length) {
      refs.resultSummary.textContent = '';
      refs.results.innerHTML = '';
    }
    return;
  }
  refs.drawResultsPanel.classList.remove('hidden');
  const sold = results.filter((r) => Number(r.auto_sold || 0) > 0);
  const soldTotal = sold.reduce((sum, r) => sum + Number(r.auto_sold || 0), 0);
  const fresh = results.filter((r) => r.new).length;
  const parts = [
    `抽取 ${results.length} 次`,
    `消耗 ${Number(S.lastCost || 0)} 缘元`,
  ];
  if (fresh) parts.push(`新点亮 ${fresh} 款`);
  if (sold.length) parts.push(`自动售卖 ${sold.length} 张 +${soldTotal}`);
  refs.resultSummary.textContent = parts.join(' · ');

  refs.results.innerHTML = results.map((result, index) => passTile(S.cardMap.get(result.key), result.drawn || {}, {
    key: result.key, attrs: `data-result-index="${index}"`, fresh: Boolean(result.new), sold: Number(result.auto_sold || 0), lazy: index > 11,
  })).join('');
}

function renderDrawView() {
  renderPoolBar();
  renderDrawShowcase();
  renderActions();
  renderResults();
}

function renderInventoryView() {
  if (!S.state) return;
  const instances = Array.isArray(S.state.instances) ? S.state.instances : [];
  const { unlocked, total } = codexProgress();
  refs.inventorySummary.textContent = `已点亮 ${unlocked} / ${total} · 持有 ${instances.length} 张`;
  if (!instances.length) {
    refs.inventoryList.innerHTML = '<div class="empty">还没有通行证。去“抽通行证”抽一发吧。</div>';
    return;
  }
  const sorted = [...instances].sort((a, b) => {
    const cardA = S.cardMap.get(a.key);
    const cardB = S.cardMap.get(b.key);
    const rankA = rankOf(cardA && cardA.rarity);
    const rankB = rankOf(cardB && cardB.rarity);
    if (rankA !== rankB) return rankB - rankA;
    return Number(b.instance_id || 0) - Number(a.instance_id || 0);
  });
  refs.inventoryList.innerHTML = sorted.map((item) => passTile(S.cardMap.get(item.key), item, { key: item.key, attrs: `data-instance-id="${esc(item.instance_id)}"` })).join('');
}

function buildCollectionSelect() {
  if (S.collectionSelectBuilt || !S.catalog) return;
  const issues = [...(S.catalog.issues || [])].sort((a, b) => Number(a.number) - Number(b.number));
  refs.collectionIssue.innerHTML = '<option value="0">全部来源</option>' + issues.map((issue) => (
    `<option value="${issue.number}">源文件 ${pad(issue.number, 2)} · 第 ${issue.number} 期</option>`
  )).join('');
  if (![...refs.collectionIssue.options].some((option) => option.value === String(S.collectionIssue))) S.collectionIssue = '0';
  refs.collectionIssue.value = String(S.collectionIssue || '0');
  S.collectionSelectBuilt = true;
}

function selectedShowcase() {
  const custom = latestShowcaseSlot();
  if (custom) return { item: custom, custom: true };
  return { item: bestInstanceFor(), custom: false };
}

function showcaseCardFor(item) {
  return item ? S.cardMap.get(item.key) || null : null;
}

function renderCodexShowcase() {
  if (!refs.collectionShowcase) return;
  const selected = selectedShowcase();
  const item = selected.item;
  const card = showcaseCardFor(item);
  if (!item || !card) {
    refs.collectionShowcase.innerHTML = `<section class="showcase-panel showcase-empty">
      <div class="showcase-copy">
        <p class="showcase-kicker">我的展示</p>
        <h3>还没有可展示的通行证</h3>
        <p>抽到第一张后，这里会自动展示成色最好的一张。</p>
        <div class="showcase-actions"><button class="showcase-action primary" type="button" data-showcase-action="draw">去抽通行证</button></div>
      </div>
    </section>`;
    return;
  }
  const title = displayName(card, item.key);
  const rarity = item.rarity || card.rarity;
  const tone = toneOf({ ...card, rarity });
  const finish = FINISHES[tone]?.[finishOf(tone, item, passSeed(item.key, item.serial_number))];
  refs.collectionShowcase.innerHTML = `<section class="showcase-panel ${esc(tierClass(card, rarity))}">
    <button class="showcase-card" type="button" data-showcase-action="view" aria-label="查看 ${esc(title)} 的 3D 通行证">${cardFaceHtml(card, true)}</button>
    <div class="showcase-copy">
      <p class="showcase-kicker">我的展示 · ${selected.custom ? '自选' : '成色最好'}</p>
      <h3>${esc(title)}</h3>
      <p class="showcase-meta"><b>${starsOf(card)} ${stageOf(card)}${finish ? ` · ${finish}` : ''}</b><span>${wearGrade(Number(item.wear_float || 0))} ${esc(wearParts(item.wear_float).percent)}</span><span>No.${pad(item.serial_number, 4)}</span></p>
      <div class="showcase-actions">
        <button class="showcase-action primary" type="button" data-showcase-action="pick">换一张</button>
        <button class="showcase-action" type="button" data-showcase-action="share">复制链接</button>
        ${selected.custom ? '<button class="showcase-action" type="button" data-showcase-action="reset">恢复自动</button>' : ''}
      </div>
      <p class="showcase-owner">展示名 ${esc(ownerLabel())}</p>
    </div>
  </section>`;
}

function showcaseOptionMarkup(item, currentId) {
  const card = S.cardMap.get(item.key);
  if (!card) return '';
  const wear = wearParts(item.wear_float);
  const active = Number(currentId) === Number(item.instance_id);
  return `<button class="showcase-option${active ? ' active' : ''}" type="button" data-showcase-instance="${esc(item.instance_id)}">
    <span class="showcase-option-art">${cardFaceHtml(card, true)}</span>
    <span class="showcase-option-info">
      <strong>${esc(displayName(card, item.key))}</strong>
      <small>${starsOf(card)} ${stageOf(card)} · #${pad(item.serial_number, 4)} · 磨损 ${esc(wear.raw)} / ${esc(wear.percent)}</small>
    </span>
    <span class="showcase-option-mark">${active ? '当前展示' : '选择'}</span>
  </button>`;
}

function openShowcasePicker() {
  const items = [...ownedInstances()].sort((a, b) => {
    const wearA = Number(a.wear_float || 0);
    const wearB = Number(b.wear_float || 0);
    if (wearA !== wearB) return wearA - wearB;
    const rankA = rankOf((S.cardMap.get(a.key) || {}).rarity);
    const rankB = rankOf((S.cardMap.get(b.key) || {}).rarity);
    return rankB - rankA;
  });
  if (!items.length) {
    showToast('仓库里还没有可以展示的通行证。', 'error');
    return;
  }
  const current = selectedShowcase().item;
  openModal('自定义展示', `<div class="showcase-picker">
    <div class="showcase-picker-head">
      <p>选择一张仓库中的通行证作为公开展示。默认会自动选择成色最好的一张。</p>
      <button id="showcaseAutoBtn" class="showcase-auto-btn" type="button">恢复自动（成色最佳）</button>
    </div>
    <div class="showcase-picker-list">${items.map((item) => showcaseOptionMarkup(item, current && current.instance_id)).join('')}</div>
  </div>`);
  refs.modalBody.querySelector('#showcaseAutoBtn')?.addEventListener('click', () => saveShowcase(null));
  refs.modalBody.querySelectorAll('[data-showcase-instance]').forEach((button) => {
    button.addEventListener('click', () => saveShowcase(Number(button.dataset.showcaseInstance)));
  });
}

async function saveShowcase(instanceId) {
  try {
    await api('showcase', { instance_id: instanceId });
    closeModal();
    await refreshState();
    showToast(instanceId == null ? '已恢复自动展示成色最好的通行证。' : '展示已自定义。');
  } catch (error) {
    handleApiError(error);
  }
}

async function copyShowcaseLink() {
  if (!S.state || !S.state.player) return;
  const url = new URL('./showcase.html', location.href);
  url.search = '';
  url.searchParams.set('u', S.state.player);
  if (await copyText(url.href)) showToast('展示链接已复制，可以发给其他玩家查看。');
  else showToast('复制失败，请检查浏览器剪贴板权限。', 'error');
}

function openShowcaseViewer() {
  const selected = selectedShowcase();
  const card = showcaseCardFor(selected.item);
  if (!selected.item || !card) return;
  openItemViewer(card, selected.item, {
    owned: true,
    boxLabel: '公开展示位',
    note: '我的公开展示',
  });
}

function openCodexFormViewer(cardKey) {
  const card = S.cardMap.get(cardKey);
  if (!card) return;
  const item = bestInstanceFor([card.key]);
  openItemViewer(card, item, {
    owned: Boolean(item),
    boxLabel: item ? '仓库持有' : '图鉴预览',
  });
}

function renderCollectionView() {
  if (!S.state || !S.catalog) return;
  buildCollectionSelect();
  renderCodexShowcase();
  const unlocked = new Set(Array.isArray(S.state.unlocked) ? S.state.unlocked : []);
  const progress = codexProgress();
  const issueNumber = Number(S.collectionIssue || 0);
  const issueList = issueNumber === 0
    ? [...(S.catalog.issues || [])].sort((a, b) => Number(a.number) - Number(b.number))
    : (S.issueMap.get(issueNumber) ? [S.issueMap.get(issueNumber)] : []);
  let groupCount = 0;
  let cardCount = 0;
  const sections = issueList.map((issue) => {
    const cards = getPoolCards(Number(issue.number));
    const groups = [];
    const groupMap = new Map();
    for (const card of cards) {
      let group = groupMap.get(card.id);
      if (!group) {
        group = { id: card.id, title: displayName(card, card.id), cards: [] };
        groupMap.set(card.id, group);
        groups.push(group);
      }
      group.cards.push(card);
    }
    groupCount += groups.length;
    cardCount += cards.length;
    if (!groups.length) return '';
    const pairs = groups.map((group) => {
      // 大隐藏抽到过才显示。
      const found = [3, 4].map((stage) => S.cardMap.get(`${group.id}:${stage}`)).filter((card) => card && unlocked.has(card.key));
      const forms = [...group.cards, ...found].map((card) => {
        const owned = unlocked.has(card.key);
        return `<button class="dex-form${owned ? '' : ' locked'}" type="button" data-card-key="${esc(card.key)}" aria-label="查看 ${esc(displayName(card, group.title))} ${stageOf(card)} ${starCount(card)} 星${card.hidden ? '大隐藏' : ''}通行证">
          <span class="dex-face">${cardFaceHtml(card, true)}</span>
          <span class="dex-form-meta">${starsOf(card)} ${card.hidden ? '大隐藏' : stageOf(card)}</span>
          <span class="dex-state">${owned ? '已点亮' : '未点亮'}</span>
        </button>`;
      }).join('');
      return `<article class="dex-pair">
        <div class="dex-pair-head"><strong>${esc(group.title)}</strong><span>${['单', '双', '三', '四'][group.cards.length - 1]}形态</span></div>
        <div class="dex-forms">${forms}</div>
      </article>`;
    }).join('');
    return `<details class="dex-source" open data-source="${issue.number}">
      <summary class="dex-source-head">
        <span class="dex-source-title"><b>源文件 ${pad(issue.number, 2)}</b><i>第 ${issue.number} 期</i></span>
        <span class="dex-source-count">${groups.length} 位干员 · ${cards.length} 张</span>
      </summary>
      <div class="dex-pairs">${pairs}</div>
    </details>`;
  }).join('');
  refs.collectionSummary.textContent = `已点亮 ${progress.unlocked} / ${progress.total}${progress.hidden ? ` · 大隐藏 ${progress.hidden}` : ''} · 共 ${groupCount} 组 / ${cardCount} 张${issueNumber ? ` · 源文件 ${pad(issueNumber, 2)}` : ''}`;
  refs.collectionGrid.innerHTML = sections || '<div class="empty">没有找到这个源文件。</div>';
}

function noticeKindClass(kind) {
  if (kind === '更新') return 'update';
  if (kind === '活动') return 'activity';
  return 'announce';
}

function openGuideInfo(title, detail) {
  const html = esc(detail).replace(/\n/g, '<br>');
  openModal(title, `<p class="modal-note">${html}</p><div class="modal-actions"><button id="guideInfoClose" class="btn" type="button">知道了</button></div>`);
  refs.modalBody.querySelector('#guideInfoClose').addEventListener('click', closeModal);
}

/** 签到与低保弹窗。金额和能否领取都以服务器返回为准。 */
async function openWelfare() {
  const render = (status) => {
    const { checkin, relief } = status;
    const reliefNote = relief.claimed
      ? '本周已领，下周一刷新'
      : `余额低于 ${relief.line} 且没有持仓时可领，每周一次`;
    openModal('每日签到与低保', `
      <div class="rule-group">
        <div class="rule-row"><span>每日签到 ${checkin.base} 缘元${checkin.bonus ? ` + 额外加送 ${checkin.bonus}` : ''}</span>
          <button class="btn small primary" type="button" data-welfare="checkin"${checkin.claimed ? ' disabled' : ''}>${checkin.claimed ? '今天已签到' : '签到'}</button></div>
      </div>
      <div class="rule-group">
        <div class="rule-row"><span>破产低保 ${relief.amount} 缘元<br><small class="muted">${reliefNote}</small></span>
          <button class="btn small" type="button" data-welfare="relief"${relief.available ? '' : ' disabled'}>${relief.claimed ? '本周已领' : '领取'}</button></div>
      </div>`);
    for (const button of refs.modalBody.querySelectorAll('[data-welfare]')) {
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          const next = await api(`welfare_${button.dataset.welfare}`, {});
          S.state.balance = next.balance;
          renderHeader();
          showToast(`到账 ${next.gained} 缘元。`, 'success');
          render(next);
          homeView.refreshWelfare();
          if (S.view === 'me') renderMeView();
        } catch (error) {
          if (error.status === 401) handleApiError(error);
          else {
            showToast(error.message, 'error');
            button.disabled = false;
          }
        }
      });
    }
  };
  try {
    render(await api('welfare', {}));
  } catch (error) {
    handleApiError(error);
  }
}

function openGuideMore(title, rowsHtml) {
  openModal(title, `<div class="guide-more-list">${rowsHtml}</div><div class="modal-actions"><button id="guideMoreClose" class="btn" type="button">关闭</button></div>`);
  refs.modalBody.querySelector('#guideMoreClose').addEventListener('click', closeModal);
}

function openNoticeMore() {
  const rows = GUIDE_NOTICES.map((notice) => `
    <article class="guide-more-item">
      <div class="guide-more-head">
        <span class="notice-tag kind-${noticeKindClass(notice.kind)}">${esc(notice.kind)}</span>
        <strong>${esc(notice.title)}</strong>
        <span class="notice-date">${esc(notice.date)}</span>
      </div>
      <p>${esc(notice.detail)}</p>
    </article>
  `).join('');
  openGuideMore('系统公告', rows);
}

function openEventMore() {
  const rows = GUIDE_EVENTS.map((event) => `
    <article class="guide-more-item">
      <div class="guide-more-head">
        <span class="event-badge">${esc(event.badge)}</span>
        <strong>${esc(event.title)}</strong>
      </div>
      <p>${esc(event.period)}</p>
      <p>${esc(event.detail)}</p>
    </article>
  `).join('');
  openGuideMore('活动', rows);
}

function showGuideSlide(index) {
  const count = GUIDE_SLIDES.length;
  if (!count) return;
  S.guideSlide = ((index % count) + count) % count;
  if (refs.guideTrack) refs.guideTrack.style.transform = `translateX(-${S.guideSlide * 100}%)`;
  if (refs.guideCounter) refs.guideCounter.textContent = `${S.guideSlide + 1} / ${count}`;
  if (refs.guideDots) {
    [...refs.guideDots.querySelectorAll('.guide-dot')].forEach((dot, dotIndex) => {
      const active = dotIndex === S.guideSlide;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }
}

function renderGuideView() {
  if (!S.state) return;

  refs.guideTrack.innerHTML = GUIDE_SLIDES.map((slide, index) => `
    <article class="guide-slide">
      <div class="guide-slide-copy">
        <span class="guide-slide-badge">${esc(slide.badge)}</span>
        <h2>${esc(slide.title)}</h2>
        <p>${esc(slide.desc)}</p>
        <button class="btn primary guide-slide-btn" type="button" data-slide-index="${index}">${esc(slide.cta)}</button>
      </div>
      <span class="guide-slide-print" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M8 8l24 24M92 8L68 32M8 92l24-24M92 92L68 68" stroke="currentColor" stroke-width="7"/></svg></span>
    </article>
  `).join('');

  refs.guideDots.innerHTML = GUIDE_SLIDES.map((_, index) => (
    `<span class="guide-dot" data-guide-dot="${index}" aria-hidden="true"></span>`
  )).join('');

  refs.noticeList.innerHTML = GUIDE_NOTICES.map((notice, index) => `
    <button class="notice-row" type="button" data-notice-index="${index}">
      <span class="notice-tag kind-${noticeKindClass(notice.kind)}">${esc(notice.kind)}</span>
      <span class="notice-title">${esc(notice.title)}</span>
      <span class="notice-date">${esc(notice.date)}</span>
    </button>
  `).join('');

  refs.eventList.innerHTML = GUIDE_EVENTS.map((event, index) => `
    <button class="event-card" type="button" data-event-index="${index}">
      <span class="event-badge">${esc(event.badge)}</span>
      <strong>${esc(event.title)}</strong>
      <span>${esc(event.period)}</span>
    </button>
  `).join('');

  showGuideSlide(S.guideSlide);
}

function renderActiveView() {
  if (!S.state) return;
  if (S.view === 'market') marketView.show();
  else if (S.view === 'guide') {
    renderGuideView();
    homeView.show();
  } else if (S.view === 'me') renderMeView();
  else if (S.view === 'inventory') renderInventoryView();
  else if (S.view === 'collection') renderCollectionView();
  else renderDrawView();
}

/** 切换页面。after 在新页面画好之后执行；quiet 为真时直接换，不播过渡。农庄是单独的网页 farm/，直接过去。 */
function setView(view, { after, quiet = false } = {}) {
  if (view === 'farm') {
    window.location.href = './farm/';
    return;
  }
  const from = S.view;
  const tabOf = (name) => (SUB_VIEWS.has(name) ? 'me' : name);
  const orderOf = (name) => refs.navLinks.findIndex((link) => link.dataset.view === tabOf(name));
  if (SUB_VIEWS.has(view) && !SUB_VIEWS.has(from)) S.subReturnView = from;
  S.view = view;
  for (const link of refs.navLinks) {
    const active = link.dataset.view === tabOf(view);
    link.classList.toggle('active', active);
    link.setAttribute('aria-current', active ? 'page' : 'false');
    if (active) moveTab(link);
  }
  const swap = () => {
    // 过渡要等一帧才执行，连着点时只画最后一次要去的页面。
    if (S.view !== view || !S.state) return;
    paintView(view);
    after?.();
  };
  if (quiet || from === view) swap();
  else glide(swap, SUB_VIEWS.has(view) ? 'in' : SUB_VIEWS.has(from) ? 'out' : orderOf(view) > orderOf(from) ? 'next' : 'prev');
}

function paintView(view) {
  if (view !== 'draw') {
    closeDrawConfirm();
    drawStage.hide();
    S.resultsOpen = false;
  }
  for (const [name, section] of Object.entries({
    guide: refs.viewGuide, draw: refs.viewDraw, market: refs.viewMarket, inventory: refs.viewInventory, collection: refs.viewCollection, me: refs.viewMe,
  })) section.classList.toggle('hidden', view !== name);
  if (view !== 'market') marketView.hide();
  if (view !== 'guide') homeView.hide();
  document.body.classList.toggle('view-draw', view === 'draw');
  renderActiveView();
  if (refs.content) refs.content.scrollTop = 0;
}

function showGame() {
  refs.boot.classList.add('hidden');
  refs.entry.classList.add('hidden');
  refs.game.classList.remove('hidden');
  document.body.classList.add('game-open');
  document.documentElement.classList.add('game-locked');
  applyTheme(S.theme, false);
  closeBalancePopover();
  closeModal();
  S.busy = false;
  renderHeader();
  setView(S.view || 'draw', { quiet: true });
}

function showEntry(error = '') {
  S.state = null;
  if (marketView) marketView.reset();
  if (homeView) homeView.hide();
  if (drawStage) drawStage.hide();
  S.busy = false;
  S.lastResults = [];
  S.lastCost = 0;
  S.resultsOpen = false;
  S.pendingDraw = null;
  S.subReturnView = 'me';
  closeDrawConfirm();
  leaveFullscreenForEntry();
  refs.boot.classList.add('hidden');
  refs.game.classList.add('hidden');
  refs.entry.classList.remove('hidden');
  document.body.classList.remove('game-open', 'view-draw');
  document.documentElement.classList.remove('game-locked');
  closeBalancePopover();
  closeModal();
  S.authMode = 'login';
  setAuthMode('login');
  refs.authError.textContent = error || '';
  refs.authPassword.value = '';
  refs.authConfirm.value = '';
  refs.authSubmit.disabled = false;
  refs.guestButton.disabled = false;
  // 手机上自动聚焦会弹出键盘，把页面顶走。
  if (!error && window.matchMedia('(pointer: fine)').matches) refs.authEmail.focus();
}

function setAuthMode(mode) {
  S.authMode = mode === 'register' ? 'register' : 'login';
  const register = S.authMode === 'register';
  refs.authLoginTab.classList.toggle('active', !register);
  refs.authRegisterTab.classList.toggle('active', register);
  refs.authLoginTab.setAttribute('aria-selected', String(!register));
  refs.authRegisterTab.setAttribute('aria-selected', String(register));
  refs.authConfirmWrap.classList.toggle('hidden', !register);
  refs.authSubmit.textContent = register ? '注册' : '登录';
  refs.authPassword.autocomplete = register ? 'new-password' : 'current-password';
  refs.authError.textContent = '';
}

async function loadSession() {
  const next = await api('state', {});
  applyServerState(next);
  if (!S.catalog) await loadCatalog();
  S.selectedSeries = 0;
  S.lastResults = [];
  S.lastCost = 0;
  S.resultsOpen = false;
  S.pendingDraw = null;
  S.subReturnView = 'me';
  S.view = 'guide';
  S.guideSlide = 0;
  S.collectionIssue = '0';
  S.collectionSelectBuilt = false;
  S.busy = false;
  showGame();
}

function openRecoverModal() {
  openModal('找回密码', `<form id="recoverForm" class="auth-form recover-form" novalidate>
    <p class="modal-note">恢复码由站主核实账号后私发，2 小时内有效。重设密码后，该账号所有设备都会退出登录，原存档保留。</p>
    <label for="recoverEmail">原注册邮箱</label>
    <input id="recoverEmail" type="email" inputmode="email" autocomplete="off" maxlength="254" placeholder="name@example.com" required>
    <label for="recoverCode">一次性恢复码</label>
    <input id="recoverCode" type="text" autocomplete="one-time-code" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="80" placeholder="粘贴 RIPR 开头的完整恢复码" required>
    <label for="recoverPassword">新密码</label>
    <input id="recoverPassword" type="password" autocomplete="new-password" maxlength="128" placeholder="8 至 128 个字符" required>
    <label for="recoverRepeat">确认新密码</label>
    <input id="recoverRepeat" type="password" autocomplete="new-password" maxlength="128" required>
    <div id="recoverError" class="form-error" role="alert"></div>
    <div class="modal-actions">
      <button id="recoverCancel" class="btn" type="button">取消</button>
      <button id="recoverSubmit" class="btn primary" type="submit">重设密码</button>
    </div>
  </form>`);
  const body = refs.modalBody;
  const form = body.querySelector('#recoverForm');
  const errorNode = body.querySelector('#recoverError');
  const submitButton = body.querySelector('#recoverSubmit');
  body.querySelector('#recoverCancel').addEventListener('click', closeModal);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorNode.textContent = '';
    const email = body.querySelector('#recoverEmail').value.trim();
    const code = body.querySelector('#recoverCode').value.replace(/[\s-]/g, '').toUpperCase();
    const password = body.querySelector('#recoverPassword').value;
    const repeat = body.querySelector('#recoverRepeat').value;
    if (!email || !code) {
      errorNode.textContent = '请填写原注册邮箱和恢复码。';
      return;
    }
    if (!/^RIPR[A-Z0-9]{28}$/.test(code)) {
      errorNode.textContent = '请粘贴完整的恢复码，包含 RIPR 和后面的 7 组字符。';
      return;
    }
    if ([...password].length < 8 || password !== repeat) {
      errorNode.textContent = password !== repeat ? '两次输入的新密码不一致。' : '密码需要 8 至 128 个字符。';
      return;
    }
    submitButton.disabled = true;
    try {
      await api('reset_password', { email, code, password });
      closeModal();
      refs.authEmail.value = email;
      refs.authPassword.value = '';
      refs.authConfirm.value = '';
      refs.authError.textContent = '';
      showToast('密码已重置，请使用新密码登录。', 'success');
      refs.authPassword.focus();
    } catch (error) {
      errorNode.textContent = error.message || '重设失败，请检查邮箱和恢复码。';
      submitButton.disabled = false;
    }
  });
}

async function submitAuth(event) {
  event.preventDefault();
  if (S.busy) return;
  const email = refs.authEmail.value.trim();
  const password = refs.authPassword.value;
  if (!email || !password) {
    refs.authError.textContent = '请填写邮箱和密码。';
    return;
  }
  if (S.authMode === 'register') {
    if (password !== refs.authConfirm.value) {
      refs.authError.textContent = '两次填写的密码不一致。';
      return;
    }
    if ([...password].length < 8) {
      refs.authError.textContent = '密码需要 8 至 128 个字符。';
      return;
    }
  }
  S.busy = true;
  refs.authSubmit.disabled = true;
  refs.authError.textContent = '';
  try {
    if (S.authMode === 'login') {
      S.state = null;
      await api('login', { email, password });
      await loadSession();
    } else {
      const guest = await api('guest', {});
      applyServerState(guest);
      await api('register', { email, password, player: guest.player });
      await loadSession();
      if (guest.resumed) showToast('本机的游客存档已经绑定到新账号，缘元和收藏都不变。', 'success');
      else if (!guest.starter) showToast(NO_STARTER);
    }
  } catch (error) {
    if (S.authMode === 'login') S.state = null;
    refs.authError.textContent = error.message || '操作失败，请稍后再试。';
  } finally {
    S.busy = false;
    refs.authSubmit.disabled = false;
  }
}

const NO_STARTER = '这台设备领过新手缘元，新存档从 0 开始。';

async function enterGuest() {
  if (S.busy) return;
  S.busy = true;
  refs.guestButton.disabled = true;
  try {
    const guest = await api('guest', {});
    await loadSession();
    if (!guest.starter) showToast(NO_STARTER);
  } catch (error) {
    S.busy = false;
    refs.guestButton.disabled = false;
    refs.authError.textContent = error.message || '游客进入失败。';
  }
}

function openDeleteGuestModal() {
  if (!S.state) return;
  const registered = Boolean(S.state.account && S.state.account.registered);
  if (registered) {
    showToast('正式账号不支持自助注销。', 'error');
    return;
  }
  openModal('注销游客账号', `
    <p class="modal-note">注销会永久删除当前游客存档、仓库收藏、图鉴点亮、余额和抽卡进度；旧存档无法恢复。注销后本机可以再建新的游客存档，但新手缘元每台设备只发一次，新存档从 0 缘元开始。</p>
    <div class="delete-guest-target">
      <span>即将注销</span>
      <strong>玩家 ${esc(S.state.player)}</strong>
      <small>游客存档 · 仅限本机</small>
    </div>
    <div id="deleteGuestError" class="form-error" role="alert"></div>
    <div class="modal-actions">
      <button id="deleteGuestCancel" class="btn" type="button">取消</button>
      <button id="deleteGuestConfirm" class="btn danger-solid" type="button">确认注销</button>
    </div>
  `);
  const body = refs.modalBody;
  const cancel = body.querySelector('#deleteGuestCancel');
  const confirm = body.querySelector('#deleteGuestConfirm');
  const errorNode = body.querySelector('#deleteGuestError');
  cancel.addEventListener('click', closeModal);
  confirm.addEventListener('click', async () => {
    if (S.busy) return;
    S.busy = true;
    cancel.disabled = true;
    confirm.disabled = true;
    errorNode.textContent = '';
    try {
      await api('delete_guest', {});
      S.busy = false;
      closeModal();
      showEntry();
      showToast('游客账号已注销。本机可重新创建新的游客存档。', 'success');
    } catch (error) {
      S.busy = false;
      cancel.disabled = false;
      confirm.disabled = false;
      if (error && error.status === 401) {
        closeModal();
        handleApiError(error);
        return;
      }
      errorNode.textContent = error.message || '游客账号注销失败，请稍后再试。';
    }
  });
}

async function logout() {
  if (S.busy) return;
  S.busy = true;
  try {
    await api('logout').catch(() => {});
  } finally {
    S.state = null;
    S.busy = false;
    showEntry();
    showToast('已退出账号。', 'success');
  }
}

function openModal(title, html) {
  refs.modalTitle.textContent = title;
  refs.modalBody.innerHTML = html;
  refs.modal.classList.remove('hidden');
}

function closeModal() {
  if (!refs.modal) return;
  refs.modal.classList.add('hidden');
  refs.modalBody.innerHTML = '';
}

function handleApiError(error, { showEntryOn401 = true } = {}) {
  if (error && error.status === 401 && showEntryOn401) {
    showEntry(error.message || '登录已过期，请重新登录。');
    return;
  }
  showToast(error && error.message ? error.message : '操作失败，请稍后再试。', 'error');
}

async function refreshState() {
  if (!S.state) return;
  try {
    applyServerState(await api('state', {}));
    renderHeader();
    renderActiveView();
  } catch (error) {
    handleApiError(error);
  }
}

async function performDraw(mode, extra = {}) {
  if (S.busy || !S.state) return;
  S.busy = true;
  renderActions();
  const pool = poolInfo();
  try {
    const body = {
      series: S.selectedSeries,
      mode,
      request_id: requestId(),
      ...extra,
    };
    if (mode === 'many') body.count = Number(extra.count) || 100;
    const response = await api('draw', body);
    applyServerState(response.state);
    S.lastResults = Array.isArray(response.results) ? response.results : [];
    S.lastCost = Number(response.cost || 0);
    S.resultsOpen = S.lastResults.length > 0;
    S.busy = false;
    renderHeader();
    drawStage.hide();
    await playReveal(S.lastResults.map((result) => {
      const card = S.cardMap.get(result.key);
      const rarity = (result.drawn && result.drawn.rarity) || (card && card.rarity) || 'common';
      const item = result.drawn || {};
      const seed = passSeed(result.key, item.serial_number);
      const tone = toneOf({ ...card, rarity });
      const finish = finishOf(tone, item, seed);
      return {
        rarity,
        stars: starCount(card),
        prism: card?.prism,
        finish,
        name: displayName(card, result.key),
        title: card?.title,
        sub: `${card?.hidden ? '大隐藏' : stageOf(card)} · ${finish || card?.hidden ? `${FINISHES[tone][finish]} · ` : ''}#${pad(Number(item.serial_number || 0), 4)} · 磨损 ${wearParts(item.wear_float).percent}`,
        image: cardFaceSrc(card),
        thumb: card?.thumb || '',
        fallback: cardImageFallback(card),
        cutout: card?.art,
        pair: card?.pair,
        fresh: Boolean(result.new),
        serial: item.serial_number,
        wear: Number(item.wear_float || 0),
        seed,
      };
    }), { esc, pool });
    if (S.state) renderActiveView();
  } catch (error) {
    S.busy = false;
    if (error && error.status === 401) {
      showEntry('登录已过期，请重新登录。');
      return;
    }
    handleApiError(error, { showEntryOn401: false });
    if (error && error.status === 409) await refreshState();
    else if (S.state) renderDrawView();
  } finally {
    S.busy = false;
    if (S.state) renderActions();
  }
}

function openAutoSellModal() {
  const cfg = S.state.auto_sell_cfg && typeof S.state.auto_sell_cfg === 'object'
    ? S.state.auto_sell_cfg
    : DEFAULT_AUTO_SELL;
  const tiers = {};
  const kinds = TIERS.slice(0, 4); // 大隐藏不会被自动售卖
  for (const tier of kinds) {
    const incoming = cfg.tiers && cfg.tiers[tier] ? cfg.tiers[tier] : DEFAULT_AUTO_SELL.tiers[tier];
    tiers[tier] = {
      enabled: Boolean(incoming.enabled),
      keep: Number(incoming.keep_wear_lt) || 0,
    };
  }
  const rows = kinds.map((tier) => {
    const t = tiers[tier];
    return `<div class="rule-row">
      <label class="rule-label"><input type="checkbox" data-as-enabled="${tier}" ${t.enabled ? 'checked' : ''}><span>${TIER_NAME[tier]}</span></label>
      <label class="rule-label">保留磨损 &lt;<input type="number" min="0" max="5" step="0.000001" data-as-keep="${tier}" value="${t.keep ? (t.keep * 5).toFixed(6) : ''}" placeholder="0"></label>
    </div>`;
  }).join('');
  openModal('自动售卖规则', `
    <p class="modal-note">规则只对之后开出的通行证生效。先点亮图鉴，再按星级、阶段与磨损决定是否回收；已回收的通行证不会进入“通行证仓库”。特殊款式和大隐藏不会被回收。</p>
    <label class="rule-row"><span>启用自动售卖</span><input id="asEnabled" type="checkbox" ${cfg.enabled ? 'checked' : ''}></label>
    <div class="rule-group">
      <div class="rule-group-title">按星级和阶段设置保留阈值</div>
      <div class="rule-hint">磨损低于阈值时保留；达到或超过阈值时回收。填 0 表示这一类全部回收。阿米娅算在 6 星里。</div>
      ${rows}
    </div>
    <div class="rule-group">
      <div class="rule-group-title">保护规则</div>
      <div class="rule-row"><label class="rule-label" for="asSerial"><span>钢印号 N 以内不回收</span></label><input id="asSerial" type="number" min="0" max="99999" value="${Number(cfg.protect_serial_lte) || 0}"></div>
      <label class="rule-row"><span>保护重磨损（磨损 &gt; 4.25）</span><input id="asHeavy" type="checkbox" ${cfg.protect_heavy ? 'checked' : ''}></label>
      <label class="rule-row"><span>每款至少保留一张</span><input id="asKeepLast" type="checkbox" ${cfg.keep_last ? 'checked' : ''}></label>
    </div>
    <div id="autoSellError" class="form-error"></div>
    <div class="modal-actions">
      <button id="asCancel" class="btn" type="button">取消</button>
      <button id="asSave" class="btn primary" type="button">保存规则</button>
    </div>
  `);

  const body = refs.modalBody;
  body.querySelector('#asCancel').addEventListener('click', closeModal);
  body.querySelector('#asSave').addEventListener('click', async () => {
    const errorNode = body.querySelector('#autoSellError');
    errorNode.textContent = '';
    const config = {
      enabled: Boolean(body.querySelector('#asEnabled').checked),
      tiers: {},
      protect_serial_lte: Number(body.querySelector('#asSerial').value) || 0,
      protect_heavy: Boolean(body.querySelector('#asHeavy').checked),
      keep_last: Boolean(body.querySelector('#asKeepLast').checked),
    };
    for (const tier of kinds) {
      const enabled = Boolean(body.querySelector(`[data-as-enabled="${tier}"]`).checked);
      const raw = Number(body.querySelector(`[data-as-keep="${tier}"]`).value);
      config.tiers[tier] = {
        enabled,
        keep_wear_lt: Number.isFinite(raw) ? Math.max(0, Math.min(1, raw / 5)) : 0,
      };
    }
    if (config.enabled && !kinds.some((tier) => config.tiers[tier].enabled)) {
      errorNode.textContent = '启用自动售卖时，至少勾选一类。';
      return;
    }
    const saveButton = body.querySelector('#asSave');
    saveButton.disabled = true;
    try {
      const response = await api('set_auto_sell', {
        config,
        request_id: requestId(),
      });
      applyServerState(response.state);
      closeModal();
      renderHeader();
      renderActiveView();
      showToast('自动售卖规则已保存。', 'success');
    } catch (error) {
      errorNode.textContent = error.message || '保存失败，请稍后再试。';
    } finally {
      saveButton.disabled = false;
    }
  });
}

function openOddsModal() {
  const series = S.selectedSeries;
  const cards = getPoolCards(series);
  const { serial, finish_odds: finishOdds, hidden_share: hiddenShare } = S.catalog; // serial 是钢印号的范围和小号概率
  const odds = poolOdds(series, cards);
  const top = odds[3];
  odds.push({ tier: 'ultimate', count: top.count * 2, odds: top.odds * finishOdds * hiddenShare });
  const rows = odds.map(({ tier, count, odds: chance }) => `<tr>
      <td>${TIER_NAME[tier]}</td>
      <td>${count}</td>
      <td>${count ? formatPercent(chance) : '—'}</td>
      <td>${count ? formatPercent(chance / count) : '—'}</td>
    </tr>`).join('');
  openModal(`概率表 · ${poolName(series)}`, `
    <p class="modal-note">当前卡池：${esc(poolName(series))}，每抽 ${costFor(series)} 缘元。每次抽取独立，按固定绝对概率计算，不受之前抽取结果影响；单款概率 = 这一类的概率 ÷ 款数。</p>
    <table class="odds-table">
      <thead><tr><th>星级与阶段</th><th>款数</th><th>概率（每抽）</th><th>单款概率（每抽）</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="odds-note">每次抽取相互独立，先按绝对概率决定抽到哪一类，再在这一类的通行证中等概率抽取；不设盒位或托盘机制。星级是干员的官方星级，阿米娅是 5 星，概率按 6 星算。图鉴与持有记录会按实际结果更新。</p>
    <p class="odds-note">款式与星级无关：每抽有 ${formatPercent(finishOdds)} 的概率出特殊款式，6 星精二有三种，其余三类各四种，机会均等；没出的是素面。特殊款式不会被自动售卖。</p>
    <p class="odds-note">大隐藏：抽到 6 星干员或阿米娅的精二，并且出了特殊款式时，有 ${formatPercent(hiddenShare)} 的机会变成大隐藏，红色和白色棱彩各一半，表里 6 星精二的概率包含了它。红色的都是猩红，棱彩的有殿堂和幻晶两种，机会均等。大隐藏不会被自动售卖。</p>
    <p class="odds-note">磨损与星级无关。素面单抽容易出磨损高的旧卡，平均约 65%；十连以上成色更好，平均约 44%，都有机会抽到崭新或战痕累累的。特殊款式和大隐藏成色更好，平均约 20%，最高 50%。</p>
    <p class="odds-note">钢印号从 0001 到 ${pad(serial.range - 1, 4)} 随机，同一款不会重复，号码越小越难出，0520、1314 这类有特殊含义的号也更难出。小于 ${pad(serial.low, 4)} 的只出现在特殊款式和大隐藏上，每抽约 ${(serial.low_odds * 100).toFixed(2)}%。0000 不会抽到。</p>
    <div class="modal-actions"><button id="oddsClose" class="btn" type="button">关闭</button></div>
  `);
  refs.modalBody.querySelector('#oddsClose').addEventListener('click', closeModal);
}

function openBindModal() {
  if (!S.state) return;
  openModal('绑定账号', `
    <p class="modal-note">绑定后用邮箱和密码就能登录当前存档，缘元和收藏都不变。</p>
    <form id="bindForm" class="auth-form" novalidate>
      <label for="bindEmail">邮箱</label>
      <input id="bindEmail" type="email" autocomplete="email" maxlength="254" required>
      <label for="bindPassword">密码</label>
      <input id="bindPassword" type="password" autocomplete="new-password" maxlength="128" required>
      <label for="bindConfirm">确认密码</label>
      <input id="bindConfirm" type="password" autocomplete="new-password" maxlength="128" required>
      <div id="bindError" class="form-error" role="alert"></div>
      <div class="modal-actions">
        <button id="bindCancel" class="btn" type="button">取消</button>
        <button id="bindSubmit" class="btn primary" type="submit">绑定</button>
      </div>
    </form>
  `);
  const body = refs.modalBody;
  body.querySelector('#bindCancel').addEventListener('click', closeModal);
  body.querySelector('#bindForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = body.querySelector('#bindEmail').value.trim();
    const password = body.querySelector('#bindPassword').value;
    const confirm = body.querySelector('#bindConfirm').value;
    const errorNode = body.querySelector('#bindError');
    errorNode.textContent = '';
    if (!email || !password) {
      errorNode.textContent = '请填写邮箱和密码。';
      return;
    }
    if (password !== confirm) {
      errorNode.textContent = '两次填写的密码不一致。';
      return;
    }
    if ([...password].length < 8) {
      errorNode.textContent = '密码需要 8 至 128 个字符。';
      return;
    }
    const button = body.querySelector('#bindSubmit');
    button.disabled = true;
    try {
      await api('register', { email, password, player: S.state.player });
      applyServerState(await api('state', {}));
      closeModal();
      renderHeader();
      renderActiveView();
      showToast('账号已绑定。', 'success');
    } catch (error) {
      errorNode.textContent = error.message || '绑定失败，请稍后再试。';
    } finally {
      button.disabled = false;
    }
  });
}

async function maybeReloadAfterError() {
  if (!S.state) return;
  try {
    applyServerState(await api('state', {}));
    renderHeader();
    renderActiveView();
  } catch {
    /* the original error remains visible */
  }
}

function openDrawConfirm(mode, count = 1) {
  if (!S.state || S.busy) return;
  const boxes = mode === 'single' ? 1 : Math.max(1, Number(count) || 1);
  const totalCost = costFor() * boxes;
  if (Number(S.state.balance || 0) < totalCost) {
    showToast(`缘元不足，还差 ${(totalCost - Number(S.state.balance || 0)).toLocaleString('zh-CN')}`, 'error');
    return;
  }
  if (S.selectedSeries === 0 && mixedLeft() < boxes) {
    showToast('混盒池剩余次数不足。', 'error');
    return;
  }
  S.pendingDraw = { mode, count: boxes };
  refs.drawConfirmTitle.textContent = `抽 ${boxes} 盒`;
  refs.drawConfirmPool.textContent = poolName();
  refs.drawConfirmCost.textContent = `${totalCost.toLocaleString('zh-CN')} 缘元`;
  refs.drawConfirmLeft.textContent = `${(Number(S.state.balance || 0) - totalCost).toLocaleString('zh-CN')} 缘元`;
  closeBalancePopover();
  refs.drawConfirm.classList.remove('hidden');
  refs.drawConfirmOk.focus({ preventScroll: true });
  preloadReveal();
}

function closeDrawConfirm() {
  S.pendingDraw = null;
  refs.drawConfirm.classList.add('hidden');
}

function confirmPendingDraw() {
  const pending = S.pendingDraw;
  if (!pending || S.busy) return;
  closeDrawConfirm();
  if (pending.mode === 'many') performDraw('many', { count: pending.count });
  else performDraw(pending.mode);
}

function nativeFullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function syncFullscreenUi() {
  const root = document.documentElement;
  const native = Boolean(nativeFullscreenElement());
  if (native) root.classList.remove('immersive');
  const compact = root.classList.contains('immersive');
  const active = native || compact;
  const label = compact ? '退出沉浸模式' : active ? '退出全屏' : '进入全屏';
  root.classList.toggle('expanded-view', active);
  if (!refs.fullscreenButton) return;
  refs.fullscreenButton.setAttribute('aria-pressed', String(active));
  refs.fullscreenButton.setAttribute('aria-label', label);
  refs.fullscreenButton.title = label;
}

function enterImmersive() {
  if (nativeFullscreenElement() || document.documentElement.classList.contains('immersive')) return;
  document.documentElement.classList.add('immersive');
  syncFullscreenUi();
  showToast('浏览器未开启全屏，已切换到沉浸模式。再点一次可退出。');
}

function exitImmersive() {
  document.documentElement.classList.remove('immersive');
  syncFullscreenUi();
}

function leaveFullscreenForEntry() {
  document.documentElement.classList.remove('immersive');
  const leave = document.exitFullscreen || document.webkitExitFullscreen;
  if (nativeFullscreenElement() && leave) {
    try {
      const result = leave.call(document);
      if (result && typeof result.catch === 'function') result.catch(() => {});
    } catch {
      /* exiting fullscreen is best-effort */
    }
  }
  syncFullscreenUi();
}

async function toggleFullscreen() {
  if (fullscreenPending) return;
  const root = document.documentElement;
  if (root.classList.contains('immersive')) {
    exitImmersive();
    return;
  }
  const enter = root.requestFullscreen || root.webkitRequestFullscreen;
  const leave = document.exitFullscreen || document.webkitExitFullscreen;
  const exiting = Boolean(nativeFullscreenElement());
  const enabled = document.fullscreenEnabled ?? document.webkitFullscreenEnabled;
  if (!exiting && (!enter || !leave || enabled === false)) {
    enterImmersive();
    return;
  }
  fullscreenPending = true;
  try {
    if (exiting) await leave.call(document);
    else await enter.call(root);
  } catch {
    if (!exiting) enterImmersive();
    else if (nativeFullscreenElement()) showToast('请用系统返回键或 Esc 退出全屏。', 'error');
  } finally {
    fullscreenPending = false;
    syncFullscreenUi();
  }
}

function initEvents() {
  refs.authLoginTab.addEventListener('click', () => setAuthMode('login'));
  refs.authRegisterTab.addEventListener('click', () => setAuthMode('register'));
  refs.authForm.addEventListener('submit', submitAuth);
  refs.guestButton.addEventListener('click', enterGuest);
  refs.recoverLink.addEventListener('click', openRecoverModal);

  refs.fullscreenButton.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', syncFullscreenUi);
  document.addEventListener('webkitfullscreenchange', syncFullscreenUi);
  document.addEventListener('webkitfullscreenerror', (event) => {
    if (event.target === document.documentElement || event.target === document) enterImmersive();
  });
  syncFullscreenUi();

  function openResultViewer(index) {
  const result = Array.isArray(S.lastResults) ? S.lastResults[index] : null;
  if (!result) return;
  const card = S.cardMap.get(result.key);
  if (!card) return;
  const item = result.drawn || {};
  const autoSold = Number(result.auto_sold || 0) > 0;
  openItemViewer(card, item, {
    owned: !autoSold,
    boxLabel: `第 ${result.draw_number || 1} 抽`,
    note: autoSold ? '本张开出后已自动售卖' : '',
  });
}

  refs.drawWarehouseBtn.addEventListener('click', () => setView('inventory'));
  refs.results.addEventListener('click', (event) => {
    const card = event.target.closest?.('.pass-tile');
    if (card) openResultViewer(Number(card.dataset.resultIndex));
  });
  refs.results.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest?.('.pass-tile');
    if (!card) return;
    event.preventDefault();
    openResultViewer(Number(card.dataset.resultIndex));
  });
  refs.inventoryList.addEventListener('click', (event) => {
    const card = event.target.closest?.('.pass-tile');
    if (card) openInventoryViewer(card.dataset.instanceId);
  });
  refs.inventoryList.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest?.('.pass-tile');
    if (!card) return;
    event.preventDefault();
    openInventoryViewer(card.dataset.instanceId);
  });
  refs.collectionGrid.addEventListener('click', (event) => {
    const form = event.target.closest?.('.dex-form');
    if (form) openCodexFormViewer(form.dataset.cardKey);
  });
  refs.collectionShowcase.addEventListener('click', (event) => {
    const button = event.target.closest?.('[data-showcase-action]');
    if (!button) return;
    const action = button.dataset.showcaseAction;
    if (action === 'view') openShowcaseViewer();
    else if (action === 'pick') openShowcasePicker();
    else if (action === 'share') copyShowcaseLink();
    else if (action === 'reset') saveShowcase(null);
    else if (action === 'draw') setView('draw');
  });

  for (const button of document.querySelectorAll('[data-sub-back]')) button.addEventListener('click', () => setView(S.subReturnView));
  refs.drawConfirmClose.addEventListener('click', closeDrawConfirm);
  refs.drawConfirmCancel.addEventListener('click', closeDrawConfirm);
  refs.drawConfirmOk.addEventListener('click', confirmPendingDraw);
  refs.drawConfirm.addEventListener('click', (event) => {
    if (event.target === refs.drawConfirm) closeDrawConfirm();
  });

  refs.balanceButton.addEventListener('click', () => toggleBalancePopover());
  refs.themeToggle.addEventListener('click', toggleTheme);
  refs.entryTheme.addEventListener('click', toggleTheme);
  systemDark.addEventListener('change', () => {
    if (!chosenTheme()) applyTheme(readStoredTheme(), false);
  });
  document.addEventListener('click', (event) => {
    if (refs.balanceWrap && !refs.balanceWrap.contains(event.target)) closeBalancePopover();
  });

  refs.navLinks.forEach((link) => {
    link.addEventListener('click', () => setView(link.dataset.view));
  });
  refs.viewMe.addEventListener('click', (event) => {
    const { view, action } = event.target.closest('button')?.dataset || {};
    if (view) setView(view);
    else if (action === 'profile') openProfileModal();
    else if (action === 'welfare') openWelfare();
    else if (action === 'autosell') openAutoSellModal();
    else if (action === 'odds') openOddsModal();
    else if (action === 'app') updater.open();
  });

  const endGuideDrag = (cancelled, event) => {
    const drag = guideDrag;
    if (!drag || (event && drag.id !== event.pointerId)) return;
    guideDrag = null;
    refs.guideCarousel.classList.remove('dragging');
    let target = S.guideSlide;
    if (!cancelled && drag.active) {
      const threshold = Math.max(42, drag.width * 0.14);
      if (Math.abs(drag.dx) >= threshold) target = S.guideSlide + (drag.dx < 0 ? 1 : -1);
      guideAutoHoldUntil = Date.now() + 6500;
    }
    showGuideSlide(target);
  };
  refs.guideViewport.addEventListener('pointerdown', (event) => {
    if (!S.state || S.view !== 'guide' || guideDrag) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest('button, a')) return;
    guideDrag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      width: refs.guideViewport.getBoundingClientRect().width,
      active: false,
    };
  });
  window.addEventListener('pointermove', (event) => {
    const drag = guideDrag;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.active) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        endGuideDrag(true, event);
        return;
      }
      if (Math.abs(dx) < 6) return;
      drag.active = true;
      refs.guideCarousel.classList.add('dragging');
    }
    drag.dx = dx;
    refs.guideTrack.style.transform = `translateX(calc(-${S.guideSlide * 100}% + ${dx}px))`;
    if (event.cancelable) event.preventDefault();
  }, { passive: false });
  window.addEventListener('pointerup', (event) => {
    const drag = guideDrag;
    if (!drag || drag.id !== event.pointerId) return;
    drag.dx = event.clientX - drag.startX;
    endGuideDrag(false, event);
  });
  window.addEventListener('pointercancel', (event) => {
    if (guideDrag && guideDrag.id === event.pointerId) endGuideDrag(true, event);
  });
  window.addEventListener('blur', () => {
    if (guideDrag) endGuideDrag(true);
  });
  refs.guideTrack.addEventListener('click', (event) => {
    const button = event.target.closest('[data-slide-index]');
    if (!button) return;
    const slide = GUIDE_SLIDES[Number(button.dataset.slideIndex)];
    if (!slide) return;
    if (slide.action) setView(slide.action);
    else openGuideInfo(slide.title, slide.detail || slide.desc);
  });
  refs.noticeList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-notice-index]');
    if (!button) return;
    const notice = GUIDE_NOTICES[Number(button.dataset.noticeIndex)];
    if (notice) openGuideInfo(`${notice.kind} · ${notice.title}`, notice.detail);
  });
  refs.eventList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-event-index]');
    if (!button) return;
    const item = GUIDE_EVENTS[Number(button.dataset.eventIndex)];
    if (item?.action === 'welfare') openWelfare();
    else if (item) openGuideInfo(item.title, `${item.period}\n${item.detail}`);
  });
  refs.noticeMore.addEventListener('click', openNoticeMore);
  refs.eventMore.addEventListener('click', openEventMore);

  window.setInterval(() => {
    if (!S.state || S.view !== 'guide') return;
    if (guideDrag || Date.now() < guideAutoHoldUntil) return;
    if (refs.modal && !refs.modal.classList.contains('hidden')) return;
    showGuideSlide(S.guideSlide + 1);
  }, 5500);
  window.setInterval(updateRotationCountdown, 1000);

  refs.poolList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-series]');
    if (!button) return;
    selectPool(Number(button.dataset.series));
  });

  refs.singleBtn.addEventListener('click', () => openDrawConfirm('single'));
  refs.tenBtn.addEventListener('click', () => openDrawConfirm('many', 10));
  refs.manyBtn.addEventListener('click', () => openDrawConfirm('many', 100));
  refs.autoSellBtn.addEventListener('click', openAutoSellModal);
  refs.oddsBtn.addEventListener('click', openOddsModal);
  refs.drawResultsClose.addEventListener('click', closeDrawResults);
  refs.drawCodexBtn.addEventListener('click', () => {
    S.collectionIssue = String(S.selectedSeries);
    S.collectionSelectBuilt = false;
    setView('collection');
  });

  refs.bindButton.addEventListener('click', () => {
    openBindModal();
  });
  refs.deleteGuestButton.addEventListener('click', () => {
    openDeleteGuestModal();
  });
  refs.logoutButton.addEventListener('click', logout);

  refs.collectionIssue.addEventListener('change', () => {
    S.collectionIssue = refs.collectionIssue.value;
    renderCollectionView();
  });

  refs.modalClose.addEventListener('click', closeModal);
  refs.modal.addEventListener('click', (event) => {
    if (event.target === refs.modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (closeTopLayer()) return;
    if (document.documentElement.classList.contains('immersive')) {
      event.preventDefault();
      exitImmersive();
    }
  });
}

/** 关掉最上面的一层弹窗或面板；没有可关的返回 false。 */
function closeTopLayer() {
  if (!refs.drawConfirm.classList.contains('hidden')) closeDrawConfirm();
  else if (!refs.modal.classList.contains('hidden')) closeModal();
  else if (!refs.balancePopover.classList.contains('hidden')) closeBalancePopover();
  else if (marketView.back()) return true;
  else if (S.resultsOpen && S.view === 'draw') closeDrawResults();
  else return false;
  return true;
}

/** 安卓返回键：依次关检视器、开卡动画、弹窗，再退回上级页面和首页。返回 false 时由 APP 处理退出。 */
function handleBack() {
  const overlay = document.querySelector('.rv');
  if (closeCardViewer()) return true;
  if (overlay) {
    overlay.querySelector('.rv-skip').click();
    return true;
  }
  if (closeTopLayer()) return true;
  if (!S.state || S.view === 'guide') return false;
  setView(SUB_VIEWS.has(S.view) ? S.subReturnView : 'guide');
  return true;
}

/**
 * 浏览器里的返回键和侧滑也按 handleBack() 走：垫一条历史记录，被退掉时先处理本页的返回，再垫回去。
 * 没有可退的就不再垫，下一次返回正常离开。
 */
function catchBrowserBack() {
  let armed = false;
  const arm = () => {
    if (armed) return;
    armed = true;
    history.pushState({ ark: 1 }, '');
  };
  window.addEventListener('popstate', () => {
    armed = false;
    if (handleBack()) arm();
  });
  // 只有用户真的动过页面，浏览器才认这条记录。
  document.addEventListener('click', () => S.state && arm());
}

function closeDrawResults() {
  S.resultsOpen = false;
  refs.drawResultsPanel.classList.add('hidden');
}

async function cleanupLegacyWorkers() {
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations
        .filter((registration) => registration.scope.includes('/_v024/minigames/pass/'))
        .map((registration) => registration.unregister()));
    }
  } catch {
    /* service worker cleanup is best-effort */
  }
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys
        .filter((key) => /pelican|ri-pass/i.test(key))
        .map((key) => caches.delete(key)));
    }
  } catch {
    /* cache cleanup is best-effort */
  }
}

async function boot() {
  window.arkBack = handleBack;
  document.documentElement.classList.toggle('in-app', Boolean(window.ArkApp));
  applyTheme(readStoredTheme(), false);
  moveTab = createTabGlide(document.querySelector('.tab-bar'));
  ensureDeviceId();
  marketView = createMarketView({
    api,
    esc,
    requestId,
    showToast,
    openModal,
    closeModal,
    onBalance: setBalance,
    onAuthError: (error) => handleApiError(error),
  });
  drawStage = createDrawStage(refs.drawBox);
  homeView = createHomeView({
    api,
    esc,
    showToast,
    onBalance: setBalance,
    onAuthError: (error) => handleApiError(error),
    openMarket(symbol) {
      setView('market', { after: () => symbol && marketView.select(symbol) });
    },
    openView: (view) => setView(view),
    openCard: openInventoryViewer,
    recentCards,
    codexProgress,
  });
  updater = createUpdater({
    esc,
    showToast,
    openModal,
    closeModal,
    // 有弹窗、抽卡或检视器开着时不打断
    canPrompt: () => !S.busy && refs.modal.classList.contains('hidden') && refs.drawConfirm.classList.contains('hidden') && !document.querySelector('.rv') && !isCardViewerOpen(),
  });
  initEvents();
  if (!window.ArkApp) catchBrowserBack();
  // 从农庄退回来时浏览器可能直接拿出原来的页面，余额和明暗要重新对一遍。
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    applyTheme(readStoredTheme(), false);
    refreshState();
  });
  cleanupLegacyWorkers();
  try {
    const probe = await api('session', {});
    if (probe && probe.authenticated) {
      await loadSession();
    } else {
      let message = '';
      if (probe && probe.reason === 'guest_device') message = '游客存档仅限原设备使用，请使用账号登录。';
      else if (probe && probe.reason === 'device_missing') message = '无法识别当前设备，请刷新页面后重试。';
      else if (probe && probe.reason === 'expired') message = '登录已过期，请重新登录。';
      showEntry(message);
    }
  } catch (error) {
    showEntry();
    if (!error || error.status !== 401) {
      showToast(error && error.message ? error.message : '无法连接服务器。', 'error');
    }
  }
  updater.check();
}

boot();
