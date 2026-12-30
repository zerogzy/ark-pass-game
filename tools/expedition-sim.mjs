#!/usr/bin/env node
/**
 * 残响远征的平衡模拟：一个会算计的电脑玩家用低、中、高三种队伍各跑几百局，统计通关率和每样东西的胜率贡献。
 * 只在调数值时用：node tools/expedition-sim.mjs [每种队伍的局数，默认 300] [深度，默认 1；可以写 4,5,6，写 all 跑全部] [--items | --signature | --relics] [--tier=low,mid] [--only=代号,代号]
 * --items 列出每样东西的胜率贡献；--signature 让高档队伍固定带一位有专属牌的干员，逐张比较。
 * --relics 让一种队伍（--tier，默认中档）开局就带一件收藏品，逐件比较；--tier 只跑写出的几种队伍，--only 只比较写出的干员或收藏品。
 * 几个子进程一起跑，一分钟内跑完。
 */
import { fork } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { getCatalogPayload } from '../app/catalog.js';
import { CARDS } from '../app/expedition/content/cards.js';
import { SIGNATURE_CARDS } from '../app/expedition/content/cards-signature.js';
import { NORMAL_RELICS, RELICS } from '../app/expedition/content/relics.js';
import { createRun, perform } from '../app/expedition/engine/run.js';
import { memberOf } from '../app/expedition/engine/squad.js';
import { gainRelic } from '../app/expedition/engine/loot.js';
import { nextAction } from './expedition-bot.mjs';

const visible = getCatalogPayload().cards.filter((card) => card.stage <= 2);
const TIERS = {
  low: { squad: (card) => card.stars === 3 && card.stage === 1, guests: (card) => card.stars <= 4 && card.stage === 1, count: 10 },
  mid: { squad: (card) => card.stars === 4 || card.stars === 5, guests: (card) => card.stars <= 5, count: 40 },
  high: { squad: (card) => card.stars === 6 && card.stage === 2, guests: () => true, count: 80 },
};
const NAMES = { low: '低（3 星精一）', mid: '中（4–5 星）', high: '高（6 星精二）' };

/** 一局最多多少步，超过就当作死循环。 */
const STEP_LIMIT = 4000;

