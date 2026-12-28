/**
 * 农庄 v54 测试：新版模块化农庄接口与 SQLite 集成（临时数据库，npm test 运行）。
 * 深度数值/定时/标签守恒用例见 tests/test-farm-v41-engine.mjs（离线引擎断言）。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-farm-v54-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');

const farm = await import('../app/farm.js');
const { closeDb, one, query } = await import('../app/db.js');
const { publicState } = await import('../app/state.js');

const catalog = JSON.parse(fs.readFileSync(new URL('../data/farm-catalog.json', import.meta.url), 'utf8'));

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

let seq = 0;
async function makePlayer(balance = 100000) {
  seq += 1;
  const playerId = `RI-V54T${String(seq).padStart(5, '0')}`;
  await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [
    playerId,
    JSON.stringify({ player: playerId, balance }),
  ]);
  return { player_id: playerId };
}
const session = (id) => ({ player_id: id });

test('v54 读存档自动初始化农场且主站 publicState 不泄露 farm，种植落库并同步钱包', async () => {
  const me = await makePlayer(100000);
  const initial = await farm.getFarmState(me);
  assert.ok(initial.farm, 'farm payload exists');
  assert.equal(initial.farm.unitScaleVersion, 2);
  assert.equal(typeof initial.serverNow, 'number');
  assert.equal(initial.balance, Number(initial.farm.yuan));

  const stored = JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [me.player_id])).state_json);
  assert.ok(stored.farm, 'farm persisted in state_json');
  assert.equal(publicState(stored).farm, undefined, 'publicState strips farm');

  const seedId = catalog.CROPS[0].id;
  const beforeYuan = Number(stored.balance);
  const planted = await farm.farmAction(me, { action: 'plant', index: 0, seed: seedId });
  assert.equal(planted.ok, true);
  assert.equal(planted.farm.plots[0].crop, seedId);
  assert.equal(planted.balance, Number(planted.farm.yuan), 'wallet balance and farm.yuan stay synced');
  assert.ok(planted.balance < beforeYuan, 'planting consumes yuan or seeds cost balance');
  assert.equal(typeof planted.serverNow, 'number');

  await assert.rejects(farm.farmAction(me, { action: 'constructor' }), /未知的农场操作/);
  await assert.rejects(farm.farmAction(me, { action: '__proto__' }), /未知的农场操作/);
});

test('v54 好友申请审批、串门权限与偷菜熟成校验', async () => {
  const a = await makePlayer();
  const b = await makePlayer();

  await assert.rejects(farm.visitFarm(b, { player: a.player_id }), /只有好友才能拜访/);
  await assert.rejects(farm.stealFarm(b, { player: a.player_id, index: 0 }), /只有好友才能串门/);

  const req = await farm.sendFriendRequest(a, { player: b.player_id.toUpperCase() });
  assert.equal(req.ok, true);
  await assert.rejects(farm.sendFriendRequest(a, { player: b.player_id }), /已经发送过好友申请/);

  const acc = await farm.respondFriendRequest(b, { player: a.player_id, action: 'accept' });
  assert.equal(acc.ok, true);
  assert.ok(acc.friends.some((row) => row.id === a.player_id), 'b sees a in friends list');

  const socialA = await farm.getFarmSocial(a);
  assert.ok(socialA.friends.some((row) => row.id === b.player_id), 'a sees b in friends list');

  const visit = await farm.visitFarm(b, { player: a.player_id });
  assert.equal(visit.ok, true);
  assert.ok(Array.isArray(visit.visit.plots));

  // Plant a crop on a's plot 0 then attempt to steal before maturity
  const seedId = catalog.CROPS[0].id;
  await farm.farmAction(a, { action: 'plant', index: 0, seed: seedId });
  await assert.rejects(farm.stealFarm(b, { player: a.player_id, index: 0 }), /还没有成熟/);

  const rm = await farm.removeFriend(b, { player: a.player_id });
  assert.equal(rm.ok, true);
  await assert.rejects(farm.visitFarm(b, { player: a.player_id }), /只有好友才能拜访/);
});

test('v54 新合并动作在服务端白名单内且门槛生效（processing/merchant/livestock/5道菜门槛）', async () => {
  const me = await makePlayer();
  // Non-whitelist rejected with canonical message
  await assert.rejects(farm.farmAction(me, { action: 'old_farm_action' }), /未知的农场操作。/);

  // Whitelisted v54 actions reach their own validation logic instead of whitelist rejection
  await assert.rejects(farm.farmAction(me, { action: 'process', product: '' }), (err) => {
    assert.equal(err.status, 400);
    assert.notEqual(err.message, '未知的农场操作。');
    return true;
  });
  await assert.rejects(farm.farmAction(me, { action: 'merchant_sell', product: '' }), (err) => {
    assert.equal(err.status, 400);
    assert.notEqual(err.message, '未知的农场操作。');
    return true;
  });
  // New business rule: fewer than 5 non-drink dishes cannot start inn batch
  await assert.rejects(farm.farmAction(me, { action: 'start_batch' }), /5/);
  // Merged livestock actions execute cleanly on initial ranch/pond state
  await assert.rejects(farm.farmAction(me, { action: 'livestock_care_all' }), /养殖槽/);
});
