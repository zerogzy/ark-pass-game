// 牌面：每张牌自己的图、费用、牌名和效果。牌窄时只写要点，宽了写整句，由 card.css 按牌的宽度切换。
import { esc } from '../../play/shell.js?v=20261230-89';
import { artImage, cardArt } from './art.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { toneOf } from './ops.js?v=20261230-89';
import { amount, sentence, toneFor } from './words.js?v=20261230-89';

/** 小牌面的要点一行一条：代价在最前、带底色，「若」「每回合」写在图标前面。手牌里只省掉 em，没有数字的名字要留着。 */
const word = (text) => (text ? `<i>${text}</i>` : '');
/** 只说了「改规则」的，换成说明开头那几个字；和牌名重复的不写。 */
const plainName = (card, item) => (item.id === 'rule' && item.label === '改规则' ? card.text.split(/[，。：；]/)[0].slice(0, 14) : item.label);
const chips = (card) => (card.brief || []).filter((item) => item.n !== null || item.cost || item.label !== card.name).map((item) => (
  `<span class="is-${item.id}${item.cost ? ' is-cost' : ''}${item.n === null ? ' is-name' : ''}">${word(item.lead)}${icon(item.id)}${word(item.scope)}${item.n === null ? word(plainName(card, item)) : `<em>${item.label}</em>`}<b class="${toneFor(item)}">${amount(item)}</b></span>`
)).join('');

/** 牌面里的内容，换数值时只重写这一段。 */
export function cardFace(card) {
  const now = card.cost_now ?? card.cost;
  const cost = card.cost === null || now === null ? '' : `<i class="ex-card-cost${now < card.cost ? ' is-cheap' : ''}">${card.cost < 0 ? 'X' : now}</i>`;
  const brief = chips(card);
  // 手牌只露得出三行，多的写明还有几条。
  const more = (card.brief || []).length - 3;
  const tags = [card.nimble && '灵动', card.keep && '保留', card.exhaust && '消耗', card.kind === 'power' && '持续'].filter(Boolean);
  const chip = card.chip ? `<em class="ex-card-chip">${artImage('chips', card.chip.id)}${esc(card.chip.name)}</em>` : '';
  return `<span class="ex-card-art">${cardArt(card)}${icon(card.kind === 'junk' ? 'noise' : 'cards')}${chip}${tags.length ? `<small>${tags.join(' · ')}</small>` : ''}</span>
    ${cost}
    <span class="ex-card-copy">
      <strong>${esc(card.name)}${card.refined ? '<i>＋</i>' : ''}</strong>
      <span class="ex-card-brief">${brief || esc(card.text)}</span>${more > 0 ? `<u>还有 ${more} 条</u>` : ''}
      <span class="ex-card-text">${sentence(card.live || card.parts)}</span>
    </span>`;
}

const classOf = (card, more) => [
  'ex-card', `is-${card.kind}`, (card.tier === 3 || card.link) && 'is-signature', card.refined && 'is-refined', more,
].filter(Boolean).join(' ');

/** 整张牌的 HTML。tag 用 button 时能点，attrs 是另加的属性。 */
export function cardHtml(card, { tag = 'div', cls = '', attrs = '' } = {}) {
  const type = tag === 'button' ? ' type="button"' : '';
  return `<${tag}${type} class="${classOf(card, cls)}" style="--op:${toneOf(card.op || card.link?.[0])}" ${attrs}>${cardFace(card)}</${tag}>`;
}

export function cardElement(card, options) {
  const box = document.createElement('div');
  box.innerHTML = cardHtml(card, options);
  return box.firstElementChild;
}

/** 牌组里的牌精修以后的样子。 */
export const refinedOf = (card) => ({ ...card, ...card.next, refined: true, next: null });
