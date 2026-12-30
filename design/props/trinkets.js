/** 收藏品模型：容器、行李、标牌和吃喝的东西。 */
import * as THREE from 'three';
import { around, ball, box, cut, dice, glass, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp,
  wood } from './kit.js';

const IRON = metal(0x8d97a5, 0.35);
const BRASS = metal(0xe0ad4a, 0.25);
const SOIL = paint(0x3a2618, 1);
const LEAF = paint(0x58a84a, 0.6);

function leaf(long = 0.7, wide = 0.24) {
  return cut([[0, 0], [wide, long * 0.4], [wide * 0.6, long * 0.8], [0, long], [-wide * 0.6, long * 0.8], [-wide, long * 0.4]], 0.01, 0.01, true);
}

function daypack() {
  const cloth = paint(0x3f6fa8, 0.9);
  const dark = paint(0x263a56, 0.9);
  const model = group(
    put(box(1.7, 2.1, 0.9, 0.38), cloth), put(box(1.3, 0.95, 0.5, 0.2), dark, [0, -0.42, 0.45]), put(box(1.62, 0.5, 0.95, 0.24), dark,
      [0, 0.72, 0.04]),
    put(rope([[-0.25, 1.02, 0], [-0.2, 1.36, 0], [0.2, 1.36, 0], [0.25, 1.02, 0]], 0.07), dark), put(box(0.24, 0.32, 0.08), BRASS, [0, 0.42, 0.56]),
    put(box(1.1, 0.04, 0.04, 0.01), IRON, [0, -0.02, 0.72]), put(box(0.08, 0.2, 0.05, 0.02), BRASS, [0.5, -0.1, 0.74]),
  );
  for (const x of [-0.6, 0.6]) model.add(put(rope([[x, 0.9, -0.4], [x * 1.5, 0.3, -0.75], [x * 1.45, -0.6, -0.65], [x, -0.9, -0.4]], 0.1), dark));
  return { model, from: [0.6, 0.35, 1] };
}

function compost() {
  const roll = dice(37);
  const model = group(put(lathe([[0, -1], [0.95, -1], [1.02, -0.9], [1.2, 0.8], [1.3, 0.84], [1.28, 0.95], [1.16, 0.93], [1.1, 0.7]]),
    metal(0x5f8a62, 0.55)), put(lathe([[0, 0.72], [1.14, 0.62]]), SOIL));
  for (const y of [-0.4, 0.25]) model.add(put(ring(1.08 + y * 0.12, 0.05), IRON, [0, y, 0], [90, 0, 0]));
  for (let i = 0; i < 46; i += 1) {
    const turn = roll() * 6.28;
    const far = Math.sqrt(roll());
    const kind = [SOIL, paint(0x8a5a2c, 1), paint(0xc9a052, 0.9), paint(0x6b8f3a, 0.9)][i % 4];
    model.add(put(box(0.3, 0.12, 0.2, 0.05), kind, [Math.cos(turn) * far, 0.75 + (1 - far) * 0.3, Math.sin(turn) * far],
      [roll() * 90, roll() * 180, roll() * 90]));
  }
  for (const [x, turn] of [[-0.05, 35], [0.05, -35]]) model.add(put(leaf(0.7, 0.24), LEAF, [x, 1.45, 0], [-20, 0, turn]));
  model.add(put(rope([[0, 0.9, 0], [0.03, 1.2, 0], [0, 1.5, 0]], 0.05), LEAF));
  return { model, from: [0.4, 0.6, 1] };
}

function ash() {
  const roll = dice(43);
  const model = group(put(lathe([[0, 0.12], [0.9, 0.14], [1.05, 0.5], [1.25, 0.52], [1.35, 0.42], [1.2, 0], [0, 0]]), new THREE.MeshPhysicalMaterial({
    color: 0x7fa6b8, roughness: 0.08, metalness: 0.1, clearcoat: 1, side: THREE.DoubleSide,
  })), put(lathe([[0, 0.46], [0.6, 0.38], [0.98, 0.28]]), paint(0x6d6a68, 1)));
  for (let i = 0; i < 17; i += 1) {
    const turn = i * 2.4;
    const far = 0.15 + roll() * 0.65;
    const butt = group(put(tube(0.09, 0.09, 0.42, 20), paint(0xd9944a, 0.9)),
      put(tube(0.09, 0.08, 0.24, 20), paint(0xf0eee8, 0.9), [0, 0.32, 0]), put(ball(0.085, 12, 8), paint(0x33302e, 1), [0, 0.44, 0]));
    model.add(place(butt, [Math.cos(turn) * far, 0.55 + roll() * 0.2, Math.sin(turn) * far], [roll() * 160 - 80, 0, roll() * 160 - 80]));
  }
  model.add(put(ball(0.05, 10, 8), glow(0xff5a20, 4), [0.2, 0.92, 0.3]));
  return { model, from: [0.4, 0.75, 1] };
}

