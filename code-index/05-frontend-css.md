# 前端样式

`public/_v024/minigames/pass/` 下的样式表。每个样式表按源码中的注释划分为若干「段」并附说明，段内逐条列出全部规则与 @规则。按 class 名反查请用 [CSS 类索引](14-css-classes.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/card-viewer.css`](#f-1199764fdd) | 138 | 102 | 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台（大隐藏另有自己的底色）、准备立… |
| [`public/_v024/minigames/pass/draw.css`](#f-900fc6774e) | 172 | 119 | 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡… |
| [`public/_v024/minigames/pass/farm/css/base.css`](#f-54cda42fda) | 588 | 175 | 农庄页的基础样式：深色配色变量、顶栏、导航、标题头、面板、按钮、印章徽章、弹层、提示条和进度条。 |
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
| [`public/_v024/minigames/pass/intro.css`](#f-5b7147c47b) | 229 | 128 | 入场画面的样式：角标、大标题、载入条、账号面板和进游戏的斜切过场，含横屏、竖屏、矮屏、没有 WebGL 和减少动态效果的适配。 |
| [`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1) | 475 | 274 | 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` … |
| [`public/_v024/minigames/pass/reveal.css`](#f-b22b48b1ea) | 182 | 130 | 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手… |
| [`public/_v024/minigames/pass/showcase.css`](#f-3ebf5c792a) | 36 | 33 | 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。 |
| [`public/_v024/minigames/pass/style.css`](#f-a56c69a095) | 987 | 331 | 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3… |
| [`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276) | 395 | 289 | 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与缘元、启动屏、导航栏与滑块、页面切换过渡、盒面风格的首页轮播… |
| [`public/_v024/minigames/pass/warehouse.css`](#f-d4eac4d787) | 113 | 44 | 仓库的样式：星级分类条、筛选下拉、叠放的同款、小卡片的角标位置，以及整理重复和一摞明细的弹窗。在 `ui.css` 之后加载。 |

## 逐文件索引

### `public/_v024/minigames/pass/card-viewer.css` <a id="f-1199764fdd"></a>

> 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台（大隐藏另有自己的底色）、准备立体画面时先弹出来的垫图、圆形按钮、工具条、信息面板和磨损刻度、分享面板、无 WebGL 的平面翻面版，含宽屏、横屏手机、矮屏和减少动态效果适配。

- 类型 css · 138 行 · 10,712 字节 · blob `bcc3b9f119` · 解析：postcss · 索引单元 102
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

#### <a id="u-c5cbb59ad2"></a>L1–16 · 通行证检视：深色展台，底色带一点品质色（--tier），信息收在下面的面板里。--spot 是通行证背后那团光的位置。

检视器的整体布局：`.cv` 全屏深色展台，底色是一团带品质色 `--tier` 的光，位置由 `--spot` 决定（宽屏时挪到左边）；大隐藏另有自己的展台底色，`.cv-crimson`（猩红）是酒红的暗底加卡后面一团深红，`.cv-prism`（棱彩）是夜色底上几团很淡的彩光，都压得很暗。之后是按钮的公共样式、左上右上的圆形按钮、舞台 `.cv-stage`（画布准备好加 `live` 才淡入）、背后的大字 `.cv-word`、垫图 `.cv-poster`、提示、工具条、信息面板、磨损刻度和提示条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-946ca56256"></a>L2–16 | `.cv` |  | 13 |

#### <a id="u-9711552f9e"></a>L17–46 · 大隐藏的展台。猩红：酒红的暗底，卡后面一团深红，底下一点余烬；殿堂：夜色底上几团很淡的彩光。都压得很暗，不抢卡面。

大隐藏的展台底色：`.cv.cv-crimson` 是酒红的暗底，卡后面一团深红、底下一点余烬；`.cv.cv-prism` 是夜色底上蓝、粉、紫、金几团很淡的彩光。光团位置用 `--spot`，宽屏另有一套。类名由 `card-viewer.js` 的 `openCardViewer` 按 `toneOf` 加上。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-605fb83ebe"></a>L18–23 | `.cv.cv-crimson` |  | 1 |
| <a id="u-b60d31ab79"></a>L24–31 | `.cv.cv-prism` |  | 1 |
| <a id="u-23e8a7699a"></a>L32 | `.cv:focus` |  | 1 |
| <a id="u-ded5b1fb30"></a>L33 | `.cv button` |  | 11 |
| <a id="u-66ea44b972"></a>L34 | `.cv button[hidden]` |  | 1 |
| <a id="u-367076c546"></a>L35 | `.cv button:focus-visible` |  | 2 |
| <a id="u-69c41bc5c9"></a>L36 | `.cv button:disabled` |  | 2 |
| <a id="u-df1cf8c8bf"></a>L37 | `.cv svg` |  | 8 |
| <a id="u-543639976d"></a>L38 | `.cv-head` |  | 6 |
| <a id="u-4144e5fbf5"></a>L39 | `.cv-head button` |  | 5 |
| <a id="u-79c189577b"></a>L40 | `.cv-head button:hover` |  | 1 |
| <a id="u-ae6b00e5ac"></a>L41 | `.cv-head svg` |  | 2 |
| <a id="u-a5f2101d5f"></a>L42 | `.cv-stage` |  | 8 |
| <a id="u-e773fbf531"></a>L43 | `.cv-stage:active` |  | 1 |
| <a id="u-6d4db74ab9"></a>L44 | `.cv-stage > canvas` |  | 6 |
| <a id="u-5fb7df39af"></a>L45 | `.cv-stage.live > canvas` |  | 1 |
| <a id="u-131629bf2c"></a>L46 | `.cv-word` |  | 10 |

#### <a id="u-79144f3b66"></a>L47–85 · 垫图：立体的在后台准备时先弹出来，这段动画不占主线程，准备得再慢也不卡。

垫图 `.cv-poster`（弹出动画 `cv-rise`）、5 秒后淡出的单行操作提示 `.cv-hint`、胶囊工具条 `.cv-tools`，以及信息面板 `.cv-info`：星级标签 `.cv-tier`（底色是 `--tier`，棱彩版用 `--badge` 的彩虹渐变）、按最长单词缩字号的标题、钢印号、磨损刻度 `.cv-scale`、三格资料 `.cv-facts` 和提示条 `.cv-toast`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3075dc353a"></a>L48 | `.cv-poster` |  | 7 |
| <a id="u-c9f38176af"></a>L49 | `.cv-hint` |  | 8 |
| <a id="u-704a65d393"></a>L50 | `.cv-tools` |  | 8 |
| <a id="u-383dde068a"></a>L51 | `.cv-tools button` |  | 2 |
| <a id="u-4c57e93955"></a>L52 | `.cv-tools svg` |  | 2 |
| <a id="u-fa6f8f06e8"></a>L53 | `.cv-tools button:hover` |  | 1 |
| <a id="u-94fa5d484f"></a>L54–55 | `.cv-tools [aria-pressed="true"], .cv-tools [aria-pressed="true"]:hover` |  | 2 |
| <a id="u-49c960c28f"></a>L57 | `.cv-info` |  | 4 |
| <a id="u-d4ca96de73"></a>L58–61 | `.cv-info p, .cv-info h1, .cv-info dl, .cv-info dd` |  | 1 |
| <a id="u-dfd15a1828"></a>L62 | `.cv-title` |  | 4 |
| <a id="u-70d7e9ab24"></a>L63 | `.cv-title > div` |  | 1 |
| <a id="u-c56960e318"></a>L64 | `.cv-tier` |  | 6 |
| <a id="u-0176ddf597"></a>L65 | `.cv-tier b` |  | 4 |
| <a id="u-bc71b66f8d"></a>L66 | `.cv-info h1` |  | 3 |
| <a id="u-43c69afa42"></a>L67 | `.cv-serial` |  | 2 |
| <a id="u-233b699e8d"></a>L68 | `.cv-serial small` |  | 3 |
| <a id="u-9d6eb85a93"></a>L69 | `.cv-serial b` |  | 2 |
| <a id="u-9e15dbcca1"></a>L70 | `.cv-wear` |  | 1 |
| <a id="u-96d7699ce7"></a>L71 | `.cv-wear > p` |  | 5 |
| <a id="u-2314a8929b"></a>L72 | `.cv-wear b` |  | 1 |
| <a id="u-eb9c8a0ccf"></a>L73 | `.cv-wear span` |  | 2 |
| <a id="u-4ea4026dbb"></a>L74 | `.cv-wear small` |  | 2 |
| <a id="u-230383a6d3"></a>L75 | `.cv-scale` |  | 5 |
| <a id="u-39fb5d4eaf"></a>L76 | `.cv-scale u` |  | 5 |
| <a id="u-03af0d88d2"></a>L77 | `.cv-scale i` |  | 8 |
| <a id="u-b24beac9a0"></a>L78 | `.cv-facts` |  | 6 |
| <a id="u-bc9981670a"></a>L79 | `.cv-facts div` |  | 3 |
| <a id="u-ce0d62d3ad"></a>L80 | `.cv-facts div + div` |  | 1 |
| <a id="u-6ed638769a"></a>L81 | `.cv-facts dt` |  | 2 |
| <a id="u-fe1dd482fd"></a>L82 | `.cv-facts dd` |  | 4 |
| <a id="u-be60175996"></a>L83 | `.cv-note` |  | 4 |
| <a id="u-2757cc4def"></a>L84 | `.cv-toast` |  | 11 |
| <a id="u-ee682d0dfd"></a>L85 | `.cv-toast:empty` |  | 1 |

#### <a id="u-5d55f0c6a0"></a>L87–112 · 分享面板

分享面板 `.cv-share`（预览图按可用空间缩放，主按钮占一整行）和没有 WebGL 时能翻面的平面通行证 `.cv-flat`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c9190ad9be"></a>L88 | `.cv-share` |  | 8 |
| <a id="u-78444e57e2"></a>L89 | `.cv-share section` |  | 7 |
| <a id="u-9691a56cd2"></a>L90 | `.cv-share-view` |  | 6 |
| <a id="u-dcaaf1cd24"></a>L91 | `.cv-share-view canvas` |  | 4 |
| <a id="u-4e3d2548df"></a>L92 | `.cv-share-acts` |  | 4 |
| <a id="u-915e0b6e6b"></a>L93 | `.cv-share-acts button` |  | 5 |
| <a id="u-bf1fcf18d8"></a>L94 | `.cv-share-acts .main` |  | 4 |
| <a id="u-99f567acdc"></a>L96 | `.cv-flat` |  | 8 |
| <a id="u-ce371efb0f"></a>L97 | `.cv-flat.back` |  | 1 |
| <a id="u-6697b3ad0b"></a>L98 | `.cv-flat > div` |  | 6 |
| <a id="u-33f2063210"></a>L99 | `.cv-flat > div + div` |  | 1 |
| <a id="u-999d5c7b08"></a>L100 | `.cv-flat canvas` |  | 4 |
| <a id="u-4088d73127"></a>L102–112 | `@media (min-width: 900px)` |  | 9 条子规则 |
| <a id="u-860816e466"></a>L103 | `.cv` | `@media (min-width: 900px)` | 3 |
| <a id="u-f6ec7d2177"></a>L104 | `.cv.cv-crimson` | `@media (min-width: 900px)` | 1 |
| <a id="u-043e7b07a2"></a>L105 | `.cv.cv-prism` | `@media (min-width: 900px)` | 1 |
| <a id="u-06bed8c3f2"></a>L106 | `.cv-head` | `@media (min-width: 900px)` | 1 |
| <a id="u-0e0b1990df"></a>L107 | `.cv-hint` | `@media (min-width: 900px)` | 1 |
| <a id="u-dc36116eab"></a>L108 | `.cv-tools` | `@media (min-width: 900px)` | 2 |
| <a id="u-a7af310aa7"></a>L109 | `.cv-info` | `@media (min-width: 900px)` | 5 |
| <a id="u-1a51ab4164"></a>L110 | `.cv-info h1` | `@media (min-width: 900px)` | 1 |
| <a id="u-56b6d19a2d"></a>L111 | `.cv-word` | `@media (min-width: 900px)` | 1 |

#### <a id="u-1142a6208c"></a>L113–138 · 横屏手机：信息放右边，少占高度

窄屏和矮屏的适配：横屏手机（窄于 900px 且高不超过 520px）把信息面板放到右侧 300px 并可滚动，隐藏提示和大字；矮屏（高不超过 700px）去掉提示、缩小卡名和间距；开启减少动态效果时关掉各种过渡和垫图的弹出。末尾是动画 `cv-in`、`cv-rise`、`cv-pop`、`cv-hint`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6290554c12"></a>L114–120 | `@media (max-width: 899px) and (max-height: 520px)` |  | 4 条子规则 |
| <a id="u-ca1c1d571f"></a>L115 | `.cv` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-109dbf3472"></a>L116–117 | `.cv-hint, .cv-word` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-4af7544a72"></a>L118 | `.cv-tools` | `@media (max-width: 899px) and (max-height: 520px)` | 2 |
| <a id="u-ad9dbeab1e"></a>L119 | `.cv-info` | `@media (max-width: 899px) and (max-height: 520px)` | 4 |
| <a id="u-3bedefccb8"></a>L121–127 | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` |  | 5 条子规则 |
| <a id="u-2713ede014"></a>L122 | `.cv-hint` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-7e660a251f"></a>L123 | `.cv-info` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-ae3ca72cf8"></a>L124 | `.cv-info h1` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-d0aab50573"></a>L125 | `.cv-wear` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-1877d906c5"></a>L126 | `.cv-facts` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 2 |
| <a id="u-4615cc6daf"></a>L128–134 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-37873689a2"></a>L129–133 | `.cv, .cv-share, .cv-share-view canvas, .cv-poster, .cv-flat` | `@media (prefers-reduced-motion: reduce)` | 2 |
| <a id="u-b3435a8fb5"></a>L135 | `@keyframes cv-in` |  | 1 条子规则 |
| <a id="u-ec7bc7d17f"></a>L135 | `from` | `@keyframes cv-in` | 1 |
| <a id="u-dccb2c2725"></a>L136 | `@keyframes cv-rise` |  | 2 条子规则 |
| <a id="u-625008a2b0"></a>L136 | `from` | `@keyframes cv-rise` | 2 |
| <a id="u-a5e969a8c5"></a>L136 | `40%` | `@keyframes cv-rise` | 1 |
| <a id="u-9165d80ec5"></a>L137 | `@keyframes cv-pop` |  | 1 条子规则 |
| <a id="u-ba94764bfe"></a>L137 | `from` | `@keyframes cv-pop` | 2 |
| <a id="u-df651cff36"></a>L138 | `@keyframes cv-hint` |  | 3 条子规则 |
| <a id="u-c54575e56f"></a>L138 | `0%` | `@keyframes cv-hint` | 1 |
| <a id="u-f81f1b791e"></a>L138 | `12%, 78%` | `@keyframes cv-hint` | 1 |
| <a id="u-b8d16f54c1"></a>L138 | `100%` | `@keyframes cv-hint` | 1 |

### `public/_v024/minigames/pass/draw.css` <a id="f-900fc6774e"></a>

> 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡确认框，以及平板、手机、矮屏和横屏的布局。类名大多以 `draw-` 开头。

- 类型 css · 172 行 · 10,188 字节 · blob `6d39098b8a` · 解析：postcss · 索引单元 119
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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

- 类型 css · 588 行 · 20,848 字节 · blob `c7a1a3f936` · 解析：postcss · 索引单元 175
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)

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

#### <a id="u-b5fb20e041"></a>L70–164 · ── 顶栏 ──

顶栏：品牌图标与站名、庄园状态和天气、余额胶囊、仓库/玩法/消息/返回按钮与角标、全屏按钮（APP 里隐藏）和沉浸模式的顶栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c2fc172ab5"></a>L71–85 | `.topbar` |  | 13 |
| <a id="u-24dd0148bc"></a>L86 | `.topbar::-webkit-scrollbar` |  | 1 |
| <a id="u-bc521cc8d0"></a>L87 | `.brand` |  | 5 |
| <a id="u-62e6643783"></a>L88–93 | `.brand-mark` |  | 4 |
| <a id="u-96c7f2b86f"></a>L94 | `.brand-copy` |  | 4 |
| <a id="u-fcc2edf4c9"></a>L95 | `.brand-copy b` |  | 4 |
| <a id="u-572a660756"></a>L96 | `.brand-copy small` |  | 4 |
| <a id="u-20887ef73f"></a>L97 | `.topbar-center` |  | 7 |
| <a id="u-db3ee2350e"></a>L98 | `.top-status` |  | 4 |
| <a id="u-b6dc6f91ca"></a>L99 | `.top-status i` |  | 5 |
| <a id="u-4a39fec227"></a>L100 | `.top-divider` |  | 3 |
| <a id="u-a752fc6422"></a>L101 | `.top-weather` |  | 1 |
| <a id="u-4a4961f23d"></a>L102 | `.topbar-actions` |  | 5 |
| <a id="u-ae0b7cc154"></a>L103–114 | `.top-coin` |  | 10 |
| <a id="u-8c680834f5"></a>L115 | `.top-coin .top-icon` |  | 2 |
| <a id="u-45da830d7a"></a>L116 | `.top-coin .icon` |  | 2 |
| <a id="u-016448e2af"></a>L117 | `.top-coin-label` |  | 3 |
| <a id="u-09e501a0ec"></a>L118 | `.top-coin b` |  | 3 |
| <a id="u-3ce5a1316d"></a>L119–131 | `.top-btn` |  | 11 |
| <a id="u-357490402b"></a>L132 | `.top-btn:hover` |  | 3 |
| <a id="u-1e4eb38cc0"></a>L133 | `.top-btn em` |  | 1 |
| <a id="u-56cb033f0e"></a>L134–145 | `.top-badge` |  | 10 |
| <a id="u-8b6d19048b"></a>L146–158 | `.fullscreen-btn` |  | 11 |
| <a id="u-3d502183f6"></a>L159 | `.in-app .fullscreen-btn` |  | 1 |
| <a id="u-72c62574dc"></a>L160 | `.fullscreen-btn:hover` |  | 2 |
| <a id="u-f7a293c6c1"></a>L161 | `.fullscreen-btn:focus-visible` |  | 2 |
| <a id="u-3bf20c77c3"></a>L162 | `.fullscreen-btn .icon` |  | 2 |
| <a id="u-9e5c688ffa"></a>L163 | `.fullscreen-btn[aria-pressed="true"]` |  | 3 |
| <a id="u-4231711bf9"></a>L164 | `html.immersive .topbar` |  | 3 |

#### <a id="u-f7d63e147f"></a>L166–198 · v41：升级面板 / 扩建施工提示（农场·牧场·鱼塘共用）

升级面板的说明、当前加成和条件文字，施工中的提示条；末尾还有顶栏右侧掌柜名片的样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fae702786d"></a>L167 | `.upgrade-body` |  | 4 |
| <a id="u-e790783a38"></a>L168 | `.upgrade-desc` |  | 4 |
| <a id="u-3651cde813"></a>L169 | `.upgrade-now` |  | 6 |
| <a id="u-6a7507094a"></a>L170 | `.upgrade-now b` |  | 4 |
| <a id="u-9aff23e617"></a>L171–181 | `.build-note` |  | 9 |
| <a id="u-5e39fa1c6f"></a>L182 | `.build-note .icon` |  | 4 |
| <a id="u-abb7f3d35f"></a>L183 | `.upgrade-req` |  | 4 |
| <a id="u-f3a667a915"></a>L184 | `.top-profile` |  | 6 |
| <a id="u-86dd29dd0f"></a>L185–195 | `.profile-seal` |  | 9 |
| <a id="u-555cfb99f8"></a>L196 | `.profile-copy` |  | 4 |
| <a id="u-66271d1a30"></a>L197 | `.profile-copy b` |  | 3 |
| <a id="u-cc7b5e1854"></a>L198 | `.profile-copy small` |  | 3 |

#### <a id="u-fa7ced7151"></a>L200–261 · ── 左侧导航 ──

桌面左侧竖排导航：按钮、图标、选中态和左侧金色指示条，底部「四季」题字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b179931a9f"></a>L201–214 | `.rail` |  | 12 |
| <a id="u-52f0229275"></a>L215 | `.rail-nav` |  | 5 |
| <a id="u-d1219de91d"></a>L216–231 | `.rail-item` |  | 14 |
| <a id="u-39f1b0f812"></a>L232 | `.rail-ico` |  | 1 |
| <a id="u-a46fd31fda"></a>L233 | `.rail-ico .icon` |  | 2 |
| <a id="u-673f301e80"></a>L234 | `.rail-item:hover` |  | 4 |
| <a id="u-cd1a9fcfff"></a>L235–240 | `.rail-item.is-active` |  | 4 |
| <a id="u-f47eff72a9"></a>L241–251 | `.rail-item.is-active::before` |  | 9 |
| <a id="u-6b7661cba0"></a>L252–258 | `.rail-foot` |  | 5 |
| <a id="u-731884a63b"></a>L259 | `.rail-foot b` |  | 5 |
| <a id="u-8b884090f7"></a>L260 | `.rail-foot small` |  | 4 |
| <a id="u-bac4557333"></a>L261 | `.rail-kicker` |  | 3 |

#### <a id="u-b3901ffc19"></a>L263–274 · ── 工作区 ──

正文滚动区的位置与内边距，以及页面容器 .view 的最大宽度和居中。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5000fff365"></a>L264–273 | `.workspace` |  | 8 |
| <a id="u-3e9a245dc3"></a>L274 | `.view` |  | 3 |

#### <a id="u-5fdb20e07e"></a>L276–312 · ── 标题头 ──

每页顶部标题头：英文眉题、大标题、红色印章、副标题和右侧数据小牌。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2bfcdb3bb5"></a>L277 | `.view-head` |  | 5 |
| <a id="u-636811f718"></a>L278 | `.head-main` |  | 1 |
| <a id="u-bd5dd0c828"></a>L279 | `.eyebrow` |  | 6 |
| <a id="u-52a325e48d"></a>L280 | `.title-row` |  | 4 |
| <a id="u-13b9e3e009"></a>L281 | `.page-title` |  | 4 |
| <a id="u-5a165bc262"></a>L282–296 | `.title-seal` |  | 13 |
| <a id="u-d96c8b605f"></a>L297 | `.page-sub` |  | 4 |
| <a id="u-5e6cd89a71"></a>L298 | `.head-stats` |  | 6 |
| <a id="u-0ac1846b28"></a>L299–309 | `.stat-chip` |  | 9 |
| <a id="u-ec57dc823e"></a>L310 | `.stat-chip em` |  | 3 |
| <a id="u-302e5f4f03"></a>L311 | `.stat-chip b` |  | 3 |
| <a id="u-790a3f8cb9"></a>L312 | `.stat-chip.is-gold b` |  | 1 |

#### <a id="u-bef9bebf55"></a>L314–340 · ── 面板 ──

通用面板外框、顶部高光线、面板头、标题与右侧按钮区。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7970ba1dfd"></a>L315–322 | `.panel` |  | 6 |
| <a id="u-15d07e8d6d"></a>L323–332 | `.panel::after` |  | 8 |
| <a id="u-d5ac32f22f"></a>L333 | `.panel-pad` |  | 1 |
| <a id="u-b7b8474d1a"></a>L334 | `.panel-head` |  | 5 |
| <a id="u-c89af75007"></a>L335 | `.panel-head.compact` |  | 1 |
| <a id="u-af88e12eea"></a>L336 | `.panel-kicker` |  | 7 |
| <a id="u-0eb9769e80"></a>L337 | `.panel-title-row` |  | 4 |
| <a id="u-c63cf5256f"></a>L338 | `.panel-title` |  | 3 |
| <a id="u-76c437d023"></a>L339 | `.panel-meta` |  | 3 |
| <a id="u-f41edb85fa"></a>L340 | `.panel-actions` |  | 5 |

#### <a id="u-b69a6a745e"></a>L342–373 · ── 按钮 ──

按钮的通用外形、悬停按下禁用态，以及金色、绿色、暖色、描边几种款式和小号、整行宽度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-01e6f73a00"></a>L343–358 | `.btn` |  | 14 |
| <a id="u-96a3fa8cc5"></a>L359 | `.btn:hover` |  | 3 |
| <a id="u-62aec4a8ad"></a>L360 | `.btn:active` |  | 1 |
| <a id="u-021b7d6ae7"></a>L361 | `.btn:disabled, .btn[aria-disabled="true"]` |  | 3 |
| <a id="u-a529ab024d"></a>L362 | `.btn .icon` |  | 2 |
| <a id="u-378b0114f2"></a>L363 | `.btn-primary` |  | 5 |
| <a id="u-be5b0d042b"></a>L364 | `.btn-primary:hover` |  | 2 |
| <a id="u-c06f3bd0ad"></a>L365 | `.btn-green` |  | 3 |
| <a id="u-5e630a7d6b"></a>L366 | `.btn-green:hover` |  | 1 |
| <a id="u-2770d7430d"></a>L367 | `.btn-warm` |  | 3 |
| <a id="u-851d5f7f69"></a>L368 | `.btn-warm:hover` |  | 1 |
| <a id="u-0b3d6311d5"></a>L369 | `.btn-ghost` |  | 3 |
| <a id="u-0466b4ee82"></a>L370 | `.btn-ghost:hover` |  | 2 |
| <a id="u-3c5c1410c3"></a>L371 | `.btn-sm` |  | 4 |
| <a id="u-dad1fb009b"></a>L372 | `.btn-wide` |  | 1 |
| <a id="u-7654173f74"></a>L373 | `.btn.is-selected` |  | 3 |

#### <a id="u-8e3a3894ec"></a>L375–409 · ── 通用小件 ──

字形印章、动物与鱼的圆形徽章，没有图片时显示文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3420e19c17"></a>L376–387 | `.glyph-token` |  | 10 |
| <a id="u-5d8524cc58"></a>L388–399 | `.creature-badge` |  | 10 |
| <a id="u-3f42fad087"></a>L400 | `.creature-animal::after` |  | 2 |
| <a id="u-79a4c55a1e"></a>L401 | `.creature-badge` |  | 1 |
| <a id="u-a4cfc8786b"></a>L402–409 | `.creature-animal::before` |  | 6 |

#### <a id="u-f83c1960da"></a>L411–475 · ── imported / generated artwork ──

把印章和徽章换成图片后的样式，区分正式图与线描占位图；还有小标签和金色、绿色、数字的文字类。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bae14cefe0"></a>L412–418 | `.glyph-token.art-token` |  | 5 |
| <a id="u-0c0d6c79c6"></a>L419–426 | `.glyph-token.art-token > img` |  | 6 |
| <a id="u-ca086e3185"></a>L427–429 | `.glyph-token.art-token.has-art` |  | 1 |
| <a id="u-0416a6508a"></a>L430–433 | `.glyph-token.art-token.is-placeholder-art` |  | 2 |
| <a id="u-a6e94dc431"></a>L434–437 | `.creature-badge.art-creature` |  | 2 |
| <a id="u-80bbf6ba21"></a>L438–447 | `.creature-badge.art-creature > img` |  | 8 |
| <a id="u-ae5b247f03"></a>L448–452 | `.creature-badge.art-creature.is-placeholder-art` |  | 3 |
| <a id="u-c137c18520"></a>L453–456 | `.creature-badge.art-creature.is-placeholder-art::before` |  | 2 |
| <a id="u-71e40df828"></a>L457–459 | `.creature-badge.art-creature.has-art` |  | 1 |
| <a id="u-48c731deaa"></a>L460–472 | `.tag` |  | 11 |
| <a id="u-323e69af3e"></a>L473 | `.gold` |  | 1 |
| <a id="u-64ab993c52"></a>L474 | `.green` |  | 1 |
| <a id="u-03ec4a1be6"></a>L475 | `.num` |  | 1 |

#### <a id="u-c128b7fd28"></a>L477–588 · ── 弹层 ──

遮罩、右侧抽屉、居中对话框、底部提示条和它们的进出动画，通用进度条，以及减少动态效果时关掉动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cb59a8c8c6"></a>L478–486 | `.scrim` |  | 7 |
| <a id="u-625cf7c8dd"></a>L487 | `.scrim-sheet` |  | 1 |
| <a id="u-57085c2839"></a>L488–502 | `.sheet` |  | 11 |
| <a id="u-1ff13ec714"></a>L503 | `.sheet-head` |  | 6 |
| <a id="u-8c532e0fc8"></a>L504 | `.sheet-title` |  | 3 |
| <a id="u-3d5bf24af4"></a>L505 | `.sheet-sub` |  | 3 |
| <a id="u-fd206b8cc4"></a>L506 | `.sheet-body` |  | 3 |
| <a id="u-aa2ec577bc"></a>L507–517 | `.sheet-close, .dialog-close` |  | 9 |
| <a id="u-b615da2285"></a>L518 | `.sheet-close:hover, .dialog-close:hover` |  | 2 |
| <a id="u-a773601086"></a>L519 | `.dialog-wrap` |  | 3 |
| <a id="u-92a8191d5c"></a>L520–532 | `.dialog` |  | 9 |
| <a id="u-5deb4bd9cf"></a>L533 | `.dialog-head` |  | 5 |
| <a id="u-64c7599023"></a>L534 | `.dialog-kicker` |  | 4 |
| <a id="u-4eb6173df5"></a>L535 | `.dialog-title` |  | 4 |
| <a id="u-5048d4b3a1"></a>L536 | `.dialog-body` |  | 1 |
| <a id="u-3c6fa1765c"></a>L537 | `.dialog-close` |  | 3 |
| <a id="u-3f9977dc12"></a>L539–552 | `.toast-root` |  | 12 |
| <a id="u-23fd728521"></a>L553–563 | `.toast` |  | 9 |
| <a id="u-52ced2ef10"></a>L564 | `.toast.is-out` |  | 1 |
| <a id="u-a20ba2702f"></a>L566 | `@keyframes fadeIn` |  | 2 条子规则 |
| <a id="u-34c95c8a20"></a>L566 | `from` | `@keyframes fadeIn` | 1 |
| <a id="u-9d756181b0"></a>L566 | `to` | `@keyframes fadeIn` | 1 |
| <a id="u-37c1746188"></a>L567 | `@keyframes sheetIn` |  | 2 条子规则 |
| <a id="u-f03a66ede7"></a>L567 | `from` | `@keyframes sheetIn` | 2 |
| <a id="u-24d223f6df"></a>L567 | `to` | `@keyframes sheetIn` | 2 |
| <a id="u-e9621219d1"></a>L568 | `@keyframes dialogIn` |  | 2 条子规则 |
| <a id="u-823beb223d"></a>L568 | `from` | `@keyframes dialogIn` | 2 |
| <a id="u-939c65cdb2"></a>L568 | `to` | `@keyframes dialogIn` | 2 |
| <a id="u-7988b05ad3"></a>L569 | `@keyframes toastIn` |  | 2 条子规则 |
| <a id="u-822eb28aa8"></a>L569 | `from` | `@keyframes toastIn` | 2 |
| <a id="u-8c94bd0af7"></a>L569 | `to` | `@keyframes toastIn` | 2 |
| <a id="u-1f8e6a1eff"></a>L570 | `@keyframes toastOut` |  | 1 条子规则 |
| <a id="u-2818651b9e"></a>L570 | `to` | `@keyframes toastOut` | 2 |
| <a id="u-301396e1fd"></a>L572–577 | `.meter` |  | 4 |
| <a id="u-6aacd9f529"></a>L578–584 | `.meter > i, .meter > b` |  | 5 |
| <a id="u-71ba98425b"></a>L586–588 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-6e8d0f6165"></a>L587 | `*, *::before, *::after` | `@media (prefers-reduced-motion: reduce)` | 4 |

### `public/_v024/minigames/pass/farm/css/farm-compact.css` <a id="f-8787db2a5a"></a>

> 820px 以下农场页的紧凑排版，并在全页隐藏滚动条。

- 类型 css · 48 行 · 1,803 字节 · blob `03445b64b2` · 解析：postcss · 索引单元 30
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/css/ui-refresh.css`](#f-b549fb529d)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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

- 类型 css · 229 行 · 10,205 字节 · blob `418ab464e0` · 解析：postcss · 索引单元 184
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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
| <a id="u-fc2c24d2d0"></a>L57 | `.brand-mark` | `@media (max-width: 720px)` | 2 |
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
- 被引用：[`public/_v024/minigames/pass/farm/css/light.css`](#f-93d8930022)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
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

### `public/_v024/minigames/pass/intro.css` <a id="f-5b7147c47b"></a>

> 入场画面的样式：角标、大标题、载入条、账号面板和进游戏的斜切过场，含横屏、竖屏、矮屏、没有 WebGL 和减少动态效果的适配。

- 类型 css · 229 行 · 11,922 字节 · blob `54db062b52` · 解析：postcss · 索引单元 128
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/intro-shader.js`](03-frontend-js.md#f-283414aedd)

#### <a id="u-cdbf94adce"></a>L1–19 · 入场：载入画面、标题画面、账号面板和进游戏时的斜切过场。#entry 的 data-phase 是 load、title 或 auth。 …

文件开头：说明三个阶段和设计口径，定义 `.entry` 铺满全屏、纸色、墨色、琥珀色和缓动曲线，深色主题另一套。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-42f5eb6b7a"></a>L3–17 | `.entry` |  | 13 |
| <a id="u-da5dc0423d"></a>L18 | `.theme-dark .entry` |  | 2 |
| <a id="u-4a8b78c3da"></a>L19 | `.in-view` |  | 4 |

#### <a id="u-0cdc6609b7"></a>L20–27 · 没有 WebGL 时换成静止的立绘

没有 WebGL 时隐藏画布，用背景图放静止的立绘和一道斜切的琥珀色块。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-07bd636330"></a>L21 | `.in-plain .in-view` |  | 1 |
| <a id="u-ac7b594b57"></a>L22–27 | `.in-plain::before` |  | 4 |

#### <a id="u-9f51ba0772"></a>L29–76 · 角标

左上角的标牌、右侧竖排小字、两个十字标记和右上角的明暗切换按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a70feba2a6"></a>L30 | `.in-hud` |  | 3 |
| <a id="u-057c55cc03"></a>L31–42 | `.in-tag` |  | 10 |
| <a id="u-c4507f4a43"></a>L43 | `.in-tag img` |  | 2 |
| <a id="u-8f53cdaeda"></a>L44 | `.in-tag b` |  | 2 |
| <a id="u-e5999b5bbe"></a>L45 | `.in-tag span` |  | 4 |
| <a id="u-07405438ed"></a>L46–55 | `.in-side` |  | 8 |
| <a id="u-0909e4a838"></a>L56 | `.in-cross` |  | 5 |
| <a id="u-0213c305ae"></a>L57 | `.in-cross-a` |  | 2 |
| <a id="u-002014a7cb"></a>L58 | `.in-cross-b` |  | 2 |
| <a id="u-935251263a"></a>L59–74 | `.entry-theme` |  | 14 |
| <a id="u-abc3a0a948"></a>L75–76 | `.theme-dark .entry-theme .icon:first-child, .theme-light .entry-theme .icon:last-child` |  | 1 |

#### <a id="u-f8e73bbf92"></a>L78–97 · 大标题

大标题的位置、上下两半的描边和错开滑入、「通行证」色块的展开；载入时都藏着。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f43d1d8031"></a>L79–87 | `.in-logo` |  | 7 |
| <a id="u-92f0bfc703"></a>L88 | `.in-half` |  | 6 |
| <a id="u-858e152f0d"></a>L89 | `.in-plate` |  | 2 |
| <a id="u-bce5e4a011"></a>L90 | `.in-plate-back` |  | 1 |
| <a id="u-8c2becd954"></a>L91 | `.in-plate-word` |  | 1 |
| <a id="u-fec6daab12"></a>L92 | `.in-plate-dark` |  | 1 |
| <a id="u-525ea6e929"></a>L93 | `.in-latin` |  | 2 |
| <a id="u-18d3c76012"></a>L94 | `.in-latin-thin` |  | 3 |
| <a id="u-cc6d82d78c"></a>L95 | `[data-phase="load"] .in-upper` |  | 2 |
| <a id="u-dfff9c9295"></a>L96 | `[data-phase="load"] .in-lower` |  | 2 |
| <a id="u-48f8914793"></a>L97 | `[data-phase="load"] .in-plate` |  | 2 |

#### <a id="u-d65527c021"></a>L99–111 · 载入

载入画面底部的黑条：大号百分数、进度条、提示文字和「点击屏幕跳过」；离开载入阶段就滑下去。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6fe7593a1e"></a>L100 | `.in-load` |  | 6 |
| <a id="u-57d67625a7"></a>L101 | `.in-bar` |  | 2 |
| <a id="u-8a9d130bfe"></a>L102 | `.in-bar i` |  | 5 |
| <a id="u-c9588485fb"></a>L103 | `.in-foot` |  | 7 |
| <a id="u-b8ef3e47f3"></a>L104 | `.in-note::before` |  | 7 |
| <a id="u-acc65af035"></a>L105 | `.in-skip` |  | 2 |
| <a id="u-617fdd48eb"></a>L106 | `.in-count` |  | 8 |
| <a id="u-a8508b88ce"></a>L107 | `.in-count b` |  | 3 |
| <a id="u-39b62f831b"></a>L108 | `.in-count span` |  | 3 |
| <a id="u-38e5cc28db"></a>L109 | `.entry:not([data-phase="load"]) .in-load` |  | 1 |
| <a id="u-1ce1c4ffb6"></a>L110 | `.entry:not([data-phase="load"]) .in-count` |  | 1 |
| <a id="u-91fdcda04b"></a>L111 | `@keyframes in-blink` |  | 1 条子规则 |
| <a id="u-938c9ee164"></a>L111 | `50%` | `@keyframes in-blink` | 1 |

#### <a id="u-628721b700"></a>L113–121 · 点击继续

标题画面上「点击任意位置继续」的提示，稍后出现并轻轻闪动。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d02ce587b4"></a>L114 | `.in-tap` |  | 6 |
| <a id="u-1f9d1b9bfa"></a>L115 | `.in-tap span` |  | 10 |
| <a id="u-eae8c9cc13"></a>L116–117 | `.in-tap span::before, .in-tap span::after` |  | 4 |
| <a id="u-5e4da6007c"></a>L118 | `.in-tap span` |  | 1 |
| <a id="u-dcdb3486d6"></a>L119 | `[data-phase="title"] .in-tap` |  | 2 |
| <a id="u-5c84d4f504"></a>L120 | `[data-phase="title"] .in-tap span` |  | 1 |
| <a id="u-20c4d0964f"></a>L121 | `@keyframes in-breathe` |  | 1 条子规则 |
| <a id="u-bf79ecd0c8"></a>L121 | `50%` | `@keyframes in-breathe` | 1 |

#### <a id="u-152d61a961"></a>L123–183 · 账号面板

账号面板 `.entry-card` 的滑入、标题条、登录/注册页签、输入框、错误提示、登录和游客按钮、找回密码和下载链接，以及横屏时缩小的大标题。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a31c873506"></a>L124 | `.theme-dark .entry-card` |  | 2 |
| <a id="u-f6ff367ef3"></a>L125–141 | `.entry-card` |  | 15 |
| <a id="u-c45490e163"></a>L142 | `[data-phase="auth"] .entry-card` |  | 4 |
| <a id="u-6c404dcdbe"></a>L143 | `.in-head` |  | 6 |
| <a id="u-700c5e60d2"></a>L144 | `.in-head h1` |  | 4 |
| <a id="u-afcca8c145"></a>L145 | `.in-head span` |  | 3 |
| <a id="u-1e023f0ec0"></a>L146 | `.in-body` |  | 1 |
| <a id="u-f85a9b6c0c"></a>L147 | `.auth-tabs` |  | 4 |
| <a id="u-e8d1c272e0"></a>L148 | `.auth-tab` |  | 7 |
| <a id="u-5253fc1f6b"></a>L149 | `.auth-tab.active` |  | 2 |
| <a id="u-68d4dbda35"></a>L150 | `.auth-tab.active::after` |  | 5 |
| <a id="u-b3196aedb1"></a>L151 | `#authForm` |  | 1 |
| <a id="u-f6cdb18cba"></a>L152 | `.auth-field` |  | 1 |
| <a id="u-f0387342ba"></a>L153 | `.auth-field .icon` |  | 7 |
| <a id="u-9c43707860"></a>L154 | `.auth-field input` |  | 7 |
| <a id="u-0086a2aead"></a>L155 | `.auth-field input:focus` |  | 2 |
| <a id="u-05729fc67c"></a>L156 | `#authForm .form-error` |  | 1 |
| <a id="u-b348339b31"></a>L157 | `#authForm .form-error:empty` |  | 1 |
| <a id="u-ab624d0b3b"></a>L158–159 | `.in-go, .in-guest` |  | 8 |
| <a id="u-48f97de83b"></a>L160 | `.in-go` |  | 4 |
| <a id="u-7863bcff0e"></a>L161 | `.theme-dark .in-go` |  | 2 |
| <a id="u-11f6e93f6e"></a>L162–172 | `.in-go::after` |  | 7 |
| <a id="u-5cac29d606"></a>L173 | `.in-go:hover::after` |  | 1 |
| <a id="u-e12f9eabc1"></a>L174 | `.in-guest` |  | 8 |
| <a id="u-ad67396d2e"></a>L175 | `.in-guest:hover` |  | 1 |
| <a id="u-1484ab356e"></a>L176 | `:is(.in-go, .in-guest):disabled` |  | 2 |
| <a id="u-8ed1ead819"></a>L177 | `.entry-links` |  | 3 |
| <a id="u-9767624f83"></a>L178 | `.entry-links .link-btn` |  | 4 |
| <a id="u-d61eedd9ba"></a>L179 | `.entry-note` |  | 4 |
| <a id="u-dc8f66478f"></a>L181–183 | `@media (min-aspect-ratio: 95/100)` |  | 1 条子规则 |
| <a id="u-741aaaa34c"></a>L182 | `[data-phase="auth"] .in-logo` | `@media (min-aspect-ratio: 95/100)` | 2 |

#### <a id="u-94687a6915"></a>L184–202 · 竖屏：标题压在人物下半身，面板从下面升起来

竖屏的排法：标题居下、面板从底部升起，大标题缩到人物上方；宽一点的竖屏面板居中。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e0531884fe"></a>L185–199 | `@media (max-aspect-ratio: 95/100)` |  | 13 条子规则 |
| <a id="u-4a4ffaee95"></a>L186 | `.in-plain::before` | `@media (max-aspect-ratio: 95/100)` | 2 |
| <a id="u-08216bec28"></a>L187 | `.in-tag` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-ed4e4efce8"></a>L188 | `.entry-theme` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-88605451e1"></a>L189 | `.in-side` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-1cdf5d6b27"></a>L190 | `.in-logo` | `@media (max-aspect-ratio: 95/100)` | 3 |
| <a id="u-16fb490aa1"></a>L191 | `.in-half` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-6fb1f8adb4"></a>L192 | `.in-tap` | `@media (max-aspect-ratio: 95/100)` | 5 |
| <a id="u-aac8536007"></a>L193 | `.in-count` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-98235f7bd5"></a>L194 | `.in-foot` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-9549e5f956"></a>L195 | `.entry-card` | `@media (max-aspect-ratio: 95/100)` | 7 |
| <a id="u-f53218f5df"></a>L196 | `[data-phase="auth"] .entry-card` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-17cd2c397f"></a>L197 | `[data-phase="auth"] .in-logo` | `@media (max-aspect-ratio: 95/100)` | 3 |
| <a id="u-2739c2a8cf"></a>L198 | `.in-body` | `@media (max-aspect-ratio: 95/100)` | 1 |
| <a id="u-fc18ff0e5a"></a>L200–202 | `@media (min-width: 620px) and (max-aspect-ratio: 95/100)` |  | 1 条子规则 |
| <a id="u-93ca29c0ae"></a>L201 | `.entry-card` | `@media (min-width: 620px) and (max-aspect-ratio: 95/100)` | 4 |

#### <a id="u-b7099dab77"></a>L203–212 · 键盘弹出或横放的手机：高度全让给表单

高度不到 520 像素时，面板占满整个高度，收紧间距并去掉说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ae2fc04878"></a>L204–212 | `@media (max-height: 520px)` |  | 7 条子规则 |
| <a id="u-d7a17c14b2"></a>L205 | `.entry-card` | `@media (max-height: 520px)` | 4 |
| <a id="u-bd5a373ae0"></a>L206 | `[data-phase="auth"] .entry-card` | `@media (max-height: 520px)` | 1 |
| <a id="u-a6ff173168"></a>L207 | `.in-side` | `@media (max-height: 520px)` | 1 |
| <a id="u-66129dbf94"></a>L208 | `.in-head` | `@media (max-height: 520px)` | 1 |
| <a id="u-ae3fd03904"></a>L209 | `.in-body` | `@media (max-height: 520px)` | 1 |
| <a id="u-d3b8cebee9"></a>L210 | `.auth-tabs` | `@media (max-height: 520px)` | 1 |
| <a id="u-0ac61120a3"></a>L211 | `.entry-note` | `@media (max-height: 520px)` | 1 |

#### <a id="u-57778b240d"></a>L214–229 · 进游戏的过场

过场 `.in-wipe`：三层斜切色块依次盖过来、再依次揭开，中间是徽记；减少动态效果时关掉所有动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cc47cb74c9"></a>L215 | `.in-wipe` |  | 5 |
| <a id="u-493be8914d"></a>L216 | `.in-wipe i` |  | 6 |
| <a id="u-fa5022d5df"></a>L217 | `.in-wipe i:nth-child(1)` |  | 1 |
| <a id="u-85c06fc5f6"></a>L218 | `.in-wipe i:nth-child(2)` |  | 2 |
| <a id="u-474616fb0c"></a>L219 | `.in-wipe i:nth-child(3)` |  | 2 |
| <a id="u-c493e163bb"></a>L220 | `.in-wipe img` |  | 3 |
| <a id="u-b96d93bdc1"></a>L221 | `.in-wipe.off i` |  | 2 |
| <a id="u-0700af60e1"></a>L222 | `.in-wipe.off i:nth-child(1)` |  | 1 |
| <a id="u-2bf1ebb2b6"></a>L223 | `.in-wipe.off i:nth-child(2)` |  | 1 |
| <a id="u-22b439dcc2"></a>L224 | `@keyframes in-cover` |  | 1 条子规则 |
| <a id="u-9e22c47ea7"></a>L224 | `to` | `@keyframes in-cover` | 1 |
| <a id="u-7572b91f89"></a>L225 | `@keyframes in-reveal` |  | 1 条子规则 |
| <a id="u-d0f837a966"></a>L225 | `to` | `@keyframes in-reveal` | 1 |
| <a id="u-7fc56e4f58"></a>L226–229 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-6741ff73ab"></a>L227–228 | `.entry *, .entry *::before` | `@media (prefers-reduced-motion: reduce)` | 3 |

### `public/_v024/minigames/pass/market.css` <a id="f-dfdbc2d1e1"></a>

> 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` 的主题变量，另在 `.market-view` 上定义涨跌色与指标线颜色。

- 类型 css · 475 行 · 23,270 字节 · blob `e396dbd7f9` · 解析：postcss · 索引单元 274
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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

- 类型 css · 182 行 · 12,205 字节 · blob `bfa9ce274f` · 解析：postcss · 索引单元 130
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7)

#### <a id="u-6ec112a39a"></a>L1 · 开盒动画：外壳、3D 盒子的光晕与撕条提示、十连 / 百连的盒墙。

文件开头的说明注释，没有样式。

#### <a id="u-6489a7f7eb"></a>L3–55 · 外壳

全屏外壳 `.rv` 的布局：顶部标题、声音和跳过按钮，一行星级统计，中间舞台，底部提示和主按钮，提示里的星级按官方星级着色、棱彩版是彩虹渐变字；还定义 1–6 星（`s-*`）、红色大隐藏和棱彩版的光色 `--g`；整个界面禁止选中文字，免得拖动时变成拖拽选区。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b99321fc50"></a>L4–17 | `.rv` |  | 12 |
| <a id="u-b000cd8215"></a>L18 | `.rv .s-1` |  | 1 |
| <a id="u-cb6b0a2231"></a>L19 | `.rv .s-2` |  | 1 |
| <a id="u-adef106b0a"></a>L20 | `.rv .s-3` |  | 1 |
| <a id="u-0ed85526b0"></a>L21 | `.rv .s-4` |  | 1 |
| <a id="u-bc2d0584cf"></a>L22 | `.rv .s-5` |  | 1 |
| <a id="u-32b19f54a5"></a>L23 | `.rv .s-6` |  | 1 |
| <a id="u-47c0b9b20f"></a>L24 | `.rv .r-ultimate` |  | 1 |
| <a id="u-0c358a2b10"></a>L25 | `.rv .prism` |  | 1 |
| <a id="u-51cffc7e26"></a>L26–28 | `.rv-bar, .rv-tally, .rv-foot` |  | 3 |
| <a id="u-e38d69bd38"></a>L29 | `.rv-bar` |  | 4 |
| <a id="u-b272a23719"></a>L30 | `.rv-bar p` |  | 5 |
| <a id="u-4b63eb0bd9"></a>L31 | `.rv-bar strong` |  | 3 |
| <a id="u-27998daea5"></a>L32–33 | `.rv-bar small, .rv-tip small` |  | 2 |
| <a id="u-388a5fdefe"></a>L34–35 | `.rv-sound, .rv-skip` |  | 11 |
| <a id="u-976a7be3d9"></a>L36 | `.rv-sound` |  | 1 |
| <a id="u-7e46a84031"></a>L37 | `.rv-tally` |  | 5 |
| <a id="u-9803c54d47"></a>L38 | `.rv-tally:empty` |  | 1 |
| <a id="u-0088f3e74a"></a>L39 | `.rv-tally span` |  | 3 |
| <a id="u-9eb6e55cb1"></a>L40 | `.rv-tally i` |  | 4 |
| <a id="u-589d6a3b37"></a>L41 | `.rv-tally b` |  | 1 |
| <a id="u-d5c1b482e1"></a>L42 | `.rv-stage` |  | 5 |
| <a id="u-8c036fe94c"></a>L43 | `.rv-foot` |  | 6 |
| <a id="u-a0930d9a76"></a>L44 | `.rv-tip` |  | 8 |
| <a id="u-98d4d2fd03"></a>L45 | `.rv-tip small` |  | 1 |
| <a id="u-ce039b5996"></a>L46–47 | `.rv-tip b, .spot-card p b` |  | 2 |
| <a id="u-3f7064da6d"></a>L48–49 | `.rv-tip b.prism, .spot-card p b.prism` |  | 4 |
| <a id="u-723bf682d5"></a>L50–51 | `.rv-tip em, .spot-card em` |  | 6 |
| <a id="u-fad5912845"></a>L52–53 | `.rv .rv-next, .rv .rv-next:hover` |  | 6 |
| <a id="u-7b47be551b"></a>L54 | `.rv-next:disabled` |  | 1 |
| <a id="u-68aab39d7a"></a>L55 | `@keyframes rv-in` |  | 1 条子规则 |
| <a id="u-8efd9e7df3"></a>L55 | `from` | `@keyframes rv-in` | 1 |

#### <a id="u-969f54deed"></a>L57–65 · 连抽逐张翻开时的进度：十张以内是一排小卡槽，更多时是一条进度条。

连抽进度条 `.rv-track`，只在逐张翻开（`dealing`）阶段显示：十张以内是一排小卡槽，翻开的放上缩略图并用品质色描边；更多时是一条细进度条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a12c50c0de"></a>L58 | `.rv-track` |  | 7 |
| <a id="u-778994415a"></a>L59 | `.rv-track:empty` |  | 1 |
| <a id="u-6287619013"></a>L60 | `.rv[data-phase="dealing"] .rv-track` |  | 1 |
| <a id="u-ce3b02bf99"></a>L61 | `.rv-track i` |  | 6 |
| <a id="u-8a6ddddba3"></a>L62 | `.rv-track .on` |  | 2 |
| <a id="u-6ab46d3baf"></a>L63 | `.rv-track img` |  | 4 |
| <a id="u-cde37408e3"></a>L64 | `.rv-track.bar` |  | 5 |
| <a id="u-db09dbe0f2"></a>L65 | `.rv-track.bar b` |  | 5 |

#### <a id="u-67c9055beb"></a>L67 · 3D 画布与品质光晕

小节标题，样式在紧接着的下一段。

#### <a id="u-1310a08879"></a>L68–91 · 上下边缘淡出，盒子滑出画面和挂带伸出画面时不会被切出一条直线。

3D 画布容器 `.rv-view`（上下边缘淡出）和品质光晕 `.rv-aura`：开盒蓄势时亮起并呼吸，出卡后收起（普通卡留一点微光），传说另有旋转金光，6 星是旋转红光。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-68374845e0"></a>L69 | `.rv-view` |  | 6 |
| <a id="u-43fa0bcd6b"></a>L70 | `.rv-view:active` |  | 1 |
| <a id="u-2893eca786"></a>L71 | `.rv-view canvas` |  | 3 |
| <a id="u-b9be09a658"></a>L72 | `.rv-aura` |  | 5 |
| <a id="u-92d36b0ac8"></a>L73 | `.rv-aura.on` |  | 1 |
| <a id="u-d0434a0cad"></a>L74 | `.rv-aura.rest` |  | 2 |
| <a id="u-dfff7497a9"></a>L75 | `.rv-aura.rest.r-common` |  | 1 |
| <a id="u-9eb7cc72d0"></a>L76 | `.rv-aura.r-common` |  | 2 |
| <a id="u-0de4c4c396"></a>L77 | `.rv-aura.r-rare` |  | 2 |
| <a id="u-44fc9eb569"></a>L78 | `.rv-aura.r-epic` |  | 2 |
| <a id="u-50ad7dd1f0"></a>L79 | `.rv-aura.r-legendary` |  | 2 |
| <a id="u-d82ee551a1"></a>L80 | `.rv-aura.r-ultimate` |  | 2 |
| <a id="u-1b90e3b351"></a>L81–82 | `.rv-aura::before, :is(.rv-aura.r-legendary, .rv-aura.r-ultimate)::after` |  | 5 |
| <a id="u-44fb07def2"></a>L83–90 | `.rv-aura::before` |  | 6 |
| <a id="u-848a7404bc"></a>L91 | `:is(.rv-aura.r-legendary, .rv-aura.r-ultimate)::after` |  | 4 |

#### <a id="u-7ee5ed7ea8"></a>L93–97 · 光芒图是金色的，6 星转成红色，棱彩版退成银白。

光芒图本来是金色的：6 星用滤镜转成红色，棱彩版退成银白；撕盒时的光晕 `.rv-aura` 和放大亮相 `.spot-card` 都用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b59b7485e5"></a>L94–95 | `.rv-aura.r-ultimate::after, .spot-card.r-ultimate::before` |  | 1 |
| <a id="u-4fe1c6ba15"></a>L96–97 | `.rv-aura.prism::after, .spot-card.prism::before` |  | 1 |

#### <a id="u-eee6c0b481"></a>L99–104 · 撕条提示：跟着盒顶易撕条的位置走，从右端往左滑过去。坐标由 reveal.js 每帧写入。

撕封条的手势提示 `.rv-hint`：只在 `data-phase="sealed"` 时显示，圆点从易撕条右端往左滑，旁边写「按住往左撕」。位置 `--x` / `--y` 和滑动距离 `--run` 由 `reveal.js` 的 `seam` 回调写入。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-490d24978a"></a>L100 | `.rv-hint` |  | 9 |
| <a id="u-80ada0638e"></a>L101 | `.rv[data-phase="sealed"] .rv-hint` |  | 1 |
| <a id="u-e8316bf5ae"></a>L102 | `.rv-hint i` |  | 9 |
| <a id="u-05ab722cae"></a>L103 | `.rv-hint span` |  | 7 |
| <a id="u-28fe9b994f"></a>L104 | `@keyframes rv-swipe` |  | 4 条子规则 |
| <a id="u-38bfdffe9e"></a>L104 | `0%, 8%` | `@keyframes rv-swipe` | 2 |
| <a id="u-40145cbf0f"></a>L104 | `20%` | `@keyframes rv-swipe` | 1 |
| <a id="u-b4d3b56a97"></a>L104 | `68%` | `@keyframes rv-swipe` | 2 |
| <a id="u-d38ca79989"></a>L104 | `84%, 100%` | `@keyframes rv-swipe` | 2 |

#### <a id="u-bdd1fed405"></a>L106–155 · 十连 / 百连：盒墙

盒墙 `.rv-wall`：按舞台宽高算出盒宽 `--w`，使整面墙放得下。百连横屏 20×5、竖屏 10×10；十连（`.few`）横屏 5×2、竖屏 4 列；单张（`.one`）只放一盒。`.hb` 是一个盒子，由光晕 `.hb-halo`、盒面 `.hb-pack`、卡面 `.hb-face` 组成；右上角的 `.hb-style` 是特殊款式的 ✦ 标记；`.opened` 时封条飞出、盒子落下、卡面升起，光晕强弱随品质变化。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d23fe00f6b"></a>L107–127 | `.rv-wall` |  | 18 |
| <a id="u-96682f4b8b"></a>L128 | `.rv-wall.few` |  | 5 |
| <a id="u-9251d042fd"></a>L129 | `.rv-wall.one` |  | 3 |
| <a id="u-e635887aa4"></a>L130–133 | `@container (max-aspect-ratio: 1/1)` |  | 2 条子规则 |
| <a id="u-ef5e78fabd"></a>L131 | `.rv-wall` | `@container (max-aspect-ratio: 1/1)` | 5 |
| <a id="u-ea0f5bb31c"></a>L132 | `.rv-wall.few` | `@container (max-aspect-ratio: 1/1)` | 3 |
| <a id="u-2884ab8f58"></a>L134 | `.hb` |  | 11 |
| <a id="u-76be42fd16"></a>L135–136 | `.hb-pack, .hb-face` |  | 4 |
| <a id="u-7c2a1c9b44"></a>L137 | `.hb-pack i` |  | 3 |
| <a id="u-a00e7fa561"></a>L138 | `.hb-pack i:first-child` |  | 2 |
| <a id="u-98bbb15223"></a>L139 | `.hb-pack i:last-child` |  | 1 |
| <a id="u-59a24f4fa1"></a>L140 | `.hb-halo` |  | 8 |
| <a id="u-8d1654547d"></a>L141 | `.opened.r-rare .hb-halo` |  | 1 |
| <a id="u-d97ba286e9"></a>L142 | `.opened.r-epic .hb-halo` |  | 1 |
| <a id="u-135994e927"></a>L143 | `.opened:is(.r-legendary, .r-ultimate) .hb-halo` |  | 2 |
| <a id="u-2c21cf3958"></a>L144–146 | `@media (hover: hover)` |  | 1 条子规则 |
| <a id="u-6318bb2933"></a>L145 | `.hb:not(.opened):hover .hb-pack` | `@media (hover: hover)` | 1 |
| <a id="u-926154d298"></a>L147 | `.hb-face` |  | 4 |
| <a id="u-c4c1e5bf88"></a>L148 | `.hb-face img` |  | 4 |
| <a id="u-1bf35f15de"></a>L149 | `.hb-new` |  | 9 |
| <a id="u-4132acbfba"></a>L150 | `.hb-name` |  | 11 |
| <a id="u-5ae4438eba"></a>L151 | `.hb-style` |  | 7 |
| <a id="u-6d022a819a"></a>L152 | `.opened .hb-face` |  | 2 |
| <a id="u-808e264307"></a>L153 | `.opened .hb-name` |  | 1 |
| <a id="u-f70dda7d95"></a>L154 | `.opened .hb-pack` |  | 2 |
| <a id="u-afbcbb2f28"></a>L155 | `.opened .hb-pack i:first-child` |  | 1 |

#### <a id="u-91bacb11c7"></a>L157–166 · 放大亮相

把单张卡放大到舞台中间的 `.rv-spot` 与 `.spot-card`，传说背后有旋转金光，6 星是红光；带 `hold` 时可点击关闭。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7ead537e08"></a>L158 | `.rv-spot` |  | 9 |
| <a id="u-66cccd67e4"></a>L159 | `.rv-spot.show` |  | 1 |
| <a id="u-ccdf86a808"></a>L160 | `.rv-spot.show.hold` |  | 2 |
| <a id="u-b9e70d1fa8"></a>L161 | `.spot-card` |  | 6 |
| <a id="u-50dc86b9ff"></a>L162 | `.spot-face` |  | 6 |
| <a id="u-643bdda3fc"></a>L163 | `.spot-face img` |  | 5 |
| <a id="u-897af14334"></a>L164 | `.spot-card:is(.r-legendary, .r-ultimate)::before` |  | 10 |
| <a id="u-60a77f23b6"></a>L165 | `.spot-card p` |  | 7 |
| <a id="u-bef86f053b"></a>L166 | `.spot-card small` |  | 4 |

#### <a id="u-0c2b095d78"></a>L168–174 · 关键帧

盒墙和光晕用到的关键帧，都以 `hb-` 开头：呼吸、旋转、卡面升起、放大、封条飞出和盒子落下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-91e2fcf25b"></a>L169 | `@keyframes hb-pulse` |  | 2 条子规则 |
| <a id="u-91206648f9"></a>L169 | `from` | `@keyframes hb-pulse` | 1 |
| <a id="u-469c5b6aa6"></a>L169 | `to` | `@keyframes hb-pulse` | 1 |
| <a id="u-3840319fc3"></a>L170 | `@keyframes hb-spin` |  | 1 条子规则 |
| <a id="u-45db565960"></a>L170 | `to` | `@keyframes hb-spin` | 1 |
| <a id="u-9396073956"></a>L171 | `@keyframes hb-rise` |  | 1 条子规则 |
| <a id="u-029de43baf"></a>L171 | `from` | `@keyframes hb-rise` | 2 |
| <a id="u-836082beee"></a>L172 | `@keyframes hb-pop` |  | 1 条子规则 |
| <a id="u-028aec07ea"></a>L172 | `from` | `@keyframes hb-pop` | 2 |
| <a id="u-c936efb074"></a>L173 | `@keyframes hb-strip` |  | 1 条子规则 |
| <a id="u-4f276ff1ea"></a>L173 | `to` | `@keyframes hb-strip` | 2 |
| <a id="u-da83c6b033"></a>L174 | `@keyframes hb-drop` |  | 1 条子规则 |
| <a id="u-6eb5a4ffd9"></a>L174 | `to` | `@keyframes hb-drop` | 2 |

#### <a id="u-6f2abc51be"></a>L176–182 · 横屏手机：压缩上下两条，把高度留给舞台。

横屏手机上压缩顶部和底部、缩小进度卡槽，把高度留给舞台。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9ae5854946"></a>L177–182 | `@media (orientation: landscape) and (max-height: 520px)` |  | 4 条子规则 |
| <a id="u-793aae5181"></a>L178 | `.rv-bar` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |
| <a id="u-9121bacf5f"></a>L179 | `.rv-foot` | `@media (orientation: landscape) and (max-height: 520px)` | 2 |
| <a id="u-ddb9c136c0"></a>L180 | `.rv-next` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |
| <a id="u-369794f4e1"></a>L181 | `.rv-track i` | `@media (orientation: landscape) and (max-height: 520px)` | 1 |

### `public/_v024/minigames/pass/showcase.css` <a id="f-3ebf5c792a"></a>

> 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。

- 类型 css · 36 行 · 3,868 字节 · blob `354ba339b6` · 解析：postcss · 索引单元 33
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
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

- 类型 css · 987 行 · 31,862 字节 · blob `60cd2a160e` · 解析：postcss · 索引单元 331
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)、[`public/_v024/minigames/pass/warehouse.css`](#f-d4eac4d787)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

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

启动页 `.boot` 的整屏居中布局、品牌字 `.brand-mark`，以及表单 `.auth-form` 的标签、输入框和错误提示 `.form-error`。启动屏的图标在 `ui.css` 的「启动」段，账号面板的外观在 `intro.css`。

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

#### <a id="u-4c95640ec4"></a>L376–407 · 抽卡结果与仓库：同一种小卡片，字直接排在卡面下面，不再套框

抽卡结果和仓库共用的网格与小卡片 `.pass-tile`：上面是卡面 `.art`（带「新」标、特殊款式名角标 `.tile-finish` 和回收金额），下面依次是单行名称、星级与阶段、磨损等级与钢印号，按下时卡面略缩；还有空态 `.empty`。屏幕外的卡片延后渲染。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0629fff7ae"></a>L377–378 | `.result-grid, .inventory-list` |  | 3 |
| <a id="u-8db52720f2"></a>L379–384 | `.art` |  | 4 |
| <a id="u-b19de5c5f2"></a>L385 | `.art img` |  | 4 |
| <a id="u-532bac15bf"></a>L386–396 | `.tag-new` |  | 9 |
| <a id="u-876c4d4e93"></a>L397 | `.pass-tile` |  | 4 |
| <a id="u-5e9726aa68"></a>L398 | `.pass-tile .art` |  | 3 |
| <a id="u-3fb6ae1fcb"></a>L399 | `.pass-tile:active .art` |  | 1 |
| <a id="u-14843f7b06"></a>L400 | `.pass-tile:focus-visible` |  | 3 |
| <a id="u-a2d672428c"></a>L401 | `.pass-tile h3` |  | 8 |
| <a id="u-91a89810f0"></a>L402 | `.pass-tile p` |  | 8 |
| <a id="u-603a6ac638"></a>L403 | `.pass-tile p b` |  | 2 |
| <a id="u-70a4a1d2a2"></a>L404 | `.pass-tile .tile-serial` |  | 3 |
| <a id="u-1c4b0c7c8f"></a>L405 | `.tile-finish` |  | 10 |
| <a id="u-cb1bab1b12"></a>L406 | `.tile-sold` |  | 9 |
| <a id="u-e0bd73a996"></a>L407 | `.empty` |  | 4 |

#### <a id="u-1fd92942f8"></a>L409–483 · collection

图鉴的下拉 `.select-label` 与 `.collection-grid`（这里的多列栅格会被后面卡面段落改成单列），以及几个共用小件：弹窗关闭按钮 `.icon-btn`、「我的」页账号文字 `.account-status`/`.player-line`、深色模式开关 `.theme-switch`。另有切换主题时全屏闪过的 `.theme-wash` 及其关键帧（`app.js` 加 `.active` 触发），和主界面各块的颜色过渡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-878a34d6aa"></a>L410 | `.select-label` |  | 5 |
| <a id="u-0ddbdea4f8"></a>L411 | `.select-label select` |  | 1 |
| <a id="u-10957c6b79"></a>L412–416 | `.collection-grid` |  | 3 |
| <a id="u-5de032dcab"></a>L417–425 | `.icon-btn` |  | 7 |
| <a id="u-f7fdd84531"></a>L426 | `.icon-btn:hover` |  | 1 |
| <a id="u-f920f67cf8"></a>L427 | `.account-status` |  | 3 |
| <a id="u-a4b3b54870"></a>L428 | `.player-line` |  | 5 |
| <a id="u-ddfe611756"></a>L429–439 | `.theme-switch` |  | 9 |
| <a id="u-5b32c8c902"></a>L440–450 | `.theme-switch-thumb` |  | 9 |
| <a id="u-64ae47f845"></a>L451 | `.theme-switch[aria-checked="true"]` |  | 2 |
| <a id="u-1ab141821e"></a>L452 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |
| <a id="u-03e7cc1e91"></a>L453–460 | `.theme-wash` |  | 6 |
| <a id="u-e56c93d8a6"></a>L461–463 | `.theme-wash.active` |  | 1 |
| <a id="u-2218826a4b"></a>L464–468 | `@keyframes theme-wash` |  | 3 条子规则 |
| <a id="u-d83a2ad230"></a>L465 | `0%` | `@keyframes theme-wash` | 1 |
| <a id="u-c6a4abc59d"></a>L466 | `30%` | `@keyframes theme-wash` | 1 |
| <a id="u-018fed1adc"></a>L467 | `100%` | `@keyframes theme-wash` | 1 |
| <a id="u-a7230ec5d5"></a>L469–472 | `@keyframes theme-pan` |  | 2 条子规则 |
| <a id="u-2e03cd6798"></a>L470 | `0%` | `@keyframes theme-pan` | 1 |
| <a id="u-5e2872335e"></a>L471 | `100%` | `@keyframes theme-pan` | 1 |
| <a id="u-0e7d47ffd1"></a>L474 | `body.game-open` |  | 1 |
| <a id="u-f4e4fe92f7"></a>L475–483 | `body.game-open .game, body.game-open .topbar, body.game-open .panel, body.game-open .modal-card, body.game-open .balance-pill, body.game-open .event-card, body.game-open .notice-row` |  | 1 |

#### <a id="u-c6adb0b2ac"></a>L485–553 · modal / toast · 第1部分

通用弹窗与提示：`.modal` 遮罩、最宽 560px 且内部滚动的 `.modal-card`、标题行 `.modal-head`、按钮区 `.modal-actions` 和说明 `.modal-note`；自动售卖表单的 `.rule-group`/`.rule-row`/`.rule-hint`；概率表 `.odds-table` 与 `.odds-note`；底部居中的 `.toast` 及 `.error`/`.success` 两种边框文字色（由 `showToast()` 切换）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4dff5a1b29"></a>L487–496 | `.modal` |  | 8 |
| <a id="u-204c9eb22b"></a>L497–507 | `.modal-card` |  | 9 |
| <a id="u-bfd16c4b99"></a>L508 | `.modal-head` |  | 5 |
| <a id="u-e8aa3ca5d7"></a>L509 | `.modal-head h3` |  | 2 |
| <a id="u-697b7ae116"></a>L510 | `.modal-actions` |  | 5 |
| <a id="u-76a2682280"></a>L511 | `.modal-note` |  | 4 |
| <a id="u-b13d38fb6a"></a>L513 | `.rule-group` |  | 5 |
| <a id="u-135af34e75"></a>L514 | `.rule-group-title` |  | 3 |
| <a id="u-e8bd99816a"></a>L515 | `.rule-row` |  | 7 |
| <a id="u-f61ed08315"></a>L516 | `.rule-label` |  | 3 |
| <a id="u-00b6e2c886"></a>L517–526 | `.rule-row input[type="number"], .rule-row input[type="text"]` |  | 7 |
| <a id="u-12b3f58001"></a>L527 | `.rule-row input[type="checkbox"]` |  | 3 |
| <a id="u-1582d8708d"></a>L528 | `.rule-hint` |  | 4 |
| <a id="u-6c7851d7e9"></a>L530 | `.odds-table` |  | 3 |
| <a id="u-cb025e04e5"></a>L531 | `.odds-table th, .odds-table td` |  | 4 |
| <a id="u-4174461743"></a>L532 | `.odds-table th` |  | 2 |
| <a id="u-d168cbf6a1"></a>L533 | `.odds-table td:last-child, .odds-table th:last-child` |  | 1 |
| <a id="u-954fdddf5f"></a>L534 | `.odds-note` |  | 4 |
| <a id="u-2db55f73a3"></a>L536–551 | `.toast` |  | 14 |
| <a id="u-611d6d648e"></a>L552 | `.toast.error` |  | 2 |
| <a id="u-14a254c4e8"></a>L553 | `.toast.success` |  | 2 |

#### <a id="u-9cd01214c7"></a>L555–577 · modal / toast · 第2部分

通用界面的两档小屏适配：760px 以内收紧顶栏、印章、余额和面板内边距，隐藏 `.brand-sub`，`.panel-head` 改为纵向，图鉴下拉占满整行；520px 以内再缩小品牌字、印章、余额胶囊和缘元图标。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-39291581c3"></a>L555–569 | `@media (max-width: 760px)` |  | 13 条子规则 |
| <a id="u-d9362a9708"></a>L556 | `.topbar` | `@media (max-width: 760px)` | 2 |
| <a id="u-30f3b7ebbb"></a>L557 | `.topbar-left, .topbar-right` | `@media (max-width: 760px)` | 1 |
| <a id="u-170b7b7497"></a>L558 | `.brand-logo` | `@media (max-width: 760px)` | 4 |
| <a id="u-cbcd960903"></a>L559 | `.brand-mark` | `@media (max-width: 760px)` | 1 |
| <a id="u-619b9a6a71"></a>L560 | `.brand-sub` | `@media (max-width: 760px)` | 1 |
| <a id="u-c5e947890c"></a>L561 | `.balance-pill` | `@media (max-width: 760px)` | 1 |
| <a id="u-31c0c8252e"></a>L562 | `#balance` | `@media (max-width: 760px)` | 1 |
| <a id="u-4319c916ef"></a>L563 | `.content` | `@media (max-width: 760px)` | 1 |
| <a id="u-4d080d0cb6"></a>L564 | `.panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-3617d75fd2"></a>L565 | `.panel-head` | `@media (max-width: 760px)` | 1 |
| <a id="u-efa805728b"></a>L566 | `.collection-grid` | `@media (max-width: 760px)` | 1 |
| <a id="u-e057b9eae2"></a>L567 | `.select-label` | `@media (max-width: 760px)` | 1 |
| <a id="u-c4cd27924c"></a>L568 | `.select-label select` | `@media (max-width: 760px)` | 1 |
| <a id="u-1ade0b9509"></a>L571–577 | `@media (max-width: 520px)` |  | 5 条子规则 |
| <a id="u-f1fbebe878"></a>L572 | `.brand-mark` | `@media (max-width: 520px)` | 1 |
| <a id="u-1c137a9182"></a>L573 | `.brand-logo` | `@media (max-width: 520px)` | 4 |
| <a id="u-706d4a8941"></a>L574 | `.balance-pill` | `@media (max-width: 520px)` | 2 |
| <a id="u-ff1f85a8e0"></a>L575 | `.coin-mark` | `@media (max-width: 520px)` | 3 |
| <a id="u-a3e588e9a0"></a>L576 | `#balance` | `@media (max-width: 520px)` | 1 |

#### <a id="u-9e4216a3dc"></a>L579–610 · dark theme (default)

深色主题：`body.theme-dark` 把配色变量换回与 `:root` 相同的冷灰深色值，登录页和游戏内都适用。`theme-dark` 由 `applyTheme()` 切换。段尾两条让顶栏左对齐、右侧按钮组靠右，不限主题。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6730438ffb"></a>L580–608 | `body.theme-dark` |  | 27 |
| <a id="u-f497bb1792"></a>L609 | `.topbar` |  | 1 |
| <a id="u-329d5ec7df"></a>L610 | `.topbar-right` |  | 1 |

#### <a id="u-8b480a25d9"></a>L612–680 · locked main interface

游戏主界面的“锁屏”布局：`html.game-locked` 与 `body.game-open`（由 `app.js` 的 `showGame()` 添加、`showEntry()` 移除）把页面固定为 `position: fixed; inset: 0; height: 100dvh`，禁止整页滚动/回弹、文本选择与长按菜单。`.game` 变为纵向 flex，`.topbar` 顶部留出 `16px + env(safe-area-inset-top)`，`.content` 成为唯一的纵向滚动容器（`overscroll-behavior: contain`，底部 `38px + env(safe-area-inset-bottom)`）。`input`/`textarea` 恢复可选中，`img` 禁止拖拽且 `pointer-events: none`，`button` 用 `touch-action: manipulation`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-16d0177da2"></a>L613–617 | `html.game-locked` |  | 3 |
| <a id="u-3b5eef5d12"></a>L618–623 | `html.game-locked body` |  | 4 |
| <a id="u-c8ceec0e77"></a>L624–635 | `body.game-open` |  | 10 |
| <a id="u-8c6edee641"></a>L636–642 | `body.game-open .game` |  | 5 |
| <a id="u-2e06063ae3"></a>L643–648 | `body.game-open .topbar` |  | 4 |
| <a id="u-8462a5be47"></a>L649–659 | `body.game-open .content` |  | 9 |
| <a id="u-68e18b0a8e"></a>L660–664 | `body.game-open input, body.game-open textarea` |  | 2 |
| <a id="u-065501e512"></a>L665–671 | `body.game-open img` |  | 5 |
| <a id="u-5ecf854313"></a>L672 | `body.game-open button` |  | 1 |
| <a id="u-4076b41497"></a>L674–677 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-f7de4362a2"></a>L675 | `body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-cd43edb67b"></a>L676 | `html.expanded-view body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-40634fd663"></a>L678–680 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-e1f3baedeb"></a>L679 | `body.game-open .content` | `@media (max-width: 520px)` | 1 |

#### <a id="u-d42fa090d8"></a>L682–702 · fullscreen toggle

顶栏全屏按钮 `.fullscreen-btn`（`#fullscreenButton`）：42px 圆形，进入和退出两个图标按 `aria-pressed` 切换显示，全屏时变为 `--accent` 实底。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-96b18a4a6a"></a>L683–696 | `.fullscreen-btn` |  | 12 |
| <a id="u-cf01210dad"></a>L697 | `.fullscreen-btn:hover` |  | 2 |
| <a id="u-c2d60cfcaa"></a>L698 | `.fullscreen-btn:focus-visible` |  | 2 |
| <a id="u-f26c4ecfce"></a>L699 | `.fullscreen-btn svg` |  | 7 |
| <a id="u-4dd03fac50"></a>L700–701 | `.fullscreen-btn[aria-pressed="false"] .fs-exit, .fullscreen-btn[aria-pressed="true"] .fs-enter` |  | 1 |
| <a id="u-17212fe8d1"></a>L702 | `.fullscreen-btn[aria-pressed="true"]` |  | 3 |

#### <a id="u-b5b6a240ac"></a>L704–728 · collection back button

仓库和图鉴顶部的返回按钮 `.collection-back`（带 `data-sub-back`）：小号描边按钮，文字用 `--accent`，含悬浮和焦点样式。段尾的关键帧 `confirmIn` 是抽卡确认框的淡入上移，由 `draw.css` 的 `.draw-confirm-card` 使用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4ca3c523bb"></a>L705–720 | `.collection-back` |  | 14 |
| <a id="u-3a0c30c765"></a>L721 | `.collection-back span` |  | 2 |
| <a id="u-f386cdb97a"></a>L722 | `.collection-back:hover` |  | 2 |
| <a id="u-1f68119743"></a>L723 | `.collection-back:focus-visible` |  | 2 |
| <a id="u-765300faf3"></a>L725–728 | `@keyframes confirmIn` |  | 2 条子规则 |
| <a id="u-76c4419656"></a>L726 | `from` | `@keyframes confirmIn` | 2 |
| <a id="u-e761d45b1d"></a>L727 | `to` | `@keyframes confirmIn` | 2 |

#### <a id="u-53abc96229"></a>L729–743 · mobile/fullscreen adaptation

全屏按钮与返回按钮的小屏尺寸：760px 以内全屏按钮 37px，520px 以内 34px 并收紧 `.collection-back`。段尾的 `html.immersive` 规则用于无法进入原生全屏时的沉浸模式（由 `enterImmersive()` 加类），压缩顶栏上下留白并把印章缩到 36px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e22d0a264b"></a>L730–733 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-2d6fab42ff"></a>L731 | `.fullscreen-btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-cb2bf88880"></a>L732 | `.fullscreen-btn svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-e8902fbc1a"></a>L734–738 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-7dab06cb10"></a>L735 | `.fullscreen-btn` | `@media (max-width: 520px)` | 2 |
| <a id="u-b5e2d28c17"></a>L736 | `.fullscreen-btn svg` | `@media (max-width: 520px)` | 2 |
| <a id="u-67bbfc3620"></a>L737 | `.collection-back` | `@media (max-width: 520px)` | 3 |
| <a id="u-a8a12557c1"></a>L739–742 | `html.immersive body.game-open .topbar` |  | 2 |
| <a id="u-934f315903"></a>L743 | `html.immersive body.game-open .brand-logo` |  | 3 |

#### <a id="u-fba1246f98"></a>L745–762 · 横屏手机：压缩顶栏

高度不超过 560px（横屏手机）时压缩顶栏：减小内边距、印章、品牌字、全屏按钮和余额胶囊，隐藏 `.brand-sub`，并收紧 `.content` 的内边距，把高度让给内容。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d32b894f85"></a>L746–762 | `@media (max-height: 560px)` |  | 10 条子规则 |
| <a id="u-9ce643d87a"></a>L747–752 | `body.game-open .topbar` | `@media (max-height: 560px)` | 4 |
| <a id="u-fd47f141e2"></a>L753 | `.topbar-left, .topbar-right` | `@media (max-height: 560px)` | 1 |
| <a id="u-fa638b337b"></a>L754 | `.brand-logo` | `@media (max-height: 560px)` | 4 |
| <a id="u-038639d0c4"></a>L755 | `.brand-sub` | `@media (max-height: 560px)` | 1 |
| <a id="u-6c541a6a63"></a>L756 | `.brand-mark` | `@media (max-height: 560px)` | 1 |
| <a id="u-3e57fd5400"></a>L757 | `.fullscreen-btn` | `@media (max-height: 560px)` | 2 |
| <a id="u-cd238b82be"></a>L758 | `.fullscreen-btn svg` | `@media (max-height: 560px)` | 2 |
| <a id="u-03cb756e5c"></a>L759 | `.balance-pill` | `@media (max-height: 560px)` | 1 |
| <a id="u-3032865b5f"></a>L760 | `#balance` | `@media (max-height: 560px)` | 1 |
| <a id="u-2565993dce"></a>L761 | `.content` | `@media (max-height: 560px)` | 1 |

#### <a id="u-f1db170ea2"></a>L763–772 · 320px phones: keep the brand on one line and compress the entry card

320px 级窄屏适配：`max-width: 340px` 时缩小顶栏间距、`.brand-logo`、`.brand-mark`、`.balance-pill`、`#balance` 以及全屏按钮，让品牌名保持单行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2ce2c61501"></a>L764–772 | `@media (max-width: 340px)` |  | 7 条子规则 |
| <a id="u-1677708b76"></a>L765 | `.topbar-left, .topbar-right` | `@media (max-width: 340px)` | 1 |
| <a id="u-f7372c99b0"></a>L766 | `.brand-lockup` | `@media (max-width: 340px)` | 1 |
| <a id="u-8ef39d2cdd"></a>L767 | `.brand-logo` | `@media (max-width: 340px)` | 4 |
| <a id="u-5eb4089635"></a>L768 | `.brand-mark` | `@media (max-width: 340px)` | 1 |
| <a id="u-d9c135d2b1"></a>L769 | `.balance-pill` | `@media (max-width: 340px)` | 1 |
| <a id="u-735051368b"></a>L770 | `#balance` | `@media (max-width: 340px)` | 1 |
| <a id="u-03536522c7"></a>L771 | `.fullscreen-btn` | `@media (max-width: 340px)` | 2 |

#### <a id="u-962ad4e3ea"></a>L773–792 · all mobile views and generic dialogs: compact but usable

`max-width: 520px` 时通用弹窗的紧凑样式：`.modal` 内边距 8px，`.modal-card` 限高 `calc(100dvh - 16px)`、内边距 14px、圆角 14px、`overscroll-behavior: contain`，标题 16px、`.modal-note` 11px。同时压缩自动售卖规则弹窗（`app.js` 的 `openAutoSellModal()`）里的 `.rule-group`、`.rule-row`、`.rule-hint`，其中数字/文本输入框宽 64px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-10fe6bb0dc"></a>L774–792 | `@media (max-width: 520px)` |  | 12 条子规则 |
| <a id="u-4ce5ee6d16"></a>L775 | `.modal` | `@media (max-width: 520px)` | 1 |
| <a id="u-2190daef22"></a>L776–781 | `.modal-card` | `@media (max-width: 520px)` | 4 |
| <a id="u-2afc7617ae"></a>L782 | `.modal-head` | `@media (max-width: 520px)` | 1 |
| <a id="u-de358ff066"></a>L783 | `.modal-head h3` | `@media (max-width: 520px)` | 1 |
| <a id="u-da07c6606f"></a>L784 | `.modal-note` | `@media (max-width: 520px)` | 3 |
| <a id="u-0a27609e84"></a>L785 | `.modal-actions` | `@media (max-width: 520px)` | 1 |
| <a id="u-24a1d8c038"></a>L786 | `.rule-group` | `@media (max-width: 520px)` | 3 |
| <a id="u-21f073dc02"></a>L787 | `.rule-group-title` | `@media (max-width: 520px)` | 2 |
| <a id="u-f001383a2a"></a>L788 | `.rule-row` | `@media (max-width: 520px)` | 3 |
| <a id="u-d88d892f21"></a>L789 | `.rule-label` | `@media (max-width: 520px)` | 1 |
| <a id="u-e20a749188"></a>L790 | `.rule-row input[type="number"], .rule-row input[type="text"]` | `@media (max-width: 520px)` | 2 |
| <a id="u-4ac5447537"></a>L791 | `.rule-hint` | `@media (max-width: 520px)` | 2 |

#### <a id="u-fddbf12d4f"></a>L794–863 · v6.1 card faces, codex and showcase · 第1部分

卡面与图鉴展示区样式（上半）：`body.card-viewer-open` 锁滚动（由 `card-viewer.js` 切换）；`.art` 统一为 `1 / 2` 竖版卡面比例。图鉴顶部“我的展示”面板 `.showcase-panel`（`app.js` 渲染进 `#collectionShowcase`）左边是卡面缩略图 `.showcase-card`，右边是来源、大字卡名、资料行 `.showcase-meta`、操作按钮 `.showcase-action`（`.primary` 为 `--accent` 实底）和展示号，背景带一圈品质色光晕；`.showcase-empty` 是无卡时的单列空态。另含自定义展示弹窗的 `.showcase-picker-head`、`.showcase-auto-btn` 和限高 `min(58vh, 620px)` 可滚动的 `.showcase-picker-list`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-eda8471708"></a>L795 | `body.card-viewer-open` |  | 1 |
| <a id="u-023e08173d"></a>L797 | `.art` |  | 2 |
| <a id="u-2e9d1fb2ac"></a>L799 | `.collection-grid` |  | 1 |
| <a id="u-d7438b22d6"></a>L800 | `.codex-showcase` |  | 1 |
| <a id="u-e2deed5a2f"></a>L801–811 | `.showcase-panel` |  | 9 |
| <a id="u-4ed2b93137"></a>L812–813 | `.showcase-panel p, .showcase-panel h3` |  | 1 |
| <a id="u-0670804d04"></a>L814 | `.showcase-copy` |  | 1 |
| <a id="u-ec7f6ca36a"></a>L815–816 | `.showcase-kicker, .showcase-owner` |  | 2 |
| <a id="u-71e47b25ac"></a>L817 | `.showcase-copy h3` |  | 4 |
| <a id="u-b2a131db6f"></a>L818 | `.showcase-meta` |  | 5 |
| <a id="u-4f168831f3"></a>L819 | `.showcase-meta > *` |  | 1 |
| <a id="u-4942d66b18"></a>L820 | `.showcase-meta b` |  | 2 |
| <a id="u-40853a5a94"></a>L821 | `.showcase-actions` |  | 4 |
| <a id="u-2e4432e206"></a>L822–833 | `.showcase-action` |  | 10 |
| <a id="u-c8982f027c"></a>L834 | `.showcase-action:hover` |  | 1 |
| <a id="u-0c1227e508"></a>L835 | `.showcase-action.primary` |  | 4 |
| <a id="u-fce0f63b45"></a>L836–846 | `.showcase-card` |  | 9 |
| <a id="u-f87f76f332"></a>L847 | `.showcase-card:hover` |  | 1 |
| <a id="u-378055c376"></a>L848 | `.showcase-card img` |  | 4 |
| <a id="u-4e0ff1a3b7"></a>L849 | `.showcase-empty` |  | 1 |
| <a id="u-39c2b31102"></a>L850 | `.showcase-picker-head` |  | 5 |
| <a id="u-a330fc5ced"></a>L851 | `.showcase-picker-head p` |  | 5 |
| <a id="u-4fdd603386"></a>L852–862 | `.showcase-auto-btn` |  | 9 |
| <a id="u-724c3de970"></a>L863 | `.showcase-picker-list` |  | 6 |

#### <a id="u-6edf793377"></a>L864–966 · v6.1 card faces, codex and showcase · 第2部分

v6.1 样式（下半）：自定义展示弹窗的选项行 `.showcase-option`（42px 缩略卡面 + 省略号截断的名称 + 右侧标记，`.active` 时边框与标记变为强调色），以及图鉴按源文件/期分组的列表——`.dex-source` 是 `<details>`，用 `content-visibility: auto; contain-intrinsic-size: 620px` 延迟屏外渲染，`.dex-source-head` 隐藏原生三角，改用 `::after` 的 `▾` 随 `[open]` 旋转。`.dex-pairs` 为 `repeat(auto-fill, minmax(210px, 1fr))` 网格，每个 `.dex-pair` 内 `.dex-forms` 两列放精一/精二的 `.dex-form` 按钮，有 6 星卡的干员四张排成两行（`.dex-face` 比例 `1 / 2`），未点亮的 `.dex-form.locked` 图片做灰度变暗。`≤720px` 时展示面板缩小缩略图、`.dex-pairs` 改单列，`≤430px` 再缩小选项缩略图和文字；末尾把 `#collectionGrid.collection-grid` 定为单列 grid（`gap: 12px`）。`.dex-source-list` 在当前 `app.js`/`index.html` 中没有对应元素。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f4837fe843"></a>L864–877 | `.showcase-option` |  | 12 |
| <a id="u-2ce1ea9cf7"></a>L878 | `.showcase-option:hover, .showcase-option.active` |  | 1 |
| <a id="u-4bf2f2a513"></a>L879 | `.showcase-option-art` |  | 5 |
| <a id="u-c9c0037338"></a>L880 | `.showcase-option-art img` |  | 4 |
| <a id="u-dbb398b11d"></a>L881 | `.showcase-option-info` |  | 4 |
| <a id="u-5d7b3c418d"></a>L882 | `.showcase-option-info strong` |  | 5 |
| <a id="u-1f3ef33481"></a>L883 | `.showcase-option-info small` |  | 3 |
| <a id="u-734ca3ff12"></a>L884 | `.showcase-option-mark` |  | 3 |
| <a id="u-b436203fae"></a>L885 | `.showcase-option.active .showcase-option-mark` |  | 1 |
| <a id="u-b9c8e06a38"></a>L887 | `.dex-source-list` |  | 2 |
| <a id="u-d03eed5529"></a>L888–895 | `.dex-source` |  | 6 |
| <a id="u-2b47b4f851"></a>L896–905 | `.dex-source-head` |  | 8 |
| <a id="u-414db826db"></a>L906 | `.dex-source-head::-webkit-details-marker` |  | 1 |
| <a id="u-07b8e7eb6b"></a>L907 | `.dex-source-head::after` |  | 5 |
| <a id="u-146213c134"></a>L908 | `.dex-source[open] > .dex-source-head::after` |  | 1 |
| <a id="u-f32178ab54"></a>L909 | `.dex-source-title` |  | 4 |
| <a id="u-d610ad284a"></a>L910 | `.dex-source-title b` |  | 3 |
| <a id="u-4d9d3035ae"></a>L911 | `.dex-source-title i` |  | 3 |
| <a id="u-3434f66e76"></a>L912 | `.dex-source-count` |  | 3 |
| <a id="u-65dc822620"></a>L913–918 | `.dex-pairs` |  | 4 |
| <a id="u-3eb4cdc8f2"></a>L919–925 | `.dex-pair` |  | 5 |
| <a id="u-2b5eb73db6"></a>L926 | `.dex-pair-head` |  | 5 |
| <a id="u-e243b32443"></a>L927 | `.dex-pair-head strong` |  | 7 |
| <a id="u-3870bc7f91"></a>L928 | `.dex-pair-head span` |  | 3 |
| <a id="u-69c80be739"></a>L929 | `.dex-forms` |  | 3 |
| <a id="u-a0bdaa9bd9"></a>L930–941 | `.dex-form` |  | 10 |
| <a id="u-f0b716849e"></a>L942 | `.dex-form:focus-visible` |  | 3 |
| <a id="u-94c379533c"></a>L943 | `.dex-face` |  | 6 |
| <a id="u-d07ff094c3"></a>L944 | `.dex-face img` |  | 4 |
| <a id="u-45df35c9cd"></a>L945 | `.dex-form.locked .dex-face img` |  | 2 |
| <a id="u-d0eaa6ad8d"></a>L946 | `.dex-form.locked` |  | 1 |
| <a id="u-19e14228f6"></a>L947 | `.dex-form-meta` |  | 3 |
| <a id="u-cf1437934b"></a>L948 | `.dex-state` |  | 3 |
| <a id="u-fe5d437474"></a>L949 | `.dex-form.locked .dex-state` |  | 1 |
| <a id="u-075913aafd"></a>L950–956 | `@media (max-width: 720px)` |  | 5 条子规则 |
| <a id="u-0b259a8faa"></a>L951 | `.showcase-panel` | `@media (max-width: 720px)` | 3 |
| <a id="u-184a12814d"></a>L952 | `.showcase-empty` | `@media (max-width: 720px)` | 1 |
| <a id="u-04f3f89340"></a>L953 | `.dex-pairs` | `@media (max-width: 720px)` | 2 |
| <a id="u-2dc76192e0"></a>L954 | `.dex-source-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-43a24dfcbe"></a>L955 | `.showcase-picker-list` | `@media (max-width: 720px)` | 1 |
| <a id="u-0c81911fe8"></a>L957–961 | `@media (max-width: 430px)` |  | 3 条子规则 |
| <a id="u-cd1e307e60"></a>L958 | `.showcase-option-art` | `@media (max-width: 430px)` | 1 |
| <a id="u-9246e5e3a8"></a>L959 | `.dex-pair` | `@media (max-width: 430px)` | 1 |
| <a id="u-f561186b77"></a>L960 | `.dex-pair-head strong` | `@media (max-width: 430px)` | 1 |
| <a id="u-11a722a4c3"></a>L963 | `#collectionGrid.collection-grid` |  | 2 |
| <a id="u-0ddbde5bd3"></a>L964 | `.dex-source` |  | 1 |
| <a id="u-dfb997ce72"></a>L966 | `#collectionGrid.collection-grid` |  | 1 |

#### <a id="u-5a0aca87f0"></a>L968–970 · account gate helpers

找回密码弹窗里的表单 `.recover-form` 收紧字段和按钮间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-01fa749438"></a>L969 | `.recover-form` |  | 1 |
| <a id="u-ad5e31ff50"></a>L970 | `.recover-form .modal-actions` |  | 1 |

#### <a id="u-5a0c6aced8"></a>L972–987 · account deletion

游客账号注销相关样式：`.btn.danger` 是透明底的危险色描边按钮（边框用 `color-mix` 混合 `--danger` 与 `--btn-border`，用于菜单抽屉的 `#deleteGuestButton`），`.btn.danger-solid` 是 `--danger` 实底白字的确认按钮（`#deleteGuestConfirm`）。`.delete-guest-target` 是 `app.js` 的 `openDeleteGuestModal()` 弹窗里显示“即将注销 / 玩家名 / 游客存档”的信息卡，带淡红边框和 `--field-bg` 底色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e472d05fe7"></a>L973 | `.btn.danger` |  | 3 |
| <a id="u-05e85fbdd3"></a>L974 | `.btn.danger:hover` |  | 2 |
| <a id="u-9f1b92972e"></a>L975 | `.btn.danger-solid` |  | 3 |
| <a id="u-352ad8b8ee"></a>L976 | `.btn.danger-solid:hover` |  | 1 |
| <a id="u-8961ab319d"></a>L977–984 | `.delete-guest-target` |  | 6 |
| <a id="u-ddcefb8ad5"></a>L985 | `.delete-guest-target span` |  | 2 |
| <a id="u-47bf201394"></a>L986 | `.delete-guest-target strong` |  | 3 |
| <a id="u-3d7d3e8206"></a>L987 | `.delete-guest-target small` |  | 2 |

### `public/_v024/minigames/pass/ui.css` <a id="f-bcb1fd8276"></a>

> 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含四个本地字体、品牌图标与缘元、启动屏、导航栏与滑块、页面切换过渡、盒面风格的首页轮播与首页各卡片、「我的」页、头像与编辑资料弹窗、小卡片的星级颜色与光效。配色变量定义在 `style.css`，抽卡页在 `draw.css`，开盒动画在 `reveal.css`。

- 类型 css · 395 行 · 23,212 字节 · blob `808337850b` · 解析：postcss · 索引单元 289
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/warehouse.css`](#f-d4eac4d787)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)、[`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a)
- 引用：[`public/_v024/minigames/pass/draw.css`](#f-900fc6774e)、[`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925)、[`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a)、[`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e)、[`public/_v024/minigames/pass/style.css`](#f-a56c69a095)

#### <a id="u-9d8d2f3d98"></a>L1–45 · 界面层：字体、徽记与缘元、导航栏、首页、我的。 在 style.css 与 market.css 之后加载，配色变量定义在 style.c…

文件开头：说明加载顺序与配色原则，声明 `YYZ Serif`、`Pass Print`、`Pass Print SC`、`Pass Narrow` 四个本地字体，定义手机导航栏高度变量 `--tab-h`，并指定品牌字和数字用的字体；宋体只用在头像里的字上。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e91c4df9cf"></a>L5–10 | `@font-face` |  | 4 条子规则 |
| <a id="u-c5692e0bc9"></a>L11–16 | `@font-face` |  | 4 条子规则 |
| <a id="u-8e63552b32"></a>L17–22 | `@font-face` |  | 4 条子规则 |
| <a id="u-8beebcd2a1"></a>L23–28 | `@font-face` |  | 4 条子规则 |
| <a id="u-9205a28b07"></a>L30 | `:root` |  | 1 |
| <a id="u-ca3677060b"></a>L31 | `.brand-mark` |  | 2 |
| <a id="u-b5e6fea7cf"></a>L32–33 | `.panel h2, .modal-head h3` |  | 2 |
| <a id="u-f15f83e58b"></a>L34 | `.panel h2` |  | 1 |
| <a id="u-33df96544a"></a>L35–40 | `#balance, .balance-popover-value, .me-stats dd, .almanac-date strong, .home-codex b, .home-index strong` |  | 1 |
| <a id="u-5dd55aa39e"></a>L41 | `button` |  | 2 |
| <a id="u-b2ecb207df"></a>L42 | `button:focus:not(:focus-visible)` |  | 1 |
| <a id="u-29cf244eb5"></a>L44 | `.icon-sprite` |  | 4 |
| <a id="u-21cfceb16b"></a>L45 | `.icon` |  | 8 |

#### <a id="u-85c6b89a34"></a>L47–55 · 徽记与缘元

品牌图标 `img.brand-logo` 去掉圆角和底色、缘元图标 `.coin-mark`、「新」标和暗色模式开关滑块的配色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e08bbbca9c"></a>L48 | `img.brand-logo` |  | 3 |
| <a id="u-101a07f410"></a>L49–53 | `.coin-mark` |  | 1 |
| <a id="u-99a8c20a94"></a>L54 | `.tag-new` |  | 2 |
| <a id="u-4e5e8813e9"></a>L55 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |

#### <a id="u-60316dd4bf"></a>L57–62 · 启动

启动屏 `.boot` 的居中排版、图标和「重新加载」按钮大小，以及文字链接 `.link-btn` 的下划线。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-149d7720fe"></a>L58 | `.boot` |  | 1 |
| <a id="u-ed9f3cab2d"></a>L59 | `.boot .brand-logo` |  | 4 |
| <a id="u-305a94cceb"></a>L60 | `.boot .btn` |  | 2 |
| <a id="u-ea045c29bb"></a>L61 | `.link-btn` |  | 3 |
| <a id="u-cafbe82ef0"></a>L62 | `.link-btn:hover` |  | 1 |

#### <a id="u-9f802a8451"></a>L64–68 · 顶栏与导航

顶栏描边、余额胶囊与全屏按钮的底色，以及导航栏 `.tab-bar` 的横向排列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-dd9f71cec6"></a>L65 | `.topbar` |  | 1 |
| <a id="u-ebf9daff3a"></a>L66–67 | `.balance-pill, .fullscreen-btn` |  | 1 |
| <a id="u-5f8351b70a"></a>L68 | `.tab-bar` |  | 1 |

#### <a id="u-5b6b44f0e4"></a>L69–85 · 安卓 APP 里本来就是全屏

APP 内隐藏全屏按钮（`.in-app`），以及导航按钮 `.tab-link` 的通用样式：当前页加粗、图标填色，并弹跳一下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4c26334c2e"></a>L70 | `.in-app .fullscreen-btn` |  | 1 |
| <a id="u-56d03c5fc2"></a>L71–79 | `.tab-link` |  | 7 |
| <a id="u-390b7527cc"></a>L80 | `.tab-link:hover` |  | 1 |
| <a id="u-1db23643d6"></a>L81 | `.tab-link.active` |  | 2 |
| <a id="u-ec95771f1c"></a>L82 | `.tab-link > *` |  | 1 |
| <a id="u-384e9544cb"></a>L83 | `.tab-link .icon` |  | 1 |
| <a id="u-ae83f02755"></a>L84 | `.tab-link.active .icon` |  | 2 |
| <a id="u-1135ec8f29"></a>L85 | `@keyframes tab-pop` |  | 2 条子规则 |
| <a id="u-c6bac91abc"></a>L85 | `35%` | `@keyframes tab-pop` | 1 |
| <a id="u-45d51a8704"></a>L85 | `70%` | `@keyframes tab-pop` | 1 |

#### <a id="u-b406e21eff"></a>L86–123 · 跟着当前页滑动的底块，位置由 motion.js 写入

导航栏的滑动底块 `.tab-glide` 和各宽度的布局：761px 以上位于顶栏中间，761–1000px 只留文字；760px 及以下固定在页面底部，图标在上文字在下，底块是图标后面的镭射色胶囊，并给手势条留空。同一断点里还把提示 `.toast` 移到顶部，并隐藏二级页的返回按钮 `.collection-back`（手机用侧滑返回）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e976d9c6d9"></a>L87 | `.tab-glide` |  | 5 |
| <a id="u-e768516858"></a>L88 | `.tab-glide::before` |  | 2 |
| <a id="u-342bbc5b6d"></a>L89 | `.tab-link:focus-visible` |  | 3 |
| <a id="u-6dfcf5609b"></a>L90–95 | `@media (min-width: 761px)` |  | 4 条子规则 |
| <a id="u-f1208670fa"></a>L91 | `.tab-bar` | `@media (min-width: 761px)` | 7 |
| <a id="u-f513cf123a"></a>L92 | `.tab-link` | `@media (min-width: 761px)` | 4 |
| <a id="u-785376d32d"></a>L93 | `.tab-glide::before` | `@media (min-width: 761px)` | 3 |
| <a id="u-4a1b8669a0"></a>L94 | `.tab-link .icon` | `@media (min-width: 761px)` | 2 |
| <a id="u-8ad91307a5"></a>L96–100 | `@media (min-width: 761px) and (max-width: 1000px)` |  | 2 条子规则 |
| <a id="u-e65224cc06"></a>L97–98 | `.tab-link .icon, .brand-sub` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-77ccb85e95"></a>L99 | `.tab-link` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-b26d9a187f"></a>L101–103 | `@media (min-width: 761px) and (max-height: 560px)` |  | 1 条子规则 |
| <a id="u-f978ff3ba7"></a>L102 | `.tab-bar` | `@media (min-width: 761px) and (max-height: 560px)` | 1 |
| <a id="u-f7bd09d77c"></a>L104–123 | `@media (max-width: 760px)` |  | 10 条子规则 |
| <a id="u-ba6514ed06"></a>L105 | `:root` | `@media (max-width: 760px)` | 1 |
| <a id="u-291e751f62"></a>L106–114 | `.tab-bar` | `@media (max-width: 760px)` | 7 |
| <a id="u-cd46c492d1"></a>L115 | `.tab-link` | `@media (max-width: 760px)` | 6 |
| <a id="u-f64a148855"></a>L116 | `.tab-link.active .icon` | `@media (max-width: 760px)` | 1 |
| <a id="u-56042e330f"></a>L117 | `.tab-glide` | `@media (max-width: 760px)` | 1 |
| <a id="u-4cb8c1ca56"></a>L118 | `.tab-glide::before` | `@media (max-width: 760px)` | 7 |
| <a id="u-4623988901"></a>L119 | `body.game-open .content` | `@media (max-width: 760px)` | 1 |
| <a id="u-dd5061aa8c"></a>L120 | `.toast` | `@media (max-width: 760px)` | 5 |
| <a id="u-ffc86e410e"></a>L122 | `.collection-back` | `@media (max-width: 760px)` | 1 |

#### <a id="u-203e922ed5"></a>L124–134 · 横屏手机高度很紧，导航只留文字

宽度 760px 以内且高度 560px 以内的横屏手机：导航栏降到 34px 高，只显示文字，底块相应变矮。另含提示 `.toast` 的滑入动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-815928b17a"></a>L125–131 | `@media (max-width: 760px) and (max-height: 560px)` |  | 5 条子规则 |
| <a id="u-e443e73bc0"></a>L126 | `:root` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-ae2473e3ac"></a>L127 | `.tab-link .icon` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-3c2d1b92a9"></a>L128 | `.tab-glide::before` | `@media (max-width: 760px) and (max-height: 560px)` | 2 |
| <a id="u-199a08b01f"></a>L129 | `.tab-link` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-172a898147"></a>L130 | `.tab-link.active` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-3511b453a7"></a>L133 | `.toast` |  | 1 |
| <a id="u-b70a8f66d4"></a>L134 | `@keyframes toast-in` |  | 1 条子规则 |
| <a id="u-c2cbb55a46"></a>L134 | `from` | `@keyframes toast-in` | 2 |

#### <a id="u-2e2caae643"></a>L136–153 · 页面切换（motion.js）

页面切换过渡：`motion.js` 在 `<html>` 上写 `data-go`，这里据此决定旧页面淡出、新页面从左右滑入或缩放进入；只动 `.content`，导航栏不参与。不支持 View Transitions 时只让新页面滑入。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fa2da633fb"></a>L137 | `html[data-go]` |  | 2 |
| <a id="u-6da614e181"></a>L138 | `html[data-go="next"]` |  | 1 |
| <a id="u-4602026d05"></a>L139 | `html[data-go="prev"]` |  | 1 |
| <a id="u-abc57a6287"></a>L140 | `html[data-go="in"]` |  | 1 |
| <a id="u-8e305ae841"></a>L141 | `html[data-go="out"]` |  | 1 |
| <a id="u-0f9327d9b9"></a>L142 | `html[data-go] .content` |  | 1 |
| <a id="u-d0a06db99d"></a>L143 | `::view-transition` |  | 1 |
| <a id="u-378604a3b3"></a>L144 | `html[data-go]::view-transition-old(root)` |  | 1 |
| <a id="u-450fdbe271"></a>L145 | `html[data-go]::view-transition-new(root)` |  | 1 |
| <a id="u-c22d6745e6"></a>L146 | `html[data-go]::view-transition-group(page)` |  | 2 |
| <a id="u-4bed5ea674"></a>L147 | `html[data-go]::view-transition-old(page)` |  | 2 |
| <a id="u-fc6c6a7a85"></a>L148 | `html[data-go]::view-transition-new(page)` |  | 2 |
| <a id="u-b9b0c4014c"></a>L149 | `@keyframes page-out` |  | 1 条子规则 |
| <a id="u-978610fff5"></a>L149 | `to` | `@keyframes page-out` | 2 |
| <a id="u-562d4449ac"></a>L150 | `@keyframes page-in` |  | 1 条子规则 |
| <a id="u-75f41369f9"></a>L150 | `from` | `@keyframes page-in` | 2 |
| <a id="u-d3b424eea0"></a>L151–153 | `@supports not (view-transition-name: none)` |  | 1 条子规则 |
| <a id="u-85590be930"></a>L152 | `html[data-go] .content > .view` | `@supports not (view-transition-name: none)` | 1 |

#### <a id="u-61a2338bb2"></a>L155–174 · 首页

首页布局 `.home-view`：宽屏为两列三行的网格（轮播与今日、最近抽到与行情、公告与活动），并定义各卡片的内边距、标题行和文字按钮大小。窄屏改单列的规则在轮播段落末尾。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-eaf57171d7"></a>L156–163 | `.home-view` |  | 6 |
| <a id="u-dd6c4fbd7f"></a>L164 | `.home-view > *` |  | 1 |
| <a id="u-926e2ee383"></a>L165 | `.guide-carousel` |  | 3 |
| <a id="u-4cfd8b9ab2"></a>L166 | `.home-today` |  | 1 |
| <a id="u-9bf1f8d7d0"></a>L167 | `.home-market` |  | 1 |
| <a id="u-4de56ff2be"></a>L168 | `.home-recent` |  | 1 |
| <a id="u-a127188da0"></a>L169 | `.notice-panel` |  | 1 |
| <a id="u-fa0a9ae1ce"></a>L170 | `.event-panel` |  | 1 |
| <a id="u-b7da952ebe"></a>L171 | `.home-view .panel` |  | 2 |
| <a id="u-1022538636"></a>L172 | `.home-view .panel-head` |  | 3 |
| <a id="u-e9274cd899"></a>L173 | `.home-view .panel-head h2` |  | 1 |
| <a id="u-482da5ce9d"></a>L174 | `.home-view .link-btn` |  | 3 |

#### <a id="u-d002032913"></a>L176–285 · 轮播做成盒面的样子：镭射彩底、黑色印刷字、斜纹和四道短杠

首页各卡片的样式。轮播 `.guide-slide` 做成盒面：每页一种底色 `--coat` 叠镭射彩光，右侧 `.guide-slide-print` 是四道短杠和斜纹，下方圆点与页码。其后是今日日历 `.almanac`、签到低保按钮 `.home-welfare`、图鉴进度 `.home-codex`、行情 `.home-market`（红涨绿跌 `--rise`/`--fall`、折线 `.home-spark`、涨跌榜 `.home-movers`）、最近抽到 `.home-card`、各星级、红色大隐藏和棱彩版的描边色 `--rarity-line`，以及 1000px 和 760px 两档适配。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0b8b8e1240"></a>L177 | `.guide-carousel` |  | 2 |
| <a id="u-b405ca0542"></a>L178–179 | `.guide-carousel-viewport, .guide-carousel-track` |  | 1 |
| <a id="u-3247792567"></a>L180–193 | `.guide-slide` |  | 9 |
| <a id="u-922e3fe0f2"></a>L194 | `.guide-slide:nth-child(2)` |  | 1 |
| <a id="u-346de860fb"></a>L195 | `.guide-slide:nth-child(3)` |  | 1 |
| <a id="u-e5df9a3e7b"></a>L196 | `.guide-slide:nth-child(4)` |  | 1 |
| <a id="u-756cfd54d1"></a>L197 | `.guide-slide:nth-child(5)` |  | 1 |
| <a id="u-0ecbb9c3e8"></a>L198 | `.guide-slide-copy` |  | 3 |
| <a id="u-18a619789e"></a>L199 | `.guide-slide-badge` |  | 6 |
| <a id="u-606bec148a"></a>L200 | `.guide-slide h2` |  | 4 |
| <a id="u-e3016ad392"></a>L201 | `.guide-slide p` |  | 3 |
| <a id="u-c2ab19c67a"></a>L202–203 | `.guide-slide .guide-slide-btn, .guide-slide .guide-slide-btn:hover` |  | 8 |
| <a id="u-8636fb5546"></a>L204 | `.guide-slide-print` |  | 4 |
| <a id="u-81aa7502c4"></a>L205 | `.guide-slide-print svg` |  | 3 |
| <a id="u-960e0b95fc"></a>L206 | `.guide-slide-print::after` |  | 4 |
| <a id="u-b9398d4149"></a>L207 | `.guide-carousel-footer` |  | 7 |
| <a id="u-304b2fc06a"></a>L208 | `.guide-dots` |  | 3 |
| <a id="u-7e3523d693"></a>L209 | `.guide-dot` |  | 5 |
| <a id="u-c5d5a7adc9"></a>L210 | `.guide-dot.active` |  | 3 |
| <a id="u-20c3019a0f"></a>L211 | `.guide-counter` |  | 1 |
| <a id="u-9a53abb8ba"></a>L213 | `.home-today` |  | 4 |
| <a id="u-e3282d98e6"></a>L214 | `.almanac` |  | 4 |
| <a id="u-579e7127a1"></a>L215 | `.almanac-date` |  | 5 |
| <a id="u-a2182020b8"></a>L216 | `.almanac-date strong` |  | 4 |
| <a id="u-0cb6d9de86"></a>L217 | `.almanac-date span` |  | 3 |
| <a id="u-ab4433a757"></a>L218 | `.almanac-lines` |  | 4 |
| <a id="u-8768fd3aca"></a>L219 | `.almanac-lines div` |  | 3 |
| <a id="u-8d8496b9dc"></a>L220 | `.almanac-lines dt` |  | 10 |
| <a id="u-44e755f4d0"></a>L221 | `.almanac-lines div:last-child dt` |  | 2 |
| <a id="u-6208ef80ea"></a>L222 | `.almanac-lines dd` |  | 1 |
| <a id="u-e0e0f2ba2a"></a>L223 | `.home-welfare` |  | 3 |
| <a id="u-e287e75709"></a>L224 | `.home-welfare .btn` |  | 3 |
| <a id="u-aa335c4f8e"></a>L225 | `.home-welfare .btn:disabled` |  | 5 |
| <a id="u-1a2d97414c"></a>L226 | `.home-codex` |  | 12 |
| <a id="u-627ff1c242"></a>L227 | `.home-codex b` |  | 2 |
| <a id="u-a331105f45"></a>L228 | `.home-codex i` |  | 4 |
| <a id="u-6cffdb6706"></a>L230 | `.home-market-body` |  | 2 |
| <a id="u-f5bac845fc"></a>L231 | `.home-market-body button` |  | 6 |
| <a id="u-b92e788af9"></a>L232 | `.home-market .mk-up` |  | 1 |
| <a id="u-68c10ed5e7"></a>L233 | `.home-market .mk-down` |  | 1 |
| <a id="u-cc82353c39"></a>L234 | `body.game-open` |  | 2 |
| <a id="u-7305598e8e"></a>L235 | `body.game-open.theme-dark` |  | 2 |
| <a id="u-11fc5558b1"></a>L236 | `.home-index` |  | 6 |
| <a id="u-f40cdbe24c"></a>L237 | `.home-index > span` |  | 3 |
| <a id="u-8e6f78a18f"></a>L238 | `.home-index strong` |  | 1 |
| <a id="u-aef8215571"></a>L239 | `.home-index small` |  | 3 |
| <a id="u-7cec1e808d"></a>L240 | `.home-spark` |  | 4 |
| <a id="u-04a1922f26"></a>L241 | `.home-spark polyline` |  | 4 |
| <a id="u-c0a118c3b0"></a>L242 | `.home-spark polygon` |  | 2 |
| <a id="u-7a5ce7bcf0"></a>L243 | `.home-movers` |  | 4 |
| <a id="u-8b0debabd5"></a>L244 | `.home-movers button` |  | 7 |
| <a id="u-d0c29620a7"></a>L245 | `.home-movers span` |  | 3 |
| <a id="u-c204394c00"></a>L246 | `.home-mine` |  | 3 |
| <a id="u-fddcf27772"></a>L248 | `.home-recent-list` |  | 5 |
| <a id="u-70ad7c232e"></a>L249 | `.home-recent-list::-webkit-scrollbar` |  | 1 |
| <a id="u-bd54bbc356"></a>L250 | `.home-card` |  | 8 |
| <a id="u-439930f638"></a>L251 | `.home-card img` |  | 6 |
| <a id="u-df93e7982e"></a>L252 | `.home-card span` |  | 5 |
| <a id="u-2eb3471116"></a>L253 | `.home-empty` |  | 8 |
| <a id="u-59f905d4d6"></a>L254 | `.home-empty p` |  | 1 |
| <a id="u-223d5edf88"></a>L255 | `.s-1` |  | 1 |
| <a id="u-78aad7c4fd"></a>L256 | `.s-2` |  | 1 |
| <a id="u-b30d20f17e"></a>L257 | `.s-3` |  | 1 |
| <a id="u-a3d3fc2787"></a>L258 | `.s-4` |  | 1 |
| <a id="u-e66cb23cf9"></a>L259 | `.s-5` |  | 1 |
| <a id="u-04b508faa0"></a>L260 | `.s-6` |  | 1 |
| <a id="u-a0b3458599"></a>L261 | `.r-ultimate` |  | 1 |
| <a id="u-6feccc0198"></a>L262 | `.prism` |  | 1 |
| <a id="u-26beb41de4"></a>L264 | `.notice-row` |  | 1 |
| <a id="u-f26ca1283e"></a>L265 | `.notice-title` |  | 1 |
| <a id="u-4160ff0624"></a>L266–267 | `.notice-date, .event-card > span:last-child` |  | 1 |
| <a id="u-89ee3ec51c"></a>L268 | `.event-badge` |  | 1 |
| <a id="u-1fb4d829f3"></a>L270–272 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-99601a7672"></a>L271 | `.home-view` | `@media (max-width: 1000px)` | 2 |
| <a id="u-b6771b9900"></a>L273–285 | `@media (max-width: 760px)` |  | 11 条子规则 |
| <a id="u-0a7e10f4c7"></a>L274 | `.home-view` | `@media (max-width: 760px)` | 1 |
| <a id="u-19294b70f1"></a>L275 | `.home-view .panel` | `@media (max-width: 760px)` | 1 |
| <a id="u-de44a839b5"></a>L276 | `.guide-slide` | `@media (max-width: 760px)` | 2 |
| <a id="u-f87ad8b0dc"></a>L277 | `.guide-slide-copy` | `@media (max-width: 760px)` | 1 |
| <a id="u-8a89c9080e"></a>L278 | `.guide-slide h2` | `@media (max-width: 760px)` | 2 |
| <a id="u-350caf07bf"></a>L279 | `.guide-slide p` | `@media (max-width: 760px)` | 1 |
| <a id="u-2d2703c377"></a>L280 | `.guide-slide .guide-slide-btn` | `@media (max-width: 760px)` | 3 |
| <a id="u-21ca66c4e7"></a>L281 | `.guide-slide-print` | `@media (max-width: 760px)` | 3 |
| <a id="u-36edf3fc81"></a>L282 | `.guide-slide-print svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-a3055b7b1d"></a>L283 | `.guide-slide-print::after` | `@media (max-width: 760px)` | 2 |
| <a id="u-a3c8c2682e"></a>L284 | `.guide-carousel-footer` | `@media (max-width: 760px)` | 1 |

#### <a id="u-88ec546fd6"></a>L287–315 · 我的

「我的」页：最宽 640px 居中；账号卡含印章、账号文字和三格数字，下面是 54px 高的入口行；最下面 `.me-exit` 里是整行的退出按钮 `.me-logout` 和不显眼的注销文字按钮 `.me-delete`。宽度 520px 以内绑定按钮独占一行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f013ce0230"></a>L288 | `.me-view` |  | 4 |
| <a id="u-998932315e"></a>L289 | `.me-card` |  | 4 |
| <a id="u-ee9f939a45"></a>L290 | `.me-card .brand-logo` |  | 3 |
| <a id="u-d653e35045"></a>L291 | `.account-status` |  | 2 |
| <a id="u-8ad29e91e2"></a>L292 | `.player-line` |  | 5 |
| <a id="u-ae55101eca"></a>L293 | `.me-card .btn` |  | 1 |
| <a id="u-3d6bc96297"></a>L294–297 | `@media (max-width: 520px)` |  | 2 条子规则 |
| <a id="u-0a604d26c5"></a>L295 | `.me-card` | `@media (max-width: 520px)` | 1 |
| <a id="u-60c297ccb7"></a>L296 | `.me-card .btn` | `@media (max-width: 520px)` | 1 |
| <a id="u-082c04f47a"></a>L298 | `.me-stats` |  | 6 |
| <a id="u-81977c42bd"></a>L299 | `.me-stats dt` |  | 2 |
| <a id="u-fbc2309262"></a>L300 | `.me-stats dd` |  | 4 |
| <a id="u-f09153e984"></a>L301 | `.me-list.panel` |  | 1 |
| <a id="u-189c444588"></a>L302 | `.me-row` |  | 13 |
| <a id="u-083eb14665"></a>L303 | `.me-row:first-child` |  | 1 |
| <a id="u-a01d6a682f"></a>L304 | `button.me-row` |  | 1 |
| <a id="u-055d038231"></a>L305 | `button.me-row:hover` |  | 1 |
| <a id="u-2cba973ce1"></a>L306 | `.me-row > span` |  | 1 |
| <a id="u-1cc608795d"></a>L307 | `.me-row > .me-value` |  | 4 |
| <a id="u-fb1f4a5dfb"></a>L308 | `.me-row .icon:first-child` |  | 1 |
| <a id="u-5a94931877"></a>L309 | `.me-row .icon:last-child` |  | 3 |
| <a id="u-70f15cccc9"></a>L310 | `.me-exit` |  | 3 |
| <a id="u-892825b32b"></a>L311 | `.me-logout` |  | 13 |
| <a id="u-70ab8527b7"></a>L312 | `.me-logout .icon` |  | 3 |
| <a id="u-3d173a3c44"></a>L313 | `.me-logout:hover` |  | 1 |
| <a id="u-9bac6e3abc"></a>L314 | `.me-delete` |  | 7 |
| <a id="u-1a656473ba"></a>L315 | `.me-delete:hover` |  | 1 |

#### <a id="u-8b518f9859"></a>L317–337 · 仓库与抽卡结果的卡片

抽卡结果与仓库的小卡片：520px 以内每行三张；定义各星级、红色大隐藏和棱彩版的文字色 `--rarity-ink`，明暗各一套；棱彩版另有一段彩虹渐变 `--prism`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-12154a9083"></a>L318–321 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-8bac6f1737"></a>L319–320 | `.result-grid, .inventory-list` | `@media (max-width: 520px)` | 2 |
| <a id="u-8c2d3d51a3"></a>L322 | `.s-1` |  | 1 |
| <a id="u-07b9f6ae0d"></a>L323 | `.s-2` |  | 1 |
| <a id="u-7fb3c9f831"></a>L324 | `.s-3` |  | 1 |
| <a id="u-20b56f4b6a"></a>L325 | `.s-4` |  | 1 |
| <a id="u-ac927fb9da"></a>L326 | `.s-5` |  | 1 |
| <a id="u-bc41d7de0d"></a>L327 | `.s-6` |  | 1 |
| <a id="u-f42a1b7911"></a>L328 | `.r-ultimate` |  | 1 |
| <a id="u-1d70dd7640"></a>L329 | `.prism` |  | 2 |
| <a id="u-e49801f28d"></a>L330 | `.theme-dark .s-1` |  | 1 |
| <a id="u-15cd231314"></a>L331 | `.theme-dark .s-2` |  | 1 |
| <a id="u-9d7654694b"></a>L332 | `.theme-dark .s-3` |  | 1 |
| <a id="u-3ecd59a57d"></a>L333 | `.theme-dark .s-4` |  | 1 |
| <a id="u-c0da10993e"></a>L334 | `.theme-dark .s-5` |  | 1 |
| <a id="u-ddfad0392d"></a>L335 | `.theme-dark .s-6` |  | 1 |
| <a id="u-7dcf34b33f"></a>L336 | `.theme-dark .r-ultimate` |  | 1 |
| <a id="u-9a51dab9f2"></a>L337 | `.theme-dark .prism` |  | 2 |

#### <a id="u-dc91d9381e"></a>L338–340 · 棱彩版的星星是一段彩虹渐变

棱彩版小卡片和图鉴展示位上的星星：用 `--prism` 渐变做背景再裁成文字形状，六颗星连成一道彩虹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1fd8f9ea8b"></a>L339–340 | `.prism:is(.pass-tile, .showcase-panel) p b, .prism .showcase-meta b` |  | 4 |

#### <a id="u-55165b134d"></a>L341–350 · 6 星和大隐藏的缩略图隔几秒扫过一道光

缩略图上每隔几秒扫过的一道光和外圈光晕，6 星精一起才有，红色大隐藏和棱彩版各有自己的颜色；光晕颜色跟着 `--rarity-line`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-daf964b229"></a>L342 | `.pass-tile:is(.r-epic, .r-legendary, .r-ultimate) .art::after` |  | 7 |
| <a id="u-6c78ad9d01"></a>L343 | `.pass-tile.r-legendary .art::after` |  | 2 |
| <a id="u-ac9b1c7999"></a>L344 | `.pass-tile.r-ultimate .art::after` |  | 2 |
| <a id="u-bf5faa5aca"></a>L345 | `.pass-tile.r-ultimate .art` |  | 1 |
| <a id="u-fda0bb6dab"></a>L346 | `.pass-tile.prism .art::after` |  | 1 |
| <a id="u-2143f1705b"></a>L347 | `.pass-tile.prism .art` |  | 1 |
| <a id="u-1c215ff8a2"></a>L348 | `.pass-tile.r-legendary .art` |  | 1 |
| <a id="u-24c11685fe"></a>L349 | `.pass-tile.r-epic .art` |  | 1 |
| <a id="u-7042b1ae86"></a>L350 | `@keyframes tile-sweep` |  | 2 条子规则 |
| <a id="u-1d6894ff6f"></a>L350 | `0%, 55%` | `@keyframes tile-sweep` | 1 |
| <a id="u-44051a36f1"></a>L350 | `100%` | `@keyframes tile-sweep` | 1 |

#### <a id="u-eec2e15b39"></a>L352–370 · 图鉴与弹窗：手机上的小字放大到能看清

放大图鉴、展示位和弹窗里的小字，并把按钮高度调到便于点按；更新说明 `.update-notes` 保留换行；宽度 520px 以内再放大弹窗说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5b68f4e5e4"></a>L353 | `.dex-source-title b` |  | 1 |
| <a id="u-568e605e97"></a>L354–356 | `.dex-source-title i, .dex-source-count, .dex-pair-head strong` |  | 1 |
| <a id="u-2c7199dd25"></a>L357–359 | `.dex-form-meta, .dex-state, .dex-pair-head span` |  | 1 |
| <a id="u-d521017f47"></a>L360 | `.collection-back` |  | 1 |
| <a id="u-dd8e3462d7"></a>L361 | `.modal-card` |  | 1 |
| <a id="u-16b9ee6f4e"></a>L362 | `.update-notes` |  | 2 |
| <a id="u-5fdf0c16df"></a>L363–370 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-c6050e9e6c"></a>L364–365 | `.modal-note, .rule-row` | `@media (max-width: 520px)` | 1 |
| <a id="u-40f74255d7"></a>L366–368 | `.rule-group-title, .rule-hint, .odds-note` | `@media (max-width: 520px)` | 1 |
| <a id="u-624ea22fce"></a>L369 | `.modal .btn` | `@media (max-width: 520px)` | 1 |

#### <a id="u-bc9ccf34d0"></a>L372–395 · 头像与资料

头像 `.avatar`（圆形、无图时显示字，没有名字的 `.avatar-emblem` 显示徽记）、「我的」页的头像一行 `.me-face`，以及「编辑资料」弹窗 `.pf-*` 的裁剪圆框、缩放滑块、选图按钮和昵称输入框。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-33d8b55c6d"></a>L373 | `.avatar` |  | 11 |
| <a id="u-7945620c23"></a>L374 | `.avatar-emblem` |  | 1 |
| <a id="u-c3525b9b64"></a>L375 | `.avatar img` |  | 5 |
| <a id="u-ec229774be"></a>L376 | `.me-face` |  | 12 |
| <a id="u-972c13e26c"></a>L377 | `.me-face .avatar` |  | 3 |
| <a id="u-88702e05e6"></a>L378 | `.me-face .account-status` |  | 4 |
| <a id="u-50dcb877c5"></a>L379 | `.me-face .account-status span` |  | 3 |
| <a id="u-5936c03b64"></a>L380 | `.me-face .account-status .icon` |  | 4 |
| <a id="u-5fc696690f"></a>L381 | `.pf-form` |  | 2 |
| <a id="u-4fcb11be39"></a>L382 | `.pf-face` |  | 6 |
| <a id="u-a751698a4a"></a>L383 | `.pf-face .avatar` |  | 3 |
| <a id="u-51d65a4fde"></a>L384 | `.pf-face canvas` |  | 5 |
| <a id="u-7190aaf3ca"></a>L385 | `.pf-face canvas:active` |  | 1 |
| <a id="u-6ae50ba419"></a>L386 | `.pf-zoom` |  | 6 |
| <a id="u-8824267d68"></a>L387 | `.pf-zoom input` |  | 3 |
| <a id="u-c21434d0c5"></a>L388 | `.pf-pick` |  | 3 |
| <a id="u-34f11e08f4"></a>L389 | `.pf-pick .btn` |  | 4 |
| <a id="u-20fb04604d"></a>L390 | `.pf-pick .btn:focus-within` |  | 2 |
| <a id="u-ec241f5d09"></a>L391 | `.pf-file` |  | 4 |
| <a id="u-11dc6f4c34"></a>L392 | `.pf-name` |  | 3 |
| <a id="u-e824e48b34"></a>L393 | `.pf-name input` |  | 8 |
| <a id="u-96a53f5434"></a>L394 | `.pf-form .modal-note` |  | 1 |
| <a id="u-ae9ea0563c"></a>L395 | `.pf-form .form-error:empty` |  | 1 |

### `public/_v024/minigames/pass/warehouse.css` <a id="f-d4eac4d787"></a>

> 仓库的样式：星级分类条、筛选下拉、叠放的同款、小卡片的角标位置，以及整理重复和一摞明细的弹窗。在 `ui.css` 之后加载。

- 类型 css · 113 行 · 4,668 字节 · blob `8b0f8cc9e9` · 解析：postcss · 索引单元 44
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/style.css`](#f-a56c69a095)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-f8e543273e"></a>L1–47 · 仓库：星级分类、筛选、叠放的同款和整理重复卡的弹窗。卡片本身的样式在 style.css 和 ui.css。

文件开头：星级分类条 `.wh-chip`（切角、可横向滑动）、筛选下拉 `.wh-pick`、同款叠放按钮和标题行里的「整理重复」。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4474d1315f"></a>L2 | `.wh-bar` |  | 3 |
| <a id="u-2f8e441155"></a>L3 | `.wh-chips` |  | 6 |
| <a id="u-bb3c71fd1c"></a>L4 | `.wh-chips::-webkit-scrollbar` |  | 1 |
| <a id="u-f48b53b6a3"></a>L5–20 | `.wh-chip` |  | 14 |
| <a id="u-dd465b0484"></a>L21 | `.wh-chip b` |  | 2 |
| <a id="u-52a0a102ef"></a>L22 | `.wh-chip span` |  | 4 |
| <a id="u-7a48993ecb"></a>L23 | `.wh-chip[aria-pressed="true"]` |  | 2 |
| <a id="u-809387325f"></a>L24 | `.wh-chip[aria-pressed="true"] :is(b, span)` |  | 1 |
| <a id="u-516de17726"></a>L25 | `.wh-chip:disabled` |  | 2 |
| <a id="u-bc96c1da34"></a>L27 | `.wh-tools` |  | 3 |
| <a id="u-fc5e848c62"></a>L28–40 | `.wh-pick` |  | 11 |
| <a id="u-14740012fc"></a>L41 | `.wh-pick option` |  | 2 |
| <a id="u-85843fa3d3"></a>L42 | `.wh-stack` |  | 2 |
| <a id="u-d3832029ad"></a>L43 | `.wh-stack[aria-pressed="true"]` |  | 3 |
| <a id="u-6b4c77aa9e"></a>L44 | `#view-inventory .panel-head` |  | 5 |
| <a id="u-3ffaa3876c"></a>L45 | `.wh-open` |  | 5 |
| <a id="u-ced16a1bad"></a>L46 | `.wh-open span` |  | 2 |
| <a id="u-3beb44e402"></a>L47 | `.wh-open[hidden]` |  | 1 |

#### <a id="u-aa83de3c67"></a>L49–52 · 小卡片露出整张卡面，挂绳孔和圆角外面透出底色；同款叠成一摞时后面露出另一张的边

小卡片按 1:2 露出整张卡面，挂绳孔和圆角外透出底色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e7d9ed10c1"></a>L50 | `.pass-tile` |  | 3 |
| <a id="u-40df23ab3d"></a>L51 | `.pass-tile .art` |  | 4 |
| <a id="u-138c18d0a3"></a>L52 | `.inventory-list .pass-tile` |  | 1 |

#### <a id="u-0a1b4b3d08"></a>L53–113 · 右上角是印在卡面上的星级，款式和“新”都放左边

「新」标和款式名移到左上角、右下角的张数 `.tile-count`、叠放时后面露出的一张，以及弹窗里的列表 `.wh-rows`、`.wh-copy` 和手机上的排法。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fecd65ce49"></a>L54–55 | `.pass-tile .tag-new, .pass-tile .tile-finish` |  | 3 |
| <a id="u-d873368ad8"></a>L56 | `.pass-tile .tag-new + .tile-finish` |  | 1 |
| <a id="u-f1d4a61393"></a>L57–70 | `.tile-count` |  | 12 |
| <a id="u-fea5ada8b8"></a>L71 | `.pass-tile.stacked` |  | 2 |
| <a id="u-9143065758"></a>L72–80 | `.pass-tile.stacked::before` |  | 7 |
| <a id="u-ac4c51ef3e"></a>L82 | `.wh-rows` |  | 3 |
| <a id="u-127276078f"></a>L83–96 | `.wh-row, .wh-copy` |  | 11 |
| <a id="u-bc30fcdece"></a>L97 | `.wh-row b` |  | 1 |
| <a id="u-b9f42e7231"></a>L98–99 | `.wh-row span, .wh-copy span` |  | 3 |
| <a id="u-6e8d2c1909"></a>L100–101 | `.wh-row em, .wh-copy em` |  | 2 |
| <a id="u-ec6f37275a"></a>L102 | `.wh-copies` |  | 2 |
| <a id="u-f7b6463aff"></a>L103 | `.wh-copy` |  | 4 |
| <a id="u-1f6b0be2be"></a>L104 | `.wh-copy:hover` |  | 1 |
| <a id="u-e2346a704a"></a>L105 | `.wh-copy b` |  | 2 |
| <a id="u-f2270d6bb9"></a>L106 | `.wh-copy i` |  | 4 |
| <a id="u-ee8d6d2f8b"></a>L107 | `.wh-copy em` |  | 1 |
| <a id="u-6b998a3ff0"></a>L109–113 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-01c3a8f2d6"></a>L110 | `.wh-tools` | `@media (max-width: 520px)` | 2 |
| <a id="u-12d2f80d91"></a>L111 | `.wh-tidy .modal-actions` | `@media (max-width: 520px)` | 1 |
| <a id="u-5ca95147d7"></a>L112 | `.wh-tidy .modal-actions .primary` | `@media (max-width: 520px)` | 1 |

