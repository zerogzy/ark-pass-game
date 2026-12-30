// 房间小游戏共用的部件：一样东西的方块、能点的格子、人头、进度格。各个房间的棋盘在 boards.js 和 boards-tale.js 里拼。
import { esc } from '../../play/shell.js?v=20261230-87';
import { bust } from './art.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { relicIcon } from './relic-icons.js?v=20261230-87';

const ICONS = { supply: 'supply', heal: 'heart', hp: 'hit', maxHp: 'heart', noise: 'noise', bomb: 'burn', none: 'wait', chip: 'chip', refine: 'hammer', remove: 'scissors' };
const BAD = ['hp', 'noise', 'bomb'];

/** 一样东西的图样：牌用干员头像，收藏品用自己的图标。 */
export function faceArt(face) {
  if (face.type === 'card' && face.card?.owner) return `<img src="${bust(face.card.owner.key)}" alt="" draggable="false">`;
  return face.type === 'relic' ? relicIcon(face.id) : icon(ICONS[face.type] || 'cards');
}

export const toneOf = (face) => (BAD.includes(face.type) || face.n < 0 ? 'is-bad' : `is-${face.type}`);

/** 翻开的方块：图样加名字，长按或点开看说明。 */
export const faceTile = (face, { tag = 'span', cls = '', attrs = '' } = {}) => (
  `<${tag}${tag === 'button' ? ' type="button"' : ''} class="ex-tile ${toneOf(face)} ${cls}" ${attrs} title="${esc(face.text || '')}"><i>${faceArt(face)}</i><b>${esc(face.name)}</b></${tag}>`
);

/** 盖着的方块。 */
export const backTile = ({ mark = 'event', cls = '', attrs = '' } = {}) => (
  `<button type="button" class="ex-tile is-back ${cls}" ${attrs}><i>${icon(mark)}</i></button>`
);

/** 这一格现在能不能点：选项开放、格子在范围里才能。棋盘上写了的选项，下面就不再出按钮。 */
export function slotOf(options, id, index) {
  const option = options.find((item) => item.id === id);
  const able = option && !option.locked && option.slots?.includes(index);
  return able ? `data-opt="${id}" data-slot="${index}"` : 'disabled';
}

/** 带说明的大方块。 */
export const bigTile = (face, attrs = '', tag = 'button') => (
  faceTile(face, { tag, attrs, cls: 'is-big' }).replace(/<\/(button|div)>$/, `<small>${esc(face.text || '')}</small></$1>`)
);

/** 一排东西：牌摆整张，别的摆大方块。能选的直接点。 */
export function offerRow(offers, options = []) {
  const taker = options.find((option) => option.slots?.length && Math.max(...option.slots) < offers.length);
  return `<div class="ex-row-offer${offers.length > 5 ? ' is-many' : ''}">${offers.map((face, index) => {
    const attrs = taker ? slotOf(options, taker.id, index) : '';
    const tag = taker ? 'button' : 'div';
    return face.card
      ? cardHtml(face.card, { tag, attrs })
      : bigTile(face, attrs, tag);
  }).join('')}</div>`;
}

export const small = (faces, empty = '') => (faces.length
  ? `<div class="ex-minis">${faces.map((face) => faceTile(face)).join('')}</div>` : empty);

/** 一格一格的进度：警报、水位、子弹。 */
export const pips = (n, max, cls = '') => `<span class="ex-pips ${cls}">${Array.from({ length: max }, (_, index) => `<i class="${index < n ? 'is-on' : ''}"></i>`).join('')}</span>`;

export const head = (who, cls = '') => `<i class="ex-head ${cls}"><img src="${bust(`${who}:1`)}" alt="" draggable="false"></i>`;
