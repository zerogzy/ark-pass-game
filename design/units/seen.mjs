/**
 * 逐帧查小人是不是还在画面里：把露在外面的三角形按不透明度加起来，和待机第一帧比。
 * 官方有些招式会让人整个消失（原作里靠特效撑场面），我们没有那些特效，消失就只剩一块空地。
 * node design/units/seen.mjs [编号 …]，不写编号就查全部干员和召唤物。
 */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import zlib from 'node:zlib';
import { decode } from '../../public/_v024/minigames/pass/expedition/js/units/model.js';
import { createPose } from '../../public/_v024/minigames/pass/expedition/js/units/pose.js';
import { roster } from './roster.mjs';

const MEDIA = new URL('../../public/_v024/minigames/pass/media/units/', import.meta.url);
const STEP = 1 / 30;
/** 可见面积不到待机的这个比例，就算人不见了。 */
export const GONE = 0.45;

export function open(id) {
  const file = fs.readFileSync(new URL(`${id}.bin`, MEDIA));
  return decode(new Uint8Array(zlib.inflateRawSync(file.subarray(8, 8 + file.readUInt32LE(0)))), [1024, 1024]);
}

/** 只记面积的网格，接口和 paint.js 里的一样。 */
function sheet() {
  const mesh = { vertices: 0, indices: 0, buffer: new ArrayBuffer(1 << 21), order: new Uint32Array(1 << 18) };
  mesh.floats = new Float32Array(mesh.buffer);
  mesh.whole = new Uint32Array(mesh.buffer);
  mesh.reserve = () => mesh;
  return mesh;
}

function areaOf(mesh, stride) {
  const { floats, whole, order } = mesh;
  let sum = 0;
  for (let i = 0; i < mesh.indices; i += 3) {
    const [a, b, c] = [order[i] * stride, order[i + 1] * stride, order[i + 2] * stride];
    const wide = (floats[b] - floats[a]) * (floats[c + 1] - floats[a + 1]);
    const high = (floats[c] - floats[a]) * (floats[b + 1] - floats[a + 1]);
    sum += Math.abs(wide - high) / 2 * (whole[a + 4] >>> 24) / 255;
  }
  return sum;
}

/** 返回每一帧相对待机的可见面积。 */
export function seen(model, move) {
  const pose = createPose(model);
  const mesh = sheet();
  const at = (clip, seconds) => {
    mesh.vertices = 0;
    mesh.indices = 0;
    pose.use(clip);
    pose.write(seconds, mesh, { x: 0, y: 0, sx: 1, sy: 1 });
    return areaOf(mesh, 5);
  };
  const full = at(model.clips.idle, 0);
  const clip = model.clips[move];
  const frames = Math.floor(clip.seconds / STEP);
  return Array.from({ length: frames + 1 }, (_, i) => at(clip, i * STEP) / full);
}

/** 从哪一秒到哪一秒看不见人。只查会站着打的动作，倒下和入场本来就会淡掉。 */
export function gaps(model, move) {
  const list = [];
  seen(model, move).forEach((share, i) => {
    if (share >= GONE) return;
    const last = list.at(-1);
    if (last && i * STEP - last.to < STEP * 1.5) last.to = i * STEP;
    else list.push({ from: i * STEP, to: i * STEP, share });
  });
  return list;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const only = process.argv.slice(2);
  for (const { id, name, kind } of roster()) {
    if (only.length ? !only.includes(id) : kind === 'enemy') continue;
    const model = open(id);
    for (const move of Object.keys(model.clips)) {
      const share = seen(model, move);
      const holes = gaps(model, move).map(({ from, to }) => `${from.toFixed(2)}–${to.toFixed(2)}`);
      if (only.length || holes.length) {
        console.log(`${name} ${id} ${move} ${model.clips[move].seconds.toFixed(2)} 秒，最低 ${Math.min(...share).toFixed(2)}，空的：${holes.join(' ') || '无'}`);
      }
    }
  }
}
