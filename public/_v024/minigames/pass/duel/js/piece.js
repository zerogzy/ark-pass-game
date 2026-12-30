// 一张牌的样子：半身像铺满，四边的点数和职业。手牌、棋子、牌组里都用它，大小由外面的格子定，字号跟着格子走。
import { jobIcon } from '../../play/icons.js?v=20261230-87';
import { bust, info } from './data.js?v=20261230-87';

/** 10 显示成 A。 */
export const digit = (edge) => (edge === 10 ? 'A' : String(edge));

const EDGES = ['上', '右', '下', '左'];
/** 点数的 HTML；比牌面高的变绿，低的变红。 */
export function edgesHtml(edges, base = edges) {
  return edges.map((edge, at) => {
    const tone = edge > base[at] ? ' is-up' : edge < base[at] ? ' is-down' : '';
    return `<b class="du-edge${tone}" data-at="${at}">${digit(edge)}</b>`;
  }).join('');
}

const say = ({ name, stars }, edges) => `${name}，${stars} 星，${EDGES.map((word, at) => `${word} ${digit(edges[at])}`).join(' ')}`;

/** 星级没有用处，写在牌上又像第五个点数，所以只留给读屏。side 是 me、foe 或空；edges 不写就用牌面的点数；more 加在里面，attrs 加在标签上。 */
export function pieceHtml(key, { side = '', edges, more = '', attrs = '', tag = 'span' } = {}) {
  const card = info(key);
  const now = edges || card.edges;
  return `<${tag} class="du-piece${side ? ` is-${side}` : ''}" data-key="${key}" aria-label="${say(card, now)}" ${attrs}>
    <span class="du-art"><img src="${bust(key)}" alt="" draggable="false" decoding="async"></span>
    ${edgesHtml(now, card.edges)}
    <i class="du-job">${jobIcon(card.profession)}</i>${more}
  </${tag}>`;
}

/** 盖着的牌。 */
export const backHtml = (side = '', attrs = '') => (
  `<span class="du-piece is-back${side ? ` is-${side}` : ''}" aria-label="盖着的牌" ${attrs}><i class="du-back"></i></span>`
);

/** 棋子变了归属或点数时，就地改，不重画图片。 */
export function dressPiece(node, { side, edges }) {
  node.classList.toggle('is-me', side === 'me');
  node.classList.toggle('is-foe', side === 'foe');
  const base = info(node.dataset.key).edges;
  for (const mark of node.querySelectorAll('.du-edge')) {
    const at = Number(mark.dataset.at);
    mark.textContent = digit(edges[at]);
    mark.classList.toggle('is-up', edges[at] > base[at]);
    mark.classList.toggle('is-down', edges[at] < base[at]);
  }
}

/** 小头像，对准脸。 */
export const faceHtml = (key) => `<span class="pl-row-art"><img src="${bust(key)}" alt="" loading="lazy" draggable="false"></span>`;

/** 地形小棋盘，标出哪几格是什么职业。 */
export const terrainHtml = (terrain) => `<span class="du-ground" aria-label="地形">${terrain.map((job) => `<i>${job ? jobIcon(job) : ''}</i>`).join('')}</span>`;
