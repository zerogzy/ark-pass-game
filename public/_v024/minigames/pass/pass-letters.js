// 印刷着色器里的立体字和立体星星，拼进 pass-print.js。字由 card-words.js 的 typeset 排好，星星由 card-badge.js 画好。
import { PATCH } from './card-badge.js?v=20261230-87';
import { FINE, GROUPS, SHEET_HIGH } from './card-words.js?v=20261230-87';

const vec = (...values) => `vec${values.length}(${values.map((value) => value.toFixed(5)).join(', ')})`;

/** 字整体缩小一点，错开时碰不到边框；缩的时候以这一点为中心（卡面像素）。 */
const SHRINK = 0.97;
const CENTER = [350, 1240];

/** 一组字从卡面坐标换到字的画布上：uv = coord * fit.xy + fit.zw；box 是它在画布上占的那一块 [左, 下, 右, 上]。 */
function seatOf({ spot: [left, top, wide, high], at: [x, y] }, shrink = SHRINK) {
  const fit = [
    1 / shrink,
    1400 / shrink / SHEET_HIGH,
    (CENTER[0] - CENTER[0] / shrink + x - left) / 700,
    1 - (CENTER[1] + (1400 - CENTER[1]) / shrink - top + y) / SHEET_HIGH,
  ];
  const box = [x / 700, 1 - (y + high) / SHEET_HIGH, (x + wide) / 700, 1 - y / SHEET_HIGH];
  return `fit = ${vec(...fit)}; box = ${vec(...box)};`;
}

/** 卡顶和左侧的小字没有挪动，不用缩。 */
const FIXED = 1;
/** 字的画布比两倍大的清楚几级，取糊的影子和暗边时多退这么多。 */
const EXTRA = Math.log2(FINE / 2).toFixed(3);

/** 放在 main 前面的函数。 */
export const CARVE = `/** at 在不在 box [左, 下, 右, 上] 里。 */
bool within(vec2 at, vec4 box) { return at.x > box.x && at.y > box.y && at.x < box.z && at.y < box.w; }
/**
 * 把 sheet 上的字或星星做成 2.5D，画在 base 上：一块块立着，顶面朝前，右边和下边露出侧壁。歪过去时顶面错开得最多，底脚留在卡面上，侧壁跟着变宽变窄。
 * fit 把卡面坐标换成 sheet 上的位置；rise 是顶面错开多少，thick 是厚度，stand 是底脚比顶面少错开多少，bevel 是边上迎光的一线多宽，都按卡面坐标。
 * trim 是侧壁的颜色，a 为 0 时用字本身加深的颜色；dusk 是背光的地方暗下去几成；blur 是 sheet 比两倍大的画布清楚几级；halo 是四周压多重的暗边。runX、runY 是 coord 的 dFdx、dFdy。
 */
void carve(sampler2D sheet, vec4 fit, vec2 rise, vec2 thick, float stand, vec2 bevel, vec4 trim, float dusk, float blur, float halo, float tilt, vec2 runX, vec2 runY, inout vec3 base, inout float veil) {
  // 取图的密度由卡面坐标直接给：下面要在循环里取，让显卡自己推算层级，部分手机会画出虚线。
  vec2 at = coord * fit.xy + fit.zw, wide = runX * fit.xy, tall = runY * fit.xy;
  rise *= fit.xy; thick *= fit.xy; bevel *= fit.xy;
  // 侧壁从顶面往底脚一层层叠下去，先碰到的挡住后面的；down 是碰到的那一处有多深。
  vec4 word = textureGrad(sheet, at - rise, wide, tall), side = vec4(0.);
  float down = 0.;
  for (float layer = .1; layer < 1.01; layer += .1) {
    vec4 slice = textureGrad(sheet, at - rise * (1. - stand * layer) - thick * layer, wide, tall) * (1. - side.a);
    side += slice;
    down += slice.a * layer;
  }
  down /= max(side.a, .001);
  // 正上方就是顶面的是朝下的侧壁，背光，更暗；其余是朝右的侧壁。
  vec2 slope = thick - rise * stand;
  float under = textureGrad(sheet, at - rise - vec2(0., slope.y) * down, wide, tall).a;
  float wall = mix(1., mix(1., .46, under) * (1.08 - .5 * down), dusk);
  // 顶面左上的边迎着光，右下的边暗一线，歪过去时整面跟着明暗变化。
  float lit = max(0., word.a - textureGrad(sheet, at - rise - bevel, wide, tall).a), dim = max(0., word.a - textureGrad(sheet, at - rise + bevel, wide, tall).a);
  // 影子落在底脚旁边。sheet 比卡面清楚，取糊的要多退几级。
  vec2 foot = at - rise * (1. - stand) - thick;
  float shade = max(textureLod(sheet, foot - thick * .5, 2.5 + blur).a * .72, textureLod(sheet, foot - thick * 1.1, 4.2 + blur).a * .5) * dusk;
  // 四周压一圈暗边，底下的画面再亮也看得清；只贴着字，不是一片阴影。
  base *= (1. - shade) * (1. - halo * smoothstep(.04, .42, textureLod(sheet, at - rise, 3.2 + blur).a));
  word.rgb = word.rgb * (1. + .08 * clamp(tilt * 2., -1., 1.)) * (1. - .3 * dim * dusk) + lit * .22;
  // 按最亮的那个颜色把其余的压下去：深下去的同时更浓，不会发灰。
  vec3 tint = side.rgb / max(.001, max(side.r, max(side.g, side.b))), own = side.rgb * mix(vec3(1.), tint * tint * .6, dusk);
  base = base * (1. - side.a) + mix(own, trim.rgb * side.a, trim.a) * wall;
  base = base * (1. - word.a) + word.rgb;
  veil = max(veil, max(word.a, side.a));
}
`;

