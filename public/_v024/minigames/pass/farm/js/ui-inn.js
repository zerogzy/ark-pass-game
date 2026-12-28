/*
 * 客栈页 v41：「开始营业」批次接待（10–15 位含老饕）、口味范围点单、
 * 选菜上菜（库存可做即点）、按上菜速度给小费、客栈升级。
 * 原材料不可购买：已移除「采买」。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;
  const I = D.INN;
  const nowSynced = () => (window.YYZ_NOW ? window.YYZ_NOW() : Date.now());

  function needLabel(dish) {
    return U.needRows(dish).map(function (n) { return n.name + n.count; }).join(' · ');
  }

  function eventBadge(order) {
    if (!order.gourmet) return '';
    const map = {
      multi: '老饕 · 多点几道',
      refined: '老饕 · 讲究品质',
      impatient: '老饕 · 性子急'
    };
    return '<span class="gourmet-badge">' + U.icon('spark') + U.esc(map[order.event] || '老饕') + '</span>';
  }

  function prefLabel(order) {
    return order.pref ? U.esc(order.pref.label) : '随便来点';
  }

  // 主菜候选：非饮料、符合口味范围、库存可做
  function makeableRows(state, order) {
    const rows = [];
    D.DISHES.forEach(function (dish) {
      if (E.isDrink(dish)) return;
      if (!E.dishMatchesPref(dish, order.pref)) return;
      if (!E.hasNeed(state, dish)) return;
      rows.push(dish);
    });
    return rows;
  }

  // 配饮候选：订单指定的那杯饮料、当前库存可做
  function makeableDrinkRows(state, order) {
    return E.makeableDrinks(state).filter(function (d) { return !order.drinkId || d.id === order.drinkId; });
  }

  function menuHtml(state) {
    let rows = '';
    D.DISHES.forEach(function (dish) {
      const can = E.hasNeed(state, dish);
      const mutantNeed = dish.needMutant ? Object.keys(dish.needMutant).map(function (id) {
        return '变异' + D.PRODUCTS[id].name + '×' + dish.needMutant[id];
      }).join('、') : '';
      const isDrink = E.isDrink(dish);
      rows += '<div class="menu-item ' + (can ? '' : 'is-locked') + ' ' + (isDrink ? 'is-drink' : '') + '" title="' + U.esc(needLabel(dish) + (mutantNeed ? ' + ' + mutantNeed : '')) + '">' +
        A.dish(dish.id, 'menu-glyph') +
        '<span class="menu-copy"><b>' + U.esc(dish.name) + (dish.special ? '<i class="dish-special">变异</i>' : '') + (isDrink ? '<i class="drink-tag">饮品</i>' : '') + '</b><em>' + dish.price + '</em><span class="menu-state">' + (can ? '可做' : '缺料') + '</span><small>' + U.esc(needLabel(dish) + (mutantNeed ? ' + ' + mutantNeed : '')) + '</small></span>' +
      '</div>';
    });
    return '<section class="panel menu-panel">' +
      '<div class="panel-head compact"><div><span class="panel-kicker">TODAY\'S MENU</span><h2 class="panel-title">今日菜单</h2></div><span class="panel-meta">' + D.DISHES.filter(function (d) { return !E.isDrink(d); }).length + ' 道菜 · ' + D.DISHES.filter(function (d) { return E.isDrink(d); }).length + ' 杯饮品</span></div>' +
      '<div class="menu-list-wrap"><div class="menu-grid">' + rows + '</div></div>' +
      '<div class="menu-note">客人只点当前库存能做的菜；原材料在「加工台」批量加工备用。吃完后固定等待 5 秒离开；小费按上菜速度，越快越高。至少 5 道菜库存才能开张；客人常随菜点一杯饮料，配饮也计收益。</div>' +
    '</section>';
  }

  function dishPicker(state, order, index) {
    const b = state.daily && state.daily.batch || {};
    const cap = E.batchDishCap(state);
    const counts = b.dishCounts || {};
    const chipHtml = function (dish, extraCls) {
      const used = b.active ? (counts[dish.id] || 0) : 0;
      const full = b.active && used >= cap;
      return '<button class="btn btn-primary btn-sm dish-pick ' + extraCls + '" type="button" data-action="serve-dish" data-index="' + index + '" data-dish="' + dish.id + '"' + (full ? ' disabled title="本轮已达上限，请换一道"' : '') + '>' +
        U.esc(dish.name) + ' · ' + dish.price + (b.active ? '<small>' + used + '/' + cap + '</small>' : '') + '</button>';
    };
    let html = '';
    if (Number(order.dishesNeeded || 0) > 0) {
      const foods = makeableRows(state, order);
      const foodChips = foods.map(function (d) { return chipHtml(d, ''); }).join('');
      html += '<div class="picker-group"><span class="dish-picker-label">选菜上菜（还需 ' + order.dishesNeeded + ' 道）：</span>' +
        (foods.length ? foodChips : '<span class="dish-picker-empty">范围内菜品本轮已达上限或缺料</span>') + '</div>';
    }
    if (Number(order.drinksNeeded || 0) > 0) {
      const drinks = makeableDrinkRows(state, order);
      const nd = order.drinkId ? D.byId(D.DISHES, order.drinkId) : null;
      const dChips = drinks.map(function (d) { return chipHtml(d, 'btn-drink'); }).join('');
      html += '<div class="picker-group drink-group"><span class="dish-picker-label is-drink">配饮上杯' + (nd ? '（' + U.esc(nd.name) + '）' : '') + '：</span>' +
        (drinks.length ? dChips : '<span class="dish-picker-empty">配饮「' + U.esc(nd ? nd.name : '饮品') + '」还没做好，去加工台补原料</span>') + '</div>';
    }
    return '<div class="dish-picker">' + html + '</div>';
  }

  function slotHtml(state, order, index, now) {
    const slot = ' data-slot-index="' + index + '"';
    if (!order || order.phase === 'leaving') {
      return '<div class="guest-slot guest-empty"' + slot + '>' +
        '<div class="guest-placeholder"><span class="guest-dots"><i></i><i></i><i></i></span><p>等候客人入座</p></div>' +
      '</div>';
    }

    const customer = D.byId(D.CUSTOMERS, order.customerId);
    const img = '<img class="guest-img" src="' + customer.img + '" alt="' + U.esc(customer.name) + '" draggable="false">';

    if (order.phase === 'eating') {
      return '<div class="guest-slot guest-eating"' + slot + '>' +
        '<div class="guest-bubble"><div class="guest-name"><b>' + U.esc(customer.name) + '</b><span>用餐中</span></div><p class="guest-order">吃得很满意！</p><div class="guest-reward">+' + order.reward + ' 缘元</div></div>' +
        '<div class="guest-figure">' + img + '</div>' +
        '<div class="guest-foot"><div class="patience is-eating"><span>用餐</span><div class="patience-meter"><i data-eat-bar></i></div><b data-eat-time></b></div></div>' +
      '</div>';
    }

    const moreText = order.dishesNeeded > 1 ? '（还要 ' + order.dishesNeeded + ' 道）' : '';
    return '<div class="guest-slot guest-waiting' + (order.gourmet ? ' is-gourmet' : '') + '"' + slot + '>' +
      '<div class="guest-bubble">' +
        '<div class="guest-name"><b>' + U.esc(customer.name) + '</b><span>' + U.esc(order.pref ? order.pref.type === 'cat' ? order.pref.value : '食材偏好' : '不限') + '</span>' + eventBadge(order) + '</div>' +
        '<p class="guest-order">「' + prefLabel(order) + '」' + moreText + '</p>' +
        (Number(order.drinksNeeded || 0) > 0 ? '<p class="guest-drink-req">配一杯饮料：' + U.esc(order.drinkId ? D.byId(D.DISHES, order.drinkId).name : '饮品') + '</p>' : '') +
        dishPicker(state, order, index) +
      '</div>' +
      '<div class="guest-figure">' + img + '</div>' +
      '<div class="guest-foot">' +
        '<div class="patience"><span>耐心</span><div class="patience-meter"><i data-patience-bar></i></div><b data-patience-time>' + U.fmtTime(order.patienceEnd - now) + '</b></div>' +
      '</div>' +
    '</div>';
  }

  function batchPanel(state) {
    const daily = state.daily || {};
    const batch = daily.batch || { active: false, total: 0, served: 0, left: 0, done: false };
    const innUp = (state.upgrades && state.upgrades.inn) || { level: 0, busyUntil: 0 };
    const makeable = E.makeableFoods(state).length;
    const minOpen = E.minDishesToOpen();
    const enough = makeable >= minOpen;
    const openBtn = (label) => '<button class="btn btn-primary" type="button" data-action="start-batch"' + (!enough ? ' disabled' : '') + '>' + label + '</button>';
    const gateNote = '<p class="batch-note ' + (!enough ? 'is-warn' : '') + '">当前可做菜品库存 <b>' + makeable + '</b> / ' + minOpen + ' 种（需至少 ' + minOpen + ' 种才能营业）。同一道菜每轮最多上 ' + E.batchDishCap(state) + ' 次，不能一直卖同一种。</p>';
    let body;
    if (batch.active) {
      body = '<div class="batch-live">' +
        '<div class="batch-bar"><i style="width:' + Math.min(100, Math.round(((batch.served + batch.left) / Math.max(1, batch.total)) * 100)) + '%"></i></div>' +
        '<div class="batch-line"><span>本轮进度</span><b>已接待 ' + batch.served + ' · 流失 ' + batch.left + ' / 共 ' + batch.total + ' 位</b></div>' +
        '<p class="batch-note">接待中的客人离席后会自动补位，本轮全部离席后可再次开张。</p>' +
      '</div>';
    } else if (batch.done) {
      const py = Number(batch.penaltyYuan) || 0;
      const pr = Number(batch.penaltyRep) || 0;
      const penaltyText = (py || pr)
        ? '<p class="batch-penalty">怠工惩罚：扣除本轮收益 ' + py + ' 缘元，客栈等级进度降低 ' + pr + '。</p>'
        : '<p class="batch-note">本轮接待圆满，没有怠工惩罚。</p>';
      body = '<div class="batch-done"><p>本轮营业完毕：接待 ' + batch.served + ' 位，流失 ' + batch.left + ' 位。</p>' +
        penaltyText + gateNote + openBtn('再开一轮') + '</div>';
    } else {
      body = '<div class="batch-idle"><p>灶火已备好。点「开始营业」随机迎来 ' + I.batchMin + '–' + I.batchMax + ' 位客人（含老饕），接待完再开下一轮。</p>' +
        gateNote + openBtn('开始营业') + '</div>';
    }
    return '<section class="panel batch-panel">' +
      '<div class="panel-head compact"><div><span class="panel-kicker">BUSINESS ROUND</span><h2 class="panel-title">营业批次</h2></div>' +
      '<span class="panel-meta">桌位 ' + E.innSlots(state) + ' · 客栈升级 Lv.' + innUp.level + '</span></div>' +
      body +
    '</section>';
  }

  function innUpgradePanel(state) {
    const up = (state.upgrades && state.upgrades.inn) || { level: 0, busyUntil: 0 };
    const def = E.upgradeDef('inn', up.level + 1);
    const bonus = E.innBonus(state);
    const rating = E.levels(state).inn;
    let action;
    if (up.busyUntil > nowSynced()) {
      action = '<div class="build-note">' + U.icon('clock') + '客栈升级施工中（' + U.fmtTime(up.busyUntil - nowSynced()) + '）</div>';
    } else if (!def) {
      action = '<button class="btn btn-ghost btn-sm btn-wide" type="button" disabled>客栈升级已满级</button>';
    } else {
      const needR = D.RATINGS[def.needRating];
      const okRating = rating.index >= def.needRating;
      const okYuan = state.yuan >= def.cost;
      const reqLabel = (needR ? needR.name : '更高评级');
      action = '<button class="btn btn-primary btn-sm btn-wide" type="button" data-action="upgrade-start" data-kind="inn"' + (!okRating || !okYuan ? ' disabled' : '') + '>' +
        '升到 Lv.' + def.level + ' · ' + def.cost + ' 缘元</button>' +
        '<p class="upgrade-req">条件：评级「' + U.esc(reqLabel) + '」（当前 ' + U.esc(rating.name) + '）· 施工 ' + Math.round((def.timeMs || 0) / 1000) + ' 秒</p>';
    }
    return '<section class="panel upgrade-panel inn-upgrade-panel">' +
      '<div class="panel-head compact"><div><span class="panel-kicker">INN UPGRADE</span><h2 class="panel-title">客栈升级</h2></div><span class="panel-meta">Lv.' + up.level + ' / 5</span></div>' +
      '<div class="upgrade-body">' +
        '<p class="upgrade-desc">扩大接待桌位、延长客人耐心、提升小费档位与老饕到访率。</p>' +
        '<div class="upgrade-now"><span>当前加成</span><b>桌位 ' + E.innSlots(state) + ' · 耐心 +' + bonus.patiencePct + '% · 小费 +' + bonus.tipPct + '%</b></div>' +
        action +
      '</div>' +
    '</section>';
  }

  U.inn = function (state) {
    const now = nowSynced();
    const levels = E.levels(state);
    const rating = levels.inn;
    const waiting = state.orders.filter(function (o) { return o && o.phase === 'waiting'; }).length;
    const nextRating = D.RATINGS.find(function (r) { return r.need > state.innRep; });
    const nextNeed = nextRating ? nextRating.need : state.innRep;
    const signedPct = Math.round((rating.signedProgress != null ? rating.signedProgress : rating.progress) * 100);
    const daily = state.daily || {};
    const batch = daily.batch || { active: false, total: 0, served: 0 };

    let slots = '';
    for (let index = 0; index < E.innSlots(state); index += 1) {
      slots += slotHtml(state, state.orders[index], index, now);
    }

    const head = U.viewHead({
      eyebrow: 'INN COUNTER · 04 / 客栈',
      title: '客栈',
      seal: '掌柜 · 祀',
      sub: '把庄园的收成，做成人间烟火。',
      stats: [
        { label: '客栈评级', value: rating.name, accent: true },
        { label: '累计接待', value: state.served },
        { label: '本轮接待', value: batch.served }
      ]
    });

    const ratingPanel = '<section class="panel inn-rating">' +
      '<div class="panel-pad">' +
        '<div class="rating-top"><div><span class="panel-kicker">INN REPUTATION</span><h2 class="panel-title">客栈评级</h2></div><span class="rating-badge">' + U.icon('star') + U.esc(rating.name) + '</span></div>' +
        '<div class="rating-bar"><i style="width:' + Math.round(rating.progress * 100) + '%"></i></div>' +
        '<div class="rating-line"><span>下一阶 · ' + U.esc(rating.next) + '</span><b>' + state.innRep + ' / ' + nextNeed + '</b></div>' +
        '<div class="rating-line ' + (signedPct < 0 ? 'is-neg' : '') + '"><span>本阶等级进度</span><b>' + signedPct + '%</b></div>' +
        '<div class="rating-facts"><span>累计接待 <b>' + state.served + '</b></span><span>本轮接待 <b>' + batch.served + '</b></span></div>' +
      '</div>' +
    '</section>';

    return '<div class="view view-inn">' + head +
      '<div class="inn-layout">' +
        '<section class="panel inn-stage-panel">' +
          '<div class="panel-head">' +
            '<div><span class="panel-kicker">FIRST-PERSON COUNTER</span><div class="panel-title-row"><h2 class="panel-title">出餐口</h2><span class="panel-meta">' + waiting + ' 位食客在店</span></div></div>' +
            '<div class="panel-actions"><span class="live-tag"><i></i>选菜出餐</span></div>' +
          '</div>' +
          '<div class="inn-stage">' +
            A.innScene() +
            '<div class="inn-stage-head"><span class="map-kicker">' + U.esc((daily.season && daily.season.name ? daily.season.name + ' · ' : '') + ((daily.weather && daily.weather.name) || '晴')) + '</span><b>一灶烟火，等你上菜</b></div>' +
            '<div class="inn-slots">' + slots + '</div>' +
          '</div>' +
        '</section>' +
        '<aside class="inn-side">' + batchPanel(state) + innUpgradePanel(state) + ratingPanel + menuHtml(state) + '</aside>' +
      '</div>' +
    '</div>';
  };
})();
