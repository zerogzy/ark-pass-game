// 有后果的房间和找上门的后续：合同、花盆、信、抽屉……每样东西就是一个选项。键是房间 id，没写的走 kind 的画法。
import { esc } from '../../play/shell.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { letter, prop, shades, stack } from './things.js?v=20261230-87';
import { faceTile, slotOf, small } from './tiles.js?v=20261230-87';

const isLoss = (text) => !text.startsWith('得到') && /−|失去|偷吃|杂音/.test(text);

/** 贴在物件下面的牌子：叫什么、得失、说明。 */
export const plate = ({ label, effects, hint, locked }) => `<span class="ex-plate"><b>${esc(label)}</b>${locked ? `<span>${esc(locked)}</span>`
  : effects.map((text) => `<span class="${isLoss(text) ? 'is-loss' : 'is-gain'}">${esc(text)}</span>`).join('')}${hint ? `<small>${esc(hint)}</small>` : ''}</span>`;

/** 一件东西就是一个选项；选项没开放就不画。 */
export function thing(options, id, art, cls = '') {
  const option = options.find((item) => item.id === id);
  if (!option) return '';
  return `<button type="button" class="ex-thing ${cls}" ${option.locked ? 'disabled' : `data-choose="${id}"`} data-claims="${id}"><i>${art}</i>${plate(option)}</button>`;
}

export const table = (body, cls = '') => `<div class="ex-table ${cls}">${body}</div>`;
/** 选完以后只剩主角，cls 说明落到了哪种结果。 */
export const after = (art, cls = '') => `<div class="ex-after ${cls}">${art}</div>`;

/** 借多少就堆几摞钱；按了手印，留在桌上的是那张账单。 */
const PILES = { small: 1, big: 2 };
const cash = (n) => `<span class="ex-cash is-${n}">${prop('cash').repeat(n)}</span>`;
function loan(board, options, { did, done }) {
  if (done) return PILES[did?.id] ? after(`${prop('bill')}${cash(PILES[did.id])}`, 'is-signed') : after(prop('book_page'), 'is-gone');
  return table(Object.entries(PILES).map(([id, n]) => thing(options, id, cash(n))).join(''));
}

function collector({ offers }, options, { did, done }) {
  if (done) return after(prop('bill'), did?.id === 'fight' ? 'is-torn' : 'is-signed');
  const pawn = options.some((option) => option.id === 'pawn') && offers.length
    ? `<section class="ex-pawn"><b>拿一件抵，两清</b><div class="ex-minis">${offers.map((face, index) => faceTile(face, { tag: 'button', attrs: slotOf(options, 'pawn', index) })).join('')}</div></section>` : '';
  return table(`${thing(options, 'pay', cash(2))}${thing(options, 'part', prop('dagger'))}${pawn}${thing(options, 'fight', shades(), 'is-dark')}`, 'is-night');
}

/** 小虫子是游戏里的模型，由 event.js 放进 .ex-pet。 */
const pet = (cls = '') => `<div class="ex-pet ${cls}" data-pet="enemy_1007_slime"></div>`;
function pup(board, options, { did, done }) {
  if (done) return `${pet(`is-${did?.id}`)}${did?.id === 'keep' ? after(prop('backpack'), 'is-behind') : ''}`;
  return `${table(`${thing(options, 'keep', prop('backpack'))}${thing(options, 'feed', prop('feed_bowl'))}`, 'has-pet')}${pet()}`;
}
function grown(board, options, { did, done }) {
  if (done) return `${pet(did?.id === 'stay' ? 'is-big is-keep' : 'is-big is-leave')}`;
  return `${table(`${thing(options, 'free', prop('slug_husk'), 'is-shell')}${thing(options, 'stay', prop('backpack'))}`, 'has-pet')}${pet('is-big')}`;
}

function planter(board, options, { did, done }) {
  if (done) return after(did?.id === 'leave' ? prop('pot') : stack('pot', 'pot_sprout'), did?.id === 'leave' ? '' : 'is-planted');
  return `${table(`${thing(options, 'card', '<span class="ex-seed"></span>', 'is-seed')}<div class="ex-pot">${prop('pot')}</div>${thing(options, 'supply', icon('supply'), 'is-coin')}`)}`;
}
function harvest({ offers }, options) {
  return `<div class="ex-vine"><div class="ex-pot">${stack('pot', 'pot_branch')}</div><div>${offers.map((face, index) => (
    `<button type="button" ${slotOf(options, 'take', index)}><s></s>${face.card ? cardHtml(face.card) : faceTile(face, { cls: 'is-big' })}</button>`)).join('')}</div></div>`;
}

const FOES = { battle: '作战', elite: '强敌' };
function bounty({ targets }, options, { did, done }) {
  return `<div class="ex-posters">${targets.map(({ kind, reward }, index) => (
    `<button type="button" class="is-${kind}${done && did?.index === index ? ' is-marked' : ''}" ${slotOf(options, 'mark', index)}>${prop('poster')}<b>${FOES[kind] || '目标'}</b>${small(reward)}${prop('dagger', 'is-pin')}</button>`)).join('')}</div>`;
}
const paid = ({ offers }, options, { done }) => (done ? after(prop('bounty_bag'))
  : table(`${thing(options, 'take', prop('bounty_bag'), 'is-pouch')}<div class="ex-spill">${offers.map((face) => faceTile(face, { cls: 'is-big' })).join('')}</div>`));

function post(board, options, { did, done }) {
  if (done) return did?.id === 'leave' ? after(letter('sealed'), 'is-gone') : after(letter(did?.id === 'peek' ? 'torn' : 'sealed'), did?.id === 'peek' ? 'is-peeked' : 'is-kept');
  return table(`${thing(options, 'carry', letter('sealed'), 'is-letter')}${thing(options, 'peek', letter('torn'), 'is-letter is-dim')}`);
}
/** 信拆过没有，看他手里那封的火漆：有谢礼就是完好的。 */
function reply(board, options, { did, done }) {
  if (done) return after(letter(did?.id === 'take' ? 'sealed' : 'cracked'), did?.id === 'deny' ? 'is-cold' : '');
  const gift = board?.offers?.[0];
  if (gift) return table(`<div class="ex-pot is-mail">${letter('sealed')}</div>${thing(options, 'take', faceTile(gift, { cls: 'is-big' }), 'is-gift')}`);
  return table(`<div class="ex-pot is-mail">${letter('cracked')}</div>${thing(options, 'confess', icon('supply'), 'is-coin')}${thing(options, 'deny', icon('noise'), 'is-coin is-dark')}`);
}

const drawer = (body, attrs, cls = '') => `<button type="button" class="ex-drawer ${cls}" ${attrs}><i>${body}</i><b></b></button>`;
function advance({ offers }, options, { did, done }) {
  return `<div class="ex-drawers">${offers.map((face, index) => {
    const gone = done && did?.id === 'take' && did.index === index;
    return drawer(gone ? '' : faceTile(face, { cls: 'is-big' }).replace('</span>', `<small>${esc(face.text || '')}</small></span>`), slotOf(options, 'take', index), done && !gone ? 'is-shut' : '');
  }).join('')}</div>`;
}
const dues = (board, options, { did, done }) => (done ? `<div class="ex-drawers">${drawer('', 'disabled', did?.id === 'give' ? '' : 'is-shut')}</div>`
  : table(`${thing(options, 'give', icon('recover'), 'is-coin')}${thing(options, 'keep', icon('heart'), 'is-coin')}`));

export const FATES = { loan, collector, pup, pup_grown: grown, planter, harvest, bounty, bounty_done: paid, letter: post, reply, advance, dues };
