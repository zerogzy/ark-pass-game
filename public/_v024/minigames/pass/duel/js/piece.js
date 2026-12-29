// 一张牌的样子：半身像铺满，四边的点数，职业和星级。手牌、棋子、牌组里都用它，大小由外面的格子定，字号跟着格子走。
import { JOBS, bust, info } from './data.js?v=20261229-85';

const JOB_PATHS = {
  pioneer: 'M6 12.500 12 6.500l6 6M6 18.500l6-6 6 6',
  warrior: 'M20 4 9.500 14.500M20 4h-3.500L8 12.500M20 4v3.500L11.500 16M6.500 12l5.500 5.500M8.700 15.300 4.500 19.500',
  tank: 'M4.500 19.500v-12h3.700v3h1.900v-3h3.800v3h1.900v-3h3.700v12zM4.500 15h15',
  sniper: 'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 3v5M12 16v5M3 12h5M16 12h5',
  caster: 'M12 3.500 19 12l-7 8.500L5 12zM12 8.500 14.800 12 12 15.500 9.200 12z',
  medic: 'M9.500 4.500h5v5h5v5h-5v5h-5v-5h-5v-5h5z',
  support: 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 8a5.700 5.700 0 0 0 0 8M16 8a5.700 5.700 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14',
  special: 'M13.500 3 5.500 13.500H11L10 21l8.500-10.500H13z',
};

export const jobIcon = (job) => (
  `<svg class="pl-icon" viewBox="0 0 24 24" role="img" aria-label="${JOBS[job]}"><path d="${JOB_PATHS[job]}"/></svg>`
);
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

/** side 是 me、foe 或空；edges 不写就用牌面的点数；more 加在里面，attrs 加在标签上。 */
export function pieceHtml(key, { side = '', edges, more = '', attrs = '', tag = 'span', eager = true } = {}) {
  const card = info(key);
  const now = edges || card.edges;
  return `<${tag} class="du-piece${side ? ` is-${side}` : ''}" data-key="${key}" aria-label="${say(card, now)}" ${attrs}>
    <span class="du-art"><img src="${bust(key)}" alt="" draggable="false" ${eager ? '' : 'loading="lazy"'} decoding="async"></span>
    ${edgesHtml(now, card.edges)}
    <i class="du-job">${jobIcon(card.profession)}</i><i class="du-stars" data-stars="${card.stars}">${card.stars}</i>${more}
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
