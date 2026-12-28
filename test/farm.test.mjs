/**
 * 农庄接口的测试：存取、好友、串门、旧存档升级和刷钱，用临时数据库。npm test 运行。
 * 引擎规则的测试在 farm-engine.test.mjs。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-farm-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');

const farm = await import('../app/farm.js');
const { closeDb, one, query } = await import('../app/db.js');
const { publicState } = await import('../app/state.js');
const { seeded } = await import('./seeded.mjs');
const { catalog } = farm;
const OLD_SAVES = JSON.parse(fs.readFileSync(new URL('./fixtures/farm-v1-saves.json', import.meta.url), 'utf8'));

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const START = Date.UTC(2027, 0, 4, 2);
const HOUR = 3600_000;
const session = (id) => ({ player_id: id });
const stateOf = async (id) => JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [id])).state_json);
const act = (me, action, body = {}, now = START) => farm.farmAction(me, { action, ...body }, now);

let seq = 0;
async function addPlayer(balance = 1000, extra = {}) {
  seq += 1;
  const id = `RI-FARM${String(seq).padStart(4, '0')}`;
  await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [id, JSON.stringify({ player: id, balance, ...extra })]);
  return session(id);
}
/** 直接改存档里的农庄。 */
async function patchFarm(me, change) {
  const state = await stateOf(me.player_id);
  change(state.farm, state);
  await query('UPDATE players SET state_json = ? WHERE player_id = ?', [JSON.stringify(state), me.player_id]);
}
async function befriend(a, b) {
  await farm.sendFriendRequest(a, { player: b.player_id }, START);
  await farm.respondFriendRequest(b, { player: a.player_id, action: 'accept' }, START);
}

/** 库存、品质、变异和缘元都是非负整数。 */
function checkFarm(state, label) {
  const { farm: save, balance } = state;
  assert.ok(Number.isInteger(balance) && balance >= 0, `${label} 缘元 ${balance}`);
  for (const [id, n] of Object.entries(save.inventory)) assert.ok(Number.isInteger(n) && n >= 0 && Object.hasOwn(catalog.PRODUCTS, id), `${label} ${id}=${n}`);
  for (const [id, q] of Object.entries(save.quality)) assert.ok(q.fine >= 0 && q.premium >= 0 && q.fine + q.premium <= (save.inventory[id] || 0), `${label} 品质 ${id}`);
  for (const [id, n] of Object.entries(save.mutant)) assert.ok(Number.isInteger(n) && n >= 0, `${label} 变异 ${id}=${n}`);
}

test('第一次打开就有一座农庄；缘元与主站共用，存档里不另记一份，主站状态不带农庄', async () => {
  const me = await addPlayer(100);
  const first = await farm.getFarmState(me, {}, START);
  assert.equal(first.balance, 100);
  assert.equal(first.farm.yuan, 100);
  assert.equal(first.farm.plots.length, 6);
  const planted = await act(me, 'plant', { index: 0, seed: 'nuomi' });
  assert.equal(planted.balance, 96);
  const state = await stateOf(me.player_id);
  assert.equal(state.balance, 96);
  assert.equal(state.farm.plots[0].crop, 'nuomi');
  assert.equal('yuan' in state.farm, false);
  assert.equal('farm' in publicState(state), false);
  // 在主站花掉的钱，农庄这边立刻看得到。
  await patchFarm(me, (_, saved) => { saved.balance = 3; });
  await assert.rejects(act(me, 'plant', { index: 1, seed: 'nuomi' }), /缘元不够/);
});

test('农庄里的名字用通行证的昵称', async () => {
  const me = await addPlayer(100, { profile: { nickname: '小满', avatar: 'token-12345' }, nickname: '冒名' });
  const friend = await addPlayer();
  assert.equal((await farm.getFarmState(me, {}, START)).label, '小满');
  const social = await farm.sendFriendRequest(friend, { player: me.player_id }, START);
  assert.deepEqual(social.outgoing, [{ id: me.player_id, label: '小满', avatar: 'token-12345' }]);
  assert.equal(social.self.label, `PASS-${friend.player_id.slice(-4)}`);
});

