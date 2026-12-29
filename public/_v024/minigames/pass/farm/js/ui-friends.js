/*
 * 好友与串门、收件箱。好友关系、拜访和摘菜都由服务端校验，这里只把结果画出来。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const RULES = D.FRIEND_RULES || { stealMinPct: 5, stealMaxPct: 10, maxVisitors: 3 };

  /** 有上传头像就盖在字上面，图片坏了会露出下面的字。 */
  function avatar(name, token) {
    const text = [...String(name || '?').replace(/^PASS-/, '')][0] || '?';
    const image = /^[\w-]{8,64}$/.test(token || '') ? `<img src="../api/avatar/${token}" alt="" draggable="false" onerror="this.remove()">` : '';
    return `<span class="avatar">${U.esc(text.toUpperCase())}${image}</span>`;
  }

  const when = (ms) => (ms ? new Date(ms).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');

  function friendRow({ id, label, avatar: token }, mode) {
    const act = (text, action, kind) => U.btn(text, action, { player: id }, { kind });
    const actions = {
      friend: () => act('去串门', 'friend-visit', 'primary small') + act('删除', 'friend-remove', 'small'),
      incoming: () => act('同意', 'friend-accept', 'primary small') + act('拒绝', 'friend-reject', 'small'),
      outgoing: () => `<small>等对方同意</small>${act('撤回', 'friend-remove', 'small')}`,
    }[mode]();
    return `<li class="row">${avatar(label, token)}<span class="row-copy"><b>${U.esc(label)}</b><small>${U.esc(id)}</small></span><span class="row-actions">${actions}</span></li>`;
  }

  /** 朋友田里的一块地：成熟了、没摘过、访客没满才能摘。 */
  function visitCard(plot, owner, now) {
    const visitors = Array.isArray(plot.visitors) ? plot.visitors : [];
    const [index, left] = [plot.index, plot.readyAt - now];
    if (!plot.crop) return U.unit({ hook: '', index, state: 'empty', tag: '空地', art: A.soil('unit-art'), name: '空地', time: '<span>还没播种</span>' });
    const state = plot.issue ? 'issue' : left <= 0 ? 'ready' : 'growing';
    let action = '<p class="unit-wait">主人在照料</p>';
    if (state === 'growing') action = '<p class="unit-wait">还没熟</p>';
    else if (state === 'ready' && visitors.some((item) => item.mine)) action = '<p class="unit-wait">这一茬摘过了</p>';
    else if (state === 'ready' && visitors.length >= RULES.maxVisitors) action = '<p class="unit-wait">给主人留点吧</p>';
    else if (state === 'ready') action = U.btn(`摘 ${RULES.stealMinPct}%–${RULES.stealMaxPct}%`, 'steal-plot', { index, player: owner }, { kind: 'primary wide', icon: 'leaf' });
    return U.unit({
      hook: '', index, state, tag: { issue: plot.issue, ready: '已成熟', growing: '生长中' }[state], art: A.plant(plot.crop, 1 - Math.max(0, left) / D.byId(D.CROPS, plot.crop).growMs, 'unit-art'),
      name: plot.cropName, time: `<span>${state === 'growing' ? `${U.fmtTime(left)} 后成熟` : `访客 ${visitors.length}/${RULES.maxVisitors}`}</span>`,
      note: plot.nextBlessPct ? `下茬祈福 +${Number(plot.nextBlessPct).toFixed(0)}%` : '', action,
    });
  }

  function visitPage({ owner, levels, plots }) {
    const now = window.YYZ_NOW();
    return U.poster({
      page: 'friends', tag: '串门', title: owner.label, sub: '摘一点，留个祈福',
      stats: [['农场', `Lv.${levels.farm}`], ['牧场', `Lv.${levels.ranch}`], ['客栈', levels.inn]],
    }) + U.panel({
      title: 'TA 的田', meta: U.esc(owner.id), cls: 'field', actions: U.btn('回到好友', 'friend-back', null, { kind: 'small' }),
      body: `<div class="units">${plots.map((plot) => visitCard(plot, owner.id, now)).join('')}</div>`,
    });
  }

  U.friends = (state, ui) => {
    if (ui.visit) return visitPage(ui.visit);
    const { friends = [], incoming = [], outgoing = [], self } = ui.friendData || {};
    const poster = U.poster({
      page: 'friends', tag: '串门 · 摘菜 · 祈福', title: '好友', sub: '去朋友的田里逛逛',
      stats: [['好友', friends.length], ['新申请', incoming.length], ['已发出', outgoing.length]],
    });
    if (!ui.friendData) return poster + U.panel({ title: '好友', body: U.empty('users', ui.socialLoading ? '正在读取' : '没读到好友列表', ui.socialLoading ? '稍等一下' : '再点一次下面的「好友」') });
    const list = (title, rows, mode) => (rows.length ? U.panel({ title, meta: `${rows.length} 人`, body: `<ul class="rows">${rows.map((row) => friendRow(row, mode)).join('')}</ul>` }) : '');
    return `${poster}<div class="cols is-even"><div class="stack">
      ${U.panel({
        title: '加好友', body: `<div class="farm-id"><small>我的农庄号</small><code id="myFarmId">${U.esc(self.farmId)}</code>${U.btn('复制', 'copy-farm-id', null, { kind: 'small' })}</div>
          <div class="friend-add"><input id="friendCode" type="text" maxlength="24" placeholder="对方的农庄号" autocomplete="off" spellcheck="false" aria-label="对方的农庄号">${U.btn('发申请', 'friend-request', null, { kind: 'primary' })}</div>`,
      })}
      ${list('新申请', incoming, 'incoming')}${list('已发出', outgoing, 'outgoing')}</div>
      <div class="stack">${list('好友', friends, 'friend') || U.panel({ title: '好友', body: U.empty('users', '还没有好友', '把农庄号发给朋友，或者填 TA 的') })}
      ${U.panel({ title: '摘菜记录', actions: U.btn('打开', 'open-inbox', null, { kind: 'small' }), body: '<p class="panel-text">谁来摘过菜、留了多少祈福，都记在收件箱里。</p>' })}</div></div>`;
  };

  U.inbox = (state, ui) => {
    const items = Array.isArray(ui.inbox) ? ui.inbox : state.inbox || [];
    const rows = items.map((item) => {
      const pct = Number(item.pct).toFixed(0);
      return `<li class="row ${item.read ? '' : 'is-new'}">${avatar(item.fromLabel)}
        <span class="row-copy"><b>${U.esc(item.fromLabel)}</b><small>摘了 ${Number(item.fieldNo || 0)} 号田的${U.esc(item.cropName)}，留下祈福 +${pct}%</small><small>${U.esc(when(item.at))}</small></span>
        <span class="row-time">×${Number(Number(item.amount || 0).toFixed(2))}</span></li>`;
    }).join('');
    return U.sheet({
      title: '收件箱', meta: `${items.length} 条`,
      body: rows ? `<ul class="rows">${rows}</ul>` : U.empty('mail', '还没有消息', '朋友来摘菜时会记在这里'),
    });
  };
})();
