#!/usr/bin/env node
/**
 * 找同一回合能无限打下去的牌组：薄牌组（5–8 张）配上全部有关的收藏品，对着打不死的敌人一直打。
 * 两种牌以内的搭配全部查，3–6 种牌的随机抽查。node tools/expedition-loops.mjs [随机抽多少副，默认 60000]，几个子进程分着跑，一分钟内跑完。
 * test/expedition-fair.test.mjs 只查其中一部分。
 */
import { fork } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { getCard } from '../app/catalog.js';
import { PLAY_CAP } from '../app/expedition/content/balance.js';
import { CARD_IDS, CARDS } from '../app/expedition/content/cards.js';
import { RELICS } from '../app/expedition/content/relics.js';
import { blockedReason, needsTarget, pickCount, playCard, startBattle } from '../app/expedition/engine/battle.js';
import { random as nextRandom } from '../app/expedition/engine/rng.js';
import { createRun } from '../app/expedition/engine/run.js';
import { memberOf } from '../app/expedition/engine/squad.js';
import { val } from '../app/expedition/engine/values.js';

/** 三位特种加一位先锋：开场多抽 2 张。 */
const SQUAD = ['char_237_gravel:1', 'char_214_kafka:1', 'char_1028_texas2:2', 'char_123_fang:1'].map(getCard).filter(Boolean).map((item) => memberOf(item));

const inner = (fx) => (fx.op === 'aura' ? fx.fx : [fx]);
const givesMore = (list) => list.flatMap(inner).some((fx) => fx.op === 'draw' || fx.op === 'energy');

/** 能让一回合变长的牌：抽牌、回费、弃牌，或者本来就不要费用。 */
export const LOOP_CARDS = CARD_IDS.filter((id) => {
  const def = CARDS.get(id);
  return !def.unplayable && (givesMore(def.fx) || def.pick || val(def.cost, true) === 0);
});

/** 能抽牌、回费的收藏品，一次全带上。 */
export const LOOP_RELICS = [...RELICS.values()]
  .filter(({ mods = {}, triggers = [] }) => mods.energy || mods.draw > 0 || triggers.some(({ fx }) => givesMore(fx)))
  .map(({ id }) => id);

/** 先打持续牌，再打能抽牌的，费用低的在前；弃掉的选还能再抽回来的里最没用的。 */
function order(card) {
  const def = CARDS.get(card.id);
  const cost = val(def.cost, card.up);
  return (def.kind === 'power' ? 0 : 100) + cost * 10 - (givesMore(def.fx) ? 5 : 0) + (def.pick ? 2 : 0);
}

const BLANK = createRun({ runId: 'loop', seed: 3, depth: 1, guests: [], squad: SQUAD });

/** 用这副牌打一个回合，一直打到没牌可打；敌人打不死，带着易伤。limit 是多少张算循环。 */
export function longestTurn(deck, limit = PLAY_CAP) {
  const run = { ...BLANK, stats: { ...BLANK.stats } };
  run.relics = LOOP_RELICS.map((id) => ({ id, n: 0 }));
  run.deck = deck.map(([id, up], index) => ({ uid: index + 1, id, key: '', up, power: 1 }));
  startBattle(run, 'battle', ['nearl'], []);
  const { battle } = run;
  battle.copied = true;
  Object.assign(battle.me, { hp: 1e9, maxHp: 1e9 });
  Object.assign(battle.enemies[0], { hp: 1e9, maxHp: 1e9 });
  battle.enemies[0].status.vulnerable = 9;
  while (battle.played < limit) {
    const card = battle.hand.filter((item) => !blockedReason(run, item)).sort((a, b) => order(a) - order(b))[0];
    if (!card) break;
    const def = CARDS.get(card.id);
    const others = battle.hand.filter((item) => item !== card).sort((a, b) => order(b) - order(a));
    playCard(run, { uid: card.uid, target: needsTarget(def) ? 'e1' : null, picks: others.slice(0, pickCount(battle, def)).map((item) => item.uid) }, []);
  }
  return { plays: battle.played, loop: battle.played >= limit };
}

