/** 房间物件第三批：密码环、举牌、书、铃、麦田、花盆、机械爪、信封、钟、铁门这些。 */
import * as THREE from 'three';
import { around, ball, box, cut, dice, group, lathe, metal, paint, place, printed, put, ring, rope, sheet, tube, warp, wood } from './kit.js';

const IRON = metal(0x8d97a5, 0.35);
const DARK = metal(0x2c333f, 0.5);
const BRASS = metal(0xd9a545, 0.28);
const PAPER = paint(0xf0e6cf, 0.85);
const LEAF = paint(0x58a84a, 0.6);
const FRONT = [0, 0, 1];
const flatly = (radius, center = [0, 0, 0]) => ({ from: FRONT, flat: true, frame: { center, radius } });

const SIGNS = [
  [[0, 0.16], [0.14, -0.1], [-0.14, -0.1]], [[-0.12, 0.12], [0.12, 0.12], [0.12, -0.12], [-0.12, -0.12]],
  [[0, 0.17], [0.12, 0], [0, -0.17], [-0.12, 0]], [[-0.05, 0.16], [0.05, 0.16], [0.05, 0.05], [0.16, 0.05], [0.16, -0.05], [0.05, -0.05],
    [0.05, -0.16],
    [-0.05, -0.16], [-0.05, -0.05], [-0.16, -0.05], [-0.16, 0.05], [-0.05, 0.05]],
];

/** 三圈同心、同一镜头，每圈五种符号，72 度一格，零号在正上方。第五种是圆环。 */
function dialRing(index) {
  const middle = [1.72, 1.17, 0.62][index];
  const disc = new THREE.RingGeometry(middle - 0.25, middle + 0.25, 120);
  const model = group(put(disc, metal([0x55616f, 0x465160, 0x384250][index], 0.45), [0, 0, 0]));
  for (const side of [-0.25, 0.25]) model.add(put(ring(middle + side, 0.035), BRASS));
  for (let i = 0; i < 5; i += 1) {
    const turn = -(i / 5) * Math.PI * 2;
    const at = [-Math.sin(turn) * middle, Math.cos(turn) * middle, 0.05];
    const sign = i < 4 ? cut(SIGNS[i], 0.05, 0.015) : ring(0.12, 0.035);
    model.add(put(sign, BRASS, at, [0, 0, turn * 57.2958]));
  }
  return { model, ...flatly(2.05) };
}

function paddle() {
  const face = put(tube(0.85, 0.85, 0.1), paint(0xf3ead6, 0.5), [0, 0.8, 0], [90, 0, 0]);
  const model = group(face, put(ring(0.85, 0.08), paint(0x9c2a2e, 0.4), [0, 0.8, 0]), put(box(0.2, 1.7, 0.12, 0.05), wood(0x8a4a2c), [0, -0.85, 0]));
  return { model, from: [0.1, 0.1, 1] };
}

const TEXT = sheet(800, 1100, (pen) => {
  pen.fillStyle = '#efe4c8';
  pen.fillRect(0, 0, 800, 1100);
  const roll = dice(73);
  pen.fillStyle = 'rgba(70,48,30,.62)';
  for (let y = 130; y < 980; y += 38) {
    let x = 90;
    while (x < 640) {
      const wide = 24 + roll() * 70;
      pen.fillRect(x, y, wide, 9);
      x += wide + 16;
    }
  }
});

function leafOf(side) {
  const shape = new THREE.PlaneGeometry(1.6, 2.2, 40, 2);
  return warp(shape, (x, y) => {
    const out = (x + 0.8) / 1.6;
    return [side * (0.02 + out * 1.6), y, Math.sin(Math.min(1, out * 1.5) * Math.PI) * 0.2 + 0.18];
  });
}

const BOOK = { from: [0, 0.75, 1], frame: { center: [0, 0.05, 0.1], radius: 2.05 } };

function openBook() {
  const cover = paint(0x3a2a52, 0.6);
  const flat = group(put(box(3.5, 2.4, 0.1, 0.04), cover, [0, 0, -0.02]), put(box(0.2, 2.42, 0.14, 0.05), BRASS, [0, 0, -0.04]));
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i += 1) flat.add(put(leafOf(side), i === 5 ? printed(TEXT, 0.9) : PAPER, [side * (5 - i) * 0.008, 0, i * 0.018 - 0.08]));
    for (const y of [-1.14, 1.14]) flat.add(put(cut([[0, 0], [0.34, 0], [0, 0.34]], 0.05, 0.01), BRASS, [side * 1.72, y, 0.05],
      [0, side > 0 ? 180 : 0, y > 0 ? -90 : 0]));
  }
  return { model: place(flat, [0, 0, 0], [-90, 0, 0]), ...BOOK };
}

