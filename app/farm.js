/**
 * 农庄的存取、好友和串门。数值与规则在 farm-engine/ 的五个文件里，网页端用同一份来算倒计时和加成。
 *
 * 农庄存档放在玩家 state_json 的 farm 字段，只由 /api/farm/* 返回，主站的状态接口会剔除它。
 * 缘元只认 state.balance：读出来时临时放进 farm.yuan 给引擎加减，存回去时写回 balance，存档里不留 farm.yuan。
 * 时间推进是惰性的：每次读写前先把农庄推进到当前时刻。
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';
import { withTransaction } from './db.js';
import { HttpError } from './errors.js';
import { ownerLabel, profileColumns, profileOf } from './profile.js';
import { dayStringShanghai } from './util.js';

export const catalog = JSON.parse(fs.readFileSync(new URL('../data/farm-catalog.json', import.meta.url), 'utf8'));
const { CONFIG: C, FRIEND_RULES: FRIENDS, PRODUCTS, CROPS, ANIMALS, SPECIES, RATINGS } = catalog;

const byId = (list, id) => list.find((item) => item.id === id) || null;
const productName = (id) => (Object.hasOwn(PRODUCTS, id) ? PRODUCTS[id].name : id);

function getLevel(xp, thresholds) {
  let level = 1;
  thresholds.forEach((need, index) => {
    if (Number(xp) >= need) level = index + 1;
  });
  return level;
}

function getRating(rep) {
  const index = getLevel(rep, RATINGS.map((rating) => rating.need)) - 1;
  const current = RATINGS[index];
  const next = RATINGS[index + 1] || null;
  const signedProgress = (Number(rep) - current.need) / (next ? next.need - current.need : 400);
  return {
    index,
    name: current.name,
    next: next ? next.name : '已臻化境',
    progress: next ? Math.min(1, Math.max(0, signedProgress)) : 1,
    signedProgress: next ? signedProgress : Number(rep) >= current.need ? 1 : -1,
  };
}

/** 引擎是给浏览器写的普通脚本，挂在 window 上；这里给它一个只有数值表的 window。 */
function loadEngine() {
  const sandbox = { window: { YYZ_DATA: { ...catalog, getLevel, getRating, byId, productName } } };
  vm.createContext(sandbox);
  for (const name of ['state', 'farm', 'ranch', 'pond', 'inn']) {
    const file = new URL(`./farm-engine/engine-${name}.js`, import.meta.url);
    vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: `engine-${name}.js` });
  }
  const engine = sandbox.window.YYZ_ENGINE;
  // 庄务和天气跟全站一样按北京时间算，每天 04:00 换。
  engine.dayKey = (ms) => dayStringShanghai(Math.floor(Number(ms) / 1000) - C.taskResetHour * 3600);
  return engine;
}

export const farmEngine = loadEngine();
const E = farmEngine;

// ---------- 存档 ----------

/** 2 表示作物按整份计（一茬 4–12 份）；更早的存档一茬只有 2–3 份，还会有小数。 */
const UNIT_SCALE_VERSION = 2;
const OLD_YIELD = { rice: 3 };
const PROGRESS = ['farmXp', 'ranchXp', 'pondXp', 'innRep', 'served'];
const UPGRADES = ['field', 'ranch', 'pond', 'inn'];

const isObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const whole = (value) => Math.max(0, Math.round(Number(value) || 0));
const clamp = (value, min, max) => Math.min(max, Math.max(min, Math.round(Number(value) || 0)));

export function createInitialFarmState(now) {
  const farm = {
    version: 1,
    unitScaleVersion: UNIT_SCALE_VERSION,
    farmXp: 0,
    ranchXp: 0,
    pondXp: 0,
    innRep: 0,
    served: 0,
    plots: Array.from({ length: C.initialPlots }, () => ({ ...E.emptyPlot(), visitors: [], blessingLayers: [], blessingPct: 0 })),
    inventory: { ...C.initialInventory },
    quality: {},
    mutant: {},
    pens: Array.from({ length: C.penCount }, (_, i) => E.emptyPen(i + 1)),
    ponds: Array.from({ length: C.pondCount }, (_, i) => E.emptyPond(i + 1)),
    upgrades: Object.fromEntries(UPGRADES.map((kind) => [kind, { level: 0, busyUntil: 0 }])),
    builds: [],
    queue: [],
    orders: [],
    processQueue: [],
    inbox: [],
    lastSeen: now,
  };
  E.ensureDaily(farm, now);
  return farm;
}

