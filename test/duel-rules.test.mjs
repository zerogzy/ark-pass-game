/**
 * 九宫对弈的规则测试：每条规约、它们的组合和连锁先后，以及电脑只看得见该看的。npm test 运行。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { UNKNOWN, chooseMove } from '../app/duel/ai.js';
import { buildDeck } from '../app/duel/builder.js';
import { duelCard } from '../app/duel/points.js';
import { beats, boostsOf, createTable, edgesAt, playCard, scoreOf, sideToMove, undoCard, winnerOf } from '../app/duel/rules.js';
import { seededRandom } from '../app/duel/seed.js';

const card = (edges, team = '', profession = 'tank') => ({ key: 'x', edges, team, profession });
const flat = (value, team, profession) => card([value, value, value, value], team, profession);

/** 摆好盘面再落子。board 是 { 格子: [方, 牌] }，方 0 是落子的一方；turn 从 2 起，免得算成先手的第一枚。 */
function drop(cell, mine, board, rules = [], terrain = []) {
  const table = createTable({ hands: [[mine], []], rules, terrain });
  for (const [at, [side, piece]] of Object.entries(board)) table.cells[at] = { side, card: piece };
  table.turn = 2;
  const waves = playCard(table, 0, 0, cell);
  return { table, waves, short: waves.map((wave) => `${wave.reason}:${wave.from}>${wave.cells}`) };
}
const sidesOf = (table) => table.cells.map((piece) => (piece ? piece.side : '.')).join('');

test('普通：大的翻小的，相等不翻，只翻相接的对方棋子', () => {
  const { table, short } = drop(4, card([5, 6, 7, 8]), { 1: [1, flat(4)], 5: [1, flat(6)], 7: [1, flat(9)], 3: [0, flat(1)], 0: [1, flat(1)] });
  assert.deepEqual(short, ['normal:4>1']);
  assert.equal(sidesOf(table), '10.001.1.');
});

test('普通：比的是相对的两条边，翻过来的不会连锁', () => {
  const { short } = drop(3, card([1, 5, 1, 1]), { 4: [1, card([9, 9, 9, 4])], 5: [1, flat(1)] });
  assert.deepEqual(short, ['normal:3>4']);
});

test('同数：两边以上相等才触发，自己的棋子也能凑数，但只翻对方的', () => {
  const board = { 1: [1, flat(5)], 5: [0, flat(5)], 7: [1, flat(9)] };
  assert.deepEqual(drop(4, flat(5), board, ['same']).short, ['same:4>1']);
  assert.deepEqual(drop(4, flat(5), board).short, []);
  assert.deepEqual(drop(4, flat(5), { 1: [1, flat(5)] }, ['same']).short, []);
});

test('加算：两处以上的和相等，和不同的那处不算', () => {
  const mine = card([2, 4, 3, 1]);
  const board = { 1: [1, flat(8)], 5: [1, flat(6)], 7: [1, flat(9)] };
  assert.deepEqual(drop(4, mine, board, ['plus']).short, ['plus:4>1,5']);
  assert.deepEqual(drop(4, mine, board).short, []);
});

test('连锁：同数翻来的棋子接着按普通规则翻旁边的，一轮一轮往外', () => {
  const board = {
    1: [1, card([5, 9, 5, 5])],
    3: [1, card([5, 5, 5, 5])],
    2: [1, card([5, 5, 8, 3])],
    5: [1, card([7, 5, 5, 9])],
  };
  const { table, short } = drop(4, card([5, 1, 1, 5]), board, ['same']);
  assert.deepEqual(short, ['same:4>1,3', 'chain:1>2', 'chain:2>5']);
  assert.deepEqual(scoreOf(table), [5, 0]);
});

