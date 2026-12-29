// 开画布和等字体。画卡面的代码既在页面里跑，也在后台线程（pass-worker.js）里跑，线程里没有 document，差别都收在这里。
const onPage = typeof document !== 'undefined';
const fonts = onPage ? document.fonts : globalThis.fonts;

/** 开一块画布，返回画笔。线程里不用显卡画：拆卡面要反复读回像素，来回倒会拖慢页面的动画。 */
export function sheet(width, height) {
  if (!onPage) return new OffscreenCanvas(width, height).getContext('2d', { willReadFrequently: true });
  return Object.assign(document.createElement('canvas'), { width, height }).getContext('2d');
}

/** 画之前先等印刷体就位；等不到就用系统字体。 */
export const artFonts = () => Promise.race([
  Promise.all([
    fonts?.load('900 100px "Pass Print"', '#0123456789ARKNIGHTS'),
    fonts?.load('400 100px "Pass Narrow"', 'RHODES ISLAND'),
    fonts?.load('600 100px "Pass Print SC"', '通行认证挂饰'),
  ]).catch(() => {}),
  new Promise((resolve) => setTimeout(resolve, 1500)),
]);
