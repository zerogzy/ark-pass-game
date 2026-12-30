// 把采样结果编成网页用的二进制：骨架、网格、每个动作的关键点。读法在 expedition/js/units/model.js，两边要一起改。
import { Bytes, join, thin } from './bytes.mjs';
import { CHANNELS } from './sample.mjs';

export const VERSION = 3;
// 动作编号，顺序写进文件，只能往后加。
export const MOVES = [
  'idle', 'attack', 'skill1', 'skill2', 'skill3', 'die', 'move', 'enter', 'idle2', 'attack2', 'move2', 'turn',
  'die2', 'enter2', 'idle3', 'attack3', 'die3', 'turn3',
];
export const GRAIN = { xy: 16, turn: 2048, weight: 255, uv: 8, color: 255 };
// 允许的误差，单位是骨架自己的长度；1 个单位约合 3 倍屏上的 1.3 个像素。
const SLACK = 0.4;
const COLOR_SLACK = 0.012;
const [STATIC, GAPS, TURNS, PLACES, WARPS] = [0, 1, 2, 3, 4];

/** 附件统一成网格：矩形也当四个顶点的网格。influences 是每个顶点的 [骨骼, x, y, 权重]。 */
function meshOf(slot, attachment) {
  if (attachment.offset) {
    const points = [0, 1, 2, 3].map((i) => [[slot.boneData.index, attachment.offset[i * 2], attachment.offset[i * 2 + 1], 1]]);
    return { points, uvs: [...attachment.uvs], triangles: [0, 1, 2, 2, 3, 0] };
  }
  const { vertices, bones, uvs = [], pieces } = attachment;
  const triangles = pieces || attachment.triangles;
  const points = [];
  if (!bones) {
    for (let i = 0; i < vertices.length; i += 2) points.push([[slot.boneData.index, vertices[i], vertices[i + 1], 1]]);
  } else {
    let v = 0;
    for (let i = 0; i < bones.length;) {
      const list = [];
      for (let n = bones[i++]; n > 0; n -= 1, v += 3) list.push([bones[i++], vertices[v], vertices[v + 1], vertices[v + 2]]);
      points.push(list);
    }
  }
  return { points, uvs: [...uvs], triangles: [...triangles] };
}

/** 找出动作里真正露过脸的附件。 */
export function collectParts(skeleton, clips) {
  const parts = new Map();
  for (const { frames } of Object.values(clips)) {
    for (const { slots } of frames) {
      slots.forEach((state, slot) => {
        if (!state) return;
        const key = `${slot}|${state.attachment.name}`;
        if (!parts.has(key)) {
          parts.set(key, { slot, attachment: state.attachment, region: state.attachment.region, mesh: meshOf(skeleton.data.slots[slot], state.attachment) });
        }
        state.part = parts.get(key);
      });
    }
  }
  return [...parts.values()].sort((a, b) => a.slot - b.slot);
}

/** 骨骼最远能带动多远的顶点：离得越远，转角越要准。 */
function reaches(skeleton, parts) {
  const reach = new Float64Array(skeleton.bones.length).fill(20);
  for (const { mesh } of parts) {
    for (const [first, ...rest] of mesh.points) {
      for (const [index, x, y] of [first, ...rest]) {
        let bone = skeleton.bones[index];
        const wx = bone.a * x + bone.b * y + bone.worldX;
        const wy = bone.c * x + bone.d * y + bone.worldY;
        for (; bone; bone = bone.parent) {
          const far = Math.hypot(wx - bone.worldX, wy - bone.worldY);
          if (far > reach[bone.data.index]) reach[bone.data.index] = Math.min(far, 400);
        }
      }
    }
  }
  return reach;
}

/** 只留用得着的骨骼：带着顶点的，和它们的祖先。 */
function usedBones(skeleton, parts) {
  const used = new Set();
  for (const { mesh } of parts) {
    for (const [index] of mesh.points.flat()) {
      for (let bone = skeleton.bones[index]; bone && !used.has(bone.data.index); bone = bone.parent) used.add(bone.data.index);
    }
  }
  return [...used].sort((a, b) => a - b);
}

