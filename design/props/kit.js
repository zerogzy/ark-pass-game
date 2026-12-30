/** 搭模型的零件：材质、贴图、常用形状。单位随意，镜头会自己对准。 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/** 固定的随机数，重画结果不变。 */
export function dice(seed = 7) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

export function sheet(width, height, draw, color = true) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  draw(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

const grain = sheet(512, 512, (pen) => {
  const roll = dice(3);
  pen.fillStyle = '#888';
  pen.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i += 1) {
    const tone = Math.floor(roll() * 255);
    pen.fillStyle = `rgba(${tone},${tone},${tone},.22)`;
    const size = 1 + roll() * 5;
    pen.fillRect(roll() * 512, roll() * 512, size * (1 + roll() * 3), size);
  }
}, false);

const planks = sheet(512, 512, (pen) => {
  const roll = dice(11);
  pen.fillStyle = '#b98a58';
  pen.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 700; i += 1) {
    pen.strokeStyle = `rgba(${40 + roll() * 60},${20 + roll() * 30},10,${0.08 + roll() * 0.22})`;
    pen.lineWidth = 0.5 + roll() * 2.4;
    const y = roll() * 512;
    pen.beginPath();
    pen.moveTo(0, y);
    pen.bezierCurveTo(170, y + roll() * 14 - 7, 340, y + roll() * 14 - 7, 512, y);
    pen.stroke();
  }
  pen.fillStyle = 'rgba(20,8,2,.85)';
  for (let y = 0; y < 512; y += 128) pen.fillRect(0, y, 512, 5);
});

export const metal = (color = 0x9aa4b0, rough = 0.38, more = {}) => new THREE.MeshStandardMaterial({
  color, metalness: 0.92, roughness: rough, roughnessMap: null, bumpMap: grain, bumpScale: 0.6, ...more,
});
export const paint = (color, rough = 0.55, more = {}) => new THREE.MeshStandardMaterial({
  color, metalness: 0.05, roughness: rough, bumpMap: grain, bumpScale: 0.5, side: THREE.DoubleSide, ...more,
});
export const wood = (color = 0xffffff, more = {}) => new THREE.MeshStandardMaterial({
  color, map: planks, bumpMap: planks, bumpScale: 2, roughness: 0.62, ...more,
});
export const glow = (color, power = 2.5) => new THREE.MeshStandardMaterial({
  color: 0x000000, emissive: color, emissiveIntensity: power,
});
export const glass = (color = 0xcfe8ff, opacity = 0.28) => new THREE.MeshPhysicalMaterial({
  color, transparent: true, opacity, roughness: 0.04, metalness: 0, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false,
});
export const printed = (texture, rough = 0.7) => new THREE.MeshStandardMaterial({
  map: texture, roughness: rough, bumpMap: grain, bumpScale: 0.4, side: THREE.DoubleSide,
});

/** 网格放到位：at 位置，turn 角度（度）。 */
export function put(shape, material, at = [0, 0, 0], turn = [0, 0, 0]) {
  const mesh = new THREE.Mesh(shape, material);
  return place(mesh, at, turn);
}

export function place(thing, at = [0, 0, 0], turn = [0, 0, 0], size = 1) {
  thing.position.set(...at);
  thing.rotation.set(...turn.map(THREE.MathUtils.degToRad));
  thing.scale.multiplyScalar(size);
  return thing;
}

export const group = (...parts) => new THREE.Group().add(...parts);
export const box = (x, y, z, round = 0.04) => new RoundedBoxGeometry(x, y, z, 4, Math.min(round, x / 2.1, y / 2.1, z / 2.1));
export const tube = (top, bottom, high, sides = 64, open = false) => (
  new THREE.CylinderGeometry(top, bottom, high, sides, 1, open));
export const ball = (radius, wide = 48, high = 32) => new THREE.SphereGeometry(radius, wide, high);
export const ring = (radius, thick, arc = Math.PI * 2) => new THREE.TorusGeometry(radius, thick, 20, 80, arc);

/** 车出来的形状：点是 [半径, 高度]。 */
export const lathe = (points, sides = 72) => (
  new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), sides));

/** 平面轮廓拉出厚度。 */
export function cut(points, deep = 0.1, bevel = 0.02, smooth = false) {
  const shape = new THREE.Shape();
  if (smooth) shape.setFromPoints(new THREE.CatmullRomCurve3(
    points.map(([x, y]) => new THREE.Vector3(x, y, 0)), true).getPoints(160).map((p) => new THREE.Vector2(p.x, p.y)));
  else shape.setFromPoints(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const solid = new THREE.ExtrudeGeometry(shape, {
    depth: deep, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3,
  });
  solid.translate(0, 0, -deep / 2);
  return solid;
}

/** 沿曲线的绳、线、杆。 */
export function rope(points, thick = 0.05, closed = false) {
  const path = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)), closed);
  return new THREE.TubeGeometry(path, 200, thick, 14, closed);
}

/** 一圈里等分放东西。 */
export function around(count, make) {
  const whole = new THREE.Group();
  for (let i = 0; i < count; i += 1) {
    const arm = new THREE.Group().add(make(i));
    arm.rotation.y = (i / count) * Math.PI * 2;
    whole.add(arm);
  }
  return whole;
}

/** 把平面弄皱：每个点按 bend 挪一下。 */
export function warp(shape, bend) {
  const spots = shape.attributes.position;
  for (let i = 0; i < spots.count; i += 1) {
    const moved = bend(spots.getX(i), spots.getY(i), spots.getZ(i));
    spots.setXYZ(i, ...moved);
  }
  shape.computeVertexNormals();
  return shape;
}
