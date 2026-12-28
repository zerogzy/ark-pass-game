// 通行证的星级、分档与磨损：名称、颜色、等级，以及由种子画出的固定伤痕。不依赖 three.js，平面画面也能用。
/**
 * 抽取时的分档，从低到高，决定概率、回收价和卡面款式，规则见 app/catalog.js 的 TIERS。
 * 它不是星级：界面和卡面上的星星是干员的官方星级 card.stars，用 starsOf()。ultimate 是大隐藏，不能直接抽到。
 */
export const TIERS = ['common', 'rare', 'epic', 'legendary', 'ultimate'];
export const TIER_NAME = { common: '5 星及以下 · 精一', rare: '5 星及以下 · 精二', epic: '6 星 · 精一', legendary: '6 星 · 精二', ultimate: '大隐藏' };
/** 1–6 星的颜色，和 make-stars.py 印在卡面上的一致；大隐藏另用红色和棱彩色。 */
const STAR_COLOR = ['#bcc3cc', '#e2e8ef', '#6eb4ff', '#c69cff', '#ffe07a', '#ffab3d'];
/** 棱彩版的一段彩虹，从左到右。星级标签和分享图上的星星用。 */
export const PRISM_TINTS = ['#ff9dbd', '#ffc08a', '#ffe88c', '#8eebc4', '#8fcaff', '#c9b1ff'];
/** 大隐藏有红色和白色棱彩两种，棱彩版的款式另有一套：FINISHES 用 toneOf() 的结果去查，class 用 tierClass()。card 是图鉴里的卡。 */
export const toneOf = (card) => (card?.prism ? 'prism' : card?.rarity || 'common');
export const starCount = (card) => Math.min(6, Math.max(1, Math.round(Number(card?.stars)) || 1));
export const starsOf = (card) => '★'.repeat(starCount(card));
/** r- 是分档，管光效强弱；s- 是星级，管颜色；大隐藏和棱彩的颜色盖过星级。 */
export const tierClass = (card, rarity = card?.rarity || 'common') => `r-${rarity} s-${starCount(card)}${card?.prism ? ' prism' : ''}`;
export const colorOf = (card, rarity = card?.rarity) => (card?.prism ? '#f1f5fb' : rarity === 'ultimate' ? '#ff4038' : STAR_COLOR[starCount(card) - 1]);
/** 精一或精二；大隐藏都是精二的画面。 */
export const stageOf = (card) => (Number(card?.stage) > 1 ? '精二' : '精一');
export const rankOf = (rarity) => Math.max(0, TIERS.indexOf(rarity));

/** 卡面款式。第一种是默认的素面（大隐藏里红色的叫猩红，棱彩的叫殿堂），后面是小概率抽到的特殊款式；普通卡的只是简单光效。红色大隐藏没有特殊款式，棱彩的只有幻晶。位置对应着色器里的 finish，空着的是取消了的款式。和服务端 catalog.js 的 FINISH_KINDS 一致。 */
export const FINISHES = {
  common: ['素面', '流光', '珠光', '星点', '柔晕'],
  rare: ['素面', '镭射', '立体', '光栅', '水纹'],
  epic: ['素面', '碎冰', '极光', '星河', '棱镜'],
  legendary: ['素面', '日冕', null, '流火', '虹彩'],
  ultimate: ['猩红', null, null, null, null],
  prism: ['殿堂', null, null, null, '幻晶'],
};

/** 取消了的款式，已经抽到的改成哪一种：熔金改成日冕，红色大隐藏的都改回猩红，棱彩的都改成幻晶。 */
const REPLACED = { legendary: { 2: 1 }, ultimate: { 1: 0, 2: 0, 3: 0, 4: 0 }, prism: { 1: 4, 2: 4, 3: 4 } };

/**
 * 这张卡是哪种款式，抽到时由服务器定下、记在 item.finish 里；没有 item（图鉴预览）就是素面。
 * 早先抽到的卡没记款式：普通是素面，稀有以上按种子算，和当时看到的一样。tone 是 toneOf() 的结果。
 */
export function finishOf(tone, item, seed) {
  if (!item) return 0;
  let own = Number(item.finish ?? -1);
  if (!(own >= 0)) own = tone in FINISHES && tone !== 'common' ? 1 + (Math.abs(Math.trunc(Number(seed) || 0)) % 4) : 0;
  own = REPLACED[tone]?.[own] ?? own;
  return FINISHES[tone]?.[own] ? own : 0;
}

/** 检视时画面至少容下多宽多高（通行证是 1.8 × 3.6），以及它的中心比画面中心低多少。 */
export const ROOM = [2.3, 4.35];
export const LOW = -0.2;
/** 通行证正对着时在检视舞台里的位置（像素）。垫图照着摆，换成立体的那一下看不出来。 */
export function seatOf(width, height) {
  const unit = Math.min(width / ROOM[0], height / ROOM[1]);
  return { width: 1.8 * unit, height: 3.6 * unit, top: height / 2 - (1.8 + LOW) * unit };
}

// ---------- 磨损 ----------

