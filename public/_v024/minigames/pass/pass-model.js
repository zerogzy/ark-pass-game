// 通行证模型：外形、正反两面的印刷、挂带、磨损和品质特效，以及画布舞台 Stage。
// 开盒（unbox.js）和检视（card-viewer.js）共用，保证抽到的和仓库里看到的是同一张卡。
import * as THREE from './vendor/three.module.min.js';
import { labelArt, passRear, strapArt } from './box-art.js?v=20261229-77';
import { passFront, passPair } from './card-face.js?v=20261229-77';
import { passLayers, passWhole } from './card-layers.js?v=20261229-77';
import { stampWords } from './card-words.js?v=20261229-77';
import { PRINT_FRAGMENT, PRINT_VERTEX } from './pass-shader.js?v=20261229-77';
import { colorOf, marksOf, rankOf } from './pass-traits.js?v=20261229-77';
import { bakeWear } from './pass-wear.js?v=20261229-77';

export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const ease = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

export const textureOf = (canvas) => {
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
};

export function add(parent, geometry, material, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.z = z;
  parent.add(mesh);
  return mesh;
}

export function pivot(parent, x, y, z) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

export function block(group, w, h, d, material) {
  return add(group, new THREE.BoxGeometry(w, h, d), material);
}

// ---------- 通行证 ----------

function roundedRect(width, height, radius) {
  const shape = new THREE.Shape();
  const x = width / 2;
  const y = height / 2;
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.quadraticCurveTo(x, -y, x, -y + radius);
  shape.lineTo(x, y - radius);
  shape.quadraticCurveTo(x, y, x - radius, y);
  shape.lineTo(-x + radius, y);
  shape.quadraticCurveTo(-x, y, -x, y - radius);
  shape.lineTo(-x, -y + radius);
  shape.quadraticCurveTo(-x, -y, -x + radius, -y);
  return shape;
}
/** 通行证外形：圆角长方形，顶上一条穿挂带的长孔，比挂带宽一圈。尺寸和着色器里的 rimOf() 一致。 */
function passShape() {
  const shape = roundedRect(1.8, 3.6, 0.061);
  const slot = new THREE.Path();
  slot.moveTo(-0.355, 1.65);
  slot.lineTo(0.355, 1.65);
  slot.absarc(0.355, 1.7, 0.05, -Math.PI / 2, Math.PI / 2, false);
  slot.lineTo(-0.355, 1.75);
  slot.absarc(-0.355, 1.7, 0.05, Math.PI / 2, Math.PI * 1.5, false);
  shape.holes.push(slot);
  return shape;
}

/** 稀有的光栅卡是两张图叠印在一起，不再分前后层。 */
const isLens = (tier, finish) => tier === 1 && finish === 3;
/** 画面最前和最后之间的高低差：立体卡最高，史诗以上次之，其余稀有卡只有一点；普通卡和默认款式是平的，大隐藏的默认款式也有立体感。 */
const depthOf = (tier, finish) => (!finish && tier < 4 ? 0 : tier === 1 ? [0.6, 1, 0, 0.6][finish - 1] : [0, 0, 0.85, 0.95, 0.95][tier]);

