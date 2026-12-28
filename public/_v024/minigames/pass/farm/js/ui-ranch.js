/*
 * 牧场页：四个畜栏、喂食/收取/清扫、幼崽入栏。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;

  function statusLabel(p) {
    if (!p.animalId) return '空栏';
    if (p.state === 'ready') return '可收取';
    if (p.state === 'producing') return '产出中';
    return '待喂食';
  }

  function penCard(state, pen, index, now) {
    if (!pen.animalId) {
      return '<article class="pen-card pen-empty" data-pen-index="' + index + '">' +
        '<div class="pen-head"><span class="pen-no">第 0' + pen.id + ' 栏</span><span class="pen-badge">空栏</span></div>' +
        '<div class="pen-main">' +
          '<div class="pen-art pen-art-empty">' + U.icon('plus') + '</div>' +
          '<div class="pen-info"><h3>空栏</h3><p>从右侧选一只幼崽入栏</p><div class="pen-output"><span>鸡 · 牛 · 羊</span></div></div>' +
        '</div>' +
        '<div class="pen-foot"><span class="pen-empty-note">' + U.icon('leaf') + '入栏后喂玉米开始产出</span></div>' +
      '</article>';
    }
    const animal = D.byId(D.ANIMALS, pen.animalId);
    const name = animal.desc.split(' · ')[0];
    const desc = animal.desc.split(' · ')[1] || '';
    const ready = pen.state === 'ready';
    const producing = pen.state === 'producing';
    const remain = producing ? Math.max(0, pen.readyAt - now) : 0;
    let pct = 0;
    let line = '等待喂食';
    if (ready) {
      pct = 100;
      line = '可以收取 ' + D.productName(animal.product);
    } else if (producing) {
      pct = Math.max(0, Math.min(100, 100 - (remain / animal.cycleMs) * 100));
      line = U.fmtTime(remain) + ' 后产出';
    }
    let action = '';
    if (ready) {
      action = '<button class="btn btn-primary btn-sm" type="button" data-action="ranch-collect" data-index="' + index + '">' + U.icon('basket') + '收取</button>';
    } else if (producing) {
      action = '<span class="pen-wait">' + U.icon('clock') + '产出中</span>';
    } else {
      action = '<button class="btn btn-warm btn-sm" type="button" data-action="ranch-feed" data-index="' + index + '">' + U.icon('feed') + '喂食 · 玉米×' + animal.feed + '</button>';
    }
    return '<article class="pen-card pen-' + pen.state + '" data-pen-index="' + index + '">' +
      '<div class="pen-head"><span class="pen-no">第 0' + pen.id + ' 栏</span><span class="pen-badge">' + statusLabel(pen) + '</span></div>' +
      '<div class="pen-main">' +
        '<div class="pen-art">' +
          '<span class="pen-fence"></span>' +
          A.animalBadge(pen.animalId, 'pen-badge-art') +
          '<span class="pen-hay"></span>' +
        '</div>' +
        '<div class="pen-info">' +
          '<h3>' + U.esc(name) + '</h3>' +
          '<p>' + U.esc(desc) + '</p>' +
          '<div class="pen-output"><span>' + U.esc(animal.tag) + ' · 出产 ' + U.esc(D.productName(animal.product)) + '×' + animal.yield + '</span><span class="pen-time" data-pen-time>' + (producing ? U.fmtTime(remain) : ready ? '可收' : '') + '</span></div>' +
          '<div class="meter pen-meter"><i style="width:' + pct + '%" data-pen-bar></i></div>' +
          '<span class="pen-line">' + line + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="pen-foot">' +
        '<button class="pen-clean" type="button" data-action="ranch-clean" data-index="' + index + '"' + (pen.clean >= 100 ? ' disabled' : '') + '>' +
          U.icon('brush') + '<span>洁净 ' + pen.clean + '%</span><i class="meter"><b style="width:' + pen.clean + '%"></b></i>' +
        '</button>' +
        '<div class="pen-actions">' + action + '<button class="btn btn-ghost btn-sm" type="button" data-action="clear-pen" data-index="' + index + '" title="清空这一栏（不返还幼崽资金）">' + U.icon('x') + '清空</button></div>' +
      '</div>' +
    '</article>';
  }

  U.ranch = function (state) {
    const now = Date.now();
    const levels = E.levels(state);
    const used = state.pens.filter(function (p) { return p.animalId; }).length;
    const emptyPen = state.pens.findIndex(function (p) { return !p.animalId; });
    const hasEmpty = emptyPen >= 0;
    const readyCount = state.pens.filter(function (p) { return p.state === 'ready'; }).length;
    const cleanAvg = Math.round(state.pens.reduce(function (a, p) { return a + p.clean; }, 0) / state.pens.length);
    const corn = state.inventory.corn || 0;

    let pens = '';
    state.pens.forEach(function (pen, index) {
      pens += penCard(state, pen, index, now);
    });

    let stockRows = '';
    D.ANIMALS.forEach(function (animal) {
      const locked = levels.ranch.level < animal.level;
      const disabled = locked || !hasEmpty;
      let label = '入栏';
      if (locked) label = 'Lv.' + animal.level;
      else if (!hasEmpty) label = '满栏';
      stockRows += '<button class="stock-row' + (disabled ? ' is-disabled' : '') + '" type="button" data-action="buy-animal" data-animal="' + animal.id + '"' + (disabled ? ' disabled' : '') + '>' +
        A.animalBadge(animal.id, 'stock-badge') +
        '<span class="stock-copy"><b>' + U.esc(animal.desc.split(' · ')[0]) + '</b><small>' + animal.tag + ' · ' + animal.price + ' 缘元</small></span>' +
        '<span class="stock-go">' + label + '</span>' +
      '</button>';
    });

    const buildPending = (state.builds || []).filter(function (b) { return b.kind === 'pen'; }).length;
    const expConf = D.EXPAND.pen;
    const nextIndex = state.pens.length + buildPending - C.penCount;
    const nextCost = state.pens.length + buildPending >= C.maxPens ? null : expConf.prices[Math.min(nextIndex, expConf.prices.length - 1)];
    const expandBtn = nextCost === null
      ? '<button class="btn btn-ghost btn-sm" type="button" disabled>栏舍已满</button>'
      : '<button class="btn btn-line btn-sm" type="button" data-action="farm-expand" data-kind="pen"' + (levels.ranch.level < expConf.needLevels[Math.min(nextIndex, expConf.needLevels.length - 1)] ? ' disabled' : '') + '>' + U.icon('plus') + '扩栏 · ' + nextCost + '</button>';

    const upRanch = (state.upgrades && state.upgrades.ranch) || { level: 0, busyUntil: 0 };
    const upDef = E.upgradeDef('ranch', upRanch.level + 1);
    const upPanel = '<section class="panel upgrade-panel">' +
      '<div class="panel-head compact"><div><span class="panel-kicker">PASTURE UPGRADE</span><h2 class="panel-title">栏舍升级</h2></div><span class="panel-meta">Lv.' + upRanch.level + ' / 5</span></div>' +
      '<div class="upgrade-body">' +
        '<p class="upgrade-desc">升级后全部栏舍产量额外提升，并增加精良/优质/变异产出概率。</p>' +
        '<div class="upgrade-now"><span>当前加成</span><b>产量 +' + E.upgradeBonus(state, 'ranch').yieldPct + '% · 稀有 +' + E.upgradeBonus(state, 'ranch').rarePct + '%</b></div>' +
        (upRanch.busyUntil
          ? '<div class="build-note">' + U.icon('clock') + '升级施工中…</div>'
          : upDef
            ? '<button class="btn btn-primary btn-sm btn-wide" type="button" data-action="upgrade-start" data-kind="ranch"' + (levels.ranch.level < upDef.needLevel || state.yuan < upDef.cost ? ' disabled' : '') + '>' +
              '升到 Lv.' + upDef.level + ' · ' + upDef.cost + ' 缘元（' + Math.round(upDef.timeMs / 1000) + '秒）</button>'
            : '<button class="btn btn-ghost btn-sm btn-wide" type="button" disabled>已升满</button>') +
      '</div>' +
    '</section>';

    const head = U.viewHead({
      eyebrow: 'RANCH NOTES · 02 / 牧场',
      title: '牧场',
      seal: '掌柜 · 祀',
      sub: '入栏、喂食、收取；动物认人，也认认真真的照料。',
      stats: [
        { label: '牧场等级', value: 'Lv.' + levels.ranch.level },
        { label: '畜栏', value: used + ' / ' + C.maxPens },
        { label: '栏舍升级', value: 'Lv.' + upRanch.level, accent: true }
      ]
    });

    const board = '<section class="panel ranch-board">' +
      '<div class="panel-head">' +
        '<div><span class="panel-kicker">PASTURE NOTES · 02</span><div class="panel-title-row"><h2 class="panel-title">畜栏</h2><span class="panel-meta">' + used + ' / ' + state.pens.length + ' 栏在用</span></div></div>' +
        '<div class="panel-actions">' +
          '<button class="btn btn-ghost btn-sm" type="button" data-action="ranch-clean-all">' + U.icon('brush') + '全栏清扫</button>' +
          '<button class="btn btn-green btn-sm" type="button" data-action="ranch-collect-all">' + U.icon('basket') + '一键收取</button>' +
        '</div>' +
      '</div>' +
      '<div class="pen-grid">' + pens + '</div>' +
      '<div class="ranch-board-foot"><span>' + U.icon('leaf') + '喂食用玉米；洁净过低会少收一份。</span><span>' + readyCount + ' 份可以收取</span></div>' +
    '</section>';

    const side = '<aside class="ranch-side">' +
      '<section class="panel ranch-summary">' +
        '<span class="panel-kicker">PASTURE STATUS</span>' +
        '<div class="ranch-level"><b>牧场 Lv.' + levels.ranch.level + '</b><span>' + levels.ranch.xp + ' / ' + (levels.ranch.next || levels.ranch.xp) + ' 经验</span></div>' +
        '<div class="ranch-progress"><i style="width:' + Math.round(levels.ranch.progress * 100) + '%"></i></div>' +
        '<div class="ranch-facts">' +
          '<span><em>在用栏舍</em><b>' + used + ' / ' + state.pens.length + '</b></span>' +
          '<span><em>洁净均值</em><b>' + cleanAvg + '%</b></span>' +
          '<span><em>玉米库存</em><b>' + corn + ' 份</b></span>' +
        '</div>' +
      '</section>' +
      '<section class="panel ranch-shop">' +
        '<div class="panel-head compact"><div><span class="panel-kicker">NEW ARRIVALS</span><h2 class="panel-title">幼崽入栏</h2></div><span class="panel-meta">' + (hasEmpty ? '空栏 ' + state.pens.filter(function (p) { return !p.animalId; }).length + ' 个' : '畜栏已满') + '</span></div>' +
        '<div class="stock-list">' + stockRows + '</div>' +
        '<div class="ranch-shop-foot"><span>入栏后先喂玉米，耐心等一轮产出。</span>' + expandBtn + '</div>' +
      '</section>' +
      upPanel +
      '<section class="tip-card">' +
        U.icon('leaf') +
        '<div><b>牧事提醒</b><span>栏舍洁净低于 60% 时，收取会少一份；点「洁净」即可清扫。</span></div>' +
      '</section>' +
    '</aside>';

    return '<div class="view view-ranch">' + head + '<div class="ranch-layout">' + board + side + '</div></div>';
  };
  // ── 合并后的「养殖」页：畜栏与鱼塘统一入口、统一卡片网格、简化照料操作 ──
  U.livestock = function (state, ui) {
    const D2 = window.YYZ_DATA;
    const E2 = window.YYZ_ENGINE;
    const A2 = window.YYZ_ART;
    const C2 = D2.CONFIG;
    const now = window.YYZ_NOW ? window.YYZ_NOW() : Date.now();
    const ranchLevel = E2.levels(state).ranch.level;
    const pondLv = E2.levels(state).pond.level;

    function landCard(pen, index) {
      if (!pen.animalId) {
        const an = D2.byId(D2.ANIMALS, ui.animal || 'hen') || D2.ANIMALS[0];
        return '<article class="lv-card lv-empty" data-pen-index="' + index + '">' +
          '<div class="lv-top"><span class="lv-kind land">陆养</span><span class="lv-no">' + pen.id + ' 号栏</span></div>' +
          '<div class="lv-empty-copy"><b>空栏待入养</b><p>在右侧挑选幼崽加入养殖</p></div>' +
          '<div class="lv-actions"><button class="btn btn-primary btn-sm" type="button" data-action="buy-animal" data-animal="' + U.esc(an.id) + '" data-index="' + index + '">' + U.icon('plus') + '入栏</button></div>' +
        '</article>';
      }
      const animal = D2.byId(D2.ANIMALS, pen.animalId);
      const ready = pen.state === 'ready';
      const hungry = pen.state === 'hungry';
      const remain = Math.max(0, pen.readyAt - now);
      const pct = ready ? 100 : hungry ? 0 : Math.max(0, Math.min(100, 100 - (remain / animal.cycleMs) * 100));
      let mainBtn = '';
      if (ready) mainBtn = '<button class="btn btn-primary btn-sm" type="button" data-action="ranch-collect" data-index="' + index + '">' + U.icon('basket') + '收取</button>';
      else if (hungry) mainBtn = '<button class="btn btn-warm btn-sm" type="button" data-action="ranch-feed" data-index="' + index + '">' + U.icon('feed') + '喂食</button>';
      else mainBtn = '<button class="btn btn-ghost btn-sm" type="button" disabled>产出中</button>';
      const badge = ready ? '可收取' : hungry ? '待喂食' : '生产中';
      return '<article class="lv-card pen-card" data-pen-index="' + index + '">' +
        '<div class="lv-top"><span class="lv-kind land">陆养</span><span class="lv-badge ' + (ready ? 'is-ready' : hungry ? 'is-hungry' : '') + '">' + badge + '</span></div>' +
        '<div class="lv-hero">' + A2.animalBadge(animal.id, 'lv-art') + '<div class="lv-title"><h3>' + U.esc(animal.tag) + '</h3><p>' + U.esc(animal.desc.split(' · ')[0]) + '</p></div></div>' +
        '<div class="lv-meter"><div class="meter"><i data-pen-bar style="width:' + pct + '%"></i></div><span data-pen-time>' + (ready ? '可收取' : hungry ? '待喂食' : U.fmtTime(remain)) + '</span></div>' +
        '<div class="lv-sub">洁净自动维护（喂养顺带照料） · 产物 ' + U.esc(D2.productName(animal.product)) + '</div>' +
        '<div class="lv-actions">' + mainBtn + '<button class="btn btn-ghost btn-sm" type="button" data-action="clear-pen" data-index="' + index + '" title="清空栏位">' + U.icon('x') + '</button></div>' +
      '</article>';
    }

    function fishCard(pond, index) {
      if (!pond.speciesId) {
        const sp = D2.byId(D2.SPECIES, ui.fry || 'carp') || D2.SPECIES[0];
        return '<article class="lv-card pond-card lv-empty" data-pond-index="' + index + '">' +
          '<div class="lv-top"><span class="lv-kind fish">水产</span><span class="lv-no">' + pond.id + ' 号塘</span></div>' +
          '<div class="lv-empty-copy"><b>空塘待投苗</b><p>当前选苗：' + U.esc(sp.name) + '</p></div>' +
          '<div class="lv-actions"><button class="btn btn-primary btn-sm" type="button" data-action="stock-pond" data-index="' + index + '">' + U.icon('plus') + '投苗</button></div>' +
        '</article>';
      }
      const species = D2.byId(D2.SPECIES, pond.speciesId);
      const ready = pond.state === 'ready';
      const remain = Math.max(0, pond.readyAt - now);
      const pct = ready ? 100 : Math.max(0, Math.min(100, 100 - (remain / species.growMs) * 100));
      let mainBtn = '';
      if (ready) mainBtn = '<button class="btn btn-primary btn-sm" type="button" data-action="pond-harvest" data-index="' + index + '">' + U.icon('net') + '起网</button>';
      else mainBtn = '<button class="btn btn-warm btn-sm" type="button" data-action="pond-feed" data-index="' + index + '"' + (pond.fed ? ' disabled' : '') + '>' + U.icon('feed') + (pond.fed ? '本轮已喂' : '撒食') + '</button>';
      return '<article class="lv-card pond-card pond-' + pond.state + '" data-pond-index="' + index + '">' +
        '<div class="lv-top"><span class="lv-kind fish">水产</span><span class="lv-badge ' + (ready ? 'is-ready' : '') + '">' + (ready ? '可起网' : '生长中') + '</span></div>' +
        '<div class="lv-hero">' + A2.fishBadge(species.id, 'lv-art') + '<div class="lv-title"><h3>' + U.esc(species.name) + '</h3><p>' + U.esc(species.tag) + ' · 水产</p></div></div>' +
        '<div class="lv-meter"><div class="meter"><i data-pond-bar style="width:' + pct + '%"></i></div><span data-pond-time>' + (ready ? '可起网' : U.fmtTime(remain)) + '</span></div>' +
        '<div class="lv-sub">水质 ' + pond.quality + '%（撒食自动增氧） · 产出鳞肉/珍珠</div>' +
        '<div class="lv-actions">' + mainBtn + '<button class="btn btn-ghost btn-sm" type="button" data-action="clear-pond" data-index="' + index + '" title="清塘">' + U.icon('x') + '</button></div>' +
      '</article>';
    }

    let grid = '';
    state.pens.forEach(function (pen, i) { grid += landCard(pen, i); });
    state.ponds.forEach(function (pond, i) { grid += fishCard(pond, i); });

    const inStock = state.pens.filter(function (p) { return !!p.animalId; }).length + state.ponds.filter(function (p) { return !!p.speciesId; }).length;
    const readyCount = state.pens.filter(function (p) { return p.animalId && p.state === 'ready'; }).length + state.ponds.filter(function (p) { return p.speciesId && p.state === 'ready'; }).length;

    let animalBtns = '';
    D2.ANIMALS.forEach(function (a) {
      const locked = ranchLevel < a.level;
      animalBtns += '<button class="lv-opt ' + (ui.animal === a.id ? 'is-selected' : '') + '" type="button" data-action="buy-animal" data-animal="' + a.id + '"' + (locked ? ' disabled' : '') + '>' +
        A2.animalBadge(a.id, 'lv-opt-ico') + '<span class="lv-opt-txt"><b>' + U.esc(a.tag) + '</b><small>' + (locked ? 'Lv.' + a.level + ' 解锁' : '喂玉米×' + a.feed + ' · 产' + U.esc(D2.productName(a.product))) + '</small></span><span class="lv-opt-price">' + a.price + '</span>' +
      '</button>';
    });
    let fryBtns = '';
    D2.SPECIES.forEach(function (sp) {
      const locked = pondLv < sp.level;
      fryBtns += '<button class="lv-opt ' + (ui.fry === sp.id ? 'is-selected' : '') + '" type="button" data-action="select-fry" data-fry="' + sp.id + '"' + (locked ? ' disabled' : '') + '>' +
        A2.fishBadge(sp.id, 'lv-opt-ico') + '<span class="lv-opt-txt"><b>' + U.esc(sp.name) + '</b><small>' + (locked ? 'Lv.' + sp.level + ' 解锁' : sp.tag + ' · 鱼苗') + '</small></span><span class="lv-opt-price">' + sp.fryCost + '</span>' +
      '</button>';
    });

    const side = '<aside class="inn-side lv-side">' +
      '<section class="panel"><div class="panel-head compact"><div><span class="panel-kicker">LIVESTOCK OVERVIEW</span><h2 class="panel-title">养殖概况</h2></div><span class="panel-meta">合并栏舍 + 鱼塘</span></div>' +
        '<div class="lv-stats">' +
          '<div class="lv-stat"><b>' + inStock + '</b><small>在养槽位</small></div>' +
          '<div class="lv-stat"><b>' + readyCount + '</b><small>可收获</small></div>' +
          '<div class="lv-stat"><b>' + (state.inventory.corn || 0) + '</b><small>玉米饲料</small></div>' +
        '</div>' +
        '<div class="panel-pad"><button class="btn btn-primary btn-wide" type="button" data-action="livestock-care-all">' + U.icon('feed') + '一键照料全部</button>' +
        '<button class="btn btn-green btn-wide lv-mt" type="button" data-action="livestock-harvest-all">' + U.icon('basket') + '一键收获全部</button></div>' +
        '<p class="lv-simplify-note">操作已简化：喂食自动维护栏舍洁净、撒食自动增氧；喂养优先消耗普通玉米。</p>' +
      '</section>' +
      '<section class="panel"><div class="panel-head compact"><div><span class="panel-kicker">ADD LIVESTOCK</span><h2 class="panel-title">入栏与投苗</h2></div></div>' +
        '<div class="lv-buy-group"><span class="lv-group-title">陆养幼崽</span>' + animalBtns + '</div>' +
        '<div class="lv-buy-group"><span class="lv-group-title">鱼苗选择（选好后点空塘投苗）</span>' + fryBtns + '</div>' +
        '<div class="lv-expand-row">' +
          '<button class="btn btn-line btn-sm" type="button" data-action="farm-expand" data-kind="pen">扩栏</button>' +
          '<button class="btn btn-line btn-sm" type="button" data-action="farm-expand" data-kind="pond">扩塘</button>' +
        '</div>' +
      '</section>' +
    '</aside>';

    const head = U.viewHead({
      eyebrow: 'LIVESTOCK & AQUACULTURE · 合并养殖',
      title: '养殖',
      seal: '农牧 · 合',
      sub: '畜栏与鱼塘合于一院，一栏一塘都是你的好收成。',
      stats: [
        { label: '在养槽位', value: inStock + '/' + (state.pens.length + state.ponds.length), accent: true },
        { label: '待收获', value: readyCount },
        { label: '玉米库存', value: state.inventory.corn || 0 }
      ]
    });

    return '<div class="view view-livestock">' + head + '<div class="lv-layout"><section class="panel lv-board">' +
      '<div class="panel-head"><div><span class="panel-kicker">UNIFIED LIVESTOCK</span><div class="panel-title-row"><h2 class="panel-title">全部养殖槽</h2><span class="panel-meta">陆养 ' + state.pens.length + ' 栏 · 水产 ' + state.ponds.length + ' 塘</span></div></div>' +
        '<div class="panel-actions"><span class="live-tag"><i></i>统一管理</span></div></div>' +
      '<div class="lv-grid">' + grid + '</div>' +
    '</section>' + side + '</div></div>';
  };
  U.ranch = U.livestock;

})();
