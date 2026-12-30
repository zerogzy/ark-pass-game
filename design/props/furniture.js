/** 房间里能玩的物件：箱子、拍卖锤、转盘、骰子、保险柜、杯子、牌背。 */
import * as THREE from 'three';
import {
  ball, box, cut, dice, glow, group, lathe, metal, paint, place, printed, put, ring, sheet, tube, wood,
} from './kit.js';

const IRON = metal(0x6d7480, 0.42);
const BRASS = metal(0xd9a545, 0.3);
const DARK = metal(0x2c3340, 0.45);
const BOARD = wood(0xb07a4c);

// 箱子三张用同一个镜头，舞台能直接换图
const CHEST = { center: [0, 0.95, 0], radius: 2.05 };

function chestBody() {
  const body = group(
    put(box(2.4, 0.16, 1.5), BOARD, [0, 0.08, 0]),
    put(box(2.4, 1.1, 0.14), BOARD, [0, 0.62, 0.7]),
    put(box(2.4, 1.1, 0.14), BOARD, [0, 0.62, -0.7]),
    put(box(0.14, 1.1, 1.4), BOARD, [1.13, 0.62, 0]),
    put(box(0.14, 1.1, 1.4), BOARD, [-1.13, 0.62, 0]),
    put(box(2.5, 0.14, 0.1), IRON, [0, 1.12, 0.76]),
    put(box(2.5, 0.14, 0.1), IRON, [0, 0.1, 0.76]),
    put(box(0.1, 0.14, 1.6), IRON, [1.2, 1.12, 0]),
    put(box(0.1, 0.14, 1.6), IRON, [1.2, 0.1, 0]),
  );
  for (const x of [-1.02, 1.02]) {
    body.add(put(box(0.22, 1.2, 0.08), IRON, [x, 0.6, 0.78]));
    for (const y of [0.25, 0.6, 0.95]) body.add(put(ball(0.05), BRASS, [x, y, 0.83]));
  }
  for (const z of [-0.62, 0.62]) body.add(put(box(0.08, 1.2, 0.22), IRON, [1.21, 0.6, z]));
  body.add(put(ring(0.2, 0.04), BRASS, [1.27, 0.6, 0], [0, 90, 0]));
  return body;
}

function chestLid() {
  const lid = new THREE.Group();
  const shell = new THREE.CylinderGeometry(0.76, 0.76, 2.4, 48, 1, false, -Math.PI / 2, Math.PI);
  lid.add(place(new THREE.Mesh(shell, wood(0xb07a4c, { side: THREE.DoubleSide })), [0, 0, 0], [0, 0, 90]));
  for (const x of [-1.02, 0, 1.02]) {
    const strap = new THREE.CylinderGeometry(0.8, 0.8, 0.22, 48, 1, false, -Math.PI / 2, Math.PI);
    lid.add(put(strap, metal(0x6d7480, 0.42, { side: THREE.DoubleSide }), [x, 0, 0], [0, 0, 90]));
  }
  lid.children.forEach((part) => { part.rotation.order = 'YXZ'; });
  lid.add(put(box(2.5, 0.12, 0.1), IRON, [0, 0.02, 0.77]));
  lid.add(put(box(0.46, 0.5, 0.1), BRASS, [0, -0.08, 0.84]));
  lid.add(put(tube(0.07, 0.07, 0.05), DARK, [0, -0.06, 0.9], [90, 0, 0]));
  return lid;
}

function gold() {
  const roll = dice(5);
  const heap = new THREE.Group();
  for (let i = 0; i < 120; i += 1) {
    const x = (roll() - 0.5) * 2;
    const z = (roll() - 0.5) * 1.1;
    const y = 0.75 + (1 - Math.abs(x)) * 0.3 + roll() * 0.1;
    heap.add(put(tube(0.13, 0.13, 0.035, 24), BRASS, [x, y, z], [roll() * 70 - 35, 0, roll() * 70 - 35]));
  }
  return heap;
}

function wreck() {
  const roll = dice(23);
  const burst = new THREE.Group();
  const scorched = wood(0x6b4630);
  for (let i = 0; i < 34; i += 1) {
    const turn = roll() * Math.PI * 2;
    const far = 0.5 + roll() * 1.2;
    const high = 0.7 + roll() * 1.7;
    burst.add(put(box(0.12 + roll() * 0.2, 0.3 + roll() * 0.8, 0.07, 0.01), i % 4 ? scorched : IRON,
      [Math.cos(turn) * far, high, Math.sin(turn) * far * 0.8], [roll() * 180, roll() * 180, roll() * 180]));
  }
  for (let i = 0; i < 40; i += 1) {
    const turn = roll() * Math.PI * 2;
    const far = roll() * 1.6;
    burst.add(put(ball(0.02 + roll() * 0.04, 8, 6), glow(0xff8a2a, 4), [Math.cos(turn) * far, 0.7 + roll() * 2, Math.sin(turn) * far]));
  }
  for (const [x, turn] of [[-0.8, 18], [0, 4], [0.7, -14]]) {
    burst.add(put(box(0.7, 0.9, 0.12, 0.01), scorched, [x, 0.45, 0.68], [turn * 0.6, 0, turn]));
  }
  burst.add(put(box(2.3, 0.14, 1.4), scorched, [0, 0.07, 0]));
  burst.add(put(ball(0.5), glow(0xff6a1c, 3), [0, 0.35, 0]));
  return burst;
}