function sampler(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** lead 是一定要带的干员 id，写收藏品代号时不影响选人。 */
function pickSquad(tier, random, lead) {
  const { squad, guests, count } = TIERS[tier];
  const take = (list, size) => {
    const chosen = new Map();
    for (let i = 0; i < size * 4 && chosen.size < size; i += 1) {
      const card = list[Math.floor(random() * list.length)];
      if (!chosen.has(card.id)) chosen.set(card.id, card);
    }
    return [...chosen.values()];
  };
  const first = visible.filter((card) => card.id === lead && squad(card));
  const others = take(visible.filter((card) => squad(card) && card.id !== lead), 4 - first.length);
  const members = [...first, ...others];
  const ids = new Set(members.map((card) => card.id));
  const rest = take(visible.filter(guests), count).filter((card) => !ids.has(card.id));
  return { squad: members.map((card) => memberOf(card)), guests: rest.map((card) => card.key) };
}

export function playRun(tier, depth, seed, lead) {
  const random = sampler(seed * 7919 + depth);
  const run = createRun({ runId: `sim-${seed}`, seed: Math.floor(random() * 2 ** 32), depth, ...pickSquad(tier, random, lead) });
  if (RELICS.has(lead)) gainRelic(run, lead, []);
  let second = null;
  let steps = 0;
  while (run.screen !== 'over') {
    steps += 1;
    if (steps > STEP_LIMIT) throw new Error(`第 ${seed} 局停不下来`);
    perform(run, nextAction(run, random));
    if (run.act === 2 && !second) second = { cards: run.deck.map((card) => card.id), relics: run.relics.map((relic) => relic.id) };
  }
  return { ...run.result, tier, depth, lead, steps, turns: run.stats.turns, second };
}

const percent = (part, all) => `${((100 * part) / Math.max(1, all)).toFixed(1)}%`;

function reportTier(tier, depth, list) {
  const wins = list.filter((item) => item.outcome === 'win').length;
  const fell = [1, 2, 3].map((act) => percent(list.filter((item) => item.outcome === 'lose' && item.act === act).length, list.length));
  const mean = (field) => (list.reduce((sum, item) => sum + item[field], 0) / list.length).toFixed(0);
  console.log(`深度 ${depth} ${NAMES[tier]} 通关 ${percent(wins, list.length)}，倒在一二三层 ${fell.join(' / ')}，平均 ${mean('score')} 分、${mean('turns')} 回合`);
}

/** 进第二层时带着它的局，比同队伍同深度的平均通关率高多少；减去平均是为了不受队伍强弱影响。 */
function reportItems(list) {
  const groups = new Map();
  for (const item of list.filter((entry) => entry.second)) {
    const key = `${item.tier}${item.depth}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  for (const [field, title, names] of [['relics', '收藏品', RELICS], ['cards', '牌', CARDS]]) {
    const stats = new Map();
    for (const group of groups.values()) {
      const average = group.filter((item) => item.outcome === 'win').length / group.length;
      for (const item of group) {
        for (const id of new Set(item.second[field])) {
          const entry = stats.get(id) || { n: 0, lift: 0 };
          entry.n += 1;
          entry.lift += (item.outcome === 'win' ? 1 : 0) - average;
          stats.set(id, entry);
        }
      }
    }
    const rows = [...stats].map(([id, { n, lift }]) => ({ id, n, lift: (100 * lift) / n })).sort((a, b) => b.lift - a.lift);
    console.log(`\n${title}（通关率比平均高多少个百分点，括号里是局数）`);
    console.log(rows.map(({ id, n, lift }) => `${names.get(id).name} ${lift.toFixed(0)}（${n}）`).join('，'));
  }
}

function reportSignatures(list, cards) {
  const rows = cards.map(({ op, name }) => {
    const mine = list.filter((item) => item.lead === op);
    return { name, rate: mine.filter((item) => item.outcome === 'win').length / mine.length };
  });
  rows.sort((a, b) => b.rate - a.rate);
  console.log(rows.map(({ name, rate }) => `${name} ${(rate * 100).toFixed(0)}%`).join('，'));
}

function reportRelics(list, ids) {
  const rateOf = (part) => (100 * part.filter((item) => item.outcome === 'win').length) / part.length;
  const base = rateOf(list.filter((item) => !item.lead));
  const rows = ids.map((id) => ({ id, lift: rateOf(list.filter((item) => item.lead === id)) - base })).sort((a, b) => b.lift - a.lift);
  console.log(`不带时通关 ${base.toFixed(0)}%；带上之后变化：${rows.map(({ id, lift }) => `${RELICS.get(id).name} ${lift.toFixed(0)}`).join('，')}`);
}

/** 几个子进程分着跑，留一半以上的核给机器上别的活。 */
async function runAll(jobs) {
  const workers = Math.max(1, Math.min(8, Math.floor(os.cpus().length / 2)));
  const parts = Array.from({ length: workers }, (_, i) => jobs.filter((job, index) => index % workers === i));
  const results = await Promise.all(parts.map((part) => new Promise((resolve, reject) => {
    const child = fork(fileURLToPath(import.meta.url), ['--child']);
    child.once('message', resolve);
    child.once('exit', (code) => code && reject(new Error('子进程出错')));
    child.send(part);
  })));
  return results.flat();
}

async function main() {
  const args = process.argv.slice(2);
  const [count = 300, depth = 1] = args.filter((arg) => !arg.startsWith('--')).map((arg) => (/^\d+$/.test(arg) ? Number(arg) : arg));
  const depths = depth === 'all' ? [1, 2, 3, 4, 5, 6, 7, 8] : String(depth).split(',').map(Number);
  const picked = args.find((arg) => arg.startsWith('--only='))?.slice(7).split(',');
  const seeds = Array.from({ length: count }, (_, i) => i + 1);
  if (args.includes('--signature')) {
    const cards = SIGNATURE_CARDS.filter(({ op }) => !picked || picked.includes(op));
    reportSignatures(await runAll(cards.flatMap(({ op }) => seeds.map((seed) => ['high', depths[0], seed, op]))), cards);
    return;
  }
  if (args.includes('--relics')) {
    const ids = NORMAL_RELICS.filter((id) => !picked || picked.includes(id));
    const [tier = 'mid'] = args.find((arg) => arg.startsWith('--tier='))?.slice(7).split(',') || [];
    reportRelics(await runAll(['', ...ids].flatMap((id) => seeds.map((seed) => [tier, depths[0], seed, id]))), ids);
    return;
  }
  const only = args.find((arg) => arg.startsWith('--tier='))?.slice(7).split(',') || Object.keys(TIERS);
  const jobs = depths.flatMap((level) => only.flatMap((tier) => Array.from({ length: count }, (_, i) => [tier, level, i + 1])));
  const results = await runAll(jobs);
  for (const level of depths) {
    for (const tier of only) reportTier(tier, level, results.filter((item) => item.tier === tier && item.depth === level));
  }
  if (args.includes('--items')) reportItems(results);
}

if (process.argv[2] === '--child') {
  process.once('message', (jobs) => {
    process.send(jobs.map((job) => playRun(...job)), () => process.exit(0));
  });
} else if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
