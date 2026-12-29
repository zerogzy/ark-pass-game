import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.js';

const catalog = JSON.parse(fs.readFileSync(config.catalogPath, 'utf8'));
let cardAssets = {};
try {
  cardAssets = JSON.parse(fs.readFileSync(path.join(config.dataDir, 'card-assets.json'), 'utf8'));
} catch {
  /* The card-face pack is optional so the base catalog still boots on older data dirs. */
}

/**
 * 抽取时的分档，从低到高，不等于星级。界面和卡面上的星星是干员的官方星级（card.stars，1–6）。
 * 5 星及以下干员的精一、精二是前两档，6 星干员和阿米娅（core）的精一、精二是第三、四档，ultimate 是大隐藏。
 */
export const TIERS = ['common', 'rare', 'epic', 'legendary', 'ultimate'];

/** 每抽出特殊款式的概率，和星级无关；其余是素面。 */
export const FINISH_ODDS = 0.1;
/** 每档现有的特殊款式，机会均等，名字在前端 pass-traits.js 的 FINISHES；大隐藏分红色和棱彩两种，prism 是棱彩的，红色的没有特殊款式。 */
const FINISH_KINDS = { common: [1, 2, 3, 4], rare: [1, 2, 3, 4], epic: [1, 2, 3, 4], legendary: [1, 3, 4], ultimate: [], prism: [4] };
export const finishKindsOf = (card) => FINISH_KINDS[card.prism ? 'prism' : card.rarity];
/** 大隐藏：6 星干员和阿米娅的精二抽中特殊款式后，再有这么大的机会变成大隐藏，红色和棱彩各一半。 */
export const HIDDEN_SHARE = 0.05;

/**
 * 钢印号：同一款卡从 0 到 SERIAL_RANGE - 1 里随机，不重复，发完了范围扩大十倍。
 * 抽到小于 n 的概率是 (n / 范围) 的 SERIAL_CURVE 次方，所以号码越小越难出；小于 SERIAL_LOW 的只给特殊款式和大隐藏。
 * 0000 抽不到，只能用 admin.js 的 give-pass 手动发。
 */
export const SERIAL_RANGE = 10_000;
export const SERIAL_LOW = 100;
export const SERIAL_CURVE = 1.25;
/** 有特殊含义的号：叠号、顺子、520 和 1314 之类。抽中后只有 SERIAL_LUCKY_ODDS 的机会留下，否则重抽。 */
export const SERIAL_LUCKY = new Set([
  520, 521, 1314, 3344, 5200, 5201, 9420, 1024, 1688, 2333, 9527,
  111, 222, 333, 444, 555, 666, 777, 888, 999,
  1111, 2222, 3333, 4444, 5555, 6666, 7777, 8888, 9999,
  123, 234, 345, 456, 567, 678, 789, 1234, 2345, 3456, 4567, 5678, 6789,
]);
export const SERIAL_LUCKY_ODDS = 0.1;
export const lowSerialOdds = (range = SERIAL_RANGE) => (SERIAL_LOW / range) ** SERIAL_CURVE;

/** 卡面、立绘、小图（tools/make-thumbs.mjs 画的）和深度图换过之后加 1，否则浏览器会接着用旧缓存。 */
const ART_VERSION = 12;
const versioned = (url) => (url ? `${url}?v=${ART_VERSION}` : url);

/** "char_002_amiya:1" -> card metadata, issue number -> card keys。issueCards 只有能直接抽到的，不含大隐藏。 */
const cards = new Map();
const issueCards = new Map();
const issues = [];

for (const issue of catalog) {
  const number = Number(issue.number);
  const keys = [];
  const add = (operator, stage, rarity, more) => {
    const key = `${operator.id}:${stage}`;
    const assets = cardAssets[key] || {};
    cards.set(key, {
      key,
      id: operator.id,
      name: operator.name || operator.id,
      title: operator.title || '',
      number,
      stage,
      rarity,
      prism: stage === 4,
      core: Boolean(operator.core),
      stars: Number(operator.stars) || 0,
      profession: operator.profession || '',
      team: operator.team || '',
      tint: issue.tint || '#888888',
      ...more,
      ...assets,
      face: versioned(assets.face),
      art: versioned(assets.art),
      thumb: versioned(`./media/thumbs/${operator.id}_${stage}.webp`),
    });
    return key;
  };
  for (const operator of issue.operators || []) {
    const editions = Math.min(2, Math.max(1, Number(operator.editions) || 1));
    // core 的干员占高的两档，其余占低的两档，精二比精一高一档。
    for (let stage = 1; stage <= editions; stage++) keys.push(add(operator, stage, TIERS[(operator.core ? 2 : 0) + stage - 1]));
    // 大隐藏，画面和精二相同，3 的背景是红的，4 是白底的棱彩版。有图但干员不是 core 的不再产出（retired），早先抽到的照样能看、能回收。
    for (const stage of [3, 4]) {
      if (cardAssets[`${operator.id}:${stage}`]) add(operator, stage, 'ultimate', { hidden: true, retired: !operator.core });
    }
  }
  issueCards.set(number, keys);
  issues.push({ number, tint: issue.tint || '#888888', cards: keys });
}

// 光栅卡倾斜时翻到同一位干员另一阶段的卡面。
for (const card of cards.values()) {
  const other = cards.get(`${card.id}:${3 - card.stage}`);
  if (other?.face) card.pair = other.face;
}

export function quoteKeysForSeries(series) {
  if (!Number.isInteger(series) || series < 0) return null;
  if (series === 0) return [...issueCards.values()].flat();
  return issueCards.get(series) || null;
}

export function allIssueNumbers() {
  return [...issueCards.keys()];
}

/** 一个卡池里能直接抽到的卡，0 是混盒。 */
export function getPoolKeys(series) {
  if (series === 0) return [...issueCards.values()].flat();
  return issueCards.get(series) || [];
}

export function getCard(key) {
  return cards.get(key) || null;
}

/** 这张卡能变成的大隐藏，没有就是空数组。 */
export function hiddenCardsOf(card) {
  if (!card.core || card.stage !== 2) return [];
  return [3, 4].map((stage) => cards.get(`${card.id}:${stage}`)).filter(Boolean);
}

export function getCatalogPayload() {
  return {
    tiers: TIERS,
    finish_odds: FINISH_ODDS,
    serial: { range: SERIAL_RANGE, low: SERIAL_LOW, low_odds: lowSerialOdds() },
    hidden_share: HIDDEN_SHARE,
    issues: issues.map((issue) => ({ ...issue })),
    cards: [...cards.values()],
  };
}