function chest(stage) {
  if (stage === 'burst') return { model: wreck(), frame: CHEST };
  const lid = place(chestLid(), [0, 1.2, 0]);
  if (stage === 'closed') return { model: group(chestBody(), lid), frame: CHEST };
  const hinge = place(group(place(lid, [0, 0, 0.76])), [0, 1.2, -0.76], [-68, 0, 0]);
  return { model: group(chestBody(), hinge, gold()), frame: CHEST };
}

/** 会咬人的箱子：箱身、箱盖、牙各一张，镜头和宝箱一样，叠起来就是张开嘴的样子。 */
export function bitingChest() {
  const teeth = new THREE.Group();
  const ivory = paint(0xf2e8d0, 0.3);
  for (let i = 0; i < 9; i += 1) {
    const x = (i - 4) * 0.26;
    const long = i % 2 ? 0.34 : 0.46;
    teeth.add(put(lathe([[0.12, 0], [0.09, long * 0.5], [0, long]], 10), ivory, [x, 1.16, 0.72], [8, 0, 0]));
    if (i < 8) teeth.add(put(lathe([[0.11, 0], [0.08, 0.2], [0, 0.4]], 10), ivory, [x + 0.13, 1.94, 0.42], [172, 0, 0]));
  }
  const mouth = put(box(2.1, 0.1, 1.25), glow(0x7a1016, 0.8), [0, 1.02, 0]);
  const tongue = put(cut([[-0.4, 0], [0.4, 0], [0.42, 1.1], [0.2, 1.4], [-0.2, 1.4], [-0.42, 1.1]], 0.1, 0.06), paint(0xc23a4a, 0.25),
    [0, 1.14, 0], [98, 0, 0]);
  const hinge = place(group(place(chestLid(), [0, 0, 0.76])), [0, 1.2, -0.76], [-38, 0, 0]);
  return {
    mimic_body: () => ({ model: group(chestBody(), mouth), frame: CHEST }),
    mimic_lid: () => ({ model: hinge, frame: CHEST }),
    mimic_teeth: () => ({ model: group(teeth, tongue), frame: CHEST }),
  };
}

function gavel() {
  const head = lathe([[0, -0.8], [0.4, -0.8], [0.44, -0.74], [0.44, -0.6], [0.36, -0.54], [0.36, -0.2], [0.4, -0.16],
    [0.4, 0.16], [0.36, 0.2], [0.36, 0.54], [0.44, 0.6], [0.44, 0.74], [0.4, 0.8], [0, 0.8]]);
  const handle = lathe([[0, 0], [0.12, 0.02], [0.15, 0.2], [0.1, 0.5], [0.09, 1.6], [0.11, 2.4], [0, 2.4]]);
  const polish = wood(0x7a3b22, { roughness: 0.3 });
  const hammer = group(put(head, polish, [0, 0, 0], [0, 0, 90]), put(handle, polish, [0, -2.5, 0]));
  for (const x of [-0.18, 0.18]) hammer.add(put(tube(0.41, 0.41, 0.06), BRASS, [x, 0, 0], [0, 0, 90]));
  return { model: place(hammer, [0, 0, 0], [0, 0, -38]), from: [0.35, 0.35, 1] };
}

function block() {
  const base = lathe([[0, 0], [1, 0], [1.05, 0.08], [0.95, 0.2], [0.9, 0.3], [0.8, 0.36], [0, 0.36]]);
  return { model: group(put(base, wood(0x7a3b22, { roughness: 0.3 })), put(tube(0.92, 0.92, 0.05), BRASS, [0, 0.22, 0])) };
}