function page() {
  const shape = warp(new THREE.PlaneGeometry(1.6, 2.2, 40, 40), (x, y) => [x, y, Math.sin(x * 2 + y) * 0.1]);
  return { model: put(shape, printed(TEXT, 0.9)), from: [0.1, 0.1, 1] };
}

const BELL = { from: [0.1, 0.05, 1], frame: { center: [0, 0, 0], radius: 1.9 } };

function bell() {
  const wall = lathe([[0, 1.1], [0.4, 1.06], [0.62, 0.85], [0.72, 0.4], [0.82, -0.2], [1.02, -0.7], [1.3, -0.98], [1.26, -1.06],
    [1.12, -0.96], [0.9, -0.6]]);
  const model = group(put(wall, metal(0xc48a3e, 0.3, { side: THREE.DoubleSide })), put(ring(0.24, 0.08), BRASS, [0, 1.32, 0]));
  for (const [size, y] of [[0.75, 0.4], [0.84, -0.2], [1.06, -0.72]]) model.add(put(ring(size, 0.035), BRASS, [0, y, 0], [90, 0, 0]));
  return { model, ...BELL };
}

function bellTongue() {
  const model = group(put(lathe([[0, -1.62], [0.2, -1.56], [0.3, -1.36], [0.24, -1.14], [0.08, -1], [0.06, 0.6], [0, 0.6]]), DARK));
  return { model, ...BELL };
}

function sickle() {
  const outer = [];
  const inner = [];
  for (let i = 0; i <= 24; i += 1) {
    const turn = 3.5 - (i / 24) * 3.6;
    outer.push([Math.cos(turn) * 1.3, Math.sin(turn) * 1.3]);
    inner.push([Math.cos(turn) * (1.3 - 0.36 * Math.sin((1 - i / 24) * 2.4 + 0.1)) + 0.02,
      Math.sin(turn) * (1.3 - 0.36 * Math.sin((1 - i / 24) * 2.4 + 0.1))]);
  }
  const model = group(
    put(cut([...outer, ...inner.reverse()], 0.05, 0.025), IRON), put(tube(0.13, 0.17, 1.7), wood(0x9a6236), [-1.4, -1.35, 0], [0, 0, -12]),
    put(tube(0.17, 0.17, 0.24), BRASS, [-1.24, -0.58, 0], [0, 0, -12]),
  );
  return { model, from: [0.15, 0.15, 1] };
}

/** 一丛麦子。lean 是整丛倒下的角度。 */
function wheat(lean) {
  const roll = dice(79);
  const straw = paint(0xd9a83c, 0.85);
  const grain = paint(0xf0c558, 0.7);
  const seed = warp(ball(0.075, 10, 8), (x, y, z) => [x * 0.75, y * 1.9, z * 0.75]);
  const model = new THREE.Group();
  for (let i = 0; i < 20; i += 1) {
    const stalk = new THREE.Group();
    const high = 2 + roll() * 0.5;
    stalk.add(put(tube(0.02, 0.03, high, 8), straw, [0, high / 2, 0]));
    for (let k = 0; k < 14; k += 1) stalk.add(put(seed, grain, [k % 2 ? 0.07 : -0.07, high + k * 0.055, (k % 3) * 0.03], [0, 0, k % 2 ? -24 : 24]));
    for (let k = 0; k < 4; k += 1) stalk.add(put(tube(0.002, 0.008, 0.6, 5), straw, [(k - 1.5) * 0.06, high + 0.95, 0], [0, 0, (1.5 - k) * 8]));
    model.add(place(stalk, [(roll() - 0.5) * 0.9, 0, (roll() - 0.5) * 0.6], [roll() * 16 - 8, 0, roll() * 30 - 15 - lean]));
  }
  return { model, from: [0.1, 0.25, 1], frame: { center: lean ? [-1.7, 0.6, 0] : [0, 1.5, 0], radius: lean ? 2.4 : 2 } };
}

const POT = { from: [0.2, 0.35, 1], frame: { center: [0, 1.1, 0], radius: 2.5 } };

