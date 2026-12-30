// 小游戏的棋盘：档案袋、箱子、转盘、杯子、猜拳、拍卖、凑七点、保险柜、摊子。能做的事都长在物件上，只画不绑事件。
import { esc } from '../../play/shell.js?v=20261230-89';
import { bust } from './art.js?v=20261230-89';
import { cardHtml } from './card.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { prop, stack } from './things.js?v=20261230-89';
import { faceArt, faceTile, offerRow, slotOf, small } from './tiles.js?v=20261230-89';

/** 转盘每格的角度，第一格的中线朝上。 */
export const SLICE = 45;

const file = (body, cls, attrs = 'disabled') => `<button type="button" class="ex-file ${cls}" ${attrs}>${stack('file_pouch', 'file_flap')}${body}</button>`;
function pairs({ cards }, options) {
  return `<div class="ex-cells ex-files">${cards.map((card, index) => (card.open || card.got
    ? file(faceTile(card.face), card.got ? 'is-got' : 'is-open')
    : file(`<b>${String(index + 1).padStart(2, '0')}</b>`, 'is-shut', `${slotOf(options, 'flip', index)} aria-label="第 ${index + 1} 份"`))).join('')}</div>`;
}

function crates({ boxes, table, pocket, bombs, left }, options) {
  const box = ({ open, face }, index) => (open
    ? `<span class="ex-opened">${face.type === 'bomb' ? prop('chest_burst') : faceTile(face)}</span>`
    : `<button type="button" class="ex-crate" ${slotOf(options, 'open', index)} aria-label="第 ${index + 1} 箱"><i></i><b>${index + 1}</b></button>`);
  const loot = table.map((face, index) => faceTile(face, { tag: 'button', attrs: slotOf(options, 'pocket', index) })).join('');
  return `<div class="ex-cells">${boxes.map(box).join('')}</div>
    <div class="ex-desk">${options.length ? `<p class="ex-risk">${icon('bomb')}<b>${Math.round((bombs / left) * 100)}%</b><small>下一箱会炸</small></p>` : ''}
      <section><h3>桌上 <small>${pocket ? '炸了就没了' : '点一件先揣走'}</small></h3><div class="ex-minis">${loot || '<em>还空着</em>'}</div></section>
      <section class="is-safe"><h3>口袋 <small>丢不了</small></h3>${pocket ? small([pocket]) : '<em>还空着</em>'}</section></div>`;
}

function wheel({ slots, landed, price }, options) {
  const shade = slots.map(({ bad, erased }, index) => {
    const tone = (erased && '#e9e6dc') || (bad ? 'rgb(24 6 12 / .74)' : 'transparent');
    return `${tone} ${index * SLICE}deg ${(index + 1) * SLICE}deg`;
  });
  const label = ({ face, bad, erased }, index) => `<button type="button" class="${bad ? 'is-bad' : ''}${erased ? ' is-erased' : ''}${landed === index ? ' is-hit' : ''}" style="--turn:${index * SLICE}deg"
    ${slotOf(options, 'erase', index)}><b>${erased ? '涂掉了' : esc(face.name)}</b><i>${faceArt(face)}</i></button>`;
  const spin = options.find((option) => option.id === 'spin');
  const paint = options.some((option) => option.id === 'erase');
  return `<div class="ex-wheel" style="--rest:${landed === null ? 0 : -landed * SLICE}deg">
      <div>${prop('wheel')}<u style="background:conic-gradient(from ${-SLICE / 2}deg, ${shade.join()})"></u>${slots.map(label).join('')}</div>
      ${prop('wheel_pointer', 'is-pointer')}
      <button type="button" class="ex-hub" ${spin ? 'data-choose="spin"' : 'disabled'} data-claims="spin"><b>转</b></button></div>
    ${landed === null ? '' : `<div class="ex-landed${slots[landed].bad ? ' is-bad' : ''}">${faceTile(slots[landed].face, { cls: 'is-big' })}<strong>${slots[landed].bad ? '坏格' : '好格'}</strong></div>`}
    <div class="ex-side-note">${spin ? `<p class="ex-odds"><b>${spin.hint.match(/\d+%/)?.[0] || '必中'}</b><small>停在好格子</small></p>` : ''}
      ${paint ? `<p class="ex-paint"><i></i><span>点黑格子刷白<b>${icon('supply')}${price}</b></span></p>` : ''}</div>`;
}