test('好友：先申请再同意，对方也申请过就直接成为好友，可以拒绝、撤回和删除', async () => {
  const [a, b, c] = [await addPlayer(), await addPlayer(), await addPlayer()];
  await assert.rejects(farm.sendFriendRequest(a, { player: a.player_id }), /自己/);
  await assert.rejects(farm.sendFriendRequest(a, { player: 'RI-NOBODY' }), (error) => error.status === 404);
  await assert.rejects(farm.sendFriendRequest(a, {}), /填写农庄号/);

  await farm.sendFriendRequest(a, { player: b.player_id.toLowerCase() });
  await assert.rejects(farm.sendFriendRequest(a, { player: b.player_id }), /已经发送过/);
  await assert.rejects(farm.visitFarm(a, { player: b.player_id }), (error) => error.status === 403);
  await assert.rejects(farm.respondFriendRequest(a, { player: b.player_id, action: 'accept' }), (error) => error.status === 404, '不能替对方同意');
  assert.equal((await farm.getFarmSocial(b)).incoming[0].id, a.player_id);
  const accepted = await farm.sendFriendRequest(b, { player: a.player_id });
  assert.equal(accepted.friends[0].id, a.player_id);
  assert.equal(accepted.incoming.length + accepted.outgoing.length, 0);
  await assert.rejects(farm.sendFriendRequest(a, { player: b.player_id }), /已经是好友/);

  await farm.sendFriendRequest(a, { player: c.player_id });
  assert.equal((await farm.removeFriend(a, { player: c.player_id })).outgoing.length, 0, '撤回申请');
  await farm.sendFriendRequest(a, { player: c.player_id });
  await farm.respondFriendRequest(c, { player: a.player_id, action: 'reject' });
  await assert.rejects(farm.sendFriendRequest(a, { player: c.player_id }), /拒绝过/);
  await farm.sendFriendRequest(c, { player: a.player_id });
  assert.equal((await farm.respondFriendRequest(a, { player: c.player_id, action: 'accept' })).friends.length, 2, '拒绝过的一方可以反过来加');

  await farm.removeFriend(b, { player: a.player_id });
  await assert.rejects(farm.visitFarm(a, { player: b.player_id }), (error) => error.status === 403);
});

test('好友和申请合计有上限', async () => {
  const me = await addPlayer();
  const others = [];
  for (let i = 0; i < farm.FRIEND_MAX; i += 1) others.push(await addPlayer());
  for (const other of others) await query('INSERT INTO friend_requests (from_id, to_id) VALUES (?, ?)', [me.player_id, other.player_id]);
  const extra = await addPlayer();
  await assert.rejects(farm.sendFriendRequest(me, { player: extra.player_id }), /最多 200/);
  await farm.sendFriendRequest(extra, { player: me.player_id });
  await assert.rejects(farm.respondFriendRequest(me, { player: extra.player_id, action: 'accept' }), /最多 200/);
});

test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福', async () => {
  const host = await addPlayer(1000, { profile: { nickname: '主人' } });
  const guests = [await addPlayer(500, { profile: { nickname: '客人甲' } }), await addPlayer(), await addPlayer(), await addPlayer()];
  for (const guest of guests) await befriend(guest, host);
  await act(host, 'plant', { index: 0, seed: 'nuomi' });
  await patchFarm(host, (save) => Object.assign(save.plots[0], { pending: null, issueAt: 0 }));
  const ripe = START + 130_000;
  await assert.rejects(farm.stealFarm(guests[0], { player: host.player_id, index: 0 }, START), /没有成熟/);
  for (const index of [-1, 0.5, 99, '0', null, 'length', '__proto__']) await assert.rejects(farm.stealFarm(guests[0], { player: host.player_id, index }, ripe), (error) => error.status === 400, String(index));

  const taken = await farm.stealFarm(guests[0], { player: host.player_id, index: 0 }, ripe);
  assert.equal(taken.farm.inventory.nuomi, catalog.CONFIG.initialInventory.nuomi + 1);
  assert.equal(taken.balance, 500);
  assert.equal(taken.visit.plots[0].visitors[0].mine, true);
  await assert.rejects(farm.stealFarm(guests[0], { player: host.player_id, index: 0 }, ripe), (error) => error.status === 409);
  await farm.stealFarm(guests[1], { player: host.player_id, index: 0 }, ripe);
  await farm.stealFarm(guests[2], { player: host.player_id, index: 0 }, ripe);
  await assert.rejects(farm.stealFarm(guests[3], { player: host.player_id, index: 0 }, ripe), /所剩无几/);

  const { visit } = await farm.visitFarm(guests[3], { player: host.player_id }, ripe);
  assert.equal(visit.owner.label, '主人');
  assert.equal(visit.plots[0].visitors[0].label, '客人甲');
  const text = JSON.stringify(visit);
  assert.doesNotMatch(text, /yuan|balance|inventory|inbox/);
  assert.ok(!text.includes(guests[0].player_id), '不透露其他访客的编号');

  const social = await farm.getFarmSocial(host, {}, ripe);
  assert.equal(social.unread, 3);
  assert.equal(social.inbox.at(-1).fromLabel, '客人甲');
  await farm.readInbox(host, {}, ripe);
  assert.equal((await farm.getFarmState(host, {}, ripe)).inboxUnread, 0);

  const before = (await stateOf(host.player_id)).farm.inventory.nuomi;
  const { message, farm: save } = await act(host, 'harvest', { index: 0 }, ripe);
  assert.match(message, /被摘走 3 份/);
  assert.ok(save.inventory.nuomi - before >= 5 && save.inventory.nuomi - before < 12);
  assert.equal(save.plots[0].blessingLayers.length, 3);
  const next = await act(host, 'plant', { index: 0, seed: 'nuomi' }, ripe);
  assert.ok(next.farm.plots[0].blessingPct >= 15, '祈福带到下一茬');
  checkFarm(await stateOf(host.player_id), '主人');
});

