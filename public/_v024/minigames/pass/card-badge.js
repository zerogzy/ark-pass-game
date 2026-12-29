// 卡面右上角的品质标：几颗星和外面的圆角框，画成单独一层，由着色器做成有厚度的样子（pass-letters.js）。
import { surface } from './box-art.js?v=20261229-79';

/** 印在成品卡面上的品质标占的地方 [左, 上, 宽, 高]（卡面 700×1400）。它是平的，拆层时抹掉，换成这里画的。 */
export const PRINTED = [572, 69, 96, 49];
/** 新画的品质标：右边对齐，有几颗星就多宽。PACE 是两颗星的间距，SIZE 是一颗星的半径。 */
const [RIGHT, TOP, HIGH] = [670, 80, 54];
const [PACE, SIZE] = [28, 14];
/** 连同四周留给侧壁和影子的整块地方，放得下 6 颗星。 */
export const PATCH = [448, 50, 252, 120];
/** 画布比卡面清楚几倍。 */
const ZOOM = 4;

/** 1–6 星各自的颜色，和界面上的星级同一个色相，更浓更亮；印在画面上才不发灰。 */
const TINTS = ['#dce4ee', '#ffffff', '#37a2ff', '#b877ff', '#ffd21f', '#ff9d14'];
const CRIMSON = '#ff3427';
const GOLD = '#ffdc94';
/** 棱彩版的星星一颗一个颜色，色相和 make-stars.py 的 PRISM 一致，更浓更亮。 */
const PRISM = ['#ff5c8a', '#ff9238', '#ffd21f', '#25dd92', '#3fa9ff', '#a876ff'];

const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16) / 255);
const css = (parts) => `rgb(${parts.map((part) => Math.round(part * 255)).join(',')})`;
/** 往白里提多少。 */
const lift = (color, much) => css(channels(color).map((part) => part + (1 - part) * much));
/** 压深多少：颜色越深越浓，不掺黑，不发灰。 */
const steep = (color, much) => css(channels(color).map((part) => part ** (1 + much) * (1 - much * 0.12)));

/** 一颗切成棱面的五角星，外面镶一圈 trim 颜色的亮边：每个角从中线分成一明一暗两半，光从左上来。 */
function star(ctx, x, y, size, color, trim) {
  const point = (turn, reach) => [x + reach * Math.cos(turn), y + reach * Math.sin(turn)];
  const half = size * 0.5;
  const corners = Array.from({ length: 10 }, (_, n) => point((Math.PI * n) / 5 - Math.PI / 2, n % 2 ? half : size));
  ctx.beginPath();
  corners.forEach((corner) => ctx.lineTo(...corner));
  ctx.closePath();
  ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.24;
  ctx.strokeStyle = trim;
  ctx.stroke();
  for (let n = 0; n < 5; n += 1) {
    const turn = (Math.PI * 2 * n) / 5 - Math.PI / 2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(...point(turn, size));
      ctx.lineTo(...point(turn + (side * Math.PI) / 5, half));
      ctx.closePath();
      // 朝左上的一半提亮，另一半压深；边上多描一线，拼缝处不会露出底下的画面。
      const facing = Math.cos(turn + side * 0.95 + (Math.PI * 3) / 4);
      ctx.fillStyle = ctx.strokeStyle = facing > 0 ? lift(color, 0.12 + 0.5 * facing) : steep(color, -0.55 * facing);
      ctx.lineWidth = 0.3;
      ctx.fill();
      ctx.stroke();
    }
  }
}

/** 画一块品质标，返回 PATCH 那么大的画布，其余透明。count 是几颗星，ultimate 是大隐藏，其中 prism 是棱彩版。 */
export function badgeArt(count, ultimate, prism) {
  const ctx = surface(PATCH[2] * ZOOM, PATCH[3] * ZOOM);
  ctx.scale(ZOOM, ZOOM);
  ctx.translate(-PATCH[0], -PATCH[1]);
  const color = ultimate ? CRIMSON : TINTS[count - 1];
  const wide = count * PACE + 20;
  const left = RIGHT - wide;
  const edge = ctx.createLinearGradient(left, TOP, left + wide, TOP + HIGH);
  if (prism) PRISM.forEach((tone, n) => edge.addColorStop(n / (PRISM.length - 1), lift(tone, 0.25)));
  else if (ultimate) [GOLD, '#ff6a45', GOLD, '#ff5238', GOLD].forEach((tone, n) => edge.addColorStop(n / 4, tone));
  else [0.7, 0.1, 0.45, 0.05, 0.6].forEach((much, n) => edge.addColorStop(n / 4, lift(color, much)));
  ctx.beginPath();
  ctx.roundRect(left + 2, TOP + 2, wide - 4, HIGH - 4, 10);
  ctx.strokeStyle = edge;
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let n = 0; n < count; n += 1) {
    const tone = prism ? PRISM[n % PRISM.length] : color;
    star(ctx, left + wide / 2 + (n - (count - 1) / 2) * PACE, TOP + HIGH / 2 + 1, SIZE, tone, ultimate && !prism ? GOLD : lift(tone, 0.72));
  }
  return ctx.canvas;
}