const pool = LOOP_CARDS.flatMap((id) => [[id, true], [id, false]]);

/** 不超过 kinds 种牌、每副 5–8 张的全部搭配；同一种的精修和原版只取其一。 */
function* decks(kinds) {
  function* grow(from, left, room, deck) {
    if (deck.length >= 5) yield deck;
    if (!left || !room) return;
    for (let i = from; i < pool.length; i += 1) {
      if (deck.at(-1)?.[0] === pool[i][0]) continue;
      for (let count = 1; count <= room; count += 1) yield* grow(i + 1, left - 1, room - count, [...deck, ...Array(count).fill(pool[i])]);
    }
  }
  yield* grow(0, kinds, 8, []);
}

/** 随机搭配：3–6 种牌，5–8 张。 */
function* randomDecks(count, random) {
  const int = (max) => Math.floor(random() * max);
  for (let i = 0; i < count; i += 1) {
    const some = Array.from({ length: 3 + int(4) }, () => pool[int(pool.length)]);
    yield Array.from({ length: 5 + int(4) }, () => some[int(some.length)]);
  }
}

const nameOf = (deck) => {
  const counts = new Map();
  for (const [id, up] of deck) {
    const name = CARDS.get(id).name + (up ? '+' : '');
    counts.set(name, (counts.get(name) || 0) + 1);
  }
  return [...counts].map(([name, count]) => `${name}×${count}`).join(' ');
};

/** 查一遍，返回查了多少副、哪些打不完、最多一回合打几张。只查第 part 份（共 parts 份），再随机抽 extra 副。 */
export function findLoops({ part = 0, parts = 1, extra = 0 } = {}) {
  const out = { checked: 0, loops: [], longest: 0, deck: '' };
  let index = 0;
  const check = (deck) => {
    const { plays, loop } = longestTurn(deck);
    out.checked += 1;
    if (loop) out.loops.push(nameOf(deck));
    if (plays > out.longest) Object.assign(out, { longest: plays, deck: nameOf(deck) });
  };
  for (const deck of decks(2)) {
    index += 1;
    if (index % parts === part) check(deck);
  }
  const holder = { rng: 1000 + part };
  for (const deck of randomDecks(extra, () => nextRandom(holder))) check(deck);
  return out;
}

async function main() {
  const extra = Number(process.argv[2]) || 60000;
  const parts = Math.max(1, Math.min(8, Math.floor(os.cpus().length / 2)));
  const results = await Promise.all(Array.from({ length: parts }, (_, part) => new Promise((resolve, reject) => {
    const child = fork(fileURLToPath(import.meta.url), ['--child']);
    child.once('message', resolve);
    child.once('exit', (code) => code && reject(new Error('子进程出错')));
    child.send({ part, parts, extra: Math.ceil(extra / parts) });
  })));
  const loops = results.flatMap((item) => item.loops);
  const top = results.sort((a, b) => b.longest - a.longest)[0];
  console.log(`收藏品：${LOOP_RELICS.map((id) => RELICS.get(id).name).join('、')}`);
  console.log(`查了 ${results.reduce((sum, item) => sum + item.checked, 0)} 副，打不完的 ${loops.length} 副；最长一回合 ${top.longest} 张（${top.deck}）`);
  const involved = new Map();
  for (const name of loops.flatMap((deck) => deck.split(' ').map((item) => item.split('×')[0]))) involved.set(name, (involved.get(name) || 0) + 1);
  console.log([...involved].sort((a, b) => b[1] - a[1]).map(([name, count]) => `${name} ${count}`).join('，'));
  console.log(loops.slice(0, 15).join('\n'));
}

if (process.argv[2] === '--child') {
  process.once('message', (job) => process.send(findLoops(job), () => process.exit(0)));
} else if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