test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额', async () => {
  const host = await addPlayer(1000);
  const guest = await addPlayer();
  await befriend(guest, host);
  await farm.getFarmState(host, {}, START);
  await patchFarm(host, (save) => { for (const id of Object.keys(catalog.PRODUCTS)) save.inventory[id] = 100; });
  await act(host, 'start_batch');
  for (let now = START, i = 0; i < 200; i += 1, now += 61_000) await farm.visitFarm(guest, { player: host.player_id }, now);
  const state = await stateOf(host.player_id);
  assert.equal(state.farm.daily.batch.done, true);
  assert.equal(state.balance, 1000 - state.farm.daily.batch.penaltyYuan);
  assert.ok(state.balance < 1000);
});

test('旧存档：没有版本号的占位数据新开一座，其余的能接着玩，不出错也不凭空多出钱', async () => {
  for (const old of OLD_SAVES) {
    const me = await addPlayer(old.balance, { farm: old.farm });
    const { farm: save, balance } = await farm.getFarmState(me, {}, old.now);
    assert.equal(balance, old.balance, old.name);
    assert.equal(save.unitScaleVersion, 2);
    assert.equal(save.orders.length, 0);
    checkFarm(await stateOf(me.player_id), old.name);
    if (old.farm.version !== 1) {
      assert.deepEqual(save.inventory, catalog.CONFIG.initialInventory, old.name);
      continue;
    }
    for (const [id, n] of Object.entries(old.farm.inventory)) {
      const crop = catalog.CROPS.find((item) => item.id === id);
      const oldYield = id === 'rice' ? 3 : 2;
      assert.ok(Math.abs(save.inventory[id] - (crop ? (n * crop.yield) / oldYield : n)) <= 0.5, `${old.name} ${id}：按能收几茬换算`);
    }
    assert.deepEqual(save.plots.map((plot) => plot.crop), old.farm.plots.map((plot) => plot.crop), old.name);
    assert.deepEqual(save.plots.map((plot) => plot.blessingPct), old.farm.plots.map((plot) => plot.blessingPct), old.name);
    assert.deepEqual(save.pens.map((pen) => pen.animalId), old.farm.pens.map((pen) => pen.animalId), old.name);
    for (const key of ['farmXp', 'ranchXp', 'pondXp', 'innRep', 'served']) assert.equal(save[key], old.farm[key], `${old.name} ${key}`);
    // 再读一次不会重复换算。
    assert.deepEqual((await farm.getFarmState(me, {}, old.now)).farm.inventory, save.inventory, old.name);

    // 每个动作都点一遍，跨几天也不出错。
    const random = seeded(5);
    const pick = (list) => list[Math.floor(random() * list.length)];
    for (let i = 0, now = old.now; i < 300; i += 1) {
      now += Math.floor(random() * 0.3 * HOUR);
      await act(me, farm.FARM_ACTIONS[i % farm.FARM_ACTIONS.length], {
        index: Math.floor(random() * 12), seed: pick(catalog.CROPS).id, animal: pick(catalog.ANIMALS).id, species: pick(catalog.SPECIES).id,
        product: pick(Object.keys(catalog.PRODUCTS)), dish: pick(catalog.DISHES).id, kind: pick(['plot', 'pen', 'pond', 'field', 'inn']), task: pick(catalog.TASK_POOL).key, count: 3,
      }, now).catch((error) => assert.equal(error.status, 400, `${old.name}：${error.stack}`));
    }
    checkFarm(await stateOf(me.player_id), old.name);
  }
});

test('今天领过庄务奖励的旧存档，升级后不能再领一次', async () => {
  const [old] = OLD_SAVES;
  const today = { ...old.farm, daily: { key: '2027-01-04', crop: 9, ranch: 9, pond: 9, inn: 9, claimed: true } };
  const me = await addPlayer(0, { farm: today });
  assert.equal((await farm.getFarmState(me, {}, START)).farm.daily.claimed, true);
  const other = await addPlayer(0, { farm: { ...today, daily: { ...today.daily, key: '2027-01-03' } } });
  assert.equal((await farm.getFarmState(other, {}, START)).farm.daily.claimed, false);
});