export function encode({ skeleton, clips, hits, atlas, boxes }) {
  const parts = collectParts(skeleton, clips);
  const bones = usedBones(skeleton, parts);
  const ends = parts.map((part) => part.attachment.endSlot?.index).filter((slot) => slot !== undefined);
  const slots = [...new Set([...parts.map((part) => part.slot), ...ends])].sort((a, b) => a - b);
  const reach = reaches(skeleton, parts);
  const out = Array.from({ length: 5 }, () => new Bytes());
  const base = out[STATIC];
  const first = clips.idle.frames[0];

  base.u(VERSION);
  // 平常、第二、第三种架势各一个外框。
  boxes.flat().forEach((value) => base.s(value));
  base.u(bones.length);
  for (const index of bones) base.u(skeleton.bones[index].parent ? bones.indexOf(skeleton.bones[index].parent.data.index) + 1 : 0);
  const grains = [GRAIN.xy, GRAIN.xy, GRAIN.turn, GRAIN.turn, GRAIN.turn, GRAIN.turn];
  const rest = bones.flatMap((index) => grains.map((grain, c) => Math.round(first.bones[index * CHANNELS + c] * grain)));
  rest.forEach((value) => base.s(value));

  base.u(slots.length);
  for (const slot of slots) base.u(skeleton.data.slots[slot].blendMode);
  base.u(parts.length);
  for (const part of parts) writePart(base, part, slots, bones, atlas);

  const names = MOVES.filter((name) => clips[name]);
  base.u(names.length);
  for (const name of names) {
    const { frames } = clips[name];
    base.u(MOVES.indexOf(name));
    base.u(frames.length);
    base.u(hits[name]?.length || 0);
    for (const hit of hits[name] || []) base.u(hit * 1000);
    writeBones(out, frames, bones, grains, rest, reach);
    writeSlots(out, frames, slots, parts);
    writeOrder(out, frames, slots);
    writeWarps(out, frames, parts);
  }
  return join(out);
}

function writePart(base, { slot, region, mesh, attachment }, slots, bones, atlas) {
  base.u(slots.indexOf(slot));
  // 0 是普通部件；否则是裁剪框，数字减一是它管到哪个槽位，没写的管到最后。
  const { pieces, endSlot } = attachment;
  base.u(pieces ? (endSlot ? slots.indexOf(endSlot.index) + 1 : slots.length + 1) : 0);
  base.u(mesh.points.length);
  const rigid = mesh.points.every((list) => list.length === 1 && list[0][0] === mesh.points[0][0][0]);
  base.u(rigid ? bones.indexOf(mesh.points[0][0][0]) + 1 : 0);
  for (const list of mesh.points) {
    if (!rigid) base.u(list.length);
    for (const [bone, x, y, weight] of list) {
      if (!rigid) {
        base.u(bones.indexOf(bone));
        base.u(weight * GRAIN.weight);
      }
      base.s(x * GRAIN.xy);
      base.s(y * GRAIN.xy);
    }
  }
  // 贴图重新排过：旧图上的像素位置减掉旧框、乘放大倍数，再加新框。裁剪框没有贴图。
  const spot = region && atlas.spots[region.spot];
  let last = [0, 0];
  for (let i = 0; region && i < mesh.uvs.length; i += 2) {
    const u = (mesh.uvs[i] * atlas.from[0] - spot.x) * spot.k + spot.left;
    const v = (mesh.uvs[i + 1] * atlas.from[1] - spot.y) * spot.k + spot.top;
    const now = [Math.round(u * GRAIN.uv), Math.round(v * GRAIN.uv)];
    base.s(now[0] - last[0]);
    base.s(now[1] - last[1]);
    last = now;
  }
  base.u(mesh.triangles.length / 3);
  let before = 0;
  for (const index of mesh.triangles) {
    base.s(index - before);
    before = index;
  }
}

/** 一条曲线：关键点个数，各点隔几帧，各点的变化量。从 start 开始算。 */
function writeCurve(out, stream, values, slack, start) {
  const keys = thin(values, slack);
  out[GAPS].u(keys.length);
  let last = start;
  keys.forEach(([at, value], i) => {
    if (i) out[GAPS].u(at - keys[i - 1][0]);
    out[stream].s(value - last);
    last = value;
  });
}

