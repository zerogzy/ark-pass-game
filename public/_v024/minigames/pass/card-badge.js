// 卡面右上角的品质标：几颗星、外面的圆角框和底板，单独画成一层，由着色器做成有厚度的样子（pass-letters.js）。
import { surface } from './box-art.js?v=20261230-87';

/**
 * 印在成品卡面上的品质标占的地方 [左, 上, 宽, 高]（卡面 700×1400）。它是平的，拆层时抹掉，换成这里画的。
 * 大小和位置照 make-stars.py 印的来，颜色更亮，星星的角更尖，另外多了厚度。四周比框多留几个像素：抹的时候按两侧的颜色补，不能取到框线，不然框里会蒙上一层灰。
 */
export const PRINTED = [567, 65, 107, 58];
/** 框 [左, 上, 宽, 高]，和一排星星的中心。 */
const FRAME = [575, 72, 91, 44];
const [MIDDLE, LEVEL] = [621, 94.6];
/** 连同四周留给侧壁和影子的整块地方。 */
export const PATCH = [548, 44, 144, 100];
/** 画布比卡面清楚几倍。 */
const ZOOM = 8;

/** 1–6 星的颜色，和界面上的星级（pass-traits.js 的 STAR_COLOR）同一个色系，更亮更艳：卡上的星星只有几个像素大，淡了就发灰。 */
const TONES = ['#dde5ee', '#ffffff', '#52b6ff', '#cf8cff', '#ffdf3d', '#ffb02e'];
/** 猩红版的星星，和它亮的那半边：掺白会发粉，掺暖橙。 */
const CRIMSON = '#ff624c';
const EMBER = '#ffb08c';
/** 棱彩版的星星一颗一个颜色，底板是白的。 */
const PRISM = ['#ff2e63', '#ff7a12', '#f5b400', '#00b873', '#1288ff', '#8848ff'];

const lighten = (color, much) => `rgb(${[1, 3, 5].map((at) => Math.round(parseInt(color.slice(at, at + 2), 16) * (1 - much) + 255 * much)).join(',')})`;

/** 一颗五角星：角又细又尖，纯色；每个角朝左上的半边用更亮的 bright，棱是一条硬边，不做过渡。 */
function star(ctx, x, y, size, color, bright) {
  const half = size * 0.39;
  const point = (turn, reach) => [x + reach * Math.cos(turn), y + reach * Math.sin(turn)];
  ctx.beginPath();
  for (let n = 0; n < 10; n += 1) ctx.lineTo(...point((Math.PI * n) / 5 - Math.PI / 2, n % 2 ? half : size));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  for (let n = 0; n < 5; n += 1) {
    const turn = (Math.PI * 2 * n) / 5 - Math.PI / 2;
    for (const side of [-1, 1]) {
      if (Math.cos(turn + side * 0.95 + (Math.PI * 3) / 4) <= 0) continue;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(...point(turn, size));
      ctx.lineTo(...point(turn + (side * Math.PI) / 5, half));
      ctx.closePath();
      ctx.fillStyle = bright;
      ctx.fill();
    }
  }
}

/**
 * 画一块品质标，返回两个 PATCH 上下叠起来那么大的画布，其余透明：上半是立起来的星星和框，下半是平贴在卡面上的底板。
 * count 是几颗星，ultimate 是大隐藏，其中 prism 是棱彩版。
 */
export function badgeArt(count, ultimate, prism) {
  const ctx = surface(PATCH[2] * ZOOM, PATCH[3] * 2 * ZOOM);
  ctx.scale(ZOOM, ZOOM);
  ctx.translate(-PATCH[0], -PATCH[1]);
  const [left, top, wide, high] = FRAME;
  const tone = ultimate ? CRIMSON : TONES[count - 1];
  let edge = tone;
  if (prism) {
    edge = ctx.createLinearGradient(left, top, left + wide, top + high);
    edge.addColorStop(0, PRISM[4]);
    edge.addColorStop(1, PRISM[5]);
  }
  ctx.strokeStyle = edge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(left + 1, top + 1, wide - 2, high - 2, 6);
  ctx.stroke();
  const pace = Math.min(15.5, 78 / count);
  for (let n = 0; n < count; n += 1) {
    const color = prism ? PRISM[n % PRISM.length] : tone;
    star(ctx, MIDDLE + (n - (count - 1) / 2) * pace, LEVEL, pace * 0.5, color, color === CRIMSON ? EMBER : lighten(color, 0.4));
  }
  ctx.beginPath();
  ctx.roundRect(left + 1, top + PATCH[3] + 1, wide - 2, high - 2, 6);
  // 猩红卡的底子本来就红，底板深一些，红星才亮得出来。
  ctx.fillStyle = prism ? '#fff' : ultimate ? 'rgba(26,0,6,.62)' : 'rgba(20,24,38,.3)';
  ctx.fill();
  return ctx.canvas;
}
