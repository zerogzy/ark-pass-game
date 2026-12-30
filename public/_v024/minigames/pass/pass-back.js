// 通行证的背面、挂带和布标，全部用 canvas 现画。盒子的印刷面在 box-art.js。
import { INK, NARROW, PAPER, PRINT, hatch, surface, tower, type } from './box-art.js?v=20261230-88';

/** 印着字的画布比坐标大几倍，凑近了看字也清楚。 */
const FINE = 2;

/** 按 FINE 倍大小开一块画布，坐标照原来的写。 */
function page(width, height, color) {
  const ctx = surface(width * FINE, height * FINE, color);
  ctx.scale(FINE, FINE);
  return ctx;
}

/** 每张卡都一样的图只画一次。 */
const once = (draw) => {
  let canvas = null;
  return () => (canvas ||= draw());
};

/** 黑色挂带：平纹织带，中间一块斜纹，旁边竖排 RHODES ISLAND。 */
export const strapArt = once(() => {
  const ctx = page(400, 1000, '#17181a');
  for (let y = 0; y < 1000; y += 8) {
    for (let x = (y / 8) % 2 ? 0 : 5; x < 400; x += 10) {
      ctx.fillStyle = '#26282b';
      ctx.fillRect(x, y, 5, 5);
    }
  }
  for (const x of [10, 382]) {
    ctx.fillStyle = '#3a3d41';
    for (let y = 0; y < 1000; y += 15) ctx.fillRect(x, y, 7, 9);
  }
  hatch(ctx, 78, 170, 104, 420, 44, PAPER);
  ctx.save();
  ctx.translate(222, 168);
  ctx.rotate(Math.PI / 2);
  type(ctx, 'RHODES ISLAND', 0, 0, 142, { font: NARROW, weight: 400, color: PAPER, width: 660 });
  ctx.restore();
  return ctx.canvas;
});

/** 缝在挂带侧面的米白布标。 */
export const labelArt = once(() => {
  const ctx = page(640, 180, '#e6e2d6');
  ctx.fillStyle = '#8d846e1f';
  for (let y = 0; y < 180; y += 5) ctx.fillRect(0, y, 640, 2);
  ctx.fillStyle = INK;
  tower(ctx, 26, 18, 136);
  type(ctx, '明日方舟 | 通行认证系列', 190, 70, 36, { weight: 600, width: 412 });
  type(ctx, 'ARKNIGHTS AUTHORIZATION', 190, 112, 30, { weight: 700, width: 412 });
  type(ctx, 'HTTPS://AK.HYPERGRYPH.COM', 190, 148, 24, { weight: 600, width: 412 });
  return ctx.canvas;
});

/** 卡背的底：品质色的纯色块和斜纹，不带字。 */
export function rearGround(color) {
  const ctx = surface(700, 1400, '#e9eaec');
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.88;
  ctx.fillRect(96, 0, 604, 1400);
  ctx.globalAlpha = 1;
  hatch(ctx, 96, 1010, 604, 160, 62, '#ffffff66');
  return ctx.canvas;
}

/** 印在卡背上的字、条码和罗德岛塔徽，其余透明，单独一层才能一直保持清楚。card: { name, title, sub }。 */
export function rearInk(card) {
  const ctx = page(700, 1400);
  ctx.save();
  ctx.translate(18, 60);
  ctx.rotate(Math.PI / 2);
  type(ctx, 'RHODES ISLAND', 0, 0, 96, { font: NARROW, weight: 400, width: 620 });
  ctx.restore();
  ctx.fillStyle = INK;
  for (let y = 760; y < 1340; y += 11) ctx.fillRect(20, y, 56, y % 3 ? 4 : 7);
  ctx.save();
  ctx.globalAlpha = 0.92;
  tower(ctx, 218, 330, 360);
  ctx.restore();
  // 长名字在 THE 前面折成两行，再按最长的一行缩到放得下。
  const lines = (card.title || card.name).toUpperCase().split(/ (?=THE )/);
  ctx.font = `800 62px ${PRINT}`;
  const size = Math.min(62, (62 * 540) / Math.max(...lines.map((line) => ctx.measureText(line).width)));
  lines.reverse().forEach((line, index) => type(ctx, line, 398, 890 - index * size * 1.1, size, { font: PRINT, weight: 800, align: 'center' }));
  type(ctx, card.sub || '', 398, 944, 30, { weight: 500, align: 'center' });
  type(ctx, '© HYPERGRYPH', 398, 1330, 26, { weight: 600, align: 'center' });
  return ctx.canvas;
}

/** 没有 3D 时用的平面卡背：底和字合成一张。 */
export function rearFlat(ground, ink) {
  const ctx = surface(ink.width, ink.height);
  ctx.drawImage(ground, 0, 0, ink.width, ink.height);
  ctx.drawImage(ink, 0, 0);
  return ctx.canvas;
}
