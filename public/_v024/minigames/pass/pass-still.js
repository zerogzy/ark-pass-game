// 一张卡正对着的静止画面，和点开的 3D 卡同一套画法。列表里的小图由 tools/make-thumbs.mjs 用它画好；
// 要放大显示的地方（开盒的放大亮相、公开展示页）小图不够清楚，当场再按屏幕的分辨率画一张。
import * as THREE from './vendor/three.module.min.js';
import { passArt } from './pass-press.js?v=20261229-85';
import { makePass, release } from './pass-model.js?v=20261229-85';

/** 列表小图有多宽（像素），高是两倍。 */
export const THUMB_WIDTH = 420;
/** 画完多久没再用就放掉显卡资源（毫秒）。 */
const IDLE = 15000;

let studio = null;

function openStudio() {
  if (studio) return studio;
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  const camera = new THREE.OrthographicCamera(-0.9, 0.9, 1.8, -1.8, 0.1, 20);
  camera.position.z = 8;
  studio = { canvas, renderer, camera };
  return studio;
}

function closeStudio() {
  studio?.renderer.dispose();
  studio?.renderer.forceContextLoss();
  studio = null;
}

/** 画一张，返回 width × 2·width 的画布。card 和 passArt 的一样，time 是流动的光停在第几秒。挂带不画，圆角外面和挂绳孔是透明的。 */
export async function stillOf(card, width, time = 14) {
  const art = await passArt(card);
  const { canvas, renderer, camera } = openStudio();
  clearTimeout(studio.timer);
  // 先画成两倍大再缩小，边才干净。
  renderer.setSize(width * 2, width * 4, false);
  const pass = makePass(art);
  pass.userData.fitting.visible = false;
  for (const face of pass.userData.faces) face.uniforms.time.value = time;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9bb0c2, 2.25), pass);
  renderer.render(scene, camera);
  const page = Object.assign(document.createElement('canvas'), { width, height: width * 2 });
  const ctx = page.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(canvas, 0, 0, page.width, page.height);
  release(pass);
  studio.timer = setTimeout(closeStudio, IDLE);
  return page;
}

/** 页面上的小图显示得比它本身大时，换成按屏幕分辨率现画的。画不了就留着小图。 */
export async function sharpen(image, card) {
  const width = Math.round(image.clientWidth * devicePixelRatio);
  if (width <= THUMB_WIDTH) return;
  try {
    const page = await stillOf(card, Math.min(width, 1400));
    if (image.isConnected) image.src = page.toDataURL('image/webp', 0.95);
  } catch {
    // 没有 WebGL 或原画读不到，小图照样看得到。
  }
}