/** 正对镜头的盘面，舞台直接转它；指针是另一张。八格颜色交替。 */
function wheel() {
  const colors = ['#8d2b2f', '#1f2c44', '#b98a2f', '#24493f', '#8d2b2f', '#1f2c44', '#b98a2f', '#24493f'];
  const face = sheet(1024, 1024, (pen) => {
    pen.translate(512, 512);
    colors.forEach((color, i) => {
      pen.fillStyle = color;
      pen.beginPath();
      pen.moveTo(0, 0);
      pen.arc(0, 0, 512, (i / 8) * Math.PI * 2, ((i + 1) / 8) * Math.PI * 2);
      pen.fill();
    });
  });
  const disc = group(
    put(new THREE.CircleGeometry(1.82, 96), printed(face, 0.5), [0, 0, 0.06]),
    put(ring(1.9, 0.13), BRASS),
    put(ring(0.5, 0.05), BRASS, [0, 0, 0.08]),
    put(tube(0.48, 0.48, 0.12), DARK, [0, 0, 0.08], [90, 0, 0]),
    put(ball(0.2), BRASS, [0, 0, 0.16]),
  );
  for (let i = 0; i < 8; i += 1) {
    const turn = (i / 8) * Math.PI * 2;
    disc.add(put(box(1.4, 0.05, 0.08, 0.02), BRASS, [Math.cos(turn) * 1.18, Math.sin(turn) * 1.18, 0.08], [0, 0, turn * 57.2958]));
    disc.add(put(ball(0.09), metal(0xf4ead2, 0.2), [Math.cos(turn) * 1.9, Math.sin(turn) * 1.9, 0.12]));
  }
  return { model: disc, from: [0, 0, 1], flat: true, frame: { center: [0, 0, 0], radius: 2.06 } };
}

function pointer() {
  const arrow = cut([[0, -0.7], [0.32, 0.2], [0.2, 0.5], [-0.2, 0.5], [-0.32, 0.2]], 0.16, 0.05);
  const model = group(put(arrow, metal(0xc43a35, 0.3)), put(ball(0.13), BRASS, [0, 0.22, 0.14]));
  return { model, from: [0, 0, 1], flat: true };
}

const PIPS = {
  1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]],
  5: [[-1, -1], [1, 1], [0, 0], [-1, 1], [1, -1]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]],
};

/** 骰子：朝上的点数是 top，另外两个看得见的面按真骰子的规矩排。 */
export function cube(top, front, side, body, pip) {
  const solid = group(put(box(2, 2, 2, 0.3), body));
  const face = (number, at) => PIPS[number].forEach(([u, v]) => {
    const size = number === 1 ? 0.3 : 0.2;
    solid.add(place(put(ball(size, 24, 16), pip), at(u * 0.52, v * 0.52)));
  });
  const flatten = (axis) => solid.children.slice(1).forEach((dot) => {
    if (dot.userData.done) return;
    dot.scale[axis] = 0.12;
    dot.userData.done = true;
  });
  face(top, (u, v) => [u, 0.995, v]);
  flatten('y');
  face(front, (u, v) => [u, v, 0.995]);
  flatten('z');
  face(side, (u, v) => [0.995, u, v]);
  flatten('x');
  return solid;
}

const SIDES = { 1: [2, 3], 2: [6, 3], 3: [2, 6], 4: [2, 1], 5: [1, 3], 6: [5, 3] };
const roll = (top) => () => ({
  model: cube(top, ...SIDES[top], paint(0xf2ead8, 0.28), top === 1 ? paint(0xb3202a, 0.3) : paint(0x1c2130, 0.3)),
  from: [0.55, 0.95, 1],
});

function vault(open) {
  const steel = metal(0x5d6a78, 0.4);
  const safe = group(
    put(box(2.4, 0.2, 2), steel, [0, 0.1, 0]), put(box(2.4, 0.2, 2), steel, [0, 2.5, 0]),
    put(box(0.2, 2.6, 2), steel, [-1.1, 1.3, 0]), put(box(0.2, 2.6, 2), steel, [1.1, 1.3, 0]),
    put(box(2.4, 2.6, 0.2), DARK, [0, 1.3, -0.9]),
  );
  const door = group(
    put(box(1.98, 2.18, 0.22), metal(0x76828f, 0.35), [0.99, 0, 0]),
    put(box(1.6, 1.8, 0.06), DARK, [0.99, 0, 0.12]),
    put(tube(0.36, 0.38, 0.14), steel, [0.7, 0.2, 0.2], [90, 0, 0]),
    put(tube(0.24, 0.26, 0.2), BRASS, [0.7, 0.2, 0.26], [90, 0, 0]),
    put(ball(0.12), DARK, [1.45, 0.2, 0.2]),
  );
  for (let i = 0; i < 3; i += 1) {
    door.add(put(box(1, 0.09, 0.09), BRASS, [1.45, 0.2, 0.3], [0, 0, i * 60]));
  }
  for (let i = 0; i < 12; i += 1) {
    const turn = (i / 12) * Math.PI * 2;
    door.add(put(box(0.025, 0.09, 0.03, 0.005), BRASS, [0.7 + Math.cos(turn) * 0.32, 0.2 + Math.sin(turn) * 0.32, 0.28],
      [0, 0, turn * 57.2958 - 90]));
  }
  safe.add(place(door, [-0.99, 1.3, 0.95], [0, open ? -112 : 0, 0]));
  if (open) {
    for (let i = 0; i < 9; i += 1) {
      const level = i < 5 ? 0 : i < 8 ? 1 : 2;
      const slot = i < 5 ? i - 2 : i < 8 ? i - 6 : 0;
      safe.add(put(box(0.34, 0.2, 0.8, 0.05), BRASS, [slot * 0.38, 0.32 + level * 0.21, 0.2]));
    }
    safe.add(put(box(2, 0.06, 1.6), steel, [0, 1.35, 0]), put(box(0.7, 0.4, 0.5), BOARD, [0.3, 1.6, 0.3]));
  }
  for (const x of [-0.95, 0.95]) safe.add(put(tube(0.14, 0.18, 0.16), DARK, [x, -0.06, 0.75]));
  return { model: safe, from: [0.5, 0.4, 1], frame: { center: [-0.25, 1.25, 0.25], radius: 2.5 } };
}

