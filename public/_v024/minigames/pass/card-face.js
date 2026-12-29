// 卡面图：读进来铺成贴图、印钢印号、给文字栏垫倒影。拆层和重新排字在 card-layers.js 和 card-words.js。
import { NARROW, artFonts, surface, type } from './box-art.js?v=20261229-77';

/** 卡面上画面渐渐换成文字栏的那一段，从哪一行到哪一行（卡面高 1400）：深色文字栏是 76%–80%，棱彩版的白色文字栏更长。pass-shader.js 的着色器里是同一组数。 */
export const BAR_DARK = [1064, 1120];
export const BAR_LIGHT = [988, 1096];
/** 卡面画布 → 垫倒影之前的文字栏（从 to 那一行起），passLayers 从它上面把字拆出来。 */
export const BARS = new WeakMap();

/** 把图片或画布铺满到卡面大小的画布。 */
export function spread(image) {
  const ctx = surface(700, 1400);
  const wide = image.naturalWidth || image.width;
  const tall = image.naturalHeight || image.height;
  const scale = Math.max(700 / wide, 1400 / tall);
  const width = wide * scale;
  const height = tall * scale;
  ctx.drawImage(image, (700 - width) / 2, (1400 - height) / 2, width, height);
  return ctx;
}

/** 卡面图左下角印的是样卡编号，换成这一张自己的钢印号。所有卡面的版式一致，底色取自号码上方的空白。 */
function stampSerial(ctx, serial, dark) {
  ctx.drawImage(ctx.canvas, 28, 1282, 76, 28, 28, 1338, 76, 28);
  const color = dark ? '#222436' : '#f4efe2';
  type(ctx, String(serial).padStart(4, '0'), 32.5, 1361, 26.5, { font: NARROW, weight: 400, color, width: 59, spacing: 3 });
}

async function readImage(url) {
  if (!url) return null;
  const image = new Image();
  image.src = url;
  return image.decode().then(() => image, () => null);
}

/** 在后台线程解码图片，大图不会卡住动画；读不到时返回 null。 */
export const readBitmap = (url) => fetch(url).then((reply) => (reply.ok ? reply.blob() : Promise.reject())).then((blob) => createImageBitmap(blob)).catch(() => null);

/** 光栅卡倾斜时露出的另一张卡面；没有就返回 null。 */
export const passPair = async ({ pair }) => {
  const image = await readImage(pair);
  return image && spread(image).canvas;
};

/**
 * 文字栏的空白处垫一层倒影：把文字栏上面那一截画面倒过来、糊成大块的颜色，淡淡地映在上面，像画面的光漫到了台面上。倒影从画面开始变暗的地方接上，
 * 随着变暗慢慢显出来，到文字栏上沿最清楚，再往下越来越淡，中间没有一道黑边。最底下再托一层星级颜色 tint 的微光。
 * 深色的文字栏是提亮上去的，字不受影响；dark 为真（棱彩版的白底）改成压上去的淡彩，不加底光。
 * 垫之前的文字栏另记在 BARS 里，passLayers 拆字时要用。分了层的卡不用这一层：它的画面一直铺到卡底。
 */
function adornBar(ctx, dark, tint) {
  const [from, to] = dark ? BAR_LIGHT : BAR_DARK;
  const tall = 300;
  // 一半一半地缩小再放大，糊得匀，哪种浏览器都一样。糊到只剩一片颜色，看不出形状；缩到最小时把颜色提鲜一点，不然映出来是灰的。
  let blur = surface(330, tall / 2);
  blur.drawImage(ctx.canvas, 20, from - tall, 660, tall, 0, 0, 330, tall / 2);
  for (const size of [165, 82, 41, 20, 8, 20, 41, 82, 165, 330]) {
    const next = surface(size, Math.round((size * tall) / 660));
    next.imageSmoothingEnabled = true;
    next.imageSmoothingQuality = 'high';
    next.drawImage(blur.canvas, 0, 0, next.canvas.width, next.canvas.height);
    if (size === 8) {
      const dots = next.getImageData(0, 0, next.canvas.width, next.canvas.height);
      for (let i = 0; i < dots.data.length; i += 4) {
        const gray = (dots.data[i] + dots.data[i + 1] + dots.data[i + 2]) / 3;
        for (let c = 0; c < 3; c += 1) dots.data[i + c] = gray + (dots.data[i + c] - gray) * 1.7;
      }
      next.putImageData(dots, 0, 0);
      if (!dark && tint) {
        // 往星级颜色上靠一靠，映出来和这张卡是一个色调，不发灰。
        next.globalAlpha = 0.45;
        next.fillStyle = tint;
        next.fillRect(0, 0, next.canvas.width, next.canvas.height);
        next.globalAlpha = 1;
      }
    }
    blur = next;
  }
  const mirror = surface(660, tall);
  mirror.imageSmoothingEnabled = true;
  mirror.imageSmoothingQuality = 'high';
  mirror.translate(0, tall);
  mirror.scale(1, -1);
  mirror.drawImage(blur.canvas, 0, 0, 660, tall);
  mirror.setTransform(1, 0, 0, 1, 0, 0);
  mirror.globalCompositeOperation = 'destination-in';
  const fade = mirror.createLinearGradient(0, 0, 0, tall);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop((to - from) / tall, dark ? 'rgba(0,0,0,.3)' : 'rgba(0,0,0,.36)');
  fade.addColorStop(0.62, 'rgba(0,0,0,.12)');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  mirror.fillStyle = fade;
  mirror.fillRect(0, 0, 660, tall);
  const decor = surface(700, 1400 - from);
  decor.drawImage(mirror.canvas, 20, 0);
  if (!dark && tint) {
    const glow = decor.createLinearGradient(0, 1380 - from, 0, 1220 - from);
    glow.addColorStop(0, tint);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    decor.globalAlpha = 0.2;
    decor.fillStyle = glow;
    decor.fillRect(20, 1220 - from, 660, 160);
  }
  const bare = surface(700, 1400 - to);
  bare.drawImage(ctx.canvas, 0, to, 700, 1400 - to, 0, 0, 700, 1400 - to);
  BARS.set(ctx.canvas, bare.canvas);
  ctx.save();
  ctx.globalCompositeOperation = dark ? 'multiply' : 'screen';
  ctx.drawImage(decor.canvas, 0, from);
  ctx.restore();
}

/** 把卡面图铺满到贴图画布，给了 serial 就印上钢印号（0 也是有效的号），文字栏垫上倒影和 tint 颜色的底光；图片读不到时返回 null。 */
export async function passFront(card, tint) {
  await artFonts();
  for (const url of [card.image, card.fallback]) {
    const image = await readImage(url);
    if (!image) continue;
    const ctx = spread(image);
    if (card.serial != null && url === card.image) stampSerial(ctx, card.serial, card.prism);
    if (url === card.image) adornBar(ctx, card.prism, tint);
    return ctx.canvas;
  }
  return null;
}
