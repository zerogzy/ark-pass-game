/** 收藏品模型：随身的小物、钟表、纸和羽毛。 */
import * as THREE from 'three';
import { cube } from './furniture.js';
import { around, ball, box, cut, dice, glass, glow, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp } from './kit.js';

const GOLD = metal(0xe2b04e, 0.24);
const SILVER = metal(0xb9c2ce, 0.28);
const DARK = metal(0x343c48, 0.45);

function domino() {
  const row = new THREE.Group();
  const bone = paint(0xf0e8d6, 0.3);
  const spot = paint(0x15181f, 0.4);
  const lean = [78, 64, 50, 35, 20, 7, 0, 0];
  lean.forEach((turn, i) => {
    const tile = group(put(box(0.24, 1.7, 0.9, 0.06), bone, [0, 0.85, 0]), put(box(0.02, 0.03, 0.7, 0.005), spot, [0.125, 0.85, 0]));
    for (const [y, z] of [[1.25, 0.2], [1.25, -0.2], [0.45, 0], [0.65, 0.22], [0.25, -0.22]]) {
      const dot = put(ball(0.085, 16, 12), spot, [0.12, y, z]);
      dot.scale.x = 0.2;
      tile.add(dot);
    }
    row.add(place(tile, [i * 0.62 - 2, 0, 0], [0, 0, -turn]));
  });
  return { model: row, from: [0.9, 0.5, 0.9] };
}

const WOLF = [[0, -0.75], [0.2, -0.6], [0.28, -0.3], [0.58, -0.12], [0.5, 0.16], [0.62, 0.78], [0.24, 0.42], [0, 0.46], [-0.24, 0.42],
  [-0.62, 0.78], [-0.5, 0.16], [-0.58, -0.12], [-0.28, -0.3], [-0.2, -0.6]];

function wolfTag() {
  const plate = cut([[-0.8, -1.2], [0.8, -1.2], [1, -1], [1, 1], [0.8, 1.2], [-0.8, 1.2], [-1, 1], [-1, -1]], 0.12, 0.06);
  const tag = group(put(plate, metal(0x9aa2ac, 0.5)), put(cut(WOLF, 0.1, 0.03), metal(0x272d37, 0.5), [0, -0.05, 0.1]));
  for (const x of [-0.22, 0.22]) tag.add(put(cut([[-0.1, 0], [0.12, 0.07], [0.06, -0.05]], 0.05, 0.01), SILVER, [x, 0.05, 0.19],
    [0, x < 0 ? 0 : 180, 0]));
  const roll = dice(9);
  for (let i = 0; i < 16; i += 1) {
    tag.add(put(box(0.3 + roll() * 0.7, 0.014, 0.01, 0.004), SILVER, [roll() * 1.4 - 0.7, roll() * 2 - 1, 0.13], [0, 0, roll() * 60 - 40]));
  }
  tag.add(put(ring(0.14, 0.04), SILVER, [0, 1.25, 0.02]));
  for (let i = 0; i < 9; i += 1) tag.add(put(ball(0.07), SILVER, [i * 0.13 * (i % 2 ? 1 : 1) - 0.05, 1.42 + Math.sin(i * 0.5) * 0.35, 0]));
  return { model: place(tag, [0, 0, 0], [0, 12, 14]), from: [0.25, 0.2, 1] };
}

function monocle() {
  const links = [];
  for (let i = 0; i <= 30; i += 1) links.push([0.95 + i * 0.03 + Math.sin(i * 0.3) * 0.3, -0.35 - i * 0.065, Math.cos(i * 0.4) * 0.12]);
  const model = group(put(ring(1, 0.1), GOLD), put(tube(0.96, 0.96, 0.05), glass(0x9fd4ff, 0.35), [0, 0, 0], [90, 0, 0]),
    put(ring(0.12, 0.035), GOLD, [1.05, -0.35, 0]));
  links.forEach((at, i) => model.add(put(ring(0.055, 0.02), GOLD, at, [0, i % 2 ? 90 : 20, i * 25])));
  model.add(put(cut([[-0.55, 0.3], [-0.25, 0.62], [-0.16, 0.56], [-0.48, 0.24]], 0.02, 0), glow(0xffffff, 1.2), [0, 0, 0.05]));
  return { model, from: [0.35, 0.2, 1] };
}

