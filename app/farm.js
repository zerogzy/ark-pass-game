import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { withTransaction } from './db.js';
import { applyDynamicState } from './state.js';
import { HttpError } from './errors.js';
import { dayStringShanghai, nowSec } from './util.js';

const catalog = JSON.parse(
  fs.readFileSync(new URL('../data/farm-catalog.json', import.meta.url), 'utf8')
);
const C = catalog.CONFIG;
const FRIENDS = catalog.FRIEND_RULES;
const GUEST_SLOTS = 3;
const UNIT_SCALE = 10;
const UNIT_SCALE_VERSION = 2;

function byId(list, id) {
  for (const item of list) if (item.id === id) return item;
  return null;
}

function getLevel(xp, thresholds) {
  let level = 1;
  for (let i = 0; i < thresholds.length; i++) if (Number(xp) >= thresholds[i]) level = i + 1;
  return level;
}

function getRating(rep) {
  let index = 0;
  for (let i = 0; i < catalog.RATINGS.length; i++) {
    if (Number(rep) >= catalog.RATINGS[i].need) index = i;
  }
  const current = catalog.RATINGS[index];
  const next = catalog.RATINGS[index + 1] || null;
  const progress = next
    ? Math.min(1, Math.max(0, (Number(rep) - current.need) / (next.need - current.need)))
    : 1;
  const span = next ? (next.need - current.need) : 400;
  const signedProgress = next ? (Number(rep) - current.need) / span : (Number(rep) >= current.need ? 1 : -1);
  return {
    index,
    name: current.name,
    next: next ? next.name : '已臻化境',
    progress,
    signedProgress,
  };
}

function productName(id) {
  return catalog.PRODUCTS[id] ? catalog.PRODUCTS[id].name : id;
}

const engineData = {
  ...catalog,
  getLevel,
  getRating,
  byId,
  productName,
};

function loadEngine() {
  const sandbox = { window: { YYZ_DATA: engineData }, console };
  vm.createContext(sandbox);
  for (const name of [
    'engine-state.js',
    'engine-farm.js',
    'engine-ranch.js',
    'engine-pond.js',
    'engine-inn.js',
  ]) {
    const file = new URL(`./farm-engine/${name}`, import.meta.url);
    vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: name });
  }
  const engine = sandbox.window.YYZ_ENGINE;
  if (!engine) throw new Error('Farm engine failed to load.');
  // All daily counters use the same Beijing day as the rest of the site,
  // rotated at 04:00 like the card-pool reset (CONFIG.taskResetHour).
  const resetShiftSec = (C.taskResetHour || 4) * 3600;
  engine.dayKey = (ms) => dayStringShanghai(Math.floor(Number(ms) / 1000) - resetShiftSec);
  return engine;
}

const E = loadEngine();

function amount(value) {
  return Math.round(Number(value) || 0).toLocaleString('zh-CN', { maximumFractionDigits: 0 });
}

function clampInt(value, min, max) {
  const n = Math.round(Number(value) || 0);
  return Math.min(max, Math.max(min, n));
}

function clampLayerPct(value) {
  return clampInt(value, 1, FRIENDS.maxBlessingPctPerLayer);
}

function sumLayers(layers) {
  return layers.reduce((sum, pct) => sum + (Math.round(Number(pct)) || 0), 0);
}

// Split a legacy scalar blessing percentage into <=maxBlessingLayers independent
// integer layers (each <=maxBlessingPctPerLayer) while preserving its total.
function decomposeBlessingPct(pct) {
  let rest = Math.min(
    Math.max(0, Math.round(Number(pct) || 0)),
    FRIENDS.maxBlessingLayers * FRIENDS.maxBlessingPctPerLayer
  );
  const layers = [];
  while (rest > 0 && layers.length < FRIENDS.maxBlessingLayers) {
    const chunk = Math.min(FRIENDS.maxBlessingPctPerLayer, rest);
    layers.push(chunk);
    rest -= chunk;
  }
  return layers;
}

function normalizeLayerArray(layers) {
  if (!Array.isArray(layers)) return null;
  return layers
    .map((pct) => clampLayerPct(pct))
    .filter((pct) => pct > 0)
    .slice(0, FRIENDS.maxBlessingLayers);
}

function getBlessingLayers(plot) {
  if (!plot || typeof plot !== 'object') return [];
  const norm = normalizeLayerArray(plot.blessingLayers);
  return norm !== null ? norm : decomposeBlessingPct(plot.blessingPct);
}

function setPlotBlessingLayers(plot, layers) {
  const clean = normalizeLayerArray(layers) || [];
  plot.blessingLayers = clean;
  plot.blessingPct = sumLayers(clean);
}

// Integer steal amount strictly inside [stealMinPct%, stealMaxPct%] of base yield.
function stealAmountForPct(cropYield, pct) {
  const y = Math.max(1, Math.round(Number(cropYield) || 0));
  const p = clampInt(pct, FRIENDS.stealMinPct, FRIENDS.stealMaxPct);
  const lo = Math.max(1, Math.ceil((y * FRIENDS.stealMinPct) / 100));
  const hi = Math.max(lo, Math.floor((y * FRIENDS.stealMaxPct) / 100));
  return clampInt(Math.round((y * p) / 100), lo, hi);
}

