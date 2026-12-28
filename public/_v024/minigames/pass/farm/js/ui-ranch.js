/*
 * 养殖页：畜栏和鱼塘放在一起，入栏投苗、喂食清扫、收取起网、扩建。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;

  /** 扩栏、扩塘的按钮：写明价钱，等级不够或到头了就点不了。 */
  function expandButton(state, kind, name) {
    const place = kind === 'pen' ? { list: state.pens, first: C.penCount, max: C.maxPens, level: E.levels(state).ranch.level, at: '牧场' }
      : { list: state.ponds, first: C.pondCount, max: C.maxPonds, level: E.levels(state).pond.level, at: '鱼塘' };
    const total = place.list.length + state.builds.filter(function (b) { return b.kind === kind; }).length;
    let text = name + ' · 已到头';
    let locked = true;
    if (total < place.max) {
      const need = D.EXPAND[kind].needLevels[total - place.first];
      locked = place.level < need;
      text = name + ' · ' + (locked ? place.at + ' Lv.' + need + ' 解锁' : D.EXPAND[kind].prices[total - place.first] + ' 缘元');
    }
    return '<button class="btn btn-line btn-sm" type="button" data-action="farm-expand" data-kind="' + kind + '"' + (locked ? ' disabled' : '') + '>' + text + '</button>';
  }

  U.livestock = function (state, ui) {
    const now = window.YYZ_NOW();
    const ranchLevel = E.levels(state).ranch.level;
    const pondLv = E.levels(state).pond.level;

    function landCard(pen, index) {
      if (!pen.animalId) {
        return '<article class="lv-card lv-empty" data-pen-index="' + index + '">' +
          '<div class="lv-top"><span class="lv-kind land">陆养</span><span class="lv-no">' + pen.id + ' 号栏</span></div>' +
          '<div class="lv-empty-copy"><b>空栏待入养</b><p>在「入栏与投苗」里挑一只幼崽</p></div>' +
          '</article>';
      }
      const animal = D.byId(D.ANIMALS, pen.animalId);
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
        '<div class="lv-hero">' + A.animalBadge(animal.id, 'lv-art') + '<div class="lv-title"><h3>' + U.esc(animal.tag) + '</h3><p>' + U.esc(animal.desc.split(' · ')[0]) + '</p></div></div>' +
        '<div class="lv-meter"><div class="meter"><i data-pen-bar style="width:' + pct + '%"></i></div><span data-pen-time>' + (ready ? '可收取' : hungry ? '待喂食' : U.fmtTime(remain)) + '</span></div>' +
        '<div class="lv-sub">洁净 ' + pen.clean + '%（喂食顺带打理） · 产物 ' + U.esc(D.productName(animal.product)) + '</div>' +
        '<div class="lv-actions">' + mainBtn + (pen.clean < 100 ? '<button class="btn btn-ghost btn-sm" type="button" data-action="ranch-clean" data-index="' + index + '">' + U.icon('brush') + '清扫</button>' : '') + '<button class="btn btn-ghost btn-sm" type="button" data-action="clear-pen" data-index="' + index + '" title="放走动物、清空栏位" aria-label="清空栏位">' + U.icon('x') + '</button></div>' +
      '</article>';
    }

    function fishCard(pond, index) {
      if (!pond.speciesId) {
        const sp = D.byId(D.SPECIES, ui.fry || 'carp') || D.SPECIES[0];
        return '<article class="lv-card pond-card lv-empty" data-pond-index="' + index + '">' +
          '<div class="lv-top"><span class="lv-kind fish">水产</span><span class="lv-no">' + pond.id + ' 号塘</span></div>' +
          '<div class="lv-empty-copy"><b>空塘待投苗</b><p>当前选苗：' + U.esc(sp.name) + '</p></div>' +
          '<div class="lv-actions"><button class="btn btn-primary btn-sm" type="button" data-action="stock-pond" data-index="' + index + '">' + U.icon('plus') + '投苗</button></div>' +
        '</article>';
      }
      const species = D.byId(D.SPECIES, pond.speciesId);
      const ready = pond.state === 'ready';
      const remain = Math.max(0, pond.readyAt - now);
      const pct = ready ? 100 : Math.max(0, Math.min(100, 100 - (remain / species.growMs) * 100));
      let mainBtn = '';
      if (ready) mainBtn = '<button class="btn btn-primary btn-sm" type="button" data-action="pond-harvest" data-index="' + index + '">' + U.icon('net') + '起网</button>';
      else mainBtn = '<button class="btn btn-warm btn-sm" type="button" data-action="pond-feed" data-index="' + index + '"' + (pond.fed ? ' disabled' : '') + '>' + U.icon('feed') + (pond.fed ? '本轮已喂' : '撒食') + '</button>';
      return '<article class="lv-card pond-card pond-' + pond.state + '" data-pond-index="' + index + '">' +
        '<div class="lv-top"><span class="lv-kind fish">水产</span><span class="lv-badge ' + (ready ? 'is-ready' : '') + '">' + (ready ? '可起网' : '生长中') + '</span></div>' +
        '<div class="lv-hero">' + A.fishBadge(species.id, 'lv-art') + '<div class="lv-title"><h3>' + U.esc(species.name) + '</h3><p>' + U.esc(species.tag) + ' · 水产</p></div></div>' +
        '<div class="lv-meter"><div class="meter"><i data-pond-bar style="width:' + pct + '%"></i></div><span data-pond-time>' + (ready ? '可起网' : U.fmtTime(remain)) + '</span></div>' +
        '<div class="lv-sub">水质 ' + pond.quality + '%（撒食自动增氧） · 产出鳞肉/珍珠</div>' +
        '<div class="lv-actions">' + mainBtn + '<button class="btn btn-ghost btn-sm" type="button" data-action="clear-pond" data-index="' + index + '" title="清塘" aria-label="清塘">' + U.icon('x') + '</button></div>' +
      '</article>';
    }

    let grid = '';
    state.pens.forEach(function (pen, i) { grid += landCard(pen, i); });
    state.ponds.forEach(function (pond, i) { grid += fishCard(pond, i); });

    const inStock = state.pens.filter(function (p) { return !!p.animalId; }).length + state.ponds.filter(function (p) { return !!p.speciesId; }).length;
    const readyCount = state.pens.filter(function (p) { return p.animalId && p.state === 'ready'; }).length + state.ponds.filter(function (p) { return p.speciesId && p.state === 'ready'; }).length;

    let animalBtns = '';
    D.ANIMALS.forEach(function (a) {
      const locked = ranchLevel < a.level;
      animalBtns += '<button class="lv-opt" type="button" data-action="buy-animal" data-animal="' + a.id + '"' + (locked ? ' disabled' : '') + '>' +
        A.animalBadge(a.id, 'lv-opt-ico') + '<span class="lv-opt-txt"><b>' + U.esc(a.tag) + '</b><small>' + (locked ? 'Lv.' + a.level + ' 解锁' : '喂玉米×' + a.feed + ' · 产' + U.esc(D.productName(a.product))) + '</small></span><span class="lv-opt-price">' + a.price + '</span>' +
      '</button>';
    });
    let fryBtns = '';
    D.SPECIES.forEach(function (sp) {
      const locked = pondLv < sp.level;
      fryBtns += '<button class="lv-opt ' + (ui.fry === sp.id ? 'is-selected' : '') + '" type="button" data-action="select-fry" data-fry="' + sp.id + '"' + (locked ? ' disabled' : '') + '>' +
        A.fishBadge(sp.id, 'lv-opt-ico') + '<span class="lv-opt-txt"><b>' + U.esc(sp.name) + '</b><small>' + (locked ? 'Lv.' + sp.level + ' 解锁' : sp.tag + ' · 鱼苗') + '</small></span><span class="lv-opt-price">' + sp.fryCost + '</span>' +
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
          expandButton(state, 'pen', '扩栏') + expandButton(state, 'pond', '扩塘') +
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
})();
