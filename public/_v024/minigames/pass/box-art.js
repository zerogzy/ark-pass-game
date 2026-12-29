// 包装盒、挂带、布标和卡背的印刷面，全部用 canvas 现画，不带任何图片素材。
// 版式照《明日方舟》通行认证盲盒的实物量出来：镭射纸盒身、黑色印刷、盒顶一条齿刀易撕条。
// 画布里透明的地方就是没有油墨的镭射纸，颜色和虹彩由 unbox.js 的着色器或 foilFlat() 补上。
const INK = '#17181b';
const PAPER = '#f3f3ef';
const PRINT = '"Pass Print", "Pass Print SC", "PingFang SC", "Microsoft YaHei", Arial, sans-serif';
const NARROW = '"Pass Narrow", "Pass Print SC", "Arial Narrow", Arial, sans-serif';
const HAN = '"Pass Print SC", "PingFang SC", "Microsoft YaHei", sans-serif';

/** 单盒的贴图尺寸，宽 : 高 : 厚与实物一致。 */
export const PACK = { width: 768, height: 1396, depth: 216 };
/** 整盒（十连、百连用）的贴图尺寸。 */
export const CASE = { width: 1080, height: 800, depth: 790 };
/** 易撕条在盒顶的位置：从后往前量，占盒顶进深的比例。 */
export const TEAR = { pack: [0.4, 0.62], case: [0.395, 0.475] };

/** 照实物量出来的盒色和横条色；没找到实物照的期数由 coatOf() 按图鉴里的期色推算。 */
const KNOWN = {
  8: ['#e0b616', '#cf4a3c'], 28: ['#3d5c8a', '#ef7a6c'], 44: ['#b04f5e', '#3d5fae'], 47: ['#64964f', '#d3da45'],
  48: ['#a5302c', '#f1e9cf'], 49: ['#b9487a', '#7fd6bb'], 50: ['#456cae', '#9fdcc0'], 52: ['#d8761f', '#f6ef9b'],
};
const STRIPES = ['#7fd6bb', '#f1e9cf', '#3d5fae', '#ef7a6c', '#d3da45'];
/** 混盒池的八种盒色。 */
const MIX = ['#456cae', '#b9487a', '#64964f', '#d8761f', '#7356b4', '#a5302c', '#2f8f95', '#d9ae1c'];

const channels = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

function hueOf(hex) {
  const [r, g, b] = channels(hex);
  const max = Math.max(r, g, b);
  const span = max - Math.min(r, g, b);
  if (span < 12) return -1;
  const sector = max === r ? ((g - b) / span + 6) % 6 : max === g ? (b - r) / span + 2 : (r - g) / span + 4;
  return sector * 60;
}

function fromHsl(hue, saturation, light) {
  const part = (n) => {
    const k = (n + hue / 30) % 12;
    const value = light - saturation * Math.min(light, 1 - light) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(value * 255).toString(16).padStart(2, '0');
  };
  return `#${part(0)}${part(8)}${part(4)}`;
}

/** 这一盒的镭射纸颜色和横条颜色：{ base, stripe }。混盒池八色轮换，slot 从 1 开始。 */
export function coatOf(pool, slot = 1) {
  const pick = (base, seed) => {
    const hue = hueOf(base);
    const far = STRIPES.filter((color) => {
      const gap = Math.abs(hueOf(color) - hue) % 360;
      return hue < 0 || Math.min(gap, 360 - gap) > 60;
    });
    return { base, stripe: far[seed % far.length] };
  };
  if (!pool.number) return pick(MIX[(slot - 1) % MIX.length], slot);
  if (KNOWN[pool.number]) return { base: KNOWN[pool.number][0], stripe: KNOWN[pool.number][1] };
  const hue = hueOf(pool.tint || '#cfcfcf');
  if (hue < 0) return pick(pool.tint === '#f7f7f7' ? '#a4abb6' : '#6d7583', pool.number);
  const yellow = hue > 48 && hue < 72;
  return pick(yellow ? '#d9ae1c' : fromHsl(hue, 0.42, hue > 72 && hue < 170 ? 0.42 : 0.48), pool.number);
}

/** 画之前先等印刷体就位；等不到就用系统字体。 */
export const artFonts = () => Promise.race([
  Promise.all([
    document.fonts?.load(`900 100px "Pass Print"`, '#0123456789ARKNIGHTS'),
    document.fonts?.load(`400 100px "Pass Narrow"`, 'RHODES ISLAND'),
    document.fonts?.load(`600 100px "Pass Print SC"`, '通行认证挂饰'),
  ]).catch(() => {}),
  new Promise((resolve) => setTimeout(resolve, 1500)),
]);

// ---------- 画笔 ----------

function surface(width, height, color) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.fillStyle = INK;
  ctx.strokeStyle = INK;
  return ctx;
}

/** 写一行字，y 是基线；给了 width 就横向拉伸到这个宽度，heavy 是描边加粗的线宽。 */
function type(ctx, value, x, y, size, { font = PRINT, weight = 800, color = INK, align = 'left', width, slant = 0, spacing = 0, heavy = 0 } = {}) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.letterSpacing = `${spacing}px`;
  const natural = ctx.measureText(value).width - spacing;
  const scale = width ? width / natural : 1;
  ctx.translate(x - (align === 'center' ? natural * scale / 2 : align === 'right' ? natural * scale : 0), y);
  ctx.transform(scale, 0, -slant, 1, 0, 0);
  ctx.fillText(value, 0, 0);
  if (heavy) {
    ctx.strokeStyle = color;
    ctx.lineWidth = heavy;
    ctx.strokeText(value, 0, 0);
  }
  ctx.restore();
}

/** 大号期号：按大写字高和总宽摆进给定的框里。 */
function headline(ctx, value, x, y, width, height) {
  ctx.save();
  ctx.font = `900 200px ${PRINT}`;
  const box = ctx.measureText(value);
  const left = box.actualBoundingBoxLeft;
  const rise = ctx.measureText('0').actualBoundingBoxAscent;
  ctx.translate(x, y + height);
  ctx.scale(width / (left + box.actualBoundingBoxRight), height / rise);
  ctx.fillText(value, left, 0);
  ctx.restore();
}

