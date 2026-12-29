// 棋盘规则的前端版：落子前预览会翻哪几格，落子后不等服务器先演出来。和 app/duel/rules.js 的结果必须一致，test/duel-ui.test.mjs 逐步比对。
// 局面 view 就是接口里的 match：board 里的 edges 已经带加成，算之前用 info(key) 换回牌面原来的点数。

const EDGE_MAX = 10;
/** 每格的相邻格：[朝向, 格子]，朝向 0 上 1 右 2 下 3 左。 */
export const NEIGHBORS = Array.from({ length: 9 }, (_, cell) => [
  cell > 2 && [0, cell - 3],
  cell % 3 < 2 && [1, cell + 1],
  cell < 6 && [2, cell + 3],
  cell % 3 > 0 && [3, cell - 1],
].filter(Boolean));

const facing = (dir) => (dir + 2) % 4;
const clamp = (value) => Math.min(EDGE_MAX, Math.max(1, value));

/** 每格的加成：地形对上职业 +1、对不上 -1，共鸣时盘上每多一枚同阵营的 +1。 */
function boostsOf(cells, rules, terrain) {
  const teams = {};
  for (const piece of cells) if (piece?.team) teams[piece.team] = (teams[piece.team] || 0) + 1;
  return cells.map((piece, cell) => {
    if (!piece) return 0;
    const mark = rules.includes('terrain') && terrain[cell];
    const ground = mark ? (mark === piece.profession ? 1 : -1) : 0;
    return ground + (rules.includes('echo') && piece.team ? teams[piece.team] - 1 : 0);
  });
}

function beats(rules, a, b) {
  const ace = rules.includes('ace');
  if (rules.includes('reverse')) return a < b || (ace && a === EDGE_MAX && b === 1);
  return a > b || (ace && a === 1 && b === EDGE_MAX);
}

/**
 * side 把 key 放到 cell 会发生什么，返回的事件和接口的一样（place、boost、flip），不改 view。
 * info(key) 给出 { edges, team, profession }。
 */
export function playOut(view, side, key, cell, info) {
  const { rules, terrain } = view;
  const cells = view.board.map((piece) => piece && { ...info(piece.key), side: piece.side });
  const before = boostsOf(cells, rules, terrain);
  cells[cell] = { ...info(key), side };
  const boosts = boostsOf(cells, rules, terrain);
  const edgesAt = (at) => cells[at].edges.map((edge) => clamp(edge + boosts[at]));

  const events = [{ type: 'place', side, cell, key, edges: edgesAt(cell), boost: boosts[cell] }];
  const changed = boosts.flatMap((boost, at) => (at !== cell && boost !== before[at] ? [{ cell: at, edges: edgesAt(at), boost }] : []));
  if (changed.length) events.push({ type: 'boost', cells: changed });

  const contactsOf = (from) => NEIGHBORS[from].flatMap(([dir, at]) => (
    cells[at] ? [{ at, a: edgesAt(from)[dir], b: edgesAt(at)[facing(dir)] }] : []
  ));
  const flip = (reason, from, contacts) => {
    const hit = contacts.map(({ at }) => at).filter((at) => cells[at].side !== side);
    for (const at of hit) cells[at].side = side;
    if (hit.length) events.push({ type: 'flip', side, reason, from, cells: hit });
    return hit;
  };
  const wins = ({ a, b }) => beats(rules, a, b);

  const contacts = contactsOf(cell);
  let queue = [];
  if (rules.includes('same')) {
    const equal = contacts.filter(({ a, b }) => a === b);
    if (equal.length > 1) queue.push(...flip('same', cell, equal));
  }
  if (rules.includes('plus')) {
    const paired = contacts.filter((one) => contacts.some((other) => other !== one && other.a + other.b === one.a + one.b));
    queue.push(...flip('plus', cell, paired));
  }
  flip('normal', cell, contacts.filter(wins));

  while (queue.length) queue = queue.flatMap((from) => flip('chain', from, contactsOf(from).filter(wins)));
  return events;
}

/** 把一件事记进 view：棋盘、手牌、比分、同分归谁。画面照着事件演，数据也照着事件走。 */
export function applyEvent(view, event) {
  const { board, score } = view;
  if (event.type === 'place') {
    board[event.cell] = { side: event.side, key: event.key, edges: event.edges, boost: event.boost };
    const hand = event.side === 'me' ? 'hand' : 'foe_hand';
    view[hand] = view[hand].filter(({ slot }) => slot !== event.slot);
    view.turn += 1;
  } else if (event.type === 'boost') {
    for (const { cell, edges, boost } of event.cells) Object.assign(board[cell], { edges, boost });
  } else if (event.type === 'flip') {
    for (const cell of event.cells) board[cell].side = event.side;
    score[event.side] += event.cells.length;
    score[event.side === 'me' ? 'foe' : 'me'] -= event.cells.length;
    view.tie = event.side;
  }
  return view;
}

/** 下满后哪一方赢，练习局用；正式对局以服务器的为准。 */
export const winnerOf = ({ score, tie }) => (score.me === score.foe ? tie : score.me > score.foe ? 'me' : 'foe');
