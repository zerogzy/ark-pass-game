/** 房间物件第二批：档案袋、咬人的箱子、猜拳的手、玻璃瓶、炸弹、双生炉、蜕壳。 */
import * as THREE from 'three';
import { bitingChest } from './furniture.js';
import { ball, box, cut, dice, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp } from './kit.js';

const IRON = metal(0x8d97a5, 0.35);
const DARK = metal(0x2c333f, 0.5);
const BRASS = metal(0xd9a545, 0.28);
const FRONT = [0, 0, 1];

const KRAFT = sheet(900, 1200, (pen) => {
  pen.fillStyle = '#c39a62';
  pen.fillRect(0, 0, 900, 1200);
  const roll = dice(61);
  for (let i = 0; i < 2600; i += 1) {
    pen.fillStyle = `rgba(${90 + roll() * 60},${60 + roll() * 40},30,.16)`;
    pen.fillRect(roll() * 900, roll() * 1200, 2 + roll() * 16, 1 + roll() * 2);
  }
  pen.strokeStyle = '#6d4420';
  pen.lineWidth = 6;
  pen.strokeRect(190, 560, 520, 330);
  for (let i = 1; i < 5; i += 1) {
    pen.beginPath();
    pen.moveTo(220, 560 + i * 66);
    pen.lineTo(680, 560 + i * 66);
    pen.stroke();
  }
  pen.fillStyle = '#8d2420';
  pen.font = 'bold 120px "Microsoft YaHei"';
  pen.textAlign = 'center';
  pen.fillText('档案', 450, 1050);
});

const FILE = { center: [0, 0.15, 0], radius: 1.75 };

/** 袋身和封口分开出图，镜头一样，叠上就合拢，封口绕上边翻开。 */
function pouch() {
  const edge = paint(0xa07a48, 0.9);
  const model = group(
    put(box(2, 2.7, 0.08, 0.02), [edge, edge, edge, edge, printed(KRAFT, 0.9), edge], [0, -0.05, 0]),
    put(box(1.84, 0.4, 0.03, 0.01), paint(0xf4f0e4, 0.8), [0.02, 1.3, -0.02]),
    put(tube(0.13, 0.13, 0.05), paint(0x9c2a22, 0.6), [0, 0.28, 0.07], [90, 0, 0]),
  );
  return { model, from: FRONT, flat: true, frame: FILE };
}

function flap() {
  const lid = cut([[-1, 1.3], [1, 1.3], [0.82, 0.72], [0.4, 0.56], [-0.4, 0.56], [-0.82, 0.72]], 0.03, 0.01);
  const model = group(
    put(lid, paint(0xb48a54, 0.9), [0, 0, 0.09]), put(tube(0.13, 0.13, 0.05), paint(0x9c2a22, 0.6), [0, 0.74, 0.14], [90, 0, 0]),
    put(rope([[0, 0.74, 0.18], [0.16, 0.5, 0.18], [0, 0.3, 0.18], [-0.16, 0.5, 0.18], [0, 0.74, 0.18]], 0.018), paint(0xf0e6cc, 0.9)),
  );
  return { model, from: FRONT, flat: true, frame: FILE };
}

const GLOVE = { sleeve: paint(0x8d2b2f, 0.8), hand: paint(0xe9dcc4, 0.65) };

const bone = (points, thick) => group(
  put(rope(points, thick), GLOVE.hand), put(ball(thick, 20, 14), GLOVE.hand, points[0]), put(ball(thick, 20, 14), GLOVE.hand, points.at(-1)));

/** 戴手套的手，从左往右伸；fingers 是四根手指各伸直没有。 */
function hand(fingers, spread) {
  const palm = warp(ball(1), (x, y, z) => [x * 0.86, y * 0.7, z * 0.36]);
  const model = group(
    put(palm, GLOVE.hand), put(tube(0.42, 0.52, 1.1), GLOVE.hand, [-1.1, -0.05, 0], [0, 0, 90]),
    put(tube(0.6, 0.72, 0.9), GLOVE.sleeve, [-1.75, -0.05, 0], [0, 0, 90]), put(ring(0.6, 0.09), paint(0xf0e6cc, 0.8), [-1.3, -0.05, 0], [0, 90, 0]),
  );
  fingers.forEach((straight, i) => {
    const y = 0.46 - i * 0.31;
    const long = [1.45, 1.65, 1.5, 1.15][i];
    const fan = spread * (1.5 - i);
    if (straight) model.add(bone([[0.55, y, 0], [0.55 + long * 0.5, y + fan * 0.5, 0.05], [0.55 + long, y + fan, 0]], 0.19));
    else model.add(bone([[0.55, y, 0.1], [1.02, y, 0.2], [1.1, y, 0.48], [0.7, y, 0.62], [0.4, y, 0.55]], 0.195));
  });
  return model;
}

