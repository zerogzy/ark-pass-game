// 印刷面着色器里的立体字和立体星星，拼进 pass-shader.js。字由 card-words.js 的 typeset 排好，星星由 card-badge.js 画好。
import { PATCH } from './card-badge.js?v=20261229-78';

const number = (value) => value.toFixed(5);

/** 放在 main 前面的函数。 */
export const CARVE = `/** 卡面上的一点在 words 里的位置：uv = coord * xy + zw（shelf 是文字栏占卡面多高）。整层缩小一点，错开时碰不到边框。 */
vec4 shelfFit() { return vec4(vec2(1., 1. / shelf) / .97, .5 - .5 / .97, .5 - .5 / .97); }
/**
 * 把 sheet 上的字或星星做成 2.5D，画在 base 上：一块块立着，顶面朝前，右边和下边露出侧壁。歪过去时顶面错开得最多，底脚留在卡面上，侧壁跟着变宽变窄。
 * fit 见 shelfFit；rise 是顶面错开多少，thick 是厚度，stand 是底脚比顶面少错开多少，bevel 是边上迎光的一线多宽，都按卡面坐标。
 * trim 是侧壁的颜色，a 为 0 时用字本身压暗的颜色；blur 是 sheet 比 words 清楚几级；影子不画到 roof（sheet 的纵坐标）以上。runX、runY 是 coord 的 dFdx、dFdy。
 */
void carve(sampler2D sheet, vec4 fit, vec2 rise, vec2 thick, float stand, vec2 bevel, vec4 trim, float blur, float roof, float tilt, vec2 runX, vec2 runY, inout vec3 base, inout float veil) {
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
  float wall = mix(1., .46, under) * (1.08 - .5 * down);
  // 顶面左上的边迎着光，右下的边暗一线，歪过去时整面跟着明暗变化。
  float lit = max(0., word.a - textureGrad(sheet, at - rise - bevel, wide, tall).a), dim = max(0., word.a - textureGrad(sheet, at - rise + bevel, wide, tall).a);
  // 影子落在底脚旁边。sheet 比卡面清楚，取糊的要多退几级。
  vec2 foot = at - rise * (1. - stand) - thick;
  float shade = max(textureLod(sheet, foot - thick * .5, 2.5 + blur).a * .72, textureLod(sheet, foot - thick * 1.1, 4.2 + blur).a * .5);
  // 厚的字影子拖得长，别把上面一行小字的影子也算进来。
  shade *= 1. - smoothstep(roof - .016, roof + .01, foot.y - thick.y * .8);
  float halo = smoothstep(.04, .42, textureLod(sheet, at - rise, 3.2 + blur).a);
  // 四周压一圈暗边，底下的画面再亮也看得清；只贴着字，不是一片阴影。
  base *= (1. - shade) * (1. - .78 * halo);
  word.rgb = word.rgb * (.94 + .1 * clamp(tilt * 2., -1., 1.)) * (1. - .3 * dim) + lit * .22;
  base = base * (1. - side.a) + mix(side.rgb * .5, trim.rgb * side.a, trim.a) * wall;
  base = base * (1. - word.a) + word.rgb;
  veil = max(veil, max(word.a, side.a));
}
`;

/** main 里画字和星星的一段，是卡面最上面的一层，所有的卡都有。 */
export const WORDS = `  vec2 runX = dFdx(coord), runY = dFdy(coord);
  vec2 toward = plane.xy / max(length(plane.xy), .001) * tanh(length(plane.xy) / .35);
  if (worded > .5 && coord.y < shelf + .02) {
    vec2 rise = toward * vec2(.03, .0066) * mix(.75, 1., smoothstep(.062, .1, coord.y));
    // 字越大越厚：名字最厚，钢印号次之，其余小字薄一些，条码最薄，不然笔画之间会糊住。分界都在两行字中间（card-words.js 的 typeset）。
    vec4 fit = shelfFit();
    vec2 seat = ((coord - rise * .7) * fit.xy + fit.zw) * vec2(700., shelf * 1400.);
    float heft = seat.y > 172. && seat.y < 254. ? 1. : seat.y > 38. && seat.y < 86. && seat.x < 150. ? .66 : seat.y > 38. && seat.y < 86. ? .13 : .27;
    // 大字的侧壁镶成金色（6 星精二和猩红）、钢蓝色（其余）或一段彩虹（棱彩版，转动时跟着变），和白色的顶面分得开；小字用字本身压暗的颜色。
    #ifdef PRISM
      vec3 trim = .2 + .75 * rainbow(coord.x * 1.6 + coord.y * 2. + tilt * .8);
    #else
      vec3 trim = tier > 3.5 ? vec3(.98, .56, .24) : tier > 2.5 ? vec3(.84, .56, .2) : vec3(.42, .52, .68);
    #endif
    float roof = (heft > .9 ? 250. : heft > .5 ? 82. : 9999.) / (shelf * 1400.);
    carve(words, fit, rise, vec2(.0135, -.0068) * heft, .55 * min(1., heft * 2.5), vec2(.0022, -.0011) * mix(.45, 1., heft),
      vec4(trim, step(.5, heft)), 0., roof, tilt, runX, runY, base, veil);
  }
  // 右上角的星星和框。四个数是 card-badge.js 的 PATCH 换算成的卡面坐标。
  vec4 mountFit = vec4(${number(700 / PATCH[2])}, ${number(1400 / PATCH[3])}, ${number(-PATCH[0] / PATCH[2])}, ${number(1 - (1400 - PATCH[1]) / PATCH[3])});
  vec2 mount = coord * mountFit.xy + mountFit.zw;
  if (badged > .5 && min(mount.x, mount.y) > 0. && max(mount.x, mount.y) < 1.)
    carve(badge, mountFit, toward * vec2(.017, .0085), vec2(.0066, -.0033), .6, vec2(.0011, -.00055), vec4(0.), 1., 9., tilt, runX, runY, base, veil);
`;
