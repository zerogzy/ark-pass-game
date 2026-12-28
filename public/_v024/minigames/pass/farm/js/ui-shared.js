/*
 * 页面共享片段：标题头、数值格式、安全文本。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI = window.YYZ_UI || {};

  U.esc = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  U.fmtTime = function (ms) {
    if (!ms || ms <= 0) return '00:00';
    const total = Math.ceil(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  U.icon = function (name, cls) {
    return A.icon(name, cls);
  };

  U.token = function (id, cls) {
    return A.token(id, cls);
  };

  U.viewHead = function (options) {
    let stats = '';
    (options.stats || []).forEach(function (stat) {
      stats += '<span class="stat-chip ' + (stat.accent ? 'is-gold' : '') + '"><em>' + U.esc(stat.label) + '</em><b>' + U.esc(stat.value) + '</b></span>';
    });
    const seal = (!options.seal || options.seal === '掌柜 · 祀')
      ? (window.YYZ_PLAYER_LABEL ? '掌柜 · ' + window.YYZ_PLAYER_LABEL : '掌柜 · 祀')
      : options.seal;
    return '<section class="view-head">' +
      '<div class="head-main">' +
        '<div class="eyebrow">' + U.esc(options.eyebrow) + '</div>' +
        '<div class="title-row"><h1 class="page-title">' + U.esc(options.title) + '</h1><span class="title-seal">' + U.esc(seal) + '</span></div>' +
        '<p class="page-sub">' + U.esc(options.sub) + '</p>' +
      '</div>' +
      '<div class="head-stats">' + stats + '</div>' +
    '</section>';
  };

  U.needRows = function (dish) {
    const rows = [];
    Object.keys(dish.need).forEach(function (id) {
      rows.push({ id: id, name: D.productName(id), count: dish.need[id] });
    });
    return rows;
  };

  U.mainNeed = function (dish) {
    const keys = Object.keys(dish.need);
    return keys.length ? keys[0] : 'nuomi';
  };

  window.YYZ_UI = U;
})();