function sandglass() {
  const bulb = lathe([[0.62, -1.2], [0.72, -0.95], [0.6, -0.5], [0.2, -0.14], [0.08, 0], [0.2, 0.14], [0.6, 0.5], [0.72, 0.95], [0.62, 1.2]]);
  const sand = paint(0xf2b45a, 0.95, { emissive: 0xa85a10, emissiveIntensity: 0.5 });
  const model = group(
    put(lathe([[0, 0.12], [0.16, 0.16], [0.56, 0.52], [0.66, 0.86], [0, 0.98]]), sand),
    put(lathe([[0, -1.18], [0.58, -1.18], [0.62, -1.05], [0, -0.72]]), sand), put(tube(0.03, 0.03, 0.9), sand, [0, -0.35, 0]), put(bulb,
      glass(0xdff0ff, 0.22)),
  );
  for (const y of [-1.3, 1.3]) model.add(put(lathe([[0, -0.1], [0.95, -0.1], [1, 0], [0.95, 0.1], [0, 0.1]]), GOLD, [0, y, 0]));
  model.add(around(3, () => put(tube(0.06, 0.06, 2.5), GOLD, [0.85, 0, 0])));
  // 倒放：一支往上的箭头绕着它
  model.add(put(ring(1.35, 0.05, Math.PI * 1.35), glow(0x6fc4ff, 2), [0, 0, 0], [78, 0, 20]));
  return { model: place(model, [0, 0, 0], [0, 0, 14]), from: [0.3, 0.3, 1] };
}

function face(back, ink, hands) {
  return sheet(1024, 1024, (pen) => {
    pen.fillStyle = back;
    pen.fillRect(0, 0, 1024, 1024);
    pen.translate(512, 512);
    pen.fillStyle = ink;
    pen.font = 'bold 104px Georgia';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    for (let i = 1; i <= 12; i += 1) pen.fillText(String(i), Math.sin(i * 0.5236) * 382, -Math.cos(i * 0.5236) * 382);
    for (const [turn, long, wide, strong] of hands) {
      pen.save();
      pen.rotate((turn * Math.PI) / 180);
      pen.globalAlpha = strong;
      pen.fillRect(-wide / 2, -long, wide, long + 40);
      pen.restore();
    }
  });
}

function pocketWatch(texture, cracked) {
  const dial = put(new THREE.CircleGeometry(1, 80), printed(texture, 0.4), [0, 0, 0.17]);
  const watch = group(
    put(lathe([[0, -0.2], [0.8, -0.2], [1.1, -0.1], [1.16, 0.05], [1.12, 0.16], [1, 0.18]]), GOLD, [0, 0, 0], [90, 0, 0]),
    put(ring(1.08, 0.1), GOLD, [0, 0, 0.12]), dial, put(tube(0.13, 0.13, 0.26), GOLD, [0, 1.26, 0.05]),
    put(tube(0.2, 0.2, 0.16, 20), GOLD, [0, 1.42, 0.05]), put(ring(0.26, 0.05), GOLD, [0, 1.66, 0.05]),
  );
  for (let i = 0; i < 13; i += 1) watch.add(put(ring(0.12, 0.035), GOLD, [0.2 + i * 0.13, 1.8 - (i * i) * 0.016, 0.05],
    [0, i % 2 ? 80 : 10, i * -9]));
  if (cracked) {
    for (const spots of [[[0.1, 0.1], [0.4, 0.5], [0.5, 0.85]], [[0.1, 0.1], [0.5, -0.1], [0.95, 0]], [[0.4, 0.5], [0.75, 0.5]]]) {
      watch.add(put(rope(spots.map(([x, y]) => [x, y, 0.19]), 0.012), paint(0xffffff, 0.2)));
    }
  }
  return { model: place(watch, [0, 0, 0], [0, 0, 12]), from: [0.3, 0.2, 1] };
}

