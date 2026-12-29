/**
 * 通行证正反两面的印刷，分两遍画：
 * 1. 画面（pass-shader.js）先画进一张贴图 shot。它最费显卡，手机跟不上时可以降清晰度，降多少由场景的 userData.detail 决定（0–1）。
 * 2. 再把它铺到卡面上，盖上边框线、字、星级和磨损。这一遍始终按屏幕的原生分辨率画，所以字不管什么情况都是清楚的。
 */
import * as THREE from './vendor/three.module.min.js';
import { isLens } from './pass-art.js?v=20261229-85';
import { BASICS } from './pass-effects.js?v=20261229-85';
import { CARVE, WORDS } from './pass-letters.js?v=20261229-85';
import { PICTURE_FRAGMENT, PRINT_VERTEX } from './pass-shader.js?v=20261229-85';
import { bakeWear } from './pass-wear.js?v=20261229-85';

/** 盖在画面上的印刷：边框线、字和星级（卡背是平印的字）、磨损。磨掉的地方露出塑料底，字也跟着没了。 */
const PRINT_FRAGMENT = `
uniform sampler2D shot, marks, worn, words, badge, ink;
uniform vec2 span;
uniform float tier, finish, wear, seed, time, worded, badged;
varying vec2 coord; varying vec3 plane;
${BASICS}
${CARVE}
void main() {
  vec2 p = (coord - .5) * vec2(1.8, 3.6);
  float rim = rimOf(p);
  float tilt = plane.x * .92 - plane.y * .55;
  float band = coord.x * .62 + coord.y * .64 + tilt * 1.6;
  float wave = sin(band * 7.4 + 1.7) * .5 + .5;
  vec4 seen = texture2D(shot, gl_FragCoord.xy / span);
  vec3 base = seen.rgb / max(seen.a, .02);
  if (tier > .5) {
    float lit = .22 + .78 * wave;
    float frame = smoothstep(.026, .031, rim) * (1. - smoothstep(.041, .046, rim));
    #ifdef PRISM
      vec3 line = .3 + .62 * rainbow(band * 1.1 + time * .05);
    #else
      vec3 line = tier > 3.5 ? mix(vec3(.58, .03, .06), vec3(1., .6, .3), wave)
        : tier > 2.5 ? mix(vec3(.72, .45, .12), vec3(1., .9, .58), wave)
        : mix(vec3(.62, .7, .8), rainbow(band * 1.7), tier > 1.5 ? .6 : .3);
    #endif
    float around = atan(p.y * .5, p.x) - time * 1.1;
    float run = (finish > .5 || tier > 3.5) && tier > 2.5 ? pow(.5 + .5 * cos(around), 26.) + pow(.5 - .5 * cos(around), 26.) : 0.;
    base = mix(base, line * (.62 + .6 * lit) + run, frame * (1. - wear * .55) * (tier > 1.5 ? .92 : .6));
  }

  float veil = 0.; // 这里被字或星星盖住了多少
  #ifdef REAR
    vec4 crest = vec4(0.);
    vec4 letter = textureGrad(ink, coord, dFdx(coord) * .6, dFdy(coord) * .6);
    base = base * (1. - letter.a) + letter.rgb;
  #else
${WORDS}  #endif

  // 磨边：从卡边往里啃，角上最重；磨损很高时中间也会整块掉漆。底子是预先算好的，见 pass-wear.js。
  vec4 mark = texture2D(marks, coord);
  vec3 aged = textureLod(worn, coord, 0.).rgb;
  float fine = noise(p * 90. + seed), rough = aged.r;
  float corner = 1. - smoothstep(0., .5, length(abs(p) - vec2(.9, 1.8)));
  float reach = (pow(wear, 2.6) * .115 + wear * .02) * (.25 + 2.4 * rough * rough + 1.1 * corner);
  float bare = wear < .03 ? 0. : 1. - smoothstep(reach * .7, reach + .004, rim + (fine - .5) * .02 * wear);
  float flake = (aged.g - .5) * .25 + (fine - .5) * .08;
  bare = max(bare, smoothstep(0., .02, flake));
  bare = max(bare, mark.g);
  // 旧了会褪色发黄、积灰；细划痕平时很淡，对着光才亮起来。字和星星是另外镶上去的，褪得少。
  float gray = dot(base, vec3(.3, .59, .11));
  vec3 rgb = mix(base, (vec3(gray) * .82 + .13) * vec3(1.03, .99, .87), wear * .4 * (1. - .7 * veil));
  float grime = smoothstep(.44, .82, aged.b) * wear + corner * wear * .22;
  rgb *= 1. - grime * vec3(.32, .39, .52);
  rgb = mix(rgb, crest.rgb, crest.a); // 右上角的星级不褪色、不积灰，一直是原来的颜色
  rgb = mix(rgb, vec3(.8, .79, .75), mark.b * .34);
  float raking = .1 + 1.3 * pow(max(0., cos((band - .63) * 6.28)), 7.);
  rgb += mark.r * (.09 + .5 * raking) * (.35 + .65 * gray);
  vec3 plastic = vec3(.9, .89, .85) * (.84 + .14 * wave + .08 * (fine - .5)) * (1. - grime * .5) * (1. - wear * .16);
  float lip = smoothstep(.15, .5, bare) * (1. - smoothstep(.5, .95, bare));
  rgb = mix(rgb, plastic, bare) - lip * .16;
  rgb += (.13 + .15 * step(.5, tier)) * (1. - wear * .5) * pow(1. - abs(plane.z), 3.);
  gl_FragColor = vec4(rgb, 1.);
}`;

