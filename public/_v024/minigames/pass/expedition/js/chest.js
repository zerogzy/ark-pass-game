// 宝箱：关着时一口大箱子等人来点；开了以后箱子留在下面发着光，东西从里面飞出来排在上面。
import { artImage } from './art.js?v=20261230-87';
import { offerRow } from './tiles.js?v=20261230-87';

const picture = (name) => artImage('props', `chest_${name}`);

export function chest({ offers }, options) {
  if (!offers) return `<div class="ex-chest"><button type="button" data-choose="open" data-claims="open" aria-label="打开">${picture('closed')}</button></div>`;
  return `<div class="ex-chest is-open"><i class="ex-chest-burst">${picture('burst')}</i>${picture('open')}${offerRow(offers, options)}</div>`;
}
