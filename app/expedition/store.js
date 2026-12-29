/**
 * 远征的存取：开局、执行动作、结算、进度和周榜。规则在 engine/，这里只管数据库、去重和发奖。
 *
 * 每次请求在一个事务里读出这一局、执行一步、连同这次的返回一起存回去；同一步重发直接给上次的返回。
 */
import crypto from 'node:crypto';
import { getCard } from '../catalog.js';
import { query, withTransaction } from '../db.js';
import { HttpError } from '../errors.js';
import { weekKey } from '../market.js';
import { balanceOf, payReward, rewardUsed } from '../play/rewards.js';
import { ownerLabel, profileColumns } from '../profile.js';
import { dayStringShanghai, nowSec, sha256Hex } from '../util.js';
import { codexView, mergeSeen, noteSeen } from './codex.js';
import { REWARD } from './content/balance.js';
import { MAX_DEPTH } from './content/depths.js';
import { createRun, perform } from './engine/run.js';
import { coinsOf } from './engine/score.js';
import { publicRun } from './engine/view.js';
import { checkSquad, ownedKeys, previewSquad, roster } from './guide.js';

/** 引擎或内容改得旧局接不上时加 1，旧局作废。 */
const RUN_VERSION = 1;
/** 三选一里会出现的队外干员最多记多少位。 */
const GUEST_MAX = 60;
const RANK_SIZE = 50;
const MODE = 'expedition';
const clearMode = (depth) => `${MODE}_clear_${depth}`;

async function loadState(conn, playerId) {
  const [[row]] = await conn.execute('SELECT state_json FROM players WHERE player_id = ?', [playerId]);
  if (!row) throw new HttpError(404, '玩家不存在。');
  return JSON.parse(row.state_json);
}

async function loadRow(conn, playerId) {
  const [[row]] = await conn.execute('SELECT * FROM expedition_runs WHERE player_id = ?', [playerId]);
  if (!row) return null;
  const run = JSON.parse(row.state_json);
  return run.v === RUN_VERSION ? { ...row, run } : null;
}

async function loadProgress(conn, playerId, now) {
  const [[row]] = await conn.execute('SELECT * FROM expedition_progress WHERE player_id = ?', [playerId]);
  const base = row || { depth: 1, runs: 0, wins: 0, best_score: 0, stats_json: '{}', week: '', week_score: 0, week_depth: 0 };
  const current = base.week === weekKey(now);
  return { ...base, stats: JSON.parse(base.stats_json), week_score: current ? base.week_score : 0, week_depth: current ? base.week_depth : 0 };
}

/** 今天领了几次、这周哪些深度的首通已经领过。 */
async function rewardState(conn, session, now) {
  const { count } = await rewardUsed(conn, session, MODE, dayStringShanghai(now));
  const cleared = [];
  for (let depth = 1; depth <= MAX_DEPTH; depth += 1) {
    if ((await rewardUsed(conn, session, clearMode(depth), weekKey(now))).count) cleared.push(depth);
  }
  return { daily: { used: Math.min(count, REWARD.daily), limit: REWARD.daily }, week_cleared: cleared };
}

const progressView = ({ depth, runs, wins, best_score, week_score, week_depth, stats }) => ({
  depth_unlocked: depth, depth_max: MAX_DEPTH, runs, wins, best_score, week_score, week_depth, stats, last_squad: stats.squad || [],
});

/** 打开玩法时的总览；没打完的一局直接带上，上一局的结算也能再看。 */
export async function getState(session, body, now = nowSec()) {
  return withTransaction(async (conn) => {
    const row = await loadRow(conn, session.player_id);
    const { stats, ...progress } = progressView(await loadProgress(conn, session.player_id, now));
    return {
      progress: { ...progress, stats: { ...stats, squad: undefined, seen: undefined } },
      ...(await rewardState(conn, session, now)),
      step: row && !row.over ? row.step : 0,
      run: row && !row.over ? publicRun(row.run) : null,
      last_result: row?.over ? row.run.result : null,
    };
  });
}

export const getRoster = (session) => withTransaction(async (conn) => roster(await loadState(conn, session.player_id)));

