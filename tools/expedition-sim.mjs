#!/usr/bin/env node
/**
 * 残响远征的平衡模拟：一个会算计的电脑玩家带着指定的队伍跑很多局，统计通关率和每样东西的影响。只在调数值时用。
 * node tools/expedition-sim.mjs [每队局数，默认 60] [--team=texas,chen/w …] [--size=1,2,3] [--depth=1,8] [--tier=mid] [--cards] [--relics] [--bands] [--band=mind] [--procs=6]
 * --team 指定队伍（队伍之间用 / 隔开），--size 跑这几种人数的全部组合。--tier：new 都没抽到，mid 精一，high 精二。
 * --band 指定分队，all 是每支都跑这么多局，不写就随机选；--bands 列出每支分队的通关率和做成了几档任务。
 * --bare 再跑一遍不带收藏品的（每场开打前清空），看收藏品值多少；--sources 列出收藏品从哪来、第三层首领前有几件；--give=whetstone,dart 开局先给这几件。
 * --sprinkle=3 每局开局随机多给几件，用来估单件的影响：带着它的局比同队伍的平均高多少。
 * --foes=0.9 敌人的生命和攻击临时乘这个数，只影响这次模拟。
 * --cards 列出每张牌的影响、选取率（奖励里出现几次、拿了几次）、出手率（到手几次、打出几次），--relics 列出收藏品的。几个子进程一起跑，尽量在一分钟内跑完。
 */
import { fork } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { getCard } from '../app/catalog.js';
import { ACT_ATTACK, ACT_HP } from '../app/expedition/content/balance.js';
import { BANDS } from '../app/expedition/content/bands.js';
import { CHIPS } from '../app/expedition/content/chips.js';
import { CARDS } from '../app/expedition/content/cards.js';
import { BOSS_RELICS, NORMAL_RELICS, RELICS, suitsSquad } from '../app/expedition/content/relics.js';
import { OPERATORS } from '../app/expedition/content/roster.js';
import { gainRelic } from '../app/expedition/engine/loot.js';
import { createRun, perform } from '../app/expedition/engine/run.js';
import { memberOf } from '../app/expedition/engine/squad.js';
import { costOf, face } from '../app/expedition/engine/traits.js';
import { nextAction } from './expedition-bot.mjs';

const TIERS = { new: [1, false], mid: [1, true], high: [2, true] };

/** 一局最多多少步，超过就当作停不下来。 */
const STEP_LIMIT = 6000;

