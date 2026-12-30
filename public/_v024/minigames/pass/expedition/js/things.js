// 房间里的大件：小人那边出好的物件图，加上几样自己画的（手势、合同、信、花盆、背包……）。只管长什么样。
const PROPS = '../media/expedition/props';
const STAMP = '?v=20261230-87';

export const prop = (name, cls = '') => `<img class="ex-prop ${cls}" src="${PROPS}/${name}.webp${STAMP}" alt="" draggable="false">`;

const draw = (box, body, cls = '') => `<svg class="ex-drawn ${cls}" viewBox="0 0 ${box}" aria-hidden="true">${body}</svg>`;

/* ---------- 猜拳的手 ---------- */

const finger = (x, y, height, turn = 0) => `<rect x="${x}" y="${y}" width="15" height="${height}" rx="7.500" transform="rotate(${turn} ${x + 7} ${y + height})"/>`;
const CUFF = '<path class="is-cuff" d="M30 92h44v26H30z"/>';
const HANDS = {
  rock: `${CUFF}<rect x="22" y="40" width="60" height="56" rx="18"/>${[22, 37, 52, 67].map((x) => finger(x, 32, 34)).join('')}
    <rect x="24" y="62" width="44" height="17" rx="8.500"/>`,
  paper: `${CUFF}${finger(20, 16, 50, -8)}${finger(36, 6, 60, -2)}${finger(53, 8, 58, 3)}${finger(70, 20, 46, 10)}
    <rect x="22" y="52" width="60" height="46" rx="17"/><rect x="8" y="50" width="16" height="38" rx="8" transform="rotate(-34 20 86)"/>`,
  scissors: `${CUFF}${finger(29, 6, 58, -14)}${finger(56, 6, 58, 14)}<rect x="24" y="52" width="56" height="46" rx="17"/>
    ${finger(60, 54, 26)}${finger(46, 56, 26)}<rect x="24" y="68" width="38" height="16" rx="8"/>`,
};
export const handOf = (id, cls = '') => draw('104 120', HANDS[id], `is-hand ${cls}`);

/* ---------- 纸：合同、信、悬赏令 ---------- */

const lines = (list) => list.map(([x, y, width]) => `<path class="is-ink" d="M${x} ${y}h${width}"/>`).join('');
export const contract = (sum, signed) => draw('120 156', `<path class="is-paper" d="M6 4h92l16 16v132H6z"/><path class="is-fold" d="M98 4v16h16z"/>
  <path class="is-bar" d="M18 18h50v9H18z"/>${lines([[18, 40, 78], [18, 50, 84], [18, 60, 60], [18, 106, 40], [18, 116, 34]])}
  <text x="60" y="93" text-anchor="middle">${sum}</text>${signed
    ? '<g class="is-stamp"><ellipse cx="88" cy="124" rx="15" ry="19"/><path d="M80 118q8-9 16 0M79 125q9-9 18 0M81 132q7-7 14 0"/></g>'
    : '<path class="is-dash" d="M70 132h36"/>'}`);

/** state：sealed 火漆完好，cracked 火漆裂了一道，torn 已经拆开。 */
export function letter(state) {
  const wax = `<g class="is-wax"><circle cx="90" cy="74" r="19"/><circle cx="90" cy="74" r="12"/>${state === 'sealed' ? '' : '<path class="is-crack" d="M84 54l9 13-8 9 10 18"/>'}</g>`;
  if (state !== 'torn') {
    return draw('180 124', `<path class="is-paper" d="M4 4h172v116H4z"/><path class="is-line" d="M4 120l66-58M176 120l-66-58"/><path class="is-fold" d="M4 4h172L90 78z"/>${wax}`);
  }
  return draw('180 170', `<path class="is-fold" d="M4 50 90 4l86 46z"/><path class="is-paper is-sheet" d="M22 14h136v110H22z"/>${lines([[36, 32, 106], [36, 46, 92], [36, 60, 108], [36, 74, 58]])}
    <path class="is-paper" d="M4 50l86 66 86-66v116H4z"/><path class="is-line" d="M4 166l64-66M176 166l-64-66"/>`);
}

/* ---------- 带在身上的、种在地里的 ---------- */

export const backpack = (inside = '') => draw('130 150', `<path class="is-strap" d="M42 26q23-34 46 0"/><path class="is-bag" d="M16 58q0-38 49-38t49 38v72q0 14-14 14H30q-14 0-14-14z"/>
  <path class="is-flap" d="M16 56q0-36 49-36t49 36v14H16z"/><path class="is-pocket" d="M32 94h66v34H32z"/><path class="is-buckle" d="M57 62h16v20H57z"/>${inside}`);

export const bowl = () => draw('130 80', `<path class="is-feed" d="M22 34q12-22 26-12 12-18 28-4 20-8 32 16z"/><path class="is-bowl" d="M8 34h114l-16 40H24z"/><path class="is-shine" d="M22 42h50"/>`);

const LEAF = 'M0 0q-26-8-30-30 26 2 30 30z';
export const pot = (grown) => draw('150 170', `${grown
  ? `<g class="is-sprout"><path class="is-stem" d="M75 82V46"/><path class="is-leaf" transform="translate(75 60)" d="${LEAF}"/><path class="is-leaf" transform="translate(75 54) scale(-1 1)" d="${LEAF}"/></g>`
  : ''}<ellipse class="is-soil" cx="75" cy="86" rx="54" ry="13"/><path class="is-clay" d="M14 84q61 24 122 0v18l-9 4-12 58H35l-12-58-9-4z"/><path class="is-shine" d="M34 116l7 38"/>`);

/** 满屏的藤，果子由棋盘挂上去。 */
export const vine = () => draw('600 90', `<path class="is-stem" d="M0 60C90 10 160 70 260 34S430 8 600 48"/>${[40, 96, 170, 236, 318, 392, 470, 548].map((x, index) => (
  `<path class="is-leaf" transform="translate(${x} ${[38, 34, 48, 42, 26, 24, 26, 38][index]}) rotate(${index * 47}) scale(1.100)" d="${LEAF}"/>`)).join('')}`);

export const pouch = () => draw('130 130', `<path class="is-bag" d="M42 40Q4 74 14 108q4 18 51 18t51-18Q126 74 88 40z"/><path class="is-flap" d="M38 14q27 16 54 0L86 42H44z"/><path class="is-rope" d="M40 42h50"/>
  <path class="is-tuft" d="M98 100l12-16 2 14 12-4-12 18z"/>`);

export const umbrella = () => draw('220 200', `<path class="is-pole" d="M110 20v150q0 18 16 18t16-16"/><path class="is-canopy" d="M8 104Q18 20 110 12q92 8 102 92-24-18-51 0-25-18-51 0-26-18-51 0-27-18-51 0z"/>
  <path class="is-rib" d="M110 12q-46 34-51 92M110 12q46 34 51 92M110 12v92"/>`);

/** 站在暗处的几个人，只有轮廓。 */
export const shades = () => draw('240 150', [[52, 0.9], [188, 0.9], [120, 1.1]].map(([x, size]) => (
  `<g transform="translate(${x} 150) scale(${size})"><path d="M-34 0q0-66 20-78-6-32 14-34 20 2 14 34 20 12 20 78z"/><path class="is-eyes" d="M-8-90h5M3-90h5"/></g>`)).join(''), 'is-shades');
