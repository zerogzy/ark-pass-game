/*
 * 农场：QQ 农场式种植循环（选种 → 等待/照料 → 收获 → 加工 → 扩建/升级）。
 * v41：收获按普通/精良/优质入仓，变异独立乘区额外产出；扩建与升级都要等级+金钱+时间。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const C = D.CONFIG;
  const E = window.YYZ_ENGINE;

  function farmLevel(state) {
    return E.levels(state).farm.level;
  }

  function scheduleIssue(p, crop, now) {
    if (Math.random() < C.issueChance) {
      const kinds = ['杂草', '害虫', '缺水'];
      const at = Math.round(crop.growMs * (0.35 + Math.random() * 0.4));
      const atMs = now + at;
      // 只排期严格早于成熟时刻的问题，避免成熟后触发导致卡在 0 秒
      if (atMs >= p.readyAt - 1000) return;
      p.pending = kinds[Math.floor(Math.random() * kinds.length)];
      p.issueAt = atMs;
    }
  }

  E.plant = function (state, index, seedId, now) {
    const plot = state.plots[index];
    const crop = D.byId(D.CROPS, seedId);
    if (!plot || plot.crop) return { ok: false, message: '这块地已经种上了' };
    if (!crop) return { ok: false, message: '没有选中种子' };
    if (farmLevel(state) < crop.level) return { ok: false, message: '农场 Lv.' + crop.level + ' 才能种' + D.productName(seedId) };
    if (state.yuan < crop.cost) return { ok: false, message: '缘元不够买种子' };

    state.yuan -= crop.cost;
    state.farmXp += 2;
    const p = E.emptyPlot();
    p.crop = seedId;
    p.plantedAt = now;
    p.readyAt = now + crop.growMs;
    scheduleIssue(p, crop, now);
    state.plots[index] = p;
    E.progressTask(state, 'plant', 1);
    return { ok: true, message: '种下' + D.productName(seedId) + '，-' + crop.cost + ' 缘元' };
  };

  function finishIssue(state, p, now) {
    // 以“停止时刻还剩多久”为准恢复生长，避免离线/卡死时段被错误叠加
    const frozen = p.stoppedAt > 0 ? Math.max(0, p.readyAt - p.stoppedAt) : Math.max(0, p.readyAt - now);
    p.readyAt = now + frozen;
    p.stoppedAt = 0;
    p.issue = null;
    p.pending = null;
    p.issueAt = 0;
    p.notifyReady = now >= p.readyAt;
    state.farmXp += 2;
    state.yuan += 1;
    E.progressTask(state, 'care', 1);
  }

  E.fixPlot = function (state, index, now) {
    const p = state.plots[index];
    if (!p || !p.issue) return { ok: false, message: '这块地不需要照料' };
    const what = p.issue;
    finishIssue(state, p, now);
    return { ok: true, message: what + '处理好了，+2 农场经验，+1 缘元' };
  };

  // 每茬只能施一次，剩余时间减半、这一茬不再出状况。不能立刻成熟，否则不等时间就能反复刷钱。
  E.fertilize = function (state, index, now) {
    const p = state.plots[index];
    if (!p || !p.crop) return { ok: false, message: '这块地还没有作物' };
    if (p.issue) return { ok: false, message: '先处理' + p.issue + '，再施肥' };
    if (now >= p.readyAt) return { ok: false, message: '已经成熟了，直接收获即可' };
    if (p.fertilized) return { ok: false, message: '这一茬已经施过肥了' };
    if (state.yuan < C.fertilizerCost) return { ok: false, message: '缘元不够施肥' };
    state.yuan -= C.fertilizerCost;
    p.readyAt = now + Math.round((p.readyAt - now) / 2);
    p.fertilized = true;
    p.pending = null;
    p.issueAt = 0;
    p.stoppedAt = 0;
    E.progressTask(state, 'fertilize', 1);
    return { ok: true, message: '施肥完成，' + D.productName(p.crop) + '剩余时间减半' };
  };

  function harvestPlot(state, index, now) {
    const p = state.plots[index];
    if (!p || !p.crop) return null;
    if (p.issue) return null;
    if (now < p.readyAt) return null;
    const crop = D.byId(D.CROPS, p.crop);
    const up = E.upgradeBonus(state, 'field');
    const climate = E.climate(state);
    // 天气/季节与田地升级都作用在产量上，全部取整。
    let gain = Math.round(crop.yield * (100 + up.yieldPct + climate.cropPct) / 100);
    if (gain < 1) gain = 1;
    const got = E.addGain(state, p.crop, gain, up.rarePct + climate.rarePct);
    state.farmXp += crop.xp;
    E.progressTask(state, 'harvest', 1);
    const name = D.productName(p.crop);
    state.plots[index] = E.emptyPlot();
    return { name: name, gain: got.total, fine: got.fine, premium: got.premium, mutant: got.mutant };
  }

  function gainText(r) {
    const parts = ['收获 ' + r.name + ' ×' + r.gain];
    const tags = [];
    if (r.fine) tags.push('精良×' + r.fine);
    if (r.premium) tags.push('优质×' + r.premium);
    if (tags.length) parts.push('（' + tags.join('、') + '）');
    if (r.mutant) parts.push('，额外收获变异' + r.name + ' ×' + r.mutant);
    return parts.join('');
  }

  E.harvest = function (state, index, now) {
    const p = state.plots[index];
    if (!p || !p.crop) return { ok: false, message: '这块地还没有作物' };
    if (p.issue) return { ok: false, message: '先处理' + p.issue + '才能收获' };
    if (now < p.readyAt) return { ok: false, message: '还没成熟，再等等' };
    const result = harvestPlot(state, index, now);
    return {
      ok: true,
      message: gainText(result),
      gain: result.gain,
      fine: result.fine,
      premium: result.premium,
      mutant: result.mutant,
      mutated: result.mutant > 0,
    };
  };

  E.careAll = function (state, now) {
    let count = 0;
    state.plots.forEach(function (p) {
      if (p.crop && p.issue) {
        finishIssue(state, p, now);
        count += 1;
      }
    });
    if (!count) return { ok: false, message: '没有需要照料的地块' };
    return { ok: true, message: '照料了 ' + count + ' 块地' };
  };

  E.harvestAll = function (state, now) {
    const names = [];
    state.plots.forEach(function (p, index) {
      if (!p.crop || p.issue || now < p.readyAt) return;
      const result = harvestPlot(state, index, now);
      if (result) names.push(result.name + '×' + result.gain + (result.mutant ? '(变异+' + result.mutant + ')' : ''));
    });
    if (!names.length) return { ok: false, message: '还没有可收的作物' };
    return { ok: true, message: '收获：' + names.join('、') };
  };

  // ── 加工台：批量定时生产 + 高级材料优先 + 特殊品质标签必传 ──
  E.processQueueList = function (state) {
    if (!Array.isArray(state.processQueue)) state.processQueue = [];
    return state.processQueue;
  };

  function rescheduleEstimates(state) {
    const q = E.processQueueList(state);
    for (let i = 1; i < q.length; i++) {
      q[i].startAt = q[i - 1].doneAt;
      q[i].doneAt = q[i].startAt + q[i].timeMs;
    }
  }

  // 排产一个批量加工任务：优先消耗带高级品质标签的原料单位，并按投入标签 1:1 传递到半成品。
  E.processItem = function (state, productId, count, now) {
    now = Number(now) || Date.now();
    const product = E.product(productId);
    if (!product || !product.processTo) return { ok: false, message: '这件东西不需要加工' };
    const qList = E.processQueueList(state);
    const maxJobs = (D.PROCESSING && D.PROCESSING.maxJobs) || 12;
    if (qList.length >= maxJobs) return { ok: false, message: '加工台排队已满（最多 ' + maxJobs + ' 单），等前面批次完成再排' };
    const have = state.inventory[productId] || 0;
    const amount = Math.min(have, E.toCount(count));
    if (amount <= 0) return { ok: false, message: '仓库里没有这件原料' };

    state.inventory[productId] = have - amount;
    state.quality = state.quality || {};
    const q = state.quality[productId] || { fine: 0, premium: 0 };
    // 加工优先消耗高级（优质 > 精良）标签单位
    const takeP = Math.min(Math.max(0, q.premium || 0), amount);
    const takeF = Math.min(Math.max(0, q.fine || 0), amount - takeP);
    q.premium = Math.max(0, (q.premium || 0) - takeP);
    q.fine = Math.max(0, (q.fine || 0) - takeF);
    state.quality[productId] = q;

    const unitTimeMs = (D.PROCESSING && D.PROCESSING.unitTimeMs) || 4000;
    const timeMs = Math.min(1800000, Math.max(1000, Math.round(amount * unitTimeMs)));
    const prio = Math.round(((takeP * 2 + takeF) / Math.max(1, amount)) * 100) / 100;
    const job = {
      id: (state.processSeq = (Number(state.processSeq) || 0) + 1),
      productId: productId,
      outId: product.processTo,
      count: amount,
      fine: takeF,
      premium: takeP,
      prio: prio,
      timeMs: timeMs,
      startAt: now,
      doneAt: now + timeMs
    };

    if (!qList.length) {
      qList.push(job);
    } else {
      // 正在生产的第一单不打断；其后排队单按高级优先（prio 降序）插入
      let insertAt = qList.length;
      for (let i = 1; i < qList.length; i++) {
        const o = qList[i];
        const op = Number(o.prio) || 0;
        if (prio > op || (prio === op && job.id < (o.id || 0))) { insertAt = i; break; }
      }
      qList.splice(insertAt, 0, job);
      rescheduleEstimates(state);
    }

    const tagNote = (takeP || takeF) ? '，带高级标签优先（优质×' + takeP + '、精良×' + takeF + '）' : '';
    return { ok: true, queued: true, jobId: job.id, message: '已排入加工台：' + product.name + '×' + amount + '（需 ' + Math.ceil(timeMs / 1000) + ' 秒' + tagNote + '）' };
  };

  // 一键排产：全部可加工原料入队，队列按高级标签比例优先加工。
  E.processAllQueued = function (state, now) {
    now = Number(now) || Date.now();
    const ids = Object.keys(D.PRODUCTS).filter(function (id) {
      const p = D.PRODUCTS[id];
      return p && p.processTo && (state.inventory[id] || 0) > 0;
    });
    // 先算各原料的高级占比，高占比的先入队（更整齐），内部排序还会保证高级优先
    const rank = function (id) {
      const q = (state.quality && state.quality[id]) || { fine: 0, premium: 0 };
      const tot = state.inventory[id] || 1;
      return ((q.premium || 0) * 2 + (q.fine || 0)) / tot;
    };
    ids.sort(function (a, b) { return rank(b) - rank(a); });
    let okN = 0;
    for (let i = 0; i < ids.length; i++) {
      const r = E.processItem(state, ids[i], state.inventory[ids[i]], now);
      if (r.ok) okN += 1;
    }
    if (!okN) return { ok: false, message: '没有可排产的原料，或加工台队列已满' };
    return { ok: true, message: '已按高级优先排入 ' + okN + ' 批原料，加工台开始批量生产' };
  };

  // 推进批量生产线：按 doneAt 链式完成（离线时间也能连续结算），产出标签 1:1 随单入库。
  E.tickProcessQueue = function (state, now, events) {
    const q = E.processQueueList(state);
    let changed = false;
    while (q.length && now >= q[0].doneAt) {
      const job = q[0];
      E.addItem(state, job.outId, job.count);
      state.quality = state.quality || {};
      const tq = state.quality[job.outId] || { fine: 0, premium: 0 };
      tq.premium = (tq.premium || 0) + (job.premium || 0);
      tq.fine = (tq.fine || 0) + (job.fine || 0);
      state.quality[job.outId] = tq;
      E.progressTask(state, 'process', job.count);
      const finAt = job.doneAt;
      q.shift();
      if (q.length) {
        q[0].startAt = finAt;
        q[0].doneAt = finAt + q[0].timeMs;
      }
      if (events) {
        const tagTxt = (job.premium || job.fine) ? '（优质×' + (job.premium || 0) + '、精良×' + (job.fine || 0) + '）' : '';
        events.push({ type: 'process', text: '加工完成：' + D.PRODUCTS[job.outId].name + '×' + job.count + tagTxt + ' 已入库' });
      }
      changed = true;
    }
    return changed;
  };

  E.clearPlot = function (state, index) {
    var plot = state.plots[index];
    if (!plot) return { ok: false, message: '没有这块地' };
    if (!plot.crop) return { ok: false, message: '这块地本来就是空的' };
    plot.crop = null;
    plot.plantedAt = 0;
    plot.readyAt = 0;
    plot.issue = null;
    plot.pending = null;
    plot.issueAt = 0;
    plot.stoppedAt = 0;
    plot.notifyReady = false;
    plot.fertilized = false;
    plot.visitors = [];
    plot.blessingLayers = [];
    plot.blessingPct = 0;
    return { ok: true, message: '已清理这块地（不返还种子和资金）' };
  };

  E.clearPen = function (state, index) {
    var pen = state.pens[index];
    if (!pen) return { ok: false, message: '没有这一栏' };
    if (!pen.animalId) return { ok: false, message: '这一栏本来就是空的' };
    pen.animalId = null;
    pen.state = 'empty';
    pen.readyAt = 0;
    pen.clean = 100;
    return { ok: true, message: '已清空这一栏（不返还幼崽资金）' };
  };

  E.clearPond = function (state, index) {
    var pond = state.ponds[index];
    if (!pond) return { ok: false, message: '没有这口塘' };
    if (!pond.speciesId) return { ok: false, message: '这口塘本来就是空的' };
    pond.speciesId = null;
    pond.state = 'empty';
    pond.readyAt = 0;
    pond.stockedAt = 0;
    pond.quality = 90;
    pond.fed = false;
    pond.lastWaterAt = 0;
    return { ok: true, message: '已清空这口塘（不返还鱼苗资金）' };
  };

  // 扩建：等级 + 金钱 + 时间解锁。
  function startBuild(state, kind, index, now) {
    const conf = D.EXPAND[kind];
    const cost = conf.prices[index];
    const needLevel = conf.needLevels[index];
    const levelKey = kind === 'plot' ? 'farm' : kind === 'pen' ? 'ranch' : 'pond';
    const level = E.levels(state)[levelKey].level;
    if (level < needLevel) return { ok: false, message: '需要' + (kind === 'plot' ? '农场' : kind === 'pen' ? '牧场' : '鱼塘') + ' Lv.' + needLevel + ' 才能扩建' };
    if (state.yuan < cost) return { ok: false, message: '扩建需要 ' + cost + ' 缘元' };
    state.yuan -= cost;
    state.builds.push({ kind: kind, doneAt: now + conf.buildMs });
    return { ok: true, message: '开工扩建' + (kind === 'plot' ? '田地' : kind === 'pen' ? '畜栏' : '鱼塘') + '，' + Math.round(conf.buildMs / 1000) + ' 秒后完工（-' + cost + ' 缘元）' };
  }

  E.expand = function (state, kind, now) {
    kind = kind || 'plot';
    if (kind !== 'plot' && kind !== 'pen' && kind !== 'pond') return { ok: false, message: '没有这项扩建' };
    const limits = { plot: C.maxPlots, pen: C.maxPens, pond: C.maxPonds };
    const owned = { plot: state.plots.length, pen: state.pens.length, pond: state.ponds.length };
    const pending = state.builds.filter(function (b) { return b.kind === kind; }).length;
    const nextIndex = owned[kind] + pending - (kind === 'plot' ? C.initialPlots : kind === 'pen' ? C.penCount : C.pondCount);
    if (owned[kind] + pending >= limits[kind]) return { ok: false, message: '已经扩建到头了' };
    return startBuild(state, kind, Math.max(0, nextIndex), now);
  };

  // 升级：等级（或客栈评级）+ 金钱 + 时间，提升产量、稀有产出概率或客栈经营能力。
  E.startUpgrade = function (state, kind, now) {
    const baseNow = Number(now) || Date.now();
    const key = kind === 'field' ? 'farm' : kind === 'ranch' ? 'ranch' : kind === 'pond' ? 'pond' : kind === 'inn' ? 'inn' : null;
    if (!key || !state.upgrades || !state.upgrades[kind]) return { ok: false, message: '没有这项升级' };
    const up = state.upgrades[kind];
    if (up.busyUntil > 0) return { ok: false, message: '这项升级还在施工中' };
    const def = E.upgradeDef(kind, up.level + 1);
    if (!def) return { ok: false, message: '已经升到最高级了' };
    if (kind === 'inn') {
      const idx = D.getRating(state.innRep).index;
      if (idx < def.needRating) {
        const needR = D.RATINGS[def.needRating];
        return { ok: false, message: '需要客栈评级达到「' + (needR ? needR.name : '更高一档') + '」' };
      }
    } else {
      const level = E.levels(state)[key].level;
      if (level < (def.needLevel || 0)) return { ok: false, message: '需要' + (kind === 'field' ? '农场' : kind === 'ranch' ? '牧场' : '鱼塘') + ' Lv.' + def.needLevel + ' 才能升级' };
    }
    if (state.yuan < def.cost) return { ok: false, message: '升级需要 ' + def.cost + ' 缘元' };
    state.yuan -= def.cost;
    const timeMs = Math.max(0, Number(def.timeMs) || 0);
    if (timeMs <= 0) {
      up.level += 1;
      up.busyUntil = 0;
      return { ok: true, message: '升级完成（-' + def.cost + ' 缘元）' };
    }
    up.busyUntil = baseNow + timeMs;
    return { ok: true, message: '开工升级，' + Math.round(timeMs / 1000) + ' 秒后完工（-' + def.cost + ' 缘元）' };
  };

  window.YYZ_ENGINE = E;
})();
