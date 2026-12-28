/*
 * 鱼塘页：三口塘、鱼苗行、撒食、增氧与起网。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;

  function yieldText(species) {
    return Object.keys(species.yield).map(function (id) {
      return D.productName(id) + '×' + species.yield[id];
    }).join(' + ');
  }

  function sidePanel(state, level, used, avgQuality, fryRows) {
    const catches = ['scale', 'pearl'].map(function (id) {
      return '<span class="catch-chip">' + U.token(id) + '<b>' + (state.inventory[id] || 0) + '</b><em>' + D.productName(id) + '</em></span>';
    }).join('');
    const upPond = (state.upgrades && state.upgrades.pond) || { level: 0, busyUntil: 0 };
    const upDef = E.upgradeDef('pond', upPond.level + 1);
    const upPanel = '<section class="panel upgrade-panel">' +
      '<div class="panel-head compact"><div><span class="panel-kicker">POND UPGRADE</span><h2 class="panel-title">塘口升级</h2></div><span class="panel-meta">Lv.' + upPond.level + ' / 5</span></div>' +
      '<div class="upgrade-body">' +
        '<p class="upgrade-desc">升级后全部塘口产量额外提升，并增加精良/优质/变异产出概率。</p>' +
        '<div class="upgrade-now"><span>当前加成</span><b>产量 +' + E.upgradeBonus(state, 'pond').yieldPct + '% · 稀有 +' + E.upgradeBonus(state, 'pond').rarePct + '%</b></div>' +
        (upPond.busyUntil
          ? '<div class="build-note">' + U.icon('clock') + '升级施工中…</div>'
          : upDef
            ? '<button class="btn btn-primary btn-sm btn-wide" type="button" data-action="upgrade-start" data-kind="pond"' + (level < upDef.needLevel || state.yuan < upDef.cost ? ' disabled' : '') + '>' +
              '升到 Lv.' + upDef.level + ' · ' + upDef.cost + ' 缘元（' + Math.round(upDef.timeMs / 1000) + '秒）</button>'
            : '<button class="btn btn-ghost btn-sm btn-wide" type="button" disabled>已升满</button>') +
      '</div>' +
    '</section>';
    return '<aside class="pond-side">' +
      '<section class="panel pond-summary">' +
        '<span class="panel-kicker">WATER STATUS</span>' +
        '<div class="ranch-level"><b>鱼塘 Lv.' + level + '</b><span>塘口升级 Lv.' + upPond.level + '</span></div>' +
        '<div class="ranch-facts">' +
          '<span><em>在用塘口</em><b>' + used + ' / ' + state.ponds.length + '</b></span>' +
          '<span><em>平均水质</em><b>' + (used ? avgQuality + '%' : '—') + '</b></span>' +
          '<span><em>鱼苗行</em><b>' + D.SPECIES.length + ' 种</b></span>' +
        '</div>' +
        '      <div class="catch-row">' + catches + '</div>' +
      '</section>' +
      '<section class="panel pond-shop">' +
        '<div class="panel-head compact"><div><span class="panel-kicker">FRY MARKET</span><h2 class="panel-title">鱼苗行</h2></div><span class="panel-meta">选中鱼苗后投塘</span></div>' +
        '<div class="fry-list">' + fryRows + '</div>' +
      '</section>' +
      upPanel +
      '<section class="tip-card">' + U.icon('drop') + '<div><b>看水提醒</b><span>水质低于 60% 会少收一份鳞肉，高于 90% 会多收一份。撒食可让本轮生长加快约 28%。</span></div></section>' +
    '</aside>';
  }

  U.pond = function (state, ui) {
    const now = Date.now();
    const levels = E.levels(state);
    const level = levels.pond.level;
    let selected = D.byId(D.SPECIES, ui.fry);
    if (!selected || selected.level > level) {
      selected = D.SPECIES[0];
      ui.fry = selected.id;
    }

    let cards = '';
    state.ponds.forEach(function (pond, index) {
      if (!pond.speciesId) {
        cards += '<article class="pond-card pond-empty" data-pond-index="' + index + '">' +
          '<div class="pond-top"><span class="pond-no">0' + pond.id + ' 号塘</span><span class="pond-badge">空塘</span></div>' +
          '<div class="pond-water pond-water-empty"><span class="water-glint"></span><span class="fish-school fish-school-empty">' + U.icon('plus') + '</span></div>' +
          '<div class="pond-info"><h3>等一池好水</h3><p>选中右侧鱼苗，再投下第一尾。</p></div>' +
          '<div class="pond-actions"><button class="btn btn-green btn-wide" type="button" data-action="stock-pond" data-index="' + index + '">' + U.icon('plus') + '投苗 · ' + U.esc(selected.name) + ' · ' + selected.fryCost + '</button></div>' +
        '</article>';
        return;
      }

      const species = D.byId(D.SPECIES, pond.speciesId);
      const ready = pond.state === 'ready';
      const remain = Math.max(0, pond.readyAt - now);
      const pct = ready ? 100 : Math.max(0, Math.min(100, 100 - (remain / species.growMs) * 100));
      let actions = '';
      if (ready) {
        actions += '<button class="btn btn-primary btn-sm" type="button" data-action="pond-harvest" data-index="' + index + '">' + U.icon('net') + '起网</button>';
      } else {
        actions += '<button class="btn btn-warm btn-sm" type="button" data-action="pond-feed" data-index="' + index + '"' + (pond.fed ? ' disabled' : '') + '>' + U.icon('feed') + (pond.fed ? '已撒食' : '撒食 ' + C.feedPondCost) + '</button>';
      }
      actions += '<button class="btn btn-ghost btn-sm" type="button" data-action="pond-oxygen" data-index="' + index + '"' + (pond.quality >= 96 ? ' disabled' : '') + '>' + U.icon('oxygen') + '增氧 ' + C.oxygenCost + '</button>';

      cards += '<article class="pond-card pond-' + pond.state + '" data-pond-index="' + index + '">' +
        '<div class="pond-top"><span class="pond-no">0' + pond.id + ' 号塘</span><span class="pond-badge">' + (ready ? '可起网' : '生长中') + '</span></div>' +
        '<div class="pond-water">' +
          '<span class="water-glint"></span>' +
          '<span class="fish-school">' + A.fishBadge(species.id, 'school-fish f1') + A.fishBadge(species.id, 'school-fish f2') + A.fishBadge(species.id, 'school-fish f3') + '</span>' +
        '</div>' +
        '<div class="pond-info">' +
          '<h3>' + U.esc(species.name) + '<small>' + species.tag + '</small></h3>' +
          '<p>' + U.esc(species.desc.split(' · ')[1] || species.desc) + '</p>' +
          '<div class="pond-output"><span>' + yieldText(species) + '</span><span data-pond-time>' + (ready ? '可起网' : U.fmtTime(remain)) + '</span></div>' +
          '<div class="meter"><i style="width:' + pct + '%" data-pond-bar></i></div>' +
          '<div class="water-line"><span class="water-label">水质</span><div class="meter water-meter"><i style="width:' + pond.quality + '%" data-water-bar></i></div><b>' + pond.quality + '%</b></div>' +
        '</div>' +
        '<div class="pond-actions">' + actions + '<button class="btn btn-ghost btn-sm" type="button" data-action="clear-pond" data-index="' + index + '" title="清空这口塘（不返还鱼苗资金）">' + U.icon('x') + '清空</button></div>' +
      '</article>';
    });

    let fryRows = '';
    D.SPECIES.forEach(function (sp) {
      const locked = level < sp.level;
      fryRows += '<button class="fry-row ' + (ui.fry === sp.id ? 'is-selected' : '') + (locked ? ' is-locked' : '') + '" type="button" data-action="select-fry" data-fry="' + sp.id + '"' + (locked ? ' disabled' : '') + '>' +
        A.fishBadge(sp.id, 'fry-badge') +
        '<span class="fry-copy"><b>' + sp.name + '</b><small>' + (locked ? 'Lv.' + sp.level + ' 解锁' : sp.tag + ' · ' + Math.round(sp.growMs / 1000) + ' 秒') + '</small></span>' +
        '<span class="fry-price">' + sp.fryCost + '</span>' +
      '</button>';
    });

    const used = state.ponds.filter(function (p) { return p.speciesId; }).length;
    const filled = state.ponds.filter(function (p) { return p.speciesId; });
    const avgQuality = filled.length ? Math.round(filled.reduce(function (a, p) { return a + p.quality; }, 0) / filled.length) : 0;

    const buildPending = (state.builds || []).filter(function (b) { return b.kind === 'pond'; }).length;
    const expConf = D.EXPAND.pond;
    const nextIndex = state.ponds.length + buildPending - C.pondCount;
    const nextCost = state.ponds.length + buildPending >= C.maxPonds ? null : expConf.prices[Math.min(nextIndex, expConf.prices.length - 1)];
    const expandBtn = nextCost === null
      ? '<button class="btn btn-ghost btn-sm" type="button" disabled>塘口已满</button>'
      : '<button class="btn btn-line btn-sm" type="button" data-action="farm-expand" data-kind="pond"' + (level < expConf.needLevels[Math.min(nextIndex, expConf.needLevels.length - 1)] ? ' disabled' : '') + '>' + U.icon('plus') + '扩塘 · ' + nextCost + '</button>';

    const head = U.viewHead({
      eyebrow: 'POND NOTES · 03 / 鱼塘',
      title: '鱼塘',
      seal: '掌柜 · 祀',
      sub: '投苗、看水、起网；把一池清水养成一桌鲜味。',
      stats: [
        { label: '鱼塘等级', value: 'Lv.' + level },
        { label: '水面', value: used + ' / ' + C.maxPonds },
        { label: '塘口升级', value: 'Lv.' + ((state.upgrades && state.upgrades.pond) || { level: 0 }).level, accent: true }
      ]
    });

    return '<div class="view view-pond">' + head +
      '<div class="pond-layout">' +
        '<section class="panel pond-board">' +
          '<div class="panel-head">' +
            '<div><span class="panel-kicker">POND NOTES · 03</span><div class="panel-title-row"><h2 class="panel-title">塘口</h2><span class="panel-meta">' + used + ' / ' + C.maxPonds + ' 口塘在用</span></div></div>' +
            '<div class="panel-actions">' + expandBtn + '<button class="btn btn-green btn-sm" type="button" data-action="pond-harvest-all">' + U.icon('net') + '一键起网</button></div>' +
          '</div>' +
          '<div class="pond-grid">' + cards + '</div>' +
          '<div class="pond-board-foot"><span>' + U.icon('drop') + '水质低于 60% 会减产，高于 90% 会多收一份鳞肉。</span></div>' +
        '</section>' +
        sidePanel(state, level, used, avgQuality, fryRows) +
      '</div>' +
    '</div>';
  };
})();
