/*
 * 好友与串门、收件箱。
 * 好友关系、拜访与偷菜都由服务端校验；这里只负责呈现服务端快照。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const U = window.YYZ_UI = window.YYZ_UI || {};
  const RULES = D.FRIEND_RULES || { stealMinPct: 5, stealMaxPct: 10, maxVisitors: 3 };

  // 有上传头像就盖在字上面，图片坏了会露出下面的字。
  function avatar(name, token) {
    const text = [...String(name || '?').replace(/^PASS-/, '')][0] || '?';
    const image = /^[\w-]{8,64}$/.test(token || '') ? '<img src="../api/avatar/' + token + '" alt="" draggable="false" onerror="this.remove()">' : '';
    return '<span class="friend-avatar">' + U.esc(text.toUpperCase()) + image + '</span>';
  }

  function formatTime(ms) {
    if (!ms) return '';
    try {
      return new Date(ms).toLocaleString('zh-CN', {
        month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit',
      });
    } catch (err) {
      return '';
    }
  }

  function plotStatus(plot, now) {
    if (!plot.crop) return { key: 'empty', label: '空田' };
    if (plot.issue) return { key: 'issue', label: '照料中 · ' + plot.issue };
    if (now >= plot.readyAt) return { key: 'ready', label: '已成熟' };
    return { key: 'growing', label: '生长中 · ' + U.fmtTime(plot.readyAt - now) };
  }

  function visitorText(plot) {
    const visitors = Array.isArray(plot.visitors) ? plot.visitors : [];
    if (!visitors.length) return '还没有朋友来访';
    return visitors.map(function (item) {
      return (item.label || '好友') + ' +' + item.pct + '%';
    }).join(' · ');
  }

  function friendRow(row, mode) {
    let actions = '';
    if (mode === 'friend') {
      actions = '<button class="btn btn-primary btn-sm" type="button" data-action="friend-visit" data-player="' + U.esc(row.id) + '">' + U.icon('arrow') + '去串门</button>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="friend-remove" data-player="' + U.esc(row.id) + '">删除好友</button>';
    } else if (mode === 'incoming') {
      actions = '<button class="btn btn-primary btn-sm" type="button" data-action="friend-accept" data-player="' + U.esc(row.id) + '">同意</button>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="friend-reject" data-player="' + U.esc(row.id) + '">拒绝</button>';
    } else {
      actions = '<span class="friend-wait">等待对方同意</span>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="friend-remove" data-player="' + U.esc(row.id) + '">撤回</button>';
    }
    return '<li class="friend-row">' + avatar(row.label, row.avatar) +
      '<div class="friend-copy"><b>' + U.esc(row.label) + '</b><small>' + U.esc(row.id) + '</small></div>' +
      '<div class="friend-row-actions">' + actions + '</div></li>';
  }

  function visitView(visit, ui) {
    const now = window.YYZ_NOW();
    const stats = [
      { label: '农场', value: 'Lv.' + visit.levels.farm },
      { label: '牧场', value: 'Lv.' + visit.levels.ranch },
      { label: '鱼塘', value: 'Lv.' + visit.levels.pond },
      { label: '客栈', value: visit.levels.inn, accent: true },
    ];
    let cards = '';
    visit.plots.forEach(function (plot) {
      const status = plotStatus(plot, now);
      const visitors = Array.isArray(plot.visitors) ? plot.visitors : [];
      const already = visitors.some(function (item) { return item.mine; });
      const full = visitors.length >= RULES.maxVisitors;
      const token = plot.crop ? U.token(plot.crop) : U.icon('farm');
      let action = '';
      if (!plot.crop) action = '<span class="visit-note">空地 · 等待播种</span>';
      else if (status.key === 'issue') action = '<span class="visit-note">主人忙着照料</span>';
      else if (status.key !== 'ready') action = '<span class="visit-note">还没成熟</span>';
      else if (already) action = '<span class="visit-note">本轮已经摘过</span>';
      else if (full) action = '<span class="visit-note is-warn">这片作物所剩无几，给主人留点吧～</span>';
      else {
        action = '<button class="btn btn-primary btn-sm" type="button" data-action="steal-plot" data-index="' + plot.index + '" data-player="' + U.esc(visit.owner.id) + '">' + U.icon('leaf') + '摘 ' + RULES.stealMinPct + '–' + RULES.stealMaxPct + '%</button>';
      }
      cards += '<article class="visit-card tone-' + status.key + '">' +
        '<div class="visit-card-top"><span class="visit-token">' + token + '</span>' +
          '<div class="visit-card-title"><b>' + U.esc(plot.crop ? plot.cropName : '空田') + '</b><small>' + U.esc(status.label) + '</small></div>' +
        '</div>' +
        '<div class="visit-meta"><span>访客 ' + visitors.length + ' / ' + RULES.maxVisitors + '</span><span>下一茬祈福 +' + Number(plot.nextBlessPct || 0).toFixed(0) + '%</span></div>' +
        '<div class="visit-visitors">' + U.esc(visitorText(plot)) + '</div>' +
        '<div class="visit-action">' + action + '</div>' +
      '</article>';
    });
    return '<div class="page friends-page">' +
      U.viewHead({
        eyebrow: 'FRIEND VISIT · 好友串门',
        title: '拜访 ' + visit.owner.label,
        seal: '串门',
        sub: '每一次摘取都会为主人家下一茬作物留下祈福；同一块地最多接待 ' + RULES.maxVisitors + ' 位访客。',
        stats: stats,
      }) +
      '<div class="friends-toolbar"><button class="btn btn-ghost btn-sm" type="button" data-action="friend-back">' + U.icon('arrow') + '返回好友列表</button>' +
        '<span class="friend-wait">农庄号 ' + U.esc(visit.owner.id) + '</span></div>' +
      '<div class="visit-grid">' + cards + '</div>' +
      '<div class="friends-rule-panel"><b>串门规矩</b><ul>' +
        '<li>只有好友才能拜访：一方发申请，另一方同意后就是好友。</li>' +
        '<li>每次摘取成熟作物的 ' + RULES.stealMinPct + '%–' + RULES.stealMaxPct + '%（至少 1 份），每块地每轮最多三位不同访客。</li>' +
        '<li>被摘过的地块会在下一茬获得祈福，单独计算、每层最多 ' + RULES.maxBlessingPctPerLayer + '%，最多三层；主人收获时生效。</li>' +
        '<li>无论摘多摘少，都会给主人留下一封收件箱消息。</li>' +
      '</ul></div>' +
    '</div>';
  }

  U.friends = function (state, ui) {
    if (ui.visit) return visitView(ui.visit, ui);
    const data = ui.friendData;
    if (!data) {
      return '<div class="page friends-page">' +
        U.viewHead({ eyebrow: 'FRIEND NOTES', title: '好友', seal: '好友', sub: '正在读取好友列表…', stats: [] }) +
        '<div class="panel friends-loading">' + U.icon('users') + '<b>' + (ui.socialLoading ? '正在读取好友列表…' : '点一下「好友」重新载入。') + '</b></div>' +
      '</div>';
    }
    const friends = data.friends || [];
    const incoming = data.incoming || [];
    const outgoing = data.outgoing || [];
    function listBlock(title, rows, mode, empty) {
      return '<section class="panel friends-panel"><div class="panel-head"><div><span class="panel-kicker">FRIENDS</span><h2 class="panel-title">' + title + ' <em>' + rows.length + '</em></h2></div></div>' +
        (rows.length ? '<ul class="friend-list">' + rows.map(function (row) { return friendRow(row, mode); }).join('') + '</ul>' : '<div class="friend-empty">' + U.icon('users') + '<b>' + empty + '</b></div>') +
      '</section>';
    }
    return '<div class="page friends-page">' +
      U.viewHead({
        eyebrow: 'FRIEND NOTES · 好友',
        title: '好友',
        seal: '好友',
        sub: '发送好友申请，对方同意后即可互相串门、采摘作物，为下一茬留下祈福。',
        stats: [
          { label: '好友', value: friends.length + ' 人', accent: true },
          { label: '待处理', value: incoming.length + ' 人' },
          { label: '已发出', value: outgoing.length + ' 人' },
        ],
      }) +
      '<div class="friends-top">' +
        '<section class="panel friends-me">' +
          '<span class="panel-kicker">MY FARM ID</span>' +
          '<h2 class="panel-title">我的农庄号</h2>' +
          '<div class="my-farm-id"><code id="myFarmId">' + U.esc(data.self.farmId) + '</code><button class="btn btn-line btn-sm" type="button" data-action="copy-farm-id">复制</button></div>' +
          '<p>把农庄号发给朋友，对方发送好友申请，你同意后就会成为好友。</p>' +
        '</section>' +
        '<section class="panel friends-add">' +
          '<span class="panel-kicker">ADD A FRIEND</span>' +
          '<h2 class="panel-title">添加好友</h2>' +
          '<div class="friend-add-row"><input id="friendCode" type="text" maxlength="24" placeholder="输入对方农庄号，例如 RI-1A2B3C4D5E" autocomplete="off" spellcheck="false"><button class="btn btn-primary btn-sm" type="button" data-action="friend-request">' + U.icon('plus') + '发送申请</button></div>' +
          '<p>对方同意后，你们会同时出现在彼此的好友列表里。</p>' +
        '</section>' +
        '<section class="panel friends-inbox-card">' +
          '<div class="panel-head"><div><span class="panel-kicker">INBOX</span><h2 class="panel-title">摘菜记录</h2></div>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-action="open-inbox">' + U.icon('mail') + '查看全部</button></div>' +
          '<p class="friend-note">好友来你的田里摘菜时，会在这里留下记录和下一茬祈福。</p>' +
        '</section>' +
      '</div>' +
      (incoming.length ? '<section class="panel friends-panel"><div class="panel-head"><div><span class="panel-kicker">REQUESTS</span><h2 class="panel-title">好友申请 <em>' + incoming.length + '</em></h2></div></div><ul class="friend-list">' + incoming.map(function (row) { return friendRow(row, 'incoming'); }).join('') + '</ul></section>' : '') +
      '<div class="friends-columns">' +
        listBlock('好友', friends, 'friend', '还没有好友。把农庄号发给朋友，等对方申请加你。') +
        (outgoing.length ? listBlock('已发出的申请', outgoing, 'outgoing', '') : '') +
      '</div>' +
    '</div>';
  };

  U.inbox = function (state, ui) {
    const items = Array.isArray(ui.inbox) ? ui.inbox : (Array.isArray(state.inbox) ? state.inbox : []);
    let rows = '';
    items.forEach(function (item) {
      rows += '<li class="inbox-row' + (item.read ? '' : ' is-unread') + '">' +
        avatar(item.fromLabel) +
        '<div class="inbox-copy"><b>' + U.esc(item.fromLabel) + '</b><p>摘走了第 ' + Number(item.fieldNo || 0) + ' 号田的 ' + U.esc(item.cropName) + '（' + Number(item.pct).toFixed(0) + '%），并留下下一茬祈福 +' + Number(item.pct).toFixed(0) + '%。</p><small>' + U.esc(formatTime(item.at)) + '</small></div>' +
        '<span class="inbox-amount">×' + Number(item.amount || 0).toFixed(2).replace(/\.?0+$/, '') + '</span>' +
      '</li>';
    });
    if (!rows) rows = '<div class="bag-empty">' + U.icon('mail') + '<b>收件箱空着</b><span>朋友来你的田里摘菜时，会在这里留下一封信。</span></div>';
    return '<div class="scrim scrim-sheet" data-close-scrim="1">' +
      '<aside class="sheet" role="dialog" aria-modal="true" aria-label="收件箱">' +
        '<div class="sheet-head">' +
          '<div><div class="panel-kicker">FARM INBOX</div><h2 class="sheet-title">收件箱</h2><p class="sheet-sub">每一次被摘取，都会在这里留下记录和下一茬祈福。</p></div>' +
          '<button class="sheet-close" type="button" data-action="close-modal" aria-label="关闭收件箱">' + U.icon('close') + '</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<div class="bag-summary"><span><em>消息</em><b>' + items.length + ' 封</b></span><span><em>未读</em><b>0 封</b></span></div>' +
          '<ul class="inbox-list">' + rows + '</ul>' +
          '<p class="bag-note">被摘过的作物成熟后主人仍可收获；每位访客留下一层祈福，下一茬按各层分别增产，最多三层。</p>' +
        '</div>' +
      '</aside>' +
    '</div>';
  };
})();
