// 备一张通行证的贴图。活在后台线程里做（pass-worker.js），浏览器不支持或线程出错就在页面里做，结果一样，只是会占住界面。
import { composeArt } from './pass-art.js?v=20261229-84';

const waiting = new Map();
let worker;
let count = 0;

/** 线程不能用了：排队的都退回页面里做，以后也不再试。 */
function giveUp() {
  worker?.terminate();
  worker = null;
  for (const { reject } of waiting.values()) reject(new Error('后台线程不可用'));
  waiting.clear();
}

/** 取后台线程，没有就启动；不支持返回 null。 */
export function openPress() {
  if (worker !== undefined) return worker;
  worker = null;
  if (typeof OffscreenCanvas === 'undefined' || typeof Worker === 'undefined') return worker;
  try {
    worker = new Worker(new URL('./pass-worker.js?v=20261229-84', import.meta.url), { type: 'module' });
  } catch {
    return worker;
  }
  worker.onerror = giveUp;
  worker.onmessage = ({ data: { id, art, error } }) => {
    const job = waiting.get(id);
    waiting.delete(id);
    if (error) job?.reject(new Error(error));
    else job?.resolve(art);
  };
  return worker;
}

/** card 和返回的内容见 composeArt()；线程里做的图是一串串像素 { data, width, height }，页面里做的是画布。 */
export async function passArt(card) {
  const hand = openPress();
  if (hand) {
    try {
      return await new Promise((resolve, reject) => {
        count += 1;
        waiting.set(count, { resolve, reject });
        hand.postMessage({ id: count, card });
      });
    } catch (error) {
      console.warn('后台备卡失败，改在页面里做：', error.message);
    }
  }
  return composeArt(card);
}