/** main 里画字和星星的一段，是卡面最上面的一层，所有的卡都有。 */
export const WORDS = `  // 取图取得比屏幕的密度细一些，笔画的边才利落。
  vec2 runX = dFdx(coord) * .6, runY = dFdy(coord) * .6;
  vec2 toward = plane.xy / max(length(plane.xy), .001) * tanh(length(plane.xy) / .35);
  vec4 fit, box;
  if (worded > .5 && coord.y < .25) {
    vec2 rise = toward * vec2(.03, .0066) * mix(.75, 1., smoothstep(.062, .1, coord.y)), thick = vec2(.0135, -.0068), bevel = vec2(.0022, -.0011);
    // 大字的侧壁镶成金色（6 星精二和猩红）、钢蓝色（其余）或一段彩虹（棱彩版，转动时跟着变），和白色的顶面分得开；小字和条码用自己加深的颜色。
    #ifdef PRISM
      vec4 trim = vec4(.2 + .75 * rainbow(coord.x * 1.6 + coord.y * 2. + tilt * .8), 1.);
    #else
      vec4 trim = vec4(tier > 3.5 ? vec3(.98, .56, .24) : tier > 2.5 ? vec3(.84, .56, .2) : vec3(.42, .52, .68), 1.);
    #endif
    // 四组字各在画布上单独一块，一组一组往上叠：厚度各是各的，侧壁和影子可以伸到别的字那里，中间没有分界线。
    // 字越大越厚：名字最厚，钢印号次之，小字薄一些，条码最薄，不然笔画之间会糊住。
    ${seatOf(GROUPS.name)}
    if (within(coord * fit.xy + fit.zw, box)) carve(words, fit, rise, thick, .55, bevel, trim, 1., ${EXTRA}, .78, tilt, runX, runY, base, veil);
    ${seatOf(GROUPS.bars)}
    if (within(coord * fit.xy + fit.zw, box)) carve(words, fit, rise, thick * .13, .06, bevel * .5, vec4(0.), 1., ${EXTRA}, .78, tilt, runX, runY, base, veil);
    ${seatOf(GROUPS.serial)}
    if (within(coord * fit.xy + fit.zw, box)) carve(words, fit, rise, thick * .66, .55, bevel * .8, trim, 1., ${EXTRA}, .78, tilt, runX, runY, base, veil);
    ${seatOf(GROUPS.small)}
    if (within(coord * fit.xy + fit.zw, box)) carve(words, fit, rise, thick * .27, .37, bevel * .6, vec4(0.), 1., ${EXTRA}, .78, tilt, runX, runY, base, veil);
  }
  // 卡顶的两行小字薄薄一层；左侧的竖字半透明，平着印。
  if (worded > .5 && coord.y > .955) {
    vec2 rise = toward * vec2(.007, .0025), thick = vec2(.0016, -.0008);
    ${seatOf(GROUPS.crest, FIXED)}
    if (within(coord * fit.xy + fit.zw, box)) carve(words, fit, rise, thick, .3, vec2(0.), vec4(0.), .8, ${EXTRA}, .5, max(tilt, 0.), runX, runY, base, veil);
    ${seatOf(GROUPS.issue, FIXED)}
    if (within(coord * fit.xy + fit.zw, box)) carve(words, fit, rise, thick, .3, vec2(0.), vec4(0.), .8, ${EXTRA}, .5, max(tilt, 0.), runX, runY, base, veil);
  }
  if (worded > .5 && coord.x < .09) {
    ${seatOf(GROUPS.spine, FIXED)}
    vec2 at = (coord - toward * vec2(.004, .002)) * fit.xy + fit.zw;
    if (within(at, box)) {
      vec4 mark = textureGrad(words, at, runX * fit.xy, runY * fit.xy);
      base = base * (1. - mark.a) + mark.rgb;
      veil = max(veil, mark.a);
    }
  }
  // 右上角的星星和框。四个数是 card-badge.js 的 PATCH 换算成的卡面坐标，画布上半是星星和框，下半是底板。
  fit = ${vec(700 / PATCH[2], 700 / PATCH[3], -PATCH[0] / PATCH[2], 1 - (1400 - PATCH[1]) / PATCH[3] / 2)};
  vec4 crest = vec4(0.); // 画好的星星、框和底板，a 是它们盖住多少
  if (badged > .5 && within(coord * fit.xy + fit.zw, vec4(0., .5, 1., 1.))) {
    // 底板平贴在框的底脚。星星只有几个像素大：侧壁薄、颜色深，和亮的顶面分开，角和角之间的缺口才不会被填平；
    // 取图取得比实际密度细一级多，边才利落；边上不加白。
    vec2 rise = toward * vec2(.0095, .00475);
    vec4 plate = textureGrad(badge, (coord - rise * .75) * fit.xy + fit.zw - vec2(0., .5), runX * fit.xy, runY * fit.xy);
    base = base * (1. - plate.a) + plate.rgb;
    carve(badge, fit, rise, vec2(.0018, -.0009), .25, vec2(0.), vec4(0.), .8, 1.7, 0., max(tilt, 0.), runX * .7, runY * .7, base, crest.a);
    crest.rgb = base;
    veil = max(veil, crest.a);
    crest.a = max(crest.a, plate.a);
  }
`;