export const getPreview = (session, body) => withTransaction(async (conn) => previewSquad(await loadState(conn, session.player_id), body.squad));

async function saveRow(conn, playerId, { run, step, requestId, requestHash, response, now }) {
  await conn.execute(
    `INSERT INTO expedition_runs (player_id, run_id, request_id, step, over, state_json, request_hash, response_json, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (player_id) DO UPDATE SET
       run_id = excluded.run_id, request_id = excluded.request_id, step = excluded.step, over = excluded.over, state_json = excluded.state_json,
       request_hash = excluded.request_hash, response_json = excluded.response_json, updated_at = excluded.updated_at`,
    [playerId, run.id, requestId, step, run.screen === 'over', JSON.stringify(run), requestHash, JSON.stringify(response), now]
  );
}

function pickGuests(state, squad) {
  const inSquad = new Set(squad.map((member) => member.id));
  const best = new Map();
  for (const card of ownedKeys(state).map(getCard).sort((a, b) => a.stage - b.stage)) {
    if (!inSquad.has(card.id)) best.set(card.id, card.key);
  }
  const keys = [...best.values()];
  while (keys.length > GUEST_MAX) keys.splice(crypto.randomInt(keys.length), 1);
  return keys;
}

/** 开局：核对队伍和深度。同一个 request_id 重发返回同一局。 */
export async function startRun(session, body, now = nowSec()) {
  const requestId = typeof body.request_id === 'string' ? body.request_id.trim().slice(0, 64) : '';
  if (!requestId) throw new HttpError(400, '缺少请求编号。');
  return withTransaction(async (conn) => {
    const row = await loadRow(conn, session.player_id);
    if (row?.request_id === requestId) return { step: row.step, events: [], run: publicRun(row.run) };
    if (row && !row.over) throw new HttpError(409, '还有一局远征没打完。');

    const progress = await loadProgress(conn, session.player_id, now);
    const { depth } = body;
    if (!Number.isInteger(depth) || depth < 1 || depth > MAX_DEPTH) throw new HttpError(400, '没有这个深度。');
    if (depth > progress.depth) throw new HttpError(400, '先打通上一级深度。');
    const state = await loadState(conn, session.player_id);
    const squad = checkSquad(state, body.squad);
    const run = createRun({
      runId: crypto.randomUUID(), seed: crypto.randomInt(2 ** 32), depth, squad, guests: pickGuests(state, squad),
    });
    noteSeen(run);
    const response = { step: 0, events: [], run: publicRun(run) };
    await saveRow(conn, session.player_id, { run, step: 0, requestId, requestHash: '', response, now });
    const stats = JSON.stringify({ ...progress.stats, squad: squad.map((member) => member.key) });
    await conn.execute(
      `INSERT INTO expedition_progress (player_id, runs, stats_json) VALUES (?, 1, ?)
       ON CONFLICT (player_id) DO UPDATE SET runs = runs + 1, stats_json = excluded.stats_json`,
      [session.player_id, stats]
    );
    return response;
  });
}

/** 结算：发缘元、解锁深度、更新统计和本周最高分。 */
async function settleRun(conn, session, run, now) {
  const { score, outcome } = run.result;
  const won = outcome === 'win';
  const week = weekKey(now);
  const before = await loadProgress(conn, session.player_id, now);
  const coins = await payReward(conn, session, {
    mode: MODE, period: dayStringShanghai(now), coins: coinsOf(run, score), limit: REWARD.daily, now,
  });
  const clearCoins = won
    ? await payReward(conn, session, { mode: clearMode(run.depth), period: week, coins: REWARD.weeklyClear, limit: 1, now })
    : 0;

  const depth = won && run.depth === before.depth ? Math.min(MAX_DEPTH, before.depth + 1) : before.depth;
  const stats = { ...before.stats };
  for (const key of ['nodes', 'battles', 'elites', 'bosses', 'kills']) stats[key] = (stats[key] || 0) + run.stats[key];
  stats.seen = mergeSeen(stats.seen, run.codex);
  const best = score > before.week_score;
  await conn.execute(
    `UPDATE expedition_progress
        SET depth = ?, wins = wins + ?, best_score = MAX(best_score, ?), stats_json = ?, week = ?, week_score = ?, week_depth = ?,
            week_at = CASE WHEN ? THEN ? ELSE week_at END
      WHERE player_id = ?`,
    [
      depth, won, score, JSON.stringify(stats), week, best ? score : before.week_score, best ? run.depth : before.week_depth,
      best, now, session.player_id,
    ]
  );
  run.result.settle = {
    coins,
    clear_coins: clearCoins,
    balance: await balanceOf(conn, session.player_id),
    daily: (await rewardState(conn, session, now)).daily,
    depth_unlocked: depth,
    new_depth: depth > before.depth,
    week_best: best,
  };
}

