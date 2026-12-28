import crypto from 'node:crypto';
import { withTransaction } from './db.js';
import { HttpError } from './errors.js';
import {
  FINISH_ODDS, HIDDEN_SHARE, SERIAL_CURVE, SERIAL_LOW, SERIAL_LUCKY, SERIAL_LUCKY_ODDS, SERIAL_RANGE, TIERS,
  finishKindsOf, getCard, getPoolKeys, hiddenCardsOf, lowSerialOdds,
} from './catalog.js';
import { applyDynamicState, publicState } from './state.js';
import { nowSec, sha256Hex } from './util.js';

const RARITY_BASE = { common: 1, rare: 10, epic: 30, legendary: 100, ultimate: 500 };
const DEFAULT_AUTO_SELL = {
  enabled: false,
  tiers: {
    common: { enabled: true, keep_wear_lt: 0 },
    rare: { enabled: true, keep_wear_lt: 0.9 },
    epic: { enabled: true, keep_wear_lt: 0.9 },
    legendary: { enabled: false, keep_wear_lt: 0.7 },
    ultimate: { enabled: false, keep_wear_lt: 0.7 },
  },
  protect_serial_lte: 10,
  protect_heavy: false,
  keep_last: false,
};

function randomUnit() {
  return crypto.randomInt(0, 1_000_000) / 1_000_000;
}

/** 款式：0 是素面，其余是特殊款式的编号，从这种卡现有的几种里抽；没有特殊款式的卡总是 0。 */
export function rollFinish(card, unit = randomUnit()) {
  const kinds = finishKindsOf(card);
  return unit < FINISH_ODDS && kinds.length ? kinds[Math.floor((unit / FINISH_ODDS) * kinds.length)] : 0;
}

/** 抽中特殊款式的卡要不要换成大隐藏。换了就返回新的卡和款式（它有的几种款式机会均等，红色的只有默认款式），没换返回 null。 */
export function rollHidden(card, unit = randomUnit(), unit2 = randomUnit()) {
  const hidden = hiddenCardsOf(card);
  if (!hidden.length || unit >= HIDDEN_SHARE) return null;
  const next = hidden[Math.floor((unit / HIDDEN_SHARE) * hidden.length)];
  const finishes = [0, ...finishKindsOf(next)];
  return { card: next, finish: finishes[Math.floor(unit2 * finishes.length)] };
}

/**
 * 磨损值，0 最新、1 最旧。素面单抽偏旧，十连以上成色更好一些，两种都能出到任何磨损；
 * 特殊款式和大隐藏（special）不分单抽连抽，都偏新，最高 0.5。
 */
export function rollWear(count, special = false, unit = randomUnit()) {
  const wear = special ? 0.5 * unit ** 1.5 : unit ** (count < 10 ? 0.55 : 1.3);
  return Math.round(wear * 1_000_000) / 1_000_000;
}

/**
 * 钢印号，0 到 range - 1，规则见 catalog.js 的 SERIAL_RANGE。小号全部归特殊款式和大隐藏（special），
 * 所以它们里面小号占 lowSerialOdds / FINISH_ODDS，两类合起来正好是那条曲线，它们的总概率也不变。
 */
export function rollSerial(special, range = SERIAL_RANGE, unit = randomUnit()) {
  const odds = lowSerialOdds(range);
  const share = special ? odds / FINISH_ODDS : 0;
  const below = unit < share ? (unit / share) * odds : odds + ((unit - share) / (1 - share)) * (1 - odds);
  const serial = Math.floor(range * below ** (1 / SERIAL_CURVE) + 1e-9);
  return unit < share ? Math.min(serial, SERIAL_LOW - 1) : Math.min(Math.max(serial, SERIAL_LOW), range - 1);
}

/** 抽到的号要不要：0 只能手动发，有特殊含义的号十次只留一次。 */
export const keepSerial = (serial, unit = randomUnit()) => serial > 0 && (!SERIAL_LUCKY.has(serial) || unit < SERIAL_LUCKY_ODDS);

function absoluteOdds(state, series) {
  const base = state.base_odds && (series === 0 ? state.base_odds.mixed : state.base_odds.series);
  const source = Array.isArray(base) && base.length === 4
    ? base.map(Number)
    : (series === 0 ? [73.3, 21, 4.5, 1.2] : [70, 27, 2.75, 0.25]);
  const cleaned = source.map((w) => (Number.isFinite(w) && w > 0 ? w : 0));
  const sum = cleaned.reduce((a, b) => a + b, 0);
  if (!(sum > 0)) return series === 0 ? [0.733, 0.21, 0.045, 0.012] : [0.7, 0.27, 0.0275, 0.0025];
  return cleaned.map((w) => w / sum);
}