/** 倒扣的杯子，三只是同一张图；球单独一张。 */
function cup() {
  const wall = lathe([[0.62, 2.1], [0.72, 2.12], [0.76, 2.04], [0.8, 1.9], [1, 0.2], [1.08, 0.16], [1.1, 0.06], [1.04, 0], [0.96, 0.02]]);
  const model = group(
    put(wall, metal(0xb06a3a, 0.28, { side: THREE.DoubleSide })), put(tube(0.68, 0.68, 0.04), metal(0xb06a3a, 0.32), [0, 2.09, 0]),
    put(ring(0.94, 0.045), BRASS, [0, 0.75, 0], [90, 0, 0]), put(ring(0.86, 0.045), BRASS, [0, 1.4, 0], [90, 0, 0]),
  );
  return { model, from: [0.2, 0.32, 1] };
}

const BACK = sheet(768, 1024, (pen, wide, high) => {
  pen.fillStyle = '#111a2b';
  pen.fillRect(0, 0, wide, high);
  pen.strokeStyle = 'rgba(120,165,220,.22)';
  pen.lineWidth = 3;
  for (let i = -high; i < wide + high; i += 48) {
    pen.beginPath();
    pen.moveTo(i, 0);
    pen.lineTo(i + high, high);
    pen.moveTo(i, high);
    pen.lineTo(i + high, 0);
    pen.stroke();
  }
  pen.strokeStyle = '#d9a545';
  pen.lineWidth = 10;
  pen.strokeRect(38, 38, wide - 76, high - 76);
  pen.lineWidth = 3;
  pen.strokeRect(58, 58, wide - 116, high - 116);
  pen.translate(wide / 2, high / 2);
  pen.fillStyle = '#111a2b';
  pen.beginPath();
  pen.arc(0, 0, 190, 0, Math.PI * 2);
  pen.fill();
  for (const [size, line] of [[190, 8], [168, 3], [84, 5]]) {
    pen.lineWidth = line;
    pen.beginPath();
    pen.arc(0, 0, size, 0, Math.PI * 2);
    pen.stroke();
  }
  // 残响：一圈圈断开的弧
  pen.strokeStyle = '#8fc4ff';
  pen.lineWidth = 9;
  for (const [size, from] of [[108, 0.3], [128, 2.2], [148, 4.1]]) {
    pen.beginPath();
    pen.arc(0, 0, size, from, from + 3.4);
    pen.stroke();
  }
  pen.fillStyle = '#d9a545';
  pen.rotate(Math.PI / 4);
  pen.fillRect(-34, -34, 68, 68);
});

function cardBack() {
  const model = put(box(1.5, 2, 0.02, 0.01),
    [paint(0xd9d2c0), paint(0xd9d2c0), paint(0xd9d2c0), paint(0xd9d2c0), printed(BACK, 0.5), printed(BACK, 0.5)]);
  return { model, from: [0, 0, 1], flat: true, frame: { center: [0, 0, 0], radius: 1.02 } };
}

export const FURNITURE = {
  chest_closed: () => chest('closed'),
  chest_open: () => chest('open'),
  chest_burst: () => chest('burst'),
  gavel,
  gavel_block: block,
  wheel,
  wheel_pointer: pointer,
  dice_1: roll(1),
  dice_2: roll(2),
  dice_3: roll(3),
  dice_4: roll(4),
  dice_5: roll(5),
  dice_6: roll(6),
  safe_closed: () => vault(false),
  safe_open: () => vault(true),
  cup,
  cup_ball: () => ({ model: put(ball(0.5), paint(0xc02a30, 0.25)) }),
  card_back: cardBack,
};