function sandbag() {
  const model = new THREE.Group();
  const sacks = [[-0.95, 0, 0], [0.95, 0, 0], [0, 0.55, 0], [0, 0, 0.9]];
  sacks.forEach(([x, y, z], i) => {
    const bag = warp(new THREE.SphereGeometry(1, 48, 32), (u, v, w) => {
      const square = (value, power) => Math.sign(value) * Math.abs(value) ** power;
      return [square(u, 0.55) * 0.95, square(v, 0.8) * 0.33 + Math.sin(u * 7 + i) * 0.02, square(w, 0.6) * 0.52];
    });
    const sack = group(put(bag, paint([0xb79a68, 0xa88b5b, 0xc4a878, 0xb79a68][i], 1, { bumpScale: 4 })),
      put(rope([[0.78, -0.2, 0.3], [0.84, 0.1, 0.1], [0.8, 0.2, -0.3]], 0.035), paint(0x6b4a2a, 1)));
    model.add(place(sack, [x, y, z], [0, i * 7 - 8, i === 2 ? 3 : 0]));
  });
  return { model, from: [0.5, 0.55, 1] };
}

function helmet() {
  const shell = new THREE.MeshPhysicalMaterial({ color: 0x1f8a58, roughness: 0.18, metalness: 0.2, clearcoat: 1, side: THREE.DoubleSide });
  const visor = new THREE.MeshPhysicalMaterial({ color: 0x0c121c, roughness: 0.05, metalness: 0.6, clearcoat: 1 });
  const dome = warp(new THREE.SphereGeometry(1.2, 64, 48, 0, Math.PI * 2, 0, 2.35), (x, y, z) => [x * 0.92, y, z * 1.06]);
  const glassy = warp(new THREE.SphereGeometry(1.24, 48, 24, 0.5, Math.PI - 1, 1.12, 0.72), (x, y, z) => [x * 0.93, y, z * 1.06]);
  const chin = warp(new THREE.SphereGeometry(1.25, 48, 24, 0.45, Math.PI - 0.9, 1.9, 0.5), (x, y, z) => [x * 0.93, y, z * 1.1]);
  const model = group(
    put(dome, shell), put(glassy, visor), put(chin, shell), put(ring(0.86, 0.07), paint(0x14171e, 0.9), [0, -0.84, 0], [90, 0, 0]),
    put(box(0.2, 0.05, 2, 0.02), paint(0xf2ede0, 0.3), [0, 1.17, 0]),
  );
  for (const x of [-1.12, 1.12]) model.add(put(tube(0.17, 0.17, 0.1), IRON, [x, 0.08, 0.3], [0, 0, 90]));
  return { model, from: [0.65, 0.3, 1] };
}

function popsicle() {
  const stick = cut([[-0.2, -1.6], [0, -1.72], [0.2, -1.6], [0.2, 1.1], [0, 1.24], [-0.2, 1.1]], 0.08, 0.03);
  const ice = new THREE.MeshPhysicalMaterial({ color: 0xff7a4a, roughness: 0.12, clearcoat: 1, emissive: 0xb02a10, emissiveIntensity: 0.4 });
  const rest = cut([[-0.42, 0.1], [0.36, 0.02], [0.44, 0.5], [0.3, 0.72], [0.16, 0.6], [0.05, 0.92], [-0.12, 0.76], [-0.26, 1],
    [-0.42, 0.7]], 0.3, 0.09);
  const model = group(put(stick, wood(0xf2cf98)), put(rest, ice),
    put(lathe([[0, -0.2], [0.1, -0.1], [0.08, 0.06], [0, 0.2]]), ice, [0.3, -0.35, 0.1]));
  return { model: place(model, [0, 0, 0], [0, 12, -28]), from: [0.2, 0.2, 1] };
}