/** 旧版存档只搬一次：库存按“够几茬”换算成新的份数，点单和庄务换成新的玩法。 */
function upgradeOldFarm(farm, now) {
  for (const id of Object.keys(isObject(farm.inventory) ? farm.inventory : {})) {
    const crop = byId(CROPS, id);
    farm.inventory[id] = Math.round((Number(farm.inventory[id]) || 0) * (crop ? crop.yield / (OLD_YIELD[id] || 2) : 1));
  }
  // 旧版上菜时就付了钱，桌上的客人可以直接散场。
  farm.orders = [];
  farm.queue = [];
  const { key, claimed } = isObject(farm.daily) ? farm.daily : {};
  farm.daily = null;
  E.ensureDaily(farm, now);
  farm.daily.claimed = claimed === true && key === dayStringShanghai(Math.floor(now / 1000));
  farm.unitScaleVersion = UNIT_SCALE_VERSION;
}

/** 祈福按访客分层，每层不超过上限；只有总数的旧数据拆成几层。 */
function blessingLayers(plot) {
  const { maxBlessingLayers: max, maxBlessingPctPerLayer: cap } = FRIENDS;
  if (Array.isArray(plot.blessingLayers)) return plot.blessingLayers.slice(0, max).map((pct) => clamp(pct, 1, cap));
  const layers = [];
  for (let rest = clamp(plot.blessingPct, 0, max * cap); rest > 0; rest -= cap) layers.push(Math.min(cap, rest));
  return layers;
}

const sum = (list) => list.reduce((total, n) => total + n, 0);

function setBlessing(plot, layers) {
  plot.blessingLayers = layers;
  plot.blessingPct = sum(layers);
}

/** 摘走多少份：不少于 1 份的整数，正常落在产量的 5–10%。 */
export function stealAmountForPct(cropYield, pct) {
  const { stealMinPct: min, stealMaxPct: max } = FRIENDS;
  const total = Math.max(1, whole(cropYield));
  const least = Math.max(1, Math.ceil((total * min) / 100));
  return clamp((total * clamp(pct, min, max)) / 100, least, Math.max(least, Math.floor((total * max) / 100)));
}

function normalizePlot(plot) {
  const crop = byId(CROPS, plot.crop);
  if (plot.crop && !crop) Object.assign(plot, E.emptyPlot());
  plot.fertilized = plot.fertilized === true;
  plot.visitors = (Array.isArray(plot.visitors) ? plot.visitors : []).filter(isObject);
  for (const visitor of plot.visitors) {
    visitor.pct = clamp(visitor.pct, FRIENDS.stealMinPct, FRIENDS.stealMaxPct);
    if (!(Number.isInteger(visitor.amount) && visitor.amount > 0)) visitor.amount = stealAmountForPct(crop?.yield, visitor.pct);
  }
  setBlessing(plot, blessingLayers(plot));
}

