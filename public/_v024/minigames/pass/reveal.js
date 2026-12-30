// 开卡演出。玩家只需要撕一次封条，之后自动播放：单抽拆一盒亮出通行证；
// 十连和百连拆整盒，一张张翻开，点一下看下一张，全部看完或点「跳过」才摊开整面卡墙。3D 盒子在 unbox.js；只做展示，结果由服务端决定。
import { raysUrl, wallPackUrls } from './box-art.js?v=20261230-88';
import { artFonts } from './sheet.js?v=20261230-88';
import { coverSystemBars } from './motion.js?v=20261230-88';
import { foley } from './foley.js?v=20261230-88';
import { colorOf, rankOf, starCount, starsOf, tierClass } from './pass-traits.js?v=20261230-88';

const BOX_TIMEOUT = 8000;
/** 连抽逐张翻开的节奏，五个数对应 pass-traits.js 的五档：hold 是亮相后停多久，charge 是翻开前抖多久（毫秒）。 */
const PACE = {
  few: { speed: [1, 1, 1, 1, 1], charge: [0, 90, 480, 900, 1300], hold: [850, 1050, 1600, 2700, 3600] },
  many: { speed: [0.36, 0.42, 0.75, 1, 1], charge: [0, 0, 220, 700, 1200], hold: [90, 220, 800, 2000, 3200] },
};

const loadBox = () => import('./unbox.js?v=20261230-88');

/** 提前把 3D 开盒的代码取回来，弹出确认框时就可以开始。失败了没关系，正式播放时会再试。 */
export function preloadReveal() {
  loadBox().catch(() => {});
}

function buzz(card) {
  if (rankOf(card.rarity) >= 2) navigator.vibrate?.(rankOf(card.rarity) >= 3 ? [30, 40, 90] : 30);
}

/** 搭好全屏外壳。next / skip 由具体演法填。 */
function createShell(pool, count, esc) {
  const root = document.createElement('div');
  root.className = 'rv';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', '开盒');
  root.style.setProperty('--rays', raysUrl());
  root.innerHTML = `
    <header class="rv-bar">
      <p><strong>${esc(pool.name)}</strong><small>${count} 盒</small></p>
      <button class="rv-sound" type="button"></button>
      <button class="rv-skip" type="button">跳过</button>
    </header>
    <div class="rv-tally"></div>
    <div class="rv-stage"></div>
    <div class="rv-track" aria-hidden="true"></div>
    <footer class="rv-foot"><p class="rv-tip" aria-live="polite"></p><button class="rv-next btn primary" type="button"></button></footer>`;
  const find = (selector) => root.querySelector(selector);
  const ui = {
    root,
    esc,
    stage: find('.rv-stage'),
    track: find('.rv-track'),
    skip: find('.rv-skip'),
    next: find('.rv-next'),
    /** 顶上按星级统计，只数已经翻开的。 */
    tally(cards) {
      find('.rv-tally').innerHTML = [6, 5, 4, 3, 2, 1].map((stars) => `<span class="s-${stars}"><i>${'★'.repeat(stars)}</i><b>${cards.filter((card) => starCount(card) === stars).length}</b></span>`).join('');
    },
    count: (text) => { find('.rv-bar small').textContent = text; },
    phase(value, label, tip) {
      root.dataset.phase = value;
      if (label !== undefined) ui.next.textContent = label;
      if (tip !== undefined) find('.rv-tip').innerHTML = tip;
    },
  };
  const sound = find('.rv-sound');
  const showSound = () => {
    sound.textContent = foley.muted ? '声音 关' : '声音 开';
    sound.setAttribute('aria-pressed', String(!foley.muted));
  };
  showSound();
  sound.addEventListener('click', () => {
    foley.toggle();
    showSound();
  });
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    ui.skip.click();
  });
  return ui;
}

const fallBack = (image, src) => image.addEventListener('error', () => {
  image.src = src;
}, { once: true });

const captionOf = (card, esc) => `<b class="${tierClass(card)}">${starsOf(card)}</b><strong>${esc(card.name)}</strong>${card.fresh ? '<em>新点亮</em>' : ''}<small>${esc(card.sub || '')}</small>`;

// ---------- 撕盒子 ----------

/**
 * 摆出 3D 盒子等玩家撕易撕条。只有一张时拆一盒并亮出通行证；多张时拆整盒，再一张张翻开。
 * 返回 'done'（单抽看完了）、'dealt'（连抽全部翻完或点了跳过，该摊开卡墙了）或 'none'（舞台搭不起来）。
 */