function rock() {
  const model = hand([0, 0, 0, 0], 0);
  model.add(bone([[-0.3, 0.5, 0.3], [0.2, 0.55, 0.72], [0.75, 0.2, 0.86], [0.85, -0.05, 0.84]], 0.21));
  return { model, from: [0.12, 0.2, 1] };
}

function paper() {
  const model = hand([1, 1, 1, 1], 0.16);
  model.add(bone([[-0.3, 0.5, 0.15], [0.05, 0.95, 0.25], [0.35, 1.35, 0.25]], 0.21));
  return { model, from: [0.12, 0.2, 1] };
}

function scissors() {
  const model = hand([1, 1, 0, 0], 0.42);
  model.add(bone([[-0.3, 0.35, 0.3], [0.2, 0.1, 0.72], [0.65, -0.25, 0.86]], 0.21));
  return { model, from: [0.12, 0.2, 1] };
}

const BOTTLE = { center: [0, 0, 0], radius: 1.85 };

/** 玻璃越厚，内壁离外壁越远、颜色越深。 */
function bottle(thick, color) {
  const outer = [[0, -1.6], [0.62, -1.6], [0.72, -1.5], [0.72, 0.3], [0.6, 0.62], [0.28, 0.92], [0.27, 1.5], [0.34, 1.52], [0.34, 1.64],
    [0.24, 1.66]];
  const inner = outer.slice(1, 7).map(([x, y], i) => [Math.max(0.1, x - thick), i ? y : y + thick]);
  const clear = (opacity) => new THREE.MeshPhysicalMaterial({
    color, transparent: true, opacity, roughness: 0.03, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false,
  });
  const model = group(
    put(lathe([[0, -1.6 + thick], ...inner]), clear(0.3)), put(lathe(outer), clear(0.2 + thick * 0.7)),
    put(lathe([[0, -1.62], [0.63, -1.61], [0.63, -1.6 + thick * 0.7], [0, -1.6 + thick * 0.7]]), clear(0.5)),
    put(ring(0.33, 0.05), clear(0.7), [0, 1.58, 0], [90, 0, 0]),
  );
  for (const side of [-0.42, 0.35]) model.add(put(box(0.05, 1.3, 0.02, 0.01), glow(0xffffff, 0.9), [side, -0.55, 0.6]));
  return { model, from: [0.1, 0.12, 1], frame: BOTTLE };
}

function shards() {
  const roll = dice(67);
  const model = new THREE.Group();
  const clear = new THREE.MeshPhysicalMaterial({ color: 0xa8dcf0, transparent: true, opacity: 0.55, roughness: 0.03, clearcoat: 1,
    side: THREE.DoubleSide });
  for (let i = 0; i < 46; i += 1) {
    const size = 0.12 + roll() * 0.34;
    const turn = roll() * 6.28;
    const far = 0.2 + roll() * 1.45;
    const piece = cut([[-size, -size * roll()], [size * roll(), -size], [size, size * 0.4], [-size * 0.2, size]], 0.03, 0.01);
    model.add(put(piece, clear, [Math.cos(turn) * far, Math.sin(turn) * far, roll() * 0.8 - 0.4], [roll() * 180, roll() * 180, roll() * 180]));
  }
  return { model, from: [0.1, 0.12, 1], frame: BOTTLE };
}

const BOMB = { center: [0, 0, 0], radius: 2.1 };

/** 炸弹外壳：中间是空的凹槽，面板是另一张，电线由网页画在两者之间。 */
function bombCase() {
  const shell = metal(0x4c5663, 0.5);
  const model = group(put(box(4, 3, 0.7, 0.3), shell), put(box(3.3, 2.3, 0.2, 0.15), paint(0x0c0f15, 0.9), [0, 0, 0.3]));
  for (const [x, y, wide, high] of [[0, 1.27, 3.7, 0.24], [0, -1.27, 3.7, 0.24], [1.77, 0, 0.24, 2.6], [-1.77, 0, 0.24, 2.6]]) {
    model.add(put(box(wide, high, 0.3, 0.06), DARK, [x, y, 0.36]));
  }
  for (const x of [-1.77, 1.77]) {
    for (const y of [-1.27, 1.27]) model.add(put(tube(0.12, 0.12, 0.1, 6), BRASS, [x, y, 0.55], [90, 0, 0]));
    for (let i = 0; i < 4; i += 1) model.add(put(tube(0.09, 0.09, 0.12), BRASS, [x * 0.86, 0.75 - i * 0.5, 0.42], [90, 0, 0]));
  }
  return { model, from: FRONT, flat: true, frame: BOMB };
}

function bombPanel() {
  const model = group(put(box(1.9, 1, 0.16, 0.08), DARK), put(box(1.66, 0.62, 0.08, 0.04), paint(0x1a0606, 0.3), [0, 0.1, 0.08]));
  for (let i = 0; i < 4; i += 1) model.add(put(ball(0.055), i ? paint(0x3a0c0c, 0.3) : glow(0xff3020, 3), [-0.6 + i * 0.4, -0.34, 0.1]));
  return { model, from: FRONT, flat: true };
}

