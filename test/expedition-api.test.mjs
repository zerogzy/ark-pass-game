/** 残响远征的接口：开局核对、接着打、重发、奖励次数、深度解锁、周榜和路由，用临时数据库。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-expedition-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');

const store = await import('../app/expedition/store.js');
const { registerExpedition } = await import('../app/expedition/index.js');
const { SIZE_HP } = await import('../app/expedition/content/balance.js');
const { guide } = await import('../app/expedition/guide.js');
const { closeDb, one, query } = await import('../app/db.js');
const { sha256Hex } = await import('../app/util.js');
const { default: Fastify } = await import('fastify');

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const DAY = 86400;
const NOW = Date.UTC(2027, 0, 6, 4) / 1000; // 周三中午
/** 陈和能天使是抽到的，星熊没抽到也能带。 */
const SQUAD = ['char_010_chen:2', 'char_103_angel:2', 'char_136_hsguma:1'];

let seq = 0;
async function addPlayer(keys = SQUAD.slice(0, 2), device = '') {
  seq += 1;
  const id = `RI-EXP${String(seq).padStart(4, '0')}`;
  const instances = keys.map((key, index) => ({ instance_id: seq * 100 + index, key }));
  await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [id, JSON.stringify({ player: id, balance: 100, instances })]);
  return { player_id: id, device };
}
const balance = async (me) => JSON.parse((await one('SELECT state_json FROM players WHERE player_id = ?', [me.player_id])).state_json).balance;
const begin = (me, more = {}, now = NOW) => {
  seq += 1;
  return store.startRun(me, { request_id: `r${seq}`, depth: 1, squad: SQUAD, ...more }, now);
};

/** 直接改存着的一局。 */
async function patchRun(me, change) {
  const row = await one('SELECT state_json FROM expedition_runs WHERE player_id = ?', [me.player_id]);
  const run = JSON.parse(row.state_json);
  change(run);
  await query('UPDATE expedition_runs SET state_json = ? WHERE player_id = ?', [JSON.stringify(run), me.player_id]);
}

/** 开一局并跳过选分队，直接站在地图上；选分队在 expedition-bands.test.mjs 里测。 */
async function depart(me, more = {}, now = NOW) {
  const { step } = await begin(me, more, now);
  await patchRun(me, (save) => Object.assign(save, { screen: 'map', bands: [] }));
  const { run } = await store.getState(me, {}, now);
  return { run, step };
}

/** 开一局，直接摆成最后一战只差一击，然后打赢或放弃。 */
async function finish(me, { win = true, depth = 1, battles = 9, now = NOW } = {}) {
  const { run, step } = await depart(me, { depth }, now);
  await patchRun(me, (save) => {
    Object.assign(save.stats, { nodes: 24, depthNodes: 48, battles, elites: win ? 3 : 0, bosses: win ? 2 : 0 });
    save.act = 3;
  });
  if (!win) return store.act(me, { run_id: run.run_id, step, action: { type: 'abandon' } }, now);
  const moved = await store.act(me, { run_id: run.run_id, step, action: { type: 'move', node: run.map.options[0] } }, now);
  await patchRun(me, (save) => {
    save.battle.kind = 'boss';
    save.battle.enemies.forEach((enemy) => Object.assign(enemy, { hp: 0 }));
  });
  return store.act(me, { run_id: run.run_id, step: moved.step, action: { type: 'end_turn' } }, now);
}

test('开局：一到三位，谁都能带；抽到的才有加成，不能重复，不能跳级', async () => {
  const me = await addPlayer();
  const bad = (more, message) => assert.rejects(begin(me, more), message);
  await bad({ squad: [] }, /请选 1 到 3 位/);
  await bad({ squad: [...SQUAD, 'char_350_surtr:2'] }, /请选 1 到 3 位/);
  await bad({ squad: ['char_120_hibisc:1'] }, /还不能参加/);
  await bad({ squad: ['__proto__'] }, /还不能参加/);
  await bad({ squad: [SQUAD[0], 'chen'] }, /只能带一次/);
  await bad({ squad: 'x' }, /请选 1 到 3 位/);
  await bad({ depth: 2 }, /先打通/);
  await bad({ depth: 9 }, /没有这个深度/);
  await bad({ depth: '1' }, /没有这个深度/);
  await bad({ request_id: '' }, /缺少请求编号/);
  // 谎报没有的阶段没用，以仓库为准。
  const { run, step } = await begin(me, { squad: ['char_010_chen:1', 'exusiai', 'char_136_hsguma:2'] });
  assert.equal(step, 0);
  assert.equal(run.deck.length, 12);
  assert.deepEqual(run.squad.map((member) => [member.code, member.owned, member.stage]), [['chen', true, 2], ['exusiai', true, 2], ['hoshiguma', false, 1]]);
  assert.equal(run.deck.filter((card) => card.refined).length, 2);
  await assert.rejects(begin(me), /还有一局/);
});

