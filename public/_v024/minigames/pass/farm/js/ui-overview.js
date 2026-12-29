/*
 * 总览：今天的天时，四处产业各到了哪一步、现在能做什么，以及今日庄务。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const U = window.YYZ_UI;

  const count = (cells, state) => cells.filter((cell) => cell === state).length;

  /* 下面四个各出一处产业的概况。cells 是每个格子的状态：ready 可收、issue 要处理、busy 进行中、空字符串是空着。 */

  function farmBoard(state, now) {
    const cells = state.plots.map((plot) => ({ growing: 'busy', empty: '' }[E.plotStatus(plot, now)] ?? E.plotStatus(plot, now)));
    const [ready, issue, busy, empty] = ['ready', 'issue', 'busy', ''].map((name) => count(cells, name));
    const next = Math.min(...state.plots.filter((plot) => E.plotStatus(plot, now) === 'growing').map((plot) => plot.readyAt));
    let [title, action] = ['都在长', ''];
    if (ready) [title, action] = [`${ready} 块可以收`, U.btn('一键收获', 'farm-harvest-all', null, { kind: 'primary small' })];
    else if (issue) [title, action] = [`${issue} 块要照料`, U.btn('一键照料', 'farm-care-all', null, { kind: 'warn small' })];
    else if (empty) [title, action] = [`${empty} 块空着`, U.go('去播种', 'farm', 'small')];
    return { nav: 'farm', icon: 'farm', name: '农场', level: `Lv.${E.levels(state).farm.level}`, cells, title, action, note: noteOf(busy, '块在长', next) };
  }

  function ranchBoard(state) {
    const cells = [
      ...state.pens.map((pen) => (pen.animalId ? { ready: 'ready', hungry: 'issue' }[pen.state] || 'busy' : '')),
      ...state.ponds.map((pond) => (pond.speciesId ? (pond.state === 'ready' ? 'ready' : 'busy') : '')),
    ];
    const [ready, issue, busy, empty] = ['ready', 'issue', 'busy', ''].map((name) => count(cells, name));
    const next = Math.min(
      ...state.pens.filter((pen) => pen.animalId && pen.state === 'producing').map((pen) => pen.readyAt),
      ...state.ponds.filter((pond) => pond.speciesId && pond.state !== 'ready').map((pond) => pond.readyAt),
    );
    let [title, action] = ['都在养', ''];
    if (ready) [title, action] = [`${ready} 处可以收`, U.btn('一键收获', 'livestock-harvest-all', null, { kind: 'primary small' })];
    else if (issue) [title, action] = [`${issue} 栏等喂食`, U.btn('一键照料', 'livestock-care-all', null, { kind: 'warn small' })];
    else if (empty) [title, action] = [`${empty} 处空着`, U.go('去添置', 'ranch', 'small')];
    const levels = E.levels(state);
    return { nav: 'ranch', icon: 'paw', name: '养殖', level: `牧 ${levels.ranch.level} · 渔 ${levels.pond.level}`, cells, title, action, note: noteOf(busy, '处在养', next) };
  }

  function processBoard(state) {
    const queue = state.processQueue || [];
    const max = D.PROCESSING?.maxJobs || 12;
    const raw = Object.keys(D.PRODUCTS).filter((id) => D.PRODUCTS[id].processTo && state.inventory[id] > 0).length;
    const cells = Array.from({ length: max }, (_, index) => (index < queue.length ? (index ? 'busy' : 'ready') : ''));
    let [title, action] = ['加工台空着', U.go('去看看', 'process', 'small')];
    if (raw && queue.length < max) action = U.btn('一键排产', 'process-all', null, { kind: queue.length ? 'small' : 'primary small' });
    if (queue.length) title = `${queue.length} 单在做`;
    else if (raw) title = `${raw} 种原料待加工`;
    return { nav: 'process', icon: 'process', name: '加工', level: `${queue.length} / ${max} 单`, cells, title, action, note: queue.length ? noteOf(queue.length, '单', queue[0].doneAt, '这一单还要') : '做成半成品才能进客栈' };
  }

  function innBoard(state) {
    const cells = Array.from({ length: E.innSlots(state) }, (_, index) => ({ waiting: 'issue', eating: 'busy' }[state.orders[index]?.phase] || ''));
    const waiting = count(cells, 'issue');
    const batch = state.daily?.batch || {};
    const [can, least] = [E.makeableFoods(state).length, E.minDishesToOpen()];
    let title = batch.active ? '营业中' : '等着开张';
    let action = U.go('去客栈', 'inn', 'small');
    if (waiting) [title, action] = [`${waiting} 位在等菜`, U.go('去上菜', 'inn', 'warn small')];
    else if (!batch.active && can >= least) action = U.btn('开始营业', 'start-batch', null, { kind: 'primary small' });
    const note = batch.active ? `已接待 ${batch.served} / ${batch.total} 位` : `能做 ${can} 道菜，开张要 ${least} 道`;
    return { nav: 'inn', icon: 'inn', name: '客栈', level: E.levels(state).inn.name, cells, title, action, note };
  }

  /** “3 块在长 · 最快 02:15”。 */
  function noteOf(amount, unit, due, label = '最快') {
    if (!amount) return '';
    const left = Number.isFinite(due) ? `${label} <b data-due="${due}">${U.fmtTime(due - window.YYZ_NOW())}</b>` : '';
    return label === '最快' ? `${amount} ${unit}${left ? ` · ${left}` : ''}` : left;
  }

  const boardCard = ({ nav, icon, name, level, cells, title, action, note }) => `<article class="board" data-page="${nav}">
    <button class="board-open" type="button" data-nav="${nav}" aria-label="去${name}"></button>
    <header>${U.icon(icon)}<b>${name}</b><span>${U.esc(level)}</span></header>
    <strong>${title}</strong>
    <div class="cells" aria-hidden="true">${cells.map((cell) => `<i class="${cell ? `is-${cell}` : ''}"></i>`).join('')}</div>
    <footer><small>${note}</small>${action}</footer>
  </article>`;

  function tasksPanel(state) {
    const tasks = E.tasks(state);
    const done = tasks.filter((task) => task.done).length;
    const rows = tasks.map((task) => {
      let reward = U.price(task.reward);
      if (task.claimed) reward = '<span class="task-got">已领</span>';
      else if (task.done) reward = U.btn(`领取${U.price(task.reward)}`, 'claim-task', { task: task.id }, { kind: 'primary small' });
      return `<li class="task ${task.done ? 'is-done' : ''}">
        <span class="task-copy"><b>${U.esc(task.label)}</b><small>${U.esc(task.detail)}</small></span>
        <span class="task-side"><em>${task.count}/${task.target}</em>${reward}</span>
        ${U.bar((task.count / task.target) * 100)}
      </li>`;
    }).join('');
    const claimed = state.daily?.claimed;
    const bonus = U.btn(claimed ? '已领取' : `领取${U.price(E.TASK_BONUS || 80)}`, 'claim-daily', null, { kind: 'foil', disabled: claimed || !E.allTasksDone(state) });
    return U.panel({
      title: '今日庄务', meta: `${done} / ${tasks.length}`, cls: 'tasks',
      body: `<ul class="task-list">${rows}</ul><footer class="task-bonus"><span><b>全部做完再领一份</b><small>凌晨 4 点换新</small></span>${bonus}</footer>`,
    });
  }

  U.overview = (state) => {
    const now = window.YYZ_NOW();
    const { season = {}, weather = {} } = state.daily || {};
    const climate = E.climate(state);
    const poster = U.poster({
      page: 'overview',
      tag: `${season.name || '四时'} · ${weather.name || '晴'}`,
      title: '庄园总览',
      sub: weather.desc || season.desc || '庄里一切都在生长',
      stats: [['作物', U.signed(climate.cropPct)], ['牧产', U.signed(climate.animalPct)], ['稀有', U.signed(climate.rarePct)]],
    });
    const boards = [farmBoard(state, now), ranchBoard(state), processBoard(state), innBoard(state)].map(boardCard).join('');
    return `${poster}<div class="cols is-wide"><div class="boards">${boards}</div>${tasksPanel(state)}</div>`;
  };
})();
