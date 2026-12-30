/** 从 1.33.1 升级：fixtures 里是那一版真跑出来的存档，打完一局、另一局打到一半。旧局作废，深度、成绩、累计和领奖次数都留着。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-expedition-upgrade-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');

const store = await import('../app/expedition/store.js');
const { closeDb, query } = await import('../app/db.js');
const old = JSON.parse(fs.readFileSync(new URL('./fixtures/expedition-1.33.1.json', import.meta.url), 'utf8'));

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const NOW = Date.UTC(2027, 0, 6, 4) / 1000;
const me = { player_id: old.progress.player_id, device: '' };

const insert = (table, row) => query(
  `INSERT INTO ${table} (${Object.keys(row).join(', ')}) VALUES (${Object.keys(row).map(() => '?').join(', ')})`,
  Object.values(row)
);

test('1.33.1 的存档：旧局作废并说明，深度、成绩、累计和领奖次数都在，能开新局', async () => {
  const instances = [{ instance_id: 1, key: 'char_010_chen:1' }];
  await insert('players', { player_id: me.player_id, state_json: JSON.stringify({ player: me.player_id, balance: 100, instances }) });
  await insert('expedition_runs', old.runs);
  await insert('expedition_progress', old.progress);
  for (const row of old.rewards) await insert('play_rewards', row);

  const state = await store.getState(me, {}, NOW);
  assert.deepEqual([state.run, state.step, state.outdated], [null, 0, true]);
  const { depth_unlocked: depth, wins, runs, best_score: best, week_score: week } = state.progress;
  assert.deepEqual([depth, wins, runs], [5, 4, 2]);
  assert.deepEqual([best, week], [old.progress.best_score, old.progress.week_score]);
  assert.equal(state.progress.stats.battles, JSON.parse(old.progress.stats_json).battles);
  assert.equal(state.daily.used, 1);

  // 几个入口拿着旧数据都不报错；旧局的动作只会叫人刷新。
  assert.equal((await store.getRank(me, {}, NOW)).me.score, week);
  assert.ok((await store.getSummary(me)).line);
  assert.ok((await store.getCodex(me, {}, NOW)).cards.length);
  await assert.rejects(store.act(me, { run_id: old.runs.run_id, step: old.runs.step, action: { type: 'abandon' } }, NOW), /请刷新/);

  const { run } = await store.startRun(me, { request_id: 'new', depth: 5, squad: ['chen'] }, NOW);
  assert.equal(run.depth, 5);
  const next = await store.getState(me, {}, NOW);
  assert.deepEqual([next.run.run_id, next.outdated], [run.run_id, false]);
});