async function playBox(ui, cards) {
  const { stage, esc } = ui;
  const [card] = cards;
  const single = cards.length === 1;
  const kind = single ? 'pack' : 'case';
  const few = cards.length <= 10;
  ui.root.dataset.kind = kind;
  ui.phase('loading', '自动拆开', '');
  ui.next.disabled = true;
  stage.innerHTML = `<div class="rv-aura" aria-hidden="true"></div>
    <div class="rv-view" role="img" aria-label="盒子，沿盒顶的撕条横向撕开，或点下方按钮自动拆开"></div>
    <div class="rv-hint" aria-hidden="true"><i></i><span>按住往左撕</span></div>`;
  if (!single) ui.track.innerHTML = few ? cards.map(() => '<i></i>').join('') : '<b></b>';
  ui.track.classList.toggle('bar', !few);
  const view = stage.querySelector('.rv-view');
  const aura = stage.querySelector('.rv-aura');
  const hint = stage.querySelector('.rv-hint');

  let close;
  let fail;
  const closed = new Promise((resolve, reject) => {
    close = resolve;
    fail = reject;
  });
  closed.catch(() => {});
  let viewer;
  let skipped = false;
  let dealing = false;
  let hurry = false;
  let advance = null;

  const finish = () => {
    ui.phase('done', '查看结果', captionOf(card, esc));
    ui.skip.textContent = '关闭';
    ui.next.disabled = false;
    ui.next.focus({ preventScroll: true });
  };
  const reveal = (shown) => {
    aura.className = `rv-aura rest ${tierClass(shown)}`;
    foley.play(shown.rarity);
    buzz(shown);
  };

  /** 亮相后停一会儿；点一下提前走，手还按在卡上就等松手。 */
  const hold = (ms) => new Promise((resolve) => {
    let timer;
    const tick = () => {
      if (viewer.pointer) timer = setTimeout(tick, 700);
      else advance();
    };
    advance = () => {
      clearTimeout(timer);
      advance = null;
      resolve();
    };
    timer = setTimeout(tick, ms);
  });
  /** 看下一张：停着就走，正在播就加快。 */
  const next = () => {
    if (!dealing) return;
    if (advance) advance();
    else {
      hurry = true;
      viewer.hasten();
    }
  };
  const arts = [];
  const prepare = (index) => {
    if (!cards[index] || arts[index]) return;
    arts[index] = viewer.prepare(cards[index]);
    arts[index].catch(() => {});
  };
  /** 连抽：一张张落下来翻开，翻开前只透出光，不写星级和名字。 */
  const dealAll = async () => {
    dealing = true;
    const pace = few ? PACE.few : PACE.many;
    ui.tally([]);
    ui.next.disabled = false;
    for (let index = 0; index < cards.length; index++) {
      const current = cards[index];
      const rank = rankOf(current.rarity);
      ui.phase('dealing', index === cards.length - 1 ? '看全部' : '下一张', '');
      ui.count(`第 ${index + 1} / ${cards.length} 张`);
      for (let ahead = 0; ahead < 3; ahead++) prepare(index + ahead);
      const art = await arts[index];
      arts[index] = null;
      if (viewer.disposed) return;
      aura.className = rank > 1 ? `rv-aura on ${tierClass(current)}` : 'rv-aura';
      const shown = () => {
        reveal(current);
        ui.tally(cards.slice(0, index + 1));
        ui.phase('dealing', undefined, captionOf(current, esc));
        if (few) {
          const slot = ui.track.children[index];
          slot.className = `on ${tierClass(current)}`;
          slot.innerHTML = `<img src="${esc(current.thumb || current.fallback)}" alt="">`;
        } else ui.track.firstChild.style.width = `${((index + 1) / cards.length) * 100}%`;
      };
      if (index) await viewer.deal(art, { speed: pace.speed[rank], charge: hurry ? 0 : pace.charge[rank] }, shown);
      else {
        await viewer.suspense(rank);
        await viewer.present(art, shown);
      }
      if (viewer.disposed) return;
      await hold(hurry ? 260 : pace.hold[rank]);
      hurry = false;
      if (viewer.disposed) return;
    }
    close('dealt');
  };
  /** 撕开以后全部自动播放，不用再点。 */
  const open = async () => {
    if (ui.root.dataset.phase !== 'sealed') return;
    ui.phase('busy', undefined, '');
    ui.next.disabled = true;
    await viewer.unseal();
    if (skipped || viewer.disposed) return;
    if (!single) {
      dealAll().catch(fail);
      return;
    }
    aura.className = `rv-aura on ${tierClass(card)}`;
    await viewer.suspense(rankOf(card.rarity));
    if (skipped || viewer.disposed) return;
    await viewer.present(viewer.art, () => reveal(card));
    if (!skipped && !viewer.disposed) finish();
  };
  /** 提示跟着撕条走。 */
  const seam = ({ left, right }) => {
    hint.style.setProperty('--x', `${right.x.toFixed(1)}px`);
    hint.style.setProperty('--y', `${right.y.toFixed(1)}px`);
    hint.style.setProperty('--run', `${((right.x - left.x) * -0.72).toFixed(1)}px`);
  };
  ui.next.onclick = () => {
    const { phase } = ui.root.dataset;
    if (phase === 'sealed') open();
    else if (phase === 'done') close('done');
    else next();
  };
  let from = null;
  view.addEventListener('pointerdown', (event) => {
    from = event;
  });
  view.addEventListener('pointerup', (event) => {
    if (from && Math.hypot(event.clientX - from.clientX, event.clientY - from.clientY) < 6) next();
    from = null;
  });
  ui.skip.onclick = () => {
    if (!single) close('dealt');
    else if (ui.root.dataset.phase === 'done' || !viewer) close('done');
    else {
      skipped = true;
      viewer.show(viewer.art);
      reveal(card);
      finish();
    }
  };

  try {
    const build = async () => {
      const [{ createUnbox }] = await Promise.all([loadBox(), artFonts()]);
      const color = single ? colorOf(card) : '#fff3d6';
      return createUnbox(view, kind, color, { open, seam, lost: () => fail(new Error('画面丢失')) }, single ? card : null);
    };
    let late = false;
    const building = build();
    building.then((built) => late && built.dispose(), () => {});
    const timer = new Promise((_, reject) => setTimeout(() => {
      late = !viewer;
      reject(new Error('加载超时'));
    }, BOX_TIMEOUT));
    const built = await Promise.race([building, timer, closed]);
    if (typeof built === 'string') {
      late = true;
      return built;
    }
    viewer = built;
    await viewer.enter(ui.pool);
    if (!viewer.art) prepare(0);
    Promise.resolve(viewer.art || arts[0]).then((art) => viewer.warm(art)).catch((error) => console.warn('没能提前备好通行证：', error.message));
    if (!skipped && !viewer.disposed) {
      ui.phase('sealed', '自动拆开', `<strong>沿盒顶撕开封条</strong><small>${single ? '撕开后自动出卡' : `撕开后一张张翻开，共 ${cards.length} 张`}</small>`);
      ui.next.disabled = false;
      ui.next.focus({ preventScroll: true });
    }
    return await closed;
  } catch (error) {
    console.warn('3D 盒子不可用，改用平面版：', error.message);
    ui.skip.textContent = '跳过';
    return dealing ? 'dealt' : 'none';
  } finally {
    viewer?.dispose();
    ui.track.innerHTML = '';
  }
}