/** 画布或后台线程交来的像素（pass-worker.js，已经翻好、乘好浓淡）做成贴图。inked 是透明底的（颜色已经乘过浓淡）。 */
function sheetOf(source, inked = false) {
  if (!source) return null;
  if (!source.data) {
    const texture = new THREE.CanvasTexture(source);
    texture.anisotropy = 8;
    texture.premultiplyAlpha = inked;
    return texture;
  }
  const texture = new THREE.DataTexture(source.data, source.width, source.height);
  Object.assign(texture, { anisotropy: 8, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, needsUpdate: true });
  return texture;
}

/** 画面最前和最后之间的高低差：立体卡最高，史诗以上次之，其余稀有卡只有一点；普通卡和默认款式是平的，大隐藏的默认款式也有立体感。 */
const depthOf = (tier, finish) => (!finish && tier < 4 ? 0 : tier === 1 ? [0.6, 1, 0, 0.6][finish - 1] : [0, 0, 0.85, 0.95, 0.95][tier]);

/** 按卡面大小（1.8×3.6）铺好贴图坐标；卡背左右翻转、调换绕向。 */
function mapped(geometry, rear) {
  if (rear) {
    geometry.scale(-1, 1, 1);
    const index = geometry.index.array;
    for (let i = 0; i < index.length; i += 3) [index[i], index[i + 2]] = [index[i + 2], index[i]];
  }
  const { uv, position } = geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / 1.8 + 0.5, position.getY(i) / 3.6 + 0.5);
  return geometry;
}

/** 卡面上那幅画，单独放在一个场景里。比卡面大一圈，铺回去时边上取得到颜色。 */
function pictureOf(art, rear, grade, shared) {
  const { tier, finish, prism } = art;
  const layers = rear ? null : art.layers;
  const lens = !rear && isLens(tier, finish);
  const [figure, cover] = [sheetOf(layers?.figure, true), sheetOf(layers?.cover, true)];
  const relief = sheetOf(layers?.relief);
  // 错开后边上会露出立绘以外的地方，用镜像接上。
  if (layers) for (const texture of [figure, relief]) texture.wrapS = texture.wrapT = THREE.MirroredRepeatWrapping;
  const mesh = new THREE.Mesh(mapped(new THREE.PlaneGeometry(1.9, 3.7), rear), new THREE.ShaderMaterial({
    uniforms: {
      ...shared,
      art: { value: sheetOf(rear ? art.rear : layers?.back || art.front) },
      figure: { value: figure },
      relief: { value: relief },
      cover: { value: cover },
      pair: { value: lens ? sheetOf(art.pair) : null },
      fine: { value: null },
      finePair: { value: null },
      hd: { value: 0 },
      split: { value: layers ? 1 : 0 },
      depth: { value: rear ? 0 : depthOf(tier, finish) },
      lens: { value: lens ? 1 : 0 },
      paired: { value: lens && art.pair ? 1 : 0 },
      rear: { value: rear ? 1 : 0 },
      foil: { value: prism ? 0 : rear ? 0.2 * Math.min(1, tier) : finish ? [0, 0.06, 0.14, 0.2, 0.2][tier] : 0 },
    },
    // 棱彩版、5 星以上、其余的卡各编译一份，每份只带自己用得到的款式。
    defines: prism ? { PRISM: 1, PAPER: '.985' } : grade > 2 ? { HIGH: 1 } : {},
    vertexShader: PRINT_VERTEX,
    fragmentShader: PICTURE_FRAGMENT,
  }));
  mesh.matrixAutoUpdate = false;
  mesh.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(mesh);
  return { scene, mesh };
}

const size = new THREE.Vector2();
const spot = new THREE.Vector3();
const eye = new THREE.Vector3();
const facing = new THREE.Vector3();

