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
    nuomi: ['ingredients/nuomi.png', true],
    tomato: ['ingredients/tomato.png', false],
    cane: ['ingredients/cane.png', false],
    corn: ['ingredients/corn.png', true],
    potato: ['ingredients/potato.png', false],
    gourd: ['ingredients/gourd.png', false],
    chili: ['ingredients/chili.png', false],
    rice: ['ingredients/rice.png', false],
    ginseng: ['ingredients/ginseng.png', false],
    egg: ['ingredients/egg.png', false],
    milk: ['ingredients/milk.png', false],
    wool: ['ingredients/wool.png', true],
    honey: ['ingredients/honey.png', false],
    scale: ['ingredients/scale.png', false],
    pearl: ['ingredients/pearl.png', true]
  };

  const DISHES = {
    nuomilianggao: ['dishes/nuomilianggao.png', false],
    cornjuice: ['dishes/cornjuice.png', false],
    canejuice: ['dishes/canejuice.png', false],
    fanqiechaodan: ['dishes/fanqiechaodan.png', false],
    hongjiaotudou: ['dishes/hongjiaotudou.png', false],
    xiangjianlinrou: ['dishes/xiangjianlinrou.png', false],
    shouganmian: ['dishes/shouganmian.png', false],
    shouzhuafan: ['dishes/shouzhuafan.png', false],
    linroushuijiao: ['dishes/linroushuijiao.png', false],
    suanlatang: ['dishes/suanlatang.png', false],
    baiguawanzi: ['dishes/baiguawanzi.png', false],
    zhenzhulianggao: ['dishes/zhenzhulianggao.png', true]
  };

  const CREATURES = {
    hen: ['creatures/hen.png', true],
    cow: ['creatures/cow.png', true],
    sheep: ['creatures/sheep.png', true],
    bee: ['creatures/bee.png', true],
    carp: ['creatures/carp.png', true],
    perch: ['creatures/perch.png', true],
    koi: ['creatures/koi.png', true]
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
