// 房间里每一步的动静：翻开、开箱、转盘、砸中、打响。棋盘已经画成最新的样子，这里在上面补播一遍。
import { sound } from '../../play/shell.js?v=20261230-87';
import { SLICE } from './boards-games.js?v=20261230-87';
import { field } from './field.js?v=20261230-87';
import { move, shake } from './fx.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { prop, stack } from './things.js?v=20261230-87';
import { faceTile } from './tiles.js?v=20261230-87';

const FLIP = [{ transform: 'rotateY(90deg)' }, { transform: 'none' }];
const POP = [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.08)', opacity: 1, offset: 0.6 }, { transform: 'none' }];
const RATTLE = [{ transform: 'rotate(0)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(6deg)' }, { transform: 'none' }];

const cellOf = (box, index) => box.querySelectorAll('.ex-cells > *, .ex-bottles > *, .ex-wires > *, .ex-square > *, .ex-cups > *')[index];

/** 没配上的两份：先亮出来，看清了再盖回去。 */
function flash(box, slots, faces) {
  slots.forEach((slot, order) => {
    const cell = cellOf(box, slot);
    if (!cell) return;
    const shown = document.createElement('div');
    shown.innerHTML = `<div class="ex-file is-open is-wrong">${stack('file_pouch', 'file_flap')}${faceTile(faces[order])}</div>`;
    const face = shown.firstElementChild;
    cell.replaceWith(face);
    if (order) move(face, FLIP, 200);
    setTimeout(() => {
      face.replaceWith(cell);
      move(cell, FLIP, 200);
    }, 950);
  });
}

