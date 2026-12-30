// 一个小人此刻的姿势：按时间取骨骼、换部件、算顶点，写进整场共用的顶点缓冲。
import { cutPart, shapesOf, STRIDE } from './cut.js?v=20261230-87';
import { CHANNELS, FPS } from './model.js?v=20261230-87';

const LAP = Math.PI * 2;

/** 换动作时从旧姿势滑过去的时间，秒。 */
const BLEND = 0.1;

export function createPose(model) {
  const { bones, parents, rest, parts, blends } = model;
  const now = new Float32Array(rest);
  const from = new Float32Array(rest);
  const world = new Float32Array(bones * 6);
  const spots = new Float32Array(parts.reduce((most, part) => Math.max(most, part.points), 4) * 2);
  let blend = 0;
  let clip = null;
  let frame = 0;

  /** 这一帧的骨骼分量。帧间直线插值，转角也是直接插，曲线存的就是连续的角度。 */
  function sample(seconds) {
    frame = Math.max(0, Math.min(clip.frames - 1, seconds * FPS));
    const low = Math.floor(frame);
    const high = Math.min(low + 1, clip.frames - 1);
    const part = frame - low;
    now.set(rest);
    for (const { at, values } of clip.tracks) now[at] = values[low] + (values[high] - values[low]) * part;
    if (blend <= 0) return;
    const keep = blend * blend * (3 - 2 * blend);
    for (let i = 0; i < now.length; i += 1) {
      let gap = from[i] - now[i];
      const kind = i % CHANNELS;
      if (kind === 2 || kind === 5) gap -= Math.round(gap / LAP) * LAP;
      now[i] += gap * keep;
    }
  }

  function climb() {
    for (let b = 0; b < bones; b += 1) {
      const i = b * 6;
      const turn = now[i + 2];
      const lean = turn + now[i + 5];
      const a = Math.cos(turn) * now[i + 3];
      const c = Math.sin(turn) * now[i + 3];
      const bb = -Math.sin(lean) * now[i + 4];
      const d = Math.cos(lean) * now[i + 4];
      const p = parents[b] * 6;
      if (p < 0) {
        world.set([a, bb, c, d, now[i], now[i + 1]], i);
        continue;
      }
      const [pa, pb, pc, pd] = [world[p], world[p + 1], world[p + 2], world[p + 3]];
      world[i] = pa * a + pb * c;
      world[i + 1] = pa * bb + pb * d;
      world[i + 2] = pc * a + pd * c;
      world[i + 3] = pc * bb + pd * d;
      world[i + 4] = pa * now[i] + pb * now[i + 1] + world[p + 4];
      world[i + 5] = pc * now[i] + pd * now[i + 1] + world[p + 5];
    }
  }

  const colorAt = (curve, low, high, part) => (curve ? curve[low] + (curve[high] - curve[low]) * part : 1);

  /** 贴图是预乘的，颜色也预乘；叠加的部件把透明度写成 0，混合方式不用切换。 */
  function packColor(slot, low, high, part) {
    const [r, g, b, a] = clip.colors[slot];
    const alpha = Math.min(1, colorAt(a, low, high, part));
    const byte = (curve) => Math.round(Math.min(1, colorAt(curve, low, high, part)) * alpha * 255);
    const glow = blends[slot] === 1 || blends[slot] === 3;
    return (byte(r) | byte(g) << 8 | byte(b) << 16 | (glow ? 0 : Math.round(alpha * 255)) << 24) >>> 0;
  }

  return {
    /** 切到某个动作；smooth 时从现在的姿势滑过去。 */
    use(next, smooth) {
      if (clip && smooth) {
        from.set(now);
        blend = 1;
      } else blend = 0;
      clip = next;
    },
    pass(seconds) {
      blend = Math.max(0, blend - seconds / BLEND);
    },
    blending: () => blend > 0,

    /** 把顶点和三角形写进 mesh，返回写了多少个下标。place 是 { x, y, sx, sy }。 */
    write(seconds, mesh, place) {
      sample(seconds);
      climb();
      const low = Math.floor(frame);
      const high = Math.min(low + 1, clip.frames - 1);
      const mix = frame - low;
      const begin = mesh.indices;
      let cutter = null;
      for (const slot of clip.order[low]) {
        const shown = clip.shown[slot][low];
        const part = shown && parts[shown - 1];
        if (part?.clip) {
          bend(shown - 1, low, high, mix, place);
          cutter = { end: part.clip - 1, shapes: shapesOf(part, spots) };
        } else if (part) {
          const color = packColor(slot, low, high, mix);
          if (color) {
            bend(shown - 1, low, high, mix, place);
            if (cutter) cutPart(mesh, part, spots, color, cutter.shapes);
            else writePart(mesh, part, color);
          }
        }
        if (cutter?.end === slot) cutter = null;
      }
      return mesh.indices - begin;
    },
  };

  /** 算出一个部件的顶点在画布上的位置，放进 spots。 */
  function bend(index, low, high, mix, place) {
    const part = parts[index];
    const { bone, weight, ends, points } = part;
    let { xy } = part;
    const warps = clip.warps.get(index);
    if (warps) {
      part.bent ??= new Float32Array(xy.length);
      part.bent.set(xy);
      xy = part.bent;
      for (const { at, values } of warps) xy[at] += values[low] + (values[high] - values[low]) * mix;
    }
    let n = 0;
    for (let p = 0; p < points; p += 1) {
      let x = 0;
      let y = 0;
      for (; n < ends[p]; n += 1) {
        const m = bone[n] * 6;
        const vx = xy[n * 2];
        const vy = xy[n * 2 + 1];
        x += (world[m] * vx + world[m + 1] * vy + world[m + 4]) * weight[n];
        y += (world[m + 2] * vx + world[m + 3] * vy + world[m + 5]) * weight[n];
      }
      spots[p * 2] = place.x + x * place.sx;
      spots[p * 2 + 1] = place.y - y * place.sy;
    }
  }

  function writePart(mesh, { uv, triangles, points }, color) {
    const { floats, whole, order } = mesh.reserve(points, triangles.length);
    const base = mesh.vertices;
    for (let p = 0, out = base * STRIDE; p < points; p += 1, out += STRIDE) {
      floats[out] = spots[p * 2];
      floats[out + 1] = spots[p * 2 + 1];
      floats[out + 2] = uv[p * 2];
      floats[out + 3] = uv[p * 2 + 1];
      whole[out + 4] = color;
    }
    for (let i = 0; i < triangles.length; i += 1) order[mesh.indices + i] = base + triangles[i];
    mesh.vertices += points;
    mesh.indices += triangles.length;
  }
}
