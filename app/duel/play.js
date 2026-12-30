/** 对弈的接口实现：大厅、组牌、开局、走一步、认输。规则和电脑在 match.js，这里管存档、去重和发奖。 */
import { withTransaction } from '../db.js';
import { HttpError } from '../errors.js';
import { weekKey } from '../market.js';
import { balanceOf, payReward, rewardUsed } from '../play/rewards.js';
import { dayStringShanghai, nowSec, randomToken, sha256Hex } from '../util.js';
import { arenaOffers, arenaRank, arenaStanding, claimSeason, pickRival, seasonOpen, seasonPrize, settleArena } from './arena.js';
import { checkDeck, decksView, editDeck, holdings, ownedKeys, setDefense } from './decks.js';
import { CHAPTERS, KEEPERS, keeperById, seasonRules, todayMatch } from './keepers.js';
import { isFull, matchScore, openMatch, outcomeOf, takeTurn, viewOf } from './match.js';
import { loadMatch, loadPlayer, matchOpen, saveMatch, savePlayer } from './store.js';
import { REWARDS } from './values.js';

/** 守擂人依次解锁：第一位直接能打，后面的要先赢过前一位。 */
const isOpen = (row, index) => index === 0 || Boolean(row.keepers[KEEPERS[index - 1].id]);
const beatenEver = (row) => Object.keys(row.keepers).length;
const beatenThisWeek = (row, week) => KEEPERS.filter((one) => row.keepers[one.id] === week).length;

const faceOf = ({ id, key, name, level, lines, rules, terrain }) => ({ id, key, name, level, line: lines.start, rules, terrain });

const chaptersView = (row, week) => CHAPTERS.map((chapter) => ({
  ...chapter,
  keepers: KEEPERS.flatMap((one, index) => (one.chapter !== chapter.id ? [] : [{
    ...faceOf(one),
    open: isOpen(row, index),
    cleared: Boolean(row.keepers[one.id]),
    beaten: row.keepers[one.id] === week,
    reward: REWARDS.keepers[index],
  }])),
}));

const activeView = (saved) => {
  if (!saved || saved.match.result) return null;
  const { id, mode, foe, table } = saved.match;
  return { id, mode, name: foe.name, key: foe.key, turn: table.turn };
};

/** 大厅要的全部内容。 */
export async function duelHome(session, _body, now = nowSec()) {
  return withTransaction(async (conn) => {
    const row = await loadPlayer(conn, session.player_id, now);
    const day = dayStringShanghai(now);
    const week = weekKey(now);
    const { owned, balance } = await holdings(conn, session.player_id);
    const today = await rewardUsed(conn, session, 'duel_today', day);
    const arena = await rewardUsed(conn, session, 'duel_arena', day);

    return {
      now,
      active: activeView(await loadMatch(conn, session.player_id, now)),
      owned: [...owned],
      decks: decksView(row.decks, owned),
      defense: row.defense,
      chapters: chaptersView(row, week),
      week: { beaten: beatenThisWeek(row, week), total: KEEPERS.length },
      today: { ...faceOf(todayMatch(day, beatenEver(row))), done: today.count > 0, reward: REWARDS.today },
      arena: {
        season: row.season,
        ...seasonRules(row.season),
        ...(await arenaStanding(conn, row)),
        paid: arena.count,
        paid_max: REWARDS.arena.limit,
        reward: REWARDS.arena.coins,
        guard: { wins: row.guard_wins, losses: row.guard_losses },
        prize: seasonPrize(row, now),
      },
      stats: { wins: row.wins, losses: row.losses },
      balance,
    };
  });
}

/** 改完自己那一行就存的接口共用；edit 返回要给前端的内容。 */
const withPlayer = (session, now, edit) => withTransaction(async (conn) => {
  const row = await loadPlayer(conn, session.player_id, now);
  const result = await edit(conn, row);
  await savePlayer(conn, row);
  return result;
});

export const saveDeck = (session, body, now = nowSec()) => withPlayer(session, now, async (conn, row) => {
  const owned = await ownedKeys(conn, session.player_id);
  editDeck(row, body, owned);
  return { decks: decksView(row.decks, owned), defense: row.defense };
});

export const saveDefense = (session, body, now = nowSec()) => withPlayer(session, now, async (_conn, row) => {
  setDefense(row, body);
  return { defense: row.defense };
});

