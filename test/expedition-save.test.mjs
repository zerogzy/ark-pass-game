/** 存盘：新开的一局存进数据库再读回来，能接着打；进了房间、装着芯片时断线也一样。防止局面版本号写入和核对对不上。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-expedition-save-'));
process.env.ARK_DB_PATH = path.join(dir, 'test.sqlite');

const store = await import('../app/expedition/store.js');
const { RUN_VERSION } = await import('../app/expedition/engine/run.js');
const { openRoom } = await import('../app/expedition/engine/rooms.js');
const { closeDb, one, query } = await import('../app/db.js');

after(async () => {
  await closeDb();
  fs.rmSync(dir, { recursive: true, force: true });
});

const NOW = Date.UTC(2027, 0, 6, 4) / 1000;
const me = { player_id: 'RI-SAVE0001', device: '' };

async function patchRun(change) {
  const run = JSON.parse((await one('SELECT state_json FROM expedition_runs WHERE player_id = ?', [me.player_id])).state_json);
  change(run);
  await query('UPDATE expedition_runs SET state_json = ? WHERE player_id = ?', [JSON.stringify(run), me.player_id]);
  return run;
}

test('开局 → 存盘 → 读回 → 接着打：每一步读回来的都和刚才返回的一样', async () => {
  await query('INSERT INTO players (player_id, state_json) VALUES (?, ?)', [me.player_id, JSON.stringify({ player: me.player_id, balance: 100, instances: [] })]);
  let { run, step } = await store.startRun(me, { request_id: 'save', depth: 1, squad: ['texas', 'chen'] }, NOW);
  const reload = async () => {
    const state = await store.getState(me, {}, NOW);
    assert.ok(state.run, '存着的一局读不回来');
    assert.deepEqual([state.run, state.step], [JSON.parse(JSON.stringify(run)), step]);
  };
  const act = async (action) => {
    ({ run, step } = await store.act(me, { run_id: run.run_id, step, action }, NOW));
    await reload();
  };
  await reload();
  assert.equal((await patchRun(() => {})).v, RUN_VERSION);
  if (run.screen === 'band') await act({ type: 'choose_band', id: run.bands.find((band) => !band.locked).id });

  // 换成在房间里的样子，断线回来还在同一步。
  await patchRun((save) => {
    save.map.at = save.map.nodes[0].id;
    openRoom(save, 'bench', []);
  });
  await act({ type: 'choose', id: 'take', index: 0 });
  assert.equal(run.chips.length, 1);
  await act({ type: 'install', index: 0, uid: run.deck[0].uid });
  assert.ok(run.deck[0].chip);
  await act({ type: 'leave' });
  await act({ type: 'move', node: run.map.options[0] });
});

test('版本对不上的旧局当作没有，可以直接开新的', async () => {
  await patchRun((save) => {
    save.v = RUN_VERSION - 1;
  });
  assert.equal((await store.getState(me, {}, NOW)).run, null);
  assert.ok((await store.startRun(me, { request_id: 'again', depth: 1, squad: ['w'] }, NOW)).run);
});