test('先后：同数、加算、普通、连锁依次来，同一枚只翻一次', () => {
  const board = {
    1: [1, card([5, 5, 6, 5])],
    3: [1, card([9, 6, 5, 5])],
    0: [1, flat(2)],
    5: [1, flat(1)],
    7: [1, card([7, 5, 5, 5])],
  };
  const { short } = drop(4, card([6, 9, 5, 6]), board, ['same', 'plus']);
  assert.deepEqual(short, ['same:4>1,3', 'plus:4>7', 'normal:4>5', 'chain:1>0']);
});

test('逆位和破王：小翻大；1 翻 A；一起用时 A 翻 1', () => {
  assert.deepEqual(drop(0, flat(3), { 1: [1, flat(7)], 3: [1, flat(2)] }, ['reverse']).short, ['normal:0>1']);
  assert.deepEqual(drop(0, flat(1), { 1: [1, flat(10)], 3: [1, flat(9)] }, ['ace']).short, ['normal:0>1']);
  assert.equal(beats({ ace: true }, 10, 1), true);
  assert.equal(beats({ ace: true, reverse: true }, 10, 1), true);
  assert.equal(beats({ ace: true, reverse: true }, 10, 2), false);
});

test('共鸣：双方的同阵营都算，自己不算，落子后马上生效，最高到 10', () => {
  const board = { 1: [1, flat(6, 'lgd')], 8: [1, flat(10, 'lgd')], 6: [1, flat(5, 'yan')] };
  const { table, short } = drop(4, flat(7, 'lgd'), board, ['echo']);
  assert.deepEqual(boostsOf(table), [0, 2, 0, 0, 2, 0, 0, 0, 2]);
  assert.deepEqual(edgesAt(table, 8), [10, 10, 10, 10]);
  assert.deepEqual(short, ['normal:4>1']);
  assert.deepEqual(boostsOf(drop(4, flat(7), { 1: [1, flat(6)] }, ['echo']).table)[4], 0);
});

test('地形：对应职业 +1，其他职业 -1，最低到 1；没有这条规约时标记不起作用', () => {
  const marks = ['', '', '', '', 'sniper'];
  const board = { 1: [1, flat(6)] };
  assert.deepEqual(drop(4, flat(6, '', 'sniper'), board, ['terrain'], marks).short, ['normal:4>1']);
  assert.deepEqual(drop(4, flat(7, '', 'medic'), board, ['terrain'], marks).short, []);
  assert.deepEqual(edgesAt(drop(4, flat(1), {}, ['terrain'], marks).table, 4), [1, 1, 1, 1]);
  assert.deepEqual(drop(4, flat(7), board, [], marks).short, ['normal:4>1']);
});

test('组合：同数按加成后的点数算，逆位下连锁也是小翻大', () => {
  const marks = ['', '', '', '', 'tank'];
  const board = { 1: [1, flat(6)], 3: [1, flat(6)] };
  assert.deepEqual(drop(4, flat(5), board, ['same', 'terrain'], marks).short, ['same:4>1,3']);
  const chain = { 1: [1, flat(5)], 3: [1, flat(5)], 2: [1, flat(8)], 0: [1, flat(3)] };
  assert.deepEqual(drop(4, flat(5), chain, ['same', 'reverse']).short, ['same:4>1,3', 'chain:1>2']);
});

/** 下满的棋盘：先手（0 方）占 mine 格，手里各剩几张由 left 定。 */
function finished(mine, left, more = {}) {
  const table = createTable({ hands: left.map((count) => Array(count).fill(flat(1))) });
  table.cells = Array.from({ length: 9 }, (_, cell) => ({ card: flat(1), side: cell < mine ? 0 : 1 }));
  return Object.assign(table, { turn: 9 }, more);
}

test('胜负：张数多的赢；一样多时最后翻子的一方赢', () => {
  assert.equal(winnerOf(finished(6, [0, 1], { lastFlip: 1 })), 0);
  assert.equal(winnerOf(finished(4, [0, 1], { lastFlip: 0 })), 1);
  assert.equal(winnerOf(finished(5, [0, 1], { lastFlip: 0 })), 0);
  assert.equal(winnerOf(finished(5, [0, 1], { lastFlip: 1 })), 1);
});

