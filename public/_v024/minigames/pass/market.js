/**
 * 模拟股市页面：轮询行情、行情列表、个股详情、下单和持仓管理。图表本身在 market-chart.js。
 * 所有价格、盈亏和费用以服务器返回为准，这里只做展示和下单前的预估。
 *
 * 版面：宽屏三栏（列表 / 图表 / 下单）；中屏下单收进抽屉；手机分「列表」和「详情」两级，
 * 根元素上的 is-detail 与 tab-quotes 决定手机当前显示哪一块。
 */
import { avatarHtml } from './avatar.js?v=20261229-84';
import { createChart, formatPercent, formatPrice, formatTime, formatVolume, pad2, toneOf } from './market-chart.js?v=20261229-84';

/** line 是分时图：取 1 分钟线，只画当天。 */
const FRAMES = [['line', '分时'], ['60', '1分'], ['300', '5分'], ['900', '15分'], ['3600', '1时'], ['86400', '日线']];
const OVERLAYS = [['ma', '均线'], ['boll', '布林']];
const SUBS = [['macd', 'MACD'], ['rsi', 'RSI'], ['kdj', 'KDJ']];
const CAT_LABEL = { futures: '期货', equity: '股票', index: '指数' };
const FEED_LABEL = { news: '快讯', review: '复盘', whale: '大户', liq: '爆仓', rumor: '突发', macro: '宏观', split: '公告', earnings: '财报' };
const REASON_LABEL = { liq: '强平', cap: '封顶止盈', tp: '止盈', sl: '止损', manual: '平仓', cancel: '撤单' };
/** 每个标签下的二级分类。 */
const SUB_TABS = {
  positions: [['open', '持有中'], ['closed', '已结束']],
  feed: [['main', '要闻'], ['whale', '大户动作'], ['review', '复盘'], ['mine', '当前标的']],
  rank: [['week', '本周盈亏'], ['whales', '大户持仓']],
};
const FEED_FILTER = {
  main: (item) => !['whale', 'liq', 'review'].includes(item.kind),
  whale: (item) => ['whale', 'liq'].includes(item.kind),
  review: (item) => item.kind === 'review',
  mine: (item, symbol) => item.symbol === symbol,
};
const POLL_MS = 2000;
const TREND_MS = 60000;
const RESORT_MS = 10000;
const MAX_BARS = 1500;
const PREFS_KEY = 'ark-market-prefs';

const $ = (selector) => document.querySelector(selector);
const formatNet = (value) => `${value > 0 ? '+' : ''}${Number(value || 0).toFixed(2)}`;
const dayStart = (seconds) => Math.floor((seconds + 28800) / 86400) * 86400 - 28800;

