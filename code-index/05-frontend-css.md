# 前端样式

`public/_v024/minigames/pass/` 下的样式表。每个样式表按源码中的注释划分为若干「段」并附说明，段内逐条列出全部规则与 @规则。按 class 名反查请用 [CSS 类索引](14-css-classes.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/card-viewer.css`](#f-1199764fdd) | 116 | 92 | 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台、圆形按钮、工具条、信息面板和磨… |
| [`public/_v024/minigames/pass/draw.css`](#f-900fc6774e) | 172 | 119 | 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡… |
| [`public/_v024/minigames/pass/farm/css/base.css`](#f-54cda42fda) | 594 | 175 | 农庄页的基础样式：深色配色变量、顶栏、导航、标题头、面板、按钮、印章徽章、弹层、提示条和进度条。 |
| [`public/_v024/minigames/pass/farm/css/farm-compact.css`](#f-8787db2a5a) | 48 | 30 | 820px 以下农场页的紧凑排版，并在全页隐藏滚动条。 |
| [`public/_v024/minigames/pass/farm/css/farm.css`](#f-95ce087537) | 221 | 64 | 农场页样式：田垄、田块各状态、种子行囊和农事手记。 |
| [`public/_v024/minigames/pass/farm/css/friends.css`](#f-9344542fe9) | 256 | 92 | 好友页、串门页、收件箱的样式，以及田块上的祈福标签和返回主站箭头。 |
| [`public/_v024/minigames/pass/farm/css/inn.css`](#f-8123613e2f) | 293 | 110 | 客栈页样式：出餐台与客位、评级、菜单、营业批次、老饕和饮品。 |
| [`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022) | 346 | 345 | 浅色主题样式，由 tools/sync-farm.mjs 按其他样式自动换色生成，不要手改。 |
| [`public/_v024/minigames/pass/farm/css/overlays.css`](#f-0c27bd146c) | 138 | 63 | 仓库抽屉、游商面板和庄园手册的样式。 |
| [`public/_v024/minigames/pass/farm/css/overview.css`](#f-69fe19e06c) | 327 | 105 | 总览页样式：农庄图、天时卡、今日庄务、系统入口卡和循环条。 |
| [`public/_v024/minigames/pass/farm/css/process.css`](#f-907c28e674) | 74 | 53 | 加工台页样式：生产中工单、排队列表、原料列表和品质标签。 |
| [`public/_v024/minigames/pass/farm/css/ranch.css`](#f-61f80bc776) | 85 | 60 | 养殖页样式：合并后的畜栏和鱼塘卡片、概况、入栏投苗与扩建。 |
| [`public/_v024/minigames/pass/farm/css/responsive.css`](#f-ea88775ab2) | 229 | 184 | 各页在 1260 到 420px 各档宽度下的布局，手机上导航移到底部。 |
| [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](#f-b549fb529d) | 419 | 114 | 较后加载的覆盖样式：清单框内滚动、细金滚动条、出餐台对齐和面板收口。 |
| [`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1) | 475 | 274 | 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` … |
| [`public/_v024/minigames/pass/reveal.css`](#f-b22b48b1ea) | 180 | 128 | 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手… |
| [`public/_v024/minigames/pass/showcase.css`](#f-3ebf5c792a) | 36 | 33 | 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。 |
| [`public/_v024/minigames/pass/style.css`](#f-a56c69a095) | 1,006 | 342 | 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3… |
| [`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276) | 474 | 333 | 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与铜钱、登录页、导航栏与滑块、页面切换过渡、盒面风格的首页轮播… |

## 逐文件索引

### `public/_v024/minigames/pass/card-viewer.css` <a id="f-1199764fdd"></a>

> 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台、圆形按钮、工具条、信息面板和磨损刻度、分享面板、无 WebGL 的平面翻面版，含宽屏、横屏手机、矮屏和减少动态效果适配。

- 类型 css · 116 行 · 8,732 字节 · blob `04cb492095` · 解析：postcss · 索引单元 92
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

#### <a id="u-eddc4a69e4"></a>L1–67 · 通行证检视：深色展台，底色带一点品质色（--tier），信息收在下面的面板里。

检视器的主体样式：全屏深色展台 `.cv`（背景带一点品质色 `--tier`），左右上角的返回与分享圆钮 `.cv-head`，舞台 `.cv-stage` 和背后的品质色大字 `.cv-word`，5 秒后淡出的单行操作提示 `.cv-hint`，胶囊工具条 `.cv-tools`，以及信息面板 `.cv-info`：品质与工艺（星级标签底色是 `--tier`，棱彩版用 `--badge` 的彩虹渐变）、按最长单词缩字号的中文名标题、钢印号、磨损刻度 `.cv-scale`、三格资料 `.cv-facts` 和提示条 `.cv-toast`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-946ca56256"></a>L2–15 | `.cv` |  | 12 |
| <a id="u-48af809286"></a>L16 | `.cv:focus` |  | 1 |
| <a id="u-08065669ba"></a>L17 | `.cv button` |  | 11 |
| <a id="u-6235b76463"></a>L18 | `.cv button[hidden]` |  | 1 |
| <a id="u-4d2da125ed"></a>L19 | `.cv button:focus-visible` |  | 2 |
| <a id="u-f660a0f78c"></a>L20 | `.cv button:disabled` |  | 2 |
| <a id="u-4f290b396d"></a>L21 | `.cv svg` |  | 8 |
| <a id="u-893f50339e"></a>L22 | `.cv-head` |  | 6 |
| <a id="u-73d166244e"></a>L23 | `.cv-head button` |  | 5 |
| <a id="u-3eb7319eb8"></a>L24 | `.cv-head button:hover` |  | 1 |
| <a id="u-f632710b36"></a>L25 | `.cv-head svg` |  | 2 |
| <a id="u-6b033b181b"></a>L26 | `.cv-stage` |  | 8 |
| <a id="u-652e1c53c6"></a>L27 | `.cv-stage:active` |  | 1 |
| <a id="u-5ca4beae82"></a>L28 | `.cv-stage > canvas` |  | 4 |
| <a id="u-4372a6ef2c"></a>L29 | `.cv-word` |  | 10 |
| <a id="u-442ad29750"></a>L30 | `.cv-poster` |  | 10 |
| <a id="u-d3386a6cc8"></a>L31 | `.cv-hint` |  | 8 |
| <a id="u-df7c688477"></a>L32 | `.cv-tools` |  | 8 |
| <a id="u-2f5cc8aae4"></a>L33 | `.cv-tools button` |  | 2 |
| <a id="u-829d6acf95"></a>L34 | `.cv-tools svg` |  | 2 |
| <a id="u-e2e24ee6aa"></a>L35 | `.cv-tools button:hover` |  | 1 |
| <a id="u-e0b5c5f2b5"></a>L36–37 | `.cv-tools [aria-pressed="true"], .cv-tools [aria-pressed="true"]:hover` |  | 2 |
| <a id="u-108344a276"></a>L39 | `.cv-info` |  | 4 |
| <a id="u-10f88782f6"></a>L40–43 | `.cv-info p, .cv-info h1, .cv-info dl, .cv-info dd` |  | 1 |
| <a id="u-2b8ec98541"></a>L44 | `.cv-title` |  | 4 |
| <a id="u-f5c6171c86"></a>L45 | `.cv-title > div` |  | 1 |
| <a id="u-80253e9f23"></a>L46 | `.cv-tier` |  | 6 |
| <a id="u-734625aaf9"></a>L47 | `.cv-tier b` |  | 4 |
| <a id="u-d318ef6108"></a>L48 | `.cv-info h1` |  | 3 |
| <a id="u-47779ca41a"></a>L49 | `.cv-serial` |  | 2 |
| <a id="u-c6d5bfec4b"></a>L50 | `.cv-serial small` |  | 3 |
| <a id="u-2f7b1e4af6"></a>L51 | `.cv-serial b` |  | 2 |
| <a id="u-f6f92b0bb4"></a>L52 | `.cv-wear` |  | 1 |
| <a id="u-42eebb5412"></a>L53 | `.cv-wear > p` |  | 5 |
| <a id="u-150ea914f5"></a>L54 | `.cv-wear b` |  | 1 |
| <a id="u-c08621c7e8"></a>L55 | `.cv-wear span` |  | 2 |
| <a id="u-5ad7981da7"></a>L56 | `.cv-wear small` |  | 2 |
| <a id="u-e1cb0a6343"></a>L57 | `.cv-scale` |  | 5 |
| <a id="u-72d8b0e6ce"></a>L58 | `.cv-scale u` |  | 5 |
| <a id="u-531652f331"></a>L59 | `.cv-scale i` |  | 8 |
| <a id="u-bbf9da78fb"></a>L60 | `.cv-facts` |  | 6 |
| <a id="u-359809d7a7"></a>L61 | `.cv-facts div` |  | 3 |
| <a id="u-44732f783f"></a>L62 | `.cv-facts div + div` |  | 1 |
| <a id="u-6c0820929c"></a>L63 | `.cv-facts dt` |  | 2 |
| <a id="u-fa59a35a99"></a>L64 | `.cv-facts dd` |  | 4 |
| <a id="u-16da6a2b47"></a>L65 | `.cv-note` |  | 4 |
| <a id="u-409b946737"></a>L66 | `.cv-toast` |  | 11 |
| <a id="u-b82160be02"></a>L67 | `.cv-toast:empty` |  | 1 |

#### <a id="u-c778246f9f"></a>L69–92 · 分享面板

分享面板 `.cv-share`（预览图按可用空间缩放，主按钮占一整行）和没有 WebGL 时能翻面的平面通行证 `.cv-flat`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fd979e52de"></a>L70 | `.cv-share` |  | 8 |
| <a id="u-81f2bbab4f"></a>L71 | `.cv-share section` |  | 7 |
| <a id="u-06034a1620"></a>L72 | `.cv-share-view` |  | 6 |
| <a id="u-4b80728b1b"></a>L73 | `.cv-share-view canvas` |  | 4 |
| <a id="u-e47dcfb926"></a>L74 | `.cv-share-acts` |  | 4 |
| <a id="u-83feb75f49"></a>L75 | `.cv-share-acts button` |  | 5 |
| <a id="u-d40a8aed59"></a>L76 | `.cv-share-acts .main` |  | 4 |
| <a id="u-2dd2ae4add"></a>L78 | `.cv-flat` |  | 8 |
| <a id="u-e00bdc1ea2"></a>L79 | `.cv-flat.back` |  | 1 |
| <a id="u-ad9f747f4f"></a>L80 | `.cv-flat > div` |  | 6 |
| <a id="u-ec71ac051b"></a>L81 | `.cv-flat > div + div` |  | 1 |
| <a id="u-79a18e0b4d"></a>L82 | `.cv-flat canvas` |  | 4 |
| <a id="u-ef36d26a5a"></a>L84–92 | `@media (min-width: 900px)` |  | 7 条子规则 |
| <a id="u-ec9dc2ae80"></a>L85 | `.cv` | `@media (min-width: 900px)` | 2 |
| <a id="u-ac4224c587"></a>L86 | `.cv-head` | `@media (min-width: 900px)` | 1 |
| <a id="u-c12ef9ed2f"></a>L87 | `.cv-hint` | `@media (min-width: 900px)` | 1 |
| <a id="u-4c2395c90c"></a>L88 | `.cv-tools` | `@media (min-width: 900px)` | 2 |
| <a id="u-324ef2f669"></a>L89 | `.cv-info` | `@media (min-width: 900px)` | 5 |
| <a id="u-97f4b8e86c"></a>L90 | `.cv-info h1` | `@media (min-width: 900px)` | 1 |
| <a id="u-0d1fbe1508"></a>L91 | `.cv-word` | `@media (min-width: 900px)` | 1 |

#### <a id="u-96fbe71f6c"></a>L93–116 · 横屏手机：信息放右边，少占高度

窄屏和矮屏的适配：横屏手机（窄于 900px 且高不超过 520px）把信息面板放到右侧 300px 并可滚动，隐藏提示和大字；矮屏（高不超过 700px）去掉提示、缩小卡名和间距；开启减少动态效果时关掉各种过渡。末尾是动画 `cv-in`、`cv-pop`、`cv-hint`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1b084234cf"></a>L94–100 | `@media (max-width: 899px) and (max-height: 520px)` |  | 4 条子规则 |
| <a id="u-e11cd20f2d"></a>L95 | `.cv` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-276973078c"></a>L96–97 | `.cv-hint, .cv-word` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-2d86bdb6a4"></a>L98 | `.cv-tools` | `@media (max-width: 899px) and (max-height: 520px)` | 2 |
| <a id="u-d69ddd118c"></a>L99 | `.cv-info` | `@media (max-width: 899px) and (max-height: 520px)` | 4 |
| <a id="u-eac9ba1992"></a>L101–107 | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` |  | 5 条子规则 |
| <a id="u-7983e06e39"></a>L102 | `.cv-hint` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-3958d2ba4c"></a>L103 | `.cv-info` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-b99db9d06a"></a>L104 | `.cv-info h1` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-f5b39975ea"></a>L105 | `.cv-wear` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-469e6908ad"></a>L106 | `.cv-facts` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 2 |
| <a id="u-ff056eae2d"></a>L108–113 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-282de2196d"></a>L109–112 | `.cv, .cv-share, .cv-share-view canvas, .cv-flat` | `@media (prefers-reduced-motion: reduce)` | 2 |
| <a id="u-eaa5d468ff"></a>L114 | `@keyframes cv-in` |  | 1 条子规则 |
| <a id="u-664a47d4c9"></a>L114 | `from` | `@keyframes cv-in` | 1 |
| <a id="u-4a306c869f"></a>L115 | `@keyframes cv-pop` |  | 1 条子规则 |
| <a id="u-ebe78e693f"></a>L115 | `from` | `@keyframes cv-pop` | 2 |
| <a id="u-84c8012d81"></a>L116 | `@keyframes cv-hint` |  | 3 条子规则 |
| <a id="u-e4e83b2f1b"></a>L116 | `0%` | `@keyframes cv-hint` | 1 |
| <a id="u-7f88115a8e"></a>L116 | `12%, 78%` | `@keyframes cv-hint` | 1 |
| <a id="u-daf1415318"></a>L116 | `100%` | `@keyframes cv-hint` | 1 |

### `public/_v024/minigames/pass/draw.css` <a id="f-900fc6774e"></a>

> 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡确认框，以及平板、手机、矮屏和横屏的布局。类名大多以 `draw-` 开头。

- 类型 css · 172 行 · 10,188 字节 · blob `6d39098b8a` · 解析：postcss · 索引单元 119
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-d821b4539f"></a>L1 · 抽卡页：卡池色块、待机盒子、本池卡面、抽卡按钮，以及确认框和抽卡结果。

文件头注释，说明本文件的范围：抽卡页的卡池色块、待机盒子、本池卡面、抽卡按钮，以及确认框和抽卡结果。

#### <a id="u-03ed53c1ed"></a>L3–16 · 抽卡页固定一屏，只有结果面板可以滚动。

抽卡视图的整体布局：`.content` 在 `body.view-draw` 下不滚动；`.draw-view` 是占满高度、最宽 1320px 的四行网格，依次是卡池、主区（占剩余高度）、次要入口、抽卡按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d0b5769f77"></a>L4 | `body.game-open.view-draw .content` |  | 2 |
| <a id="u-30aa6574df"></a>L5–15 | `.draw-view` |  | 9 |
| <a id="u-4207804969"></a>L16 | `.draw-view > *` |  | 1 |

#### <a id="u-36c86a279d"></a>L18–39 · 卡池

卡池按钮条 `.draw-pools`（可横向滚动、隐藏滚动条）和按钮 `.draw-pool`：用 `--coat` 调出镭射纸底色，混盒池 `.mix` 是多色渐变，选中项（`aria-selected="true"`）加强调色描边。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e30b7b9a5c"></a>L19 | `.draw-pools` |  | 5 |
| <a id="u-76dbdc1312"></a>L20 | `.draw-pools::-webkit-scrollbar` |  | 1 |
| <a id="u-edb626034b"></a>L21–36 | `.draw-pool` |  | 12 |
| <a id="u-7a81884c8e"></a>L37 | `.draw-pool.mix` |  | 1 |
| <a id="u-a94220cb60"></a>L38 | `.draw-pool:hover` |  | 1 |
| <a id="u-bf850f8dd5"></a>L39 | `.draw-pool[aria-selected="true"]` |  | 1 |

#### <a id="u-f42619ed7d"></a>L41–61 · 盒子与说明

主区 `.draw-main` 的三栏布局（说明、盒子、本池卡面），卡池标题与轮换倒计时 `.draw-timer` 的文字样式，以及盒子容器 `.draw-box`：可拖动的光标，`::before` 用 `--coat` 画背后的光晕。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-475628c200"></a>L42–48 | `.draw-main` |  | 5 |
| <a id="u-2696cd5f08"></a>L49 | `.draw-info h1` |  | 2 |
| <a id="u-42cf6ab605"></a>L50 | `.draw-info p` |  | 4 |
| <a id="u-b553e734a7"></a>L51 | `.draw-info .draw-timer` |  | 5 |
| <a id="u-7e09d646e8"></a>L52 | `.draw-timer b` |  | 3 |
| <a id="u-b2cfada9d5"></a>L53 | `.draw-box` |  | 5 |
| <a id="u-a826214b6c"></a>L54 | `.draw-box:active` |  | 1 |
| <a id="u-f5b444d9e1"></a>L55–61 | `.draw-box::before` |  | 5 |

#### <a id="u-2bd48c8639"></a>L62–74 · 3D 就绪前的平面盒面，比例和实物一致

`.draw-box::after` 用 `--pack` 显示平面盒面，3D 就绪（`.live`）后隐藏，画布铺满容器；本段还包含本池卡面入口 `.draw-roster` 的样式：三列卡面 `.draw-faces`（按品质描边）和款数、已点亮数文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-53d6d21b93"></a>L63 | `.draw-box::after` |  | 8 |
| <a id="u-029af50de3"></a>L64 | `.draw-box.live::after` |  | 1 |
| <a id="u-8fec70d4ef"></a>L65 | `.draw-box canvas` |  | 4 |
| <a id="u-b56e1a1964"></a>L67 | `.draw-roster` |  | 11 |
| <a id="u-2b132bd0f2"></a>L68 | `.draw-faces` |  | 3 |
| <a id="u-0305bdd535"></a>L69 | `.draw-faces span` |  | 3 |
| <a id="u-95f05e2dba"></a>L70 | `.draw-faces img` |  | 4 |
| <a id="u-743dfb1533"></a>L71 | `.draw-roster-text` |  | 4 |
| <a id="u-7b7ae88ebf"></a>L72 | `.draw-roster-text b` |  | 1 |
| <a id="u-da91d0ee9e"></a>L73 | `.draw-roster-text small` |  | 2 |
| <a id="u-6c23bd07e0"></a>L74 | `.draw-roster-text small::after` |  | 1 |

#### <a id="u-6d828cf907"></a>L76–94 · 次要入口与抽卡按钮

概率、自动售卖、仓库入口 `.draw-links`，三个抽卡按钮 `.draw-cta`（中间的十连更宽，用 `.hot` 镭射底色）及其缘元标记、按下和禁用态，钱或次数不够时 `.lack` 把价格标红。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1e4ae7c72c"></a>L77 | `.draw-links` |  | 3 |
| <a id="u-c07e640d9a"></a>L78 | `.draw-links button` |  | 13 |
| <a id="u-f5e1ed01c1"></a>L79 | `.draw-links button:hover` |  | 2 |
| <a id="u-f0f78e066e"></a>L80 | `.draw-links .icon` |  | 2 |
| <a id="u-053ab50b9c"></a>L81 | `.draw-links button[aria-pressed="true"]` |  | 2 |
| <a id="u-a17a6c8d3d"></a>L82 | `.draw-cta-row` |  | 5 |
| <a id="u-887a1f8053"></a>L83 | `.draw-cta` |  | 12 |
| <a id="u-340d8129a0"></a>L84 | `.draw-cta:hover` |  | 1 |
| <a id="u-d8baf0c2f0"></a>L85 | `.draw-cta span` |  | 3 |
| <a id="u-52ddab3225"></a>L86 | `.draw-cta small` |  | 4 |
| <a id="u-029a1e4473"></a>L87 | `.draw-cta small b` |  | 1 |
| <a id="u-c584a4bc5a"></a>L88 | `.draw-cta .coin-mark` |  | 4 |
| <a id="u-7318c53f57"></a>L89 | `.draw-cta.hot` |  | 3 |
| <a id="u-1d9ac47eab"></a>L90 | `.draw-cta.hot:hover` |  | 1 |
| <a id="u-8cae3bc051"></a>L91 | `.draw-cta:active` |  | 1 |
| <a id="u-2c0b17d899"></a>L92 | `.draw-cta:disabled` |  | 3 |
| <a id="u-da61f6c0e3"></a>L93 | `.draw-cta.lack small` |  | 1 |
| <a id="u-7ea8a82f4c"></a>L94 | `.draw-cta.hot.lack small` |  | 1 |

#### <a id="u-4d28aac10f"></a>L96–99 · 抽卡结果

抽卡结果面板 `.draw-results-panel`：盖住整个抽卡视图、自身可滚动，标题栏吸顶。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-42133d3f7a"></a>L97 | `.draw-results-panel.panel` |  | 6 |
| <a id="u-a7ebd8eecb"></a>L98 | `.draw-results-panel .panel-head` |  | 7 |
| <a id="u-2e826391a0"></a>L99 | `.draw-results-panel .icon-btn` |  | 2 |

#### <a id="u-ed87430bae"></a>L101–113 · 确认框

抽卡确认框 `.draw-confirm`：全屏遮罩（`z-index: 65`）居中一张卡片，顶部有镭射色条，下面是标题、卡池/消耗/剩余三行明细，以及取消和确认两个按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7460a55516"></a>L102 | `.draw-confirm` |  | 7 |
| <a id="u-e37f646937"></a>L103 | `.draw-confirm-card` |  | 10 |
| <a id="u-565ed75c9e"></a>L104 | `.draw-confirm-card::before` |  | 5 |
| <a id="u-767fb2e85b"></a>L105 | `.draw-confirm-head` |  | 3 |
| <a id="u-5e394cc605"></a>L106 | `.draw-confirm-head h2` |  | 2 |
| <a id="u-2de43973e1"></a>L107 | `.draw-confirm-head .icon-btn` |  | 3 |
| <a id="u-50a9dee59f"></a>L108 | `.draw-confirm-list` |  | 1 |
| <a id="u-fa5b612745"></a>L109 | `.draw-confirm-list div` |  | 6 |
| <a id="u-044fbc26ea"></a>L110 | `.draw-confirm-list dt` |  | 1 |
| <a id="u-7d68525d42"></a>L111 | `.draw-confirm-list dd` |  | 3 |
| <a id="u-5dabd2205e"></a>L112 | `.draw-confirm-actions` |  | 3 |
| <a id="u-2f67fa89ca"></a>L113 | `.draw-confirm-actions .btn` |  | 2 |

#### <a id="u-6043cf70cf"></a>L115–145 · 平板与手机：说明在上、盒子居中、卡面排成一行

宽度 1000px 以内主区改为单栏三行：说明在上、盒子居中、六张小卡面和点亮数排成底部一条；760px 以内再收紧间距、按钮和字号；370px 以内只显示五张卡面。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cd7d117715"></a>L116–129 | `@media (max-width: 1000px)` |  | 12 条子规则 |
| <a id="u-2e6a52020a"></a>L117 | `.draw-main` | `@media (max-width: 1000px)` | 4 |
| <a id="u-c14b0eabde"></a>L118 | `.draw-info` | `@media (max-width: 1000px)` | 4 |
| <a id="u-adfb0ae577"></a>L119 | `.draw-info h1` | `@media (max-width: 1000px)` | 2 |
| <a id="u-de706f4c60"></a>L120 | `.draw-info #drawLede` | `@media (max-width: 1000px)` | 6 |
| <a id="u-dc8bf240b9"></a>L121 | `.draw-info .draw-timer` | `@media (max-width: 1000px)` | 3 |
| <a id="u-b0a9ae5dc9"></a>L122 | `.draw-timer b` | `@media (max-width: 1000px)` | 1 |
| <a id="u-5cbf3e2cc6"></a>L123 | `.draw-roster` | `@media (max-width: 1000px)` | 8 |
| <a id="u-2775b5e4ae"></a>L124 | `.draw-faces` | `@media (max-width: 1000px)` | 2 |
| <a id="u-bafd42197f"></a>L125 | `.draw-faces span` | `@media (max-width: 1000px)` | 1 |
| <a id="u-723357c8de"></a>L126 | `.draw-roster-text` | `@media (max-width: 1000px)` | 3 |
| <a id="u-d68449d00d"></a>L127 | `.draw-roster-text b` | `@media (max-width: 1000px)` | 2 |
| <a id="u-84d3d35d89"></a>L128 | `.draw-roster-text small` | `@media (max-width: 1000px)` | 2 |
| <a id="u-3683c4b545"></a>L130–141 | `@media (max-width: 760px)` |  | 10 条子规则 |
| <a id="u-3db9b9070d"></a>L131 | `body.game-open.view-draw .content` | `@media (max-width: 760px)` | 1 |
| <a id="u-b7593ca798"></a>L132 | `.draw-view` | `@media (max-width: 760px)` | 1 |
| <a id="u-0e44ea7e9c"></a>L133 | `.draw-links` | `@media (max-width: 760px)` | 2 |
| <a id="u-94aa4b9971"></a>L134 | `.draw-links button` | `@media (max-width: 760px)` | 2 |
| <a id="u-508af467ec"></a>L135 | `.draw-cta-row` | `@media (max-width: 760px)` | 1 |
| <a id="u-7c16e99e38"></a>L136 | `.draw-cta` | `@media (max-width: 760px)` | 1 |
| <a id="u-2c1fde0fb3"></a>L137 | `.draw-cta span` | `@media (max-width: 760px)` | 1 |
| <a id="u-a1fc9e0d05"></a>L138 | `.draw-pool` | `@media (max-width: 760px)` | 3 |
| <a id="u-086b88c981"></a>L139 | `.draw-results-panel.panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-a92e9246ca"></a>L140 | `.draw-results-panel .panel-head` | `@media (max-width: 760px)` | 3 |
| <a id="u-76d9427de3"></a>L142–145 | `@media (max-width: 370px)` |  | 2 条子规则 |
| <a id="u-71762978df"></a>L143 | `.draw-faces` | `@media (max-width: 370px)` | 1 |
| <a id="u-c7721a8236"></a>L144 | `.draw-faces span:nth-child(6)` | `@media (max-width: 370px)` | 1 |

#### <a id="u-a5b1f2cd48"></a>L146–150 · 矮屏手机：卡面缩成一行小头像，把高度让给盒子

宽度 1000px 以内且高度 700px 以内时，把 `.draw-faces` 的卡面裁成方形小头像并减小内边距，给盒子留出高度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9bfa5f0d84"></a>L147–150 | `@media (max-width: 1000px) and (max-height: 700px)` |  | 2 条子规则 |
| <a id="u-3473b1b9b2"></a>L148 | `.draw-faces img` | `@media (max-width: 1000px) and (max-height: 700px)` | 2 |
| <a id="u-135f2598a7"></a>L149 | `.draw-roster` | `@media (max-width: 1000px) and (max-height: 700px)` | 1 |

#### <a id="u-be35b45ee5"></a>L151–172 · 高度不够时（主要是横屏手机）：左边盒子，右边说明和按钮

高度不超过 560px 时（主要是横屏手机）抽卡页改为左右两栏：左边是待机盒子，右边依次是卡池按钮、说明、本池卡面、次要入口和抽卡按钮，并缩小标题与按钮高度；420px 以内再隐藏本池卡面 `.draw-roster`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-30294eaa8f"></a>L152–169 | `@media (max-height: 560px)` |  | 14 条子规则 |
| <a id="u-109e2642b5"></a>L153 | `body.game-open.view-draw .content` | `@media (max-height: 560px)` | 1 |
| <a id="u-51c2e531d5"></a>L154 | `.draw-view` | `@media (max-height: 560px)` | 3 |
| <a id="u-e31bbfa899"></a>L155 | `.draw-pools` | `@media (max-height: 560px)` | 2 |
| <a id="u-1525909cf1"></a>L156 | `.draw-main` | `@media (max-height: 560px)` | 7 |
| <a id="u-d9828f911e"></a>L157 | `.draw-main > *` | `@media (max-height: 560px)` | 1 |
| <a id="u-d69a0beba1"></a>L158 | `.draw-box` | `@media (max-height: 560px)` | 2 |
| <a id="u-9c38d955d9"></a>L159 | `.draw-info` | `@media (max-height: 560px)` | 2 |
| <a id="u-ffa8b78646"></a>L160 | `.draw-info h1` | `@media (max-height: 560px)` | 1 |
| <a id="u-fcc5d193a8"></a>L161 | `.draw-roster` | `@media (max-height: 560px)` | 2 |
| <a id="u-2ebd0663d5"></a>L162–164 | `.draw-pools, .draw-links, .draw-cta-row` | `@media (max-height: 560px)` | 2 |
| <a id="u-f9f3c8537c"></a>L165 | `.draw-links` | `@media (max-height: 560px)` | 1 |
| <a id="u-5f9ddd895e"></a>L166 | `.draw-cta-row` | `@media (max-height: 560px)` | 1 |
| <a id="u-1b56b1eb2d"></a>L167 | `.draw-cta` | `@media (max-height: 560px)` | 2 |
| <a id="u-a6fee6493a"></a>L168 | `.draw-pool` | `@media (max-height: 560px)` | 1 |
| <a id="u-0f751c2a4b"></a>L170–172 | `@media (max-height: 420px)` |  | 1 条子规则 |
| <a id="u-e763632674"></a>L171 | `.draw-roster` | `@media (max-height: 420px)` | 1 |

### `public/_v024/minigames/pass/farm/css/base.css` <a id="f-54cda42fda"></a>

> 农庄页的基础样式：深色配色变量、顶栏、导航、标题头、面板、按钮、印章徽章、弹层、提示条和进度条。

- 类型 css · 594 行 · 21,090 字节 · blob `fa1bd54b29` · 解析：postcss · 索引单元 175
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)

#### <a id="u-627184edea"></a>L1–68 · (文件开头)

深色主题的颜色、圆角、字体变量，加页面底色、细网点底纹、标题与焦点框、滚动条和图标的基础样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4e8a43f769"></a>L1–28 | `:root` |  | 26 |
| <a id="u-284f10adc6"></a>L30 | `*` |  | 1 |
| <a id="u-ddb4f20147"></a>L31 | `html` |  | 1 |
| <a id="u-a8c18b83e0"></a>L32–44 | `body` |  | 8 |
| <a id="u-d009546b8d"></a>L45–55 | `body::before` |  | 9 |
| <a id="u-a0969fd832"></a>L56 | `button` |  | 6 |
| <a id="u-08c390f141"></a>L57 | `a` |  | 2 |
| <a id="u-6217d19f07"></a>L58 | `h1, h2, h3, h4, p` |  | 1 |
| <a id="u-de39e14e6d"></a>L59 | `em` |  | 1 |
| <a id="u-9f7b715178"></a>L60 | `::selection` |  | 2 |
| <a id="u-9772563a13"></a>L61 | `:focus-visible` |  | 2 |
| <a id="u-bb16444136"></a>L62 | `[hidden]` |  | 1 |
| <a id="u-4acf975232"></a>L64 | `::-webkit-scrollbar` |  | 2 |
| <a id="u-46acdf4797"></a>L65 | `::-webkit-scrollbar-thumb` |  | 2 |
| <a id="u-2b80fa6ced"></a>L66 | `::-webkit-scrollbar-track` |  | 1 |
| <a id="u-d7aa87f5aa"></a>L68 | `.icon` |  | 3 |

#### <a id="u-b5fb20e041"></a>L70–170 · ── 顶栏 ──

顶栏：品牌字标、庄园状态和天气、余额胶囊、仓库/玩法/消息/返回按钮与角标、全屏按钮（APP 里隐藏）和沉浸模式的顶栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c2fc172ab5"></a>L71–85 | `.topbar` |  | 13 |
| <a id="u-24dd0148bc"></a>L86 | `.topbar::-webkit-scrollbar` |  | 1 |
| <a id="u-bc521cc8d0"></a>L87 | `.brand` |  | 5 |
| <a id="u-62e6643783"></a>L88–99 | `.brand-mark` |  | 10 |
| <a id="u-ddb1aa93de"></a>L100 | `.brand-copy` |  | 4 |
| <a id="u-69215260e5"></a>L101 | `.brand-copy b` |  | 4 |
| <a id="u-dc2906f766"></a>L102 | `.brand-copy small` |  | 4 |
| <a id="u-857ae6faca"></a>L103 | `.topbar-center` |  | 7 |
| <a id="u-28b1e93dbb"></a>L104 | `.top-status` |  | 4 |
| <a id="u-da947e4554"></a>L105 | `.top-status i` |  | 5 |
| <a id="u-0624351e17"></a>L106 | `.top-divider` |  | 3 |
| <a id="u-0ffd4e1b2e"></a>L107 | `.top-weather` |  | 1 |
| <a id="u-f31e39ddee"></a>L108 | `.topbar-actions` |  | 5 |
| <a id="u-21b0d81a35"></a>L109–120 | `.top-coin` |  | 10 |
| <a id="u-9f4fb0b72e"></a>L121 | `.top-coin .top-icon` |  | 2 |
| <a id="u-17f7261a79"></a>L122 | `.top-coin .icon` |  | 2 |
| <a id="u-85dd43e8b6"></a>L123 | `.top-coin-label` |  | 3 |
| <a id="u-7d814cd3cd"></a>L124 | `.top-coin b` |  | 3 |
| <a id="u-4820ddd1d1"></a>L125–137 | `.top-btn` |  | 11 |
| <a id="u-aba1dfb28d"></a>L138 | `.top-btn:hover` |  | 3 |
| <a id="u-304e2a6383"></a>L139 | `.top-btn em` |  | 1 |
| <a id="u-316a437254"></a>L140–151 | `.top-badge` |  | 10 |
| <a id="u-8ce9c81ade"></a>L152–164 | `.fullscreen-btn` |  | 11 |
| <a id="u-8d848b215b"></a>L165 | `.in-app .fullscreen-btn` |  | 1 |
| <a id="u-801ba367bb"></a>L166 | `.fullscreen-btn:hover` |  | 2 |
| <a id="u-62da165c77"></a>L167 | `.fullscreen-btn:focus-visible` |  | 2 |
| <a id="u-2e59218185"></a>L168 | `.fullscreen-btn .icon` |  | 2 |
| <a id="u-84b4fa8cb3"></a>L169 | `.fullscreen-btn[aria-pressed="true"]` |  | 3 |
| <a id="u-a1fda9f35c"></a>L170 | `html.immersive .topbar` |  | 3 |

#### <a id="u-4d9bb22df4"></a>L172–204 · v41：升级面板 / 扩建施工提示（农场·牧场·鱼塘共用）

升级面板的说明、当前加成和条件文字，施工中的提示条；末尾还有顶栏右侧掌柜名片的样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d01716b4e6"></a>L173 | `.upgrade-body` |  | 4 |
| <a id="u-6a17190126"></a>L174 | `.upgrade-desc` |  | 4 |
| <a id="u-f7fa107d54"></a>L175 | `.upgrade-now` |  | 6 |
| <a id="u-66cb3937c5"></a>L176 | `.upgrade-now b` |  | 4 |
| <a id="u-0ecf368843"></a>L177–187 | `.build-note` |  | 9 |
| <a id="u-6f22e7a9e0"></a>L188 | `.build-note .icon` |  | 4 |
| <a id="u-810e56903a"></a>L189 | `.upgrade-req` |  | 4 |
| <a id="u-0c49da7b6e"></a>L190 | `.top-profile` |  | 6 |
| <a id="u-f6f43019e7"></a>L191–201 | `.profile-seal` |  | 9 |
| <a id="u-94912b2c43"></a>L202 | `.profile-copy` |  | 4 |
| <a id="u-19db14d582"></a>L203 | `.profile-copy b` |  | 3 |
| <a id="u-719e67e411"></a>L204 | `.profile-copy small` |  | 3 |

#### <a id="u-b3c25e6d4f"></a>L206–267 · ── 左侧导航 ──

桌面左侧竖排导航：按钮、图标、选中态和左侧金色指示条，底部「四季」题字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3b207029a0"></a>L207–220 | `.rail` |  | 12 |
| <a id="u-b3ceb8677d"></a>L221 | `.rail-nav` |  | 5 |
| <a id="u-6fd1617b06"></a>L222–237 | `.rail-item` |  | 14 |
| <a id="u-b6175f727d"></a>L238 | `.rail-ico` |  | 1 |
| <a id="u-ce532eaace"></a>L239 | `.rail-ico .icon` |  | 2 |
| <a id="u-d395dc841d"></a>L240 | `.rail-item:hover` |  | 4 |
| <a id="u-c0e109cac0"></a>L241–246 | `.rail-item.is-active` |  | 4 |
| <a id="u-a80c9826f9"></a>L247–257 | `.rail-item.is-active::before` |  | 9 |
| <a id="u-d5ac367c74"></a>L258–264 | `.rail-foot` |  | 5 |
| <a id="u-7b017fc64d"></a>L265 | `.rail-foot b` |  | 5 |
| <a id="u-30e1580678"></a>L266 | `.rail-foot small` |  | 4 |
| <a id="u-2df6315c23"></a>L267 | `.rail-kicker` |  | 3 |

#### <a id="u-377ade7430"></a>L269–280 · ── 工作区 ──

正文滚动区的位置与内边距，以及页面容器 .view 的最大宽度和居中。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f2f99c9a42"></a>L270–279 | `.workspace` |  | 8 |
| <a id="u-3769a9a583"></a>L280 | `.view` |  | 3 |

#### <a id="u-20a3c394e8"></a>L282–318 · ── 标题头 ──

每页顶部标题头：英文眉题、大标题、红色印章、副标题和右侧数据小牌。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c0862ae411"></a>L283 | `.view-head` |  | 5 |
| <a id="u-72fd115a1e"></a>L284 | `.head-main` |  | 1 |
| <a id="u-f1c8b0fc69"></a>L285 | `.eyebrow` |  | 6 |
| <a id="u-84da42d1bb"></a>L286 | `.title-row` |  | 4 |
| <a id="u-598672bc52"></a>L287 | `.page-title` |  | 4 |
| <a id="u-e34675bcf9"></a>L288–302 | `.title-seal` |  | 13 |
| <a id="u-2aa9d3caf7"></a>L303 | `.page-sub` |  | 4 |
| <a id="u-b14f423b8a"></a>L304 | `.head-stats` |  | 6 |
| <a id="u-e700ceb5ab"></a>L305–315 | `.stat-chip` |  | 9 |
| <a id="u-e3a5b48ca0"></a>L316 | `.stat-chip em` |  | 3 |
| <a id="u-2ed3facf1b"></a>L317 | `.stat-chip b` |  | 3 |
| <a id="u-dcf3733ba6"></a>L318 | `.stat-chip.is-gold b` |  | 1 |

#### <a id="u-ad352df252"></a>L320–346 · ── 面板 ──

通用面板外框、顶部高光线、面板头、标题与右侧按钮区。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-313e048535"></a>L321–328 | `.panel` |  | 6 |
| <a id="u-c79f52da92"></a>L329–338 | `.panel::after` |  | 8 |
| <a id="u-f34654c66c"></a>L339 | `.panel-pad` |  | 1 |
| <a id="u-c2deee5ebe"></a>L340 | `.panel-head` |  | 5 |
| <a id="u-08328ce0e9"></a>L341 | `.panel-head.compact` |  | 1 |
| <a id="u-699768a095"></a>L342 | `.panel-kicker` |  | 7 |
| <a id="u-5b1dd9cd00"></a>L343 | `.panel-title-row` |  | 4 |
| <a id="u-b0a4d1fb94"></a>L344 | `.panel-title` |  | 3 |
| <a id="u-e673b60842"></a>L345 | `.panel-meta` |  | 3 |
| <a id="u-14e2dbfb67"></a>L346 | `.panel-actions` |  | 5 |

#### <a id="u-15fc055136"></a>L348–379 · ── 按钮 ──

按钮的通用外形、悬停按下禁用态，以及金色、绿色、暖色、描边几种款式和小号、整行宽度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a809bf2a4e"></a>L349–364 | `.btn` |  | 14 |
| <a id="u-ff839ed52f"></a>L365 | `.btn:hover` |  | 3 |
| <a id="u-d059a9b6e6"></a>L366 | `.btn:active` |  | 1 |
| <a id="u-7fdf8276e5"></a>L367 | `.btn:disabled, .btn[aria-disabled="true"]` |  | 3 |
| <a id="u-a309244e1b"></a>L368 | `.btn .icon` |  | 2 |
| <a id="u-04e7cd7186"></a>L369 | `.btn-primary` |  | 5 |
| <a id="u-b2c55db14d"></a>L370 | `.btn-primary:hover` |  | 2 |
| <a id="u-f9bd4cd7c3"></a>L371 | `.btn-green` |  | 3 |
| <a id="u-a51251fbd5"></a>L372 | `.btn-green:hover` |  | 1 |
| <a id="u-7879b87f46"></a>L373 | `.btn-warm` |  | 3 |
| <a id="u-63345db8b1"></a>L374 | `.btn-warm:hover` |  | 1 |
| <a id="u-012f4f31da"></a>L375 | `.btn-ghost` |  | 3 |
| <a id="u-78285d626c"></a>L376 | `.btn-ghost:hover` |  | 2 |
| <a id="u-4e0de4eec0"></a>L377 | `.btn-sm` |  | 4 |
| <a id="u-3e0a1f43a0"></a>L378 | `.btn-wide` |  | 1 |
| <a id="u-bfd245cfae"></a>L379 | `.btn.is-selected` |  | 3 |

#### <a id="u-0100236745"></a>L381–415 · ── 通用小件 ──

字形印章、动物与鱼的圆形徽章，没有图片时显示文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-041c80c4f9"></a>L382–393 | `.glyph-token` |  | 10 |
| <a id="u-615549bfc6"></a>L394–405 | `.creature-badge` |  | 10 |
| <a id="u-4a183ec4e4"></a>L406 | `.creature-animal::after` |  | 2 |
| <a id="u-581730d7a5"></a>L407 | `.creature-badge` |  | 1 |
| <a id="u-c3f20650a3"></a>L408–415 | `.creature-animal::before` |  | 6 |

#### <a id="u-bcbd930f69"></a>L417–481 · ── imported / generated artwork ──

把印章和徽章换成图片后的样式，区分正式图与线描占位图；还有小标签和金色、绿色、数字的文字类。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a0dcff8340"></a>L418–424 | `.glyph-token.art-token` |  | 5 |
| <a id="u-fafafc39ef"></a>L425–432 | `.glyph-token.art-token > img` |  | 6 |
| <a id="u-269c3ccd4e"></a>L433–435 | `.glyph-token.art-token.has-art` |  | 1 |
| <a id="u-aa6507d70d"></a>L436–439 | `.glyph-token.art-token.is-placeholder-art` |  | 2 |
| <a id="u-ef343348d1"></a>L440–443 | `.creature-badge.art-creature` |  | 2 |
| <a id="u-de47fe611f"></a>L444–453 | `.creature-badge.art-creature > img` |  | 8 |
| <a id="u-b022434849"></a>L454–458 | `.creature-badge.art-creature.is-placeholder-art` |  | 3 |
| <a id="u-0f4408eb12"></a>L459–462 | `.creature-badge.art-creature.is-placeholder-art::before` |  | 2 |
| <a id="u-0cec3b37cc"></a>L463–465 | `.creature-badge.art-creature.has-art` |  | 1 |
| <a id="u-7ece2d2979"></a>L466–478 | `.tag` |  | 11 |
| <a id="u-4450a5795d"></a>L479 | `.gold` |  | 1 |
| <a id="u-b49689a302"></a>L480 | `.green` |  | 1 |
| <a id="u-3a012e3b1c"></a>L481 | `.num` |  | 1 |

#### <a id="u-9f609329d6"></a>L483–594 · ── 弹层 ──

遮罩、右侧抽屉、居中对话框、底部提示条和它们的进出动画，通用进度条，以及减少动态效果时关掉动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f5a0597465"></a>L484–492 | `.scrim` |  | 7 |
| <a id="u-b4934c61c2"></a>L493 | `.scrim-sheet` |  | 1 |
| <a id="u-c66f13a1b4"></a>L494–508 | `.sheet` |  | 11 |
| <a id="u-bf6640869c"></a>L509 | `.sheet-head` |  | 6 |
| <a id="u-40295d0e8f"></a>L510 | `.sheet-title` |  | 3 |
| <a id="u-867f39600b"></a>L511 | `.sheet-sub` |  | 3 |
| <a id="u-380e3d7a67"></a>L512 | `.sheet-body` |  | 3 |
| <a id="u-d0f0572dc7"></a>L513–523 | `.sheet-close, .dialog-close` |  | 9 |
| <a id="u-c058f63b21"></a>L524 | `.sheet-close:hover, .dialog-close:hover` |  | 2 |
| <a id="u-e295b4084e"></a>L525 | `.dialog-wrap` |  | 3 |
| <a id="u-18baf4406e"></a>L526–538 | `.dialog` |  | 9 |
| <a id="u-5fc176df88"></a>L539 | `.dialog-head` |  | 5 |
| <a id="u-c8a8217428"></a>L540 | `.dialog-kicker` |  | 4 |
| <a id="u-f7de6a8cad"></a>L541 | `.dialog-title` |  | 4 |
| <a id="u-5c133a92d0"></a>L542 | `.dialog-body` |  | 1 |
| <a id="u-ce13069d3a"></a>L543 | `.dialog-close` |  | 3 |
| <a id="u-0e16ddf79e"></a>L545–558 | `.toast-root` |  | 12 |
| <a id="u-dcdfe9a099"></a>L559–569 | `.toast` |  | 9 |
| <a id="u-23e73fafd8"></a>L570 | `.toast.is-out` |  | 1 |
| <a id="u-cef0749acd"></a>L572 | `@keyframes fadeIn` |  | 2 条子规则 |
| <a id="u-e426d23b04"></a>L572 | `from` | `@keyframes fadeIn` | 1 |
| <a id="u-a7b21222e8"></a>L572 | `to` | `@keyframes fadeIn` | 1 |
| <a id="u-2c12291763"></a>L573 | `@keyframes sheetIn` |  | 2 条子规则 |
| <a id="u-d862373865"></a>L573 | `from` | `@keyframes sheetIn` | 2 |
| <a id="u-7a6ecaa10a"></a>L573 | `to` | `@keyframes sheetIn` | 2 |
| <a id="u-9028e2e5e7"></a>L574 | `@keyframes dialogIn` |  | 2 条子规则 |
| <a id="u-be47d612bf"></a>L574 | `from` | `@keyframes dialogIn` | 2 |
| <a id="u-737fead43f"></a>L574 | `to` | `@keyframes dialogIn` | 2 |
| <a id="u-0efef6a840"></a>L575 | `@keyframes toastIn` |  | 2 条子规则 |
| <a id="u-1e290b9d00"></a>L575 | `from` | `@keyframes toastIn` | 2 |
| <a id="u-1989c1f47b"></a>L575 | `to` | `@keyframes toastIn` | 2 |
| <a id="u-84d080d22b"></a>L576 | `@keyframes toastOut` |  | 1 条子规则 |
| <a id="u-2fc5aa399b"></a>L576 | `to` | `@keyframes toastOut` | 2 |
| <a id="u-6c4a359cac"></a>L578–583 | `.meter` |  | 4 |
| <a id="u-9f0d77850b"></a>L584–590 | `.meter > i, .meter > b` |  | 5 |
| <a id="u-3c5268e35e"></a>L592–594 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-7137c6f9a5"></a>L593 | `*, *::before, *::after` | `@media (prefers-reduced-motion: reduce)` | 4 |

### `public/_v024/minigames/pass/farm/css/farm-compact.css` <a id="f-8787db2a5a"></a>

> 820px 以下农场页的紧凑排版，并在全页隐藏滚动条。

- 类型 css · 48 行 · 1,803 字节 · blob `03445b64b2` · 解析：postcss · 索引单元 30
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/css/ui-refresh.css`](#f-b549fb529d)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-1880944186"></a>L1–48 · Phone compaction for the playable farm page (keeps the desktop layout…

全页隐藏滚动条，并在 820px 以下把农场页压紧：种子改成横滑一排、田块两列、字号和间距缩小、隐藏农事手记。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c37aa51cf3"></a>L2 | `*` |  | 2 |
| <a id="u-b5d100a8fe"></a>L3 | `*::-webkit-scrollbar` |  | 3 |
| <a id="u-1d27bc3ab6"></a>L5–44 | `@media (max-width: 820px)` |  | 23 条子规则 |
| <a id="u-36117e12ce"></a>L6 | `.farm-notes` | `@media (max-width: 820px)` | 1 |
| <a id="u-2dce96cb10"></a>L8 | `.seeds-panel` | `@media (max-width: 820px)` | 1 |
| <a id="u-6b9a27a0eb"></a>L9 | `.seeds-panel .panel-head` | `@media (max-width: 820px)` | 2 |
| <a id="u-ac62cd8324"></a>L10–17 | `.seed-grid` | `@media (max-width: 820px)` | 6 |
| <a id="u-d5ace87c4f"></a>L18–23 | `.seed-card` | `@media (max-width: 820px)` | 4 |
| <a id="u-c28b9f782e"></a>L24 | `.seed-token .glyph-token` | `@media (max-width: 820px)` | 4 |
| <a id="u-c10ab36004"></a>L25 | `.seed-copy b` | `@media (max-width: 820px)` | 1 |
| <a id="u-d552ca6123"></a>L26 | `.seed-copy small` | `@media (max-width: 820px)` | 2 |
| <a id="u-26c7f7e303"></a>L27 | `.seeds-foot` | `@media (max-width: 820px)` | 1 |
| <a id="u-53d323c034"></a>L29 | `.farm-board .panel-head` | `@media (max-width: 820px)` | 1 |
| <a id="u-7e15e1b462"></a>L30 | `.plot-grid` | `@media (max-width: 820px)` | 3 |
| <a id="u-733f7fda6c"></a>L31 | `.plot` | `@media (max-width: 820px)` | 2 |
| <a id="u-e930e6f0db"></a>L32 | `.plot-art` | `@media (max-width: 820px)` | 1 |
| <a id="u-0bf336542a"></a>L33 | `.plot-crop .glyph-token` | `@media (max-width: 820px)` | 4 |
| <a id="u-d4fba5d6c8"></a>L34 | `.plot-info h3` | `@media (max-width: 820px)` | 1 |
| <a id="u-7e06ef05cf"></a>L35 | `.plot-info p` | `@media (max-width: 820px)` | 1 |
| <a id="u-f087c3bd51"></a>L36 | `.plot-meter` | `@media (max-width: 820px)` | 1 |
| <a id="u-d3947b10c9"></a>L37 | `.plot-meter > span` | `@media (max-width: 820px)` | 2 |
| <a id="u-72ab147846"></a>L38 | `.plot-actions` | `@media (max-width: 820px)` | 1 |
| <a id="u-61ff4a4ac5"></a>L39 | `.plot-actions .btn` | `@media (max-width: 820px)` | 2 |
| <a id="u-0897030a43"></a>L40 | `.plot-bless` | `@media (max-width: 820px)` | 4 |
| <a id="u-c922fbb448"></a>L41 | `.farm-board-foot` | `@media (max-width: 820px)` | 1 |
| <a id="u-dfe04645cf"></a>L43 | `.visit-grid` | `@media (max-width: 820px)` | 1 |
| <a id="u-43c356a918"></a>L45–48 | `@media (max-width: 480px)` |  | 2 条子规则 |
| <a id="u-ef47a5a81e"></a>L46 | `.plot-grid` | `@media (max-width: 480px)` | 1 |
| <a id="u-f34aa50803"></a>L47 | `.plot` | `@media (max-width: 480px)` | 1 |

### `public/_v024/minigames/pass/farm/css/farm.css` <a id="f-95ce087537"></a>

> 农场页样式：田垄、田块各状态、种子行囊和农事手记。

- 类型 css · 221 行 · 7,798 字节 · blob `0edcfc5a6d` · 解析：postcss · 索引单元 64
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-0cda6db6d5"></a>L1–110 · (文件开头) · 第1部分

农场页两栏布局、田块网格与卡片、作物图和进度条，以及成熟田块的绿色底。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-076473cb8f"></a>L1–6 | `.farm-layout` |  | 4 |
| <a id="u-f4478ec7bc"></a>L7 | `.farm-board .panel-head` |  | 1 |
| <a id="u-063fdee91a"></a>L8 | `.farm-side` |  | 3 |
| <a id="u-83659fced4"></a>L10–15 | `.plot-grid` |  | 4 |
| <a id="u-5fc75f389f"></a>L16–30 | `.plot` |  | 11 |
| <a id="u-574c6e5745"></a>L31–42 | `.plot::before` |  | 10 |
| <a id="u-13438685ce"></a>L43 | `.plot:hover` |  | 2 |
| <a id="u-c5933ffeb8"></a>L44 | `.plot-top` |  | 5 |
| <a id="u-04f9453ffe"></a>L45 | `.plot-no` |  | 4 |
| <a id="u-7a50639962"></a>L46–57 | `.plot-badge` |  | 10 |
| <a id="u-3f5913bcae"></a>L58–64 | `.plot-art` |  | 5 |
| <a id="u-71025502bc"></a>L65–75 | `.plot-art::before, .plot-art::after` |  | 8 |
| <a id="u-b37db9c8f3"></a>L76 | `.plot-art::before` |  | 3 |
| <a id="u-19c8ba5242"></a>L77 | `.plot-art::after` |  | 3 |
| <a id="u-1f4d074443"></a>L78–85 | `.plot-crop .glyph-token` |  | 6 |
| <a id="u-d28d81e558"></a>L86 | `.plot-info` |  | 3 |
| <a id="u-8cb0da3a2b"></a>L87 | `.plot-info h3` |  | 3 |
| <a id="u-094cd949be"></a>L88 | `.plot-info p` |  | 3 |
| <a id="u-5c15ad6590"></a>L89 | `.plot-meter` |  | 1 |
| <a id="u-3e85f3cb78"></a>L90 | `.plot-meter .meter` |  | 1 |
| <a id="u-98c217864f"></a>L91–98 | `.plot-meter > span` |  | 6 |
| <a id="u-c8ad3ade9b"></a>L99 | `.plot-actions` |  | 4 |
| <a id="u-114389648b"></a>L100 | `.plot-actions .btn` |  | 2 |
| <a id="u-c33f91f927"></a>L101 | `.plot-actions .btn .icon` |  | 2 |
| <a id="u-d836280a88"></a>L103–109 | `.plot-ready` |  | 3 |
| <a id="u-743db0f656"></a>L110 | `.plot-ready .plot-badge` |  | 3 |

#### <a id="u-ff2a4a1f66"></a>L111–220 · (文件开头) · 第2部分

成熟、待照料、空地三种田块的细节，田垄面板底部说明，种子行囊的卡片与选中、未解锁态，以及农事手记列表。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2cb9b26293"></a>L111 | `.plot-ready .plot-crop .glyph-token` |  | 1 |
| <a id="u-9907f5ada1"></a>L112 | `.plot-ready .plot-meter > span` |  | 1 |
| <a id="u-2da7f056e3"></a>L114–120 | `.plot-issue` |  | 3 |
| <a id="u-c620d0a75c"></a>L121 | `.plot-issue .plot-badge` |  | 3 |
| <a id="u-bbc8736693"></a>L122 | `.plot-issue .plot-crop .glyph-token` |  | 2 |
| <a id="u-3e6d98039a"></a>L123 | `.plot-issue .plot-meter .meter i` |  | 1 |
| <a id="u-912e3a296b"></a>L124 | `.plot-issue .plot-meter > span` |  | 1 |
| <a id="u-dc5ee1265d"></a>L126–132 | `.plot-empty` |  | 3 |
| <a id="u-c722cd60f2"></a>L133 | `.plot-empty:hover` |  | 1 |
| <a id="u-8f65278757"></a>L134–143 | `.plot-plus` |  | 8 |
| <a id="u-7bfa820264"></a>L144 | `.plot-plus .icon` |  | 2 |
| <a id="u-3fc82931ca"></a>L145 | `.plot-empty .plot-info h3` |  | 2 |
| <a id="u-a394c8ab4f"></a>L146 | `.plot-empty .plot-actions` |  | 1 |
| <a id="u-5a40d0561a"></a>L147 | `.plot-empty .plot-info` |  | 1 |
| <a id="u-c92215df79"></a>L149–159 | `.farm-board-foot` |  | 9 |
| <a id="u-f879a78f1e"></a>L160 | `.farm-board-foot span` |  | 3 |
| <a id="u-cb6a1bce4b"></a>L161 | `.farm-board-foot .icon` |  | 3 |
| <a id="u-95840a8033"></a>L163 | `.seed-selected` |  | 3 |
| <a id="u-251c4a8086"></a>L164–169 | `.seed-grid` |  | 4 |
| <a id="u-1acd5f780e"></a>L170–182 | `.seed-card` |  | 11 |
| <a id="u-e749f14723"></a>L183 | `.seed-card:hover` |  | 3 |
| <a id="u-1987859c46"></a>L184 | `.seed-token .glyph-token` |  | 5 |
| <a id="u-ae6d6eb2c0"></a>L185 | `.seed-copy` |  | 4 |
| <a id="u-e054e57c40"></a>L186 | `.seed-copy b` |  | 6 |
| <a id="u-0d4d82004a"></a>L187 | `.seed-copy small` |  | 3 |
| <a id="u-2177e538c6"></a>L188 | `.seed-card.is-selected` |  | 3 |
| <a id="u-921eb7db3b"></a>L189 | `.seed-card.is-selected .seed-copy b` |  | 1 |
| <a id="u-31e74038d6"></a>L190 | `.seed-card.is-locked` |  | 3 |
| <a id="u-410c88fc81"></a>L191 | `.seed-card.is-locked:hover` |  | 3 |
| <a id="u-74e491e5df"></a>L192–202 | `.seeds-foot` |  | 9 |
| <a id="u-546b099258"></a>L203 | `.seeds-foot .btn` |  | 1 |
| <a id="u-a4e86014bb"></a>L205–212 | `.note-list` |  | 6 |
| <a id="u-3fb8c5bb8d"></a>L213–219 | `.note-list li` |  | 5 |
| <a id="u-9a35937900"></a>L220 | `.note-list b` |  | 3 |

#### <a id="u-9bc89f5d0b"></a>L221 · (文件开头) · 第3部分

农事手记里说明文字的颜色和字号。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e34ca68c86"></a>L221 | `.note-list span` |  | 3 |

### `public/_v024/minigames/pass/farm/css/friends.css` <a id="f-9344542fe9"></a>

> 好友页、串门页、收件箱的样式，以及田块上的祈福标签和返回主站箭头。

- 类型 css · 256 行 · 7,673 字节 · blob `6f383dd414` · 解析：postcss · 索引单元 92
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-73b2ddb66a"></a>L1–108 · Friends, visits and the farm inbox. · 第1部分

农庄加载提示、返回主站箭头、好友页顶部三块卡片、农庄号与输入框、空列表、标题计数和列表外框。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-009e285522"></a>L2 | `.top-btn-back` |  | 1 |
| <a id="u-1a41549ca3"></a>L3 | `.top-btn-back .icon` |  | 1 |
| <a id="u-a9f5cbcce8"></a>L4 | `.top-badge[hidden]` |  | 1 |
| <a id="u-739576e910"></a>L5–13 | `.farm-loading` |  | 7 |
| <a id="u-e8e19375c2"></a>L15 | `.friends-page` |  | 1 |
| <a id="u-3aab3bb845"></a>L16–21 | `.friends-top` |  | 4 |
| <a id="u-100c616292"></a>L22–27 | `.friends-panel, .friends-me, .friends-add, .friends-inbox-card` |  | 1 |
| <a id="u-4c8579b740"></a>L28 | `.friends-page .panel-head` |  | 1 |
| <a id="u-cb996da305"></a>L29 | `.friends-page > .panel + *` |  | 1 |
| <a id="u-24806a9938"></a>L30–32 | `.friends-me h2, .friends-add h2, .friends-inbox-card h2` |  | 1 |
| <a id="u-ae371435ea"></a>L33–39 | `.friends-me p, .friends-add p` |  | 4 |
| <a id="u-167e1f6a12"></a>L40–46 | `.my-farm-id, .friend-add-row` |  | 4 |
| <a id="u-565bc72c1f"></a>L47–59 | `.my-farm-id code` |  | 11 |
| <a id="u-faf416aec3"></a>L60–72 | `.friend-add-row input` |  | 11 |
| <a id="u-974d5a379a"></a>L73 | `.friend-add-row input::placeholder` |  | 1 |
| <a id="u-0b6860b246"></a>L74 | `.friend-add-row input:focus` |  | 2 |
| <a id="u-afe31760fc"></a>L75–86 | `.friends-loading, .friend-empty` |  | 9 |
| <a id="u-ea4dd6bff1"></a>L87–88 | `.friends-loading .icon, .friend-empty .icon` |  | 1 |
| <a id="u-424f341017"></a>L89–90 | `.friends-loading b, .friend-empty b` |  | 1 |
| <a id="u-ccc19c2c16"></a>L92–97 | `.panel-head` |  | 4 |
| <a id="u-59e743bd2d"></a>L98–103 | `.panel-title em` |  | 4 |
| <a id="u-8ee67aba96"></a>L104–108 | `.friend-list, .inbox-list` |  | 3 |

#### <a id="u-26b5ae8085"></a>L109–202 · Friends, visits and the farm inbox. · 第2部分

好友行、头像和操作按钮，返回工具条，串门页的地块卡片与访客信息，以及串门规矩面板。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bcc57ca5f3"></a>L109–115 | `.friend-row` |  | 5 |
| <a id="u-d37e439229"></a>L116 | `.friend-row:first-child` |  | 2 |
| <a id="u-6470ffed5f"></a>L117 | `.friend-avatar img` |  | 5 |
| <a id="u-64085c2003"></a>L118–130 | `.friend-avatar` |  | 11 |
| <a id="u-6efa8d1852"></a>L131 | `.friend-avatar::before` |  | 2 |
| <a id="u-2af18483c5"></a>L132 | `.friend-copy` |  | 2 |
| <a id="u-dbb419511c"></a>L133 | `.friend-copy b` |  | 3 |
| <a id="u-62d7b766f8"></a>L134 | `.friend-copy small` |  | 4 |
| <a id="u-7c9fbc7aaf"></a>L135 | `.friends-toolbar .btn .icon` |  | 2 |
| <a id="u-12cc00c16d"></a>L136 | `.friends-toolbar .btn[data-action="friend-back"] .icon` |  | 1 |
| <a id="u-45af58cb07"></a>L137 | `.friend-row-actions` |  | 5 |
| <a id="u-a37da67579"></a>L138 | `.friend-wait` |  | 3 |
| <a id="u-ef46f891f7"></a>L139–143 | `.friends-columns` |  | 3 |
| <a id="u-bf5b1512d7"></a>L144 | `.friends-columns .panel` |  | 1 |
| <a id="u-6f0a4a0993"></a>L145–150 | `.friends-toolbar` |  | 4 |
| <a id="u-995d841bdb"></a>L151–156 | `.visit-grid` |  | 4 |
| <a id="u-2991e22375"></a>L157–163 | `.visit-card` |  | 5 |
| <a id="u-4ec18ba7c7"></a>L164 | `.visit-card.tone-ready` |  | 1 |
| <a id="u-54cf3b611a"></a>L165 | `.visit-card.tone-issue` |  | 1 |
| <a id="u-1d383ade00"></a>L166 | `.visit-card-top` |  | 3 |
| <a id="u-010d258978"></a>L167 | `.visit-token` |  | 5 |
| <a id="u-701ee675e1"></a>L168–169 | `.visit-token .token, .visit-token img` |  | 2 |
| <a id="u-ae4e8f3488"></a>L170 | `.visit-card-title` |  | 1 |
| <a id="u-27467410d9"></a>L171 | `.visit-card-title b` |  | 3 |
| <a id="u-d94959d414"></a>L172 | `.visit-card-title small` |  | 6 |
| <a id="u-b76bd9ebcd"></a>L173–180 | `.visit-meta` |  | 6 |
| <a id="u-2569fbb5a8"></a>L181–188 | `.visit-visitors` |  | 6 |
| <a id="u-66f3d0e29f"></a>L189 | `.visit-action` |  | 4 |
| <a id="u-b8151f3b27"></a>L190 | `.visit-note` |  | 3 |
| <a id="u-8434feb2c6"></a>L191 | `.visit-note.is-warn` |  | 1 |
| <a id="u-57ce1b636b"></a>L192–200 | `.friends-rule-panel` |  | 7 |
| <a id="u-2b8a779236"></a>L201 | `.friends-rule-panel b` |  | 1 |
| <a id="u-668a89a66f"></a>L202 | `.friends-rule-panel ul` |  | 2 |

#### <a id="u-a0d74f2134"></a>L204–256 · Friends, visits and the farm inbox. · 第3部分

收件箱每封信的排版、田块上的祈福标签，以及 1100、820、480px 以下的好友页布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f89099500b"></a>L204 | `.inbox-list` |  | 1 |
| <a id="u-ff90a26d65"></a>L205–211 | `.inbox-row` |  | 5 |
| <a id="u-e70b7bc35a"></a>L212 | `.inbox-row:first-child` |  | 1 |
| <a id="u-af17002f9f"></a>L213 | `.inbox-copy` |  | 2 |
| <a id="u-83590c639c"></a>L214 | `.inbox-copy b` |  | 2 |
| <a id="u-1881ba51f8"></a>L215 | `.inbox-copy p` |  | 4 |
| <a id="u-0707394daa"></a>L216 | `.inbox-copy small` |  | 2 |
| <a id="u-545f2721ba"></a>L217 | `.inbox-amount` |  | 3 |
| <a id="u-e1caa754df"></a>L219–227 | `.plot-bless` |  | 7 |
| <a id="u-09cd5d2646"></a>L229–233 | `@media (max-width: 1100px)` |  | 3 条子规则 |
| <a id="u-1fb4cff1fe"></a>L230 | `.friends-top` | `@media (max-width: 1100px)` | 1 |
| <a id="u-d02ef9e7ee"></a>L231 | `.friends-inbox-card` | `@media (max-width: 1100px)` | 1 |
| <a id="u-041d40af16"></a>L232 | `.visit-grid` | `@media (max-width: 1100px)` | 1 |
| <a id="u-8618a82a95"></a>L234–251 | `@media (max-width: 820px)` |  | 16 条子规则 |
| <a id="u-66fdb0d821"></a>L235 | `.friends-page` | `@media (max-width: 820px)` | 1 |
| <a id="u-672b0b4664"></a>L236 | `.friends-top` | `@media (max-width: 820px)` | 3 |
| <a id="u-4355162f0b"></a>L237 | `.friends-me, .friends-add, .friends-inbox-card` | `@media (max-width: 820px)` | 1 |
| <a id="u-73a8926bce"></a>L238 | `.friends-columns` | `@media (max-width: 820px)` | 2 |
| <a id="u-60e6ceb0d0"></a>L239 | `.friends-columns .panel` | `@media (max-width: 820px)` | 2 |
| <a id="u-6390e357c7"></a>L240 | `.friend-row` | `@media (max-width: 820px)` | 1 |
| <a id="u-7b162089bd"></a>L241 | `.friend-row-actions .btn` | `@media (max-width: 820px)` | 1 |
| <a id="u-cd1ba9beed"></a>L242 | `.friend-wait` | `@media (max-width: 820px)` | 1 |
| <a id="u-33e8ad0f2f"></a>L243 | `.friends-me p, .friends-add p` | `@media (max-width: 820px)` | 1 |
| <a id="u-bc983f7caa"></a>L244 | `.visit-grid` | `@media (max-width: 820px)` | 2 |
| <a id="u-602223a0a5"></a>L245 | `.visit-card` | `@media (max-width: 820px)` | 1 |
| <a id="u-cc041c4ba2"></a>L246 | `.visit-token` | `@media (max-width: 820px)` | 2 |
| <a id="u-a7c0b3fbe7"></a>L247 | `.visit-card-title b` | `@media (max-width: 820px)` | 1 |
| <a id="u-824cf6e2e4"></a>L248 | `.visit-visitors` | `@media (max-width: 820px)` | 1 |
| <a id="u-48dc1e7139"></a>L249 | `.friends-rule-panel` | `@media (max-width: 820px)` | 2 |
| <a id="u-6f081bb709"></a>L250 | `.friends-toolbar .friend-wait` | `@media (max-width: 820px)` | 1 |
| <a id="u-caad2956c9"></a>L252–256 | `@media (max-width: 480px)` |  | 3 条子规则 |
| <a id="u-c60dc304c0"></a>L253 | `.visit-grid` | `@media (max-width: 480px)` | 1 |
| <a id="u-62de897141"></a>L254 | `.friend-row-actions` | `@media (max-width: 480px)` | 3 |
| <a id="u-ddf332dfe5"></a>L255 | `.my-farm-id code` | `@media (max-width: 480px)` | 1 |

### `public/_v024/minigames/pass/farm/css/inn.css` <a id="f-8123613e2f"></a>

> 客栈页样式：出餐台与客位、评级、菜单、营业批次、老饕和饮品。

- 类型 css · 293 行 · 12,197 字节 · blob `7390299492` · 解析：postcss · 索引单元 110
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-64970261cc"></a>L1–206 · (文件开头)

客栈两栏布局、夜景出餐台、客位（气泡、立绘、耐心条、空位动画）、评级面板和今日菜单的基础样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-42ca428701"></a>L1–6 | `.inn-layout` |  | 4 |
| <a id="u-a76aaf8f9f"></a>L7 | `.inn-side` |  | 3 |
| <a id="u-3c243ac948"></a>L8 | `.inn-stage-panel .panel-head` |  | 1 |
| <a id="u-9310edc797"></a>L10–21 | `.live-tag` |  | 10 |
| <a id="u-8fdd05a972"></a>L22 | `.live-tag i` |  | 5 |
| <a id="u-40f1a04a54"></a>L24–33 | `.inn-stage` |  | 8 |
| <a id="u-42713b32c7"></a>L34 | `.inn-scene-svg` |  | 5 |
| <a id="u-14678f6124"></a>L35–41 | `.inn-stage::after` |  | 5 |
| <a id="u-b899150327"></a>L42–51 | `.inn-stage-head` |  | 8 |
| <a id="u-031b2aa727"></a>L52 | `.inn-stage-head .map-kicker` |  | 3 |
| <a id="u-d58b1b32ed"></a>L53 | `.inn-stage-head b` |  | 4 |
| <a id="u-d63ab945e4"></a>L55–63 | `.inn-slots` |  | 7 |
| <a id="u-43acda8fe4"></a>L64–72 | `.guest-slot` |  | 7 |
| <a id="u-ef4664659d"></a>L73–84 | `.guest-bubble` |  | 10 |
| <a id="u-bf6076fe6a"></a>L85–96 | `.guest-bubble::after` |  | 10 |
| <a id="u-fba9791b1a"></a>L97 | `.guest-name` |  | 4 |
| <a id="u-f10fc6d30f"></a>L98 | `.guest-name b` |  | 3 |
| <a id="u-1ff3fcb152"></a>L99–109 | `.guest-name span` |  | 9 |
| <a id="u-ffe3c29100"></a>L110 | `.guest-order` |  | 4 |
| <a id="u-fb2e3c1604"></a>L112–121 | `.guest-figure` |  | 8 |
| <a id="u-1533e9606b"></a>L122–131 | `.guest-img` |  | 8 |
| <a id="u-11f5af79c1"></a>L132–146 | `.guest-foot` |  | 13 |
| <a id="u-b0b1cf307e"></a>L147 | `.patience` |  | 7 |
| <a id="u-3004b4dfec"></a>L148 | `.patience-meter` |  | 6 |
| <a id="u-df2e28a114"></a>L149 | `.patience-meter i` |  | 6 |
| <a id="u-994c5facfa"></a>L150 | `.patience.is-eating .patience-meter i` |  | 1 |
| <a id="u-4950c0a4bc"></a>L151 | `.patience b` |  | 4 |
| <a id="u-c7b67c28ee"></a>L152 | `.guest-foot .btn` |  | 4 |
| <a id="u-28ba3f63d0"></a>L153 | `.guest-reward` |  | 9 |
| <a id="u-0e3ceadba9"></a>L155 | `.guest-empty` |  | 2 |
| <a id="u-1fbde80d68"></a>L156 | `.guest-placeholder` |  | 6 |
| <a id="u-230c3cd670"></a>L157 | `.guest-dots` |  | 4 |
| <a id="u-8176407c8a"></a>L158 | `.guest-dots i` |  | 6 |
| <a id="u-a357846e73"></a>L159 | `.guest-dots i:nth-child(2)` |  | 1 |
| <a id="u-8b3fef3cbd"></a>L160 | `.guest-dots i:nth-child(3)` |  | 1 |
| <a id="u-d5bc6d74c0"></a>L162 | `.inn-rating .panel-pad` |  | 1 |
| <a id="u-f7d2cbd4d3"></a>L163 | `.rating-top` |  | 4 |
| <a id="u-ca0f7e1dad"></a>L164–176 | `.rating-badge` |  | 11 |
| <a id="u-4b2b0511ce"></a>L177 | `.rating-badge .icon` |  | 2 |
| <a id="u-ac88a50087"></a>L178 | `.rating-bar` |  | 5 |
| <a id="u-09a2a3bde9"></a>L179 | `.rating-bar i` |  | 4 |
| <a id="u-c58b437cda"></a>L180 | `.rating-line` |  | 7 |
| <a id="u-c0586856de"></a>L181 | `.rating-line b` |  | 3 |
| <a id="u-2482da9907"></a>L182 | `.rating-facts` |  | 7 |
| <a id="u-c6c7efe622"></a>L183 | `.rating-facts b` |  | 3 |
| <a id="u-5ff126ddbd"></a>L185–190 | `.menu-grid` |  | 4 |
| <a id="u-544e1565db"></a>L191–200 | `.menu-item` |  | 8 |
| <a id="u-bd54b9bcc4"></a>L201 | `.menu-glyph .glyph-token` |  | 4 |
| <a id="u-212ab00480"></a>L202 | `.menu-copy` |  | 6 |
| <a id="u-d7627608cf"></a>L203 | `.menu-copy b` |  | 6 |
| <a id="u-5ca9f79600"></a>L204 | `.menu-copy em` |  | 3 |
| <a id="u-7f4b0839fc"></a>L205 | `.menu-copy small` |  | 6 |
| <a id="u-0e2f03460d"></a>L206 | `.menu-note` |  | 5 |

#### <a id="u-d42898a2d2"></a>L208–257 · v41：营业批次 / 选菜器 / 老饕

营业批次进度、老饕徽章、选菜按钮、变异菜标记、可做与缺料状态，以及空位三个点的跳动动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0195eeebb5"></a>L209 | `.batch-panel .upgrade-body, .batch-live, .batch-idle, .batch-done` |  | 1 |
| <a id="u-c04d4c008a"></a>L210 | `.batch-bar` |  | 4 |
| <a id="u-b798e9e467"></a>L211 | `.batch-bar i` |  | 5 |
| <a id="u-f1121cd473"></a>L212 | `.batch-line` |  | 6 |
| <a id="u-19d51566ac"></a>L213 | `.batch-line b` |  | 3 |
| <a id="u-3b98f71f8e"></a>L214 | `.batch-note, .batch-idle p, .batch-done p` |  | 4 |
| <a id="u-0166cd92c2"></a>L215 | `.batch-idle, .batch-done` |  | 1 |
| <a id="u-eb3f13e610"></a>L216 | `.batch-idle p, .batch-done p` |  | 1 |
| <a id="u-32a725cc66"></a>L217 | `.batch-idle .btn, .batch-done .btn` |  | 1 |
| <a id="u-7bbfddcac5"></a>L219–231 | `.gourmet-badge` |  | 11 |
| <a id="u-26b569a8de"></a>L232 | `.gourmet-badge .icon` |  | 2 |
| <a id="u-fedce8f0d7"></a>L233 | `.guest-slot.is-gourmet` |  | 1 |
| <a id="u-5f78c5d1e9"></a>L235 | `.dish-picker` |  | 5 |
| <a id="u-06ea6a6e9f"></a>L236 | `.dish-picker-label` |  | 3 |
| <a id="u-5557715e12"></a>L237 | `.dish-picker-empty` |  | 4 |
| <a id="u-69839f7039"></a>L238 | `.dish-pick` |  | 4 |
| <a id="u-0c1d6682f5"></a>L240–249 | `.dish-special` |  | 8 |
| <a id="u-2a08e19595"></a>L250 | `.menu-item.is-locked` |  | 1 |
| <a id="u-79702383d4"></a>L251 | `.menu-state` |  | 8 |
| <a id="u-198da0f5a4"></a>L252 | `.menu-item.is-locked .menu-state` |  | 2 |
| <a id="u-1a0bd578e9"></a>L254–257 | `@keyframes dotPulse` |  | 2 条子规则 |
| <a id="u-11d649075d"></a>L255 | `0%, 100%` | `@keyframes dotPulse` | 2 |
| <a id="u-3d2ceedb59"></a>L256 | `50%` | `@keyframes dotPulse` | 2 |

#### <a id="u-dd69071183"></a>L259–274 · 字号调大后压缩部分留白，让排版整齐紧凑

收紧面板头、菜单、批次说明和选菜器的留白，并给不足、惩罚、负进度等提示上色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0dec0388ff"></a>L260 | `.panel-head` |  | 1 |
| <a id="u-882b25f120"></a>L261 | `.menu-panel .menu-note` |  | 2 |
| <a id="u-edad1ca68c"></a>L262 | `.menu-grid` |  | 3 |
| <a id="u-52183c8dea"></a>L263 | `.batch-note, .batch-idle p, .batch-done p` |  | 2 |
| <a id="u-e999759437"></a>L264 | `.batch-note b` |  | 1 |
| <a id="u-dea5076549"></a>L265 | `.batch-note.is-warn` |  | 1 |
| <a id="u-ff4808be7f"></a>L266 | `.batch-note.is-warn b` |  | 1 |
| <a id="u-f01eebad04"></a>L267 | `.batch-penalty` |  | 2 |
| <a id="u-471c0fca7a"></a>L268 | `.rating-line b` |  | 1 |
| <a id="u-b193fc7301"></a>L269 | `.rating-line.is-neg b` |  | 1 |
| <a id="u-e1b4d5592e"></a>L270 | `.dish-pick small` |  | 3 |
| <a id="u-ba2d2f545c"></a>L271 | `.dish-pick[disabled]` |  | 2 |
| <a id="u-78dfd60a84"></a>L272 | `.dish-picker` |  | 6 |
| <a id="u-26caea3eb7"></a>L273 | `.dish-picker-label` |  | 1 |
| <a id="u-d7640b5012"></a>L274 | `.dish-picker-empty` |  | 1 |

#### <a id="u-72443e33d8"></a>L276–287 · 饮品与随菜点单样式

饮品标记、饮品行底色、客人要的配饮文字、配饮一组和绿色的上杯按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1d06188577"></a>L277 | `.drink-tag` |  | 11 |
| <a id="u-1e9c6f457e"></a>L278 | `.menu-item.is-drink` |  | 1 |
| <a id="u-2db7f219db"></a>L279 | `.guest-drink-req` |  | 4 |
| <a id="u-07bcda8399"></a>L280 | `.dish-picker` |  | 5 |
| <a id="u-8ac5acbc3c"></a>L281 | `.picker-group` |  | 4 |
| <a id="u-cba83abdd4"></a>L282 | `.picker-group.drink-group` |  | 2 |
| <a id="u-0017ba031c"></a>L283 | `.dish-picker-label.is-drink` |  | 1 |
| <a id="u-eb0591e65c"></a>L284 | `.btn-drink` |  | 3 |
| <a id="u-f6dd4cd90d"></a>L285 | `.btn-drink[disabled]` |  | 1 |
| <a id="u-1478c5d187"></a>L287 | `.menu-copy b` |  | 5 |

#### <a id="u-949fe80a12"></a>L289–293 · 客栈选菜栏限高可滑动 + 饮品徽标不折行（效果图精修）

饮品标记不折行，主菜选项区限高可滚动，配饮区不被压缩。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0cc10dde3e"></a>L290 | `.drink-tag` |  | 2 |
| <a id="u-c1db100092"></a>L291 | `.menu-copy b` |  | 1 |
| <a id="u-3302a04d47"></a>L292 | `.picker-group:not(.drink-group)` |  | 4 |
| <a id="u-75c4ababfb"></a>L293 | `.picker-group.drink-group` |  | 1 |

### `public/_v024/minigames/pass/farm/css/light.css` <a id="f-93d8930022"></a>

> 浅色主题样式，由 tools/sync-farm.mjs 按其他样式自动换色生成，不要手改。

- 类型 css · 346 行 · 33,809 字节 · blob `e15b03fa42` · 解析：postcss · 索引单元 345
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)
- 引用：[`public/_v024/minigames/pass/farm/css/base.css`](#f-54cda42fda)、[`public/_v024/minigames/pass/farm/css/farm-compact.css`](#f-8787db2a5a)、[`public/_v024/minigames/pass/farm/css/farm.css`](#f-95ce087537)、[`public/_v024/minigames/pass/farm/css/friends.css`](#f-9344542fe9)、[`public/_v024/minigames/pass/farm/css/inn.css`](#f-8123613e2f)、[`public/_v024/minigames/pass/farm/css/overlays.css`](#f-0c27bd146c)、[`public/_v024/minigames/pass/farm/css/overview.css`](#f-69fe19e06c)、[`public/_v024/minigames/pass/farm/css/process.css`](#f-907c28e674)、[`public/_v024/minigames/pass/farm/css/ranch.css`](#f-61f80bc776)、[`public/_v024/minigames/pass/farm/css/responsive.css`](#f-ea88775ab2)、[`public/_v024/minigames/pass/farm/css/ui-refresh.css`](#f-b549fb529d)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)

#### <a id="u-7974df88d0"></a>L1 · 由 tools/sync-farm.mjs 照着其他样式生成，不要手改。

文件头注释，标明本文件由 sync-farm.mjs 生成，不要手改。

#### <a id="u-64b05f1914"></a>L2–77 · base.css

base.css 的浅色版：颜色变量、页面底色、顶栏、导航、面板、按钮、弹层和进度条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6a2fc62c0c"></a>L3 | `html[data-theme="light"]` |  | 20 |
| <a id="u-64cd8ffe22"></a>L4 | `html[data-theme="light"] body` |  | 1 |
| <a id="u-b58b2737f9"></a>L5 | `html[data-theme="light"] body::before` |  | 1 |
| <a id="u-3a9e1a07b7"></a>L6 | `html[data-theme="light"] button` |  | 2 |
| <a id="u-8c56c379fc"></a>L7 | `html[data-theme="light"] ::selection` |  | 2 |
| <a id="u-3f260a4c22"></a>L8 | `html[data-theme="light"] ::-webkit-scrollbar-thumb` |  | 1 |
| <a id="u-2fda1da827"></a>L9 | `html[data-theme="light"] ::-webkit-scrollbar-track` |  | 1 |
| <a id="u-bdc932e331"></a>L10 | `html[data-theme="light"] .topbar` |  | 3 |
| <a id="u-8c8f605b72"></a>L11 | `html[data-theme="light"] .brand-copy b` |  | 1 |
| <a id="u-38299b8aba"></a>L12 | `html[data-theme="light"] .brand-copy small` |  | 1 |
| <a id="u-10c0011d02"></a>L13 | `html[data-theme="light"] .topbar-center` |  | 1 |
| <a id="u-a4ec9e230e"></a>L14 | `html[data-theme="light"] .top-status` |  | 1 |
| <a id="u-ebb8d61ce3"></a>L15 | `html[data-theme="light"] .top-status i` |  | 1 |
| <a id="u-fb38e5cb9d"></a>L16 | `html[data-theme="light"] .top-divider` |  | 1 |
| <a id="u-49dd848e47"></a>L17 | `html[data-theme="light"] .top-weather` |  | 1 |
| <a id="u-7812c67bbc"></a>L18 | `html[data-theme="light"] .top-coin` |  | 2 |
| <a id="u-3c7f855856"></a>L19 | `html[data-theme="light"] .top-coin-label` |  | 1 |
| <a id="u-ba8a21b75f"></a>L20 | `html[data-theme="light"] .top-coin b` |  | 1 |
| <a id="u-f73ef34af1"></a>L21 | `html[data-theme="light"] .top-btn` |  | 1 |
| <a id="u-521bbb6818"></a>L22 | `html[data-theme="light"] .top-btn:hover` |  | 1 |
| <a id="u-99c2c3fd43"></a>L23 | `html[data-theme="light"] .top-badge` |  | 2 |
| <a id="u-aa245f4e08"></a>L24 | `html[data-theme="light"] .fullscreen-btn` |  | 2 |
| <a id="u-c243927da9"></a>L25 | `html[data-theme="light"] .fullscreen-btn:hover` |  | 1 |
| <a id="u-f7eb14089d"></a>L26 | `html[data-theme="light"] .fullscreen-btn[aria-pressed="true"]` |  | 2 |
| <a id="u-07e9f12ea9"></a>L27 | `html[data-theme="light"] .upgrade-desc` |  | 1 |
| <a id="u-2a569f83e8"></a>L28 | `html[data-theme="light"] .upgrade-now` |  | 1 |
| <a id="u-4175e99195"></a>L29 | `html[data-theme="light"] .upgrade-now b` |  | 1 |
| <a id="u-8f684b14c3"></a>L30 | `html[data-theme="light"] .build-note` |  | 2 |
| <a id="u-688b460117"></a>L31 | `html[data-theme="light"] .upgrade-req` |  | 1 |
| <a id="u-73a578ad0d"></a>L32 | `html[data-theme="light"] .top-profile` |  | 1 |
| <a id="u-7e63ef7614"></a>L33 | `html[data-theme="light"] .profile-copy b` |  | 1 |
| <a id="u-ebd02a9b8e"></a>L34 | `html[data-theme="light"] .profile-copy small` |  | 1 |
| <a id="u-2712b31f81"></a>L35 | `html[data-theme="light"] .rail` |  | 2 |
| <a id="u-1096f099ec"></a>L36 | `html[data-theme="light"] .rail-item` |  | 1 |
| <a id="u-6a306b6464"></a>L37 | `html[data-theme="light"] .rail-item:hover` |  | 2 |
| <a id="u-393eea20c3"></a>L38 | `html[data-theme="light"] .rail-item.is-active` |  | 3 |
| <a id="u-b45bd51a7a"></a>L39 | `html[data-theme="light"] .rail-item.is-active::before` |  | 1 |
| <a id="u-4616e5e103"></a>L40 | `html[data-theme="light"] .rail-foot` |  | 1 |
| <a id="u-c40f567c96"></a>L41 | `html[data-theme="light"] .rail-foot b` |  | 1 |
| <a id="u-fb0c218548"></a>L42 | `html[data-theme="light"] .rail-foot small` |  | 1 |
| <a id="u-5cb98264ee"></a>L43 | `html[data-theme="light"] .rail-kicker` |  | 1 |
| <a id="u-7f35c57bcd"></a>L44 | `html[data-theme="light"] .eyebrow` |  | 1 |
| <a id="u-7a6f33ba4b"></a>L45 | `html[data-theme="light"] .page-title` |  | 2 |
| <a id="u-2f1121cc7b"></a>L46 | `html[data-theme="light"] .stat-chip` |  | 1 |
| <a id="u-1c2e9f72de"></a>L47 | `html[data-theme="light"] .stat-chip em` |  | 1 |
| <a id="u-ce24d0b7ff"></a>L48 | `html[data-theme="light"] .stat-chip b` |  | 1 |
| <a id="u-abe6117902"></a>L49 | `html[data-theme="light"] .panel` |  | 2 |
| <a id="u-6f4ba6197d"></a>L50 | `html[data-theme="light"] .panel::after` |  | 1 |
| <a id="u-2f9a5e741d"></a>L51 | `html[data-theme="light"] .panel-kicker` |  | 1 |
| <a id="u-4feaee6b01"></a>L52 | `html[data-theme="light"] .panel-title` |  | 1 |
| <a id="u-7c309e6425"></a>L53 | `html[data-theme="light"] .panel-meta` |  | 1 |
| <a id="u-1bd09545f5"></a>L54 | `html[data-theme="light"] .btn` |  | 3 |
| <a id="u-61b7963b40"></a>L55 | `html[data-theme="light"] .btn:hover` |  | 2 |
| <a id="u-0ef107e293"></a>L56 | `html[data-theme="light"] .btn-primary` |  | 4 |
| <a id="u-419829c843"></a>L57 | `html[data-theme="light"] .btn-primary:hover` |  | 2 |
| <a id="u-99190b516c"></a>L58 | `html[data-theme="light"] .btn-green` |  | 3 |
| <a id="u-4121a531fa"></a>L59 | `html[data-theme="light"] .btn-green:hover` |  | 1 |
| <a id="u-b46d21d730"></a>L60 | `html[data-theme="light"] .btn-warm` |  | 3 |
| <a id="u-6313892291"></a>L61 | `html[data-theme="light"] .btn-warm:hover` |  | 1 |
| <a id="u-1a0478f788"></a>L62 | `html[data-theme="light"] .btn-ghost` |  | 3 |
| <a id="u-2b3c8e3cd4"></a>L63 | `html[data-theme="light"] .btn-ghost:hover` |  | 2 |
| <a id="u-e5d2f910ed"></a>L64 | `html[data-theme="light"] .btn.is-selected` |  | 2 |
| <a id="u-728185f989"></a>L65 | `html[data-theme="light"] .tag` |  | 3 |
| <a id="u-4636645cd2"></a>L66 | `html[data-theme="light"] .scrim` |  | 1 |
| <a id="u-30328cc893"></a>L67 | `html[data-theme="light"] .sheet` |  | 3 |
| <a id="u-042ce66ea8"></a>L68 | `html[data-theme="light"] .sheet-head` |  | 1 |
| <a id="u-6f2ecb16f3"></a>L69 | `html[data-theme="light"] .sheet-title` |  | 1 |
| <a id="u-ba9e48523a"></a>L70 | `html[data-theme="light"] .sheet-close, html[data-theme="light"] .dialog-close` |  | 1 |
| <a id="u-55c4ca3903"></a>L71 | `html[data-theme="light"] .sheet-close:hover, html[data-theme="light"] .dialog-close:hover` |  | 2 |
| <a id="u-29e5da2ce2"></a>L72 | `html[data-theme="light"] .dialog` |  | 2 |
| <a id="u-eb92449f21"></a>L73 | `html[data-theme="light"] .dialog-kicker` |  | 1 |
| <a id="u-fd7a7b6572"></a>L74 | `html[data-theme="light"] .dialog-title` |  | 1 |
| <a id="u-94e060fa86"></a>L75 | `html[data-theme="light"] .toast` |  | 4 |
| <a id="u-cff01a9705"></a>L76 | `html[data-theme="light"] .meter` |  | 1 |
| <a id="u-13cabdc687"></a>L77 | `html[data-theme="light"] .meter > i, html[data-theme="light"] .meter > b` |  | 1 |

#### <a id="u-9591ab45c5"></a>L78–125 · overview.css

overview.css 的浅色版：天时卡、今日庄务、四张系统入口卡和循环条；农庄图保持夜景不在此列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8bd42f4a68"></a>L79 | `html[data-theme="light"] .climate-pill` |  | 2 |
| <a id="u-b5ad93dadc"></a>L80 | `html[data-theme="light"] .climate-pill.is-weather` |  | 2 |
| <a id="u-74cdc157f2"></a>L81 | `html[data-theme="light"] .climate-desc` |  | 1 |
| <a id="u-db009f68d8"></a>L82 | `html[data-theme="light"] .climate-grid span` |  | 2 |
| <a id="u-4521e307bc"></a>L83 | `html[data-theme="light"] .climate-grid em` |  | 1 |
| <a id="u-0955aefcc8"></a>L84 | `html[data-theme="light"] .climate-grid b` |  | 1 |
| <a id="u-4bf1f2f464"></a>L85 | `html[data-theme="light"] .task-weather` |  | 2 |
| <a id="u-e2d3f0318c"></a>L86 | `html[data-theme="light"] .task-weather .icon` |  | 1 |
| <a id="u-94816b0a81"></a>L87 | `html[data-theme="light"] .task-motto` |  | 1 |
| <a id="u-9d98852d2e"></a>L88 | `html[data-theme="light"] .task-item` |  | 2 |
| <a id="u-77d3bf3a3d"></a>L89 | `html[data-theme="light"] .task-mark` |  | 2 |
| <a id="u-56b4355580"></a>L90 | `html[data-theme="light"] .task-item.is-done .task-mark` |  | 1 |
| <a id="u-b8893b35f9"></a>L91 | `html[data-theme="light"] .task-item.is-done .task-copy b` |  | 1 |
| <a id="u-9918d44de4"></a>L92 | `html[data-theme="light"] .task-copy b` |  | 1 |
| <a id="u-c5d613d110"></a>L93 | `html[data-theme="light"] .task-copy small` |  | 1 |
| <a id="u-f0caa96cb0"></a>L94 | `html[data-theme="light"] .task-count b` |  | 1 |
| <a id="u-b0b22ad959"></a>L95 | `html[data-theme="light"] .task-count em` |  | 1 |
| <a id="u-c510feabc2"></a>L96 | `html[data-theme="light"] .task-reward` |  | 1 |
| <a id="u-8460894af9"></a>L97 | `html[data-theme="light"] .task-reward span` |  | 1 |
| <a id="u-9f2b09c402"></a>L98 | `html[data-theme="light"] .task-reward b` |  | 1 |
| <a id="u-14fe782873"></a>L99 | `html[data-theme="light"] .task-diff` |  | 2 |
| <a id="u-86c97c77e0"></a>L100 | `html[data-theme="light"] .task-diff-1 .task-diff` |  | 2 |
| <a id="u-f18fb09ba9"></a>L101 | `html[data-theme="light"] .task-diff-2 .task-diff` |  | 2 |
| <a id="u-8b5d34eca0"></a>L102 | `html[data-theme="light"] .task-diff-3 .task-diff` |  | 2 |
| <a id="u-a9a4990b90"></a>L103 | `html[data-theme="light"] .task-reward-tag` |  | 1 |
| <a id="u-066c1b310f"></a>L104 | `html[data-theme="light"] .task-claimed` |  | 1 |
| <a id="u-3569efabc1"></a>L105 | `html[data-theme="light"] .task-note` |  | 1 |
| <a id="u-8262358714"></a>L106 | `html[data-theme="light"] .system-card` |  | 3 |
| <a id="u-5de19086eb"></a>L107 | `html[data-theme="light"] .system-card:hover` |  | 1 |
| <a id="u-3e9fb0245c"></a>L108 | `html[data-theme="light"] .tone-farm` |  | 3 |
| <a id="u-53e538a506"></a>L109 | `html[data-theme="light"] .tone-ranch` |  | 3 |
| <a id="u-911487b00d"></a>L110 | `html[data-theme="light"] .tone-pond` |  | 3 |
| <a id="u-af5b35b39f"></a>L111 | `html[data-theme="light"] .tone-inn` |  | 3 |
| <a id="u-116d0a7972"></a>L112 | `html[data-theme="light"] .sys-index` |  | 1 |
| <a id="u-87170d866b"></a>L113 | `html[data-theme="light"] .sys-arrow` |  | 1 |
| <a id="u-794fe8ab94"></a>L114 | `html[data-theme="light"] .sys-title small` |  | 1 |
| <a id="u-6f4d26c033"></a>L115 | `html[data-theme="light"] .sys-desc` |  | 1 |
| <a id="u-7e2b8d29e3"></a>L116 | `html[data-theme="light"] .sys-meta` |  | 1 |
| <a id="u-0679b96d92"></a>L117 | `html[data-theme="light"] .sys-status` |  | 1 |
| <a id="u-ff6b32a5d6"></a>L118 | `html[data-theme="light"] .loop-band` |  | 2 |
| <a id="u-67401ed59f"></a>L119 | `html[data-theme="light"] .loop-band-title b` |  | 1 |
| <a id="u-c18bfcad46"></a>L120 | `html[data-theme="light"] .loop-step` |  | 2 |
| <a id="u-e3dfdf67d7"></a>L121 | `html[data-theme="light"] .loop-step i` |  | 1 |
| <a id="u-1b3a29b280"></a>L122 | `html[data-theme="light"] .loop-step b` |  | 1 |
| <a id="u-540c07a3a3"></a>L123 | `html[data-theme="light"] .loop-step em` |  | 1 |
| <a id="u-da95c15dc3"></a>L124 | `html[data-theme="light"] .loop-link` |  | 1 |
| <a id="u-2b76a2f366"></a>L125 | `html[data-theme="light"] .loop-band p` |  | 2 |

#### <a id="u-4a31897a1d"></a>L126–160 · farm.css

farm.css 的浅色版：田块各状态、种子卡和农事手记。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b0d7d59fe5"></a>L127 | `html[data-theme="light"] .plot` |  | 3 |
| <a id="u-88c6447d16"></a>L128 | `html[data-theme="light"] .plot::before` |  | 1 |
| <a id="u-3589583e73"></a>L129 | `html[data-theme="light"] .plot:hover` |  | 1 |
| <a id="u-af39d296f5"></a>L130 | `html[data-theme="light"] .plot-no` |  | 1 |
| <a id="u-ac0df066a8"></a>L131 | `html[data-theme="light"] .plot-badge` |  | 3 |
| <a id="u-1e448cb725"></a>L132 | `html[data-theme="light"] .plot-art::before, html[data-theme="light"] .plot-art::after` |  | 1 |
| <a id="u-dd0eafad6d"></a>L133 | `html[data-theme="light"] .plot-info h3` |  | 1 |
| <a id="u-68ec86b8d4"></a>L134 | `html[data-theme="light"] .plot-info p` |  | 1 |
| <a id="u-773e7784bc"></a>L135 | `html[data-theme="light"] .plot-meter > span` |  | 1 |
| <a id="u-c926a204f2"></a>L136 | `html[data-theme="light"] .plot-ready` |  | 3 |
| <a id="u-a90804cc67"></a>L137 | `html[data-theme="light"] .plot-ready .plot-badge` |  | 3 |
| <a id="u-b9c313a963"></a>L138 | `html[data-theme="light"] .plot-ready .plot-meter > span` |  | 1 |
| <a id="u-43683e77c2"></a>L139 | `html[data-theme="light"] .plot-issue` |  | 2 |
| <a id="u-e4fea3aafe"></a>L140 | `html[data-theme="light"] .plot-issue .plot-badge` |  | 3 |
| <a id="u-6160b6877d"></a>L141 | `html[data-theme="light"] .plot-issue .plot-meter .meter i` |  | 1 |
| <a id="u-64333d3d5a"></a>L142 | `html[data-theme="light"] .plot-issue .plot-meter > span` |  | 1 |
| <a id="u-0cd19fb85d"></a>L143 | `html[data-theme="light"] .plot-empty` |  | 2 |
| <a id="u-a78d0e2850"></a>L144 | `html[data-theme="light"] .plot-empty:hover` |  | 1 |
| <a id="u-f83019c663"></a>L145 | `html[data-theme="light"] .plot-plus` |  | 3 |
| <a id="u-f5b43bcd3f"></a>L146 | `html[data-theme="light"] .plot-empty .plot-info h3` |  | 1 |
| <a id="u-6976417405"></a>L147 | `html[data-theme="light"] .farm-board-foot` |  | 2 |
| <a id="u-a798943bb1"></a>L148 | `html[data-theme="light"] .farm-board-foot .icon` |  | 1 |
| <a id="u-d6ba47b58b"></a>L149 | `html[data-theme="light"] .seed-selected` |  | 1 |
| <a id="u-21f7426d88"></a>L150 | `html[data-theme="light"] .seed-card` |  | 2 |
| <a id="u-d4342b3f81"></a>L151 | `html[data-theme="light"] .seed-card:hover` |  | 2 |
| <a id="u-6a3181ef69"></a>L152 | `html[data-theme="light"] .seed-copy b` |  | 1 |
| <a id="u-2816e3aa27"></a>L153 | `html[data-theme="light"] .seed-copy small` |  | 1 |
| <a id="u-41a82a53a5"></a>L154 | `html[data-theme="light"] .seed-card.is-selected` |  | 3 |
| <a id="u-1687ccfdb7"></a>L155 | `html[data-theme="light"] .seed-card.is-selected .seed-copy b` |  | 1 |
| <a id="u-82383c22f0"></a>L156 | `html[data-theme="light"] .seed-card.is-locked:hover` |  | 2 |
| <a id="u-08b59f783c"></a>L157 | `html[data-theme="light"] .seeds-foot` |  | 2 |
| <a id="u-c31736d295"></a>L158 | `html[data-theme="light"] .note-list li` |  | 1 |
| <a id="u-5d3f3d154d"></a>L159 | `html[data-theme="light"] .note-list b` |  | 1 |
| <a id="u-b5dd3026a8"></a>L160 | `html[data-theme="light"] .note-list span` |  | 1 |

#### <a id="u-49d10bd7b0"></a>L161–192 · ranch.css

ranch.css 的浅色版：养殖卡片、概况数字、幼崽与鱼苗选项、鱼塘卡片。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c0eccae512"></a>L162 | `html[data-theme="light"] .pen-card` |  | 2 |
| <a id="u-0921fccfe4"></a>L163 | `html[data-theme="light"] .pen-card:hover` |  | 1 |
| <a id="u-0931f709a4"></a>L164 | `html[data-theme="light"] .pen-time` |  | 1 |
| <a id="u-47f39ee217"></a>L165 | `html[data-theme="light"] .lv-card` |  | 2 |
| <a id="u-9c533165c6"></a>L166 | `html[data-theme="light"] .lv-card.pond-card` |  | 2 |
| <a id="u-bafd42e074"></a>L167 | `html[data-theme="light"] .lv-top` |  | 1 |
| <a id="u-5eba0c1431"></a>L168 | `html[data-theme="light"] .lv-kind.land` |  | 2 |
| <a id="u-e2d2d6fc39"></a>L169 | `html[data-theme="light"] .lv-kind.fish` |  | 2 |
| <a id="u-3e07087864"></a>L170 | `html[data-theme="light"] .lv-badge.is-ready` |  | 1 |
| <a id="u-9b60d93de6"></a>L171 | `html[data-theme="light"] .lv-badge.is-hungry` |  | 1 |
| <a id="u-856611ebf9"></a>L172 | `html[data-theme="light"] .lv-title h3` |  | 1 |
| <a id="u-7284e5c455"></a>L173 | `html[data-theme="light"] .lv-title p` |  | 1 |
| <a id="u-e2ff890381"></a>L174 | `html[data-theme="light"] .lv-meter span` |  | 1 |
| <a id="u-ab05d8f652"></a>L175 | `html[data-theme="light"] .lv-sub` |  | 1 |
| <a id="u-c23bc58e6b"></a>L176 | `html[data-theme="light"] .lv-empty-copy b` |  | 1 |
| <a id="u-10ffa9561e"></a>L177 | `html[data-theme="light"] .lv-empty-copy p` |  | 1 |
| <a id="u-f7bb171fee"></a>L178 | `html[data-theme="light"] .lv-stat` |  | 1 |
| <a id="u-12c64cf2ce"></a>L179 | `html[data-theme="light"] .lv-stat b` |  | 1 |
| <a id="u-778e88408c"></a>L180 | `html[data-theme="light"] .lv-stat small` |  | 1 |
| <a id="u-469d9f9828"></a>L181 | `html[data-theme="light"] .lv-simplify-note` |  | 1 |
| <a id="u-c1435b8909"></a>L182 | `html[data-theme="light"] .lv-group-title` |  | 1 |
| <a id="u-42ae861a7c"></a>L183 | `html[data-theme="light"] .lv-opt` |  | 2 |
| <a id="u-84a83c13b6"></a>L184 | `html[data-theme="light"] .lv-opt:hover:not([disabled])` |  | 2 |
| <a id="u-a6d736ee9f"></a>L185 | `html[data-theme="light"] .lv-opt.is-selected` |  | 2 |
| <a id="u-52cf4ba5a1"></a>L186 | `html[data-theme="light"] .lv-opt-txt b` |  | 1 |
| <a id="u-92d0be1c1b"></a>L187 | `html[data-theme="light"] .lv-opt-txt small` |  | 1 |
| <a id="u-529911b250"></a>L188 | `html[data-theme="light"] .lv-opt-price` |  | 1 |
| <a id="u-f0297916df"></a>L189 | `html[data-theme="light"] .pond-card` |  | 2 |
| <a id="u-34a85a9fa9"></a>L190 | `html[data-theme="light"] .pond-card:hover` |  | 1 |
| <a id="u-e20c60193a"></a>L191 | `html[data-theme="light"] .pond-ready` |  | 2 |
| <a id="u-2b923f2adc"></a>L192 | `html[data-theme="light"] .pond-empty` |  | 2 |

#### <a id="u-fe7e9ea662"></a>L193–227 · inn.css

inn.css 的浅色版：评级、菜单、营业批次、饮品标记等面板；夜景出餐台保持深色不在此列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9f82911743"></a>L194 | `html[data-theme="light"] .live-tag` |  | 2 |
| <a id="u-68430e893a"></a>L195 | `html[data-theme="light"] .live-tag i` |  | 1 |
| <a id="u-d14a537968"></a>L196 | `html[data-theme="light"] .rating-badge` |  | 3 |
| <a id="u-ba93bb17be"></a>L197 | `html[data-theme="light"] .rating-bar` |  | 1 |
| <a id="u-0a095c9ea3"></a>L198 | `html[data-theme="light"] .rating-bar i` |  | 1 |
| <a id="u-dddac2dadf"></a>L199 | `html[data-theme="light"] .rating-line` |  | 1 |
| <a id="u-f9eb49c8d4"></a>L200 | `html[data-theme="light"] .rating-line b` |  | 1 |
| <a id="u-88bbc496ec"></a>L201 | `html[data-theme="light"] .rating-facts` |  | 2 |
| <a id="u-b2675af893"></a>L202 | `html[data-theme="light"] .rating-facts b` |  | 1 |
| <a id="u-03eed7e9ce"></a>L203 | `html[data-theme="light"] .menu-item` |  | 2 |
| <a id="u-aae0731fc4"></a>L204 | `html[data-theme="light"] .menu-copy b` |  | 1 |
| <a id="u-5f8dc96b9c"></a>L205 | `html[data-theme="light"] .menu-copy em` |  | 1 |
| <a id="u-1714387504"></a>L206 | `html[data-theme="light"] .menu-copy small` |  | 1 |
| <a id="u-a0d97b57f5"></a>L207 | `html[data-theme="light"] .menu-note` |  | 2 |
| <a id="u-7d0466f64f"></a>L208 | `html[data-theme="light"] .batch-bar` |  | 1 |
| <a id="u-d4a6a25001"></a>L209 | `html[data-theme="light"] .batch-bar i` |  | 1 |
| <a id="u-72a29327ea"></a>L210 | `html[data-theme="light"] .batch-line` |  | 1 |
| <a id="u-4b4bcb884f"></a>L211 | `html[data-theme="light"] .batch-line b` |  | 1 |
| <a id="u-2915f09ec9"></a>L212 | `html[data-theme="light"] .batch-note, html[data-theme="light"] .batch-idle p, html[data-theme="light"] .batch-done p` |  | 1 |
| <a id="u-1b2c6cda87"></a>L213 | `html[data-theme="light"] .gourmet-badge` |  | 2 |
| <a id="u-d72149b2e2"></a>L214 | `html[data-theme="light"] .dish-picker-empty` |  | 1 |
| <a id="u-4cb0e8c1ab"></a>L215 | `html[data-theme="light"] .dish-special` |  | 2 |
| <a id="u-367b1debcd"></a>L216 | `html[data-theme="light"] .menu-state` |  | 2 |
| <a id="u-083c2230a2"></a>L217 | `html[data-theme="light"] .menu-item.is-locked .menu-state` |  | 2 |
| <a id="u-80f8dd8cbe"></a>L218 | `html[data-theme="light"] .batch-note b` |  | 1 |
| <a id="u-429d89d6d1"></a>L219 | `html[data-theme="light"] .batch-note.is-warn` |  | 1 |
| <a id="u-f15b47ac53"></a>L220 | `html[data-theme="light"] .batch-note.is-warn b` |  | 1 |
| <a id="u-3f853c4c63"></a>L221 | `html[data-theme="light"] .batch-penalty` |  | 1 |
| <a id="u-6b884202ba"></a>L222 | `html[data-theme="light"] .rating-line.is-neg b` |  | 1 |
| <a id="u-c16acfce32"></a>L223 | `html[data-theme="light"] .drink-tag` |  | 3 |
| <a id="u-688414d3cd"></a>L224 | `html[data-theme="light"] .menu-item.is-drink` |  | 1 |
| <a id="u-f982e6468e"></a>L225 | `html[data-theme="light"] .picker-group.drink-group` |  | 1 |
| <a id="u-62b709d2b9"></a>L226 | `html[data-theme="light"] .btn-drink` |  | 3 |
| <a id="u-4b7a17dd0f"></a>L227 | `html[data-theme="light"] .btn-drink[disabled]` |  | 1 |

#### <a id="u-78acfe40ae"></a>L228–269 · overlays.css

overlays.css 的浅色版：仓库列表与分类、加工和游商面板、庄园手册。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b40f932367"></a>L229 | `html[data-theme="light"] .bag-summary span` |  | 2 |
| <a id="u-6567b982ec"></a>L230 | `html[data-theme="light"] .bag-summary em` |  | 1 |
| <a id="u-f8bc3870f9"></a>L231 | `html[data-theme="light"] .bag-summary b` |  | 1 |
| <a id="u-51f07254a3"></a>L232 | `html[data-theme="light"] .filter-tab` |  | 3 |
| <a id="u-c98e17f6ae"></a>L233 | `html[data-theme="light"] .filter-tab:hover` |  | 2 |
| <a id="u-d50973f04f"></a>L234 | `html[data-theme="light"] .filter-tab.is-active` |  | 3 |
| <a id="u-115ca0b0dc"></a>L235 | `html[data-theme="light"] .bag-row` |  | 2 |
| <a id="u-0c90c1395e"></a>L236 | `html[data-theme="light"] .bag-copy b` |  | 1 |
| <a id="u-ed6e185c3f"></a>L237 | `html[data-theme="light"] .bag-copy small` |  | 1 |
| <a id="u-c38aefc06c"></a>L238 | `html[data-theme="light"] .bag-count b` |  | 1 |
| <a id="u-6d2165391f"></a>L239 | `html[data-theme="light"] .bag-count small` |  | 1 |
| <a id="u-c44c3afb5c"></a>L240 | `html[data-theme="light"] .bag-note` |  | 1 |
| <a id="u-293abb74be"></a>L241 | `html[data-theme="light"] .bag-empty` |  | 1 |
| <a id="u-5f5df4abdd"></a>L242 | `html[data-theme="light"] .bag-empty .icon` |  | 1 |
| <a id="u-0aa63af8bc"></a>L243 | `html[data-theme="light"] .bag-empty b` |  | 1 |
| <a id="u-27595bcb1f"></a>L244 | `html[data-theme="light"] .bag-quality` |  | 1 |
| <a id="u-034edff30f"></a>L245 | `html[data-theme="light"] .process-panel` |  | 2 |
| <a id="u-5d99c931bd"></a>L246 | `html[data-theme="light"] .process-title` |  | 1 |
| <a id="u-5203ae6ab6"></a>L247 | `html[data-theme="light"] .process-note` |  | 1 |
| <a id="u-250b61b88d"></a>L248 | `html[data-theme="light"] .process-row` |  | 1 |
| <a id="u-3814f281f6"></a>L249 | `html[data-theme="light"] .process-row:first-of-type` |  | 1 |
| <a id="u-56ed117cdb"></a>L250 | `html[data-theme="light"] .process-copy b` |  | 1 |
| <a id="u-d18e00e7e9"></a>L251 | `html[data-theme="light"] .process-copy small` |  | 1 |
| <a id="u-3d7780dc3b"></a>L252 | `html[data-theme="light"] .process-empty` |  | 1 |
| <a id="u-9cdfa41ea6"></a>L253 | `html[data-theme="light"] .guide-intro` |  | 1 |
| <a id="u-8f1c623d5e"></a>L254 | `html[data-theme="light"] .loop-strip` |  | 2 |
| <a id="u-38b4fe5d9f"></a>L255 | `html[data-theme="light"] .loop-node` |  | 1 |
| <a id="u-2664ff5a80"></a>L256 | `html[data-theme="light"] .loop-node b` |  | 1 |
| <a id="u-1ad87c0fb7"></a>L257 | `html[data-theme="light"] .loop-strip i` |  | 1 |
| <a id="u-9cd85414b2"></a>L258 | `html[data-theme="light"] .guide-card` |  | 2 |
| <a id="u-9283d552a0"></a>L259 | `html[data-theme="light"] .guide-icon` |  | 3 |
| <a id="u-704225ea9e"></a>L260 | `html[data-theme="light"] .guide-card-title b` |  | 1 |
| <a id="u-60ab19ea25"></a>L261 | `html[data-theme="light"] .guide-card-title span` |  | 2 |
| <a id="u-2903c55adc"></a>L262 | `html[data-theme="light"] .guide-card p` |  | 1 |
| <a id="u-0d8ea1689f"></a>L263 | `html[data-theme="light"] .guide-card small` |  | 1 |
| <a id="u-76682d8dda"></a>L264 | `html[data-theme="light"] .guide-note` |  | 2 |
| <a id="u-b16e0a027e"></a>L265 | `html[data-theme="light"] .guide-note > .icon` |  | 1 |
| <a id="u-450c022850"></a>L266 | `html[data-theme="light"] .guide-note b` |  | 1 |
| <a id="u-97b2e7f4d8"></a>L267 | `html[data-theme="light"] .guide-note span` |  | 1 |
| <a id="u-9c5f1bc192"></a>L268 | `html[data-theme="light"] .merchant-panel .process-copy em` |  | 1 |
| <a id="u-588b7bd472"></a>L269 | `html[data-theme="light"] .bag-merchant-tag` |  | 1 |

#### <a id="u-1854484cb5"></a>L270–283 · friends.css

friends.css 的浅色版：农庄号与输入框、好友行、串门卡片、规矩面板、收件箱和祈福标签。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-34941c454b"></a>L271 | `html[data-theme="light"] .my-farm-id code` |  | 1 |
| <a id="u-70f507d6df"></a>L272 | `html[data-theme="light"] .friend-add-row input` |  | 1 |
| <a id="u-24f5b34f1a"></a>L273 | `html[data-theme="light"] .friend-add-row input:focus` |  | 2 |
| <a id="u-739c5d18c2"></a>L274 | `html[data-theme="light"] .friend-row` |  | 1 |
| <a id="u-fcbb96e15a"></a>L275 | `html[data-theme="light"] .friend-row:first-child` |  | 1 |
| <a id="u-0cb9142319"></a>L276 | `html[data-theme="light"] .friend-avatar` |  | 2 |
| <a id="u-b0ce7be227"></a>L277 | `html[data-theme="light"] .visit-card` |  | 1 |
| <a id="u-1abe40ae43"></a>L278 | `html[data-theme="light"] .visit-card.tone-ready` |  | 1 |
| <a id="u-55b4571b2b"></a>L279 | `html[data-theme="light"] .visit-card.tone-issue` |  | 1 |
| <a id="u-fd753b7739"></a>L280 | `html[data-theme="light"] .friends-rule-panel` |  | 1 |
| <a id="u-1a8957043f"></a>L281 | `html[data-theme="light"] .inbox-row` |  | 1 |
| <a id="u-27fbf6f7bb"></a>L282 | `html[data-theme="light"] .inbox-row:first-child` |  | 1 |
| <a id="u-ec803df59e"></a>L283 | `html[data-theme="light"] .plot-bless` |  | 1 |

#### <a id="u-b26efeba93"></a>L284–321 · process.css

process.css 的浅色版：规则条、生产中工单、排队列表、原料列表和品质标签。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2d13a56965"></a>L285 | `html[data-theme="light"] .process-rule-bar` |  | 3 |
| <a id="u-fbd9da6afb"></a>L286 | `html[data-theme="light"] .process-rule-bar span::before` |  | 1 |
| <a id="u-fe30aad835"></a>L287 | `html[data-theme="light"] .process-idle` |  | 1 |
| <a id="u-aee5011e46"></a>L288 | `html[data-theme="light"] .process-idle-ico` |  | 1 |
| <a id="u-47bd77184a"></a>L289 | `html[data-theme="light"] .process-idle b` |  | 1 |
| <a id="u-b12c5b9b5a"></a>L290 | `html[data-theme="light"] .process-idle p` |  | 1 |
| <a id="u-8f29513de5"></a>L291 | `html[data-theme="light"] .running-card` |  | 2 |
| <a id="u-96dde59b3c"></a>L292 | `html[data-theme="light"] .running-total` |  | 1 |
| <a id="u-c505e2df5e"></a>L293 | `html[data-theme="light"] .prio-badge` |  | 2 |
| <a id="u-4f497d8be6"></a>L294 | `html[data-theme="light"] .prio-badge.run` |  | 2 |
| <a id="u-287a6e9a50"></a>L295 | `html[data-theme="light"] .prio-badge.plain` |  | 2 |
| <a id="u-c7547094ed"></a>L296 | `html[data-theme="light"] .flow-node` |  | 2 |
| <a id="u-9829e30bb9"></a>L297 | `html[data-theme="light"] .flow-node b` |  | 1 |
| <a id="u-ced9402095"></a>L298 | `html[data-theme="light"] .flow-node small` |  | 1 |
| <a id="u-61efd38c9e"></a>L299 | `html[data-theme="light"] .flow-node.out` |  | 1 |
| <a id="u-ab20a2c552"></a>L300 | `html[data-theme="light"] .flow-arrow` |  | 1 |
| <a id="u-e87473f2d1"></a>L301 | `html[data-theme="light"] .process-meter` |  | 1 |
| <a id="u-e284ad8fc5"></a>L302 | `html[data-theme="light"] .process-meter i` |  | 1 |
| <a id="u-7782a6ee2e"></a>L303 | `html[data-theme="light"] .process-line` |  | 1 |
| <a id="u-8fdb6aabac"></a>L304 | `html[data-theme="light"] .process-line b` |  | 1 |
| <a id="u-acab372380"></a>L305 | `html[data-theme="light"] .process-guarantee` |  | 1 |
| <a id="u-2b31efb63d"></a>L306 | `html[data-theme="light"] .queue-head` |  | 1 |
| <a id="u-7a2b0775c6"></a>L307 | `html[data-theme="light"] .queue-head span` |  | 1 |
| <a id="u-694a3402a9"></a>L308 | `html[data-theme="light"] .queue-item` |  | 1 |
| <a id="u-c809eb1553"></a>L309 | `html[data-theme="light"] .queue-pos` |  | 2 |
| <a id="u-be1139d5cd"></a>L310 | `html[data-theme="light"] .queue-main b` |  | 1 |
| <a id="u-c14c55dd25"></a>L311 | `html[data-theme="light"] .queue-main small` |  | 1 |
| <a id="u-4507948b37"></a>L312 | `html[data-theme="light"] .queue-time` |  | 1 |
| <a id="u-44c572ed3f"></a>L313 | `html[data-theme="light"] .process-rec-note` |  | 1 |
| <a id="u-601aff31c3"></a>L314 | `html[data-theme="light"] .rec-row` |  | 1 |
| <a id="u-be441ceb17"></a>L315 | `html[data-theme="light"] .rec-row:first-child` |  | 1 |
| <a id="u-af24fb3e89"></a>L316 | `html[data-theme="light"] .rec-copy b` |  | 1 |
| <a id="u-0eb9526adc"></a>L317 | `html[data-theme="light"] .rec-copy b em` |  | 1 |
| <a id="u-918df5eeec"></a>L318 | `html[data-theme="light"] .rec-copy small` |  | 1 |
| <a id="u-3aeed0a7db"></a>L319 | `html[data-theme="light"] .tag-pill.p` |  | 3 |
| <a id="u-d42c0f19c1"></a>L320 | `html[data-theme="light"] .tag-pill.f` |  | 3 |
| <a id="u-43f30e8f3f"></a>L321 | `html[data-theme="light"] .tag-pill.n` |  | 2 |

#### <a id="u-4d36790d64"></a>L322–325 · responsive.css

responsive.css 的浅色版：只有 960px 以下底部导航栏的底色和边线。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-271a3c4d3e"></a>L323–325 | `@media (max-width: 960px)` |  | 1 条子规则 |
| <a id="u-0d88bd6769"></a>L324 | `html[data-theme="light"] .rail` | `@media (max-width: 960px)` | 3 |

#### <a id="u-406e5cb7ed"></a>L326 · farm-compact.css

farm-compact.css 没有要换的颜色，这一节是空的。

#### <a id="u-b2099fe7c4"></a>L327–344 · ui-refresh.css

ui-refresh.css 的浅色版：细滚动条、庄务与菜单清单框、底部渐隐、滑动提示和加工台入口卡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d030337deb"></a>L328 | `html[data-theme="light"] .task-list, html[data-theme="light"] .menu-grid, html[data-theme="light"] .picker-group, html[data-theme="light"] .queue-list, html[data-theme="light"] .rec-list, html[data-theme="light"] .bag-list` |  | 1 |
| <a id="u-789c043fa6"></a>L329 | `html[data-theme="light"] .task-list::-webkit-scrollbar-track, html[data-theme="light"] .menu-grid::-webkit-scrollbar-track, html[data-theme="light"] .picker-group::-webkit-scrollbar-track, html[data-theme="light"] .queue-list::-webkit-scrollbar-track, html[data-theme="light"] .rec-list::-webkit-scrollbar-track, html[data-theme="light"] .bag-list::-webkit-scrollbar-track` |  | 1 |
| <a id="u-b925c477f6"></a>L330 | `html[data-theme="light"] .task-list::-webkit-scrollbar-thumb, html[data-theme="light"] .menu-grid::-webkit-scrollbar-thumb, html[data-theme="light"] .picker-group::-webkit-scrollbar-thumb, html[data-theme="light"] .queue-list::-webkit-scrollbar-thumb, html[data-theme="light"] .rec-list::-webkit-scrollbar-thumb, html[data-theme="light"] .bag-list::-webkit-scrollbar-thumb` |  | 1 |
| <a id="u-77d17eea36"></a>L331 | `html[data-theme="light"] .task-list::-webkit-scrollbar-thumb:hover, html[data-theme="light"] .menu-grid::-webkit-scrollbar-thumb:hover` |  | 1 |
| <a id="u-5265ce9705"></a>L332 | `html[data-theme="light"] .task-list-wrap` |  | 2 |
| <a id="u-d8dc867116"></a>L333 | `html[data-theme="light"] .task-list-wrap::after, html[data-theme="light"] .menu-list-wrap::after` |  | 1 |
| <a id="u-fc5fe8220c"></a>L334 | `html[data-theme="light"] .task-panel .task-item` |  | 1 |
| <a id="u-659892e167"></a>L335 | `html[data-theme="light"] .menu-list-wrap` |  | 2 |
| <a id="u-db25cffbe2"></a>L336 | `html[data-theme="light"] .menu-panel .menu-item` |  | 1 |
| <a id="u-3a2a2bd469"></a>L337 | `html[data-theme="light"] .menu-panel .menu-item.is-drink` |  | 1 |
| <a id="u-12538ca694"></a>L338 | `html[data-theme="light"] .menu-panel .menu-copy b` |  | 1 |
| <a id="u-fed8b3a87f"></a>L339 | `html[data-theme="light"] .menu-panel .menu-copy em` |  | 1 |
| <a id="u-f71461cbcb"></a>L340 | `html[data-theme="light"] .menu-panel .menu-copy small` |  | 1 |
| <a id="u-5a8d5fbf81"></a>L341 | `html[data-theme="light"] .menu-panel .menu-note` |  | 2 |
| <a id="u-9edc6a290d"></a>L342 | `html[data-theme="light"] .scroll-mini` |  | 3 |
| <a id="u-0109db356a"></a>L343 | `html[data-theme="light"] .system-card.tone-process` |  | 1 |
| <a id="u-56d5d203e4"></a>L344 | `html[data-theme="light"] .system-card.tone-process .sys-icon` |  | 1 |

#### <a id="u-fc4bca1849"></a>L345–346 · 夜景里的字仍用深色主题的颜色

浅色主题下，在农庄图和客栈出餐台里把颜色变量设回深色值，让夜景上的字看得清。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9774e33559"></a>L346 | `html[data-theme="light"] .map-card, html[data-theme="light"] .inn-stage` |  | 20 |

### `public/_v024/minigames/pass/farm/css/overlays.css` <a id="f-0c27bd146c"></a>

> 仓库抽屉、游商面板和庄园手册的样式。

- 类型 css · 138 行 · 6,209 字节 · blob `dff1e797a3` · 解析：postcss · 索引单元 63
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-35197fbf18"></a>L1–56 · (文件开头)

仓库抽屉里的汇总数字、分类标签、货品行和空状态。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6f4bf713e4"></a>L1–5 | `.bag-summary` |  | 3 |
| <a id="u-645b4885d8"></a>L6–15 | `.bag-summary span` |  | 8 |
| <a id="u-205dde51db"></a>L16 | `.bag-summary em` |  | 4 |
| <a id="u-3aad612f48"></a>L17 | `.bag-summary b` |  | 3 |
| <a id="u-16d7d89230"></a>L18 | `.filter-tabs` |  | 7 |
| <a id="u-891b35eab5"></a>L19 | `.filter-tabs::-webkit-scrollbar` |  | 1 |
| <a id="u-86fe4c0152"></a>L20 | `.filter-tabs .filter-tab` |  | 2 |
| <a id="u-a7ede3daba"></a>L21–30 | `.filter-tab` |  | 8 |
| <a id="u-5530cb9aa7"></a>L31 | `.filter-tab:hover` |  | 2 |
| <a id="u-ff31a0dd11"></a>L32 | `.filter-tab.is-active` |  | 3 |
| <a id="u-dc545c19a6"></a>L33 | `.bag-list` |  | 3 |
| <a id="u-10a945fd36"></a>L34–43 | `.bag-row` |  | 8 |
| <a id="u-a5dee9e1ea"></a>L44 | `.bag-token` |  | 4 |
| <a id="u-f02fc7c752"></a>L45 | `.bag-copy` |  | 5 |
| <a id="u-6488b96185"></a>L46 | `.bag-copy b` |  | 3 |
| <a id="u-345c62fdf3"></a>L47 | `.bag-copy small` |  | 2 |
| <a id="u-457835f781"></a>L48 | `.bag-count` |  | 6 |
| <a id="u-6de9a0d128"></a>L49 | `.bag-count b` |  | 4 |
| <a id="u-7503ad35e7"></a>L50 | `.bag-count small` |  | 2 |
| <a id="u-305d15d263"></a>L51 | `.bag-row .btn` |  | 4 |
| <a id="u-29dd38cfe2"></a>L52 | `.bag-note` |  | 4 |
| <a id="u-e6c044751a"></a>L53 | `.bag-empty` |  | 7 |
| <a id="u-cc71497cbf"></a>L54 | `.bag-empty .icon` |  | 3 |
| <a id="u-9013e83632"></a>L55 | `.bag-empty b` |  | 3 |
| <a id="u-aff5ab506a"></a>L56 | `.bag-empty span` |  | 1 |

#### <a id="u-61c2096c2c"></a>L58–133 · v41：品质标签 / 加工面板

货品品质小字、仓库里的加工与游商面板行，以及庄园手册的流程条、说明卡和注意事项。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6bad6d359e"></a>L59 | `.bag-quality` |  | 4 |
| <a id="u-fabe043942"></a>L60–66 | `.process-panel` |  | 5 |
| <a id="u-d7b53e762f"></a>L67 | `.process-title` |  | 5 |
| <a id="u-59fec891a4"></a>L68 | `.process-note` |  | 4 |
| <a id="u-d929457a30"></a>L69 | `.process-row` |  | 5 |
| <a id="u-a46347934d"></a>L70 | `.process-row:first-of-type` |  | 1 |
| <a id="u-861e217eff"></a>L71 | `.process-copy` |  | 5 |
| <a id="u-ba2a4656c5"></a>L72 | `.process-copy b` |  | 3 |
| <a id="u-17c5922751"></a>L73 | `.process-copy small` |  | 2 |
| <a id="u-139817627e"></a>L74 | `.process-row .btn` |  | 4 |
| <a id="u-8e2d3975be"></a>L75 | `.process-empty` |  | 4 |
| <a id="u-458b53faa5"></a>L77 | `.guide-intro` |  | 4 |
| <a id="u-d999947988"></a>L78–88 | `.loop-strip` |  | 9 |
| <a id="u-2068e0e9f2"></a>L89 | `.loop-node` |  | 6 |
| <a id="u-6071015a47"></a>L90 | `.loop-node b` |  | 4 |
| <a id="u-6ef1a634b0"></a>L91 | `.loop-strip i` |  | 2 |
| <a id="u-e24fe30a87"></a>L92 | `.loop-strip i .icon` |  | 2 |
| <a id="u-7cad269e84"></a>L93 | `.guide-grid` |  | 3 |
| <a id="u-6224bc43dd"></a>L94–101 | `.guide-card` |  | 6 |
| <a id="u-f610b0eab4"></a>L102–112 | `.guide-icon` |  | 9 |
| <a id="u-654c2ac64c"></a>L113 | `.guide-icon .icon` |  | 2 |
| <a id="u-9876399eb7"></a>L114 | `.guide-card-title` |  | 3 |
| <a id="u-3801bd5ef1"></a>L115 | `.guide-card-title b` |  | 3 |
| <a id="u-e2d071908f"></a>L116 | `.guide-card-title span` |  | 8 |
| <a id="u-8f3a8e8092"></a>L117 | `.guide-card p` |  | 4 |
| <a id="u-7ede5204e1"></a>L118 | `.guide-card small` |  | 4 |
| <a id="u-850b1d6523"></a>L119–128 | `.guide-note` |  | 8 |
| <a id="u-5be78ee798"></a>L129 | `.guide-note > .icon` |  | 5 |
| <a id="u-558673e069"></a>L130 | `.guide-note div` |  | 3 |
| <a id="u-0061b26cb3"></a>L131 | `.guide-note b` |  | 3 |
| <a id="u-8a7607aaac"></a>L132 | `.guide-note span` |  | 3 |
| <a id="u-13ecb231c6"></a>L133 | `.guide-actions` |  | 5 |

#### <a id="u-55c8b04816"></a>L135–138 · 游商面板（沿用 process-panel 家族样式）

游商面板的价格数字和按钮大小，以及农作物行「游商高价收」标签。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a7d3621d42"></a>L136 | `.merchant-panel .process-copy em` |  | 3 |
| <a id="u-4a9c745da8"></a>L137 | `.merchant-panel .process-row .btn` |  | 2 |
| <a id="u-b35b3223a3"></a>L138 | `.bag-merchant-tag` |  | 4 |

### `public/_v024/minigames/pass/farm/css/overview.css` <a id="f-69fe19e06c"></a>

> 总览页样式：农庄图、天时卡、今日庄务、系统入口卡和循环条。

- 类型 css · 327 行 · 11,495 字节 · blob `804316e3aa` · 解析：postcss · 索引单元 105
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-3dc0dd0883"></a>L1–10 · (文件开头)

总览页标题头间距和上半部左右两栏的布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-043cb3b228"></a>L1 | `.view-overview .view-head` |  | 1 |
| <a id="u-8dade1b9af"></a>L3–8 | `.hero-grid` |  | 4 |
| <a id="u-a05c06cfff"></a>L9 | `.hero-left` |  | 4 |
| <a id="u-6cc4b6ba9e"></a>L10 | `.hero-left .map-card` |  | 1 |

#### <a id="u-7da5ca5a95"></a>L12–117 · v41：天时与经营加成速览（填平 6 任务撑高后的左栏高度） · 第1部分

天时与加成卡、四时农庄图、图上标题和三个地点标记。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5caef1004d"></a>L13 | `.climate-card` |  | 7 |
| <a id="u-0e67dbdd50"></a>L14 | `.climate-head` |  | 4 |
| <a id="u-9943b76075"></a>L15 | `.climate-head .panel-kicker` |  | 1 |
| <a id="u-2b21bc0766"></a>L16 | `.climate-tags` |  | 2 |
| <a id="u-281fb672a1"></a>L17 | `.climate-pill` |  | 6 |
| <a id="u-6d4246beda"></a>L18 | `.climate-pill.is-weather` |  | 2 |
| <a id="u-e0419fb5da"></a>L19 | `.climate-desc` |  | 4 |
| <a id="u-f2d47d1dc3"></a>L20 | `.climate-grid` |  | 3 |
| <a id="u-384fb5e305"></a>L21 | `.climate-grid span` |  | 7 |
| <a id="u-63f1a494d7"></a>L22 | `.climate-grid em` |  | 4 |
| <a id="u-b71d9dcbb7"></a>L23 | `.climate-grid b` |  | 4 |
| <a id="u-a6c6649cf7"></a>L25–32 | `.map-card` |  | 6 |
| <a id="u-4d3287344f"></a>L33–39 | `.hero-map` |  | 5 |
| <a id="u-026ca77328"></a>L40–47 | `.map-shade` |  | 4 |
| <a id="u-7f5f899314"></a>L48–54 | `.map-head` |  | 5 |
| <a id="u-8733c4e8cb"></a>L55–62 | `.map-kicker` |  | 6 |
| <a id="u-db6ff09ff6"></a>L63–68 | `.map-head h2` |  | 4 |
| <a id="u-d9de038b2c"></a>L69–75 | `.map-head p` |  | 5 |
| <a id="u-db6fe55360"></a>L77–92 | `.map-pin` |  | 14 |
| <a id="u-d620c8d9c2"></a>L93–97 | `.map-pin:hover` |  | 3 |
| <a id="u-55c2f010dc"></a>L98–108 | `.pin-dot` |  | 9 |
| <a id="u-873a0a4fab"></a>L109 | `.pin-dot .icon` |  | 2 |
| <a id="u-8302cc55ff"></a>L110 | `.pin-copy` |  | 3 |
| <a id="u-0016b53b46"></a>L111 | `.pin-copy b` |  | 4 |
| <a id="u-7caf9d5c45"></a>L112 | `.pin-copy em` |  | 3 |
| <a id="u-5c33536086"></a>L113 | `.pin-farm` |  | 2 |
| <a id="u-594876c570"></a>L114 | `.pin-ranch` |  | 2 |
| <a id="u-16df87b69a"></a>L115 | `.pin-inn` |  | 2 |
| <a id="u-f253f5b5ce"></a>L117 | `.map-caption` |  | 1 |

#### <a id="u-e6678a6c07"></a>L119–189 · v41：天时与经营加成速览（填平 6 任务撑高后的左栏高度） · 第2部分

今日庄务面板：标题与天气、任务行、完成勾、计数和底部总奖励。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-10644f8ae9"></a>L119–124 | `.task-panel` |  | 4 |
| <a id="u-8c0ec33281"></a>L125 | `.task-head` |  | 4 |
| <a id="u-01f88eeee2"></a>L126 | `.task-panel .panel-title` |  | 1 |
| <a id="u-d1fbeff6f2"></a>L127–138 | `.task-weather` |  | 10 |
| <a id="u-9053660c8c"></a>L139 | `.task-weather .icon` |  | 3 |
| <a id="u-494ea1cf22"></a>L140–146 | `.task-motto` |  | 5 |
| <a id="u-c6c222b374"></a>L147 | `.task-list` |  | 7 |
| <a id="u-20e6da61c5"></a>L148–157 | `.task-item` |  | 8 |
| <a id="u-56ec5d45f8"></a>L158–167 | `.task-mark` |  | 8 |
| <a id="u-d317276073"></a>L168 | `.task-mark .icon` |  | 2 |
| <a id="u-18ec5efe30"></a>L169 | `.task-item.is-done .task-mark` |  | 2 |
| <a id="u-88abb344eb"></a>L170 | `.task-item.is-done .task-copy b` |  | 1 |
| <a id="u-4cf15fa694"></a>L171 | `.task-copy` |  | 5 |
| <a id="u-b98efba751"></a>L172 | `.task-copy b` |  | 4 |
| <a id="u-a4b510b973"></a>L173 | `.task-copy small` |  | 2 |
| <a id="u-11b71c42c9"></a>L174 | `.task-count` |  | 4 |
| <a id="u-c0ac240f15"></a>L175 | `.task-count b` |  | 3 |
| <a id="u-22de75f4c2"></a>L176 | `.task-count em` |  | 2 |
| <a id="u-8a7cff647f"></a>L177–185 | `.task-reward` |  | 7 |
| <a id="u-c65df7b344"></a>L186 | `.task-reward div` |  | 3 |
| <a id="u-496e3bb477"></a>L187 | `.task-reward span` |  | 3 |
| <a id="u-7dbd677686"></a>L188 | `.task-reward b` |  | 3 |
| <a id="u-6c8fd6bfd9"></a>L189 | `.task-reward .btn` |  | 1 |

#### <a id="u-9644091519"></a>L191–287 · v41：任务难度徽章 / 单项领赏 · 第1部分

任务难度徽章、单项奖励与已领标记、面板脚注，以及系统入口卡的外形、配色、水印和图标。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0f5a291ccf"></a>L192 | `.task-copy b` |  | 3 |
| <a id="u-b1b832826d"></a>L193 | `.task-diff` |  | 8 |
| <a id="u-8d5e1c48e2"></a>L194 | `.task-diff-1 .task-diff` |  | 2 |
| <a id="u-16e208bcb2"></a>L195 | `.task-diff-2 .task-diff` |  | 2 |
| <a id="u-9b9c218742"></a>L196 | `.task-diff-3 .task-diff` |  | 2 |
| <a id="u-27f9ec5d45"></a>L197 | `.task-claim` |  | 4 |
| <a id="u-bcb8eb0f04"></a>L198 | `.task-reward-tag` |  | 4 |
| <a id="u-6cbc1fe02a"></a>L199 | `.task-claimed` |  | 3 |
| <a id="u-625b959c8a"></a>L200 | `.task-note` |  | 4 |
| <a id="u-2811b91b79"></a>L202–207 | `.system-grid` |  | 4 |
| <a id="u-52e59708c3"></a>L208–225 | `.system-card` |  | 14 |
| <a id="u-371ff41595"></a>L226–235 | `.system-card::after` |  | 8 |
| <a id="u-27e958449e"></a>L236–240 | `.system-card:hover` |  | 3 |
| <a id="u-460d80f176"></a>L241 | `.tone-farm` |  | 3 |
| <a id="u-2314894430"></a>L242 | `.tone-ranch` |  | 3 |
| <a id="u-e95082be51"></a>L243 | `.tone-pond` |  | 3 |
| <a id="u-55de3c03cc"></a>L244 | `.tone-inn` |  | 3 |
| <a id="u-8ed4190a1d"></a>L245–254 | `.sys-watermark` |  | 8 |
| <a id="u-4ce0e010a3"></a>L255 | `.system-card:hover .sys-watermark` |  | 2 |
| <a id="u-74a6c065b1"></a>L256 | `.sys-top` |  | 4 |
| <a id="u-2cb4e63c93"></a>L257–266 | `.sys-icon` |  | 8 |
| <a id="u-0de3fb3b33"></a>L267 | `.sys-icon .icon` |  | 2 |
| <a id="u-b6fc7972df"></a>L268 | `.sys-index` |  | 4 |
| <a id="u-8d4661bffa"></a>L269 | `.sys-arrow` |  | 2 |
| <a id="u-609e2a512d"></a>L270 | `.sys-arrow .icon` |  | 2 |
| <a id="u-bf7f858980"></a>L271 | `.sys-title` |  | 3 |
| <a id="u-fef6215c52"></a>L272 | `.sys-title b` |  | 3 |
| <a id="u-831de382b7"></a>L273 | `.sys-title small` |  | 3 |
| <a id="u-7daa2d3bf7"></a>L274 | `.sys-desc` |  | 4 |
| <a id="u-5cd8dc8f81"></a>L275 | `.sys-meta` |  | 3 |
| <a id="u-ceb9d7e5ec"></a>L276–286 | `.sys-status` |  | 9 |
| <a id="u-61832c47a6"></a>L287 | `.sys-status i` |  | 6 |

#### <a id="u-5439015ade"></a>L289–327 · v41：任务难度徽章 / 单项领赏 · 第2部分

总览页底部「一桌饭的四时旅程」循环条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c17e9688e6"></a>L289–301 | `.loop-band` |  | 9 |
| <a id="u-da94ceb465"></a>L302 | `.loop-band-title` |  | 3 |
| <a id="u-905d02a521"></a>L303 | `.loop-band-title .panel-kicker` |  | 1 |
| <a id="u-f2468b381f"></a>L304 | `.loop-band-title b` |  | 3 |
| <a id="u-41c7d2e313"></a>L305 | `.loop-flow` |  | 5 |
| <a id="u-5a4d60d4a6"></a>L306–315 | `.loop-step` |  | 8 |
| <a id="u-3571a68219"></a>L316 | `.loop-step i` |  | 4 |
| <a id="u-15114d42da"></a>L317 | `.loop-step b` |  | 3 |
| <a id="u-26ad885c9a"></a>L318 | `.loop-step em` |  | 3 |
| <a id="u-1165c59e01"></a>L319 | `.loop-link` |  | 2 |
| <a id="u-d5d4d23f26"></a>L320 | `.loop-link .icon` |  | 2 |
| <a id="u-7d5048224e"></a>L321–327 | `.loop-band p` |  | 5 |

### `public/_v024/minigames/pass/farm/css/process.css` <a id="f-907c28e674"></a>

> 加工台页样式：生产中工单、排队列表、原料列表和品质标签。

- 类型 css · 74 行 · 5,084 字节 · blob `edf3c0638f` · 解析：postcss · 索引单元 53
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-2821bb9b43"></a>L1–74 · 加工台独立页面样式：黑金墨绿主题，信息层级清晰

加工台页的两栏布局、规则条、空闲提示、生产中工单与进度、排队列表、原料行、品质标签，960px 以下改单栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a77b1a201a"></a>L2 | `.process-layout` |  | 4 |
| <a id="u-39e661e4a1"></a>L4–9 | `.process-rule-bar` |  | 10 |
| <a id="u-1a67ef29fe"></a>L10 | `.process-rule-bar span::before` |  | 2 |
| <a id="u-7fe8ba2ad4"></a>L12 | `.process-idle` |  | 3 |
| <a id="u-be709c4525"></a>L13 | `.process-idle-ico` |  | 3 |
| <a id="u-a73b67d1a7"></a>L14 | `.process-idle b` |  | 4 |
| <a id="u-768206f849"></a>L15 | `.process-idle p` |  | 3 |
| <a id="u-3a765ab583"></a>L17–20 | `.running-card` |  | 4 |
| <a id="u-262208d184"></a>L21 | `.running-head` |  | 4 |
| <a id="u-cfb0e06480"></a>L22 | `.running-total` |  | 2 |
| <a id="u-c389260089"></a>L24–27 | `.prio-badge` |  | 9 |
| <a id="u-fb3d58cfbf"></a>L28 | `.prio-badge.run` |  | 2 |
| <a id="u-86fe6a6eba"></a>L29 | `.prio-badge.plain` |  | 2 |
| <a id="u-0ebac48f95"></a>L31 | `.running-flow` |  | 5 |
| <a id="u-8ed51ca352"></a>L32 | `.flow-node` |  | 9 |
| <a id="u-eadf97cf86"></a>L33 | `.flow-node b` |  | 2 |
| <a id="u-9948d60cd6"></a>L34 | `.flow-node small` |  | 2 |
| <a id="u-e6edc51619"></a>L35 | `.flow-node.out` |  | 1 |
| <a id="u-875c8f606c"></a>L36 | `.flow-token` |  | 2 |
| <a id="u-2d2d72c8a6"></a>L37 | `.flow-arrow` |  | 2 |
| <a id="u-30b79e9534"></a>L39 | `.process-meter` |  | 4 |
| <a id="u-db702da2b7"></a>L40 | `.process-meter i` |  | 5 |
| <a id="u-5e9777a210"></a>L41 | `.process-line` |  | 8 |
| <a id="u-0942db0b30"></a>L42 | `.process-line b` |  | 2 |
| <a id="u-c85348920e"></a>L43 | `.process-guarantee` |  | 3 |
| <a id="u-8b1995f92f"></a>L45 | `.queue-head` |  | 8 |
| <a id="u-465065351d"></a>L46 | `.queue-head span` |  | 2 |
| <a id="u-9d7ee9b94e"></a>L47 | `.queue-list` |  | 3 |
| <a id="u-b15dea13be"></a>L48 | `.queue-item` |  | 5 |
| <a id="u-4bf1340a35"></a>L49 | `.queue-pos` |  | 10 |
| <a id="u-02a21be95f"></a>L50 | `.queue-main` |  | 2 |
| <a id="u-f4fde4aceb"></a>L51 | `.queue-main b` |  | 3 |
| <a id="u-45a9fbe1d1"></a>L52 | `.queue-main small` |  | 2 |
| <a id="u-60adb1b095"></a>L53 | `.queue-time` |  | 4 |
| <a id="u-77493606a8"></a>L55 | `.process-rec-note` |  | 5 |
| <a id="u-ac16b5c1f1"></a>L56 | `.rec-list` |  | 3 |
| <a id="u-72329e9e5c"></a>L57 | `.rec-row` |  | 2 |
| <a id="u-6c00df3863"></a>L58 | `.rec-row:first-child` |  | 1 |
| <a id="u-9d3e91e850"></a>L59 | `.rec-top` |  | 3 |
| <a id="u-b54128d09a"></a>L60 | `.rec-copy` |  | 2 |
| <a id="u-14b16f2220"></a>L61 | `.rec-copy b` |  | 3 |
| <a id="u-94cc3505fb"></a>L62 | `.rec-copy b em` |  | 4 |
| <a id="u-c331933ef3"></a>L63 | `.rec-copy small` |  | 2 |
| <a id="u-e257027518"></a>L64 | `.rec-tags` |  | 4 |
| <a id="u-30879c6b3a"></a>L65 | `.tag-pill` |  | 5 |
| <a id="u-b8602faadd"></a>L66 | `.tag-pill.p` |  | 3 |
| <a id="u-9c019316c5"></a>L67 | `.tag-pill.f` |  | 3 |
| <a id="u-4a95b71873"></a>L68 | `.tag-pill.n` |  | 2 |
| <a id="u-e98454cfe1"></a>L69 | `.rec-btns` |  | 5 |
| <a id="u-506d517fd6"></a>L70 | `.rec-btns .btn` |  | 2 |
| <a id="u-bd827300a6"></a>L72–74 | `@media (max-width: 960px)` |  | 1 条子规则 |
| <a id="u-9d18450c56"></a>L73 | `.process-layout` | `@media (max-width: 960px)` | 1 |

### `public/_v024/minigames/pass/farm/css/ranch.css` <a id="f-61f80bc776"></a>

> 养殖页样式：合并后的畜栏和鱼塘卡片、概况、入栏投苗与扩建。

- 类型 css · 85 行 · 5,383 字节 · blob `38ce258630` · 解析：postcss · 索引单元 60
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-6d39e7a550"></a>L1–16 · (文件开头)

畜栏卡片的底色光晕、悬停和倒计时文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cf219ad8fd"></a>L1–14 | `.pen-card` |  | 10 |
| <a id="u-a52b358cd1"></a>L15 | `.pen-card:hover` |  | 2 |
| <a id="u-344a783114"></a>L16 | `.pen-time` |  | 3 |

#### <a id="u-69edde7cff"></a>L18–53 · 合并养殖页：统一槽位网格与简洁卡片

养殖页的两栏布局、槽位网格、卡片各部分、概况数字、入栏投苗分组和扩建按钮；1280px 以下网格两列，960px 以下改单栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f5e88e6622"></a>L19 | `.lv-layout` |  | 4 |
| <a id="u-249a080380"></a>L20 | `.lv-grid` |  | 4 |
| <a id="u-50c022fe35"></a>L21 | `.lv-card` |  | 8 |
| <a id="u-dd1dc2510c"></a>L22 | `.lv-card.pond-card` |  | 2 |
| <a id="u-904df34c56"></a>L23 | `.lv-card.lv-empty` |  | 2 |
| <a id="u-b61523617f"></a>L24 | `.lv-top` |  | 5 |
| <a id="u-8607ede64b"></a>L25 | `.lv-kind` |  | 4 |
| <a id="u-283d772260"></a>L26 | `.lv-kind.land` |  | 2 |
| <a id="u-0d1beac29d"></a>L27 | `.lv-kind.fish` |  | 2 |
| <a id="u-a82a3e25a5"></a>L28 | `.lv-badge.is-ready` |  | 2 |
| <a id="u-a4f5a69953"></a>L29 | `.lv-badge.is-hungry` |  | 2 |
| <a id="u-9a3875121a"></a>L30 | `.lv-hero` |  | 3 |
| <a id="u-ba81e350e9"></a>L31 | `.lv-art` |  | 3 |
| <a id="u-796ef6208a"></a>L32 | `.lv-title h3` |  | 3 |
| <a id="u-476ce07f6e"></a>L33 | `.lv-title p` |  | 3 |
| <a id="u-d8a3991085"></a>L34 | `.lv-meter` |  | 3 |
| <a id="u-80d9c9bd7a"></a>L35 | `.lv-meter .meter` |  | 1 |
| <a id="u-5ddd8400a0"></a>L36 | `.lv-meter span` |  | 5 |
| <a id="u-dd4316bafb"></a>L37 | `.lv-sub` |  | 2 |
| <a id="u-6ccdcd2526"></a>L38 | `.lv-actions` |  | 3 |
| <a id="u-a93ddabd08"></a>L39 | `.lv-actions .btn:first-child` |  | 1 |
| <a id="u-5dbaffdbce"></a>L40 | `.lv-empty-copy b` |  | 2 |
| <a id="u-11a728404e"></a>L41 | `.lv-empty-copy p` |  | 3 |
| <a id="u-c1e2f7428a"></a>L42 | `.lv-stats` |  | 4 |
| <a id="u-67ce5d3774"></a>L43 | `.lv-stat` |  | 4 |
| <a id="u-c2e1d18362"></a>L44 | `.lv-stat b` |  | 3 |
| <a id="u-ec49f94d61"></a>L45 | `.lv-stat small` |  | 2 |
| <a id="u-65ed293a38"></a>L46 | `.lv-mt` |  | 1 |
| <a id="u-79a98b53c2"></a>L47 | `.lv-simplify-note` |  | 5 |
| <a id="u-45cc6b4294"></a>L48 | `.lv-buy-group` |  | 1 |
| <a id="u-4f98282641"></a>L49 | `.lv-group-title` |  | 4 |
| <a id="u-fe4e734715"></a>L50 | `.lv-expand-row` |  | 3 |
| <a id="u-c5be67aeb8"></a>L51 | `.lv-expand-row .btn` |  | 1 |
| <a id="u-d49880e3a3"></a>L52 | `@media (max-width: 1280px)` |  | 1 条子规则 |
| <a id="u-b16a946b0d"></a>L52 | `.lv-grid` | `@media (max-width: 1280px)` | 1 |
| <a id="u-57d22f73c3"></a>L53 | `@media (max-width: 960px)` |  | 1 条子规则 |
| <a id="u-91d2d727dc"></a>L53 | `.lv-layout` | `@media (max-width: 960px)` | 1 |

#### <a id="u-d45017524d"></a>L55–67 · 合并养殖页精修：卡片高度自然紧凑，不被旧牧场/鱼塘 min-height 撑高

让养殖卡片高度随内容、去掉最小高度，并定义幼崽和鱼苗的选项按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b93181ace5"></a>L56 | `.lv-grid` |  | 1 |
| <a id="u-afe00cdf71"></a>L57 | `.lv-grid .lv-card, .lv-grid .pen-card, .lv-grid .pond-card, .lv-card.lv-empty` |  | 5 |
| <a id="u-68f0f32e9d"></a>L58 | `.lv-card .lv-actions` |  | 1 |
| <a id="u-ae67a96df0"></a>L59 | `.lv-opt` |  | 11 |
| <a id="u-7ba058971c"></a>L60 | `.lv-opt:hover:not([disabled])` |  | 2 |
| <a id="u-09d0278078"></a>L61 | `.lv-opt.is-selected` |  | 2 |
| <a id="u-52a4cfa7c2"></a>L62 | `.lv-opt[disabled]` |  | 2 |
| <a id="u-d2a49f3f3a"></a>L63 | `.lv-opt-ico` |  | 3 |
| <a id="u-be6d7feb6f"></a>L64 | `.lv-opt-txt` |  | 5 |
| <a id="u-4fb5d3bc5a"></a>L65 | `.lv-opt-txt b` |  | 3 |
| <a id="u-e42f1de3be"></a>L66 | `.lv-opt-txt small` |  | 3 |
| <a id="u-4bcb02b1ce"></a>L67 | `.lv-opt-price` |  | 4 |

#### <a id="u-6016f75782"></a>L69–85 · 鱼塘卡片

鱼塘卡片的水色底、悬停、可起网和空塘的边框。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-10e15fb65c"></a>L70–81 | `.pond-card` |  | 8 |
| <a id="u-f5190abfe9"></a>L82 | `.pond-card:hover` |  | 2 |
| <a id="u-4e8fd31cf7"></a>L84 | `.pond-ready` |  | 2 |
| <a id="u-57186d0a7a"></a>L85 | `.pond-empty` |  | 3 |

### `public/_v024/minigames/pass/farm/css/responsive.css` <a id="f-ea88775ab2"></a>

> 各页在 1260 到 420px 各档宽度下的布局，手机上导航移到底部。

- 类型 css · 229 行 · 10,243 字节 · blob `2beeaacb06` · 解析：postcss · 索引单元 184
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-2eaac47b46"></a>L1–52 · (文件开头) · 第1部分

1260、1100px 两档收窄顶栏和总览；960px 以下导航改到底部，各页改单栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2daaabf8c1"></a>L1–4 | `@media (max-width: 1260px)` |  | 2 条子规则 |
| <a id="u-deb467eccd"></a>L2 | `.brand` | `@media (max-width: 1260px)` | 1 |
| <a id="u-47750c0ecd"></a>L3 | `.topbar-center` | `@media (max-width: 1260px)` | 1 |
| <a id="u-4e6f2889f0"></a>L6–10 | `@media (max-width: 1100px)` |  | 3 条子规则 |
| <a id="u-825e58aef9"></a>L7 | `.topbar-center` | `@media (max-width: 1100px)` | 1 |
| <a id="u-6a3b0733f9"></a>L8 | `.hero-grid` | `@media (max-width: 1100px)` | 1 |
| <a id="u-1706c0e6e9"></a>L9 | `.system-card` | `@media (max-width: 1100px)` | 1 |
| <a id="u-26097fb7ef"></a>L12–52 | `@media (max-width: 960px)` |  | 20 条子规则 |
| <a id="u-6b70bb00b3"></a>L13 | `:root` | `@media (max-width: 960px)` | 2 |
| <a id="u-bcb96406ed"></a>L14 | `.topbar` | `@media (max-width: 960px)` | 2 |
| <a id="u-edeca0965c"></a>L15 | `.brand` | `@media (max-width: 960px)` | 1 |
| <a id="u-9703e7471a"></a>L16–30 | `.rail` | `@media (max-width: 960px)` | 13 |
| <a id="u-4563014c1f"></a>L31 | `.rail-nav` | `@media (max-width: 960px)` | 4 |
| <a id="u-17368b9c1c"></a>L32 | `.rail-item` | `@media (max-width: 960px)` | 6 |
| <a id="u-894301803b"></a>L33 | `.rail-ico .icon` | `@media (max-width: 960px)` | 2 |
| <a id="u-0b600e9eff"></a>L34 | `.rail-item.is-active::before` | `@media (max-width: 960px)` | 6 |
| <a id="u-45291622e4"></a>L35 | `.rail-foot` | `@media (max-width: 960px)` | 1 |
| <a id="u-27104c0da3"></a>L36–41 | `.workspace` | `@media (max-width: 960px)` | 4 |
| <a id="u-ab5e63b4f9"></a>L42 | `.farm-layout, .inn-layout` | `@media (max-width: 960px)` | 1 |
| <a id="u-3da8eb2394"></a>L43 | `.farm-side, .inn-side` | `@media (max-width: 960px)` | 3 |
| <a id="u-c8c8e4ba27"></a>L44 | `.farm-notes` | `@media (max-width: 960px)` | 1 |
| <a id="u-d4a3ee0bfa"></a>L45 | `.hero-grid` | `@media (max-width: 960px)` | 1 |
| <a id="u-8f55f4e914"></a>L46 | `.task-panel` | `@media (max-width: 960px)` | 1 |
| <a id="u-99a596440f"></a>L47 | `.system-grid` | `@media (max-width: 960px)` | 1 |
| <a id="u-d04a3eec19"></a>L48 | `.profile-copy` | `@media (max-width: 960px)` | 1 |
| <a id="u-bcf75b10e5"></a>L49 | `.top-profile` | `@media (max-width: 960px)` | 1 |
| <a id="u-dd8f027a70"></a>L50 | `.inn-slots` | `@media (max-width: 960px)` | 1 |
| <a id="u-ec1faa86d2"></a>L51 | `.guest-figure` | `@media (max-width: 960px)` | 1 |

#### <a id="u-de55e81f8d"></a>L54–176 · (文件开头) · 第2部分

720px 以下的手机布局：顶栏只留图标、隐藏全屏按钮、提示条抬到底部导航上方，各页卡片、客位、弹层缩小重排。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b086e68d78"></a>L54–176 | `@media (max-width: 720px)` |  | 105 条子规则 |
| <a id="u-242b8e2792"></a>L55 | `.topbar` | `@media (max-width: 720px)` | 2 |
| <a id="u-2cca6aeb04"></a>L56 | `.brand` | `@media (max-width: 720px)` | 1 |
| <a id="u-fc2c24d2d0"></a>L57 | `.brand-mark` | `@media (max-width: 720px)` | 4 |
| <a id="u-15698e71b7"></a>L58 | `.brand-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-b4bbfe72b7"></a>L59 | `.brand-copy small` | `@media (max-width: 720px)` | 1 |
| <a id="u-c77e28091a"></a>L60 | `.top-btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-a87f149800"></a>L61 | `.top-btn em` | `@media (max-width: 720px)` | 1 |
| <a id="u-b5db585de0"></a>L62 | `.climate-grid` | `@media (max-width: 720px)` | 1 |
| <a id="u-0063384a7d"></a>L63 | `.climate-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-8ceda2993f"></a>L64 | `.fullscreen-btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-0519e92271"></a>L65 | `.toast-root` | `@media (max-width: 720px)` | 1 |
| <a id="u-121aefb8a1"></a>L66 | `.top-profile` | `@media (max-width: 720px)` | 1 |
| <a id="u-98137237e7"></a>L67 | `.top-coin` | `@media (max-width: 720px)` | 2 |
| <a id="u-f18b29a401"></a>L68 | `.top-coin-label` | `@media (max-width: 720px)` | 1 |
| <a id="u-b0f77a7dd6"></a>L69 | `.topbar-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-73ba25df74"></a>L70 | `.top-badge` | `@media (max-width: 720px)` | 2 |
| <a id="u-be5774606f"></a>L71 | `.workspace` | `@media (max-width: 720px)` | 1 |
| <a id="u-f99b5b98dd"></a>L72 | `.view-head` | `@media (max-width: 720px)` | 4 |
| <a id="u-70fb335b7d"></a>L73 | `.page-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-64186a3a65"></a>L74 | `.page-sub` | `@media (max-width: 720px)` | 2 |
| <a id="u-4ad9edbb97"></a>L75 | `.eyebrow` | `@media (max-width: 720px)` | 3 |
| <a id="u-7a73165682"></a>L76 | `.head-stats` | `@media (max-width: 720px)` | 3 |
| <a id="u-2975dec642"></a>L77 | `.stat-chip` | `@media (max-width: 720px)` | 5 |
| <a id="u-eb465eea51"></a>L78 | `.stat-chip em` | `@media (max-width: 720px)` | 1 |
| <a id="u-8ae2b25a51"></a>L79 | `.stat-chip b` | `@media (max-width: 720px)` | 1 |
| <a id="u-7a1860fee0"></a>L80 | `.title-seal` | `@media (max-width: 720px)` | 2 |
| <a id="u-91b1c6d2cb"></a>L82 | `.map-card` | `@media (max-width: 720px)` | 3 |
| <a id="u-a4d848871e"></a>L83 | `.map-head` | `@media (max-width: 720px)` | 2 |
| <a id="u-52ae38a24c"></a>L84 | `.map-head h2` | `@media (max-width: 720px)` | 1 |
| <a id="u-8b78db7126"></a>L85 | `.map-head p` | `@media (max-width: 720px)` | 2 |
| <a id="u-5fd18b03fa"></a>L86 | `.map-pin` | `@media (max-width: 720px)` | 2 |
| <a id="u-7ef0dec2cc"></a>L87 | `.pin-dot` | `@media (max-width: 720px)` | 2 |
| <a id="u-b41002f524"></a>L88 | `.pin-dot .icon` | `@media (max-width: 720px)` | 2 |
| <a id="u-22256e4404"></a>L89 | `.pin-copy b` | `@media (max-width: 720px)` | 2 |
| <a id="u-55c70dcb90"></a>L90 | `.pin-copy em` | `@media (max-width: 720px)` | 1 |
| <a id="u-e1ab50e197"></a>L91 | `.pin-farm` | `@media (max-width: 720px)` | 2 |
| <a id="u-f9c3674e48"></a>L92 | `.pin-ranch` | `@media (max-width: 720px)` | 2 |
| <a id="u-5271955e41"></a>L93 | `.pin-inn` | `@media (max-width: 720px)` | 2 |
| <a id="u-ee4dd872d4"></a>L94 | `.map-caption` | `@media (max-width: 720px)` | 1 |
| <a id="u-00d776aa49"></a>L95 | `.task-panel` | `@media (max-width: 720px)` | 2 |
| <a id="u-bcabe138be"></a>L96 | `.task-panel .panel-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-73fcefe057"></a>L97 | `.system-grid` | `@media (max-width: 720px)` | 2 |
| <a id="u-75a852dc53"></a>L98 | `.system-card` | `@media (max-width: 720px)` | 3 |
| <a id="u-75b0c6c6c6"></a>L99 | `.sys-title b` | `@media (max-width: 720px)` | 1 |
| <a id="u-a184291bc4"></a>L100 | `.sys-desc` | `@media (max-width: 720px)` | 1 |
| <a id="u-5f3da28885"></a>L101 | `.sys-meta` | `@media (max-width: 720px)` | 2 |
| <a id="u-2c35d2e1fa"></a>L102 | `.sys-status` | `@media (max-width: 720px)` | 1 |
| <a id="u-8e7f799d8a"></a>L103 | `.sys-watermark` | `@media (max-width: 720px)` | 2 |
| <a id="u-19751589aa"></a>L105 | `.panel` | `@media (max-width: 720px)` | 1 |
| <a id="u-68084cbce0"></a>L106 | `.panel-head` | `@media (max-width: 720px)` | 3 |
| <a id="u-d659b47053"></a>L107 | `.panel-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-f528acb2f9"></a>L108 | `.panel-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-d07f92bd3b"></a>L109 | `.panel-actions .btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-f51b183b5b"></a>L111 | `.farm-layout, .inn-layout` | `@media (max-width: 720px)` | 4 |
| <a id="u-6d6d0952f1"></a>L112 | `.farm-side, .inn-side` | `@media (max-width: 720px)` | 5 |
| <a id="u-4af2aaeb09"></a>L113 | `.farm-side` | `@media (max-width: 720px)` | 1 |
| <a id="u-0707adf09a"></a>L114 | `.farm-layout > *, .farm-side > *, .inn-layout > *` | `@media (max-width: 720px)` | 1 |
| <a id="u-77bdc20980"></a>L115 | `.farm-side .upgrade-panel` | `@media (max-width: 720px)` | 1 |
| <a id="u-5afbaed608"></a>L116 | `.seeds-panel` | `@media (max-width: 720px)` | 1 |
| <a id="u-2d83e78ea4"></a>L117 | `.farm-board` | `@media (max-width: 720px)` | 1 |
| <a id="u-ce51ff72ca"></a>L118 | `.farm-notes` | `@media (max-width: 720px)` | 1 |
| <a id="u-63751131e6"></a>L119 | `.plot-grid` | `@media (max-width: 720px)` | 3 |
| <a id="u-9161d73e1d"></a>L120 | `.plot` | `@media (max-width: 720px)` | 2 |
| <a id="u-03ab573d30"></a>L121 | `.plot-art::before` | `@media (max-width: 720px)` | 1 |
| <a id="u-2931fc67d0"></a>L122 | `.plot-art::after` | `@media (max-width: 720px)` | 1 |
| <a id="u-220570ad62"></a>L123 | `.plot-crop .glyph-token` | `@media (max-width: 720px)` | 3 |
| <a id="u-795369f8f3"></a>L124 | `.farm-board-foot` | `@media (max-width: 720px)` | 4 |
| <a id="u-ca8220d451"></a>L125 | `.seed-grid` | `@media (max-width: 720px)` | 1 |
| <a id="u-4e1c84f455"></a>L126 | `.seed-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-a9750ea217"></a>L127 | `.seed-copy small` | `@media (max-width: 720px)` | 1 |
| <a id="u-210869494f"></a>L128 | `.seeds-foot` | `@media (max-width: 720px)` | 1 |
| <a id="u-1dbad7aee0"></a>L129 | `.pen-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-c8072fb1dd"></a>L130 | `.inn-stage-panel .panel-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-836835d900"></a>L131 | `.pond-card` | `@media (max-width: 720px)` | 1 |
| <a id="u-af97546e20"></a>L133 | `.inn-stage` | `@media (max-width: 720px)` | 5 |
| <a id="u-01f33711f7"></a>L134 | `.inn-scene-svg, .inn-stage::after` | `@media (max-width: 720px)` | 1 |
| <a id="u-2cb8ebdbd6"></a>L135 | `.inn-stage-head` | `@media (max-width: 720px)` | 2 |
| <a id="u-327007c31f"></a>L136 | `.inn-stage-head b` | `@media (max-width: 720px)` | 1 |
| <a id="u-2c95d7b81c"></a>L137 | `.inn-slots` | `@media (max-width: 720px)` | 6 |
| <a id="u-86c2d50044"></a>L138–149 | `.guest-slot:not(.guest-empty)` | `@media (max-width: 720px)` | 10 |
| <a id="u-521d350459"></a>L150 | `.guest-bubble` | `@media (max-width: 720px)` | 8 |
| <a id="u-9126ab2080"></a>L151 | `.guest-bubble::after` | `@media (max-width: 720px)` | 1 |
| <a id="u-96b1ef3258"></a>L152 | `.guest-order` | `@media (max-width: 720px)` | 2 |
| <a id="u-5f3112ab91"></a>L153 | `.guest-figure` | `@media (max-width: 720px)` | 4 |
| <a id="u-44a0abcf91"></a>L154 | `.guest-img` | `@media (max-width: 720px)` | 2 |
| <a id="u-6a9c663656"></a>L155 | `.guest-foot` | `@media (max-width: 720px)` | 5 |
| <a id="u-2c0c8aa716"></a>L156 | `.guest-empty` | `@media (max-width: 720px)` | 1 |
| <a id="u-13ffd9eeeb"></a>L157 | `.guest-slot.guest-empty` | `@media (max-width: 720px)` | 3 |
| <a id="u-f0c2719862"></a>L158 | `.guest-foot .btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-c5110ed881"></a>L159 | `.menu-grid` | `@media (max-width: 720px)` | 2 |
| <a id="u-1e22c14b16"></a>L160 | `.menu-item` | `@media (max-width: 720px)` | 1 |
| <a id="u-68da75822c"></a>L161 | `.menu-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-fb3ffff4e0"></a>L163 | `.guide-grid` | `@media (max-width: 720px)` | 1 |
| <a id="u-63c02d7f0b"></a>L164 | `.dialog-wrap` | `@media (max-width: 720px)` | 2 |
| <a id="u-d005a29779"></a>L165 | `.dialog` | `@media (max-width: 720px)` | 3 |
| <a id="u-799aea144a"></a>L166 | `.dialog-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-480c1f47d9"></a>L167 | `.dialog-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-8631cd275e"></a>L168 | `.dialog-body` | `@media (max-width: 720px)` | 1 |
| <a id="u-46e8feffe0"></a>L169 | `.dialog-close` | `@media (max-width: 720px)` | 2 |
| <a id="u-d095e63571"></a>L170 | `.loop-strip` | `@media (max-width: 720px)` | 2 |
| <a id="u-2bffbfd397"></a>L171 | `.loop-node` | `@media (max-width: 720px)` | 1 |
| <a id="u-2f2e9d9191"></a>L172 | `.guide-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-06619a4c7d"></a>L173 | `.sheet` | `@media (max-width: 720px)` | 1 |
| <a id="u-57d1c961be"></a>L174 | `.sheet-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-b6920650ae"></a>L175 | `.sheet-body` | `@media (max-width: 720px)` | 1 |

#### <a id="u-d1860ef9c8"></a>L178–185 · (文件开头) · 第3部分

420px 以下隐藏品牌文字让返回箭头露全，系统入口卡改成一列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c463e8592d"></a>L178–185 | `@media (max-width: 420px)` |  | 6 条子规则 |
| <a id="u-4253a3017b"></a>L179 | `.brand-copy` | `@media (max-width: 420px)` | 1 |
| <a id="u-76982beb80"></a>L180 | `.top-coin b` | `@media (max-width: 420px)` | 1 |
| <a id="u-a054ba9b51"></a>L181 | `.system-grid` | `@media (max-width: 420px)` | 1 |
| <a id="u-d209485413"></a>L182 | `.system-card` | `@media (max-width: 420px)` | 1 |
| <a id="u-78a3c032f1"></a>L183 | `.sys-watermark` | `@media (max-width: 420px)` | 2 |
| <a id="u-5101bb659a"></a>L184 | `.map-head p` | `@media (max-width: 420px)` | 1 |

#### <a id="u-dc068d3ed3"></a>L187–229 · 手机端客栈适配：大字号、不挤压、长栏可横滑、UI 整齐

手机上底部导航和顶栏可以横滑，客栈、仓库、加工台字号调大、按钮加高，养殖卡片改两列、430px 以下一列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-22a5bea6a7"></a>L188–192 | `@media (max-width: 960px)` |  | 3 条子规则 |
| <a id="u-23ad7d6d35"></a>L189 | `.rail-nav` | `@media (max-width: 960px)` | 3 |
| <a id="u-2a6a0f5d6f"></a>L190 | `.rail-nav::-webkit-scrollbar` | `@media (max-width: 960px)` | 1 |
| <a id="u-f40454ce24"></a>L191 | `.rail-item` | `@media (max-width: 960px)` | 4 |
| <a id="u-27d193d3e1"></a>L193–214 | `@media (max-width: 720px)` |  | 20 条子规则 |
| <a id="u-85b0c0b6bb"></a>L194 | `.workspace` | `@media (max-width: 720px)` | 1 |
| <a id="u-0d9f744154"></a>L195 | `.topbar` | `@media (max-width: 720px)` | 3 |
| <a id="u-1d6e803943"></a>L196 | `.topbar .brand` | `@media (max-width: 720px)` | 1 |
| <a id="u-52a6c1b632"></a>L197 | `.topbar .topbar-actions` | `@media (max-width: 720px)` | 1 |
| <a id="u-2e0f44248d"></a>L198 | `.guest-order` | `@media (max-width: 720px)` | 2 |
| <a id="u-78c56c4781"></a>L199 | `.menu-grid` | `@media (max-width: 720px)` | 4 |
| <a id="u-3815ab36d7"></a>L200 | `.menu-item` | `@media (max-width: 720px)` | 1 |
| <a id="u-8ed084eaff"></a>L201 | `.menu-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-7b6631e8c1"></a>L202 | `.menu-copy em, .menu-copy small, .menu-copy .menu-state` | `@media (max-width: 720px)` | 1 |
| <a id="u-17dfbbc1fb"></a>L203 | `.menu-note, .batch-note, .batch-idle p, .batch-done p, .rating-line, .rating-facts, .upgrade-req` | `@media (max-width: 720px)` | 1 |
| <a id="u-ed89eaa104"></a>L204 | `.panel-title` | `@media (max-width: 720px)` | 1 |
| <a id="u-8464f6dd8c"></a>L205 | `.panel-kicker` | `@media (max-width: 720px)` | 1 |
| <a id="u-43d3c5d7f9"></a>L206 | `.dish-pick` | `@media (max-width: 720px)` | 2 |
| <a id="u-d577560732"></a>L207 | `.guest-foot .btn` | `@media (max-width: 720px)` | 1 |
| <a id="u-bef8aac8e4"></a>L208 | `.guest-foot .patience` | `@media (max-width: 720px)` | 1 |
| <a id="u-4e2b6868c1"></a>L209 | `.guest-foot .patience b` | `@media (max-width: 720px)` | 1 |
| <a id="u-16439b0382"></a>L210 | `.bag-row .btn, .process-row .btn` | `@media (max-width: 720px)` | 2 |
| <a id="u-af8e1e3a9d"></a>L211 | `.process-copy b, .bag-copy b` | `@media (max-width: 720px)` | 1 |
| <a id="u-d77681be72"></a>L212 | `.process-copy small, .bag-copy small` | `@media (max-width: 720px)` | 1 |
| <a id="u-67213edbcb"></a>L213 | `.filter-tabs` | `@media (max-width: 720px)` | 2 |
| <a id="u-b5c67d691b"></a>L216–228 | `@media (max-width: 720px)` |  | 11 条子规则 |
| <a id="u-7dc6e9f4fa"></a>L217 | `.lv-grid` | `@media (max-width: 720px)` | 3 |
| <a id="u-866f231f5a"></a>L218 | `.lv-card` | `@media (max-width: 720px)` | 2 |
| <a id="u-1671141c30"></a>L219 | `.lv-title h3` | `@media (max-width: 720px)` | 1 |
| <a id="u-5eca16ca55"></a>L220 | `.lv-sub, .lv-meter span` | `@media (max-width: 720px)` | 1 |
| <a id="u-6808c9fa83"></a>L221 | `.process-rule-bar` | `@media (max-width: 720px)` | 2 |
| <a id="u-ce38a5f2f6"></a>L222 | `.running-flow` | `@media (max-width: 720px)` | 1 |
| <a id="u-5ac50ee83e"></a>L223 | `.flow-node` | `@media (max-width: 720px)` | 2 |
| <a id="u-3160bff886"></a>L224 | `.flow-node b` | `@media (max-width: 720px)` | 1 |
| <a id="u-85b0694669"></a>L225 | `.queue-item` | `@media (max-width: 720px)` | 1 |
| <a id="u-4d9e7f1b9d"></a>L226 | `.rec-btns .btn` | `@media (max-width: 720px)` | 2 |
| <a id="u-6d786ccbcf"></a>L227 | `.guest-drink-req` | `@media (max-width: 720px)` | 1 |
| <a id="u-688cad9eeb"></a>L229 | `@media (max-width: 430px)` |  | 1 条子规则 |
| <a id="u-80f730422e"></a>L229 | `.lv-grid` | `@media (max-width: 430px)` | 1 |

### `public/_v024/minigames/pass/farm/css/ui-refresh.css` <a id="f-b549fb529d"></a>

> 较后加载的覆盖样式：清单框内滚动、细金滚动条、出餐台对齐和面板收口。

- 类型 css · 419 行 · 14,600 字节 · blob `b1d2db6b42` · 解析：postcss · 索引单元 114
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 引用：[`public/_v024/minigames/pass/farm/css/farm-compact.css`](#f-8787db2a5a)

#### <a id="u-bc230761a3"></a>L1–7 · 界面收口与清单滑动重构（最后加载，统一覆盖旧面板规则）： * 1) 任务模块 / 今日菜单模块：头部固定 + 清单框内独立滚动 + 底部栏…

文件头注释，说明本文件最后加载，用来统一清单滚动、出餐台对齐和面板收口。

#### <a id="u-9b73531b4b"></a>L9–46 · ── 1. 细金滚动条（覆盖 farm-compact.css 的全局隐藏规则） ──

给庄务、菜单、选菜、排队、原料、仓库几个清单恢复细金滚动条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1f4926ba57"></a>L10–14 | `.task-list, .menu-grid, .picker-group, .queue-list, .rec-list, .bag-list` |  | 3 |
| <a id="u-63a6955d38"></a>L15–24 | `.task-list::-webkit-scrollbar, .menu-grid::-webkit-scrollbar, .picker-group::-webkit-scrollbar, .queue-list::-webkit-scrollbar, .rec-list::-webkit-scrollbar, .bag-list::-webkit-scrollbar` |  | 3 |
| <a id="u-ff0880c26a"></a>L25–33 | `.task-list::-webkit-scrollbar-track, .menu-grid::-webkit-scrollbar-track, .picker-group::-webkit-scrollbar-track, .queue-list::-webkit-scrollbar-track, .rec-list::-webkit-scrollbar-track, .bag-list::-webkit-scrollbar-track` |  | 2 |
| <a id="u-2eb843f355"></a>L34–42 | `.task-list::-webkit-scrollbar-thumb, .menu-grid::-webkit-scrollbar-thumb, .picker-group::-webkit-scrollbar-thumb, .queue-list::-webkit-scrollbar-thumb, .rec-list::-webkit-scrollbar-thumb, .bag-list::-webkit-scrollbar-thumb` |  | 2 |
| <a id="u-feeb4ab3a6"></a>L43–46 | `.task-list::-webkit-scrollbar-thumb:hover, .menu-grid::-webkit-scrollbar-thumb:hover` |  | 1 |

#### <a id="u-aee01e9db2"></a>L48–120 · ── 2. 任务模块（今日庄务）：固定头尾 + 清单独立内滚 ──

今日庄务面板头尾固定、任务清单在框内滚动，底部加渐隐；960px 以下另设高度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ca137cfe25"></a>L49–56 | `.task-panel` |  | 6 |
| <a id="u-c9ea144223"></a>L57 | `.task-panel .task-head` |  | 2 |
| <a id="u-d6b3d06c2a"></a>L58 | `.task-panel .panel-title` |  | 1 |
| <a id="u-117661eb1d"></a>L59–62 | `.task-panel .task-motto` |  | 7 |
| <a id="u-542fc9c0ca"></a>L63–74 | `.task-list-wrap` |  | 10 |
| <a id="u-6f291c41bf"></a>L75–83 | `.task-panel .task-list` |  | 7 |
| <a id="u-377b76dba3"></a>L84–93 | `.task-list-wrap::after, .menu-list-wrap::after` |  | 9 |
| <a id="u-aa0e10e443"></a>L94–99 | `.task-panel .task-item` |  | 4 |
| <a id="u-fe3c0940f1"></a>L100 | `.task-panel .task-copy b` |  | 1 |
| <a id="u-5bc21263be"></a>L101 | `.task-panel .task-copy small` |  | 1 |
| <a id="u-7ee0787a2a"></a>L102 | `.task-panel .task-diff` |  | 1 |
| <a id="u-707ad0cb90"></a>L103–107 | `.task-panel .task-reward` |  | 3 |
| <a id="u-c25b6020b3"></a>L108–116 | `.task-panel .task-note` |  | 7 |
| <a id="u-17f7a2b89d"></a>L117–120 | `@media (max-width: 960px)` |  | 2 条子规则 |
| <a id="u-0004607065"></a>L118 | `.task-panel` | `@media (max-width: 960px)` | 2 |
| <a id="u-a4bf7c1e4e"></a>L119 | `.task-list-wrap` | `@media (max-width: 960px)` | 1 |

#### <a id="u-529e3b9bc3"></a>L122–212 · ── 3. 今日菜单模块：单列清单行、独立内滚、底部说明栏固定在外 ──

今日菜单改成单列清单，菜名、价格、状态排一行，用料排第二行，说明栏在滚动框外。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9f365c08d9"></a>L123–128 | `.menu-panel` |  | 4 |
| <a id="u-b179465eeb"></a>L129 | `.menu-panel .panel-head` |  | 1 |
| <a id="u-10cd4a1ba8"></a>L130–139 | `.menu-list-wrap` |  | 8 |
| <a id="u-4628f396f1"></a>L140–149 | `.menu-panel .menu-grid` |  | 8 |
| <a id="u-dfcba7582b"></a>L150–160 | `.menu-panel .menu-item` |  | 9 |
| <a id="u-9d182726b9"></a>L161 | `.menu-panel .menu-item.is-drink` |  | 1 |
| <a id="u-22b7740291"></a>L162 | `.menu-panel .menu-glyph` |  | 3 |
| <a id="u-451e673e18"></a>L163–164 | `.menu-panel .menu-glyph .glyph-token, .menu-panel .menu-glyph.glyph-token` |  | 4 |
| <a id="u-9337a633d1"></a>L165–174 | `.menu-panel .menu-copy` |  | 8 |
| <a id="u-94d1d9dbbe"></a>L175–184 | `.menu-panel .menu-copy b` |  | 8 |
| <a id="u-475317d74d"></a>L185–192 | `.menu-panel .menu-copy .drink-tag` |  | 6 |
| <a id="u-ab8c7ddd89"></a>L193 | `.menu-panel .menu-copy .dish-special` |  | 2 |
| <a id="u-3f3981b83f"></a>L194 | `.menu-panel .menu-copy em` |  | 5 |
| <a id="u-2dc3addab4"></a>L195 | `.menu-panel .menu-state` |  | 4 |
| <a id="u-fa98a2ee53"></a>L196–203 | `.menu-panel .menu-copy small` |  | 6 |
| <a id="u-83b02a834a"></a>L204–212 | `.menu-panel .menu-note` |  | 7 |

#### <a id="u-6ebc051ff2"></a>L214–301 · ── 4. 客栈出餐舞台：三栏严格对齐，底部绝不越界（>1024px 桌面/宽屏） ──

宽屏出餐台固定高度三栏对齐，气泡、选菜、立绘和耐心条各有高度上限，内容不会溢出。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-796f81e112"></a>L215–220 | `.inn-stage` |  | 4 |
| <a id="u-b18f3a049f"></a>L221–228 | `.inn-stage .inn-slots` |  | 6 |
| <a id="u-beaa5c411e"></a>L229–238 | `.inn-stage .guest-slot` |  | 8 |
| <a id="u-ae067d9bbe"></a>L239–249 | `.inn-stage .guest-bubble` |  | 9 |
| <a id="u-e7fe2b08fe"></a>L250 | `.inn-stage .guest-name` |  | 1 |
| <a id="u-06ba6517b4"></a>L251 | `.inn-stage .guest-name b` |  | 1 |
| <a id="u-34d4447c52"></a>L252 | `.inn-stage .guest-order` |  | 4 |
| <a id="u-25c7b7a3da"></a>L253 | `.inn-stage .guest-drink-req` |  | 7 |
| <a id="u-f23f998add"></a>L254–261 | `.inn-stage .dish-picker` |  | 6 |
| <a id="u-4ee275fcb0"></a>L262–273 | `.inn-stage .picker-group` |  | 10 |
| <a id="u-db1d1b3f07"></a>L274 | `.inn-stage .picker-group:not(.drink-group)` |  | 1 |
| <a id="u-cf06c95653"></a>L275–279 | `.inn-stage .picker-group.drink-group` |  | 3 |
| <a id="u-368dbb1a26"></a>L280 | `.inn-stage .dish-picker-label` |  | 4 |
| <a id="u-b3863641cb"></a>L281 | `.inn-stage .dish-pick` |  | 4 |
| <a id="u-2e2ea8be28"></a>L282 | `.inn-stage .dish-picker-empty` |  | 3 |
| <a id="u-b71f0bc245"></a>L284–291 | `.inn-stage .guest-figure` |  | 6 |
| <a id="u-d26099a61f"></a>L292 | `.inn-stage .guest-img` |  | 5 |
| <a id="u-6205a0612c"></a>L293–301 | `.inn-stage .guest-foot` |  | 7 |

#### <a id="u-a297b61d8a"></a>L303–354 · 1024px 及以下（平板/小桌面/手机）：普通文档流包裹卡片，舞台随内容自然增高，永不超底线

1024px 以下出餐台随内容增高，客位竖排，每张卡左边是点单和耐心条、右边是立绘。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-399f64fbf7"></a>L304–354 | `@media (max-width: 1024px)` |  | 11 条子规则 |
| <a id="u-5113f5808f"></a>L305–312 | `.view-inn .inn-stage` | `@media (max-width: 1024px)` | 6 |
| <a id="u-6f0c671d14"></a>L313 | `.view-inn .inn-stage .inn-scene-svg` | `@media (max-width: 1024px)` | 4 |
| <a id="u-376bea1b02"></a>L314 | `.view-inn .inn-stage-head` | `@media (max-width: 1024px)` | 4 |
| <a id="u-792ad5af5d"></a>L315–322 | `.view-inn .inn-slots` | `@media (max-width: 1024px)` | 6 |
| <a id="u-1da3f42b65"></a>L323–337 | `.view-inn .guest-slot:not(.guest-empty)` | `@media (max-width: 1024px)` | 13 |
| <a id="u-99f9e8f637"></a>L338–348 | `.view-inn .guest-bubble` | `@media (max-width: 1024px)` | 9 |
| <a id="u-269538bc00"></a>L349 | `.view-inn .guest-bubble::after` | `@media (max-width: 1024px)` | 1 |
| <a id="u-70e0744fa4"></a>L350 | `.view-inn .guest-figure` | `@media (max-width: 1024px)` | 6 |
| <a id="u-d3522418eb"></a>L351 | `.view-inn .guest-img` | `@media (max-width: 1024px)` | 2 |
| <a id="u-abcebb3608"></a>L352 | `.view-inn .guest-foot` | `@media (max-width: 1024px)` | 5 |
| <a id="u-21484ee7e0"></a>L353 | `.view-inn .guest-slot.guest-empty` | `@media (max-width: 1024px)` | 2 |

#### <a id="u-c0bb768472"></a>L356–360 · ── 5. 加工台与其他清单容器收口 ──

限定排队、原料和仓库清单的最大高度，超出部分在框内滚动。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-634864a002"></a>L357 | `.queue-list` |  | 3 |
| <a id="u-3f0b4eba24"></a>L358 | `.rec-list` |  | 3 |
| <a id="u-25aa3a5138"></a>L359 | `.bag-list` |  | 3 |
| <a id="u-6b824f3b20"></a>L360 | `.process-copy, .rec-copy` |  | 1 |

#### <a id="u-772ab91ebc"></a>L362–365 · 清单滑动明示胶囊

庄务说明行里「上下滑动」小胶囊的样式，长说明截断显示。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-eb745decc6"></a>L363 | `.task-panel .task-motto` |  | 4 |
| <a id="u-8aa232d245"></a>L364 | `.task-panel .task-motto span` |  | 4 |
| <a id="u-668a9e0799"></a>L365 | `.scroll-mini` |  | 8 |

#### <a id="u-ee39f34e58"></a>L366–368 · 加工台系统卡色调

总览页加工台入口卡的底色和图标颜色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3d23d6ed6d"></a>L367 | `.system-card.tone-process` |  | 1 |
| <a id="u-d9178fcd86"></a>L368 | `.system-card.tone-process .sys-icon` |  | 1 |

#### <a id="u-dfac4e2c0f"></a>L370–384 · ── 终极收口修正：面板自身永不硬裁、永不被 flex 压缩；固定高度只给内部清单滚动框 ──

庄务和菜单面板不再裁切或被压缩，高度只限制在内部清单框上，宽屏和窄屏分别设值。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9005677a20"></a>L371 | `.task-panel` |  | 2 |
| <a id="u-994bc1233c"></a>L372 | `.menu-panel` |  | 5 |
| <a id="u-09f2628ec5"></a>L373 | `.menu-list-wrap` |  | 2 |
| <a id="u-cd0f407657"></a>L374 | `.menu-panel .menu-grid` |  | 2 |
| <a id="u-854aa798fa"></a>L376–380 | `@media (min-width: 961px)` |  | 3 条子规则 |
| <a id="u-5dc635b6d5"></a>L378 | `.task-panel` | `@media (min-width: 961px)` | 3 |
| <a id="u-5ce7a500e9"></a>L379 | `.task-list-wrap` | `@media (min-width: 961px)` | 2 |
| <a id="u-a55e4d59a0"></a>L381–384 | `@media (max-width: 960px)` |  | 2 条子规则 |
| <a id="u-f2c99c0b01"></a>L382 | `.task-panel` | `@media (max-width: 960px)` | 2 |
| <a id="u-cd19e49de3"></a>L383 | `.task-list-wrap` | `@media (max-width: 960px)` | 2 |

#### <a id="u-73112b3752"></a>L386–393 · 客人姓名不被徽章挤成竖排；偏好与徽章整齐排列

客人名字不折行，偏好与老饕徽章放不下时换到下一行，窄屏再缩小字号。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-030ff2741c"></a>L387 | `.guest-name` |  | 3 |
| <a id="u-8c3b37ac04"></a>L388 | `.guest-name b` |  | 3 |
| <a id="u-44677f07ce"></a>L389 | `.guest-name .gourmet-badge` |  | 1 |
| <a id="u-0a29df082f"></a>L390–393 | `@media (max-width: 1024px)` |  | 2 条子规则 |
| <a id="u-98f1e8cea8"></a>L391 | `.view-inn .guest-name span` | `@media (max-width: 1024px)` | 2 |
| <a id="u-76481c2995"></a>L392 | `.view-inn .guest-name .gourmet-badge` | `@media (max-width: 1024px)` | 2 |

#### <a id="u-bc4b1fe1c9"></a>L395–397 · 菜单底部说明栏与卡片底边留 10px 内边距，干净收口不贴边

菜单说明栏去掉底色，并给面板底部留出间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1be6eade6a"></a>L396 | `.menu-panel` |  | 1 |
| <a id="u-999f55af0f"></a>L397 | `.menu-panel .menu-note` |  | 3 |

#### <a id="u-32f0c5c048"></a>L399–405 · 任务模块清单框固定高度内滚（不依赖左栏拉伸、不裁底部）

任务清单框固定 236px 高（960px 以下 228px），面板高度随内容。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ce46a85653"></a>L400 | `.hero-grid` |  | 1 |
| <a id="u-1b7fec946e"></a>L401 | `.task-panel` |  | 3 |
| <a id="u-bbdf4b6435"></a>L402 | `.task-list-wrap` |  | 2 |
| <a id="u-3bfa676abe"></a>L403–405 | `@media (max-width: 960px)` |  | 1 条子规则 |
| <a id="u-1f982c3670"></a>L404 | `.task-list-wrap` | `@media (max-width: 960px)` | 1 |

#### <a id="u-e1eedda5cf"></a>L407–419 · 底注说明文本取消一切旧高度/行数截断，自然完整显示并由面板包裹

菜单说明和庄务脚注取消高度与行数限制，文字完整显示。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-26278fa8c0"></a>L408–419 | `.menu-panel .menu-note, .task-panel .task-note` |  | 10 |

### `public/_v024/minigames/pass/market.css` <a id="f-dfdbc2d1e1"></a>

> 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` 的主题变量，另在 `.market-view` 上定义涨跌色与指标线颜色。

- 类型 css · 475 行 · 23,270 字节 · blob `e396dbd7f9` · 解析：postcss · 索引单元 274
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-c7216eb88a"></a>L1–34 · 模拟股市。宽屏三栏：行情列表 / 图表 / 下单；1100px 以下下单收进底部抽屉； 760px 以下分「列表」和「详情」两级，由根元素…

文件说明与基础部分：涨跌色和三条指标线颜色的明暗两套取值、`.market-view` 的三栏网格，以及颜色类、空状态和说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b9282edf6a"></a>L4–18 | `.market-view` |  | 13 |
| <a id="u-947a76c2c5"></a>L19–25 | `body.game-open.theme-dark .market-view` |  | 5 |
| <a id="u-1bdad5af02"></a>L26 | `.market-view .panel` |  | 2 |
| <a id="u-4f92bf708a"></a>L27 | `.market-view button` |  | 1 |
| <a id="u-38d8d3f463"></a>L28 | `.mk-up` |  | 1 |
| <a id="u-5ffcc0babc"></a>L29 | `.mk-down` |  | 1 |
| <a id="u-b5324caa3e"></a>L30 | `.mk-flat` |  | 1 |
| <a id="u-5f48daf6c9"></a>L31 | `.mk-danger` |  | 1 |
| <a id="u-d32d14770a"></a>L32 | `.mk-hot` |  | 2 |
| <a id="u-6ac241ec2a"></a>L33 | `.mk-empty` |  | 5 |
| <a id="u-214240d5e9"></a>L34 | `.mk-note` |  | 5 |

#### <a id="u-ecd0e29c33"></a>L36–50 · 成组的小按钮：筛选、二级标签

筛选和二级标签共用的横向小按钮 `.mk-chips`，选中时反色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7de8a5bf44"></a>L37 | `.mk-chips` |  | 4 |
| <a id="u-bb9582e4f9"></a>L38–48 | `.mk-chips button` |  | 9 |
| <a id="u-e5693706f9"></a>L49 | `.mk-chips button:hover` |  | 1 |
| <a id="u-bcdb51fe33"></a>L50 | `.mk-chips button[aria-pressed="true"]` |  | 3 |

#### <a id="u-c6f3c59899"></a>L52–114 · 行情列表

行情列表：顶部指数卡与涨跌家数条、排序表头、每行的名称、迷你走势、价格与涨跌幅。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b4d741009c"></a>L53 | `.mk-board.panel` |  | 2 |
| <a id="u-6792009edd"></a>L54–69 | `.mk-brief` |  | 14 |
| <a id="u-a78700f9a1"></a>L70 | `.mk-brief strong` |  | 3 |
| <a id="u-4da7574fa6"></a>L71 | `.mk-brief-change` |  | 1 |
| <a id="u-ed423b009e"></a>L72 | `.mk-breadth` |  | 4 |
| <a id="u-13feb7c1a0"></a>L73 | `.mk-breadth i` |  | 3 |
| <a id="u-307e43de28"></a>L74 | `.mk-breadth i:nth-child(2)` |  | 2 |
| <a id="u-6b7e7e7379"></a>L75 | `.mk-breadth i:nth-child(3)` |  | 2 |
| <a id="u-a8d28f009e"></a>L76 | `.mk-brief-foot` |  | 5 |
| <a id="u-48798c98db"></a>L77 | `.mk-board-bar` |  | 1 |
| <a id="u-eb43c57ab5"></a>L78 | `.mk-cols` |  | 7 |
| <a id="u-cd2845b952"></a>L79 | `.mk-cols span` |  | 1 |
| <a id="u-bca6db4ff4"></a>L80 | `.mk-cols button` |  | 7 |
| <a id="u-92adfa751d"></a>L81 | `.mk-cols button:first-child` |  | 1 |
| <a id="u-d98c5dd3e8"></a>L82 | `.mk-cols button::after` |  | 3 |
| <a id="u-637dc26cf5"></a>L83 | `.mk-cols button[data-dir="asc"]::after` |  | 2 |
| <a id="u-6e11b6b4f0"></a>L84 | `.mk-cols button[data-dir="desc"]::after` |  | 2 |
| <a id="u-f8d5079cc8"></a>L85–86 | `.mk-cols button[data-dir="asc"], .mk-cols button[data-dir="desc"]` |  | 2 |
| <a id="u-ff11c66f1f"></a>L87 | `.mk-symbols` |  | 1 |
| <a id="u-83bfb46ff4"></a>L88–102 | `.mk-symbol` |  | 13 |
| <a id="u-0ff3e5994f"></a>L103 | `.mk-symbol[data-tone="up"]` |  | 1 |
| <a id="u-7bcd54add5"></a>L104 | `.mk-symbol[data-tone="down"]` |  | 1 |
| <a id="u-935de4d8d3"></a>L105 | `.mk-symbol[data-tone="flat"]` |  | 1 |
| <a id="u-965d37dcf6"></a>L106 | `.mk-symbol:hover` |  | 1 |
| <a id="u-2bc4b69b06"></a>L107 | `.mk-symbol.active` |  | 2 |
| <a id="u-e077da49d9"></a>L108 | `.mk-symbol-name` |  | 4 |
| <a id="u-572caf1d6b"></a>L109 | `.mk-symbol-name small` |  | 4 |
| <a id="u-b1759563dd"></a>L110 | `.mk-spark` |  | 3 |
| <a id="u-0a0b1dea82"></a>L111 | `.mk-spark polyline` |  | 5 |
| <a id="u-3fd912661d"></a>L112 | `.mk-spark line` |  | 3 |
| <a id="u-a4cc2070f3"></a>L113 | `.mk-symbol-price` |  | 3 |
| <a id="u-4ebe80f070"></a>L114 | `.mk-symbol-change` |  | 4 |

#### <a id="u-df1ec3aa52"></a>L116–223 · 报价与图表

报价与图表：标题与自选星标、现价与统计、单行消息、周期和指标按钮、画布与图例、十字线读数框、多空比，以及全屏看图 `is-max`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-66a47da92d"></a>L117 | `.mk-main` |  | 4 |
| <a id="u-bcadfdd2b2"></a>L118 | `.mk-title` |  | 3 |
| <a id="u-5bb3b0c797"></a>L119 | `.mk-title h2` |  | 2 |
| <a id="u-e940614fc3"></a>L120 | `.mk-code` |  | 2 |
| <a id="u-5ae3e9d8fa"></a>L121–122 | `.mk-back, .mk-star` |  | 10 |
| <a id="u-fc555c0e83"></a>L123 | `.mk-back` |  | 1 |
| <a id="u-594779c3a3"></a>L124 | `.mk-star` |  | 1 |
| <a id="u-df7325276c"></a>L125 | `.mk-star .icon` |  | 2 |
| <a id="u-935becba5c"></a>L126 | `.mk-star:hover` |  | 1 |
| <a id="u-7d36fbe33f"></a>L127 | `.mk-star[aria-pressed="true"]` |  | 1 |
| <a id="u-3abb390d6e"></a>L128 | `.mk-star[aria-pressed="true"] .icon` |  | 1 |
| <a id="u-17000dcbc1"></a>L129 | `.mk-quote` |  | 6 |
| <a id="u-fe376ac6e1"></a>L130 | `.mk-last` |  | 6 |
| <a id="u-452a5a2cff"></a>L131 | `.mk-price` |  | 4 |
| <a id="u-8344873b44"></a>L132 | `.mk-stats` |  | 4 |
| <a id="u-3485f40daa"></a>L133 | `.mk-stats dt` |  | 1 |
| <a id="u-01679ad689"></a>L134 | `.mk-stats dd` |  | 2 |
| <a id="u-c1ed4f11cf"></a>L135–148 | `.mk-ticker` |  | 12 |
| <a id="u-26f09f3fb9"></a>L149 | `.mk-ticker b` |  | 1 |
| <a id="u-9d622e48fa"></a>L150 | `.mk-ticker span` |  | 4 |
| <a id="u-528d13306f"></a>L151 | `.mk-ticker time` |  | 1 |
| <a id="u-bd9bea96b1"></a>L152 | `.mk-ticker.mk-hot` |  | 1 |
| <a id="u-0d5724b189"></a>L153 | `.mk-tools` |  | 6 |
| <a id="u-68d20b26e6"></a>L154–155 | `.mk-frames, .mk-indicators` |  | 2 |
| <a id="u-477a86d212"></a>L156–167 | `.mk-frames button, .mk-indicators button` |  | 9 |
| <a id="u-b263217fbe"></a>L168–169 | `.mk-frames button:hover, .mk-indicators button:hover` |  | 1 |
| <a id="u-275bd6105e"></a>L170 | `.mk-frames button[aria-pressed="true"]` |  | 2 |
| <a id="u-65b8e0b5f9"></a>L171 | `.mk-frames button[aria-pressed="true"]::after` |  | 6 |
| <a id="u-35af50ae81"></a>L172 | `.mk-indicators button[aria-pressed="true"]` |  | 2 |
| <a id="u-251618818f"></a>L173 | `.mk-indicators button:disabled` |  | 2 |
| <a id="u-43f32dc282"></a>L174 | `.mk-indicators > i` |  | 4 |
| <a id="u-63830c53b4"></a>L175 | `.mk-indicators .mk-zoom` |  | 2 |
| <a id="u-22dabd1912"></a>L176 | `.mk-indicators .mk-max` |  | 1 |
| <a id="u-f16f5ad9c5"></a>L177 | `.mk-max .icon` |  | 4 |
| <a id="u-18ea1cd478"></a>L178 | `.mk-stage` |  | 2 |
| <a id="u-c1bf485800"></a>L179 | `.mk-chart` |  | 5 |
| <a id="u-3dcb153f70"></a>L180 | `.mk-chart:focus-visible` |  | 1 |
| <a id="u-526269da18"></a>L181 | `.mk-legend` |  | 8 |
| <a id="u-9b43ff7851"></a>L182 | `.mk-legend i` |  | 6 |
| <a id="u-8782d36ea6"></a>L183–195 | `.mk-tip` |  | 11 |
| <a id="u-aeb9bf72ad"></a>L196 | `.mk-tip.at-right` |  | 2 |
| <a id="u-68f76ded6c"></a>L197 | `.mk-tip time` |  | 1 |
| <a id="u-d8318878ce"></a>L198 | `.mk-tip dl` |  | 1 |
| <a id="u-26607e492c"></a>L199 | `.mk-tip dl div` |  | 4 |
| <a id="u-a1285dfa18"></a>L200 | `.mk-tip dt` |  | 1 |
| <a id="u-39fd754339"></a>L201 | `.mk-tip dd` |  | 1 |
| <a id="u-664a40138b"></a>L202 | `.mk-tip p` |  | 3 |
| <a id="u-bbb2b89e6c"></a>L203 | `.mk-readout` |  | 6 |
| <a id="u-21b0bebe33"></a>L204 | `.mk-crowd` |  | 6 |
| <a id="u-809a845073"></a>L205 | `.mk-crowd span:first-child` |  | 1 |
| <a id="u-19c56292d4"></a>L206 | `.mk-crowd span:last-child` |  | 1 |
| <a id="u-6f8e2b59fe"></a>L207 | `.mk-crowd-bar` |  | 4 |
| <a id="u-f583f417e8"></a>L208 | `.mk-crowd-bar i` |  | 4 |
| <a id="u-5a8c863bd4"></a>L209 | `.mk-crowd-bar i:last-child` |  | 2 |
| <a id="u-5d41e03bfd"></a>L210 | `.mk-mine` |  | 1 |
| <a id="u-a36d217621"></a>L211–218 | `.mk-main.is-max` |  | 6 |
| <a id="u-af9c81cd2e"></a>L219–221 | `.mk-main.is-max .mk-ticker, .mk-main.is-max .mk-mine, .mk-main.is-max .mk-back` |  | 1 |
| <a id="u-ffb990879d"></a>L222 | `.mk-main.is-max .mk-stage` |  | 1 |
| <a id="u-2ecf1cbf65"></a>L223 | `.mk-main.is-max .mk-chart` |  | 3 |

#### <a id="u-847ccee3b0"></a>L225–276 · 下单

下单面板：玩法切换、方向、金额输入、比例按钮、止盈止损折叠、预估和提交按钮；宽屏随页面滚动停在顶部。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d0bb9e2bb8"></a>L226–229 | `.mk-trade-bar, .mk-sheet-head, .mk-sheet-backdrop, .mk-only-phone` |  | 1 |
| <a id="u-a422475d8c"></a>L230 | `.mk-ticket` |  | 5 |
| <a id="u-0bb3e6597d"></a>L231 | `.mk-modes` |  | 3 |
| <a id="u-7a9bab77c7"></a>L232 | `.mk-modes button` |  | 8 |
| <a id="u-6abe47e337"></a>L233 | `.mk-modes button[aria-pressed="true"]` |  | 3 |
| <a id="u-a7ce822c44"></a>L234–235 | `.mk-form, .mk-box` |  | 2 |
| <a id="u-e06d97d3cf"></a>L236 | `.mk-label` |  | 4 |
| <a id="u-70dc56b0c8"></a>L237 | `.mk-input` |  | 5 |
| <a id="u-447f4f7e95"></a>L238 | `.mk-input:focus-within` |  | 1 |
| <a id="u-4005fffbf2"></a>L239 | `.mk-input span` |  | 4 |
| <a id="u-a919f5711f"></a>L240–250 | `.mk-form input` |  | 9 |
| <a id="u-f9cf807815"></a>L251 | `.mk-input input` |  | 5 |
| <a id="u-4d610b07d3"></a>L252 | `.mk-input input::-webkit-inner-spin-button` |  | 1 |
| <a id="u-426eeae64b"></a>L253 | `.mk-seg` |  | 4 |
| <a id="u-7b8aa82c29"></a>L254 | `.mk-seg button` |  | 8 |
| <a id="u-b87670e642"></a>L255 | `.mk-seg button:hover` |  | 1 |
| <a id="u-ee5ec4cddf"></a>L256 | `.mk-seg button[aria-pressed="true"]` |  | 2 |
| <a id="u-2b0a57f574"></a>L257 | `.mk-seg button:disabled` |  | 2 |
| <a id="u-da2394df49"></a>L258 | `.mk-sides` |  | 4 |
| <a id="u-1e737dbf1a"></a>L259 | `.mk-sides button` |  | 4 |
| <a id="u-85ddfe8c0c"></a>L260 | `.mk-sides button[aria-pressed="true"]` |  | 3 |
| <a id="u-36f3c2cd2f"></a>L261 | `.mk-sides button:last-child[aria-pressed="true"]` |  | 1 |
| <a id="u-707115697f"></a>L262 | `.mk-more` |  | 1 |
| <a id="u-c94979a04f"></a>L263 | `.mk-more summary` |  | 3 |
| <a id="u-796ad0b516"></a>L264 | `.mk-pair` |  | 4 |
| <a id="u-48fbd6bf8c"></a>L265 | `.mk-pair label` |  | 3 |
| <a id="u-464071a9cb"></a>L266 | `.mk-estimate` |  | 4 |
| <a id="u-39a730ed1d"></a>L267 | `.mk-estimate:empty` |  | 1 |
| <a id="u-0d67a76be5"></a>L268 | `.mk-estimate div` |  | 3 |
| <a id="u-60258d2669"></a>L269 | `.mk-estimate dt` |  | 2 |
| <a id="u-6c148c0cc5"></a>L270 | `.mk-estimate dd` |  | 2 |
| <a id="u-545edea6c6"></a>L271 | `.mk-estimate p` |  | 2 |
| <a id="u-a4c44730ff"></a>L272 | `.mk-submit` |  | 8 |
| <a id="u-bc20b0b587"></a>L273 | `.mk-submit:hover` |  | 1 |
| <a id="u-ba31d2e900"></a>L274 | `.mk-submit:disabled` |  | 2 |
| <a id="u-3f40db7d7b"></a>L275 | `.mk-bg-up` |  | 1 |
| <a id="u-5a601863f3"></a>L276 | `.mk-bg-down` |  | 1 |

#### <a id="u-e41837875c"></a>L278–348 · 持仓、资讯与榜单

持仓、资讯与榜单面板：标签、资金概览、仓位卡片、消息行和带名次、头像的周榜。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-76a613b614"></a>L279 | `.mk-panel` |  | 2 |
| <a id="u-d2ce1523a5"></a>L280 | `.mk-tabs` |  | 4 |
| <a id="u-02245ab274"></a>L281 | `.mk-tabs [role="tablist"]` |  | 2 |
| <a id="u-c197574a34"></a>L282 | `.mk-tabs [role="tab"]` |  | 9 |
| <a id="u-6c36fef420"></a>L283 | `.mk-tabs [role="tab"][aria-selected="true"]` |  | 3 |
| <a id="u-08600b513e"></a>L284 | `.mk-account` |  | 5 |
| <a id="u-026c422e68"></a>L285 | `.mk-account span` |  | 2 |
| <a id="u-76d9d4fa74"></a>L286 | `.mk-account b` |  | 3 |
| <a id="u-d3fb59dd0c"></a>L287 | `.mk-panel .mk-chips` |  | 1 |
| <a id="u-814f0fc128"></a>L288 | `.mk-list` |  | 3 |
| <a id="u-d2f73d1bf4"></a>L289–297 | `.mk-row` |  | 7 |
| <a id="u-6697809923"></a>L298–299 | `.mk-row:last-child, .mk-feed:last-child` |  | 1 |
| <a id="u-011552b24b"></a>L300 | `.mk-row-main` |  | 5 |
| <a id="u-a962e8ca3c"></a>L301 | `.mk-link` |  | 7 |
| <a id="u-b648f79fe7"></a>L302 | `.mk-link:hover` |  | 1 |
| <a id="u-e0b940c9d8"></a>L303 | `.mk-side` |  | 6 |
| <a id="u-52346c4b16"></a>L304 | `.mk-side-long` |  | 2 |
| <a id="u-9b183f0734"></a>L305 | `.mk-side-short` |  | 2 |
| <a id="u-6b50a14f7f"></a>L306 | `.mk-row-net` |  | 2 |
| <a id="u-a78992f17f"></a>L307 | `.mk-row-net small` |  | 3 |
| <a id="u-7e26cfdb16"></a>L308 | `.mk-row-net.mk-wait` |  | 2 |
| <a id="u-764758ea48"></a>L309 | `.mk-cells` |  | 5 |
| <a id="u-fdb7d70c78"></a>L310 | `.mk-cells dt` |  | 1 |
| <a id="u-95e9c31ddb"></a>L311 | `.mk-cells dd` |  | 1 |
| <a id="u-2a37d8905f"></a>L312 | `.mk-row-actions` |  | 3 |
| <a id="u-d7eea18788"></a>L313 | `.mk-row-slim` |  | 2 |
| <a id="u-02ce3dbc29"></a>L314 | `.mk-row-slim .mk-row-net` |  | 1 |
| <a id="u-fc66a5d8db"></a>L315 | `.mk-row-detail` |  | 3 |
| <a id="u-9ca3c20b6e"></a>L316–329 | `.mk-feed` |  | 12 |
| <a id="u-f804588a51"></a>L330 | `button.mk-feed` |  | 1 |
| <a id="u-332090f6bb"></a>L331 | `button.mk-feed:hover` |  | 1 |
| <a id="u-fb1c649e88"></a>L332–333 | `.mk-feed time, .mk-feed-tag` |  | 3 |
| <a id="u-3e43aad5b0"></a>L334 | `.mk-feed-tag` |  | 1 |
| <a id="u-5ba450a3f5"></a>L335–337 | `.mk-kind-liq, .mk-kind-earnings, .mk-kind-rumor` |  | 1 |
| <a id="u-048aac650c"></a>L338–340 | `.mk-kind-review, .mk-kind-macro, .mk-kind-split` |  | 1 |
| <a id="u-5a921f6152"></a>L341 | `.mk-ranks` |  | 3 |
| <a id="u-560f2f7eef"></a>L342 | `.mk-rank h3` |  | 2 |
| <a id="u-c2728f865e"></a>L343 | `.mk-rank ol` |  | 4 |
| <a id="u-18c5cf149d"></a>L344 | `.mk-rank li` |  | 4 |
| <a id="u-37c81dbd96"></a>L345 | `.mk-rank li i` |  | 4 |
| <a id="u-289246294d"></a>L346 | `.mk-rank li .avatar` |  | 3 |
| <a id="u-f86b52c52f"></a>L347 | `.mk-rank li > span:not(.avatar)` |  | 5 |
| <a id="u-988f282ec8"></a>L348 | `.mk-rank li.me` |  | 1 |

#### <a id="u-659a831d51"></a>L350–354 · 规则弹窗与爆仓闪光

规则弹窗的列表，以及爆仓时全屏红光 `.mk-flash` 的动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3701fb2889"></a>L351 | `.mk-rules` |  | 4 |
| <a id="u-1b7bf151ea"></a>L352 | `.mk-flash` |  | 6 |
| <a id="u-d6cf64463d"></a>L353 | `.mk-flash.on` |  | 1 |
| <a id="u-8198714641"></a>L354 | `@keyframes mk-flash` |  | 3 条子规则 |
| <a id="u-2d1eff4c62"></a>L354 | `0%, 40%` | `@keyframes mk-flash` | 1 |
| <a id="u-c9e20238c1"></a>L354 | `20%` | `@keyframes mk-flash` | 1 |
| <a id="u-b8c0a2621b"></a>L354 | `100%` | `@keyframes mk-flash` | 1 |

#### <a id="u-af4b4a3d6c"></a>L356–400 · 中屏与手机：下单收进底部抽屉

1100px 以下：下单面板变成底部抽屉，由 `sheet-open` 控制，底部固定「囤股」「杠杆」按钮，网格改为两栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9e0aa8d17e"></a>L357–400 | `@media (max-width: 1100px)` |  | 12 条子规则 |
| <a id="u-695c4ed9d5"></a>L358–362 | `.market-view` | `@media (max-width: 1100px)` | 3 |
| <a id="u-502a586e50"></a>L363–373 | `.mk-trade-bar` | `@media (max-width: 1100px)` | 9 |
| <a id="u-0929b80db0"></a>L374 | `.mk-trade-bar .btn` | `@media (max-width: 1100px)` | 5 |
| <a id="u-a3ae0db8fa"></a>L375 | `.mk-sheet-backdrop` | `@media (max-width: 1100px)` | 4 |
| <a id="u-f36b1933d5"></a>L376 | `.market-view.sheet-open .mk-sheet-backdrop` | `@media (max-width: 1100px)` | 1 |
| <a id="u-888c9525cd"></a>L377–393 | `.market-view .mk-ticket.panel` | `@media (max-width: 1100px)` | 15 |
| <a id="u-43f7bc304c"></a>L394 | `.market-view.sheet-open .mk-ticket.panel` | `@media (max-width: 1100px)` | 3 |
| <a id="u-c7419cf31e"></a>L395 | `.mk-sheet-head` | `@media (max-width: 1100px)` | 4 |
| <a id="u-28e7f07427"></a>L396 | `.mk-sheet-head .icon-btn` | `@media (max-width: 1100px)` | 2 |
| <a id="u-8f21930f45"></a>L397 | `.mk-seg button` | `@media (max-width: 1100px)` | 2 |
| <a id="u-cf4eddd040"></a>L398 | `.mk-form input` | `@media (max-width: 1100px)` | 1 |
| <a id="u-d0556734c0"></a>L399 | `.mk-estimate` | `@media (max-width: 1100px)` | 1 |

#### <a id="u-b938b07ff3"></a>L402–475 · 手机：列表与详情两级

760px 以下：去掉面板边框，按 `is-detail` 和 `tab-quotes` 分成列表与详情两级；列表行改为四列并给涨跌幅加底色，详情页图表高度随屏幕变化。末尾处理减少动态效果。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8403571779"></a>L403–469 | `@media (max-width: 760px)` |  | 57 条子规则 |
| <a id="u-46b6101448"></a>L404 | `.market-view` | `@media (max-width: 760px)` | 5 |
| <a id="u-5a7e250c0c"></a>L405 | `.market-view .panel:not(.mk-ticket)` | `@media (max-width: 760px)` | 5 |
| <a id="u-1e79cb902e"></a>L406 | `.mk-only-phone` | `@media (max-width: 760px)` | 1 |
| <a id="u-f1deacfd90"></a>L407–412 | `.mk-main.panel, .mk-trade-bar, .market-view:not(.tab-quotes) .mk-board, .market-view.tab-quotes .mk-panel-body, .market-view.is-detail .mk-board, .market-view.is-detail .mk-panel` | `@media (max-width: 760px)` | 1 |
| <a id="u-2f3e75166a"></a>L415 | `.mk-tabs` | `@media (max-width: 760px)` | 1 |
| <a id="u-d240ffecbd"></a>L416 | `.mk-tabs [role="tab"]` | `@media (max-width: 760px)` | 2 |
| <a id="u-139eeb746c"></a>L417 | `.mk-tabs .link-btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-823739e096"></a>L418 | `.mk-brief` | `@media (max-width: 760px)` | 4 |
| <a id="u-104a3e7890"></a>L419 | `.mk-brief strong` | `@media (max-width: 760px)` | 1 |
| <a id="u-6624d3abe8"></a>L420 | `.mk-board-bar` | `@media (max-width: 760px)` | 1 |
| <a id="u-ccc85c160e"></a>L421 | `.mk-chips button` | `@media (max-width: 760px)` | 4 |
| <a id="u-fd9dea6436"></a>L422–423 | `.mk-cols, .mk-symbol` | `@media (max-width: 760px)` | 3 |
| <a id="u-807aa039fa"></a>L424 | `.mk-cols` | `@media (max-width: 760px)` | 1 |
| <a id="u-5afc7fb7f7"></a>L425 | `.mk-cols span` | `@media (max-width: 760px)` | 4 |
| <a id="u-29755595fa"></a>L426 | `.mk-symbol` | `@media (max-width: 760px)` | 5 |
| <a id="u-33dd9357ba"></a>L427 | `.mk-symbol.active` | `@media (max-width: 760px)` | 2 |
| <a id="u-7a980fe3ef"></a>L428 | `.mk-symbol-change` | `@media (max-width: 760px)` | 7 |
| <a id="u-0bf95e252a"></a>L429 | `.mk-symbol[data-tone="up"] .mk-symbol-change` | `@media (max-width: 760px)` | 1 |
| <a id="u-5877141d16"></a>L430 | `.mk-symbol[data-tone="down"] .mk-symbol-change` | `@media (max-width: 760px)` | 1 |
| <a id="u-af54fbeb90"></a>L431 | `.mk-symbol[data-tone="flat"] .mk-symbol-change` | `@media (max-width: 760px)` | 1 |
| <a id="u-beb2969683"></a>L432 | `.mk-list` | `@media (max-width: 760px)` | 1 |
| <a id="u-17dbc2d48a"></a>L433 | `.mk-account` | `@media (max-width: 760px)` | 6 |
| <a id="u-1a6d4a116b"></a>L434 | `.mk-account b` | `@media (max-width: 760px)` | 1 |
| <a id="u-a3af7227b5"></a>L435 | `.mk-cells` | `@media (max-width: 760px)` | 4 |
| <a id="u-3f18bfb842"></a>L436 | `.mk-cells div` | `@media (max-width: 760px)` | 3 |
| <a id="u-65f490cd4f"></a>L437 | `.mk-cells dd` | `@media (max-width: 760px)` | 1 |
| <a id="u-c1661d799f"></a>L438 | `.mk-cells .wide` | `@media (max-width: 760px)` | 1 |
| <a id="u-79cc670fff"></a>L439 | `.mk-row-actions` | `@media (max-width: 760px)` | 1 |
| <a id="u-46c8790e68"></a>L440 | `.mk-row-actions .btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-653c0396ee"></a>L441 | `.mk-ranks` | `@media (max-width: 760px)` | 2 |
| <a id="u-acc37750ee"></a>L444 | `.market-view.is-detail` | `@media (max-width: 760px)` | 1 |
| <a id="u-216295f354"></a>L445 | `.market-view.is-detail .mk-main` | `@media (max-width: 760px)` | 1 |
| <a id="u-34e3947928"></a>L446 | `.market-view.is-detail .mk-trade-bar` | `@media (max-width: 760px)` | 1 |
| <a id="u-2d970f4634"></a>L447 | `.mk-trade-bar .btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-82bb62c405"></a>L448 | `.mk-back` | `@media (max-width: 760px)` | 2 |
| <a id="u-5c095362db"></a>L449 | `.mk-title` | `@media (max-width: 760px)` | 1 |
| <a id="u-5c9be3a94a"></a>L450 | `.mk-title h2` | `@media (max-width: 760px)` | 1 |
| <a id="u-1c1dc051ff"></a>L451 | `.mk-quote` | `@media (max-width: 760px)` | 4 |
| <a id="u-9bcaa150bc"></a>L452 | `.mk-last` | `@media (max-width: 760px)` | 3 |
| <a id="u-9625ef6af8"></a>L453 | `.mk-price` | `@media (max-width: 760px)` | 1 |
| <a id="u-d37ed36f94"></a>L454 | `.mk-stats` | `@media (max-width: 760px)` | 3 |
| <a id="u-b2c972b6e2"></a>L455 | `.mk-stats div` | `@media (max-width: 760px)` | 4 |
| <a id="u-324f89b89b"></a>L456 | `.mk-stats dd` | `@media (max-width: 760px)` | 2 |
| <a id="u-4ab9c4af83"></a>L457 | `.mk-tools` | `@media (max-width: 760px)` | 1 |
| <a id="u-0e3256c8e2"></a>L458 | `.mk-frames` | `@media (max-width: 760px)` | 3 |
| <a id="u-4b5cbc62d4"></a>L459 | `.mk-frames button` | `@media (max-width: 760px)` | 4 |
| <a id="u-e3d3201ac7"></a>L460 | `.mk-indicators` | `@media (max-width: 760px)` | 1 |
| <a id="u-a1443d456e"></a>L461 | `.mk-indicators button` | `@media (max-width: 760px)` | 2 |
| <a id="u-8678b78c10"></a>L462 | `.mk-indicators .mk-zoom` | `@media (max-width: 760px)` | 1 |
| <a id="u-e47ecc1489"></a>L463 | `.mk-indicators > i:last-of-type` | `@media (max-width: 760px)` | 2 |
| <a id="u-a55eb8f2dd"></a>L464 | `.mk-indicators .mk-max` | `@media (max-width: 760px)` | 1 |
| <a id="u-e388dd1d69"></a>L465 | `.mk-chart` | `@media (max-width: 760px)` | 1 |
| <a id="u-52eee9291e"></a>L466 | `.mk-mine` | `@media (max-width: 760px)` | 1 |
| <a id="u-5636751043"></a>L467 | `.mk-mine h3` | `@media (max-width: 760px)` | 2 |
| <a id="u-95655e257b"></a>L468 | `.market-view .mk-main.is-max` | `@media (max-width: 760px)` | 2 |
| <a id="u-d7f7e3d1d5"></a>L471–475 | `@media (prefers-reduced-motion: reduce)` |  | 2 条子规则 |
| <a id="u-aec148a266"></a>L472 | `.mk-flash.on` | `@media (prefers-reduced-motion: reduce)` | 1 |
| <a id="u-29ef68591f"></a>L473–474 | `.market-view .mk-ticket.panel, .mk-crowd-bar i` | `@media (prefers-reduced-motion: reduce)` | 1 |

### `public/_v024/minigames/pass/reveal.css` <a id="f-b22b48b1ea"></a>

> 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手机压缩上下两条。类名以 `rv-`、`hb-`、`spot-` 开头。

- 类型 css · 180 行 · 12,141 字节 · blob `11bef15d75` · 解析：postcss · 索引单元 128
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7)

#### <a id="u-6ec112a39a"></a>L1 · 开盒动画：外壳、3D 盒子的光晕与撕条提示、十连 / 百连的盒墙。

文件开头的说明注释，没有样式。

#### <a id="u-6489a7f7eb"></a>L3–53 · 外壳

全屏外壳 `.rv` 的布局：顶部标题、声音和跳过按钮，一行星级统计，中间舞台，底部提示和主按钮，提示里的星级按品质着色、棱彩版是彩虹渐变字；还定义各品质和棱彩版的光色 `--g`；整个界面禁止选中文字，免得拖动时变成拖拽选区。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b99321fc50"></a>L4–17 | `.rv` |  | 12 |
| <a id="u-db3b90d777"></a>L18 | `.rv .r-common` |  | 1 |
| <a id="u-b314242023"></a>L19 | `.rv .r-rare` |  | 1 |
| <a id="u-662739b996"></a>L20 | `.rv .r-epic` |  | 1 |
| <a id="u-c952382483"></a>L21 | `.rv .r-legendary` |  | 1 |
| <a id="u-a6b7257d58"></a>L22 | `.rv .r-ultimate` |  | 1 |
| <a id="u-f0bf5af1e5"></a>L23 | `.rv .prism` |  | 1 |
| <a id="u-1ec66059c7"></a>L24–26 | `.rv-bar, .rv-tally, .rv-foot` |  | 3 |
| <a id="u-3facb06b47"></a>L27 | `.rv-bar` |  | 4 |
| <a id="u-912e374f42"></a>L28 | `.rv-bar p` |  | 5 |
| <a id="u-c34227bf9f"></a>L29 | `.rv-bar strong` |  | 3 |
| <a id="u-ef44de58fb"></a>L30–31 | `.rv-bar small, .rv-tip small` |  | 2 |
| <a id="u-6e3daec495"></a>L32–33 | `.rv-sound, .rv-skip` |  | 11 |
| <a id="u-852e8de9d0"></a>L34 | `.rv-sound` |  | 1 |
| <a id="u-d12de4560c"></a>L35 | `.rv-tally` |  | 5 |
| <a id="u-29d203d80c"></a>L36 | `.rv-tally:empty` |  | 1 |
| <a id="u-2564846b70"></a>L37 | `.rv-tally span` |  | 3 |
| <a id="u-d1615799cb"></a>L38 | `.rv-tally i` |  | 4 |
| <a id="u-47efb7a375"></a>L39 | `.rv-tally b` |  | 1 |
| <a id="u-455c76ec5b"></a>L40 | `.rv-stage` |  | 5 |
| <a id="u-a5734cf642"></a>L41 | `.rv-foot` |  | 6 |
| <a id="u-ee0a010d01"></a>L42 | `.rv-tip` |  | 8 |
| <a id="u-e31f7583ad"></a>L43 | `.rv-tip small` |  | 1 |
| <a id="u-5ee71006bb"></a>L44–45 | `.rv-tip b, .spot-card p b` |  | 2 |
| <a id="u-80953803af"></a>L46–47 | `.rv-tip b.prism, .spot-card p b.prism` |  | 4 |
| <a id="u-1020f2d0c9"></a>L48–49 | `.rv-tip em, .spot-card em` |  | 6 |
| <a id="u-6128f7c14d"></a>L50–51 | `.rv .rv-next, .rv .rv-next:hover` |  | 6 |
| <a id="u-b6f4ab4c50"></a>L52 | `.rv-next:disabled` |  | 1 |
| <a id="u-88c32f6535"></a>L53 | `@keyframes rv-in` |  | 1 条子规则 |
| <a id="u-476a641ab1"></a>L53 | `from` | `@keyframes rv-in` | 1 |

#### <a id="u-12529e46c5"></a>L55–63 · 连抽逐张翻开时的进度：十张以内是一排小卡槽，更多时是一条进度条。

连抽进度条 `.rv-track`，只在逐张翻开（`dealing`）阶段显示：十张以内是一排小卡槽，翻开的放上缩略图并用品质色描边；更多时是一条细进度条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-66288f109a"></a>L56 | `.rv-track` |  | 7 |
| <a id="u-2c9031e832"></a>L57 | `.rv-track:empty` |  | 1 |
| <a id="u-d7ea956515"></a>L58 | `.rv[data-phase="dealing"] .rv-track` |  | 1 |
| <a id="u-bab6752970"></a>L59 | `.rv-track i` |  | 6 |
| <a id="u-a5f0f4cddf"></a>L60 | `.rv-track .on` |  | 2 |
| <a id="u-918d2f37ce"></a>L61 | `.rv-track img` |  | 4 |
| <a id="u-44f3acee61"></a>L62 | `.rv-track.bar` |  | 5 |
| <a id="u-0427d25cac"></a>L63 | `.rv-track.bar b` |  | 5 |

#### <a id="u-9520048fe2"></a>L65 · 3D 画布与品质光晕

小节标题，样式在紧接着的下一段。

#### <a id="u-36236d0a77"></a>L66–89 · 上下边缘淡出，盒子滑出画面和挂带伸出画面时不会被切出一条直线。

3D 画布容器 `.rv-view`（上下边缘淡出）和品质光晕 `.rv-aura`：开盒蓄势时亮起并呼吸，出卡后收起（普通卡留一点微光），传说另有旋转金光，6 星是旋转红光。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a53118784f"></a>L67 | `.rv-view` |  | 6 |
| <a id="u-313f257cb9"></a>L68 | `.rv-view:active` |  | 1 |
| <a id="u-85819e68c6"></a>L69 | `.rv-view canvas` |  | 3 |
| <a id="u-b3da11b4d2"></a>L70 | `.rv-aura` |  | 5 |
| <a id="u-ef426ec724"></a>L71 | `.rv-aura.on` |  | 1 |
| <a id="u-cc5dafadca"></a>L72 | `.rv-aura.rest` |  | 2 |
| <a id="u-4b7d0484a2"></a>L73 | `.rv-aura.rest.r-common` |  | 1 |
| <a id="u-3ad22393af"></a>L74 | `.rv-aura.r-common` |  | 2 |
| <a id="u-76ed0b423d"></a>L75 | `.rv-aura.r-rare` |  | 2 |
| <a id="u-054108fdb9"></a>L76 | `.rv-aura.r-epic` |  | 2 |
| <a id="u-f591766da7"></a>L77 | `.rv-aura.r-legendary` |  | 2 |
| <a id="u-4106eee2c0"></a>L78 | `.rv-aura.r-ultimate` |  | 2 |
| <a id="u-d7298043be"></a>L79–80 | `.rv-aura::before, :is(.rv-aura.r-legendary, .rv-aura.r-ultimate)::after` |  | 5 |
| <a id="u-0191a36f0b"></a>L81–88 | `.rv-aura::before` |  | 6 |
| <a id="u-aacf75a303"></a>L89 | `:is(.rv-aura.r-legendary, .rv-aura.r-ultimate)::after` |  | 4 |

#### <a id="u-545dd11799"></a>L91–95 · 光芒图是金色的，6 星转成红色，棱彩版退成银白。

光芒图本来是金色的：6 星用滤镜转成红色，棱彩版退成银白；撕盒时的光晕 `.rv-aura` 和放大亮相 `.spot-card` 都用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8c13385654"></a>L92–93 | `.rv-aura.r-ultimate::after, .spot-card.r-ultimate::before` |  | 1 |
| <a id="u-6c3bfc2195"></a>L94–95 | `.rv-aura.prism::after, .spot-card.prism::before` |  | 1 |

#### <a id="u-d4af6aa3f0"></a>L97–102 · 撕条提示：跟着盒顶易撕条的位置走，从右端往左滑过去。坐标由 reveal.js 每帧写入。

撕封条的手势提示 `.rv-hint`：只在 `data-phase="sealed"` 时显示，圆点从易撕条右端往左滑，旁边写「按住往左撕」。位置 `--x` / `--y` 和滑动距离 `--run` 由 `reveal.js` 的 `seam` 回调写入。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-dcfa3b6c40"></a>L98 | `.rv-hint` |  | 9 |
| <a id="u-97992bec8a"></a>L99 | `.rv[data-phase="sealed"] .rv-hint` |  | 1 |
| <a id="u-225654d54e"></a>L100 | `.rv-hint i` |  | 9 |
| <a id="u-bd65cec6a8"></a>L101 | `.rv-hint span` |  | 7 |
| <a id="u-bc7e6233f9"></a>L102 | `@keyframes rv-swipe` |  | 4 条子规则 |
| <a id="u-d1469b9ac6"></a>L102 | `0%, 8%` | `@keyframes rv-swipe` | 2 |
| <a id="u-18ea5245d0"></a>L102 | `20%` | `@keyframes rv-swipe` | 1 |
| <a id="u-e0dbf2b492"></a>L102 | `68%` | `@keyframes rv-swipe` | 2 |
| <a id="u-80a53a84c3"></a>L102 | `84%, 100%` | `@keyframes rv-swipe` | 2 |

#### <a id="u-1b0123f0ab"></a>L104–153 · 十连 / 百连：盒墙

盒墙 `.rv-wall`：按舞台宽高算出盒宽 `--w`，使整面墙放得下。百连横屏 20×5、竖屏 10×10；十连（`.few`）横屏 5×2、竖屏 4 列；单张（`.one`）只放一盒。`.hb` 是一个盒子，由光晕 `.hb-halo`、盒面 `.hb-pack`、卡面 `.hb-face` 组成；右上角的 `.hb-style` 是特殊款式的 ✦ 标记；`.opened` 时封条飞出、盒子落下、卡面升起，光晕强弱随品质变化。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ddc2260bef"></a>L105–125 | `.rv-wall` |  | 18 |
| <a id="u-de3c849a9f"></a>L126 | `.rv-wall.few` |  | 5 |
| <a id="u-55e96ad525"></a>L127 | `.rv-wall.one` |  | 3 |
| <a id="u-bb3331a057"></a>L128–131 | `@container (max-aspect-ratio: 1/1)` |  | 2 条子规则 |
| <a id="u-86fdbb33af"></a>L129 | `.rv-wall` | `@container (max-aspect-ratio: 1/1)` | 5 |
| <a id="u-0dc2bbff14"></a>L130 | `.rv-wall.few` | `@container (max-aspect-ratio: 1/1)` | 3 |
| <a id="u-1c8f3dcf2c"></a>L132 | `.hb` |  | 11 |
| <a id="u-dd8619c84c"></a>L133–134 | `.hb-pack, .hb-face` |  | 4 |
| <a id="u-191b3619be"></a>L135 | `.hb-pack i` |  | 3 |
| <a id="u-a8611a1104"></a>L136 | `.hb-pack i:first-child` |  | 2 |
| <a id="u-3d9a15777b"></a>L137 | `.hb-pack i:last-child` |  | 1 |
| <a id="u-b47f3653be"></a>L138 | `.hb-halo` |  | 8 |
| <a id="u-7a166a8113"></a>L139 | `.opened.r-rare .hb-halo` |  | 1 |
| <a id="u-011e2b5b25"></a>L140 | `.opened.r-epic .hb-halo` |  | 1 |
| <a id="u-087ab11ff4"></a>L141 | `.opened:is(.r-legendary, .r-ultimate) .hb-halo` |  | 2 |
| <a id="u-2caa1dc02d"></a>L142–144 | `@media (hover: hover)` |  | 1 条子规则 |
| <a id="u-455fe6d8f1"></a>L143 | `.hb:not(.opened):hover .hb-pack` | `@media (hover: hover)` | 1 |
| <a id="u-8fd1b99a79"></a>L145 | `.hb-face` |  | 4 |
| <a id="u-8e283fbcbc"></a>L146 | `.hb-face img` |  | 4 |
| <a id="u-5a1374dc75"></a>L147 | `.hb-new` |  | 9 |
| <a id="u-ca24a3e71a"></a>L148 | `.hb-name` |  | 11 |
| <a id="u-8e29f66865"></a>L149 | `.hb-style` |  | 7 |
| <a id="u-bc73f89810"></a>L150 | `.opened .hb-face` |  | 2 |
| <a id="u-8237d4aa88"></a>L151 | `.opened .hb-name` |  | 1 |
| <a id="u-7da1b0f9b5"></a>L152 | `.opened .hb-pack` |  | 2 |
| <a id="u-fa1dfc7ab2"></a>L153 | `.opened .hb-pack i:first-child` |  | 1 |

#### <a id="u-f39c8e03c8"></a>L155–164 · 放大亮相

把单张卡放大到舞台中间的 `.rv-spot` 与 `.spot-card`，传说背后有旋转金光，6 星是红光；带 `hold` 时可点击关闭。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8d0ada0590"></a>L156 | `.rv-spot` |  | 9 |
| <a id="u-7365c05304"></a>L157 | `.rv-spot.show` |  | 1 |
| <a id="u-db4d3c4e25"></a>L158 | `.rv-spot.show.hold` |  | 2 |
| <a id="u-50ae0f10ed"></a>L159 | `.spot-card` |  | 6 |
| <a id="u-86ba2cdbe8"></a>L160 | `.spot-face` |  | 5 |
| <a id="u-0e2195ee19"></a>L161 | `.spot-face img` |  | 5 |
| <a id="u-e55f737de7"></a>L162 | `.spot-card:is(.r-legendary, .r-ultimate)::before` |  | 10 |
| <a id="u-750471795c"></a>L163 | `.spot-card p` |  | 7 |
| <a id="u-da9a2a4792"></a>L164 | `.spot-card small` |  | 4 |

#### <a id="u-f08d812e25"></a>L166–172 · 关键帧

盒墙和光晕用到的关键帧，都以 `hb-` 开头：呼吸、旋转、卡面升起、放大、封条飞出和盒子落下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-366f3af239"></a>L167 | `@keyframes hb-pulse` |  | 2 条子规则 |
| <a id="u-52fa2da9b4"></a>L167 | `from` | `@keyframes hb-pulse` | 1 |
| <a id="u-e1ae38c014"></a>L167 | `to` | `@keyframes hb-pulse` | 1 |
| <a id="u-e5c719778a"></a>L168 | `@keyframes hb-spin` |  | 1 条子规则 |
| <a id="u-cf4f28a6a4"></a>L168 | `to` | `@keyframes hb-spin` | 1 |
| <a id="u-e418718b51"></a>L169 | `@keyframes hb-rise` |  | 1 条子规则 |
| <a id="u-91206648f9"></a>L169 | `from` | `@keyframes hb-rise` | 2 |
| <a id="u-86fea8e8ea"></a>L170 | `@keyframes hb-pop` |  | 1 条子规则 |
| <a id="u-2e95285651"></a>L170 | `from` | `@keyframes hb-pop` | 2 |
| <a id="u-ec30d821a1"></a>L171 | `@keyframes hb-strip` |  | 1 条子规则 |
| <a id="u-94c638675e"></a>L171 | `to` | `@keyframes hb-strip` | 2 |
| <a id="u-2966cab1f6"></a>L172 | `@keyframes hb-drop` |  | 1 条子规则 |
| <a id="u-c430a8cb2a"></a>L172 | `to` | `@keyframes hb-drop` | 2 |

#### <a id="u-961ef747ba"></a>L174–180 · 横屏手机：压缩上下两条，把高度留给舞台。

横屏手机上压缩顶部和底部、缩小进度卡槽，把高度留给舞台。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e01c7207e7"></a>L175–180 | `@media (orientation: landscape) and (max-height: 520px)` |  | 4 条子规则 |
| <a id="u-f9ae59df81"></a>L176 | `.rv-bar` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |
| <a id="u-7604228c5a"></a>L177 | `.rv-foot` | `@media (orientation: landscape) and (max-height: 520px)` | 2 |
| <a id="u-42701606ab"></a>L178 | `.rv-next` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |
| <a id="u-35f6702a08"></a>L179 | `.rv-track i` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |

### `public/_v024/minigames/pass/showcase.css` <a id="f-3ebf5c792a"></a>

> 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。

- 类型 css · 36 行 · 3,868 字节 · blob `e319c874bf` · 解析：postcss · 索引单元 33
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)
- 引用：[`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

#### <a id="u-e6d64c2c6d"></a>L1–36 · 公开展示页（showcase.html），明暗跟随系统。Pass Print 等字体给立体卡背的印刷字用。

公开展示页的全部样式：四种印刷字体的声明；明暗两组颜色变量跟随系统；页眉、居中的展示卡（卡面带品质色光晕）、头像与说明文字和两个按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bd798c9e25"></a>L2 | `@font-face` |  | 4 条子规则 |
| <a id="u-965dd0aa91"></a>L3 | `@font-face` |  | 4 条子规则 |
| <a id="u-ece68c1ba2"></a>L4 | `@font-face` |  | 4 条子规则 |
| <a id="u-828a8d7f6b"></a>L5 | `@font-face` |  | 4 条子规则 |
| <a id="u-b9d1a0f9d8"></a>L6 | `:root` |  | 7 |
| <a id="u-44434ad612"></a>L7–9 | `@media (prefers-color-scheme: dark)` |  | 1 条子规则 |
| <a id="u-8670cb67fd"></a>L8 | `:root` | `@media (prefers-color-scheme: dark)` | 6 |
| <a id="u-969bec16ff"></a>L10 | `*` |  | 1 |
| <a id="u-3124fc06e1"></a>L11 | `body` |  | 7 |
| <a id="u-dcdf570e7d"></a>L12 | `.showcase-shell` |  | 3 |
| <a id="u-f93829c2c3"></a>L13 | `.showcase-brand` |  | 4 |
| <a id="u-995a38a4fa"></a>L14 | `.showcase-brand a` |  | 3 |
| <a id="u-312276e534"></a>L15 | `.showcase-mark` |  | 4 |
| <a id="u-47e8204ecc"></a>L16 | `.showcase-label` |  | 4 |
| <a id="u-ffb84fb50f"></a>L17 | `.showcase-content` |  | 4 |
| <a id="u-b3ea19108a"></a>L18–19 | `.showcase-loading, .showcase-error` |  | 3 |
| <a id="u-2918a6e464"></a>L20 | `.showcase-error strong` |  | 4 |
| <a id="u-1adea5141e"></a>L21 | `.showcase-card` |  | 5 |
| <a id="u-48c42d313a"></a>L22–23 | `.showcase-card p, .showcase-card h1` |  | 1 |
| <a id="u-0de6cba648"></a>L24 | `.showcase-art` |  | 11 |
| <a id="u-eba4bda97d"></a>L25 | `.showcase-art:hover` |  | 1 |
| <a id="u-f55efaa859"></a>L26 | `.showcase-art img` |  | 4 |
| <a id="u-ae7b96114e"></a>L27 | `.showcase-kicker` |  | 5 |
| <a id="u-54a1fe2b14"></a>L28 | `.avatar` |  | 11 |
| <a id="u-7fa96c6c77"></a>L29 | `.avatar img` |  | 5 |
| <a id="u-e4c1172800"></a>L30 | `.showcase-card h1` |  | 2 |
| <a id="u-c48ace8a06"></a>L31 | `.showcase-details` |  | 5 |
| <a id="u-0c65e153f2"></a>L32 | `.showcase-details b` |  | 1 |
| <a id="u-8ceb0f0800"></a>L33 | `.showcase-details > *` |  | 1 |
| <a id="u-066a7a47ce"></a>L34 | `.showcase-actions` |  | 3 |
| <a id="u-fc0aa2f979"></a>L35 | `.showcase-button` |  | 11 |
| <a id="u-cc32e031fb"></a>L36 | `.showcase-button.secondary` |  | 4 |

### `public/_v024/minigames/pass/style.css` <a id="f-a56c69a095"></a>

> 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3D 检视器各有自己的样式文件。前半部分定义明暗两套配色变量和镭射渐变 `--foil`，以及表单、按钮、顶栏、公告、小卡片 `.pass-tile`、图鉴、弹窗与提示的基础样式。后半部分是主界面锁定滚动的布局、全屏按钮、手机与横屏适配，以及图鉴和个人展示面板。抽卡页样式在 `draw.css`，不在这里。

- 类型 css · 1,006 行 · 32,520 字节 · blob `75aee13676` · 解析：postcss · 索引单元 342
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-003a1fb057"></a>L1–88 · (文件开头)

全局设计变量与基础重置。`:root` 是冷灰深色方案（`--bg`、`--panel`、`--line`、`--text`、`--accent`、`--btn-*`、`--toast-*` 等），以及不随主题变化的镭射渐变 `--foil`、数字字体 `--display`、品牌宋体 `--serif` 和印章色 `--seal`；浅色主题把同名变量换成浅灰底白面板的方案。`--accent` 是中性强调色：深色下近白，亮色下近黑。另含盒模型、中文字体栈、`.hidden` 和 2px `--accent` 焦点描边。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-81aceb6579"></a>L1–34 | `:root` |  | 31 |
| <a id="u-6f5e17a2e8"></a>L36–63 | `body` |  | 26 |
| <a id="u-af898941f1"></a>L65 | `*` |  | 2 |
| <a id="u-d781be7641"></a>L67–75 | `html, body` |  | 7 |
| <a id="u-658bda499b"></a>L77 | `body` |  | 2 |
| <a id="u-15ab9da614"></a>L79 | `button, input, select` |  | 1 |
| <a id="u-461d6252ba"></a>L80 | `button` |  | 1 |
| <a id="u-d2fa285913"></a>L81 | `.hidden` |  | 1 |
| <a id="u-8ac45e62e2"></a>L83–88 | `button:focus-visible, input:focus-visible, select:focus-visible` |  | 2 |

#### <a id="u-2da938d157"></a>L90–124 · 启动与登录

启动页 `.boot` 的整屏居中布局、品牌字 `.brand-mark`，以及表单 `.auth-form` 的标签、输入框和错误提示 `.form-error`。登录页的整体布局在 `ui.css` 的同名段落。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-670cb68f92"></a>L92–99 | `.boot` |  | 6 |
| <a id="u-2e4cf163a3"></a>L100 | `.boot .brand-mark` |  | 1 |
| <a id="u-9e1ac0bf23"></a>L101 | `.boot-note` |  | 3 |
| <a id="u-bfdd533c7a"></a>L103–109 | `.brand-mark` |  | 5 |
| <a id="u-f4155082a7"></a>L111 | `.auth-form` |  | 2 |
| <a id="u-13d29110d2"></a>L112 | `.auth-form label` |  | 3 |
| <a id="u-65fe436978"></a>L113–121 | `.auth-form input, .select-label select` |  | 6 |
| <a id="u-1204125f40"></a>L122 | `.auth-form input::placeholder` |  | 1 |
| <a id="u-d17b2fc290"></a>L123 | `.auth-form .btn` |  | 1 |
| <a id="u-0fe4128e08"></a>L124 | `.form-error` |  | 4 |

#### <a id="u-37175368b6"></a>L126–150 · buttons

通用按钮体系 `.btn`：边框/背景/文字全部取 `--btn-border`、`--btn-bg`、`--btn-text` 变量，圆角 10px，`:disabled` 时 `opacity: .36` 且 `cursor: not-allowed`。修饰类：`.primary`（`--accent` 实底 + `--accent-ink` 文字，hover 用 `filter: brightness(.96)`）、`.ghost`（透明底）、`.small`（紧凑尺寸、圆角 6px）、`.wide`（`width: 100%`）；登录表单、抽屉操作区和各弹窗的 `modal-actions` 都用它。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bed1847a73"></a>L128–137 | `.btn` |  | 8 |
| <a id="u-619836dc92"></a>L138 | `.btn:hover` |  | 2 |
| <a id="u-d7649b7250"></a>L139 | `.btn:disabled` |  | 2 |
| <a id="u-900cd4fc1c"></a>L140–145 | `.btn.primary` |  | 4 |
| <a id="u-4ad930d6c4"></a>L146 | `.btn.primary:hover` |  | 2 |
| <a id="u-b0d19dcf99"></a>L147 | `.btn.ghost` |  | 1 |
| <a id="u-753dd626f7"></a>L148 | `.btn.ghost:hover` |  | 1 |
| <a id="u-e302dbe18c"></a>L149 | `.btn.small` |  | 3 |
| <a id="u-2419e9d33b"></a>L150 | `.btn.wide` |  | 1 |

#### <a id="u-69d8a22dab"></a>L152–287 · 主界面外壳

主界面外壳：吸顶的 `.topbar`、品牌区 `.brand-lockup`、余额胶囊 `.balance-pill` 与点开后的 `.balance-popover`、内容区 `.content`、通用面板 `.panel` 和标题行 `.panel-head`、灰色小字 `.muted`。印章与缘元图标的最终外观在 `ui.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b59aa4d553"></a>L154–158 | `.game` |  | 3 |
| <a id="u-5c69c45076"></a>L160–171 | `.topbar` |  | 10 |
| <a id="u-7a1a60cbe1"></a>L172–178 | `.topbar-left, .topbar-right` |  | 4 |
| <a id="u-3fe490fff6"></a>L179 | `.topbar-right` |  | 1 |
| <a id="u-9693b0712d"></a>L181–186 | `.brand-lockup` |  | 4 |
| <a id="u-13cebee80a"></a>L187–199 | `.brand-logo` |  | 11 |
| <a id="u-6e38021207"></a>L200 | `.brand-text` |  | 1 |
| <a id="u-58a57809b3"></a>L201–207 | `.brand-sub` |  | 5 |
| <a id="u-8019040273"></a>L209 | `.balance-wrap` |  | 1 |
| <a id="u-76e4bb6cec"></a>L210–221 | `.balance-pill` |  | 10 |
| <a id="u-617104660a"></a>L222 | `.balance-pill:hover` |  | 1 |
| <a id="u-03a3381087"></a>L223 | `.balance-pill.open` |  | 1 |
| <a id="u-1e4f913d24"></a>L224–234 | `.coin-mark` |  | 9 |
| <a id="u-e69a9e0cc1"></a>L235 | `#balance` |  | 2 |
| <a id="u-809550279f"></a>L236–249 | `.balance-popover` |  | 12 |
| <a id="u-d382a06b3d"></a>L250–256 | `.balance-popover-label` |  | 5 |
| <a id="u-8d080dff56"></a>L257–264 | `.balance-popover-value` |  | 6 |
| <a id="u-0f2b00f662"></a>L266–268 | `.content` |  | 1 |
| <a id="u-b2571649b4"></a>L270 | `.view` |  | 1 |
| <a id="u-f85a952f7c"></a>L271–278 | `.panel` |  | 6 |
| <a id="u-eb25f25609"></a>L279–285 | `.panel-head` |  | 5 |
| <a id="u-3d586074bc"></a>L286 | `.panel h2` |  | 3 |
| <a id="u-5b942d1a9f"></a>L287 | `.muted` |  | 4 |

#### <a id="u-9b13b53357"></a>L288–373 · guide / home · 第1部分

首页基础样式：轮播 `.guide-carousel-viewport`/`.guide-carousel-track` 的拖动与翻页过渡（`app.js` 的 `showGuideSlide()` 写位移，拖动时加 `.dragging` 取消过渡），文字按钮 `.link-btn`，公告行 `.notice-row` 及标签 `.notice-tag`（三种 `kind-*` 类名来自 `noticeKindClass()`，现在配色相同），活动卡 `.event-card`，以及「更多」弹窗的 `.guide-more-item`。轮播每页的盒面样式在 `ui.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f03ba7e504"></a>L289–295 | `.guide-carousel-viewport` |  | 5 |
| <a id="u-4d4cac495f"></a>L296 | `.guide-carousel.dragging .guide-carousel-viewport` |  | 1 |
| <a id="u-001faae6b6"></a>L297–302 | `.guide-carousel-track` |  | 4 |
| <a id="u-45961a57f4"></a>L303 | `.guide-carousel.dragging .guide-carousel-track` |  | 1 |
| <a id="u-2f1b202273"></a>L304–311 | `.link-btn` |  | 6 |
| <a id="u-0134fd3521"></a>L312 | `.link-btn:hover` |  | 1 |
| <a id="u-6966ea432b"></a>L313 | `.notice-list` |  | 1 |
| <a id="u-9450df864f"></a>L314–327 | `.notice-row` |  | 12 |
| <a id="u-b33889261e"></a>L328 | `.notice-row:first-child` |  | 1 |
| <a id="u-d6feee4833"></a>L329 | `.notice-row:hover` |  | 1 |
| <a id="u-24e7601a64"></a>L330–337 | `.notice-tag` |  | 6 |
| <a id="u-fa109e45e7"></a>L338 | `.notice-tag.kind-announce` |  | 2 |
| <a id="u-1916bb06ed"></a>L339 | `.notice-tag.kind-update` |  | 2 |
| <a id="u-7441363630"></a>L340 | `.notice-tag.kind-activity` |  | 2 |
| <a id="u-9314e8551f"></a>L341 | `.notice-title` |  | 5 |
| <a id="u-0f9e577bbe"></a>L342 | `.notice-date` |  | 3 |
| <a id="u-1aaba4dedb"></a>L343 | `.event-list` |  | 2 |
| <a id="u-6747b0c4d0"></a>L344–355 | `.event-card` |  | 10 |
| <a id="u-76b4db57f9"></a>L356 | `.event-card:hover` |  | 2 |
| <a id="u-65eb985b16"></a>L357–366 | `.event-badge` |  | 8 |
| <a id="u-b46216bad7"></a>L367 | `.event-card strong` |  | 1 |
| <a id="u-8a0a57093d"></a>L368 | `.event-card > span:last-child` |  | 3 |
| <a id="u-fd00f4b8da"></a>L369 | `.guide-more-list` |  | 2 |
| <a id="u-1e26c82f1a"></a>L370 | `.guide-more-item` |  | 4 |
| <a id="u-0f722d0f15"></a>L371 | `.guide-more-head` |  | 5 |
| <a id="u-4fad66a8f1"></a>L372 | `.guide-more-head strong` |  | 1 |
| <a id="u-63f44847c6"></a>L373 | `.guide-more-head .notice-date` |  | 1 |

#### <a id="u-a90da21bde"></a>L374 · guide / home · 第2部分

「更多」弹窗里公告正文段落 `.guide-more-item p` 的灰色小字样式，内容由 `openGuideMore()` 渲染。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-edc5219f87"></a>L374 | `.guide-more-item p` |  | 4 |

#### <a id="u-4c95640ec4"></a>L376–421 · 抽卡结果与仓库：同一种小卡片，字直接排在卡面下面，不再套框

抽卡结果和仓库共用的网格与小卡片 `.pass-tile`：上面是卡面 `.art`（带「新」标、特殊款式名角标 `.tile-finish` 和回收金额），下面依次是单行名称、星级、磨损等级与钢印号，按下时卡面略缩；还有品质标签 `.rarity` 的颜色和空态 `.empty`。屏幕外的卡片延后渲染。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0629fff7ae"></a>L377–378 | `.result-grid, .inventory-list` |  | 3 |
| <a id="u-8db52720f2"></a>L379–384 | `.art` |  | 4 |
| <a id="u-b19de5c5f2"></a>L385 | `.art img` |  | 4 |
| <a id="u-d637af85d3"></a>L386–394 | `.badge` |  | 7 |
| <a id="u-d5eded4302"></a>L395 | `.rarity.common` |  | 1 |
| <a id="u-59af091dd6"></a>L396 | `.rarity.rare` |  | 1 |
| <a id="u-178ca76257"></a>L397 | `.rarity.epic` |  | 1 |
| <a id="u-f3b9e9f624"></a>L398 | `.rarity.legendary` |  | 1 |
| <a id="u-4ee9530e17"></a>L399 | `.rarity.ultimate` |  | 1 |
| <a id="u-32fb28fff8"></a>L400–410 | `.tag-new` |  | 9 |
| <a id="u-939b3cd315"></a>L411 | `.pass-tile` |  | 4 |
| <a id="u-215f856e1d"></a>L412 | `.pass-tile .art` |  | 3 |
| <a id="u-00d082d9ff"></a>L413 | `.pass-tile:active .art` |  | 1 |
| <a id="u-d87b4b7c87"></a>L414 | `.pass-tile:focus-visible` |  | 3 |
| <a id="u-f728b9f790"></a>L415 | `.pass-tile h3` |  | 8 |
| <a id="u-a09780b59f"></a>L416 | `.pass-tile p` |  | 8 |
| <a id="u-069cbdf879"></a>L417 | `.pass-tile p b` |  | 2 |
| <a id="u-258df58f7e"></a>L418 | `.pass-tile .tile-serial` |  | 3 |
| <a id="u-6560235415"></a>L419 | `.tile-finish` |  | 10 |
| <a id="u-b27e3bfa85"></a>L420 | `.tile-sold` |  | 9 |
| <a id="u-6d65a6e869"></a>L421 | `.empty` |  | 4 |

#### <a id="u-6433c64c66"></a>L423–497 · collection

图鉴的下拉 `.select-label` 与 `.collection-grid`（这里的多列栅格会被后面卡面段落改成单列），以及几个共用小件：弹窗关闭按钮 `.icon-btn`、「我的」页账号文字 `.account-status`/`.player-line`、深色模式开关 `.theme-switch`。另有切换主题时全屏闪过的 `.theme-wash` 及其关键帧（`app.js` 加 `.active` 触发），和主界面各块的颜色过渡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b6aae07d16"></a>L424 | `.select-label` |  | 5 |
| <a id="u-d8df92b4f9"></a>L425 | `.select-label select` |  | 1 |
| <a id="u-f055d41302"></a>L426–430 | `.collection-grid` |  | 3 |
| <a id="u-84ab5ce0fa"></a>L431–439 | `.icon-btn` |  | 7 |
| <a id="u-a9571f99fb"></a>L440 | `.icon-btn:hover` |  | 1 |
| <a id="u-09c9df6834"></a>L441 | `.account-status` |  | 3 |
| <a id="u-1abf2b1937"></a>L442 | `.player-line` |  | 5 |
| <a id="u-c56b72babb"></a>L443–453 | `.theme-switch` |  | 9 |
| <a id="u-af9d206abd"></a>L454–464 | `.theme-switch-thumb` |  | 9 |
| <a id="u-f4fb90b26f"></a>L465 | `.theme-switch[aria-checked="true"]` |  | 2 |
| <a id="u-edbf63ca70"></a>L466 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |
| <a id="u-1adcf63b20"></a>L467–474 | `.theme-wash` |  | 6 |
| <a id="u-534af37cef"></a>L475–477 | `.theme-wash.active` |  | 1 |
| <a id="u-b78f22282b"></a>L478–482 | `@keyframes theme-wash` |  | 3 条子规则 |
| <a id="u-73d30365c1"></a>L479 | `0%` | `@keyframes theme-wash` | 1 |
| <a id="u-d48c0f65b0"></a>L480 | `30%` | `@keyframes theme-wash` | 1 |
| <a id="u-4051332346"></a>L481 | `100%` | `@keyframes theme-wash` | 1 |
| <a id="u-734b721fa7"></a>L483–486 | `@keyframes theme-pan` |  | 2 条子规则 |
| <a id="u-3b2a7b8615"></a>L484 | `0%` | `@keyframes theme-pan` | 1 |
| <a id="u-f5faca7b01"></a>L485 | `100%` | `@keyframes theme-pan` | 1 |
| <a id="u-743900751b"></a>L488 | `body.game-open` |  | 1 |
| <a id="u-24730b6ee4"></a>L489–497 | `body.game-open .game, body.game-open .topbar, body.game-open .panel, body.game-open .modal-card, body.game-open .balance-pill, body.game-open .event-card, body.game-open .notice-row` |  | 1 |

#### <a id="u-a97d93daf1"></a>L499–567 · modal / toast · 第1部分

通用弹窗与提示：`.modal` 遮罩、最宽 560px 且内部滚动的 `.modal-card`、标题行 `.modal-head`、按钮区 `.modal-actions` 和说明 `.modal-note`；自动售卖表单的 `.rule-group`/`.rule-row`/`.rule-hint`；概率表 `.odds-table` 与 `.odds-note`；底部居中的 `.toast` 及 `.error`/`.success` 两种边框文字色（由 `showToast()` 切换）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-544e604031"></a>L501–510 | `.modal` |  | 8 |
| <a id="u-900daafc5d"></a>L511–521 | `.modal-card` |  | 9 |
| <a id="u-af5fb6511d"></a>L522 | `.modal-head` |  | 5 |
| <a id="u-ef8a9d713e"></a>L523 | `.modal-head h3` |  | 2 |
| <a id="u-e0e1514955"></a>L524 | `.modal-actions` |  | 5 |
| <a id="u-9dd6a5e617"></a>L525 | `.modal-note` |  | 4 |
| <a id="u-9d043ad602"></a>L527 | `.rule-group` |  | 5 |
| <a id="u-e096a0c957"></a>L528 | `.rule-group-title` |  | 3 |
| <a id="u-f3f74f9956"></a>L529 | `.rule-row` |  | 7 |
| <a id="u-9578263b8a"></a>L530 | `.rule-label` |  | 3 |
| <a id="u-fca4bd6f6a"></a>L531–540 | `.rule-row input[type="number"], .rule-row input[type="text"]` |  | 7 |
| <a id="u-9555744eaf"></a>L541 | `.rule-row input[type="checkbox"]` |  | 3 |
| <a id="u-c57ae7628e"></a>L542 | `.rule-hint` |  | 4 |
| <a id="u-3180fb6da6"></a>L544 | `.odds-table` |  | 3 |
| <a id="u-22bdac3578"></a>L545 | `.odds-table th, .odds-table td` |  | 4 |
| <a id="u-9d2691df6e"></a>L546 | `.odds-table th` |  | 2 |
| <a id="u-7e519de969"></a>L547 | `.odds-table td:last-child, .odds-table th:last-child` |  | 1 |
| <a id="u-4e5e8716fb"></a>L548 | `.odds-note` |  | 4 |
| <a id="u-7cc2089ec2"></a>L550–565 | `.toast` |  | 14 |
| <a id="u-b73917d3a0"></a>L566 | `.toast.error` |  | 2 |
| <a id="u-83c779617c"></a>L567 | `.toast.success` |  | 2 |

#### <a id="u-8defae0e89"></a>L569–591 · modal / toast · 第2部分

通用界面的两档小屏适配：760px 以内收紧顶栏、印章、余额和面板内边距，隐藏 `.brand-sub`，`.panel-head` 改为纵向，图鉴下拉占满整行；520px 以内再缩小品牌字、印章、余额胶囊和缘元图标。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b73dc230fa"></a>L569–583 | `@media (max-width: 760px)` |  | 13 条子规则 |
| <a id="u-a8e35a9248"></a>L570 | `.topbar` | `@media (max-width: 760px)` | 2 |
| <a id="u-d6d579cb98"></a>L571 | `.topbar-left, .topbar-right` | `@media (max-width: 760px)` | 1 |
| <a id="u-87e08cd7c7"></a>L572 | `.brand-logo` | `@media (max-width: 760px)` | 4 |
| <a id="u-c0a86ff5de"></a>L573 | `.brand-mark` | `@media (max-width: 760px)` | 1 |
| <a id="u-582b6567db"></a>L574 | `.brand-sub` | `@media (max-width: 760px)` | 1 |
| <a id="u-d07549890b"></a>L575 | `.balance-pill` | `@media (max-width: 760px)` | 1 |
| <a id="u-a3e588e9a0"></a>L576 | `#balance` | `@media (max-width: 760px)` | 1 |
| <a id="u-36cf66d011"></a>L577 | `.content` | `@media (max-width: 760px)` | 1 |
| <a id="u-0b3b20aee3"></a>L578 | `.panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-81e6c00474"></a>L579 | `.panel-head` | `@media (max-width: 760px)` | 1 |
| <a id="u-1afddafe53"></a>L580 | `.collection-grid` | `@media (max-width: 760px)` | 1 |
| <a id="u-68eba6d456"></a>L581 | `.select-label` | `@media (max-width: 760px)` | 1 |
| <a id="u-c361fb9cda"></a>L582 | `.select-label select` | `@media (max-width: 760px)` | 1 |
| <a id="u-8516e830e6"></a>L585–591 | `@media (max-width: 520px)` |  | 5 条子规则 |
| <a id="u-ded93476a1"></a>L586 | `.brand-mark` | `@media (max-width: 520px)` | 1 |
| <a id="u-3e0dfbfbcb"></a>L587 | `.brand-logo` | `@media (max-width: 520px)` | 4 |
| <a id="u-11523d5629"></a>L588 | `.balance-pill` | `@media (max-width: 520px)` | 2 |
| <a id="u-36c9897742"></a>L589 | `.coin-mark` | `@media (max-width: 520px)` | 3 |
| <a id="u-5de67d2ff1"></a>L590 | `#balance` | `@media (max-width: 520px)` | 1 |

#### <a id="u-5793f89912"></a>L593–629 · dark theme (default)

深色主题：`body.theme-dark` 把配色变量换回与 `:root` 相同的冷灰深色值，登录页和游戏内都适用；游戏内再给五档星级标签换成更亮的颜色。`theme-dark` 由 `applyTheme()` 切换。段尾两条让顶栏左对齐、右侧按钮组靠右，不限主题。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bd8bc6d774"></a>L594–622 | `body.theme-dark` |  | 27 |
| <a id="u-40f836d6d7"></a>L623 | `body.game-open.theme-dark .rarity.common` |  | 1 |
| <a id="u-e7d4ff4301"></a>L624 | `body.game-open.theme-dark .rarity.rare` |  | 1 |
| <a id="u-b78406d09f"></a>L625 | `body.game-open.theme-dark .rarity.epic` |  | 1 |
| <a id="u-f44844b629"></a>L626 | `body.game-open.theme-dark .rarity.legendary` |  | 1 |
| <a id="u-f4ed9d4431"></a>L627 | `body.game-open.theme-dark .rarity.ultimate` |  | 1 |
| <a id="u-aff0b1bad4"></a>L628 | `.topbar` |  | 1 |
| <a id="u-bb49caff48"></a>L629 | `.topbar-right` |  | 1 |

#### <a id="u-2a69cbb355"></a>L631–699 · locked main interface

游戏主界面的“锁屏”布局：`html.game-locked` 与 `body.game-open`（由 `app.js` 的 `showGame()` 添加、`showEntry()` 移除）把页面固定为 `position: fixed; inset: 0; height: 100dvh`，禁止整页滚动/回弹、文本选择与长按菜单。`.game` 变为纵向 flex，`.topbar` 顶部留出 `16px + env(safe-area-inset-top)`，`.content` 成为唯一的纵向滚动容器（`overscroll-behavior: contain`，底部 `38px + env(safe-area-inset-bottom)`）。`input`/`textarea` 恢复可选中，`img` 禁止拖拽且 `pointer-events: none`，`button` 用 `touch-action: manipulation`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5368121350"></a>L632–636 | `html.game-locked` |  | 3 |
| <a id="u-879b649f30"></a>L637–642 | `html.game-locked body` |  | 4 |
| <a id="u-4afa5557a0"></a>L643–654 | `body.game-open` |  | 10 |
| <a id="u-5f492b8e44"></a>L655–661 | `body.game-open .game` |  | 5 |
| <a id="u-fd734c4ad3"></a>L662–667 | `body.game-open .topbar` |  | 4 |
| <a id="u-41cd74c67e"></a>L668–678 | `body.game-open .content` |  | 9 |
| <a id="u-8291dd3841"></a>L679–683 | `body.game-open input, body.game-open textarea` |  | 2 |
| <a id="u-68e9a4e149"></a>L684–690 | `body.game-open img` |  | 5 |
| <a id="u-8716f0c89b"></a>L691 | `body.game-open button` |  | 1 |
| <a id="u-21aa1c4653"></a>L693–696 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-0ebcb67fed"></a>L694 | `body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-0a47d39ac2"></a>L695 | `html.expanded-view body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-90918c0a87"></a>L697–699 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-5242f4bfd8"></a>L698 | `body.game-open .content` | `@media (max-width: 520px)` | 1 |

#### <a id="u-90c362bd57"></a>L701–721 · fullscreen toggle

顶栏全屏按钮 `.fullscreen-btn`（`#fullscreenButton`）：42px 圆形，进入和退出两个图标按 `aria-pressed` 切换显示，全屏时变为 `--accent` 实底。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3684ca1d0f"></a>L702–715 | `.fullscreen-btn` |  | 12 |
| <a id="u-13a5097315"></a>L716 | `.fullscreen-btn:hover` |  | 2 |
| <a id="u-5896f0968b"></a>L717 | `.fullscreen-btn:focus-visible` |  | 2 |
| <a id="u-81490d2cee"></a>L718 | `.fullscreen-btn svg` |  | 7 |
| <a id="u-d0013b1cc5"></a>L719–720 | `.fullscreen-btn[aria-pressed="false"] .fs-exit, .fullscreen-btn[aria-pressed="true"] .fs-enter` |  | 1 |
| <a id="u-ca065bc5c1"></a>L721 | `.fullscreen-btn[aria-pressed="true"]` |  | 3 |

#### <a id="u-7c0ded2823"></a>L723–747 · collection back button

仓库和图鉴顶部的返回按钮 `.collection-back`（带 `data-sub-back`）：小号描边按钮，文字用 `--accent`，含悬浮和焦点样式。段尾的关键帧 `confirmIn` 是抽卡确认框的淡入上移，由 `draw.css` 的 `.draw-confirm-card` 使用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-20c3d4bd28"></a>L724–739 | `.collection-back` |  | 14 |
| <a id="u-8cb60d1cb5"></a>L740 | `.collection-back span` |  | 2 |
| <a id="u-93231fac66"></a>L741 | `.collection-back:hover` |  | 2 |
| <a id="u-2d2b9e30b3"></a>L742 | `.collection-back:focus-visible` |  | 2 |
| <a id="u-edfdfd78c8"></a>L744–747 | `@keyframes confirmIn` |  | 2 条子规则 |
| <a id="u-ef7db09aeb"></a>L745 | `from` | `@keyframes confirmIn` | 2 |
| <a id="u-19f8335565"></a>L746 | `to` | `@keyframes confirmIn` | 2 |

#### <a id="u-25c593dbb8"></a>L748–762 · mobile/fullscreen adaptation

全屏按钮与返回按钮的小屏尺寸：760px 以内全屏按钮 37px，520px 以内 34px 并收紧 `.collection-back`。段尾的 `html.immersive` 规则用于无法进入原生全屏时的沉浸模式（由 `enterImmersive()` 加类），压缩顶栏上下留白并把印章缩到 36px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7a4f5a6b55"></a>L749–752 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-62e345a408"></a>L750 | `.fullscreen-btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-711748319f"></a>L751 | `.fullscreen-btn svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-3bf0f70d61"></a>L753–757 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-36c91742b9"></a>L754 | `.fullscreen-btn` | `@media (max-width: 520px)` | 2 |
| <a id="u-8861682889"></a>L755 | `.fullscreen-btn svg` | `@media (max-width: 520px)` | 2 |
| <a id="u-0314000634"></a>L756 | `.collection-back` | `@media (max-width: 520px)` | 3 |
| <a id="u-e73b19b3fc"></a>L758–761 | `html.immersive body.game-open .topbar` |  | 2 |
| <a id="u-ed0a4301d7"></a>L762 | `html.immersive body.game-open .brand-logo` |  | 3 |

#### <a id="u-d92e157aad"></a>L764–781 · 横屏手机：压缩顶栏

高度不超过 560px（横屏手机）时压缩顶栏：减小内边距、印章、品牌字、全屏按钮和余额胶囊，隐藏 `.brand-sub`，并收紧 `.content` 的内边距，把高度让给内容。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-341d18a246"></a>L765–781 | `@media (max-height: 560px)` |  | 10 条子规则 |
| <a id="u-f36134cf59"></a>L766–771 | `body.game-open .topbar` | `@media (max-height: 560px)` | 4 |
| <a id="u-2d4f78889a"></a>L772 | `.topbar-left, .topbar-right` | `@media (max-height: 560px)` | 1 |
| <a id="u-d3d87e6d51"></a>L773 | `.brand-logo` | `@media (max-height: 560px)` | 4 |
| <a id="u-fee36d4725"></a>L774 | `.brand-sub` | `@media (max-height: 560px)` | 1 |
| <a id="u-5f5425d5c2"></a>L775 | `.brand-mark` | `@media (max-height: 560px)` | 1 |
| <a id="u-cbaaee0c4e"></a>L776 | `.fullscreen-btn` | `@media (max-height: 560px)` | 2 |
| <a id="u-7e6038c8db"></a>L777 | `.fullscreen-btn svg` | `@media (max-height: 560px)` | 2 |
| <a id="u-7a8833a7ee"></a>L778 | `.balance-pill` | `@media (max-height: 560px)` | 1 |
| <a id="u-ea14219c5f"></a>L779 | `#balance` | `@media (max-height: 560px)` | 1 |
| <a id="u-1868d4cb68"></a>L780 | `.content` | `@media (max-height: 560px)` | 1 |

#### <a id="u-9008d7dab0"></a>L782–791 · 320px phones: keep the brand on one line and compress the entry card

320px 级窄屏适配：`max-width: 340px` 时缩小顶栏间距、`.brand-logo`、`.brand-mark`、`.balance-pill`、`#balance` 以及全屏按钮，让品牌名保持单行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cfe38e15f1"></a>L783–791 | `@media (max-width: 340px)` |  | 7 条子规则 |
| <a id="u-2693352b19"></a>L784 | `.topbar-left, .topbar-right` | `@media (max-width: 340px)` | 1 |
| <a id="u-c77b31b070"></a>L785 | `.brand-lockup` | `@media (max-width: 340px)` | 1 |
| <a id="u-885dc5d16c"></a>L786 | `.brand-logo` | `@media (max-width: 340px)` | 4 |
| <a id="u-e7dc988d59"></a>L787 | `.brand-mark` | `@media (max-width: 340px)` | 1 |
| <a id="u-5745573ac1"></a>L788 | `.balance-pill` | `@media (max-width: 340px)` | 1 |
| <a id="u-9e004cf997"></a>L789 | `#balance` | `@media (max-width: 340px)` | 1 |
| <a id="u-80aeb570e4"></a>L790 | `.fullscreen-btn` | `@media (max-width: 340px)` | 2 |

#### <a id="u-0011f75ade"></a>L792–811 · all mobile views and generic dialogs: compact but usable

`max-width: 520px` 时通用弹窗的紧凑样式：`.modal` 内边距 8px，`.modal-card` 限高 `calc(100dvh - 16px)`、内边距 14px、圆角 14px、`overscroll-behavior: contain`，标题 16px、`.modal-note` 11px。同时压缩自动售卖规则弹窗（`app.js` 的 `openAutoSellModal()`）里的 `.rule-group`、`.rule-row`、`.rule-hint`，其中数字/文本输入框宽 64px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7f9e6948de"></a>L793–811 | `@media (max-width: 520px)` |  | 12 条子规则 |
| <a id="u-0d877b3dd4"></a>L794 | `.modal` | `@media (max-width: 520px)` | 1 |
| <a id="u-8c1cd6d843"></a>L795–800 | `.modal-card` | `@media (max-width: 520px)` | 4 |
| <a id="u-3cbeb3e0e5"></a>L801 | `.modal-head` | `@media (max-width: 520px)` | 1 |
| <a id="u-2faa80ae73"></a>L802 | `.modal-head h3` | `@media (max-width: 520px)` | 1 |
| <a id="u-11eb139be5"></a>L803 | `.modal-note` | `@media (max-width: 520px)` | 3 |
| <a id="u-8d6e82fdd1"></a>L804 | `.modal-actions` | `@media (max-width: 520px)` | 1 |
| <a id="u-9778584728"></a>L805 | `.rule-group` | `@media (max-width: 520px)` | 3 |
| <a id="u-feb7d47dd4"></a>L806 | `.rule-group-title` | `@media (max-width: 520px)` | 2 |
| <a id="u-460bcdf27e"></a>L807 | `.rule-row` | `@media (max-width: 520px)` | 3 |
| <a id="u-1f8eb27124"></a>L808 | `.rule-label` | `@media (max-width: 520px)` | 1 |
| <a id="u-a25074d961"></a>L809 | `.rule-row input[type="number"], .rule-row input[type="text"]` | `@media (max-width: 520px)` | 2 |
| <a id="u-12418a3db0"></a>L810 | `.rule-hint` | `@media (max-width: 520px)` | 2 |

#### <a id="u-5c7f309cd6"></a>L813–882 · v6.1 card faces, codex and showcase · 第1部分

卡面与图鉴展示区样式（上半）：`body.card-viewer-open` 锁滚动（由 `card-viewer.js` 切换）；`.art` 统一为 `1 / 2` 竖版卡面比例。图鉴顶部“我的展示”面板 `.showcase-panel`（`app.js` 渲染进 `#collectionShowcase`）左边是卡面缩略图 `.showcase-card`，右边是来源、大字卡名、资料行 `.showcase-meta`、操作按钮 `.showcase-action`（`.primary` 为 `--accent` 实底）和展示号，背景带一圈品质色光晕；`.showcase-empty` 是无卡时的单列空态。另含自定义展示弹窗的 `.showcase-picker-head`、`.showcase-auto-btn` 和限高 `min(58vh, 620px)` 可滚动的 `.showcase-picker-list`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f3323c5e53"></a>L814 | `body.card-viewer-open` |  | 1 |
| <a id="u-9a06d96af5"></a>L816 | `.art` |  | 2 |
| <a id="u-0f67491779"></a>L818 | `.collection-grid` |  | 1 |
| <a id="u-cf6d72e32f"></a>L819 | `.codex-showcase` |  | 1 |
| <a id="u-a71ef7f381"></a>L820–830 | `.showcase-panel` |  | 9 |
| <a id="u-183b9a56f9"></a>L831–832 | `.showcase-panel p, .showcase-panel h3` |  | 1 |
| <a id="u-902b676f9d"></a>L833 | `.showcase-copy` |  | 1 |
| <a id="u-c1db003096"></a>L834–835 | `.showcase-kicker, .showcase-owner` |  | 2 |
| <a id="u-54dfe86fa3"></a>L836 | `.showcase-copy h3` |  | 4 |
| <a id="u-6d6eb36a78"></a>L837 | `.showcase-meta` |  | 5 |
| <a id="u-82c1b779f2"></a>L838 | `.showcase-meta > *` |  | 1 |
| <a id="u-f1e98a7b5f"></a>L839 | `.showcase-meta b` |  | 2 |
| <a id="u-0f2447c6ce"></a>L840 | `.showcase-actions` |  | 4 |
| <a id="u-7070faf010"></a>L841–852 | `.showcase-action` |  | 10 |
| <a id="u-9509344c94"></a>L853 | `.showcase-action:hover` |  | 1 |
| <a id="u-c4b7d24239"></a>L854 | `.showcase-action.primary` |  | 4 |
| <a id="u-46bf164f49"></a>L855–865 | `.showcase-card` |  | 9 |
| <a id="u-2cd9ad6669"></a>L866 | `.showcase-card:hover` |  | 1 |
| <a id="u-fdf1197a2b"></a>L867 | `.showcase-card img` |  | 4 |
| <a id="u-b9e3661fc1"></a>L868 | `.showcase-empty` |  | 1 |
| <a id="u-6838d6ba6c"></a>L869 | `.showcase-picker-head` |  | 5 |
| <a id="u-d38fed61ff"></a>L870 | `.showcase-picker-head p` |  | 5 |
| <a id="u-4da68665ed"></a>L871–881 | `.showcase-auto-btn` |  | 9 |
| <a id="u-777ad991bf"></a>L882 | `.showcase-picker-list` |  | 6 |

#### <a id="u-9ab63008d6"></a>L883–985 · v6.1 card faces, codex and showcase · 第2部分

v6.1 样式（下半）：自定义展示弹窗的选项行 `.showcase-option`（42px 缩略卡面 + 省略号截断的名称 + 右侧标记，`.active` 时边框与标记变为强调色），以及图鉴按源文件/期分组的列表——`.dex-source` 是 `<details>`，用 `content-visibility: auto; contain-intrinsic-size: 620px` 延迟屏外渲染，`.dex-source-head` 隐藏原生三角，改用 `::after` 的 `▾` 随 `[open]` 旋转。`.dex-pairs` 为 `repeat(auto-fill, minmax(210px, 1fr))` 网格，每个 `.dex-pair` 内 `.dex-forms` 两列放精一/精二的 `.dex-form` 按钮，有 6 星卡的干员四张排成两行（`.dex-face` 比例 `1 / 2`），未点亮的 `.dex-form.locked` 图片做灰度变暗。`≤720px` 时展示面板缩小缩略图、`.dex-pairs` 改单列，`≤430px` 再缩小选项缩略图和文字；末尾把 `#collectionGrid.collection-grid` 定为单列 grid（`gap: 12px`）。`.dex-source-list` 在当前 `app.js`/`index.html` 中没有对应元素。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-233edd939b"></a>L883–896 | `.showcase-option` |  | 12 |
| <a id="u-273cb75db9"></a>L897 | `.showcase-option:hover, .showcase-option.active` |  | 1 |
| <a id="u-bf5a747b29"></a>L898 | `.showcase-option-art` |  | 5 |
| <a id="u-4d04002c5f"></a>L899 | `.showcase-option-art img` |  | 4 |
| <a id="u-a691589464"></a>L900 | `.showcase-option-info` |  | 4 |
| <a id="u-f13eaa8b71"></a>L901 | `.showcase-option-info strong` |  | 5 |
| <a id="u-6a3c1e5266"></a>L902 | `.showcase-option-info small` |  | 3 |
| <a id="u-8a585e7e79"></a>L903 | `.showcase-option-mark` |  | 3 |
| <a id="u-5bb824bdbf"></a>L904 | `.showcase-option.active .showcase-option-mark` |  | 1 |
| <a id="u-233643d8e0"></a>L906 | `.dex-source-list` |  | 2 |
| <a id="u-7806e22459"></a>L907–914 | `.dex-source` |  | 6 |
| <a id="u-09e461a860"></a>L915–924 | `.dex-source-head` |  | 8 |
| <a id="u-6bd7f15e39"></a>L925 | `.dex-source-head::-webkit-details-marker` |  | 1 |
| <a id="u-8030c01704"></a>L926 | `.dex-source-head::after` |  | 5 |
| <a id="u-df665d67f1"></a>L927 | `.dex-source[open] > .dex-source-head::after` |  | 1 |
| <a id="u-e190add243"></a>L928 | `.dex-source-title` |  | 4 |
| <a id="u-d9a103ab1b"></a>L929 | `.dex-source-title b` |  | 3 |
| <a id="u-d09fd11880"></a>L930 | `.dex-source-title i` |  | 3 |
| <a id="u-5ce9450644"></a>L931 | `.dex-source-count` |  | 3 |
| <a id="u-009d0eb1ef"></a>L932–937 | `.dex-pairs` |  | 4 |
| <a id="u-61263fe4de"></a>L938–944 | `.dex-pair` |  | 5 |
| <a id="u-eb5b63ce5b"></a>L945 | `.dex-pair-head` |  | 5 |
| <a id="u-0bcc1254eb"></a>L946 | `.dex-pair-head strong` |  | 7 |
| <a id="u-201bd5fdf1"></a>L947 | `.dex-pair-head span` |  | 3 |
| <a id="u-8d2faa028a"></a>L948 | `.dex-forms` |  | 3 |
| <a id="u-ceb4627502"></a>L949–960 | `.dex-form` |  | 10 |
| <a id="u-475bdda83a"></a>L961 | `.dex-form:focus-visible` |  | 3 |
| <a id="u-3a8be70f80"></a>L962 | `.dex-face` |  | 6 |
| <a id="u-5d15fa758c"></a>L963 | `.dex-face img` |  | 4 |
| <a id="u-ef95eca3e3"></a>L964 | `.dex-form.locked .dex-face img` |  | 2 |
| <a id="u-32c60af9bc"></a>L965 | `.dex-form.locked` |  | 1 |
| <a id="u-1379128cd4"></a>L966 | `.dex-form-meta` |  | 3 |
| <a id="u-b5c2ceb94d"></a>L967 | `.dex-state` |  | 3 |
| <a id="u-d1810d8c84"></a>L968 | `.dex-form.locked .dex-state` |  | 1 |
| <a id="u-c794955236"></a>L969–975 | `@media (max-width: 720px)` |  | 5 条子规则 |
| <a id="u-4ef98db24e"></a>L970 | `.showcase-panel` | `@media (max-width: 720px)` | 3 |
| <a id="u-9416fa6613"></a>L971 | `.showcase-empty` | `@media (max-width: 720px)` | 1 |
| <a id="u-1f11dc7730"></a>L972 | `.dex-pairs` | `@media (max-width: 720px)` | 2 |
| <a id="u-f854306e65"></a>L973 | `.dex-source-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-c20fe47f53"></a>L974 | `.showcase-picker-list` | `@media (max-width: 720px)` | 1 |
| <a id="u-e6adf4cfad"></a>L976–980 | `@media (max-width: 430px)` |  | 3 条子规则 |
| <a id="u-a7eb58d04b"></a>L977 | `.showcase-option-art` | `@media (max-width: 430px)` | 1 |
| <a id="u-2956e8fee9"></a>L978 | `.dex-pair` | `@media (max-width: 430px)` | 1 |
| <a id="u-0c3825baae"></a>L979 | `.dex-pair-head strong` | `@media (max-width: 430px)` | 1 |
| <a id="u-d84c2e113d"></a>L982 | `#collectionGrid.collection-grid` |  | 2 |
| <a id="u-4d5b465911"></a>L983 | `.dex-source` |  | 1 |
| <a id="u-e05f16dc9d"></a>L985 | `#collectionGrid.collection-grid` |  | 1 |

#### <a id="u-c0d0d3ab58"></a>L987–989 · account gate helpers

找回密码弹窗里的表单 `.recover-form` 收紧字段和按钮间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-32daf31516"></a>L988 | `.recover-form` |  | 1 |
| <a id="u-edb679a814"></a>L989 | `.recover-form .modal-actions` |  | 1 |

#### <a id="u-f5aa74faec"></a>L991–1006 · account deletion

游客账号注销相关样式：`.btn.danger` 是透明底的危险色描边按钮（边框用 `color-mix` 混合 `--danger` 与 `--btn-border`，用于菜单抽屉的 `#deleteGuestButton`），`.btn.danger-solid` 是 `--danger` 实底白字的确认按钮（`#deleteGuestConfirm`）。`.delete-guest-target` 是 `app.js` 的 `openDeleteGuestModal()` 弹窗里显示“即将注销 / 玩家名 / 游客存档”的信息卡，带淡红边框和 `--field-bg` 底色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-25edd0eb29"></a>L992 | `.btn.danger` |  | 3 |
| <a id="u-54dffe52f0"></a>L993 | `.btn.danger:hover` |  | 2 |
| <a id="u-3612ceae48"></a>L994 | `.btn.danger-solid` |  | 3 |
| <a id="u-a151406713"></a>L995 | `.btn.danger-solid:hover` |  | 1 |
| <a id="u-2110557e1b"></a>L996–1003 | `.delete-guest-target` |  | 6 |
| <a id="u-95f4d2f5dc"></a>L1004 | `.delete-guest-target span` |  | 2 |
| <a id="u-9d0536c121"></a>L1005 | `.delete-guest-target strong` |  | 3 |
| <a id="u-63ca0cff76"></a>L1006 | `.delete-guest-target small` |  | 2 |

### `public/_v024/minigames/pass/ui.css` <a id="f-bcb1fd8276"></a>

> 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与铜钱、登录页、导航栏与滑块、页面切换过渡、盒面风格的首页轮播与首页各卡片、「我的」页、头像与编辑资料弹窗、小卡片的品质光效。配色变量定义在 `style.css`，抽卡页在 `draw.css`，开盒动画在 `reveal.css`。

- 类型 css · 474 行 · 28,159 字节 · blob `0d89157c0d` · 解析：postcss · 索引单元 333
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/draw.css`](#f-900fc6774e)、[`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a)、[`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e)、[`public/_v024/minigames/pass/style.css`](#f-a56c69a095)

#### <a id="u-2be28387d3"></a>L1–46 · 界面层：字体、品牌印章与缘元、导航栏、首页、我的。 在 style.css 与 market.css 之后加载，配色变量定义在 style…

文件开头：说明加载顺序与配色原则，声明 `YYZ Serif`、`Pass Print`、`Pass Print SC`、`Pass Narrow` 四个本地字体，定义手机导航栏高度变量 `--tab-h`，并指定品牌字和数字用的字体。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e91c4df9cf"></a>L5–10 | `@font-face` |  | 4 条子规则 |
| <a id="u-c5692e0bc9"></a>L11–16 | `@font-face` |  | 4 条子规则 |
| <a id="u-8e63552b32"></a>L17–22 | `@font-face` |  | 4 条子规则 |
| <a id="u-8beebcd2a1"></a>L23–28 | `@font-face` |  | 4 条子规则 |
| <a id="u-9205a28b07"></a>L30 | `:root` |  | 1 |
| <a id="u-97e6395ced"></a>L31–32 | `.brand-mark, .entry h1` |  | 2 |
| <a id="u-d77fc6e7ee"></a>L33–34 | `.panel h2, .modal-head h3` |  | 2 |
| <a id="u-130fb9175f"></a>L35 | `.panel h2` |  | 1 |
| <a id="u-b8cf9515f5"></a>L36–41 | `#balance, .balance-popover-value, .me-stats dd, .almanac-date strong, .home-codex b, .home-index strong` |  | 1 |
| <a id="u-784440d7df"></a>L42 | `button` |  | 2 |
| <a id="u-3ddd6b0c2c"></a>L43 | `button:focus:not(:focus-visible)` |  | 1 |
| <a id="u-da34507b61"></a>L45 | `.icon-sprite` |  | 4 |
| <a id="u-b4a790b4a7"></a>L46 | `.icon` |  | 8 |

#### <a id="u-02ab066a7c"></a>L48–57 · 品牌印章与缘元

品牌图标 `.brand-logo`：用图片时去掉底色，用文字时（「我的」页头像）是朱砂底的方印；缘元图标 `.coin-mark` 画成带方孔的铜钱（方孔用 `--panel` 填色），「新」角标 `.tag-new` 用印章色，并让深色模式开关打开时的圆钮与底色分得开。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-45ae0c9957"></a>L49 | `.brand-logo` |  | 5 |
| <a id="u-5c7c23a70e"></a>L50 | `img.brand-logo` |  | 1 |
| <a id="u-bcd5225adf"></a>L51–55 | `.coin-mark` |  | 1 |
| <a id="u-3538374a21"></a>L56 | `.tag-new` |  | 2 |
| <a id="u-b29b1bd8f5"></a>L57 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |

#### <a id="u-e838abc13a"></a>L59–85 · 启动与登录

启动页的图标、站名和重试按钮，以及登录页 `.entry` 的上下两行布局和明暗两套彩色柔光背景；右上角的明暗切换按钮 `.entry-theme` 按主题显示太阳或月亮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-442461d059"></a>L60 | `.boot` |  | 1 |
| <a id="u-587c7b8361"></a>L61 | `.boot .brand-logo` |  | 4 |
| <a id="u-81594cfb46"></a>L62 | `.boot .btn` |  | 2 |
| <a id="u-b2ae39ae5b"></a>L63–75 | `.entry` |  | 7 |
| <a id="u-9e97b5b2ae"></a>L76–82 | `.theme-dark .entry` |  | 1 |
| <a id="u-cfc4e7f363"></a>L83 | `.entry-theme` |  | 14 |
| <a id="u-6f531de277"></a>L84–85 | `.theme-dark .entry-theme .icon:first-child, .theme-light .entry-theme .icon:last-child` |  | 1 |

#### <a id="u-32f87dc945"></a>L86–141 · 一把通行证，下半截藏在登录面板后面

登录页的一把扇形通行证 `.entry-fan`（进场展开后轻轻浮动）和登录面板 `.entry-card`：手机上是贴底的圆角面板，宽屏是右侧的卡片。面板里有图标与站名、带滑块的登录/注册页签、带图标的输入框 `.auth-field`、主按钮和底部链接 `.entry-links`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-433c0d01ad"></a>L87 | `.entry-hero` |  | 4 |
| <a id="u-5c25f6cbbf"></a>L88 | `.entry-fan` |  | 4 |
| <a id="u-d4a7021e54"></a>L89–102 | `.entry-fan i` |  | 12 |
| <a id="u-a86bbcb0aa"></a>L103 | `.theme-dark .entry-fan i` |  | 1 |
| <a id="u-8955c12376"></a>L104 | `.entry-fan img` |  | 4 |
| <a id="u-cda7359456"></a>L105 | `@keyframes fan-out` |  | 1 条子规则 |
| <a id="u-76f936c830"></a>L105 | `from` | `@keyframes fan-out` | 3 |
| <a id="u-072268658c"></a>L106 | `@keyframes fan-breathe` |  | 1 条子规则 |
| <a id="u-894fa43aa8"></a>L106 | `to` | `@keyframes fan-breathe` | 1 |
| <a id="u-7190ba265a"></a>L107 | `.entry-card` |  | 7 |
| <a id="u-5c33103318"></a>L108 | `.entry-brand` |  | 4 |
| <a id="u-80a8373354"></a>L109 | `.entry-brand .brand-logo` |  | 4 |
| <a id="u-ce9fd55ca2"></a>L110 | `.entry-brand h1` |  | 3 |
| <a id="u-01ccb58705"></a>L111 | `.entry-brand p` |  | 3 |
| <a id="u-3bf3190dbc"></a>L112 | `.auth-tabs` |  | 7 |
| <a id="u-d94f9bd092"></a>L113 | `.auth-tabs::before` |  | 7 |
| <a id="u-0d0bd0851e"></a>L114 | `.theme-dark .auth-tabs::before` |  | 1 |
| <a id="u-cdc3487bf7"></a>L115 | `.auth-tabs:has(#authRegisterTab.active)::before` |  | 1 |
| <a id="u-e328f735c6"></a>L116 | `.auth-tab` |  | 7 |
| <a id="u-ba25b52dec"></a>L117 | `.auth-tab.active` |  | 2 |
| <a id="u-f67da43deb"></a>L118 | `.auth-form input` |  | 2 |
| <a id="u-67b8199b7c"></a>L119 | `.auth-field` |  | 1 |
| <a id="u-a47f0676f2"></a>L120 | `.auth-field .icon` |  | 7 |
| <a id="u-093c79c2c9"></a>L121 | `.auth-field input` |  | 3 |
| <a id="u-494180353f"></a>L122 | `.auth-field input:focus` |  | 3 |
| <a id="u-b09e93f394"></a>L123 | `#authForm` |  | 1 |
| <a id="u-8cdccd5433"></a>L124 | `#authForm .btn` |  | 1 |
| <a id="u-718602bb54"></a>L125 | `#authForm .form-error` |  | 1 |
| <a id="u-0c600f67f4"></a>L126 | `#authForm .form-error:empty` |  | 1 |
| <a id="u-6cca699701"></a>L127 | `.auth-form label` |  | 1 |
| <a id="u-4088a892ff"></a>L128 | `.entry .btn.wide` |  | 3 |
| <a id="u-522ee2cb4f"></a>L129 | `.entry-card > .btn.wide` |  | 1 |
| <a id="u-a7cd4b899f"></a>L130 | `.entry-links` |  | 4 |
| <a id="u-c940f05118"></a>L131 | `.entry-links .link-btn` |  | 4 |
| <a id="u-6fc2248127"></a>L132 | `.entry-note` |  | 6 |
| <a id="u-10d89d117d"></a>L133–138 | `@media (min-width: 900px)` |  | 4 条子规则 |
| <a id="u-9297c64a4f"></a>L134 | `.entry` | `@media (min-width: 900px)` | 2 |
| <a id="u-76ae0c9910"></a>L135 | `.entry-hero` | `@media (min-width: 900px)` | 1 |
| <a id="u-b19374de32"></a>L136 | `.entry-fan` | `@media (min-width: 900px)` | 2 |
| <a id="u-e60fa85d28"></a>L137 | `.entry-card` | `@media (min-width: 900px)` | 5 |
| <a id="u-26405bb941"></a>L139–141 | `@media (min-width: 560px) and (max-width: 899px)` |  | 1 条子规则 |
| <a id="u-a420d583e6"></a>L140 | `.entry-card` | `@media (min-width: 560px) and (max-width: 899px)` | 2 |

#### <a id="u-53a919a82f"></a>L142–151 · 键盘弹出或横屏时把高度全让给表单

矮屏（键盘弹出或横屏）隐藏扇形通行证，把高度让给表单；另外给所有文字按钮 `.link-btn` 加上淡色下划线。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b4a4df3023"></a>L143–148 | `@media (max-height: 520px) and (max-width: 899px)` |  | 4 条子规则 |
| <a id="u-c8f326c87f"></a>L144 | `.entry` | `@media (max-height: 520px) and (max-width: 899px)` | 2 |
| <a id="u-eda960938e"></a>L145 | `.entry-hero` | `@media (max-height: 520px) and (max-width: 899px)` | 1 |
| <a id="u-bd62d4ef30"></a>L146 | `.entry-card` | `@media (max-height: 520px) and (max-width: 899px)` | 2 |
| <a id="u-2445346f5c"></a>L147 | `.entry-brand` | `@media (max-height: 520px) and (max-width: 899px)` | 1 |
| <a id="u-3c698746ed"></a>L150 | `.link-btn` |  | 3 |
| <a id="u-a3aa106b97"></a>L151 | `.link-btn:hover` |  | 1 |

#### <a id="u-1fe2e46020"></a>L153–157 · 顶栏与导航

顶栏描边、余额胶囊与全屏按钮的底色，以及导航栏 `.tab-bar` 的横向排列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-df1aea431f"></a>L154 | `.topbar` |  | 1 |
| <a id="u-4f89d691ae"></a>L155–156 | `.balance-pill, .fullscreen-btn` |  | 1 |
| <a id="u-806e69b91a"></a>L157 | `.tab-bar` |  | 1 |

#### <a id="u-a2db8e29cb"></a>L158–174 · 安卓 APP 里本来就是全屏

APP 内隐藏全屏按钮（`.in-app`），以及导航按钮 `.tab-link` 的通用样式：当前页加粗、图标填色，并弹跳一下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0b4f610881"></a>L159 | `.in-app .fullscreen-btn` |  | 1 |
| <a id="u-f4b904ec42"></a>L160–168 | `.tab-link` |  | 7 |
| <a id="u-e4fcb4fa2e"></a>L169 | `.tab-link:hover` |  | 1 |
| <a id="u-695165ad3f"></a>L170 | `.tab-link.active` |  | 2 |
| <a id="u-43271bf73e"></a>L171 | `.tab-link > *` |  | 1 |
| <a id="u-1c976b66db"></a>L172 | `.tab-link .icon` |  | 1 |
| <a id="u-a21dab7493"></a>L173 | `.tab-link.active .icon` |  | 2 |
| <a id="u-208e03f691"></a>L174 | `@keyframes tab-pop` |  | 2 条子规则 |
| <a id="u-1dd17263b9"></a>L174 | `35%` | `@keyframes tab-pop` | 1 |
| <a id="u-acd127a763"></a>L174 | `70%` | `@keyframes tab-pop` | 1 |

#### <a id="u-a909b222f7"></a>L175–212 · 跟着当前页滑动的底块，位置由 motion.js 写入

导航栏的滑动底块 `.tab-glide` 和各宽度的布局：761px 以上位于顶栏中间，761–1000px 只留文字；760px 及以下固定在页面底部，图标在上文字在下，底块是图标后面的镭射色胶囊，并给手势条留空。同一断点里还把提示 `.toast` 移到顶部，并隐藏二级页的返回按钮 `.collection-back`（手机用侧滑返回）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5d470abca1"></a>L176 | `.tab-glide` |  | 5 |
| <a id="u-cc81326924"></a>L177 | `.tab-glide::before` |  | 2 |
| <a id="u-4765479c2b"></a>L178 | `.tab-link:focus-visible` |  | 3 |
| <a id="u-350b200abe"></a>L179–184 | `@media (min-width: 761px)` |  | 4 条子规则 |
| <a id="u-bf99095ebb"></a>L180 | `.tab-bar` | `@media (min-width: 761px)` | 7 |
| <a id="u-e5413df899"></a>L181 | `.tab-link` | `@media (min-width: 761px)` | 4 |
| <a id="u-1c6ca1c678"></a>L182 | `.tab-glide::before` | `@media (min-width: 761px)` | 3 |
| <a id="u-24dc53358c"></a>L183 | `.tab-link .icon` | `@media (min-width: 761px)` | 2 |
| <a id="u-6ca6b5dddc"></a>L185–189 | `@media (min-width: 761px) and (max-width: 1000px)` |  | 2 条子规则 |
| <a id="u-06dc9000fb"></a>L186–187 | `.tab-link .icon, .brand-sub` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-f3959fb979"></a>L188 | `.tab-link` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-a875c936fa"></a>L190–192 | `@media (min-width: 761px) and (max-height: 560px)` |  | 1 条子规则 |
| <a id="u-6bd40bd7d8"></a>L191 | `.tab-bar` | `@media (min-width: 761px) and (max-height: 560px)` | 1 |
| <a id="u-5c7be96f21"></a>L193–212 | `@media (max-width: 760px)` |  | 10 条子规则 |
| <a id="u-f08d879899"></a>L194 | `:root` | `@media (max-width: 760px)` | 1 |
| <a id="u-baeb08f94f"></a>L195–203 | `.tab-bar` | `@media (max-width: 760px)` | 7 |
| <a id="u-7a2fcc6980"></a>L204 | `.tab-link` | `@media (max-width: 760px)` | 6 |
| <a id="u-d829b24538"></a>L205 | `.tab-link.active .icon` | `@media (max-width: 760px)` | 1 |
| <a id="u-ff6aa8fe9f"></a>L206 | `.tab-glide` | `@media (max-width: 760px)` | 1 |
| <a id="u-6daa9f688b"></a>L207 | `.tab-glide::before` | `@media (max-width: 760px)` | 7 |
| <a id="u-25701d0f0e"></a>L208 | `body.game-open .content` | `@media (max-width: 760px)` | 1 |
| <a id="u-a596ff97ad"></a>L209 | `.toast` | `@media (max-width: 760px)` | 5 |
| <a id="u-3ee35aa04a"></a>L211 | `.collection-back` | `@media (max-width: 760px)` | 1 |

#### <a id="u-2908accd26"></a>L213–223 · 横屏手机高度很紧，导航只留文字

宽度 760px 以内且高度 560px 以内的横屏手机：导航栏降到 34px 高，只显示文字，底块相应变矮。另含提示 `.toast` 的滑入动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-245c8da6f3"></a>L214–220 | `@media (max-width: 760px) and (max-height: 560px)` |  | 5 条子规则 |
| <a id="u-bfcbfea97c"></a>L215 | `:root` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-0c353faffa"></a>L216 | `.tab-link .icon` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-433f7acb67"></a>L217 | `.tab-glide::before` | `@media (max-width: 760px) and (max-height: 560px)` | 2 |
| <a id="u-647666a9f5"></a>L218 | `.tab-link` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-39a73fdbbb"></a>L219 | `.tab-link.active` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-f495b6166b"></a>L222 | `.toast` |  | 1 |
| <a id="u-cf844930cc"></a>L223 | `@keyframes toast-in` |  | 1 条子规则 |
| <a id="u-d0c0b0f405"></a>L223 | `from` | `@keyframes toast-in` | 2 |

#### <a id="u-231b734901"></a>L225–242 · 页面切换（motion.js）

页面切换过渡：`motion.js` 在 `<html>` 上写 `data-go`，这里据此决定旧页面淡出、新页面从左右滑入或缩放进入；只动 `.content`，导航栏不参与。不支持 View Transitions 时只让新页面滑入。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-127cce4383"></a>L226 | `html[data-go]` |  | 2 |
| <a id="u-fb0811ec33"></a>L227 | `html[data-go="next"]` |  | 1 |
| <a id="u-03bf5ee146"></a>L228 | `html[data-go="prev"]` |  | 1 |
| <a id="u-14d912b511"></a>L229 | `html[data-go="in"]` |  | 1 |
| <a id="u-2579affb26"></a>L230 | `html[data-go="out"]` |  | 1 |
| <a id="u-0dd69f2366"></a>L231 | `html[data-go] .content` |  | 1 |
| <a id="u-074759cf8d"></a>L232 | `::view-transition` |  | 1 |
| <a id="u-e2b76ce01a"></a>L233 | `html[data-go]::view-transition-old(root)` |  | 1 |
| <a id="u-b66583ae07"></a>L234 | `html[data-go]::view-transition-new(root)` |  | 1 |
| <a id="u-976dec5b07"></a>L235 | `html[data-go]::view-transition-group(page)` |  | 2 |
| <a id="u-6a8d596683"></a>L236 | `html[data-go]::view-transition-old(page)` |  | 2 |
| <a id="u-f238bbf317"></a>L237 | `html[data-go]::view-transition-new(page)` |  | 2 |
| <a id="u-b3f677c115"></a>L238 | `@keyframes page-out` |  | 1 条子规则 |
| <a id="u-94f2ddd66e"></a>L238 | `to` | `@keyframes page-out` | 2 |
| <a id="u-d4a3392a00"></a>L239 | `@keyframes page-in` |  | 1 条子规则 |
| <a id="u-9ed6fef09f"></a>L239 | `from` | `@keyframes page-in` | 2 |
| <a id="u-9b6c881586"></a>L240–242 | `@supports not (view-transition-name: none)` |  | 1 条子规则 |
| <a id="u-6f504c054f"></a>L241 | `html[data-go] .content > .view` | `@supports not (view-transition-name: none)` | 1 |

#### <a id="u-d1fe20735c"></a>L244–263 · 首页

首页布局 `.home-view`：宽屏为两列三行的网格（轮播与今日、最近抽到与行情、公告与活动），并定义各卡片的内边距、标题行和文字按钮大小。窄屏改单列的规则在轮播段落末尾。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b4977aa1eb"></a>L245–252 | `.home-view` |  | 6 |
| <a id="u-8118234663"></a>L253 | `.home-view > *` |  | 1 |
| <a id="u-71af6acc42"></a>L254 | `.guide-carousel` |  | 3 |
| <a id="u-fbe43c277f"></a>L255 | `.home-today` |  | 1 |
| <a id="u-4162aaf28e"></a>L256 | `.home-market` |  | 1 |
| <a id="u-b323ec2ec8"></a>L257 | `.home-recent` |  | 1 |
| <a id="u-201fbbcd87"></a>L258 | `.notice-panel` |  | 1 |
| <a id="u-d8ec86a70e"></a>L259 | `.event-panel` |  | 1 |
| <a id="u-caec6be907"></a>L260 | `.home-view .panel` |  | 2 |
| <a id="u-8b6bf2513b"></a>L261 | `.home-view .panel-head` |  | 3 |
| <a id="u-be38fcb0e3"></a>L262 | `.home-view .panel-head h2` |  | 1 |
| <a id="u-b9ff1e0281"></a>L263 | `.home-view .link-btn` |  | 3 |

#### <a id="u-1baed81ab1"></a>L265–371 · 轮播做成盒面的样子：镭射彩底、黑色印刷字、斜纹和四道短杠

首页各卡片的样式。轮播 `.guide-slide` 做成盒面：每页一种底色 `--coat` 叠镭射彩光，右侧 `.guide-slide-print` 是四道短杠和斜纹，下方圆点与页码。其后是今日日历 `.almanac`、签到低保按钮 `.home-welfare`、图鉴进度 `.home-codex`、行情 `.home-market`（红涨绿跌 `--rise`/`--fall`、折线 `.home-spark`、涨跌榜 `.home-movers`）、最近抽到 `.home-card`、各品质和棱彩版的描边色 `--rarity-line`，以及 1000px 和 760px 两档适配。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e5c7dc6008"></a>L266 | `.guide-carousel` |  | 2 |
| <a id="u-e756ce7119"></a>L267–268 | `.guide-carousel-viewport, .guide-carousel-track` |  | 1 |
| <a id="u-a332843a8a"></a>L269–282 | `.guide-slide` |  | 9 |
| <a id="u-b32203c5d4"></a>L283 | `.guide-slide:nth-child(2)` |  | 1 |
| <a id="u-035e9806ad"></a>L284 | `.guide-slide:nth-child(3)` |  | 1 |
| <a id="u-d0085f0a14"></a>L285 | `.guide-slide:nth-child(4)` |  | 1 |
| <a id="u-60048705ad"></a>L286 | `.guide-slide:nth-child(5)` |  | 1 |
| <a id="u-4a99d04408"></a>L287 | `.guide-slide-copy` |  | 3 |
| <a id="u-6aebd32937"></a>L288 | `.guide-slide-badge` |  | 6 |
| <a id="u-5c9012a24d"></a>L289 | `.guide-slide h2` |  | 4 |
| <a id="u-022b989d62"></a>L290 | `.guide-slide p` |  | 3 |
| <a id="u-5ed3488340"></a>L291–292 | `.guide-slide .guide-slide-btn, .guide-slide .guide-slide-btn:hover` |  | 8 |
| <a id="u-de63c95fb4"></a>L293 | `.guide-slide-print` |  | 4 |
| <a id="u-ed0010710a"></a>L294 | `.guide-slide-print svg` |  | 3 |
| <a id="u-868bd5d491"></a>L295 | `.guide-slide-print::after` |  | 4 |
| <a id="u-d7e064242c"></a>L296 | `.guide-carousel-footer` |  | 7 |
| <a id="u-748b26fa2e"></a>L297 | `.guide-dots` |  | 3 |
| <a id="u-e090f755ab"></a>L298 | `.guide-dot` |  | 5 |
| <a id="u-ddb0b98e2c"></a>L299 | `.guide-dot.active` |  | 3 |
| <a id="u-354f9eb17b"></a>L300 | `.guide-counter` |  | 1 |
| <a id="u-f560cda142"></a>L302 | `.home-today` |  | 4 |
| <a id="u-7508c75524"></a>L303 | `.almanac` |  | 4 |
| <a id="u-5580ef1d6d"></a>L304 | `.almanac-date` |  | 5 |
| <a id="u-374b8a3293"></a>L305 | `.almanac-date strong` |  | 4 |
| <a id="u-c76e4298db"></a>L306 | `.almanac-date span` |  | 3 |
| <a id="u-9b55d79733"></a>L307 | `.almanac-lines` |  | 4 |
| <a id="u-45c178a48c"></a>L308 | `.almanac-lines div` |  | 3 |
| <a id="u-6f41f6d838"></a>L309 | `.almanac-lines dt` |  | 10 |
| <a id="u-4bbef2a66d"></a>L310 | `.almanac-lines div:last-child dt` |  | 2 |
| <a id="u-00fe2c9700"></a>L311 | `.almanac-lines dd` |  | 1 |
| <a id="u-ab99e213d4"></a>L312 | `.home-welfare` |  | 3 |
| <a id="u-ca5ef52250"></a>L313 | `.home-welfare .btn` |  | 3 |
| <a id="u-a5435b3188"></a>L314 | `.home-welfare .btn:disabled` |  | 5 |
| <a id="u-763bf1a568"></a>L315 | `.home-codex` |  | 12 |
| <a id="u-e6f9cbfd21"></a>L316 | `.home-codex b` |  | 2 |
| <a id="u-ecea74d44e"></a>L317 | `.home-codex i` |  | 4 |
| <a id="u-cd4db1b886"></a>L319 | `.home-market-body` |  | 2 |
| <a id="u-ffc365d825"></a>L320 | `.home-market-body button` |  | 6 |
| <a id="u-19ac1d2eef"></a>L321 | `.home-market .mk-up` |  | 1 |
| <a id="u-fc214030e8"></a>L322 | `.home-market .mk-down` |  | 1 |
| <a id="u-c730a4864b"></a>L323 | `body.game-open` |  | 2 |
| <a id="u-a38699ea7b"></a>L324 | `body.game-open.theme-dark` |  | 2 |
| <a id="u-90809b7081"></a>L325 | `.home-index` |  | 6 |
| <a id="u-5c73903aa1"></a>L326 | `.home-index > span` |  | 3 |
| <a id="u-e85ebae9d0"></a>L327 | `.home-index strong` |  | 1 |
| <a id="u-ada8b70222"></a>L328 | `.home-index small` |  | 3 |
| <a id="u-a9a07c973e"></a>L329 | `.home-spark` |  | 4 |
| <a id="u-71d1c6579d"></a>L330 | `.home-spark polyline` |  | 4 |
| <a id="u-b66e5f04a8"></a>L331 | `.home-spark polygon` |  | 2 |
| <a id="u-6987b2073b"></a>L332 | `.home-movers` |  | 4 |
| <a id="u-d5277d2f51"></a>L333 | `.home-movers button` |  | 7 |
| <a id="u-ea84c03c22"></a>L334 | `.home-movers span` |  | 3 |
| <a id="u-0a39046295"></a>L335 | `.home-mine` |  | 3 |
| <a id="u-58c4849e30"></a>L337 | `.home-recent-list` |  | 5 |
| <a id="u-861847b37b"></a>L338 | `.home-recent-list::-webkit-scrollbar` |  | 1 |
| <a id="u-4c9ec282c1"></a>L339 | `.home-card` |  | 8 |
| <a id="u-e04de0183b"></a>L340 | `.home-card img` |  | 6 |
| <a id="u-012c72dbb2"></a>L341 | `.home-card span` |  | 5 |
| <a id="u-ebd4d42a23"></a>L342 | `.home-empty` |  | 8 |
| <a id="u-bef78ff1ce"></a>L343 | `.home-empty p` |  | 1 |
| <a id="u-42d710678c"></a>L344 | `.r-rare` |  | 1 |
| <a id="u-8cd6d5eb81"></a>L345 | `.r-epic` |  | 1 |
| <a id="u-f9f173051c"></a>L346 | `.r-legendary` |  | 1 |
| <a id="u-c4385d99db"></a>L347 | `.r-ultimate` |  | 1 |
| <a id="u-007b74fb2a"></a>L348 | `.prism` |  | 1 |
| <a id="u-09751dbdba"></a>L350 | `.notice-row` |  | 1 |
| <a id="u-6be7eca767"></a>L351 | `.notice-title` |  | 1 |
| <a id="u-e47e2068d9"></a>L352–353 | `.notice-date, .event-card > span:last-child` |  | 1 |
| <a id="u-c104a085f8"></a>L354 | `.event-badge` |  | 1 |
| <a id="u-181e676ae2"></a>L356–358 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-af52a8d282"></a>L357 | `.home-view` | `@media (max-width: 1000px)` | 2 |
| <a id="u-a2a937f939"></a>L359–371 | `@media (max-width: 760px)` |  | 11 条子规则 |
| <a id="u-bd57f8fb87"></a>L360 | `.home-view` | `@media (max-width: 760px)` | 1 |
| <a id="u-cfd77fc28e"></a>L361 | `.home-view .panel` | `@media (max-width: 760px)` | 1 |
| <a id="u-225bd15ab7"></a>L362 | `.guide-slide` | `@media (max-width: 760px)` | 2 |
| <a id="u-b4a041fa81"></a>L363 | `.guide-slide-copy` | `@media (max-width: 760px)` | 1 |
| <a id="u-6adea2f9a2"></a>L364 | `.guide-slide h2` | `@media (max-width: 760px)` | 2 |
| <a id="u-4d46656383"></a>L365 | `.guide-slide p` | `@media (max-width: 760px)` | 1 |
| <a id="u-0d7f0a76c4"></a>L366 | `.guide-slide .guide-slide-btn` | `@media (max-width: 760px)` | 3 |
| <a id="u-82edadf357"></a>L367 | `.guide-slide-print` | `@media (max-width: 760px)` | 3 |
| <a id="u-5db77b27d4"></a>L368 | `.guide-slide-print svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-aafd2f91f2"></a>L369 | `.guide-slide-print::after` | `@media (max-width: 760px)` | 2 |
| <a id="u-feb776d232"></a>L370 | `.guide-carousel-footer` | `@media (max-width: 760px)` | 1 |

#### <a id="u-52b2b5e17f"></a>L373–401 · 我的

「我的」页：最宽 640px 居中；账号卡含印章、账号文字和三格数字，下面是 54px 高的入口行；最下面 `.me-exit` 里是整行的退出按钮 `.me-logout` 和不显眼的注销文字按钮 `.me-delete`。宽度 520px 以内绑定按钮独占一行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2ac59987fc"></a>L374 | `.me-view` |  | 4 |
| <a id="u-81fb089179"></a>L375 | `.me-card` |  | 4 |
| <a id="u-4f24c42c8c"></a>L376 | `.me-card .brand-logo` |  | 3 |
| <a id="u-673bb29a9c"></a>L377 | `.account-status` |  | 2 |
| <a id="u-889663cb6c"></a>L378 | `.player-line` |  | 5 |
| <a id="u-94d44d21ad"></a>L379 | `.me-card .btn` |  | 1 |
| <a id="u-9d90ff07a6"></a>L380–383 | `@media (max-width: 520px)` |  | 2 条子规则 |
| <a id="u-b264cfc576"></a>L381 | `.me-card` | `@media (max-width: 520px)` | 1 |
| <a id="u-dd0dad7372"></a>L382 | `.me-card .btn` | `@media (max-width: 520px)` | 1 |
| <a id="u-b1982f2044"></a>L384 | `.me-stats` |  | 6 |
| <a id="u-9091cfefce"></a>L385 | `.me-stats dt` |  | 2 |
| <a id="u-0753ee3092"></a>L386 | `.me-stats dd` |  | 4 |
| <a id="u-4c7c32db3d"></a>L387 | `.me-list.panel` |  | 1 |
| <a id="u-3090be6abd"></a>L388 | `.me-row` |  | 13 |
| <a id="u-825336238b"></a>L389 | `.me-row:first-child` |  | 1 |
| <a id="u-aa484eb2f1"></a>L390 | `button.me-row` |  | 1 |
| <a id="u-08b120bcb7"></a>L391 | `button.me-row:hover` |  | 1 |
| <a id="u-787bd3c1c4"></a>L392 | `.me-row > span` |  | 1 |
| <a id="u-b05108eaf8"></a>L393 | `.me-row > .me-value` |  | 4 |
| <a id="u-206fcd37ba"></a>L394 | `.me-row .icon:first-child` |  | 1 |
| <a id="u-1f3cda0254"></a>L395 | `.me-row .icon:last-child` |  | 3 |
| <a id="u-b0c7cc131e"></a>L396 | `.me-exit` |  | 3 |
| <a id="u-de9d3aadc0"></a>L397 | `.me-logout` |  | 13 |
| <a id="u-af33d8e021"></a>L398 | `.me-logout .icon` |  | 3 |
| <a id="u-0f229cda99"></a>L399 | `.me-logout:hover` |  | 1 |
| <a id="u-895bde82a6"></a>L400 | `.me-delete` |  | 7 |
| <a id="u-a4ed09338f"></a>L401 | `.me-delete:hover` |  | 1 |

#### <a id="u-3057fc2ff2"></a>L403–417 · 仓库与抽卡结果的卡片

抽卡结果与仓库的小卡片：520px 以内每行三张；定义各品质和棱彩版的文字色 `--rarity-ink`，明暗各一套；棱彩版另有一段彩虹渐变 `--prism`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f9f1cc2361"></a>L404–407 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-79c414ac66"></a>L405–406 | `.result-grid, .inventory-list` | `@media (max-width: 520px)` | 2 |
| <a id="u-5ca4767016"></a>L408 | `.r-rare` |  | 1 |
| <a id="u-1e21760fe1"></a>L409 | `.r-epic` |  | 1 |
| <a id="u-baa3cea2a4"></a>L410 | `.r-legendary` |  | 1 |
| <a id="u-abb20fab63"></a>L411 | `.r-ultimate` |  | 1 |
| <a id="u-eb6ce582f6"></a>L412 | `.prism` |  | 2 |
| <a id="u-d2b9d9071d"></a>L413 | `.theme-dark .r-rare` |  | 1 |
| <a id="u-615243b128"></a>L414 | `.theme-dark .r-epic` |  | 1 |
| <a id="u-c7fc14ea41"></a>L415 | `.theme-dark .r-legendary` |  | 1 |
| <a id="u-93ed1273c8"></a>L416 | `.theme-dark .r-ultimate` |  | 1 |
| <a id="u-d9dfb96148"></a>L417 | `.theme-dark .prism` |  | 2 |

#### <a id="u-59471f402a"></a>L418–420 · 棱彩版的星星是一段彩虹渐变

棱彩版小卡片和图鉴展示位上的星星：用 `--prism` 渐变做背景再裁成文字形状，六颗星连成一道彩虹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a77fbcd2c3"></a>L419–420 | `.prism:is(.pass-tile, .showcase-panel) p b, .prism .showcase-meta b` |  | 4 |

#### <a id="u-01a11af44c"></a>L421–430 · 4 星以上的缩略图隔几秒扫过一道光

4 星以上的小卡片隔几秒扫过一道光，5 星偏金、6 星偏红且更快，棱彩版是一道彩虹光；并给三档的卡面加上对应颜色的描边和光晕，棱彩版是银白描边，左粉、下黄、右蓝三色光晕。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-14e56a8a32"></a>L422 | `.pass-tile:is(.r-epic, .r-legendary, .r-ultimate) .art::after` |  | 7 |
| <a id="u-86fea677f2"></a>L423 | `.pass-tile.r-legendary .art::after` |  | 2 |
| <a id="u-8f945ab047"></a>L424 | `.pass-tile.r-ultimate .art::after` |  | 2 |
| <a id="u-a4be59f85e"></a>L425 | `.pass-tile.r-ultimate .art` |  | 1 |
| <a id="u-07d9ecf1d8"></a>L426 | `.pass-tile.prism .art::after` |  | 1 |
| <a id="u-680eca6af1"></a>L427 | `.pass-tile.prism .art` |  | 1 |
| <a id="u-e875cdc572"></a>L428 | `.pass-tile.r-legendary .art` |  | 1 |
| <a id="u-5e1636151b"></a>L429 | `.pass-tile.r-epic .art` |  | 1 |
| <a id="u-310c4fe10a"></a>L430 | `@keyframes tile-sweep` |  | 2 条子规则 |
| <a id="u-2c308551f0"></a>L430 | `0%, 55%` | `@keyframes tile-sweep` | 1 |
| <a id="u-203f09bd4d"></a>L430 | `100%` | `@keyframes tile-sweep` | 1 |

#### <a id="u-31515dfa38"></a>L432–450 · 图鉴与弹窗：手机上的小字放大到能看清

放大图鉴、展示位和弹窗里的小字，并把按钮高度调到便于点按；更新说明 `.update-notes` 保留换行；宽度 520px 以内再放大弹窗说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-06fe386ad3"></a>L433 | `.dex-source-title b` |  | 1 |
| <a id="u-3ac372faec"></a>L434–436 | `.dex-source-title i, .dex-source-count, .dex-pair-head strong` |  | 1 |
| <a id="u-2d10b6eb86"></a>L437–439 | `.dex-form-meta, .dex-state, .dex-pair-head span` |  | 1 |
| <a id="u-047794f2b9"></a>L440 | `.collection-back` |  | 1 |
| <a id="u-c8b87de069"></a>L441 | `.modal-card` |  | 1 |
| <a id="u-1e143c5ed7"></a>L442 | `.update-notes` |  | 2 |
| <a id="u-70aa8d937c"></a>L443–450 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-5883c1b4de"></a>L444–445 | `.modal-note, .rule-row` | `@media (max-width: 520px)` | 1 |
| <a id="u-af91e683d9"></a>L446–448 | `.rule-group-title, .rule-hint, .odds-note` | `@media (max-width: 520px)` | 1 |
| <a id="u-5526cd346d"></a>L449 | `.modal .btn` | `@media (max-width: 520px)` | 1 |

#### <a id="u-6e264c31dc"></a>L452–474 · 头像与资料

头像 `.avatar`（圆形、无图时显示字）、「我的」页的头像一行 `.me-face`，以及「编辑资料」弹窗 `.pf-*` 的裁剪圆框、缩放滑块、选图按钮和昵称输入框。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8527daa2db"></a>L453 | `.avatar` |  | 11 |
| <a id="u-afa8892848"></a>L454 | `.avatar img` |  | 5 |
| <a id="u-882e867f62"></a>L455 | `.me-face` |  | 12 |
| <a id="u-0909016af4"></a>L456 | `.me-face .avatar` |  | 3 |
| <a id="u-b5b6e03cb8"></a>L457 | `.me-face .account-status` |  | 4 |
| <a id="u-0da9c22bba"></a>L458 | `.me-face .account-status span` |  | 3 |
| <a id="u-8b65f4413a"></a>L459 | `.me-face .account-status .icon` |  | 4 |
| <a id="u-0e17562f2b"></a>L460 | `.pf-form` |  | 2 |
| <a id="u-3d39f25997"></a>L461 | `.pf-face` |  | 6 |
| <a id="u-1c912dccf9"></a>L462 | `.pf-face .avatar` |  | 3 |
| <a id="u-e03c9c69a9"></a>L463 | `.pf-face canvas` |  | 5 |
| <a id="u-64e8f074ef"></a>L464 | `.pf-face canvas:active` |  | 1 |
| <a id="u-9476126036"></a>L465 | `.pf-zoom` |  | 6 |
| <a id="u-a6cb046e76"></a>L466 | `.pf-zoom input` |  | 3 |
| <a id="u-399ac8f667"></a>L467 | `.pf-pick` |  | 3 |
| <a id="u-a0f5d22d0b"></a>L468 | `.pf-pick .btn` |  | 4 |
| <a id="u-06319a00c5"></a>L469 | `.pf-pick .btn:focus-within` |  | 2 |
| <a id="u-bd5824f3e8"></a>L470 | `.pf-file` |  | 4 |
| <a id="u-c9ce3322e8"></a>L471 | `.pf-name` |  | 3 |
| <a id="u-e695246b6f"></a>L472 | `.pf-name input` |  | 8 |
| <a id="u-1ccd3b809f"></a>L473 | `.pf-form .modal-note` |  | 1 |
| <a id="u-53e500b9d1"></a>L474 | `.pf-form .form-error:empty` |  | 1 |