const SIGN = sheet(1024, 720, (pen) => {
  pen.fillStyle = '#f5c327';
  pen.fillRect(0, 0, 1024, 720);
  pen.strokeStyle = '#15171c';
  pen.lineWidth = 26;
  pen.strokeRect(36, 36, 952, 648);
  pen.fillStyle = '#15171c';
  pen.font = 'bold 190px "Microsoft YaHei"';
  pen.textAlign = 'center';
  pen.fillText('请勿', 512, 320);
  pen.fillText('触碰', 512, 560);
});

function keepOff() {
  const front = printed(SIGN, 0.45);
  const edge = paint(0xc99a14, 0.5);
  const model = group(put(box(2.4, 1.7, 0.08, 0.02), [edge, edge, edge, edge, front, edge]), put(tube(0.07, 0.07, 2.4), IRON, [0, -0.9, -0.1]));
  for (const x of [-1.05, 1.05]) model.add(put(ball(0.06), IRON, [x, 0.7, 0.05]), put(ball(0.06), IRON, [x, -0.7, 0.05]));
  return { model: place(model, [0, 0, 0], [0, 0, 7]), from: [0.3, 0.15, 1] };
}

function terrarium() {
  const model = group(
    put(lathe([[0, -1.1], [0.85, -1.1], [0.95, -0.9], [0.95, -0.6], [0, -0.52]]), SOIL), put(tube(0.96, 0.9, 0.12), paint(0x9a8f80, 1),
      [0, -1.02, 0]),
    put(lathe([[0, 1.1], [0.42, 1.1], [0.48, 1.55], [0, 1.6]]), wood(0xc99a68)),
  );
  const roll = dice(53);
  for (let i = 0; i < 15; i += 1) {
    const turn = i * 2.4;
    const far = 0.1 + roll() * 0.5;
    const high = 0.35 + roll() * 0.85;
    const [x, z] = [Math.cos(turn) * far, Math.sin(turn) * far];
    model.add(put(rope([[x * 0.6, -0.6, z * 0.6], [x * 0.8, -0.6 + high * 0.5, z * 0.8], [x, -0.6 + high, z]], 0.022), LEAF));
    model.add(put(leaf(0.42, 0.17), paint(i % 3 ? 0x5fbf5a : 0x9adf6a, 0.5), [x, -0.68 + high, z],
      [roll() * 50 - 25, turn * 57.3, roll() * 70 - 35]));
  }
  for (let i = 0; i < 9; i += 1) model.add(put(ball(0.12 + roll() * 0.12, 16, 12), paint(0x4d7a3a, 1),
    [Math.cos(i * 2) * 0.6, -0.56, Math.sin(i * 2) * 0.6]));
  model.add(put(lathe([[0, -1.18], [0.95, -1.16], [1.08, -0.95], [1.08, 0.4], [0.9, 0.85], [0.52, 1.05], [0.5, 1.25], [0.56, 1.28]]),
    glass(0xcdf5e4, 0.2)));
  return { model, from: [0.35, 0.3, 1] };
}

function ripple() {
  const shape = warp(new THREE.RingGeometry(0.001, 2, 160, 160), (x, y) => {
    const far = Math.hypot(x, y);
    return [x, y, Math.cos(far * 9.5) * 0.13 * (1 - far / 2.3) * Math.min(1, (2 - far) * 4)];
  });
  const water = new THREE.MeshPhysicalMaterial({ color: 0x2a93d8, roughness: 0.06, metalness: 0.35, clearcoat: 1, emissive: 0x0c4a8c,
    emissiveIntensity: 0.6, side: THREE.DoubleSide });
  const model = group(put(shape, water, [0, 0, 0], [-90, 0, 0]),
    put(lathe([[0, -0.2], [0.17, -0.12], [0.2, 0.02], [0.1, 0.22], [0, 0.5]]), water, [0, 0.85, 0]));
  return { model, from: [0.2, 0.8, 1] };
}

