#!/usr/bin/env node
/**
 * v41 农庄引擎离线回归测试（零第三方依赖、不连数据库、不连网络、不含任何服务器地址或密码）。
 * 用法：在 source/ 目录执行
 *   node tests/test-farm-v41-engine.mjs
 * 退出码：0 = 全部通过；1 = 有断言失败。
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'data', 'farm-catalog.json'), 'utf8'));

// 与 app/farm.js engineData / public/.../farm/js/data.js 完全一致的 4 个助手
function byId(list, id) {
  for (let i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
function productName(id) {
  return catalog.PRODUCTS[id] ? catalog.PRODUCTS[id].name : id;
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
  const progress = next ? Math.min(1, Math.max(0, (Number(rep) - current.need) / (next.need - current.need))) : 1;
  const span = next ? (next.need - current.need) : 400;
  const signedProgress = next ? (Number(rep) - current.need) / span : (Number(rep) >= current.need ? 1 : -1);
  return { index, name: current.name, next: next ? next.name : '已臻化境', progress, signedProgress };
}

const sandbox = { window: { YYZ_DATA: Object.assign({}, catalog, { byId, getLevel, getRating, productName }) }, console, Math, Date, JSON };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const f of ['engine-state.js', 'engine-farm.js', 'engine-ranch.js', 'engine-pond.js', 'engine-inn.js']) {
  vm.runInContext(fs.readFileSync(path.join(rootDir, 'app', 'farm-engine', f), 'utf8'), sandbox, { filename: f });
}
const E = sandbox.window.YYZ_ENGINE;
const C = catalog.CONFIG;
const I = catalog.INN;
// 固定按北京时间 04:00 轮换，与宿主机时区无关
E.dayKey = (ms) => {
  const sec = Math.floor(Number(ms) / 1000) - (C.taskResetHour || 4) * 3600;
  return new Date((sec + 8 * 3600) * 1000).toISOString().slice(0, 10);
};

let passed = 0;
const failures = [];
function ok(cond, name) {
  if (cond) passed += 1;
  else failures.push(name);
}
function invariant(st, label) {
  let bad = '';
  for (const [id, n] of Object.entries(st.inventory || {})) {
    if (!Number.isInteger(n) || n < 0) bad = `inv ${id}=${n}`;
  }
  for (const [id, q] of Object.entries(st.quality || {})) {
    if (!Number.isInteger(q.fine) || !Number.isInteger(q.premium) || q.fine < 0 || q.premium < 0 || q.fine + q.premium > (st.inventory[id] || 0)) {
      bad = `quality ${id} ${q.fine}+${q.premium} > ${st.inventory[id] || 0}`;
    }
  }
  for (const [id, m] of Object.entries(st.mutant || {})) {
    if (!Number.isInteger(m) || m < 0) bad = `mutant ${id}=${m}`;
  }
  if (!Number.isInteger(st.yuan) || st.yuan < 0) bad = `yuan=${st.yuan}`;
  ok(!bad, `整数/品质守恒 [${label}]` + (bad ? ': ' + bad : ''));
}

// 1. dayKey 04:00 轮换边界
const d359 = E.dayKey(new Date('2026-12-28T03:59:59+08:00').getTime());
const d400 = E.dayKey(new Date('2026-12-28T04:00:00+08:00').getTime());
ok(d359 === '2026-12-27' && d400 === '2026-12-28', 'dayKey 按北京时间 04:00 翻日');

// 2. 任务池：确定性、6 条、奖励档位、14 个任务 key 都有引擎触发点
const tA = E.rollDailyTasks('2026-12-28');
const tB = E.rollDailyTasks('2026-12-28');
ok(JSON.stringify(tA) === JSON.stringify(tB), '同日任务池确定性');
ok(tA.length === 6 && tA.every(t => [15, 25, 40].includes(t.reward)), '每日 6 任务且奖励 15/25/40');
const poolKeys = new Set(catalog.TASK_POOL.map(t => t.key));
const triggered = new Set();
for (const f of fs.readdirSync(path.join(rootDir, 'app', 'farm-engine'))) {
  const txt = fs.readFileSync(path.join(rootDir, 'app', 'farm-engine', f), 'utf8');
  for (const m of txt.matchAll(/progressTask\(\s*state\s*,\s*['"]([^'"]+)['"]/g)) triggered.add(m[1]);
}
const orphan = [...poolKeys].filter(k => !triggered.has(k));
ok(orphan.length === 0, '任务池每个 key 都有引擎进度触发点' + (orphan.length ? ' 缺:' + orphan.join(',') : ''));

// 3. 季节严格每 seasonDays 天定时轮换（连续游程长度内部段必须等于 7）
const baseMs = Date.parse('2027-01-04T00:00:00Z');
const sIds = [];
for (let i = 0; i < C.seasonDays * 4 + 2; i++) {
  const d = new Date(baseMs + i * 86400000).toISOString().slice(0, 10);
  sIds.push(E.rollDailyClimate(d).season.id);
}
const runs = [];
for (const id of sIds) {
  if (runs.length && runs[runs.length - 1].id === id) runs[runs.length - 1].n += 1;
  else runs.push({ id, n: 1 });
}
ok(runs.slice(1, -1).every(r => r.n === C.seasonDays), '季节按 seasonDays 天定时轮换');

// 4. 初始状态与 300 次收获品质/变异守恒
const now = Date.now();
const st = E.createInitialState(now);
st.yuan = 200000;
ok(!!st.quality && !!st.mutant && !!st.upgrades && Array.isArray(st.builds) && Array.isArray(st.queue) && st.daily.tasks.length === 6, '初始新字段齐全');
let mutTotal = 0;
for (let i = 0; i < 300; i++) {
  st.plots[0] = E.emptyPlot();
  st.plots[0].crop = 'nuomi';
  st.plots[0].plantedAt = now - 60000;
  st.plots[0].readyAt = now - 1000;
  const r = E.harvest(st, 0, now);
  okNoSilent(r.ok);
  mutTotal += r.mutant;
}
function okNoSilent(cond) { if (!cond) failures.push('harvest 不应失败'); }
invariant(st, '300 次收获后');
ok(mutTotal > 0 && st.mutant.nuomi === mutTotal, '变异材料进入独立池且非零');

// 5. 品质三分比例 sanity（约 70/22/8）
const sp = E.qualitySplit(20000);
ok(Math.abs(sp.plain / 20000 - 0.70) < 0.03 && Math.abs(sp.fine / 20000 - 0.22) < 0.03 && Math.abs(sp.premium / 20000 - 0.08) < 0.02, '品质概率约 70/22/8');

// 6. 定时批量加工 1:1 与品质标签必定转移守恒
st.inventory.corn = 20;
st.quality.corn = { fine: 5, premium: 3 };
const pr = E.processItem(st, 'corn', 20, now);
ok(pr.ok && st.inventory.corn === 0 && Array.isArray(st.processQueue) && st.processQueue.length === 1, '加工入队并扣除原料与标签');
ok(st.processQueue[0].premium === 3 && st.processQueue[0].fine === 5, '加工优先消耗高级标签（优质3精良5被优先投入）');
const beforeCg = st.inventory.corn_g || 0;
E.tick(st, now + 1000);
ok((st.inventory.corn_g || 0) === beforeCg, '加工未完成前半成品不入库（非瞬间完成）');
E.tick(st, now + 20 * (catalog.PROCESSING.unitTimeMs || 4000) + 2000);
const cq = st.quality.corn_g || { fine: 0, premium: 0 };
ok((st.inventory.corn_g || 0) === beforeCg + 20 && cq.fine === 5 && cq.premium === 3 && st.processQueue.length === 0, '批量加工到点后 1:1 入库且高级标签 1:1 传递');
invariant(st, '加工后');

// 7. 变异特菜使用独立原料变异池（needMutant 键 = 原料 id）
const mutantDish = catalog.DISHES.find(d => d.id === 'mutantnuomici');
st.mutant.nuomi = 10;
st.inventory.nuomi_g = 50;
ok(E.hasNeed(st, mutantDish), '变异特菜库存可满足 hasNeed');
const usedM = E.takeNeed(st, mutantDish);
ok(st.mutant.nuomi === 8 && usedM && Number.isFinite(usedM.bonusPct), '变异特菜正确扣独立变异池 10→8');

// 8. 扩建三类上限与完工
st.farmXp = 5000; st.ranchXp = 5000; st.pondXp = 5000; st.innRep = 2000;
for (let i = 0; i < 10; i++) E.expand(st, 'pen', now);
for (let i = 0; i < 10; i++) E.expand(st, 'pond', now);
for (let i = 0; i < 10; i++) E.expand(st, 'plot', now);
E.tick(st, now + (D_buildMs() + 5000));
function D_buildMs() { return catalog.EXPAND.plot.buildMs; }
ok(st.pens.length === C.maxPens && st.ponds.length === C.maxPonds && st.plots.length === C.maxPlots, '扩建遵守 maxPens/maxPonds/maxPlots 上限');

// 9. 升级计时有限、防重复开工、完工后加成生效
const up1 = E.startUpgrade(st, 'inn', now);
ok(up1.ok && Number.isFinite(st.upgrades.inn.busyUntil) && st.upgrades.inn.busyUntil > now, '客栈升级 busyUntil 有限有效');
const up2 = E.startUpgrade(st, 'inn', now);
ok(!up2.ok, '客栈施工中重复升级被拒');
E.tick(st, st.upgrades.inn.busyUntil + 1000);
ok(st.upgrades.inn.level === 1 && E.innSlots(st) === catalog.UPGRADES.inn[0].slots && E.innBonus(st).tipPct > 0, '客栈升级完工桌位与加成生效');

// 10. 客栈批次完整跑完：范围点单、上菜速度小费、接待+流失=总数
for (const d of catalog.DISHES) {
  for (const [id, n] of Object.entries(d.need || {})) st.inventory[id] = (st.inventory[id] || 0) + n * 30;
}
const bStart = E.startBatch(st, now + 100000);
ok(bStart.ok && st.daily.batch.total >= I.batchMin && st.daily.batch.total <= I.batchMax, '开始营业人数在 10-15 范围');
// 范围外菜品必须被拒
const firstWaiting = st.orders.findIndex(o => o && o.phase === 'waiting');
if (firstWaiting >= 0) {
  const ord = st.orders[firstWaiting];
  const badDish = catalog.DISHES.find(d => !E.dishMatchesPref(d, ord.pref));
  if (badDish) ok(!E.serveOrder(st, firstWaiting, now + 100001, badDish.id).ok, '不符合口味范围的菜会被拒绝');
}
let t = now + 100000, guard = 0;
function matches(d, pref) {
  if (!pref) return true;
  if (pref.type === 'cat') return d.cat === pref.value;
  return Object.prototype.hasOwnProperty.call(d.need, pref.value);
}
while (st.daily.batch.active && guard++ < 20000) {
  t += 1000;
  st.orders.forEach((o, idx) => {
    if (!o || o.phase !== 'waiting') return;
    const cand = catalog.DISHES.find(d => !E.isDrink(d) && matches(d, o.pref) && E.hasNeed(st, d));
    if (cand && o.dishesNeeded > 0) E.serveOrder(st, idx, t, cand.id);
    if (o.phase === 'waiting' && o.drinksNeeded > 0) {
      const dc = catalog.DISHES.find(d => E.isDrink(d) && (!o.drinkId || d.id === o.drinkId) && E.hasNeed(st, d));
      if (dc) E.serveOrder(st, idx, t, dc.id);
    }
  });
  E.tick(st, t);
}
ok(!st.daily.batch.active && st.daily.batch.done, '整轮营业自然完成 done=true');
ok(st.daily.batch.served + st.daily.batch.left === st.daily.batch.total, '批次 接待+流失 === 总人数');
invariant(st, '整轮营业后');

// 11. 任务领赏与全完成奖励防重领
st.daily.tasks.forEach(t2 => { t2.progress = t2.target; });
const y0 = st.yuan;
const cFirst = E.claimTask(st, st.daily.tasks[0].key);
const cAgain = E.claimTask(st, st.daily.tasks[0].key);
ok(cFirst.ok && !cAgain.ok && st.yuan === y0 + st.daily.tasks[0].reward, '单项领赏防重领');
st.daily.tasks.forEach(t2 => { if (!t2.claimed) E.claimTask(st, t2.key); });
const y1 = st.yuan;
const dOk = E.claimDaily(st);
ok(dOk.ok && st.yuan === y1 + E.TASK_BONUS, '全完成 +80 额外奖励');


// 12. ① 成熟卡 0 秒根因修复：离线/超时跨过成熟点后不得触发排期问题；历史卡死存档自动修复
{
  const nowT = Date.now();
  const s1 = E.createInitialState(nowT);
  // 离线直接跨过成熟点：pending 未触发
  s1.plots[0] = E.emptyPlot();
  s1.plots[0].crop = 'nuomi';
  s1.plots[0].plantedAt = nowT;
  s1.plots[0].readyAt = nowT + 60000;
  s1.plots[0].pending = '杂草';
  s1.plots[0].issueAt = nowT + 20000;
  E.tick(s1, nowT + 70000);
  ok(!s1.plots[0].issue && !s1.plots[0].pending && E.plotStatus(s1.plots[0], nowT + 70000) === 'ready', '跨过成熟点不再触发排期问题');
  ok(E.harvest(s1, 0, nowT + 70000).ok, '跨过成熟点可直接收获');
  // 正常提前触发问题 → 处理按冻结剩余时间恢复，不会卡 0 秒
  s1.plots[1] = E.emptyPlot();
  s1.plots[1].crop = 'tomato';
  s1.plots[1].plantedAt = nowT;
  s1.plots[1].readyAt = nowT + 150000;
  s1.plots[1].pending = '害虫';
  s1.plots[1].issueAt = nowT + 50000;
  E.tick(s1, nowT + 50000);
  ok(s1.plots[1].issue === '害虫' && E.plotRemaining(s1.plots[1], nowT + 80000) === 100000, '问题触发冻结剩余时间准确');
  ok(E.fixPlot(s1, 1, nowT + 80000).ok && s1.plots[1].readyAt === nowT + 180000 && E.plotRemaining(s1.plots[1], nowT + 80000) === 100000, '处理后恢复准确剩余时间');
  // 历史卡死存档（stoppedAt > readyAt）：自动修复并可直接收获
  s1.plots[2] = E.emptyPlot();
  s1.plots[2].crop = 'corn';
  s1.plots[2].readyAt = nowT - 1000;
  s1.plots[2].issue = '杂草';
  s1.plots[2].stoppedAt = nowT - 500;
  E.tick(s1, nowT);
  ok(!s1.plots[2].issue && E.harvest(s1, 2, nowT).ok, '历史成熟卡 0 秒问题存档自动修复可收');
  // 施肥后立即可收
  s1.plots[3].readyAt = nowT + 100000;
  s1.plots[3].pending = null;
  s1.plots[3].crop = 'nuomi';
  ok(E.fertilize(s1, 3, nowT).ok && E.harvest(s1, 3, nowT).ok, '施肥催熟后立即可收获');
}

// 13. ④ 作物成熟时间拉长且逐类差异化
{
  const gs = catalog.CROPS.map(c => c.growMs);
  ok(gs.every(g => g >= 120000) && gs.every((g, i) => i === 0 || g > gs[i - 1]), '作物成熟时间 >=2 分钟且严格递增差异化');
}

// 14. ⑥ 吃完统一等待 5 秒离开
{
  const nowT = Date.now();
  const s6 = E.createInitialState(nowT);
  for (const d of catalog.DISHES) for (const [id, n] of Object.entries(d.need || {})) s6.inventory[id] = (s6.inventory[id] || 0) + n * 50;
  s6.innRep = 2000;
  E.startBatch(s6, nowT);
  const idx = s6.orders.findIndex(o => o && o.phase === 'waiting');
  const ord = s6.orders[idx];
  ord.pref = null; ord.dishesNeeded = 1; ord.drinkId = null; ord.drinksNeeded = 0;
  const dish = catalog.DISHES.find(d => !d.needMutant && E.hasNeed(s6, d));
  ok(E.serveOrder(s6, idx, nowT, dish.id).ok, '上菜成功进入 5 秒用餐等待');
  ok(ord.phase === 'eating' && ord.eatEnd - nowT === 5000 && C.eatMs === 5000, '用餐时长为 5 秒');
  ok(Math.abs(E.orderProgress(ord, nowT + 2500) - 0.5) < 0.001, '5 秒进度条过半准确');
  E.tick(s6, nowT + 5100);
  ok(ord.phase !== 'eating', '5 秒后进入离开流程（不提前、不拖延）');
}

// 15. ⑦ 至少 5 道菜库存才能营业 + 同一道菜每轮限量
{
  const nowT = Date.now();
  const s7 = E.createInitialState(nowT);
  // 清空库存只给 1 道菜原料
  s7.inventory = { nuomi_g: 60, tomato_g: 0 };
  s7.inventory = { rice_g: 60 };
  s7.mutant = {};
  ok(E.makeableDishes(s7).length === 1, '仅 1 道菜可做构造');
  const b1 = E.startBatch(s7, nowT);
  ok(!b1.ok && /5/.test(b1.message), '少于 5 道菜库存不能开始营业');
  // 给足 5 道非变异菜的可做库存
  const normalDishes = catalog.DISHES.filter(d => !d.needMutant);
  normalDishes.forEach(d => { for (const [id, n] of Object.entries(d.need)) s7.inventory[id] = n * 100; });
  ok(E.makeableFoods(s7).length >= 5, '5 种以上非饮料菜品可做');
  ok(E.startBatch(s7, nowT).ok, '满足 5 道菜库存可开始营业');
  const cap = E.batchDishCap(s7);
  ok(cap >= 3, '同菜每轮上限合理: ' + cap);
  // 构造一个不限口味、需要多道菜的客人测同菜上限
  const o0 = s7.orders[0];
  o0.pref = null; o0.phase = 'waiting'; o0.dishesNeeded = cap + 2; o0.patienceEnd = nowT + 999999;
  const targetDish = normalDishes[0];
  s7.inventory = s7.inventory || {};
  for (const [id, n] of Object.entries(targetDish.need)) s7.inventory[id] = n * 50;
  let okCount = 0;
  for (let i = 0; i < cap + 2; i++) { if (E.serveOrder(s7, 0, nowT + i, targetDish.id).ok) okCount++; }
  ok(okCount === cap, '同一道菜达到本轮上限后拒绝继续上（上限 ' + cap + '，实上 ' + okCount + '）');
}

// 16. ⑧ 流失客人按流失比例扣收益、降客栈等级进度（可为负），且只结算一次
{
  const nowT = Date.now();
  const s8 = E.createInitialState(nowT);
  s8.innRep = 0;
  const normalDishes = catalog.DISHES.filter(d => !d.needMutant);
  normalDishes.forEach(d => { for (const [id, n] of Object.entries(d.need)) s8.inventory[id] = n * 50; });
  ok(E.startBatch(s8, nowT).ok, '怠工测试开批次');
  // 直接模拟流失 80% 客人后自然完结：推进 tick 至全员离开
  let tt = nowT, g = 0;
  while (s8.daily.batch.active && g++ < 3000) { tt += 3000; E.tick(s8, tt); }
  ok(!s8.daily.batch.active && s8.daily.batch.done, '不接待自然超时批次完结');
  const b = s8.daily.batch;
  ok(b.left > 0 && b.penaltyYuan > 0 && b.penaltyRep > 0, '怠工产生收益与等级进度扣减');
  ok(s8.innRep < 0, '消极怠工客栈等级进度可降为负数: ' + s8.innRep);
  const yAfter = s8.yuan, repAfter = s8.innRep;
  E.settleBatchPenalty(s8, b);
  E.tick(s8, tt + 1000);
  ok(s8.yuan === yAfter && s8.innRep === repAfter, '怠工惩罚幂等不重复扣');
  ok(E.levels(s8).inn.signedProgress <= 0, '负进度 signedProgress <= 0');
}

// 17. ⑤ 原料直售关闭 + 游商到访高价收购
{
  const nowT = Date.now();
  const sm = E.createInitialState(nowT);
  sm.inventory.nuomi = 20;
  ok(!E.sellProduct(sm, 'nuomi', 5).ok, '原料常价直售已关闭');
  // 半成品仍可正常出售
  sm.inventory.nuomi_g = 10;
  ok(E.sellProduct(sm, 'nuomi_g', 5).ok, '半成品可正常出售');
  // 推进游商到访
  E.tick(sm, nowT + 2 * 60 * 1000);
  const m = sm.merchant;
  ok(m && m.active && m.offers.length >= 3, '游商按时到访且提供报价');
  const off = m.offers.find(o => o.id === 'nuomi') || m.offers[0];
  sm.inventory[off.id] = 20;
  const y0 = sm.yuan;
  const r = E.sellToMerchant(sm, off.id, 5, nowT + 2 * 60 * 1000);
  ok(r.ok && sm.yuan === y0 + off.price * 5 && off.left === 25 && sm.inventory[off.id] === 15, '游商成交扣库存加价入账准确');
  // 游商离开后不能卖
  const afterLeave = sm.merchant.until + 1000;
  ok(!E.sellToMerchant(sm, off.id, 1, afterLeave).ok, '游商离开后不可再卖给游商');
  invariant(sm, '游商交易后');
}


// 18. ⑨ 饮料扩充（>=6 种饮品）与随菜点单（配饮需求与上菜扣减）
{
  const drinks = catalog.DISHES.filter(d => E.isDrink(d));
  ok(drinks.length >= 6, '饮料种类扩充到至少 6 种（实际 ' + drinks.length + '）');
  const nowD = Date.now();
  const sd = E.createInitialState(nowD);
  for (const d of drinks) for (const [id, n] of Object.entries(d.need)) sd.inventory[id] = (sd.inventory[id] || 0) + n * 50;
  // 统计点单附带饮料比例与正确性
  let withDrink = 0;
  for (let i = 0; i < 200; i++) {
    const spec = E.rollOrderSpec(sd);
    if (spec && spec.drinkId) { withDrink++; const dd = catalog.DISHES.find(x => x.id === spec.drinkId); if (!dd || !E.isDrink(dd)) failures.push('指定饮料 id 不是饮品'); }
  }
  ok(withDrink >= 80, '饮料经常随菜品一并出现（200 单中 ' + withDrink + ' 单带饮料）');
  // 主菜与配饮分开扣减：只上菜不提前离席，配饮上齐后才进入 5 秒 eating
  for (const d of catalog.DISHES) for (const [id, n] of Object.entries(d.need)) sd.inventory[id] = (sd.inventory[id] || 0) + n * 50;
  sd.inventory.milk_g = (sd.inventory.milk_g || 0) + 50;
  ok(E.startBatch(sd, nowD).ok, '饮料场景开营业成功');
  const ord = sd.orders[0];
  ord.phase = 'waiting'; ord.pref = null; ord.dishesNeeded = 1;
  const dObj = drinks.find(d => E.hasNeed(sd, d));
  ord.drinkId = dObj.id; ord.drinksNeeded = 1; ord.patienceEnd = nowD + 60000;
  const r1 = E.serveOrder(sd, 0, nowD + 10, 'nuomilianggao');
  ok(r1.ok && ord.phase === 'waiting' && ord.dishesNeeded === 0 && ord.drinksNeeded === 1, '只上主菜后客人仍等饮料（不提前吃/走）');
  const wrongDrink = drinks.find(d => d.id !== dObj.id);
  ok(!E.serveOrder(sd, 0, nowD + 20, wrongDrink.id).ok, '非指定饮料被拒绝上给该客人');
  const r2 = E.serveOrder(sd, 0, nowD + 30, dObj.id);
  ok(r2.ok && ord.drinksNeeded === 0 && ord.phase === 'eating' && ord.eatEnd - (nowD + 30) === 5000, '配饮上齐后进入 5 秒用餐');
}

// 19. ⑪ 加工队列高级优先排序（不打断首单，新高级单插到低级单前）
{
  const nowP = Date.now();
  const sp = E.createInitialState(nowP);
  // 准备 3 种可加工原料，各给不同标签占比
  sp.inventory.nuomi = 10; sp.quality.nuomi = { fine: 0, premium: 0 };     // 全普通 prio=0
  sp.inventory.tomato = 10; sp.quality.tomato = { fine: 10, premium: 0 };  // 全精良 prio=1
  sp.inventory.corn = 10; sp.quality.corn = { fine: 2, premium: 8 };       // 大量优质 prio=1.8
  ok(E.processItem(sp, 'nuomi', 10, nowP).ok, '第一单普通玉米/糯米入队');
  ok(E.processItem(sp, 'tomato', 10, nowP).ok, '第二单精良番茄入队');
  ok(E.processItem(sp, 'corn', 10, nowP).ok, '第三单高占比优质玉米入队');
  const pq = sp.processQueue;
  ok(pq.length === 3 && pq[0].productId === 'nuomi' && pq[1].productId === 'corn' && pq[2].productId === 'tomato',
     '队列首单不打断，高级材料工单优先排到前面: ' + pq.map(j => j.productId).join('>'));
  const h0 = pq[0];
  ok(h0.doneAt === nowP + h0.timeMs && pq[1].startAt === h0.doneAt && pq[2].startAt === pq[1].doneAt, '排队预计时间首尾衔接');
  // 模拟离线跨越全部批次：一次 tick 连续结算全部 3 单
  const outTotals0 = { nuomi_g: sp.inventory.nuomi_g || 0, tomato_g: sp.inventory.tomato_g || 0, corn_g: sp.inventory.corn_g || 0 };
  E.tick(sp, nowP + 10 * (catalog.PROCESSING.unitTimeMs || 4000) * 3 + 5000);
  ok(sp.processQueue.length === 0 &&
     (sp.inventory.nuomi_g || 0) === outTotals0.nuomi_g + 10 &&
     (sp.inventory.tomato_g || 0) === outTotals0.tomato_g + 10 &&
     (sp.inventory.corn_g || 0) === outTotals0.corn_g + 10, '离线一次推进连续完成全部队列工单');
  ok((sp.quality.tomato_g || {}).fine === 10 && (sp.quality.corn_g || {}).premium === 8 && (sp.quality.corn_g || {}).fine === 2, '各批次标签独立精确传递');
  invariant(sp, '加工优先队列后');
}

// 20. ⑪ 喂养优先消耗低级（普通）玉米且保持品质标签守恒
{
  const nowF = Date.now();
  const sf = E.createInitialState(nowF);
  // 构造 húngry 栏舍并给玉米：普通 15、精良 5、优质 5（共 25）
  sf.pens[0] = { id: 1, animalId: 'hen', state: 'hungry', readyAt: 0, clean: 60 };
  sf.inventory.corn = 25; sf.quality.corn = { fine: 5, premium: 5 };
  const rf = E.feedPen(sf, 0, nowF);
  // hen 饲料需求 = 10，应全部用普通玉米（25-10=15 库存，其中 fine 5 premium 5 原封不动）
  ok(rf.ok && sf.inventory.corn === 15 && sf.quality.corn.fine === 5 && sf.quality.corn.premium === 5, '喂养优先消耗普通玉米，不动高级标签');
  ok(penCleanRaised(sf, 0), '喂养顺带维护洁净（简化畜牧操作）');
  function penCleanRaised(s, i) { return s.pens[i].clean > 60; }
  invariant(sf, '低级优先喂养后');
}

// 21. ⑫ 合并养殖：一键照料、一键收获全部、撒食自动增氧
{
  const nowL = Date.now();
  const sl = E.createInitialState(nowL);
  sl.inventory.corn = 500; sl.yuan = 5000;
  const cAll = E.livestockCareAll(sl, nowL);
  ok(cAll.ok && sl.ponds.some(p => p.speciesId && p.fed), '一键照料全部（覆盖陆养栏与水产塘）');
  // 推进至有成熟产出后一键收获
  E.tick(sl, nowL + 60000);
  sl.ponds[0].state = 'ready'; sl.ponds[0].readyAt = nowL;
  const eggBefore = sl.inventory.egg || 0;
  const hAll = E.livestockHarvestAll(sl, nowL + 60000);
  ok(hAll.ok && (sl.inventory.egg || 0) >= eggBefore, '一键收获全部可执行');
  invariant(sl, '合并养殖操作后');
}

console.log(JSON.stringify({ ok: failures.length === 0, passed, failed: failures.length, failures }, null, 2));
process.exit(failures.length ? 1 : 0);
