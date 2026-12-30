/** 收藏品模型：武器、工具、爆破器材。 */
import * as THREE from 'three';
import { ball, box, cut, dice, glass, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, wood } from './kit.js';

const IRON = metal(0x8d97a5, 0.35);
const DARK = metal(0x343c48, 0.45);
const BRASS = metal(0xe0ad4a, 0.25);
const CORD = paint(0x8a6a43, 0.9);

function round(tip) {
  return group(
    put(lathe([[0, -0.9], [0.2, -0.9], [0.2, -0.82], [0.17, -0.8], [0.2, -0.76], [0.2, 0.2], [0.13, 0.36], [0, 0.36]]), BRASS),
    put(lathe([[0.13, 0.34], [0.13, 0.5], [0.08, 0.78], [0, 0.95]]), tip),
  );
}

function tracerBelt() {
  const belt = new THREE.Group();
  for (let i = 0; i < 7; i += 1) {
    const x = (i - 3) * 0.46;
    const y = Math.sin(i * 0.75) * 0.28;
    belt.add(place(round(i % 2 ? glow(0xff5a26, 2.2) : metal(0xb5683a, 0.3)), [x, y, 0], [0, 0, Math.cos(i * 0.75) * 9]));
    belt.add(put(box(0.5, 0.2, 0.46, 0.08), DARK, [x, y - 0.1, 0]), put(box(0.5, 0.14, 0.46, 0.06), DARK, [x, y - 0.55, 0]));
  }
  return { model: place(belt, [0, 0, 0], [0, 0, -16]), from: [0.2, 0.35, 1] };
}

function rainShard() {
  const blade = (long, wide) => cut([[0, -long], [wide, -long * 0.5], [wide * 0.8, long * 0.4], [0.02, long], [-wide * 0.7, long * 0.2]], 0.07, 0.05);
  const steel = metal(0x4f9dff, 0.12, { emissive: 0x1c5ad0, emissiveIntensity: 0.7 });
  const pale = metal(0xb4dcff, 0.1, { emissive: 0x2f7df0, emissiveIntensity: 0.5 });
  const model = group(
    put(blade(1.7, 0.24), steel, [0, 0, 0], [0, 25, -28]), put(blade(1.2, 0.2), pale, [-0.8, 0.1, 0.2], [0, -20, -40]),
    put(blade(1.05, 0.2), pale, [0.75, -0.1, 0.1], [0, 10, -18]), put(blade(0.5, 0.14), steel, [-0.5, -1.1, 0.2], [0, 0, 30]),
    put(blade(0.4, 0.12), pale, [0.95, 1.1, 0], [0, 0, -60]),
  );
  return { model, from: [0.2, 0.2, 1] };
}

function arrowhead() {
  const half = [[0, 1.6], [0.62, -0.5], [0.2, -0.24], [0.16, -0.7], [-0.16, -0.7], [-0.2, -0.24], [-0.62, -0.5]];
  const poison = new THREE.MeshPhysicalMaterial({ color: 0x9a3bff, roughness: 0.08, clearcoat: 1, emissive: 0x5a10b0, emissiveIntensity: 0.8 });
  const point = group(
    put(cut(half, 0.12, 0.12), metal(0xd6dee8, 0.62)), put(tube(0.13, 0.13, 1.2), wood(0x8a5c38), [0, -1.2, 0]),
    put(cut([[0, 1.64], [0.4, 0.42], [0.2, 0.54], [0, 0.34], [-0.2, 0.54], [-0.4, 0.42]], 0.17, 0.13), poison),
  );
  for (let i = 0; i < 4; i += 1) point.add(put(ring(0.15, 0.035), CORD, [0, -0.72 - i * 0.07, 0], [90, 0, 0]));
  // 箭头朝下，毒液往下滴
  const drop = lathe([[0, -0.22], [0.12, -0.16], [0.16, -0.05], [0.1, 0.1], [0, 0.32]]);
  const model = group(place(point, [0, 0, 0], [0, 20, 152]), put(drop, poison, [0.78, -1.85, 0]), put(drop, poison, [0.62, -2.4, 0]));
  return { model, from: [0.2, 0.15, 1] };
}

