// 牌面：干员半身像、费用、牌名和效果。牌窄时只写要点，宽了写整句，由 card.css 按牌的宽度切换。
import { esc } from '../../play/shell.js?v=20261230-88';
import { bust } from './art.js?v=20261230-88';
import { icon } from './icons.js?v=20261230-88';
import { amount, sentence, toneFor } from './words.js?v=20261230-88';

/** 小牌面的要点一行一条：代价在最前、带底色，「若」「每回合」写在图标前面。手牌里只省掉 em，没有数字的名字要留着。 */
const word = (text) => (text ? `<i>${text}</i>` : '');
const chips = (card) => (card.brief || []).map((item) => (
  `<span class="is-${item.id}${item.cost ? ' is-cost' : ''}">${word(item.lead)}${icon(item.id)}${word(item.scope)}${item.n === null ? word(item.label) : `<em>${item.label}</em>`}<b class="${toneFor(item)}">${amount(item)}</b></span>`
)).join('');

/** 牌面里的内容，换数值时只重写这一段。 */
export function cardFace(card) {
  const art = card.owner
    ? `<img src="${bust(card.owner.key)}" alt="" draggable="false" decoding="async">`
    : icon('noise');
  const cost = card.cost === null ? '' : `<i class="ex-card-cost">${card.cost}</i>`;
  const brief = chips(card);
  const tags = [card.exhaust && '消耗', card.kind === 'power' && '持续', card.guest && '客串'].filter(Boolean);
  return `<span class="ex-card-art">${art}${tags.length ? `<small>${tags.join(' · ')}</small>` : ''}</span>
    ${cost}
    <span class="ex-card-copy">
      <strong>${esc(card.name)}${card.refined ? '<i>＋</i>' : ''}</strong>
      <span class="ex-card-brief">${brief || esc(card.text)}</span>
      <span class="ex-card-text">${sentence(card.live || card.parts)}</span>
    </span>`;
}

const classOf = (card, more) => [
  'ex-card', `is-${card.kind}`, card.signature && 'is-signature', card.refined && 'is-refined', more,
].filter(Boolean).join(' ');

/** 整张牌的 HTML。tag 用 button 时能点，attrs 是另加的属性。 */
export function cardHtml(card, { tag = 'div', cls = '', attrs = '' } = {}) {
  const type = tag === 'button' ? ' type="button"' : '';
  return `<${tag}${type} class="${classOf(card, cls)}" ${attrs}>${cardFace(card)}</${tag}>`;
}

export function cardElement(card, options) {
  const box = document.createElement('div');
  box.innerHTML = cardHtml(card, options);
  return box.firstElementChild;
}

/** 牌组里的牌精修以后的样子。 */
export const refinedOf = (card) => ({ ...card, ...card.next, refined: true, next: null });