/** 一个卡池里各档的卡和概率。 */
export function buildPool(state, series) {
  const keys = getPoolKeys(series);
  if (!keys.length) throw new HttpError(400, '这个卡池不存在。');
  const byTier = TIERS.map(() => []);
  for (const key of keys) {
    const card = getCard(key);
    if (!card) continue;
    const tier = TIERS.indexOf(card.rarity);
    if (tier >= 0) byTier[tier].push(card);
  }
  const rawWeights = absoluteOdds(state, series);
  const weights = byTier.map((list, index) => (list.length ? rawWeights[index] || 0 : 0));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  if (!(totalWeight > 0)) throw new HttpError(500, '卡池概率数据不完整。');
  return { byTier, weights, totalWeight };
}

function pickFromPool(pool) {
  const roll = randomUnit() * pool.totalWeight;
  let seen = 0;
  let index = pool.byTier.length - 1;
  for (let i = 0; i < pool.weights.length; i++) {
    seen += pool.weights[i];
    if (pool.weights[i] > 0 && roll < seen) {
      index = i;
      break;
    }
  }
  const cards = pool.byTier[index];
  if (!cards || !cards.length) {
    const available = pool.byTier.find((list) => list.length);
    if (!available) throw new HttpError(500, '卡池没有可用通行证。');
    return available[crypto.randomInt(0, available.length)];
  }
  return cards[crypto.randomInt(0, cards.length)];
}

function valuation(card, item) {
  const wear = item.wear_float;
  const base = RARITY_BASE[card.rarity] || 1;
  const tenth = Math.max(1, Math.floor(base / 10));
  const heavy = wear > 0.85;
  const finish = wear < 0.07 || heavy
    ? Math.max(2, Math.floor(base / 5))
    : wear < 0.15 ? tenth : 0;
  const stamp = item.serial_number <= 10 && (wear < 0.65 || heavy) ? tenth : 0;
  const resale = wear >= 0.65 && !heavy
    ? Math.max(1, Math.floor((base * 3) / 10))
    : base + finish + stamp;
  const reasons = [];
  if (card.stage >= 2) reasons.push('stage2');
  if (card.core) reasons.push('core');
  if (wear < 0.15) reasons.push(wear < 0.07 ? 'flawless' : 'near_flawless');
  if (heavy) reasons.push('heavy');
  if (item.finish || card.hidden) reasons.push('finish');
  if (item.serial_number <= 10) reasons.push('low_serial');
  return { resale, protected: reasons.length > 0 };
}

function normalizeAutoSellConfig(input, previous) {
  const fallback = previous && typeof previous === 'object' ? previous : DEFAULT_AUTO_SELL;
  const source = input && typeof input === 'object' ? input : {};
  const tiersSource = source.tiers && typeof source.tiers === 'object' ? source.tiers : fallback.tiers || {};
  const tiers = {};
  for (const tier of TIERS) {
    const current = (fallback.tiers && fallback.tiers[tier]) || DEFAULT_AUTO_SELL.tiers[tier];
    const incoming = tiersSource[tier] && typeof tiersSource[tier] === 'object' ? tiersSource[tier] : current;
    const enabled = typeof incoming.enabled === 'boolean' ? incoming.enabled : Boolean(current.enabled);
    const rawKeep = Number(incoming.keep_wear_lt);
    const keep = Number.isFinite(rawKeep) ? Math.max(0, Math.min(1, rawKeep)) : Number(current.keep_wear_lt) || 0;
    tiers[tier] = { enabled, keep_wear_lt: keep };
  }
  const serialRaw = source.protect_serial_lte === undefined ? fallback.protect_serial_lte : source.protect_serial_lte;
  const serial = Number(serialRaw);
  const protect_serial_lte = Number.isInteger(serial) && serial > 0 ? Math.min(99999, serial) : 0;
  const enabled = typeof source.enabled === 'boolean'
    ? source.enabled
    : (source.config && typeof source.config.enabled === 'boolean' ? source.config.enabled : Boolean(fallback.enabled));
  return {
    enabled,
    tiers,
    protect_serial_lte,
    protect_heavy: typeof source.protect_heavy === 'boolean'
      ? source.protect_heavy
      : Boolean(fallback.protect_heavy),
    keep_last: typeof source.keep_last === 'boolean'
      ? source.keep_last
      : Boolean(fallback.keep_last),
  };
}