function icepick() {
  const head = cut([[-1.35, -0.42], [-0.7, 0.12], [-0.1, 0.28], [0.5, 0.26], [1, 0.12], [1.1, -0.06], [0.95, -0.12], [0.45, 0.02],
    [0.1, 0.02], [-0.55, -0.06]], 0.13, 0.04);
  const tool = group(
    put(head, IRON, [0, 1.7, 0]), put(box(0.2, 3.3, 0.16, 0.07), metal(0x2f7fd0, 0.35), [0.1, 0.1, 0]),
    put(box(0.25, 1.1, 0.22, 0.09), paint(0x1b1f28, 0.9), [0.1, -1.1, 0]), put(cut([[0, -0.5], [0.1, 0], [-0.1, 0]], 0.08), IRON, [0.1, -1.6, 0]),
    put(rope([[0.1, -1.4, 0.1], [0.7, -1.5, 0.2], [0.8, -0.7, 0.2], [0.2, -0.5, 0.15]], 0.045), paint(0xe07a2a, 0.9)),
  );
  return { model: place(tool, [0, 0, 0], [0, 15, -32]), from: [0.25, 0.3, 1] };
}

function nails() {
  const roll = dice(31);
  const pile = new THREE.Group();
  const nail = lathe([[0, 0], [0.05, 0.14], [0.055, 1.5], [0.17, 1.52], [0.17, 1.58], [0, 1.6]], 16);
  for (let i = 0; i < 22; i += 1) {
    const turn = i * 47 + roll() * 40;
    pile.add(put(nail, i % 5 ? IRON : metal(0x9a5a35, 0.7),
      [(roll() - 0.5) * 1.2 - Math.sin(turn / 57.3) * 0.1, 0.1 + i * 0.03, (roll() - 0.5) * 1.2], [86 + roll() * 12, 0, turn]));
  }
  return { model: pile, from: [0.4, 1.1, 1] };
}

function pin() {
  const roll = dice(17);
  const colors = [0xd8383f, 0x3f8be0, 0xf0b93a, 0x46b06a, 0xf2f2f2];
  const tray = group(
    put(box(2.3, 0.1, 1.7), paint(0xdfe6ee, 0.4), [0, 0, 0]), put(box(2.3, 0.5, 0.08), paint(0xdfe6ee, 0.4), [0, 0.25, 0.82]),
    put(box(2.3, 0.5, 0.08), paint(0xdfe6ee, 0.4), [0, 0.25, -0.82]), put(box(0.08, 0.5, 1.7), paint(0xdfe6ee, 0.4), [1.12, 0.25, 0]),
    put(box(0.08, 0.5, 1.7), paint(0xdfe6ee, 0.4), [-1.12, 0.25, 0]),
  );
  const head = lathe([[0, 0], [0.17, 0], [0.18, 0.05], [0.09, 0.1], [0.08, 0.28], [0.14, 0.34], [0.14, 0.39], [0, 0.4]], 28);
  for (let i = 0; i < 48; i += 1) {
    const tack = group(put(head, paint(colors[i % 5], 0.25)), put(tube(0.018, 0.004, 0.34, 8), IRON, [0, -0.17, 0]));
    tray.add(place(tack, [(roll() - 0.5) * 1.9, 0.3 + roll() * 0.35, (roll() - 0.5) * 1.3], [roll() * 220 - 110, 0, roll() * 220 - 110]));
  }
  return { model: tray, from: [0.5, 0.9, 1] };
}