function polygon(ctx, points) {
  ctx.moveTo(points[0], points[1]);
  for (let at = 2; at < points.length; at += 2) ctx.lineTo(points[at], points[at + 1]);
  ctx.closePath();
}

/** 四道朝向中心的短斜杠，两头削尖。 */
function ticks(ctx, x, y, size) {
  const half = size / 2;
  ctx.save();
  ctx.translate(x + half, y + half);
  for (let arm = 0; arm < 4; arm++) {
    ctx.save();
    ctx.rotate(Math.PI / 4 + arm * Math.PI / 2);
    ctx.beginPath();
    const [near, far, thick] = [half * 0.57, half * 1.3, half * 0.092];
    polygon(ctx, [near, 0, near + thick, -thick, far - thick, -thick, far, 0, far - thick, thick, near + thick, thick]);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/** 斜纹块：45° 斜杠，每隔 pitch 一道，裁在框里。 */
function hatch(ctx, x, y, width, height, pitch, color = INK) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.beginPath();
  for (let at = -height; at < width + pitch; at += pitch) polygon(ctx, [x + at, y + height, x + at + height, y, x + at + height + pitch * 0.56, y, x + at + pitch * 0.56, y + height]);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

// 「明日方舟」标准字：粗笔用多边形，细笔用线段，坐标系宽 890、高 415。
const WORDMARK = [
  [88, 18, 112, 42, 112, 214, 88, 206], [135, 60, 163, 50, 163, 230, 137, 222],
  [183, 44, 205, 64, 205, 182, 191, 237, 150, 297, 145, 295, 169, 252, 183, 202], [245, 87, 273, 78, 273, 272, 238, 312, 210, 284, 217, 282, 230, 290, 245, 270],
  [303, 0, 337, 34, 337, 242, 305, 270], [421, 60, 451, 54, 451, 237, 417, 266, 369, 238, 410, 252, 421, 236],
  [525, 88, 567, 124, 559, 148, 545, 138], [508, 142, 543, 156, 539, 212, 515, 282, 467, 332, 463, 330, 495, 272, 508, 214], [595, 224, 627, 220, 623, 302, 575, 356, 543, 320, 549, 318, 571, 330, 591, 300],
  [697, 22, 737, 50, 711, 74, 700, 72], [659, 44, 693, 76, 693, 167, 677, 237, 645, 270, 643, 266, 659, 222], [763, 100, 795, 94, 795, 262, 755, 306, 717, 274, 723, 272, 747, 284, 763, 260],
  [707, 100, 745, 134, 731, 160, 707, 122], [707, 184, 741, 214, 735, 244, 711, 208],
  [612, 168, 648, 188, 610, 178],
];
const HAIRLINES = [
  [112, 50, 137, 60], [112, 130, 137, 140], [205, 72, 247, 90], [205, 138, 247, 150], [203, 202, 247, 220], [331, 31, 427, 64], [337, 134, 425, 164], [337, 242, 360, 248],
  [463, 130, 645, 188], [543, 200, 583, 224], [690, 70, 765, 102], [648, 148, 765, 182],
];

/** 明日方舟标准字，width 是整体宽度。 */
function wordmark(ctx, x, y, width) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width / 890, width / 890);
  ctx.beginPath();
  WORDMARK.forEach((points) => polygon(ctx, points));
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (const [x1, y1, x2, y2] of HAIRLINES) {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(0, 171);
  ctx.lineTo(163, 228);
  ctx.moveTo(803, 156);
  ctx.lineTo(889, 190);
  ctx.stroke();
  ctx.fillRect(258, 380, 402, 34);
  ctx.restore();
}

/** 朝陇山标志：左边探头的兔耳小人，右边镂空字的黑牌。 */
function choearth(ctx, x, y, width) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width / 870, width / 870);
  ctx.beginPath();
  ctx.moveTo(296, 58);
  ctx.quadraticCurveTo(246, 60, 246, 112);
  ctx.lineTo(246, 284);
  ctx.lineTo(820, 284);
  ctx.quadraticCurveTo(870, 282, 870, 232);
  ctx.lineTo(870, 58);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.lineJoin = 'round';
  // 头、两只耳朵
  ctx.beginPath();
  ctx.arc(162, 170, 90, Math.PI * 0.72, Math.PI * 1.88);
  ctx.stroke();
  for (const [ex, ey, turn] of [[128, 42, 0.95], [40, 114, 0.4]]) {
    ctx.beginPath();
    ctx.ellipse(ex, ey, 54, 22, turn, 0, Math.PI * 2);
    ctx.stroke();
  }
  // 刘海、眼睛、嘴和小手
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (const line of [[92, 142, 118, 170, 126, 126, 148, 184, 164, 122, 196, 158, 208, 126, 232, 162], [112, 196, 134, 206], [178, 198, 200, 190], [146, 222, 158, 228, 170, 220], [122, 258, 112, 284, 148, 284, 156, 262, 176, 284], [208, 220, 244, 212], [204, 246, 244, 250]]) {
    ctx.moveTo(line[0], line[1]);
    for (let at = 2; at < line.length; at += 2) ctx.lineTo(line[at], line[at + 1]);
  }
  ctx.stroke();
  // 镂空：字的位置露出底下的镭射纸
  ctx.globalCompositeOperation = 'destination-out';
  type(ctx, 'CHOEARTH', 294, 238, 186, { font: NARROW, weight: 400, width: 530 });
  ctx.restore();
}