const SIDES = ['左', '中', '右'];
function cups({ card, cups: list, mine }, options) {
  const stake = options.find((option) => option.id === 'stake');
  const cup = ({ lifted, card: here }, index) => {
    const again = options.find(({ id }) => id === (mine === index ? 'stay' : 'switch'));
    const pick = again && !lifted ? `data-choose="${again.id}" data-claims="${again.id}"` : slotOf(options, 'point', index);
    return `<button type="button" class="${lifted ? 'is-lifted' : ''}${mine === index ? ' is-mine' : ''}" ${pick} aria-label="${SIDES[index]}边那只">
      ${here ? cardHtml(card.card) : ''}${prop('cup')}<small>${(mine === index && '你指的') || (lifted && !here && '空的') || (again && '换这只') || ''}</small></button>`;
  };
  return `<div class="ex-cups${card ? '' : ' is-waiting'}">${list.map(cup).join('')}
    ${stake ? `<button type="button" class="ex-stake" data-choose="stake" data-claims="stake"><b>押一张牌</b><small class="is-gain">${esc(stake.effects[0])}</small><small class="is-loss">${esc(stake.effects[1])}</small></button>` : ''}</div>`;
}

const RESULTS = { win: '赢', lose: '输', tie: '平' };
const NAMES = { rock: '石头', paper: '布', scissors: '剪刀' };
/** 上一把的两只手摆得很大；下面三只是这把能出的。她上一手出过的写在旁边，那一样这把不会再出。 */
function rps({ rounds, stake, mine, theirs, result }, options) {
  const last = result.length - 1;
  const hand = (id, side) => `<i class="ex-fist is-${side}${last < 0 ? ' is-idle' : ''}">${prop(`hand_${id || 'rock'}`)}</i>`;
  const track = Array.from({ length: rounds }, (_, index) => `<li class="${result[index] ? `is-${result[index]}` : ''}">${RESULTS[result[index]] || index + 1}</li>`).join('');
  const throws = Object.keys(NAMES).map((id) => (
    `<button type="button" ${options.some((option) => option.id === id) ? `data-choose="${id}"` : 'disabled'} data-claims="${id}">${prop(`hand_${id}`)}<b>${NAMES[id]}</b></button>`)).join('');
  return `<div class="ex-duel is-${result[last] || 'ready'}">${hand(theirs[last], 'her')}<div><b>${RESULTS[result[last]] || 'VS'}</b><ol class="ex-rounds">${track}</ol>
      ${options.length ? `<small>${last < 0 ? `赢 +${stake}　输 −15` : `她这把不会出${NAMES[theirs[last]]}`}</small>` : ''}</div>${hand(mine[last], 'me')}</div>
    ${options.length ? `<div class="ex-throws">${throws}</div>` : ''}`;
}

const TELLS = ['看不出来', '在擦汗', '手在抖'];
function auction({ lot, lots, item, price, leading, bidders }) {
  const bidder = ({ name, who, out, tell }) => `<li class="${out ? 'is-out' : ''}${leading === name ? ' is-lead' : ''} is-tell-${tell}" data-who="${who}"><i class="ex-paddle">${prop('paddle')}<b>${price}</b></i>
    <img src="${bust(`${who}:1`)}" alt="" draggable="false"><span><b>${esc(name)}</b><small>${out ? '不跟了' : TELLS[tell]}</small></span></li>`;
  return `<div class="ex-auction"><div class="ex-lot"><i></i>${item.card ? cardHtml(item.card) : offerRow([item])}<small>第 ${lot} 件，共 ${lots} 件</small></div>
    <div class="ex-price-now"><b>${price}</b><small>${leading ? `${esc(leading)}出的价` : '起拍价'}</small><span class="ex-block">${prop('gavel_block')}${prop('gavel')}</span></div>
    <ul>${bidders.map(bidder).join('')}</ul></div>`;
}

