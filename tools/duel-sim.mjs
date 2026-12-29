/**
 * 九宫对弈的平衡模拟：node tools/duel-sim.mjs <levels|first|costs|keepers> [局数] [种子] [水平，keepers 是第几位，levels 是低档] [规约，levels 是高档]
 * 用 Node 20 跑。各项互不相干，可以同时开几个进程。
 */
import { UNKNOWN, chooseMove } from '../app/duel/ai.js';
import { buildDeck } from '../app/duel/builder.js';
import { allDuelCards, costOf, duelCard } from '../app/duel/points.js';
import { createTable, playCard, scoreOf, sideToMove } from '../app/duel/rules.js';
import { pick, seededRandom, shuffled } from '../app/duel/seed.js';
import { LOAN_KEYS } from '../app/duel/values.js';

const [what = 'levels', countText = '200', seed = 'sim'] = process.argv.slice(2);
const count = Number(countText);
const [onlyLevel, onlyRule] = process.argv.slice(5);
const onlyKeeper = what === 'keepers' && Number(onlyLevel);
const rand = seededRandom(seed);
let slowest = 0;

/** 双方按各自的水平下完一局，返回 0 方得分率：赢 1、平 0.5、输 0。 */
function duel(decks, levels, { first, rules = [], terrain = [] }) {
  const table = createTable({ hands: decks.map((deck) => deck.map(duelCard)), rules, terrain, first });
  const covered = decks.map(() => (rules.includes('hidden') ? shuffled([0, 1, 2, 3, 4], rand).slice(0, 2) : []));
  while (sideToMove(table) >= 0) {
    const side = sideToMove(table);
    const seen = { ...table, cells: [...table.cells], hands: table.hands.map((hand) => [...hand]) };
    for (const slot of covered[1 - side]) if (seen.hands[1 - side][slot]) seen.hands[1 - side][slot] = UNKNOWN;
    const started = performance.now();
    const move = chooseMove(seen, levels[side], rand);
    slowest = Math.max(slowest, performance.now() - started);
    playCard(table, side, move.slot, move.cell);
  }
  const [mine, theirs] = scoreOf(table);
  return mine > theirs ? 1 : mine === theirs ? 0.5 : 0;
}

function rate(times, play) {
  let sum = 0;
  let draws = 0;
  for (let i = 0; i < times; i += 1) {
    const score = play(i);
    sum += score;
    if (score === 0.5) draws += 1;
  }
  return `${((sum / times) * 100).toFixed(1)}%（平 ${((draws / times) * 100).toFixed(0)}%）`;
}

function levels() {
  for (const [low, high] of onlyLevel ? [[Number(onlyLevel), Number(onlyRule)]] : [[1, 2], [2, 3], [3, 4], [1, 3], [2, 4], [1, 4]]) {
    const text = rate(count, (i) => duel([buildDeck(rand), buildDeck(rand)], [high, low], { first: i % 2 }));
    console.log(`水平 ${high} 对 ${low}：${text}`);
  }
}

const RULE_SETS = [[], ['same'], ['plus'], ['reverse'], ['ace'], ['echo'], ['terrain'], ['hidden']];
function first() {
  for (const level of onlyLevel ? [Number(onlyLevel)] : [3, 4]) {
    for (const rules of onlyRule ? [onlyRule.split(',').filter(Boolean)] : RULE_SETS) {
      const terrain = rules.includes('terrain') ? ['', 'warrior', '', '', '', '', 'sniper', '', ''] : [];
      const text = rate(count, () => duel([buildDeck(rand), buildDeck(rand)], [level, level], { first: 0, rules, terrain }));
      console.log(`水平 ${level} [${rules}] 先手得分率：${text}`);
    }
  }
}

/** 几种花费用的办法互打，看有没有哪种一家独大。 */
function costs() {
  const byCost = new Map();
  for (const card of allDuelCards()) byCost.set(card.cost, [...(byCost.get(card.cost) || []), card]);
  const shapes = { 两头: [8, 7, 7, 2, 2], 偏高: [7, 7, 5, 5, 2], 中间: [6, 5, 5, 5, 5], 阶梯: [8, 7, 5, 4, 2] };
  const make = (shape) => {
    for (;;) {
      const deck = shape.map((cost) => pick(byCost.get(cost), rand));
      if (new Set(deck.map((card) => card.id)).size === 5) return deck.map((card) => card.key);
    }
  };
  const names = Object.keys(shapes);
  for (const name of names) {
    const text = rate(count, (i) => {
      const other = pick(names.filter((one) => one !== name), rand);
      return duel([make(shapes[name]), make(shapes[other])], [3, 3], { first: i % 2 });
    });
    console.log(`${name} ${shapes[name]}：${text}`);
  }
}

/** 借用牌里随便五张、一套均势的满费牌，分别去打每位守擂人。 */
async function keepers() {
  const { KEEPERS } = await import('../app/duel/keepers.js');
  for (const keeper of onlyKeeper ? [KEEPERS[onlyKeeper - 1]] : KEEPERS) {
    const setup = (i) => ({ first: i % 2, rules: keeper.rules, terrain: keeper.terrain });
    const against = (deck, level) => rate(count, (i) => duel([deck(), keeper.deck], [level, keeper.level], setup(i)));
    const loan = against(() => shuffled(LOAN_KEYS, rand).slice(0, 5), 2);
    const full = against(() => buildDeck(rand), 3);
    console.log(`${keeper.name}（水平 ${keeper.level}，费用 ${costOf(keeper.deck)}）借用牌 ${loan}，满费牌 ${full}`);
  }
}

const started = performance.now();
await { levels, first, costs, keepers }[what]();
console.log(`用时 ${((performance.now() - started) / 1000).toFixed(1)} 秒，最慢一步 ${slowest.toFixed(1)} 毫秒`);
