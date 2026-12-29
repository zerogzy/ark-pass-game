/**
 * 磨损的底子（磨边、掉漆、积灰的分布）只看种子和磨损值，不随时间和角度变。
 * 头一次画之前用显卡算好存成一张图，之后每帧直接取，不用每个像素反复算十二次噪声。
 */
import * as THREE from './vendor/three.module.min.js';
import { NOISE } from './pass-effects.js?v=20261229-78';

/** r 是磨边的深浅，g 是离整块掉漆还差多少，b 是积灰。g 只有阈值附近有用，放大四倍来存，边缘才够细。 */
const WEAR_FRAGMENT = `
uniform float wear, seed; varying vec2 coord;
${NOISE}
void main() {
  vec2 p = (coord - .5) * vec2(1.8, 3.6);
  float flake = fbm(p * 2.7 + seed * 1.7) - mix(1.12, .675, wear);
  gl_FragColor = vec4(fbm(p * 6.5 + seed), flake * 4. + .5, fbm(p * 2.3 + seed * .7 + 9.), 1.);
}`;

const camera = new THREE.Camera();
const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: { wear: { value: 0 }, seed: { value: 0 } },
  vertexShader: 'varying vec2 coord; void main() { coord = uv; gl_Position = vec4(position, 1.); }',
  fragmentShader: WEAR_FRAGMENT,
  depthTest: false,
  depthWrite: false,
}));
sheet.frustumCulled = false;

/** 算出一面的磨损图，每个通道 10 位。用完释放返回贴图的 renderTarget。 */
export function bakeWear(renderer, wear, seed) {
  const target = new THREE.WebGLRenderTarget(700, 1400, { type: THREE.UnsignedInt2101010RevType, depthBuffer: false });
  sheet.material.uniforms.wear.value = wear;
  sheet.material.uniforms.seed.value = seed;

  const before = renderer.getRenderTarget();
  renderer.setRenderTarget(target);
  renderer.render(sheet, camera);
  renderer.setRenderTarget(before);
  return target.texture;
}
