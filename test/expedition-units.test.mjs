/**
 * 远征小人的素材：名单里的每一个都有文件、能读出来、动作齐全、体积不超。npm test 运行。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import zlib from 'node:zlib';
import { roster } from '../design/units/roster.mjs';
import { gaps, open as inView } from '../design/units/seen.mjs';
import { inflateHere } from '../public/_v024/minigames/pass/expedition/js/units/inflate.js';
import { decode } from '../public/_v024/minigames/pass/expedition/js/units/model.js';

const MEDIA = new URL('../public/_v024/minigames/pass/media/units/', import.meta.url);
const NEEDS = { op: ['idle', 'attack', 'die', 'enter'], token: ['idle', 'attack', 'die', 'enter'], enemy: ['idle', 'attack', 'die', 'move'] };

function open(id) {
  const file = fs.readFileSync(new URL(`${id}.bin`, MEDIA));
  const length = file.readUInt32LE(0);
  const packed = file.subarray(8, 8 + length);
  return { bytes: file.length, packed, model: decode(new Uint8Array(zlib.inflateRawSync(packed)), [1024, 1024]) };
}

test('名单里每个小人都有素材，动作齐全，单个不超过 420 KB', () => {
  let total = 0;
  for (const { id, name, kind } of roster()) {
    const { bytes, model } = open(id);
    total += bytes;
    assert.ok(bytes <= 420 * 1024, `${name} ${Math.round(bytes / 1024)} KB`);
    for (const move of NEEDS[kind]) assert.ok(model.clips[move], `${name} 缺 ${move}`);
    for (const [move, clip] of Object.entries(model.clips)) {
      assert.ok(clip.seconds <= 15, `${name} ${move} 太长`);
      if (!/^(attack|skill)/.test(move)) continue;
      assert.ok(clip.hits.length, `${name} ${move} 没有命中时刻`);
      assert.ok(clip.hits.every((at) => at > 0 && at <= clip.seconds), `${name} ${move} 命中时刻不在动作里`);
    }
    const [left, bottom, right, top] = model.boxes[0];
    assert.ok(right - left > 80 && top - bottom > 80, `${name} 的外框不对`);
  }
  assert.ok(total < 20 * 1024 * 1024);
});

test('对照表和素材一一对应，没有多余的文件', () => {
  const index = JSON.parse(fs.readFileSync(new URL('index.json', MEDIA), 'utf8'));
  const files = fs.readdirSync(MEDIA).filter((file) => file.endsWith('.bin')).map((file) => file.slice(0, -4));
  assert.deepEqual(files.sort(), Object.keys(index).sort());
  assert.deepEqual(Object.keys(index).sort(), roster().map(({ id }) => id).sort());
});

test('敌人和召唤物都有静态半身图', () => {
  const faces = new Set(fs.readdirSync(new URL('face/', MEDIA)));
  for (const { id, kind } of roster()) {
    if (kind !== 'op') assert.ok(faces.has(`${id}.webp`), `${id} 没有半身图`);
  }
});

test('自带的解压和系统的结果一样', () => {
  const { packed } = open('char_010_chen');
  assert.ok(Buffer.from(inflateHere(new Uint8Array(packed))).equals(zlib.inflateRawSync(packed)));
  const text = Buffer.from('远征 '.repeat(50));
  for (const options of [{ level: 0 }, { strategy: zlib.constants.Z_FIXED }]) {
    assert.ok(Buffer.from(inflateHere(new Uint8Array(zlib.deflateRawSync(text, options)))).equals(text));
  }
});

test('干员打人、放技能时人一直在画面里', () => {
  for (const { id, name, kind } of roster()) {
    if (kind !== 'op') continue;
    const model = inView(id);
    for (const move of Object.keys(model.clips)) {
      if (/^(idle|attack|skill)/.test(move)) assert.deepEqual(gaps(model, move), [], `${name} ${move} 有几帧人不见了`);
    }
  }
});
