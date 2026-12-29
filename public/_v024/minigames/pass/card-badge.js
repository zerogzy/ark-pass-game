// 卡面右上角的品质标：几颗星和外面的圆角框，画成单独一层，由着色器做成有厚度的样子（pass-letters.js）。
import { surface } from './box-art.js?v=20261229-78';

/** 印在成品卡面上的品质标占的地方 [左, 上, 宽, 高]（卡面 700×1400）。它是平的，拆层时抹掉，换成这里画的。 */
export const PRINTED = [572, 69, 96, 49];
/** 新画的品质标，比印的大一圈；PATCH 是连同四周留给侧壁和影子的整块地方。 */
const BADGE = [544, 64, 116, 50];
export const PATCH = [520, 40, 170, 100];
/** 画布比卡面清楚几倍。 */
const ZOOM = 4;

/** 棱彩版的星星一颗一个颜色，色相和 make-stars.py 的 PRISM 一致，亮一些。 */
const PRISM = ['#ff7d9f', '#ffa75c', '#ffdc4e', '#58e6ac', '#6cbdff', '#bd9bff'];

/** 一颗切成棱面的五角星：每个角从中线分成一明一暗两半，光从左上来。 */
function star(ctx, x, y, size, color) {
  const point = (turn, reach) => [x + reach * Math.cos(turn), y + reach * Math.sin(turn)];
  const half = size * 0.47;
  for (let n = 0; n < 5; n += 1) {
    const turn = (Math.PI * 2 * n) / 5 - Math.PI / 2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(...point(turn, size));
      ctx.lineTo(...point(turn + (side * Math.PI) / 5, half));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      // 朝左上的一半提亮，另一半压暗；边上多描一线，拼缝处不会露出底下的画面。
      const facing = Math.cos(turn + side * 0.95 + (Math.PI * 3) / 4);
      ctx.fillStyle = facing > 0 ? `rgba(255,255,255,${(0.42 * facing).toFixed(3)})` : `rgba(0,0,0,${(-0.34 * facing).toFixed(3)})`;
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.25;
      ctx.stroke();
    }
  }
}

/** 画一块品质标，返回 PATCH 那么大的画布，其余透明。count 是几颗星，color 是星级的颜色。 */
export function badgeArt(count, color, prism) {
  const ctx = surface(PATCH[2] * ZOOM, PATCH[3] * ZOOM);
  ctx.scale(ZOOM, ZOOM);
  ctx.translate(-PATCH[0], -PATCH[1]);
  const [left, top, wide, high] = BADGE;
  ctx.beginPath();
  ctx.roundRect(left + 1.5, top + 1.5, wide - 3, high - 3, 8);
  let edge = color;
  if (prism) {
    edge = ctx.createLinearGradient(left, top, left + wide, top + high);
    PRISM.forEach((tone, n) => edge.addColorStop(n / (PRISM.length - 1), tone));
  }
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  ctx.stroke();
  const pace = Math.min(21, (wide - 14) / count);
  for (let n = 0; n < count; n += 1) {
    star(ctx, left + wide / 2 + (n - (count - 1) / 2) * pace, top + high / 2 + 0.8, pace * 0.52, prism ? PRISM[n % PRISM.length] : color);
  }
  return ctx.canvas;
}
