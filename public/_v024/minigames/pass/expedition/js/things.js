// 房间里的大件：小人那边出好的物件图，加上几样自己画的（食盆、布包、暗处的人影）。只管长什么样。
const PROPS = '../media/expedition/props';
const STAMP = '?v=20261230-87';

export const prop = (name, cls = '') => `<img class="ex-prop ${cls}" src="${PROPS}/${name}.webp${STAMP}" alt="" draggable="false">`;

/** 同一个镜头拍的几张叠在一起，先写的在下面。名字当类名用，单独一层要动就按它找。 */
export const stack = (...names) => `<span class="ex-stack">${names.map((name) => prop(name, `is-${name}`)).join('')}</span>`;

const draw = (box, body, cls = '') => `<svg class="ex-drawn ${cls}" viewBox="0 0 ${box}" aria-hidden="true">${body}</svg>`;

/** state：sealed 火漆完好，cracked 火漆裂了，torn 已经拆开、信纸抽了出来。 */
export const letter = (state) => ({
  sealed: stack('envelope', 'seal'),
  cracked: stack('envelope', 'seal_broken'),
  torn: stack('book_page', 'envelope', 'seal_broken'),
}[state]);

export const bowl = () => draw('130 80', `<path class="is-feed" d="M22 34q12-22 26-12 12-18 28-4 20-8 32 16z"/><path class="is-bowl" d="M8 34h114l-16 40H24z"/>
  <path class="is-shine" d="M22 42h50"/>`);

export const pouch = () => draw('130 130', `<path class="is-bag" d="M42 40Q4 74 14 108q4 18 51 18t51-18Q126 74 88 40z"/><path class="is-flap" d="M38 14q27 16 54 0L86 42H44z"/>
  <path class="is-rope" d="M40 42h50"/><path class="is-tuft" d="M98 100l12-16 2 14 12-4-12 18z"/>`);

/** 站在暗处的几个人，只有轮廓。 */
export const shades = () => draw('240 150', [[52, 0.9], [188, 0.9], [120, 1.1]].map(([x, size]) => (
  `<g transform="translate(${x} 150) scale(${size})"><path d="M-34 0q0-66 20-78-6-32 14-34 20 2 14 34 20 12 20 78z"/><path class="is-eyes" d="M-8-90h5M3-90h5"/></g>`)).join(''), 'is-shades');