const STOVE = { center: [0, 0.25, 0], radius: 2.5 };

function furnace() {
  const brick = paint(0x6b4a3e, 0.95, { bumpScale: 3 });
  const model = group(put(box(4.6, 0.4, 2, 0.06), DARK, [0, -1.6, 0]));
  for (const x of [-1.15, 1.15]) {
    model.add(put(tube(0.95, 1.1, 2.4), brick, [x, -0.2, 0]), put(tube(0.42, 0.95, 0.7), brick, [x, 1.32, 0]),
      put(tube(0.32, 0.32, 0.9), DARK, [x, 1.95, 0]));
    for (const y of [-1.2, 0.1, 0.95]) model.add(put(ring(1.0 + (0.1 - y) * 0.05, 0.07), IRON, [x, y, 0], [90, 0, 0]));
    model.add(put(ring(0.5, 0.13), IRON, [x, -0.55, 1.02]), put(tube(0.5, 0.5, 0.08), paint(0x080504, 1), [x, -0.55, 0.98], [90, 0, 0]));
  }
  model.add(put(tube(0.22, 0.22, 1), DARK, [0, 0.5, 0.2], [0, 0, 90]));
  return { model, from: [0, 0.12, 1], frame: STOVE };
}

function furnaceFire() {
  const model = new THREE.Group();
  const roll = dice(71);
  for (const x of [-1.15, 1.15]) {
    model.add(put(tube(0.42, 0.42, 0.04), glow(0xff5a14, 1.6), [x, -0.55, 1.05], [90, 0, 0]));
    for (let i = 0; i < 7; i += 1) {
      const high = 0.3 + roll() * 0.4;
      const tongue = cut([[-0.09, 0], [0.09, 0], [0.1, high * 0.4], [0.01, high], [-0.08, high * 0.5]], 0.02, 0.01, true);
      model.add(put(tongue, glow(i % 2 ? 0xffb030 : 0xff7a1c, 2.4), [x + (i - 3) * 0.1, -0.88, 1.08 + i * 0.01]));
    }
  }
  return { model, from: [0, 0.12, 1], frame: STOVE };
}

function mold() {
  const stone = paint(0x4a4f5a, 0.8, { bumpScale: 3 });
  const model = group(put(box(2.4, 0.6, 1.7, 0.08), stone), put(box(1.05, 0.06, 1.35, 0.03), glow(0xff7a24, 1.5), [0, 0.29, 0]));
  model.add(put(box(1.2, 0.05, 1.5, 0.03), DARK, [0, 0.285, 0]));
  for (const x of [-1.05, 1.05]) model.add(put(tube(0.09, 0.09, 0.8), IRON, [x, 0.15, 0]));
  return { model, from: [0.4, 0.9, 1] };
}

/** 源石虫蜕下的壳：半透明、里面发亮，背上一道裂口。 */
function husk() {
  const skin = new THREE.MeshPhysicalMaterial({
    color: 0xffc27a, transparent: true, opacity: 0.62, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide, emissive: 0xff7a1c, emissiveIntensity: 0.55,
  });
  const model = new THREE.Group();
  for (let i = 0; i < 7; i += 1) {
    const size = [0.5, 0.72, 0.86, 0.9, 0.8, 0.62, 0.4][i];
    const ringed = warp(new THREE.SphereGeometry(size, 40, 24, 0.25, Math.PI * 2 - 0.5), (x, y, z) => [x * 0.62, y * 0.8, z]);
    model.add(put(ringed, skin, [(i - 3) * 0.52, size * 0.62, 0], [-90, 0, 0]));
  }
  for (let i = 0; i < 9; i += 1) {
    const spike = lathe([[0.13, 0], [0.07, 0.3], [0, 0.62]], 6);
    model.add(put(spike, glow(0xff8a2a, 1.6), [(i - 4) * 0.36, 1.1 - Math.abs(i - 4) * 0.12, i % 2 ? 0.34 : -0.3],
      [i % 2 ? 24 : -24, 0, (4 - i) * 7]));
  }
  return { model, from: [0.5, 0.45, 1] };
}

export const ROOMS_A = {
  file_pouch: pouch,
  file_flap: flap,
  ...bitingChest(),
  hand_rock: rock,
  hand_paper: paper,
  hand_scissors: scissors,
  bottle_thin: () => bottle(0.05, 0xcdefff),
  bottle_middle: () => bottle(0.14, 0x9ad8e8),
  bottle_thick: () => bottle(0.26, 0x5fb0b8),
  bottle_shards: shards,
  bomb_case: bombCase,
  bomb_panel: bombPanel,
  furnace_body: furnace,
  furnace_fire: furnaceFire,
  furnace_mold: mold,
  slug_husk: husk,
};
