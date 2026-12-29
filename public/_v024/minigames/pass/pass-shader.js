// 通行证印刷面的着色器主体。各款式的光效在 pass-effects.js，文字栏上立体字的画法在 pass-letters.js。
import { EFFECTS } from './pass-effects.js?v=20261229-77';
import { WORDS, WORDS_AT } from './pass-letters.js?v=20261229-77';

export const PRINT_VERTEX = `
varying vec2 coord; varying vec3 plane;
void main() { coord = uv; plane = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
// 印刷面，从下往上：底图、立绘、不动的边框和文字栏、品质特效、磨损。特效只上在背景上，人物身上正看几乎没有，倾斜时也只泛出很淡的一层。
// finish 是款式，名字在 pass-traits.js 的 FINISHES：0 是默认款式，只有塑料的一点反光，稀有以上再加一圈品质色的边框；
// 1–4 是特殊款式：普通是一层淡淡的光，稀有是镭射膜、立体或光栅，史诗是整面的光效。
// 5 星：日冕是人物背后的一轮太阳，流火是从下面烧上来的火，虹彩是绕着人物转的彩光，另有流动的金边；第 2 种已经取消。
// 红色大隐藏只有默认款式猩红，它不是素的：背景压成深红，一道道红光像瀑布一样慢慢淌下来，在文字栏上面积成一层雾，人物带一圈轮廓光。
// prism 是棱彩大隐藏：白底原画上有几道棱镜分出来的彩光，转动时跟着移动，默认款式殿堂也有；特殊款式只有幻晶，白底上加光看不出来，所以它的光是乘上去的颜色。
// 着色器分三份编译，每份只带自己用得到的款式：棱彩版（PRISM）、5 星以上（HIGH）、其余。都写在一起编译要慢一倍，头一次打开会卡。
// split 表示已经分层（box-art.js 的 passLayers）：整幅立绘按深度图 relief 各浮各的，没有固定的凸起区域，一直到文字栏都是立体的；
// 深色的卡不切画面：立绘画到卡底，没有单独一块文字栏，下面也不压暗；棱彩版的画面到文字栏渐渐换成白纸。
// 文字栏上的字（words）是最上面的一层，做成 2.5D：像一块块有厚度的字浮在卡面上，歪过去时顶面错开、露出侧壁，影子留在卡面上；分不分层的卡都有（worded）。
// 只有边框和品质标在 cover 里，盖在最前面不动。总的高低差由 depth 决定。
// 光栅卡往两侧转过去会翻到 pair 那张；没有 pair 的翻成同一张的银蓝单色版。
// 磨掉的地方露出塑料底，特效也跟着没了。
export const PRINT_FRAGMENT = `
uniform sampler2D art, marks, worn, figure, relief, cover, words, strips, pair; uniform float foil, tier, finish, wear, seed, time, depth, split, paired, lens, rear, worded, shelf;
varying vec2 coord; varying vec3 plane;
${EFFECTS}/** 没印字的画面。棱彩版透明的地方是白纸。at 是卡面像素坐标。 */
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
/** 画面在 at 这里浮起多高，.35 是贴着卡面不动的那一层。 */
float heightAt(vec2 at) { return textureLod(relief, at, 0.).r; }
${WORDS_AT}void main() {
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
    vec3 moved = beams(spot, tilt);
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
    // 棱彩版：画面渐渐换成白纸，位置跟着画面走（box-art.js 的 BAR_LIGHT）。
    #ifdef PRISM
      float sink = clamp((.2943 - at.y) / .0772, 0., 1.);
      base = mix(base, vec3(PAPER), sink);
      person = body.a * textureLod(relief, at, 0.).g * (1. - sink); // 棱彩版的深度图里另存了人物蒙版
    #else
      // 深色的卡不切画面，没有单独一块文字栏：画面和人物的腿一直铺到卡底，下面也不压暗。
      person = body.a * raised;
    #endif
    #ifdef HIGH
      if (tier > 3.5) person = body.a * textureLod(relief, at, 0.).g; // 红色大隐藏的深度图里另存了人物蒙版，一直到卡底
    #endif
    #ifdef HIGH
      // 日冕和流火的光打在人物朝着光的那一侧：日冕从背后的太阳来，流火从下面来。
      if (finish > .5 && (finish < 1.5 || (finish > 2.5 && finish < 3.5))) {
        vec2 toward = finish < 1.5 ? normalize(vec2(0., .55) - deep) * vec2(.03, .015) : vec2(0., -.017);
        edge = person * (1. - textureLod(figure, at + toward, 4.).a) * (finish < 1.5 ? 1. : 1. - smoothstep(-.9, .9, p.y));
      } else if (tier > 3.5 && finish < .5) edge = person * (1. - textureLod(figure, at + vec2(0., .016), 4.).a); // 猩红：光从上面淌下来
    #endif
    vec4 type = smallType(vec2(coord.x * 700., (1. - coord.y) * 1400.));
    vec4 front = texture2D(cover, coord);
    veil = max(front.a, type.a);
    #ifdef PRISM
      // 文字栏上的彩光淡一些，和印出来的卡面一样。
      empty = mix(1. - body.a, 1., sink);
      float amount = mix((1. - person) * (1. - .55 * body.a), .4, sink);
      base *= 1. - (1. - moved) * amount;
    #endif
    base = base * (1. - front.a) + front.rgb;
    base = mix(base, type.rgb, type.a);
  }
