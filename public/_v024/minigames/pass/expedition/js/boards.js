// 问号房间的棋盘总表：小游戏在 boards-games.js，有后果的在 boards-fates.js，剧情在 boards-tale.js，这里放剩下的几种。
import { esc } from '../../play/shell.js?v=20261230-87';
import { FATES } from './boards-fates.js?v=20261230-87';
import { GAMES } from './boards-games.js?v=20261230-87';
import { TALES } from './boards-tale.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { prop } from './things.js?v=20261230-87';
import { faceTile, offerRow, pips, slotOf, small } from './tiles.js?v=20261230-87';

function fight({ rule, reward }) {
  return `<div class="ex-rule"><b>${esc(rule.name)}</b><p>${esc(rule.text)}</p></div>
    <h3 class="ex-label">打赢拿走</h3>${small(reward)}`;
}

const SOUNDS = ['water', 'bell', 'wind'];
const KNOWN = { good: '好门', none: '空的', bad: '别开' };
function path({ steps, at, meter, doors, bag, bag_max: room, found }, options) {
  const track = `<ol class="ex-track">${steps.map((name, index) => `<li class="${index < at ? 'is-past' : ''}${index === at ? ' is-at' : ''}">${esc(name)}</li>`).join('')}</ol>`;
  const level = meter ? `<p class="ex-meter${meter.name === '体温' ? ' is-warm' : ''}">${meter.name}${pips(meter.value, meter.max)}<b>${meter.value}/${meter.max}</b></p>` : '';
  const gates = doors ? `<div class="ex-doors">${doors.map(({ sound, name, known }, index) => (
    `<button type="button" class="is-${known || 'unknown'}" ${slotOf(options, 'door', index)}>${icon(SOUNDS[sound])}<b>${esc(name)}</b><small>${known ? KNOWN[known] || esc(known) : '没试过'}</small></button>`
  )).join('')}</div>` : '';
  const spare = room ? Array.from({ length: room - bag.length }, () => '<span class="ex-tile is-empty"></span>').join('') : '';
  const held = bag.map((face, index) => faceTile(face, { tag: 'button', attrs: slotOf(options, 'swap', index) })).join('');
  return `${track}${level}${gates}<div class="ex-shelves">
    ${found?.length ? `<section><h3>这里有</h3>${small(found)}</section>` : ''}
    <section class="is-safe"><h3>背包 ${room ? `<small>${bag.length}/${room}</small>` : ''}</h3><div class="ex-minis">${held + spare || '<em>空着</em>'}</div></section></div>`;
}

const offers = ({ offers: list }, options) => (list?.length ? offerRow(list, options) : '');
const chest = (board, options) => (board.offers ? offers(board, options)
  : `<div class="ex-chest"><button type="button" data-choose="open" data-claims="open" aria-label="打开">${prop('chest_closed')}</button></div>`);

const KINDS = { ...GAMES, fight, path, chest, cards: offers, choice: offers, ...TALES };

/** 主体铺满整个画面的房间，话和选项收在底下一条。 */
export const isShow = ({ id, kind }) => Boolean(FATES[id] || GAMES[kind]);

/** 这一间的棋盘。先看房间有没有自己的画法，再看这一类的；dial 是密码拨到一半的几位。 */
export function boardOf(event, dial) {
  const { id, kind, board, options } = event;
  if (FATES[id]) return FATES[id](board, options, event);
  return board && KINDS[kind] ? KINDS[kind](board, options, dial) : '';
}
