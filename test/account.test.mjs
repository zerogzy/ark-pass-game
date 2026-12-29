/**
 * 账号测试：游客、绑定、换新存档时缘元不凭空变多，以及昵称头像、款式、磨损和钢印号的分布。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import Database from 'better-sqlite3';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-account-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');
process.env.ARK_FX_ENABLED = 'false';

const { createGuest, deleteGuestAccount, registerAccount, requestDeviceHash } = await import('../app/auth.js');
const { closeDb, one, query } = await import('../app/db.js');
const { SERIAL_LOW, TIERS, getCard, getCatalogPayload, getPoolKeys, hiddenCardsOf, lowSerialOdds } = await import('../app/catalog.js');
const { buildPool, draw, givePass, keepSerial, rollFinish, rollHidden, rollSerial, rollWear, setAutoSell } = await import('../app/draw.js');
const { stopMarket } = await import('../app/market.js');
const { clearProfile, ownerLabel, saveProfile, sendAvatar } = await import('../app/profile.js');
const { claimCheckin, claimRelief, welfareStatus } = await import('../app/welfare.js');
const { seeded } = await import('./seeded.mjs');

after(async () => {
  await stopMarket();
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const request = (device) => ({ headers: { 'x-ri-device': device.repeat(32) }, ip: '127.0.0.1' });
const enter = async (device) => {
  const req = request(device);
  const guest = await createGuest(req);
  return { ...guest, req, session: { player_id: guest.playerId, device: requestDeviceHash(req) } };
};
const stateOf = async (id) => JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [id])).state_json);
const setBalance = (id, balance) => query("UPDATE players SET state_json = json_set(state_json, '$.balance', ?) WHERE player_id = ?", [balance, id]);

/** 只有尺寸信息的最小 JPEG。 */
const jpeg = (width, height = width) => {
  const data = Buffer.alloc(64);
  data.set([0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 17, 8]);
  data.writeUInt16BE(height, 13);
  data.writeUInt16BE(width, 15);
  return data.toString('base64');
};

test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保', async () => {
  const first = await enter('a');
  assert.equal(first.starter, true);
  assert.equal((await stateOf(first.playerId)).balance, 100);
  await claimCheckin(first.session);
  await setBalance(first.playerId, 5);
  await claimRelief(first.session);
  await registerAccount(first.req, first.session, { email: 'a@example.com', password: 'password-1' });
  assert.equal((await stateOf(first.playerId)).balance, 105);

  for (let round = 0; round < 3; round += 1) {
    const next = await enter('a');
    assert.notEqual(next.playerId, first.playerId);
    assert.equal(next.starter, false);
    assert.equal((await stateOf(next.playerId)).balance, 0);
    await assert.rejects(claimCheckin(next.session), /已经签到/);
    await assert.rejects(claimRelief(next.session), /已经领过/);
    assert.equal((await enter('a')).playerId, next.playerId);
    await deleteGuestAccount(next.session);
  }
  assert.equal((await enter('b')).starter, true);
});

test('新存档隔天照常签到', async () => {
  const day = 86400;
  const now = Math.floor(Date.now() / 1000);
  const guest = await enter('c');
  await claimCheckin(guest.session, now);
  await deleteGuestAccount(guest.session);
  const next = await enter('c');
  assert.equal((await welfareStatus(next.session, now)).checkin.claimed, true);
  assert.equal((await claimCheckin(next.session, now + day)).gained, 50);
});

test('昵称：清理隐藏字符，限制长度，清空后恢复编号', async () => {
  const { session, playerId } = await enter('d');
  const saved = await saveProfile(session, { nickname: '  阿米\u200b娅 \u202e 的\n兔子 ' });
  assert.equal(saved.label, '阿米娅 的 兔子');
  assert.equal((await stateOf(playerId)).profile.nickname, '阿米娅 的 兔子');
  await assert.rejects(saveProfile(session, { nickname: '一二三四五六七八九十一二三' }), /最多/);
  await assert.rejects(saveProfile(session, { nickname: { a: 1 } }), /格式/);
  await assert.rejects(saveProfile(session, { nickname: `啊${'\u0335'.repeat(11)}\u0335\u0335` }), /最多|太多/);
  assert.equal((await saveProfile(session, { nickname: '\u3164\u200b' })).label, ownerLabel(playerId));
  assert.equal((await stateOf(playerId)).balance, 100);
});

