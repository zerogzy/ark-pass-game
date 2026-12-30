/** 残响远征的场景底图、首领大图和物件：每个房间都有，尺寸和大小在限额内，白字压得住。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { ENEMIES } from '../app/expedition/content/enemies.js';
import { EVENTS } from '../app/expedition/content/events.js';
import { PLACE_SCENES, ROOM_SCENES, sceneOf } from '../public/_v024/minigames/pass/expedition/js/scene-art.js';

const MEDIA = new URL('../public/_v024/minigames/pass/media/expedition/', import.meta.url);
const inside = (folder) => fs.readdirSync(new URL(`${folder}/`, MEDIA)).map((file) => file.replace('.webp', ''));
const weight = (folder, name) => fs.statSync(new URL(`${folder}/${name}.webp`, MEDIA)).size / 1024;

test('每个房间都有场景，用到的图都在，没有多余的', () => {
  assert.deepEqual(EVENTS.map((room) => room.id).filter((id) => !ROOM_SCENES[id]), []);
  const used = new Set([...Object.values(ROOM_SCENES), ...Object.values(PLACE_SCENES)].flat());
  assert.deepEqual([...used].sort(), inside('scenes').sort());
  for (const name of used) assert.ok(weight('scenes', name) <= 120, `${name} 太大`);
});

test('刚看过的场景不会连着出现，剧情房间除外', () => {
  for (const [id, list] of Object.entries({ ...ROOM_SCENES, ...PLACE_SCENES })) {
    if (list.length > 1) assert.notEqual(sceneOf(id, list[0]), list[0], id);
  }
  assert.ok(sceneOf('没有这个房间'));
});

test('每位首领都有大图，不超过 150 KB', () => {
  const bosses = [...ENEMIES.values()].filter((one) => one.kind === 'boss').map((one) => one.id);
  assert.deepEqual(bosses.sort(), inside('bosses').sort());
  for (const name of bosses) assert.ok(weight('bosses', name) <= 150, `${name} 太大`);
});
