// 牌面：干员半身像、费用、牌名和效果。牌窄时只写要点，宽了写整句，由 card.css 按牌的宽度切换。
import { esc } from '../../play/shell.js?v=20261230-87';
import { bust } from './art.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { opOf, toneOf } from './ops.js?v=20261230-87';
import { amount, sentence, toneFor } from './words.js?v=20261230-87';

/** 小牌面的要点一行一条：代价在最前、带底色，「若」「每回合」写在图标前面。手牌里只省掉 em，没有数字的名字要留着。 */
const word = (text) => (text ? `<i>${text}</i>` : '');
const chips = (card) => (card.brief || []).map((item) => (
  `<span class="is-${item.id}${item.cost ? ' is-cost' : ''}">${word(item.lead)}${icon(item.id)}${word(item.scope)}${item.n === null ? word(item.label) : `<em>${item.label}</em>`}<b class="${toneFor(item)}">${amount(item)}</b></span>`
)).join('');

/** 牌面里的内容，换数值时只重写这一段。 */
export function cardFace(card) {
  // 联动牌是两个人的，两张脸各占一半。
  const faces = card.link?.every(opOf) ? card.link.map((code) => `${opOf(code).id}:1`) : [card.owner?.key || (opOf(card.op) && `${opOf(card.op).id}:1`)].filter(Boolean);
  const art = faces.length
    ? faces.map((key) => `<img src="${bust(key)}" alt="" draggable="false" decoding="async">`).join('')
    : icon(card.kind === 'junk' ? 'noise' : 'cards');
  const now = card.cost_now ?? card.cost;
  const cost = card.cost === null || now === null ? '' : `<i class="ex-card-cost${now < card.cost ? ' is-cheap' : ''}">${card.cost < 0 ? 'X' : now}</i>`;
  const brief = chips(card);
  // 手牌只露得出三行，多的写明还有几条。
  const more = (card.brief || []).length - 3;
  const tags = [card.nimble && '灵动', card.keep && '保留', card.exhaust && '消耗', card.kind === 'power' && '持续'].filter(Boolean);
  const chip = card.chip ? `<em class="ex-card-chip">${icon('chip')}${esc(card.chip.name)}</em>` : '';
  return `<span class="ex-card-art${faces.length > 1 ? ' is-link' : ''}">${art}${chip}${tags.length ? `<small>${tags.join(' · ')}</small>` : ''}</span>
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
