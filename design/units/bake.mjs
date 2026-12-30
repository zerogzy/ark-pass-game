// 烘焙小人：官方战斗模型 → 网页能直接播的 media/units/<编号>.bin。分两步，中间由 texture.py 处理贴图。
//   node design/units/bake.mjs regions <缓存目录> <工作目录> <spine-core.js> [编号…]
//   python design/units/texture.py <工作目录> <放大程序>
//   node design/units/bake.mjs pack    <缓存目录> <工作目录> <spine-core.js> [编号…]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { collectParts, encode } from './encode.mjs';
import { handHits, movesOf } from './moves.mjs';
import { roster } from './roster.mjs';
import { createSampler } from './sample.mjs';
import { loadRuntime, readModel } from './spine.mjs';

const [step, cache, work, runtime, ...only] = process.argv.slice(2);
const OUT = new URL('../../public/_v024/minigames/pass/media/units/', import.meta.url);
const spine = loadRuntime(runtime);
fs.mkdirSync(work, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

/** 采样全部动作，并给每块贴图编号。 */
function prepare(unit) {
  const { data } = readModel(spine, path.join(cache, unit.id, 'model'));
  const sampler = createSampler(spine, data);
  const clips = {};
  const hits = {};
  for (const [move, segments] of Object.entries(movesOf(unit, data))) {
    clips[move] = sampler.clip(segments);
    const byHand = handHits(unit.id, move);
    hits[move] = byHand || [...new Set(clips[move].hits.map((at) => Math.round(at * 1000) / 1000))];
    if (/^(attack|skill)/.test(move) && !hits[move].length) hits[move] = [clips[move].frames.length / 60];
  }
  sampler.pose(data.findAnimation(movesOf(unit, data).idle[0].name), 0);
  const regions = [...new Set(collectParts(sampler.skeleton, clips).map((part) => part.region).filter(Boolean))];
  regions.forEach((region, i) => { region.spot = i; });
  return { data, sampler, clips, hits, regions };
}

function writeRegions(unit) {
  const { regions } = prepare(unit);
  const list = regions.map((one) => (one.rotate ? [one.x, one.y, one.height, one.width] : [one.x, one.y, one.width, one.height]));
  const job = { png: path.resolve(cache, unit.id, 'model.png'), regions: list };
  const file = path.join(work, `${unit.id}.regions.json`);
  const text = JSON.stringify(job);
  // 没变就不碰文件，贴图脚本按修改时间判断要不要重做。
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) fs.writeFileSync(file, text);
}

/** 待机第一帧的身形外框：左、下、右、上。血条、点选都靠它，所以只算不透明的主体。 */
function bodyBox(sampler, frame) {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  sampler.skeleton.slots.forEach((slot, i) => {
    const state = frame.slots[i];
    if (!state || state.attachment.pieces || state.color[3] < 0.5) return;
    const { attachment } = state;
    const points = [];
    if (attachment.offset) attachment.computeWorldVertices(slot.bone, points, 0, 2);
    else attachment.computeWorldVertices(slot, 0, attachment.worldVerticesLength, points, 0, 2);
    for (let p = 0; p < points.length; p += 2) {
      box[0] = Math.min(box[0], points[p]);
      box[1] = Math.min(box[1], points[p + 1]);
      box[2] = Math.max(box[2], points[p]);
      box[3] = Math.max(box[3], points[p + 1]);
    }
  });
  return box;
}

function pack(unit) {
  const { data, sampler, clips, hits } = prepare(unit);
  const atlas = JSON.parse(fs.readFileSync(path.join(work, `${unit.id}.atlas.json`), 'utf8'));
  const moves = movesOf(unit, data);
  const boxes = ['idle', 'idle2', 'idle3'].map((name) => {
    const one = clips[name] ? name : 'idle';
    sampler.pose(data.findAnimation(moves[one][0].name), moves[one][0].from);
    return bodyBox(sampler, clips[one].frames[0]);
  });
  // 编码时按待机的姿势算每根骨头能带多远。
  sampler.pose(data.findAnimation(moves.idle[0].name), 0);
  const motion = zlib.deflateRawSync(encode({ skeleton: sampler.skeleton, clips, hits, atlas, boxes }), { level: 9 });
  const image = fs.readFileSync(path.join(work, `${unit.id}.webp`));
  const head = Buffer.alloc(8);
  head.writeUInt32LE(motion.length, 0);
  head.writeUInt32LE(image.length, 4);
  fs.writeFileSync(new URL(`${unit.id}.bin`, OUT), Buffer.concat([head, motion, image]));
  const times = Object.entries(clips).map(([move, { frames }]) => `${move} ${((frames.length - 1) / 30).toFixed(1)}`);
  console.log(`${unit.id} ${unit.name}  动作 ${(motion.length / 1024).toFixed(0)} KB  贴图 ${(image.length / 1024).toFixed(0)} KB  ${times.join('  ')}`);
}

const everyone = roster();
for (const unit of everyone.filter((one) => !only.length || only.includes(one.id))) {
  if (step === 'regions') writeRegions(unit);
  else pack(unit);
}
if (step === 'pack') {
  const index = Object.fromEntries(everyone.map(({ id, ...rest }) => [id, rest]));
  fs.writeFileSync(new URL('index.json', OUT), `${JSON.stringify(index, null, 1)}\n`);
}