function redWire() {
  const cover = paint(0xd8262c, 0.35);
  const copper = metal(0xe08a4a, 0.25);
  const model = group(
    put(rope([[-1.7, -0.5, 0], [-1.2, 0.5, 0.2], [-0.5, 0.3, -0.2], [-0.9, -0.5, 0], [-0.3, -0.7, 0.3], [-0.15, 0.1, 0]], 0.12), cover),
    put(rope([[0.35, 0.35, 0], [0.7, 0.9, 0.1], [1.4, 0.6, -0.1], [0.9, -0.1, 0], [1.2, -0.8, 0.2], [1.9, -0.5, 0]], 0.12), cover),
  );
  for (let i = 0; i < 5; i += 1) {
    const spread = (i - 2) * 0.05;
    model.add(put(rope([[-0.15, 0.08, spread], [-0.1, 0.24, spread], [-0.06 + spread, 0.42, spread * 2]], 0.022), copper));
    model.add(put(rope([[0.35, 0.37, spread], [0.29, 0.24, spread], [0.22 + spread, 0.08, spread * 2]], 0.022), copper));
  }
  return { model, from: [0.1, 0.35, 1] };
}

function cap() {
  const model = new THREE.Group();
  const body = lathe([[0, -1.1], [0.32, -1.1], [0.36, -1.04], [0.36, 1.04], [0.32, 1.1], [0, 1.1]]);
  [-0.74, 0, 0.74].forEach((x, i) => {
    model.add(put(body, paint([0xf0c22e, 0xe8443c, 0xf0c22e][i], 0.2), [x, 0, i === 1 ? 0.2 : 0]));
    model.add(put(rope([[x, 1.1, 0], [x, 1.5, 0.1], [0.2, 1.8, 0.2], [0.9, 1.9, 0.3]], 0.05), paint([0x2f7fd0, 0xf4f4f4, 0x3aa862][i], 0.4)));
  });
  for (const y of [-0.55, 0.55]) model.add(put(box(2.35, 0.24, 0.95, 0.2), paint(0x2a2f3a, 0.6), [0, y, 0.08]));
  model.add(put(tube(0.42, 0.42, 0.16), paint(0x3f8be0, 0.25), [0, 0, 0.66], [90, 0, 0]));
  model.add(put(tube(0.33, 0.33, 0.17), paint(0xfafafa, 0.3), [0, 0, 0.67], [90, 0, 0]));
  model.add(put(box(0.05, 0.26, 0.03, 0.01), paint(0x1b1f28), [0, 0.1, 0.77]), put(box(0.2, 0.05, 0.03, 0.01), paint(0xd8383f), [0.08, 0, 0.77]));
  return { model: place(model, [0, 0, 0], [0, 0, -12]), from: [0.3, 0.3, 1] };
}

function lantern() {
  const points = [];
  for (let i = 0; i <= 48; i += 1) {
    const high = i / 48;
    points.push([0.42 + Math.sin(high * Math.PI) * 0.62 + Math.abs(Math.sin(high * Math.PI * 9)) * 0.045, high * 2.3 - 1.15]);
  }
  const paper = new THREE.MeshStandardMaterial({ color: 0xe9f1ff, roughness: 0.9, emissive: 0x6fa8ff, emissiveIntensity: 0.75,
    side: THREE.DoubleSide });
  const black = paint(0x14161d, 0.4);
  const model = group(
    put(lathe(points), paper), put(tube(0.48, 0.48, 0.16), black, [0, 1.2, 0]), put(tube(0.48, 0.48, 0.16), black, [0, -1.2, 0]),
    put(ring(0.5, 0.035, Math.PI), black, [0, 1.26, 0]), put(rope([[0, 1.76, 0], [0.04, 2, 0], [0, 2.3, 0]], 0.035), black),
    put(rope([[0, -1.25, 0], [0.03, -1.6, 0], [0, -1.8, 0]], 0.03), paint(0xe6ebf5)),
  );
  for (let i = 0; i < 9; i += 1) {
    const turn = i * 0.7;
    model.add(put(rope([[0, -1.75, 0], [Math.cos(turn) * 0.08, -2, Math.sin(turn) * 0.08],
      [Math.cos(turn) * 0.12, -2.4, Math.sin(turn) * 0.12]], 0.022), paint(0xe6ebf5)));
  }
  return { model, from: [0.3, 0.12, 1] };
}

