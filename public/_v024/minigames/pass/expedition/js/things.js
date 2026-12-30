// 房间里的大件：小人那边出好的物件图，单张、叠放和拼起来的几样。只管长什么样。
const PROPS = '../media/expedition/props';
const STAMP = '?v=20261230-87';

export const prop = (name, cls = '') => `<img class="ex-prop ${cls}" src="${PROPS}/${name}.webp${STAMP}" alt="" draggable="false">`;

/** 同一个镜头拍的几张叠在一起，先写的在下面。名字当类名用，单独一层要动就按它找。 */
export const stack = (...names) => `<span class="ex-stack">${names.map((name) => prop(name, `is-${name}`)).join('')}</span>`;

/** state：sealed 火漆完好，cracked 火漆裂了，torn 已经拆开、信纸抽了出来。 */
export const letter = (state) => ({
  sealed: stack('envelope', 'seal'),
  cracked: stack('envelope', 'seal_broken'),
  torn: stack('book_page', 'envelope', 'seal_broken'),
}[state]);

/** 讨债人带来的几个，半身黑影并排站着，底边齐平。 */
export const shades = () => `<span class="ex-shades">${prop('shadow_hat')}${prop('shadow_big')}${prop('shadow_fur')}</span>`;