/** 把一面印刷贴到通行证外形上；rear 为真时朝背面。返回材质，检视时要改它的 time。 */
function print(parent, shape, art, rear = false) {
  const geometry = new THREE.ShapeGeometry(shape, 12);
  if (rear) {
    geometry.scale(-1, 1, 1);
    const index = geometry.index.array;
    for (let i = 0; i < index.length; i += 3) [index[i], index[i + 2]] = [index[i + 2], index[i]];
  }
  const { uv, position } = geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / 1.8 + 0.5, position.getY(i) / 3.6 + 0.5);
  const { tier, finish, wear, seed } = art;
  const grade = rear && tier < 4 ? Math.max(0, tier - 1) : tier;
  const layers = rear ? null : art.layers;
  const lens = !rear && isLens(tier, finish);
  const extra = (canvas) => (canvas ? textureOf(canvas) : null);
  const figure = extra(layers?.figure);
  const cover = extra(layers?.cover);
  const words = rear ? null : extra(art.words);
  if (words) words.premultiplyAlpha = true;
  const relief = extra(layers?.relief);
  for (const texture of layers ? [figure, cover] : []) texture.premultiplyAlpha = true;
  // 错开后边上会露出立绘以外的地方，用镜像接上。
  for (const texture of layers ? [figure, relief] : []) texture.wrapS = texture.wrapT = THREE.MirroredRepeatWrapping;
  const base = textureOf(rear ? art.rear : layers?.back || art.front);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      art: { value: base },
      figure: { value: figure },
      relief: { value: relief },
      cover: { value: cover },
      words: { value: words },
      worded: { value: words ? 1 : 0 },
      shelf: { value: words ? art.words.height / art.words.width / 2 : 0.2 },
      strips: { value: extra(layers?.strips) },
      pair: { value: lens ? extra(art.pair) : null },
      split: { value: layers ? 1 : 0 },
      depth: { value: rear ? 0 : depthOf(tier, finish) },
      lens: { value: lens ? 1 : 0 },
      paired: { value: lens && art.pair ? 1 : 0 },
      rear: { value: rear ? 1 : 0 },
      worn: { value: null },
      marks: { value: textureOf(marksOf(seed + (rear ? 977 : 0), wear)) },
      foil: { value: art.prism ? 0 : rear ? 0.2 * Math.min(1, tier) : finish ? [0, 0.06, 0.14, 0.2, 0.2][tier] : 0 },
      tier: { value: grade },
      finish: { value: finish },
      wear: { value: wear },
      seed: { value: (seed % 997) + (rear ? 41 : 0) },
      time: { value: 0 },
    },
    // 棱彩版、5 星以上、其余的卡各编译一份，每份只带自己用得到的款式。
    defines: art.prism ? { PRISM: 1, PAPER: '.985' } : grade > 2 ? { HIGH: 1 } : {},
    vertexShader: PRINT_VERTEX,
    fragmentShader: PRINT_FRAGMENT,
  });
  const face = add(parent, geometry, material, rear ? -0.042 : 0.042);
  face.rotation.y = rear ? Math.PI : 0;
  face.onBeforeRender = (renderer) => {
    material.uniforms.worn.value ||= bakeWear(renderer, wear, material.uniforms.seed.value);
  };
  return material;
}

/** 挂带、扣环和布标，跟着通行证一起抽出来。织带前后两层夹着卡顶的横梁下来，在长孔里兜个弯接上。wear 越高，织带越灰。 */
function makeStrap(parent, wear) {
  const metal = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, metalness: 0.3, roughness: 0.35 });
  const clip = pivot(parent, 0, 2.895, 0.013);
  const point = ([x, y]) => new THREE.Vector3(x, y, 0);
  const loop = new THREE.CatmullRomCurve3([[-0.32, 1.45], [0, 1.693], [0.31, 1.47], [0.49, 0.92], [0.46, 0.64], [0, 0.62], [-0.46, 0.64], [-0.49, 0.78]].map(point));
  add(clip, new THREE.TubeGeometry(loop, 72, 0.071, 12, false), metal);
  add(clip, new THREE.TubeGeometry(new THREE.LineCurve3(point([-0.49, 0.78]), point([-0.32, 1.45])), 4, 0.025, 10, false), new THREE.MeshStandardMaterial({ color: 0xd5dbe2, metalness: 0.4, roughness: 0.23 }));
  const fabric = pivot(parent, 0, 2.625, 0);
  // 中间的芯到卡顶上面为止，下面留给横梁。
  block(fabric, 0.752, 1.679, 0.11, new THREE.MeshStandardMaterial({ color: 0x151416, roughness: 0.86 })).position.y = 0.065;
  const textile = (canvas) => {
    const map = textureOf(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map, color: new THREE.Color(1, 1, 1).lerp(new THREE.Color(0.62, 0.55, 0.43), wear * 0.8), roughness: 0.91, side: THREE.DoubleSide });
  };
  const cloth = textile(strapArt());
  add(fabric, new THREE.PlaneGeometry(0.757, 1.77), cloth, 0.075).position.y = 0.02;
  const behind = add(fabric, new THREE.PlaneGeometry(0.757, 1.77), cloth, -0.075);
  behind.position.y = 0.02;
  behind.rotation.y = Math.PI;
  // 穿过长孔的那一道弯：半个圆筒，花纹接着前面那层往下织。
  const bend = new THREE.CylinderGeometry(0.075, 0.075, 0.757, 18, 1, true, Math.PI, Math.PI);
  bend.rotateZ(Math.PI / 2);
  const { position, uv } = bend.attributes;
  for (let i = 0; i < position.count; i++) {
    const turned = Math.atan2(-position.getY(i), position.getZ(i)); // 从前面那层算起转过了多少
    uv.setXY(i, position.getX(i) / 0.757 + 0.5, (turned * 0.075) / 1.77);
  }
  add(parent, bend, cloth).position.y = 1.76;
  const label = add(fabric, new THREE.PlaneGeometry(1.29, 0.38), textile(labelArt()), -0.02);
  label.position.x = 0.553;
  label.rotation.z = -Math.PI / 2;
  const fold = add(parent, new THREE.CylinderGeometry(0.072, 0.072, 0.747, 20), metal);
  fold.position.y = 3.51;
  fold.rotation.z = Math.PI / 2;
}