const fast = [[95, 330, 20, 0.12], [110, 330, 20, 0.2], [125, 330, 20, 0.35], [140, 330, 20, 1], [30, 220, 28, 0.25], [40, 220, 28, 1]];
const still = [[0, 330, 20, 1], [180, 230, 30, 1]];

function tassel() {
  const faded = paint(0xb0524a, 0.95);
  const jade = new THREE.MeshPhysicalMaterial({ color: 0x8fc7a2, roughness: 0.15, clearcoat: 1 });
  const model = group(
    put(rope([[0, 2.2, 0], [-0.25, 1.9, 0], [0, 1.5, 0], [0.25, 1.9, 0], [0, 2.2, 0]], 0.05), faded), put(ring(0.3, 0.12), jade, [0, 1.12, 0]),
    put(lathe([[0, 0], [0.16, 0.04], [0.24, 0.2], [0.16, 0.36], [0, 0.42]]), GOLD, [0, 0.35, 0]), put(rope([[0, 1.5, 0], [0, 0.7, 0]], 0.05), faded),
  );
  const roll = dice(13);
  for (let i = 0; i < 90; i += 1) {
    const turn = roll() * 6.283;
    const wide = Math.sqrt(roll());
    const thread = paint(i % 3 ? 0xb0524a : 0xc98a78, 1);
    model.add(put(rope([[Math.cos(turn) * wide * 0.14, 0.4, Math.sin(turn) * wide * 0.14],
      [Math.cos(turn) * wide * 0.3, -0.6, Math.sin(turn) * wide * 0.3],
      [Math.cos(turn) * wide * 0.34 + 0.12, -1.9 - roll() * 0.3, Math.sin(turn) * wide * 0.34]], 0.022), thread));
  }
  return { model: place(model, [0, 0, 0], [0, 0, -16]), from: [0.2, 0.15, 1] };
}

function spring() {
  const spots = [];
  for (let i = 0; i <= 160; i += 1) {
    const size = 0.2 + i * 0.0052;
    spots.push([Math.cos(i * 0.2) * size, Math.sin(i * 0.2) * size, 0]);
  }
  const wing = cut([[0, 0.12], [0.3, 0.45], [0.75, 0.4], [0.85, 0], [0.75, -0.4], [0.3, -0.45], [0, -0.12], [-0.3, -0.45], [-0.75, -0.4], [-0.85, 0],
    [-0.75, 0.4], [-0.3, 0.45]], 0.12, 0.04, true);
  const drum = group(
    put(tube(1.15, 1.15, 0.5), DARK, [0, 0, 0], [90, 0, 0]), put(ring(1.15, 0.1), GOLD, [0, 0, 0.27]), put(ring(1.15, 0.1), GOLD, [0, 0, -0.27]),
    put(rope(spots, 0.04), SILVER, [0, 0, 0.3]),
  );
  for (const side of [-1, 1]) {
    drum.add(put(tube(0.1, 0.1, 1), GOLD, [0, 0, side * 0.65], [90, 0, 0]), put(wing, GOLD, [0, 0, side * 1.3], [0, 0, side * 25]));
  }
  return { model: drum, from: [0.95, 0.45, 0.8] };
}