/** 罗德岛塔徽。 */
function tower(ctx, x, y, width) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width / 480, width / 480);
  ctx.translate(-48, -78);
  ctx.beginPath();
  polygon(ctx, [232, 182, 250, 182, 254, 206, 278, 206, 278, 180, 302, 180, 304, 206, 326, 206, 330, 182, 348, 184, 360, 262, 350, 274, 238, 274, 224, 260]);
  polygon(ctx, [246, 280, 334, 280, 354, 404, 386, 408, 408, 444, 176, 444, 196, 410, 230, 404]);
  polygon(ctx, [118, 450, 460, 450, 404, 442, 180, 442]);
  ctx.fill();
  ctx.fillStyle = PAPER;
  ctx.beginPath();
  polygon(ctx, [206, 444, 222, 410, 246, 402, 236, 444]);
  polygon(ctx, [252, 392, 268, 352, 274, 356, 270, 392]);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (const [x1, y1, x2, y2] of [[284, 108, 243, 170], [298, 108, 340, 170], [188, 262, 66, 474], [394, 262, 516, 474], [48, 490, 112, 490], [470, 490, 528, 490]]) {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();
  for (const [dx, dy] of [[291, 86], [84, 475], [494, 475]]) {
    ctx.beginPath();
    ctx.arc(dx, dy, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  type(ctx, 'RHODES ISLAND', 291, 492, 46, { font: 'Georgia, "Times New Roman", serif', weight: 400, align: 'center', width: 340 });
  ctx.restore();
}

/** 「RHODES ISLAND | ARKNIGHTS AUTHORIZATION」两行小字。 */
function lockup(ctx, x, y, height) {
  const size = height * 0.66;
  const line = height * 0.53;
  const bold = { font: NARROW, weight: 400, slant: 0.06, width: height * 1.42, heavy: height * 0.035 };
  type(ctx, 'RHODES', x, y + line * 0.96, size, bold);
  type(ctx, 'ISLAND', x, y + line * 1.93, size, bold);
  ctx.fillRect(x + height * 1.52, y, Math.max(2, height * 0.035), height * 1.03);
  type(ctx, 'ARKNIGHTS', x + height * 1.66, y + line * 0.96, size, { font: NARROW, weight: 400, slant: 0.06 });
  type(ctx, 'AUTHORIZATION', x + height * 1.66, y + line * 1.93, size, { font: NARROW, weight: 400, slant: 0.06 });
}

const two = (number) => String(number).padStart(2, '0');
const codeOf = (pool) => (pool.number ? two(pool.number) : 'MIX');
const titleOf = (pool) => (pool.number ? `#${two(pool.number)}` : 'MIX');

/** 白底黑框的标签：期号 | 通行认证 / 挂饰 | ARKNIGHTS。 */
function plate(ctx, pool, x, y, width) {
  const s = width / 475;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, 475, 131);
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 469, 125);
  ctx.fillStyle = INK;
  ctx.fillRect(126, 3, 4, 125);
  ctx.fillRect(126, 66, 346, 4);
  const code = codeOf(pool);
  type(ctx, code, 65, code.length > 2 ? 82 : 92, code.length > 2 ? 50 : 76, { weight: 900, align: 'center', width: code.length > 2 ? 104 : undefined });
  type(ctx, '通 行 认 证', 141, 51, 40, { font: HAN, weight: 500, width: 212 });
  type(ctx, '/', 364, 52, 46, { weight: 500 });
  type(ctx, '挂 饰', 394, 51, 27, { font: HAN, weight: 500, width: 62 });
  type(ctx, 'ARKNIGHTS', 142, 116, 50, { weight: 800, width: 312 });
  ctx.restore();
}

/** 小字条码：按期号生成的装饰条纹，不对应任何真实商品码。 */
function barcode(ctx, pool, x, y, width, height) {
  let seed = 7919 + pool.number * 104729;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let at = 0; at < width - 6;) {
    const bar = 2 + Math.floor(next() * 3) * 2.4;
    ctx.fillRect(x + at, y, bar, height);
    at += bar + 2.4 + Math.floor(next() * 3) * 2.2;
  }
  type(ctx, `YYZ-PASS-${codeOf(pool)}`, x + width / 2, y + height + 25, 23, { weight: 600, align: 'center', spacing: 5 });
}

// ---------- 单盒 ----------

/** 盒子正面。 */
export function packFront(pool, slot) {
  const { stripe } = coatOf(pool, slot);
  const ctx = surface(PACK.width, PACK.height);
  ticks(ctx, 30, 30, 204);
  headline(ctx, titleOf(pool), pool.number ? 252 : 268, 34, pool.number ? 482 : 462, 200);
  wordmark(ctx, 36, 822, 214);
  choearth(ctx, 280, 816, 240);
  ctx.fillRect(36, 966, 3, 50);
  ctx.fillRect(719, 966, 3, 50);
  lockup(ctx, 101, 966, 48);
  ctx.fillStyle = stripe;
  ctx.fillRect(35, 1037, 688, 52);
  ctx.fillStyle = INK;
  plate(ctx, pool, 35, 1106, 475);
  type(ctx, '© HYPERGRYPH', 384, 1342, 25, { weight: 600, align: 'center' });
  return ctx.canvas;
}

