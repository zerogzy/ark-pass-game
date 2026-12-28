/*
 * 缘缘庄 · 素材映射层
 * 把食材 / 菜品 / 动物 / 游鱼的真实图片或线描占位图接入现有 token。
 * 路径按本脚本位置解析，原型、手机适配层与好友场景共用同一份素材。
 */
(function () {
  'use strict';

  const A = window.YYZ_ART;
  const D = window.YYZ_DATA;
  if (!A || !D) return;

  const BASE = new URL('../assets/art/', document.currentScript.src).href;
  const oldToken = A.token;
  const oldAnimal = A.animalBadge;
  const oldFish = A.fishBadge;

  const INGREDIENTS = {
    nuomi: ['ingredients/nuomi.webp', true],
    tomato: ['ingredients/tomato.webp', false],
    cane: ['ingredients/cane.webp', false],
    corn: ['ingredients/corn.webp', true],
    potato: ['ingredients/potato.webp', false],
    gourd: ['ingredients/gourd.webp', false],
    chili: ['ingredients/chili.webp', false],
    rice: ['ingredients/rice.webp', false],
    ginseng: ['ingredients/ginseng.webp', false],
    egg: ['ingredients/egg.webp', false],
    milk: ['ingredients/milk.webp', false],
    wool: ['ingredients/wool.webp', true],
    honey: ['ingredients/honey.webp', false],
    scale: ['ingredients/scale.webp', false],
    pearl: ['ingredients/pearl.webp', true]
  };

  const DISHES = {
    nuomilianggao: ['dishes/nuomilianggao.webp', false],
    cornjuice: ['dishes/cornjuice.webp', false],
    canejuice: ['dishes/canejuice.webp', false],
    fanqiechaodan: ['dishes/fanqiechaodan.webp', false],
    hongjiaotudou: ['dishes/hongjiaotudou.webp', false],
    xiangjianlinrou: ['dishes/xiangjianlinrou.webp', false],
    shouganmian: ['dishes/shouganmian.webp', false],
    shouzhuafan: ['dishes/shouzhuafan.webp', false],
    linroushuijiao: ['dishes/linroushuijiao.webp', false],
    suanlatang: ['dishes/suanlatang.webp', false],
    baiguawanzi: ['dishes/baiguawanzi.webp', false],
    zhenzhulianggao: ['dishes/zhenzhulianggao.webp', true]
  };

  const CREATURES = {
    hen: ['creatures/hen.webp', true],
    cow: ['creatures/cow.webp', true],
    sheep: ['creatures/sheep.webp', true],
    bee: ['creatures/bee.webp', true],
    carp: ['creatures/carp.webp', true],
    perch: ['creatures/perch.webp', true],
    koi: ['creatures/koi.webp', true]
  };

  function url(file) { return BASE + file; }

  function artToken(file, placeholder, alt, cls, color) {
    return '<span class="glyph-token art-token ' + (placeholder ? 'is-placeholder-art' : 'has-art') + ' ' + (cls || '') + '" style="--token-bg:' + color + '" role="img" aria-label="' + alt + '">' +
      '<img src="' + url(file) + '" alt="" draggable="false">' +
    '</span>';
  }

  A.token = function (id, cls) {
    const p = D.PRODUCTS[id];
    const art = INGREDIENTS[id];
    if (!p || !art) return oldToken(id, cls);
    return artToken(art[0], art[1], p.name, cls, p.color);
  };

  A.dish = function (id, cls) {
    const dish = D.DISHES.find(function (d) { return d.id === id; });
    const art = DISHES[id];
    if (!dish || !art) {
      const first = dish ? Object.keys(dish.need)[0] : null;
      return first ? oldToken(first, cls) : '';
    }
    return artToken(art[0], art[1], dish.name, 'dish-token ' + (cls || ''), '#f3e7cd');
  };

  function creature(kind, cls, fallback) {
    const art = CREATURES[kind];
    if (!art) return fallback ? fallback(kind, cls) : '';
    const animal = D.byId(D.ANIMALS, kind);
    const species = D.byId(D.SPECIES, kind);
    const label = animal ? animal.desc.split(' · ')[0] : species ? species.name : kind;
    return '<span class="creature-badge art-creature ' + (animal ? 'creature-animal' : 'creature-fish') + ' ' + (art[1] ? 'is-placeholder-art' : 'has-art') + ' ' + (cls || '') + '" role="img" aria-label="' + label + '">' +
      '<img src="' + url(art[0]) + '" alt="" draggable="false">' +
    '</span>';
  }

  A.animalBadge = function (kind, cls) { return creature(kind, cls, oldAnimal); };
  A.fishBadge = function (kind, cls) { return creature(kind, cls, oldFish); };

  A.assetBase = BASE;
  A.assetInfo = { ingredients: INGREDIENTS, dishes: DISHES, creatures: CREATURES };
})();