function herbalTea() {
  const tea = new THREE.MeshPhysicalMaterial({ color: 0x2c1206, roughness: 0.05, clearcoat: 1 });
  const bowl = lathe([[0.5, -0.75], [0.55, -0.6], [0.9, -0.4], [1.25, 0.1], [1.4, 0.62], [1.34, 0.64], [1.18, 0.12], [0.85, -0.32], [0, -0.45]]);
  const model = group(put(bowl, paint(0xe6ecef, 0.15)), put(new THREE.CircleGeometry(1.29, 72), tea, [0, 0.4, 0], [-90, 0, 0]));
  model.add(put(ring(1.37, 0.035), paint(0x2f62a8, 0.2), [0, 0.62, 0], [90, 0, 0]),
    put(ring(1.21, 0.025), paint(0x2f62a8, 0.2), [0, 0.02, 0], [90, 0, 0]));
  model.add(around(10, () => put(leaf(0.34, 0.12), paint(0x2f62a8, 0.2), [1.3, 0.14, 0], [-20, 90, 0])));
  const roll = dice(59);
  for (let i = 0; i < 7; i += 1) model.add(put(leaf(0.4, 0.13), paint(i % 2 ? 0x7a5a2a : 0x5a7034, 0.8),
    [roll() * 1.4 - 0.7, 0.42, roll() * 1.4 - 0.7], [-88, 0, roll() * 360]));
  return { model, from: [0.3, 0.65, 1] };
}

function suitcase() {
  const hide = paint(0x8a4f2a, 0.6, { bumpScale: 2 });
  const trim = paint(0x4a2814, 0.6);
  const model = group(put(box(2.6, 0.6, 1.8, 0.14), hide, [0, -0.3, 0]), put(box(2.64, 0.1, 1.84, 0.05), trim, [0, -0.04, 0]));
  const lid = group(put(box(2.6, 0.45, 1.8, 0.14), hide, [0, 0.22, 0.9]), put(box(2.64, 0.1, 1.84, 0.05), trim, [0, 0.02, 0.9]),
    put(box(0.7, 0.08, 0.1), trim, [0, 0.1, 1.9]));
  for (const x of [-0.8, 0.8]) {
    lid.add(put(box(0.16, 0.5, 1.84, 0.04), trim, [x, 0.22, 0.9]), put(box(0.26, 0.2, 0.08), BRASS, [x, 0.04, 1.84]));
    model.add(put(box(0.26, 0.22, 0.08), BRASS, [x, -0.16, 0.94]));
  }
  model.add(place(lid, [0, 0.05, -0.9], [-24, 0, 0]));
  const cloths = [0xf0f2f5, 0xc23b3f, 0x3f6fa8, 0xe3b04a, 0x4f8a5a];
  cloths.forEach((color, i) => {
    const drape = warp(new THREE.PlaneGeometry(0.62, 1.5, 24, 40), (x, y) => [x + Math.sin(y * 4 + i) * 0.05, y, Math.sin(x * 11 + i * 2) * 0.06]);
    const spots = drape.attributes.position;
    for (let k = 0; k < spots.count; k += 1) {
      const run = 0.75 - spots.getY(k);
      const past = Math.max(0, run - 0.75);
      spots.setXYZ(k, spots.getX(k), 0.2 + spots.getZ(k) - past * 0.85, 0.2 + Math.min(run, 0.75) + past * 0.25);
    }
    drape.computeVertexNormals();
    model.add(put(drape, paint(color, 0.95), [(i - 2) * 0.48, i % 2 ? 0.06 : 0, i === 2 ? 0.12 : 0]));
  });
  return { model, from: [0.45, 0.5, 1] };
}

const CARD = sheet(1024, 640, (pen) => {
  pen.fillStyle = '#f3ead2';
  pen.fillRect(0, 0, 1024, 640);
  pen.strokeStyle = '#7c4a2a';
  pen.lineWidth = 10;
  pen.strokeRect(28, 28, 968, 584);
  for (let i = 0; i < 6; i += 1) {
    const [x, y] = [190 + (i % 3) * 322, 200 + Math.floor(i / 3) * 250];
    pen.lineWidth = 6;
    pen.strokeStyle = '#7c4a2a';
    pen.beginPath();
    pen.arc(x, y, 100, 0, Math.PI * 2);
    pen.stroke();
    if (i > 1) continue;
    pen.save();
    pen.translate(x, y);
    pen.rotate(i ? 0.25 : -0.3);
    pen.strokeStyle = '#c8262c';
    pen.lineWidth = 14;
    pen.beginPath();
    pen.arc(0, 0, 80, 0, Math.PI * 2);
    pen.stroke();
    pen.fillStyle = '#c8262c';
    pen.font = 'bold 92px "Microsoft YaHei"';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillText('到', 0, 4);
    pen.restore();
  }
});