/** 盒子背面：说明小字换成这个游戏自己的信息。 */
export function packRear(pool, slot) {
  const { stripe } = coatOf(pool, slot);
  const ctx = surface(PACK.width, PACK.height);
  // 圆形镭射贴
  const seal = ctx.createLinearGradient(42, 40, 236, 234);
  ['#e9edf1', '#c3ccd8', '#f4f1e2', '#b9c9d6', '#e5dbe8'].forEach((color, index) => seal.addColorStop(index / 4, color));
  ctx.fillStyle = seal;
  ctx.beginPath();
  ctx.arc(138, 136, 97, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  headline(ctx, titleOf(pool), pool.number ? 252 : 268, 34, pool.number ? 482 : 462, 200);
  type(ctx, pool.number ? `全套 ${pool.cards} 款 / 盒中为封闭包装随机 1 款` : `${pool.issues} 期混盒 / 盒中为封闭包装随机 1 款`, 35, 268, 23, { font: PRINT, weight: 700 });
  ctx.fillStyle = stripe;
  ctx.fillRect(35, 286, 697, 60);
  ctx.fillStyle = INK;
  type(ctx, '每盒内含通行证 1 张，开盒后', 35, 374, 20, { weight: 500 });
  type(ctx, '自动收入通行证仓库。', 35, 400, 20, { weight: 500 });
  type(ctx, `${pool.cards} DESIGNS`, 732, 388, 41, { weight: 800, align: 'right' });
  hatch(ctx, 35, 438, 697, 246, 73);
  ctx.fillRect(64, 818, 15, 56);
  type(ctx, pool.number ? `通行认证系列 ${pool.number}.0` : '通行认证系列 混盒', 94, 850, 37, { weight: 700 });
  type(ctx, '缘缘庄通行证 · 同人网页游戏', 94, 875, 17, { weight: 500 });
  [['类别', '网页抽卡游戏道具，非实体商品'], ['价格', '每盒缘元 10 起，缘元仅限游戏内使用'], ['原型', '《明日方舟》盲盒亚克力挂件'], ['说明', '同人作品，非官方商品，不可兑换实物']].forEach(([label, value], index) => {
    const y = 922 + index * 41;
    type(ctx, label, 64, y, 22, { weight: 700, spacing: 40 });
    type(ctx, value, 200, y, 22, { weight: 400 });
  });
  type(ctx, '© HYPERGRYPH', 64, 1148, 25, { weight: 700 });
  ctx.fillStyle = PAPER;
  ctx.fillRect(35, 1178, 697, 200);
  ctx.fillStyle = INK;
  barcode(ctx, pool, 66, 1206, 440, 126);
  tower(ctx, 540, 1190, 172);
  return ctx.canvas;
}

/** 盒子侧面：罗德岛字样、本期干员名单和与正面对齐的横条。 */
export function packSide(pool, slot) {
  const { stripe } = coatOf(pool, slot);
  const ctx = surface(PACK.depth, PACK.height);
  ticks(ctx, 34, 40, 148);
  type(ctx, 'RHODES', 108, 300, 84, { font: NARROW, weight: 400, align: 'center', width: 150 });
  type(ctx, 'ISLAND', 108, 372, 84, { font: NARROW, weight: 400, align: 'center', width: 150 });
  const names = pool.operators.length ? pool.operators.map((operator) => operator.name) : ['ALL SERIES', `01 — ${two(pool.issues)}`];
  names.forEach((name, index) => type(ctx, name, 32, 720 + index * 32 - names.length * 8, 24, { weight: 700, width: name.length > 7 ? 156 : undefined }));
  ctx.fillStyle = stripe;
  ctx.fillRect(28, 1037, 160, 52);
  ctx.fillStyle = INK;
  ticks(ctx, 34, 1178, 148);
  return ctx.canvas;
}

/** 易撕条的一侧齿刀线：平直一段，再斜进撕条里一小段。x 为 0–1，返回 0–1 的伸入量。 */
export function toothAt(x, teeth) {
  const phase = (x * teeth) % 1;
  return phase < 0.72 ? 0 : (phase - 0.72) / 0.28;
}

/** 刀线的痕迹：纸被切开处露出一道亮边和一道暗缝，断口之间留连接点。 */
function scoreLine(ctx, width, y, reach, teeth) {
  for (const [color, shift, thick] of [['#0006', 1.6, 2.4], ['#ffffffd9', 0, 2.2]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = thick;
    ctx.beginPath();
    for (let tooth = 0; tooth < teeth; tooth++) {
      const start = (tooth / teeth) * width;
      const pitch = width / teeth;
      ctx.moveTo(start + pitch * 0.07, y + shift);
      ctx.lineTo(start + pitch * 0.72, y + shift);
      ctx.lineTo(start + pitch, y + reach + shift);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = INK;
}

/** 单盒盒顶，画布上边是后侧、下边是前侧。 */
export function packTop(pool, slot) {
  const { stripe } = coatOf(pool, slot);
  const { width, depth } = PACK;
  const ctx = surface(width, depth);
  ctx.save();
  // 后半片的字在实物上朝背面，正着看是倒的。
  ctx.translate(width, depth * TEAR.pack[0]);
  ctx.rotate(Math.PI);
  lockup(ctx, 70, 26, 38);
  ctx.restore();
  const [back, front] = TEAR.pack.map((at) => at * depth);
  type(ctx, `${pool.cards} DESIGNS`, 34, front + 36, 21, { weight: 800 });
  headline(ctx, titleOf(pool), pool.number ? 622 : 640, front + 10, pool.number ? 112 : 94, 32);
  ctx.fillStyle = stripe;
  ctx.fillRect(34, front + 52, 700, 12);
  ctx.fillStyle = INK;
  scoreLine(ctx, width, back, 9, 11);
  scoreLine(ctx, width, front, -9, 11);
  return ctx.canvas;
}

/** 撕开后露出来的内层糊口：没有印刷，只有几排短刀点。 */
export function innerFlap() {
  const ctx = surface(PACK.width, 100);
  ctx.strokeStyle = '#ffffffb8';
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 8]);
  for (let at = 1; at < 7; at++) {
    ctx.beginPath();
    ctx.moveTo((at / 7) * PACK.width + 8, 12);
    ctx.lineTo((at / 7) * PACK.width - 6, 92);
    ctx.stroke();
  }
  return ctx.canvas;
}

// ---------- 整盒 ----------

/** 整盒盒盖，照实物俯拍图：斜纹、四道短杠、易撕条、横条和标签。 */
export function caseTop(pool, slot) {
  const { stripe } = coatOf(pool, slot);
  const { width, depth } = CASE;
  const ctx = surface(width, depth);
  hatch(ctx, 48, 28, 372, 104, 43);
  ticks(ctx, 776, 14, 250);
  const [back, front] = TEAR.case.map((at) => at * depth);
  scoreLine(ctx, width, back, 13, 13);
  scoreLine(ctx, width, front, -13, 13);
  ctx.fillRect(32, front + 34, 4, 76);
  ctx.fillRect(1044, front + 34, 4, 76);
  lockup(ctx, 106, front + 36, 72);
  ctx.fillStyle = stripe;
  ctx.fillRect(24, 512, 1032, 62);
  ctx.fillStyle = INK;
  wordmark(ctx, 40, 606, 178);
  choearth(ctx, 246, 598, 202);
  plate(ctx, pool, 486, 592, 566);
  return ctx.canvas;
}

/** 整盒正面。 */
export function caseFront(pool, slot) {
  const { stripe } = coatOf(pool, slot);
  const { width, height } = CASE;
  const ctx = surface(width, height);
  hatch(ctx, 660, 70, 356, 122, 49);
  wordmark(ctx, 56, 246, 170);
  choearth(ctx, 250, 240, 196);
  type(ctx, 'ARKNIGHTS AUTHORIZATION', 1016, 262, 46, { font: NARROW, weight: 400, align: 'right', spacing: 2 });
  ctx.fillRect(676, 276, 340, 58);
  type(ctx, '明日方舟 | 通行认证系列', 692, 320, 36, { weight: 600, color: PAPER, width: 308 });
  type(ctx, 'RHODES ISLAND', 850, 378, 36, { font: NARROW, weight: 400, align: 'right' });
  ctx.fillRect(864, 346, 152, 38);
  type(ctx, '亚克力挂饰', 875, 375, 26, { font: HAN, weight: 500, color: PAPER, width: 130 });
  headline(ctx, titleOf(pool), pool.number ? 632 : 660, 424, pool.number ? 384 : 356, 168);
  ctx.fillStyle = stripe;
  ctx.fillRect(56, 632, 960, 46);
  ctx.fillStyle = INK;
  type(ctx, '© HYPERGRYPH', 1016, 738, 27, { weight: 600, align: 'right' });
  return ctx.canvas;
}

/** 整盒侧面：一整块横条色的斜纹。 */
export function caseSide(pool, slot) {
  const ctx = surface(CASE.depth, CASE.height);
  hatch(ctx, 60, 120, CASE.depth - 120, CASE.height - 240, 112, coatOf(pool, slot).stripe);
  return ctx.canvas;
}

/** 掀开盒盖看到的一排排小盒盒顶。 */
export function caseInside(pool, slot) {
  const { width, depth } = CASE;
  const ctx = surface(width, depth, '#24262b');
  const count = 7;
  const step = (depth - 24) / count;
  for (let column = 0; column < 2; column++) {
    for (let row = 0; row < count; row++) {
      const mixed = pool.number ? slot : column * count + row + 1;
      const tile = foilFlat(packTop(pool, mixed), coatOf(pool, mixed).base, (row * 0.13 + column * 0.31) % 1);
      ctx.drawImage(tile, 14 + column * (width / 2 - 4), 12 + row * step, width / 2 - 24, step - 7);
    }
  }
  return ctx.canvas;
}

// ---------- 平面镭射（不经过 WebGL 的地方用） ----------

const RAINBOW = ['#ff4b2e', '#ff9a24', '#f7ee5a', '#58e08c', '#3ccbe8', '#5a6bff', '#a94df0'];

/** 给印刷画布垫上镭射纸底，返回不透明的画布。glow 是反光中心的横向位置（0–1）。 */
export function foilFlat(art, base, glow = 0.7) {
  const { width, height } = art;
  const ctx = surface(width, height, base);
  const shade = ctx.createLinearGradient(0, 0, width * 0.5, height);
  shade.addColorStop(0, '#ffffff30');
  shade.addColorStop(0.5, '#ffffff00');
  shade.addColorStop(1, '#0000004d');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);
  // 反光只占一小片：横向依次过七色，四周淡出，露出纸本来的颜色。
  const sheen = surface(128, 128);
  const band = sheen.createLinearGradient(8, 0, 120, 0);
  RAINBOW.forEach((color, index) => band.addColorStop(index / 6, color));
  sheen.fillStyle = band;
  sheen.fillRect(0, 0, 128, 128);
  sheen.globalCompositeOperation = 'destination-in';
  const fade = sheen.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, '#000');
  fade.addColorStop(0.45, '#000000b0');
  fade.addColorStop(1, '#0000');
  sheen.fillStyle = fade;
  sheen.fillRect(0, 0, 128, 128);
  ctx.save();
  ctx.imageSmoothingQuality = 'high';
  ctx.translate(width * (0.15 + glow * 0.8), height * (0.3 + glow * 0.3));
  ctx.rotate(-0.35);
  const reach = Math.min(width, height);
  ctx.globalCompositeOperation = 'hard-light';
  ctx.globalAlpha = 0.85;
  ctx.drawImage(sheen.canvas, -reach * 0.62, -reach * 0.95, reach * 1.24, reach * 1.9);
  ctx.restore();
  ctx.drawImage(art, 0, 0);
  return ctx.canvas;
}

