// 干员剧情（上）：叙拉古的雨、打瓶子、剪线、交警徽、挨拳、别人的记忆。每间一个主体，占满半屏以上。
// board(房间) 画主体；play(动作的上下文) 演刚才那一步，返回多久以后亮结果；marked(框, 选中的牌) 在点牌的时候调用。
import { esc, sound } from '../../play/shell.js?v=20261230-89';
import { cardHtml } from './card.js?v=20261230-89';
import { move, shake } from './fx.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { MORE_TALES } from './tales-b.js?v=20261230-89';
import { acts, flash, flood, markCard, prop, react, scatter, slice, spotIn, tagOf, weather } from './tales-kit.js?v=20261230-89';
import { bigTile, pips, slotOf } from './tiles.js?v=20261230-89';

const told = (events, what) => events.find((event) => event.type === 'room' && event.what === what);
const canPick = (options, id) => options.find((option) => option.id === id)?.pick?.uids || [];

/* ---------- 叙拉古的雨 ---------- */

const texas = {
  board: ({ board, options, done }) => {
    const able = canPick(options, 'toss');
    return `${weather('rain')}<div class="ta-hood${done ? ' is-done' : ''}"><i></i><i></i>
      <div>${board.offers.map(({ card }) => markCard(card, able.includes(card.uid))).join('')}</div></div>`;
  },
  play({ box, events, sent, spots }) {
    if (!told(events, 'transform')) return 0;
    sent.forEach((card, index) => slice(box, card, spots[index], index * 90));
    sound.play('hit');
    const cards = box.querySelectorAll('.ta-hood .ex-card');
    cards.forEach((card, index) => move(card, [{ transform: 'translateY(-2.4rem) rotate(24deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 380, { delay: 640 + index * 80, fill: 'backwards' }));
    return 1250;
  },
};

/* ---------- 派对打瓶子 ---------- */

/** 要打几枪，对应哪种厚薄。 */
const GLASS = { 1: 'thin', 2: 'middle', 3: 'thick', 4: 'thick' };
const bottleHtml = (options) => ({ need, face, hit }, index) => `<button type="button" class="${hit ? 'is-hit' : ''} is-need-${need}" ${slotOf(options, 'shoot', index)}>
  ${prop(hit ? 'bottle_shards' : `bottle_${GLASS[need]}`)}${tagOf(face)}<em>${hit ? '到手' : '<i></i>'.repeat(need)}</em></button>`;

const exusiai = {
  board: ({ board, options }) => `${weather('petal')}<div class="ta-range"><div>${board.bottles.map(bottleHtml(options)).join('')}</div>
    <p>${pips(board.bullets, 6, 'is-ammo')}<b>${board.bullets}</b></p></div>`,
  play({ box, stage, events }) {
    const shot = told(events, 'shoot');
    if (!shot) return 0;
    const bottle = box.querySelectorAll('.ta-range button')[shot.index];
    const at = spotIn(box, bottle);
    const image = bottle.querySelector('.ta-prop');
    const whole = image.src;
    image.src = whole.replace('shards', GLASS[shot.times]);
    react(stage, 'lean');
    // 厚瓶子一枪枪地裂，最后一枪才碎。
    for (let i = 0; i < shot.times; i += 1) {
      setTimeout(() => {
        flash(box, '', 'ta-muzzle', [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.3)', opacity: 0 }], 170).style.cssText = `left:${at.x + (i % 2 ? 12 : -10)}px;top:${at.y - 8 * i}px`;
        move(bottle, [{ transform: 'rotate(0)' }, { transform: `rotate(${i % 2 ? -5 : 5}deg)` }, { transform: 'none' }], 150);
        sound.play('hit');
        if (i < shot.times - 1) return;
        image.src = whole;
        scatter(box, at, { tone: '#bfe6ea', cls: 'is-glass' });
        shake(box, 5);
      }, i * 170);
    }
    return shot.times * 170 + 260;
  },
};

/* ---------- 剪哪根线 ---------- */

const w = {
  board({ board, options, done, log }) {
    const cut = board.wires.findIndex((wire) => wire.cut);
    const boomed = done && /^是/.test(log.at(-1) || '');
    const wire = ({ color, cut: gone }, index) => `<button type="button" class="is-${color}${gone ? ' is-cut' : ''}" ${slotOf(options, 'cut', index)} aria-label="${color}"><i></i><i></i></button>`;
    return `<div class="ta-bomb${boomed ? ' is-boomed' : ''}${done && !boomed ? ' is-safe' : ''}">
        <div>${prop('bomb_case')}${board.wires.map(wire).join('')}</div>
        <p>${prop('bomb_panel')}<b>${done && cut >= 0 && !boomed ? '00:01' : (boomed && '00:00') || '00<i>:</i>13'}</b></p></div>
      <ol class="ta-says">${board.lines.map((line, index) => `<li style="--i:${index}">${esc(line)}</li>`).join('')}<li class="is-note">只有一句是真的</li></ol>`;
  },
  play({ box, stage, events }) {
    const snip = told(events, 'cut');
    if (!snip) return 0;
    const wire = box.querySelector('.is-cut');
    const at = spotIn(box, wire);
    scatter(box, at, { tone: '#ffe9a8', count: 8, far: 0.6, ms: 360 });
    sound.play('tap');
    if (snip.right) {
      move(box.querySelector('.ta-bomb > div'), [{ transform: 'none' }, { transform: 'translateY(-.06rem)' }, { transform: 'none' }], 300, { delay: 300 });
      return 620;
    }
    react(stage, 'laugh');
    setTimeout(() => {
      flood(stage, '#fff', 900);
      shake(stage.querySelector('.ex-set'), 22);
      scatter(box, spotIn(box, box.querySelector('.ta-bomb')), { tone: '#2b2d33', count: 22, far: 4, ms: 900 });
      sound.play('lose');
    }, 620);
    return 1050;
  },
};

/* ---------- 交出去的警徽 ---------- */

const chen = {
  board({ board, options, done }) {
    const able = canPick(options, 'drop');
    return `<div class="ta-rail${done ? ' is-done' : ''}"><div class="ta-badge">${prop('badge')}</div>
      <div class="ta-row">${done ? '' : board.offers.map(({ card }) => markCard(card, able.includes(card.uid))).join('')}</div>
      <div class="ta-sword">${prop('sword')}${prop('sheath')}</div></div>`;
  },
  /** 剑出过鞘以后，她的牌站在光里。 */
  after({ box, events }) {
    const card = told(events, 'found')?.face.card;
    if (!card) return;
    const row = box.querySelector('.ta-row');
    row.innerHTML = `<div class="ta-lit">${cardHtml(card)}</div>`;
    move(row.firstElementChild, [{ transform: 'translateY(.5rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], 420, { delay: 860, fill: 'backwards' });
  },
  play({ box, stage, events, sent, spots }) {
    const got = told(events, 'found');
    if (!got) return 0;
    const badge = spotIn(box, box.querySelector('.ta-badge'));
    sent.forEach((card, index) => {
      const el = flash(box, cardHtml(card), 'ta-thrown', [
        { transform: 'translate(-50%, -50%)', opacity: 1 },
        { transform: `translate(calc(-50% + ${badge.x - spots[index].x}px), calc(-50% + ${badge.y - spots[index].y}px)) scale(.3) rotate(-14deg)`, opacity: 0 },
      ], 460, { delay: index * 90 });
      el.style.cssText = `left:${spots[index].x}px;top:${spots[index].y}px;width:${spots[index].width}px`;
    });
    const sword = box.querySelector('.ta-sword .ta-prop');
    move(sword, [{ transform: 'none' }, { transform: 'translate(6%, -6%)', offset: 0.4 }, { transform: 'translate(120%, -120%)' }], 520, { delay: 360, fill: 'forwards' });
    setTimeout(() => {
      flash(stage, '', 'ta-slash', [{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: 1, offset: 0.35 }, { transform: 'scaleX(1) scaleY(4)', opacity: 0 }], 620);
      flood(stage, '#d8283f', 520, 0.55);
      shake(stage.querySelector('.ex-set'), 9);
      sound.play('hit');
    }, 760);
    return 1150;
  },
};

/* ---------- 再来一拳 ---------- */

const CRACK = '<svg viewBox="0 0 600 120" aria-hidden="true"><path d="M300 60 220 40 170 58 96 30M300 60l70-26 60 22 92-30"/><path d="M300 60l-40 34-70 6-60 18M300 60l30 40 80 4 50 14"/><path d="M220 40l-20-36M370 34l24-32M170 58 60 84M430 56l130 30"/></svg>';

const hoshiguma = {
  board({ board, options, done, did }) {
    const { at, punches } = board;
    const taken = done && did?.id === 'punch' ? punches.length : at;
    const step = ({ name, pain, reward }, index) => `<li class="${index < taken ? 'is-past' : ''}${index === at && !done ? ' is-at' : ''}"><b>${esc(name)}</b><strong>${icon('heart')}−${pain}</strong>${reward.map(tagOf).join('')}</li>`;
    const last = taken === punches.length ? `<div class="ta-prize">${punches.at(-1).reward.map((face) => bigTile(face, '', 'div')).join('')}</div>` : '';
    return `<div class="ta-street is-crack-${taken}">${CRACK}</div>${last}
      <button type="button" class="ta-fist is-${at}" ${acts(options, 'punch')} aria-label="${esc(punches[at].name)}">${prop('hand_rock')}<span>再来</span></button>
      <ol class="ta-punches">${punches.map(step).join('')}</ol>`;
  },
  play({ box, stage, events }) {
    const hit = told(events, 'punch');
    if (!hit) return 0;
    const size = 2.6 + hit.index * 0.8;
    flash(stage, prop('hand_rock'), 'ta-blow', [
      { transform: 'translate(-90%, -50%) scale(.7)', opacity: 0 }, { transform: 'translate(-110%, -50%) scale(.8)', opacity: 1, offset: 0.3 },
      { transform: 'translate(-110%, -50%) scale(.8)', opacity: 1, offset: 0.5 }, { transform: `translate(-34%, -50%) scale(${size})`, opacity: 1, offset: 0.62 },
      { transform: `translate(-34%, -50%) scale(${size})`, opacity: 1, offset: 0.78 }, { transform: `translate(-60%, -50%) scale(${size * 0.8})`, opacity: 0 },
    ], 900, { easing: 'linear' });
    react(stage, 'back');
    setTimeout(() => {
      flood(stage, '#fff', 260, 0.8);
      shake(stage.querySelector('.ex-set'), 14 + hit.index * 8);
      move(box.querySelector('.ta-street svg'), [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], 240);
      sound.play('hit');
    }, 560);
    return 1000;
  },
};

/* ---------- 不属于我的记忆 ---------- */

const surtr = {
  board: ({ board, options, done, did }) => `${weather('ash')}<div class="ta-memories${done ? ' is-done' : ''}">${board.offers.map(({ card }, index) => (
    `<div class="${done && did?.id === 'claim' && did.index === index ? 'is-mine' : ''}" style="--i:${index}"><i></i>${cardHtml(card, { tag: 'button', attrs: slotOf(options, 'claim', index) })}</div>`
  )).join('')}</div>`,
  play({ box, choice }) {
    const mine = choice?.id === 'claim' && box.querySelectorAll('.ta-memories > div')[choice.index];
    if (!mine) return 0;
    const at = spotIn(box, mine);
    const card = mine.querySelector('.ex-card');
    move(card, [{ transform: 'none', filter: 'none' }, { transform: 'scale(1.12)', filter: 'brightness(1.8) sepia(.8)', offset: 0.5 }, { transform: 'scale(1)', filter: 'none' }], 760);
    setTimeout(() => scatter(box, at, { tone: '#ff8a3c', count: 20, far: 1.8, ms: 760 }), 300);
    sound.play('lose');
    return 820;
  },
};

const TALES = { st_texas: texas, st_exusiai: exusiai, st_w: w, st_chen: chen, st_hoshiguma: hoshiguma, st_surtr: surtr, ...MORE_TALES };

export const taleOf = (id) => TALES[id] || null;