function stamp() {
  const edge = paint(0xe0d4b4, 0.8);
  const card = put(box(2.6, 1.62, 0.04, 0.01), [edge, edge, edge, edge, printed(CARD), edge], [0, 0, 0], [-90, 0, 0]);
  const handle = lathe([[0, 0], [0.4, 0], [0.42, 0.12], [0.36, 0.2], [0.16, 0.34], [0.13, 0.7], [0.26, 0.95], [0.2, 1.16], [0, 1.2]]);
  const model = group(card, put(handle, wood(0x9a4a2c, { roughness: 0.3 }), [0.82, 0.08, -0.35]),
    put(tube(0.4, 0.4, 0.07), paint(0xc8262c, 0.7), [0.82, 0.05, -0.35]));
  return { model, from: [0.15, 1, 0.9] };
}

const LUCK = sheet(640, 960, (pen) => {
  pen.fillStyle = '#c3202a';
  pen.fillRect(0, 0, 640, 960);
  pen.strokeStyle = '#f0c04a';
  pen.lineWidth = 12;
  pen.strokeRect(34, 34, 572, 892);
  pen.beginPath();
  pen.arc(320, 540, 170, 0, Math.PI * 2);
  pen.stroke();
  pen.fillStyle = '#f0c04a';
  pen.font = 'bold 210px KaiTi';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.fillText('福', 320, 548);
});

function coin() {
  const edge = paint(0x9c1620, 0.7);
  const pack = group(put(box(1.6, 2.4, 0.1, 0.03), [edge, edge, edge, edge, printed(LUCK, 0.55), edge]),
    put(cut([[-0.8, 1.2], [0.8, 1.2], [0.5, 0.62], [-0.5, 0.62]], 0.03, 0.01), edge, [0, 0, 0.07]));
  pack.add(put(tube(0.17, 0.17, 0.05), BRASS, [0, 0.66, 0.11], [90, 0, 0]));
  const model = group(place(pack, [0, 0, 0], [0, 0, -12]));
  for (const [x, y, turn] of [[-0.85, -1.1, 20], [-0.45, -1.35, -15], [0.95, -1.2, 40]]) model.add(put(tube(0.28, 0.28, 0.06), BRASS,
    [x, y, 0.35], [70, turn, 0]));
  return { model, from: [0.25, 0.2, 1] };
}

function spareKey() {
  const black = paint(0x1a1f29, 0.3);
  const fob = cut([[-0.5, -0.75], [0.5, -0.75], [0.62, -0.4], [0.62, 0.6], [0.4, 0.95], [-0.4, 0.95], [-0.62, 0.6], [-0.62, -0.4]], 0.24, 0.08);
  const teeth = cut([[-0.14, 0], [0.14, 0], [0.14, -1.4], [0, -1.6], [-0.14, -1.45], [-0.06, -1.3], [-0.14, -1.15], [-0.05, -1],
    [-0.14, -0.85], [-0.07, -0.7], [-0.14, -0.55]], 0.07, 0.02);
  const model = group(put(fob, black), put(teeth, IRON, [0, -0.8, 0]), put(ring(0.34, 0.05), IRON, [0, 1.25, 0]));
  for (const [y, color] of [[0.45, 0x5a6678], [0.05, 0x5a6678], [-0.35, 0xb3262c]]) model.add(put(tube(0.17, 0.17, 0.06), paint(color, 0.4),
    [0, y, 0.2], [90, 0, 0]));
  model.add(put(box(0.5, 0.9, 0.05, 0.1), paint(0xd9a545, 0.5), [0.42, 1.75, 0.05], [0, 0, -25]));
  return { model: place(model, [0, 0, 0], [0, 14, -30]), from: [0.3, 0.25, 1] };
}

export const TRINKETS = {
  daypack,
  compost,
  ash,
  sandbag,
  helmet,
  popsicle,
  keep_off: keepOff,
  terrarium,
  ripple,
  clown_nose: () => {
    const red = new THREE.MeshPhysicalMaterial({ color: 0xe01f26, roughness: 0.18, clearcoat: 1 });
    const model = group(put(ball(1), red),
      put(rope([[-0.95, 0, -0.2], [-1.5, 0.3, -1], [0, 0.6, -1.7], [1.5, 0.3, -1], [0.95, 0, -0.2]], 0.03), paint(0xf4f4f4, 0.6)));
    return { model, from: [0.35, 0.3, 1] };
  },
  herbal_tea: herbalTea,
  suitcase,
  stamp,
  coin,
  spare_key: spareKey,
};