function shouldAutoSell(cfg, card, item, ownedBefore) {
  if (!cfg || !cfg.enabled) return false;
  if (item.finish || card.hidden) return false; // 特殊款式和大隐藏少见，不自动卖
  if (cfg.protect_serial_lte > 0 && item.serial_number <= cfg.protect_serial_lte) return false;
  if (cfg.protect_heavy && item.wear_float > 0.85) return false;
  if (cfg.keep_last && ownedBefore === 0) return false;
  const tier = cfg.tiers && cfg.tiers[card.rarity];
  if (!tier || !tier.enabled) return false;
  const keepLt = Number(tier.keep_wear_lt) || 0;
  if (keepLt > 0 && item.wear_float < keepLt) return false;
  return true;
}

async function allocateInstanceIds(conn, count) {
  await conn.execute("INSERT IGNORE INTO pass_counters (name, value) VALUES ('instance', 0)");
  const [rows] = await conn.execute("SELECT value FROM pass_counters WHERE name = 'instance' FOR UPDATE");
  const start = Number(rows[0].value) + 1;
  await conn.execute("UPDATE pass_counters SET value = value + ? WHERE name = 'instance'", [count]);
  return start;
}

/** 登记一个钢印号，这款卡已经发过就返回 false。 */
async function claimSerial(conn, cardKey, serial) {
  const [taken] = await conn.execute('INSERT IGNORE INTO pass_stamps (card_key, serial) VALUES (?, ?)', [cardKey, serial]);
  return taken.affectedRows > 0;
}

/** 给这款卡发一个没用过的钢印号。发过的号记在 pass_stamps，卡被回收也不再发；连着 20 次没发成说明快发完了，范围扩大十倍。 */
async function takeSerial(conn, cardKey, special) {
  for (let range = SERIAL_RANGE; ; range *= 10) {
    for (let tries = 0; tries < 20; tries++) {
      const serial = rollSerial(special, range);
      if (keepSerial(serial) && await claimSerial(conn, cardKey, serial)) return serial;
    }
  }
}