function writeBones(out, frames, bones, grains, rest, reach) {
  bones.forEach((index, b) => {
    let mask = 0;
    const curves = [];
    for (let c = 0; c < CHANNELS; c += 1) {
      const slack = c < 2 ? SLACK * GRAIN.xy : SLACK / reach[index] * GRAIN.turn;
      const start = rest[b * CHANNELS + c];
      const values = frames.map((frame) => Math.round(frame.bones[index * CHANNELS + c] * grains[c]));
      // 不同动作各自从头算转角，差整圈的要并到一起，衔接时才不会转一大圈。
      if (c === 2 || c === 5) {
        const turn = Math.PI * 2 * GRAIN.turn;
        const lap = Math.round((values[0] - start) / turn) * turn;
        values.forEach((value, i) => { values[i] = Math.round(value - lap); });
      }
      if (values.every((value) => Math.abs(value - start) <= slack * 0.5)) continue;
      mask |= 1 << c;
      curves.push([c < 2 ? PLACES : TURNS, values, slack, start]);
    }
    out[STATIC].u(mask);
    for (const [stream, values, slack, start] of curves) writeCurve(out, stream, values, slack, start);
  });
}

/** 附件是一帧换一帧，不能插值，只记变化的时刻；颜色照曲线走，看不见的时候沿用前一个颜色。 */
function writeSlots(out, frames, slots, parts) {
  for (const slot of slots) {
    const shown = frames.map((frame) => (frame.slots[slot] ? parts.indexOf(frame.slots[slot].part) + 1 : 0));
    const changes = shown.flatMap((part, i) => (i && part === shown[i - 1] ? [] : [[i, part]]));
    out[STATIC].u(changes.length);
    changes.forEach(([at, part], i) => {
      if (i) out[GAPS].u(at - changes[i - 1][0]);
      out[STATIC].u(part);
    });
    let mask = 0;
    const curves = [];
    let last = frames.find((frame) => frame.slots[slot])?.slots[slot].color || [1, 1, 1, 1];
    const colors = frames.map((frame) => {
      last = frame.slots[slot]?.color || last;
      return last;
    });
    for (let c = 0; c < 4; c += 1) {
      const values = colors.map((color) => Math.round(color[c] * GRAIN.color));
      if (values.every((value) => value === GRAIN.color)) continue;
      mask |= 1 << c;
      curves.push(values);
    }
    out[STATIC].u(mask);
    for (const values of curves) writeCurve(out, PLACES, values, COLOR_SLACK * GRAIN.color, GRAIN.color);
  }
}

function writeOrder(out, frames, slots) {
  const orders = frames.map((frame) => frame.order.filter((slot) => slots.includes(slot)).map((slot) => slots.indexOf(slot)));
  const changes = orders.flatMap((order, i) => (i && order.join() === orders[i - 1].join() ? [] : [[i, order]]));
  out[STATIC].u(changes.length);
  changes.forEach(([at, order], i) => {
    if (i) out[GAPS].u(at - changes[i - 1][0]);
    // 大多数槽位就在原位，记和上一个的差，压完几乎不占地方。
    let last = -1;
    for (const slot of order) {
      out[STATIC].s(slot - last - 1);
      last = slot;
    }
  });
}

/** 网格变形：每个有动静的坐标一条曲线，没动静的用空档跳过。 */
function writeWarps(out, frames, parts) {
  const warped = parts.filter((part) => frames.some((frame) => frame.slots[part.slot]?.part === part && frame.slots[part.slot].deform));
  const lists = [];
  for (const part of warped) {
    const size = part.mesh.points.reduce((sum, list) => sum + list.length * 2, 0);
    const curves = [];
    for (let i = 0; i < size; i += 1) {
      let last = 0;
      const values = frames.map((frame) => {
        const state = frame.slots[part.slot];
        if (state?.part === part) last = Math.round((state.deform?.[i] || 0) * GRAIN.xy);
        return last;
      });
      if (values.some((value) => Math.abs(value) > SLACK * GRAIN.xy)) curves.push([i, values]);
    }
    if (curves.length) lists.push([parts.indexOf(part), curves]);
  }
  out[STATIC].u(lists.length);
  for (const [part, curves] of lists) {
    out[STATIC].u(part);
    out[STATIC].u(curves.length);
    let last = -1;
    for (const [i, values] of curves) {
      out[STATIC].u(i - last - 1);
      last = i;
      writeCurve(out, WARPS, values, SLACK * GRAIN.xy, 0);
    }
  }
}