function pot() {
  const clay = paint(0xb0603a, 0.8);
  const model = group(
    put(lathe([[0, -0.9], [0.62, -0.9], [0.9, 0.2], [1, 0.2], [1.02, 0.5], [0.88, 0.5], [0.84, 0.3]]),
      clay), put(lathe([[0, 0.38], [0.86, 0.32]]), paint(0x3a2618, 1)),
  );
  return { model, ...POT };
}

const blade = cut([[0, 0], [0.24, 0.28], [0.16, 0.6], [0, 0.8], [-0.16, 0.6], [-0.24, 0.28]], 0.01, 0.01, true);

function sprout() {
  const model = group(put(rope([[0, 0.3, 0], [0.04, 0.7, 0], [0, 1.1, 0]], 0.05), LEAF));
  for (const turn of [48, -48]) model.add(put(blade, LEAF, [0, 1.05, 0], [-15, 0, turn]));
  return { model, ...POT };
}

/** 结着牌的枝条：三根枝，每根挂一张牌背朝外的牌，牌面由网页叠上去也行。 */
function cardBranch() {
  const bark = paint(0x6b4a2e, 0.9);
  const model = group(put(rope([[0, 0.3, 0], [0.1, 1.1, 0], [-0.05, 1.9, 0], [0.1, 2.7, 0]], 0.08), bark));
  const card = [paint(0x1b2740, 0.5), paint(0xd9a545, 0.4)];
  for (const [x, y, from] of [[-1.05, 1.95, 1.1], [1.1, 1.75, 0.95], [0.15, 2.45, 2.6]]) {
    model.add(put(rope([[0.05, from, 0], [x * 0.6, y + 0.4, 0.1], [x, y + 0.32, 0.15]], 0.045), bark));
    model.add(put(box(0.62, 0.84, 0.04, 0.02), card[1], [x, y - 0.12, 0.2], [0, 0, x * -8]),
      put(box(0.52, 0.74, 0.05, 0.02), card[0], [x, y - 0.12, 0.21], [0, 0, x * -8]));
    for (const turn of [40, -30, 100]) model.add(place(put(blade, LEAF), [x * 0.75, y + 0.36, 0.1], [0, 0, turn], 0.45));
  }
  return { model, ...POT };
}

function claw() {
  const model = group(put(tube(0.2, 0.2, 1.6), IRON, [0, 1.6, 0]), put(tube(0.5, 0.62, 0.5), paint(0xd99a24, 0.5), [0, 0.7, 0]),
    put(tube(0.66, 0.66, 0.12), DARK, [0, 0.42, 0]));
  const finger = cut([[0, 0], [0.62, -0.2], [0.9, -0.9], [0.34, -1.65], [0.16, -1.6], [0.6, -0.9], [0.42, -0.42], [0, -0.26]], 0.24, 0.03);
  model.add(around(3, () => group(put(finger, IRON, [0.2, 0.42, 0]), put(tube(0.12, 0.12, 0.36), BRASS, [0.78, 0.14, 0], [90, 0, 0]))));
  return { model, from: [0.4, 0.1, 1] };
}

const MAIL = flatly(1.75);

function envelope() {
  const model = group(put(box(3, 2, 0.05, 0.02), PAPER));
  const fold = paint(0xe2d5b6, 0.85);
  model.add(put(cut([[-1.48, -0.98], [1.48, -0.98], [0, 0.14]], 0.02, 0.01), fold, [0, 0, 0.04]));
  model.add(put(cut([[-1.48, 0.98], [1.48, 0.98], [0, -0.2]], 0.03, 0.015), PAPER, [0, 0, 0.08]));
  return { model, ...MAIL };
}

function waxSeal(broken) {
  const wax = new THREE.MeshPhysicalMaterial({ color: 0xa3161f, roughness: 0.25, clearcoat: 0.8 });
  const roll = dice(83);
  const rim = [];
  for (let i = 0; i < 40; i += 1) rim.push([Math.cos(i * 0.157) * (0.44 + roll() * 0.05), Math.sin(i * 0.157) * (0.44 + roll() * 0.05)]);
  const half = (side) => {
    const crack = [[0.03, 0.5], [-0.05, 0.25], [0.06, 0.05], [-0.04, -0.2], [0.05, -0.5]];
    return cut([...crack, ...rim.filter(([x]) => x * side > 0.12).sort((a, b) => a[1] - b[1])], 0.1, 0.04);
  };
  const whole = group(put(cut(rim, 0.1, 0.05, true), wax), put(ring(0.3, 0.03), wax, [0, 0, 0.1]),
    put(cut([[0, 0.2], [0.17, 0], [0, -0.2], [-0.17, 0]], 0.05, 0.02), wax, [0, 0, 0.1]));
  const split = group(put(half(1), wax, [0.1, -0.03, 0], [0, 0, -9]), put(half(-1), wax, [-0.1, 0.03, 0], [0, 0, 8]));
  return { model: place(broken ? split : whole, [0, -0.2, 0.15]), ...MAIL };
}

