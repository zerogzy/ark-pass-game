// 入场画面的着色器：整屏一张，底纹（等高线、地面网格、斜切色块、飘落的碎片）和人物都在里面画。
export const INTRO_VERTEX = `#version 300 es
in vec2 spot;
void main() { gl_Position = vec4(spot, 0., 1.); }`;

/**
 * 坐标以画布高度为 1，原点在左下角。figure 是立绘，relief 是它的深度图，scene 是同一位干员精二的画面。
 * seat：人物中心的横坐标、脚的纵坐标、身高。filled：剪影从脚到头灌进画面的比例。shown：剪影刷成原画的比例。
 * formed：人物从错开的横条拼起来的比例。slab：斜色块的中心和半宽。
 */
export const INTRO_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D figure, relief, scene;
uniform vec2 screen, look, slab;
uniform vec3 seat, paper, ink, blank, accent;
uniform float time, filled, shown, formed, night;
out vec4 color;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .56 + noise(p * 2.03 + 7.1) * .29 + noise(p * 4.1 + 3.7) * .15; }
float luma(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
/** 粗细固定为 wide 像素的等值线。 */
float isoline(float value, float wide) {
  float slope = max(fwidth(value), 1e-5);
  return 1. - smoothstep(wide - .5, wide + .5, abs(fract(value - .5) - .5) / slope);
}

/** 屏幕上一点在立绘里的位置，脚底是 0、头顶是 1。衣角和头发慢慢摆，越往外摆得越多。 */
vec2 onFigure(vec2 p) {
  vec2 uv = vec2((p.x - seat.x) / (seat.z * .5) + .5, (p.y - seat.y) / seat.z);
  float high = smoothstep(.12, 1., uv.y), out_ = min(1., abs(uv.x - .5) * 2.2);
  uv.x += (noise(vec2(uv.y * 3.2 - time * .5, time * .24)) - .5) * .03 * out_ * high + sin(time * .8 + uv.y * 2.6) * .0028 * high;
  uv.y += sin(time * 1.25) * .0016 * high;
  return uv;
}
float inside(vec2 uv) { vec2 s = step(vec2(0.), uv) * step(uv, vec2(1.)); return s.x * s.y; }
/** 立绘有的地方一直画到图边，直接切掉会留一条直边：靠边的一段换成越来越小的网点散开。 */
float frayed(vec2 uv, vec2 p) {
  float keep = smoothstep(0., .1, min(uv.x, 1. - uv.x));
  mat2 slant = mat2(.8, .6, -.6, .8);
  return keep > .99 ? 1. : smoothstep(.05, -.05, length(fract(slant * p * 62.) - .5) - keep * .74);
}

void main() {
  vec2 p = gl_FragCoord.xy / screen.y;
  float wide = screen.x / screen.y, pixel = 1. / screen.y;
  vec3 rgb = paper * (1. - .05 * smoothstep(.2, 1.1, distance(p, vec2(wide * .5, .55))) * (1. + night));

  // 地面网格：往远处收拢，慢慢往前走。
  float ground = .3 - p.y;
  if (ground > 0.) {
    vec2 tile = vec2((p.x - wide * .5 - look.x * .02) * 1.7, .5) / (ground + .05) + vec2(0., time * .08);
    vec2 apart = abs(fract(tile) - .5) / fwidth(tile);
    float mesh = 1. - smoothstep(.2, 1.4, min(apart.x, apart.y));
    rgb = mix(rgb, ink, mesh * .16 * smoothstep(0., .2, ground));
  }

  // 等高线：到处都有很淡的一层，斜着的一道宽带里是亮色的。
  float land = fbm(p * vec2(1.5, 1.9) + vec2(time * .012, -time * .018) + look * .02);
  float lines = isoline(land * 17., .9);
  float lean = p.x + (p.y - .5) * -.32;
  rgb = mix(rgb, ink, lines * .07);
  float ribbon = smoothstep(.34, .3, abs(p.y - .53 - (p.x - wide * .5) * .16));
  rgb = mix(rgb, accent, lines * ribbon * .55);

  // 斜切色块，边上错开一条细的，里面是深色等高线。
  float across = abs(lean - slab.x - look.x * .012);
  float block = step(across, slab.y), rail = step(abs(across - slab.y - .022), .0035) + step(abs(across - slab.y - .034), .0012);
  float dots = step(length(fract(p * 58.) - .5), .3 * smoothstep(.62, .1, p.y));
  rgb = mix(rgb, mix(accent, mix(vec3(.08, .07, .05), accent, .12), max(lines * .5, dots * .16)), block);
  rgb = mix(rgb, accent, min(1., rail) * step(.004, slab.y));

  // 背后放大的一重影子。
  vec2 far = (onFigure(p) - vec2(.5, .62)) / 1.9 + vec2(.5, .68) + vec2(.12, 0.) - look * .02;
  rgb = mix(rgb, mix(ink, paper, night * .2), textureLod(figure, far, 2.5).a * inside(far) * (night > .5 ? .07 : .06) * formed);

  // 飘落的碎片，近的大、远的小，都在人物身后。
  for (int i = 0; i < 12; i += 1) {
    float n = float(i), pace = .035 + .05 * hash(vec2(n, 2.)), born = hash(vec2(n, 7.));
    float turn = fract(born + time * pace), size = .006 + .016 * hash(vec2(n, 3.)) * hash(vec2(n, 5.));
    vec2 at = vec2(hash(vec2(n, floor(born + time * pace) + 11.)) * wide + sin(time * .6 + n) * .03, 1.06 - turn * 1.12) + look * size * 1.4;
    float spin = time * (.5 + born) + n * 2.;
    vec2 d = mat2(cos(spin), -sin(spin), sin(spin), cos(spin)) * (p - at);
    d.x *= 1.6 + 1.2 * sin(time * 1.3 + n * 3.);
    float chip = smoothstep(pixel, -pixel, max(abs(d.x) + abs(d.y) * .5, abs(d.y)) - size);
    rgb = mix(rgb, mod(n, 3.) < 1. ? accent : mix(ink, blank, .4), chip * .85);
  }

  vec2 uv = onFigure(p);
  // 拼起来之前一条条横着错开。
  float row = floor(uv.y * 44.), loose = (1. - formed) * (1. - formed);
  uv.x += (hash(vec2(row, 1.)) - .5) * loose * 1.6;
  float held = step(hash(vec2(row, 4.)), formed * 1.15);
  uv += look * (textureLod(relief, clamp(uv, 0., 1.), 0.).r - .5) * vec2(.03, .018);
  float in_ = inside(uv) * held * frayed(uv, p);

  // 身后错开的轮廓：一道亮色、一道细的。
  vec2 ghost = uv + vec2(.03 + loose * .2, -.006);
  float trail = texture(figure, ghost).a * inside(ghost) * held * frayed(ghost, p);
  rgb = mix(rgb, accent, trail * mix(.85, .5, shown) * (1. - block * .8));
  if (in_ > 0.) {
    vec4 art = texture(figure, uv);
    vec3 own = art.rgb / max(art.a, .004);
    float rim = art.a - texture(figure, uv + vec2(.006, .003)).a;
    // 剪影里的画面：放大、慢慢推移，只留明暗，最亮的地方带一点亮色。
    vec2 pan = (uv - .5) * vec2(.72, .72) + .5 + vec2(sin(time * .17) * .05, .08 + sin(time * .11) * .05) + look * .03;
    vec4 view = texture(scene, pan);
    float tone = luma(mix(vec3(.86), view.rgb / max(view.a, .004), view.a));
    float cut = smoothstep(.2, .78, tone * .8 + luma(own) * .3);
    vec3 double_ = mix(mix(vec3(.035, .043, .055), vec3(.97), cut), accent, smoothstep(.55, .75, cut) * smoothstep(.95, .7, cut) * .75);
    vec3 empty = blank + luma(own) * .1;
    float level = uv.y - filled * 1.05 + .02 + (noise(vec2(uv.x * 14., time * 1.6)) - .5) * .024;
    vec3 body = mix(double_, empty, smoothstep(-.002, .002, level));
    body = mix(body, accent, smoothstep(.007, .003, abs(level)) * step(.001, filled) * step(filled, .999));
    body = mix(body, night > .5 ? vec3(.9) : accent, clamp(rim, 0., 1.) * .8);
    // 刷成原画：斜着推过去，边上是一格格的碎块。
    vec2 grid = vec2(9., 26.);
    float front = dot(uv, vec2(.34, .94)) + (hash(floor(uv * grid)) - .5) * .2 - shown * 1.5 + .12;
    float done = step(front, 0.);
    body = mix(body, own, done);
    body = mix(body, accent, step(0., front) * step(front, .035) * step(.001, shown));
    rgb = mix(rgb, body, art.a * in_);
  }
  color = vec4(rgb, 1.);
}`;
