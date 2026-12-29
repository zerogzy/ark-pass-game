/*
 * 素材映射：食材、菜品、动物、鱼、田里的植株各用哪张图。没有图的半成品画成一只印着字的小包装。
 */
(function () {
  'use strict';

  const A = window.YYZ_ART;
  const D = window.YYZ_DATA;
  const SELF = new URL(document.currentScript.src);
  /** 图片会被浏览器缓存几天，跟着脚本带同一个版本戳，换图后马上能看到。 */
  const pictureUrl = (path) => new URL(`../assets/${path}.webp${SELF.search}`, SELF).href;

  /** 有图的食材，文件名就是编号；不在里面的是半成品。 */
  const INGREDIENTS = [
    'nuomi', 'tomato', 'cane', 'corn', 'potato', 'gourd', 'chili', 'rice', 'ginseng',
    'egg', 'milk', 'wool', 'honey', 'scale', 'pearl'
  ];

  function picture(file, label, cls) {
    return `<span class="${cls || ''}" role="img" aria-label="${label}"><img src="${pictureUrl(`art/${file}`)}" alt="" draggable="false"></span>`;
  }

  /** 半成品的包装：酱、浆、蛋液这类装罐，粉和片装袋，标签上印一个字。 */
  const JARS = ['tomato_g', 'egg_g', 'honey_g', 'cane_g'];
  const BODY = {
    jar: '<path d="M18 8h28v9H18z" fill="#17181b"/><path d="M14 17h36q4 4 4 9v26q0 5-5 5H15q-5 0-5-5V26q0-5 4-9Z" fill="COLOR"/>',
    bag: '<path d="M13 7h38l3 46q.3 4-4 4H14q-4.3 0-4-4Z" fill="COLOR"/><path d="M13 7h38l.7 10H12.3Z" fill="#17181b"/>'
      + '<path d="m18 17 6-10h5l-6 10Zm12 0 6-10h5l-6 10Z" fill="#fff" opacity=".85"/>'
  };
  function pack(id, product, cls) {
    const body = BODY[JARS.includes(id) ? 'jar' : 'bag'].replace('COLOR', product.color);
    return `<span class="is-pack ${cls || ''}" role="img" aria-label="${product.name}"><svg viewBox="0 0 64 64">${body}`
      + '<path d="M44 17h6l3.5 36q.5 4-4 4h-4Z" opacity=".07"/><path d="M17 26h30v22H17Z" fill="#fff"/><path d="M17 45h30v3H17Z" fill="#17181b"/>'
      + `<text x="32" y="41.5" text-anchor="middle" font-size="16" font-weight="700" fill="#17181b">${product.glyph}</text></svg></span>`;
  }

  A.pictureUrl = pictureUrl;

  A.token = function (id, cls) {
    const product = D.PRODUCTS[id];
    if (!product) return '';
    return INGREDIENTS.includes(id) ? picture(`ingredients/${id}`, product.name, cls) : pack(id, product, cls);
  };

  /** 田里长到哪一步用哪张图：刚种下是嫩芽，过了三成长成植株，熟了挂上果。share 是 0–1 的进度。 */
  const plantFile = (id, share) => `plots/${share < 0.3 ? 'sprout' : `${id}-${share < 1 ? 'young' : 'ripe'}`}`;
  A.plantUrl = (id, share) => pictureUrl(`art/${plantFile(id, share)}`);
  A.plant = (id, share, cls) => picture(plantFile(id, share), D.productName(id), cls);
  A.soil = (cls) => picture('plots/soil', '空地', cls);

  A.dish = function (id, cls) {
    const dish = D.byId(D.DISHES, id);
    return dish ? picture(`dishes/${id}`, dish.name, cls) : '';
  };

  A.animalBadge = function (id, cls) {
    return picture(`creatures/${id}`, D.byId(D.ANIMALS, id).desc.split(' · ')[0], cls);
  };

  A.fishBadge = function (id, cls) {
    return picture(`creatures/${id}`, D.byId(D.SPECIES, id).name, cls);
  };
})();