function visitorUnits(visitor, cropYield) {
  const n = Number(visitor && visitor.amount);
  if (Number.isInteger(n) && n > 0) return n;
  return stealAmountForPct(cropYield, visitor && visitor.pct);
}

function playerLabel(playerId, nickname) {
  if (nickname) return nickname;
  return "PASS-" + String(playerId).replace(/[^a-zA-Z0-9]/g, "").slice(-4).toUpperCase();
}
function emptyPlot() {
  return { ...E.emptyPlot(), visitors: [], blessingLayers: [], blessingPct: 0 };
}

async function loadNicknames(conn, ids) {
  const map = {};
  const unique = [...new Set((ids || []).filter(Boolean))];
  if (!unique.length) return map;
  const placeholders = unique.map(() => '?').join(',');
  const [rows] = await conn.execute(
    `SELECT player_id, state_json FROM players WHERE player_id IN (${placeholders})`,
    unique
  );
  for (const row of rows) {
    try {
      const st = JSON.parse(row.state_json || '{}');
      if (st.nickname) map[row.player_id] = String(st.nickname);
    } catch (e) { /* ignore malformed state */ }
  }
  return map;
}

function emptyPen(id) {
  return E.emptyPen(id);
}

function emptyPond(id) {
  return E.emptyPond(id);
}

function createInitialFarmState(nowMs, yuan = 0) {
  const farm = {
    version: 1,
    unitScaleVersion: UNIT_SCALE_VERSION,
    yuan: Number(yuan) || 0,
    farmXp: 0,
    ranchXp: 0,
    pondXp: 0,
    innRep: 0,
    served: 0,
    plots: Array.from({ length: C.initialPlots }, emptyPlot),
    inventory: { ...(C.initialInventory || {}) },
    quality: {},
    mutant: {},
    pens: Array.from({ length: C.penCount }, (_, i) => emptyPen(i + 1)),
    ponds: Array.from({ length: C.pondCount }, (_, i) => emptyPond(i + 1)),
    upgrades: {
      field: { level: 0, busyUntil: 0 },
      ranch: { level: 0, busyUntil: 0 },
      pond: { level: 0, busyUntil: 0 },
      inn: { level: 0, busyUntil: 0 },
    },
    builds: [],
    queue: [],
    orders: [],
    inbox: [],
    lastSeen: nowMs,
  };
  E.ensureDaily(farm, nowMs);
  return farm;
}

function ensurePlotExtras(plot) {
  let changed = false;
  if (!plot || typeof plot !== 'object') return changed;
  if (!Array.isArray(plot.visitors)) {
    plot.visitors = [];
    changed = true;
  }
  const crop = plot.crop ? byId(catalog.CROPS, plot.crop) : null;
  const cropYield = crop ? crop.yield : 0;
  for (const item of plot.visitors) {
    if (!item || typeof item !== 'object') continue;
    const cleanPct = clampInt(item.pct, FRIENDS.stealMinPct, FRIENDS.stealMaxPct);
    const cleanAmount = visitorUnits(item, cropYield);
    if (item.pct !== cleanPct || item.amount !== cleanAmount) {
      item.pct = cleanPct;
      item.amount = cleanAmount;
      changed = true;
    }
  }
  const layers = getBlessingLayers(plot);
  const totalPct = sumLayers(layers);
  const layersDiffer =
    !Array.isArray(plot.blessingLayers) ||
    plot.blessingLayers.length !== layers.length ||
    layers.some((v, i) => plot.blessingLayers[i] !== v);
  if (layersDiffer || plot.blessingPct !== totalPct) {
    plot.blessingLayers = layers;
    plot.blessingPct = totalPct;
    changed = true;
  }
  return changed;
}