test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删', async () => {
  const { session } = await enter('e');
  const reply = { header: () => reply, type: () => reply, send: (data) => data };
  for (const bad of ['<svg/>', jpeg(200, 100), jpeg(2000), 'A'.repeat(400_000), 5, Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0]).toString('base64')]) {
    await assert.rejects(saveProfile(session, { avatar: bad }), { name: 'HttpError' });
  }
  const one1 = (await saveProfile(session, { avatar: jpeg(256) })).profile.avatar;
  assert.equal((await sendAvatar(one1, reply)).toString('base64'), jpeg(256));
  const two = (await saveProfile(session, { avatar: jpeg(128) })).profile.avatar;
  assert.notEqual(one1, two);
  await assert.rejects(sendAvatar(one1, reply), /不存在/);
  assert.equal((await saveProfile(session, { nickname: '小明' })).profile.avatar, two);
  assert.deepEqual((await clearProfile(session.player_id)).profile, { nickname: '', avatar: '' });
  const last = (await saveProfile(session, { avatar: jpeg(128) })).profile.avatar;
  await deleteGuestAccount(session);
  await assert.rejects(sendAvatar(last, reply), /不存在/);
});

test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围', () => {
  const random = seeded(3);
  const sample = (count) => Array.from({ length: 20000 }, () => rollWear(count, 0, random()));
  const mean = (list) => list.reduce((sum, value) => sum + value, 0) / list.length;
  const [single, many] = [sample(1), sample(10)];
  assert.ok(Math.abs(mean(single) - 0.645) < 0.01, mean(single));
  assert.ok(Math.abs(mean(many) - 0.435) < 0.01, mean(many));
  for (const list of [single, many]) assert.ok(list.some((wear) => wear < 0.07) && list.some((wear) => wear > 0.95) && list.every((wear) => wear >= 0 && wear <= 1));
});

test('卡池：784 款，按官方星级和阶段分四档，单期池没有的档不参与', () => {
  const all = getPoolKeys(0).map(getCard);
  assert.equal(all.length, 784);
  assert.ok(all.every((card) => card.stage <= 2 && !card.hidden && card.stars >= 1 && card.stars <= 6));
  // 6 星干员和阿米娅占高的两档，其余占低的两档，精二比精一高一档
  assert.ok(all.every((card) => TIERS.indexOf(card.rarity) === (card.stars === 6 || card.id === 'char_002_amiya' ? 2 : 0) + card.stage - 1));
  assert.equal(new Set(all.map((card) => card.face)).size, all.length);
  const base = { 0: [0.733, 0.21, 0.045, 0.012, 0] };
  for (const series of [0, ...new Set(all.map((card) => card.number))]) {
    const { byTier, weights } = buildPool({}, series);
    const expected = base[series] || [0.7, 0.27, 0.0275, 0.0025, 0];
    weights.forEach((weight, tier) => assert.ok(Math.abs(weight - (byTier[tier].length ? expected[tier] : 0)) < 1e-9, `${series} ${tier} ${weight}`));
  }
});

test('大隐藏：只从 6 星干员和阿米娅的精二变来，红色和棱彩各半，早先发过的都还查得到', () => {
  const { cards, hidden_share: share } = getCatalogPayload();
  const hidden = cards.filter((card) => card.hidden);
  assert.equal(hidden.length, 278);
  assert.ok(hidden.every((card) => card.rarity === 'ultimate' && card.prism === card.key.endsWith(':4') && card.face && card.art));
  assert.equal(getCard('char_002_amiya:3').face.includes('/0785_'), true); // 卡面编号不变
  const drawable = hidden.filter((card) => !card.retired);
  assert.equal(drawable.length, 270);
  const reached = new Set();
  for (const card of getPoolKeys(0).map(getCard)) {
    const got = [0, 0.49, 0.51, 0.99].map((part) => rollHidden(card, part * share, (part * 2) % 1));
    assert.equal(got.every(Boolean), card.rarity === 'legendary', card.key);
    assert.equal(rollHidden(card, share, 0), null);
    if (!got[0]) continue;
    assert.deepEqual(got.map((one) => [one.card.key, one.finish]), [[`${card.id}:3`, 0], [`${card.id}:3`, 0], [`${card.id}:4`, 0], [`${card.id}:4`, 4]]);
    got.forEach((one) => reached.add(one.card.key));
  }
  assert.deepEqual([...reached].toSorted(), drawable.map((card) => card.key).toSorted());
});

