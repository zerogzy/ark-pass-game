// 印刷面着色器里文字栏上的立体字，拼进 pass-shader.js。字由 card-words.js 的 typeset 排好。
/** 放在 main 前面的函数。 */
export const WORDS_AT = `/** 卡面上的一点在 words 里的位置（shelf 是文字栏占卡面多高）。整层缩小一点，错开时碰不到边框。 */
vec2 wordAt(vec2 at) { return vec2((at.x - .5) / .97 + .5, ((at.y - shelf * .5) / .97 + shelf * .5) / shelf); }
`;

/** main 里画字的一段。 */
export const WORDS = `  if (worded > .5 && coord.y < shelf + .02) {
    // 文字栏上的字是最上面的一层，做成 2.5D：一块块立着的字，顶面朝前，右边和下边露出侧壁。歪过去时顶面错开得最多，字脚留在卡面上，侧壁跟着变宽变窄。
    float tip = length(plane.xy);
    vec2 rise = plane.xy / max(tip, .001) * tanh(tip / .35) * vec2(.03, .0066) * mix(.75, 1., smoothstep(.062, .1, coord.y));
    // 字越大越厚：名字最厚，钢印号次之，其余小字薄一些，条码最薄，不然笔画之间会糊住。分界都在两行字中间（box-art.js 的 typeset）。
    vec2 seat = wordAt(coord - rise * .7) * vec2(700., shelf * 1400.);
    float heft = seat.y > 172. && seat.y < 254. ? 1. : seat.y > 38. && seat.y < 86. && seat.x < 150. ? .66 : seat.y > 38. && seat.y < 86. ? .13 : .27;
    vec2 thick = vec2(.0135, -.0068) * heft;
    float stand = .55 * min(1., heft * 2.5); // 字脚比顶面少错开多少，也就是歪过去时侧壁有多宽
    // 取图的密度由卡面坐标直接给：下面要在循环里取，让显卡自己推算层级，部分手机会画出虚线。
    vec2 wide = dFdx(coord) / vec2(.97, .97 * shelf), tall = dFdy(coord) / vec2(.97, .97 * shelf);
    // 侧壁从顶面往字脚一层层叠下去，先碰到的挡住后面的；down 是碰到的那一处有多深。
    vec4 word = textureGrad(words, wordAt(coord - rise), wide, tall), side = vec4(0.);
    float down = 0.;
    for (float layer = .1; layer < 1.01; layer += .1) {
      vec4 slice = textureGrad(words, wordAt(coord - rise * (1. - stand * layer) - thick * layer), wide, tall) * (1. - side.a);
      side += slice;
      down += slice.a * layer;
    }
    down /= max(side.a, .001);
    // 正上方就是顶面的是朝下的侧壁，背光，更暗；其余是朝右的侧壁。
    vec2 slope = thick - rise * stand;
    float under = textureGrad(words, wordAt(coord - rise - vec2(0., slope.y) * down), wide, tall).a;
    float wall = mix(1., .46, under) * (1.08 - .5 * down);
    // 顶面左上的边迎着光，右下的边暗一线，歪过去时整面跟着明暗变化。
    vec2 bevel = vec2(.0022, -.0011) * mix(.45, 1., heft);
    float lit = max(0., word.a - textureGrad(words, wordAt(coord - rise - bevel), wide, tall).a), dim = max(0., word.a - textureGrad(words, wordAt(coord - rise + bevel), wide, tall).a);
    // 影子落在字脚旁边。words 是卡面两倍清楚的图，取糊的要多退一级。
    vec2 foot = coord - rise * (1. - stand) - thick;
    float shade = max(textureLod(words, wordAt(foot - thick * .5), 2.5).a * .72, textureLod(words, wordAt(foot - thick * 1.1), 4.2).a * .5);
    // 厚的字影子拖得长，别把上面一行小字的影子也算进来。
    float above = heft > .9 ? 250. : heft > .5 ? 82. : 999.;
    shade *= 1. - smoothstep(above - 5., above + 3., wordAt(foot - thick * .8).y * shelf * 1400.);
    #ifdef PRISM
      // 白纸上的深色字：影子淡一些，侧壁是比字浅的灰蓝。
      base *= 1. - shade * .42;
      base = base * (1. - side.a) + vec3(.55, .59, .72) * (wall * .8 + .2) * side.a;
      word.rgb += (lit * .34 - dim * .05) * vec3(.9, .96, 1.1);
    #else
      // 字的四周压一圈暗边，底下的画面再亮也看得清；只贴着字，不是一片阴影。
      base *= (1. - shade) * (1. - .78 * smoothstep(.04, .42, textureLod(words, wordAt(coord - rise), 3.2).a));
      // 白字的侧壁镶成金色（6 星精二和猩红）或钢蓝色（其余），和白色的顶面分得开；小字的侧壁是字本身压暗的颜色。
      vec3 trim = tier > 3.5 ? vec3(.98, .56, .24) : tier > 2.5 ? vec3(.84, .56, .2) : vec3(.42, .52, .68);
      base = base * (1. - side.a) + (heft > .5 ? trim * side.a : side.rgb * .5) * wall;
      word.rgb = word.rgb * (.94 + .1 * clamp(tilt * 2., -1., 1.)) * (1. - .3 * dim) + lit * .22;
    #endif
    base = base * (1. - word.a) + word.rgb;
    veil = max(veil, max(word.a, side.a));
  }
`;