function normalizeFarm(state, nowMs) {
  let changed = false;
  if (!state.farm || typeof state.farm !== 'object') {
    state.farm = createInitialFarmState(nowMs, Number(state.balance) || 0);
    return true;
  }
  const farm = state.farm;
  const legacyUnits = farm.unitScaleVersion !== UNIT_SCALE_VERSION;
  if (typeof farm.version !== 'number') {
    farm.version = 1;
    changed = true;
  }
  for (const key of ['farmXp', 'ranchXp', 'pondXp', 'innRep', 'served']) {
    if (!Number.isFinite(Number(farm[key]))) {
      farm[key] = 0;
      changed = true;
    }
  }
  if (!farm.inventory || typeof farm.inventory !== 'object') {
    farm.inventory = { ...C.initialInventory };
    farm.unitScaleVersion = UNIT_SCALE_VERSION;
    changed = true;
  } else if (legacyUnits) {
    // One-time migration from legacy crop units (yield 2/3) to integer units (x10).
    // Existing fractional crop crumbs become exact integer units; non-crop stays integer.
    const scaled = {};
    for (const [id, val] of Object.entries(farm.inventory)) {
      const n = Number(val) || 0;
      const kind = catalog.PRODUCTS[id] ? catalog.PRODUCTS[id].kind : '';
      const next = kind === 'crop' ? Math.round(n * UNIT_SCALE) : Math.ceil(n);
      scaled[id] = Math.max(0, next);
    }
    farm.inventory = scaled;
    farm.unitScaleVersion = UNIT_SCALE_VERSION;
    changed = true;
  } else {
    for (const [id, val] of Object.entries(farm.inventory)) {
      const clean = Math.max(0, Math.round(Number(val) || 0));
      if (farm.inventory[id] !== clean) {
        farm.inventory[id] = clean;
        changed = true;
      }
    }
    if (farm.unitScaleVersion !== UNIT_SCALE_VERSION) {
      farm.unitScaleVersion = UNIT_SCALE_VERSION;
      changed = true;
    }
  }
  if (!Array.isArray(farm.plots)) {
    farm.plots = [];
    changed = true;
  }
  while (farm.plots.length < C.initialPlots) {
    farm.plots.push(emptyPlot());
    changed = true;
  }
  if (farm.plots.length > C.maxPlots) {
    farm.plots.length = C.maxPlots;
    changed = true;
  }
  for (const plot of farm.plots) if (ensurePlotExtras(plot)) changed = true;

  if (!Array.isArray(farm.pens)) {
    farm.pens = [];
    changed = true;
  }
  while (farm.pens.length < C.penCount) {
    farm.pens.push(emptyPen(farm.pens.length + 1));
    changed = true;
  }
  if (farm.pens.length > (C.maxPens || C.penCount)) {
    farm.pens.length = C.maxPens || C.penCount;
    changed = true;
  }

  if (!Array.isArray(farm.ponds)) {
    farm.ponds = [];
    changed = true;
  }
  while (farm.ponds.length < C.pondCount) {
    farm.ponds.push(emptyPond(farm.ponds.length + 1));
    changed = true;
  }
  if (farm.ponds.length > (C.maxPonds || C.pondCount)) {
    farm.ponds.length = C.maxPonds || C.pondCount;
    changed = true;
  }

  if (!Array.isArray(farm.orders)) {
    // v41：客人由「开始营业」批次驱动，不再自动刷新。
    farm.orders = [];
    changed = true;
  }
  if (!Array.isArray(farm.queue)) {
    farm.queue = [];
    changed = true;
  }
  if (!Array.isArray(farm.builds)) {
    farm.builds = [];
    changed = true;
  }
  if (!farm.quality || typeof farm.quality !== 'object') {
    farm.quality = {};
    changed = true;
  }
  if (!farm.mutant || typeof farm.mutant !== 'object') {
    farm.mutant = {};
    changed = true;
  }
  if (!farm.upgrades || typeof farm.upgrades !== 'object') {
    farm.upgrades = {};
    changed = true;
  }
  for (const kind of ['field', 'ranch', 'pond', 'inn']) {
    if (!farm.upgrades[kind] || typeof farm.upgrades[kind] !== 'object') {
      farm.upgrades[kind] = { level: 0, busyUntil: 0 };
      changed = true;
    }
    const up = farm.upgrades[kind];
    if (!Number.isFinite(Number(up.level)) || Number(up.level) < 0) {
      up.level = 0;
      changed = true;
    }
    if (!Number.isFinite(Number(up.busyUntil)) || Number(up.busyUntil) < 0) {
      up.busyUntil = 0;
      changed = true;
    }
  }
  // 品质/变异库存为整数且品质子集不超总库存。
  for (const [id, q] of Object.entries(farm.quality)) {
    const have = Math.max(0, Math.round(Number(farm.inventory[id]) || 0));
    const target = (q && typeof q === 'object') ? q : { fine: 0, premium: 0 };
    let fine = Math.max(0, Math.round(Number(target.fine) || 0));
    let premium = Math.max(0, Math.round(Number(target.premium) || 0));
    if (fine + premium > have) {
      premium = Math.min(premium, have);
      fine = Math.max(0, Math.min(fine, have - premium));
    }
    if (target.fine !== fine || target.premium !== premium || farm.quality[id] !== target) {
      farm.quality[id] = { fine, premium };
      changed = true;
    }
  }
  for (const id of Object.keys(farm.mutant)) {
    const clean = Math.max(0, Math.round(Number(farm.mutant[id]) || 0));
    if (farm.mutant[id] !== clean) {
      farm.mutant[id] = clean;
      changed = true;
    }
  }
  if (!Array.isArray(farm.inbox)) {
    farm.inbox = [];
    changed = true;
  }
  if (farm.inbox.length > FRIENDS.inboxLimit) {
    farm.inbox.length = FRIENDS.inboxLimit;
    changed = true;
  }
  if (!farm.daily || typeof farm.daily !== 'object' || !Array.isArray(farm.daily.tasks)) {
    // 迁移：旧版 daily 计数（crop/ranch/pond/inn）换为 04:00 轮换任务池。
    const key = E.dayKey(nowMs);
    const tasks = E.rollDailyTasks(key);
    const climate = E.rollDailyClimate(key);
    farm.daily = {
      key,
      claimed: !!((farm.daily && farm.daily.claimed)),
      tasks,
      weather: climate.weather,
      season: climate.season,
      batch: (farm.daily && farm.daily.batch) || { active: false, total: 0, served: 0, left: 0, done: false },
    };
    changed = true;
  }
  return changed;
}

