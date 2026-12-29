/** 对弈接口测试共用：临时数据库、建玩家、把进行中的一局摆成想要的样子。先于其他模块引入。 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-duel-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');
process.env.ARK_FX_ENABLED = 'false';

export const { closeDb, one, query } = await import('../app/db.js');
export const play = await import('../app/duel/play.js');
export const { LOAN_KEYS } = await import('../app/duel/values.js');

export const LOAN = LOAN_KEYS.slice(0, 5);
/** 2027-02-01 是周一，中午 12 点（北京时间）。 */
export const MONDAY = Date.UTC(2027, 1, 1, 4) / 1000;
export const DAY = 86400;
let requests = 0;

export async function cleanUp() {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
}

export async function addPlayer(id, { keys = [], device = id, nickname = '' } = {}) {
  const instances = keys.map((key, index) => ({ key, instance_id: index + 1 }));
  const state = { balance: 100, instances, profile: { nickname } };
  await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [id, JSON.stringify(state)]);
  return { player_id: id, device };
}

export const balanceOf = async (id) => (
  (await one("SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?", [id])).balance
);

export function start(session, body, now) {
  requests += 1;
  return play.startMatch(session, { request_id: `r${requests}`, cards: LOAN, ...body }, now);
}

const piece = (side, value) => ({ side, card: { key: LOAN[0], edges: Array(4).fill(value), team: '', profession: 'tank' } });

/** 把这一局摆成只剩最后一手、轮到玩家，下完一定是 outcome：win、lose，或张数一样的 tie-win、tie-lose；返回要发的那一步。 */
export async function lastMove(session, outcome) {
  const row = await one('SELECT state_json FROM duel_matches WHERE player_id = ?', [session.player_id]);
  const match = JSON.parse(row.state_json);
  const { table } = match;
  const mine = { win: 6, lose: 2 }[outcome] ?? 4;
  table.cells = Array.from({ length: 9 }, (_, cell) => (cell === 8 ? null : piece(cell < mine ? 0 : 1, 10)));
  table.first = 0;
  table.turn = 8;
  table.lastFlip = outcome === 'tie-win' ? 0 : 1;
  table.hands = [[piece(0, 1).card, null, null, null, null], [piece(1, 1).card, null, null, null, null]];
  match.rules = [];
  table.rules = {};
  await query('UPDATE duel_matches SET state_json = ? WHERE player_id = ?', [JSON.stringify(match), session.player_id]);
  return { match_id: match.id, turn: 8, hand: 0, cell: 8 };
}

/** 开一局并直接下到 outcome，返回最后一步的响应。 */
export async function playOut(session, body, outcome, now) {
  await start(session, body, now);
  return play.moveMatch(session, await lastMove(session, outcome), now);
}

export const status = (code) => (error) => error.status === code;
