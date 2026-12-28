// 通行证模型：外形、正反两面的印刷、挂带、磨损和品质特效，以及画布舞台 Stage。
// 开盒（unbox.js）和检视（card-viewer.js）共用，保证抽到的和仓库里看到的是同一张卡。
import * as THREE from './vendor/three.module.min.js';
import { labelArt, passFront, passLayers, passPair, passRear, strapArt } from './box-art.js?v=20261229-68';
import { colorOf, marksOf, rankOf } from './pass-traits.js?v=20261229-68';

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

const PRINT_VERTEX = `
varying vec2 coord; varying vec3 plane;
void main() { coord = uv; plane = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
// 印刷面，从下往上：底图、立绘、不动的边框和文字栏、品质特效、磨损。特效只上在背景上，人物身上正看几乎没有，倾斜时也只泛出很淡的一层。
// finish 是款式，名字在 pass-traits.js 的 FINISHES：0 是默认款式，只有塑料的一点反光，稀有以上再加一圈品质色的边框；
// 1–4 是特殊款式：普通是一层淡淡的光，稀有是镭射膜、立体或光栅，史诗是整面的光效。
// 5 星：日冕是人物背后的一轮太阳，流火是从下面烧上来的火，虹彩是绕着人物转的彩光，另有流动的金边；第 2 种已经取消。
// 红色大隐藏只有默认款式猩红，它不是素的：血像绸子一样顺着背景不停往下流。
// prism 是棱彩大隐藏：白底原画上有几道棱镜分出来的彩光，转动时跟着移动，默认款式殿堂也有；特殊款式只有幻晶，白底上加光看不出来，所以它的光是乘上去的颜色。
// 着色器分三份编译，每份只带自己用得到的款式：棱彩版（PRISM）、5 星以上（HIGH）、其余。都写在一起编译要慢一倍，头一次打开会卡。
// split 表示已经分层（box-art.js 的 passLayers）：整幅立绘按深度图 relief 各浮各的，没有固定的凸起区域；越靠近底部的文字栏起伏越小，
// 到文字栏上沿正好贴平（heightAt），画面和文字栏连成一整面。总的高低差由 depth 决定。cover 盖在最前面，不跟着动。
// 光栅卡往两侧转过去会翻到 pair 那张；没有 pair 的翻成同一张的银蓝单色版。
// 磨掉的地方露出塑料底，特效也跟着没了。
const PRINT_FRAGMENT = `
uniform sampler2D art, marks, figure, relief, cover, strips, pair; uniform float foil, tier, finish, wear, seed, time, depth, split, paired, lens, rear;
varying vec2 coord; varying vec3 plane;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 71.7))) * 4375.5); }
vec2 hash2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 4358.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .52 + noise(p * 2.1 + 7.) * .27 + noise(p * 4.3 + 3.) * .14 + noise(p * 8.7 + 1.) * .07; }
vec3 rainbow(float t) { return .5 + .5 * cos(6.2831853 * (t + vec3(.1, .39, .67))); }
/** 到卡边或挂孔边的距离，卡内为正。 */
float rimOf(vec2 p) {
  vec2 q = abs(p) - vec2(.9, 1.8) + .061;
  float box = .061 - length(max(q, 0.)) - min(max(q.x, q.y), 0.);
  return min(box, length(vec2(max(abs(p.x) - .355, 0.), p.y - 1.7)) - .05);
}
#if !defined(HIGH)
/** 碎冰纹：x 是这块碎片的编号，y 是到裂缝的距离。 */
vec2 shard(vec2 p) {
  vec2 cell = floor(p), id = vec2(0.); float near = 9., next = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 at = cell + vec2(float(x), float(y));
    float d = length(at + hash2(at) - p);
    if (d < near) { next = near; near = d; id = at; } else next = min(next, d);
  }
  return vec2(hash(id + 3.7), next - near);
}
#endif
#ifndef PRISM
/** 一层星点：size 越大越密，keep 是留下的比例。 */
float stars(vec2 p, float size, float keep, float tilt) {
  vec2 cell = floor(p * size), seat = fract(p * size) - .5;
  float glint = pow(max(0., cos(6.2832 * (hash(cell) + tilt * 2.3 + time * .07 * (hash(cell + 5.) - .5)))), 60.);
  return glint * step(1. - keep, hash(cell + 9.)) * (1. - smoothstep(.08, .4, length(seat)));
}
#endif
#if !defined(HIGH) && !defined(PRISM)
vec3 simple(vec2 p, float band, float tilt, float wave) {
  if (finish < 1.5) {
    // 流光：一宽一窄两道光斜着扫过
    float at = p.x * .5 + p.y * .32 + tilt * 1.5 - time * .16;
    return vec3(.78, .9, 1.) * (pow(.5 + .5 * cos(at * 6.2832), 16.) * .6 + pow(.5 + .5 * cos((at - .11) * 6.2832), 120.) * .55);
  }
  if (finish < 2.5) return mix(vec3(1.), rainbow(band * .7 + fbm(p * .9 + seed) * .5), .7) * (.2 + .42 * wave * wave); // 珠光
  if (finish < 3.5) return vec3(.94, .97, 1.) * (stars(p, 9., .5, tilt) + stars(p + 3.7, 18., .4, tilt)) * 1.6; // 星点
  // 柔晕：人物背后一团慢慢起伏的暖光
  float far = length((p - vec2(0., .35)) * vec2(1., .72));
  return vec3(1., .66, .26) * exp(-far * far * 1.1) * (.72 + .12 * sin(time * .9) + .16 * wave);
}
vec3 rare(vec2 p, float band, float tilt, float wave, float shine) {
  if (finish < 1.5) return rainbow(band * 1.3 + .2) * (shine * .34 + pow(.5 + .5 * cos((band - .2) * 12.6), 14.) * .12);
  if (finish < 3.5) return vec3(0.); // 立体和光栅不加光：立体靠画面前后错开，远处蒙一层雾（在 main 里）；光栅是翻图
  float r = length(p - vec2(-.3, .8));
  return rainbow(r * .5 + band * .6) * pow(.5 + .5 * sin(r * 30. - tilt * 9. - time * .7), 7.) * (.08 + .32 * wave);
}
vec3 epic(vec2 p, float band, float tilt, float wave) {
  if (finish < 1.5) {
    vec2 ice = shard(p * 3.8 + vec2(p.y * .5, 0.));
    float flash = pow(max(0., cos(6.2832 * (ice.x + tilt * 1.35 + coord.y * .3))), 9.);
    return rainbow(ice.x * .7 + band * .8) * (flash * .27 + (1. - smoothstep(0., .035, ice.y)) * (.05 + .3 * flash));
  }
  if (finish < 2.5) {
    float drift = fbm(vec2(p.x * 1.4, p.y * .6 - time * .1) + seed) * 6.;
    float veil = pow(.5 + .5 * sin(p.x * 5. + drift + time * .35 + tilt * 5.), 3.);
    vec3 tint = mix(vec3(.16, 1., .72), vec3(.66, .34, 1.), smoothstep(-1.1, 1.3, p.y + sin(p.x * 3. + time * .3) * .3));
    return tint * veil * (.16 + .34 * smoothstep(-1.7, .9, p.y));
  }
  if (finish < 3.5) {
    float cloud = fbm(p * 1.5 + vec2(time * .025, tilt * .5) + seed);
    vec3 tint = mix(vec3(.2, .36, 1.), vec3(.86, .34, 1.), smoothstep(.35, .7, fbm(p * 1.1 - time * .02 + 4.)));
    return tint * pow(cloud, 2.2) * .85 + vec3(.9, .94, 1.) * (stars(p + tilt * .1, 15., .34, tilt) * 1.3 + stars(p + tilt * .22, 30., .22, tilt));
  }
  vec2 q = mat2(.7071, -.7071, .7071, .7071) * p * 2.7, f = fract(q) - .5;
  float side = floor(atan(f.y, f.x) / 1.5708 + 2.), id = hash(floor(q) * 4. + side);
  float flash = pow(max(0., cos(6.2832 * (id * .6 + tilt * 1.5 + coord.y * .5 + time * .02))), 5.);
  float seam = 1. - smoothstep(.0, .03, min(abs(abs(f.x) - abs(f.y)), .5 - max(abs(f.x), abs(f.y))));
  return rainbow(id * .4 + band) * (flash * .36 + seam * (.05 + .25 * wave));
}
#endif
#ifdef HIGH
/** 火的颜色：暗红、橙，最旺的地方发白。 */
vec3 blaze(float heat) { return clamp(vec3(heat * 1.5, heat * heat * heat * 1.5, pow(heat, 6.)), 0., 1.); }
/** 日冕：人物背后一轮太阳，光一缕缕往外流，转动时跟着摆。 */
vec3 corona(vec2 q, float tilt, float wave) {
  vec2 from = q - vec2(0., .55);
  float far = length(from);
  vec2 way = from / max(far, .001);
  float broad = fbm(way * 2.3 + vec2(seed + tilt * .7, far * .45 - time * .06));
  float narrow = fbm(way * 5.5 + vec2(far * .8 - time * .11, seed + 4. - tilt * 1.1));
  float ray = smoothstep(.3, .78, broad) * 1.25 + smoothstep(.45, .8, narrow) * .7;
  float power = exp(-far * far * 3.) * .95 + ray * (.5 + .5 * wave) / (1. + far * far * 1.1);
  return mix(vec3(1., .5, .1), vec3(1., .95, .74), clamp(power, 0., 1.)) * power;
}
/** 流火：火从文字栏后面烧上来，两边窜得高。x 是火有多旺，y 是火星。 */
vec2 flames(vec2 q) {
  float height = (q.y + 1.) / 2.8;
  vec2 at = vec2(q.x * 2.1, q.y * 1.05 - time * .8) + seed;
  float lick = fbm(at + vec2(fbm(at * 1.6 + 5.) * 1.1, 0.));
  float curl = noise(vec2(q.x * 6.5 + lick * 2., q.y * 3. - time * 1.9));
  // 火舌：越往上越少，尖上散开；边上是暗红，越往里越亮，只有火芯发黄。
  float fire = clamp((lick * 1.5 + curl * .25 + smoothstep(.25, .9, abs(q.x)) * .5 - height * 1.35 - .2) * 1.5, 0., 1.) * (.62 + .38 * curl);
  vec2 grid = vec2(q.x * 6.5 + .3 * sin(q.y * 2. + time * .8), q.y * 4.6 - time * 1.2), cell = floor(grid), born = hash2(cell);
  float spark = step(.74, hash(cell + 3.)) * (1. - smoothstep(.02, .15, length(fract(grid) - .25 - born * .5))) * (.5 + .5 * sin(time * 5. + born.x * 40.));
  return vec2(fire, spark * clamp(1.25 - height, 0., 1.));
}
/** 虹彩：彩光绕着人物打转。 */
vec3 iris(vec2 p, float tilt) {
  vec2 from = p - vec2(0., .35);
  float r = length(from), around = atan(from.y, from.x);
  float swirl = pow(.5 + .5 * sin(around * 3. + r * 8. - time * .8 + tilt * 6.), 3.);
  float halo = 1. - smoothstep(0., .05, abs(fract(r * 1.6 - time * .12) - .5) * .5);
  return rainbow(around / 6.2832 + r * .45 - time * .05 + tilt) * smoothstep(.1, .8, r) * (swirl * .42 + halo * .2);
}
/** 猩红：血贴着背景一股股往下流，宽窄、快慢一直在变，没有固定的形状。x 是盖住多少，y 是液面高低，用来算反光。 */
vec2 stream(vec2 q) {
  // 每一处横坐标流得快慢不一样，往下推的前沿就是一股一股的。
  float lag = noise(vec2(q.x * 3.4 + seed, 2.)) * 1.5;
  float sway = noise(vec2(q.x * 1.4 + seed, q.y * .8 + time * .2)) + .35 * noise(vec2(q.x * 3.6, q.y * 1.9 + time * .5 + seed));
  float broad = noise(vec2(q.x * 2.6 + sway * 1.2 + seed, q.y * .72 + lag + time * .3));
  float fold = noise(vec2(q.x * 5.6 + sway * 2.6, q.y * 1.15 + lag * 1.6 + time * .62 + seed));
  float fine = noise(vec2(q.x * 9. + sway * 5., q.y * 3.2 + lag * 2. + time * 1.9));
  return vec2(smoothstep(.34, .56, broad + (fold - .5) * .3 + abs(q.x) * .08 + smoothstep(-.6, 1.8, q.y) * .12), broad * .62 + fold * .34 + fine * .13);
}
#endif
#ifdef PRISM
/** 一道白光穿过棱镜分成的彩带，返回每种颜色被吸掉多少。 */
vec3 spread(float turn, float width) {
  float at = fract(turn) / width;
  vec4 far = (vec4(at) - vec4(.74, .04, .34, 1.)) / vec4(.24, .24, .24, .26), bump = exp(-far * far);
  return vec3(bump.x, bump.y + .62 * bump.w, bump.z) * clamp(at / .3, 0., 1.) * clamp((1. - at) / .3, 0., 1.);
}
/** 棱彩版的彩光，乘到画面上。tilt 为 0 就是印在卡面上的样子（算法同 make-stars.py 的 beams()），歪过去两组光带往相反方向移动。 */
vec3 beams(vec2 at, float tilt) {
  float along = at.x * .83 + at.y * .56, across = at.x * .92 - at.y * .33;
  vec3 haze = (1. - rainbow(along * .8 + tilt)) * .05;
  return 1. - clamp(haze + spread(along / 1.02 + .52 + tilt * .8, .52) * .4 + spread(across / .71 + .3 - tilt * 1.2, .26) * .26, 0., 1.);
}
/** 棱彩版的特殊款式幻晶：切成一块块的晶面，转到哪块哪块亮。返回颜色和浓淡。 */
vec4 prismatic(vec2 p, float band, float tilt, float wave) {
  vec2 ice = shard(p * 4.2 + vec2(p.y * .5, 0.));
  float lit = pow(.5 + .5 * cos(6.2832 * (ice.x + tilt * 1.35 + coord.y * .3 + time * .02)), 4.);
  return vec4(rainbow(ice.x * 1.7 + band * .6), .1 + .5 * lit + .34 * (1. - smoothstep(0., .04, ice.y)));
}
#endif
/** 没印字的画面。棱彩版透明的地方是白纸。at 是卡面像素坐标。 */
vec4 unprinted(vec2 at) {
  vec4 plain = textureLod(figure, vec2(at.x / 700., 1. - at.y / 1400.), 0.);
  #ifdef PRISM
    plain = vec4(plain.rgb + (1. - plain.a) * PAPER, 1.);
  #endif
  return plain;
}
/** 卡面比没印字的立绘亮出多少。row 是 at 在 strips 里的位置。 */
float gain(vec2 at, vec2 row) {
  return dot(textureLod(strips, vec2(row.x / 700., 1. - row.y / 56.), 0.).rgb - unprinted(at).rgb, vec3(.3333));
}
/** 印在画面上的小字：和立绘相减，再扣掉两侧没有字的地方量到的底光。返回颜色和浓淡。 */
vec4 smallType(vec2 at) {
  bool upright = at.x > 20. && at.x < 42. && at.y > 310. && at.y < 558.;
  if (!upright && (at.y < 34. || at.y > 49. || at.x < 34. || at.x > 666.)) return vec4(0.);
  vec4 plain = unprinted(at);
  vec3 ink = upright ? vec3(.97, .957, .91) : at.x < 350. ? vec3(.957, .925, .83) : vec3(.95, .784, .294);
  vec2 row = upright ? vec2(at.y - 300., at.x + 11.) : vec2(at.x, at.y - 26.);
  float near = upright ? 19. - at.x : 31. - at.y, far = upright ? 43. - at.x : 52. - at.y;
  vec2 across = upright ? vec2(1., 0.) : vec2(0., 1.);
  float glow = .5 * (gain(at + across * near, row + vec2(0., near)) + gain(at + across * far, row + vec2(0., far)));
  #ifdef PRISM
    // 底下亮的地方印的是深色字。
    float mark = gain(at, row) - glow;
    if (mark < 0.) ink = vec3(.17, .18, .24); else ink = vec3(1.);
    return vec4(ink, min(1., max(0., abs(mark) - .06) / max(.2, abs(dot(ink - plain.rgb, vec3(.3333))))));
  #endif
  float over = max(0., gain(at, row) - glow - .04) / max(.2, dot(ink - plain.rgb, vec3(.3333)));
  return vec4(ink, min(1., over) * step(.98, plain.a));
}
vec3 screen(vec3 under, vec3 light) { return 1. - (1. - under) * (1. - clamp(light, 0., 1.)); }
/** 画面在 at 这里浮起多高，.35 是贴着卡面不动的那一层。越靠近底部的文字栏起伏越小，到文字栏上沿正好贴平：画面和文字栏是连着的一整面，中间没有错开的缝。 */
float heightAt(vec2 at) { return .35 + (textureLod(relief, at, 0.).r - .35) * smoothstep(.235, .45, at.y); }
void main() {
  vec2 p = (coord - .5) * vec2(1.8, 3.6);
  float rim = rimOf(p);
  float tilt = plane.x * .92 - plane.y * .55;
  float slant = smoothstep(.1, .42, length(plane.xy));
  float inside = smoothstep(.02, .24, rim) * smoothstep(-1.12, -.75, p.y);
  vec2 haze = vec2(0.), deep = p;
  float edge = 0., veil = 0.; // veil：这里被边框、品质标、文字栏或小字盖住了多少
  #ifdef HIGH
    // 流火：火上面的热气让背景微微晃动，人物不晃。
    if (finish > 2.5 && finish < 3.5) haze = (vec2(noise(vec2(p.x * 6., p.y * 4. - time * 1.5)), noise(vec2(p.x * 6. + 9., p.y * 4. - time * 1.2))) - .5) * vec2(.016, .008) * (1. - smoothstep(-.9, 1.1, p.y));
  #endif
  vec4 under = texture2D(art, coord + haze);
  vec3 base = under.rgb;
  float empty = 1.; // 棱彩版：这里有多少是没画东西的白底
  #ifdef PRISM
    // 分了层的从白纸开始，画面、小字和文字栏一层层放上去，最后再照上彩光；背面在色块上直接铺。
    vec2 spot = vec2(coord.x, 2. - coord.y * 2.);
    vec3 still = beams(spot, 0.), moved = beams(spot, tilt);
    float fall = smoothstep(1000., 1104., spot.y * 700.);
    if (split > .5) base = vec3(PAPER);
    else base *= mix(vec3(1.), moved, step(96., spot.x * 700.));
  #endif
  // 画面里靠前的部分，特效要避开；没分层的按中间一个椭圆算。
  float person = (1. - smoothstep(.55, 1.15, length((p - vec2(0., .2)) * vec2(1.05, .62)))) * inside;
  if (split > .5) {
    // 找出正好错开到这个像素的那一处画面：比 .35 靠前的往外浮，靠后的往里沉。稍微一歪就错开不少，歪到底不超过 .12 个卡宽。
    // 深度图的坡度有上限（make-depth.py），所以答案只有一个，对半找就行，侧着看也不会扯开。步数固定、不提前跳出，取图也都写明层级：
    // 在分叉里让显卡自己推算层级，结果不确定，部分手机会沿等深线画出一圈圈虚线。
    float far = length(plane.xy);
    vec2 lean = plane.xy / max(far, .001) * tanh(far / .35) * vec2(1., .5) * depth * .12;
    float level = .5;
    for (float pace = .25; pace > .001; pace *= .5) level += heightAt(coord - lean * (level - .35)) > level ? pace : -pace;
    vec2 at = coord - lean * (level - .35);
    deep = p + lean * vec2(.45, .9); // 特效画在最远的那一层上，跟着背景一起错开
    float raised = smoothstep(.25, .55, textureLod(relief, at, 0.).r);
    // 画面被挤密或拉开了多少，由深度图的坡度直接算出来，再按这个密度取图。拿相邻像素的取图位置相减来估会带进噪点，侧着看人物就发虚。
    vec2 grade = vec2(heightAt(at + vec2(.006, 0.)) - heightAt(at - vec2(.006, 0.)), heightAt(at + vec2(0., .003)) - heightAt(at - vec2(0., .003))) / vec2(.012, .006);
    float give = 1. / max(.3, 1. + dot(grade, lean));
    vec2 across = dFdx(coord), down = dFdy(coord);
    at += haze * (1. - raised);
    vec4 body = textureGrad(figure, at, (across - lean * dot(grade, across) * give) * .8, (down - lean * dot(grade, down) * give) * .8);
    // 光从左上来，歪过去时跟着变：朝光的坡亮一点，背光的坡和人物旁边的背景落下影子；远处略暗，人物就从画面里站出来。
    float slope = heightAt(at + lean * .5 + vec2(-.022, .014) * depth) - level;
    base = base * (1. - body.a) + body.rgb;
    base *= 1. - depth * vec3(.3, .25, .17) * smoothstep(0., .5, slope);
    #ifndef PRISM
      base *= 1. - depth * .14 * (1. - smoothstep(.1, .6, level));
    #endif
    base += base * (1. - base) * depth * .4 * smoothstep(.02, .35, -slope);
    #if !defined(HIGH) && !defined(PRISM)
      // 立体：远处蒙一层淡淡的蓝雾，越远越浓，前后分得更开。
      if (tier > .5 && tier < 1.5 && finish > 1.5 && finish < 2.5) base = mix(base, base * .72 + vec3(.06, .12, .2), (1. - smoothstep(.05, .5, level)) * .5);
    #endif
    #ifdef PRISM
      person = body.a * textureLod(relief, at, 0.).g; // 棱彩版的深度图里另存了人物蒙版
    #else
      person = body.a * raised;
    #endif
    #ifdef HIGH
      // 日冕和流火的光打在人物朝着光的那一侧：日冕从背后的太阳来，流火从下面来。
      if (finish > .5 && (finish < 1.5 || (finish > 2.5 && finish < 3.5))) {
        vec2 toward = finish < 1.5 ? normalize(vec2(0., .55) - deep) * vec2(.03, .015) : vec2(0., -.017);
        edge = person * (1. - textureLod(figure, at + toward, 4.).a) * (finish < 1.5 ? 1. : 1. - smoothstep(-.9, .9, p.y));
      }
    #endif
    vec4 type = smallType(vec2(coord.x * 700., (1. - coord.y) * 1400.));
    vec4 front = texture2D(cover, coord);
    veil = max(front.a, type.a);
    #ifdef PRISM
      // cover 上已经印着不动的彩光，只补上移动后的差别。
      empty = 1. - body.a;
      float amount = (1. - person) * (1. - .55 * body.a) * (1. - .6 * fall);
      base *= 1. - (1. - moved) * amount;
      front.rgb *= mix(vec3(1.), (1. - (1. - moved) * .4) / (1. - (1. - still) * .4), fall);
    #endif
    base = base * (1. - front.a) + front.rgb;
    base = mix(base, type.rgb, type.a);
  }
  float ridge = 0.;
  #ifndef PRISM
  if (lens > .5) {
    float row = coord.x * 84., at = fract(row) - .5;
    float view = abs(plane.x + (coord.x - .5) * .05) + at * .07;
    float turn = smoothstep(.21, .27, view) * smoothstep(.0, .05, rim) * smoothstep(-1.12, -.85, p.y);
    turn *= smoothstep(0., .014, length(max(abs(p - vec2(.687, 1.56)) - vec2(.112, .046), 0.))); // 品质标不翻
    float gray = dot(base, vec3(.3, .59, .11));
    vec3 other = paired > .5 ? texture2D(pair, coord).rgb : mix(vec3(.03, .07, .2), vec3(.8, .95, 1.), pow(gray, .8)) * (.92 + .16 * rainbow(coord.y * .9 + tilt));
    base = mix(base, other, turn);
    ridge = cos(at * 6.2832) * smoothstep(.08, .3, abs(plane.x)) * inside;
    person = 1.;
  }
  #endif
  float band = coord.x * .62 + coord.y * .64 + tilt * 1.6;
  float wave = sin(band * 7.4 + 1.7) * .5 + .5;
  float shine = pow(max(0., cos((band - .63) * 6.28)), 28.) * (tier > .5 ? 1. - person * (1. - .3 * slant) : 1.);
  float ink = smoothstep(.13, .70, max(max(base.r, base.g), base.b));

  vec4 mark = texture2D(marks, coord);
  float fine = noise(p * 90. + seed), rough = fbm(p * 6.5 + seed);
  float corner = 1. - smoothstep(0., .5, length(abs(p) - vec2(.9, 1.8)));
  // 磨边：从卡边往里啃，角上最重；磨损很高时中间也会整块掉漆。
  float reach = (pow(wear, 2.6) * .115 + wear * .02) * (.25 + 2.4 * rough * rough + 1.1 * corner);
  float bare = wear < .03 ? 0. : 1. - smoothstep(reach * .7, reach + .004, rim + (fine - .5) * .02 * wear);
  float flake = fbm(p * 2.7 + seed * 1.7) + (fine - .5) * .08;
  bare = max(bare, smoothstep(0., .02, flake - mix(1.12, .675, wear)));
  bare = max(bare, mark.g);
  float whole = 1. - bare;

  float grain = hash(floor(coord * vec2(960., 1750.))) - .5;
  vec3 metal = base * (.57 + .36 * wave) + rainbow(band * .94) * (.11 + .24 * wave) + grain * .094;
  float mask = ink * (1. - smoothstep(.93, .99, min(base.r, min(base.g, base.b)))) * (1. - person);
  vec3 rgb = mix(base, metal, mask * foil) + (.055 + .155 * foil) * shine;

  float fresh = whole * (1. - wear * .55);
  bool special = finish > .5;
  #ifdef PRISM
  if (special) {
    vec4 gem = prismatic(p, band, tilt, wave);
    float dose = clamp(gem.a, 0., 1.) * mix(.5, 1., empty) * fresh * inside * smoothstep(0., .014, length(max(abs(p - vec2(.687, 1.56)) - vec2(.112, .046), 0.))); // 不盖住星星
    // 空白处先把底下的彩光退成白的再上色，不然两种颜色乘在一起会发灰。
    vec3 pale = mix(rgb, vec3(max(rgb.r, max(rgb.g, rgb.b))), min(1., dose * 1.8) * empty);
    rgb = mix(pale * mix(vec3(1.), .35 + .65 * gem.rgb, dose), screen(rgb, gem.rgb * gem.a * fresh * mix(.04, .3, slant)), person);
  }
  #else
  #ifdef HIGH
  // 能上特效的地方：文字栏以上、离卡边一点，不盖住边框、星星和小字。
  float open = smoothstep(-1.12, -.75, p.y) * smoothstep(0., .08, rim) * (1. - veil) * max(rear, smoothstep(0., .014, length(max(abs(p - vec2(.687, 1.56)) - vec2(.112, .046), 0.))));
  if (special) {
    vec3 light = rainbow(band * 1.3 + .2) * shine * .2 + stars(p, 46., .2, tilt) * 1.1, backlit = vec3(0.);
    vec4 coat = vec4(0.);
    if (finish < 1.5) {
      light += corona(deep, tilt, wave);
      backlit = vec3(1., .86, .52) * 1.1;
    } else if (finish < 3.5) {
      vec2 fire = flames(deep);
      // 火自己是有颜色的一层，亮的背景上也看得见；再加上照出来的光和火星。
      coat = vec4(blaze(fire.x), smoothstep(0., .45, fire.x) * .82 * open);
      light += (blaze(fire.x) * .5 + vec3(1., .62, .2) * fire.y) * mix(.1, 1., open);
      backlit = vec3(1., .46, .1) * 1.2;
    } else light += iris(p, tilt);
    // 火是盖上去的一层，只在背景上；光是加上去的。人物身上正看几乎不加光，歪过去也只泛出很淡的一层，脸不会发白。
    // 流火在画面下半截可以烧到人物身前一点，不然人物占满画面的卡看不到火；上半截有脸，不碰。
    float clear = finish > 2.5 && finish < 3.5 ? 1. - person * (.68 + .32 * smoothstep(-.7, .3, p.y)) : 1. - person;
    rgb = mix(rgb, coat.rgb, coat.a * clear * fresh);
    light *= (.7 + .3 * ink) * fresh;
    rgb = screen(rgb, mix(light, light * mix(.04, .14, slant), person) + backlit * edge * open * fresh);
  } else if (tier > 3.5 && rear < .5) {
    // 猩红：血贴着背景不停往下流，只在正面，薄的地方透出原画。血是湿的，一道道亮光顺着流，转动时也跟着走。
    vec2 flow = stream(deep);
    float wet = flow.x * (1. - person) * open * fresh;
    vec2 lie = (vec2(stream(deep + vec2(.02, 0.)).y, stream(deep + vec2(0., .04)).y) - flow.y) / vec2(.02, .04) * .8;
    vec3 facing = normalize(vec3(-lie, 1.)), sun = normalize(vec3(-.4 - plane.x * 1.8, .45 - plane.y * 1.6, .8));
    vec3 blood = mix(vec3(.13, 0., .008), vec3(.66, .012, .03), smoothstep(.3, 1., dot(facing, sun)));
    rgb = mix(rgb * mix(vec3(1.), vec3(.6, .06, .06), wet), blood, wet * .8);
    float gloss = max(0., dot(facing, normalize(sun + vec3(0., 0., 1.))));
    rgb += (vec3(1., .3, .27) * pow(gloss, 14.) * .36 + vec3(1., .7, .66) * pow(gloss, 44.) * .2) * wet;
  }
  #else
  if (special) {
    vec3 light = tier < .5 ? simple(p, band, tilt, wave) : tier < 1.5 ? rare(p, band, tilt, wave, shine)
      : rainbow(band * 1.3 + .2) * shine * .2 + epic(p, band, tilt, wave) + stars(p, 46., .1, tilt) * 1.1;
    light *= (.45 + .55 * ink) * fresh;
    // 正看时人物身上几乎不加光，歪过去也只泛出很淡的一层，脸不会发白。
    rgb = screen(rgb, mix(light, light * mix(.05, .16, slant), person));
    rgb += ridge * vec3(.05) * fresh;
  }
  #endif
  #endif
  if (tier > .5) {
    float lit = .22 + .78 * wave;
    float frame = smoothstep(.026, .031, rim) * (1. - smoothstep(.041, .046, rim));
    #ifdef PRISM
    vec3 trim = .3 + .62 * rainbow(band * 1.1 + time * .05);
    #else
    vec3 trim = tier > 3.5 ? mix(vec3(.62, .05, .05), vec3(1., .5, .4), wave) : tier > 2.5 ? mix(vec3(.72, .45, .12), vec3(1., .9, .58), wave) : mix(vec3(.62, .7, .8), rainbow(band * 1.7), tier > 1.5 ? .6 : .3);
    #endif
    float around = atan(p.y * .5, p.x);
    float run = special && tier > 2.5 ? pow(.5 + .5 * cos(around - time * 1.1), 26.) + pow(.5 + .5 * cos(around - time * 1.1 + 3.1416), 26.) : 0.;
    rgb = mix(rgb, trim * (.62 + .6 * lit) + run, frame * fresh * (tier > 1.5 ? .92 : .6));
  }

  // 旧了会褪色发黄、积灰；细划痕平时很淡，对着光才亮起来。
  float gray = dot(rgb, vec3(.3, .59, .11));
  rgb = mix(rgb, (vec3(gray) * .82 + .13) * vec3(1.03, .99, .87), wear * .4);
  float grime = smoothstep(.44, .82, fbm(p * 2.3 + seed * .7 + 9.)) * wear + corner * wear * .22;
  rgb *= 1. - grime * vec3(.32, .39, .52);
  rgb = mix(rgb, vec3(.8, .79, .75), mark.b * .34);
  float raking = .1 + 1.3 * pow(max(0., cos((band - .63) * 6.28)), 7.);
  rgb += mark.r * (.09 + .5 * raking) * (.35 + .65 * gray);
  vec3 plastic = vec3(.9, .89, .85) * (.84 + .14 * wave + .08 * (fine - .5)) * (1. - grime * .5) * (1. - wear * .16);
  float lip = smoothstep(.15, .5, bare) * (1. - smoothstep(.5, .95, bare));
  rgb = mix(rgb, plastic, bare) - lip * .16;
  rgb += (.13 + .15 * step(.5, tier)) * (1. - wear * .5) * pow(1. - abs(plane.z), 3.);
  gl_FragColor = vec4(rgb, 1.);
}`;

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
      strips: { value: extra(layers?.strips) },
      pair: { value: lens ? extra(art.pair) : null },
      split: { value: layers ? 1 : 0 },
      depth: { value: rear ? 0 : depthOf(tier, finish) },
      lens: { value: lens ? 1 : 0 },
      paired: { value: lens && art.pair ? 1 : 0 },
      rear: { value: rear ? 1 : 0 },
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
  add(parent, geometry, material, rear ? -0.042 : 0.042).rotation.y = rear ? Math.PI : 0;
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
  const front = await passFront(card);
  const color = colorOf(card);
  const rear = passRear(card, color);
  const tier = rankOf(card.rarity);
  const finish = card.finish || 0;
  const lens = isLens(tier, finish);
  // 大隐藏的默认款式也有立体感，也要分层。
  const [layers, pair] = await Promise.all([front && (finish || tier > 3) && !lens ? passLayers(front, card.cutout, tier > 0, card.prism) : null, lens ? passPair(card) : null]);
  return { front: front || rear, rear, layers, pair, tier, color, prism: Boolean(card.prism), finish, wear: clamp(Number(card.wear) || 0), seed: card.seed || 0 };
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
    for (const { value } of Object.values(object.material.uniforms || {})) if (value?.isTexture) value.dispose();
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