// ---------- 十连 / 百连 ----------

/**
 * 卡墙。waiting 为假时直接摊开全部结果；为真是没有 3D 时的平面版：
 * 等玩家在盒子上划一下或点按钮，再一盒盒按顺序拆开。
 */
async function playWall(ui, cards, waiting) {
  const { stage, esc } = ui;
  const few = cards.length <= 10;
  ui.root.dataset.kind = 'wall';
  ui.next.disabled = false;
  wallPackUrls(ui.pool, few ? 400 : 150).forEach((url, index) => stage.style.setProperty(`--pack${index}`, url));
  stage.innerHTML = `<div class="rv-wall${cards.length === 1 ? ' one' : few ? ' few' : ''}">${cards.map((card, index) => `
    <button class="hb" type="button" data-index="${index}" style="--art:var(--pack${index % 8})" aria-label="第 ${index + 1} 盒，还没拆">
      <i class="hb-halo"></i>
      <span class="hb-face"><img src="${esc(card.thumb)}" data-fallback="${esc(card.fallback)}" alt="" decoding="async" draggable="false">${card.fresh ? '<b class="hb-new">新</b>' : ''}${card.finish ? '<b class="hb-style">✦</b>' : ''}</span>
      <span class="hb-pack"><i></i><i></i></span>
      ${few ? `<span class="hb-name">${esc(card.name)}</span>` : ''}
    </button>`).join('')}</div><div class="rv-spot"></div>`;
  for (const image of stage.querySelectorAll('.hb-face img')) fallBack(image, image.dataset.fallback);
  const grid = stage.querySelector('.rv-wall');
  const spot = stage.querySelector('.rv-spot');
  const boxes = [...grid.children];

  let timers = [];
  let spotTimer;
  const later = (job, wait) => timers.push(setTimeout(job, wait));
  const halt = () => {
    timers.forEach(clearTimeout);
    timers = [];
    clearTimeout(spotTimer);
    spot.classList.remove('show');
  };

  ui.tally([]);
  ui.count(`${cards.length} 盒`);

  /** 把一张卡放大到中间；不给时长就一直显示到再点一下。 */
  function show(index, ms) {
    const card = cards[index];
    spot.innerHTML = `<div class="spot-card ${tierClass(card)}"><span class="spot-face"><img src="${esc(card.thumb)}" alt="" draggable="false"></span><p>${captionOf(card, esc)}</p></div>`;
    const image = spot.querySelector('img');
    fallBack(image, card.fallback);
    spot.classList.add('show');
    spot.classList.toggle('hold', !ms);
    clearTimeout(spotTimer);
    if (ms) spotTimer = setTimeout(() => spot.classList.remove('show'), ms);
    else import('./pass-still.js?v=20261230-88').then(({ sharpen }) => sharpen(image, card), () => {});
  }

  function open(index) {
    const box = boxes[index];
    if (box.classList.contains('opened')) return false;
    box.classList.add('opened', ...tierClass(cards[index]).split(' '));
    box.setAttribute('aria-label', `${cards[index].name}，${starCount(cards[index])} 星，点击放大`);
    return true;
  }

  function finish() {
    halt();
    boxes.forEach((_, index) => open(index));
    ui.tally(cards);
    const fresh = cards.filter((card) => card.fresh).length;
    ui.phase('done', '查看结果', `<strong>${cards.length} 盒已全部拆开</strong><small>${fresh ? `新点亮 ${fresh} 款 · ` : ''}点卡面可放大</small>`);
    ui.skip.textContent = '关闭';
    ui.next.focus({ preventScroll: true });
  }

  /** 按顺序一盒盒拆；十盒以内每张都放大亮相，更多时只放大 6 星。 */
  function openAll() {
    ui.phase('opening', '跳过动画', `<strong>正在拆开 ${cards.length} 盒</strong>`);
    foley.play('rip');
    let at = 60;
    cards.forEach((card, index) => {
      const rank = rankOf(card.rarity);
      const step = (few ? [900, 1100, 1500, 2300, 3000] : [170, 260, 1000, 1700, 2600])[rank];
      later(() => {
        open(index);
        ui.tally(cards.slice(0, index + 1));
        foley.play(card.rarity);
        buzz(card);
        if (few || rank > 1) show(index, step - 80);
      }, at);
      at += step;
    });
    later(finish, at + 420);
  }

  grid.addEventListener('click', (event) => {
    const box = event.target.closest('.hb');
    if (box && ui.root.dataset.phase === 'done') show(Number(box.dataset.index));
  });
  // 平面版的撕封条：在盒墙上横着划一段。
  let from = null;
  grid.addEventListener('pointerdown', (event) => {
    from = event.clientX;
  });
  grid.addEventListener('pointermove', (event) => {
    if (!event.buttons) from = null; // 在盒墙外松开的手
    if (from === null || ui.root.dataset.phase !== 'sealed' || Math.abs(event.clientX - from) < 60) return;
    from = null;
    openAll();
  });
  grid.addEventListener('pointerup', () => {
    from = null;
  });
  spot.addEventListener('click', () => spot.classList.remove('show', 'hold'));

  try {
    await new Promise((resolve) => {
      ui.next.onclick = () => {
        const { phase } = ui.root.dataset;
        if (phase === 'sealed') openAll();
        else if (phase === 'opening') finish();
        else resolve();
      };
      ui.skip.onclick = () => {
        if (ui.root.dataset.phase === 'done') resolve();
        else finish();
      };
      if (!waiting) {
        finish();
        return;
      }
      ui.phase('sealed', '撕开封条', '<strong>在盒子上横着划一下</strong><small>撕开后一张张拆开</small>');
      ui.next.focus({ preventScroll: true });
    });
  } finally {
    halt();
  }
}

/**
 * 播放开盒动画，玩家看完或跳过后返回。系统设置了减少动态效果时直接跳过。
 * cards: [{ rarity, stars, prism, name, title, sub, image, thumb, fallback, fresh, finish, serial, wear, seed }]，wear 是 0–1 的磨损值，seed 决定伤痕长在哪；
 * pool: { name, number, tint, issues, cards, operators: [{ name, editions }] }，number 为 0 表示混盒池。
 */
export async function playReveal(cards, { esc, pool }) {
  if (!cards.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  foley.unlock();
  const ui = createShell(pool, cards.length, esc);
  ui.pool = pool;
  document.body.append(ui.root);
  coverSystemBars(true);
  try {
    const result = await playBox(ui, cards);
    if (result !== 'done') await playWall(ui, cards, result === 'none');
  } finally {
    ui.root.remove();
    coverSystemBars(false);
  }
}