/** 补齐缺的字段。没有农庄，或是存档种子里那份没有版本号的占位数据，就新开一座。 */
export function normalizeFarm(raw, now) {
  if (raw?.version !== 1) return createInitialFarmState(now);
  const farm = raw;
  const fresh = createInitialFarmState(now);
  delete farm.yuan;
  if (farm.unitScaleVersion !== UNIT_SCALE_VERSION) upgradeOldFarm(farm, now);

  for (const key of PROGRESS) farm[key] = Number(farm[key]) || 0;
  const goods = isObject(farm.inventory) ? farm.inventory : fresh.inventory;
  farm.inventory = Object.fromEntries(Object.entries(goods).filter(([id]) => Object.hasOwn(PRODUCTS, id)).map(([id, n]) => [id, whole(n)]));
  farm.mutant = Object.fromEntries(Object.entries(isObject(farm.mutant) ? farm.mutant : {}).map(([id, n]) => [id, whole(n)]));
  // 带品质的份数不能比库存还多。
  farm.quality = Object.fromEntries(Object.entries(isObject(farm.quality) ? farm.quality : {}).map(([id, q]) => {
    const premium = Math.min(whole(q?.premium), farm.inventory[id] || 0);
    return [id, { fine: Math.min(whole(q?.fine), (farm.inventory[id] || 0) - premium), premium }];
  }));

  for (const [key, max] of [['plots', C.maxPlots], ['pens', C.maxPens], ['ponds', C.maxPonds]]) {
    const list = Array.isArray(farm[key]) ? farm[key].slice(0, max) : [];
    farm[key] = [...list, ...fresh[key].slice(list.length)].map((item, i) => (isObject(item) ? item : { ...fresh[key][0], id: i + 1 }));
  }
  farm.plots.forEach(normalizePlot);
  farm.pens.forEach((pen, i) => {
    if (pen.animalId && !byId(ANIMALS, pen.animalId)) farm.pens[i] = E.emptyPen(i + 1);
  });
  farm.ponds.forEach((pond, i) => {
    if (pond.speciesId && !byId(SPECIES, pond.speciesId)) farm.ponds[i] = E.emptyPond(i + 1);
  });

  if (!isObject(farm.upgrades)) farm.upgrades = {};
  for (const kind of UPGRADES) farm.upgrades[kind] = { level: whole(farm.upgrades[kind]?.level), busyUntil: whole(farm.upgrades[kind]?.busyUntil) };
  for (const key of ['builds', 'queue', 'orders', 'processQueue', 'inbox']) if (!Array.isArray(farm[key])) farm[key] = [];
  farm.inbox.length = Math.min(farm.inbox.length, FRIENDS.inboxLimit);
  E.ensureDaily(farm, now);
  return farm;
}

/** 读出玩家并把农庄推进到 now。 */
async function load(conn, playerId, now) {
  const [[row]] = await conn.execute('SELECT state_json FROM players WHERE player_id = ?', [playerId]);
  if (!row) throw new HttpError(404, '没有找到这个农庄号。');
  const state = JSON.parse(row.state_json);
  const { nickname, avatar } = profileOf(state);
  const before = JSON.stringify(state.farm);
  const farm = normalizeFarm(state.farm, now);
  const repaired = JSON.stringify(farm) !== before;
  farm.yuan = Number(state.balance) || 0;
  const { changed, events } = E.tick(farm, now);
  return { id: playerId, state, farm, now, label: ownerLabel(playerId, nickname), avatar, events, changed: changed || repaired };
}

async function save(conn, game) {
  const { yuan, ...farm } = game.farm;
  // 引擎里算错一次就会把玩家的钱弄没，宁可这次操作失败。
  if (!Number.isFinite(yuan)) throw new Error('农庄算出的缘元不是数字');
  Object.assign(game.state, { farm, balance: yuan });
  await conn.execute(
    'UPDATE players SET state_json = ?, version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?',
    [JSON.stringify(game.state), game.id]
  );
}

const unreadOf = (farm) => farm.inbox.filter((item) => !item.read).length;

const payload = (game) => ({
  ok: true,
  player: game.id,
  label: game.label,
  avatar: game.avatar,
  balance: game.farm.yuan,
  farm: game.farm,
  serverNow: game.now,
  inboxUnread: unreadOf(game.farm),
  events: game.events,
});

// ---------- 动作 ----------

/** 田块、畜栏、鱼塘、客位的序号；没给或不是整数时用 -1，对应不到任何一格。 */
const indexOf = (body) => (Number.isInteger(body.index) ? body.index : -1);
const textOf = (value) => (typeof value === 'string' ? value : '');

