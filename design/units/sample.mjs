// 把一段段动画按 30 帧采样成骨骼的局部变换，外加每帧的附件、颜色、绘制顺序和网格变形。
// 存骨骼不存顶点：同样的画面，骨骼转角一个数就够，顶点要几十个；帧间按转角插值，肢体也不会缩短。
export const FPS = 30;
export const CHANNELS = 6; // x、y、转角、横向缩放、纵向缩放、错切

const TURN = Math.PI * 2;
const nearest = (angle, ref) => angle - Math.round((angle - ref) / TURN) * TURN;

/** 骨骼相对父骨骼的矩阵。父骨骼压扁到没有面积时求不了逆，用骨骼自己的数值。 */
function localMatrix(bone) {
  const { parent } = bone;
  if (!parent) return [bone.a, bone.b, bone.c, bone.d, bone.worldX, bone.worldY];
  const det = parent.a * parent.d - parent.b * parent.c;
  if (Math.abs(det) < 1e-5) {
    const rx = (bone.arotation + bone.ashearX) * Math.PI / 180;
    const ry = (bone.arotation + 90 + bone.ashearY) * Math.PI / 180;
    return [Math.cos(rx) * bone.ascaleX, Math.cos(ry) * bone.ascaleY, Math.sin(rx) * bone.ascaleX, Math.sin(ry) * bone.ascaleY, bone.ax, bone.ay];
  }
  const ia = parent.d / det;
  const ib = -parent.b / det;
  const ic = -parent.c / det;
  const id = parent.a / det;
  const dx = bone.worldX - parent.worldX;
  const dy = bone.worldY - parent.worldY;
  return [
    ia * bone.a + ib * bone.c, ia * bone.b + ib * bone.d, ic * bone.a + id * bone.c, ic * bone.b + id * bone.d,
    ia * dx + ib * dy, ic * dx + id * dy,
  ];
}

/** 拆成六个分量；缩放为零时转角没有意义，沿用上一帧的，免得插值时乱转。 */
function split([a, b, c, d, x, y], last) {
  const sx = Math.hypot(a, c);
  const sign = a * d - b * c < 0 ? -1 : 1;
  const sy = Math.hypot(b, d) * sign;
  const rx = sx > 1e-4 ? nearest(Math.atan2(c, a), last[2]) : last[2];
  const ry = Math.abs(sy) > 1e-4 ? Math.atan2(-b * sign, d * sign) : rx + last[5];
  return [x, y, rx, sx, sy, nearest(ry - rx, last[5])];
}

/** 变形写的是最终的顶点数组，减掉原来的才是偏移。 */
function deformOf(slot, attachment) {
  if (!slot.deform.length || !attachment.vertices) return null;
  if (attachment.bones) return Float32Array.from(slot.deform);
  return Float32Array.from(slot.deform, (value, i) => value - attachment.vertices[i]);
}

export function createSampler(spine, data) {
  const skeleton = new spine.Skeleton(data);
  // 个别敌人没有默认皮肤，部件全挂在唯一一套具名皮肤上。
  const skin = data.defaultSkin || data.skins[0];
  if (skin) skeleton.setSkin(skin);
  const drawable = (attachment) => attachment instanceof spine.RegionAttachment || attachment instanceof spine.MeshAttachment;

  /** 裁剪用的多边形可能是凹的，切成三角形，网页里逐个三角形去裁。endSlot 之后的部件不再受它影响。 */
  function clipOf(slot, attachment) {
    if (!attachment.pieces) {
      const outline = [];
      attachment.computeWorldVertices(slot, 0, attachment.worldVerticesLength, outline, 0, 2);
      attachment.pieces = [...new spine.Triangulator().triangulate(outline)];
    }
    return { attachment, color: [1, 1, 1, 1], deform: deformOf(slot, attachment) };
  }

  function pose(animation, time) {
    skeleton.setToSetupPose();
    animation.apply(skeleton, 0, time, false, [], 1, spine.MixBlend.setup, spine.MixDirection.mixIn);
    skeleton.updateWorldTransform();
  }

  function frame(last) {
    const bones = new Float64Array(skeleton.bones.length * CHANNELS);
    skeleton.bones.forEach((bone, i) => {
      const before = last ? last.bones.subarray(i * CHANNELS, (i + 1) * CHANNELS) : [0, 0, 0, 1, 1, 0];
      bones.set(split(localMatrix(bone), before), i * CHANNELS);
    });
    const slots = skeleton.slots.map((slot) => {
      const attachment = slot.getAttachment();
      if (attachment instanceof spine.ClippingAttachment) return clipOf(slot, attachment);
      if (!attachment || !drawable(attachment) || !attachment.region) return null;
      const tone = attachment.color;
      const color = [slot.color.r * tone.r, slot.color.g * tone.g, slot.color.b * tone.b, slot.color.a * tone.a];
      if (color[3] * skeleton.color.a < 0.004) return null;
      return { attachment, color, deform: deformOf(slot, attachment) };
    });
    return { bones, slots, order: skeleton.drawOrder.map((slot) => slot.data.index) };
  }

  /** 一个动作由几段官方动画接起来：{ name, from, to, speed }，时间单位是秒。 */
  function clip(segments) {
    const frames = [];
    const joints = [];
    let shift = 0;
    const hits = [];
    for (const { name, from = 0, to, speed = 1 } of segments) {
      const animation = data.findAnimation(name);
      const end = Math.min(to ?? animation.duration, animation.duration);
      const count = Math.max(1, Math.round((end - from) / speed * FPS));
      // 接着上一段时不重复第一帧，否则每个接口都要顿一下。
      for (let i = frames.length ? 1 : 0; i <= count; i += 1) {
        pose(animation, from + (end - from) * i / count);
        frames.push(frame(frames.at(-1)));
      }
      for (const line of animation.timelines) {
        for (const event of line.events || []) {
          if (/attack|hit/i.test(event.data.name) && event.time >= from && event.time <= end) hits.push(shift + (event.time - from) / speed);
        }
      }
      shift += (end - from) / speed;
      joints.push(frames.length - 1);
    }
    return { frames, hits, joints };
  }

  return { skeleton, pose, frame, clip };
}
