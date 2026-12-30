/**
 * 一层的路线：11 排节点加最后的首领，每次选相邻的一个。
 * 第一排都是作战，正中一排都是宝箱，首领前一排都是休整；中间按权重排，避开连着的重复，每层保证有行商、强敌和际遇。
 */
import { pickWeighted, random, randomInt, shuffle } from './rng.js';

export const ROWS = 11;
/** 宝箱那一排，走哪条路都会经过。 */
export const CHEST_ROW = 5;
const COLS = 5;
const PATHS = 4;
const WEIGHTS = { battle: 38, event: 28, elite: 14, shop: 12, rest: 10 };

/** 走出几条不交叉的路，返回 { "行-列": 下一排的列 } 。 */
function walk(run) {
  const edges = new Map();
  const starts = shuffle(run, [0, 1, 2, 3, 4]).slice(0, 3);
  while (starts.length < PATHS) starts.push(randomInt(run, 0, COLS - 1));
  for (const start of starts) {
    let col = start;
    for (let row = 0; row < ROWS; row += 1) {
      const key = `${row}-${col}`;
      if (!edges.has(key)) edges.set(key, new Set());
      if (row === ROWS - 1) break;
      const options = [col - 1, col, col + 1].filter((next) => next >= 0 && next < COLS && !crosses(edges, row, col, next));
      const next = options[Math.floor(random(run) * options.length)];
      edges.get(key).add(next);
      col = next;
    }
  }
  return edges;
}

/** 隔壁那条路有没有正好反着斜过来。 */
const crosses = (edges, row, col, next) => next !== col && Boolean(edges.get(`${row}-${next}`)?.has(col));

function allowed(node, parents, eliteFrom) {
  const kinds = new Set(Object.keys(WEIGHTS));
  if (node.row < eliteFrom) kinds.delete('elite');
  if (node.row === 1) ['shop', 'rest'].forEach((kind) => kinds.delete(kind));
  if (node.row === ROWS - 2 || node.row === CHEST_ROW - 1) kinds.delete('rest');
  for (const parent of parents) {
    if (parent.kind !== 'battle') kinds.delete(parent.kind);
    else if (parent.afterBattle) kinds.delete('battle');
  }
  return kinds;
}

/** 给每个节点定类型。排不下去或缺东西就返回 null，由外面重来。 */
function assign(run, nodes, eliteEarly) {
  const eliteFrom = eliteEarly ? 1 : 3;
  for (const node of nodes) {
    const parents = nodes.filter((other) => other.row === node.row - 1 && other.next.includes(node.id));
    if (node.row === 0) node.kind = 'battle';
    else if (node.row === ROWS - 1) node.kind = 'rest';
    else if (node.row === CHEST_ROW) node.kind = 'chest';
    else {
      const kinds = allowed(node, parents, eliteFrom);
      // 同一个岔口的几条路尽量不一样。
      const siblings = new Set(parents.flatMap((parent) => parent.next).map((id) => nodes.find((other) => other.id === id).kind));
      const fresh = [...kinds].filter((kind) => !siblings.has(kind));
      const list = fresh.length ? fresh : [...kinds];
      if (!list.length) return null;
      node.kind = pickWeighted(run, list.map((kind) => [kind, WEIGHTS[kind] * (kind === 'elite' && eliteEarly ? 1.7 : 1)]));
    }
    node.afterBattle = node.kind === 'battle' && parents.some((parent) => parent.kind === 'battle');
  }
  const count = (kind) => nodes.filter((node) => node.kind === kind).length;
  return count('shop') >= 2 && count('elite') >= 2 && count('event') >= 3 ? nodes : null;
}

function layout(run) {
  const edges = walk(run);
  const nodes = [...edges].map(([id, next]) => {
    const [row, col] = id.split('-').map(Number);
    const targets = row === ROWS - 1 ? ['boss'] : [...next].sort().map((other) => `${row + 1}-${other}`);
    return { id, row, col, kind: '', next: targets };
  });
  return nodes.sort((a, b) => a.row - b.row || a.col - b.col);
}

/** boss 是这一层的首领：{ id, name, model }，进这一层就看得到。 */
export function createMap(run, { eliteEarly = 0 } = {}, boss = null) {
  let nodes = null;
  while (!nodes) nodes = assign(run, layout(run), eliteEarly);
  for (const node of nodes) delete node.afterBattle;
  return { nodes: [...nodes, { id: 'boss', row: ROWS, col: 2, kind: 'boss', next: [] }], at: null, path: [], boss };
}

/** 现在能走的节点。 */
export function nextNodes(map) {
  if (!map.at) return map.nodes.filter((node) => node.row === 0).map((node) => node.id);
  return map.nodes.find((node) => node.id === map.at).next;
}

/** 这张图上走过的节点种类，按先后排。 */
export const walked = ({ nodes, path }) => path.map((id) => nodes.find((node) => node.id === id).kind);