test('最后翻子：开局算先手的，翻到子才换手，没翻到不变', () => {
  for (const first of [0, 1]) {
    const table = createTable({ hands: [Array(5).fill(flat(5)), Array(5).fill(flat(5))], first });
    for (let cell = 0; cell < 9; cell += 1) playCard(table, sideToMove(table), Math.floor(cell / 2), cell);
    assert.deepEqual([scoreOf(table), winnerOf(table)], [[5, 5], first]);
  }
  const table = createTable({ hands: [[flat(1), flat(1)], [flat(9), flat(9)]] });
  const holders = [[0, 0, 4], [1, 0, 1], [0, 1, 8], [1, 1, 6]].map(([side, slot, cell]) => {
    playCard(table, side, slot, cell);
    return table.lastFlip;
  });
  assert.deepEqual(holders, [0, 1, 1, 1]);
});

test('撤回一步后局面和原来一模一样', () => {
  const rand = seededRandom('undo');
  const hands = [0, 1].map(() => buildDeck(rand).map(duelCard));
  const table = createTable({ hands, rules: ['same', 'plus', 'echo'] });
  while (sideToMove(table) >= 0) {
    const side = sideToMove(table);
    const before = JSON.stringify(table);
    const move = chooseMove(table, 2, rand);
    assert.equal(JSON.stringify(table), before);
    const { lastFlip } = table;
    undoCard(table, side, move.slot, move.cell, playCard(table, side, move.slot, move.cell), lastFlip);
    assert.equal(JSON.stringify(table), before);
    playCard(table, side, move.slot, move.cell);
  }
  assert.equal(scoreOf(table)[0] + scoreOf(table)[1], 10);
});

test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖', () => {
  const rand = seededRandom('ai');
  const costs = [];
  for (let level = 1; level <= 4; level += 1) {
    const hands = [0, 1].map(() => buildDeck(rand).map(duelCard));
    hands[1] = hands[1].map((one, slot) => (slot < 2 ? UNKNOWN : one));
    const table = createTable({ hands, rules: ['plus'] });
    for (let i = 0; i < 9; i += 1) {
      const side = sideToMove(table);
      const started = performance.now();
      const { slot, cell } = chooseMove(table, level, rand);
      costs.push(performance.now() - started);
      assert.ok(table.hands[side][slot] && !table.cells[cell]);
      playCard(table, side, slot, cell);
    }
  }
  // 测试机可能正忙，看中位数，不看偶尔的抖动。
  assert.ok(costs.sort((a, b) => a - b)[Math.floor(costs.length / 2)] < 40);
});

test('电脑：能一步定胜负时不会放过', () => {
  const table = createTable({ hands: [[flat(9), flat(1)], [flat(5)]] });
  [1, 0, 1, 0, 1, 0, 1].forEach((side, cell) => {
    table.cells[cell] = { side, card: flat(5) };
  });
  table.turn = 8;
  table.cells[7] = { side: 1, card: flat(5) };
  assert.deepEqual(chooseMove(table, 4), { slot: 0, cell: 8 });
});

test('最后一手追成平分：翻子的一方赢', () => {
  const table = createTable({ hands: [[flat(6)], []] });
  // 最后一手翻一枚，正好追成 5 比 5。
  const sides = [0, 0, null, 0, 1, 1, 1, 1, 1];
  table.cells = sides.map((side, cell) => side !== null && { side, card: flat(cell === 5 ? 5 : 9) });
  table.cells[2] = null;
  Object.assign(table, { turn: 8, lastFlip: 1 });
  table.hands[1] = [flat(1)];
  assert.deepEqual(chooseMove(table, 4), { slot: 0, cell: 2 });
  playCard(table, 0, 0, 2);
  assert.deepEqual([scoreOf(table), winnerOf(table)], [[5, 5], 0]);
});