function prepareFarm(state, nowMs, { tick = true } = {}) {
  let changed = normalizeFarm(state, nowMs);
  const farm = state.farm;
  // The pass wallet is authoritative. The engine reads/writes farm.yuan, so
  // copy the wallet in before each operation and back out afterwards.
  farm.yuan = Number(state.balance) || 0;
  const dailyKey = farm.daily.key;
  E.ensureDaily(farm, nowMs);
  if (dailyKey !== farm.daily.key) changed = true;
  let events = [];
  if (tick) {
    const result = E.tick(farm, nowMs);
    if (result && result.changed) changed = true;
    events = (result && result.events) || [];
  }
  return { changed, events };
}

function syncMoneyOut(state) {
  if (!state.farm) return;
  state.balance = Number(state.farm.yuan) || 0;
}

function harvestOne(farm, index, nowMs) {
  const plot = farm.plots[index];
  if (!plot || !plot.crop) return { ok: false, message: '这块地还没有作物' };
  if (plot.issue) return { ok: false, message: '先处理' + plot.issue + '才能收获' };
  if (nowMs < plot.readyAt) return { ok: false, message: '还没成熟，再等等' };

  const cropId = plot.crop;
  const crop = byId(catalog.CROPS, cropId);
  const cropYield = crop ? crop.yield : 0;
  const before = Math.max(0, Math.round(Number(farm.inventory[cropId] || 0)));
  const activeLayers = getBlessingLayers(plot);
  const visitors = Array.isArray(plot.visitors) ? plot.visitors : [];
  // Exact integer units already taken by each visitor this cycle (deducted once).
  const stolenUnits = visitors.reduce((sum, item) => sum + visitorUnits(item, cropYield), 0);
  const stolenPct = visitors.reduce((sum, item) => sum + clampInt(item.pct, FRIENDS.stealMinPct, FRIENDS.stealMaxPct), 0);
  // Next crop gets each visitor's own independent layer (each capped, max 3 layers).
  const nextLayers = visitors.slice(0, FRIENDS.maxBlessingLayers).map((item) => clampLayerPct(item.pct));

  const result = E.harvest(farm, index, nowMs);
  if (!result.ok) return result;

  const engineGain = Math.max(0, Math.round(Number(farm.inventory[cropId] || 0) - before));
  // Each player's layer is an independent multiplier zone computed on its own,
  // then the per-layer integer bonuses are summed (additive, never compounded/max-only).
  const layerBonuses = activeLayers.map((layerPct) => Math.round((engineGain * layerPct) / 100));
  const blessingBonus = layerBonuses.reduce((sum, n) => sum + n, 0);
  const activeBlessingPct = sumLayers(activeLayers);
  const gain = Math.max(0, engineGain - stolenUnits + blessingBonus);
  farm.inventory[cropId] = before + gain;

  // 品质标签必须与最终库存守恒：偷摘先扣优质/精良标签，祈福加成算普通。
  const quality = farm.quality[cropId] || { fine: 0, premium: 0 };
  let stealLeft = Math.min(stolenUnits, engineGain);
  const takeP = Math.min(quality.premium, stealLeft);
  quality.premium -= takeP;
  stealLeft -= takeP;
  const takeF = Math.min(quality.fine, stealLeft);
  quality.fine -= takeF;
  farm.quality[cropId] = quality;

  const nextPlot = farm.plots[index];
  nextPlot.visitors = [];
  setPlotBlessingLayers(nextPlot, nextLayers);
  const mutated = !!result.mutated;
  const name = productName(cropId);
  const extras = [];
  if (result.fine || result.premium) {
    const tags = [];
    if (result.fine) tags.push(`精良×${amount(result.fine)}`);
    if (result.premium) tags.push(`优质×${amount(result.premium)}`);
    extras.push(tags.join('、'));
  }
  if (activeBlessingPct > 0) extras.push(`本茬祈福 +${activeBlessingPct}%`);
  if (stolenUnits > 0) extras.push(`被摘走 ${amount(stolenUnits)} 份`);
  if (nextLayers.length > 0) extras.push(`下一茬祈福 +${stolenPct}%`);
  return {
    ok: true,
    message:
      `${mutated ? '变异了！' : ''}收获 ${name} ×${amount(gain)}` +
      (extras.length ? `（${extras.join('，')}）` : '') +
      (result.mutant ? `，额外收获变异${name} ×${amount(result.mutant)}` : ''),
    harvest: {
      crop: cropId,
      name,
      gain,
      fine: result.fine || 0,
      premium: result.premium || 0,
      mutant: result.mutant || 0,
      mutated,
      activeBlessingPct,
      stolenPct,
      stolenUnits,
      blessingBonus,
      nextBlessingPct: stolenPct,
    },
  };
}

