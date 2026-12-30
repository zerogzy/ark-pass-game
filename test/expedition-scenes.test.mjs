/** 残响远征的场景底图、首领大图和物件：每个房间都有，尺寸和大小在限额内，白字压得住。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { ENEMIES } from '../app/expedition/content/enemies.js';
import { EVENTS } from '../app/expedition/content/events.js';
import { fieldOf } from '../public/_v024/minigames/pass/expedition/js/field-art.js';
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

/** 舞台按这些名字取图，契约在各房间的画面表里；少一张房间就缺一块。 */
const PROPS = `chest_closed chest_open chest_burst mimic_body mimic_lid mimic_teeth gavel gavel_block paddle wheel wheel_pointer
  dice_1 dice_2 dice_3 dice_4 dice_5 dice_6 safe_closed safe_open lock_ring_1 lock_ring_2 lock_ring_3 cup cup_ball card_back
  file_pouch file_flap hand_rock hand_paper hand_scissors bottle_thin bottle_middle bottle_thick bottle_shards bomb_case bomb_panel
  furnace_body furnace_fire furnace_mold slug_husk book_open book_page bell_body bell_tongue sickle wheat_up wheat_down
  pot pot_sprout pot_branch claw pen envelope seal seal_broken clock_face clock_hour clock_second tuning_fork poster dagger
  cash bill umbrella sword sheath badge lamp backpack gate_left gate_right dessert
  bounty_bag feed_bowl drawer_door drawer_open shadow_hat shadow_big shadow_fur`.split(/\s+/);

test('房间物件一张不缺，没有多余的，每张不超过 80 KB', () => {
  assert.deepEqual([...PROPS].sort(), inside('props').sort());
  for (const name of PROPS) assert.ok(weight('props', name) <= 80, `${name} 太大`);
});

test('作战背景：每层两张轮换，每位首领一张，不超过 120 KB', () => {
  const bosses = [...ENEMIES.values()].filter((one) => one.kind === 'boss').map((one) => fieldOf({ act: one.act, foes: ['soldier', one.id] }));
  const plain = [1, 2, 3].flatMap((act) => [0, 1].map((floor) => fieldOf({ act, floor })));
  assert.deepEqual([...bosses, ...plain].sort(), inside('fields').sort());
  for (const name of inside('fields')) assert.ok(weight('fields', name) <= 120, `${name} 太大`);
});
