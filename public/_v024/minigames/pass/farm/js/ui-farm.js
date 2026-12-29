/*
 * 农场：种子一排，田垄一片，扩建和田地升级。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;

  /** 田里的毛病对应哪个动作和图标。 */
  const FIXES = { 杂草: ['除草', 'weed'], 害虫: ['杀虫', 'bug'], 缺水: ['浇水', 'drop'] };

  /** 朋友摘过菜的田，下一茬会增产。 */
  function blessing(plot) {
    const visitors = Array.isArray(plot.visitors) ? plot.visitors : [];
    const next = Math.round(visitors.reduce((sum, item) => sum + Number(item.pct || 0), 0));
    if (visitors.length) return `访客 ${visitors.length}/3 · 下茬祈福 +${next}%`;
    return Number(plot.blessingPct) > 0 ? `本茬祈福 +${Number(plot.blessingPct)}%` : '';
  }

  /** 名字下面那行：还要多久，或者现在该做什么。 */
  U.plotTime = (plot, now) => {
    const left = E.plotRemaining(plot, now);
    return {
      ready: '已成熟',
      issue: left > 0 ? `已暂停 · ${U.fmtTime(left)}` : '处理后可收',
      growing: `${U.fmtTime(left)} 后成熟`,
    }[E.plotStatus(plot, now)];
  };

  function plotCard(plot, index, now, seed) {
    const status = E.plotStatus(plot, now);
    const hook = `data-plot-index="${index}"`;
    if (status === 'empty') {
      return U.unit({
        hook, index, state: 'empty', tag: '空地', art: A.soil('unit-art'),
        name: '等着播种', time: `<span>会种下${U.esc(D.productName(seed.id))}</span>`,
        action: U.btn(`播种${U.price(seed.cost)}`, 'plant-plot', { index }, { kind: 'wide' }),
      });
    }
    const [fix, icon] = FIXES[plot.issue] || ['照料', 'leaf'];
    const action = {
      ready: () => U.btn('收获', 'harvest-plot', { index }, { kind: 'primary wide', icon: 'basket' }),
      issue: () => U.btn(fix, 'fix-plot', { index }, { kind: 'warn wide', icon }),
      growing: () => U.btn(plot.fertilized ? '已施肥' : `施肥${U.price(C.fertilizerCost)}`, 'fertilize-plot', { index }, { kind: 'wide', disabled: plot.fertilized }),
    }[status]();
    return U.unit({
      hook, index, state: status, tag: { ready: '可收', issue: plot.issue, growing: '生长中' }[status],
      art: A.plant(plot.crop, E.plotProgress(plot, now), 'unit-art'),
      clear: { action: 'clear-plot', title: '清理这块地，种子不退钱' },
      name: D.productName(plot.crop), time: `<span data-plot-time>${U.plotTime(plot, now)}</span>`, note: U.esc(blessing(plot)),
      bar: U.bar(E.plotProgress(plot, now) * 100, 'data-plot-bar'), action,
    });
  }

  U.farm = (state, ui) => {
    const now = window.YYZ_NOW();
    const { level, xp, next, progress } = E.levels(state).farm;
    let seed = D.byId(D.CROPS, ui.seed);
    if (!seed || seed.level > level) seed = D.CROPS[0];
    ui.seed = seed.id;

    const seeds = D.CROPS.map((crop) => {
      const locked = level < crop.level;
      return `<button class="pick ${seed.id === crop.id ? 'is-on' : ''}" type="button" data-action="select-seed" data-seed="${crop.id}"${locked ? ' disabled' : ''} aria-pressed="${seed.id === crop.id}">
        ${U.token(crop.id, 'pick-art')}<b>${U.esc(D.productName(crop.id))}</b>
        <small>${locked ? `Lv.${crop.level} 解锁` : `${U.span(crop.growMs)} · ${crop.yield} 份`}</small>${U.price(crop.cost)}
      </button>`;
    }).join('');

    const plots = state.plots.map((plot, index) => plotCard(plot, index, now, seed)).join('')
      + U.expandTile(state, 'plot', { name: '扩建田垄', list: state.plots, first: C.initialPlots, max: C.maxPlots, level, at: '农场' });

    return U.poster({
      page: 'farm', tag: `农场 Lv.${level}`, title: '农场', sub: '选好种子，点空地种下', progress,
      stats: [['经验', next ? `${xp} / ${next}` : xp], ['田垄', `${state.plots.length} / ${C.maxPlots}`], ['田地', `Lv.${state.upgrades?.field?.level || 0}`]],
    }) + U.panel({ title: '种子', meta: `已选 ${U.esc(D.productName(seed.id))}`, cls: 'picks', body: `<div class="pick-row" data-keep="seeds">${seeds}</div>` })
      + `<div class="cols">${U.panel({
        title: '田垄', cls: 'field', body: `<div class="units">${plots}</div>`,
        actions: U.btn('一键照料', 'farm-care-all', null, { kind: 'small', icon: 'leaf' }) + U.btn('一键收获', 'farm-harvest-all', null, { kind: 'primary small', icon: 'basket' }),
      })}<aside class="side">${U.upgrade(state, 'field')}</aside></div>`;
  };
})();