function harvestAll(farm, nowMs) {
  const names = [];
  for (let index = 0; index < farm.plots.length; index += 1) {
    const plot = farm.plots[index];
    if (!plot || !plot.crop || plot.issue || nowMs < plot.readyAt) continue;
    const result = harvestOne(farm, index, nowMs);
    if (result.ok) names.push(`${result.harvest.name}×${amount(result.harvest.gain)}`);
  }
  if (!names.length) return { ok: false, message: '还没有可收的作物' };
  return { ok: true, message: `收获：${names.join('、')}` };
}

function sellProduct(farm, productId, all, countInput) {
  const product = catalog.PRODUCTS[productId];
  if (!product) return { ok: false, message: '仓库里没有这件东西' };
  const have = Math.max(0, Math.round(Number(farm.inventory[productId]) || 0));
  if (have < 1) return { ok: false, message: '仓库里没有这件东西' };
  let count = all ? have : Math.floor(Number(countInput) || 1);
  if (!Number.isFinite(count) || count < 1) count = 1;
  count = Math.min(count, have);
  return E.sellProduct(farm, productId, count);
}

function applyFarmAction(state, action, body, nowMs) {
  const farm = state.farm;
  const index = Number(body && body.index);
  const result = (() => {
    switch (action) {
      case 'plant': {
        const old = farm.plots[index] || {};
        const out = E.plant(farm, index, String((body && body.seed) || ''), nowMs);
        if (out.ok) {
          const planted = farm.plots[index];
          planted.visitors = [];
          // Carry independent blessing layers across empty-plot harvest -> planting.
          setPlotBlessingLayers(planted, getBlessingLayers(old));
        }
        return out;
      }
      case 'fix':
        return E.fixPlot(farm, index, nowMs);
      case 'fertilize':
        return E.fertilize(farm, index, nowMs);
      case 'harvest':
        return harvestOne(farm, index, nowMs);
      case 'care_all':
        return E.careAll(farm, nowMs);
      case 'harvest_all':
        return harvestAll(farm, nowMs);
      case 'expand': {
        const out = E.expand(farm, String((body && body.kind) || 'plot'), nowMs);
        return out;
      }
      case 'upgrade':
        return E.startUpgrade(farm, String((body && body.kind) || ''), nowMs);
      case 'process':
        return E.processItem(farm, String((body && body.product) || ''), body && body.count, nowMs);
      case 'process_all':
        return E.processAllQueued(farm, nowMs);
      case 'livestock_care_all':
        return E.livestockCareAll(farm, nowMs);
      case 'livestock_harvest_all':
        return E.livestockHarvestAll(farm, nowMs);
      case 'claim_task':
        return E.claimTask(farm, String((body && body.task) || ''));
      case 'start_batch':
        return E.startBatch(farm, nowMs);
      case 'buy_animal':
        return E.buyAnimal(farm, String((body && body.animal) || ''));
      case 'feed_pen':
        return E.feedPen(farm, index, nowMs);
      case 'collect_pen':
        return E.collectPen(farm, index);
      case 'clean_pen':
        return E.cleanPen(farm, index);
      case 'collect_all_pens':
        return E.collectAllPens(farm);
      case 'clean_all_pens':
        return E.cleanAllPens(farm);
      case 'stock_pond':
        return E.stockPond(farm, index, String((body && body.species) || ''), nowMs);
      case 'feed_pond':
        return E.feedPond(farm, index, nowMs);
      case 'oxygenate_pond':
        return E.oxygenatePond(farm, index);
      case 'harvest_pond':
        return E.harvestPond(farm, index, nowMs);
      case 'harvest_all_ponds':
        return E.harvestAllPonds(farm, nowMs);
      case 'serve_order':
        return E.serveOrder(farm, index, nowMs, String((body && body.dish) || ''));
      case 'claim_daily':
        return E.claimDaily(farm);
      case 'sell_product':
        return sellProduct(farm, String((body && body.product) || ''), !!body?.all, body?.count);
      case 'merchant_sell':
        return E.sellToMerchant(farm, String((body && body.product) || ''), body && body.count, nowMs);
      case 'clear_plot':
        return E.clearPlot(farm, index);
      case 'clear_pen':
        return E.clearPen(farm, index);
      case 'clear_pond':
        return E.clearPond(farm, index);
      default:
        throw new HttpError(400, '未知的农场操作。');
    }
  })();

  if (!result || !result.ok) {
    throw new HttpError(400, (result && result.message) || '这个操作现在不能进行。');
  }
  return result;
}

async function readPlayer(conn, playerId) {
  const [rows] = await conn.execute(
    'SELECT state_json, version FROM players WHERE player_id = ? FOR UPDATE',
    [playerId]
  );
  if (!rows.length) throw new HttpError(404, '玩家不存在。');
  return { state: JSON.parse(rows[0].state_json), version: Number(rows[0].version) };
}

async function writePlayer(conn, playerId, state) {
  await conn.execute(
    'UPDATE players SET state_json = ?, version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?',
    [JSON.stringify(state), playerId]
  );
}

function areFriends(conn, a, b) {
  const lo = a < b ? a : b;
  const hi = a < b ? b : a;
  return conn
    .execute('SELECT 1 AS ok FROM friends WHERE player_a = ? AND player_b = ?', [lo, hi])
    .then(([rows]) => rows.length > 0);
}

