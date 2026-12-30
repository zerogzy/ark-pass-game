import { query } from './db.js';
import { LEDGER_KEEP } from './play/rewards.js';
import { nowSec } from './util.js';

const EVERY_MS = 30 * 60 * 1000;
let timer = null;

/**
 * 清掉过期的登录、用过或过期的找回码、七天前的抽卡去重记录（只用来挡重复提交，客户端不会隔这么久再重试），
 * 以及 45 天前的玩法发奖次数（按天、按周的早就换新了；period 是 once 的一辈子只发一次，要一直留着）。
 * 只动这四张表：游客的 account_id 本来就是空的，玩家存档不归这里管。
 */
export async function runMaintenance(now = nowSec()) {
  await query('DELETE FROM sessions WHERE expires_at <= ?', [now]);
  await query('DELETE FROM recovery_codes WHERE used_at IS NOT NULL OR expires_at <= ?', [now]);
  await query("DELETE FROM idempotency WHERE created_at < datetime(?, 'unixepoch', '-7 days')", [now]);
  await query("DELETE FROM play_rewards WHERE period <> 'once' AND updated_at < ?", [now - LEDGER_KEEP]);
}

/** 启动时清一次，之后每半小时一次。清理失败只记日志，不影响开服。 */
export async function startMaintenance(log) {
  const run = () => runMaintenance().catch((error) => log.warn(error, 'maintenance failed'));
  await run();
  timer = setInterval(run, EVERY_MS);
  timer.unref();
}

export function stopMaintenance() {
  clearInterval(timer);
  timer = null;
}