function crown() {
  const paper = paint(0xf3c14a, 0.85);
  const model = new THREE.Group();
  for (let i = 0; i < 10; i += 1) {
    const turn = (i / 10) * 360;
    const angle = (turn * Math.PI) / 180;
    const fold = cut([[-0.36, 0], [0.36, 0], [0.36, 0.7], [0, 1.45], [-0.36, 0.7]], 0.02, 0.006);
    model.add(put(fold, i % 2 ? paper : paint(0xf8d97c, 0.85), [Math.sin(angle) * 1.05, 0, Math.cos(angle) * 1.05], [-7, turn, 0]));
    if (i % 2 === 0) model.add(put(cut([[0, -0.14], [0.11, 0], [0, 0.14], [-0.11, 0]], 0.03, 0.01), paint(0xd8383f, 0.7),
      [Math.sin(angle) * 1.09, 0.45, Math.cos(angle) * 1.09], [0, turn, 0]));
  }
  model.children.forEach((part) => { part.rotation.order = 'YXZ'; });
  return { model, from: [0.3, 0.5, 1] };
}

function vane() {
  const black = metal(0x2f3642, 0.4);
  const bird = cut([[-1.3, 0.55], [-0.9, 0.35], [-0.5, 0.1], [0, 0], [0.4, 0.15], [0.62, 0.6], [0.95, 0.75], [1.25, 0.62], [1, 0.95],
    [0.75, 1.1], [0.45, 1],
    [0.2, 0.7], [-0.2, 0.62], [-0.6, 0.85], [-1.1, 1.2], [-1.5, 1.25], [-1.35, 0.95], [-1.65, 0.85]], 0.08, 0.03);
  const model = group(
    put(bird, black, [0, 0.55, 0]), put(tube(0.05, 0.05, 3), black, [0, -0.6, 0]), put(box(3.2, 0.08, 0.08), GOLD, [0, 0.35, 0]),
    put(cut([[0, 0.24], [0.5, 0], [0, -0.24]], 0.06), GOLD, [1.6, 0.35, 0]), put(cut([[0, 0], [-0.4, 0.28], [-0.4, -0.28]], 0.06), GOLD,
      [-1.35, 0.35, 0]),
    put(ball(0.16), GOLD, [0, -0.1, 0]), put(box(2, 0.06, 0.06), black, [0, -0.75, 0]), put(box(0.06, 0.06, 2), black, [0, -0.75, 0]),
  );
  for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) model.add(put(ball(0.09), GOLD, [x, -0.75, z]));
  return { model, from: [0.45, 0.2, 1] };
}

function clapper() {
  const ice = new THREE.MeshPhysicalMaterial({ color: 0xbfe6ff, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.55,
    emissive: 0x2a78c8, emissiveIntensity: 0.35 });
  const model = group(put(lathe([[0, -1.3], [0.3, -1.24], [0.46, -0.95], [0.4, -0.62], [0.16, -0.42], [0.11, 0], [0.11, 1.2], [0, 1.2]]),
    GOLD), put(ring(0.24, 0.09), GOLD, [0, 1.4, 0]));
  const roll = dice(19);
  for (let i = 0; i < 15; i += 1) {
    const turn = i * 2.4;
    const long = 0.5 + roll() * 0.7;
    const high = 0.7 - i * 0.12;
    const wide = high < -0.4 ? 0.42 : 0.16;
    model.add(put(lathe([[0, -long], [0.05, -long * 0.6], [0.15, 0], [0, 0.12]], 7), ice, [Math.cos(turn) * wide, high, Math.sin(turn) * wide]));
  }
  model.add(put(warp(ball(0.58, 18, 12), (x, y, z) => [x * (0.95 + roll() * 0.16), y * (0.95 + roll() * 0.16), z]), ice, [0, -0.9, 0]));
  return { model: place(model, [0, 0, 0], [0, 0, 18]), from: [0.3, 0.15, 1] };
}