function inboxUnread(farm) {
  return (farm.inbox || []).filter((item) => !item.read).length;
}

async function socialPayload(conn, playerId, farm) {
  const [friendRows] = await conn.execute(
    'SELECT player_a, player_b FROM friends WHERE player_a = ? OR player_b = ?',
    [playerId, playerId]
  );
  const friendIds = friendRows.map((row) => (row.player_a === playerId ? row.player_b : row.player_a));
  const [inRows] = await conn.execute(
    "SELECT from_id FROM friend_requests WHERE to_id = ? AND status = 'pending' ORDER BY created_at DESC",
    [playerId]
  );
  const [outRows] = await conn.execute(
    "SELECT to_id FROM friend_requests WHERE from_id = ? AND status = 'pending' ORDER BY created_at DESC",
    [playerId]
  );
  const incomingIds = inRows.map((row) => row.from_id);
  const outgoingIds = outRows.map((row) => row.to_id);
  const nickMap = await loadNicknames(conn, [playerId, ...friendIds, ...incomingIds, ...outgoingIds]);
  const mk = (id) => ({ id, label: playerLabel(id, nickMap[id]) });
  return {
    self: { farmId: playerId, label: playerLabel(playerId, nickMap[playerId]), inboxUnread: inboxUnread(farm) },
    friends: friendIds.map(mk),
    incoming: incomingIds.map(mk),
    outgoing: outgoingIds.map(mk),
    inbox: farm.inbox || [],
    unread: inboxUnread(farm),
  };
}

function farmView(ownerId, farm, { viewerId = null, ownerName = null } = {}) {
  const levels = E.levels(farm);
  const plots = farm.plots.map((plot, index) => {
    const crop = plot.crop ? byId(catalog.CROPS, plot.crop) : null;
    const visitors = Array.isArray(plot.visitors) ? plot.visitors : [];
    const stolenPct = visitors.reduce((sum, item) => sum + clampInt(item.pct, FRIENDS.stealMinPct, FRIENDS.stealMaxPct), 0);
    const now = Date.now();
    return {
      index,
      crop: plot.crop,
      cropName: crop ? productName(crop.id) : '',
      state: !plot.crop ? 'empty' : plot.issue ? 'issue' : now >= plot.readyAt ? 'ready' : 'growing',
      issue: plot.issue || null,
      plantedAt: plot.plantedAt || 0,
      readyAt: plot.readyAt || 0,
      growMs: crop ? crop.growMs : 0,
      progress: crop
        ? Math.max(0, Math.min(1, 1 - (plot.issue ? Math.max(0, plot.readyAt - plot.stoppedAt) : Math.max(0, plot.readyAt - now)) / crop.growMs))
        : 0,
      visitors: visitors.map((item) => ({
        label: item.label || playerLabel(item.player),
        pct: item.pct,
        mine: viewerId ? item.player === viewerId : false,
      })),
      visitorCount: visitors.length,
      visitorLimit: FRIENDS.maxVisitors,
      nextBlessPct: stolenPct,
      activeBlessPct: sumLayers(getBlessingLayers(plot)),
    };
  });
  return {
    owner: { id: ownerId, label: playerLabel(ownerId, ownerName) },
    levels: {
      farm: levels.farm.level,
      ranch: levels.ranch.level,
      pond: levels.pond.level,
      inn: levels.inn.name,
    },
    plots,
  };
}

function publicFarmPayload(state, playerId, nowMs) {
  return {
    ok: true,
    player: playerId,
    label: playerLabel(playerId, state.nickname),
    balance: Number(state.balance) || 0,
    farm: state.farm,
    serverNow: nowMs || Date.now(),
    inboxUnread: inboxUnread(state.farm),
  };
}

export async function getFarmState(session) {
  const nowMs = Date.now();
  return withTransaction(async (conn) => {
    const { state } = await readPlayer(conn, session.player_id);
    const prepared = prepareFarm(state, nowMs);
    applyDynamicState(state, {
      player: session.player_id,
      email: session.email || null,
      now: nowSec(),
    });
    syncMoneyOut(state);
    if (prepared.changed) await writePlayer(conn, session.player_id, state);
    return { ...publicFarmPayload(state, session.player_id, nowMs), events: prepared.events };
  });
}

