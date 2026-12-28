(function () {
  'use strict';

  const ICONS = {
    overview: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M16.5 13v7M13 16.5h7"/>',
    farm: '<path d="M12 21v-9"/><path d="M12 13c0-4.2 2.7-7 7-7 0 4.4-2.8 7-7 7Z"/><path d="M12 16c0-3.4-2.2-5.5-5.8-5.5 0 3.5 2.4 5.5 5.8 5.5Z"/><path d="M7 21h10"/>',
    ranch: '<path d="M3.5 11.5 12 4l8.5 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M9.5 20v-5.5h5V20"/>',
    pond: '<path d="M3 9c2 0 2-1.5 4-1.5S9 9 11 9s2-1.5 4-1.5S17 9 19 9"/><path d="M3 14c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5"/><path d="M3 19c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5"/>',
    inn: '<path d="M4 12h16a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7Z"/><path d="M8 21h8"/><path d="M9 8c-1-1.6 1-2.1 0-4"/><path d="M13 8c-1-1.6 1-2.1 0-4"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 20c.5-3.5 2.4-5.3 5.5-5.3s5 1.8 5.5 5.3"/><path d="M16 5.3a3 3 0 0 1 0 5.5M17 14.8c2 .5 3.2 2.2 3.5 5.2"/>',
    warehouse: '<path d="M3.5 8.5 12 4l8.5 4.5v10L12 23l-8.5-4.5v-10Z"/><path d="M3.5 8.5 12 13l8.5-4.5M12 13v10"/><path d="M8 6.3 16.5 10v3.3"/>',
    book: '<path d="M4 5.5c2.5-.8 5-.8 8 .7 3-1.5 5.5-1.5 8-.7v13.3c-2.5-.8-5-.8-8 .7-3-1.5-5.5-1.5-8-.7V5.5Z"/><path d="M12 6.2v13.3"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2.2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/><path d="M12 14v2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9.5h6M9 14.5h6M12 8.5v7"/>',
    leaf: '<path d="M20 4C11 4 5 8.5 5 15.5c0 1.6.5 3 1.4 4.2C7.6 21.5 9.1 22 10.8 22 18 22 21 14.9 20 4Z"/><path d="M4 21c2.2-6 6.2-9.7 12-12"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 7"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    drop: '<path d="M12 3.5S5.8 10 5.8 14.2A6.2 6.2 0 0 0 18.2 14.2C18.2 10 12 3.5 12 3.5Z"/>',
    bug: '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M8 11H4M16 11h4M8 15H4M16 15h4M9 6 7 4M15 6l2-2"/>',
    weed: '<path d="M12 21V8M12 14c0-3-2-5-5-5 0 3 2 5 5 5ZM12 17c0-3 2-5 5-5 0 3-2 5-5 5Z"/>',
    brush: '<path d="M14 6l4 4-8 8H6v-4l8-8Z"/><path d="M4 21h6"/>',
    feed: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M8 21h8M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
    net: '<circle cx="12" cy="12" r="8"/><path d="M4 9h16M4 15h16M8 4v16M16 4v16"/>',
    oxygen: '<circle cx="12" cy="12" r="8.5"/><circle cx="8.5" cy="10" r="1"/><circle cx="13" cy="8" r="1"/><circle cx="15" cy="12.5" r="1"/><circle cx="9.5" cy="15" r="1"/>',
    star: '<path d="m12 3.2 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.2Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.2 5.8l-1.4 1.4M7.2 18.2l-1.4 1.4M18.2 18.2l-1.4-1.4M7.2 5.8 5.8 7.2"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.7 2.7 0 1 1 4.2 2.2c-1 .7-1.6 1.2-1.6 2.3M12 17.2h.01"/>',
    basket: '<path d="M4.5 9.5h15l-1.2 9.2H5.7L4.5 9.5Z"/><path d="M8.5 9.5c0-4.5 7-4.5 7 0"/>',
    heart: '<path d="M12 20.5S4 15.8 4 10.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 3.2c0 5.6-8 10.3-8 10.3Z"/>',
    pin: '<path d="M12 21s6-5.7 6-10.8A6 6 0 0 0 6 10.2C6 15.3 12 21 12 21Z"/><circle cx="12" cy="10.2" r="2.2"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 8 8 6 8-6"/>',
    spark: '<path d="m12 3 1.5 5.2L19 10l-5.5 1.8L12 17l-1.5-5.2L5 10l5.5-1.8L12 3Z"/>',
    sell: '<path d="M4 7.5h16v12H4z"/><path d="M8 7.5V5.5h8v2M8 12h8M8 15.5h5"/>',
    fullscreen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>'
  };

  function icon(name, cls) {
    const paths = ICONS[name] || ICONS.overview;
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
  }

  function token(productId, cls) {
    const p = window.YYZ_DATA.PRODUCTS[productId];
    if (!p) return '';
    return '<span class="glyph-token ' + (cls || '') + '" style="--token-bg:' + p.color + '">' + p.glyph + '</span>';
  }

  window.YYZ_ART = { icon: icon, token: token, ICONS: ICONS };
})();
