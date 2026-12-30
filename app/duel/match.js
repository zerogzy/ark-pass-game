/**
 * 一局对弈：开局、走一步、给前端看的局面。纯数据进出，不碰数据库和发奖。
 *
 * 玩家永远是 0 方（me），对手是 1 方（foe）。整局存成 JSON，点数开局时就写进去，之后卡没了也照样下完。
 * 对手盖着的牌只在 viewOf 里过滤，任何要发出去的东西都从 viewOf 和事件里拿，不要直接发 match。
 */
import { HttpError } from '../errors.js';
import { UNKNOWN, chooseMove } from './ai.js';
import { duelCard } from './points.js';
import { boostsOf, createTable, edgesAt, playCard, scoreOf, sideToMove, winnerOf } from './rules.js';
import { shuffled } from './seed.js';

const ME = 0;
const FOE = 1;
const SIDES = ['me', 'foe'];
const COVERED = 2;

const handCard = (key) => {
  const { edges, team, profession } = duelCard(key);
  return { key, edges, team, profession };
};

/** 对手摆在外面的那张 cover 一开始就给玩家看过，不拿来盖。 */
function coverSlots(hands, cover, rand) {
  return hands.map((hand, side) => {
    const slots = [0, 1, 2, 3, 4].filter((slot) => side === ME || hand[slot].key !== cover);
    return shuffled(slots, rand).slice(0, COVERED).sort();
  });
}

/**
 * 开一局。foe 是 { name, key, deck, level, lines, bot, avatar }，key 是对手的门面，loans 是玩家借来的牌。
 * 对手先手时已经走了第一步，返回 { match, events }。
 */
export function openMatch({ id, mode, ref, deck, loans, foe, rules, terrain, now }, rand = Math.random) {
  const { deck: foeDeck, ...face } = foe;
  const hands = [deck, shuffled(foeDeck, rand)].map((keys) => keys.map(handCard));
  const match = {
    id,
    mode,
    ref,
    foe: face,
    rules,
    deck,
    loans,
    covered: rules.includes('hidden') ? coverSlots(hands, foe.key, rand) : [[], []],
    table: createTable({ hands, rules, terrain, first: rand() < 0.5 ? ME : FOE }),
    result: null,
    created_at: now,
  };
  return { match, events: foeTurn(match, rand) };
}

/** 落子并记下先后发生的事：放下、共鸣让别的棋子变了点数、一批批翻面。 */
function place(match, side, slot, cell) {
  const { table } = match;
  const { key } = table.hands[side][slot];
  const before = boostsOf(table);
  const waves = playCard(table, side, slot, cell);
  const after = boostsOf(table);

  const events = [{
    type: 'place',
    side: SIDES[side],
    slot,
    cell,
    key,
    edges: edgesAt(table, cell, after),
    boost: after[cell],
  }];
  const changed = [...after.keys()].filter((at) => at !== cell && after[at] !== before[at]);
  if (changed.length) {
    events.push({ type: 'boost', cells: changed.map((at) => ({ cell: at, edges: edgesAt(table, at, after), boost: after[at] })) });
  }
  for (const wave of waves) events.push({ type: 'flip', side: SIDES[side], ...wave });
  return events;
}

/** 电脑能看到的局面：玩家盖着的牌换成 UNKNOWN，真牌根本不传进去。 */
function foeSight({ table, covered }) {
  const mine = table.hands[ME].map((card, slot) => (card && covered[ME].includes(slot) ? UNKNOWN : card));
  return { ...table, cells: table.cells.map((piece) => piece && { ...piece }), hands: [mine, [...table.hands[FOE]]] };
}

function foeTurn(match, rand) {
  if (sideToMove(match.table) !== FOE) return [];
  const { slot, cell } = chooseMove(foeSight(match), match.foe.level, rand);
  return place(match, FOE, slot, cell);
}

const inRange = (value, end) => Number.isInteger(value) && value >= 0 && value < end;

/** 玩家走一步，电脑接着走，返回这一回合的事件。下满时调用方负责结算。 */
export function takeTurn(match, slot, cell, rand = Math.random) {
  const { table } = match;
  if (!inRange(slot, 5) || !table.hands[ME][slot]) throw new HttpError(400, '这张牌已经打出去了。');
  if (!inRange(cell, 9) || table.cells[cell]) throw new HttpError(400, '这一格不能落子。');
  const events = place(match, ME, slot, cell);
  events.push(...foeTurn(match, rand));
  return events;
}

export const isFull = (match) => sideToMove(match.table) < 0;

/** 下满后的结果，从玩家角度说；reason 是 flips 表示张数一样、靠最后翻子分的胜负。 */
export function outcomeOf({ table }) {
  const [mine, theirs] = scoreOf(table);
  return { outcome: winnerOf(table) === ME ? 'win' : 'lose', reason: mine === theirs ? 'flips' : 'full' };
}

const scoreView = (table) => {
  const [me, foe] = scoreOf(table);
  return { me, foe };
};
export const matchScore = (match) => scoreView(match.table);

/** 发给前端的完整局面，凭它就能重画。打掉的手牌不再列出，对手盖着的只有 slot。 */
export function viewOf(match) {
  const { table, covered, loans } = match;
  const boosts = boostsOf(table);
  const { level, lines, ...foe } = match.foe;
  const handOf = (side, more) => table.hands[side].flatMap((card, slot) => (card ? [more(card, slot)] : []));
  const next = sideToMove(table);

  return {
    id: match.id,
    mode: match.mode,
    ref: match.mode === 'arena' ? null : match.ref,
    deck: match.deck || null,
    foe: { ...foe, line: lines?.start || '' },
    rules: match.rules,
    terrain: table.terrain,
    first: SIDES[table.first],
    turn: table.turn,
    next: match.result || next < 0 ? null : SIDES[next],
    board: table.cells.map((piece, cell) => piece && {
      side: SIDES[piece.side],
      key: piece.card.key,
      edges: edgesAt(table, cell, boosts),
      boost: boosts[cell],
    }),
    hand: handOf(ME, (card, slot) => ({
      slot,
      key: card.key,
      edges: card.edges,
      loan: loans.includes(card.key),
      covered: covered[ME].includes(slot),
    })),
    foe_hand: handOf(FOE, (card, slot) => (
      covered[FOE].includes(slot) ? { slot, covered: true } : { slot, key: card.key, edges: card.edges, covered: false }
    )),
    score: scoreView(table),
    tie: SIDES[table.lastFlip],
    result: match.result,
  };
}