/** 收一块地：先按引擎算收成，再扣掉好友摘走的份数，加上祈福。 */
function harvestOne(farm, index, now) {
  const plot = farm.plots[index];
  const crop = plot?.crop;
  const before = farm.inventory[crop] || 0;
  const result = E.harvest(farm, index, now);
  if (!result.ok) return result;

  const stolen = Math.min(result.gain, sum(plot.visitors.map((visitor) => visitor.amount)));
  // 每位访客的祈福各算各的，再加起来。
  const blessed = sum(plot.blessingLayers.map((pct) => Math.round((result.gain * pct) / 100)));
  const gain = result.gain - stolen + blessed;
  farm.inventory[crop] = before + gain;
  // 摘走的先算优质、精良的，祈福多出来的都是普通的。
  const quality = farm.quality[crop];
  const premium = Math.min(quality.premium, stolen);
  quality.premium -= premium;
  quality.fine -= Math.min(quality.fine, stolen - premium);

  const next = plot.visitors.slice(0, FRIENDS.maxBlessingLayers).map((visitor) => visitor.pct);
  farm.plots[index].visitors = [];
  setBlessing(farm.plots[index], next);

  const name = productName(crop);
  const notes = [
    [result.fine && `精良×${result.fine}`, result.premium && `优质×${result.premium}`].filter(Boolean).join('、'),
    plot.blessingPct && `本茬祈福 +${plot.blessingPct}%`,
    stolen && `被摘走 ${stolen} 份`,
    next.length && `下一茬祈福 +${sum(next)}%`,
  ].filter(Boolean);
  return {
    ok: true,
    text: `${name}×${gain}`,
    message: `${result.mutated ? '变异了！' : ''}收获 ${name} ×${gain}${notes.length ? `（${notes.join('，')}）` : ''}${result.mutant ? `，额外收获变异${name} ×${result.mutant}` : ''}`,
  };
}

function harvestAll(farm, now) {
  const done = farm.plots.map((_, index) => harvestOne(farm, index, now)).filter((result) => result.ok);
  if (!done.length) return { ok: false, message: '还没有可收的作物' };
  return { ok: true, message: `收获：${done.map((result) => result.text).join('、')}` };
}

function plant(farm, body, now) {
  const index = indexOf(body);
  const layers = farm.plots[index]?.blessingLayers || [];
  const result = E.plant(farm, index, textOf(body.seed), now);
  if (result.ok) {
    farm.plots[index].visitors = [];
    setBlessing(farm.plots[index], layers);
  }
  return result;
}

const ACTIONS = {
  plant,
  fix: (farm, body, now) => E.fixPlot(farm, indexOf(body), now),
  fertilize: (farm, body, now) => E.fertilize(farm, indexOf(body), now),
  harvest: (farm, body, now) => harvestOne(farm, indexOf(body), now),
  care_all: (farm, body, now) => E.careAll(farm, now),
  harvest_all: (farm, body, now) => harvestAll(farm, now),
  clear_plot: (farm, body) => E.clearPlot(farm, indexOf(body)),
  expand: (farm, body, now) => E.expand(farm, textOf(body.kind), now),
  upgrade: (farm, body, now) => E.startUpgrade(farm, textOf(body.kind), now),
  process: (farm, body, now) => E.processItem(farm, textOf(body.product), body.count, now),
  process_all: (farm, body, now) => E.processAllQueued(farm, now),
  buy_animal: (farm, body) => E.buyAnimal(farm, textOf(body.animal)),
  feed_pen: (farm, body, now) => E.feedPen(farm, indexOf(body), now),
  collect_pen: (farm, body) => E.collectPen(farm, indexOf(body)),
  clean_pen: (farm, body) => E.cleanPen(farm, indexOf(body)),
  collect_all_pens: (farm) => E.collectAllPens(farm),
  clean_all_pens: (farm) => E.cleanAllPens(farm),
  clear_pen: (farm, body) => E.clearPen(farm, indexOf(body)),
  stock_pond: (farm, body, now) => E.stockPond(farm, indexOf(body), textOf(body.species), now),
  feed_pond: (farm, body, now) => E.feedPond(farm, indexOf(body), now),
  oxygenate_pond: (farm, body) => E.oxygenatePond(farm, indexOf(body)),
  harvest_pond: (farm, body, now) => E.harvestPond(farm, indexOf(body), now),
  harvest_all_ponds: (farm, body, now) => E.harvestAllPonds(farm, now),
  clear_pond: (farm, body) => E.clearPond(farm, indexOf(body)),
  livestock_care_all: (farm, body, now) => E.livestockCareAll(farm, now),
  livestock_harvest_all: (farm, body, now) => E.livestockHarvestAll(farm, now),
  start_batch: (farm, body, now) => E.startBatch(farm, now),
  serve_order: (farm, body, now) => E.serveOrder(farm, indexOf(body), now, textOf(body.dish)),
  claim_task: (farm, body) => E.claimTask(farm, textOf(body.task)),
  claim_daily: (farm) => E.claimDaily(farm),
  sell_product: (farm, body) => E.sellProduct(farm, textOf(body.product), body.all ? farm.inventory[textOf(body.product)] : body.count),
  merchant_sell: (farm, body, now) => E.sellToMerchant(farm, textOf(body.product), body.count, now),
};
export const FARM_ACTIONS = Object.keys(ACTIONS);

