// 首页：今日黄历与签到、行情摘要、最近抽到，玩法入口交给 home-play.js。轮播、公告和活动在 guide.js。
import { createPlayCards } from './home-play.js?v=20261230-87';

const $ = (selector) => document.querySelector(selector);
const POLL_MS = 15000;
const DAY = 86400;
const INDEX_CODE = 'TERRA-ETF';
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];
// 黄历只是装饰文案，按日期固定抽取，不影响任何概率。
const GOOD = ['抽卡', '签到', '会友', '整理仓库', '点亮图鉴', '低买高卖', '喝茶', '早睡', '晒图', '见好就收'];
const BAD = ['梭哈', '追高', '赌气加仓', '熬夜盯盘', '五十倍杠杆', '借钱抽卡', '听小道消息', '死扛不止损'];

const formatPercent = (value) => `${value > 0 ? '+' : ''}${(value * 100).toFixed(2)}%`;
const toneOf = (value) => (value > 0 ? 'up' : value < 0 ? 'down' : 'flat');

/** 按日期取两条不重复的文案。 */
function pickTwo(list, seed) {
  const first = seed % list.length;
  const second = (first + 1 + (Math.floor(seed / 7) % (list.length - 1))) % list.length;
  return [list[first], list[second]];
}

function sparkline(bars, tone) {
  if (bars.length < 2) return '';
  const closes = bars.map((bar) => bar[4]);
  const min = Math.min(...closes);
  const span = Math.max(...closes) - min || 1;
  const points = closes.map((value, index) => `${((index / (closes.length - 1)) * 200).toFixed(1)},${(44 - ((value - min) / span) * 40).toFixed(1)}`).join(' ');
  return `<svg class="home-spark mk-${tone}" viewBox="0 0 200 48" preserveAspectRatio="none" aria-hidden="true">
    <polygon points="0,48 ${points} 200,48"/><polyline points="${points}"/></svg>`;
}

