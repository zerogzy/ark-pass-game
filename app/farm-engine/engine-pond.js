/*
 * 鱼塘：投苗 → 生长/撒食/增氧 → 起网。
 * 水质低于 60 会减产；水质高于 90 时鳞肉多收一份。
 * v41：鱼获同样按品质入仓、变异独立乘区；天气/季节与鱼塘升级影响产量。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const C = D.CONFIG;
  const E = window.YYZ_ENGINE;

  function getPond(state, index) {
    return state.ponds[index] || null;
  }

  function pondLevel(state) {
    return E.levels(state).pond.level;
  }

  E.stockPond = function (state, index, speciesId, now) {
    const pond = getPond(state, index);
    const species = D.byId(D.SPECIES, speciesId);
    if (!pond) return { ok: false, message: '没有这口塘' };
    if (pond.speciesId) return { ok: false, message: '这口塘还有鱼' };
    if (!species) return { ok: false, message: '没有选中鱼苗' };
    if (pondLevel(state) < species.level) return { ok: false, message: '鱼塘 Lv.' + species.level + ' 才能养' + species.name };
    if (state.yuan < species.fryCost) return { ok: false, message: '缘元不够买鱼苗' };
    state.yuan -= species.fryCost;
    state.ponds[index] = {
      id: pond.id,
      speciesId: speciesId,
      state: 'growing',
      readyAt: now + species.growMs,
      stockedAt: now,
      quality: 90,
      fed: false,
      lastWaterAt: now
    };
    return { ok: true, message: '投下' + species.name + '鱼苗，-' + species.fryCost + ' 缘元' };
  };

  E.feedPond = function (state, index, now) {
    const pond = getPond(state, index);
    if (!pond || !pond.speciesId) return { ok: false, message: '这口塘还没有鱼' };
    if (pond.state !== 'growing') return { ok: false, message: '现在不需要撒食' };
    if (pond.fed) return { ok: false, message: '这一轮已经撒过食了' };
    if (state.yuan < C.feedPondCost) return { ok: false, message: '缘元不够买鱼食' };
    state.yuan -= C.feedPondCost;
    const remain = Math.max(0, pond.readyAt - now);
    pond.readyAt = now + Math.round(remain * 0.72);
    pond.fed = true;
    pond.quality = Math.min(100, (pond.quality || 80) + 12); // 撒食顺带维护水质，简化合并页操作
    E.progressTask(state, 'feedpond', 1);
    return { ok: true, message: '撒食完成，这一轮生长加快约 28%' };
  };

  E.oxygenatePond = function (state, index) {
    const pond = getPond(state, index);
    if (!pond) return { ok: false, message: '没有这口塘' };
    if (pond.quality >= 96) return { ok: false, message: '这口塘的水质已经很好了' };
    if (state.yuan < C.oxygenCost) return { ok: false, message: '缘元不够增氧' };
    state.yuan -= C.oxygenCost;
    pond.quality = Math.min(100, pond.quality + 25);
    E.progressTask(state, 'feedpond', 1);
    return { ok: true, message: '增氧完成，水质回到 ' + pond.quality + '%' };
  };

  function harvestPond(state, index, now) {
    const pond = getPond(state, index);
    if (!pond || !pond.speciesId || pond.state !== 'ready') return null;
    const species = D.byId(D.SPECIES, pond.speciesId);
    const up = E.upgradeBonus(state, 'pond');
    const climate = E.climate(state);
    const parts = [];
    let mutantTotal = 0;
    Object.keys(species.yield).forEach(function (id) {
      let count = Math.round(species.yield[id] * (100 + up.yieldPct + climate.cropPct) / 100);
      if (id === 'scale') {
        if (pond.quality < 60) count = Math.max(1, count - 1);
        if (pond.quality >= 90) count += 1;
      }
      if (count < 1) count = 1;
      const got = E.addGain(state, id, count, up.rarePct + climate.rarePct);
      mutantTotal += got.mutant;
      let text = D.productName(id) + '×' + got.total;
      const tags = [];
      if (got.fine) tags.push('精良×' + got.fine);
      if (got.premium) tags.push('优质×' + got.premium);
      if (tags.length) text += '(' + tags.join('、') + ')';
      if (got.mutant) text += '(变异+' + got.mutant + ')';
      parts.push(text);
    });
    state.pondXp += species.xp;
    E.progressTask(state, 'pond', 1);
    state.ponds[index] = E.emptyPond(pond.id);
    return { parts: parts, index: index, mutant: mutantTotal };
  }

  E.harvestPond = function (state, index, now) {
    const pond = getPond(state, index);
    if (!pond || !pond.speciesId) return { ok: false, message: '这口塘还没有鱼' };
    if (pond.state !== 'ready') return { ok: false, message: '鱼群还没长成，再等等' };
    const result = harvestPond(state, index, now);
    return { ok: true, message: '起网：' + result.parts.join('、') };
  };

  E.harvestAllPonds = function (state, now) {
    const all = [];
    state.ponds.forEach(function (pond, index) {
      if (pond.speciesId && pond.state === 'ready') {
        const result = harvestPond(state, index, now);
        if (result) all.push(result.parts.join('、'));
      }
    });
    if (!all.length) return { ok: false, message: '还没有可以起网的鱼塘' };
    return { ok: true, message: '起网：' + all.join(' / ') };
  };

  // ── 合并养殖页：一键照料 / 一键收获全部（畜栏 + 鱼塘一起处理） ──
  E.livestockCareAll = function (state, now) {
    let penFed = 0, penClean = 0, pondFed = 0;
    state.pens.forEach(function (pen, i) {
      if (pen.animalId && pen.state === 'hungry' && E.feedPen(state, i, now).ok) penFed += 1;
      if (pen.animalId && (pen.clean || 0) < 70 && E.cleanPen(state, i).ok) penClean += 1;
    });
    state.ponds.forEach(function (pond, i) {
      if (pond.speciesId && pond.state === 'growing' && !pond.fed && E.feedPond(state, i, now).ok) pondFed += 1;
    });
    const total = penFed + penClean + pondFed;
    if (!total) return { ok: false, message: '现在没有需要照料/投喂的养殖槽' };
    return { ok: true, message: '照料完成：喂食 ' + penFed + ' 栏、清洁 ' + penClean + ' 栏、喂鱼 ' + pondFed + ' 塘' };
  };

  E.livestockHarvestAll = function (state, now) {
    const penNames = [];
    state.pens.forEach(function (pen, i) {
      if (pen.animalId && pen.state === 'ready') {
        const r = E.collectPen(state, i);
        if (r && r.ok) penNames.push(r.message);
      }
    });
    let pondCount = 0;
    state.ponds.forEach(function (pond, i) {
      if (pond.speciesId && pond.state === 'ready') {
        const r = E.harvestPond(state, i, now);
        if (r && r.ok) pondCount += 1;
      }
    });
    const total = penNames.length + pondCount;
    if (!total) return { ok: false, message: '现在还没有可收获的畜产或水产' };
    return { ok: true, message: '一键收获完成：收畜栏 ' + penNames.length + ' 份、起网 ' + pondCount + ' 塘' };
  };

  window.YYZ_ENGINE = E;
})();