test('特殊款式：约一成概率，现有的几种均等，磨损偏低且不超过 50%', () => {
  const random = seeded(5);
  // 前三档四种，6 星精二没有第 2 种，棱彩大隐藏只有第 4 种，红色大隐藏没有。
  assert.ok([0, 0.05, 0.0999999, 0.5].every((unit) => rollFinish(getCard('char_002_amiya:3'), unit) === 0));
  for (const [key, kinds] of [['char_002_amiya:1', [1, 2, 3, 4]], ['char_002_amiya:2', [1, 3, 4]], ['char_002_amiya:4', [4]]]) {
    const styles = Array.from({ length: 40000 }, () => rollFinish(getCard(key), random()));
    const share = (finish) => styles.filter((one) => one === finish).length / styles.length;
    assert.ok(Math.abs(share(0) - 0.9) < 0.006, share(0));
    for (const finish of [1, 2, 3, 4]) assert.ok(Math.abs(share(finish) - (kinds.includes(finish) ? 0.1 / kinds.length : 0)) < 0.004, `${key} ${finish}`);
    assert.deepEqual([0, 0.0999999, 0.1, 0.999999].map((unit) => rollFinish(getCard(key), unit)), [kinds[0], kinds.at(-1), 0, 0]);
  }
  for (const count of [1, 100]) {
    const wears = Array.from({ length: 20000 }, () => rollWear(count, 1 + Math.floor(random() * 4), random()));
    assert.ok(wears.every((wear) => wear >= 0 && wear <= 0.5) && wears.some((wear) => wear > 0.47));
    assert.ok(Math.abs(wears.reduce((sum, wear) => sum + wear, 0) / wears.length - 0.2) < 0.01);
  }
});

test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖', async () => {
  const { session } = await enter('e');
  await setBalance(session.player_id, 100000);
  await query("UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?", [session.player_id]);
  const tiers = Object.fromEntries(TIERS.map((tier) => [tier, { enabled: true, keep_wear_lt: 0 }]));
  await setAutoSell(session, { request_id: 'sell', config: { enabled: true, protect_serial_lte: 0, tiers } });
  const { results, state } = await draw(session, { request_id: 'draw', series: 0, mode: 'many', count: 1000 });
  const isSpecial = (item) => item.finish > 0 || getCard(item.key).hidden === true;
  const special = results.filter(({ drawn }) => isSpecial(drawn));
  assert.ok(special.length > 50 && special.length < 160, special.length);
  for (const { drawn, auto_sold } of results) {
    assert.ok(Number.isInteger(drawn.finish) && drawn.finish >= 0 && drawn.finish <= 4);
    assert.equal(auto_sold > 0, !isSpecial(drawn));
    if (isSpecial(drawn)) assert.ok(drawn.wear_float <= 0.5 && drawn.protected);
  }
  assert.equal(state.instances.filter(isSpecial).length, special.length);
});

test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到', () => {
  assert.equal(rollSerial(1, 10000, 0), 0);
  for (const finish of [0, 1]) assert.equal(rollSerial(finish, 10000, 0.99999999), 9999);
  assert.equal(rollSerial(0, 10000, 0), SERIAL_LOW);
  const share = lowSerialOdds() / 0.1;
  assert.ok(rollSerial(1, 10000, share - 1e-9) === SERIAL_LOW - 1 && rollSerial(1, 10000, share) === SERIAL_LOW);

  // 按实际比例混合一成特殊款式，均匀取样，和 (n / 10000)^1.25 对照
  const steps = 200000;
  const chance = new Float64Array(10000);
  for (let index = 0; index < steps; index++) {
    const unit = (index + 0.5) / steps;
    const [plain, special] = [rollSerial(0, 10000, unit), rollSerial(2, 10000, unit)];
    assert.ok(plain >= SERIAL_LOW && plain < 10000 && special >= 0 && special < 10000);
    chance[plain] += 0.9 / steps;
    chance[special] += 0.1 / steps;
  }
  const below = (n) => chance.slice(0, n).reduce((sum, value) => sum + value, 0);
  for (const n of [10, 50, 100, 101, 500, 1000, 5000, 9000, 10000]) assert.ok(Math.abs(below(n) / (n / 10000) ** 1.25 - 1) < 0.02, `${n} ${below(n)}`);
  const blocks = Array.from({ length: 100 }, (_, index) => below((index + 1) * 100) - below(index * 100));
  assert.ok(blocks.every((value, index) => !index || value > blocks[index - 1]));
});