function sled() {
  const old = wood(0xa8683c);
  const red = paint(0xa3262b, 0.5);
  const model = new THREE.Group();
  for (let i = 0; i < 5; i += 1) model.add(put(box(2.9, 0.09, 0.24), old, [0, 0.62, (i - 2) * 0.29]));
  for (const z of [-0.6, 0.6]) {
    model.add(put(rope([[-1.6, 0, z], [0, 0, z], [1.3, 0, z], [1.9, 0.25, z], [2, 0.75, z], [1.65, 0.95, z]], 0.075), red));
    for (const x of [-1.1, 0, 1.1]) model.add(put(box(0.12, 0.6, 0.12), red, [x, 0.3, z]));
  }
  for (const x of [-1.1, 0, 1.1]) model.add(put(box(0.14, 0.1, 1.5), red, [x, 0.54, 0]));
  model.add(put(tube(0.05, 0.05, 1.3), IRON, [1.66, 0.95, 0], [90, 0, 0]));
  model.add(put(rope([[1.66, 0.95, 0.4], [2.3, 0.6, 0.5], [2.5, 0.2, 0], [2.3, 0.6, -0.5], [1.66, 0.95, -0.4]], 0.04), CORD));
  return { model, from: [0.6, 0.7, 1] };
}

function anchor() {
  const chain = new THREE.Group();
  const rust = metal(0x7c6a5e, 0.5);
  for (let i = 0; i < 6; i += 1) {
    const link = put(ring(0.42, 0.14), i % 2 ? IRON : rust, [0, 0, 0], [0, i % 2 ? 90 : 0, 0]);
    link.scale.set(0.8, 1.25, 1);
    chain.add(place(group(link), [Math.sin(i * 0.9) * 0.22, (i - 2.5) * 0.78, 0], [0, 25, Math.cos(i * 0.9) * -14]));
  }
  return { model: place(chain, [0, 0, 0], [0, 0, -40]), from: [0.3, 0.2, 1] };
}

function geta() {
  const board = wood(0xb98552);
  const sole = () => cut([[-0.5, -1.3], [0.5, -1.3], [0.62, -0.9], [0.62, 0.9], [0.5, 1.3], [-0.5, 1.3], [-0.62, 0.9], [-0.62, -0.9]], 0.16, 0.05);
  const strap = paint(0x9c2430, 0.7);
  const model = group(
    put(sole(), board, [0, 0.7, 0], [90, 0, 0]), put(box(1.15, 0.6, 0.24, 0.03), board, [0, 0.32, 0.55]),
    put(rope([[-0.52, 0.78, 0.45], [-0.42, 1.1, -0.1], [0, 0.84, -0.75], [0.42, 1.1, -0.1], [0.52, 0.78, 0.45]], 0.09), strap),
  );
  // 前齿断了：只剩一截斜茬，掉下来的那块在旁边
  model.add(put(cut([[-0.57, 0], [0.57, 0], [0.57, -0.42], [0.3, -0.2], [0.1, -0.3], [-0.2, -0.08], [-0.57, -0.14]], 0.22, 0.01), board,
    [0, 0.62, -0.6]));
  model.add(put(cut([[-0.5, 0], [0.4, 0], [0.4, 0.2], [0.1, 0.12], [-0.1, 0.32], [-0.5, 0.26]], 0.22, 0.01), board, [1.15, 0.12, 0.5], [90, 0, 30]));
  return { model: place(model, [0, 0, 0], [0, 62, 0]), from: [0.35, 0.42, 1] };
}

