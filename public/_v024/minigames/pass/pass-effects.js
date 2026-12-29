// 印刷面着色器里各种款式的光效，拼进 pass-shader.js。按宏分成三份：棱彩版（PRISM）、5 星以上（HIGH）、其余。
/** 随机数和噪声，pass-wear.js 也用。 */
export const NOISE = `float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 71.7))) * 4375.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .52 + noise(p * 2.1 + 7.) * .27 + noise(p * 4.3 + 3.) * .14 + noise(p * 8.7 + 1.) * .07; }
`;

export const EFFECTS = `${NOISE}vec2 hash2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 4358.5); }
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
/** 猩红：往下淌的红光。x 是光幕有多亮，y 是光幕之间有多暗，z 是积在卡底的雾。 */
vec3 cascade(vec2 q, float tilt) {
  float t = time * .1;
  // 先把位置扭一下，光幕有宽有窄、弯着往下走，不是直上直下的条纹。
  vec2 bend = vec2(fbm(vec2(q.x * 1.1 + seed, q.y * .5 + t * .6)), noise(vec2(q.x * .9 + 7., q.y * .4 + t * .4 + seed))) - .5;
  vec2 at = vec2(q.x * 2.2 + bend.x * 1.7 + tilt * .6, q.y * .46 + t * 1.5 + bend.y * .6) + seed;
  float sheet = fbm(at) + (noise(vec2(at.x * 2.7 + 3., at.y * 1.4 + t * 2.)) - .5) * .2;
  float mist = fbm(vec2(q.x * 1.6 - t * .8 + seed, q.y * 2.6 + t * .5)) * exp(-max(0., q.y + 1.75) * 1.5);
  return vec3(smoothstep(.44, .8, sheet), 1. - smoothstep(.24, .56, sheet), clamp(mist * 1.5, 0., 1.));
}
/** 血滴往下滑的路线：在 y 这么高的地方偏左还是偏右。id 是这一滴的编号。 */
float course(float y, vec2 id) { return .034 * sin(y * 2.3 + id.x * 40.) + .016 * sin(y * 5.9 + id.y * 40.); }
/**
 * 猩红：一滴滴血贴着卡面滑下来，走走停停，身后拖一道湿痕，越远越窄越淡，滑过去就没了。每一列同时最多一滴，lane 是一列多宽，size 是血滴多大。
 * 叠在 rgb 上：血滴是鼓起来的，左上有一点高光，光透过去在右下照亮一片。show 是这里能露出多少，lean 是卡面歪了多少，高光跟着动。
 */
void bleed(vec2 p, float lane, float size, float show, vec2 lean, inout vec3 rgb) {
  float row = floor(p.x / lane), own = row + lane * 31.7 + seed, pace = time * (.085 + .05 * hash(vec2(own, 2.))) + hash(vec2(own, 5.)) * 7.;
  vec2 id = hash2(vec2(own, floor(pace)));
  float way = fract(pace), r = size * (.7 + .5 * id.y);
  if (show < .01 || id.x > .82) return; // 有的时候这一列空着
  // 走走停停：快的时候差不多两倍快，慢的时候几乎停住。
  way += sin(way * 25.13 + id.y * 6.28) * .036 - sin(id.y * 6.28) * .036;
  float head = 1.9 - way * 4.6, middle = (row + .5 + (id.x / .82 - .5) * .3) * lane;
  float above = p.y - head, aside = p.x - middle - course(p.y, id);
  // 湿痕：贴着血滴的地方和它差不多宽，往上变淡，两边是虚的，中间略亮，不留线。
  float fade = clamp(1. - above / (r * 24.), 0., 1.) * step(0., above);
  float film = fade * fade * (1. - smoothstep(.1, 1., abs(aside) / (r * (.6 + .3 * fade)))) * show;
  rgb = mix(rgb, rgb * vec3(.7, .06, .08) + vec3(.3, .005, .02), film * .85);
  // 血滴本身：下面圆，上面收成一个尖。
  vec2 d = vec2(aside, above) / r;
  d = vec2(d.x * (1. + .55 * max(0., d.y)), d.y * (d.y > 0. ? .52 : .92));
  float far = length(d);
  rgb *= 1. - .5 * show * (1. - smoothstep(.75, 1.45, length(d - vec2(.16, -.2)))) * smoothstep(.9, 1.05, far); // 落在卡面上的影子
  float bead = (1. - smoothstep(.9, 1.02, far)) * show;
  vec3 blood = mix(vec3(.5, 0., .025), vec3(.16, 0., .01), smoothstep(.2, 1., far));
  blood += vec3(1., .1, .07) * smoothstep(.15, .95, dot(d, vec2(.6, -.8))) * (1. - smoothstep(.8, 1., far)) * .85;
  vec2 spot = d - vec2(-.3, .3) - lean * .35;
  blood += vec3(1., .86, .82) * exp(-dot(spot, spot) * 16.) * .95;
  rgb = mix(rgb, blood, bead * .95);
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
`;