export const duelArena = (session, body, now = nowSec()) => withPlayer(session, now, async (conn, row) => ({
  season: row.season,
  ...seasonRules(row.season),
  points: row.points,
  offers: await arenaOffers(conn, row, now, { refresh: body.refresh === true }),
}));

export const duelRank = (session, _body, now = nowSec()) => withPlayer(session, now, (conn, row) => arenaRank(conn, row));

export const claimPrize = (session, _body, now = nowSec()) => withPlayer(session, now, async (conn, row) => {
  if (!seasonPrize(row, now)) throw new HttpError(409, '没有可以领的赛季奖励。');
  const coins = await claimSeason(conn, session, row, now);
  return { coins, balance: await balanceOf(conn, session.player_id) };
});

/** 按玩法找对手，返回 { ref, foe, rules, terrain }。 */
async function findFoe(conn, row, { mode, target }, now) {
  if (mode === 'arena') return pickRival(conn, row, target, now);
  if (mode !== 'keeper' && mode !== 'today') throw new HttpError(400, '没有这种对局。');

  const found = mode === 'today' ? todayMatch(dayStringShanghai(now), beatenEver(row)) : keeperById(target);
  if (!found) throw new HttpError(400, '没有这位对手。');
  if (mode === 'keeper' && !isOpen(row, KEEPERS.indexOf(found))) throw new HttpError(409, '先赢下前一位守擂人。');
  const { id, name, key, deck, level, lines, rules, terrain } = found;
  return { ref: id, foe: { name, key, deck, level, lines, avatar: '', bot: true }, rules, terrain };
}

function readRequestId(body) {
  const id = typeof body.request_id === 'string' ? body.request_id.trim() : '';
  if (!id || id.length > 64) throw new HttpError(400, '缺少请求编号。');
  return id;
}

/** 开局。每人同时只有一局；同一个 request_id 重发，返回第一次的结果。 */
export async function startMatch(session, body, now = nowSec()) {
  const requestId = readRequestId(body);
  const requestHash = sha256Hex(JSON.stringify([body.mode, body.target, body.cards]));
  return withTransaction(async (conn) => {
    const row = await loadPlayer(conn, session.player_id, now);
    const saved = await loadMatch(conn, session.player_id, now);
    if (saved?.requestId === requestId) {
      if (saved.requestHash !== requestHash) throw new HttpError(409, '请求编号与内容不一致，请刷新后重试。');
      return saved.last.start ? saved.last.response : { events: [], match: viewOf(saved.match) };
    }
    if (saved && !saved.match.result) throw new HttpError(409, '还有一局没下完。');

    const loans = checkDeck(body.cards, await ownedKeys(conn, session.player_id));
    // 上赛季的奖励还没领就先发掉，不然这赛季打完会被盖掉。
    const prize = body.mode === 'arena' ? await claimSeason(conn, session, row, now) : 0;
    const found = await findFoe(conn, row, body, now);
    const { match, events } = openMatch({ id: randomToken(9), mode: body.mode, deck: body.cards, loans, now, ...found });
    const response = { events, match: viewOf(match), ...(prize && { prize, balance: await balanceOf(conn, session.player_id) }) };

    await savePlayer(conn, row);
    await saveMatch(conn, session.player_id, { match, last: { start: true, response }, requestId, requestHash }, now);
    return response;
  });
}

/** 正在下的或刚下完的那一局，断线回来用；一局都没开过时 match 是 null。 */
export async function currentMatch(session, _body, now = nowSec()) {
  return withTransaction(async (conn) => {
    const saved = await loadMatch(conn, session.player_id, now);
    return { match: saved && viewOf(saved.match) };
  });
}

/** 这一局赢了该发什么；period 用开局时定下的那一天，跨零点也算在原来那天。 */
function rewardOf(match, now) {
  if (match.mode === 'keeper') {
    const index = KEEPERS.findIndex((one) => one.id === match.ref);
    return { mode: `duel_keeper_${match.ref}`, period: weekKey(now), coins: REWARDS.keepers[index], limit: 1 };
  }
  if (match.mode === 'today') return { mode: 'duel_today', period: match.ref, coins: REWARDS.today, limit: 1 };
  return { mode: 'duel_arena', period: dayStringShanghai(now), ...REWARDS.arena };
}

const COUNTERS = { win: 'wins', lose: 'losses' };