async function runIdempotent(session, body, action, mutate) {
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

async function drawCore(conn, state, body) {
  const series = Number(body?.series);
  if (!Number.isInteger(series) || series < 0) throw new HttpError(400, '卡池参数错误。');
  if (series !== 0) {
    const featured = Array.isArray(state.featured) ? state.featured.map(Number) : [];
    if (!featured.includes(series)) throw new HttpError(400, '这个卡池暂未开放。');
  }

  const mode = body?.mode || 'single';
  if (!['single', 'many'].includes(mode)) throw new HttpError(400, '抽卡方式错误。');

  let count;
  if (mode === 'single') count = 1;
  else {
    count = Number(body?.count);
    if (!Number.isInteger(count) || count < 1 || count > 1000) {
      throw new HttpError(400, '连抽数量错误。');
    }
  }

  const cost = series === 0 ? Number(state.costs?.mixed ?? 10) : Number(state.costs?.series ?? 25);
  const totalCost = cost * count;
  if (!Number.isFinite(totalCost) || totalCost < 0) throw new HttpError(500, '卡池价格配置错误。');
  const balance = Number(state.balance || 0);
  if (balance < totalCost) {
    throw new HttpError(400, `缘元不足，需要 ${totalCost}，当前 ${balance}。`);
  }
  if (series === 0) {
    const max = Number(state.mixed_max_draws || 0);
    const done = Number(state.mixed_draws || 0);
    if (max > 0 && done + count > max) {
      throw new HttpError(400, `混盒池本次最多还能抽 ${Math.max(0, max - done)} 抽。`);
    }
  }

  const pool = buildPool(state, series);
  const firstInstanceId = await allocateInstanceIds(conn, count);

  state.balance = balance - totalCost;
  state.instances = Array.isArray(state.instances) ? state.instances : [];
  state.counts = state.counts && typeof state.counts === 'object' ? state.counts : {};
  state.unlocked = Array.isArray(state.unlocked) ? state.unlocked : [];
  const unlockedSet = new Set(state.unlocked);
  const autoSellCfg = normalizeAutoSellConfig(state.auto_sell_cfg, DEFAULT_AUTO_SELL);
  state.auto_sell_cfg = autoSellCfg;

  const results = [];
  const newUnlocked = [];
  let nextInstanceId = firstInstanceId;
  const drawsBefore = Number(state.draws || 0);

  for (let index = 0; index < count; index++) {
    const picked = pickFromPool(pool);
    const styled = rollFinish(picked);
    const { card, finish } = (styled && rollHidden(picked)) || { card: picked, finish: styled };
    const serial = await takeSerial(conn, card.key, styled > 0);
    const wear = rollWear(count, styled > 0);
    const value = valuation(card, { serial_number: serial, wear_float: wear, finish });
    const ownedBefore = Number(state.counts[card.key] || 0);
    const isNew = !unlockedSet.has(card.key);

    const item = {
      instance_id: nextInstanceId++,
      key: card.key,
      rarity: card.rarity,
      serial_number: serial,
      wear_float: wear,
      finish,
      resale: value.resale,
      protected: value.protected,
      locked: false,
      pinned: false,
      auto_sold: 0,
    };

    if (shouldAutoSell(autoSellCfg, card, item, ownedBefore)) {
      item.auto_sold = value.resale;
      state.balance += value.resale;
    } else {
      state.instances.push(item);
      state.counts[card.key] = ownedBefore + 1;
    }

    if (isNew) {
      unlockedSet.add(card.key);
      state.unlocked.push(card.key);
      newUnlocked.push(card.key);
    }

    results.push({
      draw_number: drawsBefore + index + 1,
      key: card.key,
      new: isNew,
      auto_sold: item.auto_sold,
      drawn: item,
    });
  }

  state.draws = Number(state.draws || 0) + count;
  if (series === 0) state.mixed_draws = Number(state.mixed_draws || 0) + count;

  return {
    results,
    new_unlocked: newUnlocked,
    first_reward: 0,
    cost: totalCost,
  };
}

export async function draw(session, body) {
  return runIdempotent(session, body, 'draw', (conn, state) => drawCore(conn, state, body));
}

/** 手动发一张卡（管理命令用），钢印号自己定，可以是 0；特殊款式（不指定就是第一种）、全新，不扣缘元也不算抽数。大隐藏也可以发默认款式，红色的只有默认款式。 */
export async function givePass(playerId, cardKey, serial, finish = finishKindsOf(getCard(cardKey) || {})?.[0] ?? 0) {
  const card = getCard(cardKey);
  if (!card) throw new HttpError(400, '没有这款卡。');
  if (!Number.isInteger(serial) || serial < 0 || serial > 999_999) throw new HttpError(400, '钢印号错误。');
  const kinds = card.hidden ? [0, ...finishKindsOf(card)] : finishKindsOf(card);
  if (!kinds.includes(finish)) throw new HttpError(400, `这款卡的款式只能是 ${kinds.join('、')}。`);
  return withTransaction(async (conn) => {
    const [rows] = await conn.execute('SELECT state_json FROM players WHERE player_id = ? FOR UPDATE', [playerId]);
    if (!rows.length) throw new HttpError(404, '玩家不存在。');
    if (!await claimSerial(conn, card.key, serial)) throw new HttpError(409, '这款卡的这个钢印号已经发过了。');
    const state = JSON.parse(rows[0].state_json);
    const wear = rollWear(1, finish, 0);
    const item = {
      instance_id: await allocateInstanceIds(conn, 1),
      key: card.key,
      rarity: card.rarity,
      serial_number: serial,
      wear_float: wear,
      finish,
      ...valuation(card, { serial_number: serial, wear_float: wear, finish }),
      locked: false,
      pinned: false,
      auto_sold: 0,
    };
    state.instances = [...(state.instances || []), item];
    state.counts = { ...state.counts, [card.key]: Number(state.counts?.[card.key] || 0) + 1 };
    state.unlocked = [...new Set([...(state.unlocked || []), card.key])];
    await conn.execute('UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?', [JSON.stringify(state), playerId]);
    return item;
  });
}

export async function setAutoSell(session, body) {
  return runIdempotent(session, body, 'set_auto_sell', (conn, state) => {
    const config = normalizeAutoSellConfig(body?.config || body, state.auto_sell_cfg);
    if (config.enabled && !TIERS.some((tier) => config.tiers[tier].enabled)) {
      throw new HttpError(400, '至少要选一类自动回收。');
    }
    state.auto_sell_cfg = config;
    return {};
  });
}
