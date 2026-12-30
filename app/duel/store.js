/**
 * 对弈的存取：每人一行的 duel_players 和进行中的一局 duel_matches，都在调用方的事务里用。
 * 换赛季是惰性的：新的一周里第一个来的人把所有人一起换掉。
 */
import { weekKey } from '../market.js';
import { CLAIM_KEEP } from '../play/rewards.js';
import { ARENA, DECK_SLOTS } from './values.js';

/** 积分向起点收一半。数字参数会按小数传进来，所以要转回整数。上赛季打过擂台的才留下待领的奖励；没打过的不覆盖更早那份。 */
async function rollSeason(conn, week) {
  await conn.execute(
    `UPDATE duel_players
        SET last_season = CASE WHEN season_games > 0 THEN season ELSE last_season END,
            last_points = CASE WHEN season_games > 0 THEN points ELSE last_points END,
            points = CAST(? + CAST((points - ?) / 2 AS INTEGER) AS INTEGER),
            season = ?, season_games = 0, season_wins = 0, guard_wins = 0, guard_losses = 0, arena_json = '{}'
      WHERE season < ?`,
    [ARENA.start, ARENA.start, week, week]
  );
}

function readPlayer(row) {
  const { decks_json: decks, keepers_json: keepers, arena_json: arena, ...rest } = row;
  const saved = JSON.parse(decks);
  return {
    ...rest,
    decks: Array.from({ length: DECK_SLOTS }, (_, slot) => saved[slot] || null),
    keepers: JSON.parse(keepers),
    arena: { offers: [], day: '', tries: {}, ...JSON.parse(arena) },
  };
}

/** 读玩家这一行，没有就建。keepers 是 { 守擂人: 最近击败他的那一周 }；guard_wins、guard_losses 是本赛季守阵守住和被攻破的次数，由打他的人改。 */
export async function loadPlayer(conn, playerId, now) {
  const week = weekKey(now);
  await rollSeason(conn, week);
  await conn.execute(
    'INSERT OR IGNORE INTO duel_players (player_id, points, season) VALUES (?, ?, ?)',
    [playerId, ARENA.start, week]
  );
  const [[row]] = await conn.execute('SELECT * FROM duel_players WHERE player_id = ?', [playerId]);
  return readPlayer(row);
}

export async function savePlayer(conn, row) {
  await conn.execute(
    `UPDATE duel_players
        SET decks_json = ?, defense = ?, points = ?, season_games = ?, season_wins = ?, last_season = ?, last_points = ?,
            keepers_json = ?, arena_json = ?, wins = ?, losses = ?
      WHERE player_id = ?`,
    [
      JSON.stringify(row.decks), row.defense, row.points, row.season_games, row.season_wins, row.last_season, row.last_points,
      JSON.stringify(row.keepers), JSON.stringify(row.arena), row.wins, row.losses,
      row.player_id,
    ]
  );
}

/** 没下完的局从开局起最多留这么久，过了当没有：今日对局按开局那天发奖，不能拖到记账清掉以后。 */
export const matchOpen = (createdAt, now) => now < createdAt + CLAIM_KEEP;

/** 最近一局，下完了也留着，直到开下一局。 */
export async function loadMatch(conn, playerId, now) {
  const [[row]] = await conn.execute('SELECT * FROM duel_matches WHERE player_id = ?', [playerId]);
  if (!row) return null;
  const match = JSON.parse(row.state_json);
  if (!match.result && !matchOpen(match.created_at, now)) return null;
  return {
    match,
    last: JSON.parse(row.last_json),
    requestId: row.request_id,
    requestHash: row.request_hash,
  };
}

/** last 是最近一次请求和它的返回，重发时原样再给一遍。 */
export async function saveMatch(conn, playerId, { match, last, requestId, requestHash }, now) {
  await conn.execute(
    `INSERT INTO duel_matches (player_id, match_id, request_id, request_hash, active, state_json, last_json, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (player_id) DO UPDATE SET
       match_id = excluded.match_id, request_id = excluded.request_id, request_hash = excluded.request_hash,
       active = excluded.active, state_json = excluded.state_json, last_json = excluded.last_json, updated_at = excluded.updated_at`,
    [playerId, match.id, requestId, requestHash, match.result ? 0 : 1, JSON.stringify(match), JSON.stringify(last), now]
  );
}
