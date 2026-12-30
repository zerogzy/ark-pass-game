/** 房间物件第四批：赏金布包、源石虫的食盆、一格抽屉柜。 */
import * as THREE from 'three';
import { ball, box, dice, group, lathe, metal, paint, place, put, ring, rope, tube, warp, wood } from './kit.js';

const BRASS = metal(0xd9a545, 0.28);
const CORD = paint(0x6b4a2a, 0.95);

/** 粗布包：下半圆鼓，上面用绳扎住，扎口外翻，绳结里夹着一撮红毛。 */
function bountyBag() {
  const cloth = paint(0xa88658, 1, { bumpScale: 4 });
  const wrinkle = (x, y, z) => {
    const turn = Math.atan2(z, x);
    // 越靠近扎口褶子越深
    const deep = 0.02 + 0.13 * Math.exp(-((y - 0.95) ** 2) * 5);
    const fold = 1 + Math.sin(turn * 13 + y) * deep + Math.sin(turn * 5 + y * 3) * 0.025;
    return [x * fold, y, z * fold];
  };
  const body = warp(new THREE.LatheGeometry([[0, -1.1], [0.7, -1.08], [1.15, -0.75], [1.28, -0.2], [1.08, 0.35], [0.6, 0.78], [0.3, 0.98],
    [0.34, 1.1], [0.6, 1.36], [0.74, 1.5], [0.66, 1.48], [0.3, 1.16]].map(([x, y]) => new THREE.Vector2(x, y)), 180), wrinkle);
  const model = group(put(body, cloth));
  for (const [y, tilt] of [[0.94, 4], [1.02, -3]]) model.add(put(ring(0.35, 0.055), CORD, [0, y, 0], [90 + tilt, 0, 0]));
  model.add(put(rope([[0.1, 0.98, 0.36], [0.3, 0.7, 0.62], [0.24, 0.35, 0.95], [0.34, 0.1, 1.1]], 0.045), CORD));
  model.add(put(rope([[0.05, 0.98, 0.36], [-0.05, 0.75, 0.6], [0.02, 0.5, 0.86]], 0.045), CORD), put(ball(0.1), CORD, [0.08, 0.97, 0.38]));
  const roll = dice(89);
  for (let i = 0; i < 110; i += 1) {
    const side = (roll() - 0.5) * 0.7;
    const long = 0.45 + roll() * 0.35;
    const hair = rope([[-0.25, 0.98, 0.34], [-0.42 + side * 0.3, 0.92, 0.6], [-0.55 + side * 0.8, 0.98 - long, 0.86 + roll() * 0.12]], 0.013);
    model.add(put(hair, paint([0xb3262c, 0xd8413c, 0x7e161c][i % 3], 0.7)));
  }
  return { model, from: [0.2, 0.3, 1] };
}

/** 食盆：厚边陶盆，堆着谷粒、肉块和发亮的源石碎。 */
function feedBowl() {
  const clay = paint(0x5b7a8c, 0.35);
  const model = group(
    put(lathe([[0, -0.5], [0.95, -0.5], [1.05, -0.4], [1.3, 0.2], [1.38, 0.24], [1.36, 0.34], [1.24, 0.32], [1.1, 0]]), clay),
    put(ring(1.18, 0.05), paint(0xe9dcc0, 0.4), [0, -0.12, 0], [90, 0, 0]), put(lathe([[0, 0.42], [0.7, 0.32], [1.2, 0.12]]), paint(0x7a5630, 1)),
  );
  const roll = dice(97);
  for (let i = 0; i < 420; i += 1) {
    const turn = roll() * 6.283;
    const far = Math.sqrt(roll()) * 1.12;
    const at = [Math.cos(turn) * far, 0.5 - far * far * 0.24 + roll() * 0.08, Math.sin(turn) * far];
    const grain = warp(ball(0.075, 10, 8), (x, y, z) => [x * 1.5, y * 0.8, z * 0.8]);
    model.add(put(grain, paint([0xd9ab5a, 0xc08a3e, 0xe8c682, 0x9a6a34][i % 4], 0.8), at, [roll() * 180, roll() * 180, 0]));
  }
  for (let i = 0; i < 9; i += 1) {
    const at = [Math.cos(i * 2.4) * (0.2 + i * 0.07), 0.55, Math.sin(i * 2.4) * (0.2 + i * 0.07)];
    if (i % 3) model.add(put(box(0.34, 0.2, 0.26, 0.07), paint(0x8e3b2c, 0.45), at, [roll() * 60, roll() * 180, roll() * 60]));
    else {
      const stone = new THREE.MeshStandardMaterial({ color: 0xa8641c, roughness: 0.15, emissive: 0xff8a1e, emissiveIntensity: 0.35 });
      model.add(put(new THREE.OctahedronGeometry(0.19), stone, at, [roll() * 90, roll() * 90, 0]));
    }
  }
  return { model, from: [0.2, 0.6, 1] };
}

const CELL = { from: [0.28, 0.32, 1], frame: { center: [0, 0, 0.45], radius: 2.05 } };
const OAK = wood(0x9a6238);

/** 抽屉的面板，关着和拉出来用同一块。 */
function panel() {
  const face = group(put(box(2.36, 1.36, 0.14, 0.05), OAK), put(box(1.9, 0.92, 0.06, 0.03), wood(0x7c4a28), [0, 0, 0.07]));
  face.add(put(box(0.66, 0.3, 0.04, 0.03), BRASS, [0, 0.16, 0.12]), put(box(0.54, 0.19, 0.03, 0.02), paint(0xefe4c8, 0.8), [0, 0.16, 0.14]));
  face.add(put(rope([[-0.22, -0.14, 0.12], [-0.2, -0.26, 0.24], [0.2, -0.26, 0.24], [0.22, -0.14, 0.12]], 0.035), BRASS));
  return face;
}

/** 柜格的框：四条边，三格并排时边框正好相接。 */
function drawerDoor() {
  const dark = wood(0x5e3820);
  const model = group(
    put(box(2.8, 0.2, 0.5, 0.03), dark, [0, 0.82, 0]), put(box(2.8, 0.2, 0.5, 0.03), dark, [0, -0.82, 0]),
    put(box(0.2, 1.84, 0.5, 0.03), dark, [1.3, 0, 0]), put(box(0.2, 1.84, 0.5, 0.03), dark, [-1.3, 0, 0]),
    put(box(2.5, 1.5, 0.05, 0.01), paint(0x140c07, 1), [0, 0, -0.2]), place(panel(), [0, 0, 0.18]),
  );
  return { model, ...CELL };
}

function drawerOpen() {
  const side = wood(0xb98a5c);
  const tray = group(
    place(panel(), [0, 0, 1.7]), put(box(0.09, 1.0, 1.5, 0.02), side, [-1.06, -0.1, 0.92]), put(box(0.09, 1.0, 1.5, 0.02), side, [1.06, -0.1, 0.92]),
    put(box(2.1, 0.08, 1.5, 0.02), side, [0, -0.56, 0.92]), put(box(2.36, 1.36, 0.03, 0.01), paint(0x0c0704, 1), [0, 0, 0.2]),
  );
  return { model: tray, ...CELL };
}

export const ROOMS_C = {
  bounty_bag: bountyBag,
  feed_bowl: feedBowl,
  drawer_door: drawerDoor,
  drawer_open: drawerOpen,
};