const CLOCK = sheet(1024, 1024, (pen) => {
  pen.fillStyle = '#e9dfc4';
  pen.fillRect(0, 0, 1024, 1024);
  pen.translate(512, 512);
  pen.fillStyle = '#1c2230';
  pen.font = 'bold 92px Georgia';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((name, i) => {
    pen.save();
    pen.rotate(i * 0.5236);
    pen.fillText(name, 0, -372);
    pen.restore();
  });
  for (let i = 0; i < 60; i += 1) {
    pen.save();
    pen.rotate(i * 0.10472);
    pen.fillRect(-3, -482, 6, i % 5 ? 20 : 42);
    pen.restore();
  }
});

const DIAL = flatly(2.05);

function clockFace() {
  const model = group(put(new THREE.CircleGeometry(1.8, 96), printed(CLOCK, 0.6)), put(ring(1.88, 0.14), BRASS),
    put(ring(1.02, 0.02), DARK, [0, 0, 0.02]));
  return { model, ...DIAL };
}

function clockHand(long, wide, material) {
  const model = group(put(cut([[-wide, -0.3], [wide, -0.3], [wide * 1.6, long * 0.7], [0, long], [-wide * 1.6, long * 0.7]], 0.04, 0.01),
    material), put(ball(0.11), BRASS));
  return { model, ...DIAL };
}

function tuningFork() {
  const model = group(
    put(rope([[-0.4, 1.7, 0], [-0.4, 0.3, 0], [-0.3, -0.05, 0], [0, -0.22, 0], [0.3, -0.05, 0], [0.4, 0.3, 0], [0.4, 1.7, 0]], 0.13), IRON),
    put(tube(0.11, 0.13, 1.4), IRON, [0, -0.95, 0]), put(ball(0.18), IRON, [0, -1.7, 0]),
    put(ball(0.13), IRON, [-0.4, 1.7, 0]), put(ball(0.13), IRON, [0.4, 1.7, 0]),
  );
  return { model, from: [0.3, 0.15, 1] };
}

const WANTED = sheet(800, 1040, (pen) => {
  pen.fillStyle = '#d9c391';
  pen.fillRect(0, 0, 800, 1040);
  pen.fillStyle = '#2b2018';
  pen.font = 'bold 150px "Microsoft YaHei"';
  pen.textAlign = 'center';
  pen.fillText('悬赏', 400, 180);
  pen.fillStyle = 'rgba(60,44,32,.35)';
  pen.fillRect(190, 240, 420, 430);
  pen.fillStyle = '#2b2018';
  pen.beginPath();
  pen.arc(400, 400, 95, 0, Math.PI * 2);
  pen.fill();
  pen.beginPath();
  pen.ellipse(400, 670, 175, 160, 0, Math.PI, 0);
  pen.fill();
  for (const y of [760, 820, 880]) pen.fillRect(150, y, 500, 12);
  pen.strokeStyle = 'rgba(196,20,28,.9)';
  pen.lineWidth = 20;
  pen.beginPath();
  pen.ellipse(400, 455, 270, 250, 0.1, 0, Math.PI * 2);
  pen.stroke();
});

function poster() {
  const shape = warp(new THREE.PlaneGeometry(2, 2.6, 40, 40), (x, y) => [x, y, Math.sin(x * 3) * 0.03 + (y < -0.8 ? (-0.8 - y) * 0.35 : 0)]);
  return { model: group(put(shape, printed(WANTED, 0.95)), put(tube(0.07, 0.07, 0.1), IRON, [0, 1.18, 0.05], [90, 0, 0])), from: [0.12, 0.05, 1] };
}

