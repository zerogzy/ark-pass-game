// 3D 盒子：撕开盒顶的易撕条就自动开盖出卡，十连和百连拆整盒，再一张张落下来翻开；抽卡页的待机盒子也用同一个模型。
// 只负责画面和手势，结果由服务端决定；需要 WebGL2，不支持时抛错，由调用方换成平面版。
import * as THREE from './vendor/three.module.min.js';
import { CASE, PACK, TEAR, caseFront, caseInside, caseSide, caseTop, coatOf, innerFlap, packFront, packRear, packSide, packTop, toothAt } from './box-art.js?v=20261229-78';
import { Stage, add, block, clamp, ease, makePass, pivot, release, textureOf } from './pass-model.js?v=20261229-78';
import { passArt } from './pass-art.js?v=20261229-78';
import { makeGlow } from './pass-glow.js?v=20261229-78';
import { foley } from './foley.js?v=20261229-78';

const settle = (value) => 1 - (1 - clamp(value)) ** 3;
/** 带一点回弹的缓动，盒盖弹开时用。 */
const spring = (value) => {
  const t = clamp(value) - 1;
  return 1 + 2.4 * t ** 3 + 1.4 * t ** 2;
};
/** 一段动画里第 from 到 to 这一截的进度。 */
const part = (t, from, to) => clamp((t - from) / (to - from));

/** 两种盒子的外形，单位是场景单位；teeth / reach 与 box-art.js 画的刀线一致。 */
const SHAPES = {
  pack: { width: 1.92, height: 3.49, depth: 0.54, tear: TEAR.pack, teeth: 11, reach: 9 / PACK.depth, flap: 0.72, lean: 1, yaw: -0.2 },
  case: { width: 3, height: 2.22, depth: 2.19, tear: TEAR.case, teeth: 13, reach: 13 / CASE.depth, flap: 0.9, lean: 0.72, yaw: -0.36 },
};

// ---------- 镭射纸 ----------

const FOIL_VERTEX = `
varying vec2 coord; varying vec3 plane; varying vec3 along; varying vec3 spot;
void main() {
  coord = uv;
  plane = normalMatrix * normal;
  along = normalMatrix * vec3(1., 0., 0.);
  vec4 place = modelViewMatrix * vec4(position, 1.);
  spot = place.xyz;
  gl_Position = projectionMatrix * place;
}`;
// 镭射纸是一张很密的光栅：视线和光线的半向量沿纸面的分量决定看到哪种波长，
// 所以虹彩只出现在反光附近，并随角度移动。画布透明处露出镭射纸，印了油墨的地方只留一点光泽。
const FOIL_FRAGMENT = `
uniform sampler2D art; uniform vec3 base; uniform vec2 size;
varying vec2 coord; varying vec3 plane; varying vec3 along; varying vec3 spot;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 71.7))) * 4375.5); }
vec3 bump(vec3 x) { return max(vec3(0.), 1. - x * x); }
vec3 spectrum(float wave) { return bump(vec3(3.6) * (wave - vec3(.72, .5, .27))); }
void main() {
  vec3 N = normalize(plane);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(-spot);
  vec3 T = normalize(along - N * dot(along, N));
  vec3 B = cross(N, T);
  vec2 cell = floor(coord * size * 150.);
  float grain = hash(cell) - .5;
  vec3 rainbow = vec3(0.);
  float shine = 0., diffuse = 0.;
  for (int i = 0; i < 3; i++) {
    vec3 lamp = i == 0 ? vec3(-2.6, 3.4, -3.2) : i == 1 ? vec3(3.1, -.6, -4.) : vec3(.6, 6.5, -6.5);
    float power = i == 0 ? 1. : i == 1 ? .8 : .7;
    vec3 L = normalize(lamp - spot);
    vec3 H = normalize(L + V);
    vec2 slope = vec2(dot(H, T), dot(H, B)) + grain * .018;
    diffuse += power * max(0., dot(N, L));
    shine += power * exp(-dot(slope, slope) * 34.);
    float across = length(slope * vec2(1., .62));
    for (float order = 1.; order < 3.5; order++) {
      rainbow += power * spectrum((across * 3.1 / order - .3) * 1.15) * exp(-slope.y * slope.y * 9.) / (order + .35);
    }
  }
  float fine = 1. + grain * .09;
  vec3 foil = base * (.62 + .3 * diffuse) * fine + (base * .5 + .1) * shine * .4;
  foil += rainbow * (.1 + .24 * base) * (.4 + .5 * diffuse) * fine;
  vec4 ink = texture2D(art, coord);
  float pale = smoothstep(.25, .9, max(max(ink.r, ink.g), ink.b));
  vec3 print = ink.rgb * (.72 + .26 * diffuse) + ink.a * (.035 * shine + pale * (rainbow * .1 + shine * .05));
  vec3 rgb = foil * (1. - ink.a) + print;
  vec2 rim = min(coord, 1. - coord) * size;
  float fold = 1. - smoothstep(.006, .022, min(rim.x, rim.y));
  rgb += fold * (.13 + .2 * shine);
  gl_FragColor = vec4(rgb, 1.);
}`;

