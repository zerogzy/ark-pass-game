/*
 * 弹层：仓库（含游商收购）和玩法手册。收件箱在 ui-friends.js。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const U = window.YYZ_UI;
  const C = D.CONFIG;

  /** 抽屉：手机从底下升起来，电脑从右边滑出来。 */
  U.sheet = ({ title, meta, body, wide = false }) => `<div class="scrim" data-close-scrim="1">
    <section class="sheet ${wide ? 'is-wide' : ''}" role="dialog" aria-modal="true" aria-label="${title}">
      <header class="sheet-head"><h2>${title}</h2><span>${meta}</span>
        <button class="sheet-close" type="button" data-action="close-modal" aria-label="关闭">${U.icon('close')}</button></header>
      <div class="sheet-body" data-keep="sheet">${body}</div>
    </section>
  </div>`;

  const TABS = { all: '全部', crop: '原料', ranch: '牧产', fish: '水产', processed: '成品' };

  function bagRow(state, id) {
    const product = D.PRODUCTS[id];
    const crop = product.kind === 'crop';
    const { fine = 0, premium = 0 } = state.quality?.[id] || {};
    const actions = crop ? '<small>等游商来收</small>' : U.btn('卖 1', 'sell-product', { id }, { kind: 'small' }) + U.btn('全卖', 'sell-product', { id, all: 1 }, { kind: 'small' });
    return `<li class="row">${U.token(id, 'row-art')}
      <span class="row-copy"><b>${U.esc(product.name)}<em>×${state.inventory[id]}</em></b>${crop ? '' : U.price(product.sell)}<span class="tags">${U.quality(fine, premium, 0, state.mutant?.[id])}</span></span>
      <span class="row-actions">${actions}</span>
    </li>`;
  }

  function merchantBlock(state) {
    const now = window.YYZ_NOW();
    const { offers = [], until = 0, nextAt = now } = state.merchant || {};
    if (!E.merchantActive(state, now)) return `<div class="merchant"><b>游商还没到</b><span>${U.fmtTime(Math.max(0, nextAt - now))} 后来收原料</span></div>`;
    const rows = offers.filter((offer) => offer.left > 0).map(({ id, price, left }) => {
      const have = state.inventory[id] || 0;
      return `<li class="row">${U.token(id, 'row-art')}
        <span class="row-copy"><b>${U.esc(D.productName(id))}<em>×${have}</em></b>${U.price(price)}<small>还收 ${left} 份</small></span>
        <span class="row-actions">${U.btn('卖 1', 'merchant-sell', { id }, { kind: 'small', disabled: !have })}${U.btn('全卖', 'merchant-sell', { id, count: have }, { kind: 'primary small', disabled: !have })}</span>
      </li>`;
    }).join('');
    return `<div class="merchant is-here"><b>游商来了</b><span>${U.fmtTime(until - now)} 后离开</span>${rows ? `<ul class="rows">${rows}</ul>` : '<p>这一趟的收购额度用完了</p>'}</div>`;
  }

  U.warehouse = (state, ui) => {
    const filter = ui.bagFilter || 'all';
    const owned = Object.keys(D.PRODUCTS).filter((id) => state.inventory[id] > 0);
    const value = owned.reduce((sum, id) => sum + D.PRODUCTS[id].sell * state.inventory[id], 0);
    const shown = owned.filter((id) => filter === 'all' || D.PRODUCTS[id].kind === filter);
    const tabs = Object.entries(TABS).map(([id, label]) => `<button class="chip" type="button" data-action="filter-bag" data-filter="${id}" aria-pressed="${filter === id}">${label}</button>`).join('');
    return U.sheet({
      title: '仓库', meta: `${owned.length} 种 · 值 ${U.money(value)} 缘元`,
      body: `${merchantBlock(state)}<div class="chips">${tabs}</div>
        ${shown.length ? `<ul class="rows">${shown.map((id) => bagRow(state, id)).join('')}</ul>` : U.empty('warehouse', '这里还空着', '去田里和养殖场收一些回来')}
        <p class="sheet-note">精良多卖 15%，优质多卖 35%。变异材料另外存着，用来做特别的菜。</p>`,
    });
  };

  const GUIDE = [
    ['farm', '农场', [
      '选一种种子，点空地就种下，种的时候才扣钱。',
      '杂草、害虫、缺水会让它停下来，处理好接着长，还给一点经验和缘元。',
      `施肥 ${C.fertilizerCost} 缘元，剩下的时间减半，这一茬不再出毛病，每茬一次。`,
      `收成分普通、精良、优质，另有约 ${C.mutationChance}% 的机会多得一份变异材料。`,
    ]],
    ['paw', '养殖', ['畜栏喂玉米，优先用普通的。洁净低于 60% 会少收一份，喂食时顺带清扫。', '鱼塘撒食会长得快些，顺带增氧。']],
    ['process', '加工', ['原料先做成半成品，客栈才能用。', '优质和精良的原料先做，品质一份对一份传给成品。']],
    ['inn', '客栈', ['凑够几道菜就能开张，客人按口味点菜，你来选上哪一道。', '上得越快小费越多，走掉的客人多了会扣钱和评级。', '老饕出手大方，也更挑剔。']],
    ['users', '好友', ['互加好友后可以串门摘菜，每次摘 5%–10%。', '被摘的田下一茬会增产，每位访客一层，最多三层。']],
  ];

  U.guide = () => U.sheet({
    title: '玩法手册', meta: '种 → 养 → 加工 → 上菜 → 再投入', wide: true,
    body: `<div class="guide">${GUIDE.map(([icon, title, lines]) => `<section>${U.icon(icon)}<h3>${title}</h3><ul>${lines.map((line) => `<li>${line}</li>`).join('')}</ul></section>`).join('')}</div>
      <p class="sheet-note">天气每天凌晨 4 点换，季节定期轮换，收成跟着变。田地、畜栏、鱼塘和客栈都能花钱升级。进度跟着通行证账号走，换设备也在。</p>`,
  });
})();