export function createHomeView({ api, esc, showToast, onBalance, onAuthError, openMarket, openView, openCard, recentCards, codexProgress }) {
  const refs = {
    root: $('#view-guide'),
    day: $('#almanacDay'),
    month: $('#almanacMonth'),
    lines: $('#almanacLines'),
    welfare: $('#homeWelfare'),
    market: $('#homeMarket'),
    recent: $('#homeRecent'),
    codex: $('#homeCodex'),
    codexBar: $('#homeCodexBar'),
  };
  const playCards = createPlayCards({ root: $('#homePlay'), api, esc });
  let active = false;
  let timer = null;
  let token = 0;
  let busy = false;

  function renderAlmanac() {
    const today = new Date(Date.now() + 8 * 3600000);
    const seed = Math.floor(today.getTime() / (DAY * 1000));
    refs.day.textContent = String(today.getUTCDate());
    refs.month.textContent = `${today.getUTCMonth() + 1} 月 · 周${WEEKDAYS[today.getUTCDay()]}`;
    refs.lines.innerHTML = [['宜', GOOD, seed * 31], ['忌', BAD, seed * 17]]
      .map(([label, list, key]) => `<div><dt>${label}</dt><dd>${pickTwo(list, key).join('　')}</dd></div>`).join('');
  }

  function renderWelfare({ checkin, relief }) {
    const total = checkin.base + checkin.bonus;
    refs.welfare.innerHTML = `
      <button class="btn primary" type="button" data-claim="checkin"${checkin.claimed ? ' disabled' : ''}>${checkin.claimed ? '今天已签到' : `签到领 ${total} 缘元`}</button>
      ${relief.available ? `<button class="btn" type="button" data-claim="relief">领低保 ${relief.amount} 缘元</button>` : ''}`;
  }

  function renderCodex() {
    const { unlocked, total } = codexProgress();
    refs.codex.textContent = `${unlocked} / ${total}`;
    refs.codexBar.style.setProperty('--done', `${total ? (unlocked / total) * 100 : 0}%`);
  }

  function renderRecent() {
    const cards = recentCards(10);
    refs.recent.innerHTML = cards.length
      ? cards.map((card) => `<button class="home-card ${esc(card.tier)}" type="button" data-instance-id="${esc(card.id)}" aria-label="查看 ${esc(card.name)}">${card.html}<span>${esc(card.name)}</span></button>`).join('')
      : '<div class="home-empty"><p>还没有通行证，第一张会是谁？</p><button class="btn primary" type="button" data-home-view="draw">去抽卡</button></div>';
  }

  function renderMarket(data) {
    const index = data.symbols.find((item) => item.code === data.symbol);
    const movers = data.symbols.filter((item) => item !== index)
      .sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, 3);
    const mine = [...data.positions, ...data.holdings];
    const net = mine.reduce((sum, item) => sum + (Number(item.net) || 0), 0);
    refs.market.innerHTML = `
      <button class="home-index" type="button" data-home-symbol="${esc(index.code)}">
        <span>${esc(index.name)}</span>
        <strong class="mk-${toneOf(index.change)}">${index.price.toFixed(2)}</strong>
        <small class="mk-${toneOf(index.change)}">${formatPercent(index.change)}</small>
        ${sparkline(data.bars, toneOf(index.change))}
      </button>
      <div class="home-movers">${movers.map((item) => `
        <button type="button" data-home-symbol="${esc(item.code)}"><span>${esc(item.name)}</span><b class="mk-${toneOf(item.change)}">${formatPercent(item.change)}</b></button>`).join('')}
      </div>
      <p class="home-mine">${mine.length ? `我的持仓 ${mine.length} 笔，浮动盈亏 <b class="mk-${toneOf(net)}">${net > 0 ? '+' : ''}${net.toFixed(2)}</b>` : '目前没有持仓'}</p>`;
  }

  async function loadWelfare() {
    const mark = token;
    try {
      const status = await api('welfare', {});
      if (active && mark === token) renderWelfare(status);
    } catch (error) {
      if (error.status === 401 && active) onAuthError(error);
      else if (active && mark === token) refs.welfare.innerHTML = `<p class="muted">${esc(error.message)}</p>`;
    }
  }

  async function loadMarket() {
    const mark = token;
    try {
      const data = await api('market_snapshot', { symbol: INDEX_CODE, tf: 900, after: Math.floor(Date.now() / 1000) - DAY });
      if (active && mark === token) renderMarket(data);
    } catch (error) {
      if (active && mark === token && error.status !== 401) refs.market.innerHTML = `<p class="muted">${esc(error.message)}</p>`;
    }
  }

  function schedule() {
    clearTimeout(timer);
    if (!active) return;
    timer = setTimeout(async () => {
      if (!document.hidden) await loadMarket();
      schedule();
    }, POLL_MS);
  }

  async function claim(button) {
    if (busy) return;
    busy = true;
    button.disabled = true;
    try {
      const next = await api(`welfare_${button.dataset.claim}`, {});
      onBalance(next.balance);
      showToast(`到账 ${next.gained} 缘元。`, 'success');
      if (active) renderWelfare(next);
    } catch (error) {
      if (error.status === 401) onAuthError(error);
      else {
        showToast(error.message, 'error');
        loadWelfare();
      }
    } finally {
      busy = false;
    }
  }

  refs.root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const { claim: kind, homeSymbol, homeView, instanceId } = button.dataset;
    if (kind) claim(button);
    else if (homeSymbol !== undefined) openMarket(homeSymbol);
    else if (homeView) openView(homeView);
    else if (instanceId) openCard(Number(instanceId));
  });

  return {
    show() {
      token += 1;
      active = true;
      renderAlmanac();
      renderRecent();
      renderCodex();
      loadWelfare();
      playCards.refresh();
      loadMarket();
      schedule();
    },
    hide() {
      token += 1;
      active = false;
      clearTimeout(timer);
    },
    /** 在别处（弹窗）领取后刷新签到状态。 */
    refreshWelfare() {
      if (active) loadWelfare();
    },
  };
}
