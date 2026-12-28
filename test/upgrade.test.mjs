/**
 * 升级旧数据库、定时清理和停服的测试，用临时数据库和真的服务端进程。npm test 运行。
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import Database from 'better-sqlite3';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-upgrade-'));
const file = path.join(dir, 'test.sqlite');
process.env.ARK_DB_PATH = file;
const schema = fs.readFileSync(new URL('../sql/sqlite-schema.sql', import.meta.url), 'utf8');

// 一份升级前的数据库：有关注关系，还没有好友。
const old = new Database(file);
old.exec(schema);
old.exec("DROP TABLE friends; DROP TABLE friend_requests; DELETE FROM schema_migrations WHERE version = '007_farm_friends';");
for (const id of ['RI-A', 'RI-B', 'RI-C', 'RI-D']) old.prepare("INSERT INTO players (player_id, state_json) VALUES (?, '{}')").run(id);
for (const pair of [['RI-B', 'RI-A'], ['RI-A', 'RI-B'], ['RI-C', 'RI-A'], ['RI-A', 'RI-D']]) old.prepare('INSERT INTO follows (follower_id, followee_id) VALUES (?, ?)').run(pair);
old.close();

const { closeDb, query } = await import('../app/db.js');
const { runMaintenance } = await import('../app/maintenance.js');

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

test('互相关注变成好友，单向关注变成待处理的申请，只搬一次', async () => {
  assert.deepEqual(await query('SELECT player_a, player_b FROM friends'), [{ player_a: 'RI-A', player_b: 'RI-B' }]);
  const pending = "SELECT from_id, to_id FROM friend_requests WHERE status = 'pending' ORDER BY from_id";
  assert.deepEqual(await query(pending), [{ from_id: 'RI-A', to_id: 'RI-D' }, { from_id: 'RI-C', to_id: 'RI-A' }]);
  // 之后删掉的好友和申请，重启不会再冒出来。
  await query('DELETE FROM friends');
  await query('DELETE FROM friend_requests');
  const again = new Database(file);
  again.exec(schema);
  again.close();
  assert.equal((await query('SELECT * FROM friends')).length, 0);
  assert.equal((await query('SELECT * FROM friend_requests')).length, 0);
});

test('定时清理只清过期的登录、找回码和去重记录，不碰玩家', async () => {
  const now = Math.floor(Date.now() / 1000);
  await query("INSERT INTO sessions (token_hash, player_id, expires_at, last_seen) VALUES ('old', 'RI-A', ?, 0), ('live', 'RI-A', ?, 0)", [now - 1, now + 60]);
  await query("INSERT INTO idempotency (player_id, request_id, action, request_hash, created_at) VALUES ('RI-A', 'old', 'draw', '', datetime('now', '-8 days')), ('RI-A', 'mid', 'draw', '', datetime('now', '-6 days')), ('RI-A', 'new', 'draw', '', CURRENT_TIMESTAMP)");
  // 一个账号都没有时，游客也不能被清掉。
  assert.equal((await query('SELECT id FROM accounts')).length, 0);
  await runMaintenance(now);
  assert.equal((await query('SELECT player_id FROM players')).length, 4);
  assert.deepEqual((await query('SELECT token_hash FROM sessions')).map((row) => row.token_hash), ['live']);
  assert.deepEqual((await query('SELECT request_id FROM idempotency ORDER BY request_id')).map((row) => row.request_id), ['mid', 'new']);

  await query("INSERT INTO accounts (id, email, password_hash) VALUES (1, 'a@example.com', '')");
  await query("INSERT INTO recovery_codes (account_id, code_hash, expires_at, used_at) VALUES (1, 'used', ?, ?), (1, 'late', ?, NULL), (1, 'good', ?, NULL)", [now + 60, now, now - 1, now + 60]);
  await runMaintenance(now);
  assert.deepEqual((await query('SELECT code_hash FROM recovery_codes')).map((row) => row.code_hash), ['good']);
  assert.equal((await query('SELECT player_id FROM players')).length, 4);
});

// Windows 上发不出能被捕获的 SIGTERM，所以在进程里触发同一个事件。
test('停服时关接口、停行情、关数据库，然后正常退出', async () => {
  const script = `
    await import(${JSON.stringify(new URL('../app/server.js', import.meta.url).href)});
    process.emit('SIGTERM');
  `;
  const child = spawn(process.execPath, ['--input-type=module', '-e', script], {
    env: { ...process.env, ARK_DB_PATH: path.join(dir, 'server.sqlite'), ARK_PORT: '0', ARK_MARKET_ENABLED: 'false', ARK_FX_ENABLED: 'false', ARK_LOG_LEVEL: 'info' },
  });
  let output = '';
  child.stdout.on('data', (text) => { output += text; });
  child.stderr.on('data', (text) => { output += text; });
  const [code] = await once(child, 'exit');
  assert.equal(code, 0, output);
  assert.match(output, /shutting down/);
  assert.doesNotMatch(output, /ReferenceError|Error:/);
  // 正常关库会把 WAL 合并掉，留着就说明没走到那一步。
  assert.equal(fs.existsSync(path.join(dir, 'server.sqlite-wal')), false);
});
