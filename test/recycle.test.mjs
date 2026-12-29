/**
 * 仓库测试：筛选、归组、哪些重复卡能回收，以及回收接口记账是否正确。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-recycle-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');
process.env.ARK_FX_ENABLED = 'false';

const { createGuest, requestDeviceHash } = await import('../app/auth.js');
const { getCard, getCatalogPayload } = await import('../app/catalog.js');
const { closeDb, one, query } = await import('../app/db.js');
const { recycle } = await import('../app/recycle.js');
const {
  DEFAULTS, countGroups, filterShelf, priceOf, readShelf, sortStacks, spareOf, stackShelf,
} = await import('../public/_v024/minigames/pass/warehouse-list.js');

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const KEYS = { plain: 'char_240_wyvern:1', top: 'char_350_surtr:2', red: 'char_350_surtr:3' };
let last = 0;
const pass = (key, wear, more = {}) => {
  last += 1;
  return { instance_id: last, key, rarity: getCard(key).rarity, serial_number: 1000 + last, wear_float: wear, finish: 0, resale: 3, locked: false, pinned: false, ...more };
};
const cardMap = new Map(getCatalogPayload().cards.map((card) => [card.key, card]));
const shelfOf = (items) => readShelf(items, cardMap, (card, item) => item.finish);
const idsOf = (entries) => entries.map(({ item }) => item.instance_id).sort((a, b) => a - b);

test('分类：按官方星级数张数，大隐藏单独一类，阶段和款式也能筛', () => {
  const shelf = shelfOf([pass(KEYS.plain, 0.5), pass(KEYS.plain, 0.2, { finish: 2 }), pass(KEYS.top, 0.3), pass(KEYS.red, 0.1)]);
  const counts = countGroups(shelf, DEFAULTS);
  assert.deepEqual([counts.hidden, counts[6], counts[getCard(KEYS.plain).stars]], [1, 1, 2]);
  assert.equal(filterShelf(shelf, { ...DEFAULTS, star: 'hidden' }).length, 1);
  assert.equal(filterShelf(shelf, { ...DEFAULTS, star: '6' }).length, 1);
  assert.equal(filterShelf(shelf, { ...DEFAULTS, stage: '1' }).length, 2);
  assert.equal(filterShelf(shelf, { ...DEFAULTS, finish: 'special' }).length, 2);
  assert.equal(countGroups(shelf, { ...DEFAULTS, finish: 'plain' }).hidden, 0);
});

test('归组：同款叠成一摞，磨损最低的在最前；大隐藏排在 6 星前面', () => {
  const items = [pass(KEYS.plain, 0.5), pass(KEYS.top, 0.3), pass(KEYS.plain, 0.1), pass(KEYS.plain, 0.4, { finish: 1 }), pass(KEYS.red, 0.2)];
  const stacks = sortStacks(stackShelf(shelfOf(items)), 'rank');
  assert.deepEqual(stacks.map((stack) => stack[0].item.key), [KEYS.red, KEYS.top, KEYS.plain, KEYS.plain]);
  const pair = stacks.find((stack) => stack.length === 2);
  assert.deepEqual(pair.map(({ item }) => item.wear_float), [0.1, 0.5]);
  assert.equal(stackShelf(shelfOf(items), false).length, 5);
});

test('整理重复：留磨损最低的，特殊款式默认不动，展示中和锁定的都留着', () => {
  const [best, old, worse] = [pass(KEYS.plain, 0.1), pass(KEYS.plain, 0.9), pass(KEYS.plain, 0.5)];
  const rare = [pass(KEYS.plain, 0.2, { finish: 2 }), pass(KEYS.plain, 0.3, { finish: 2 })];
  const locked = pass(KEYS.plain, 0.6, { locked: true });
  const shelf = shelfOf([old, best, worse, locked, ...rare]);
  assert.deepEqual(idsOf(spareOf(shelf)), [old.instance_id, worse.instance_id]);
  assert.deepEqual(idsOf(spareOf(shelf, { shown: old.instance_id })), [worse.instance_id]);
  assert.deepEqual(idsOf(spareOf(shelf, { special: true })), [old.instance_id, worse.instance_id, rare[1].instance_id]);
  assert.equal(priceOf(spareOf(shelf)), 6);
});

test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得', async () => {
  const req = { headers: { 'x-ri-device': 'f'.repeat(32) }, ip: '127.0.0.1' };
  const { playerId } = await createGuest(req);
  const session = { player_id: playerId, device: requestDeviceHash(req) };
  const items = [pass(KEYS.plain, 0.1), pass(KEYS.plain, 0.6, { resale: 4 }), pass(KEYS.plain, 0.8, { resale: 7 }), pass(KEYS.top, 0.4), pass(KEYS.top, 0.5, { locked: true })];
  const counts = { [KEYS.plain]: 3, [KEYS.top]: 2 };
  const start = { balance: 100, instances: items, counts, unlocked: [KEYS.plain, KEYS.top], showcase: { instance_id: items[2].instance_id } };
  const { state_json: json } = await one('SELECT state_json FROM players WHERE player_id = ?', [playerId]);
  await query('UPDATE players SET state_json = ? WHERE player_id = ?', [JSON.stringify({ ...JSON.parse(json), ...start }), playerId]);
  const ids = (...picked) => picked.map((index) => items[index].instance_id);
  const send = (instance_ids, request_id = `r${Math.random()}`) => recycle(session, { request_id, instance_ids });

  await assert.rejects(send([]), /参数错误/);
  await assert.rejects(send(['x']), /参数错误/);
  await assert.rejects(send([999999]), /仓库有变化/);
  await assert.rejects(send(ids(2)), /展示/);
  await assert.rejects(send(ids(4)), /锁定/);
  await query("UPDATE players SET state_json = json_remove(state_json, '$.showcase') WHERE player_id = ?", [playerId]);
  await assert.rejects(send(ids(0, 1, 2)), /至少要留一张/);

  const first = await send([...ids(1, 2), ...ids(1)], 'same');
  assert.deepEqual([first.recycled, first.gain, first.state.balance], [2, 11, 111]);
  assert.deepEqual(first.state.instances.map((item) => item.instance_id), ids(0, 3, 4));
  assert.deepEqual([first.state.counts[KEYS.plain], first.state.unlocked.length], [1, 2]);
  const again = await send([...ids(1, 2), ...ids(1)], 'same');
  assert.equal(again.state.balance, 111);
  await assert.rejects(send(ids(1)), /仓库有变化/);
});
