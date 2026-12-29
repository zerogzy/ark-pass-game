/*
 * 不重画页面，只更新正在走的倒计时、进度条和田里植株的样子。app.js 每一跳调用一次。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  /** 离到点不到这么多毫秒就该同步了，免得进度条走完了客人还坐着。 */
  const SOON = 200;

  /** 只改真的变了的，免得每一跳都让浏览器重排。 */
  function text(root, name, value) {
    const node = root.querySelector(`[data-${name}]`);
    if (node && node.textContent !== value) node.textContent = value;
  }

  function width(root, name, share) {
    const node = root.querySelector(`[data-${name}]`);
    if (node) node.style.width = `${(Math.max(0, Math.min(1, share)) * 100).toFixed(1)}%`;
  }

  /** 依次更新一排格子卡，空着的跳过。 */
  function each(root, kind, list, paint) {
    list.forEach((item, index) => {
      const card = item && root.querySelector(`[data-${kind}-index="${index}"]`);
      if (card) paint(card, item);
    });
  }

  const PAGES = {
    farm(root, state, now) {
      each(root, 'plot', state.plots, (card, plot) => {
        if (!plot.crop) return;
        const share = E.plotProgress(plot, now);
        width(card, 'plot-bar', share);
        text(card, 'plot-time', U.plotTime(plot, now));
        const [image, url] = [card.querySelector('.unit-art img'), A.plantUrl(plot.crop, share)];
        if (image && image.src !== url) image.src = url;
      });
    },

    ranch(root, state, now) {
      each(root, 'pen', state.pens, (card, pen) => {
        if (!pen.animalId || pen.state !== 'producing') return;
        const left = Math.max(0, pen.readyAt - now);
        width(card, 'pen-bar', 1 - left / D.byId(D.ANIMALS, pen.animalId).cycleMs);
        text(card, 'pen-time', U.fmtTime(left));
      });
      each(root, 'pond', state.ponds, (card, pond) => {
        if (!pond.speciesId) return;
        const left = pond.state === 'ready' ? 0 : Math.max(0, pond.readyAt - now);
        width(card, 'pond-bar', 1 - left / D.byId(D.SPECIES, pond.speciesId).growMs);
        text(card, 'pond-time', pond.state === 'ready' ? '可起网' : U.fmtTime(left));
      });
    },

    inn(root, state, now) {
      let due = false;
      each(root, 'slot', state.orders, (card, order) => {
        const kind = { waiting: 'patience', eating: 'eat' }[order.phase];
        if (!kind) return;
        const left = E.orderRemaining(order, now);
        width(card, `${kind}-bar`, E.orderProgress(order, now));
        text(card, `${kind}-time`, U.fmtTime(left));
        due = due || left <= SOON;
      });
      return due;
    },

    process(root, state, now) {
      const head = (state.processQueue || [])[0];
      if (!head) return false;
      const left = Math.max(0, head.doneAt - now);
      width(root, 'process-bar', 1 - left / Math.max(1, head.timeMs));
      text(root, 'process-time', `剩余 ${U.fmtTime(left)}`);
      return left <= SOON;
    },
  };

  /** 有客人或加工到点了就返回 true，调用方去同步一次。 */
  U.live = (root, state, view) => {
    const now = window.YYZ_NOW();
    root.querySelectorAll('[data-due]').forEach((node) => { node.textContent = U.fmtTime(Number(node.dataset.due) - now); });
    return Boolean(PAGES[view]?.(root, state, now));
  };
})();
