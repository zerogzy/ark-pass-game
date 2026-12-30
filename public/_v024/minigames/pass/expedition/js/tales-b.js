// 干员剧情（下）：九个缪缪、撕书页、三声铃、割麦子、点名册、点心。写法同 tales.js。
import { esc, isStill, sound } from '../../play/shell.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { boxOf } from './field.js?v=20261230-87';
import { move, shake } from './fx.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { UNIT } from './stage-plan.js?v=20261230-87';
import { acts, burnTo, flash, flood, markCard, prop, react, scatter, spotIn, tagOf, weather } from './tales-kit.js?v=20261230-87';
import { bigTile, slotOf } from './tiles.js?v=20261230-87';
import { createUnits } from './units/index.js?v=20261230-87';

const told = (events, what) => events.filter((event) => event.type === 'room' && event.what === what);

/* ---------- 九个缪缪 ---------- */

const MLYSS = 'char_249_mlyss';
let crowd = null;

/** 池子里还站着谁：没问过的都在，找到以后只剩真的那个。melted 是刚化掉的几位，先站着再化。 */
function standIn(pool, { asked, found }, melted) {
  crowd?.destroy();
  const canvas = document.createElement('canvas');
  const host = document.createElement('div');
  host.className = 'ta-crowd';
  host.append(canvas);
  pool.append(host);
  const units = createUnits(canvas);
  crowd = units;
  const gone = new Set(asked.map(({ at }) => at));
  const { height } = boxOf(pool);
  const cells = [...pool.querySelectorAll('button')];
  const here = new Map();
  cells.forEach((cell, index) => {
    const stays = found === null ? !gone.has(index) : index === found;
    if (!stays && !melted.includes(index)) return;
    const { x, y } = spotIn(host, cell);
    const unit = units.add(MLYSS, { x, y: y + height * 0.1, scale: (height * 0.44) / UNIT, flip: index % 2 === 1, z: index });
    here.set(index, unit);
    // 各做各的：错开一点开始，偶尔有人挥挥手。
    if (!isStill()) unit.ready.then(() => setTimeout(() => crowd === units && canvas.isConnected && units.play(unit, index % 3 ? 'idle' : 'skill1'), index * 420));
  });
  const watch = setInterval(() => {
    if (canvas.isConnected && crowd === units) return;
    clearInterval(watch);
    units.destroy();
    if (crowd === units) crowd = null;
  }, 500);
  return { units, here };
}

