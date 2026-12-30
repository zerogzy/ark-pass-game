/**
 * 两个新玩法的公共部分：首页摘要、发奖次数和清理、nginx 对新页面的规则。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-play-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');

const { createGuest, deleteGuestAccount, requestDeviceHash } = await import('../app/auth.js');
const { closeDb, query, withTransaction } = await import('../app/db.js');
const { duelRank } = await import('../app/duel/play.js');
const { getRank } = await import('../app/expedition/store.js');
const { runMaintenance } = await import('../app/maintenance.js');
const { weekKey } = await import('../app/market.js');
const { CLAIM_KEEP, LEDGER_KEEP, balanceOf, payReward, rewardUsed } = await import('../app/play/rewards.js');
const { playSummary } = await import('../app/play/routes.js');
const { saveProfile } = await import('../app/profile.js');

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const now = 1_800_000_000;
const enter = async (device) => {
  const req = { headers: { 'x-ri-device': device.repeat(32) }, ip: '127.0.0.1' };
  const { playerId } = await createGuest(req);
  return { player_id: playerId, device: requestDeviceHash(req) };
};
const pay = (session, extra = {}) => withTransaction((conn) => payReward(conn, session, {
  mode: 'duel', period: '2027-01-15', coins: 40, limit: 1, now, ...extra,
}));

test('摘要：没接玩法时给默认的话，不提示奖励', async () => {
  const summary = await playSummary({ player_id: 'RI-1' });
  assert.deepEqual(Object.keys(summary), ['duel', 'expedition']);
  for (const { line, hot } of Object.values(summary)) {
    assert.ok(line.length > 0 && line.length <= 14, line);
    assert.equal(hot, false);
  }
});

test('摘要：把登录信息交给玩法；一个出错不影响另一个', async () => {
  const warned = [];
  const summary = await playSummary({ player_id: 'RI-1' }, {
    sources: {
      duel: async (session) => ({ line: `玩家 ${session.player_id}`, hot: 1, secret: '不该传出去' }),
      expedition: async () => { throw new Error('坏了'); },
    },
    log: { warn: (error) => warned.push(error.message) },
  });
  assert.deepEqual(summary.duel, { line: '玩家 RI-1', hot: true });
  assert.equal(summary.expedition.hot, false);
  assert.ok(summary.expedition.line);
  assert.deepEqual(warned, ['坏了']);
});

test('发奖：同一周期不超过次数，注销后在同一台设备重开也不行', async () => {
  const first = await enter('a');
  const before = await withTransaction((conn) => balanceOf(conn, first.player_id));
  assert.equal(await pay(first), 40);
  assert.equal(await pay(first), 0);
  assert.equal(await withTransaction((conn) => balanceOf(conn, first.player_id)), before + 40);
  assert.equal(await pay(first, { period: '2027-01-16' }), 40);

  await deleteGuestAccount(first);
  const second = await enter('a');
  assert.notEqual(second.player_id, first.player_id);
  assert.equal(await pay(second), 0);
  assert.equal(await pay(await enter('b')), 40);
});

test('清理：45 天前按天按周的次数删掉，只发一次的和近期的留着', async () => {
  await query('DELETE FROM play_rewards');
  const session = { player_id: 'RI-KEEP', device: null };
  const old = now - 45 * 86400 - 1;
  const add = (period, at) => query(
    'INSERT INTO play_rewards (owner, mode, period, count, coins, updated_at) VALUES (?, ?, ?, 1, 10, ?)',
    [`p:${session.player_id}`, 'duel', period, at]
  );
  await add('2026-W01', old);
  await add('once', old);
  await add('2026-W02', old + 1);
  await runMaintenance(now);

  const count = async (period) => (await withTransaction((conn) => rewardUsed(conn, session, 'duel', period))).count;
  assert.equal(await count('2026-W01'), 0);
  assert.equal(await count('once'), 1);
  assert.equal(await count('2026-W02'), 1);
});

test('同一个人在两个榜上，改了昵称两边都立刻是新名字', async () => {
  const me = await enter('e');
  const week = weekKey(now);
  await query('INSERT INTO duel_players (player_id, points, season, season_games) VALUES (?, 1200, ?, 1)', [me.player_id, week]);
  await query('INSERT INTO expedition_progress (player_id, week, week_score, week_depth, week_at) VALUES (?, ?, 90, 1, ?)', [me.player_id, week, now]);
  const boards = async () => [await duelRank(me, {}, now), await getRank(me, {}, now)].map((board) => JSON.stringify(board));
  for (const nickname of ['旧名字', '新名字']) {
    await saveProfile(me, { nickname });
    for (const board of await boards()) {
      assert.ok(board.includes(nickname), board);
      if (nickname === '新名字') assert.ok(!board.includes('旧名字'), board);
    }
  }
});

test('待领的奖励比记账先过期，至少差一周', () => {
  assert.ok(CLAIM_KEEP + 7 * 86400 <= LEDGER_KEEP);
});

test('nginx：新页面不缓存，脚本和样式按版本戳缓存', () => {
  const conf = fs.readFileSync(new URL('../deploy/ark-game.nginx.conf', import.meta.url), 'utf8');
  const rules = [...conf.matchAll(/location ~ (\^\/_v024\S+) \{\s+add_header Cache-Control ([^;]+);/g)]
    .map(([, pattern, cache]) => ({ pattern: new RegExp(pattern), cache }));
  const cacheOf = (file) => rules.find(({ pattern }) => pattern.test(`/_v024/minigames/pass/${file}`))?.cache;

  for (const page of ['showcase.html', 'farm/index.html', 'duel/index.html', 'expedition/index.html']) {
    assert.equal(cacheOf(page), '"no-store"', page);
  }
  for (const file of ['app.js', 'farm/js/app.js', 'play/shell.js', 'play/shell.css', 'duel/js/app.js', 'expedition/css/map.css']) {
    assert.equal(cacheOf(file), '$ark_game_cache', file);
  }
  assert.equal(cacheOf('other/app.js'), undefined);
});

test('首页人物图：每种屏幕倍率的文件都在，首屏三张加起来不超过 200 KB（电脑 3 倍屏 240）', async () => {
  const pass = new URL('../public/_v024/minigames/pass/', import.meta.url);
  const { castPicture } = await import(new URL('play-art.js', pass));
  const { GUIDE_SLIDES } = await import(new URL('guide-content.js', pass));
  const names = ['duel', 'expedition', ...GUIDE_SLIDES.map((slide) => slide.art).filter(Boolean)];
  const total = {};
  for (const name of names) {
    const files = new Set([...castPicture(name).matchAll(/\.\/(media\/[^?"]+)\?/g)].map(([, file]) => file));
    assert.equal(files.size, 6, name);
    for (const file of files) {
      const kind = file.slice(file.indexOf(`${name}-`) + name.length);
      total[kind] = (total[kind] || 0) + fs.statSync(new URL(file, pass)).size;
    }
  }
  for (const [kind, size] of Object.entries(total)) assert.ok(size <= (kind === '-wide-3x.webp' ? 240 : 200) * 1024, `${kind} 共 ${size} 字节`);
});
