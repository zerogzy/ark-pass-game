/*
 * 缘缘庄 · 引擎基础：初始存档、读档补水、时间推进、等级/任务/品质/天气换算。
 * v41：任务池 04:00 轮换、品质三分+变异独立乘区、天气季节、升级施工、客栈营业批次。
 * 这里不碰 DOM，方便将来替换为服务端权威结算。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const C = D.CONFIG;
  const I = D.INN;
  const E = window.YYZ_ENGINE = window.YYZ_ENGINE || {};

  // 任务/天气按 04:00（本地）轮换；服务端会用上海时区覆盖 dayKey。
  const RESET_SHIFT_MS = (C.taskResetHour || 4) * 3600 * 1000;

  E.dayKey = function (ts) {
    const d = new Date((typeof ts === 'number' && ts < 1e12 ? ts * 1000 : ts) - RESET_SHIFT_MS);
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  };

  // 确定性小随机：同一天所有设备拿到同一套任务/天气。
  function seedOf(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function mulberry(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  E.dayRandom = function (key, salt) {
    return mulberry(seedOf(String(key) + '|' + String(salt || '')));
  };

  // 编号是玩家传来的，只认表里自己的键，不能摸到 constructor、__proto__ 这些。
  E.product = function (id) {
    return Object.prototype.hasOwnProperty.call(D.PRODUCTS, id) ? D.PRODUCTS[id] : null;
  };

  // 玩家传来的份数：不是正整数就按 1 份算，绝不让 NaN 进库存。
  E.toCount = function (value) {
    const n = Math.floor(Number(value));
    return Number.isFinite(n) && n > 0 ? n : 1;
  };

  E.addItem = function (state, id, count) {
    state.inventory[id] = (state.inventory[id] || 0) + count;
  };

  E.hasItems = function (state, need) {
    for (const id in need) {
      if ((state.inventory[id] || 0) < need[id]) return false;
    }
    return true;
  };

  // 变异材料是独立库存乘区，与普通品质库存分开计数。
  E.mutantCount = function (state, id) {
    return (state.mutant && state.mutant[id]) || 0;
  };

  E.hasNeed = function (state, dish) {
    if (!E.hasItems(state, dish.need)) return false;
    if (dish.needMutant) {
      for (const id in dish.needMutant) {
        if (E.mutantCount(state, id) < dish.needMutant[id]) return false;
      }
    }
    return true;
  };

  E.takeNeed = function (state, dish) {
    const used = { fine: 0, premium: 0, total: 0 };
    for (const id in dish.need) {
      let left = dish.need[id];
      state.inventory[id] -= left;
      used.total += left;
      // 优质优先、精良次之：加入比例决定菜品加成。
      const q = (state.quality && state.quality[id]) || { fine: 0, premium: 0 };
      const takeP = Math.min(q.premium, left);
      q.premium -= takeP; left -= takeP; used.premium += takeP;
      const takeF = Math.min(q.fine, left);
      q.fine -= takeF; left -= takeF; used.fine += takeF;
      if (state.quality) state.quality[id] = q;
    }
    if (dish.needMutant) {
      for (const id in dish.needMutant) {
        state.mutant[id] = (state.mutant[id] || 0) - dish.needMutant[id];
      }
    }
    used.bonusPct = used.total ? Math.round((used.fine * 15 + used.premium * 35) / used.total) : 0;
    return used;
  };

  // 品质三分：普通/精良/优质，按概率把产量拆进仓库品质标签。
  E.qualitySplit = function (total, rand) {
    const r = rand || Math.random;
    const out = { plain: 0, fine: 0, premium: 0 };
    for (let i = 0; i < total; i++) {
      const roll = r() * 100;
      if (roll < 8) out.premium += 1;
      else if (roll < 30) out.fine += 1;
      else out.plain += 1;
    }
    return out;
  };

  // 收获入仓：总量拆品质标签；变异是独立乘区，额外产出变异材料。
  E.addGain = function (state, id, total, rareBonusPct) {
    total = Math.max(0, Math.round(total));
    if (!total) return { total: 0, fine: 0, premium: 0, mutant: 0 };
    const split = E.qualitySplit(total);
    E.addItem(state, id, total);
    state.quality = state.quality || {};
    const q = state.quality[id] = state.quality[id] || { fine: 0, premium: 0 };
    q.fine += split.fine;
    q.premium += split.premium;
    // 变异独立乘区：一次独立判定，额外收获变异材料。
    const chance = C.mutationChance + (rareBonusPct || 0);
    let mutant = 0;
    if (Math.random() * 100 < chance) {
      mutant = Math.max(1, Math.round(total * (D.QUALITY.mutant.extraPct / 100)));
      state.mutant = state.mutant || {};
      state.mutant[id] = (state.mutant[id] || 0) + mutant;
    }
    return { total: total, fine: split.fine, premium: split.premium, mutant: mutant };
  };

  // 当前天气与季节的收成修正。
  E.climate = function (state) {
    const w = (state.daily && state.daily.weather) || { cropPct: 0, animalPct: 0, rarePct: 0 };
    const s = (state.daily && state.daily.season) || { cropPct: 0, animalPct: 0, rarePct: 0 };
    return {
      cropPct: w.cropPct + s.cropPct,
      animalPct: w.animalPct + s.animalPct,
      rarePct: w.rarePct + s.rarePct
    };
  };

  // 升级加成（田地/畜栏/鱼塘的额外产量与稀有概率）。
  E.upgradeBonus = function (state, kind) {
    const up = state.upgrades && state.upgrades[kind];
    const list = (D.UPGRADES && D.UPGRADES[kind]) || [];
    const level = (up && up.level) || 0;
    let yieldPct = 0, rarePct = 0;
    for (let i = 0; i < level && i < list.length; i++) {
      yieldPct += list[i].yieldPct;
      rarePct += list[i].rarePct;
    }
    return { yieldPct: yieldPct, rarePct: rarePct };
  };

  E.emptyPlot = function () {
    return { crop: null, plantedAt: 0, readyAt: 0, issue: null, pending: null, issueAt: 0, stoppedAt: 0, notifyReady: false, fertilized: false };
  };

  E.emptyPen = function (id) {
    return { id: id, animalId: null, state: 'empty', readyAt: 0, clean: 100 };
  };

  E.emptyPond = function (id) {
    return { id: id, speciesId: null, state: 'empty', readyAt: 0, stockedAt: 0, quality: 90, fed: false, lastWaterAt: 0 };
  };

  // —— 任务池：每天 04:00 抽 6 个（4 易 + 2 中，10% 出现 1 难），按难度给钱 ——
  E.TASK_REWARD = { 1: 15, 2: 25, 3: 40 };
  E.TASK_BONUS = 80;

  E.rollDailyTasks = function (key) {
    const rand = E.dayRandom(key, 'tasks');
    const pool = D.TASK_POOL.slice();
    const easy = pool.filter(function (t) { return t.difficulty === 1; });
    const mid = pool.filter(function (t) { return t.difficulty === 2; });
    const hard = pool.filter(function (t) { return t.difficulty === 3; });
    const pick = function (arr, n) {
      const copy = arr.slice();
      const out = [];
      for (let i = 0; i < n && copy.length; i++) {
        out.push(copy.splice(Math.floor(rand() * copy.length), 1)[0]);
      }
      return out;
    };
    let chosen = pick(easy, 4).concat(pick(mid, 2));
    if (rand() < 0.1 && hard.length) {
      chosen[5] = hard[0];
    }
    return chosen.map(function (t) {
      return { key: t.key, label: t.label, detail: t.detail, target: t.target, difficulty: t.difficulty, tone: t.tone, progress: 0, reward: E.TASK_REWARD[t.difficulty] };
    });
  };

  E.rollDailyClimate = function (key) {
    const rand = E.dayRandom(key, 'climate');
    const seasons = D.SEASONS || [];
    const weathers = D.WEATHERS || [];
    // 季节按真实日期每 seasonDays 天定时轮换；天气按天确定性随机。
    const baseMs = Date.parse(String(key).slice(0, 10) + 'T00:00:00Z');
    const epochDays = Number.isFinite(baseMs) ? Math.floor(baseMs / 86400000) : Math.floor(seedOf(key) % 9973);
    const period = Math.max(1, Number(C.seasonDays) || 7);
    const slot = Math.floor(epochDays / period);
    const idx = seasons.length ? ((slot % seasons.length) + seasons.length) % seasons.length : -1;
    const season = idx >= 0 ? seasons[idx] : null;
    const weather = weathers.length ? weathers[Math.floor(rand() * weathers.length)] : null;
    return {
      season: season ? { id: season.id, name: season.name, cropPct: season.cropPct, animalPct: season.animalPct, rarePct: season.rarePct, desc: season.desc } : { name: '', cropPct: 0, animalPct: 0, rarePct: 0, desc: '' },
      weather: weather ? { id: weather.id, name: weather.name, cropPct: weather.cropPct, animalPct: weather.animalPct, rarePct: weather.rarePct, desc: weather.desc } : { name: '', cropPct: 0, animalPct: 0, rarePct: 0, desc: '' }
    };
  };

  E.tasks = function (state) {
    const daily = state.daily || {};
    return (daily.tasks || []).map(function (t) {
      const count = Math.min(t.progress || 0, t.target);
      return {
        id: t.key, label: t.label, detail: t.detail, count: count, target: t.target,
        tone: t.tone, difficulty: t.difficulty, reward: t.reward,
        done: count >= t.target, claimed: !!t.claimed
      };
    });
  };

  E.allTasksDone = function (state) {
    const list = E.tasks(state);
    return list.length > 0 && list.every(function (t) { return t.done; });
  };

  E.progressTask = function (state, key, n) {
    const daily = state.daily;
    if (!daily || !daily.tasks) return 0;
    for (let i = 0; i < daily.tasks.length; i++) {
      const t = daily.tasks[i];
      if (t.key !== key) continue;
      if (t.progress >= t.target) return 0;
      t.progress = Math.min(t.target, t.progress + (n || 1));
      return 1;
    }
    return 0;
  };

  E.plotStatus = function (p, now) {
    if (!p.crop) return 'empty';
    if (p.issue) return 'issue';
    if (now >= p.readyAt) return 'ready';
    return 'growing';
  };

  E.plotRemaining = function (p, now) {
    if (!p.crop) return 0;
    if (p.issue) return p.stoppedAt > 0 ? Math.max(0, p.readyAt - p.stoppedAt) : Math.max(0, p.readyAt - now);
    return Math.max(0, p.readyAt - now);
  };

  // 问题只在作物未成熟时触发；问题一旦处理就按冻结剩余时间恢复，绝不让成熟作物卡在 0 秒。
  E.settlePlotIssueState = function (p, now, events, index) {
    if (!p || !p.crop) return false;
    let changed = false;
    if (p.pending) {
      if (now >= p.readyAt || !Number.isFinite(p.issueAt) || p.issueAt >= p.readyAt || p.issueAt <= 0) {
        p.pending = null;
        p.issueAt = 0;
        changed = true;
      } else if (now >= p.issueAt) {
        p.issue = p.pending;
        p.pending = null;
        const at = p.issueAt;
        p.issueAt = 0;
        p.stoppedAt = at;
        p.notifyReady = false;
        changed = true;
        if (events) events.push({ type: 'issue', text: '第 ' + (index + 1) + ' 号田：' + p.issue + '出现了' });
      }
    }
    if (p.issue && (!Number.isFinite(p.stoppedAt) || p.stoppedAt <= 0 || p.stoppedAt > p.readyAt)) {
      // 兼容修复历史“成熟后仍带问题卡 0 秒”的存档：直接解除问题允许收获
      p.issue = null;
      p.pending = null;
      p.issueAt = 0;
      p.stoppedAt = 0;
      changed = true;
    }
    if (!p.issue && now >= p.readyAt) {
      if (p.notifyReady !== true) changed = true;
      p.notifyReady = true;
    }
    return changed;
  };

  E.plotProgress = function (p, now) {
    if (!p.crop) return 0;
    const crop = D.byId(D.CROPS, p.crop);
    if (!crop) return 0;
    return Math.max(0, Math.min(1, 1 - E.plotRemaining(p, now) / crop.growMs));
  };

  E.orderRemaining = function (order, now) {
    if (order.phase === 'waiting') return Math.max(0, order.patienceEnd - now);
    if (order.phase === 'eating') return Math.max(0, order.eatEnd - now);
    return 0;
  };

  E.orderProgress = function (order, now) {
    if (order.phase === 'waiting') return Math.max(0, Math.min(1, E.orderRemaining(order, now) / order.patienceMs));
    if (order.phase === 'eating') return Math.max(0, Math.min(1, E.orderRemaining(order, now) / C.eatMs));
    return 0;
  };

  E.feedBatch = function (state, now) {
    let changed = false;
    state.ponds.forEach(function (p) {
      if (!p.speciesId || !p.lastWaterAt) return;
      const steps = Math.floor((now - p.lastWaterAt) / C.waterTickMs);
      if (steps > 0) {
        const before = p.quality;
        p.quality = Math.max(35, p.quality - steps);
        p.lastWaterAt += steps * C.waterTickMs;
        if (before !== p.quality) changed = true;
      }
    });
    return changed;
  };

  // —— 客栈营业批次：点「开始营业」刷 10–15 位客人（含特殊客人），接待完再开下一轮 ——
  E.makeOrder = function (slot, spec, now) {
    return {
      slot: slot,
      customerId: spec.customerId,
      dishId: spec.dishId || null,
      pref: spec.pref || null,           // {type:'cat'|'mat', value} 目标范围
      event: spec.event || null,         // 老饕事件：multi/refined/impatient
      dishesNeeded: spec.dishesNeeded || 1,
      drinkId: spec.drinkId || null,
      drinksNeeded: spec.drinksNeeded || 0,
      phase: 'waiting',
      arrivedAt: now,
      patienceMs: spec.patienceMs,
      patienceEnd: now + spec.patienceMs,
      eatEnd: 0,
      nextAt: 0,
      gourmet: !!spec.gourmet,
      reward: 0
    };
  };

  // 饮料判定（兼容新增 drink 标记与原有 cat='饮品'）
  E.isDrink = function (dish) {
    return !!(dish && (dish.drink || dish.cat === '饮品'));
  };

  // 目标范围：甜品类/主食类等 cat，或某种材料 mat。做不出的菜永远不会被点。
  E.makeableDishes = function (state) {
    return D.DISHES.filter(function (d) { return E.hasNeed(state, d); });
  };

  E.makeableFoods = function (state) {
    return D.DISHES.filter(function (d) { return !E.isDrink(d) && E.hasNeed(state, d); });
  };

  E.makeableDrinks = function (state) {
    return D.DISHES.filter(function (d) { return E.isDrink(d) && E.hasNeed(state, d); });
  };

  // 产量少/稀有的菜按较低 weight 降权，价格对应调高。
  E.pickWeightedDish = function (list, r, counts) {
    const w = function (d) {
      const base = Math.max(1, Number(d.weight) || 100);
      const used = counts && d.id ? (counts[d.id] || 0) : 0;
      // 本轮出现过的锚点菜降权，减少反复点到同一道
      return base / (1 + used * 2);
    };
    let sum = 0;
    for (let i = 0; i < list.length; i++) sum += w(list[i]);
    let pick = r() * sum;
    for (let i = 0; i < list.length; i++) {
      pick -= w(list[i]);
      if (pick <= 0) return list[i];
    }
    return list[list.length - 1];
  };

  E.rollOrderSpec = function (state, rand, counts) {
    const r = rand || Math.random;
    const makeable = E.makeableFoods(state).length ? E.makeableFoods(state) : E.makeableDishes(state);
    if (!makeable.length) return null;
    const roll = r() * 100;
    const prefChance = I.prefChance || 35;
    const gourmetChance = I.gourmetChance || 12;
    let pref = null;
    if (roll < prefChance) {
      const anchor = E.pickWeightedDish(makeable, r, counts);
      // 一半客人说品类（“来道甜品”），一半说材料（“想吃含糯米粉的菜”）。
      if (r() < 0.5) {
        pref = { type: 'cat', value: anchor.cat, label: '想吃' + anchor.cat };
      } else {
        const mats = Object.keys(anchor.need);
        const mat = mats[Math.floor(r() * mats.length)];
        pref = { type: 'mat', value: mat, label: '想吃含' + D.PRODUCTS[mat].name + '的菜' };
      }
    }
    const gourmet = r() * 100 < Math.min(95, gourmetChance + (E.innBonus(state).gourmetPct || 0));
    let event = null;
    let dishesNeeded = 1;
    if (gourmet) {
      const events = ['multi', 'refined', 'impatient'];
      event = events[Math.floor(r() * events.length)];
      if (event === 'multi') dishesNeeded = 2 + (r() < 0.3 ? 1 : 0);
    }
    // 饮料随菜品一并出现在客人需求上：65% 概率附带一杯当前可做的饮料
    let drinkId = null;
    let drinksNeeded = 0;
    const drinkChance = Number(I.drinkChance != null ? I.drinkChance : 65);
    if (r() * 100 < drinkChance) {
      const drinks = E.makeableDrinks(state);
      if (drinks.length) {
        const dr = drinks[Math.floor(r() * drinks.length)];
        drinkId = dr.id;
        drinksNeeded = 1;
      }
    }
    let patienceMs = I.patienceMs;
    if (event === 'impatient') patienceMs = Math.round(patienceMs * 0.7);
    // 锚定一道可做的菜确定客人口味档位（按菜品权重抽样），目标是范围不是指定菜。
    const anchor = E.pickWeightedDish(makeable, r, counts);
    return {
      customerId: null,
      dishId: null,
      anchorId: anchor.id,
      pref: pref,
      event: event,
      dishesNeeded: dishesNeeded,
      drinkId: drinkId,
      drinksNeeded: drinksNeeded,
      gourmet: gourmet,
      patienceMs: patienceMs
    };
  };

  // 菜品是否落在客人的目标范围内（需自行判断客人需求）。
  E.dishMatchesPref = function (dish, pref) {
    if (!pref) return true;
    if (pref.type === 'cat') return dish.cat === pref.value;
    return Object.prototype.hasOwnProperty.call(dish.need, pref.value);
  };

  E.initialOrders = function (now) {
    return [];
  };

  E.minDishesToOpen = function () {
    return Number(I.minDishesToOpen) || 5;
  };

  E.batchDishCap = function (state) {
    const b = state.daily && state.daily.batch || {};
    const total = Number(b.total) || I.batchMin || 10;
    const ratio = Number(I.sameDishCapRatio) || 0.35;
    const minCap = Number(I.sameDishCapMin) || 3;
    return Math.max(minCap, Math.ceil(total * ratio));
  };

  E.startBatch = function (state, now) {
    const b = state.daily && state.daily.batch;
    if (b && b.active) return { ok: false, message: '这一轮还没接待完，先招呼完客人' };
    const makeable = E.makeableFoods(state);
    const minDishes = E.minDishesToOpen();
    if (makeable.length < minDishes) {
      return { ok: false, message: '至少要有 ' + minDishes + ' 道菜（不含饮料）的库存才能开始营业（当前可做菜 ' + makeable.length + ' 道）' };
    }
    const total = I.batchMin + Math.floor(Math.random() * (I.batchMax - I.batchMin + 1));
    state.daily.batch = { active: true, total: total, served: 0, left: 0, done: false, earned: 0, dishCounts: {}, penaltyYuan: 0, penaltyRep: 0, settled: false };
    state.queue = [];
    const anchorCounts = {};
    for (let i = 0; i < total; i++) {
      const spec = E.rollOrderSpec(state, Math.random, anchorCounts);
      if (spec) {
        anchorCounts[spec.anchorId] = (anchorCounts[spec.anchorId] || 0) + 1;
        state.queue.push(spec);
      }
    }
    state.orders = [];
    for (let slot = 0; slot < E.innSlots(state); slot++) {
      E.fillSlot(state, slot, now);
    }
    return { ok: true, message: '开始营业！今日接待 ' + total + ' 位客人' };
  };

  E.innSlots = function (state) {
    const up = state.upgrades && state.upgrades.inn;
    const list = (D.UPGRADES && D.UPGRADES.inn) || [];
    if (up && up.level > 0 && list[up.level - 1]) return list[up.level - 1].slots;
    return I.slots;
  };

  E.innBonus = function (state) {
    const up = state.upgrades && state.upgrades.inn;
    const list = (D.UPGRADES && D.UPGRADES.inn) || [];
    const level = (up && up.level) || 0;
    let patiencePct = 0, tipPct = 0, gourmetPct = 0;
    for (let i = 0; i < level && i < list.length; i++) {
      patiencePct += list[i].patiencePct;
      tipPct += list[i].tipPct;
      gourmetPct += list[i].gourmetPct;
    }
    return { patiencePct: patiencePct, tipPct: tipPct, gourmetPct: gourmetPct };
  };

  E.fillSlot = function (state, slot, now) {
    if (!state.queue || !state.queue.length) {
      state.orders[slot] = null;
      return null;
    }
    const spec = state.queue.shift();
    const usedCustomers = {};
    state.orders.forEach(function (o, i) {
      if (o && i !== slot && o.phase !== 'leaving') usedCustomers[o.customerId] = true;
    });
    let pool = D.CUSTOMERS.filter(function (c) { return !usedCustomers[c.id]; });
    if (!pool.length) pool = D.CUSTOMERS;
    spec.customerId = pool[Math.floor(Math.random() * pool.length)].id;
    const bonus = E.innBonus(state);
    spec.patienceMs = Math.round(spec.patienceMs * (1 + bonus.patiencePct / 100));
    state.orders[slot] = E.makeOrder(slot, spec, now);
    return state.orders[slot];
  };

  E.batchFinished = function (state) {
    const b = state.daily && state.daily.batch;
    return !!(b && b.active && b.done);
  };

  // —— 升级与扩建（金钱 + 等级 + 时间） ——
  E.upgradeDef = function (kind, level) {
    const list = (D.UPGRADES && D.UPGRADES[kind]) || [];
    return list.find(function (u) { return u.level === level; }) || null;
  };

  E.createInitialState = function (now) {
    const state = {
      version: 1,
      yuan: Number(C.startYuan) || 500,
      farmXp: 260,
      ranchXp: 140,
      pondXp: 82,
      innRep: 260,
      served: 18,
      plots: [
        { crop: 'nuomi', plantedAt: now - 30000, readyAt: now - 6000, issue: null, pending: null, issueAt: 0, stoppedAt: 0, notifyReady: true },
        { crop: 'tomato', plantedAt: now - 6000, readyAt: now + 22000, issue: null, pending: null, issueAt: 0, stoppedAt: 0, notifyReady: false },
        { crop: 'corn', plantedAt: now - 32000, readyAt: now + 6000, issue: '杂草', pending: null, issueAt: 0, stoppedAt: now - 8000, notifyReady: false },
        { crop: 'cane', plantedAt: now - 8000, readyAt: now + 26000, issue: null, pending: null, issueAt: 0, stoppedAt: 0, notifyReady: false },
        E.emptyPlot(),
        E.emptyPlot()
      ],
      inventory: {
        nuomi: 4, tomato: 4, cane: 1, corn: 3, potato: 2, gourd: 3, chili: 1, rice: 2, ginseng: 0,
        egg: 4, milk: 2, wool: 0, honey: 0, scale: 4, pearl: 1
      },
      quality: { nuomi: { fine: 1, premium: 0 }, scale: { fine: 1, premium: 0 } },
      mutant: {},
      pens: [
        { id: 1, animalId: 'hen', state: 'producing', readyAt: now + 19000, clean: 88 },
        { id: 2, animalId: 'cow', state: 'ready', readyAt: now - 3000, clean: 64 },
        { id: 3, animalId: 'sheep', state: 'hungry', readyAt: 0, clean: 92 },
        E.emptyPen(4)
      ],
      ponds: [
        { id: 1, speciesId: 'carp', state: 'ready', readyAt: now - 2000, stockedAt: now - 52000, quality: 84, fed: true, lastWaterAt: now },
        { id: 2, speciesId: 'perch', state: 'growing', readyAt: now + 40000, stockedAt: now - 25000, quality: 72, fed: false, lastWaterAt: now },
        { id: 3, speciesId: null, state: 'empty', readyAt: 0, stockedAt: 0, quality: 90, fed: false, lastWaterAt: now }
      ],
      upgrades: { field: { level: 0, busyUntil: 0 }, ranch: { level: 0, busyUntil: 0 }, pond: { level: 0, busyUntil: 0 }, inn: { level: 0, busyUntil: 0 } },
      builds: [],
      queue: [],
      orders: [],
      daily: null,
      merchant: { active: false, startedAt: 0, nextAt: now + 60000, offers: [] },
      processQueue: [],
      lastSeen: now
    };
    E.ensureDaily(state, now);
    return state;
  };

  E.ensureDaily = function (state, now) {
    const key = E.dayKey(now);
    if (!state.daily || state.daily.key !== key) {
      const climate = E.rollDailyClimate(key);
      state.daily = {
        key: key,
        claimed: false,
        tasks: E.rollDailyTasks(key),
        weather: climate.weather,
        season: climate.season,
        batch: { active: false, total: 0, served: 0, left: 0, done: false }
      };
    }
    state.daily.tasks = state.daily.tasks || E.rollDailyTasks(key);
    if (!state.daily.weather || !state.daily.season) {
      const climate = E.rollDailyClimate(key);
      state.daily.weather = state.daily.weather || climate.weather;
      state.daily.season = state.daily.season || climate.season;
    }
    if (!state.daily.batch) {
      state.daily.batch = { active: false, total: 0, served: 0, left: 0, done: false };
    }
    if (!Array.isArray(state.processQueue)) state.processQueue = [];
    const bb = state.daily.batch;
    if (!bb.dishCounts) bb.dishCounts = {};
    if (!Number.isFinite(bb.earned)) bb.earned = 0;
    if (!Number.isFinite(bb.penaltyYuan)) bb.penaltyYuan = 0;
    if (!Number.isFinite(bb.penaltyRep)) bb.penaltyRep = 0;
    state.upgrades = state.upgrades || { field: { level: 0, busyUntil: 0 }, ranch: { level: 0, busyUntil: 0 }, pond: { level: 0, busyUntil: 0 }, inn: { level: 0, busyUntil: 0 } };
    state.builds = state.builds || [];
    state.queue = state.queue || [];
    state.quality = state.quality || {};
    state.mutant = state.mutant || {};
  };

  E.levels = function (state) {
    const xpMap = { farm: 'farmXp', ranch: 'ranchXp', pond: 'pondXp' };
    const out = {};
    ['farm', 'ranch', 'pond'].forEach(function (key) {
      const arr = D.LEVELS[key];
      const xp = state[xpMap[key]];
      const level = D.getLevel(xp, arr);
      const floor = arr[Math.min(level - 1, arr.length - 1)];
      const next = arr[level] || null;
      out[key] = {
        level: level,
        xp: xp,
        floor: floor,
        next: next,
        progress: next ? Math.min(1, Math.max(0, (xp - floor) / (next - floor))) : 1
      };
    });
    out.inn = D.getRating(state.innRep);
    return out;
  };

  E.hydrate = function (raw, now) {
    if (!raw || raw.version !== 1 || !Array.isArray(raw.plots) || !Array.isArray(raw.pens) || !Array.isArray(raw.ponds)) {
      return E.createInitialState(now);
    }
    const state = raw;
    E.ensureDaily(state, now);

    state.plots.forEach(function (p) {
      E.settlePlotIssueState(p, now, null, 0);
    });

    state.pens.forEach(function (p) {
      if (p.state === 'producing' && now >= p.readyAt) p.state = 'ready';
    });

    state.ponds.forEach(function (p) {
      if (p.state === 'growing' && now >= p.readyAt) p.state = 'ready';
    });
    E.feedBatch(state, now);
    if (E.tickProcessQueue) E.tickProcessQueue(state, now, null);

    // 保留营业批次进度；空档时不再自动开张（需点「开始营业」）。
    if (!Array.isArray(state.orders)) state.orders = [];
    state.lastSeen = now;
    state.version = 1;
    return state;
  };

  // 消极怠工惩罚：按流失比例扣除本轮已赚收益，并按比例降低客栈等级进度（允许为负）。
  E.settleBatchPenalty = function (state, b) {
    if (!b || b.settled) return;
    b.settled = true;
    b.penaltyYuan = 0;
    b.penaltyRep = 0;
    const left = Number(b.left) || 0;
    const total = Math.max(1, Number(b.total) || 1);
    if (left <= 0) return;
    const ratio = Math.min(1, left / total);
    const earned = Math.max(0, Number(b.earned) || 0);
    // 1) 扣收益：按流失比例扣回本轮营业收入（最低扣 0 元，不让余额为负）
    const yuanPenalty = Math.round(earned * ratio * 0.5 + left * 5);
    state.yuan = Math.max(0, (Number(state.yuan) || 0) - yuanPenalty);
    b.penaltyYuan = yuanPenalty;
    // 2) 降客栈等级进度：按当前等级区间宽度 × 流失比例扣减，可跌成负数
    const rating = D.getRating(state.innRep);
    const cur = D.RATINGS[rating.index] || D.RATINGS[0];
    const nxt = D.RATINGS[rating.index + 1];
    const span = nxt ? (nxt.need - cur.need) : 200;
    const repPenalty = Math.round(span * ratio) + left * 4;
    state.innRep = (Number(state.innRep) || 0) - repPenalty;
    b.penaltyRep = repPenalty;
  };

  E.tick = function (state, now) {
    let changed = false;
    const events = [];

    state.plots.forEach(function (p, index) {
      if (!p.crop) return;
      const wasNotify = p.notifyReady === true;
      if (E.settlePlotIssueState(p, now, events, index)) changed = true;
      if (!p.issue && !wasNotify && p.notifyReady === true) {
        events.push({ type: 'ready', text: D.productName(p.crop) + '成熟了' });
      }
    });

    state.pens.forEach(function (p, index) {
      if (p.animalId && p.state === 'producing' && now >= p.readyAt) {
        p.state = 'ready';
        changed = true;
        events.push({ type: 'ranch', text: '第 ' + (index + 1) + ' 栏的' + D.byId(D.ANIMALS, p.animalId).tag + '可以收取了' });
      }
    });

    state.ponds.forEach(function (p, index) {
      if (p.speciesId && p.state === 'growing' && now >= p.readyAt) {
        p.state = 'ready';
        changed = true;
        events.push({ type: 'pond', text: '第 ' + (index + 1) + ' 号塘的' + D.byId(D.SPECIES, p.speciesId).name + '可以起网了' });
      }
    });

    // 施工/升级计时
    if (!Array.isArray(state.builds)) state.builds = [];
    if (!state.upgrades) state.upgrades = {};
    for (let i = state.builds.length - 1; i >= 0; i--) {
      if (now >= state.builds[i].doneAt) {
        const b = state.builds.splice(i, 1)[0];
        if (b.kind === 'plot') {
          const p = E.emptyPlot();
          p.visitors = [];
          p.blessingLayers = [];
          p.blessingPct = 0;
          state.plots.push(p);
        } else if (b.kind === 'pen') state.pens.push(E.emptyPen(state.pens.length + 1));
        else if (b.kind === 'pond') state.ponds.push(E.emptyPond(state.ponds.length + 1));
        changed = true;
        const names = { plot: '田地', pen: '畜栏', pond: '鱼塘' };
        events.push({ type: 'build', text: (names[b.kind] || b.kind) + '扩建完成' });
      }
    }
    ['field', 'ranch', 'pond', 'inn'].forEach(function (kind) {
      const up = state.upgrades[kind] || (state.upgrades[kind] = { level: 0, busyUntil: 0 });
      if (Number.isFinite(up.busyUntil) && up.busyUntil > 0 && now >= up.busyUntil) {
        up.level += 1;
        up.busyUntil = 0;
        changed = true;
        events.push({ type: 'upgrade', text: (kind === 'inn' ? '客栈' : kind === 'field' ? '田地' : kind === 'ranch' ? '畜栏' : '鱼塘') + '升级完成' });
      } else if (!Number.isFinite(up.busyUntil)) {
        // 异常兜底：非有限数值的计时器直接清零，避免卡死或 NaN。
        up.busyUntil = 0;
        changed = true;
      }
    });

    if (E.feedBatch(state, now)) changed = true;
    if (E.tickProcessQueue && E.tickProcessQueue(state, now, events)) changed = true;
    if (E.ensureMerchant) {
      const wasActive = !!(state.merchant && state.merchant.active);
      if (E.ensureMerchant(state, now)) changed = true;
      const nowActive = !!(state.merchant && state.merchant.active);
      if (!wasActive && nowActive) events.push({ type: 'merchant', text: '游商到访：正在高价收购原料，打开仓库看看报价吧' });
      else if (wasActive && !nowActive) events.push({ type: 'merchant', text: '游商已离开，等下次到访再卖原料吧' });
    }

    state.orders.forEach(function (order, slot) {
      if (!order) return;
      if (order.phase === 'waiting' && now >= order.patienceEnd) {
        order.phase = 'leaving';
        order.nextAt = now + C.nextGuestMs;
        const b = state.daily.batch;
        if (b && b.active) b.left += 1;
        changed = true;
        events.push({ type: 'guest', text: '一位客人等不及，先走了' });
      } else if (order.phase === 'eating' && now >= order.eatEnd) {
        order.phase = 'leaving';
        order.nextAt = now + C.nextGuestMs;
        changed = true;
        events.push({ type: 'guest', text: '客人吃完了，准备离开' });
      } else if (order.phase === 'leaving' && now >= order.nextAt) {
        // 营业批次：队伍排完就散场，不再自动刷新。
        E.fillSlot(state, slot, now);
        changed = true;
        const b = state.daily.batch;
        if (b && b.active) {
          const anyGuest = state.orders.some(function (o) { return !!o; });
          const anyWaiting = state.orders.some(function (o) { return o && o.phase !== 'leaving'; });
          if (!anyGuest && !anyWaiting && (!state.queue || !state.queue.length)) {
            b.active = false;
            b.done = true;
            const lossBefore = Number(b.penaltyYuan || 0) + Number(b.penaltyRep || 0);
            E.settleBatchPenalty(state, b);
            if (b.penaltyYuan > 0 || b.penaltyRep > 0) changed = true;
            E.progressTask(state, 'batch', 1);
            const lossNow = Number(b.penaltyYuan || 0) + Number(b.penaltyRep || 0);
            let tail = '';
            if (lossNow > lossBefore || b.penaltyYuan || b.penaltyRep) {
              tail = (b.penaltyYuan ? '（流失客人扣收益 -' + b.penaltyYuan : '（') + (b.penaltyRep ? (b.penaltyYuan ? '、' : '') + '客栈等级进度 -' + b.penaltyRep : '') + '）';
            }
            events.push({ type: 'batch', text: '本轮营业接待完毕，可以再次开始营业' + tail });
          }
        }
      }
    });

    state.lastSeen = now;
    return { changed: changed, events: events };
  };

  window.YYZ_ENGINE = E;
})();
