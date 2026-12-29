/**
 * 棋盘规则：落子、翻面、结算。纯函数，不碰数据库、时间和随机数，电脑搜索和正式对局用同一份。
 *
 * 一次落子的先后：放下棋子 → 重算共鸣 → 同数 → 加算 → 普通比大小 → 连锁一轮一轮翻完。
 * 同一枚棋子只翻一次，记在最先翻它的那条上。点数一律用加成后的。
 * 先手的第一枚棋子在盘上满 SHIELD_TURNS 枚之前不会被翻：后手最后多一张牌可选，模拟下来占便宜，用这一条补平。
 */
export const RULES = {
  same: { name: '同数', text: '两条以上的边与相邻棋子点数相等，就把这些棋子翻过来，还能连锁。' },
  plus: { name: '加算', text: '两处以上相接的两边之和相等，就把这些棋子翻过来，还能连锁。' },
  reverse: { name: '逆位', text: '点数小的翻点数大的。' },
  ace: { name: '破王', text: '1 能翻 A。和逆位一起时，改成 A 能翻 1。' },
  echo: { name: '共鸣', text: '盘上每多一枚同阵营的棋子，这个阵营的棋子四边都 +1。' },
  terrain: { name: '地形', text: '标记格上，对应职业四边 +1，其他职业四边 -1。' },
  hidden: { name: '暗手', text: '双方各盖两张手牌，打出来才亮。' },
};
export const RULE_CODES = Object.keys(RULES);

const EDGE_MAX = 10;
const SHIELD_TURNS = 6;
export const SHIELD_TEXT = `先手的第一枚棋子，前 ${SHIELD_TURNS} 手不会被翻。`;
/** 每格的相邻格：[朝向, 格子]，朝向 0 上 1 右 2 下 3 左。 */
export const NEIGHBORS = Array.from({ length: 9 }, (_, cell) => {
  const row = Math.floor(cell / 3);
  const col = cell % 3;
  return [
    row > 0 && [0, cell - 3],
    col < 2 && [1, cell + 1],
    row < 2 && [2, cell + 3],
    col > 0 && [3, cell - 1],
  ].filter(Boolean);
});
const facing = (dir) => (dir + 2) % 4;

/** hands 是双方手牌，每格是一张牌或 null（打掉了）；terrain 是九格的职业标记，没有就是空串。 */
export function createTable({ hands, rules = [], terrain = [], first = 0 }) {
  const flags = Object.fromEntries(RULE_CODES.map((code) => [code, rules.includes(code)]));
  return {
    cells: Array(9).fill(null),
    hands: hands.map((hand) => [...hand]),
    rules: flags,
    terrain: Array.from({ length: 9 }, (_, cell) => (flags.terrain && terrain[cell]) || ''),
    first,
    turn: 0,
  };
}

/** 现在轮到哪一方，下满了返回 -1。 */
export const sideToMove = (table) => (table.turn >= 9 ? -1 : (table.first + table.turn) % 2);

const NO_BOOST = Object.freeze(Array(9).fill(0));
/** 每格棋子四边的加成（地形加共鸣），空格是 0。 */
export function boostsOf(table) {
  if (!table.rules.echo && !table.rules.terrain) return NO_BOOST;
  return table.cells.map((piece, cell) => {
    if (!piece) return 0;
    let boost = 0;
    if (table.terrain[cell]) boost += table.terrain[cell] === piece.card.profession ? 1 : -1;
    if (table.rules.echo && piece.card.team) {
      for (const other of table.cells) if (other && other !== piece && other.card.team === piece.card.team) boost += 1;
    }
    return boost;
  });
}

const clamp = (value) => (value < 1 ? 1 : value > EDGE_MAX ? EDGE_MAX : value);
export const edgesAt = (table, cell, boosts = boostsOf(table)) => (
  table.cells[cell].card.edges.map((edge) => clamp(edge + boosts[cell]))
);

/** 点数 a 能不能翻掉点数 b。 */
export function beats(rules, a, b) {
  if (rules.reverse) return a < b || (rules.ace && a === EDGE_MAX && b === 1);
  return a > b || (rules.ace && a === 1 && b === EDGE_MAX);
}

/** cell 四周有棋子的地方：对面的格子、自己这条边和对方那条边的点数。 */
function contactsOf(table, cell, boosts) {
  const mine = table.cells[cell].card.edges;
  const out = [];
  for (const [dir, at] of NEIGHBORS[cell]) {
    const other = table.cells[at];
    if (!other) continue;
    out.push({
      at,
      a: clamp(mine[dir] + boosts[cell]),
      b: clamp(other.card.edges[facing(dir)] + boosts[at]),
    });
  }
  return out;
}

const sameContacts = (contacts) => {
  const equal = contacts.filter(({ a, b }) => a === b);
  return equal.length > 1 ? equal : [];
};
const plusContacts = (contacts) => (
  contacts.filter((one) => contacts.some((other) => other !== one && other.a + other.b === one.a + one.b))
);

/** 这枚棋子现在是不是还护着。落子会先把 turn 加一，所以第 SHIELD_TURNS 手仍然翻不动它。 */
const shielded = (table, cell) => table.cells[cell].opener && table.turn <= SHIELD_TURNS;

/** 给界面标记用：对方下一手还翻不动它。 */
export const hasShield = (table, cell) => table.cells[cell].opener && table.turn < SHIELD_TURNS;

/** 落子后翻面，返回按先后排好的每一批 { reason, from, cells }。 */
function settle(table, cell) {
  const { cells, rules } = table;
  const { side } = cells[cell];
  const boosts = boostsOf(table);
  const waves = [];
  const flip = (reason, from, contacts) => {
    const hit = contacts.filter(({ at }) => cells[at].side !== side && !shielded(table, at)).map(({ at }) => at);
    for (const at of hit) cells[at].side = side;
    if (hit.length) waves.push({ reason, from, cells: hit });
    return hit;
  };
  const wins = ({ a, b }) => beats(rules, a, b);

  const contacts = contactsOf(table, cell, boosts);
  let queue = [];
  if (rules.same) queue.push(...flip('same', cell, sameContacts(contacts)));
  if (rules.plus) queue.push(...flip('plus', cell, plusContacts(contacts)));
  flip('normal', cell, contacts.filter(wins));

  while (queue.length) {
    const next = [];
    for (const from of queue) next.push(...flip('chain', from, contactsOf(table, from, boosts).filter(wins)));
    queue = next;
  }
  return waves;
}

/** 把 side 的第 slot 张手牌放到 cell，直接改 table，返回翻面的批次。合不合法由调用方先查。 */
export function playCard(table, side, slot, cell) {
  table.cells[cell] = { card: table.hands[side][slot], side, opener: table.turn === 0 };
  table.hands[side][slot] = null;
  table.turn += 1;
  return settle(table, cell);
}

/** 撤回刚才那一步，给电脑搜索用。 */
export function undoCard(table, side, slot, cell, waves) {
  for (const wave of waves) {
    for (const at of wave.cells) table.cells[at].side = 1 - side;
  }
  table.hands[side][slot] = table.cells[cell].card;
  table.cells[cell] = null;
  table.turn -= 1;
}

/** 双方各有几张：盘面加手里剩下的。 */
export function scoreOf(table) {
  const score = table.hands.map((hand) => hand.filter(Boolean).length);
  for (const piece of table.cells) if (piece) score[piece.side] += 1;
  return score;
}
