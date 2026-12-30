#!/usr/bin/env node
/**
 * 找同一回合能无限打下去的牌组：薄牌组（5–9 张）配上能抽牌、回费的收藏品，对着打不死的敌人一直打。
 * node tools/expedition-loops.mjs [随机抽多少副，默认 24000]，几个子进程分着跑，一分钟内跑完。test/expedition-fair.test.mjs 只查其中一部分。
 * 单人、双人、三人的队伍轮着来，牌从队里的人、联动牌和中立牌里抽，能让一回合变长的多抽一些。
 */
import { fork } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { getCard } from '../app/catalog.js';
import { PLAY_CAP } from '../app/expedition/content/balance.js';
import { CARD_IDS, CARDS } from '../app/expedition/content/cards.js';
import { CHIPS } from '../app/expedition/content/chips.js';
import { RELICS } from '../app/expedition/content/relics.js';
import { OPERATORS } from '../app/expedition/content/roster.js';
import { blockedReason, needsTarget, pickCards, playCard, startBattle } from '../app/expedition/engine/battle.js';
import { random as nextRandom } from '../app/expedition/engine/rng.js';
import { createRun } from '../app/expedition/engine/run.js';
import { memberOf } from '../app/expedition/engine/squad.js';
import { costOf, face } from '../app/expedition/engine/traits.js';
import { val } from '../app/expedition/engine/values.js';
import { quickPick } from './expedition-bot.mjs';

const FUEL = new Set(['draw', 'energy', 'load', 'recover', 'reclaim', 'unleash', 'cut', 'discount', 'pick', 'discard', 'defuse']);
const inner = (fx) => (fx.fx ? fx.fx : [fx]);
const givesMore = (list) => (list || []).flatMap(inner).some((fx) => FUEL.has(fx.op));

/** 能让一回合变长的牌：抽牌、回费、弃牌、减费、改规则，或者本来就不要费用。 */
const isFuel = (def) => def.kind === 'power' || givesMore(def.fx) || val(def.cost, true) === 0 || def.up?.cost === 0;

/** 能抽牌、回费的收藏品，一次全带上。 */
export const LOOP_RELICS = [...RELICS.values()]
  .filter(({ mods = {}, triggers = [], needs }) => !needs && (mods.energy || mods.draw > 0 || triggers.some(({ fx }) => givesMore(fx))))
  .map(({ id }) => id);

/** 能让一回合变长的芯片：减费、抽牌、回费、回到手里。 */
const LOOP_CHIPS = ['light', 'circuit', 'recall', 'relay', 'charge', 'echo', 'nimble'];

const squads = new Map();
function blankRun(codes) {
  const key = codes.join();
  if (!squads.has(key)) {
    const squad = codes.map((code) => memberOf(getCard(`${OPERATORS.get(code).id}:1`)));
    squads.set(key, createRun({ runId: 'loop', seed: 3, depth: 1, squad }));
  }
  return squads.get(key);
}

/** 先打持续牌，再打能抽牌的，费用低的在前。 */
function order(run, card) {
  const def = face(card);
  return (def.kind === 'power' ? 0 : 100) + costOf(run, card) * 10 - (givesMore(def.fx) ? 5 : 0);
}

/** 用这副牌打一个回合，一直打到没牌可打；敌人打不死，带着易伤。before 是先打几个回合热身，持续牌都在场上了才容易转起来。 */
export function longestTurn(codes, deck, { limit = PLAY_CAP, before = 1 } = {}) {
  const run = { ...blankRun(codes), stats: { ...blankRun(codes).stats } };
  const keyOf = (id) => run.squad.find((member) => member.code === (CARDS.get(id).link?.[0] || CARDS.get(id).op))?.key || '';
  run.relics = LOOP_RELICS.map((id) => ({ id, n: 0 }));
  run.deck = deck.map(([id, up, chip], index) => ({ uid: index + 1, id, key: keyOf(id), up, power: 1, ...(chip && { chip }) }));
  run.nextUid = 100;
  startBattle(run, 'battle', ['soldier', 'soldier'], []);
  const { battle } = run;
  battle.copied = true;
  let longest = 0;
  for (let turn = 0; turn <= before; turn += 1) {
    Object.assign(battle.me, { hp: 1e6, maxHp: 1e6 });
    for (const enemy of battle.enemies) Object.assign(enemy, { hp: 1e15, maxHp: 1e15, status: { vulnerable: 9 }, bombs: (enemy.bombs || []).slice(0, 9) });
    longest = Math.max(longest, playTurn(run, limit));
    if (longest >= limit) break;
    Object.assign(battle, { played: 0, shuffles: 0, discards: 0, attacks: 0, energy: 5, gauge: { ...battle.gauge, shots: 0 } });
    battle.draw = [...battle.draw, ...battle.discard, ...battle.hand];
    battle.discard = [];
    battle.hand = battle.draw.splice(0, 6);
    battle.turn += 1;
  }
  return { plays: longest, loop: longest >= limit };
}

function playTurn(run, limit) {
  const { battle } = run;
  for (let guard = 0; guard < 400 && battle.played < limit; guard += 1) {
    if (battle.asks.length) {
      pickCards(run, quickPick(run), []);
      continue;
    }
    const card = battle.hand.filter((item) => !blockedReason(run, item)).sort((a, b) => order(run, a) - order(run, b))[0];
    if (!card) break;
    playCard(run, { uid: card.uid, target: needsTarget(face(card)) ? 'e1' : null }, []);
  }
  return battle.played;
}