const urlOf = (canvas, width, height) => {
  const ctx = surface(width, height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(canvas, 0, 0, width, height);
  // 不透明的图用 jpeg，编码比 webp 快好几倍，手机上差别明显。
  return `url("${ctx.canvas.toDataURL('image/jpeg', 0.9)}")`;
};

/** 盒墙用的小盒面，八种反光各一张。 */
export function wallPackUrls(pool, width) {
  return MIX.map((_, index) => {
    const slot = index + 1;
    return urlOf(foilFlat(packFront(pool, slot), coatOf(pool, slot).base, (index * 0.37) % 1), width, Math.round(width * PACK.height / PACK.width));
  });
}

/** 一张平面盒面，抽卡页在 3D 画面就绪前先垫着。 */
export const packUrl = (pool, width) => urlOf(foilFlat(packFront(pool, 1), coatOf(pool, 1).base), width, Math.round(width * PACK.height / PACK.width));

// ---------- 通行证 ----------

/** 黑色挂带：平纹织带，中间一块斜纹，旁边竖排 RHODES ISLAND。 */
export function strapArt() {
  const ctx = surface(400, 1000, '#17181a');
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
}

/** 缝在挂带侧面的米白布标。 */
export function labelArt() {
  const ctx = surface(640, 180, '#e6e2d6');
  ctx.fillStyle = '#8d846e1f';
  for (let y = 0; y < 180; y += 5) ctx.fillRect(0, y, 640, 2);
  ctx.fillStyle = INK;
  tower(ctx, 26, 18, 136);
  type(ctx, '明日方舟 | 通行认证系列', 190, 70, 36, { weight: 600, width: 412 });
  type(ctx, 'ARKNIGHTS AUTHORIZATION', 190, 112, 30, { weight: 700, width: 412 });
  type(ctx, 'HTTPS://AK.HYPERGRYPH.COM', 190, 148, 24, { weight: 600, width: 412 });
  return ctx.canvas;
}

/** 卡背：品质色的纯色底，叠罗德岛塔徽、斜纹和卡名。card: { name, sub }。 */
export function passRear(card, color) {
  const ctx = surface(700, 1400, '#e9eaec');
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.88;
  ctx.fillRect(96, 0, 604, 1400);
  ctx.globalAlpha = 1;
  hatch(ctx, 96, 1010, 604, 160, 62, '#ffffff66');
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

/** 卡面图左下角印的是样卡编号，换成这一张自己的钢印号。所有卡面的版式一致，底色取自号码上方的空白。 */
function stampSerial(ctx, serial, dark) {
  ctx.drawImage(ctx.canvas, 28, 1282, 76, 28, 28, 1338, 76, 28);
  type(ctx, String(serial).padStart(4, '0'), 32.5, 1361, 26.5, { font: NARROW, weight: 400, color: dark ? '#222436' : '#f4efe2', width: 59, spacing: 3 });
}

async function readImage(url) {
  if (!url) return null;
  const image = new Image();
  image.src = url;
  return image.decode().then(() => image, () => null);
}

/** 在后台线程解码图片，大图不会卡住动画；读不到时返回 null。 */
const readBitmap = (url) => fetch(url).then((reply) => (reply.ok ? reply.blob() : Promise.reject())).then((blob) => createImageBitmap(blob)).catch(() => null);

/** 卡面上画面渐渐换成文字栏的那一段，从哪一行到哪一行（卡面高 1400）：深色文字栏是 76%–80%，棱彩版的白色文字栏更长。pass-model.js 的着色器里是同一组数。 */
const BAR_DARK = [1064, 1120];
const BAR_LIGHT = [988, 1096];
/** 卡面画布 → 垫倒影之前的文字栏（从 to 那一行起），passLayers 从它上面把字拆出来。 */
const BARS = new WeakMap();

/** 把图片或画布铺满到卡面大小的画布。 */
function spread(image) {
  const ctx = surface(700, 1400);
  const wide = image.naturalWidth || image.width;
  const tall = image.naturalHeight || image.height;
  const scale = Math.max(700 / wide, 1400 / tall);
  const width = wide * scale;
  const height = tall * scale;
  ctx.drawImage(image, (700 - width) / 2, (1400 - height) / 2, width, height);
  return ctx;
}

/** 光栅卡倾斜时露出的另一张卡面；没有就返回 null。 */
export const passPair = async ({ pair }) => {
  const image = await readImage(pair);
  return image && spread(image).canvas;
};

/** 卡面顶上一行小字和左侧竖字所在的两条，竖的那条转成横的放在下面。着色器拿它和没印字的立绘比，把字描出来。 */
function typeStrips(face) {
  const strips = surface(700, 56);
  strips.drawImage(face, 0, 26, 700, 28, 0, 0, 700, 28);
  strips.setTransform(0, 1, 1, 0, 0, 28);
  strips.drawImage(face, 17, 300, 28, 280, 0, 0, 28, 280);
  return strips.canvas;
}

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

/** 把一条文字栏上的字抹掉：深色文字栏上的字是亮的，每一点取周围最暗的颜色；棱彩版（open）反过来。bar 是只有文字栏那么高的画布。 */
function rubbed(bar, open) {
  const plain = surface(bar.width, bar.height);
  plain.drawImage(bar, 0, 0);
  plain.globalCompositeOperation = open ? 'lighten' : 'darken';
  for (const reach of [7, 14]) {
    for (let turn = 0; turn < 8; turn += 1) plain.drawImage(bar, Math.round(reach * Math.cos(turn * Math.PI / 4)), Math.round(reach * Math.sin(turn * Math.PI / 4)));
  }
  plain.globalCompositeOperation = 'source-over';
  return plain;
}

/**
 * 把文字栏拆成底和字。在垫倒影之前的文字栏上找（BARS），那时候底是平的，字才分得干净：先把字抹掉（rubbed），再和原来的比，差出来的就是字。
 * 返回 plain（抹掉字的底）和 words（字，只有文字栏那么高）。
 */
function splitBar(face, open) {
  const to = (open ? BAR_LIGHT : BAR_DARK)[1];
  const tall = 1400 - to;
  const bare = BARS.get(face);
  const bar = surface(700, tall);
  bar.drawImage(bare || face, 0, bare ? 0 : to, 700, tall, 0, 0, 700, tall);
  const plain = rubbed(bar.canvas, open);
  // 浓淡取刚好够的那么多，盖回原来的底上和卡面一模一样。
  const printed = bar.getImageData(0, 0, 700, tall);
  const ink = printed.data;
  const under = plain.getImageData(0, 0, 700, tall).data;
  for (let i = 0; i < ink.length; i += 4) {
    let most = 0;
    let share = 0;
    for (let c = 0; c < 3; c += 1) {
      const gap = open ? under[i + c] - ink[i + c] : ink[i + c] - under[i + c];
      most = Math.max(most, gap);
      share = Math.max(share, gap / Math.max(1, open ? under[i + c] : 255 - under[i + c]));
    }
    share = Math.min(1, share);
    if (share > 0) for (let c = 0; c < 3; c += 1) ink[i + c] = under[i + c] + (ink[i + c] - under[i + c]) / share;
    ink[i + 3] = 255 * share * Math.min(1, Math.max(0, (most - 8) / 12)); // 差得很少的是底上的噪点，不算字
  }
  const words = surface(700, tall);
  words.putImageData(printed, 0, 0);
  // 贴着卡边的一圈是边框，不算字：字会错开，边框不动。
  words.globalCompositeOperation = 'destination-in';
  words.fillRect(18, 0, 664, 1382 - to);
  // 最上面十几行没有字，只有画面变暗剩下的一点渐变，会被当成字留下一道浅色的横带：从上沿起渐渐才算。
  words.fillStyle = riseOf(words);
  words.fillRect(0, 0, 700, tall);
  return { plain: plain.canvas, words: words.canvas };
}

/** 重新排的字从卡面的哪一行开始（卡面高 1400）。 */
const WORDS_TOP = 1080;

/**
 * 文字栏上的字重新排一遍：比印在卡面上的大一圈，画在两倍大的画布上，放大了看也清楚。返回的画布对应卡面从 WORDS_TOP 到卡底的一截，其余透明。
 * printed 是 splitBar 从卡面上拆出来的字（从 to 那一行起），只用来取各处字的颜色和条码的粗细；text 是 { title, elite, serial, accent }：
 * 干员的英文名、精英几阶段、钢印号（没有就不印）、小字的颜色（不给就照卡面上的；红色大隐藏原来是红字，压在红底上看不清，另给浅金色）。名字太长时缩到放得下。
 */
function typeset(printed, to, text, open) {
  const old = printed.getContext('2d').getImageData(0, 0, 700, printed.height).data;
  // 卡面上一块地方的字是什么颜色：只算够实的点。
  const hue = (left, top, right, bottom, fallback) => {
    const sum = [0, 0, 0, 0];
    for (let y = Math.max(0, top - to); y < Math.min(printed.height, bottom - to); y += 1) {
      for (let x = left; x < right; x += 1) {
        const i = (y * 700 + x) * 4;
        if (old[i + 3] < 150) continue;
        for (let c = 0; c < 3; c += 1) sum[c] += old[i + c];
        sum[3] += 1;
      }
    }
    return sum[3] > 12 ? `rgb(${sum.slice(0, 3).map((part) => Math.round(part / sum[3])).join(',')})` : fallback;
  };
  const ink = hue(28, 1172, 672, 1230, open ? '#1e202a' : '#f4efe2');
  const accent = text.accent || hue(28, 1236, 300, 1254, open ? '#5c6476' : '#d8b25c');
  const numeral = hue(28, 1340, 100, 1368, ink);
  const ctx = surface(1400, (1400 - WORDS_TOP) * 2);
  ctx.scale(2, 2);
  ctx.translate(0, -WORDS_TOP);
  const stage = text.elite === 1 ? '精英一阶段' : '精英二阶段';
  type(ctx, stage, 32, 1128, 20, { weight: 700, color: accent, spacing: 2 });
  ctx.font = `700 20px ${PRINT}`;
  ctx.letterSpacing = '2px';
  const box = 32 + ctx.measureText(stage).width + 12;
  ctx.letterSpacing = '0px';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(box, 1106, 46, 28, 5);
  ctx.stroke();
  type(ctx, `E${text.elite === 1 ? 1 : 2}`, box + 23, 1127, 18, { weight: 700, color: accent, align: 'center', spacing: 1.5 });
  const name = String(text.title || '').toUpperCase();
  ctx.font = `900 74px ${PRINT}`;
  type(ctx, name, 32, 1212, Math.min(74, (74 * 636) / Math.max(1, ctx.measureText(name).width)), { weight: 900, color: ink });
  type(ctx, 'RHODES ISLAND', 32, 1244, 17, { weight: 700, color: accent, spacing: 3.4 });
  type(ctx, 'NO.', 32, 1304, 13, { weight: 700, color: accent, spacing: 1.5 });
  // 条码固定从 154 开始：钢印号比条码厚，着色器按这里分开。
  const left = text.serial == null ? 32 : 154;
  if (text.serial != null) type(ctx, String(text.serial).padStart(4, '0'), 32, 1355, 38, { font: NARROW, weight: 400, color: numeral, spacing: 3, heavy: 1.2 });
  // 条码照着卡面上原来的粗细重画：一列比左右几列里最实的一半还实，就算在一条里；整条画成实心的，边才利落，越往右越淡也照原样。
  const column = (x) => {
    let sum = 0;
    for (let y = 1346 - to; y < 1366 - to; y += 1) sum += old[(y * 700 + x) * 4 + 3];
    return sum / (20 * 255);
  };
  let first = 100;
  while (first < 682 && column(first) < 0.12) first += 1;
  let last = 681;
  while (last > first && column(last) < 0.05) last -= 1;
  if (last - first > 60) {
    const pace = (664 - left) / (last - first + 1);
    ctx.fillStyle = hue(first, 1346, last, 1366, numeral);
    const solid = [];
    for (let x = first; x <= last; x += 1) solid.push(column(x));
    let from = -1;
    for (let n = 0; n <= solid.length; n += 1) {
      const peak = Math.max(...solid.slice(Math.max(0, n - 5), n + 6), 0.01);
      const on = n < solid.length && solid[n] > peak * 0.5;
      if (on && from < 0) from = n;
      if (!on && from >= 0) {
        ctx.globalAlpha = Math.min(1, Math.max(...solid.slice(from, n)) * 1.15);
        ctx.fillRect(left + from * pace, 1324, Math.max(0.8, (n - from) * pace - 0.4), 31);
        from = -1;
      }
    }
    ctx.globalAlpha = 1;
  }
  type(ctx, '非卖品 · FAN PASS', 32, 1375, 12, { weight: 600, color: text.accent || hue(28, 1371, 170, 1383, accent), spacing: 1.2 });
  return ctx.canvas;
}

/** 文字栏最上面十几行从透明到不透明的渐变，拆字和抹字都从这里渐渐开始。 */
function riseOf(ctx) {
  const rise = ctx.createLinearGradient(0, 4, 0, 18);
  rise.addColorStop(0, 'rgba(0,0,0,0)');
  rise.addColorStop(1, '#000');
  return rise;
}

/** 卡面上从文字栏上面一段起往下渐渐擦掉（那里是渐渐变黑的画面和文字栏的黑底），留给铺到卡底的画面。 */
function wipeBar(ctx) {
  const from = BAR_DARK[0];
  const fade = ctx.createLinearGradient(0, from - 90, 0, from - 10);
  fade.addColorStop(0, 'rgba(0,0,0,0)');
  fade.addColorStop(1, '#000');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = fade;
  ctx.fillRect(0, from - 90, 700, 1490 - from);
  ctx.globalCompositeOperation = 'source-over';
}

/** 深色卡面的底：挖掉人物和文字栏那块黑底，从越来越小的缩略图里取周围画面的颜色垫在洞下面。figure 是铺满卡面的立绘。 */
function backOf(face, figure) {
  const back = surface(700, 1400);
  back.drawImage(face, 0, 0);
  back.globalCompositeOperation = 'destination-out';
  back.drawImage(figure, 0, 0);
  wipeBar(back);
  const steps = [back.canvas];
  for (let size = 350; size >= 5; size = Math.floor(size / 2)) {
    const small = surface(size, size * 2);
    small.drawImage(steps[steps.length - 1], 0, 0, size, size * 2);
    steps.push(small.canvas);
  }
  back.globalCompositeOperation = 'destination-over';
  for (const small of steps.slice(1)) for (let n = 0; n < 2; n += 1) back.drawImage(small, 0, 0, 700, 1400);
  back.globalCompositeOperation = 'source-over';
  return back;
}

/** 卡面最外面一圈边框，rest 是另外要留下的地方（品质标）。 */
function frameOf(face, ...rest) {
  const cover = surface(700, 1400);
  cover.beginPath();
  cover.rect(0, 0, 700, 1400);
  cover.roundRect(17, 17, 666, 1366, 9);
  for (const box of rest) cover.roundRect(...box, 9);
  cover.clip('evenodd');
  cover.drawImage(face, 0, 0);
  return cover.canvas;
}

/**
 * 把卡面拆成可以错开的几层：figure 是没印字的立绘（透明处露出底），back 是补好洞的底，
 * cover 是盖在最前面不动的边框和品质标，words 是文字栏上的字（卡面从 WORDS_TOP 到卡底的一截，两倍大），strips 用来描出画面上的小字，relief 是深度图（越亮越靠前，media/card-depth/）。
 * 深色的卡不切画面，没有单独一块文字栏，下面也不压暗：立绘本来就画到卡底，画面和人物的腿一直铺下去；所以 back 在文字栏的位置不要卡面上那块黑底，
 * 用上面画面的颜色接着铺。立绘没画到卡底的（精一是从成品卡面抠的），下面就只有这层底色。字是最上面的一层，由着色器做成有厚度的样子。
 * 棱彩版下面是白纸，画面到文字栏渐渐淡掉。
 * 立绘读不到或不是 1:2 的，figure 用整张卡面（文字栏上的字抹掉）；raised 为假（普通卡）时不读深度图，整幅在同一层。
 * words 不是卡面上原来的字，是按 text（{ title, elite, serial }）重新排的（typeset），大一圈。
 */
export async function passLayers(face, cutout, raised, open = false, text = {}) {
  const [image, relief] = await Promise.all(cutout ? [readBitmap(cutout), raised ? readBitmap(cutout.replace('/card-art/', '/card-depth/')) : null] : []);
  const usable = image && Math.abs(image.width / image.height - 0.5) <= 0.01;
  const figure = spread(usable ? image : face);
  image?.close();
  const to = (open ? BAR_LIGHT : BAR_DARK)[1];
  const { plain, words: printed } = splitBar(face, open);
  const words = typeset(printed, to, text, open);
  if (!usable) figure.drawImage(plain, 0, to);
  // 棱彩版的底就是白纸，不用补。
  const back = open ? null : backOf(face, figure.canvas);
  const depth = surface(196, 392);
  depth.fillStyle = '#ccc';
  depth.fillRect(0, 0, 196, 392);
  if (relief) depth.drawImage(relief, 0, 0, 196, 392);
  relief?.close();
  return { figure: figure.canvas, back: back?.canvas, cover: frameOf(face, [574, 71, 93, 46]), words, strips: typeStrips(face), relief: depth.canvas };
}

/**
 * 不分层的深色卡面：字单独一层（按 text 重新排的，见 typeset；由着色器做成有厚度的样子，放在最上面），返回 { front, words }，front 是没有字的卡面。
 * 给了画到卡底的立绘 cutout 就不切画面：铺到卡底，上面大半张还是卡面本身，最后盖回边框，和分了层的卡正着看是一个样子；
 * 没给、读不到或不是 1:2 的，文字栏留着，只把上面的字抹掉（直接改 face）。卡面不是主图（BARS 里没有）时原样返回，words 为 null。
 */
export async function passWhole(face, cutout, text = {}) {
  if (!BARS.has(face)) return { front: face, words: null };
  const to = BAR_DARK[1];
  const { words: printed } = splitBar(face, false);
  const words = typeset(printed, to, text, false);
  const image = cutout ? await readBitmap(cutout) : null;
  if (!image || Math.abs(image.width / image.height - 0.5) > 0.01) {
    image?.close();
    const bar = surface(700, 1400 - to);
    bar.drawImage(face, 0, to, 700, 1400 - to, 0, 0, 700, 1400 - to);
    // 只换掉字和它周围几个像素：抹过的底比原来略暗，整块换上去会看出一个方框。
    const near = surface(700, 1400 - to);
    for (let turn = 0; turn < 8; turn += 1) for (const reach of [3, 6]) near.drawImage(printed, Math.round(reach * Math.cos(turn * Math.PI / 4)), Math.round(reach * Math.sin(turn * Math.PI / 4)));
    const clean = rubbed(bar.canvas, false);
    clean.globalCompositeOperation = 'destination-in';
    clean.drawImage(near.canvas, 0, 0);
    face.getContext('2d').drawImage(clean.canvas, 0, to);
    return { front: face, words };
  }
  const figure = spread(image);
  image.close();
  const whole = backOf(face, figure.canvas);
  whole.drawImage(figure.canvas, 0, 0);
  const top = surface(700, 1400);
  top.drawImage(face, 0, 0);
  wipeBar(top);
  whole.drawImage(top.canvas, 0, 0);
  whole.drawImage(frameOf(face), 0, 0);
  return { front: whole.canvas, words };
}

/** 没有 3D 的平面版：把字（typeset 画的，比卡面清楚一倍）连同一道影子直接印在卡面 front 上。 */
export function stampWords(front, words) {
  const ctx = front.getContext('2d');
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.7)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;
  ctx.drawImage(words, 0, 1400 - words.height / 2, 700, words.height / 2);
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

/** 金色光芒画成一张静态图再旋转，比实时渐变加遮罩省得多。 */
let rays;
export function raysUrl() {
  if (rays) return rays;
  const size = 512;
  const half = size / 2;
  const ctx = surface(size, size);
  ctx.translate(half, half);
  for (let n = 0; n < 22; n++) {
    const wide = n % 2 ? 0.035 : 0.075;
    const reach = half * (n % 2 ? 0.98 : 0.8 + (n % 4) * 0.06);
    const tone = n % 2 ? '255,244,190' : '255,205,84';
    const shade = ctx.createRadialGradient(0, 0, half * 0.06, 0, 0, reach);
    shade.addColorStop(0, `rgba(${tone},.95)`);
    shade.addColorStop(0.45, `rgba(${tone},.5)`);
    shade.addColorStop(1, `rgba(${tone},0)`);
    ctx.fillStyle = shade;
    const angle = (n / 22) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle - wide) * reach, Math.sin(angle - wide) * reach);
    ctx.lineTo(Math.cos(angle + wide) * reach, Math.sin(angle + wide) * reach);
    ctx.fill();
  }
  rays = `url("${ctx.canvas.toDataURL('image/png')}")`;
  return rays;
}
