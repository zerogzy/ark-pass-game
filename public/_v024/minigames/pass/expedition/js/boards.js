// 问号房间的棋盘：每种 kind 一个画法，只管画，点击由 event.js 统一处理。剧情类的在 boards-tale.js。
import { esc } from '../../play/shell.js?v=20261230-87';
import { TALES } from './boards-tale.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { backTile, faceArt, faceTile, head, offerRow, pips, slotOf, small } from './tiles.js?v=20261230-87';

/** 转盘每格的角度，第一格的中线朝上。 */
export const SLICE = 45;

function pairs({ cards }, options) {
  return `<div class="ex-cells" style="--cols:4">${cards.map((card, index) => (card.open || card.got
    ? faceTile(card.face, { cls: card.got ? 'is-got' : 'is-open' })
    : backTile({ mark: 'cards', attrs: slotOf(options, 'flip', index) }))).join('')}</div>`;
}

function crates({ boxes, table, pocket, bombs, left }, options) {
  const box = ({ open, face }, index) => (open
    ? faceTile(face, { cls: 'is-opened' })
    : `<button type="button" class="ex-crate" ${slotOf(options, 'open', index)} aria-label="第 ${index + 1} 箱"><i></i><b>${index + 1}</b></button>`);
  const loot = table.length
    ? table.map((face, index) => faceTile(face, { tag: 'button', attrs: slotOf(options, 'pocket', index) })).join('')
    : '<em>还没开出东西</em>';
  return `<div class="ex-cells" style="--cols:3">${boxes.map(box).join('')}</div>
    <div class="ex-shelves">
      <section><h3>桌上 <small>一炸全没，点一件塞进口袋</small></h3><div class="ex-minis">${loot}</div></section>
      <section class="is-safe"><h3>口袋 <small>保住了</small></h3>${pocket ? small([pocket]) : '<em>空着</em>'}</section>
      <p>${icon('burn')}<b>${left ? Math.round((bombs / left) * 100) : 0}%</b><small>下一箱会炸</small></p>
    </div>`;
}

function wheel({ slots, landed, price }, options) {
  const shade = slots.map(({ bad, erased }, index) => {
    let tone = bad ? '#a32640' : '#f0dfe3';
    if (erased) tone = '#4a4d54';
    return `${tone} ${index * SLICE}deg ${(index + 1) * SLICE}deg`;
  });
  const label = ({ face, bad, erased }, index) => `<button type="button" class="${bad ? 'is-bad' : ''}${erased ? ' is-erased' : ''}" style="--turn:${index * SLICE}deg"
    ${slotOf(options, 'erase', index)}><i>${faceArt(face)}</i><b>${esc(face.name)}</b></button>`;
  return `<div class="ex-wheel" style="--rest:${landed === null ? 0 : -landed * SLICE}deg"><div style="background:conic-gradient(from ${-SLICE / 2}deg, ${shade.join()})">${slots.map(label).join('')}</div><i></i></div>
    ${options.some((option) => option.id === 'erase') ? `<p class="ex-aside">点红色的坏格子把它涂掉，一格 ${icon('supply')}<b>${price}</b></p>` : ''}`;
}

const TELLS = ['看不出来', '在擦汗', '手在抖'];
function auction({ lot, lots, item, price, leading, bidders }) {
  const bidder = ({ name, who, out, tell }) => `<li class="${out ? 'is-out' : ''}${leading === name ? ' is-lead' : ''} is-tell-${tell}" data-who="${who}"><i class="ex-paddle">${price}</i>${head(who)}<b>${esc(name)}</b>
    <small>${out ? '不跟了' : TELLS[tell]}</small></li>`;
  return `<div class="ex-auction"><div class="ex-lot"><small class="pl-stamp">第 ${lot} 件 / ${lots}</small>${item.card ? cardHtml(item.card) : offerRow([item])}</div>
    <div><p class="ex-price-now">${icon('supply')}<b>${price}</b><small>${leading ? `${esc(leading)}领先` : '起拍'}</small></p><ul>${bidders.map(bidder).join('')}</ul></div></div>`;
}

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