/** 备好通行证两面的贴图。card: { rarity, stars, prism, finish, name, title, sub, image, fallback, cutout, pair, serial, wear, seed }，title 是印在卡背上的英文名，finish 不给就是素面，wear 不给就是全新的。 */
export async function passArt(card) {
  const color = colorOf(card);
  const front = await passFront(card, color);
  const rear = passRear(card, color);
  const tier = rankOf(card.rarity);
  const finish = card.finish || 0;
  const lens = isLens(tier, finish);
  // 大隐藏的默认款式也有立体感，也要分层。不分层的由 passWhole 把字拆出来、画面铺到卡底；精一的立绘是从成品卡面抠的，下面没有画面，不给它立绘，文字栏留着。
  // 光栅卡要和另一张对得上，用原来的卡面，字不拆。
  const split = front && (finish || tier > 3) && !lens;
  // 文字栏上的字重新排：英文名、精英几阶段、钢印号。没给钢印号（没抽到的卡）就用卡面图文件名开头的样卡编号。
  const first = /_e1\.|_1\.webp/.test(`${card.image} ${card.cutout}`);
  const text = { title: card.title || card.name, elite: first ? 1 : 2, accent: tier > 3 && !card.prism ? '#ffd596' : null, serial: card.serial ?? /(?:^|\/)(\d{4})_issue/.exec(card.image || '')?.[1] };
  const [layers, pair, whole] = await Promise.all([
    split ? passLayers(front, card.cutout, tier > 0, card.prism, text) : null,
    lens ? passPair(card) : null,
    front && !split && !lens ? passWhole(front, first ? null : card.cutout, text) : null,
  ]);
  const words = layers?.words || whole?.words || null;
  const face = whole?.front || front || rear;
  let bare = Boolean(whole?.words); // 正面的画布上还没有字
  return {
    front: face,
    rear,
    layers,
    pair,
    words,
    tier,
    color,
    prism: Boolean(card.prism),
    finish,
    wear: clamp(Number(card.wear) || 0),
    seed: card.seed || 0,
    /** 没有 3D 时用的平面正面：字直接印在卡面上。 */
    flat() {
      if (bare) stampWords(face, words);
      bare = false;
      return face;
    },
  };
}

/** 按 passArt() 的结果搭出通行证。userData 里 faces 是两面的材质，fitting 是挂带。 */
export function makePass(art) {
  const pass = new THREE.Group();
  const shape = passShape();
  const body = new THREE.ExtrudeGeometry(shape, { depth: 0.054, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 10 });
  const shell = new THREE.Color(0xe3e8ec).lerp(new THREE.Color(0xb9ad93), art.wear * 0.7);
  add(pass, body, new THREE.MeshStandardMaterial({ color: shell, metalness: 0.15, roughness: 0.22 + 0.5 * art.wear }), -0.027);
  const faces = [print(pass, shape, art), print(pass, shape, art, true)];
  const fitting = pivot(pass, 0, 1.68, 0);
  makeStrap(pivot(fitting, 0, -1.68, 0), art.wear);
  pass.userData = { art, fitting, faces };
  return pass;
}

