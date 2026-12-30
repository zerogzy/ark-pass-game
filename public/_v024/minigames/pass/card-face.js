// 卡面图：读进来铺成贴图。拆层在 card-layers.js，重新排字在 card-words.js，星星在 card-badge.js。
import { surface } from './box-art.js?v=20261230-89';
import { artFonts } from './sheet.js?v=20261230-89';

/**
 * 成品卡面上画面渐渐换成文字栏的那一段，从哪一行到哪一行（卡面高 1400）：深色文字栏是 76%–80%，棱彩版的白色文字栏更长。
 * 点开的卡没有文字栏，画面一直铺到卡底；这两个数用来把印在上面的字拆下来、把文字栏擦掉。
 */
export const BAR_DARK = [1064, 1120];
export const BAR_LIGHT = [988, 1096];

/** 把图片或画布铺满到卡面大小的画布。 */
export function spread(image) {
  const ctx = surface(700, 1400);
  const { width: wide, height: tall } = image;
  const scale = Math.max(700 / wide, 1400 / tall);
  const width = wide * scale;
  const height = tall * scale;
  ctx.drawImage(image, (700 - width) / 2, (1400 - height) / 2, width, height);
  return ctx;
}

/** 已经在取、还没用上的图。 */
const coming = new Map();
const fetchBlob = (url) => fetch(url).then((reply) => (reply.ok ? reply.blob() : Promise.reject(new Error(url))));

/** 先开始取，等 readBitmap 要的时候接着用：一张卡要三张图，挨个取要多等两个来回。 */
export function fetchEarly(url) {
  if (!url || coming.has(url)) return;
  const blob = fetchBlob(url);
  blob.catch(() => {});
  coming.set(url, blob);
}

/** 在后台线程解码图片，大图不会卡住动画；读不到时返回 null。 */
export function readBitmap(url) {
  const blob = coming.get(url) || fetchBlob(url);
  coming.delete(url);
  return blob.then((data) => createImageBitmap(data)).catch(() => null);
}

/** 把一张成品卡面铺满到画布，读不到时返回 null。 */
export const readFace = async (url) => {
  const image = url ? await readBitmap(url) : null;
  if (!image) return null;
  const { canvas } = spread(image);
  image.close();
  return canvas;
};

/**
 * 卡的正面，返回 { face, printed }。printed 为真表示是成品卡面，上面的字和星星在固定的位置，可以拆下来换掉；
 * 成品卡面读不到时用备用图 fallback，只能原样铺上去；都读不到时 face 是 null。
 */
export async function passFront(card) {
  await artFonts();
  const face = await readFace(card.image);
  return face ? { face, printed: true } : { face: await readFace(card.fallback), printed: false };
}