export async function farmAction(session, body) {
  const action = String((body && body.action) || '');
  const allowed = new Set([
    'plant', 'fix', 'fertilize', 'harvest', 'care_all', 'harvest_all', 'expand',
    'buy_animal', 'feed_pen', 'collect_pen', 'clean_pen', 'collect_all_pens', 'clean_all_pens',
    'stock_pond', 'feed_pond', 'oxygenate_pond', 'harvest_pond', 'harvest_all_ponds',
    'serve_order', 'claim_daily', 'claim_task', 'sell_product', 'merchant_sell', 'process', 'process_all', 'livestock_care_all', 'livestock_harvest_all', 'upgrade', 'start_batch',
    'clear_plot', 'clear_pen', 'clear_pond',
  ]);
  if (!allowed.has(action)) throw new HttpError(400, '未知的农场操作。');

  const nowMs = Date.now();
  return withTransaction(async (conn) => {
    const { state } = await readPlayer(conn, session.player_id);
    const prepared = prepareFarm(state, nowMs);
    const result = applyFarmAction(state, action, body || {}, nowMs);
    syncMoneyOut(state);
    applyDynamicState(state, {
      player: session.player_id,
      email: session.email || null,
      now: nowSec(),
    });
    await writePlayer(conn, session.player_id, state);
    return {
      ok: true,
      message: result.message || '完成',
      result: result.harvest || null,
      balance: Number(state.balance) || 0,
      farm: state.farm,
      serverNow: Date.now(),
      inboxUnread: inboxUnread(state.farm),
      events: prepared.events,
    };
  });
}

export async function getFarmSocial(session) {
  const nowMs = Date.now();
  return withTransaction(async (conn) => {
    const { state } = await readPlayer(conn, session.player_id);
    normalizeFarm(state, nowMs);
    return { ok: true, ...(await socialPayload(conn, session.player_id, state.farm)) };
  });
}

async function findPlayerOrThrow(conn, target) {
  const [rows] = await conn.execute('SELECT player_id FROM players WHERE player_id = ? LIMIT 1', [target]);
  if (!rows.length) throw new HttpError(404, '没有找到这个农庄号。');
}

export async function sendFriendRequest(session, body) {
  const target = String((body && body.player) || '').trim().toUpperCase();
  if (!target) throw new HttpError(400, '请填写农庄号。');
  if (target === session.player_id) throw new HttpError(400, '不能对自己发送好友申请。');
  return withTransaction(async (conn) => {
    await findPlayerOrThrow(conn, target);
    if (await areFriends(conn, session.player_id, target)) {
      throw new HttpError(400, '你们已经是好友了。');
    }
    const [dupRows] = await conn.execute(
      "SELECT status FROM friend_requests WHERE from_id = ? AND to_id = ? LIMIT 1",
      [session.player_id, target]
    );
    if (dupRows.length && dupRows[0].status === 'pending') {
      throw new HttpError(400, '已经发送过好友申请，等待对方处理。');
    }
    if (dupRows.length && dupRows[0].status === 'rejected') {
      throw new HttpError(400, '对方已拒绝过你的申请。');
    }
    await conn.execute(
      "INSERT OR REPLACE INTO friend_requests (from_id, to_id, status) VALUES (?, ?, 'pending')",
      [session.player_id, target]
    );
    const { state } = await readPlayer(conn, session.player_id);
    normalizeFarm(state, Date.now());
    return { ok: true, message: '好友申请已发送，等待对方同意。', ...(await socialPayload(conn, session.player_id, state.farm)) };
  });
}

export async function respondFriendRequest(session, body) {
  const from = String((body && body.player) || '').trim().toUpperCase();
  const action = String((body && body.action) || '').toLowerCase();
  if (!from) throw new HttpError(400, '缺少申请人农庄号。');
  if (action !== 'accept' && action !== 'reject') throw new HttpError(400, '处理方式无效。');
  return withTransaction(async (conn) => {
    const [rows] = await conn.execute(
      "SELECT status FROM friend_requests WHERE from_id = ? AND to_id = ? LIMIT 1",
      [from, session.player_id]
    );
    if (!rows.length || rows[0].status !== 'pending') throw new HttpError(404, '没有找到待处理的好友申请。');
    const { state } = await readPlayer(conn, session.player_id);
    if (action === 'accept') {
      const a = from < session.player_id ? from : session.player_id;
      const b = from < session.player_id ? session.player_id : from;
      await conn.execute('INSERT OR IGNORE INTO friends (player_a, player_b) VALUES (?, ?)', [a, b]);
      await conn.execute("UPDATE friend_requests SET status = 'accepted' WHERE from_id = ? AND to_id = ?", [from, session.player_id]);
    } else {
      await conn.execute("UPDATE friend_requests SET status = 'rejected' WHERE from_id = ? AND to_id = ?", [from, session.player_id]);
    }
    normalizeFarm(state, Date.now());
    return { ok: true, message: action === 'accept' ? '已同意，你们成为了好友。' : '已拒绝该申请。', ...(await socialPayload(conn, session.player_id, state.farm)) };
  });
}

export async function removeFriend(session, body) {
  const target = String((body && body.player) || '').trim().toUpperCase();
  if (!target) throw new HttpError(400, '请填写农庄号。');
  return withTransaction(async (conn) => {
    const a = target < session.player_id ? target : session.player_id;
    const b = target < session.player_id ? session.player_id : target;
    await conn.execute('DELETE FROM friends WHERE player_a = ? AND player_b = ?', [a, b]);
    const { state } = await readPlayer(conn, session.player_id);
    normalizeFarm(state, Date.now());
    return { ok: true, message: '已删除好友。', ...(await socialPayload(conn, session.player_id, state.farm)) };
  });
}