/** 移出场景并释放几何、材质和贴图。 */
export function release(group) {
  group?.removeFromParent();
  group?.traverse((object) => {
    if (!object.isMesh) return;
    object.geometry.dispose();
    object.material.map?.dispose();
    for (const { value } of Object.values(object.material.uniforms || {})) if (value?.isTexture) (value.renderTarget || value).dispose();
    object.material.dispose();
  });
}

// ---------- 舞台 ----------

/** 等下一帧；页面在后台时没有下一帧，最多等 100 毫秒。 */
const nextFrame = () => new Promise((resolve) => {
  const timer = setTimeout(resolve, 100);
  requestAnimationFrame(() => {
    clearTimeout(timer);
    resolve();
  });
});

/** 画布、镜头、补间和按需绘制，拆盒、待机盒子和检视共用。子类实现 draw(now)，返回真表示还要继续画。 */
export class Stage {
  constructor(stage, lost) {
    this.stage = stage;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 1, 40);
    this.camera.position.z = 10;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
    if (!context) throw new Error('WebGL2 不可用');
    this.renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    this.ratio = clamp(devicePixelRatio, 1.5, 2);
    this.renderer.setPixelRatio(this.ratio);
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      if (this.disposed) return;
      this.dispose();
      lost();
    });
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x9bb0c2, 2.25));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(-4, 7, 4);
    this.scene.add(sun);
    stage.append(canvas);
    this.render = this.render.bind(this);
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(stage);
    this.resize();
    stage.onpointerdown = (event) => this.down(event);
    stage.onpointermove = (event) => this.move(event);
    stage.onpointerup = stage.onpointercancel = stage.onlostpointercapture = (event) => this.up(event);
  }

  resize() {
    const width = this.stage.clientWidth || 1;
    const height = this.stage.clientHeight || 1;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.request();
  }

  /** 镜头退到多远才能完整看到 width × height 的范围。 */
  fit(width, height) {
    const span = 2 * Math.tan((this.camera.fov * Math.PI) / 360);
    return Math.max(height / span, width / (span * this.camera.aspect));
  }

  /**
   * 着色器在后台编译好，贴图一帧传一张，再空画一遍，之后动起来就不会卡；都好了返回真，期间关掉了返回假。
   * 不支持后台编译的浏览器会在空画时卡一下，那时画面还没露出来。
   */
  async prime() {
    this.paused = true;
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    const { renderer, scene, camera } = this;
    try {
      await renderer.compileAsync(scene, camera);
      const textures = new Set();
      scene.traverse(({ material }) => {
        if (material?.map) textures.add(material.map);
        for (const { value } of Object.values(material?.uniforms || {})) if (value?.isTexture) textures.add(value);
      });
      for (const texture of textures) {
        await nextFrame();
        if (this.disposed) return false;
        renderer.initTexture(texture);
      }
      await nextFrame();
      if (this.disposed) return false;
      renderer.render(scene, camera);
      await nextFrame();
    } finally {
      this.paused = false;
    }
    return !this.disposed;
  }

  request() {
    if (!this.frame && !this.disposed && !this.paused) this.frame = requestAnimationFrame(this.render);
  }

  animate(ms, update) {
    this.stop();
    if (this.disposed) return Promise.resolve();
    return new Promise((resolve) => {
      this.motion = { start: performance.now(), ms, update, resolve };
      this.request();
    });
  }

  stop() {
    const { motion } = this;
    this.motion = null;
    motion?.resolve();
  }

  render(now) {
    this.frame = 0;
    if (this.disposed) return;
    const { motion } = this;
    if (motion) {
      const t = motion.ms > 0 ? clamp((now - motion.start) / motion.ms) : 1;
      motion.update(t);
      if (t === 1 && this.motion === motion) {
        this.motion = null;
        motion.resolve();
      }
    }
    const step = Math.min(100, now - (this.last || now) || 16.7);
    this.last = now;
    const again = this.draw(now, 1 - 0.8 ** (step / 16.7));
    this.renderer.render(this.scene, this.camera);
    if (this.motion || again) this.request();
    else this.last = 0;
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.stop();
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.stage.onpointerdown = this.stage.onpointermove = this.stage.onpointerup = this.stage.onpointercancel = this.stage.onlostpointercapture = null;
    release(this.box);
    release(this.pass);
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
