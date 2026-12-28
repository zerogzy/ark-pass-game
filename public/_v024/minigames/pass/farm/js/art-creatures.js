/*
 * 栅栏里的“字形生灵”：把源文件的字形种子语言扩展到牧场与鱼塘。
 * 原型阶段用字形印章占位，正式美术可直接替换为动物/游鱼精灵图。
 */
(function () {
  'use strict';

  const ANIMALS = {
    hen:   { glyph: '鸡', color: '#f2e2c3', ink: '#5c482e' },
    cow:   { glyph: '牛', color: '#e8e0d1', ink: '#3c3329' },
    sheep: { glyph: '羊', color: '#f2eadf', ink: '#39342d' },
    bee:   { glyph: '蜂', color: '#f1d48a', ink: '#5c3f17' }
  };

  const FISH = {
    carp:  { glyph: '鲤', color: '#dcebe6', ink: '#285757' },
    perch: { glyph: '鲈', color: '#e5e4c2', ink: '#4d5528' },
    koi:   { glyph: '锦', color: '#f4d8c2', ink: '#7c3c22' }
  };

  function animalBadge(kind, cls) {
    const a = ANIMALS[kind] || ANIMALS.hen;
    return '<span class="creature-badge creature-animal ' + (cls || '') + '" style="--creature-bg:' + a.color + ';--creature-ink:' + a.ink + '">' + a.glyph + '</span>';
  }

  function fishBadge(kind, cls) {
    const f = FISH[kind] || FISH.carp;
    return '<span class="creature-badge creature-fish ' + (cls || '') + '" style="--creature-bg:' + f.color + ';--creature-ink:' + f.ink + '">' + f.glyph + '</span>';
  }

  window.YYZ_ART.animalBadge = animalBadge;
  window.YYZ_ART.fishBadge = fishBadge;
  window.YYZ_ART.ANIMAL_BADGES = ANIMALS;
  window.YYZ_ART.FISH_BADGES = FISH;
})();
