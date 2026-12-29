/*
 * 养殖：幼崽和鱼苗一排，畜栏和鱼塘一片，扩建和两项升级。点一下幼崽或鱼苗就放进第一处空位。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const E = window.YYZ_ENGINE;
  const A = window.YYZ_ART;
  const U = window.YYZ_UI;
  const C = D.CONFIG;

  function penCard(pen, index, now) {
    const hook = `data-pen-index="${index}"`;
    if (!pen.animalId) return U.unit({ hook, index, state: 'empty', tag: '空栏', art: U.icon('paw', 'unit-art is-faint'), name: '空着的畜栏', time: '<span>在上面挑一只幼崽</span>' });
    const animal = D.byId(D.ANIMALS, pen.animalId);
    const left = Math.max(0, pen.readyAt - now);
    const state = { ready: 'ready', hungry: 'issue' }[pen.state] || 'growing';
    const action = {
      ready: () => U.btn('收取', 'ranch-collect', { index }, { kind: 'primary wide', icon: 'basket' }),
      issue: () => U.btn(`喂玉米 ×${animal.feed}`, 'ranch-feed', { index }, { kind: 'warn wide', icon: 'feed' }),
      growing: () => (pen.clean < 100 ? U.btn('清扫', 'ranch-clean', { index }, { kind: 'wide', icon: 'brush' }) : U.btn('产出中', 'ranch-collect', { index }, { kind: 'wide', disabled: true })),
    }[state]();
    return U.unit({
      hook, index, state, tag: { ready: '可收', issue: '待喂食', growing: '产出中' }[state], art: A.animalBadge(animal.id, 'unit-art'),
      clear: { action: 'clear-pen', title: '放走动物，清空这一栏' },
      name: animal.desc.split(' · ')[0],
      time: `<span data-pen-time>${{ ready: '可收取', issue: '待喂食', growing: U.fmtTime(left) }[state]}</span>`,
      note: `产${U.esc(D.productName(animal.product))} · 洁净 ${pen.clean}%`,
      bar: U.bar({ ready: 100, issue: 0 }[state] ?? 100 - (left / animal.cycleMs) * 100, 'data-pen-bar'), action,
    });
  }

  function pondCard(pond, index, now) {
    const hook = `data-pond-index="${index}"`;
    if (!pond.speciesId) return U.unit({ hook, index, state: 'empty', tag: '空塘', art: U.icon('pond', 'unit-art is-faint'), name: '空着的鱼塘', time: '<span>在上面挑一种鱼苗</span>' });
    const species = D.byId(D.SPECIES, pond.speciesId);
    const ready = pond.state === 'ready';
    const left = Math.max(0, pond.readyAt - now);
    return U.unit({
      hook, index, state: ready ? 'ready' : 'growing', tag: ready ? '可起网' : '生长中', art: A.fishBadge(species.id, 'unit-art'),
      clear: { action: 'clear-pond', title: '清空这口塘，鱼苗不退钱' },
      name: species.name, time: `<span data-pond-time>${ready ? '可起网' : U.fmtTime(left)}</span>`, note: `水质 ${pond.quality}%`,
      bar: U.bar(ready ? 100 : 100 - (left / species.growMs) * 100, 'data-pond-bar'),
      action: ready ? U.btn('起网', 'pond-harvest', { index }, { kind: 'primary wide', icon: 'net' })
        : U.btn(pond.fed ? '本轮已喂' : '撒食', 'pond-feed', { index }, { kind: 'wide', icon: pond.fed ? '' : 'feed', disabled: pond.fed }),
    });
  }

  /** 幼崽或鱼苗的一张选择卡。full 是没有空位了。 */
  const pickCard = ({ action, data, art, name, note, price, need, full }) => `<button class="pick" type="button" data-action="${action}" ${data}${need || full ? ' disabled' : ''}>
    ${art}<b>${U.esc(name)}</b><small>${need || full || U.esc(note)}</small>${U.price(price)}
  </button>`;

  U.livestock = (state) => {
    const now = window.YYZ_NOW();
    const { ranch, pond } = E.levels(state);
    const kept = state.pens.filter((pen) => pen.animalId).length + state.ponds.filter((item) => item.speciesId).length;
    const ready = state.pens.filter((pen) => pen.animalId && pen.state === 'ready').length + state.ponds.filter((item) => item.speciesId && item.state === 'ready').length;
    const [penFull, pondFull] = [state.pens.every((pen) => pen.animalId) && '没有空栏', state.ponds.every((item) => item.speciesId) && '没有空塘'];

    const picks = D.ANIMALS.map((animal) => pickCard({
      action: 'buy-animal', data: `data-animal="${animal.id}"`, art: A.animalBadge(animal.id, 'pick-art'), name: animal.desc.split(' · ')[0],
      note: `产${D.productName(animal.product)}`, price: animal.price, need: ranch.level < animal.level && `牧场 Lv.${animal.level}`, full: penFull,
    })).join('') + D.SPECIES.map((fish) => pickCard({
      action: 'stock-fry', data: `data-fry="${fish.id}"`, art: A.fishBadge(fish.id, 'pick-art'), name: fish.name,
      note: `鱼苗 · ${U.span(fish.growMs)}`, price: fish.fryCost, need: pond.level < fish.level && `鱼塘 Lv.${fish.level}`, full: pondFull,
    })).join('');

    const units = state.pens.map((pen, index) => penCard(pen, index, now)).join('')
      + U.expandTile(state, 'pen', { name: '扩建畜栏', list: state.pens, first: C.penCount, max: C.maxPens, level: ranch.level, at: '牧场' });
    const ponds = state.ponds.map((item, index) => pondCard(item, index, now)).join('')
      + U.expandTile(state, 'pond', { name: '扩建鱼塘', list: state.ponds, first: C.pondCount, max: C.maxPonds, level: pond.level, at: '鱼塘' });

    return U.poster({
      page: 'ranch', tag: `牧场 Lv.${ranch.level} · 鱼塘 Lv.${pond.level}`, title: '养殖', sub: '喂饱了才有收成', progress: ranch.progress,
      stats: [['在养', `${kept} / ${state.pens.length + state.ponds.length}`], ['可收', ready], ['玉米', state.inventory.corn || 0]],
    }) + U.panel({ title: '幼崽和鱼苗', meta: '点一下就放进空位', cls: 'picks', body: `<div class="pick-row" data-keep="young">${picks}</div>` })
      + `<div class="cols">${U.panel({
        title: '畜栏和鱼塘', cls: 'field', body: `<div class="units">${units}</div><div class="units">${ponds}</div>`,
        actions: U.btn('一键照料', 'livestock-care-all', null, { kind: 'small', icon: 'feed' }) + U.btn('一键收获', 'livestock-harvest-all', null, { kind: 'primary small', icon: 'basket' }),
      })}<aside class="side">${U.upgrade(state, 'ranch')}${U.upgrade(state, 'pond')}</aside></div>`;
  };
})();