test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围', async () => {
  const { session } = await enter('f');
  await setBalance(session.player_id, 1000000);
  await query("UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?", [session.player_id]);
  const series = Number((await one('SELECT state_json FROM players WHERE player_id = ?', [session.player_id])).state_json.match(/"featured":\[(\d+)/)[1]);
  // 特殊款式可能换成大隐藏，它们不在卡池里，也要一起算上
  const keys = getPoolKeys(series).flatMap((key) => [key, ...hiddenCardsOf(getCard(key)).map((card) => card.key)]);
  // 每款只剩 0–99 和 9000–9999 没发过
  await query(`WITH RECURSIVE n(v) AS (SELECT 100 UNION ALL SELECT v + 1 FROM n WHERE v < 8999)
    INSERT OR IGNORE INTO pass_stamps SELECT json_each.value, v FROM n, json_each(?)`, [JSON.stringify(keys)]);
  const old = (await one('SELECT COUNT(*) AS n FROM pass_stamps')).n;
  const drawn = [];
  for (let round = 0; round < 8; round++) {
    const { results } = await draw(session, { request_id: `s${round}`, series, mode: 'many', count: 1000 });
    drawn.push(...results.map((result) => result.drawn));
  }
  assert.equal(new Set(drawn.map((item) => `${item.key}#${item.serial_number}`)).size, drawn.length);
  assert.equal((await one('SELECT COUNT(*) AS n FROM pass_stamps')).n, old + drawn.length);
  assert.ok(drawn.every(({ serial_number: serial }) => (serial > 0 && serial < 100) || serial >= 9000));
  const low = drawn.filter((item) => item.serial_number < SERIAL_LOW);
  assert.ok(low.length > 5 && low.every((item) => (item.finish > 0 || getCard(item.key).hidden) && item.protected), low.length);
  assert.ok(drawn.some((item) => item.serial_number > 9999), '发完四位数后应出现五位数');
});

test('钢印号：0 不会抽到，有特殊含义的号十次只留一次', () => {
  assert.ok(![0, 0.05, 0.99].some((unit) => keepSerial(0, unit)));
  for (const serial of [520, 1314, 6666, 1234]) assert.ok(keepSerial(serial, 0.0999) && !keepSerial(serial, 0.1));
  for (const serial of [1, 77, 1315, 10520]) assert.ok(keepSerial(serial, 0.999));
});

test('手动发卡：可以发 0000，同一款的同一个号只能发一次', async () => {
  const { session } = await enter('9');
  const before = JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [session.player_id])).state_json);
  const item = await givePass(session.player_id, 'char_002_amiya:3', 0);
  assert.ok(item.serial_number === 0 && item.finish === 0 && item.wear_float === 0 && item.protected && item.resale > 0);
  await assert.rejects(givePass(session.player_id, 'char_002_amiya:3', 0, 0), /已经发过/);
  await assert.rejects(givePass(session.player_id, 'char_002_amiya:3', 5, 1), /款式/);
  await assert.rejects(givePass(session.player_id, 'nobody:1', 0, 1), /没有这款卡/);
  await assert.rejects(givePass('RI-NOBODY', 'char_002_amiya:4', 0, 4), /玩家不存在/);
  await assert.rejects(givePass(session.player_id, 'char_002_amiya:4', 0, 1), /款式/);
  assert.equal((await givePass(session.player_id, 'char_002_amiya:4', 0)).finish, 4); // 失败的不占号
  const state = JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [session.player_id])).state_json);
  assert.equal(state.balance, before.balance);
  assert.equal(state.draws, before.draws);
  assert.equal(state.instances.length, before.instances.length + 2);
  assert.ok(state.unlocked.includes('char_002_amiya:3') && state.counts['char_002_amiya:3'] === 1);
});

test('钢印号：改成随机之前按顺序发的号只搬一次', () => {
  const file = path.join(dir, 'old.sqlite');
  const schema = fs.readFileSync(new URL('../sql/sqlite-schema.sql', import.meta.url), 'utf8');
  const db = new Database(file);
  db.exec('CREATE TABLE pass_serials (card_key TEXT NOT NULL PRIMARY KEY, last_serial INTEGER NOT NULL)');
  db.exec("INSERT INTO pass_serials VALUES ('a:1', 3), ('b:1', 1), ('c:1', 0)");
  db.exec(schema);
  const stamps = () => db.prepare("SELECT card_key || '#' || serial AS s FROM pass_stamps ORDER BY 1").all().map((row) => row.s);
  assert.deepEqual(stamps(), ['a:1#1', 'a:1#2', 'a:1#3', 'b:1#1']);
  db.exec("UPDATE pass_serials SET last_serial = 9 WHERE card_key = 'b:1'");
  db.exec(schema);
  assert.equal(stamps().length, 4);
  db.close();
});
