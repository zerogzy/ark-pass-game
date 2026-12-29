/*
 * 客栈：开张、每桌客人点了什么、菜单、评级和升级。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;

  const GOURMETS = { multi: '老饕 · 多点几道', refined: '老饕 · 讲究品质', impatient: '老饕 · 性子急' };

  const needText = (dish) => [
    ...Object.entries(dish.need).map(([id, n]) => `${D.productName(id)}×${n}`),
    ...Object.entries(dish.needMutant || {}).map(([id, n]) => `变异${D.PRODUCTS[id].name}×${n}`),
  ].join(' ');

  /** 能上的菜或饮料，一道一个带图的按钮；本轮上满了的点不了。 */
  function dishButtons(state, dishes, index) {
    const batch = state.daily?.batch || {};
    const cap = E.batchDishCap(state);
    return dishes.map((dish) => {
      const used = batch.active ? batch.dishCounts?.[dish.id] || 0 : 0;
      const full = batch.active && used >= cap;
      return `<button class="serve" type="button" data-action="serve-dish" data-index="${index}" data-dish="${dish.id}"${full ? ' disabled title="这道菜本轮上满了"' : ''}>
        ${A.dish(dish.id, 'serve-art')}<b>${U.esc(dish.name)}</b>${U.price(dish.price)}${batch.active ? `<small>${used}/${cap}</small>` : ''}
      </button>`;
    }).join('');
  }

  function orderMenu(state, order, index) {
    const foods = order.dishesNeeded > 0 ? D.DISHES.filter((dish) => !E.isDrink(dish) && E.dishMatchesPref(dish, order.pref) && E.hasNeed(state, dish)) : [];
    const drinks = order.drinksNeeded > 0 ? E.makeableDrinks(state).filter((dish) => !order.drinkId || dish.id === order.drinkId) : [];
    const short = [];
    if (order.dishesNeeded > 0 && !foods.length) short.push('合口味的菜缺料');
    if (order.drinksNeeded > 0 && !drinks.length) short.push(`${order.drinkId ? D.byId(D.DISHES, order.drinkId).name : '饮品'}缺料`);
    return `<div class="serves" data-keep="guest${index}">${dishButtons(state, foods, index)}${dishButtons(state, drinks, index)}</div>
      ${short.length ? `<p class="guest-short">${short.map(U.esc).join(' · ')}${U.go('去加工', 'process', 'small')}</p>` : ''}`;
  }

  function guestCard(state, order, index, now) {
    const slot = `data-slot-index="${index}"`;
    const no = `<i class="unit-no" aria-hidden="true">${String(index + 1).padStart(2, '0')}</i>`;
    if (!order || order.phase === 'leaving') return `<article class="guest is-empty" ${slot}>${no}<p>等客人入座</p></article>`;
    const { name, img } = D.byId(D.CUSTOMERS, order.customerId);
    const photo = `<img class="guest-photo" src="${img}" alt="" draggable="false">`;
    if (order.phase === 'eating') {
      return `<article class="guest is-eating" ${slot}>${no}${photo}
        <div class="guest-copy"><header><b>${U.esc(name)}</b>${U.tag('用餐中', 'ready')}</header><p class="guest-pay">+${U.price(order.reward)}</p>
        <div class="guest-time">${U.bar(0, 'data-eat-bar')}<b data-eat-time></b></div></div></article>`;
    }
    const wants = [order.dishesNeeded > 0 && `${order.dishesNeeded} 道菜`, order.drinksNeeded > 0 && '1 杯饮料'].filter(Boolean).join('，');
    return `<article class="guest is-waiting" ${slot}>${no}${photo}
      <div class="guest-copy"><header><b>${U.esc(name)}</b>${order.gourmet ? U.tag(GOURMETS[order.event] || '老饕', 'gold') : ''}</header>
      <p>「${U.esc(order.pref?.label || '随便来点')}」<span>${wants}</span></p>
      <div class="guest-time">${U.bar(100, 'data-patience-bar')}<b data-patience-time>${U.fmtTime(order.patienceEnd - now)}</b></div></div>
      ${orderMenu(state, order, index)}
    </article>`;
  }

  function shiftPanel(state) {
    const batch = state.daily?.batch || {};
    const [can, least] = [E.makeableFoods(state).length, E.minDishesToOpen()];
    if (batch.active) {
      const gone = batch.served + batch.left;
      return `<section class="panel shift is-open"><div class="shift-copy"><h2>营业中</h2><p>接待 ${batch.served} 位，走掉 ${batch.left} 位，一共 ${batch.total} 位</p></div>
        <b class="shift-count">${gone}<small>/${batch.total}</small></b>${U.bar((gone / Math.max(1, batch.total)) * 100, '', 'is-foil')}</section>`;
    }
    const [yuan, rep] = [Number(batch.penaltyYuan) || 0, Number(batch.penaltyRep) || 0];
    const ready = can >= least;
    let text = `每轮来 ${D.INN.batchMin}–${D.INN.batchMax} 位客人，同一道菜最多上 ${E.batchDishCap(state)} 次`;
    if (batch.done) text = `上一轮接待 ${batch.served} 位，走掉 ${batch.left} 位${yuan || rep ? `，扣了 ${yuan} 缘元和 ${rep} 点评级` : ''}`;
    if (!ready) text = `现在能做 ${can} 道菜，凑够 ${least} 道就能开张`;
    return `<section class="panel shift"><div class="shift-copy"><h2>${batch.done ? '再开一轮' : '准备开张'}</h2><p>${text}</p></div>
      ${ready ? U.btn('开始营业', 'start-batch', null, { kind: 'foil' }) : U.go('去备料', 'process', 'primary')}</section>`;
  }

  const menuCard = (state, dish) => {
    const can = E.hasNeed(state, dish);
    return `<li class="dish ${can ? '' : 'is-short'}">${A.dish(dish.id, 'dish-art')}<b>${U.esc(dish.name)}</b><small>${U.esc(needText(dish))}</small>
      <footer>${U.price(dish.price)}${can ? '' : U.tag('缺料')}</footer></li>`;
  };

  U.inn = (state) => {
    const now = window.YYZ_NOW();
    const rating = E.levels(state).inn;
    const next = D.RATINGS.find((item) => item.need > state.innRep);
    const guests = Array.from({ length: E.innSlots(state) }, (_, index) => guestCard(state, state.orders[index], index, now)).join('');
    const waiting = state.orders.filter((order) => order?.phase === 'waiting').length;
    return U.poster({
      page: 'inn', tag: `评级 · ${rating.name}`, title: '客栈', sub: next ? `下一级 ${next.name}` : '已经是最高评级', progress: rating.progress,
      stats: [['评级', next ? `${state.innRep} / ${next.need}` : state.innRep], ['累计接待', state.served], ['桌位', E.innSlots(state)]],
    }) + shiftPanel(state) + U.panel({ title: '出餐口', meta: waiting ? `${waiting} 位在等` : '', body: `<div class="guests">${guests}</div>` })
      + `<div class="cols">${U.panel({
        title: '菜单', meta: `能做 ${E.makeableDishes(state).length} / ${D.DISHES.length}`, body: `<ul class="dishes">${D.DISHES.map((dish) => menuCard(state, dish)).join('')}</ul>`,
      })}<aside class="side">${U.upgrade(state, 'inn')}</aside></div>`;
  };
})();