function foilMaterial(canvas, base, width, height) {
  const texture = textureOf(canvas);
  // 预乘透明度，缩小时白标签四周才不会出现黑边。
  texture.premultiplyAlpha = true;
  return new THREE.ShaderMaterial({
    uniforms: {
      art: { value: texture },
      base: { value: new THREE.Vector3(...[1, 3, 5].map((at) => parseInt(base.slice(at, at + 2), 16) / 255)) },
      size: { value: new THREE.Vector2(width, height) },
    },
    vertexShader: FOIL_VERTEX,
    fragmentShader: FOIL_FRAGMENT,
  });
}

const GLOW_VERTEX = 'varying vec2 coord; void main() { coord = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
/** 发光面：beam 为真是从盒口往上散开的光柱，否则是铺在盒口的一片光。 */
function glowMaterial(beam) {
  return new THREE.ShaderMaterial({
    uniforms: { tint: { value: new THREE.Color(1, 1, 1) }, power: { value: 0 } },
    vertexShader: GLOW_VERTEX,
    fragmentShader: beam ? `
uniform vec3 tint; uniform float power; varying vec2 coord;
void main() {
  float half_ = .24 + .26 * coord.y;
  float x = abs(coord.x - .5) / half_;
  float ray = .74 + .26 * sin((coord.x - .5) / half_ * 21. + 1.3) * sin((coord.x - .5) / half_ * 8.);
  float a = power * (1. - smoothstep(.35, 1., x)) * pow(1. - coord.y, 1.5) * smoothstep(0., .1, coord.y) * ray;
  gl_FragColor = vec4(mix(tint, vec3(1.), .3 * (1. - coord.y) * max(0., 1. - x)), clamp(a, 0., 1.));
}` : `
uniform vec3 tint; uniform float power; varying vec2 coord;
void main() {
  vec2 p = abs(coord - .5) * 2.;
  float a = (1. - smoothstep(.72, 1., p.x)) * (1. - smoothstep(.3, 1., p.y));
  gl_FragColor = vec4(mix(tint, vec3(1.), .28 * a), clamp(power * a, 0., 1.) * .8);
}`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

// ---------- 盒子 ----------

/** 平躺的一片盒顶，从后往前由 from(x) 到 to(x)，两条边可以是齿形；坐标以盒顶中心为原点。 */
function slab(width, depth, columns, from, to, rows = 1) {
  const geometry = new THREE.BufferGeometry();
  const position = [];
  const uv = [];
  const index = [];
  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) {
      const x = column / columns;
      const z = from(x) + (to(x) - from(x)) * (row / rows);
      position.push((x - 0.5) * width, 0, (z - 0.5) * depth);
      uv.push(x, 1 - z);
      if (!row || !column) continue;
      const at = row * (columns + 1) + column;
      index.push(at - columns - 2, at - 1, at, at - columns - 2, at, at - columns - 1);
    }
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** 照实物搭的纸盒：四面印刷、分成后片 / 易撕条 / 前片的盒顶、两片防尘翼。kind 是 pack 或 case。 */
function makeBox(kind, pool, slot) {
  const shape = SHAPES[kind];
  const { width: w, height: h, depth: d, teeth, reach } = shape;
  const { base } = coatOf(pool, slot);
  const box = new THREE.Group();
  const board = new THREE.MeshStandardMaterial({ color: 0xc9ccd0, roughness: 0.9, side: THREE.DoubleSide });
  const lining = new THREE.MeshStandardMaterial({ color: 0x8d9096, roughness: 0.95 });
  const pack = kind === 'pack';
  const side = pack ? packSide(pool, slot) : caseSide(pool, slot);
  const faces = [
    [w, h, pack ? packFront(pool, slot) : caseFront(pool, slot), 0, d / 2, 0],
    [w, h, pack ? packRear(pool, slot) : caseFront(pool, slot), 0, -d / 2, Math.PI],
    [d, h, side, w / 2, 0, Math.PI / 2],
    [d, h, side, -w / 2, 0, -Math.PI / 2],
  ];
  for (const [width, height, art, x, z, turn] of faces) {
    const holder = pivot(box, x, 0, z);
    holder.rotation.y = turn;
    add(holder, new THREE.PlaneGeometry(width, height), foilMaterial(art, base, width, height));
    add(holder, new THREE.PlaneGeometry(width - 0.01, height), lining, -0.012).rotation.y = Math.PI;
  }
  const floor = block(box, w, 0.012, d, lining);
  floor.position.y = -h / 2;

  // 盒顶三片共用一张贴图。
  const top = foilMaterial(pack ? packTop(pool, slot) : caseTop(pool, slot), base, w, d);
  const [back, front] = shape.tear;
  const columns = teeth * 14;
  const backLine = (x) => back + toothAt(x, teeth) * reach;
  const frontLine = (x) => front - toothAt(x, teeth) * reach;
  const lid = (geometry, z) => {
    const holder = pivot(box, 0, h / 2, z);
    geometry.translate(0, 0, -z);
    add(holder, geometry, top);
    const under = add(holder, geometry, board);
    under.position.y = -0.006;
    return holder;
  };
  const rearLid = lid(slab(w, d, columns, () => 0, backLine), -d / 2);
  const frontLid = lid(slab(w, d, columns, frontLine, () => 1), d / 2);
  // 糊在前片底下的内层，撕掉易撕条后露出来。
  const tongue = slab(w - 0.03, d, 1, () => back - 0.06, () => front + 0.05);
  tongue.translate(0, -0.012, -d / 2);
  const tongueUv = tongue.attributes.uv;
  for (let i = 0; i < tongueUv.count; i++) tongueUv.setY(i, i < 2 ? 1 : 0);
  add(frontLid, tongue, foilMaterial(innerFlap(), '#c9ccd0', w, d * 0.3));

  const flaps = [-1, 1].map((sign) => {
    const holder = pivot(box, (w / 2) * sign, h / 2 - 0.02, 0);
    block(holder, shape.flap, 0.01, d * 0.94, board).position.x = (-shape.flap / 2) * sign;
    return holder;
  });

  const stripGeometry = slab(w, d, columns, backLine, frontLine, 2);
  stripGeometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
  const strip = pivot(box, 0, h / 2 + 0.002, 0);
  for (const material of [top, board]) {
    const mesh = add(strip, stripGeometry, material);
    mesh.frustumCulled = false;
    if (material === board) mesh.position.y = -0.004;
  }
  strip.userData = { geometry: stripGeometry, rest: stripGeometry.attributes.position.array.slice() };

  if (!pack) {
    const inside = add(box, new THREE.PlaneGeometry(w - 0.04, d - 0.04), new THREE.MeshBasicMaterial({ map: textureOf(caseInside(pool, slot)) }));
    inside.material.map.colorSpace = THREE.SRGBColorSpace;
    inside.rotation.x = -Math.PI / 2;
    inside.position.y = h / 2 - 0.1;
  }
  const leak = add(box, new THREE.PlaneGeometry(w * 0.98, d * (front - back) * 1.15), glowMaterial(false));
  leak.rotation.x = -Math.PI / 2;
  leak.position.set(0, h / 2 - 0.004, ((back + front) / 2 - 0.5) * d);
  const core = add(box, new THREE.PlaneGeometry(w * 0.99, d * 0.99), glowMaterial(false));
  core.rotation.x = -Math.PI / 2;
  core.position.y = h / 2 - (pack ? 0.22 : 0.06);
  const beam = add(box, new THREE.PlaneGeometry(w * 2.05, pack ? 3.1 : 3.4), glowMaterial(true));
  beam.position.set(0, h / 2 + (pack ? 1.5 : 1.66), pack ? -d * 0.2 : 0);
  box.userData = { shape, rearLid, frontLid, flaps, strip, leak, core, beam, bent: 0 };
  return box;
}

/** 易撕条从一端卷起：peel 是撕开的比例，dir 为 -1 时从右往左撕，1 时从左往右。 */
function curlStrip(box, peel, dir) {
  const { strip, shape } = box.userData;
  const { geometry, rest } = strip.userData;
  const { position } = geometry.attributes;
  const edge = peel * shape.width;
  const radius = 0.11 + 0.05 * peel;
  for (let i = 0; i < position.count; i++) {
    const x = rest[i * 3];
    const from = shape.width / 2 + x * dir;
    const loose = Math.max(0, edge - from);
    const bend = Math.min(2.3, loose / radius);
    const tail = loose - radius * bend;
    const across = loose ? edge - radius * Math.sin(bend) - tail * Math.cos(bend) : from;
    const lifted = radius * (1 - Math.cos(bend)) + tail * Math.sin(bend) + Math.min(0.012, loose * 0.02) * Math.sin(11 * loose - peel * 9);
    position.setXYZ(i, (across - shape.width / 2) * dir, lifted, rest[i * 3 + 2] + 0.05 * loose);
  }
  position.needsUpdate = true;
  geometry.computeVertexNormals();
}

// ---------- 拆盒 ----------

/** 亮相闪光放多久（毫秒），按品质。 */
const FLASH = [600, 800, 1100, 1500, 1900];

class Unbox extends Stage {
  /** on: { open(), lost(), seam?(位置) }；kind 是 pack（单盒）或 case（整盒）；color 是漏出来的光的颜色。 */
  constructor(stage, kind, color, on) {
    super(stage, on.lost);
    this.kind = kind;
    this.on = on;
    this.color = color;
    this.mode = 'enter';
    this.arrive = 1;
    this.dir = -1;
    this.peel = this.fling = this.open = this.lean = this.glow = this.pull = this.close = this.turn = 0;
    this.shiver = this.hint = 0;
    this.angle = this.goal = this.pitch = this.tilt = 0;
    this.shine = this.shineGoal = 0;
    this.lit = 0;
    this.drop = 1;
  }

  /** 换上一张通行证和它的背景光，光先压暗，翻到正面再亮。 */
  hang(art) {
    const ready = this.ready?.art === art ? this.ready : null;
    this.pass = ready?.pass || makePass(art);
    if (ready) this.ready = null;
    this.halo = makeGlow(art, art.color);
    this.shine = this.shineGoal = 0;
    this.scene.add(this.pass);
    if (!this.halo) return;
    this.halo.group.position.y = -0.15;
    this.scene.add(this.halo.group);
  }

  /** 翻到正面，背景光炸开再稳住。 */
  blaze() {
    this.shineGoal = 1;
    this.lit = performance.now();
  }

  /** 动画放完停在正面。光还在流动，要接着画。 */
  rest() {
    if (this.mode !== 'auto') return;
    this.mode = 'pass';
    this.request();
  }

  /** 趁玩家还没撕开，先搭好第一张并在后台编译着色器，出卡时不会卡一下。lamp 一直留着，着色器才不会被回收。 */
  warm(art) {
    if (this.disposed || this.pass) return;
    this.ready = { art, pass: makePass(art) };
    this.lamp = makeGlow({ tier: 4, finish: 1 }, '#ffffff');
    for (const group of [this.ready.pass, this.lamp.group]) this.renderer.compile(group, this.camera, this.scene);
  }

  /** 收走上一张。 */
  clearOld() {
    release(this.old?.pass);
    this.old?.halo?.dispose();
    this.old = null;
  }

  // ---------- 流程 ----------

  /** 盒子升上来，先给正面，再俯身把盒顶的易撕条送到眼前。 */
  async enter(pool) {
    this.box = makeBox(this.kind, pool, 1 + Math.floor(Math.random() * 8));
    const { leak, core, beam } = this.box.userData;
    for (const glow of [leak, core, beam]) glow.material.uniforms.tint.value.set(this.color).convertLinearToSRGB();
    this.scene.add(this.box);
    foley.play('lift');
    await this.animate(1500, (t) => {
      this.arrive = 1 - settle(t / 0.5);
      this.lean = ease(part(t, 0.56, 1));
    });
    if (this.mode !== 'enter') return;
    this.mode = 'sealed';
    this.since = performance.now();
    this.request();
  }

  /** 把剩下的易撕条撕完，条子飞走，前后两片盒盖和防尘翼弹开。 */
  async unseal() {
    this.pointer = null;
    this.mode = 'auto';
    this.goal = this.tilt = 0;
    const from = this.peel;
    if (from < 0.96) {
      await this.animate(120 + 420 * (1 - from), (t) => {
        this.peel = from + (1 - from) * ease(t);
        foley.tear(this.peel);
      });
    }
    this.peel = 1;
    if (this.mode !== 'auto') return;
    foley.play('rip');
    let popped = false;
    await this.animate(860, (t) => {
      this.fling = part(t, 0, 0.62);
      if (!popped && t > 0.24) {
        popped = true;
        foley.play('pop');
      }
      this.open = part(t, 0.22, 1);
      this.glow = ease(part(t, 0.2, 0.8));
    });
  }

  /** 品质越高，盒子抖得越久、光越强。 */
  async suspense(rank) {
    const ms = [0, 0, 460, 820, 1200][rank];
    if (!ms || this.mode !== 'auto') return;
    await this.animate(ms, (t) => {
      this.shiver = ease(t) * (1 - part(t, 0.86, 1));
      this.glow = 1 + 0.55 * ease(t);
    });
    this.shiver = 0;
  }

  /** 通行证背面朝外升出来，盒子退场，再翻到正面；翻过一半时调用 onReveal。 */
  async present(art, onReveal) {
    if (this.mode !== 'auto') return;
    this.hang(art);
    this.turn = Math.PI;
    foley.play('slide');
    const { glow } = this;
    await this.animate(1050, (t) => {
      this.lean = 1 - ease(part(t, 0, 0.55));
      this.pull = ease(part(t, 0.06, 1));
      this.glow = glow * (1 - part(t, 0.55, 1));
    });
    if (this.mode !== 'auto') return;
    release(this.box);
    this.box = null;
    let shown = false;
    await this.animate(700, (t) => {
      this.close = ease(part(t, 0, 0.5));
      this.turn = Math.PI * (1 - spring(part(t, 0.24, 1)));
      if (!shown && t > 0.42) {
        shown = true;
        this.blaze();
        foley.play('flip');
        onReveal();
      }
    });
    this.rest();
  }

  /** 提前备好一张卡的贴图，交给 present / deal。连抽时卡背不印名字，翻开才知道是谁。 */
  prepare(card) {
    return passArt({ ...card, name: '', sub: '' });
  }

  /**
   * 连抽的下一张：上一张往下收走，新的背面朝外从上面落下来，抖一阵再翻开。
   * speed 是时长倍率，charge 是翻开前抖多久（毫秒）；翻过一半时调用 onReveal。
   */
  async deal(art, { speed, charge }, onReveal) {
    this.old = { pass: this.pass, halo: this.halo, shine: this.shine, turn: this.angle + this.turn };
    this.hang(art);
    this.mode = 'auto';
    this.pointer = null;
    this.angle = this.goal = this.pitch = this.tilt = 0;
    this.turn = Math.PI;
    this.drop = 0;
    foley.play('slide');
    await this.animate(320 * speed, (t) => {
      this.drop = t;
    });
    this.clearOld();
    if (charge && !this.disposed) {
      await this.animate(charge, (t) => {
        this.shiver = ease(t) * (1 - part(t, 0.86, 1));
      });
    }
    this.shiver = 0;
    if (this.disposed) return;
    let shown = false;
    await this.animate(460 * speed, (t) => {
      this.turn = Math.PI * (1 - spring(t));
      if (!shown && t > 0.24) {
        shown = true;
        this.blaze();
        foley.play('flip');
        onReveal();
      }
    });
    this.rest();
  }

  /** 正在播的这一段加快到三分之一。 */
  hasten() {
    const { motion } = this;
    if (!motion) return;
    motion.start += (performance.now() - motion.start) * 0.65;
    motion.ms *= 0.35;
  }

  /** 跳过时直接展示通行证正面。 */
  show(art) {
    this.mode = 'pass';
    this.pointer = null;
    this.stop();
    release(this.box);
    this.box = null;
    if (!this.pass) this.hang(art);
    this.blaze();
    this.pull = 1;
    this.arrive = this.angle = this.goal = this.pitch = this.tilt = this.lean = this.turn = 0;
    const { close } = this;
    this.animate(360, (t) => {
      this.close = close + (1 - close) * ease(t);
    });
  }

  // ---------- 指针 ----------

  /** 易撕条在舞台里的像素位置：left、right 是两端的 { x, y }，reach 是上下多远以内算按中。 */
  seam() {
    const { shape } = this.box.userData;
    const rect = this.stage.getBoundingClientRect();
    this.camera.updateMatrixWorld();
    this.box.updateMatrixWorld();
    const z = ((shape.tear[0] + shape.tear[1]) / 2 - 0.5) * shape.depth;
    const at = (x, depth) => {
      const point = new THREE.Vector3((x * shape.width) / 2, shape.height / 2, depth).applyMatrix4(this.box.matrixWorld).project(this.camera);
      return { x: ((point.x + 1) / 2) * rect.width, y: ((1 - point.y) / 2) * rect.height };
    };
    const [left, right] = [at(-1, z), at(1, z)];
    return { left, right, reach: Math.max(46, Math.abs(at(0, -shape.depth / 2).y - at(0, shape.depth / 2).y) * 0.7) };
  }

  /** 按下的位置离易撕条够不够近；越界一点也算，手指粗不用瞄准。 */
  near(event) {
    if (this.mode !== 'sealed') return null;
    const rect = this.stage.getBoundingClientRect();
    const seam = this.seam();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const t = clamp((x - seam.left.x) / (seam.right.x - seam.left.x));
    const line = seam.left.y + (seam.right.y - seam.left.y) * t;
    if (x < seam.left.x - 60 || x > seam.right.x + 60 || Math.abs(y - line) > seam.reach) return null;
    return { width: seam.right.x - seam.left.x };
  }

  down(event) {
    if (this.motion || this.pointer || !event.isPrimary || event.button !== 0 || this.mode === 'enter' || this.mode === 'auto') return;
    const seam = this.near(event);
    foley.unlock();
    if (seam) foley.play('grip');
    this.stage.setPointerCapture(event.pointerId);
    this.pointer = { kind: seam ? 'tear' : 'rotate', width: seam?.width, id: event.pointerId, x: event.clientX, y: event.clientY, angle: this.angle, base: this.peel, drag: false };
    this.request();
  }

  move(event) {
    const { pointer } = this;
    if (!pointer) {
      if (event.pointerType === 'mouse') this.stage.style.cursor = this.near(event) ? 'ew-resize' : 'grab';
      return;
    }
    if (event.pointerId !== pointer.id) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (Math.hypot(dx, dy) > 5) pointer.drag = true;
    if (!pointer.drag) return;
    if (pointer.kind === 'tear') {
      // 还没撕开时往哪边划就从哪头撕；撕开的部分不会再合上。
      if (pointer.base < 0.03 && Math.abs(dx) > 5) this.dir = Math.sign(dx);
      this.peel = Math.max(this.peel, clamp(pointer.base + (dx * this.dir) / (pointer.width * 0.82)));
      this.goal = this.dir * this.peel * 0.1;
      foley.tear(this.peel);
      if (this.peel >= 0.97) {
        this.pointer = null;
        this.on.open();
      }
    } else {
      const width = clamp(this.stage.clientWidth * 0.62, 1, 280);
      this.goal = pointer.angle + (dx * Math.PI) / width;
      if (this.mode === 'sealed') this.goal = clamp(this.goal, -0.7, 0.7);
      this.tilt = clamp(dy * 0.005, -0.5, 0.5);
    }
    this.request();
  }

  up(event) {
    const { pointer } = this;
    if (!pointer || event.pointerId !== pointer.id) return;
    if (event.type === 'pointerup') this.move(event);
    if (!this.pointer) return;
    this.pointer = null;
    this.tilt = 0;
    this.since = performance.now();
    if (pointer.kind === 'tear') {
      if (this.peel >= 0.42) this.on.open();
      else this.goal = 0;
    } else if (this.mode === 'sealed') this.goal = 0;
    else {
      this.goal = Math.round(this.goal / Math.PI) * Math.PI;
      // 连抽时点一下是看下一张，由外面处理。
      if (event.type === 'pointerup' && !pointer.drag && this.kind === 'pack') this.flip();
    }
    this.request();
  }

  flip() {
    foley.play('flip');
    this.goal = Math.round(this.goal / Math.PI) * Math.PI + Math.PI;
    this.request();
  }

  // ---------- 绘制 ----------

  draw(now, damping) {
    this.angle += (this.goal - this.angle) * damping;
    this.pitch += (this.tilt - this.pitch) * damping;
    if (Math.abs(this.goal - this.angle) < 0.001) this.angle = this.goal;
    if (Math.abs(this.tilt - this.pitch) < 0.001) this.pitch = this.tilt;
    // 等玩家动手时，拉舌隔一会儿翘一下。
    const waiting = this.mode === 'sealed' && !this.pointer;
    if (waiting && this.peel < 0.03) {
      const beat = ((now - this.since) / 1900) % 1;
      this.hint = 0.09 * ease(part(beat, 0.05, 0.3)) * (1 - ease(part(beat, 0.55, 0.85)));
    } else this.hint = 0;

    if (this.box) this.placeBox(now);
    if (this.pass) this.placePass(now);
    const { box, pull, lean } = this;
    const single = this.kind === 'pack';
    let far = this.fit(2.55, 4.7);
    if (single) far += (this.fit(3.02, 3.9) - far) * lean * (1 - pull);
    else far = this.fit(4.5, 4.1);
    if (this.pass) far += (Math.max(9.15, 5.5 / this.camera.aspect) - far) * ease(part(pull, 0.4, 1));
    this.camera.position.z = far;
    if (box && waiting && this.on.seam) this.on.seam(this.seam());
    // 稀有以上有流动的光，亮相后一直画。
    const alive = this.mode === 'pass' && Boolean(this.halo);
    this.shine += (this.shineGoal - this.shine) * damping * 0.5;
    this.halo?.tick(now / 1000, this.shine, this.shineGoal ? clamp((now - this.lit) / FLASH[this.pass.userData.art.tier]) : 1);
    if (this.pass) for (const face of this.pass.userData.faces) face.uniforms.time.value = now / 1000;
    return waiting || alive || this.angle !== this.goal || this.pitch !== this.tilt;
  }

  placeBox(now) {
    const { box, lean, open, pull, arrive } = this;
    const { shape, rearLid, frontLid, flaps, strip, leak, core, beam } = box.userData;
    const pack = this.kind === 'pack';
    const shake = this.shiver * Math.sin(now * 0.071) + 0.12 * (this.pointer?.kind === 'tear' ? Math.sin(this.peel * 60) * this.peel : 0);
    box.rotation.set(this.pitch + 0.1 + (shape.lean - 0.1) * lean, this.angle + shape.yaw * (1 - 0.55 * lean) - 2.4 * arrive, 0.022 * shake, 'YXZ');
    const rest = pack ? -0.1 - 0.62 * lean : -0.18 - 0.1 * lean;
    box.position.set(0.02 * shake + (pack ? 0.04 : 0.1) * lean, rest - 6 * arrive - 6.4 * pull ** 1.6, 0);
    const bent = Math.max(this.peel, this.hint);
    if (box.userData.bent !== bent) {
      curlStrip(box, bent, this.dir);
      box.userData.bent = bent;
    }
    const { fling } = this;
    strip.visible = fling < 1;
    strip.position.set(this.dir * fling * 3.1, shape.height / 2 + 0.002 + 1.3 * fling - 1.5 * fling * fling, 1.2 * fling);
    strip.rotation.set(1.4 * fling, 0, -this.dir * 1.9 * fling);
    rearLid.rotation.x = -(pack ? 2.05 : 1.95) * spring(part(open, 0, 0.72));
    frontLid.rotation.x = (pack ? 2.35 : 2.2) * spring(part(open, 0.04, 0.8));
    flaps[0].rotation.z = 2.1 * spring(part(open, 0.3, 1));
    flaps[1].rotation.z = -2.1 * spring(part(open, 0.34, 1));
    leak.material.uniforms.power.value = Math.max(this.peel, this.glow) * (1 - open);
    core.material.uniforms.power.value = (pack ? 0.95 : 0.4) * this.glow * part(open, 0, 0.5);
    beam.material.uniforms.power.value = 0.62 * this.glow * part(open, 0.2, 1);
    beam.rotation.y = -box.rotation.y;
    for (const glow of [leak, core, beam]) glow.visible = glow.material.uniforms.power.value > 0.002;
  }

  /** 还在盒子里时跟着盒子走，抽到后半程逐渐摆正、凑近。 */
  placePass(now) {
    const { box, pass, pull, close, old } = this;
    const fall = settle(this.drop);
    const { fitting } = pass.userData;
    const loose = ease(part(pull, 0.45, 1));
    const swing = Math.sin(pull * Math.PI);
    fitting.position.set(0, 1.68 - 1.7 * (1 - ease(part(pull, 0.05, 0.6))), 0);
    fitting.rotation.z = 0.1 * swing * Math.sin(8 * pull);
    // 整盒矮一些，刚出来时缩小，免得从盒底露出来。
    pass.scale.setScalar((this.kind === 'pack' ? 0.7 : 0.42 + 0.28 * loose) + 0.26 * close);
    const shake = this.shiver * Math.sin(now * 0.071);
    pass.position.set(box ? 0 : 0.03 * shake, -0.72 + 0.57 * close + 5.6 * (1 - fall), 0);
    pass.rotation.set(this.pitch - 0.024, this.angle, (box ? 0 : 0.02 * shake) + 0.16 * (1 - fall), 'YXZ');
    if (box) {
      const inside = new THREE.Vector3(0, -0.42 + 6.9 * pull ** 1.6 * 0.86, -0.02).applyQuaternion(box.quaternion).add(box.position);
      pass.position.lerp(inside, 1 - loose);
      pass.quaternion.slerp(box.quaternion, 1 - loose);
    }
    pass.rotateY(this.turn);
    if (!old) return;
    const gone = ease(this.drop);
    old.pass.scale.setScalar(0.96 * (1 - 0.86 * gone));
    old.pass.position.set(0, -0.15 - 2.9 * gone, 0.6);
    old.pass.rotation.set(0.5 * gone, old.turn, 0, 'YXZ');
    old.halo?.tick(now / 1000, old.shine * (1 - gone));
  }

  dispose() {
    if (this.disposed) return;
    this.clearOld();
    this.halo?.dispose();
    this.lamp?.dispose();
    release(this.ready?.pass);
    super.dispose();
  }
}

/** 建好拆盒舞台。kind 为 pack 时要给 card，会一并备好通行证两面的贴图；stage 需要已经在页面上。 */
export async function createUnbox(stage, kind, color, on, card) {
  const art = card ? await passArt(card) : null;
  return Object.assign(new Unbox(stage, kind, color, on), { art });
}

// ---------- 抽卡页的待机盒子 ----------

const IDLE_FRAME = 1000 / 31;

class Showcase extends Stage {
  constructor(stage, lost) {
    super(stage, lost);
    this.angle = 0;
    this.spin = 0;
    this.pitch = this.tilt = 0;
    this.lift = 0;
    this.phase = 0;
    this.lastDraw = 0;
  }

  /** 换一期盒子：转一圈，转到侧面时换上新的。 */
  async setPool(pool) {
    const ticket = (this.ticket = {});
    const swap = () => {
      if (this.ticket !== ticket || this.disposed) return;
      release(this.box);
      this.box = makeBox('pack', pool, 1);
      this.scene.add(this.box);
    };
    if (!this.box || this.paused) {
      swap();
      await this.animate(this.paused ? 0 : 620, (t) => {
        this.lift = 1 - settle(t);
        this.spin = -1.6 * (1 - settle(t));
      });
      return;
    }
    let swapped = false;
    await this.animate(560, (t) => {
      this.spin = 2 * Math.PI * ease(t);
      if (!swapped && t > 0.42) {
        swapped = true;
        swap();
      }
    });
    if (!swapped) swap();
    if (this.ticket === ticket) this.spin = 0;
    this.request();
  }

  pause(value) {
    if (this.paused === value) return;
    this.paused = value;
    if (value) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.stop();
      this.spin = this.lift = 0;
    } else {
      this.last = 0;
      this.request();
    }
  }

  down(event) {
    if (this.pointer || !event.isPrimary || event.button !== 0) return;
    this.pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, angle: this.angle, touch: event.pointerType !== 'mouse' };
    this.stage.setPointerCapture(event.pointerId);
  }

  move(event) {
    const { pointer } = this;
    if (!pointer || event.pointerId !== pointer.id) return;
    this.angle = pointer.angle + (event.clientX - pointer.x) * 0.011;
    if (!pointer.touch) this.tilt = clamp((event.clientY - pointer.y) * 0.006, -0.5, 0.7);
    this.request();
  }

  up(event) {
    if (!this.pointer || event.pointerId !== this.pointer.id) return;
    this.pointer = null;
    this.tilt = 0;
    this.goal = Math.round(this.angle / Math.PI) * Math.PI;
  }

  /** 待机时慢慢左右摆，限制在约 30 帧，省电。 */
  render(now) {
    if (!this.motion && !this.pointer && now - this.lastDraw < IDLE_FRAME - 4) {
      this.frame = 0;
      this.request();
      return;
    }
    this.lastDraw = now;
    super.render(now);
  }

  draw(now, damping) {
    if (!this.box) return false;
    if (!this.pointer && this.goal !== undefined) this.angle += (this.goal - this.angle) * damping * 0.6;
    this.pitch += (this.tilt - this.pitch) * damping;
    this.box.rotation.set(0.13 + 0.035 * Math.sin(now / 2300) + this.pitch, this.angle + this.spin - 0.12 + 0.36 * Math.sin(now / 1900), 0, 'YXZ');
    this.box.position.y = 0.035 * Math.sin(now / 1500) - 5 * this.lift;
    this.camera.position.z = this.fit(2.35, 4.05);
    return true;
  }
}

/** 抽卡页的待机盒子。返回 { setPool, pause, dispose }；画面丢失时调用 lost()。 */
export const createShowcase = (stage, lost) => new Showcase(stage, lost);