/** 羽毛：一根弯的羽轴，两边排细丝，中间留几道裂口。 */
function plume(color, tip) {
  const model = new THREE.Group();
  const spine = (t) => [Math.sin(t * 1.5) * 0.5, t * 3 - 1.5, 0];
  model.add(put(rope([0, 0.25, 0.5, 0.75, 1].map((t) => spine(t * 1.02 - 0.12)), 0.035), paint(0xf5efe0, 0.5)));
  const roll = dice(29);
  for (let i = 0; i < 260; i += 1) {
    const t = 0.16 + (i / 260) * 0.84;
    const side = i % 2 ? 1 : -1;
    const wide = Math.sin(Math.min(1, (t - 0.1) * 1.15) * Math.PI) ** 0.6 * 0.62 + 0.04;
    const [x, y] = spine(t);
    const gap = Math.sin(t * 40 + side) > 0.93 ? 0.6 : 1;
    const end = [x + side * wide * gap, y + 0.42 + roll() * 0.05, 0.1 + roll() * 0.04];
    const hair = rope([[x, y, 0], [x + side * wide * 0.55, y + 0.14, 0.08], end], 0.012);
    model.add(put(hair, paint(t > 0.75 ? tip : color, 0.85)));
  }
  return model;
}

export const KEEPSAKES = {
  domino,
  wolf_tag: wolfTag,
  monocle,
  sandglass,
  watch: () => pocketWatch(face('#f4eeda', '#1b1f28', fast), false),
  stopped_watch: () => pocketWatch(face('#f08a3a', '#3a1408', still), true),
  tassel,
  spring,
  crown,
  vane,
  clapper,
  bone_dice: () => {
    const bone = paint(0xd9c9a4, 0.6, { bumpScale: 3 });
    const ink = paint(0x2a1a14, 0.7);
    return { model: group(place(cube(4, 2, 1, bone, ink), [-1.1, 0, 0], [0, 18, 0]),
      place(cube(6, 5, 3, bone, ink), [1.35, -0.1, 0.9], [0, -24, 0])), from: [0.3, 0.8, 1] };
  },
  feather: () => ({ model: place(plume(0xf4f7fc, 0xffffff), [0, 0, 0], [0, 0, -30]), from: [0.1, 0.1, 1] }),
  bookmark: () => {
    const model = place(plume(0x3d7fc4, 0x9fd8ff), [0, 0, 0], [0, 0, 0]);
    model.add(put(ring(0.12, 0.035), GOLD, [-0.12, -1.95, 0]), put(ball(0.11), GOLD, [-0.12, -2.16, 0]));
    for (let i = 0; i < 14; i += 1) model.add(put(rope([[-0.12, -2.2, 0], [-0.12 + (i - 7) * 0.02, -2.6, 0.02],
      [-0.12 + (i - 7) * 0.03, -3, 0]], 0.018), paint(0xc9a04a)));
    return { model: place(model, [0, 0, 0], [0, 0, -24]), from: [0.1, 0.1, 1] };
  },
  shimenawa: () => {
    const straw = paint(0xd9bd7c, 0.95);
    const model = new THREE.Group();
    for (let k = 0; k < 3; k += 1) {
      const spots = [];
      for (let i = 0; i <= 80; i += 1) {
        const x = i / 40 - 1;
        const thick = 0.24 * (1 - Math.abs(x) * 0.55);
        const turn = i * 0.36 + k * 2.094;
        spots.push([x * 2, x * x * 0.8 + Math.cos(turn) * thick, Math.sin(turn) * thick]);
      }
      model.add(put(rope(spots, 0.17), straw));
    }
    for (const x of [-1.05, 0, 1.05]) {
      const top = x * x * 0.2 - 0.3;
      const strip = [[0, 0], [0.32, 0], [0.32, -0.42], [0.56, -0.42], [0.56, -0.9], [0.8, -0.9], [0.8, -1.4], [0.42, -1.4], [0.42, -1],
        [0.18, -1], [0.18, -0.52], [0, -0.52]];
      model.add(put(cut(strip.map(([u, v]) => [u - 0.38, v]), 0.02, 0.004), paint(0xfafafa, 0.8), [x, top, 0.3], [6, x * 10, 0]));
    }
    return { model, from: [0.15, 0.1, 1] };
  },
};