function cups({ card, cups: list, mine }, options) {
  if (!card) return '<div class="ex-cups"><i></i><i></i><i></i></div>';
  return `<div class="ex-cups">${list.map(({ lifted, card: here }, index) => (
    `<button type="button" class="${lifted ? 'is-lifted' : ''}${mine === index ? ' is-mine' : ''}" ${slotOf(options, 'point', index)}><i></i>
      ${here ? cardHtml(card.card || card) : ''}<small>${mine === index ? '你指的' : ''}</small></button>`
  )).join('')}</div>`;
}

const RESULTS = { win: '赢', lose: '输', tie: '平' };
/** 上一把的两只手摆得很大，下面一排小的是整场的输赢。 */
function rps({ rounds, mine, theirs, result }) {
  const last = result.length - 1;
  const hand = (id, side) => `<i class="ex-fist is-${side}${last < 0 ? ' is-idle' : ''}">${icon(id || 'rock')}</i>`;
  const track = Array.from({ length: rounds }, (_, index) => `<li class="${result[index] ? `is-${result[index]}` : ''}">${RESULTS[result[index]] || index + 1}</li>`).join('');
  return `<div class="ex-duel is-${result[last] || 'ready'}">${hand(theirs[last], 'her')}<b>${RESULTS[result[last]] || 'VS'}</b>${hand(mine[last], 'me')}</div>
    <ol class="ex-rounds">${track}</ol>`;
}

function seven({ target, sum, cards, left }) {
  const tone = sum > target ? 'is-over' : (sum === target && 'is-hit') || '';
  return `<div class="ex-seven"><p class="${tone}"><b>${sum}</b><small>/ ${target} 点</small></p>
    <div class="ex-row-offer">${cards.map((card) => cardHtml(card)).join('') || '<em>还没翻牌</em>'}</div><small>牌堆 ${left}</small></div>`;
}

/** 密码先在本地拨好三位再试，拨到一半的不发给服务器。 */
function vault({ symbols, length, guesses, alarm, alarm_max: max }, options, dial) {
  const key = (symbol) => `<i class="ex-sign is-${symbol}"></i>`;
  const tries = guesses.map(({ code, exact, near }) => `<li>${code.map(key).join('')}<b>${exact} 对</b><small>${near} 个位置错</small></li>`).join('');
  const live = options.some((option) => option.id === 'guess');
  return `<div class="ex-vault"><div><p>警报${pips(alarm, max, 'is-alarm')}</p>
      <div class="ex-dial">${Array.from({ length }, (_, index) => `<button type="button" data-undo="${index}">${dial[index] === undefined ? '' : key(dial[index])}</button>`).join('')}</div>
      ${live ? `<div class="ex-keys">${Array.from({ length: symbols }, (_, symbol) => `<button type="button" data-dial="${symbol}" ${dial.includes(symbol) ? 'disabled' : ''}>${key(symbol)}</button>`).join('')}</div>` : ''}
    </div><ol>${tries || '<em>三位，不重复</em>'}</ol></div>`;
}

function barter({ traders }, options) {
  return `<div class="ex-traders">${traders.map(({ name, who, wants, gives, used }, index) => {
    const option = options.find((item) => item.id === `trade${index}`);
    return `<button type="button" class="${used ? 'is-used' : ''}" ${option && !option.locked ? `data-choose="${option.id}"` : 'disabled'} data-claims="trade${index}">
      ${head(who)}<b>${esc(name)}</b><small>要 ${esc(wants)}</small>${faceTile(gives)}<em>${used ? '换过了' : esc(option?.locked || '')}</em></button>`;
  }).join('')}</div>`;
}

const offers = ({ offers: list }, options) => (list?.length ? offerRow(list, options) : '');
const chest = (board, options) => (board.offers ? offers(board, options)
  : '<div class="ex-chest"><button type="button" data-choose="open" data-claims="open" aria-label="打开"></button></div>');

export const BOARDS = { pairs, crates, wheel, auction, fight, path, cups, rps, seven, vault, barter, chest, cards: offers, choice: offers, ...TALES };
