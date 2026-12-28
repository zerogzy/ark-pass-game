/*
 * 加工台独立页面：批量定时生产线 + 队列优先级 + 品质标签必传 + 高级排产 / 喂养低级说明。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const U = window.YYZ_UI;
  const nowSynced = () => (window.YYZ_NOW ? window.YYZ_NOW() : Date.now());

  function tagText(fine, premium, total) {
    const f = Number(fine) || 0, p = Number(premium) || 0;
    const plain = Math.max(0, (total || 0) - f - p);
    const parts = [];
    if (p) parts.push('优质×' + p);
    if (f) parts.push('精良×' + f);
    if (!p && !f) parts.push('普通×' + (total || 0));
    else if (plain) parts.push('普通×' + plain);
    return parts.join(' · ');
  }

  function tagPills(fine, premium, total) {
    const f = Number(fine) || 0, p = Number(premium) || 0;
    const plain = Math.max(0, (total || 0) - f - p);
    let s = '';
    if (p) s += '<span class="tag-pill p">优质 ' + p + '</span>';
    if (f) s += '<span class="tag-pill f">精良 ' + f + '</span>';
    if (!p && !f || plain > 0) s += '<span class="tag-pill n">普通 ' + plain + '</span>';
    return s;
  }

  function runningCard(head, now) {
    if (!head) {
      return '<div class="process-idle">' +
        '<div class="process-idle-ico">' + U.icon('spark') + '</div>' +
        '<b>加工台当前空闲</b><p>从右侧挑原料排产，批量工单会按「高级材料优先」依次开工。</p>' +
      '</div>';
    }
    const pName = D.productName(head.productId);
    const oName = D.productName(head.outId);
    const remain = Math.max(0, head.doneAt - now);
    const pct = Math.min(100, Math.max(0, Math.round((1 - remain / Math.max(1, head.timeMs)) * 100)));
    return '<div class="running-card" data-process-head="' + head.id + '">' +
      '<div class="running-head"><span class="prio-badge run">正在批量生产</span><span class="running-total">工单 #' + head.id + ' · ' + head.count + ' 份</span></div>' +
      '<div class="running-flow">' +
        '<span class="flow-node">' + U.token(head.productId, 'flow-token') + '<b>' + U.esc(pName) + ' ×' + head.count + '</b><small>投入原料</small></span>' +
        '<span class="flow-arrow">→</span>' +
        '<span class="flow-node out">' + U.token(head.outId, 'flow-token') + '<b>' + U.esc(oName) + ' ×' + head.count + '</b><small>产出半成品</small></span>' +
      '</div>' +
      '<div class="process-meter"><i data-process-bar style="width:' + pct + '%"></i></div>' +
      '<div class="process-line"><span>投入标签：' + U.esc(tagText(head.fine, head.premium, head.count)) + '</span><b data-process-time>剩余 ' + U.fmtTime(remain) + '</b></div>' +
      '<p class="process-guarantee">标签承诺：以上 ' + (head.premium || head.fine ? '高级品质标签' : '原料标签') + ' 将在完工时 1:1 全部转到「' + U.esc(oName) + '」。</p>' +
    '</div>';
  }

  function queueRows(queue) {
    const rest = queue.slice(1);
    if (!rest.length) return '<p class="process-empty">暂无排队工单，右侧排产后会自动按高级优先排序。</p>';
    return rest.map(function (j, idx) {
      const isPrio = (Number(j.prio) || 0) > 0;
      return '<div class="queue-item">' +
        '<span class="queue-pos">' + (idx + 1) + '</span>' +
        '<div class="queue-main"><b>' + U.esc(D.productName(j.productId)) + ' → ' + U.esc(D.productName(j.outId)) + ' ×' + j.count + '</b>' +
          '<small>产出标签：' + U.esc(tagText(j.fine, j.premium, j.count)) + '</small></div>' +
        (isPrio ? '<span class="prio-badge">高级优先</span>' : '<span class="prio-badge plain">普通</span>') +
        '<span class="queue-time">' + Math.ceil(j.timeMs / 1000) + '秒</span>' +
      '</div>';
    }).join('');
  }

  function recipeRows(state) {
    const P = D.PROCESSING || {};
    const unitSec = Math.round((P.unitTimeMs || 4000) / 1000);
    let rows = '';
    Object.keys(D.PRODUCTS).forEach(function (id) {
      const p = D.PRODUCTS[id];
      if (!p.processTo) return;
      const have = state.inventory[id] || 0;
      if (have <= 0) return;
      const q = (state.quality && state.quality[id]) || { fine: 0, premium: 0 };
      const plain = Math.max(0, have - (q.fine || 0) - (q.premium || 0));
      const prioFirst = (q.premium || q.fine) ? '<span class="prio-badge">优先用高级料</span>' : '';
      rows += '<div class="rec-row">' +
        '<div class="rec-top">' + U.token(id, 'bag-token') +
          '<div class="rec-copy"><b>' + U.esc(p.name) + ' <em>库存 ' + have + '</em></b>' +
          '<small>→ 加工成 <strong>' + U.esc(D.productName(p.processTo)) + '</strong> · ' + unitSec + ' 秒/份 · 本批约 ' + (have * unitSec) + ' 秒</small>' +
          '<div class="rec-tags">' + tagPills(q.fine, q.premium, have) + (plain ? '' : '') + '</div></div>' +
        '</div>' +
        '<div class="rec-btns">' + prioFirst +
          '<button class="btn btn-line btn-sm" type="button" data-action="process-item" data-id="' + id + '" data-count="1">排 1 份</button>' +
          '<button class="btn btn-line btn-sm" type="button" data-action="process-item" data-id="' + id + '" data-count="' + Math.min(have, 10) + '">排 ' + Math.min(have, 10) + ' 份</button>' +
          '<button class="btn btn-primary btn-sm" type="button" data-action="process-item" data-id="' + id + '" data-count="' + have + '">全部 ' + have + '</button>' +
        '</div>' +
      '</div>';
    });
    if (!rows) rows = '<p class="process-empty">仓库里还没有可加工的原料，先去农场收获或养殖收获吧。</p>';
    return rows;
  }

  U.processDesk = function (state) {
    const now = nowSynced();
    const P = D.PROCESSING || {};
    const maxJobs = P.maxJobs || 12;
    const queue = Array.isArray(state.processQueue) ? state.processQueue : [];
    const unitSec = Math.round((P.unitTimeMs || 4000) / 1000);

    const head = U.viewHead({
      eyebrow: 'PROCESSING WORKSHOP · 加工台',
      title: '加工台',
      seal: '工坊 · 匠',
      sub: '定时批量生产半成品；高级原料优先进炉，品质标签必定随料传到。',
      stats: [
        { label: '生产中批次', value: queue.length ? 1 : 0, accent: true },
        { label: '排队工单', value: Math.max(0, queue.length - 1) },
        { label: '队列上限', value: maxJobs + ' 单' }
      ]
    });

    const ruleBar = '<div class="process-rule-bar">' +
      '<span>高级优先：排产时优先消耗优质/精良单位并优先排产高占比工单</span>' +
      '<span>标签必传：投入的高级标签 1:1 转成同标签半成品</span>' +
      '<span>喂养省料：畜牧喂玉米优先消耗普通（无标签）原料</span>' +
    '</div>';

    const board = '<section class="panel line-board">' +
      '<div class="panel-head"><div><span class="panel-kicker">BATCH PRODUCTION</span><div class="panel-title-row"><h2 class="panel-title">生产线与排队队列</h2><span class="panel-meta">' + queue.length + ' / ' + maxJobs + ' 单</span></div></div>' +
        '<div class="panel-actions"><button class="btn btn-primary btn-sm" type="button" data-action="process-all"' + (queue.length >= maxJobs ? ' disabled' : '') + '>一键排产（高级优先）</button></div>' +
      '</div>' +
      '<div class="panel-pad">' + runningCard(queue[0], now) + '</div>' +
      '<div class="queue-head"><b>排队列表</b><span>按高级标签占比自动排序（不打断正在生产的一单）</span></div>' +
      '<div class="queue-list">' + queueRows(queue) + '</div>' +
    '</section>';

    const recipes = '<section class="panel recipe-board">' +
      '<div class="panel-head compact"><div><span class="panel-kicker">RAW MATERIALS</span><h2 class="panel-title">原料排产</h2></div><span class="panel-meta">' + unitSec + ' 秒/份</span></div>' +
      '<p class="process-rec-note">带品质标签的原料会优先投入加工，产出的半成品必定带同样数量的优质/精良标签。</p>' +
      '<div class="rec-list">' + recipeRows(state) + '</div>' +
    '</section>';

    return '<div class="view view-process">' + head + ruleBar + '<div class="process-layout">' + board + recipes + '</div></div>';
  };
})();