/** 执行一步。step 要等于现在的步数；等于上一步且内容相同是重发，原样返回上次的结果。 */
export async function act(session, body, now = nowSec()) {
  const { run_id: runId, step, action } = body;
  if (!Number.isSafeInteger(step) || !action || typeof action !== 'object' || typeof action.type !== 'string') throw new HttpError(400, '参数错误。');
  const requestHash = sha256Hex(JSON.stringify(action));
  return withTransaction(async (conn) => {
    const row = await loadRow(conn, session.player_id);
    if (!row || row.run_id !== runId) throw new HttpError(409, '这一局已经不在了，请刷新。');
    if (step === row.step - 1 && requestHash === row.request_hash) return JSON.parse(row.response_json);
    if (step !== row.step) throw new HttpError(409, '进度有变化，请刷新。');

    const { run } = row;
    const events = perform(run, action);
    noteSeen(run);
    if (run.screen === 'over') await settleRun(conn, session, run, now);
    const response = { step: step + 1, events, run: publicRun(run) };
    await saveRow(conn, session.player_id, { run, step: step + 1, requestId: row.request_id, requestHash, response, now });
    return response;
  });
}

/** 本周最高分的前 50 名和自己的名次；同分先到的在前。 */
export async function getRank(session, body, now = nowSec()) {
  const week = weekKey(now);
  const [rows, mine] = await Promise.all([
    query(
      `SELECT e.player_id, e.week_score, e.week_depth, ${profileColumns('p')}
         FROM expedition_progress e JOIN players p ON p.player_id = e.player_id
        WHERE e.week = ? AND e.week_score > 0 ORDER BY e.week_score DESC, e.week_at, e.player_id LIMIT ${RANK_SIZE}`,
      [week]
    ),
    query(
      `SELECT e.player_id, e.week_score, e.week_depth, ${profileColumns('p')},
              (SELECT COUNT(*) FROM expedition_progress o WHERE o.week = e.week AND (o.week_score > e.week_score
                OR (o.week_score = e.week_score AND (o.week_at, o.player_id) < (e.week_at, e.player_id)))) + 1 AS place
         FROM expedition_progress e JOIN players p ON p.player_id = e.player_id
        WHERE e.week = ? AND e.week_score > 0 AND e.player_id = ?`,
      [week, session.player_id]
    ),
  ]);
  const view = (row, rank) => ({
    rank,
    label: ownerLabel(row.player_id, row.nickname),
    avatar: row.avatar || '',
    score: row.week_score,
    depth: row.week_depth,
    me: row.player_id === session.player_id,
  });
  return { week, top: rows.map((row, index) => view(row, index + 1)), me: mine[0] ? view(mine[0], mine[0].place) : null };
}

/** 图录：以前几局见过的，加上正在打的这一局。 */
export async function getCodex(session, body, now = nowSec()) {
  return withTransaction(async (conn) => {
    const row = await loadRow(conn, session.player_id);
    const { stats } = await loadProgress(conn, session.player_id, now);
    return codexView(mergeSeen(stats.seen, row?.run.codex));
  });
}

/** 玩法入口上的一句话。 */
export async function getSummary(session) {
  return withTransaction(async (conn) => {
    const row = await loadRow(conn, session.player_id);
    if (row && !row.over) return { line: `第 ${row.run.act} 层进行中`, hot: true };
    const { depth, runs } = await loadProgress(conn, session.player_id, nowSec());
    return { line: runs ? `深度 ${depth} 已解锁` : '选四位干员出发', hot: false };
  });
}