test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打', async () => {
  const me = await addPlayer();
  const first = await begin(me, { request_id: 'same' });
  assert.deepEqual(await begin(me, { request_id: 'same' }), first);
  await query('UPDATE players SET state_json = ? WHERE player_id = ?', [JSON.stringify({ balance: 100, instances: [] }), me.player_id]);
  const moved = await store.act(me, { run_id: first.run.run_id, step: 0, action: { type: 'choose_band', id: first.run.bands.find((band) => !band.locked).id } }, NOW);
  assert.equal(moved.run.screen, 'map');
  const state = await store.getState(me, {}, NOW + 5 * DAY);
  assert.deepEqual(state.run, moved.run);
  assert.equal(state.step, 1);
});

test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新', async () => {
  const me = await addPlayer();
  const { run } = await depart(me);
  const act = (step, action) => store.act(me, { run_id: run.run_id, step, action }, NOW);
  await act(0, { type: 'move', node: run.map.options[0] });
  const [one1, one2] = await Promise.all([act(1, { type: 'end_turn' }), act(1, { type: 'end_turn' })]);
  assert.deepEqual(one1, one2);
  assert.equal(one1.run.battle.turn, 2);
  assert.deepEqual(await act(1, { type: 'end_turn' }), one1);
  await assert.rejects(act(1, { type: 'abandon' }), /进度有变化/);
  await assert.rejects(act(0, { type: 'end_turn' }), /进度有变化/);
  await assert.rejects(act(5, { type: 'end_turn' }), /进度有变化/);
  await assert.rejects(store.act(me, { run_id: 'x', step: 2, action: { type: 'end_turn' } }, NOW), /不在了/);
  await assert.rejects(act('2', { type: 'end_turn' }), /参数错误/);
  await assert.rejects(act(2, 'end_turn'), /参数错误/);
  // 不合法的动作不算一步，也不留下改了一半的局面。
  await assert.rejects(act(2, { type: 'play', uid: -1 }), /不在手里/);
  assert.equal((await store.getState(me, {}, NOW)).step, 2);
});

test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给', async () => {
  const me = await addPlayer();
  const first = (await finish(me)).run.result;
  assert.equal(first.outcome, 'win');
  assert.ok(first.settle.coins > 60 && first.settle.coins <= 120);
  assert.equal(first.settle.clear_coins, 150);
  assert.deepEqual([first.settle.depth_unlocked, first.settle.new_depth], [2, true]);
  assert.equal(await balance(me), 100 + first.settle.coins + 150);
  assert.equal(first.settle.balance, await balance(me));

  const second = (await finish(me)).run.result.settle;
  assert.deepEqual([second.clear_coins, second.new_depth, second.daily.used], [0, false, 2]);
  assert.ok(second.coins > 0);
  const third = (await finish(me)).run.result.settle;
  assert.deepEqual([third.coins, third.clear_coins], [0, 0]);
  const deeper = (await finish(me, { depth: 2 })).run.result.settle;
  assert.deepEqual([deeper.coins, deeper.clear_coins, deeper.depth_unlocked], [0, 150, 3]);

  assert.ok((await finish(me, { now: NOW + DAY })).run.result.settle.coins > 0);
  const nextWeek = (await finish(me, { now: NOW + 7 * DAY })).run.result.settle;
  assert.equal(nextWeek.clear_coins, 150);
  assert.deepEqual((await store.getState(me, {}, NOW)).week_cleared, [1, 2]);
});

test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发', async () => {
  const me = await addPlayer();
  const { run } = await begin(me);
  const body = { run_id: run.run_id, step: 0, action: { type: 'abandon' } };
  const done = await store.act(me, body, NOW);
  assert.deepEqual([done.run.result.score, done.run.result.settle.coins, done.run.result.settle.daily.used], [0, 0, 0]);
  assert.deepEqual(await store.act(me, body, NOW), done);
  assert.equal(await balance(me), 100);
  await assert.rejects(store.act(me, { ...body, step: 1 }, NOW), /已经结束/);
  const paid = await finish(me, { win: false });
  assert.ok(paid.run.result.settle.coins > 0);
  const state = await store.getState(me, {}, NOW);
  assert.equal(state.run, null);
  assert.deepEqual(state.last_result, paid.run.result);
});

test('同一台设备换个新存档，也领不了第三次', async () => {
  const [a, b] = [await addPlayer(undefined, 'dev-1'), await addPlayer(undefined, 'dev-1')];
  await finish(a);
  await finish(a);
  const { coins, clear_coins: clear } = (await finish(b)).run.result.settle;
  assert.deepEqual([coins, clear], [0, 0]);
});

test('周榜：按本周最高分排，带自己的名次，换周清空', async () => {
  const week = NOW + 28 * DAY;
  const [a, b, c] = [await addPlayer(), await addPlayer(), await addPlayer()];
  await finish(a, { win: false, battles: 5, now: week });
  await finish(b, { battles: 9, now: week });
  await finish(b, { win: false, battles: 3, now: week });
  const { top, me } = await store.getRank(a, {}, week);
  assert.equal(top.length, 2);
  assert.ok(top[0].score > top[1].score);
  assert.deepEqual([top[1].me, me.rank, me.score], [true, 2, top[1].score]);
  assert.equal((await store.getRank(c, {}, week)).me, null);
  assert.equal((await store.getRank(a, {}, week + 7 * DAY)).top.length, 0);
  assert.ok(!JSON.stringify(top).includes(a.player_id));
});

