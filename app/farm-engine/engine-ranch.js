/*
 * 牧场：入栏 → 喂玉米 → 等待出产 → 收取；洁净度会影响收取数量。
 * v41：畜产同样按品质入仓、变异独立乘区；天气/季节与牧场升级影响产量。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;

  function getPen(state, index) {
    return state.pens[index] || null;
  }

  function collectPen(state, index) {
    const pen = getPen(state, index);
    if (!pen || !pen.animalId || pen.state !== 'ready') return null;
    const animal = D.byId(D.ANIMALS, pen.animalId);
    const up = E.upgradeBonus(state, 'ranch');
    const climate = E.climate(state);
    let gain = Math.round(animal.yield * (100 + up.yieldPct + climate.animalPct) / 100);
    let dirty = false;
    if (pen.clean < 60) {
      gain = Math.max(1, gain - 1);
      dirty = true;
    }
    if (gain < 1) gain = 1;
    const got = E.addGain(state, animal.product, gain, up.rarePct + climate.rarePct);
    state.ranchXp += animal.xp;
    E.progressTask(state, 'ranch', 1);
    pen.state = 'hungry';
    pen.readyAt = 0;
    pen.clean = Math.max(0, pen.clean - 8);
    return { name: D.productName(animal.product), gain: got.total, fine: got.fine, premium: got.premium, mutant: got.mutant, dirty: dirty };
  }

  function gainText(r) {
    let text = '收取 ' + r.name + ' ×' + r.gain;
    const tags = [];
    if (r.fine) tags.push('精良×' + r.fine);
    if (r.premium) tags.push('优质×' + r.premium);
    if (tags.length) text += '（' + tags.join('、') + '）';
    if (r.mutant) text += '，额外收获变异' + r.name + ' ×' + r.mutant;
    if (r.dirty) text += '（栏舍略脏，少收了 1 份）';
    return text;
  }

  E.feedPen = function (state, index, now) {
    const pen = getPen(state, index);
    if (!pen || !pen.animalId) return { ok: false, message: '这一栏还空着' };
    if (pen.state !== 'hungry') return { ok: false, message: '这一栏现在不需要喂食' };
    const animal = D.byId(D.ANIMALS, pen.animalId);
    const need = animal.feed;
    const cornTotal = state.inventory.corn || 0;
    if (cornTotal < need) return { ok: false, message: '玉米不足，先去农场收获玉米' };
    // 喂养优先消耗低级（普通无标签）玉米，其次精良、最后优质，避免浪费高级原料；同步扣品质标签保持守恒
    state.quality = state.quality || {};
    const q = state.quality.corn || { fine: 0, premium: 0 };
    const plainAvail = Math.max(0, cornTotal - (q.fine || 0) - (q.premium || 0));
    const takePlain = Math.min(plainAvail, need);
    let rem = need - takePlain;
    const takeF = Math.min(Math.max(0, q.fine || 0), rem);
    rem -= takeF;
    const takeP = Math.min(Math.max(0, q.premium || 0), rem);
    q.fine = Math.max(0, (q.fine || 0) - takeF);
    q.premium = Math.max(0, (q.premium || 0) - takeP);
    state.quality.corn = q;
    state.inventory.corn = cornTotal - need;
    pen.state = 'producing';
    pen.readyAt = now + animal.cycleMs;
    pen.clean = Math.min(100, (pen.clean || 100) + 25); // 喂养顺带照料栏舍，简化操作
    E.progressTask(state, 'feed', 1);
    const tagMsg = (takeF || takeP) ? (takeF ? '（普通不够，动用精良×' + takeF + '）' : '') : '（优先用普通玉米）';
    return { ok: true, message: '喂下玉米×' + need + tagMsg + '，' + animal.tag + '开始产出' };
  };

  E.collectPen = function (state, index) {
    const pen = getPen(state, index);
    if (!pen || !pen.animalId) return { ok: false, message: '这一栏还空着' };
    if (pen.state !== 'ready') return { ok: false, message: '还没有产出可以收取' };
    const result = collectPen(state, index);
    return { ok: true, message: gainText(result) };
  };

  E.cleanPen = function (state, index) {
    const pen = getPen(state, index);
    if (!pen) return { ok: false, message: '没有这一栏' };
    if (pen.clean >= 100) return { ok: false, message: '这一栏已经很干净了' };
    pen.clean = 100;
    E.progressTask(state, 'clean', 1);
    return { ok: true, message: '清扫完成，洁净度恢复 100%' };
  };

  E.collectAllPens = function (state) {
    const names = [];
    state.pens.forEach(function (pen, index) {
      if (pen.animalId && pen.state === 'ready') {
        const result = collectPen(state, index);
        if (result) names.push(result.name + '×' + result.gain + (result.mutant ? '(变异+' + result.mutant + ')' : ''));
      }
    });
    if (!names.length) return { ok: false, message: '还没有可收取的畜产' };
    return { ok: true, message: '收取：' + names.join('、') };
  };

  E.cleanAllPens = function (state) {
    let count = 0;
    state.pens.forEach(function (pen) {
      if (pen.clean < 100) {
        pen.clean = 100;
        count += 1;
      }
    });
    if (!count) return { ok: false, message: '所有栏舍都很干净' };
    E.progressTask(state, 'clean', count);
    return { ok: true, message: '清扫了 ' + count + ' 个栏舍' };
  };

  E.buyAnimal = function (state, animalId) {
    const animal = D.byId(D.ANIMALS, animalId);
    if (!animal) return { ok: false, message: '没有这种幼崽' };
    const level = E.levels(state).ranch.level;
    if (level < animal.level) return { ok: false, message: '牧场 Lv.' + animal.level + ' 才能入栏' };
    const index = state.pens.findIndex(function (pen) { return !pen.animalId; });
    if (index < 0) return { ok: false, message: '畜栏已满，先腾出一个空栏' };
    if (state.yuan < animal.price) return { ok: false, message: '缘元不够买幼崽' };
    state.yuan -= animal.price;
    state.pens[index] = {
      id: state.pens[index].id,
      animalId: animalId,
      state: 'hungry',
      readyAt: 0,
      clean: 100
    };
    return { ok: true, message: '新成员入栏，喂点玉米吧' };
  };

  window.YYZ_ENGINE = E;
})();