/** 磨损等级，low 是下限；磨损值 0–1，越小越新。 */
export const WEAR_GRADES = [
  { low: 0, name: '崭新' },
  { low: 0.07, name: '近新' },
  { low: 0.15, name: '轻微磨损' },
  { low: 0.38, name: '明显磨损' },
  { low: 0.65, name: '严重磨损' },
  { low: 0.85, name: '战痕累累' },
];
export const wearGrade = (wear) => WEAR_GRADES.filter((grade) => wear >= grade.low).pop().name;

/** 由卡号和钢印号算出的固定种子：同一张卡每次看到的伤痕都一样，别人看到的也一样。 */
export function seedOf(text) {
  let hash = 2166136261;
  for (const char of String(text)) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return (hash >>> 0) % 1000003;
}

function randomOf(seed) {
  let a = seed + 0x6d2b79f5;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 画划痕。line(kind, alpha, width, points) 负责落笔，kind 是 0 细划痕、1 露底的深划痕、2 蹭花。
 * 坐标以 700×1400 的卡面为准。磨边、褪色和污渍是大面积的，由着色器按同一个种子算。
 */
function drawMarks(seed, wear, line) {
  const random = randomOf(seed);
  const between = (low, high) => low + (high - low) * random();
  // 细划痕：多数顺着抽插卡套的方向，少数横着。
  for (let i = Math.round(wear ** 0.8 * 190); i > 0; i--) {
    const long = 24 + random() ** 3 * 520;
    const angle = (random() < 0.72 ? Math.PI / 2 : 0) + between(-0.42, 0.42);
    const [x, y] = [between(-40, 740), between(-60, 1460)];
    const [dx, dy] = [Math.cos(angle) * long, Math.sin(angle) * long];
    const bow = between(-0.05, 0.05);
    line(0, between(0.12, 0.35 + wear * 0.55), between(0.7, 1.5), [[x, y], [x + dx / 2 - dy * bow, y + dy / 2 + dx * bow], [x + dx, y + dy]]);
  }
  // 蹭花：一小片平行的细痕。
  for (let i = Math.round(Math.max(0, wear - 0.1) * 17); i > 0; i--) {
    const [x, y, angle, spread] = [between(20, 680), between(20, 1380), between(0, Math.PI), between(24, 90)];
    for (let n = 0; n < 26; n++) {
      const [ox, oy, long] = [between(-spread, spread), between(-spread, spread), between(14, 60)];
      line(2, between(0.12, 0.4), between(1, 3), [[x + ox, y + oy], [x + ox + Math.cos(angle) * long, y + oy + Math.sin(angle) * long]]);
    }
  }
  const jagged = (from, to, steps, shake) => Array.from({ length: steps + 1 }, (_, n) => {
    const t = n / steps;
    const loose = n && n < steps ? shake : 0;
    return [from[0] + (to[0] - from[0]) * t + between(-loose, loose), from[1] + (to[1] - from[1]) * t + between(-loose, loose)];
  });
  for (let i = Math.round(Math.max(0, wear - 0.22) * 20); i > 0; i--) {
    const long = between(50, 90 + wear * 330);
    const angle = between(0, Math.PI);
    const [x, y] = [between(0, 700), between(0, 1400)];
    line(1, between(0.6, 1), between(1.1, 1.4 + wear * 2), jagged([x, y], [x + Math.cos(angle) * long, y + Math.sin(angle) * long], 7, 2.6));
  }
  // 磨损很重的卡，角上会有一两道折痕。
  for (let i = wear > 0.85 ? 2 : wear > 0.65 ? 1 : 0; i > 0; i--) {
    const [left, top] = [random() < 0.5, i === 2 || random() < 0.4];
    const [a, b] = [between(110, 260), between(120, 300)];
    const crease = jagged([left ? a : 700 - a, top ? 0 : 1400], [left ? 0 : 700, top ? b : 1400 - b], 16, 3);
    line(2, 0.75, 15, crease);
    line(1, 1, 2.6, crease);
  }
}

function stroke(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], index) => (index ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}

function blank(width, height) {
  const ctx = Object.assign(document.createElement('canvas'), { width, height }).getContext('2d');
  ctx.lineCap = ctx.lineJoin = 'round';
  return ctx;
}

/** 给着色器用的伤痕图：红、绿、蓝分别是细划痕、深划痕、蹭花。 */
export function marksOf(seed, wear) {
  const ctx = blank(700, 1400);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 700, 1400);
  ctx.globalCompositeOperation = 'lighter';
  drawMarks(seed, wear, (kind, alpha, width, points) => {
    ctx.strokeStyle = `rgba(${['255,0,0', '0,255,0', '0,0,255'][kind]},${alpha})`;
    ctx.lineWidth = width;
    stroke(ctx, points);
  });
  return ctx.canvas;
}

/** 没有 WebGL 时盖在平面卡面上的划痕。 */
export function flatMarks(seed, wear) {
  const ctx = blank(700, 1400);
  drawMarks(seed, wear, (kind, alpha, width, points) => {
    ctx.strokeStyle = `rgba(236,234,226,${alpha * [0.4, 0.9, 0.2][kind]})`;
    ctx.lineWidth = width;
    stroke(ctx, points);
  });
  return ctx.canvas;
}
