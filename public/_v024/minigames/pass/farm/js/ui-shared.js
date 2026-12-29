/*
 * 各页共用的零件：海报、面板、按钮、格子卡、升级面板，以及数值格式和安全文本。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI = {};

  /** 每页海报上值守的干员，立绘在 assets/cast/。 */
  const KEEPERS = { overview: '黍', farm: '调香师', ranch: '豆苗', process: '梅尔', inn: '余', friends: '能天使' };

  U.esc = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  U.fmtTime = (ms) => {
    if (!ms || ms <= 0) return '00:00';
    const total = Math.ceil(ms / 1000);
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  };

  /** 价钱旁边写的时长：2 分钟、2.5 分钟、30 秒。 */
  U.span = (ms) => (ms >= 60000 ? `${Number((ms / 60000).toFixed(1))} 分钟` : `${Math.round(ms / 1000)} 秒`);

  U.money = (value) => (value >= 100000 ? `${(value / 10000).toFixed(2)}万` : Number(value || 0).toLocaleString('en-US'));

  /** 带正负号的百分比。 */
  U.signed = (value) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(Number(value) || 0)}%`;

  U.icon = (name, cls) => A.icon(name, cls);
  U.token = (id, cls) => A.token(id, cls);

  /** 缘元价钱，前面带金币。 */
  U.price = (value) => `<span class="price"><i class="coin-mark" aria-hidden="true"></i>${U.money(value)}</span>`;

  const attrs = (data) => Object.entries(data || {}).map(([key, value]) => ` data-${key}="${U.esc(value)}"`).join('');

  /** 按钮。label 可以带标签；data 写成 data-*；kind 是 primary、foil、warn、ghost 这几种样子。 */
  U.btn = (label, action, data, { kind = '', icon = '', disabled = false, title = '' } = {}) => {
    const hint = title ? ` title="${U.esc(title)}" aria-label="${U.esc(title)}"` : '';
    return `<button class="btn ${kind}" type="button" data-action="${action}"${attrs(data)}${disabled ? ' disabled' : ''}${hint}>${icon ? U.icon(icon) : ''}${label}</button>`;
  };

  U.go = (label, view, kind = '') => `<button class="btn ${kind}" type="button" data-nav="${view}">${label}</button>`;

  /** 页头海报：印刷底色、值守的干员，压在下面的一条黑色数字栏。progress 是 0–1 的经验进度。 */
  U.poster = ({ page, tag, title, sub, stats, progress = null }) => `<section class="poster" data-page="${page}">
    <span class="poster-print" aria-hidden="true"></span>
    <span class="poster-cast"><img src="${A.pictureUrl(`cast/${page}`)}" alt="" draggable="false"></span>
    <span class="poster-duty" aria-hidden="true">值守 · ${KEEPERS[page]}</span>
    <div class="poster-copy"><span class="poster-tag">${U.esc(tag)}</span><h1>${U.esc(title)}</h1><p>${U.esc(sub)}</p></div>
    <div class="poster-foot">
      ${progress === null ? '' : `<i class="poster-xp" style="width:${Math.round(progress * 100)}%"></i>`}
      ${stats.map(([label, value]) => `<span><small>${U.esc(label)}</small><b>${U.esc(value)}</b></span>`).join('')}
    </div>
  </section>`;

  U.panel = ({ title, meta = '', actions = '', body, cls = '' }) => `<section class="panel ${cls}">
    <header class="panel-head"><h2>${title}</h2>${meta ? `<span class="panel-meta">${meta}</span>` : ''}${actions ? `<div class="panel-actions">${actions}</div>` : ''}</header>
    ${body}
  </section>`;

  U.empty = (icon, title, text) => `<div class="empty">${U.icon(icon)}<b>${title}</b><span>${text}</span></div>`;

  /** 切角小标签。tone：ready 可收，issue 要处理，其余是平常颜色。 */
  U.tag = (text, tone = '') => `<span class="tag ${tone ? `is-${tone}` : ''}">${U.esc(text)}</span>`;

  U.bar = (pct, hook = '', cls = '') => `<div class="bar ${cls}"><i ${hook} style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>`;

  /**
   * 田、栏、塘共用的格子卡：上面是画面，中间名字和倒计时，下面一条进度和按钮。
   * hook 是 app.js 用来实时更新的 data-*；clear 是右上角“清空”的动作。
   */
  U.unit = ({ hook, index, state, tag, art, clear, name, time, note = '', bar = '', action = '' }) => `<article class="unit is-${state}" ${hook}>
    <div class="unit-scene"><i class="unit-no" aria-hidden="true">${String(index + 1).padStart(2, '0')}</i>${U.tag(tag, state)}
      ${clear ? `<button class="unit-clear" type="button" data-action="${clear.action}" data-index="${index}" title="${clear.title}" aria-label="${clear.title}">${U.icon('x')}</button>` : ''}
      ${art}
    </div>
    <div class="unit-copy"><b>${U.esc(name)}</b>${time}${note ? `<small>${note}</small>` : ''}</div>
    ${bar}${action}
  </article>`;

  /** 扩建：排在格子最后的虚线卡。到头了就不显示。 */
  U.expandTile = (state, kind, { name, list, first, max, level, at }) => {
    const total = list.length + (state.builds || []).filter((build) => build.kind === kind).length;
    const building = total - list.length;
    const conf = D.EXPAND[kind];
    const done = building ? `<small class="unit-building">${U.icon('clock')}${building} 处施工中</small>` : '';
    if (total >= max) return done ? `<div class="unit is-build">${done}</div>` : '';
    const need = conf.needLevels[total - first];
    const locked = level < need;
    return `<button class="unit is-build" type="button" data-action="farm-expand" data-kind="${kind}"${locked ? ' disabled' : ''}>
      ${U.icon(locked ? 'lock' : 'plus')}<b>${name}</b>${locked ? `<small>${at} Lv.${need} 解锁</small>` : U.price(conf.prices[total - first])}${done}
    </button>`;
  };

  const UPGRADES = {
    field: { title: '田地升级', at: '农场', key: 'farm' },
    ranch: { title: '畜栏升级', at: '牧场', key: 'ranch' },
    pond: { title: '鱼塘升级', at: '鱼塘', key: 'pond' },
    inn: { title: '客栈升级', at: '', key: 'inn' },
  };

  /** 升级面板：五格等级、现在的加成、下一级的价钱和条件。 */
  U.upgrade = (state, kind) => {
    const { title, at, key } = UPGRADES[kind];
    const up = state.upgrades?.[kind] || { level: 0, busyUntil: 0 };
    const def = E.upgradeDef(kind, up.level + 1);
    const inn = kind === 'inn';
    const bonus = inn ? E.innBonus(state) : E.upgradeBonus(state, kind);
    const facts = inn ? [['桌位', E.innSlots(state)], ['耐心', U.signed(bonus.patiencePct)], ['小费', U.signed(bonus.tipPct)]]
      : [['产量', U.signed(bonus.yieldPct)], ['稀有', U.signed(bonus.rarePct)]];
    const left = up.busyUntil - window.YYZ_NOW();
    let action = '<p class="upgrade-need">已经升满了</p>';
    if (left > 0) action = `<p class="upgrade-need">${U.icon('clock')}施工中，还要 <b data-due="${up.busyUntil}">${U.fmtTime(left)}</b></p>`;
    else if (def) {
      const levels = E.levels(state);
      const met = inn ? levels.inn.index >= def.needRating : levels[key].level >= (def.needLevel || 0);
      const need = inn ? `评级「${D.RATINGS[def.needRating]?.name || '更高一档'}」` : `${at} Lv.${def.needLevel}`;
      action = `${U.btn(`升到 Lv.${def.level}${U.price(def.cost)}`, 'upgrade-start', { kind }, { kind: 'primary wide', disabled: !met || state.yuan < def.cost })}
        <p class="upgrade-need ${met ? '' : 'is-short'}">需要${need} · 施工 ${U.span(def.timeMs || 0)}</p>`;
    }
    const cells = Array.from({ length: 5 }, (_, step) => `<i class="${step < up.level ? 'is-on' : ''}"></i>`).join('');
    return U.panel({
      title, meta: `Lv.${up.level} / 5`, cls: 'upgrade',
      body: `<div class="level-cells" aria-hidden="true">${cells}</div>
        <dl class="facts">${facts.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>${action}`,
    });
  };
})();
