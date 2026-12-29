// 改存档的请求共用：同一个请求编号只执行一次，网络断了重发也不会多扣或多得。
import { withTransaction } from './db.js';
import { HttpError } from './errors.js';
import { applyDynamicState, publicState } from './state.js';
import { nowSec, sha256Hex } from './util.js';

/** 在事务里执行 mutate(conn, state)，它直接改 state，返回要附带给前端的内容；存好后连同新存档一起返回。 */
export async function runIdempotent(session, body, action, mutate) {
  const requestId = typeof body?.request_id === 'string' ? body.request_id.trim().slice(0, 64) : '';
  if (!requestId) throw new HttpError(400, '缺少请求编号。');
  const requestHash = sha256Hex(JSON.stringify(body));

  return withTransaction(async (conn) => {
    const [rows] = await conn.execute(
      'SELECT state_json FROM players WHERE player_id = ? FOR UPDATE',
      [session.player_id]
    );
    if (!rows.length) throw new HttpError(404, '玩家不存在。');
    const state = JSON.parse(rows[0].state_json);

    const [idem] = await conn.execute(
      'SELECT request_hash, response_json FROM idempotency WHERE player_id = ? AND request_id = ? LIMIT 1',
      [session.player_id, requestId]
    );
    if (idem.length) {
      if (idem[0].request_hash !== requestHash) {
        throw new HttpError(409, '请求编号与内容不一致，请刷新后重试。');
      }
      if (!idem[0].response_json) throw new HttpError(409, '请求正在处理，请稍后重试。');
      return JSON.parse(idem[0].response_json);
    }

    const extras = await mutate(conn, state);
    applyDynamicState(state, {
      player: session.player_id,
      email: session.email || null,
      now: nowSec(),
    });
    const response = { ...(extras || {}), state: publicState(state) };
    await conn.execute(
      'UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?',
      [JSON.stringify(state), session.player_id]
    );
    await conn.execute(
      `INSERT INTO idempotency (player_id, request_id, action, request_hash, status, response_json)
       VALUES (?, ?, ?, ?, 'done', ?)`,
      [session.player_id, requestId, action, requestHash, JSON.stringify(response)]
    );
    return response;
  });
}