export async function getFarmState(session, body, now = Date.now()) {
  return withTransaction(async (conn) => {
    const game = await load(conn, session.player_id, now);
    if (game.changed) await save(conn, game);
    return payload(game);
  });
}

export async function farmAction(session, body, now = Date.now()) {
  if (typeof body.action !== 'string' || !Object.hasOwn(ACTIONS, body.action)) throw new HttpError(400, '未知的农场操作。');
  return withTransaction(async (conn) => {
    const game = await load(conn, session.player_id, now);
    const result = ACTIONS[body.action](game.farm, body, now);
    if (!result.ok) throw new HttpError(400, result.message);
    await save(conn, game);
    return { ...payload(game), message: result.message };
  });
}

// ---------- 好友 ----------

/** 好友和发出去的申请合起来的上限，收到的申请也最多列这么多条。 */
export const FRIEND_MAX = 200;

function targetOf(session, body) {
  const target = textOf(body.player).trim().toUpperCase();
  if (!target) throw new HttpError(400, '请填写农庄号。');
  if (target === session.player_id) throw new HttpError(400, '这是你自己的农庄。');
  return target;
}

/** friends 表里一对好友只存一行，编号小的在前。 */
const pairOf = (a, b) => (a < b ? [a, b] : [b, a]);

async function areFriends(conn, a, b) {
  const [rows] = await conn.execute('SELECT 1 FROM friends WHERE player_a = ? AND player_b = ?', pairOf(a, b));
  return rows.length > 0;
}

async function requireFriend(conn, a, b) {
  if (!(await areFriends(conn, a, b))) throw new HttpError(403, '只有好友才能串门。');
}

async function requestStatus(conn, from, to) {
  const [[row]] = await conn.execute('SELECT status FROM friend_requests WHERE from_id = ? AND to_id = ?', [from, to]);
  return row?.status;
}

async function requireRoom(conn, playerId, message) {
  const [[{ total }]] = await conn.execute(
    `SELECT (SELECT COUNT(*) FROM friends WHERE player_a = ? OR player_b = ?)
          + (SELECT COUNT(*) FROM friend_requests WHERE from_id = ? AND status = 'pending') AS total`,
    [playerId, playerId, playerId]
  );
  if (total >= FRIEND_MAX) throw new HttpError(400, message);
}

/** 结为好友，两边之间的申请都清掉。 */
async function befriend(conn, a, b) {
  await conn.execute('INSERT OR IGNORE INTO friends (player_a, player_b) VALUES (?, ?)', pairOf(a, b));
  await conn.execute('DELETE FROM friend_requests WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)', [a, b, b, a]);
}