/** 看盘偏好（周期、指标、自选）只存在本机。 */
function readPrefs() {
  const base = { frame: 'line', main: 'ma', sub: 'none', stars: [] };
  try {
    const saved = { ...base, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') };
    if (!FRAMES.some(([key]) => key === saved.frame)) saved.frame = base.frame;
    if (!Array.isArray(saved.stars)) saved.stars = [];
    return saved;
  } catch {
    return base;
  }
}

/** 列表里的迷你走势：虚线是开盘价。 */
function sparkline(points) {
  if (points.length < 2) return '';
  const high = Math.max(...points);
  const low = Math.min(...points);
  const y = (value) => (22 - ((value - low) / (high - low || 1)) * 20).toFixed(1);
  const path = points.map((value, index) => `${((index / (points.length - 1)) * 64).toFixed(1)},${y(value)}`).join(' ');
  return `<line x1="0" x2="64" y1="${y(points[0])}" y2="${y(points[0])}"/><polyline points="${path}"/>`;
}

export function createMarketView({ api, esc, requestId, showToast, openModal, closeModal, onBalance, onAuthError }) {
  const refs = {
    root: $('#view-market'),
    main: $('#view-market .mk-main'),
    sheetTitle: $('#marketSheetTitle'),
    brief: $('#marketBrief'),
    filters: $('#marketFilters'),
    sort: $('#marketSort'),
    symbols: $('#marketSymbols'),
    name: $('#marketName'),
    code: $('#marketCode'),
    star: $('#marketStar'),
    price: $('#marketPrice'),
    change: $('#marketChange'),
    stats: $('#marketStats'),
    ticker: $('#marketTicker'),
    frames: $('#marketFrames'),
    indicators: $('#marketIndicators'),
    chart: $('#marketChart'),
    readout: $('#marketReadout'),
    long: $('#marketLong'),
    short: $('#marketShort'),
    crowdBar: $('#marketCrowdBar'),
    mine: $('#marketMine'),
    modes: $('#marketModes'),
    spotForm: $('#marketSpotForm'),
    actions: $('#marketActions'),
    buyBox: $('#marketBuyBox'),
    sellBox: $('#marketSellBox'),
    amount: $('#marketAmount'),
    spotEstimate: $('#marketSpotEstimate'),
    buy: $('#marketBuy'),
    form: $('#marketForm'),
    sides: $('#marketSides'),
    margin: $('#marketMargin'),
    leverages: $('#marketLeverages'),
    tp: $('#marketTp'),
    sl: $('#marketSl'),
    estimate: $('#marketEstimate'),
    submit: $('#marketSubmit'),
    tabs: $('#marketTabs'),
    account: $('#marketAccount'),
    subs: $('#marketSubs'),
    panel: $('#marketPanel'),
    rules: $('#marketRules'),
    flash: $('#marketFlash'),
  };
  const prefs = readPrefs();
  const phone = window.matchMedia('(max-width: 760px)');
  const V = {
    active: false,
    timer: null,
    token: 0,
    symbol: 'RHINE',
    mode: 'spot',
    action: 'buy',
    percent: 100,
    side: 'long',
    leverage: 10,
    detail: false, // 手机：是否在个股详情
    quotes: true, // 手机：列表页当前是不是「行情」标签
    tab: 'positions',
    sub: { positions: 'open', feed: 'main', rank: 'week' },
    filter: 'all',
    sort: { key: '', dir: -1 },
    sortedAt: 0,
    rows: new Map(),
    trends: null,
    trendsAt: 0,
    listScroll: 0,
    data: null,
    bars: [],
    fresh: true, // 换标的或周期后第一次有数据时重设图表范围
    rank: null,
    seen: null,
    holding: false,
    submitting: false,
  };
  const chart = createChart({ canvas: refs.chart, legend: $('#marketLegend'), tip: $('#marketTip') });
  const isLine = () => prefs.frame === 'line';
  const tf = () => (isLine() ? 60 : Number(prefs.frame));
  const quote = () => V.data?.symbols.find((item) => item.code === V.symbol);
  const pressed = (box, key, value) => {
    for (const button of box.querySelectorAll(`[data-${key}]`)) button.setAttribute('aria-pressed', String(button.dataset[key] === value));
  };
  const savePrefs = () => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // 存储被禁用时只在本次打开期间生效。
    }
  };

  // ---------- 行情列表 ----------

  function renderBrief() {
    const { symbols, earnings, server_time: now } = V.data;
    const index = symbols.find((item) => item.cat === 'index');
    const others = symbols.filter((item) => item !== index);
    const up = others.filter((item) => item.change > 0).length;
    const down = others.filter((item) => item.change < 0).length;
    const left = Math.max(0, earnings.end - now);
    refs.brief.dataset.symbol = index.code;
    refs.brief.innerHTML = `
      <span class="mk-brief-name">${esc(index.name)}</span>
      <strong class="mk-${toneOf(index.change)}">${formatPrice(index.price)}</strong>
      <span class="mk-brief-change mk-${toneOf(index.change)}">${formatPercent(index.change)}</span>
      <span class="mk-breadth" style="--up:${up};--down:${down};--flat:${others.length - up - down}"><i></i><i></i><i></i></span>
      <span class="mk-brief-foot"><span>涨 ${up} · 跌 ${down}</span><span class="${earnings.active ? 'mk-hot' : ''}">${earnings.active ? `财报夜 ${Math.floor(left / 60)}:${pad2(left % 60)}` : `财报夜 ${formatTime(earnings.start)}`}</span></span>`;
  }

  function listed() {
    const { key, dir } = V.sort;
    const list = V.data.symbols.filter((item) => V.filter === 'all' || (V.filter === 'star' ? prefs.stars.includes(item.code) : item.cat === V.filter));
    if (!key) return list;
    return [...list].sort((a, b) => dir * (key === 'name' ? a.name.localeCompare(b.name, 'zh') : a[key] - b[key]));
  }

  function buildSymbols() {
    V.sortedAt = Date.now();
    V.rows.clear();
    const list = listed();
    refs.symbols.innerHTML = list.map((item) => `
      <button class="mk-symbol" type="button" data-symbol="${esc(item.code)}">
        <span class="mk-symbol-name">${esc(item.name)}<small>${esc(item.code)}</small></span>
        <svg class="mk-spark" viewBox="0 0 64 24" preserveAspectRatio="none" aria-hidden="true"></svg>
        <span class="mk-symbol-price"></span>
        <span class="mk-symbol-change"></span>
      </button>`).join('') || '<p class="mk-empty">还没有自选。打开一只标的，点名称旁的星标就会收进来。</p>';
    for (const row of refs.symbols.querySelectorAll('.mk-symbol')) {
      V.rows.set(row.dataset.symbol, { row, spark: row.querySelector('svg'), price: row.children[2], change: row.children[3] });
    }
    for (const button of refs.sort.querySelectorAll('button')) {
      const active = button.dataset.sort === V.sort.key;
      button.dataset.dir = active ? (V.sort.dir > 0 ? 'asc' : 'desc') : '';
    }
    patchSymbols();
  }

  /** 只改数字和走势，不重建按钮，点击和滚动都不会被打断。 */
  function patchSymbols() {
    for (const item of V.data.symbols) {
      const parts = V.rows.get(item.code);
      if (!parts) continue;
      const tone = toneOf(item.change);
      parts.price.textContent = formatPrice(item.price);
      parts.change.textContent = formatPercent(item.change);
      parts.row.dataset.tone = tone;
      parts.row.classList.toggle('active', item.code === V.symbol);
      const trend = V.trends?.[item.code];
      if (trend) parts.spark.innerHTML = sparkline([...trend.slice(0, -1), item.price]);
    }
  }

  function renderSymbols() {
    if (V.sort.key && Date.now() - V.sortedAt > RESORT_MS && !V.holding) buildSymbols();
    else if (V.rows.size || V.filter === 'star') patchSymbols();
    else buildSymbols();
  }

  // ---------- 个股详情 ----------

  function renderQuote() {
    const item = quote();
    if (!item) return;
    const tone = toneOf(item.change);
    const starred = prefs.stars.includes(item.code);
    refs.name.textContent = item.name;
    refs.code.textContent = `${item.code} · ${CAT_LABEL[item.cat] || ''}`;
    refs.star.setAttribute('aria-pressed', String(starred));
    refs.star.setAttribute('aria-label', starred ? '移出自选' : '加入自选');
    refs.sheetTitle.innerHTML = `${esc(item.name)} <span class="mk-${tone}">${formatPrice(item.price)}</span>`;
    refs.price.textContent = formatPrice(item.price);
    refs.price.className = `mk-price mk-${tone}`;
    refs.change.textContent = `${formatNet(item.price - item.open)}　${formatPercent(item.change)}`;
    refs.change.className = `mk-${tone}`;
    refs.stats.innerHTML = [
      ['最高', formatPrice(item.high), toneOf(item.high - item.open)],
      ['最低', formatPrice(item.low), toneOf(item.low - item.open)],
      ['开盘', formatPrice(item.open)],
      ['振幅', formatPercent((item.high - item.low) / item.open).replace('+', '')],
      ['成交量', formatVolume(item.volume)],
    ].map(([label, value, color]) => `<div><dt>${label}</dt><dd${color ? ` class="mk-${color}"` : ''}>${value}</dd></div>`).join('');
    refs.long.textContent = `看多 ${item.long_pct}%`;
    refs.short.textContent = `${100 - item.long_pct}% 看空`;
    refs.crowdBar.style.setProperty('--long', item.long_pct);
  }

  /** 图表上方只留一条消息：财报夜优先，其次是当前标的半小时内的消息，再次是全市场最新要闻。 */
  function renderTicker() {
    const { earnings, feed, server_time: now } = V.data;
    const own = feed.find((item) => item.symbol === V.symbol && item.kind !== 'whale' && now - item.t < 1800);
    const item = own || feed.find((entry) => FEED_FILTER.main(entry));
    const left = Math.max(0, earnings.end - now);
    const [tag, text, time] = earnings.active
      ? ['财报夜', `还剩 ${Math.floor(left / 60)}:${pad2(left % 60)}，波动放大${earnings.leads.length ? `，主角 ${earnings.leads.join('、')}` : ''}`, '']
      : item ? [FEED_LABEL[item.kind] || '消息', item.text, formatTime(item.t)] : ['消息', '市场平静，暂时没有新消息', ''];
    refs.ticker.classList.toggle('mk-hot', earnings.active);
    refs.ticker.innerHTML = `<b>${tag}</b><span>${esc(text)}</span><time>${time}</time>`;
  }

  function renderChart() {
    const lines = [];
    for (const position of V.data.positions) {
      if (position.symbol !== V.symbol || position.status !== 'open') continue;
      const side = `${position.side === 'long' ? '多' : '空'} ${position.leverage}x`;
      lines.push({ price: position.entry, text: `${side} 开仓` });
      lines.push({ price: position.liq, text: `${side} 强平`, danger: true });
    }
    const held = V.data.holdings.find((item) => item.symbol === V.symbol);
    if (held) lines.push({ price: held.avg, text: '囤股成本' });
    const from = isLine() ? dayStart(V.data.server_time) : 0;
    const bars = from ? V.bars.filter((bar) => bar[0] >= from) : V.bars;
    const patch = { bars, marks: V.data.marks, lines, tf: tf(), line: isLine(), base: quote().open, main: prefs.main, sub: prefs.sub };
    if (V.fresh && bars.length) {
      V.fresh = false;
      patch.count = isLine() ? Math.max(120, bars.length) : Math.round(Math.max(48, Math.min(130, refs.chart.clientWidth / 7)));
    }
    chart.update(patch);
    refs.readout.hidden = bars.length > 0;
  }

  /** 手机详情页图表下方：当前标的上自己的仓位。电脑上看下方持仓表。 */
  function renderMine() {
    const own = (item) => item.symbol === V.symbol;
    const cards = [...V.data.holdings.filter(own).map(holdingCard), ...V.data.positions.filter(own).map(positionCard)];
    refs.mine.innerHTML = cards.length ? `<h3>我的仓位</h3>${cards.join('')}` : '';
  }

  // ---------- 下单 ----------

  /** 囤股单边手续费率。 */
  const spotFee = () => V.data.trader.spot_fee_rate;

  const fillEstimate = (box, rows, note) => {
    box.innerHTML = `${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}${note ? `<p>${note}</p>` : ''}`;
  };

  function renderSpot() {
    if (!V.data) return;
    const item = quote();
    const { trader, rules } = V.data;
    const held = V.data.holdings.find((entry) => entry.symbol === V.symbol);
    const busy = V.data.spot_orders.some((order) => order.symbol === V.symbol);
    const cut = `盈利抽成 ${Math.round(trader.cut_rate * 100)}%`;
    const selling = V.action === 'sell';
    pressed(refs.actions, 'action', V.action);
    refs.buyBox.classList.toggle('hidden', selling);
    refs.sellBox.classList.toggle('hidden', !selling);
    refs.buy.className = `mk-submit mk-bg-${selling ? 'down' : 'up'}`;
    if (selling) {
      if (!V.holding) {
        refs.sellBox.innerHTML = held ? `
          <div class="mk-label"><span>可卖</span><span>${held.shares} 股</span></div>
          <div class="mk-seg" role="group" aria-label="卖出比例">${rules.sell_percents.map((percent) => `<button type="button" data-percent="${percent}" aria-pressed="${percent === V.percent}">${percent === 100 ? '全部' : `${percent}%`}</button>`).join('')}</div>`
          : `<p class="mk-empty">还没有囤 ${esc(item.name)}。</p>`;
      }
      fillEstimate(refs.spotEstimate, held ? [
        ['到手约', `${((held.value * V.percent) / 100).toFixed(2)} 缘元`],
        ['这部分盈亏', `<span class="mk-${toneOf(held.net)}">${formatNet((held.net * V.percent) / 100)}</span>`],
        ['成本均价', formatPrice(held.avg)],
      ] : [], held ? `已扣手续费 ${(spotFee() * 100).toFixed(2)}% 和${cut}` : '');
      refs.buy.textContent = busy ? '等待成交' : `卖出 ${V.percent === 100 ? '全部' : `${V.percent}%`}`;
      refs.buy.disabled = V.submitting || !held || busy;
      return;
    }
    const amount = Number(refs.amount.value) || 0;
    // 卖出还要再付一次手续费，回本价要把两边都算进去。
    const even = item.price / (1 - spotFee()) ** 2;
    fillEstimate(refs.spotEstimate, [
      ['约可买', `${((amount * (1 - spotFee())) / item.price).toFixed(4)} 股`],
      ['手续费', `约 ${(amount * spotFee()).toFixed(2)}（每边 ${(spotFee() * 100).toFixed(2)}%）`],
      ['回本价', `${formatPrice(even)}（${formatPercent(even / item.price - 1)}）`],
    ], `${cut}，涨到成本的 ${rules.spot_cap_mult} 倍自动卖出`);
    refs.buy.textContent = `买入 ${item.name}`;
    refs.buy.disabled = V.submitting;
  }

  function renderEstimate() {
    if (!V.data) return;
    renderSpot();
    for (const label of refs.root.querySelectorAll('[data-available]')) label.textContent = `可用 ${V.data.balance}`;
    const item = quote();
    const { trader, rules } = V.data;
    const margin = Number(refs.margin.value) || 0;
    const side = V.side === 'long' ? 1 : -1;
    const cost = V.leverage * trader.fee_rate;
    const ratio = side > 0
      ? (V.leverage - 1 + cost) / (V.leverage * (1 - rules.maintenance))
      : (V.leverage + 1 - cost) / (V.leverage * (1 + rules.maintenance));
    const notional = margin * V.leverage;
    const best = Math.min(rules.max_profit_mult, side < 0 ? V.leverage : Infinity) * margin * (1 - trader.cut_rate);
    fillEstimate(refs.estimate, [
      ['仓位价值', `${notional} 缘元`],
      ['预计强平价', `${formatPrice(item.price * ratio)}（${formatPercent(ratio - 1)}）`],
      ['最多亏 / 最多赚', `${margin} / 约 ${Math.floor(best)}`],
      ['开平手续费', `约 ${(notional * trader.fee_rate * 2).toFixed(2)}（保证金的 ${(cost * 200).toFixed(1)}%）`],
    ], `盈利抽成 ${Math.round(trader.cut_rate * 100)}%`);
    refs.submit.textContent = `${V.side === 'long' ? '做多' : '做空'} ${item.name} ${V.leverage}x`;
    refs.submit.className = `mk-submit mk-bg-${V.side === 'long' ? 'up' : 'down'}`;
    refs.submit.disabled = V.submitting;
  }

  /** 中屏和手机上下单区是底部抽屉；宽屏常驻显示，这个开关不起作用。 */
  const toggleSheet = (open) => refs.root.classList.toggle('sheet-open', open);

  function renderTicket() {
    refs.leverages.innerHTML = V.data.rules.leverages.map((value) => `<button type="button" data-leverage="${value}" aria-pressed="${value === V.leverage}">${value}x</button>`).join('');
    pressed(refs.sides, 'side', V.side);
    pressed(refs.modes, 'mode', V.mode);
    refs.spotForm.classList.toggle('hidden', V.mode !== 'spot');
    refs.form.classList.toggle('hidden', V.mode !== 'lever');
    refs.margin.placeholder = `至少 ${V.data.rules.min_margin}`;
    renderEstimate();
  }

  // ---------- 持仓、资讯、榜单 ----------

  const sideTag = (item) => `<span class="mk-side mk-side-${item.side}">${item.side === 'long' ? '多' : '空'} ${item.leverage}x</span>`;
  const SPOT_TAG = '<span class="mk-side">囤股</span>';
  const symbolLink = (item) => `<button class="mk-link" type="button" data-symbol="${esc(item.symbol)}">${esc(item.name)}</button>`;
  const cells = (list) => `<dl class="mk-cells">${list.map(([label, value, tone]) => `<div${String(value).length > 9 ? ' class="wide"' : ''}><dt>${label}</dt><dd${tone ? ` class="${tone}"` : ''}>${value}</dd></div>`).join('')}</dl>`;
  const netOf = (net, base) => `<strong class="mk-row-net mk-${toneOf(net)}">${formatNet(net)}<small>${formatPercent(net / base, 1)}</small></strong>`;
  const priceOf = (code) => V.data.symbols.find((item) => item.code === code)?.price;

  function holdingCard(item) {
    const busy = V.data.spot_orders.some((order) => order.symbol === item.symbol);
    return `<div class="mk-row">
      <div class="mk-row-main">${symbolLink(item)}${SPOT_TAG}</div>${netOf(item.net, item.cost)}
      ${cells([['持有', `${item.shares} 股`], ['成本', item.cost], ['均价', formatPrice(item.avg)], ['现价', formatPrice(priceOf(item.symbol))]])}
      <div class="mk-row-actions"><button class="btn small" type="button" data-sell="100" data-sell-symbol="${esc(item.symbol)}"${busy ? ' disabled' : ''}>${busy ? '等待成交' : '全部卖出'}</button></div>
    </div>`;
  }

  function positionCard(item) {
    const pending = item.status === 'pending';
    const price = priceOf(item.symbol);
    const guard = item.tp || item.sl ? `${item.tp ? formatPrice(item.tp) : '—'} / ${item.sl ? formatPrice(item.sl) : '—'}` : '未设置';
    return `<div class="mk-row">
      <div class="mk-row-main">${symbolLink(item)}${sideTag(item)}</div>${pending ? '<span class="mk-row-net mk-wait">等待成交</span>' : netOf(item.net, item.margin)}
      ${cells(pending ? [['保证金', item.margin]] : [['保证金', item.margin], ['开仓 / 现价', `${formatPrice(item.entry)} / ${formatPrice(price)}`], ['强平价', `${formatPrice(item.liq)}（差 ${(Math.abs(item.liq / price - 1) * 100).toFixed(2)}%）`, 'mk-danger'], ['止盈 / 止损', guard]])}
      <div class="mk-row-actions">
        ${pending ? '' : `<button class="btn small" type="button" data-protect="${item.id}">止盈止损</button>`}
        <button class="btn small" type="button" data-close="${item.id}"${item.closing ? ' disabled' : ''}>${item.closing ? '处理中' : pending ? '撤单' : '平仓'}</button>
      </div>
    </div>`;
  }

  function openHtml() {
    const { holdings, spot_orders: orders, positions } = V.data;
    const waiting = orders.map((order) => `<div class="mk-row">
      <div class="mk-row-main">${symbolLink(order)}${SPOT_TAG}</div><span class="mk-row-net mk-wait">等待成交</span>
      ${cells([[order.action === 'buy' ? '买入' : '卖出', order.action === 'buy' ? `${order.amount} 缘元` : `${order.amount}%`]])}
    </div>`);
    const rows = [...waiting, ...holdings.map(holdingCard), ...positions.map(positionCard)];
    return rows.join('') || '<p class="mk-empty">还没有持仓。可以先囤一点股票，涨了再卖。</p>';
  }

  const reasonOf = (item) => (item.kind === 'spot' && item.reason === 'manual' ? '卖出' : REASON_LABEL[item.reason] || '');

  function closedHtml() {
    const { history, trader } = V.data;
    if (!history.length) return '<p class="mk-empty">还没有了结的交易。</p>';
    return `<p class="mk-note">共 ${trader.trades} 笔，赚钱 ${trader.wins} 笔，累计最高曾赚 ${trader.peak.toFixed(0)}</p>${history.map((item) => `
      <div class="mk-row mk-row-slim">
        <div class="mk-row-main"><span>${esc(item.name)}</span>${item.kind === 'spot' ? SPOT_TAG : sideTag(item)}<span class="${item.reason === 'liq' ? 'mk-danger' : 'mk-flat'}">${reasonOf(item)}</span></div>
        <strong class="mk-row-net mk-${toneOf(item.net)}">${formatNet(item.net)}</strong>
        <div class="mk-row-detail">${formatTime(item.closed_at, 'full')} · ${item.kind === 'spot' ? `成本 ${item.cost}，卖价 ${formatPrice(item.exit)}` : `保证金 ${item.margin}${item.exit ? `，${formatPrice(item.entry)} → ${formatPrice(item.exit)}` : ''}`}</div>
      </div>`).join('')}`;
  }

  function feedHtml() {
    const kind = V.sub.feed;
    const items = V.data.feed.filter((item) => FEED_FILTER[kind](item, V.symbol)).slice(0, 30);
    const macro = kind === 'main' && V.data.macro.text ? `<p class="mk-note">${esc(V.data.macro.text)}</p>` : '';
    if (!items.length) return `${macro}<p class="mk-empty">暂时没有这类消息。</p>`;
    return macro + items.map((item) => `
      <${item.symbol ? `button type="button" data-symbol="${esc(item.symbol)}"` : 'div'} class="mk-feed"><time>${formatTime(item.t)}</time><span class="mk-feed-tag mk-kind-${esc(item.kind)}">${FEED_LABEL[item.kind] || '消息'}</span><span>${esc(item.text)}</span></${item.symbol ? 'button' : 'div'}>`).join('');
  }

  function whalesHtml() {
    return V.data.npcs.map((npc) => {
      const position = npc.position;
      const name = position && V.data.symbols.find((item) => item.code === position.symbol)?.name;
      return `
        <div class="mk-row mk-row-slim">
          <div class="mk-row-main"><span>${esc(npc.name)}</span>${position ? sideTag({ side: position.side > 0 ? 'long' : 'short', leverage: position.leverage }) : ''}</div>
          <strong class="mk-row-net mk-${toneOf(npc.realized)}">${formatNet(npc.realized)}</strong>
          <div class="mk-row-detail">${esc(npc.note)} · ${position ? `持有 ${esc(name)}，浮动 ${formatNet(position.pnl)}` : '空仓观望'}</div>
        </div>`;
    }).join('');
  }

  function rankHtml() {
    if (!V.rank) return '<p class="mk-empty">正在载入榜单。</p>';
    const list = (title, rows) => `<div class="mk-rank"><h3>${title}</h3>${rows.length ? `<ol>${rows.map((row, index) => `<li class="${row.me ? 'me' : ''}"><i>${index + 1}</i>${avatarHtml(row)}<span>${esc(row.label)}${row.me ? '（我）' : ''}</span><b class="mk-${toneOf(row.pnl)}">${formatNet(row.pnl)}</b></li>`).join('')}</ol>` : '<p class="mk-empty">本周暂无</p>'}</div>`;
    const me = V.rank.me ? `我本周 ${V.rank.me.trades} 笔，净盈亏 ${formatNet(V.rank.me.pnl)}` : '我本周还没有交易';
    return `<p class="mk-note">${me}。每周一重置，只排名，不发奖励。</p><div class="mk-ranks">${list('本周赌神', V.rank.top)}${list('本周韭菜', V.rank.bottom)}</div>`;
  }

  function renderAccount() {
    const { holdings, positions, trader, balance } = V.data;
    const value = holdings.reduce((sum, item) => sum + item.value, 0) + positions.reduce((sum, item) => sum + item.margin + (item.net || 0), 0);
    const floating = [...holdings, ...positions].reduce((sum, item) => sum + (item.net || 0), 0);
    refs.account.innerHTML = [
      ['可用缘元', balance],
      ['持仓价值', value.toFixed(2)],
      ['浮动盈亏', formatNet(floating), floating],
      ['累计净盈亏', formatNet(trader.realized), trader.realized],
    ].map(([label, text, tone]) => `<div><span>${label}</span><b${tone === undefined ? '' : ` class="mk-${toneOf(tone)}"`}>${text}</b></div>`).join('');
  }

  const showsQuotes = () => phone.matches && V.quotes;

  function renderPanel() {
    refs.root.classList.toggle('is-detail', V.detail);
    refs.root.classList.toggle('tab-quotes', V.quotes);
    const current = showsQuotes() ? 'quotes' : V.tab;
    const count = V.data.positions.length + V.data.holdings.length;
    for (const button of refs.tabs.querySelectorAll('button')) {
      button.setAttribute('aria-selected', String(button.dataset.tab === current));
      if (button.dataset.tab === 'positions') button.textContent = count ? `持仓 ${count}` : '持仓';
    }
    refs.account.classList.toggle('hidden', V.tab !== 'positions');
    if (V.tab === 'positions') renderAccount();
    const sub = V.sub[V.tab];
    refs.subs.innerHTML = SUB_TABS[V.tab].map(([key, label]) => `<button type="button" data-sub="${key}" aria-pressed="${key === sub}">${key === 'mine' ? `只看${esc(quote().name)}` : label}</button>`).join('');
    const views = { open: openHtml, closed: closedHtml, week: rankHtml, whales: whalesHtml };
    refs.panel.innerHTML = V.tab === 'feed' ? feedHtml() : views[sub]();
  }

  function render() {
    renderQuote();
    renderTicker();
    renderChart();
    renderEstimate();
    renderBrief();
    renderSymbols();
    // 按住鼠标或手指时不重建按钮，否则点击会落空。
    if (V.holding) return;
    renderMine();
    renderPanel();
  }

  // ---------- 数据 ----------

  function mergeBars(snapshot) {
    if (!snapshot.after || !V.bars.length) {
      V.bars = snapshot.bars;
      return;
    }
    const from = snapshot.bars.length ? snapshot.bars[0][0] : Infinity;
    V.bars = V.bars.filter((bar) => bar[0] < from).concat(snapshot.bars).slice(-MAX_BARS);
  }

  /** 对比历史记录，发现刚了结的交易就提示；首次载入只记录不提示。 */
  function announceClosed(history) {
    const fresh = V.seen ? history.filter((item) => !V.seen.has(item.key)) : [];
    V.seen = new Set(history.map((item) => item.key));
    for (const item of fresh.reverse()) {
      if (item.reason === 'cancel') showToast('已撤单，保证金全额退回。');
      else if (item.reason === 'liq') {
        showToast(`${item.name} ${item.leverage}x 爆仓，亏损 ${Math.abs(item.net).toFixed(2)} 缘元`, 'error');
        refs.flash.classList.remove('on');
        void refs.flash.offsetWidth;
        refs.flash.classList.add('on');
      } else showToast(`${item.name} ${reasonOf(item)} ${formatNet(item.net)} 缘元`, item.net >= 0 ? 'success' : 'error');
    }
  }

  async function load(full = false) {
    const token = ++V.token;
    const after = !full && V.bars.length > 1 ? V.bars[V.bars.length - 2][0]
      : isLine() ? dayStart(V.data?.server_time ?? Date.now() / 1000) : 0;
    const trends = !V.trends || Date.now() - V.trendsAt > TREND_MS;
    try {
      const snapshot = await api('market_snapshot', { symbol: V.symbol, tf: tf(), after, trends });
      if (token !== V.token || !V.active) return;
      const first = !V.data;
      const splitting = V.data && snapshot.feed.some((item) => item.kind === 'split' && item.symbol === V.symbol && item.id > V.data.feed[0]?.id);
      V.data = snapshot;
      if (snapshot.trends) {
        V.trends = snapshot.trends;
        V.trendsAt = Date.now();
      }
      if (splitting) V.bars = [];
      mergeBars(snapshot);
      announceClosed(snapshot.history);
      onBalance(snapshot.balance);
      if (first) renderTicket();
      render();
      if (splitting) load(true);
    } catch (error) {
      if (token !== V.token || !V.active) return;
      if (error.status === 401) onAuthError(error);
      else if (!V.data || error.status === 503) {
        refs.readout.hidden = false;
        refs.readout.textContent = error.message;
      }
    }
  }

  async function loadRank() {
    try {
      V.rank = await api('market_rank', {});
      if (V.active && V.tab === 'rank') renderPanel();
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  function schedule() {
    clearTimeout(V.timer);
    if (!V.active) return;
    V.timer = setTimeout(async () => {
      if (!document.hidden) await load();
      schedule();
    }, POLL_MS);
  }

  function renderTools() {
    pressed(refs.frames, 'frame', prefs.frame);
    pressed(refs.indicators, 'overlay', isLine() ? '' : prefs.main);
    pressed(refs.indicators, 'study', prefs.sub);
    for (const button of refs.indicators.querySelectorAll('[data-overlay]')) button.disabled = isLine();
  }

  /** 换标的或换周期：清空图表并重新取全量 K 线。 */
  function reloadSeries() {
    V.bars = [];
    V.fresh = true;
    chart.reset({ tf: tf(), line: isLine() });
    refs.readout.hidden = false;
    refs.readout.textContent = '正在载入行情';
    if (V.data) {
      patchSymbols();
      renderQuote();
      renderTicker();
      renderEstimate();
      renderMine();
      renderPanel();
    }
    load(true);
  }

  // ---------- 手机上的页面切换 ----------

  const scroller = () => refs.root.closest('.content') || document.scrollingElement;

  function openDetail() {
    if (!phone.matches || V.detail) return;
    V.listScroll = scroller().scrollTop;
    V.detail = true;
    refs.root.classList.add('is-detail');
    scroller().scrollTop = 0;
  }

  function closeDetail() {
    V.detail = false;
    toggleSheet(false);
    refs.root.classList.remove('is-detail');
    scroller().scrollTop = V.listScroll;
  }

  function toggleMax(open) {
    refs.main.classList.toggle('is-max', open);
    refs.indicators.querySelector('[data-max]').setAttribute('aria-pressed', String(open));
  }

  function pickSymbol(symbol) {
    if (symbol !== V.symbol) {
      V.symbol = symbol;
      V.percent = 100;
      reloadSeries();
    }
    openDetail();
  }

  function showTab(tab) {
    V.quotes = tab === 'quotes';
    if (!V.quotes) V.tab = tab;
    renderPanel();
    if (tab === 'rank') loadRank();
  }

  // ---------- 操作 ----------

  /** 下单共用流程：防重复点击、更新余额、切到持仓页。成功返回 true。 */
  async function placeOrder(path, body) {
    if (V.submitting || !V.data) return false;
    V.submitting = true;
    renderEstimate();
    try {
      const result = await api(path, { symbol: V.symbol, ...body, request_id: requestId() });
      onBalance(result.balance);
      V.tab = 'positions';
      V.sub.positions = 'open';
      showToast('已下单，按下一跳价格成交。', 'success');
      toggleSheet(false);
      await load();
      return true;
    } catch (error) {
      if (error.status === 401) onAuthError(error);
      else showToast(error.message, 'error');
      return false;
    } finally {
      V.submitting = false;
      renderEstimate();
    }
  }

  function submitSpot(event) {
    event.preventDefault();
    if (V.action === 'sell') placeOrder('market_spot', { action: 'sell', percent: V.percent });
    else placeOrder('market_spot', { action: 'buy', amount: Number(refs.amount.value) });
  }

  async function submitOrder(event) {
    event.preventDefault();
    const done = await placeOrder('market_open', {
      side: V.side,
      margin: Number(refs.margin.value),
      leverage: V.leverage,
      tp: refs.tp.value || null,
      sl: refs.sl.value || null,
    });
    if (!done) return;
    refs.tp.value = '';
    refs.sl.value = '';
  }

  async function closeOrder(id) {
    try {
      await api('market_close', { position_id: id });
      await load();
    } catch (error) {
      if (error.status === 401) onAuthError(error);
      else showToast(error.message, 'error');
    }
  }

  function openProtect(id) {
    const item = V.data.positions.find((position) => position.id === id);
    if (!item) return;
    openModal('止盈止损', `<form id="marketProtect" class="auth-form" novalidate>
      <p class="modal-note">${esc(item.name)} ${item.side === 'long' ? '做多' : '做空'} ${item.leverage}x，开仓价 ${formatPrice(item.entry)}。触价后按当时价格成交，留空表示不设置。</p>
      <label for="protectTp">止盈价</label>
      <input id="protectTp" type="number" inputmode="decimal" step="any" min="0" value="${item.tp ?? ''}">
      <label for="protectSl">止损价</label>
      <input id="protectSl" type="number" inputmode="decimal" step="any" min="0" value="${item.sl ?? ''}">
      <div class="modal-actions"><button class="btn primary" type="submit">保存</button></div>
    </form>`);
    $('#marketProtect').addEventListener('submit', async (event) => {
      event.preventDefault();
      try {
        await api('market_protect', { position_id: id, tp: $('#protectTp').value || null, sl: $('#protectSl').value || null });
        closeModal();
        showToast('止盈止损已更新。', 'success');
        load();
      } catch (error) {
        showToast(error.message, 'error');
      }
    });
  }

  function openRules() {
    if (!V.data) return;
    const { rules } = V.data;
    openModal('股市规则', `
      <p class="modal-note">这是用缘元玩的模拟市场，和真实行情无关，仅供娱乐。</p>
      <ul class="mk-rules">
        <li>价格每 ${rules.tick_sec} 秒跳一次，单跳最多 0.5%。买卖和平仓都按下一跳价格成交。</li>
        <li><b>囤股</b>：低买高卖，没有杠杆，不会爆仓，也没有持仓费。涨到成本的 ${rules.spot_cap_mult} 倍会自动卖出。</li>
        <li><b>杠杆</b>：可做多做空。最多亏完保证金，最多赚保证金的 ${rules.max_profit_mult} 倍；强平后剩余的钱会退回，仓位每小时另收 0.02% 持仓费。</li>
        <li>手续费和盈利抽成会变动，以下单时显示的为准。杠杆仓位沿用开仓时的费率，囤股按买卖当时的费率。</li>
        <li>行情里会有诱多和诱空，结束后公布复盘。</li>
        <li>财报夜每天 12:30 和 20:30 各 20 分钟，全场波动放大。</li>
        <li>大户、多空比和快讯反映的是已经发生的行情。</li>
      </ul>`);
  }

  // ---------- 事件 ----------

  const TOOL_ICON = { out: '缩小', in: '放大' };
  refs.frames.innerHTML = FRAMES.map(([key, label]) => `<button type="button" data-frame="${key}">${label}</button>`).join('');
  refs.indicators.innerHTML = `${OVERLAYS.map(([key, label]) => `<button type="button" data-overlay="${key}">${label}</button>`).join('')}<i></i>${SUBS.map(([key, label]) => `<button type="button" data-study="${key}">${label}</button>`).join('')}<i></i>
    ${Object.entries(TOOL_ICON).map(([key, label]) => `<button class="mk-zoom" type="button" data-zoom="${key}" aria-label="${label}">${key === 'in' ? '+' : '−'}</button>`).join('')}
    <button class="mk-max" type="button" data-max aria-pressed="false" aria-label="全屏看图"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`;
  renderTools();

  refs.root.addEventListener('pointerdown', () => { V.holding = true; });
  for (const name of ['pointerup', 'pointercancel']) {
    window.addEventListener(name, () => { setTimeout(() => { V.holding = false; }, 0); });
  }

  /** 按钮的 data-* 名称对应的动作，一个按钮只会命中一个。 */
  const actions = {
    sell(value, button) {
      button.disabled = true;
      placeOrder('market_spot', { action: 'sell', symbol: button.dataset.sellSymbol, percent: Number(value) });
    },
    symbol: pickSymbol,
    back: closeDetail,
    openFeed() {
      V.sub.feed = 'main';
      if (V.detail) closeDetail();
      showTab('feed');
      if (!phone.matches) refs.tabs.scrollIntoView({ block: 'nearest' });
    },
    frame(value) {
      if (value === prefs.frame) return;
      prefs.frame = value;
      savePrefs();
      renderTools();
      reloadSeries();
    },
    overlay(value) {
      prefs.main = prefs.main === value ? 'none' : value;
      savePrefs();
      renderTools();
      renderChart();
    },
    study(value) {
      prefs.sub = prefs.sub === value ? 'none' : value;
      savePrefs();
      renderTools();
      renderChart();
    },
    zoom: (value) => chart.zoom(value === 'in' ? 1 / 1.3 : 1.3),
    max: () => toggleMax(!refs.main.classList.contains('is-max')),
    filter(value) {
      V.filter = value;
      pressed(refs.filters, 'filter', value);
      buildSymbols();
    },
    sort(value) {
      const { key, dir } = V.sort;
      if (key !== value) V.sort = { key: value, dir: -1 };
      else V.sort = dir < 0 ? { key, dir: 1 } : { key: '', dir: -1 };
      buildSymbols();
    },
    sheet(value) {
      V.mode = value;
      renderTicket();
      toggleSheet(true);
    },
    mode(value) {
      V.mode = value;
      renderTicket();
    },
    action(value) {
      V.action = value;
      V.holding = false;
      renderSpot();
    },
    percent(value) {
      V.percent = Number(value);
      V.holding = false;
      renderSpot();
    },
    side(value) {
      V.side = value;
      renderTicket();
    },
    leverage(value) {
      V.leverage = Number(value);
      renderTicket();
    },
    share(value) {
      const { rules, balance } = V.data;
      const spot = V.mode === 'spot';
      const mult = Math.min(rules.max_profit_mult, V.side === 'short' ? V.leverage : Infinity);
      const room = spot ? rules.spot_room : Math.floor(rules.lever_room / mult);
      (spot ? refs.amount : refs.margin).value = String(Math.max(0, Math.min(room, Math.floor(balance * Number(value)))));
      renderEstimate();
    },
    tab: showTab,
    sub(value) {
      V.sub[V.tab] = value;
      renderPanel();
    },
    close(value, button) {
      button.disabled = true;
      closeOrder(Number(value));
    },
    protect: (value) => openProtect(Number(value)),
  };
  refs.root.addEventListener('click', (event) => {
    if (event.target.closest?.('[data-sheet-close]')) {
      toggleSheet(false);
      return;
    }
    const button = event.target.closest?.('button');
    if (!button || !V.data) return;
    const key = Object.keys(actions).find((name) => name in button.dataset);
    if (key) actions[key](button.dataset[key], button);
  });
  refs.star.addEventListener('click', () => {
    if (!V.data) return;
    const starred = prefs.stars.includes(V.symbol);
    prefs.stars = starred ? prefs.stars.filter((code) => code !== V.symbol) : [...prefs.stars, V.symbol];
    savePrefs();
    renderQuote();
    if (V.filter === 'star') buildSymbols();
    showToast(starred ? '已移出自选。' : '已加入自选。', 'success');
  });
  refs.margin.addEventListener('input', renderEstimate);
  refs.amount.addEventListener('input', renderEstimate);
  refs.form.addEventListener('submit', submitOrder);
  refs.spotForm.addEventListener('submit', submitSpot);
  refs.rules.addEventListener('click', openRules);
  phone.addEventListener('change', () => { if (V.data) renderPanel(); });
  document.addEventListener('visibilitychange', () => {
    if (V.active && !document.hidden) load();
  });

  return {
    show() {
      if (V.active) return;
      V.active = true;
      load(true);
      schedule();
    },
    /** 从首页点进来时直接打开指定标的。 */
    select: pickSymbol,
    /** 返回键和 Esc：依次收起下单抽屉、全屏图表、手机上的个股详情；没有可收的返回 false。 */
    back() {
      if (refs.root.classList.contains('sheet-open')) toggleSheet(false);
      else if (refs.main.classList.contains('is-max')) toggleMax(false);
      else if (V.active && V.detail && phone.matches) closeDetail();
      else return false;
      return true;
    },
    hide() {
      V.active = false;
      toggleSheet(false);
      toggleMax(false);
      V.token += 1;
      clearTimeout(V.timer);
    },
    /** 换账号时清空上一个存档的数据。 */
    reset() {
      this.hide();
      Object.assign(V, { data: null, bars: [], rank: null, seen: null, trends: null, detail: false, quotes: true, tab: 'positions', fresh: true });
      V.rows.clear();
      refs.symbols.textContent = '';
      refs.root.classList.remove('is-detail');
    },
    /** 主题切换后重画，画布颜色取自 CSS 变量。 */
    redraw: chart.redraw,
  };
}
