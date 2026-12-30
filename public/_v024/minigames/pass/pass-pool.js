/**
 * 检视用的画布常驻一份。编译着色器是打开检视时最慢的一步，趁页面空闲先做完，关掉检视也不收走，之后每次打开直接用。
 * 同一时间只借给一个舞台，借走了别人就自己新建。
 */
import * as THREE from './vendor/three.module.min.js';
import { surface } from './box-art.js?v=20261230-88';
import { makeGlow } from './pass-glow.js?v=20261230-88';
import { light, makePass, newRenderer } from './pass-model.js?v=20261230-88';
import { compilePictures } from './pass-print.js?v=20261230-88';

/** 没人用的时候画布缩到这么大，不占显存。 */
const TINY = 8;
let kept = null;

const idle = () => new Promise((resolve) => (window.requestIdleCallback || ((run) => setTimeout(run, 60)))(resolve, { timeout: 1200 }));

function shrink(renderer) {
  renderer.setPixelRatio(1);
  renderer.setSize(TINY, TINY, false);
}

function drop(entry) {
  if (kept === entry) kept = null;
  entry.renderer.dispose();
}

/** 每种着色器各用到一次的样卡：1–5 星、6 星、棱彩。图都是空的，只为了编译。 */
function samples() {
  const dot = () => surface(2, 2).canvas;
  return [[0, 0, false], [3, 1, false], [4, 4, true]].map(([tier, finish, prism]) => ({
    tier, finish, prism, color: '#ffffff', wear: 0.5, seed: 1, front: dot(), rear: dot(), ink: dot(), words: dot(), badge: dot(), marks: [dot(), dot()],
  }));
}

/** 空闲时备好画布和着色器，可以重复调用。样卡的材质一直留着，着色器才不会被回收。 */
export async function warmPool() {
  if (kept) return;
  let renderer;
  try {
    renderer = newRenderer();
  } catch {
    return; // 没有 WebGL2，检视会换成平面版
  }
  const entry = { renderer, lent: false, samples: [] };
  kept = entry;
  shrink(renderer);
  renderer.domElement.addEventListener('webglcontextlost', () => entry.lent || drop(entry));
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 40);
  camera.position.z = 10;
  for (const art of samples()) {
    await idle();
    if (kept !== entry) return;
    const scene = new THREE.Scene();
    const pass = makePass(art);
    light(scene);
    scene.add(pass, makeGlow({ tier: 3, finish: 1 }, '#ffffff').group);
    entry.samples.push(scene);
    await Promise.all([renderer.compileAsync(scene, camera), compilePictures(renderer, scene, camera)]);
    // 正反面各画一遍，显卡驱动第一次画才做的准备也提前做完。
    for (const turn of [0, Math.PI]) {
      await idle();
      if (kept !== entry) return;
      pass.rotation.y = turn;
      if (!entry.lent) renderer.render(scene, camera);
    }
    pass.traverse(({ material }) => material?.map?.dispose());
  }
}

/** 借画布，返回 { renderer, back() }，用完调用 back()；没备好或借出去了返回 null。 */
export function borrow() {
  const entry = kept;
  if (!entry || entry.lent) return null;
  entry.lent = true;
  return {
    renderer: entry.renderer,
    back() {
      entry.lent = false;
      entry.renderer.domElement.remove();
      if (entry.renderer.getContext().isContextLost()) drop(entry);
      else shrink(entry.renderer);
    },
  };
}