/** 把画面画进贴图。背对着镜头的一面不用画。 */
function shoot(renderer, camera, detail, face, { scene, mesh, target }) {
  const before = renderer.getRenderTarget();
  if (before) size.set(before.width, before.height);
  else renderer.getDrawingBufferSize(size);
  face.material.uniforms.span.value.copy(size);
  facing.setFromMatrixColumn(face.matrixWorld, 2);
  eye.setFromMatrixPosition(camera.matrixWorld).sub(spot.setFromMatrixPosition(face.matrixWorld));
  if (!camera.isOrthographicCamera && eye.dot(facing) <= 0) return;
  const width = Math.max(1, Math.round(size.x * detail));
  const height = Math.max(1, Math.round(size.y * detail));
  if (target.width !== width || target.height !== height) target.setSize(width, height);
  mesh.matrix.copy(face.matrixWorld);
  renderer.setRenderTarget(target);
  renderer.render(scene, camera);
  renderer.setRenderTarget(before);
}

/** 正反两面共用的画面贴图：同一时刻只看得到一面。 */
export const makeTarget = () => new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });

/** 把一面印刷贴到通行证外形上；rear 为真时朝背面。返回这一面，画面在它的 userData.picture 里。 */
export function print(parent, shape, art, target, rear = false) {
  const { tier, finish, wear, seed } = art;
  const grade = rear && tier < 4 ? Math.max(0, tier - 1) : tier;
  // 两份着色器共用的几个数，改一处两边都变。
  const shared = {
    tier: { value: grade },
    finish: { value: finish },
    wear: { value: wear },
    seed: { value: (seed % 997) + (rear ? 41 : 0) },
    time: { value: 0 },
  };
  const picture = { ...pictureOf(art, rear, grade, shared), target };
  const [words, badge] = rear ? [null, null] : [sheetOf(art.words, true), sheetOf(art.badge, true)];
  const face = new THREE.Mesh(mapped(new THREE.ShapeGeometry(shape, 12), rear), new THREE.ShaderMaterial({
    uniforms: {
      ...shared,
      shot: { value: target.texture },
      span: { value: new THREE.Vector2(1, 1) },
      words: { value: words },
      worded: { value: words ? 1 : 0 },
      badge: { value: badge },
      badged: { value: badge ? 1 : 0 },
      ink: { value: rear ? sheetOf(art.ink, true) : null },
      worn: { value: null },
      marks: { value: sheetOf(art.marks[rear ? 1 : 0]) },
    },
    defines: { ...(art.prism ? { PRISM: 1 } : {}), ...(rear ? { REAR: 1 } : {}) },
    vertexShader: PRINT_VERTEX,
    fragmentShader: PRINT_FRAGMENT,
  }));
  face.position.z = rear ? -0.042 : 0.042;
  face.rotation.y = rear ? Math.PI : 0;
  face.userData.picture = picture;
  parent.add(face);
  face.onBeforeRender = (renderer, scene, camera) => {
    face.material.uniforms.worn.value ||= bakeWear(renderer, wear, shared.seed.value);
    shoot(renderer, camera, scene.userData.detail || 1, face, picture);
  };
  return face;
}

/**
 * 通行证正面换上 AI 放大过的立绘，face 是 makePass 给的正面材质，fine 来自 pass-press.js 的 fineArt()。
 * 先传给显卡再换上，画面不会断；分了层的把旧立绘放掉，没分层的旧图还要用。
 */
export function sharpenFace(renderer, { uniforms }, { figure, pair }) {
  if (!figure) return;
  const [main, other] = [sheetOf(figure, true), sheetOf(pair, true)];
  main.wrapS = main.wrapT = THREE.MirroredRepeatWrapping;
  for (const texture of [main, other]) if (texture) renderer.initTexture(texture);
  if (uniforms.split.value) {
    uniforms.figure.value.dispose();
    uniforms.figure.value = main;
  } else {
    if (uniforms.lens.value && !other) return;
    uniforms.fine.value = main;
    uniforms.finePair.value = other;
  }
  uniforms.hd.value = 1;
}

/** group 里所有的画面着色器在后台编译。它们是画进贴图的，和画到屏幕上的不是同一份，要另外编译。 */
export function compilePictures(renderer, group, camera) {
  const before = renderer.getRenderTarget();
  const jobs = [];
  group.traverse(({ userData: { picture } }) => {
    if (!picture) return;
    renderer.setRenderTarget(picture.target);
    jobs.push(renderer.compileAsync(picture.scene, camera));
  });
  renderer.setRenderTarget(before);
  return Promise.all(jobs);
}