test('选人：每位干员一条，用拥有的最高阶段；预览带生命、联动和牌；图鉴齐全', async () => {
  const me = await addPlayer(['char_010_chen:1', 'char_010_chen:2', 'char_010_chen:1', 'char_123_fang:1']);
  const { operators } = await store.getRoster(me);
  assert.equal(operators.length, 12);
  const chen = operators.find((item) => item.code === 'chen');
  assert.deepEqual([chen.key, chen.owned, chen.starting.length, chen.aces.length], ['char_010_chen:2', true, 5, 3]);
  for (const item of operators) assert.ok(item.mech.text && item.talent.text && item.paths.length === 3, item.name);
  const preview = await store.getPreview(me, { squad: ['chen', 'char_136_hsguma:1'] });
  assert.equal(preview.cards.length, 10);
  assert.deepEqual(preview.links[0].cards, [{ id: 'link_chen_hoshiguma', name: '近卫局联手' }]);
  assert.ok(preview.links[0].text);
  assert.deepEqual((await store.getPreview(me, { squad: [] })).cards, []);
  const { statuses, relics, depths } = guide();
  assert.equal(depths.length, 8);
  assert.ok([...statuses, ...relics].every((item) => item.name && item.text));
  assert.ok(!/普通|稀有|史诗|传说|究极/.test(JSON.stringify(guide())));
});

test('图录：见过的才给内容，打完一局还在，没见过的只有代号', async () => {
  const me = await addPlayer();
  const count = (list) => list.filter((item) => item.seen).length;
  const empty = await store.getCodex(me, {}, NOW);
  assert.deepEqual([empty.cards, empty.relics, empty.enemies].map(count), [0, 0, 0]);
  assert.ok(empty.enemies.every((item) => !item.name && !item.key) && empty.cards.every((item) => !item.name));

  const { run } = await depart(me);
  await store.act(me, { run_id: run.run_id, step: 0, action: { type: 'move', node: run.map.options[0] } }, NOW);
  const during = await store.getCodex(me, {}, NOW);
  assert.equal(count(during.cards), new Set(run.deck.map((card) => card.id)).size);
  assert.ok(count(during.enemies) >= 1);
  assert.ok(during.cards.filter((item) => item.seen).every((item) => item.text));

  await store.act(me, { run_id: run.run_id, step: 1, action: { type: 'abandon' } }, NOW);
  assert.deepEqual(await store.getCodex(me, {}, NOW), during);
  assert.equal((await store.getState(me, {}, NOW)).progress.stats.seen, undefined);
  await begin(me, { squad: ['w'] });
  assert.ok(count((await store.getCodex(me, {}, NOW)).cards) > count(during.cards));
});

test('入口上的一句话不超过 11 个字', async () => {
  const me = await addPlayer();
  assert.deepEqual(await store.getSummary(me), { line: '选一到三位干员出发', hot: false });
  const { run } = await begin(me);
  assert.deepEqual(await store.getSummary(me), { line: '第 1 层进行中', hot: true });
  await store.act(me, { run_id: run.run_id, step: 0, action: { type: 'abandon' } }, NOW);
  assert.deepEqual(await store.getSummary(me), { line: '深度 1 已解锁', hot: false });
});

test('路由都要登录，登录后能用', async () => {
  const app = Fastify();
  registerExpedition(app);
  const post = (name, payload, headers) => app.inject({ method: 'POST', url: `/api/expedition/${name}`, payload, headers });
  for (const name of ['state', 'guide', 'roster', 'preview', 'start', 'action', 'rank', 'codex']) assert.equal((await post(name, {})).statusCode, 401, name);
  await query('INSERT INTO accounts (email, password_hash) VALUES (?, ?)', ['a@example.com', 'x']);
  const me = await addPlayer();
  await query('UPDATE players SET account_id = 1 WHERE player_id = ?', [me.player_id]);
  const { config } = await import('../app/config.js');
  await query(
    'INSERT INTO sessions (token_hash, player_id, account_id, expires_at, last_seen) VALUES (?, ?, 1, ?, ?)',
    [sha256Hex('token'), me.player_id, 4102444800, NOW]
  );
  const headers = { cookie: `${config.cookieName}=token` };
  for (const name of ['state', 'guide', 'roster', 'rank', 'codex']) assert.equal((await post(name, {}, headers)).statusCode, 200, name);
  const preview = (await post('preview', { squad: SQUAD }, headers)).json();
  assert.equal(preview.hp > 60, true);
  assert.equal(preview.foe_hp, SIZE_HP[SQUAD.length]);
  const { run } = (await post('start', { request_id: 'web', depth: 1, squad: SQUAD }, headers)).json();
  const reply = await post('action', { run_id: run.run_id, step: 0, action: { type: 'choose_band', id: run.bands.find((band) => !band.locked).id } }, headers);
  assert.equal(reply.json().run.screen, 'map');
  await app.close();
});