test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加', async () => {
  for (const seed of [1, 2, 3]) {
    const random = seeded(seed);
    const pick = (list) => list[Math.floor(random() * list.length)];
    const me = await addPlayer(20_000);
    await farm.getFarmState(me, {}, START);
    await patchFarm(me, (save) => {
      Object.assign(save, { farmXp: 5000, ranchXp: 5000, pondXp: 5000, innRep: 2000 });
      save.merchant = { active: true, startedAt: START, until: START + HOUR, nextAt: START + HOUR, offers: Object.keys(catalog.PRODUCTS).slice(0, 15).map((id) => ({ id, price: catalog.PRODUCTS[id].sell * 4, left: 1e6 })) };
      for (const task of save.daily.tasks) Object.assign(task, { progress: task.target, claimed: true });
      save.daily.claimed = true;
      save.inventory = {};
    });
    let peak = 20_000;
    for (let i = 0; i < 700; i += 1) {
      const body = {
        index: Math.floor(random() * 6), seed: pick(catalog.CROPS).id, animal: pick(catalog.ANIMALS).id, species: pick(catalog.SPECIES).id,
        product: pick(Object.keys(catalog.PRODUCTS)), all: random() < 0.5, count: Math.ceil(random() * 50), kind: pick(['plot', 'pen', 'pond', 'field', 'ranch', 'inn']), task: pick(catalog.TASK_POOL).key, dish: pick(catalog.DISHES).id,
      };
      const result = await act(me, pick(farm.FARM_ACTIONS), body).catch((error) => assert.equal(error.status, 400, error.stack));
      if (!result) continue;
      assert.ok(result.balance <= peak, `${result.message}：${peak} → ${result.balance}`);
      peak = result.balance;
    }
    checkFarm(await stateOf(me.player_id), `随机 ${seed}`);
  }
});

test('放走动物、清塘、清地都不退钱；施肥只减半，每茬一次', async () => {
  const me = await addPlayer(1000);
  await act(me, 'buy_animal', { animal: 'cow' });
  assert.equal((await act(me, 'clear_pen', { index: 0 })).balance, 920);
  await act(me, 'stock_pond', { index: 0, species: 'carp' });
  assert.equal((await act(me, 'clear_pond', { index: 0 })).balance, 902);
  await act(me, 'plant', { index: 0, seed: 'corn' });
  const fed = await act(me, 'fertilize', { index: 0 });
  assert.equal(fed.farm.plots[0].readyAt - START, 120_000);
  await assert.rejects(act(me, 'fertilize', { index: 0 }), /施过肥/);
  await assert.rejects(act(me, 'harvest', { index: 0 }), /没成熟/);
  assert.equal((await act(me, 'clear_plot', { index: 0 })).balance, 886);
  await act(me, 'plant', { index: 0, seed: 'corn' });
  assert.equal((await act(me, 'fertilize', { index: 0 })).farm.plots[0].fertilized, true, '下一茬重新计');
});

test('奇怪的参数只会得到提示，不会报 500，也刷不出东西', async () => {
  const me = await addPlayer(5000);
  await farm.getFarmState(me, {}, START);
  await patchFarm(me, (save) => {
    for (const id of Object.keys(catalog.PRODUCTS)) save.inventory[id] = 5;
    save.merchant = { active: true, startedAt: START, until: START + HOUR, nextAt: START + HOUR, offers: [{ id: 'nuomi', price: 3, left: 30 }] };
  });
  const odd = [undefined, null, '', 'abc', NaN, Infinity, -1, -0.5, 1.5, 1e308, 99, true, {}, [], [1], { a: 1 }, '__proto__', 'constructor', 'toString', 'length', 'hasOwnProperty'];
  const total = (state) => Object.values(state.farm.inventory).reduce((sum, n) => sum + n, 0) + (state.farm.processQueue || []).reduce((sum, job) => sum + job.count, 0);
  let last = await stateOf(me.player_id);
  for (const action of farm.FARM_ACTIONS) {
    for (const value of odd) {
      for (const base of [{}, { product: 'nuomi' }, { product: 'egg_g' }]) {
        const body = { index: value, seed: value, animal: value, species: value, product: value, kind: value, task: value, dish: value, count: value, ...base };
        await act(me, action, body).catch((error) => assert.equal(error.status, 400, `${action} ${String(JSON.stringify(value))}\n${error.stack}`));
      }
    }
    const state = await stateOf(me.player_id);
    checkFarm(state, action);
    assert.ok(total(state) <= total(last), `${action} 不会多出库存`);
    last = state;
  }
  for (const action of [...odd, 'old_farm_action']) await assert.rejects(farm.farmAction(me, { action }, START), (error) => error.status === 400, String(action));
  for (const player of odd) {
    for (const call of [farm.visitFarm, farm.stealFarm, farm.sendFriendRequest, farm.respondFriendRequest, farm.removeFriend]) {
      await call(me, { player, index: 0, action: 'accept' }, START).catch((error) => assert.ok(error.status >= 400 && error.status < 500, error.stack));
    }
  }
});