const PAGE = sheet(512, 512, (pen) => {
  pen.fillStyle = '#e8edf2';
  pen.fillRect(0, 0, 512, 512);
  pen.strokeStyle = '#20262f';
  pen.lineWidth = 8;
  for (let i = 0; i < 9; i += 1) pen.strokeRect(60, 60 + i * 46, 392, 1);
});

function shredder() {
  const body = paint(0x39414d, 0.35);
  const model = group(
    put(box(2, 1.5, 1.2, 0.12), paint(0x20262f, 0.4), [0, -0.5, 0]), put(box(2.2, 0.6, 1.4, 0.14), body, [0, 0.55, 0]),
    put(box(1.7, 0.05, 0.16, 0.02), paint(0x05070a), [0, 0.86, 0]), put(box(0.3, 0.08, 0.1, 0.03), glow(0x4dff8a, 2), [0.8, 0.6, 0.7]),
    put(box(1.5, 1, 0.03, 0.01), printed(PAGE), [0, 1.3, 0], [-6, 0, 0]),
  );
  const roll = dice(41);
  for (let i = 0; i < 26; i += 1) {
    const x = -0.75 + i * 0.06;
    model.add(put(rope([[x, 0.25, 0.68], [x + roll() * 0.06, -0.3, 0.76 + roll() * 0.1],
      [x + roll() * 0.2 - 0.1, -0.9 - roll() * 0.4, 0.8 + roll() * 0.2]], 0.024), paint(0xf0f2f5, 0.8)));
  }
  return { model, from: [0.5, 0.45, 1] };
}

function doorbell() {
  const model = group(
    put(box(1.3, 2.2, 0.24, 0.2), BRASS), put(box(1.06, 1.94, 0.1, 0.16), DARK, [0, 0, 0.1]),
    put(ring(0.36, 0.06), BRASS, [0, -0.25, 0.18]), put(tube(0.3, 0.32, 0.16), paint(0xf6f1e2, 0.2), [0, -0.25, 0.2], [90, 0, 0]),
    put(box(0.8, 0.3, 0.05, 0.04), paint(0xe9dfc6, 0.7), [0, 0.6, 0.16]), put(ball(0.05), glow(0xff5030, 3), [0, 0.28, 0.18]),
  );
  for (const y of [-0.92, 0.92]) model.add(put(ball(0.06), IRON, [0, y, 0.15]));
  return { model: place(model, [0, 0, 0], [0, 0, -10]), from: [0.45, 0.25, 1] };
}

export const GEAR = {
  tracer_belt: tracerBelt,
  rain_shard: rainShard,
  arrowhead,
  icepick,
  nails,
  pin,
  red_wire: redWire,
  cap,
  lantern,
  sled,
  anchor,
  geta,
  shredder,
  doorbell,
  vial: () => {
    const wall = lathe([[0, -1.5], [0.25, -1.44], [0.38, -1.25], [0.4, -1], [0.4, 1.3], [0.48, 1.34], [0.46, 1.42]]);
    const water = lathe([[0, -1.44], [0.22, -1.38], [0.34, -1.2], [0.35, -1], [0.35, 0.5], [0, 0.5]]);
    const blue = new THREE.MeshPhysicalMaterial({ color: 0x38b8ff, roughness: 0.05, emissive: 0x1478d8, emissiveIntensity: 0.7, clearcoat: 1 });
    const label = put(tube(0.41, 0.41, 0.7, 64, true), paint(0xf2f4f7, 0.8), [0, -0.35, 0]);
    const stripe = put(tube(0.415, 0.415, 0.1, 64, true), paint(0x1f8a8a, 0.8), [0, -0.12, 0]);
    const model = group(put(water, blue), label, stripe, put(lathe([[0, 1.2], [0.36, 1.2], [0.42, 1.75], [0, 1.78]]), paint(0x20303c, 0.7)),
      put(wall, glass()));
    return { model: place(model, [0, 0, 0], [0, 0, -28]), from: [0.2, 0.25, 1] };
  },
};
