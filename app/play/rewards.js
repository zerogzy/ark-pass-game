/**
 * 新玩法共用的发奖记账：每个玩法、每个周期最多发几次。
 * 次数按玩家和设备各记一份，取大的那个，注销游客再建新存档也不能重复领。
 */

/**
 * 记账留多久（maintenance.js 按它清理），和过期的奖励还能领多久。
 * CLAIM_KEEP 一定要比 LEDGER_KEEP 短：记账先没了的话，同一台设备换个存档就能把同一份奖励再领一次。
 */
export const LEDGER_KEEP = 45 * 86400;
export const CLAIM_KEEP = 30 * 86400;

const ownersOf = (session) => [`p:${session.player_id}`, session.device ? `d:${session.device}` : ''].filter(Boolean);

/** 这个周期已经领了几次、多少缘元。period 用 dayStringShanghai、weekKey 或 'once'。 */
export async function rewardUsed(conn, session, mode, period) {
  const owners = ownersOf(session);
  const [rows] = await conn.execute(
    `SELECT count, coins FROM play_rewards
      WHERE mode = ? AND period = ? AND owner IN (${owners.map(() => '?').join(', ')})`,
    [mode, period, ...owners]
  );
  return {
    count: Math.max(0, ...rows.map((row) => row.count)),
    coins: Math.max(0, ...rows.map((row) => row.coins)),
  };
}

/**
 * 发一次奖：没超过 limit 次就入账并记一次。在 withTransaction 里调用，和改玩法存档同一个事务。
 * 返回实际到账的缘元；次数用完了返回 0，不记次数。
 */
export async function payReward(conn, session, { mode, period, coins, limit, now }) {
  const amount = Math.floor(Number(coins) || 0);
  if (amount <= 0) return 0;
  const used = await rewardUsed(conn, session, mode, period);
  if (used.count >= limit) return 0;

  for (const owner of ownersOf(session)) {
    await conn.execute(
      `INSERT INTO play_rewards (owner, mode, period, count, coins, updated_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (owner, mode, period) DO UPDATE SET
         count = excluded.count, coins = excluded.coins, updated_at = excluded.updated_at`,
      [owner, mode, period, used.count + 1, used.coins + amount, now]
    );
  }
  await conn.execute(
    `UPDATE players
        SET state_json = json_set(state_json, '$.balance',
              COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER)),
            version = version + 1
      WHERE player_id = ?`,
    [amount, session.player_id]
  );
  return amount;
}

/** 玩家当前的缘元，发奖之后一起返回给前端。 */
export async function balanceOf(conn, playerId) {
  const [[row]] = await conn.execute(
    "SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?",
    [playerId]
  );
  return Number(row?.balance || 0);
}