const poolOf = (codes) => CARD_IDS.filter((id) => {
  const def = CARDS.get(id);
  return def.link ? def.link.every((code) => codes.includes(code)) : !def.op || codes.includes(def.op);
});

/** 随机一副：3–6 种牌，5–9 张，八成是能让回合变长的。 */
function randomDeck(random) {
  const int = (max) => Math.floor(random() * max);
  const pick = (list) => list[int(list.length)];
  const codes = [...OPERATORS.keys()].sort(() => random() - 0.5).slice(0, 1 + int(3));
  const pool = poolOf(codes);
  const fuel = pool.filter((id) => isFuel(CARDS.get(id)));
  const kinds = Array.from({ length: 3 + int(4) }, () => [pick(random() < 0.8 ? fuel : pool), random() < 0.8, random() < 0.3 ? pick(LOOP_CHIPS) : '']);
  return { codes, deck: Array.from({ length: 5 + int(5) }, () => pick(kinds)) };
}

/** 点过名的危险搭配，每次都查。 */
export const SUSPECTS = [
  [['exusiai'], ['exusiai_belt', 'exusiai_barrel', 'exusiai_faith', 'exusiai_pie', 'exusiai_reload', 'exusiai_mag']],
  [['exusiai'], ['exusiai_belt', 'exusiai_barrel', 'exusiai_overload', 'exusiai_shell', 'exusiai_bless', 'any_radio']],
  [['texas'], ['texas_tradition', 'texas_express', 'texas_drift', 'texas_solo', 'texas_choco', 'texas_uturn', 'texas_redeploy']],
  [['texas'], ['texas_drift', 'texas_solo', 'texas_choco', 'texas_choco', 'texas_syracusa', 'texas_sort']],
  [['surtr'], ['surtr_burn', 'surtr_sunset', 'surtr_drink', 'surtr_forget', 'surtr_burn', 'any_backup']],
  [['w'], ['w_timer', 'w_prank', 'w_now', 'w_game', 'w_now', 'w_look']],
  [['w', 'exusiai'], ['link_w_exusiai', 'exusiai_belt', 'w_timer', 'w_remote', 'exusiai_barrel', 'exusiai_reload']],
  [['exusiai', 'texas'], ['link_exusiai_texas', 'exusiai_belt', 'texas_drift', 'exusiai_barrel', 'texas_solo', 'texas_choco']],
  [['chen', 'exusiai'], ['chen_hum', 'exusiai_belt', 'exusiai_barrel', 'chen_borrow', 'exusiai_reload', 'any_radio']],
];

const nameOf = (codes, deck) => {
  const counts = new Map();
  for (const [id, up, chip] of deck) {
    const name = CARDS.get(id).name + (up ? '+' : '') + (chip ? `（${CHIPS.get(chip).name}）` : '');
    counts.set(name, (counts.get(name) || 0) + 1);
  }
  return `[${codes}] ${[...counts].map(([name, count]) => `${name}×${count}`).join(' ')}`;
};

/** 查一遍，返回查了多少副、哪些打不完、最多一回合打几张。 */
export function findLoops({ seed = 1, extra = 1000 } = {}) {
  const out = { checked: 0, loops: [], longest: 0, deck: '' };
  const check = (codes, deck) => {
    const { plays, loop } = longestTurn(codes, deck);
    out.checked += 1;
    if (loop) out.loops.push(nameOf(codes, deck));
    if (plays > out.longest) Object.assign(out, { longest: plays, deck: nameOf(codes, deck) });
  };
  for (const [codes, ids] of SUSPECTS) check(codes, ids.map((id) => [id, true]));
  check(['mlyss'], Array.from({ length: 5 }, () => ['any_backup', true, 'light']));
  const holder = { rng: 1000 + seed };
  for (let i = 0; i < extra; i += 1) {
    const { codes, deck } = randomDeck(() => nextRandom(holder));
    check(codes, deck);
  }
  return out;
}

async function main() {
  const extra = Number(process.argv[2]) || 24000;
  const parts = Math.max(1, Math.min(8, Math.floor(os.cpus().length / 2)));
  const results = await Promise.all(Array.from({ length: parts }, (_, part) => new Promise((resolve, reject) => {
    const child = fork(fileURLToPath(import.meta.url), ['--child']);
    child.once('message', resolve);
    child.once('exit', (code) => code && reject(new Error('子进程出错')));
    child.send({ seed: part, extra: Math.ceil(extra / parts) });
  })));
  const loops = [...new Set(results.flatMap((item) => item.loops))];
  const top = results.sort((a, b) => b.longest - a.longest)[0];
  console.log(`收藏品：${LOOP_RELICS.map((id) => RELICS.get(id).name).join('、')}`);
  console.log(`查了 ${results.reduce((sum, item) => sum + item.checked, 0)} 副，打不完的 ${loops.length} 副；最长一回合 ${top.longest} 张（${top.deck}）`);
  const involved = new Map();
  for (const name of loops.flatMap((deck) => deck.split(' ').slice(1).map((item) => item.split('×')[0]))) involved.set(name, (involved.get(name) || 0) + 1);
  console.log([...involved].sort((a, b) => b[1] - a[1]).map(([name, count]) => `${name} ${count}`).join('，'));
  console.log(loops.sort((a, b) => a.length - b.length).slice(0, 20).join('\n'));
}

if (process.argv[2] === '--child') {
  process.once('message', (job) => process.send(findLoops(job), () => process.exit(0)));
} else if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