${WORDS}  float ridge = 0.;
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
  vec3 aged = textureLod(worn, coord, 0.).rgb; // 预先算好的磨损，见 pass-wear.js
  float fine = noise(p * 90. + seed), rough = aged.r;
  float corner = 1. - smoothstep(0., .5, length(abs(p) - vec2(.9, 1.8)));
  // 磨边：从卡边往里啃，角上最重；磨损很高时中间也会整块掉漆。
  float reach = (pow(wear, 2.6) * .115 + wear * .02) * (.25 + 2.4 * rough * rough + 1.1 * corner);
  float bare = wear < .03 ? 0. : 1. - smoothstep(reach * .7, reach + .004, rim + (fine - .5) * .02 * wear);
  float flake = (aged.g - .5) * .25 + (fine - .5) * .08;
  bare = max(bare, smoothstep(0., .02, flake));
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
  // 能上特效的地方：文字栏以上、离卡边一点，不盖住边框、星星和小字。猩红一直到卡底，上下红得一样，不留过渡。
  float open = (tier > 3.5 ? 1. : smoothstep(-1.12, -.75, p.y)) * smoothstep(0., .08, rim) * (1. - veil) * max(rear, smoothstep(0., .014, length(max(abs(p - vec2(.687, 1.56)) - vec2(.112, .046), 0.))));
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
    // 猩红：只在正面。背景压成深红，红光一道道淌下来，薄薄一层，底下的原画都看得见；人物不盖，只在朝上的轮廓打一圈光。
    vec3 fall = cascade(deep, tilt);
    float room = (1. - person) * open * fresh;
    // 背景先按明暗换成从近黑到朱红的一套红，各张卡亮度不同也是同一种气氛；光幕之间再暗下去。
    float tone = dot(rgb, vec3(.3, .59, .11));
    vec3 dyed = mix(mix(vec3(.045, 0., .012), vec3(.8, .03, .075), smoothstep(0., .62, tone)), vec3(1., .44, .32), smoothstep(.62, 1., tone));
    rgb = mix(rgb, dyed, .64 * room) * (1. - (.16 + .46 * fall.y) * room);
    float high = mix(.6, 1., smoothstep(-1., 1.5, deep.y)); // 越往上越亮，光是从上面下来的
    vec3 glow = mix(vec3(.78, 0., .05), vec3(1., .3, .13), fall.x * fall.x) * fall.x * high * (.6 + .4 * wave) + mix(vec3(.8, .01, .07), vec3(1., .42, .3), fall.z) * fall.z * .7;
    // 歪过去时扫过一道红金色的光，背景里亮的地方跟着泛金，像烫了一层金箔。
    glow += mix(vec3(1., .08, .08), vec3(1., .74, .36), shine) * shine * .22;
    glow += vec3(1., .7, .32) * smoothstep(.4, .9, tone) * pow(.5 + .5 * cos((band - .63) * 6.2832), 3.) * .5;
    rgb = screen(rgb, glow * room + vec3(1., .36, .24) * edge * open * fresh * (.6 + .4 * fall.x));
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
    vec3 trim = tier > 3.5 ? mix(vec3(.58, .03, .06), vec3(1., .6, .3), wave) : tier > 2.5 ? mix(vec3(.72, .45, .12), vec3(1., .9, .58), wave) : mix(vec3(.62, .7, .8), rainbow(band * 1.7), tier > 1.5 ? .6 : .3);
    #endif
    float around = atan(p.y * .5, p.x);
    float run = (special || tier > 3.5) && tier > 2.5 ? pow(.5 + .5 * cos(around - time * 1.1), 26.) + pow(.5 + .5 * cos(around - time * 1.1 + 3.1416), 26.) : 0.;
    rgb = mix(rgb, trim * (.62 + .6 * lit) + run, frame * fresh * (tier > 1.5 ? .92 : .6));
  }

  // 旧了会褪色发黄、积灰；细划痕平时很淡，对着光才亮起来。
  float gray = dot(rgb, vec3(.3, .59, .11));
  rgb = mix(rgb, (vec3(gray) * .82 + .13) * vec3(1.03, .99, .87), wear * .4);
  float grime = smoothstep(.44, .82, aged.b) * wear + corner * wear * .22;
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
