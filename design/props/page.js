/** 逐件渲染并交回 render.mjs。每件是一个函数，返回模型和可选的镜头参数。 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { FURNITURE } from './furniture.js';
import { GEAR } from './gear.js';
import { KEEPSAKES } from './keepsakes.js';
import { ROOMS_A } from './rooms-a.js';
import { ROOMS_B } from './rooms-b.js';
import { ROOMS_C } from './rooms-c.js';
import { TRINKETS } from './trinkets.js';

const SIDE = 1024;
const SETS = { relics: { ...GEAR, ...KEEPSAKES, ...TRINKETS }, props: { ...FURNITURE, ...ROOMS_A, ...ROOMS_B, ...ROOMS_C } };
const canvas = document.createElement('canvas');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(SIDE, SIDE, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.72;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const around = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;

function lights(scene, span) {
  const key = new THREE.DirectionalLight(0xfff0d8, 3.2);
  key.position.set(-3, 6, 4).multiplyScalar(span);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.normalBias = 0.02 * span;
  Object.assign(key.shadow.camera, { left: -span * 2, right: span * 2, top: span * 2, bottom: -span * 2, far: span * 20 });
  // 背后一道冷光勾边，深色底上也看得清轮廓
  const rim = new THREE.DirectionalLight(0x8fc4ff, 4);
  rim.position.set(4, 3, -5).multiplyScalar(span);
  scene.add(key, rim);
}

/** 镜头对准模型的外接球；frame 给了就用固定范围，几张图能对齐叠放。 */
function shoot({ model, from = [0.75, 0.62, 1], frame, flat = false }) {
  const scene = new THREE.Scene();
  scene.environment = around;
  scene.environmentIntensity = 0.5;
  scene.add(model);
  model.traverse((part) => {
    part.castShadow = part.isMesh && !part.material.transparent;
    part.receiveShadow = part.isMesh;
  });
  const ball = new THREE.Box3().setFromObject(model).getBoundingSphere(new THREE.Sphere());
  const center = frame ? new THREE.Vector3(...frame.center) : ball.center;
  const radius = frame ? frame.radius : ball.radius * 1.05;
  lights(scene, radius);
  const way = new THREE.Vector3(...from).normalize();
  const camera = flat
    ? new THREE.OrthographicCamera(-radius, radius, radius, -radius, 0.01, radius * 20)
    : new THREE.PerspectiveCamera(24, 1, radius * 0.1, radius * 20);
  const away = flat ? radius * 4 : radius / Math.sin(THREE.MathUtils.degToRad(12));
  camera.position.copy(center).addScaledVector(way, away);
  camera.lookAt(center);
  renderer.render(scene, camera);
}

const asked = new URLSearchParams(location.search);
const only = asked.get('only').split(',').filter(Boolean);
const troubles = [];
for (const [name, build] of Object.entries(SETS[asked.get('set')])) {
  if (only.length && !only.includes(name)) continue;
  try {
    shoot(build());
    const blob = await new Promise((ready) => { canvas.toBlob(ready); });
    await fetch(`/save?name=${name}`, { method: 'POST', body: blob });
  } catch (error) {
    troubles.push(`${name}: ${error.message}`);
  }
}
await fetch('/done', { method: 'POST', body: troubles.join('\n') });