function sampler(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const BASE = [[...ACT_HP], [...ACT_ATTACK]];

function scaleFoes(times) {
  [ACT_HP, ACT_ATTACK].forEach((list, i) => BASE[i].forEach((n, act) => { list[act] = n * times; }));
}

export function squadOf(codes, tier = 'mid') {
  const [stage, owned] = TIERS[tier];
  return codes.map((code) => memberOf(getCard(`${OPERATORS.get(code).id}:${stage}`), owned));
}

function count(table, id, field) {
  if (!id) return;
  table[id] ||= { offered: 0, taken: 0, drawn: 0, played: 0 };
  table[id][field] += 1;
}

/** 牌在开打时就编了号，打完一场后从整局牌组里也找得到。 */
function idOf(run, uid) {
  const { battle } = run;
  const piles = battle ? [battle.hand, battle.draw, battle.discard, battle.exhaust || []] : [];
  return [...piles, run.deck].flat().find((card) => card.uid === uid)?.id;
}

/** 开局随机给几件本队用得上的，每件机会相同；首领的也算在内。 */
function sprinkled(run, count, random) {
  const pool = [...NORMAL_RELICS, ...BOSS_RELICS].filter((id) => suitsSquad(RELICS.get(id), run.squad));
  const picked = [];
  while (picked.length < count) {
    const [id] = pool.splice(Math.floor(random() * pool.length), 1);
    gainRelic(run, id, []);
    picked.push(id);
  }
  return picked;
}

/** 奖励里给了哪几张、拿了哪一张。 */
function offers(run, action, tally) {
  if (run.screen !== 'reward' || !['take_card', 'skip_card'].includes(action.type)) return;
  run.reward.cards.forEach((card, index) => {
    count(tally.cards, card.id, 'offered');
    if (action.type === 'take_card' && action.index === index) count(tally.cards, card.id, 'taken');
  });
}

/** 记每张牌到手、打出的次数，再记第三层每回合看到、打出多少张，回合结束时剩下几张打不出去。 */
function track(run, action, events, tally) {
  for (const event of events) {
    if (event.type === 'draw') count(tally.cards, idOf(run, event.uid), 'drawn');
    if (event.type === 'play' && !event.again) count(tally.cards, idOf(run, event.uid), 'played');
  }
  if (run.act !== 3 || !run.battle) return;
  for (const event of events) {
    if (event.type === 'draw') tally.seen += 1;
    if (event.type === 'play' && !event.again) tally.played += 1;
  }
  if (action.type === 'end_turn') tally.turns += 1;
}

export function playRun(codes, tier, depth, seed, band = '', { bare = false, give = [], foes = 1, sprinkle = 0 } = {}) {
  scaleFoes(foes);
  const random = sampler(seed * 7919 + depth);
  const run = createRun({ runId: `sim-${seed}`, seed: Math.floor(random() * 2 ** 32), depth, squad: squadOf(codes, tier) });
  if (band) run.bands = [band];
  for (const id of give) gainRelic(run, id, []);
  const extra = sprinkled(run, sprinkle, random);
  const tally = { seen: 0, played: 0, turns: 0, stuck: 0, held: 0, longest: 0, cards: {} };
  const fights = [];
  const sources = {};
  let bag = null;
  const cards = new Set();
  let steps = 0;
  while (run.screen !== 'over') {
    steps += 1;
    if (steps > STEP_LIMIT) break;
    const { battle, act } = run;
    if (bare && battle) run.relics = [];
    if (battle?.kind === 'boss' && act === 3) bag ??= run.relics.length;
    const from = run.screen === 'reward' ? run.reward.kind : run.screen;
    const action = nextAction(run, random);
    if (battle && action.type === 'end_turn') {
      tally.longest = Math.max(tally.longest, battle.played);
      if (act === 3) {
        tally.stuck += battle.hand.filter((card) => face(card).unplayable || costOf(run, card) > battle.energy).length;
        tally.held += battle.hand.length + battle.played;
      }
    }
    offers(run, action, tally);
    const events = perform(run, action);
    track(run, action, events, tally);
    const gained = events.filter((event) => event.type === 'relic_gain').length;
    if (gained) sources[battle ? battle.kind : from] = (sources[battle ? battle.kind : from] || 0) + gained;
    if (battle?.over) fights.push([battle.kind, act, battle.turn]);
    if (run.act >= 2) for (const card of run.deck) cards.add(card.id);
  }
  // 停不下来的算没通关，main 会把它们单独列出来，不会悄悄混过去。
  const stuck = run.screen === 'over' ? null : `${codes} 第 ${seed} 局`;
  return { ...(run.result || { outcome: 'stuck', act: run.act, score: 0 }), stuck, team: codes.join('+'), size: codes.length, depth, steps, tally, fights, cards: [...cards], sources, bag, bare, extra, band: run.band, tasks: run.task.done, chips: run.deck.map((card) => card.chip).filter(Boolean), relics: run.relics.map((relic) => relic.id) };
}

const percent = (part, all) => `${((100 * part) / Math.max(1, all)).toFixed(0)}%`;
const won = (item) => item.outcome === 'win';
const sum = (list, pick) => list.reduce((total, item) => total + pick(item), 0);

function lineOf(name, list) {
  const fell = [1, 2, 3].map((act) => percent(list.filter((item) => !won(item) && item.act === act).length, list.length)).join('/');
  const tally = (field) => sum(list, (item) => item.tally[field]);
  const turns = tally('turns') || 1;
  const mean = (kind) => {
    const all = list.flatMap((item) => item.fights).filter((fight) => fight[0] === kind);
    return (sum(all, (fight) => fight[2]) / Math.max(1, all.length)).toFixed(1);
  };
  const pace = `看${(tally('seen') / turns).toFixed(1)} 打${(tally('played') / turns).toFixed(1)} 卡手${percent(tally('stuck'), tally('held'))}`;
  const longest = Math.max(...list.map((item) => item.tally.longest));
  const winners = list.filter(won);
  const bag = sum(winners, (item) => item.relics.length) / (winners.length || 1);
  return `${name} 通关 ${percent(list.filter(won).length, list.length)} 倒在 ${fell}｜${pace}｜回合 普${mean('battle')} 强${mean('elite')} 首${mean('boss')}｜最长一回合 ${longest} 张｜通关时收藏品 ${bag.toFixed(1)} 件｜${(sum(list, (item) => item.score) / list.length).toFixed(0)} 分`;
}

/** 带着它的局比同队伍同深度的平均通关率高多少。 */
function reportItems(results, field, names) {
  const groups = Map.groupBy(results.filter((item) => field === 'extra' || item.act > 1 || won(item)), (item) => `${item.team}${item.depth}`);
  const stats = new Map();
  for (const group of groups.values()) {
    const average = group.filter(won).length / group.length;
    for (const item of group) {
      for (const id of new Set(item[field])) {
        const entry = stats.get(id) || { n: 0, lift: 0 };
        entry.n += 1;
        entry.lift += (won(item) ? 1 : 0) - average;
        stats.set(id, entry);
      }
    }
  }
  const rows = [...stats].map(([id, { n, lift }]) => ({ id, n, lift: (100 * lift) / n })).filter((row) => row.n >= 20).sort((a, b) => b.lift - a.lift);
  console.log(rows.map(({ id, n, lift }) => `${names.get(id).name}(${id}) ${lift.toFixed(0)}[${n}]`).join('，'));
}

/** 选取率和出手率，按干员分组，出手率低的在前。 */
function reportUse(results) {
  const total = {};
  for (const { tally } of results) {
    for (const [id, entry] of Object.entries(tally.cards)) {
      total[id] ||= { offered: 0, taken: 0, drawn: 0, played: 0 };
      for (const field of Object.keys(entry)) total[id][field] += entry[field];
    }
  }
  const rows = Object.entries(total).filter(([id]) => CARDS.has(id));
  for (const [op, list] of Map.groupBy(rows, ([id]) => id.split('_')[0])) {
    const lines = list.sort((a, b) => a[1].played / (a[1].drawn || 1) - b[1].played / (b[1].drawn || 1));
    const text = lines.map(([id, use]) => `${CARDS.get(id).name} 出${percent(use.played, use.drawn)}[${use.drawn}] 选${percent(use.taken, use.offered)}[${use.offered}]`);
    console.log(`${op}：${text.join('，')}`);
  }
}

/** 收藏品平均每局从哪来几件，走到第三层首领面前时有几件。 */
function reportSources(results) {
  const total = {};
  for (const { sources } of results) for (const [from, n] of Object.entries(sources)) total[from] = (total[from] || 0) + n;
  const rows = Object.entries(total).sort((a, b) => b[1] - a[1]).map(([from, n]) => `${from} ${(n / results.length).toFixed(2)}`);
  const bags = results.filter((item) => item.bag !== null);
  console.log(`每局收藏品来源：${rows.join('，')}｜第三层首领前 ${(sum(bags, (item) => item.bag) / (bags.length || 1)).toFixed(1)} 件[${bags.length}]`);
}

/** 几个子进程分着跑，留一半以上的核给机器上别的活。 */
async function runAll(jobs, procs) {
  const parts = Array.from({ length: procs }, (_, i) => jobs.filter((job, index) => index % procs === i));
  const results = await Promise.all(parts.map((part) => new Promise((resolve, reject) => {
    const child = fork(fileURLToPath(import.meta.url), ['--child']);
    child.once('message', resolve);
    child.once('exit', (code) => code && reject(new Error('子进程出错')));
    child.send(part);
  })));
  return results.flat();
}

function combos(list, size, from = 0) {
  if (!size) return [[]];
  return list.slice(from).flatMap((item, index) => combos(list, size - 1, from + index + 1).map((rest) => [item, ...rest]));
}

async function main() {
  const args = process.argv.slice(2);
  const option = (name, fallback) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3) || fallback;
  const count = Number(args.find((arg) => /^\d+$/.test(arg))) || 60;
  const sizes = option('size', '1').split(',').map(Number);
  const named = option('team', '');
  const teams = named ? named.split('/').map((team) => team.split(',')) : sizes.flatMap((size) => combos([...OPERATORS.keys()], size));
  const depths = option('depth', '1').split(',').map(Number);
  const tier = option('tier', 'mid');
  const procs = Number(option('procs', 0)) || Math.max(1, Math.min(8, Math.floor(os.cpus().length / 2)));
  const bands = option('band', '') === 'all' ? [...BANDS.keys()] : [option('band', '')];
  const give = option('give', '').split(',').filter(Boolean);
  const foes = Number(option('foes', 1));
  const sprinkle = Number(option('sprinkle', 0));
  const jobs = depths.flatMap((depth) => teams.flatMap((team) => bands.flatMap((band) => (
    Array.from({ length: count }, (_, i) => [team, tier, depth, i + 1, band, { give, foes, sprinkle }])
  ))));
  const bareJobs = args.includes('--bare') ? jobs.map((job) => [...job.slice(0, 5), { give, foes, bare: true }]) : [];
  const all = await runAll([...jobs, ...bareJobs], procs);
  const results = all.filter((item) => !item.bare);
  const endless = all.filter((item) => item.stuck);
  if (endless.length) {
    console.log(`停不下来 ${endless.length} 局：${endless.map((item) => item.stuck).join('，')}`);
    process.exitCode = 1;
  }
  for (const depth of depths) {
    const here = results.filter((item) => item.depth === depth);
    console.log(`深度 ${depth} ${tier}`);
    if (teams.length <= 40) for (const [team, list] of Map.groupBy(here, (item) => item.team)) console.log(lineOf(team, list));
    for (const [size, list] of Map.groupBy(here, (item) => item.size)) console.log(lineOf(`${size} 人合计`, list));
  }
  if (bareJobs.length) {
    console.log('不带收藏品');
    for (const [team, list] of Map.groupBy(all.filter((item) => item.bare), (item) => (teams.length <= 40 ? item.team : `${item.size} 人`))) console.log(lineOf(team, list));
    console.log(lineOf('合计', all.filter((item) => item.bare)));
  }
  if (args.includes('--sources')) reportSources(results);
  if (args.includes('--bands')) {
    for (const [band, list] of Map.groupBy(results, (item) => item.band)) {
      const tasks = `做成过任务 ${percent(list.filter((item) => item.tasks).length, list.length)}，平均 ${(sum(list, (item) => item.tasks) / list.length).toFixed(1)} 档`;
      console.log(`${BANDS.get(band).name}(${band}) 通关 ${percent(list.filter(won).length, list.length)}[${list.length}]，${tasks}`);
    }
  }
  if (args.includes('--chips')) reportItems(results, 'chips', CHIPS);
  if (args.includes('--cards')) {
    reportItems(results, 'cards', CARDS);
    reportUse(results);
  }
  if (sprinkle) reportItems(results, 'extra', RELICS);
  if (args.includes('--relics')) reportItems(results, 'relics', RELICS);
}

if (process.argv[2] === '--child') {
  process.once('message', (jobs) => {
    process.send(jobs.map((job) => playRun(...job)), () => process.exit(0));
  });
} else if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