export async function visitFarm(session, body) {
  const target = String((body && body.player) || '').trim().toUpperCase();
  if (!target) throw new HttpError(400, '请填写农庄号。');
  if (target === session.player_id) throw new HttpError(400, '不能拜访自己的农场。');
  const nowMs = Date.now();
  return withTransaction(async (conn) => {
    const { state: targetState } = await readPlayer(conn, target);
    if (!(await areFriends(conn, session.player_id, target))) {
      throw new HttpError(403, '只有好友才能拜访。');
    }
    const prepared = prepareFarm(targetState, nowMs);
    if (prepared.changed) await writePlayer(conn, target, targetState);
    const view = farmView(target, targetState.farm, { viewerId: session.player_id, ownerName: targetState.nickname });
    view.serverNow = nowMs;
    return { ok: true, visit: view, target: { id: target, label: playerLabel(target) } };
  });
}

export async function readInbox(session) {
  const nowMs = Date.now();
  return withTransaction(async (conn) => {
    const { state } = await readPlayer(conn, session.player_id);
    normalizeFarm(state, nowMs);
    let changed = false;
    for (const item of state.farm.inbox) {
      if (!item.read) {
        item.read = true;
        changed = true;
      }
    }
    applyDynamicState(state, {
      player: session.player_id,
      email: session.email || null,
      now: nowSec(),
    });
    if (changed) await writePlayer(conn, session.player_id, state);
    return {
      ok: true,
      inbox: state.farm.inbox,
      unread: 0,
      message: changed ? '收件箱已标为已读。' : '收件箱没有新消息。',
    };
  });
}

export async function stealFarm(session, body) {
  const target = String((body && body.player) || '').trim().toUpperCase();
  const index = Number(body && body.index);
  if (!target) throw new HttpError(400, '请选择要拜访的农庄。');
  if (!Number.isInteger(index) || index < 0) throw new HttpError(400, '田块编号错误。');
  if (target === session.player_id) throw new HttpError(400, '不能摘自己的作物。');

  const nowMs = Date.now();
  return withTransaction(async (conn) => {
    if (!(await areFriends(conn, session.player_id, target))) {
      throw new HttpError(403, '只有好友才能串门。');
    }
    const [{ state: selfState }, { state: targetState }] = await Promise.all([
      readPlayer(conn, session.player_id),
      readPlayer(conn, target),
    ]);
    prepareFarm(selfState, nowMs);
    prepareFarm(targetState, nowMs);

    const farm = targetState.farm;
    const plot = farm.plots[index];
    if (!plot || !plot.crop) throw new HttpError(400, '这块地还没有作物。');
    if (plot.issue) throw new HttpError(400, '主人在忙，这块地暂时不能摘。');
    if (nowMs < plot.readyAt) throw new HttpError(400, '这块作物还没有成熟。');
    const visitors = Array.isArray(plot.visitors) ? plot.visitors : [];
    if (visitors.length >= FRIENDS.maxVisitors) {
      throw new HttpError(409, '这片作物所剩无几，给主人留点吧～');
    }
    if (visitors.some((item) => item.player === session.player_id)) {
      throw new HttpError(409, '这块地本轮已经摘过了，等主人家收完再来吧。');
    }

    const crop = byId(catalog.CROPS, plot.crop);
    const pct = crypto.randomInt(FRIENDS.stealMinPct, FRIENDS.stealMaxPct + 1);
    // Whole-unit steal strictly within [5%, 10%] of base yield; integer-only inventory.
    const taken = stealAmountForPct(crop.yield, pct);
    const prevHave = Math.max(0, Math.round(Number(selfState.farm.inventory[crop.id]) || 0));
    selfState.farm.inventory[crop.id] = prevHave + taken;
    visitors.push({
      player: session.player_id,
      label: playerLabel(session.player_id),
      pct,
      amount: taken,
      at: nowMs,
    });
    plot.visitors = visitors;

    farm.inbox.unshift({
      id: crypto.randomUUID(),
      type: 'steal',
      from: session.player_id,
      fromLabel: playerLabel(session.player_id),
      fieldNo: index + 1,
      crop: crop.id,
      cropName: productName(crop.id),
      pct,
      amount: taken,
      at: nowMs,
      read: false,
    });
    if (farm.inbox.length > FRIENDS.inboxLimit) farm.inbox.length = FRIENDS.inboxLimit;

    syncMoneyOut(selfState);
    applyDynamicState(selfState, {
      player: session.player_id,
      email: session.email || null,
      now: nowSec(),
    });
    await writePlayer(conn, session.player_id, selfState);
    await writePlayer(conn, target, targetState);

    const view = farmView(target, targetState.farm, { viewerId: session.player_id, ownerName: targetState.nickname });
    view.serverNow = nowMs;
    return {
      ok: true,
      message: `摘走 ${amount(taken)} 份${productName(crop.id)}（${pct}%），下一茬祈福 +${pct}%。`,
      amount: taken,
      pct,
      fieldNo: index + 1,
      crop: crop.id,
      cropName: productName(crop.id),
      farm: selfState.farm,
      balance: Number(selfState.balance) || 0,
      visit: view,
    };
  });
}

export { createInitialFarmState, E as farmEngine, normalizeFarm, stealAmountForPct };
