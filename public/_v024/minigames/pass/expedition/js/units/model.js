// 小人的素材文件：读二进制，还原骨架、网格和每个动作的曲线。写法在 design/units/encode.mjs，两边要一起改。
import { inflate } from './inflate.js?v=20261230-89';

export const FPS = 30;
export const CHANNELS = 6; // x、y、转角、横向缩放、纵向缩放、错切
const VERSION = 3;
const MOVES = [
  'idle', 'attack', 'skill1', 'skill2', 'skill3', 'die', 'move', 'enter', 'idle2', 'attack2', 'move2', 'turn',
  'die2', 'enter2', 'idle3', 'attack3', 'die3', 'turn3',
];
const [STATIC, GAPS, TURNS, PLACES, WARPS] = [0, 1, 2, 3, 4];
const XY = 16;
const TURN = 2048;

/** 五条变长整数流，各读各的位置。 */
function openStreams(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let from = 20;
  return [0, 1, 2, 3, 4].map((i) => {
    let at = from;
    from += view.getUint32(i * 4, true);
    const u = () => {
      let value = 0;
      let step = 1;
      for (;;) {
        const byte = bytes[at++];
        value += (byte & 127) * step;
        if (byte < 128) return value;
        step *= 128;
      }
    };
    const s = () => {
      const value = u();
      return value & 1 ? -(value + 1) / 2 : value / 2;
    };
    return { u, s };
  });
}

/** 关键点铺成每帧一个数，播的时候直接取，不用找。 */
function readCurve(streams, stream, frames, start, grain) {
  const out = new Float32Array(frames);
  const count = streams[GAPS].u();
  let value = start + streams[stream].s();
  let at = 0;
  out[0] = value / grain;
  for (let k = 1; k < count; k += 1) {
    const gap = streams[GAPS].u();
    const next = value + streams[stream].s();
    for (let i = 1; i <= gap; i += 1) out[at + i] = (value + (next - value) * i / gap) / grain;
    at += gap;
    value = next;
  }
  return out;
}

/** 顶点按影响它的骨骼摊平：bone、xy、weight 一一对应，ends 是每个顶点到哪儿为止。 */
function readPart(base, size) {
  const slot = base.u();
  const clip = base.u();
  const points = base.u();
  const rigid = base.u();
  const bone = [];
  const xy = [];
  const weight = [];
  const ends = [];
  for (let p = 0; p < points; p += 1) {
    const count = rigid ? 1 : base.u();
    let total = 0;
    for (let n = 0; n < count; n += 1) {
      bone.push(rigid ? rigid - 1 : base.u());
      weight.push(rigid ? 1 : base.u());
      total += weight.at(-1);
      xy.push(base.s() / XY, base.s() / XY);
    }
    for (let n = weight.length - count; n < weight.length; n += 1) weight[n] /= total;
    ends.push(bone.length);
  }
  const uv = new Float32Array(points * 2);
  let u = 0;
  let v = 0;
  for (let p = 0; p < points && !clip; p += 1) {
    uv[p * 2] = u += base.s();
    uv[p * 2 + 1] = v += base.s();
  }
  for (let i = 0; i < uv.length; i += 1) uv[i] /= 8 * size[i % 2];
  const triangles = new Uint16Array(base.u() * 3);
  let index = 0;
  for (let i = 0; i < triangles.length; i += 1) triangles[i] = index += base.s();
  return {
    slot, clip, points, uv, triangles,
    bone: Uint16Array.from(bone), xy: Float32Array.from(xy), weight: Float32Array.from(weight), ends: Uint16Array.from(ends),
  };
}

/** 只记了变化的那几帧，铺成每帧一个。 */
function spread(streams, frames, count, read) {
  const out = new Array(frames);
  let at = 0;
  for (let i = 0; i < count; i += 1) {
    if (i) at += streams[GAPS].u();
    out[at] = read();
  }
  for (let i = 1; i < frames; i += 1) out[i] ??= out[i - 1];
  return out;
}

function readClip(streams, { rest, bones, slots }) {
  const base = streams[STATIC];
  const frames = base.u();
  const hits = Array.from({ length: base.u() }, () => base.u() / 1000);
  const tracks = [];
  for (let b = 0; b < bones; b += 1) {
    const mask = base.u();
    for (let c = 0; c < CHANNELS; c += 1) {
      if (!(mask >> c & 1)) continue;
      const place = c < 2;
      const at = b * CHANNELS + c;
      const grain = place ? XY : TURN;
      tracks.push({ at, turn: c === 2, values: readCurve(streams, place ? PLACES : TURNS, frames, rest[at] * grain, grain) });
    }
  }
  const shown = [];
  const colors = [];
  for (let s = 0; s < slots; s += 1) {
    shown.push(Uint16Array.from(spread(streams, frames, base.u(), base.u)));
    const mask = base.u();
    colors.push([0, 1, 2, 3].map((c) => (mask >> c & 1 ? readCurve(streams, PLACES, frames, 255, 255) : null)));
  }
  const order = spread(streams, frames, base.u(), () => {
    let last = -1;
    return Uint16Array.from({ length: slots }, () => {
      last += base.s() + 1;
      return last;
    });
  });
  const warps = new Map();
  for (let n = base.u(); n > 0; n -= 1) {
    const part = base.u();
    let at = -1;
    warps.set(part, Array.from({ length: base.u() }, () => {
      at += base.u() + 1;
      return { at, values: readCurve(streams, WARPS, frames, 0, XY) };
    }));
  }
  return { frames, seconds: (frames - 1) / FPS, hits, tracks, shown, colors, order, warps };
}

export function decode(bytes, size) {
  const streams = openStreams(bytes);
  const base = streams[STATIC];
  if (base.u() !== VERSION) throw new Error('小人素材的版本对不上');
  // 平常、第二、第三种架势各一个外框：左、下、右、上。
  const boxes = [1, 2, 3].map(() => [base.s(), base.s(), base.s(), base.s()]);
  const bones = base.u();
  const parents = Int16Array.from({ length: bones }, () => base.u() - 1);
  const rest = Float32Array.from({ length: bones * CHANNELS }, (_, i) => base.s() / (i % CHANNELS < 2 ? XY : TURN));
  const slots = base.u();
  const blends = Uint8Array.from({ length: slots }, base.u);
  const parts = Array.from({ length: base.u() }, () => readPart(base, size));
  const clips = {};
  for (let n = base.u(); n > 0; n -= 1) {
    const move = MOVES[base.u()];
    clips[move] = readClip(streams, { rest, bones, slots });
  }
  return { boxes, bones, parents, rest, slots, blends, parts, clips };
}

/** WebP 的宽高写在文件头里，不用等解码。有透明度的是 VP8X，格式固定。 */
function webpSize(bytes) {
  const three = (at) => (bytes[at] | bytes[at + 1] << 8 | bytes[at + 2] << 16) + 1;
  return [three(24), three(27)];
}

/** 下载并还原一个小人。picture 留着原始文件，显存丢了还能重新解码。 */
export async function loadModel(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`小人素材 ${response.status}`);
  const file = new Uint8Array(await response.arrayBuffer());
  const length = new DataView(file.buffer).getUint32(0, true);
  const image = file.subarray(8 + length);
  const motion = await inflate(file.subarray(8, 8 + length));
  return { ...decode(motion, webpSize(image)), picture: new Blob([image], { type: 'image/webp' }) };
}