function cash() {
  const model = new THREE.Group();
  for (let i = 0; i < 7; i += 1) {
    const at = [(i % 2) * 0.06, i * 0.26, (i % 3) * 0.05];
    model.add(put(box(2.1, 0.24, 1, 0.03), paint(i % 2 ? 0x86a583 : 0x7a9a78, 0.9), at, [0, i * 3 - 9, 0]));
    model.add(put(box(0.44, 0.255, 1.02, 0.03), paint(0xf0e6cf, 0.8), at, [0, i * 3 - 9, 0]));
  }
  return { model, from: [0.5, 0.5, 1] };
}

function bill() {
  const shape = warp(new THREE.PlaneGeometry(1.7, 2.6, 30, 40), (x, y) => [x, y, Math.sin(y * 3) * 0.05]);
  const stamp = put(ring(0.34, 0.03), paint(0xc4141c, 0.7), [0.35, -0.75, 0.08], [0, 0, 12]);
  return { model: group(put(shape, printed(TEXT, 0.9)), stamp,
    put(box(0.42, 0.09, 0.02, 0.01), paint(0xc4141c, 0.7), [0.35, -0.75, 0.09], [0, 0, 12])), from: [0.2, 0.1, 1] };
}

const SWORD = flatly(2.3);

function sword() {
  const model = group(
    put(cut([[-0.09, 0], [0.09, 0], [0.1, 2.7], [-0.02, 3], [-0.09, 2.85]], 0.04, 0.03), metal(0xd6e2ee, 0.12), [0, -0.9, 0]),
    put(box(0.62, 0.13, 0.22), DARK, [0, -0.95, 0]), put(tube(0.1, 0.1, 1), paint(0x7a1c24, 0.8), [0, -1.5, 0]), put(ball(0.13), DARK, [0, -2.03, 0]),
  );
  for (let i = 0; i < 7; i += 1) model.add(put(ring(0.1, 0.02), BRASS, [0, -1.95 + i * 0.14, 0], [78, 0, 0]));
  return { model: place(model, [0, 0, 0], [0, 0, -40]), ...SWORD };
}

function sheath() {
  const model = group(put(box(0.32, 3.2, 0.18, 0.08), paint(0x1a1f2b, 0.25), [0, 0.55, 0]));
  for (const y of [-0.95, 0.2, 2.05]) model.add(put(box(0.38, 0.2, 0.22, 0.05), y > 2 || y < 0 ? BRASS : paint(0xa3262b, 0.5), [0, y, 0]));
  return { model: place(model, [0, 0, 0], [0, 0, -40]), ...SWORD };
}

function gate(side) {
  const model = group(put(box(0.16, 4, 0.2), DARK, [0.08, 0, 0]), put(box(0.16, 4, 0.2), DARK, [1.92, 0, 0]));
  for (const y of [-1.92, 0, 1.92]) model.add(put(box(2, 0.16, 0.2), DARK, [1, y, 0]));
  for (let i = 1; i < 7; i += 1) model.add(put(tube(0.05, 0.05, 3.9), IRON, [i * 0.28, 0, 0]));
  for (const y of [-0.96, 0.96]) for (const turn of [44, -44]) model.add(put(box(2.5, 0.07, 0.06), IRON, [1, y, 0.08], [0, 0, turn]));
  model.add(put(box(0.14, 0.6, 0.24), BRASS, [0.1, -0.2, 0.12]));
  if (side < 0) model.scale.x = -1;
  return { model, ...flatly(2.05, [side, 0, 0]) };
}

export const ROOMS_B = {
  lock_ring_1: () => dialRing(0),
  lock_ring_2: () => dialRing(1),
  lock_ring_3: () => dialRing(2),
  paddle,
  book_open: openBook,
  book_page: page,
  bell_body: bell,
  bell_tongue: bellTongue,
  sickle,
  wheat_up: () => wheat(0),
  wheat_down: () => wheat(-72),
  pot,
  pot_sprout: sprout,
  pot_branch: cardBranch,
  claw,
  envelope,
  seal: () => waxSeal(false),
  seal_broken: () => waxSeal(true),
  clock_face: clockFace,
  clock_hour: () => clockHand(1.05, 0.055, DARK),
  clock_second: () => clockHand(1.6, 0.02, paint(0xc4262c, 0.4)),
  tuning_fork: tuningFork,
  poster,
  cash,
  bill,
  sword,
  sheath,
  gate_left: () => gate(-1),
  gate_right: () => gate(1),
};