async function socialOf(conn, game) {
  const people = async (sql, params) => {
    const [rows] = await conn.execute(`SELECT p.player_id AS id, ${profileColumns('p')} FROM ${sql}`, params);
    return rows.map(({ id, nickname, avatar }) => ({ id, label: ownerLabel(id, nickname), avatar: avatar || '' }));
  };
  const { id, label, avatar } = game;
  return {
    ok: true,
    self: { farmId: id, label, avatar },
    friends: await people('friends f JOIN players p ON p.player_id = CASE WHEN f.player_a = ? THEN f.player_b ELSE f.player_a END WHERE f.player_a = ? OR f.player_b = ? ORDER BY f.created_at DESC, id', [id, id, id]),
    incoming: await people(`friend_requests r JOIN players p ON p.player_id = r.from_id WHERE r.to_id = ? AND r.status = 'pending' ORDER BY r.created_at DESC, id LIMIT ${FRIEND_MAX}`, [id]),
    outgoing: await people("friend_requests r JOIN players p ON p.player_id = r.to_id WHERE r.from_id = ? AND r.status = 'pending' ORDER BY r.created_at DESC, id", [id]),
    inbox: game.farm.inbox,
    unread: unreadOf(game.farm),
  };
}

export async function getFarmSocial(session, body, now = Date.now()) {
  return withTransaction(async (conn) => socialOf(conn, await load(conn, session.player_id, now)));
}

export async function sendFriendRequest(session, body, now = Date.now()) {
  const me = session.player_id;
  const target = targetOf(session, body);
  return withTransaction(async (conn) => {
    await load(conn, target, now);
    if (await areFriends(conn, me, target)) throw new HttpError(400, '你们已经是好友了。');
    const sent = await requestStatus(conn, me, target);
    if (sent === 'pending') throw new HttpError(400, '已经发送过好友申请，等待对方处理。');
    // 对方也申请过你，不用再等，直接成为好友。
    const mutual = (await requestStatus(conn, target, me)) === 'pending';
    if (sent === 'rejected' && !mutual) throw new HttpError(400, '对方拒绝过你的申请，要由对方来加你。');
    await requireRoom(conn, me, `好友和申请最多 ${FRIEND_MAX} 个。`);
    if (mutual) await befriend(conn, me, target);
    else await conn.execute("INSERT OR REPLACE INTO friend_requests (from_id, to_id, status) VALUES (?, ?, 'pending')", [me, target]);
    return { ...(await socialOf(conn, await load(conn, me, now))), message: mutual ? '对方也申请过你，你们成为了好友。' : '好友申请已发送，等待对方同意。' };
  });
}

export async function respondFriendRequest(session, body, now = Date.now()) {
  const me = session.player_id;
  const from = targetOf(session, body);
  const { action } = body;
  if (action !== 'accept' && action !== 'reject') throw new HttpError(400, '处理方式无效。');
  return withTransaction(async (conn) => {
    if ((await requestStatus(conn, from, me)) !== 'pending') throw new HttpError(404, '没有找到待处理的好友申请。');
    if (action === 'accept') {
      await requireRoom(conn, me, `好友和申请最多 ${FRIEND_MAX} 个，先删掉几个再同意。`);
      await befriend(conn, me, from);
    } else {
      await conn.execute("UPDATE friend_requests SET status = 'rejected' WHERE from_id = ? AND to_id = ?", [from, me]);
    }
    return { ...(await socialOf(conn, await load(conn, me, now))), message: action === 'accept' ? '已同意，你们成为了好友。' : '已拒绝该申请。' };
  });
}

/** 删除好友；还不是好友时撤回自己发出的申请。 */
export async function removeFriend(session, body, now = Date.now()) {
  const me = session.player_id;
  const target = targetOf(session, body);
  return withTransaction(async (conn) => {
    const friends = await areFriends(conn, me, target);
    if (friends) await conn.execute('DELETE FROM friends WHERE player_a = ? AND player_b = ?', pairOf(me, target));
    else await conn.execute("DELETE FROM friend_requests WHERE from_id = ? AND to_id = ? AND status = 'pending'", [me, target]);
    return { ...(await socialOf(conn, await load(conn, me, now))), message: friends ? '已删除好友。' : '已撤回申请。' };
  });
}

