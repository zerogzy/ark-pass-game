// 后台线程：在这里拆卡面、排字、画划痕（pass-art.js），做好的像素直接交回页面，点开卡时界面不会卡住。由 pass-press.js 启动。
import { composeArt, composeFine } from './pass-art.js?v=20261229-85';

// 页面里声明的字体在后台线程里用不了，要另外装一遍，和 theme.css 开头的几款一致。
for (const [name, file, weight] of [['Pass Print', 'print-latin', '500 900'], ['Pass Print SC', 'print-sc', '400 800'], ['Pass Narrow', 'print-narrow', '400']]) {
  self.fonts.add(new FontFace(name, `url(./fonts/${file}.woff2?v=20261229-85) format("woff2")`, { weight }));
}

/** 透明底的几张，颜色要先乘上浓淡，缩小时边上才不会发黑。 */
const INKED = new Set(['figure', 'cover', 'words', 'badge', 'ink']);
const TASKS = { art: composeArt, fine: composeFine };

/** 画布转成一串像素，上下翻好：页面拿到直接拷给显卡，不用再转换，比传位图快几倍。 */
function pixelsOf(canvas, inked) {
  const { width, height } = canvas;
  const from = new Uint32Array(canvas.getContext('2d').getImageData(0, 0, width, height).data.buffer);
  const to = new Uint32Array(from.length);
  for (let y = 0; y < height; y += 1) to.set(from.subarray(y * width, (y + 1) * width), (height - 1 - y) * width);
  if (inked) {
    for (let i = 0; i < to.length; i += 1) {
      const dot = to[i];
      const a = dot >>> 24;
      if (a === 0) to[i] = 0;
      else if (a < 255) to[i] = ((a << 24) | ((((dot >> 16) & 255) * a / 255 + 0.5) << 16) | ((((dot >> 8) & 255) * a / 255 + 0.5) << 8) | ((dot & 255) * a / 255 + 0.5)) >>> 0;
    }
  }
  return { data: new Uint8Array(to.buffer), width, height };
}

/** 把结果里的画布都换成像素，其余原样。分了层的用不到整张的正面。inked 为真时每一张都是透明底的。 */
function pack(art, inked) {
  const buffers = [];
  const turn = (value, name) => {
    if (value instanceof OffscreenCanvas) {
      const pixels = pixelsOf(value, inked || INKED.has(name));
      buffers.push(pixels.data.buffer);
      return pixels;
    }
    if (Array.isArray(value)) return value.map((part) => turn(part, name));
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, part]) => [key, turn(part, key)]));
    return value;
  };
  return [turn({ ...art, front: art.layers ? null : art.front }), buffers];
}

self.onmessage = async ({ data: { id, task, card } }) => {
  try {
    const [art, buffers] = pack(await TASKS[task](card), task === 'fine');
    self.postMessage({ id, art }, buffers);
  } catch (error) {
    self.postMessage({ id, error: String(error?.message || error) });
  }
};
