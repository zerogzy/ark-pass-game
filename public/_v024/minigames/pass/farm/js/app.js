/*
 * 农庄装配：账号态、服务端存档、事件代理、定时同步。
 * 所有经营数据都由服务端权威计算，本页只负责展示与发起动作。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;
  const VIEWS = ['overview', 'farm', 'ranch', 'process', 'inn', 'friends'];

  const ui = {
    view: 'overview', modal: null, seed: 'nuomi', fry: 'carp', bagFilter: 'all',
    friendData: null, visit: null, inbox: null, inboxUnread: 0,
    socialLoading: false, busy: false,
  };
  let state = null;
  let me = null;
  let label = '';
  let dead = false;
  let syncing = false;
  let clockOffset = 0; // 服务端时间 - 本地时间（毫秒），所有进度条统一用服务端时间口径
  let lastPollAt = 0;

  function nowMs() {
    return Date.now() + clockOffset;
  }
  window.YYZ_NOW = nowMs;

  const workspace = document.getElementById('workspace');
  const modalRoot = document.getElementById('modalRoot');
  const toastRoot = document.getElementById('toastRoot');

  function hashView() {
    const h = (location.hash || '').replace(/^#/, '');
    const v = h === 'pond' ? 'ranch' : h;
    return VIEWS.indexOf(v) >= 0 ? v : 'overview';
  }

  function toast(message) {
    if (!message) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toastRoot.appendChild(el);
    while (toastRoot.children.length > 4) toastRoot.removeChild(toastRoot.firstElementChild);
    window.setTimeout(function () {
      el.classList.add('is-out');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    }, 2600);
  }

  const DEVICE_STORAGE_KEY = 'ark-device-id';
  const DEVICE_COOKIE_NAME = 'ark_device_id';
  let deviceIdCache = '';

  function readCookieValue(name) {
    try {
      for (const item of document.cookie.split(';')) {
        const index = item.indexOf('=');
        if (index < 0) continue;
        if (item.slice(0, index).trim() === name) return decodeURIComponent(item.slice(index + 1).trim());
      }
    } catch { /* ignore */ }
    return '';
  }

  function ensureDeviceId() {
    if (deviceIdCache) return deviceIdCache;
    let local = '';
    try { local = localStorage.getItem(DEVICE_STORAGE_KEY) || ''; } catch { local = ''; }
    const fromCookie = readCookieValue(DEVICE_COOKIE_NAME);
    const valid = (value) => /^[0-9a-f]{32,128}$/.test(value);
    if (valid(local)) deviceIdCache = local;
    else if (valid(fromCookie)) deviceIdCache = fromCookie;
    else {
      const bytes = new Uint8Array(32);
      if (window.crypto && typeof window.crypto.getRandomValues === 'function') window.crypto.getRandomValues(bytes);
      else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
      deviceIdCache = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    try { if (local !== deviceIdCache) localStorage.setItem(DEVICE_STORAGE_KEY, deviceIdCache); } catch { /* ignore */ }
    if (fromCookie !== deviceIdCache) {
      try {
        const secure = location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = `${DEVICE_COOKIE_NAME}=${deviceIdCache}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
      } catch { /* ignore */ }
    }
    return deviceIdCache;
  }

  function leave() {
    location.href = '../';
  }

  /** 安卓返回键：先关弹窗，再离开好友的田，再回总览，最后回主站。 */
  function goBack() {
    if (ui.modal) closeModal();
    else if (ui.view === 'friends' && ui.visit) handleAction('friend-back');
    else if (state && ui.view !== 'overview') go('overview');
    else leave();
    return true;
  }

  async function api(path, body) {
    const headers = { 'Content-Type': 'application/json', 'X-RI-Device': ensureDeviceId() };
    if (me) headers['X-RI-Player'] = me;
    let res;
    try {
      res = await fetch('../api/' + path, {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers,
        body: JSON.stringify(body || {}),
      });
    } catch (err) {
      throw new Error('网络开小差了，请稍后再试。');
    }
    let data = null;
    try { data = await res.json(); } catch (err) { data = null; }
    if (res.status === 401) {
      dead = true;
      location.replace('../');
      const error = new Error('登录已过期，请重新登录。');
      error.status = 401;
      throw error;
    }
    if (!res.ok) {
      const error = new Error((data && data.error) || '操作失败，请稍后再试。');
      error.status = res.status;
      throw error;
    }
    return data || {};
  }

  function applyPayload(payload) {
    if (!payload) return;
    if (payload.serverNow) {
      const skew = Number(payload.serverNow) - Date.now();
      clockOffset = clockOffset === 0 ? skew : clockOffset * 0.5 + skew * 0.5;
    }
    if (payload.farm) state = payload.farm;
    if (payload.player) me = payload.player;
    if (payload.label) {
      label = payload.label;
      window.YYZ_PLAYER_LABEL = label;
    }
    if (payload.inboxUnread != null) ui.inboxUnread = Number(payload.inboxUnread);
  }

  function hydrateIcons(root) {
    root.querySelectorAll('[data-icon]').forEach(function (el) {
      el.innerHTML = A.icon(el.dataset.icon);
    });
  }

  function syncHeader() {
    if (!state) return;
    const coin = document.getElementById('topCoin');
    if (coin) coin.textContent = state.yuan;
    const topWeather = document.querySelector('.topbar-center .top-weather');
    if (topWeather) {
      const sName = state.daily.season && state.daily.season.name ? state.daily.season.name + ' · ' : '';
      const wName = state.daily.weather && state.daily.weather.name ? state.daily.weather.name : '晴';
      topWeather.textContent = sName + wName;
    }
    const bag = document.getElementById('topBag');
    if (bag) {
      bag.textContent = Object.keys(state.inventory).filter(function (id) {
        return state.inventory[id] > 0 && D.PRODUCTS[id];
      }).length;
    }
    const inbox = document.getElementById('topInbox');
    if (inbox) {
      inbox.textContent = ui.inboxUnread > 0 ? ui.inboxUnread : '';
      inbox.hidden = ui.inboxUnread <= 0;
    }
    const profile = document.getElementById('topProfile');
    if (profile) {
      const name = label;
      const title = profile.querySelector('b');
      const small = profile.querySelector('small');
      if (title) title.textContent = '掌柜 · ' + name;
      if (small) small.textContent = me ? ('农庄号 ' + me) : '农庄掌柜';
      profile.title = me ? ('农庄号 ' + me) : name;
    }
  }

  function updateNav() {
    document.querySelectorAll('.rail-item').forEach(function (btn) {
      const active = btn.dataset.nav === ui.view;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function renderView() {
    if (ui.view === 'farm') return U.farm(state, ui);
    if (ui.view === 'ranch') return U.livestock(state, ui);
    if (ui.view === 'process') return U.processDesk(state, ui);
    if (ui.view === 'inn') return U.inn(state);
    if (ui.view === 'friends') return U.friends ? U.friends(state, ui) : U.overview(state);
    return U.overview(state);
  }

  function render() {
    if (!state) return;
    syncHeader();
    workspace.innerHTML = renderView();
    updateNav();
    updateLive();
  }

  function renderModal() {
    if (!ui.modal) {
      modalRoot.innerHTML = '';
      return;
    }
    if (ui.modal === 'warehouse') modalRoot.innerHTML = U.warehouse(state, ui);
    else if (ui.modal === 'inbox') modalRoot.innerHTML = U.inbox ? U.inbox(state, ui) : '';
    else modalRoot.innerHTML = U.guide();
    hydrateIcons(modalRoot);
  }

  function openModal(name) {
    ui.modal = name;
    renderModal();
  }

  function closeModal() {
    if (!ui.modal) return;
    ui.modal = null;
    renderModal();
  }

  function go(view) {
    if (view === 'pond') view = 'ranch';
    if (VIEWS.indexOf(view) < 0) view = 'overview';
    closeModal();
    if (hashView() === view) {
      ui.view = view;
      if (view === 'friends') loadSocial();
      render();
      workspace.scrollTop = 0;
      return;
    }
    location.hash = '#' + view;
  }

  function resetScroll() {
    if (!workspace) return;
    const previous = workspace.style.scrollBehavior;
    workspace.style.scrollBehavior = 'auto';
    workspace.scrollTop = 0;
    workspace.style.scrollBehavior = previous;
  }

  function applyActionPayload(payload, keepModal) {
    if (payload && payload.message) toast(payload.message);
    if (payload && Array.isArray(payload.events)) {
      payload.events.slice(0, 3).forEach(function (event) { toast(event.text); });
    }
    applyPayload(payload);
    render();
    if (keepModal && ui.modal) renderModal();
  }

  function readIndex(el) {
    const n = Number(el && el.dataset ? el.dataset.index : NaN);
    return Number.isFinite(n) ? n : -1;
  }

  function refreshState() {
    return api('farm/state').then(function (payload) {
      applyPayload(payload);
      if (Array.isArray(payload.events)) payload.events.slice(0, 3).forEach(function (event) { toast(event.text); });
      if (ui.view !== 'friends') render();
      else syncHeader();
    });
  }

  async function loadSocial() {
    if (ui.socialLoading) return;
    ui.socialLoading = true;
    try {
      ui.friendData = await api('farm/social');
    } catch (error) {
      toast(error.message || '好友列表暂时打不开。');
    } finally {
      ui.socialLoading = false;
      if (ui.view === 'friends') render();
    }
  }

  async function openInbox() {
    try {
      const result = await api('farm/inbox/read');
      ui.inbox = result.inbox || [];
      state.inbox = ui.inbox;
      ui.inboxUnread = 0;
      openModal('inbox');
      syncHeader();
      if (ui.view === 'friends' && ui.friendData) {
        ui.friendData.inbox = ui.inbox;
        ui.friendData.unread = 0;
        render();
      }
    } catch (error) {
      toast(error.message || '收件箱暂时打不开。');
    }
  }

  async function runServerAction(action, payload, el, keepModal) {
    if (ui.busy) return;
    ui.busy = true;
    if (el) el.disabled = true;
    try {
      const result = await api('farm/action', Object.assign({ action: action }, payload || {}));
      applyActionPayload(result, keepModal);
    } catch (error) {
      toast(error.message || '操作失败，请稍后再试。');
      await refreshState().catch(function () { /* offline */ });
    } finally {
      ui.busy = false;
      if (el && el.isConnected) el.disabled = false;
    }
  }

  // 清空和删好友没有退路，三秒内点第二下才算数。
  const CONFIRM = {
    'clear-plot': '再点一次清理这块地，种子不退钱。',
    'clear-pen': '再点一次清空这一栏，动物和没收的产出都不退。',
    'clear-pond': '再点一次清空这口塘，鱼苗不退钱。',
    'friend-remove': '再点一次确认。',
  };
  let armed = { key: '', at: 0 };
  function confirmed(action, el) {
    if (!CONFIRM[action]) return true;
    const key = action + '|' + (el.dataset.index || el.dataset.player || '');
    const again = armed.key === key && Date.now() - armed.at < 3000;
    armed = again ? { key: '', at: 0 } : { key: key, at: Date.now() };
    if (!again) toast(CONFIRM[action]);
    return again;
  }

  async function handleAction(action, el) {
    if (!confirmed(action, el)) return;
    if (action === 'open-warehouse') {
      openModal('warehouse');
      return;
    }
    if (action === 'open-guide') {
      openModal('guide');
      return;
    }
    if (action === 'open-inbox') {
      openInbox();
      return;
    }
    if (action === 'close-modal') {
      closeModal();
      return;
    }
    if (action === 'filter-bag') {
      ui.bagFilter = el.dataset.filter || 'all';
      renderModal();
      return;
    }
    if (action === 'select-seed') {
      ui.seed = el.dataset.seed;
      render();
      return;
    }
    if (action === 'select-fry') {
      ui.fry = el.dataset.fry;
      render();
      return;
    }
    if (action === 'friend-back') {
      ui.visit = null;
      render();
      resetScroll();
      return;
    }
    if (action === 'copy-farm-id') {
      if (!me) return;
      try {
        await navigator.clipboard.writeText(me);
        toast('农庄号已复制。');
      } catch (error) {
        toast('农庄号：' + me);
      }
      return;
    }
    if (action === 'friend-request' || action === 'friend-accept' || action === 'friend-reject' || action === 'friend-remove') {
      let code = '';
      if (action === 'friend-request') {
        const input = document.getElementById('friendCode');
        code = String(el.dataset.player || (input ? input.value : '')).trim().toUpperCase();
        if (!code) { toast('请填写对方的农庄号。'); return; }
      } else {
        code = String(el.dataset.player || '').trim().toUpperCase();
      }
      if (!code) return;
      const path = action === 'friend-request' ? 'farm/friend/request'
        : action === 'friend-remove' ? 'farm/friend/remove' : 'farm/friend/respond';
      const body = { player: code };
      if (action === 'friend-accept') body.action = 'accept';
      if (action === 'friend-reject') body.action = 'reject';
      try {
        const result = await api(path, body);
        ui.friendData = result;
        toast(result.message || '好友关系已更新。');
        render();
      } catch (error) {
        toast(error.message || '好友操作失败，请稍后再试。');
      }
      return;
    }
    if (action === 'friend-visit') {
      const code = String(el.dataset.player || '').trim().toUpperCase();
      if (!code) return;
      try {
        const result = await api('farm/visit', { player: code });
        ui.visit = result.visit;
        render();
        resetScroll();
      } catch (error) {
        toast(error.message || '现在无法拜访。');
      }
      return;
    }
    if (action === 'steal-plot') {
      const code = String(el.dataset.player || ui.visit && ui.visit.owner && ui.visit.owner.id || '').trim().toUpperCase();
      if (!code) return;
      if (ui.busy) return;
      ui.busy = true;
      el.disabled = true;
      try {
        const result = await api('farm/steal', { player: code, index: readIndex(el) });
        applyPayload(result);
        if (result.visit) ui.visit = result.visit;
        toast(result.message || '摘到了作物。');
        render();
      } catch (error) {
        toast(error.message || '这块地现在不能摘。');
        try {
          const visit = await api('farm/visit', { player: code });
          ui.visit = visit.visit;
          render();
        } catch (err) { /* keep the current view */ }
      } finally {
        ui.busy = false;
        if (el.isConnected) el.disabled = false;
      }
      return;
    }

    const index = readIndex(el);
    const actionMap = {
      'sell-product': ['sell_product', function () { return { product: el.dataset.id, all: el.dataset.all ? 1 : 0 }; }, true],
      'merchant-sell': ['merchant_sell', function () { return { product: el.dataset.id, count: el.dataset.count ? Number(el.dataset.count) : 1 }; }, true],
      'process-item': ['process', function () { return { product: el.dataset.id, count: el.dataset.count || 1 }; }, false],
      'process-all': ['process_all', function () { return {}; }, false],
      'livestock-care-all': ['livestock_care_all', function () { return {}; }, false],
      'livestock-harvest-all': ['livestock_harvest_all', function () { return {}; }, false],
      'plant-plot': ['plant', function () { return { index: index, seed: ui.seed }; }, false],
      'fix-plot': ['fix', function () { return { index: index }; }, false],
      'fertilize-plot': ['fertilize', function () { return { index: index }; }, false],
      'harvest-plot': ['harvest', function () { return { index: index }; }, false],
      'farm-care-all': ['care_all', function () { return {}; }, false],
      'farm-harvest-all': ['harvest_all', function () { return {}; }, false],
      'farm-expand': ['expand', function () { return { kind: el.dataset.kind || 'plot' }; }, false],
      'upgrade-start': ['upgrade', function () { return { kind: el.dataset.kind || '' }; }, false],
      'ranch-feed': ['feed_pen', function () { return { index: index }; }, false],
      'ranch-collect': ['collect_pen', function () { return { index: index }; }, false],
      'ranch-clean': ['clean_pen', function () { return { index: index }; }, false],
      'ranch-collect-all': ['collect_all_pens', function () { return {}; }, false],
      'ranch-clean-all': ['clean_all_pens', function () { return {}; }, false],
      'buy-animal': ['buy_animal', function () { return { animal: el.dataset.animal }; }, false],
      'stock-pond': ['stock_pond', function () { return { index: index, species: ui.fry }; }, false],
      'pond-feed': ['feed_pond', function () { return { index: index }; }, false],
      'pond-oxygen': ['oxygenate_pond', function () { return { index: index }; }, false],
      'pond-harvest': ['harvest_pond', function () { return { index: index }; }, false],
      'pond-harvest-all': ['harvest_all_ponds', function () { return {}; }, false],
      'serve-dish': ['serve_order', function () { return { index: readIndex(el), dish: el.dataset.dish || '' }; }, false],
      'start-batch': ['start_batch', function () { return {}; }, false],
      'claim-daily': ['claim_daily', function () { return {}; }, false],
      'claim-task': ['claim_task', function () { return { task: el.dataset.task || '' }; }, false],
      'clear-plot': ['clear_plot', function () { return { index: index }; }, false],
      'clear-pen': ['clear_pen', function () { return { index: index }; }, false],
      'clear-pond': ['clear_pond', function () { return { index: index }; }, false],
    };
    const mapped = actionMap[action];
    if (!mapped) return;
    await runServerAction(mapped[0], mapped[1](), el, mapped[2]);
  }

  function updateLive() {
    if (!workspace.innerHTML || !state) return;
    const now = nowMs();
    let dueSync = false;

    if (ui.view === 'farm') {
      state.plots.forEach(function (p, index) {
        const card = workspace.querySelector('[data-plot-index="' + index + '"]');
        if (!card || !p.crop) return;
        const bar = card.querySelector('[data-plot-bar]');
        if (bar) bar.style.width = Math.round(E.plotProgress(p, now) * 100) + '%';
        const time = card.querySelector('[data-plot-time]');
        if (!time) return;
        const status = E.plotStatus(p, now);
        if (status === 'ready') time.textContent = '已成熟';
        else if (status === 'issue') time.textContent = '已暂停 · ' + U.fmtTime(E.plotRemaining(p, now));
        else time.textContent = U.fmtTime(E.plotRemaining(p, now)) + ' 后成熟';
      });
    }

    if (ui.view === 'ranch') {
      state.pens.forEach(function (pen, index) {
        if (!pen.animalId || pen.state !== 'producing') return;
        const card = workspace.querySelector('[data-pen-index="' + index + '"]');
        if (!card) return;
        const animal = D.byId(D.ANIMALS, pen.animalId);
        const remain = Math.max(0, pen.readyAt - now);
        const pct = Math.max(0, Math.min(100, 100 - (remain / animal.cycleMs) * 100));
        const bar = card.querySelector('[data-pen-bar]');
        if (bar) bar.style.width = pct + '%';
        const time = card.querySelector('[data-pen-time]');
        if (time) time.textContent = U.fmtTime(remain);
      });
    }

    if (ui.view === 'ranch') {
      state.ponds.forEach(function (pond, index) {
        if (!pond.speciesId) return;
        const card = workspace.querySelector('[data-pond-index="' + index + '"]');
        if (!card) return;
        const species = D.byId(D.SPECIES, pond.speciesId);
        const remain = Math.max(0, pond.readyAt - now);
        const pct = pond.state === 'ready' ? 100 : Math.max(0, Math.min(100, 100 - (remain / species.growMs) * 100));
        const bar = card.querySelector('[data-pond-bar]');
        if (bar) bar.style.width = pct + '%';
        const time = card.querySelector('[data-pond-time]');
        if (time) time.textContent = pond.state === 'ready' ? '可起网' : U.fmtTime(remain);
        const water = card.querySelector('[data-water-bar]');
        if (water) water.style.width = pond.quality + '%';
      });
    }

    if (ui.view === 'inn') {
      state.orders.forEach(function (order, index) {
        const card = workspace.querySelector('[data-slot-index="' + index + '"]');
        if (!card || !order) return;
        if (order.phase === 'waiting') {
          const bar = card.querySelector('[data-patience-bar]');
          if (bar) bar.style.width = Math.round(E.orderProgress(order, now) * 100) + '%';
          const time = card.querySelector('[data-patience-time]');
          if (time) time.textContent = U.fmtTime(E.orderRemaining(order, now));
        } else if (order.phase === 'eating') {
          const rem = E.orderRemaining(order, now);
          const bar = card.querySelector('[data-eat-bar]');
          if (bar) bar.style.width = Math.round(E.orderProgress(order, now) * 100) + '%';
          const time = card.querySelector('[data-eat-time]');
          if (time) time.textContent = U.fmtTime(rem);
          // 吃完后 5 秒到点立即同步，避免进度条卡住或玩家看着条没走完人就走了
          if (rem <= 150) dueSync = true;
        }
        if (order.phase === 'waiting' && E.orderRemaining(order, now) <= 150) dueSync = true;
      });
    }

    if (ui.view === 'process') {
      const queue = Array.isArray(state.processQueue) ? state.processQueue : [];
      const head = queue[0];
      if (head) {
        const remain = Math.max(0, head.doneAt - now);
        const pct = Math.min(100, Math.max(0, (1 - remain / Math.max(1, head.timeMs)) * 100));
        const bar = workspace.querySelector('[data-process-bar]');
        if (bar) bar.style.width = pct.toFixed(1) + '%';
        const time = workspace.querySelector('[data-process-time]');
        if (time) time.textContent = '剩余 ' + U.fmtTime(remain);
        if (remain <= 200) dueSync = true;
      }
    }

    if (dueSync && !syncing && Date.now() - lastPollAt > 1500) {
      lastPollAt = Date.now();
      window.setTimeout(function () { poll().catch(function () {}); }, 120);
    }
  }

  function innLayoutSig(farm) {
    if (!farm) return '';
    const orders = Array.isArray(farm.orders) ? farm.orders : [];
    const b = farm.daily && farm.daily.batch || {};
    return (farm.upgrades && farm.upgrades.inn ? farm.upgrades.inn.level : 0) + '#' +
      orders.map(function (o) {
        return o ? [o.phase, o.customerId, o.dishesNeeded, o.drinksNeeded || 0, o.drinkId || '', o.gourmet ? 1 : 0].join(':') : '_';
      }).join('|') + '#' + [b.active ? 1 : 0, b.done ? 1 : 0, b.total || 0].join(':');
  }

  async function poll() {
    if (dead || document.hidden || syncing || ui.busy) return;
    syncing = true;
    lastPollAt = Date.now();
    try {
      const prevInnSig = state ? innLayoutSig(state) : '';
      const payload = await api('farm/state');
      // 等回应的时候玩家又点了别的，以那次操作的结果为准。
      if (ui.busy) return;
      const events = Array.isArray(payload.events) ? payload.events : [];
      const before = ui.inboxUnread;
      applyPayload(payload);
      if (events.length) {
        events.slice(0, 3).forEach(function (event) { toast(event.text); });
        if (ui.view !== 'friends') render();
        else syncHeader();
      } else if (ui.view === 'inn' && prevInnSig !== innLayoutSig(state)) {
        // 批次补位/散场不弹 toast，只刷新界面。
        render();
      } else {
        updateLive();
        syncHeader();
      }
      if (ui.view === 'friends' && ui.visit && ui.visit.owner) {
        api('farm/visit', { player: ui.visit.owner.id }).then(function (visit) {
          if (ui.view === 'friends' && ui.visit && visit.visit) {
            ui.visit = visit.visit;
            render();
          }
        }).catch(function () { /* page poll is best effort */ });
      }
      if (ui.inboxUnread > before) {
        const newest = state.inbox && state.inbox[0];
        if (newest) toast(newest.fromLabel + ' 来你的田里摘了菜。');
      }
    } catch (error) {
      // 定时同步失败不打扰玩家，下一次再试。
    } finally {
      syncing = false;
    }
  }

  // —— 全屏（与主页一致）：原生全屏优先，浏览器不支持时回退沉浸模式 ——
  var fullscreenPending = false;

  function nativeFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function syncFullscreenUi() {
    var root = document.documentElement;
    var native = !!nativeFullscreenElement();
    if (native) root.classList.remove('immersive');
    var compact = root.classList.contains('immersive');
    var active = native || compact;
    var label = compact ? '退出沉浸模式' : active ? '退出全屏' : '进入全屏';
    root.classList.toggle('expanded-view', active);
    var btn = document.getElementById('fullscreenButton');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(active));
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }

  function enterImmersive() {
    if (nativeFullscreenElement() || document.documentElement.classList.contains('immersive')) return;
    document.documentElement.classList.add('immersive');
    syncFullscreenUi();
    toast('浏览器未开启全屏，已切换到沉浸模式。再点一次可退出。');
  }

  function exitImmersive() {
    document.documentElement.classList.remove('immersive');
    syncFullscreenUi();
  }

  async function toggleFullscreen() {
    if (fullscreenPending) return;
    var root = document.documentElement;
    if (root.classList.contains('immersive')) {
      exitImmersive();
      return;
    }
    var enter = root.requestFullscreen || root.webkitRequestFullscreen;
    var leave = document.exitFullscreen || document.webkitExitFullscreen;
    var exiting = !!nativeFullscreenElement();
    var enabled = document.fullscreenEnabled != null ? document.fullscreenEnabled : document.webkitFullscreenEnabled;
    if (!exiting && (!enter || !leave || enabled === false)) {
      enterImmersive();
      return;
    }
    fullscreenPending = true;
    try {
      if (exiting) await leave.call(document);
      else await enter.call(root);
    } catch (e) {
      if (!exiting) enterImmersive();
      else if (nativeFullscreenElement()) toast('请用系统返回键或 Esc 退出全屏。');
    } finally {
      fullscreenPending = false;
      syncFullscreenUi();
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (event) {
      const scrim = event.target.closest('[data-close-scrim]');
      if (scrim && event.target === scrim) {
        closeModal();
        return;
      }
      const navEl = event.target.closest('[data-nav]');
      if (navEl) {
        event.preventDefault();
        go(navEl.dataset.nav);
        return;
      }
      const actionEl = event.target.closest('[data-action]');
      if (!actionEl || actionEl.disabled) return;
      handleAction(actionEl.dataset.action, actionEl);
    });

    const fsBtn = document.getElementById('fullscreenButton');
    if (fsBtn) fsBtn.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', syncFullscreenUi);
    document.addEventListener('webkitfullscreenchange', syncFullscreenUi);
    document.addEventListener('webkitfullscreenerror', function (event) {
      if (event.target === document.documentElement || event.target === document) enterImmersive();
    });
    syncFullscreenUi();

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && ui.modal) closeModal();
    });

    window.addEventListener('hashchange', function () {
      const view = hashView();
      closeModal();
      const changed = view !== ui.view;
      ui.view = view;
      if (view !== 'friends') ui.visit = null;
      if (changed && view === 'friends') loadSocial();
      render();
      resetScroll();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') poll();
    });
    window.addEventListener('pageshow', function (event) {
      if (!event.persisted) return;
      window.applyFarmTheme();
      poll();
    });
    window.addEventListener('storage', function (event) {
      if (event.key === 'ark-theme') window.applyFarmTheme();
    });
  }

  async function init() {
    ui.view = hashView();
    if (location.hash !== '#' + ui.view) {
      history.replaceState(null, '', location.pathname + location.search + '#' + ui.view);
    }
    window.arkBack = goBack;
    hydrateIcons(document);
    bindEvents();
    workspace.innerHTML = '<div class="farm-loading">正在打开农庄…</div>';
    try {
      const payload = await api('farm/state');
      applyPayload(payload);
      render();
      if (ui.view === 'friends') loadSocial();
      const visitCode = new URLSearchParams(location.search).get('visit');
      if (visitCode) {
        ui.view = 'friends';
        render();
        loadSocial();
        try {
          const visitResult = await api('farm/visit', { player: visitCode.trim().toUpperCase() });
          ui.visit = visitResult.visit;
          render();
          resetScroll();
        } catch (visitError) {
          toast(visitError.message || '现在无法拜访。');
        }
      }
      window.setInterval(updateLive, 1000);
      window.setInterval(poll, 5000);
    } catch (error) {
      if (error.status === 401) return;
      workspace.innerHTML = '<div class="farm-loading">农庄暂时打不开，请返回主站稍后再试。<br><a class="btn btn-line" href="../">返回通行证</a></div>';
      toast(error.message || '农庄暂时打不开。');
    }
  }

  init();
})();
