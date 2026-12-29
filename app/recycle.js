// 手动回收仓库里的重复卡。单价是抽到时就定下的 resale，和自动售卖一样。
import { HttpError } from './errors.js';
import { runIdempotent } from './idempotent.js';

/** 一次最多回收多少张。 */
const LIMIT = 5000;

function wantedIds(body) {
  const ids = Array.isArray(body?.instance_ids) ? body.instance_ids.map(Number) : [];
  if (!ids.length || ids.length > LIMIT || !ids.every(Number.isSafeInteger)) throw new HttpError(400, '要回收的通行证参数错误。');
  return new Set(ids);
}

/**
 * 从存档里取走 body.instance_ids 这几张，把 resale 加到余额上。图鉴点亮的记录不变。
 * 锁定、置顶和正在展示的不能回收；每一款至少留一张。只要有一张不行，整批都不动。
 */
export function recycleFrom(state, body) {
  const wanted = wantedIds(body);
  const owned = Array.isArray(state.instances) ? state.instances : [];
  const sold = owned.filter((item) => wanted.has(Number(item.instance_id)));
  if (sold.length !== wanted.size) throw new HttpError(409, '仓库有变化，请刷新后再试。');

  const shown = state.showcase?.instance_id == null ? null : Number(state.showcase.instance_id);
  if (sold.some((item) => item.locked || item.pinned || Number(item.instance_id) === shown)) {
    throw new HttpError(400, '锁定或正在展示的通行证不能回收。');
  }

  const kept = owned.filter((item) => !wanted.has(Number(item.instance_id)));
  const left = new Set(kept.map((item) => item.key));
  if (sold.some((item) => !left.has(item.key))) throw new HttpError(400, '每一款至少要留一张。');

  const gain = sold.reduce((sum, item) => sum + Math.max(0, Math.floor(Number(item.resale) || 0)), 0);
  state.instances = kept;
  state.counts = { ...state.counts };
  for (const { key } of sold) state.counts[key] = Math.max(0, Number(state.counts[key] || 0) - 1);
  state.balance = Number(state.balance || 0) + gain;
  return { recycled: sold.length, gain };
}

export async function recycle(session, body) {
  return runIdempotent(session, body, 'recycle', (conn, state) => recycleFrom(state, body));
}