// ---------- 串门 ----------

/** 给来访好友看的田地，不带库存、缘元和收件箱，也不透露其他访客的编号。 */
function visitView(game, viewer) {
  const { farm, now } = game;
  const levels = E.levels(farm);
  return {
    owner: { id: game.id, label: game.label, avatar: game.avatar },
    serverNow: now,
    levels: { farm: levels.farm.level, ranch: levels.ranch.level, pond: levels.pond.level, inn: levels.inn.name },
    plots: farm.plots.map((plot, index) => ({
      index,
      crop: plot.crop,
      cropName: plot.crop ? productName(plot.crop) : '',
      issue: plot.issue || null,
      readyAt: plot.readyAt,
      visitors: plot.visitors.map((visitor) => ({ label: visitor.label || ownerLabel(visitor.player), pct: visitor.pct, mine: visitor.player === viewer })),
      nextBlessPct: sum(plot.visitors.map((visitor) => visitor.pct)),
    })),
  };
}

export async function visitFarm(session, body, now = Date.now()) {
  const target = targetOf(session, body);
  return withTransaction(async (conn) => {
    await requireFriend(conn, session.player_id, target);
    const host = await load(conn, target, now);
    if (host.changed) await save(conn, host);
    return { ok: true, visit: visitView(host, session.player_id) };
  });
}

/** 摘走好友一块成熟作物的 5–10%（至少 1 份），对方下一茬按同样比例祈福。 */
export async function stealFarm(session, body, now = Date.now()) {
  const target = targetOf(session, body);
  const index = indexOf(body);
  return withTransaction(async (conn) => {
    await requireFriend(conn, session.player_id, target);
    const guest = await load(conn, session.player_id, now);
    const host = await load(conn, target, now);
    const plot = host.farm.plots[index];
    if (!plot?.crop) throw new HttpError(400, '这块地还没有作物。');
    if (plot.issue) throw new HttpError(400, '主人在忙，这块地暂时不能摘。');
    if (now < plot.readyAt) throw new HttpError(400, '这块作物还没有成熟。');
    if (plot.visitors.some((visitor) => visitor.player === guest.id)) throw new HttpError(409, '这块地本轮已经摘过了，等主人家收完再来吧。');
    if (plot.visitors.length >= FRIENDS.maxVisitors) throw new HttpError(409, '这片作物所剩无几，给主人留点吧～');

    const crop = byId(CROPS, plot.crop);
    const pct = crypto.randomInt(FRIENDS.stealMinPct, FRIENDS.stealMaxPct + 1);
    const amount = stealAmountForPct(crop.yield, pct);
    E.addItem(guest.farm, crop.id, amount);
    plot.visitors.push({ player: guest.id, label: guest.label, pct, amount, at: now });
    host.farm.inbox.unshift({ id: crypto.randomUUID(), from: guest.id, fromLabel: guest.label, fieldNo: index + 1, cropName: productName(crop.id), pct, amount, at: now, read: false });
    host.farm.inbox.length = Math.min(host.farm.inbox.length, FRIENDS.inboxLimit);
    await save(conn, guest);
    await save(conn, host);
    return { ...payload(guest), message: `摘走 ${amount} 份${productName(crop.id)}（${pct}%），对方下一茬祈福 +${pct}%。`, visit: visitView(host, guest.id) };
  });
}

export async function readInbox(session, body, now = Date.now()) {
  return withTransaction(async (conn) => {
    const game = await load(conn, session.player_id, now);
    const unread = unreadOf(game.farm);
    for (const item of game.farm.inbox) item.read = true;
    if (unread || game.changed) await save(conn, game);
    return { ok: true, inbox: game.farm.inbox, unread: 0 };
  });
}
