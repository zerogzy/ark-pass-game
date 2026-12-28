/*
 * 客栈与仓库：开始营业、上菜、评级、每日庄务奖励、产物出售。
 * v41：移除采买（原材料不可购买）；目标菜品改为范围（口味偏好），需自行判断；
 *      品质配比加成收益；小费按上菜速度；营业批次接待。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const C = D.CONFIG;
  const I = D.INN;
  const E = window.YYZ_ENGINE;

  // 玩家挑好要做的菜再上菜：目标是范围不是指定菜。
  E.serveOrder = function (state, index, now, dishId) {
    const order = state.orders[index];
    if (!order) return { ok: false, message: '没有这位客人' };
    if (order.phase !== 'waiting') return { ok: false, message: '这位客人现在不需要上菜' };
    const dish = D.byId(D.DISHES, dishId || order.dishId);
    if (!dish) return { ok: false, message: '没有这道菜' };

    const wantFood = Number(order.dishesNeeded || 0) > 0;
    const wantDrink = Number(order.drinksNeeded || 0) > 0;
    const isDrink = E.isDrink(dish);
    let mode = '';
    if (isDrink) {
      if (wantDrink && (!order.drinkId || dish.id === order.drinkId)) {
        mode = 'drink';
      } else if (wantFood && E.dishMatchesPref(dish, order.pref)) {
        mode = 'food';
      } else {
        const needD = order.drinkId ? D.byId(D.DISHES, order.drinkId) : null;
        return { ok: false, message: needD ? '这位客人要的配饮是「' + needD.name + '」' : '这单不需要这杯饮料' };
      }
    } else {
      if (!wantFood) return { ok: false, message: '客人的主菜已上齐，只差配饮了' };
      if (!E.dishMatchesPref(dish, order.pref)) {
        return { ok: false, message: '这不是客人想要的（' + (order.pref ? order.pref.label : '不限') + '）' };
      }
      mode = 'food';
    }

    if (!E.hasNeed(state, dish)) {
      return { ok: false, message: '食材不够，做不了「' + dish.name + '」（原材料要先加工）' };
    }
    const b0 = state.daily && state.daily.batch;
    if (b0 && b0.active) {
      b0.dishCounts = b0.dishCounts || {};
      const cap = E.batchDishCap(state);
      if ((b0.dishCounts[dish.id] || 0) >= cap) {
        return { ok: false, message: '这道菜/饮料本轮已经上了 ' + cap + ' 次，不能一直卖同一种，请换一换' };
      }
    }

    const used = E.takeNeed(state, dish);
    const rating = D.getRating(state.innRep);
    const innBonus = E.innBonus(state);
    const tipLow = I.tipBasePct + (innBonus.tipPct || 0);
    const tipHigh = I.tipMaxPct + (innBonus.tipPct || 0);
    const remainRatio = Math.max(0, Math.min(1, (order.patienceEnd - now) / order.patienceMs));
    const tipPct = tipLow + Math.round((tipHigh - tipLow) * Math.min(1, remainRatio / 0.5));
    const tip = Math.round(dish.price * tipPct / 100);

    const ratingIndex = Number(rating && rating.index) || 0;
    let reward = Math.round((dish.price + tip) * (100 + used.bonusPct) / 100 * (1 + ratingIndex * 0.1));
    if (order.gourmet) reward = Math.round(reward * 2.5);
    if (order.event === 'refined' && used.bonusPct > 0) reward = Math.round(reward * 1.3);

    state.yuan += reward;
    state.innRep += 8 + Math.round(dish.price / 4) + (order.gourmet ? 10 : 0);
    state.served += 1;
    E.progressTask(state, 'inn', 1);
    if (remainRatio >= 0.5) E.progressTask(state, 'servefast', 1);

    if (mode === 'drink') order.drinksNeeded = Math.max(0, Number(order.drinksNeeded || 0) - 1);
    else order.dishesNeeded = Math.max(0, (order.dishesNeeded || 1) - 1);
    order.lastReward = reward;
    order.reward = (order.reward || 0) + reward;

    const batch = state.daily && state.daily.batch;
    if (batch && batch.active) {
      batch.earned = (batch.earned || 0) + reward;
      batch.dishCounts = batch.dishCounts || {};
      batch.dishCounts[dish.id] = (batch.dishCounts[dish.id] || 0) + 1;
    }

    const foodLeft = Math.max(0, Number(order.dishesNeeded || 0));
    const drinkLeft = Math.max(0, Number(order.drinksNeeded || 0));
    const bonusText = used.bonusPct ? '（品质 +' + used.bonusPct + '%）' : '';
    if (foodLeft > 0 || drinkLeft > 0) {
      const parts = [];
      if (foodLeft > 0) parts.push('还要 ' + foodLeft + ' 道菜');
      if (drinkLeft > 0) {
        const nd = order.drinkId ? D.byId(D.DISHES, order.drinkId) : null;
        parts.push('还差饮料「' + (nd ? nd.name : '饮品') + '」');
      }
      return { ok: true, more: true, message: '端上「' + dish.name + '」' + bonusText + '，+' + reward + ' 缘元；' + parts.join('，') };
    }

    order.phase = 'eating';
    order.eatEnd = now + C.eatMs;
    if (batch && batch.active) batch.served += 1;

    return {
      ok: true,
      message: '端上「' + dish.name + '」' + bonusText + '，小费 ' + tipPct + '%，+' + reward + ' 缘元' + (order.gourmet ? '（老饕满意！）' : '，客人用餐 5 秒后离开')
    };
  };

  E.claimDaily = function (state) {
    if (state.daily.claimed) return { ok: false, message: '今日庄务奖励已经领过了' };
    if (!E.allTasksDone(state)) return { ok: false, message: '还有庄务没完成' };
    state.yuan += E.TASK_BONUS;
    state.daily.claimed = true;
    return { ok: true, message: '今日庄务全部完成，额外 +' + E.TASK_BONUS + ' 缘元' };
  };

  // 单个任务按难度即时结算（15/25/40），完成即到账。
  E.claimTask = function (state, taskKey) {
    const tasks = state.daily.tasks || [];
    const t = tasks.find(function (x) { return x.key === taskKey; });
    if (!t) return { ok: false, message: '没有这项庄务' };
    if (t.claimed) return { ok: false, message: '这项庄务奖励已经领过了' };
    if (t.progress < t.target) return { ok: false, message: '这项庄务还没完成' };
    t.claimed = true;
    state.yuan += t.reward;
    return { ok: true, message: '「' + t.label + '」完成，+' + t.reward + ' 缘元' };
  };

  E.sellProduct = function (state, productId, count) {
    const product = D.PRODUCTS[productId];
    if (!product) return { ok: false, message: '仓库里没有这件东西' };
    if (product.kind === 'crop') {
      return { ok: false, message: '原材料已取消常价直售：请交给到访的游商（收购价更高），或加工成半成品做菜' };
    }
    const have = state.inventory[productId] || 0;
    const amount = Math.min(have, Math.max(1, Math.floor(count || 1)));
    if (amount <= 0) return { ok: false, message: '仓库里没有这件东西' };
    // 优质/精良卖出更值钱：先按出售数量锁定品质标签占比，再给溢价。
    const q = (state.quality && state.quality[productId]) || { fine: 0, premium: 0 };
    const takeP = Math.min(q.premium, amount);
    const takeF = Math.min(q.fine, amount - takeP);
    const pricePct = 100 + Math.round((takeF * 15 + takeP * 35) / amount);
    const gain = Math.round(product.sell * amount * pricePct / 100);
    state.inventory[productId] = have - amount;
    if (state.quality && state.quality[productId]) {
      state.quality[productId].premium -= takeP;
      state.quality[productId].fine -= takeF;
    }
    state.yuan += gain;
    E.progressTask(state, 'sell', amount);
    return { ok: true, message: '卖出 ' + product.name + '×' + amount + (pricePct > 100 ? '（品质 +' + (pricePct - 100) + '%）' : '') + '，+' + gain + ' 缘元' };
  };

  // ── 游商系统：游商周期性到访，高价限量收购原料与牧产 ──
  E.rollMerchantOffers = function (state) {
    const M = D.MERCHANT || {};
    const pool = Object.keys(D.PRODUCTS).filter(function (id) {
      const p = D.PRODUCTS[id];
      return p && (p.kind === 'crop' || p.kind === 'ranch' || p.kind === 'fish') && p.sell > 0;
    });
    const minN = M.minOffers || 3, maxN = M.maxOffers || 4;
    const n = Math.min(pool.length, minN + Math.floor(Math.random() * Math.max(1, maxN - minN + 1)));
    const picked = [];
    const used = {};
    let guard = 0;
    while (picked.length < n && guard++ < 200) {
      const id = pool[Math.floor(Math.random() * pool.length)];
      if (used[id]) continue;
      used[id] = true;
      const base = D.PRODUCTS[id].sell || 1;
      const pctMin = M.pricePctMin || 140, pctMax = M.pricePctMax || 230;
      const pct = pctMin + Math.floor(Math.random() * Math.max(1, pctMax - pctMin + 1));
      const price = Math.max(2, Math.ceil(base * pct / 100) + 1);
      picked.push({ id: id, price: price, left: M.stockPerOffer || 30 });
    }
    return picked;
  };

  E.ensureMerchant = function (state, now) {
    const M = D.MERCHANT || {};
    const intervalMs = Number(M.intervalMs) || 300000;
    const durationMs = Number(M.durationMs) || 180000;
    if (!state.merchant || typeof state.merchant !== 'object') {
      // 首次到访安排在 1 分钟后，方便玩家及时体验；返回 true 让服务端把新字段落库
      state.merchant = { active: false, startedAt: 0, nextAt: now + 60000, offers: [] };
      return true;
    }
    const m = state.merchant;
    if (m.active) {
      if (now >= m.until) {
        m.active = false;
        m.offers = [];
        m.startedAt = 0;
        m.nextAt = now + intervalMs;
        return true;
      }
      return false;
    }
    if (!Number.isFinite(m.nextAt) || now >= m.nextAt) {
      m.active = true;
      m.startedAt = now;
      m.until = now + durationMs;
      m.offers = E.rollMerchantOffers(state);
      m.nextAt = m.until;
      return true;
    }
    return false;
  };

  E.merchantActive = function (state, now) {
    return !!(state.merchant && state.merchant.active && now < state.merchant.until);
  };

  E.sellToMerchant = function (state, productId, count, now) {
    const M = D.MERCHANT || {};
    E.ensureMerchant(state, now || Date.now());
    const m = state.merchant;
    if (!E.merchantActive(state, now || Date.now())) {
      return { ok: false, message: '游商现在不在庄里，等游商下次到访再卖吧' };
    }
    const offers = m.offers || [];
    let offer = null;
    for (let i = 0; i < offers.length; i++) if (offers[i].id === productId) offer = offers[i];
    if (!offer || offer.left <= 0) return { ok: false, message: '游商这次不收这件东西，或额度已收满' };
    const have = Math.max(0, Math.round(Number(state.inventory[productId] || 0)));
    const want = Math.floor(Number(count) || 1);
    const amount = Math.min(have, offer.left, Math.max(1, want));
    if (amount <= 0) return { ok: false, message: '仓库里没有这件东西' };

    state.inventory[productId] = have - amount;
    // 品质标签守恒裁剪（与直售一致）
    if (state.quality && state.quality[productId]) {
      const q = state.quality[productId];
      q.premium = Math.min(Math.max(0, q.premium || 0), state.inventory[productId]);
      q.fine = Math.min(Math.max(0, q.fine || 0), Math.max(0, state.inventory[productId] - q.premium));
    }
    offer.left -= amount;
    const gain = offer.price * amount;
    state.yuan += gain;
    E.progressTask(state, 'sell', amount);
    return { ok: true, message: '卖给游商 ' + D.PRODUCTS[productId].name + '×' + amount + '，+' + gain + ' 缘元' };
  };

  window.YYZ_ENGINE = E;
})();