function boom(box) {
  shake(box, 12);
  sound.play('hit');
  const blast = document.createElement('i');
  blast.className = 'ex-blast';
  blast.innerHTML = prop('chest_burst');
  box.append(blast);
  move(blast, [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(2.6)', opacity: 0 }], 620, { then: () => blast.remove() });
}

/** 碎片从格子里崩出来。 */
function shards(cell, tone = '#b98146') {
  if (!cell) return;
  for (let i = 0; i < 9; i += 1) {
    const bit = document.createElement('i');
    bit.className = 'ex-shard';
    bit.style.cssText = `left:50%;top:50%;background:${tone}`;
    cell.append(bit);
    const [x, y] = [Math.cos(i * 0.7) * (40 + i * 6), Math.sin(i * 0.7) * 40 - 26];
    move(bit, [{ transform: 'none', opacity: 1 }, { transform: `translate(${x}%, ${y}%) translate(${x * field.unit}px, ${y * field.unit}px) rotate(${i * 90}deg)`, opacity: 0 }], 520, { then: () => bit.remove() });
  }
}

/** 这一步刚打开的箱子：先晃，盖子飞了，东西再露出来。 */
function openCrate(box, before, board) {
  const index = board.boxes.findIndex(({ open }, at) => open && !before?.boxes?.[at]?.open);
  const cell = cellOf(box, index);
  if (!cell) return;
  move(cell, [...RATTLE, { transform: 'scale(1.2)' }, { transform: 'none' }], 460);
  setTimeout(() => {
    cell.style.overflow = 'visible';
    shards(cell);
  }, 200);
}

/** 一轮举牌挨个来：先是自己，再是跟的人。 */
function bids(box, events) {
  const list = events.filter(({ what }) => what === 'bid');
  const nodes = [...box.querySelectorAll('.ex-auction li')];
  list.forEach(({ who, price }, order) => {
    const node = nodes.find((item) => item.dataset.who === who);
    const paddle = node?.querySelector('.ex-paddle');
    if (!paddle) return;
    paddle.querySelector('b').textContent = price;
    move(paddle, [{ opacity: 0, transform: 'translateY(.3rem)' }, { opacity: 1, transform: 'translateY(-.08rem)', offset: 0.5 }, { opacity: 1, transform: 'none' }], 420, { delay: order * 320 });
    move(node, POP, 300, { delay: order * 320 });
  });
  pulse(box, '.ex-price-now', [{ transform: 'scale(1.35)' }, { transform: 'none' }]);
}

/** 锤子落下，成交。 */
function gavel(box) {
  const el = document.createElement('i');
  el.className = 'ex-gavel';
  el.innerHTML = prop('gavel');
  (box.querySelector('.ex-block') || box).append(el);
  const down = { transform: 'rotate(18deg)', opacity: 1 };
  move(el, [{ transform: 'rotate(-70deg)', opacity: 0 }, { transform: 'rotate(-60deg)', opacity: 1, offset: 0.3 }, { ...down, offset: 0.55 }, { ...down, offset: 0.85 }, { opacity: 0 }], 900, { then: () => el.remove() });
  setTimeout(() => {
    shake(box, 8);
    sound.play('hit');
  }, 480);
}

/** 押上牌以后三只杯子来回换位置。 */
function shuffle(box) {
  const cups = [...box.querySelectorAll('.ex-cups > :not(.ex-stake)')];
  const width = cups[1].offsetLeft - cups[0].offsetLeft;
  const ways = [[0, 1, 2, 0, 0], [0, -1, -1, 1, 0], [0, 0, -1, -1, 0]];
  cups.forEach((cup, index) => move(cup, ways[index].map((step) => ({ transform: `translateX(${step * width}px)` })), 1300, { easing: 'linear' }));
}

function spin(box, { index }) {
  const wheel = box.querySelector('.ex-wheel > div');
  if (!wheel) return;
  const rest = -index * SLICE;
  move(wheel, [{ rotate: `${rest - 1440}deg` }, { rotate: `${rest}deg` }], 1700, { easing: 'cubic-bezier(.12, .7, .16, 1)' });
}

const pulse = (box, selector, frames = POP) => {
  for (const node of box.querySelectorAll(selector)) move(node, frames, 320);
};

/** 推开的那扇门：亮、黑或者一片红，然后电梯往下走一层。 */
function door(box, { index, result }) {
  const gate = box.querySelectorAll('.ex-gates > *')[index];
  if (!gate) return;
  const light = document.createElement('i');
  light.className = `ex-flash is-${result}`;
  gate.append(light);
  move(light, [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], 900, { then: () => light.remove() });
  if (result === 'bad') shake(box, 14);
  pulse(box, '.ex-lift li.is-at');
}

const PLAYS = {
  flip: (box, { index }) => cellOf(box, index) && move(cellOf(box, index), FLIP, 220),
  match(box, { slots }) {
    for (const slot of slots) if (cellOf(box, slot)) move(cellOf(box, slot), POP, 320);
    sound.play('win');
  },
  miss(box, { slots, face }, before) {
    flash(box, slots, [before?.cards?.[slots[0]]?.face || face, face]);
  },
  boom,
  spin,
  found: (box) => pulse(box, '.ex-safe', [{ transform: 'none' }, { transform: 'scale(1.08)' }, { transform: 'none' }]),
  erase: (box) => pulse(box, '.is-erased', RATTLE),
  pass: (box) => pulse(box, '.ex-auction .is-out', RATTLE),
  sold: gavel,
  lift: (box, { index }) => cellOf(box, index) && move(cellOf(box, index), POP, 320),
  hand(box) {
    const [her, me] = box.querySelectorAll('.ex-fist');
    const slam = (far) => [{ transform: `translateX(${far}px)` }, { transform: `translate(${far}px, -20%)` }, { transform: `translate(${far}px, 0)` }, { transform: `translateX(${-far * 0.3}px) scale(1.1)` }, { transform: 'none' }];
    if (her) move(her, slam(-60 * field.unit), 520);
    if (me) move(me, slam(60 * field.unit), 520);
  },
  draw(box) {
    pulse(box, '.ex-fan > :last-child', FLIP);
    pulse(box, '.ex-seven > p b', [{ transform: 'scale(2.1)' }, { transform: 'scale(.9)' }, { transform: 'none' }]);
  },
  guess(box, { exact }) {
    pulse(box, '.ex-vault li:last-child');
    if (exact < 3) pulse(box, '.ex-safe', RATTLE);
  },
  shoot(box, { index }) {
    const cell = cellOf(box, index);
    if (cell) move(cell, RATTLE, 300);
    shards(cell, '#7fd0b0');
    sound.play('hit');
  },
  cut(box, { right }) {
    if (right) pulse(box, '.is-cut');
    else boom(box);
  },
  punch(box) {
    const cast = box.parentElement.querySelector('.ex-set-cast');
    if (cast) move(cast, [{ transform: 'none' }, { transform: 'translateX(18%) scale(1.14)' }, { transform: 'none' }], 420);
    shake(box.parentElement, 14);
    sound.play('hit');
  },
  ring: (box) => pulse(box, '.ex-bells .is-past:last-of-type', RATTLE),
  swing(box, { cells }) {
    for (const cell of cells) if (box.querySelectorAll('.ex-field > .ex-tile')[cell]) move(box.querySelectorAll('.ex-field > .ex-tile')[cell], RATTLE, 300);
  },
  water: (box) => pulse(box, '.ex-sea', [{ transform: 'translateY(30%)' }, { transform: 'translateY(-4%)' }, { transform: 'none' }]),
  door,
  step: (box) => pulse(box, '.ex-lamp', RATTLE),
  transform: (box) => pulse(box, '.is-pen > i', [{ transform: 'none' }, { transform: 'translate(-60%, 10%) rotate(-14deg)' }, { transform: 'translate(-40%, -14%) rotate(6deg)' }, { transform: 'none' }]),
  fuse(box) {
    [0, 180, 360].forEach((wait) => setTimeout(() => {
      shake(box, 8);
      sound.play('hit');
    }, wait));
  },
  lost: (box) => pulse(box, '.is-claw > i, .ex-kit', RATTLE),
  page: (box) => pulse(box, '.ex-pages .ex-row-offer > *', FLIP),
  trade: (box, { index }) => pulse(box, `.ex-stalls > :nth-child(${index + 1})`),
};

export function playRoom(box, events, before, { kind, board }) {
  const told = events.filter(({ type }) => type === 'room');
  for (const event of told) PLAYS[event.what]?.(box, event, before);
  if (told.some(({ what }) => what === 'bid')) bids(box, told);
  if (kind === 'crates' && board && before) openCrate(box, before, board);
  if (kind === 'cups' && board?.card && !before?.card) shuffle(box);
}

/** 这一步到手或失去的东西，摆在话下面。房间自己说了的用它的样子，其余按得失事件补。 */
export function haulOf(events, run) {
  const told = events.filter((event) => event.type === 'room' && ['found', 'trade', 'fuse', 'transform', 'sold', 'match'].includes(event.what));
  // 沉船里看见的东西还没装进背包，不算到手。
  const mine = run.event.id === 'wreck' ? told.filter(({ what }) => what !== 'found') : told;
  const faces = mine.flatMap(({ face, faces: list }) => list || (face ? [face] : []));
  const signed = (n) => `${n > 0 ? '+' : '−'}${Math.abs(n)}`;
  const extra = events.flatMap((event) => {
    if (event.type === 'hp') return { type: event.n > 0 ? 'heal' : 'hp', n: event.n, name: `生命 ${signed(event.n)}`, text: '' };
    if (event.type === 'max_hp') return { type: 'maxHp', n: event.n, name: `上限 ${signed(event.n)}`, text: '' };
    if (event.type === 'supply') return { type: 'supply', n: event.n, name: `补给 ${signed(event.n)}`, text: '' };
    if (event.type === 'card_refine') return { type: 'refine', name: `精修 ${run.deck.find((card) => card.uid === event.uid)?.name || ''}`, text: '' };
    if (event.type === 'card_remove') return { type: 'remove', name: '移除一张牌', text: '' };
    if (mine.length) return [];
    if (event.type === 'relic_gain') return { type: 'relic', ...run.relics.find((relic) => relic.id === event.id) };
    if (event.type === 'chip_gain') return { type: 'chip', ...run.chips.find((chip) => chip.id === event.id) };
    const card = event.type === 'card_gain' && run.deck.find((item) => item.uid === event.uid);
    return card ? { type: 'card', card, name: card.name, text: card.text } : [];
  });
  return [...faces.filter((face) => !extra.some((other) => other.type === face.type && other.type === 'supply')), ...extra];
}
