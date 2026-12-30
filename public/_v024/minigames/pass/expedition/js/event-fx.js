// 房间里每一步的动静：翻开、开箱、转盘、砸中、打响。棋盘已经画成最新的样子，这里在上面补播一遍。
import { sound } from '../../play/shell.js?v=20261230-87';
import { SLICE } from './boards.js?v=20261230-87';
import { move, shake } from './fx.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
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
    shown.innerHTML = faceTile(faces[order], { cls: 'is-open is-wrong' });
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
  blast.innerHTML = icon('bomb');
  box.append(blast);
  move(blast, [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(2.6)', opacity: 0 }], 620, { then: () => blast.remove() });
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
  erase: (box) => pulse(box, '.is-erased', RATTLE),
  bid: (box) => pulse(box, '.is-lead', RATTLE),
  pass: (box) => pulse(box, '.ex-auction .is-out', RATTLE),
  sold: (box) => pulse(box, '.ex-lot'),
  lift: (box, { index }) => cellOf(box, index) && move(cellOf(box, index), POP, 320),
  hand: (box) => pulse(box, '.ex-rps li i:not(:empty):last-of-type'),
  draw: (box) => pulse(box, '.ex-seven .ex-card:last-child', FLIP),
  guess: (box) => pulse(box, '.ex-vault li:last-child'),
  shoot(box, { index }) {
    if (cellOf(box, index)) move(cellOf(box, index), RATTLE, 300);
    sound.play('hit');
  },
  cut(box, { right }) {
    if (right) pulse(box, '.is-cut');
    else boom(box);
  },
  punch(box) {
    shake(box, 9);
    sound.play('hit');
  },
  ring: (box) => pulse(box, '.ex-bells .is-past:last-of-type', RATTLE),
  swing(box, { cells }) {
    for (const cell of cells) if (box.querySelectorAll('.ex-field > .ex-tile')[cell]) move(box.querySelectorAll('.ex-field > .ex-tile')[cell], RATTLE, 300);
  },
  water: (box) => pulse(box, '.ex-meter', RATTLE),
  door: (box) => pulse(box, '.ex-track .is-at'),
  page: (box) => pulse(box, '.ex-pages .ex-row-offer > *', FLIP),
  trade: (box, { index }) => pulse(box, `.ex-traders > :nth-child(${index + 1})`),
};

export function playRoom(box, events, before) {
  for (const event of events) if (event.type === 'room') PLAYS[event.what]?.(box, event, before);
}

/** 这一步到手或失去的东西，摆在话下面。房间自己说了的用它的样子，其余按得失事件补。 */
export function haulOf(events, run) {
  const told = events.filter((event) => event.type === 'room' && ['found', 'trade', 'fuse', 'transform', 'sold', 'match'].includes(event.what));
  const faces = told.flatMap(({ face, faces: list }) => list || (face ? [face] : []));
  const signed = (n) => `${n > 0 ? '+' : '−'}${Math.abs(n)}`;
  const extra = events.flatMap((event) => {
    if (event.type === 'hp') return { type: event.n > 0 ? 'heal' : 'hp', n: event.n, name: `生命 ${signed(event.n)}`, text: '' };
    if (event.type === 'max_hp') return { type: 'maxHp', n: event.n, name: `上限 ${signed(event.n)}`, text: '' };
    if (event.type === 'supply') return { type: 'supply', n: event.n, name: `补给 ${signed(event.n)}`, text: '' };
    if (event.type === 'card_refine') return { type: 'refine', name: `精修 ${run.deck.find((card) => card.uid === event.uid)?.name || ''}`, text: '' };
    if (event.type === 'card_remove') return { type: 'remove', name: '移除一张牌', text: '' };
    if (told.length) return [];
    if (event.type === 'relic_gain') return { type: 'relic', ...run.relics.find((relic) => relic.id === event.id) };
    if (event.type === 'chip_gain') return { type: 'chip', ...run.chips.find((chip) => chip.id === event.id) };
    const card = event.type === 'card_gain' && run.deck.find((item) => item.uid === event.uid);
    return card ? { type: 'card', card, name: card.name, text: card.text } : [];
  });
  return [...faces.filter((face) => !extra.some((other) => other.type === face.type && other.type === 'supply')), ...extra];
}
