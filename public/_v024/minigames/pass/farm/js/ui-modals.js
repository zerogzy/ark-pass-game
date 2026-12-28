/*
 * 仓库侧栏与庄园手册弹窗。
 * v41：品质标签（普通/精良/优质）、变异独立库存、原材料加工面板。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const U = window.YYZ_UI;

  function qualityLine(state, id) {
    const q = (state.quality && state.quality[id]) || { fine: 0, premium: 0 };
    const mutant = (state.mutant && state.mutant[id]) || 0;
    const tags = [];
    if (q.fine) tags.push('精良×' + q.fine);
    if (q.premium) tags.push('优质×' + q.premium);
    if (mutant) tags.push('变异×' + mutant);
    return tags.length ? tags.join(' · ') : '全部普通';
  }

  function bagRow(state, id) {
    const p = D.PRODUCTS[id];
    const count = state.inventory[id] || 0;
    const isCrop = p.kind === 'crop';
    const priceText = isCrop ? '原料 · 游商收购' : (p.sell + ' 缘元 / 份');
    const sellBtns = isCrop
      ? '<span class="bag-merchant-tag">游商高价收</span>'
      : '<button class="btn btn-line btn-sm" type="button" data-action="sell-product" data-id="' + id + '">卖 1</button>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="sell-product" data-id="' + id + '" data-all="1">全卖</button>';
    return '<div class="bag-row">' +
      U.token(id, 'bag-token') +
      '<div class="bag-copy"><b>' + p.name + '</b><small>' + p.kindLabel + ' · ' + priceText + '</small>' +
      '<i class="bag-quality">' + qualityLine(state, id) + '</i></div>' +
      '<div class="bag-count"><b>' + count + '</b><small>现有</small></div>' +
      sellBtns +
    '</div>';
  }

  function merchantPanel(state) {
    const E = window.YYZ_ENGINE;
    const m = state.merchant || { active: false, offers: [], nextAt: Date.now() + 60000, until: 0 };
    const now = window.YYZ_NOW ? window.YYZ_NOW() : Date.now();
    let body = '';
    if (E.merchantActive(state, now)) {
      let rows = '';
      (m.offers || []).forEach(function (o) {
        if (o.left <= 0) return;
        const have = state.inventory[o.id] || 0;
        rows += '<div class="process-row merchant-row">' +
          U.token(o.id, 'bag-token') +
          '<div class="process-copy"><b>' + U.esc(D.productName(o.id)) + '</b><small>游商价 <em>' + o.price + '</em> 缘元/份 · 剩余额度 ' + o.left + ' · 持有 ' + have + '</small></div>' +
          '<button class="btn btn-line btn-sm" type="button" data-action="merchant-sell" data-id="' + o.id + '"' + (!have ? ' disabled' : '') + '>卖 1</button>' +
          '<button class="btn btn-primary btn-sm" type="button" data-action="merchant-sell" data-id="' + o.id + '" data-count="' + have + '"' + (!have ? ' disabled' : '') + '>全卖</button>' +
        '</div>';
      });
      if (!rows) rows = '<p class="process-empty">本次游商收购额度已用完，等下一批游商到访。</p>';
      body = '<p class="process-note">游商正在庄里收购！高于原售价浮动回收，停留剩余 <b>' + U.fmtTime(m.until - now) + '</b>。</p>' + rows;
    } else {
      body = '<p class="process-note">游商不在庄里：下次到访约 <b>' + U.fmtTime(Math.max(0, (m.nextAt || now) - now)) + '</b>。原料不再低价直售，等游商到访卖出更划算。</p>';
    }
    return '<div class="process-panel merchant-panel"><h3 class="process-title">游商收购</h3>' + body + '</div>';
  }

  function processPanel(state) {
    let rows = '';
    Object.keys(D.PRODUCTS).forEach(function (id) {
      const p = D.PRODUCTS[id];
      if (!p.processTo) return;
      const have = state.inventory[id] || 0;
      if (have < 1) return;
      const out = D.PRODUCTS[p.processTo];
      rows += '<div class="process-row">' +
        U.token(id, 'bag-token') +
        '<div class="process-copy"><b>' + p.name + ' ×' + have + '</b><small>加工为 ' + out.name + '（1:1，品质随料转移）</small></div>' +
        '<button class="btn btn-line btn-sm" type="button" data-action="process-item" data-id="' + id + '" data-count="1">加工 1</button>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-action="process-item" data-id="' + id + '" data-count="' + have + '">全加工</button>' +
      '</div>';
    });
    if (!rows) rows = '<p class="process-empty">手里还没有可加工的原料，去田里、牧场或鱼塘收一些再来。</p>';
    return '<div class="process-panel"><h3 class="process-title">原材料加工</h3>' +
      '<p class="process-note">原材料不能直接下锅，先加工成半成品再做菜（只列出当前持有的原料）。</p>' + rows + '</div>';
  }

  U.warehouse = function (state, ui) {
    const filter = ui.bagFilter || 'all';
    const totalStacks = Object.keys(state.inventory).filter(function (id) { return state.inventory[id] > 0 && D.PRODUCTS[id]; }).length;
    const totalValue = Object.keys(state.inventory).reduce(function (sum, id) {
      const p = D.PRODUCTS[id];
      return sum + (p ? p.sell * (state.inventory[id] || 0) : 0);
    }, 0);
    const mutantTotal = Object.keys(state.mutant || {}).reduce(function (sum, id) { return sum + (state.mutant[id] || 0); }, 0);
    const tabs = [
      { id: 'all', label: '全部' },
      { id: 'crop', label: '原料' },
      { id: 'ranch', label: '牧产' },
      { id: 'fish', label: '水产' },
      { id: 'processed', label: '加工' }
    ];
    let tabsHtml = '';
    tabs.forEach(function (t) {
      tabsHtml += '<button class="filter-tab ' + (filter === t.id ? 'is-active' : '') + '" type="button" data-action="filter-bag" data-filter="' + t.id + '">' + t.label + '</button>';
    });
    let rows = '';
    Object.keys(D.PRODUCTS).forEach(function (id) {
      if ((state.inventory[id] || 0) <= 0) return;
      if (filter !== 'all' && D.PRODUCTS[id].kind !== filter) return;
      rows += bagRow(state, id);
    });
    if (!rows) rows = '<div class="bag-empty">' + U.icon('warehouse') + '<b>这里还空着</b><span>去田里、牧场和鱼塘收一点回来吧。</span></div>';

    return '<div class="scrim scrim-sheet" data-close-scrim="1">' +
      '<aside class="sheet" role="dialog" aria-modal="true" aria-label="仓库">' +
        '<div class="sheet-head">' +
          '<div><div class="panel-kicker">STOREHOUSE</div><h2 class="sheet-title">仓库</h2><p class="sheet-sub">田里、圈里、塘里收下的，都在这里。</p></div>' +
          '<button class="sheet-close" type="button" data-action="close-modal" aria-label="关闭仓库">' + U.icon('close') + '</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<div class="bag-summary"><span><em>库存</em><b>' + totalStacks + ' 类</b></span><span><em>估值</em><b>' + totalValue + ' 缘元</b></span><span><em>变异材料</em><b>' + mutantTotal + ' 份</b></span></div>' +
          '<div class="filter-tabs" role="tablist">' + tabsHtml + '</div>' +
          merchantPanel(state) +
          '<div class="process-panel"><h3 class="process-title">加工台</h3><p class="process-note">原料加工已移到独立的「加工台」定时批量生产，高级标签必定传递。</p><button class="btn btn-primary" type="button" data-nav="process">前往加工台</button></div>' +
          '<div class="bag-list">' + rows + '</div>' +
          '<p class="bag-note">品质标签（精良/优质）卖出更值钱、做菜有收益加成；变异材料是独立库存，用于制作特殊菜品。</p>' +
        '</div>' +
      '</aside>' +
    '</div>';
  };

  U.guide = function () {
    const cards = [
      { icon: 'farm', title: '农场', tag: '种', text: '选一包种子，点一块空地播种。作物按真实时间生长，收成按普通/精良/优质入仓，运气好还有额外的变异材料。', note: '杂草、害虫、缺水会暂停生长，处理后继续。' },
      { icon: 'ranch', title: '牧场', tag: '养', text: '把幼崽放进空栏，用玉米喂养，等一轮结束后收取蛋、奶或羊毛。', note: '栏舍洁净低于 60% 会少收一份，记得清扫。' },
      { icon: 'pond', title: '鱼塘', tag: '捕', text: '选鱼苗投塘，鱼会自己长。撒食可让本轮加快，起网收获鳞肉与珍珠。', note: '水质会随时间下降，增氧可以把它拉回来。' },
      { icon: 'inn', title: '客栈', tag: '烹', text: '点「开始营业」随机迎来一批客人。客人只点库存能做的菜，按口味偏好给范围，自己选菜上菜。', note: '上菜越快小费越高；老饕出手更大方。原材料不能购买，要先加工。' },
      { icon: 'users', title: '好友', tag: '访', text: '输入对方的农庄号并互相关注，就能去对方的农场摘菜、留下一茬祈福。', note: '每块地每轮最多三位访客；每次摘取 5%–10%，次序分别计算，最多三层。' }
    ];
    const loop = [
      { n: '01', label: '农场 · 种' },
      { n: '02', label: '加工 · 备' },
      { n: '03', label: '牧场 · 养' },
      { n: '04', label: '鱼塘 · 捕' },
      { n: '05', label: '客栈 · 烹' },
      { n: '06', label: '缘元 · 再投入' }
    ];
    let loopHtml = '';
    loop.forEach(function (step, idx) {
      loopHtml += '<span class="loop-node"><b>' + step.n + '</b>' + step.label + '</span>';
      if (idx < loop.length - 1) loopHtml += '<i>' + U.icon('chevron') + '</i>';
    });
    let cardHtml = '';
    cards.forEach(function (c) {
      cardHtml += '<div class="guide-card">' +
        '<span class="guide-icon">' + U.icon(c.icon) + '</span>' +
        '<div class="guide-card-title"><b>' + c.title + '</b><span>' + c.tag + '</span></div>' +
        '<p>' + c.text + '</p><small>' + c.note + '</small>' +
      '</div>';
    });
    return '<div class="scrim dialog-wrap" data-close-scrim="1">' +
      '<div class="dialog" role="dialog" aria-modal="true" aria-label="庄园手册">' +
        '<div class="dialog-head">' +
          '<div><div class="dialog-kicker">FIELD MANUAL</div><h2 class="dialog-title">庄园手册</h2></div>' +
          '<button class="dialog-close" type="button" data-action="close-modal" aria-label="关闭庄园手册">' + U.icon('close') + '</button>' +
        '</div>' +
        '<div class="dialog-body">' +
          '<p class="guide-intro">欢迎回到缘缘庄。你负责把田里的收成，变成客栈里的一桌热饭。</p>' +
          '<div class="loop-strip">' + loopHtml + '</div>' +
          '<div class="guide-grid">' + cardHtml + '</div>' +
          '<div class="guide-note">' + U.icon('question') + '<div><b>正经开庄了</b><span>经营进度跟随你的通行证账号保存，换设备登录也能继续。农场、牧场、鱼塘和客栈共用一个缘元钱包；田地、畜栏、鱼塘与客栈都能花钱升级获得额外收益。天气与季节每天 04:00 轮换，收成随天时起伏。</span></div></div>' +
          '<div class="guide-actions"><button class="btn btn-primary" type="button" data-action="close-modal">知道了，去忙</button></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  };
})();
