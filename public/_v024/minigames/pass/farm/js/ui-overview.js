/*
 * 总览页：四时农庄图 + 今日庄务 + 四套系统的入口卡。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;

  function farmSummary(state, now) {
    let ready = 0, issue = 0, empty = 0, growing = 0;
    state.plots.forEach(function (p) {
      const s = E.plotStatus(p, now);
      if (s === 'ready') ready += 1;
      else if (s === 'issue') issue += 1;
      else if (s === 'empty') empty += 1;
      else growing += 1;
    });
    const parts = [];
    if (ready) parts.push(ready + ' 块可收');
    if (issue) parts.push(issue + ' 块需照料');
    if (growing) parts.push(growing + ' 块在长');
    if (empty) parts.push(empty + ' 块待播种');
    if (!parts.length) parts.push('田垄安静');
    const short = [];
    if (ready) short.push(ready + ' 块可收');
    if (issue) short.push(issue + ' 块待照料');
    if (growing) short.push(growing + ' 块在长');
    if (empty) short.push(empty + ' 块待播种');
    return { ready: ready, issue: issue, empty: empty, growing: growing, line: parts.join(' · '), short: short.join(' · ') || '田里正在长' };
  }

  function ranchSummary(state) {
    let ready = 0, producing = 0, hungry = 0, empty = 0;
    state.pens.forEach(function (p) {
      if (!p.animalId) empty += 1;
      else if (p.state === 'ready') ready += 1;
      else if (p.state === 'producing') producing += 1;
      else if (p.state === 'hungry') hungry += 1;
    });
    const parts = [];
    if (ready) parts.push(ready + ' 份可收');
    if (hungry) parts.push(hungry + ' 栏待喂');
    if (producing) parts.push(producing + ' 栏在产');
    if (!parts.length) parts.push('畜栏静候新成员');
    const short = [];
    if (ready) short.push(ready + ' 份可收');
    if (hungry) short.push(hungry + ' 栏待喂');
    if (producing) short.push(producing + ' 栏在产');
    return { ready: ready, producing: producing, hungry: hungry, empty: empty, line: parts.join(' · '), short: short.join(' · ') || '畜栏安静' };
  }

  function pondSummary(state) {
    let ready = 0, growing = 0, empty = 0;
    state.ponds.forEach(function (p) {
      if (!p.speciesId) empty += 1;
      else if (p.state === 'ready') ready += 1;
      else if (p.state === 'growing') growing += 1;
    });
    const parts = [];
    if (ready) parts.push(ready + ' 塘可起网');
    if (growing) parts.push(growing + ' 塘鱼在长');
    if (!parts.length) parts.push('塘面平静');
    const short = [];
    if (ready) short.push(ready + ' 塘可起网');
    if (growing) short.push(growing + ' 塘在长');
    return { ready: ready, growing: growing, empty: empty, line: parts.join(' · '), short: short.join(' · ') || '塘面平静' };
  }

  function innSummary(state) {
    let waiting = 0, eating = 0;
    state.orders.forEach(function (o) {
      if (!o) return;
      if (o.phase === 'waiting') waiting += 1;
      else if (o.phase === 'eating') eating += 1;
    });
    let line = '灶火温着，等客上门';
    if (waiting) line = waiting + ' 位食客在等';
    else if (eating) line = eating + ' 位正在用餐';
    return { waiting: waiting, eating: eating, line: line, short: waiting ? waiting + ' 席在等' : (eating ? eating + ' 席用餐' : '等客上门') };
  }

  function taskPanel(state) {
    const tasks = E.tasks(state);
    const allDone = E.allTasksDone(state);
    const daily = state.daily || {};
    const weather = daily.weather || { name: '', desc: '' };
    const season = daily.season || { name: '', desc: '' };
    let rows = '';
    tasks.forEach(function (t) {
      const diffName = t.difficulty === 3 ? '难' : t.difficulty === 2 ? '中' : '易';
      const canClaim = t.done && !t.claimed;
      let btn;
      if (t.claimed) {
        btn = '<span class="task-claimed">已领</span>';
      } else if (canClaim) {
        btn = '<button class="btn btn-primary btn-sm" type="button" data-action="claim-task" data-task="' + t.id + '">领 +' + t.reward + '</button>';
      } else {
        btn = '<span class="task-reward-tag">+' + t.reward + '</span>';
      }
      rows += '<li class="task-item ' + (t.done ? 'is-done' : '') + ' task-diff-' + t.difficulty + '">' +
        '<span class="task-mark">' + (t.done ? U.icon('check') : '') + '</span>' +
        '<span class="task-copy"><b>' + U.esc(t.label) + '<i class="task-diff">难度·' + diffName + '</i></b><small>' + U.esc(t.detail) + '</small></span>' +
        '<span class="task-count"><b>' + t.count + '</b><em>/' + t.target + '</em></span>' +
        '<span class="task-claim">' + btn + '</span>' +
      '</li>';
    });
    let claimText = '领取';
    let claimClass = 'btn-primary';
    let disabled = false;
    if (daily.claimed) {
      claimText = '已领取';
      claimClass = 'btn-ghost';
      disabled = true;
    } else if (!allDone) {
      claimText = '待完成';
      claimClass = 'btn-ghost';
      disabled = true;
    }
    return '<aside class="panel task-panel">' +
      '<div class="task-head">' +
        '<div><span class="panel-kicker">DAILY NOTES</span><h2 class="panel-title">今日庄务</h2></div>' +
        '<span class="task-weather">' + U.icon('sun') + U.esc((season.name ? season.name + ' · ' : '') + (weather.name || '晴')) + '</span>' +
      '</div>' +
      '<p class="task-motto"><span>' + U.esc(weather.desc || D.WORLD.motto) + '</span><i class="scroll-mini">上下滑动</i></p>' +
      '<div class="task-list-wrap"><ul class="task-list">' + rows + '</ul></div>' +
      '<div class="task-reward">' +
        '<div><span>完成全部庄务</span><b>+' + (E.TASK_BONUS || 80) + ' 缘元</b></div>' +
        '<button class="btn ' + claimClass + ' btn-sm" type="button" data-action="claim-daily"' + (disabled ? ' disabled' : '') + '>' + claimText + '</button>' +
      '</div>' +
      '<p class="task-note">共 ' + daily.tasks.length + ' 项 · 清单内上下滑动 · 凌晨 4 点轮换</p>' +
    '</aside>';
  }

  function pin(key, title, line, icon) {
    return '<button class="map-pin pin-' + key + '" type="button" data-nav="' + key + '">' +
      '<span class="pin-dot">' + U.icon(icon) + '</span>' +
      '<span class="pin-copy"><b>' + title + '</b><em>' + line + '</em></span>' +
    '</button>';
  }

  function systemCard(o) {
    return '<button class="system-card tone-' + o.tone + '" type="button" data-nav="' + o.nav + '">' +
      '<span class="sys-watermark" aria-hidden="true">' + o.watermark + '</span>' +
      '<span class="sys-top"><span class="sys-icon">' + U.icon(o.icon) + '</span><span class="sys-index">' + o.index + '</span><span class="sys-arrow">' + U.icon('arrow') + '</span></span>' +
      '<span class="sys-title"><b>' + o.title + '</b><small>' + o.en + '</small></span>' +
      '<span class="sys-desc">' + o.desc + '</span>' +
      '<span class="sys-meta">' + o.meta + '</span>' +
      '<span class="sys-status"><i></i>' + o.status + '</span>' +
    '</button>';
  }

  function climateCard(state) {
    const daily = state.daily || {};
    const w = daily.weather || {};
    const s = daily.season || {};
    const pct = (n) => (Number(n) > 0 ? '+' + Number(n) + '%' : Number(n) < 0 ? Number(n) + '%' : '0%');
    const fB = E.upgradeBonus(state, 'field');
    const rB = E.upgradeBonus(state, 'ranch');
    const pB = E.upgradeBonus(state, 'pond');
    return '<section class="panel climate-card">' +
      '<div class="climate-head"><span class="panel-kicker">SEASON & WEATHER</span><div class="climate-tags">' +
        '<span class="climate-pill">' + U.esc(s.name || '四时') + '</span><span class="climate-pill is-weather">' + U.esc(w.name || '晴') + '</span>' +
      '</div></div>' +
      '<p class="climate-desc">' + U.esc((s.desc || '') + (w.desc ? ' · ' + w.desc : '')) + '（每天 04:00 换天气，季节定期轮换）</p>' +
      '<div class="climate-grid">' +
        '<span><em>天气修正</em><b>作物 ' + pct(w.cropPct) + ' · 牧产 ' + pct(w.animalPct) + ' · 稀有 ' + pct(w.rarePct) + '</b></span>' +
        '<span><em>季节修正</em><b>作物 ' + pct(s.cropPct) + ' · 牧产 ' + pct(s.animalPct) + ' · 稀有 ' + pct(s.rarePct) + '</b></span>' +
        '<span><em>升级加成</em><b>田 +' + fB.yieldPct + '% · 栏 +' + rB.yieldPct + '% · 塘 +' + pB.yieldPct + '%</b></span>' +
      '</div>' +
    '</section>';
  }

  U.overview = function (state) {
    const now = Date.now();
    const levels = E.levels(state);
    const farm = farmSummary(state, now);
    const ranch = ranchSummary(state);
    const pond = pondSummary(state);
    const inn = innSummary(state);
    const unlockedSeeds = D.CROPS.filter(function (c) { return c.level <= levels.farm.level; }).length;

    const head = U.viewHead({
      eyebrow: 'YUANYUANZHUANG · ESTATE OVERVIEW',
      title: '庄园总览',
      seal: '掌柜 · 祀',
      sub: '田里种的，圈里养的，塘里游的，灶上做的，都汇进这一座庄子。',
      stats: [
        { label: '农场', value: 'Lv.' + levels.farm.level },
        { label: '养殖', value: '栏/塘合并' },
        { label: '加工台', value: ((state.processQueue || []).length) + ' 单在产' },
        { label: '客栈', value: levels.inn.name, accent: true }
      ]
    });

    const mapCard = '<section class="panel map-card">' +
      A.heroMap() +
      '<div class="map-shade"></div>' +
      '<div class="map-head"><span class="map-kicker">FOUR SEASONS ESTATE</span><h2>四时农庄图</h2><p>' + U.esc((state.daily && state.daily.season && state.daily.season.name ? state.daily.season.name + ' · ' : '') + (state.daily && state.daily.weather && state.daily.weather.name ? state.daily.weather.name : D.WORLD.weather)) + ' · ' + U.esc((state.daily && state.daily.weather && state.daily.weather.desc) || '庄里一切都在生长') + '</p></div>' +
      '<div class="map-pins">' +
        pin('farm', '农场', farm.short, 'farm') +
        pin('ranch', '养殖', ranch.short + ' · 含水产', 'ranch') +
        pin('inn', '客栈', inn.short, 'inn') +
      '</div>' +
      '<span class="map-caption">点选图中标记，直接前往</span>' +
    '</section>';

    const cards =
      systemCard({
        nav: 'farm', tone: 'farm', icon: 'farm', watermark: '田', index: '01', title: '农场', en: 'FARM',
        desc: '选种 · 照料 · 收获', meta: unlockedSeeds + ' 种作物 · ' + state.plots.length + '/' + C.maxPlots + ' 田垄', status: farm.line
      }) +
      systemCard({
        nav: 'ranch', tone: 'ranch', icon: 'ranch', watermark: '养', index: '02', title: '养殖', en: 'LIVESTOCK',
        desc: '栏舍 + 鱼塘 · 合并管理', meta: '陆养 ' + state.pens.filter(function (p) { return p.animalId; }).length + ' 栏 · 水产 ' + state.ponds.filter(function (p) { return p.speciesId; }).length + ' 塘', status: (ranch.line || '照料牲畜与鱼苗')
      }) +
      systemCard({
        nav: 'process', tone: 'process', icon: 'spark', watermark: '工', index: '03', title: '加工台', en: 'WORKSHOP',
        desc: '批量加工 · 标签必传', meta: ((state.processQueue || []).length) + ' 单在队列 · 高级优先', status: '批量定时生产半成品'
      }) +
      systemCard({
        nav: 'inn', tone: 'inn', icon: 'inn', watermark: '客', index: '04', title: '客栈', en: 'INN',
        desc: '备菜 · 出餐 · 待客', meta: '客栈评级 · ' + levels.inn.name, status: inn.line
      });

    const loop = [
      { n: '01', name: '农田', act: '种' },
      { n: '02', name: '牧场', act: '养' },
      { n: '03', name: '鱼塘', act: '捕' },
      { n: '04', name: '客栈', act: '烹' },
      { n: '05', name: '缘元', act: '再投入' }
    ];
    let flow = '';
    loop.forEach(function (step, index) {
      flow += '<span class="loop-step"><i>' + step.n + '</i><b>' + step.name + '</b><em>' + step.act + '</em></span>';
      if (index < loop.length - 1) flow += '<span class="loop-link">' + U.icon('chevron') + '</span>';
    });

    return '<div class="view view-overview">' + head +
      '<div class="hero-grid"><div class="hero-left">' + mapCard + climateCard(state) + '</div>' + taskPanel(state) + '</div>' +
      '<div class="system-grid">' + cards + '</div>' +
      '<section class="loop-band">' +
        '<div class="loop-band-title"><span class="panel-kicker">ESTATE LOOP</span><b>一桌饭的四时旅程</b></div>' +
        '<div class="loop-flow">' + flow + '</div>' +
        '<p>田里的玉米优先用普通粮喂养，牧产与菜蔬到加工台做成半成品进客栈；赚到的缘元再买种子与幼崽鱼苗。</p>' +
      '</section>' +
    '</div>';
  };
})();
