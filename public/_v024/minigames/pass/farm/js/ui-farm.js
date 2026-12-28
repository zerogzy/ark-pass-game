/*
 * 农场页：3×2 田垄、种子行囊、一键照料/收获、扩建。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;
  const nowSynced = () => (window.YYZ_NOW ? window.YYZ_NOW() : Date.now());
  function growText(ms) {
    if (ms >= 60000) {
      const m = ms / 60000;
      return (Math.abs(m - Math.round(m)) < 0.01 ? String(Math.round(m)) : m.toFixed(1)) + ' 分钟';
    }
    return Math.round(ms / 1000) + ' 秒';
  }

  function issueAction(issue) {
    if (issue === '杂草') return '除草';
    if (issue === '害虫') return '杀虫';
    return '浇水';
  }

  function plotCard(state, p, index, now) {
    const status = E.plotStatus(p, now);
    const crop = p.crop ? D.byId(D.CROPS, p.crop) : null;
    const pct = Math.round(E.plotProgress(p, now) * 100);
    const remain = E.plotRemaining(p, now);

    if (status === 'empty') {
      return '<article class="plot plot-empty" data-plot-index="' + index + '">' +
        '<div class="plot-top"><span class="plot-no">NO. ' + String(index + 1).padStart(2, '0') + '</span><span class="plot-badge">空地</span></div>' +
        '<div class="plot-art"><span class="plot-plus">' + U.icon('plus') + '</span></div>' +
        '<div class="plot-info"><h3>等一株好苗</h3><p>选中右侧种子，再点这里播种</p></div>' +
        '<div class="plot-actions"><button class="btn btn-primary btn-sm btn-wide" type="button" data-action="plant-plot" data-index="' + index + '">' + U.icon('plus') + '播种</button></div>' +
      '</article>';
    }

    const badgeText = status === 'ready' ? '可收' : status === 'issue' ? p.issue : '生长中';
    const visitors = Array.isArray(p.visitors) ? p.visitors : [];
    const nextBless = Math.round(visitors.reduce(function (sum, item) { return sum + Number(item.pct || 0); }, 0));
    let blessText = '';
    if (visitors.length) blessText = '访客 ' + visitors.length + '/3 · 下一茬祈福 +' + nextBless + '%';
    else if (Number(p.blessingPct) > 0) blessText = '本茬祈福 +' + Number(p.blessingPct) + '%';
    const blessHtml = blessText ? '<div class="plot-bless">' + U.esc(blessText) + '</div>' : '';
    let action = '';
    if (status === 'ready') {
      action = '<button class="btn btn-primary btn-sm btn-wide" type="button" data-action="harvest-plot" data-index="' + index + '">' + U.icon('basket') + '收获</button>';
    } else if (status === 'issue') {
      action = '<button class="btn btn-warm btn-sm btn-wide" type="button" data-action="fix-plot" data-index="' + index + '">' + U.icon(p.issue === '害虫' ? 'bug' : p.issue === '缺水' ? 'drop' : 'weed') + issueAction(p.issue) + '</button>';
    } else {
      action = '<button class="btn btn-ghost btn-sm btn-wide" type="button" data-action="fertilize-plot" data-index="' + index + '">' + U.icon('spark') + '施肥 ' + C.fertilizerCost + '</button>';
    }

    let info = '生长中 · 稍等片刻';
    if (status === 'ready') info = '已成熟 · 可以收获';
    if (status === 'issue') info = remain <= 0 ? '已成熟 · 处理问题后可收' : '已暂停 · 待处理';
    let timeText = status === 'ready' ? '已成熟' : status === 'issue' ? (remain <= 0 ? '处理后可收' : '已暂停 · ' + U.fmtTime(remain)) : U.fmtTime(remain) + ' 后成熟';

    return '<article class="plot plot-' + status + ' plot-filled" data-plot-index="' + index + '">' +
      '<div class="plot-top"><span class="plot-no">NO. ' + String(index + 1).padStart(2, '0') + '</span><span class="plot-badge">' + U.esc(badgeText) + '</span></div>' +
      '<div class="plot-art"><span class="plot-crop">' + A.token(crop.id) + '</span></div>' +
      '<div class="plot-info"><h3>' + U.esc(D.productName(crop.id)) + '</h3><p>' + info + '</p></div>' + blessHtml +
      '<div class="plot-meter"><div class="meter"><i style="width:' + pct + '%" data-plot-bar></i></div><span data-plot-time>' + timeText + '</span></div>' +
      '<div class="plot-actions">' + action + '<button class="btn btn-ghost btn-sm" type="button" data-action="clear-plot" data-index="' + index + '" title="清理这块地（不返还种子资金）">' + U.icon('x') + '清理</button></div>' +
    '</article>';
  }

  U.farm = function (state, ui) {
    const now = nowSynced();
    const levels = E.levels(state);
    const level = levels.farm.level;
    let selected = D.byId(D.CROPS, ui.seed);
    if (!selected || selected.level > level) {
      selected = D.CROPS[0];
      ui.seed = selected.id;
    }

    let seeds = '';
    D.CROPS.forEach(function (c) {
      const product = D.PRODUCTS[c.id];
      const locked = level < c.level;
      seeds += '<button class="seed-card ' + (ui.seed === c.id ? 'is-selected' : '') + (locked ? ' is-locked' : '') + '" type="button" data-action="select-seed" data-seed="' + c.id + '"' + (locked ? ' disabled' : '') + ' title="' + U.esc(product.name + ' · 成本 ' + c.cost + ' · ' + Math.round(c.growMs / 1000) + ' 秒 · 产量 ' + c.yield) + '">' +
        '<span class="seed-token">' + U.token(c.id) + '</span>' +
        '<span class="seed-copy"><b>' + U.esc(product.name) + '</b><small>' + (locked ? 'Lv.' + c.level + ' 解锁' : c.cost + ' 缘元 · ' + growText(c.growMs)) + '</small></span>' +
      '</button>';
    });

    let plots = '';
    state.plots.forEach(function (p, index) {
      plots += plotCard(state, p, index, now);
    });

    const buildPending = (state.builds || []).filter(function (b) { return b.kind === 'plot'; }).length;
    const expConf = D.EXPAND.plot;
    const nextIndex = state.plots.length + buildPending - C.initialPlots;
    const nextCost = state.plots.length + buildPending >= C.maxPlots ? null : expConf.prices[nextIndex];
    const nextLevel = nextCost === null ? 0 : expConf.needLevels[nextIndex];
    const expandBtn = nextCost === null
      ? '<button class="btn btn-ghost btn-sm" type="button" disabled>田垄已满</button>'
      : '<button class="btn btn-line btn-sm" type="button" data-action="farm-expand" data-kind="plot"' + (level < nextLevel ? ' disabled title="需要农场 Lv.' + nextLevel + '"' : '') + '>' + U.icon('plus') + '扩建 · ' + nextCost + '（Lv.' + nextLevel + ' · ' + Math.round(expConf.buildMs / 1000) + '秒）</button>';
    const buildingText = buildPending ? '<div class="build-note">' + U.icon('clock') + '扩建施工中，' + Math.round(expConf.buildMs / 1000) + ' 秒后新增 ' + buildPending + ' 块田</div>' : '';

    const upField = (state.upgrades && state.upgrades.field) || { level: 0, busyUntil: 0 };
    const upDef = E.upgradeDef('field', upField.level + 1);
    const upPanel = '<section class="panel upgrade-panel">' +
      '<div class="panel-head compact"><div><span class="panel-kicker">FIELD UPGRADE</span><h2 class="panel-title">田地升级</h2></div><span class="panel-meta">Lv.' + upField.level + ' / 5</span></div>' +
      '<div class="upgrade-body">' +
        '<p class="upgrade-desc">升级后全部田地产量额外提升，并增加精良/优质/变异产出概率。</p>' +
        '<div class="upgrade-now"><span>当前加成</span><b>产量 +' + E.upgradeBonus(state, 'field').yieldPct + '% · 稀有 +' + E.upgradeBonus(state, 'field').rarePct + '%</b></div>' +
        (upField.busyUntil
          ? '<div class="build-note">' + U.icon('clock') + '升级施工中…</div>'
          : upDef
            ? '<button class="btn btn-primary btn-sm btn-wide" type="button" data-action="upgrade-start" data-kind="field"' + (level < upDef.needLevel || state.yuan < upDef.cost ? ' disabled' : '') + '>' +
              '升到 Lv.' + upDef.level + ' · ' + upDef.cost + ' 缘元（' + (upDef.needLevel ? '需农场 Lv.' + upDef.needLevel + ' · ' : '') + Math.round(upDef.timeMs / 1000) + '秒）</button>'
            : '<button class="btn btn-ghost btn-sm btn-wide" type="button" disabled>已升满</button>') +
      '</div>' +
    '</section>';

    const head = U.viewHead({
      eyebrow: 'FARM NOTES · 01 / 农场',
      title: '农场',
      seal: '掌柜 · 祀',
      sub: '选种、照料、收获；让每一寸土地都不负四时。',
      stats: [
        { label: '农场等级', value: 'Lv.' + level },
        { label: '田垄', value: state.plots.length + ' / ' + C.maxPlots },
        { label: '田地升级', value: 'Lv.' + upField.level, accent: true }
      ]
    });

    const board = '<section class="panel farm-board">' +
      '<div class="panel-head">' +
        '<div><span class="panel-kicker">FIELD NOTES · 01</span><div class="panel-title-row"><h2 class="panel-title">田垄</h2><span class="panel-meta">' + state.plots.length + ' / ' + C.maxPlots + ' 块</span></div></div>' +
        '<div class="panel-actions">' +
          '<button class="btn btn-ghost btn-sm" type="button" data-action="farm-care-all">' + U.icon('leaf') + '一键照料</button>' +
          '<button class="btn btn-green btn-sm" type="button" data-action="farm-harvest-all">' + U.icon('basket') + '一键收获</button>' +
        '</div>' +
      '</div>' +
      '<div class="plot-grid">' + plots + '</div>' +
      '<div class="farm-board-foot"><span>' + U.icon('leaf') + '问题会暂停生长；成熟后记得及时收获。</span><span>农场经验 ' + levels.farm.xp + ' / ' + (levels.farm.next || levels.farm.xp) + '</span></div>' +
    '</section>';

    const side = '<aside class="farm-side">' +
      '<section class="panel seeds-panel">' +
        '<div class="panel-head compact"><div><span class="panel-kicker">SEED POUCH</span><h2 class="panel-title">种子行囊</h2></div><span class="seed-selected">已选 · ' + U.esc(D.productName(selected.id)) + '</span></div>' +
        '<div class="seed-grid">' + seeds + '</div>' +
        '<div class="seeds-foot"><span>种子在播种时扣费</span>' + expandBtn + '</div>' +
        buildingText +
      '</section>' +
      upPanel +
      '<section class="panel farm-notes">' +
        '<div class="panel-head compact"><div><span class="panel-kicker">FARM JOURNAL</span><h2 class="panel-title">农事手记</h2></div></div>' +
        '<ul class="note-list">' +
          '<li><b>杂草 / 害虫 / 缺水</b><span>暂停生长，处理后 +2 经验、+1 缘元。</span></li>' +
          '<li><b>施肥</b><span>' + C.fertilizerCost + ' 缘元立刻成熟，每块地每次只施一次。</span></li>' +
          '<li><b>品质</b><span>收获按普通/精良/优质入仓，精良 +15%、优质 +35% 收益加成。</span></li>' +
          '<li><b>变异</b><span>收获时约 ' + C.mutationChance + '% 概率额外收获变异材料，用于客栈特殊菜品。</span></li>' +
          '<li><b>扩建</b><span>等级 + 金钱 + ' + Math.round(D.EXPAND.plot.buildMs / 1000) + ' 秒施工后新增田垄。</span></li>' +
        '</ul>' +
      '</section>' +
    '</aside>';

    return '<div class="view view-farm">' + head + '<div class="farm-layout">' + board + side + '</div></div>';
  };
})();
