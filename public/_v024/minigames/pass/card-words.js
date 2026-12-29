// 卡面上的字：文字栏上的从成品卡面上拆出来，连同卡顶和左侧的小字用字体重新排一遍，交给着色器做成有厚度的立体字。
import { NARROW, PRINT, surface, type } from './box-art.js?v=20261230-86';
import { PATCH } from './card-badge.js?v=20261230-86';
import { BAR_DARK, BAR_LIGHT } from './card-face.js?v=20261230-86';

/** 把一条文字栏上的字抹掉：深色文字栏上的字是亮的，每一点取周围最暗的颜色；棱彩版（open）反过来。bar 是只有文字栏那么高的画布。 */
export function rubbed(bar, open) {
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
 * 把文字栏拆成底和字：先把字抹掉（rubbed），再和原来的比，差出来的就是字。
 * 返回 plain（抹掉字的底）和 words（字，只有文字栏那么高）。
 */
export function splitBar(face, open) {
  const to = (open ? BAR_LIGHT : BAR_DARK)[1];
  const tall = 1400 - to;
  const bar = surface(700, tall);
  bar.drawImage(face, 0, to, 700, tall, 0, 0, 700, tall);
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
  // 最上面十几行没有字，只有画面变暗剩下的一点渐变，会被当成字：从上沿起渐渐才算。
  words.fillStyle = riseOf(words);
  words.fillRect(0, 0, 700, tall);
  return { plain: plain.canvas, words: words.canvas };
}

/**
 * 重新排的字分成几组，在画布上各占一块，四周都留着空，着色器给每组不同的厚度，互不影响。
 * spot 是这一组在卡面上的地方 [左, 上, 宽, 高]（卡面 700×1400，连同侧壁和影子），at 是它画在画布上的位置 [左, 上]，都按卡面像素算，画布是 FINE 倍大。
 * 前四组在卡底；crest 和 issue 是卡顶左右两行小字，spine 是左侧的竖字。
 */
export const GROUPS = {
  small: { spot: [0, 1080, 300, 320], at: [0, 0] },
  serial: { spot: [0, 1296, 190, 100], at: [400, 110] },
  name: { spot: [0, 1130, 700, 140], at: [0, 320] },
  bars: { spot: [0, 1288, 700, 104], at: [0, 460] },
  crest: { spot: [18, 22, 190, 40], at: [305, 0] },
  issue: { spot: [510, 22, 180, 40], at: [510, 0] },
  spine: { spot: [4, 300, 56, 270], at: [622, 45] },
};
/** 画布有多高，按卡面像素算，宽和卡面一样。 */
export const SHEET_HIGH = 564;
/** 画布是卡面坐标的几倍。凑到最近时手机上一个单位有三个多像素，低于三倍字就发虚。 */
export const FINE = 3;

/**
 * 卡面上的字重新排一遍：文字栏上的比印在卡面上的大一圈，卡顶和左侧的小字照原来的大小和位置；画在 FINE 倍大的画布上，放大了看也清楚。
 * 返回的画布按 GROUPS 分成几块，其余透明。
 * printed 是 splitBar 从卡面上拆出来的字（从 to 那一行起），用来取条码的粗细和各处字的颜色；棱彩版（open）印的是深色字，压在画面上看不清，一律换成白的。text 是 { title, elite, issue, serial, accent }：
 * 干员的英文名、精英几阶段、第几期、钢印号（没有就不印）、小字的颜色（不给就照卡面上的；红色大隐藏原来是红字，压在红底上看不清，另给浅金色）。名字太长时缩到放得下。
 */
export function typeset(printed, to, text, open) {
  const old = printed.getContext('2d').getImageData(0, 0, 700, printed.height).data;
  // 卡面上一块地方的字是什么颜色：只算够实的点。
  const hue = (left, top, right, bottom, fallback) => {
    if (open) return fallback;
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
  const ink = hue(28, 1172, 672, 1230, open ? '#fff' : '#f4efe2');
  const accent = text.accent || hue(28, 1236, 300, 1254, open ? '#fff' : '#d8b25c');
  const numeral = hue(28, 1340, 100, 1368, ink);
  const ctx = surface(700 * FINE, SHEET_HIGH * FINE);
  // 换到某一组字的那一块上画，坐标照样按卡面写。
  const onto = ({ spot, at }) => ctx.setTransform(FINE, 0, 0, FINE, (at[0] - spot[0]) * FINE, (at[1] - spot[1]) * FINE);
  // 一行小字拉开字距，正好从 x 排到 x + wide。
  const spaced = (value, x, y, size, wide, color) => {
    ctx.letterSpacing = '0px';
    ctx.font = `700 ${size}px ${PRINT}`;
    type(ctx, value, x, y, size, { weight: 700, color, spacing: (wide - ctx.measureText(value).width) / (value.length - 1) });
  };
  onto(GROUPS.crest);
  spaced('RHODES ISLAND', 34, 47, 13.6, 118, open ? '#fff' : '#f6eed8');
  onto(GROUPS.issue);
  spaced(`PASS ARCHIVE / ${text.issue || '00'}`, 529, 47, 13.6, 133, open ? '#fff' : text.accent || '#f4cb52');
  onto(GROUPS.spine);
  ctx.translate(40, 556);
  ctx.rotate(-Math.PI / 2);
  spaced('RHODES ISLAND', 0, 0, 24.5, 241, open ? 'rgba(255,255,255,.72)' : 'rgba(248,245,234,.5)');
  onto(GROUPS.small);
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
  type(ctx, 'RHODES ISLAND', 32, 1244, 17, { weight: 700, color: accent, spacing: 3.4 });
  type(ctx, 'NO.', 32, 1300, 13, { weight: 700, color: accent, spacing: 1.5 });
  type(ctx, '非卖品 · FAN PASS', 32, 1377, 12, { weight: 600, color: text.accent || hue(28, 1371, 170, 1383, accent), spacing: 1.2 });
  onto(GROUPS.name);
  const name = String(text.title || '').toUpperCase();
  ctx.font = `900 74px ${PRINT}`;
  type(ctx, name, 32, 1212, Math.min(74, (74 * 636) / Math.max(1, ctx.measureText(name).width)), { weight: 900, color: ink });
  onto(GROUPS.serial);
  const left = text.serial == null ? 32 : 154;
  if (text.serial != null) type(ctx, String(text.serial).padStart(4, '0'), 32, 1351, 38, { font: NARROW, weight: 400, color: numeral, spacing: 3, heavy: 1.2 });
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
    onto(GROUPS.bars);
    const pace = (664 - left) / (last - first + 1);
    ctx.fillStyle = ink;
    const solid = [];
    for (let x = first; x <= last; x += 1) solid.push(column(x));
    let from = -1;
    for (let n = 0; n <= solid.length; n += 1) {
      const peak = Math.max(...solid.slice(Math.max(0, n - 5), n + 6), 0.01);
      const on = n < solid.length && solid[n] > peak * 0.5;
      if (on && from < 0) from = n;
      if (!on && from >= 0) {
        ctx.globalAlpha = Math.min(1, Math.max(...solid.slice(from, n)) * 1.15);
        ctx.fillRect(left + from * pace, 1320, Math.max(0.8, (n - from) * pace - 0.4), 31);
        from = -1;
      }
    }
    ctx.globalAlpha = 1;
  }
  return ctx.canvas;
}

/** 文字栏最上面十几行从透明到不透明的渐变，拆字和抹字都从这里渐渐开始。 */
function riseOf(ctx) {
  const rise = ctx.createLinearGradient(0, 4, 0, 18);
  rise.addColorStop(0, 'rgba(0,0,0,0)');
  rise.addColorStop(1, '#000');
  return rise;
}

/** 没有 3D 的平面版：把一层字连同一道影子直接印在卡面 front 上，front 的坐标是卡面像素。spots 是一块块的位置：先是在 sheet 上的，后是在卡面上的。 */
function stamp(front, sheet, spots) {
  const ctx = front.getContext('2d');
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.7)';
  // 影子不跟着坐标缩放，画布大几倍就要自己乘几倍。
  const { a: scale } = ctx.getTransform();
  ctx.shadowBlur = 5 * scale;
  ctx.shadowOffsetX = 3 * scale;
  ctx.shadowOffsetY = 4 * scale;
  for (const spot of spots) ctx.drawImage(sheet, ...spot);
  ctx.restore();
}

/** 印字，words 是 typeset 画的。 */
export const stampWords = (front, words) => stamp(front, words, Object.values(GROUPS).map(({ spot, at }) => [...[...at, spot[2], spot[3]].map((n) => n * FINE), ...spot]));
/** 印右上角的星星，badge 是 badgeArt 画的：下半是底板，上半是星星和框。 */
export function stampBadge(front, badge) {
  const ctx = front.getContext('2d');
  const half = badge.height / 2;
  for (const from of [half, 0]) ctx.drawImage(badge, 0, from, badge.width, half, ...PATCH);
}