const muelsyse = {
  board({ board, options }) {
    const near = new Map(board.asked.map(({ at, near: steps }) => [at, steps]));
    const cell = (_, index) => {
      const rings = near.get(index);
      const state = index === board.found ? 'is-found' : (rings !== undefined && 'is-asked') || '';
      return `<button type="button" class="${state}" ${slotOf(options, 'ask', index)} aria-label="第 ${index + 1} 个">${rings ? `${'<i></i>'.repeat(rings)}<b>${rings}</b>` : ''}</button>`;
    };
    return `<div class="ta-pool">${Array.from({ length: 9 }, cell).join('')}</div>
      <p class="ta-count">水上的数字：离真的她还有几步<b>还能问 ${board.tries} 次</b></p>`;
  },
  after({ box, board, events }) {
    const [ask] = told(events, 'found');
    const ended = ask && board.found !== null;
    const melted = ended ? [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((index) => index !== board.found && !board.asked.some(({ at }) => at === index && at !== ask.index)) : (ask && [ask.index]) || [];
    const pool = box.querySelector('.ta-pool');
    const { units, here } = standIn(pool, board, melted);
    melted.forEach((index, order) => {
      const unit = here.get(index);
      if (!unit) return;
      setTimeout(() => {
        if (!pool.isConnected) return;
        scatter(pool, spotIn(pool, pool.querySelectorAll('button')[index]), { tone: '#9fe6f2', count: 8, far: 0.6, ms: 560, cls: 'is-drop' });
        units.remove(unit, { ms: 240 });
      }, 260 + order * 40);
    });
  },
  play({ stage, events }) {
    if (!told(events, 'found').length) return 0;
    sound.play('draw');
    react(stage, 'nod');
    return 780;
  },
};

/* ---------- 只许带走两页 ---------- */

const holhaiya = {
  board({ board, options, done }) {
    const { page, at, total, taken, max } = board;
    const holes = Array.from({ length: max }, (_, index) => (taken[index] ? tagOf(taken[index]) : '<span class="ta-tag is-empty"></span>')).join('');
    return `${weather('dust')}<div class="ta-book${done ? ' is-shut' : ''}">${prop('book_open')}
      <section><h3>带走 ${taken.length} / ${max}</h3>${holes}</section>
      <section class="ta-page">${page ? `<small>第 ${at + 1} 页，共 ${total} 页</small>${page.card ? cardHtml(page.card) : bigTile(page, '', 'div')}` : '<em>书合上了</em>'}</section>
      ${page ? `<button type="button" class="ta-tear" ${acts(options, 'take')}>${icon('scissors')}撕下</button>
        <button type="button" class="ta-turn" ${acts(options, 'turn')}>翻过去${icon('chevron')}<small>还剩 ${total - 1 - at} 页</small></button>` : ''}</div>`;
  },
  play({ box, stage, choice, before }) {
    if (!before?.page) return 0;
    const book = box.querySelector('.ta-book');
    const inside = before.page.card ? cardHtml(before.page.card) : bigTile(before.page, '', 'div');
    if (choice?.id === 'take') {
      flash(book, `${prop('book_page')}<div>${inside}</div>`, 'ta-leaf', [
        { transform: 'none', opacity: 1 }, { transform: 'translate(-4%, -14%) rotate(-9deg)', opacity: 1, offset: 0.4 }, { transform: 'translate(-130%, 10%) rotate(-24deg) scale(.4)', opacity: 0 },
      ], 720);
      sound.play('flip');
      return 640;
    }
    flash(book, `${prop('book_page')}<div>${inside}</div>`, 'ta-leaf is-turning', [
      { transform: 'none', opacity: 1, filter: 'none' }, { transform: 'rotateY(-90deg)', opacity: 1, filter: 'brightness(.8)', offset: 0.5 }, { transform: 'rotateY(-178deg)', opacity: 0, filter: 'grayscale(1) brightness(.3)' },
    ], 620);
    setTimeout(() => scatter(book, { x: boxOf(book).width * 0.25, y: boxOf(book).height * 0.5 }, { tone: '#8d857b', count: 16, far: 1.2, ms: 620 }), 420);
    react(stage, 'nod');
    sound.play('flip');
    return 640;
  },
};

/* ---------- 三声铃 ---------- */

const sbell = {
  board({ board, options }) {
    const { order, encore, total } = board;
    const now = order.length;
    const bell = (_, index) => {
      const act = board.acts.find(({ id }) => id === order[index]);
      const state = act ? 'is-rung' : (index === now && 'is-next') || '';
      return `<li class="${state}"><span>${prop('bell_tongue')}${prop('bell_body')}</span><b>${act ? esc(act.name) : ['第一声', '第二声', '第三声'][index]}</b>${index === encore ? '<small>响两次</small>' : ''}</li>`;
    };
    const plates = board.acts.map(({ id, name, text }) => `<button type="button" class="${order.includes(id) ? 'is-used' : ''}" ${acts(options, id)}><b>${esc(name)}</b><small>${esc(text)}</small></button>`);
    return `${weather('snow')}<ol class="ta-bells">${Array.from({ length: total }, bell).join('')}</ol><div class="ta-plates">${now < total ? plates.join('') : ''}</div>`;
  },
  play({ box, stage, events }) {
    const rings = told(events, 'ring');
    if (!rings.length) return 0;
    const bell = [...box.querySelectorAll('.ta-bells .is-rung')].at(-1);
    const [tongue, body] = bell.querySelectorAll('.ta-prop');
    const swing = (far) => [0, far, -far * 0.8, far * 0.5, -far * 0.25, 0].map((turn) => ({ transform: `rotate(${turn}deg)` }));
    rings.forEach((_, index) => {
      setTimeout(() => {
        move(body, swing(index ? 13 : 24), 760);
        move(tongue, swing(index ? -18 : -34), 760);
        const at = spotIn(box, body);
        for (let i = 0; i < 3; i += 1) {
          flash(box, '', `ta-wave${index ? ' is-back' : ''}`, [{ transform: 'scale(.2)', opacity: 0.9 }, { transform: 'scale(1)', opacity: 0 }], 900, { delay: i * 130 }).style.cssText = `left:${at.x}px;top:${at.y}px`;
        }
        sound.play('place');
        // 回来的那一声把雪震塌。
        if (index) {
          shake(stage.querySelector('.ex-set'), 10);
          flash(stage, '', 'ta-avalanche', [{ transform: 'translateY(-100%)', opacity: 1 }, { transform: 'translateY(60%)', opacity: 1, offset: 0.7 }, { transform: 'translateY(100%)', opacity: 0 }], 900);
        }
      }, index * 620);
    });
    return 520 + rings.length * 400;
  },
};

/* ---------- 一镰一排 ---------- */

const crow = {
  board({ board, options }) {
    const { size, cells } = board;
    const cut = (index, down) => `<button type="button" class="ta-cut${down ? ' is-down' : ''}" ${slotOf(options, 'swing', index)} aria-label="割第 ${(index % size) + 1} ${down ? '列' : '行'}">${prop('sickle')}</button>`;
    const cell = ({ face, cut: gone }) => `<div class="ta-wheat${gone ? ' is-cut' : ''}">${prop(gone ? 'wheat_down' : 'wheat_up').repeat(3)}${gone ? '' : tagOf(face)}</div>`;
    const rows = Array.from({ length: size }, (_, row) => cut(row, false) + cells.slice(row * size, row * size + size).map(cell).join(''));
    return `<div class="ta-land${board.cuts ? '' : ' is-dusk'}"><i></i>${[0, 1, 2].map((col) => cut(size + col, true)).join('')}${rows.join('')}</div>`;
  },
  play({ box, stage, events, before }) {
    const [swing] = told(events, 'swing');
    if (!swing) return 0;
    const land = box.querySelector('.ta-land');
    const cells = [...box.querySelectorAll('.ta-wheat')];
    const [first, last] = [spotIn(land, cells[swing.cells[0]]), spotIn(land, cells[swing.cells.at(-1)])];
    const blade = flash(land, prop('sickle'), 'ta-blade', [
      { transform: 'translate(-90%, -60%) rotate(-50deg)', opacity: 0 }, { transform: 'translate(-60%, -60%) rotate(-20deg)', opacity: 1, offset: 0.2 },
      { transform: `translate(calc(-50% + ${last.x - first.x}px), calc(-60% + ${last.y - first.y}px)) rotate(60deg)`, opacity: 1, offset: 0.75 },
      { transform: `translate(calc(-20% + ${last.x - first.x}px), calc(-60% + ${last.y - first.y}px)) rotate(110deg)`, opacity: 0 },
    ], 620);
    blade.style.cssText = `left:${first.x}px;top:${first.y}px`;
    react(stage, 'lean');
    sound.play('flip');
    swing.cells.forEach((index, order) => {
      const node = cells[index];
      const at = spotIn(land, node);
      setTimeout(() => {
        scatter(land, at, { tone: '#f0cf6a', count: 9, far: 0.8, ms: 520 });
        const face = before?.cells?.[index]?.face;
        if (face) flash(land, tagOf(face), 'ta-rise', [{ transform: 'translate(-50%, -50%)', opacity: 1 }, { transform: 'translate(-50%, -260%) scale(1.5)', opacity: 0 }], 780).style.cssText = `left:${at.x}px;top:${at.y}px`;
      }, 150 + order * 120);
    });
    return 900;
  },
};

/* ---------- 点名册 ---------- */

const necras = {
  board({ options, done }, run) {
    const call = options.find(({ id }) => id === 'call');
    const able = call?.pick?.uids || [];
    const gains = (call?.effects || []).map((text, index) => `<li data-tier="${index + 1}"><b>${index + 1}</b>${esc(text.replace(/^\d 张：/, ''))}</li>`).join('');
    const names = done ? '' : `<div class="ta-row">${run.deck.map((card) => markCard(card, able.includes(card.uid))).join('')}</div>`;
    const candles = Array.from({ length: 6 }, (_, index) => `<i style="--i:${index}"></i>`).join('');
    return `<div class="ta-coffin${done ? ' is-open' : ''}" style="--open:${done ? 1 : 0}"><i></i><b></b></div>
      <div class="ta-roll">${prop('book_open')}<ul></ul>${prop('pen', 'is-pen')}<ol>${gains}</ol></div><div class="ta-candles" aria-hidden="true">${candles}</div>${names}`;
  },
  marked(box, cards) {
    box.querySelector('.ta-roll ul').innerHTML = cards.map((card) => `<li>${esc(card.name)}</li>`).join('');
    for (const node of box.querySelectorAll('[data-tier]')) node.classList.toggle('is-on', Number(node.dataset.tier) === cards.length);
    box.querySelector('.ta-coffin').style.setProperty('--open', cards.length * 0.18);
    const pen = box.querySelector('.is-pen');
    move(pen, [{ transform: 'none' }, { transform: 'translate(-.2rem, .1rem) rotate(-8deg)' }, { transform: 'translate(.1rem, .12rem) rotate(4deg)' }, { transform: 'none' }], 320);
  },
  play({ box, stage, events, sent, spots }) {
    const [got] = told(events, 'found');
    if (!got) return 0;
    const grave = spotIn(box, box.querySelector('.ta-coffin'));
    sent.forEach((card, index) => burnTo(box, card, spots[index], grave, index * 110));
    move(box.querySelector('.ta-coffin b'), [{ transform: 'none' }, { transform: `translateX(${10 + sent.length * 16}%) rotate(${sent.length}deg)` }], 700, { delay: 600, fill: 'both' });
    setTimeout(() => flood(stage, sent.length > 3 ? '#fff' : '#7fa8ff', 700, 0.5 + sent.length * 0.1), 1000);
    sound.play('lose');
    return 1300;
  },
};

/* ---------- 没人碰的点心 ---------- */

const bluep = {
  board({ options, done, did }) {
    const left = done ? ({ all: 'is-empty', one: 'is-less', test: 'is-gone' }[did?.id] || '') : '';
    const one = options.find(({ id }) => id === 'one');
    return `<div class="ta-table ${left}"><button type="button" class="ta-dish" ${acts(options, 'all')}>${prop('dessert')}<i></i><i></i><i></i>${done ? '' : '<b>全部吃光</b><small>传闻说会中毒。她说不会</small>'}</button>
      ${one ? `<button type="button" class="ta-bite" ${acts(options, 'one')}><span>${prop('dessert')}</span><b>尝一块</b><small>${one.effects.map(esc).join('，')}</small></button>
        <button type="button" class="ta-strip" ${acts(options, 'test')}><i></i><b>偷偷验一下</b><small>知道有没有毒</small></button>` : ''}</div>`;
  },
  play({ stage, choice }) {
    if (!choice) return 0;
    if (choice.id === 'test') {
      react(stage, 'back');
      return 500;
    }
    // 先泛一圈紫，什么也没发生，再暖起来。
    flash(stage, '', 'ta-venom', [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0.9, offset: 0.55 }, { opacity: 0 }], 900);
    setTimeout(() => {
      flood(stage, 'radial-gradient(closest-side, rgb(255 226 170 / .9), rgb(255 190 150 / .4))', 700, 0.8);
      react(stage, 'laugh');
    }, 720);
    return 1100;
  },
};

export const MORE_TALES = { st_muelsyse: muelsyse, st_holhaiya: holhaiya, st_sbell2: sbell, st_crow: crow, st_necras: necras, st_bluep: bluep };