/** 结算：记战绩、改积分、发奖，把结果写进 match，返回结束事件。 */
async function finish(conn, session, match, { outcome, reason }, now) {
  const row = await loadPlayer(conn, session.player_id, now);
  row[COUNTERS[outcome]] += 1;
  // 跨周下完的局会算进新赛季，下次换赛季就把待领的那份盖掉，所以先发。
  const prize = match.mode === 'arena' ? await claimSeason(conn, session, row, now) : 0;
  const points = match.mode === 'arena' ? await settleArena(conn, row, match, outcome) : null;

  let unlocked = null;
  let coins = 0;
  if (outcome === 'win') {
    if (match.mode === 'keeper') {
      const next = KEEPERS[KEEPERS.findIndex((one) => one.id === match.ref) + 1];
      if (next && !row.keepers[match.ref]) unlocked = next.id;
      row.keepers[match.ref] = weekKey(now);
    }
    coins = await payReward(conn, session, { ...rewardOf(match, now), now });
  }
  await savePlayer(conn, row);

  // 对手的话按对手的输赢取：玩家赢了，对手说的是输了那句。
  const line = match.foe.lines?.[outcome === 'win' ? 'lose' : 'win'] || '';
  match.result = { outcome, reason, score: matchScore(match), line, coins, prize, points, unlocked };
  return { type: 'end', ...match.result };
}

/** 取出进行中的这一局；last 对得上就说明是重发，直接给上次的结果。 */
async function openSaved(conn, session, body, same, now) {
  const saved = await loadMatch(conn, session.player_id, now);
  if (!saved || saved.match.id !== body.match_id) throw new HttpError(409, '这一局已经不在了，回大厅看看吧。');
  if (same(saved.last)) return { response: saved.last.response };
  if (saved.match.result) throw new HttpError(409, '这一局已经下完了。');
  return { saved };
}

async function respond(conn, session, saved, events, last, now) {
  const response = { events, match: viewOf(saved.match), balance: await balanceOf(conn, session.player_id) };
  await saveMatch(conn, session.player_id, { ...saved, last: { ...last, response } }, now);
  return response;
}

/** 走一步：body 是 { match_id, turn, hand, cell }，turn 是盘上已有几枚棋子。 */
export async function moveMatch(session, body, now = nowSec()) {
  const { turn, hand, cell } = body;
  return withTransaction(async (conn) => {
    const same = (last) => Number.isInteger(turn) && last.turn === turn && last.hand === hand && last.cell === cell;
    const { saved, response } = await openSaved(conn, session, body, same, now);
    if (response) return response;

    const { match } = saved;
    if (turn !== match.table.turn) throw new HttpError(409, '局面已经变了，重新进来看看。');
    const events = takeTurn(match, hand, cell);
    if (isFull(match)) events.push(await finish(conn, session, match, outcomeOf(match), now));
    return respond(conn, session, saved, events, { turn, hand, cell }, now);
  });
}

/** 认输，算输一局。 */
export async function forfeitMatch(session, body, now = nowSec()) {
  return withTransaction(async (conn) => {
    const { saved, response } = await openSaved(conn, session, body, (last) => last.forfeit === true, now);
    if (response) return response;
    const events = [await finish(conn, session, saved.match, { outcome: 'lose', reason: 'forfeit' }, now)];
    return respond(conn, session, saved, events, { forfeit: true }, now);
  });
}

/** 玩法列表上的一行字。只读，没玩过也不建存档。 */
export async function duelSummary(session, now = nowSec()) {
  return withTransaction(async (conn) => {
    const [[row]] = await conn.execute(
      `SELECT d.keepers_json, d.season, d.season_games, d.last_season, m.active, json_extract(m.state_json, '$.created_at') AS opened
         FROM players p LEFT JOIN duel_players d ON d.player_id = p.player_id LEFT JOIN duel_matches m ON m.player_id = p.player_id
        WHERE p.player_id = ?`,
      [session.player_id]
    );
    const week = weekKey(now);
    if (row?.active && matchOpen(row.opened, now)) return { line: '有一局没下完', hot: true };
    const ended = row?.season < week && row?.season_games > 0 ? row.season : row?.last_season;
    if (seasonOpen(ended, now)) return { line: '上赛季奖励待领取', hot: true };
    const beaten = beatenThisWeek({ keepers: JSON.parse(row?.keepers_json || '{}') }, week);
    return { line: `本周击败 ${beaten} / ${KEEPERS.length}`, hot: false };
  });
}