/** 超了的时候那张牌已经被抽走，剩下的点数不作数，直接写爆了。 */
function seven({ target, sum, cards, left }, options, dial, { done, did }) {
  const bust = done && did?.id === 'draw';
  const tone = (bust && 'is-over') || (sum === target && 'is-hit') || (sum >= target - 2 && 'is-near') || '';
  const draw = options.find((option) => option.id === 'draw');
  return `<div class="ex-seven ${tone}"><div class="ex-tube" style="--level:${bust ? 1 : sum / target}"><i></i>${Array.from({ length: target }, (_, index) => `<s>${target - index}</s>`).join('')}</div>
    <p><b>${bust ? '爆' : sum}</b><small>${bust ? '超过' : '/'} ${target} 点</small></p>
    <div class="ex-fan" style="--n:${cards.length}">${cards.map((card) => cardHtml(card)).join('')}</div>
    <button type="button" class="ex-draw-pile" ${draw ? 'data-choose="draw"' : 'disabled'} data-claims="draw">${prop('card_back')}${prop('card_back')}<b>${draw ? '翻一张' : ''}</b><small>剩 ${left} 张</small></button></div>`;
}

/** 三圈锁从外到里拨。符号在圈上每 72 度一个，拨到哪个就把它转到正上方；刚拨的那圈带着转一下。 */
function rings(dial, length) {
  return Array.from({ length }, (_, index) => {
    const set = dial[index] !== undefined;
    const fresh = set && index === dial.length - 1;
    return `<span class="${set ? 'is-set' : ''}${fresh ? ' is-fresh' : ''}" style="--to:${set ? -72 * dial[index] : 0}deg">${prop(`lock_ring_${index + 1}`)}</span>`;
  }).join('');
}

/** 密码先在本地拨好三位再试，拨到一半的不发给服务器。 */
function vault({ symbols, length, guesses, alarm, alarm_max: max }, options, dial) {
  const key = (symbol) => `<i class="ex-sign is-${symbol}"></i>`;
  const open = guesses.at(-1)?.exact === length;
  const live = options.some((option) => option.id === 'guess');
  const tries = guesses.map(({ code, exact, near }) => `<li>${code.map(key).join('')}<b>${exact} 对</b><small>${near} 错位</small></li>`).join('');
  const slots = Array.from({ length }, (_, index) => `<button type="button" data-undo="${index}" ${dial[index] === undefined ? 'disabled' : ''}>${dial[index] === undefined ? '' : key(dial[index])}</button>`);
  const keys = Array.from({ length: symbols }, (_, symbol) => `<button type="button" data-dial="${symbol}" ${dial.includes(symbol) ? 'disabled' : ''}>${key(symbol)}</button>`);
  const lamps = Array.from({ length: max }, (_, index) => `<i class="${!open && index < alarm ? 'is-on' : ''}"></i>`);
  return `<div class="ex-vault${open ? ' is-open' : ''}" style="--alarm:${alarm / max}">
      <div class="ex-safe">${open || !live ? prop(open ? 'safe_open' : 'safe_closed') : `<div class="ex-rings">${rings(dial, length)}</div>`}</div>
      ${live ? `<div class="ex-key-pad" data-claims="guess">${keys.join('')}</div>` : ''}
      <div class="ex-tries">${live ? `<div class="ex-dial">${slots.join('')}</div>` : ''}<ol>${tries || '<em>从外圈往里拨，三个不重样</em>'}</ol>
        <p aria-label="警报 ${alarm}/${max}">警报${lamps.join('')}</p></div></div>`;
}

function barter({ traders }, options) {
  return `<div class="ex-stalls">${traders.map(({ name, who, wants, gives, used }, index) => {
    const option = options.find((item) => item.id === `trade${index}`);
    const why = option?.locked || '';
    return `<button type="button" class="${used ? 'is-used' : ''}" ${option && !why ? `data-choose="${option.id}"` : 'disabled'} data-claims="trade${index}">
      <img src="${bust(`${who}:1`)}" alt="" draggable="false"><u>${used ? '换过了' : `要${esc(wants)}`}</u>
      <span>${faceTile(gives)}<b>${esc(name)}</b><small>${esc(why)}</small></span></button>`;
  }).join('')}</div>`;
}

export const GAMES = { pairs, crates, wheel, cups, rps, auction, seven, vault, barter };
