/**
 * 电脑下棋。只读传进来的局面：看不见的牌由调用方换成 UNKNOWN，这里拿不到真牌。
 *
 * 水平 1 只看眼前能翻几枚，2 多想对方一步，3 和 4 往后搜，剩下的格子少时直接算到底。
 * 低档在打分上加起伏，所以会像人一样选错差不多好的那步，而不是乱下。
 */
import { NEIGHBORS, boostsOf, playCard, scoreOf, sideToMove, undoCard } from './rules.js';

/** 看不见的牌当成一张中等牌来想。 */
export const UNKNOWN = Object.freeze({ key: '', edges: Object.freeze([6, 6, 6, 6]), team: '', profession: '' });

/** depth 往后想几步，solve 剩几格时算到底，noise 打分的起伏（1 相当于一枚棋子）。 */
const LEVELS = {
  1: { depth: 1, solve: 0, noise: 1.3, shape: 0 },
  2: { depth: 2, solve: 2, noise: 0.7, shape: 1 },
  3: { depth: 3, solve: 5, noise: 0.25, shape: 1 },
  4: { depth: 9, solve: 7, noise: 0, shape: 1 },
};
/** 服务端是单进程，想得再深也不能卡住别人：步数和时间哪个先到就停。 */
const MAX_NODES = 9000;
const MAX_MS = 12;
/** 没下满时，握着最后翻子权值多少枚棋子。 */
const TIE_WORTH = 0.4;
const STOP = Symbol('stop');

/** 露在外面的边越硬越好。 */
function shapeScore(table, side) {
  const boosts = boostsOf(table);
  const { cells } = table;
  let total = 0;
  for (let cell = 0; cell < 9; cell += 1) {
    const piece = cells[cell];
    if (!piece) continue;
    let open = 0;
    for (const [dir, at] of NEIGHBORS[cell]) {
      if (!cells[at]) open += piece.card.edges[dir] + boosts[cell] - 6.5;
    }
    total += piece.side === side ? open : -open;
  }
  return total * (table.rules.reverse ? -0.08 : 0.08);
}

function evaluate(table, side, shape) {
  const score = scoreOf(table);
  const lead = score[side] - score[1 - side];
  const tie = table.lastFlip === side ? 1 : -1;
  if (table.turn >= 9) return lead || tie;
  return shape ? lead + shapeScore(table, side) + tie * TIE_WORTH : lead;
}

function movesOf(table, side) {
  const moves = [];
  let sawUnknown = false;
  table.hands[side].forEach((card, slot) => {
    if (!card || (card === UNKNOWN && sawUnknown)) return;
    if (card === UNKNOWN) sawUnknown = true;
    for (let cell = 0; cell < 9; cell += 1) if (!table.cells[cell]) moves.push({ slot, cell, value: 0 });
  });
  return moves;
}

/** 试走一步，算完 score 再撤回。 */
function tryMove(table, side, move, score) {
  const { lastFlip } = table;
  const waves = playCard(table, side, move.slot, move.cell);
  try {
    return score(waves);
  } finally {
    undoCard(table, side, move.slot, move.cell, waves, lastFlip);
  }
}

/** 先看翻得多的，剪枝更快。 */
function ordered(table, side) {
  const moves = movesOf(table, side);
  for (const move of moves) {
    move.value = tryMove(table, side, move, (waves) => waves.reduce((sum, wave) => sum + wave.cells.length, 0));
  }
  return moves.sort((a, b) => b.value - a.value);
}

function search(table, depth, alpha, beta, budget) {
  // 下满之后也按「该下一方」取值，正负号才对得上。
  const side = (table.first + table.turn) % 2;
  if (table.turn >= 9 || depth <= 0) return evaluate(table, side, true);
  budget.nodes += 1;
  if (budget.nodes > MAX_NODES || performance.now() > budget.until) throw STOP;

  let best = -Infinity;
  const moves = depth > 1 ? ordered(table, side) : movesOf(table, side);
  for (const move of moves) {
    const value = tryMove(table, side, move, () => -search(table, depth - 1, -beta, -Math.max(alpha, best), budget));
    if (value > best) best = value;
    if (best >= beta) break;
  }
  return best;
}

/** 给每一步打分，返回新数组；超出预算时抛 STOP。差得太多、加上起伏也追不回来的那些只算个上限。 */
function scoreMoves(table, side, moves, depth, noise, budget) {
  let best = -Infinity;
  return moves.map((move) => {
    const floor = best - noise * 4;
    const value = tryMove(table, side, move, () => -search(table, depth - 1, -Infinity, -floor, budget));
    best = Math.max(best, value);
    return { ...move, value };
  });
}

/** 选一步，返回 { slot, cell }。table 用完和传进来时一样。 */
export function chooseMove(table, level, rand = Math.random) {
  const side = sideToMove(table);
  const { depth, solve, noise, shape } = LEVELS[level];
  const left = 9 - table.turn;
  const budget = { nodes: 0, until: performance.now() + MAX_MS };

  let moves = ordered(table, side);
  for (const move of moves) move.value = tryMove(table, side, move, () => evaluate(table, side, shape));

  const target = left <= solve ? left : Math.min(depth, left);
  try {
    for (let step = 2; step <= target; step += 1) {
      moves = scoreMoves(table, side, moves, step, noise, budget).sort((a, b) => b.value - a.value);
    }
  } catch (error) {
    if (error !== STOP) throw error;
  }

  let best = null;
  for (const move of moves) {
    const value = move.value + (rand() + rand() - 1) * noise * 2;
    if (!best || value > best.value) best = { slot: move.slot, cell: move.cell, value };
  }
  return { slot: best.slot, cell: best.cell };
}
