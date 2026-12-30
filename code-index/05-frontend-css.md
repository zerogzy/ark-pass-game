# 前端样式

`public/_v024/minigames/pass/` 下的样式表。每个样式表按源码中的注释划分为若干「段」并附说明，段内逐条列出全部规则与 @规则。按 class 名反查请用 [CSS 类索引](14-css-classes.md)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/card-viewer.css`](#f-1199764fdd) | 142 | 106 | 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台（大隐藏另有自己的底色）、准备立… |
| [`public/_v024/minigames/pass/draw.css`](#f-900fc6774e) | 172 | 119 | 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡… |
| [`public/_v024/minigames/pass/duel/css/deck.css`](#f-adc9df6746) | 86 | 48 | 九宫对弈牌组页的样式：牌组面板、五个位置、费用条、筛选按钮和牌的网格。 |
| [`public/_v024/minigames/pass/duel/css/match.css`](#f-2d5e01e200) | 222 | 126 | 全屏对局和结算的样式：手机竖排、电脑和横屏左右排，棋盘、手牌、比分条、大字和结算卡。 |
| [`public/_v024/minigames/pass/duel/css/pages.css`](#f-b78b3eb230) | 160 | 112 | 九宫对弈首页、擂台、榜单、规则和开打前弹层的样式。 |
| [`public/_v024/minigames/pass/duel/css/piece.css`](#f-f89de94bc9) | 126 | 43 | 一张牌的样式，手牌、棋子、牌组和小牌共用；还有双方颜色和切换小按钮。 |
| [`public/_v024/minigames/pass/expedition/css/battle-fx.css`](#f-303b6b645f) | 82 | 68 | 战斗里会动的东西：瞄准、伤害预告、指向线、跳数字、爆点、横幅、碎片和引导。 |
| [`public/_v024/minigames/pass/expedition/css/battle.css`](#f-afced17b5e) | 157 | 139 | 战斗画面的布局：背景、敌人、血条和状态、我方、手牌，以及矮屏的调整。 |
| [`public/_v024/minigames/pass/expedition/css/card.css`](#f-7e9453b4ae) | 110 | 51 | 牌面样式：干员图、文字区、要点和整句的切换、专属和精修的样子。 |
| [`public/_v024/minigames/pass/expedition/css/frame.css`](#f-a513db9ffa) | 169 | 82 | 远征自己的外框：标题字体、颜色、局内常驻条、底部操作条、说明气泡和弹层零件。 |
| [`public/_v024/minigames/pass/expedition/css/library.css`](#f-79f8dc3251) | 35 | 29 | 图录的分类切换和格子，以及榜单行的样式。 |
| [`public/_v024/minigames/pass/expedition/css/lobby.css`](#f-bece14dc21) | 88 | 62 | 大厅的海报、深度和队伍，以及结算页的样式。 |
| [`public/_v024/minigames/pass/expedition/css/map.css`](#f-037b72ff20) | 57 | 40 | 路线图的样式：首领海报、连线和节点。 |
| [`public/_v024/minigames/pass/expedition/css/rooms.css`](#f-d9aa573b69) | 112 | 89 | 行商、休整、际遇和战斗奖励页的样式。 |
| [`public/_v024/minigames/pass/expedition/css/squad.css`](#f-375f492232) | 77 | 63 | 编队页的样式：台上四位、带来的牌、合计、筛选条和干员网格。 |
| [`public/_v024/minigames/pass/farm/css/frame.css`](#f-8d7306e5d2) | 266 | 116 | 农庄外框：顶栏、导航、滚动区、按钮、提示和响应式布局，配色和字体来自主站的 `theme.css`。 |
| [`public/_v024/minigames/pass/farm/css/pages.css`](#f-ab212943ff) | 132 | 121 | 农庄各页自己的样式：总览的产业卡和庄务、加工台的流水线、客栈的客人和菜单、好友。 |
| [`public/_v024/minigames/pass/farm/css/parts.css`](#f-31f1da38ff) | 217 | 166 | 农庄各页共用的零件：海报、面板、标签、进度条、选择条、格子卡、列表行和升级面板。 |
| [`public/_v024/minigames/pass/farm/css/sheets.css`](#f-4d800814a5) | 44 | 41 | 农庄的弹层：仓库、收件箱和玩法手册。 |
| [`public/_v024/minigames/pass/home-play.css`](#f-ac2ecb6ca3) | 131 | 80 | 首页「玩法」区两张海报的样式、轮播里带人物那几页的样式，以及打开新玩法时先显示的外框和 iframe 的样式。 |
| [`public/_v024/minigames/pass/intro.css`](#f-5b7147c47b) | 233 | 133 | 入场画面的样式：角标、大标题、载入条、点击提示、账号面板和化开进主页的过场，含横屏、竖屏、矮屏、没有 WebGL 和减少动态效果的适配。 |
| [`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1) | 475 | 274 | 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` … |
| [`public/_v024/minigames/pass/play/parts.css`](#f-9778f930b7) | 152 | 90 | 两个新玩法共用的零件样式，类名都以 `pl-` 开头：海报、面板、标签、列表行、进度条、骨架和空状态。 |
| [`public/_v024/minigames/pass/play/shell.css`](#f-2198290513) | 272 | 122 | 两个新玩法共用的外框样式：各自的底色变量、顶栏、滚动区、导航、按钮、弹层和提示条，含窄屏和减少动态效果的适配。配色变量来自 `theme.css`。 |
| [`public/_v024/minigames/pass/reveal.css`](#f-b22b48b1ea) | 182 | 130 | 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手… |
| [`public/_v024/minigames/pass/showcase.css`](#f-3ebf5c792a) | 36 | 33 | 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。 |
| [`public/_v024/minigames/pass/style.css`](#f-a56c69a095) | 872 | 324 | 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3… |
| [`public/_v024/minigames/pass/theme.css`](#f-d9d5bc57e5) | 101 | 12 | 主站和农庄共用的配色与字体：四个本地字体、镭射渐变 `--foil`、深浅两套颜色变量和缘元图标，在其他样式之前加载。 |
| [`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276) | 391 | 285 | 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含品牌头像、嵌在主页上的农庄、画质选项、导航栏与滑块、页面切换过渡、盒面风格的首页轮播… |
| [`public/_v024/minigames/pass/update.css`](#f-05ce4d0741) | 43 | 39 | 更新提示弹窗的样式：切角卡片、干员立绘、大号版本号、分条的更新内容和下载中的按钮。 |
| [`public/_v024/minigames/pass/warehouse.css`](#f-d4eac4d787) | 115 | 46 | 仓库的样式：星级分类条、筛选下拉、叠放的同款、小卡片的角标位置，以及整理重复和一摞明细的弹窗。在 `ui.css` 之后加载。 |

## 逐文件索引

### `public/_v024/minigames/pass/card-viewer.css` <a id="f-1199764fdd"></a>

> 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台（大隐藏另有自己的底色）、准备立体画面时先弹出来的垫图、圆形按钮、工具条、信息面板和磨损刻度、分享面板、无 WebGL 的平面翻面版，含宽屏、横屏手机、矮屏和减少动态效果适配。

- 类型 css · 142 行 · 11,161 字节 · blob `cfa24ca5e5` · 解析：postcss · 索引单元 106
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

#### <a id="u-79144f3b66"></a>L47–88 · 垫图：立体的在后台准备时先弹出来，这段动画不占主线程，准备得再慢也不卡。

垫图 `.cv-poster`（弹出动画 `cv-rise`，里面是小图，立体的没好之前有一道光反复扫过 `cv-sheen`）、5 秒后淡出的单行操作提示 `.cv-hint`、胶囊工具条 `.cv-tools`，以及信息面板 `.cv-info`：星级标签 `.cv-tier`（底色是 `--tier`，棱彩版用 `--badge` 的彩虹渐变）、按最长单词缩字号的标题、钢印号、磨损刻度 `.cv-scale`、三格资料 `.cv-facts` 和提示条 `.cv-toast`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3075dc353a"></a>L48 | `.cv-poster` |  | 8 |
| <a id="u-03fb6ca4a5"></a>L49 | `.cv-poster img` |  | 3 |
| <a id="u-716514c090"></a>L50 | `.cv-poster::after` |  | 6 |
| <a id="u-b7474fb847"></a>L51 | `@keyframes cv-sheen` |  | 1 条子规则 |
| <a id="u-e511705467"></a>L51 | `to` | `@keyframes cv-sheen` | 1 |
| <a id="u-b4647fafe2"></a>L52 | `.cv-hint` |  | 8 |
| <a id="u-9b43a6cebb"></a>L53 | `.cv-tools` |  | 8 |
| <a id="u-1644438c78"></a>L54 | `.cv-tools button` |  | 2 |
| <a id="u-15f89ac63d"></a>L55 | `.cv-tools svg` |  | 2 |
| <a id="u-5005b4882d"></a>L56 | `.cv-tools button:hover` |  | 1 |
| <a id="u-bf21284fd6"></a>L57–58 | `.cv-tools [aria-pressed="true"], .cv-tools [aria-pressed="true"]:hover` |  | 2 |
| <a id="u-ec8a00d086"></a>L60 | `.cv-info` |  | 4 |
| <a id="u-9afa601130"></a>L61–64 | `.cv-info p, .cv-info h1, .cv-info dl, .cv-info dd` |  | 1 |
| <a id="u-3cada22a60"></a>L65 | `.cv-title` |  | 4 |
| <a id="u-fd4b90f437"></a>L66 | `.cv-title > div` |  | 1 |
| <a id="u-ddb55bfb0c"></a>L67 | `.cv-tier` |  | 6 |
| <a id="u-f0c85a8f52"></a>L68 | `.cv-tier b` |  | 4 |
| <a id="u-0d6d5428ee"></a>L69 | `.cv-info h1` |  | 3 |
| <a id="u-56589e4772"></a>L70 | `.cv-serial` |  | 2 |
| <a id="u-71c1cd8e9c"></a>L71 | `.cv-serial small` |  | 3 |
| <a id="u-fdd3c44fe8"></a>L72 | `.cv-serial b` |  | 2 |
| <a id="u-8fac4ca08d"></a>L73 | `.cv-wear` |  | 1 |
| <a id="u-a0946b3859"></a>L74 | `.cv-wear > p` |  | 5 |
| <a id="u-78496a920a"></a>L75 | `.cv-wear b` |  | 1 |
| <a id="u-f05c5599dc"></a>L76 | `.cv-wear span` |  | 2 |
| <a id="u-04a41d096b"></a>L77 | `.cv-wear small` |  | 2 |
| <a id="u-eb65e93b4b"></a>L78 | `.cv-scale` |  | 5 |
| <a id="u-eb71feeb9a"></a>L79 | `.cv-scale u` |  | 5 |
| <a id="u-5341012c66"></a>L80 | `.cv-scale i` |  | 8 |
| <a id="u-f1916b227f"></a>L81 | `.cv-facts` |  | 6 |
| <a id="u-12459c97c4"></a>L82 | `.cv-facts div` |  | 3 |
| <a id="u-cda5acd46a"></a>L83 | `.cv-facts div + div` |  | 1 |
| <a id="u-3e24ea0ade"></a>L84 | `.cv-facts dt` |  | 2 |
| <a id="u-5bd00cb060"></a>L85 | `.cv-facts dd` |  | 4 |
| <a id="u-ceab777fd4"></a>L86 | `.cv-note` |  | 4 |
| <a id="u-314a9e5c4b"></a>L87 | `.cv-toast` |  | 11 |
| <a id="u-c5f2586cea"></a>L88 | `.cv-toast:empty` |  | 1 |

#### <a id="u-d5c546e0bf"></a>L90–115 · 分享面板

分享面板 `.cv-share`（预览图按可用空间缩放，主按钮占一整行）和没有 WebGL 时能翻面的平面通行证 `.cv-flat`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-848eda24f1"></a>L91 | `.cv-share` |  | 8 |
| <a id="u-b3776d1cdb"></a>L92 | `.cv-share section` |  | 7 |
| <a id="u-42aed70395"></a>L93 | `.cv-share-view` |  | 6 |
| <a id="u-1fcaa80199"></a>L94 | `.cv-share-view canvas` |  | 4 |
| <a id="u-85daf7f20c"></a>L95 | `.cv-share-acts` |  | 4 |
| <a id="u-28b9a38514"></a>L96 | `.cv-share-acts button` |  | 5 |
| <a id="u-6f0abea9e9"></a>L97 | `.cv-share-acts .main` |  | 4 |
| <a id="u-4d6f66ad2c"></a>L99 | `.cv-flat` |  | 8 |
| <a id="u-5363857dbe"></a>L100 | `.cv-flat.back` |  | 1 |
| <a id="u-5e3413a7f6"></a>L101 | `.cv-flat > div` |  | 6 |
| <a id="u-5bffd96677"></a>L102 | `.cv-flat > div + div` |  | 1 |
| <a id="u-90ecd0d239"></a>L103 | `.cv-flat canvas` |  | 4 |
| <a id="u-b695aa47b3"></a>L105–115 | `@media (min-width: 900px)` |  | 9 条子规则 |
| <a id="u-637809737b"></a>L106 | `.cv` | `@media (min-width: 900px)` | 3 |
| <a id="u-5643e20878"></a>L107 | `.cv.cv-crimson` | `@media (min-width: 900px)` | 1 |
| <a id="u-5e7cf29302"></a>L108 | `.cv.cv-prism` | `@media (min-width: 900px)` | 1 |
| <a id="u-56e47cbec7"></a>L109 | `.cv-head` | `@media (min-width: 900px)` | 1 |
| <a id="u-42a10ec177"></a>L110 | `.cv-hint` | `@media (min-width: 900px)` | 1 |
| <a id="u-4bf6b71f04"></a>L111 | `.cv-tools` | `@media (min-width: 900px)` | 2 |
| <a id="u-ecfee067b5"></a>L112 | `.cv-info` | `@media (min-width: 900px)` | 5 |
| <a id="u-01102de390"></a>L113 | `.cv-info h1` | `@media (min-width: 900px)` | 1 |
| <a id="u-7ec29b87b6"></a>L114 | `.cv-word` | `@media (min-width: 900px)` | 1 |

#### <a id="u-2493fab4ab"></a>L116–142 · 横屏手机：信息放右边，少占高度

窄屏和矮屏的适配：横屏手机（窄于 900px 且高不超过 520px）把信息面板放到右侧 300px 并可滚动，隐藏提示和大字；矮屏（高不超过 700px）去掉提示、缩小卡名和间距；开启减少动态效果时关掉各种过渡、垫图的弹出和扫光。末尾是动画 `cv-in`、`cv-rise`、`cv-pop`、`cv-hint`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-60137b0788"></a>L117–123 | `@media (max-width: 899px) and (max-height: 520px)` |  | 4 条子规则 |
| <a id="u-6de6e79594"></a>L118 | `.cv` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-54a43e4409"></a>L119–120 | `.cv-hint, .cv-word` | `@media (max-width: 899px) and (max-height: 520px)` | 1 |
| <a id="u-a307ca89ce"></a>L121 | `.cv-tools` | `@media (max-width: 899px) and (max-height: 520px)` | 2 |
| <a id="u-6bc2390627"></a>L122 | `.cv-info` | `@media (max-width: 899px) and (max-height: 520px)` | 4 |
| <a id="u-bd1389cbbe"></a>L124–130 | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` |  | 5 条子规则 |
| <a id="u-f402fe927a"></a>L125 | `.cv-hint` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-1f6ab949ae"></a>L126 | `.cv-info` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-f6fdf65101"></a>L127 | `.cv-info h1` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-ddf5d397b0"></a>L128 | `.cv-wear` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 1 |
| <a id="u-31d45fd1c0"></a>L129 | `.cv-facts` | `@media (max-height: 700px) and (max-width: 899px) and (min-height: 521px)` | 2 |
| <a id="u-d9ad5867a3"></a>L131–138 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-91d004c3e8"></a>L132–137 | `.cv, .cv-share, .cv-share-view canvas, .cv-poster, .cv-poster::after, .cv-flat` | `@media (prefers-reduced-motion: reduce)` | 2 |
| <a id="u-7e2e93a9c3"></a>L139 | `@keyframes cv-in` |  | 1 条子规则 |
| <a id="u-be04f2440f"></a>L139 | `from` | `@keyframes cv-in` | 1 |
| <a id="u-1ed1316f9a"></a>L140 | `@keyframes cv-rise` |  | 2 条子规则 |
| <a id="u-3568f33f60"></a>L140 | `from` | `@keyframes cv-rise` | 2 |
| <a id="u-9317da831c"></a>L140 | `40%` | `@keyframes cv-rise` | 1 |
| <a id="u-a528ffc3b1"></a>L141 | `@keyframes cv-pop` |  | 1 条子规则 |
| <a id="u-e1579b9fb3"></a>L141 | `from` | `@keyframes cv-pop` | 2 |
| <a id="u-b9fd3106c6"></a>L142 | `@keyframes cv-hint` |  | 3 条子规则 |
| <a id="u-c85619b105"></a>L142 | `0%` | `@keyframes cv-hint` | 1 |
| <a id="u-a5ad5b1a7d"></a>L142 | `12%, 78%` | `@keyframes cv-hint` | 1 |
| <a id="u-e6738ef958"></a>L142 | `100%` | `@keyframes cv-hint` | 1 |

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

### `public/_v024/minigames/pass/duel/css/deck.css` <a id="f-adc9df6746"></a>

> 九宫对弈牌组页的样式：牌组面板、五个位置、费用条、筛选按钮和牌的网格。

- 类型 css · 86 行 · 4,821 字节 · blob `4566dbd7da` · 解析：postcss · 索引单元 48
- 被引用：[`public/_v024/minigames/pass/duel/css/pages.css`](#f-b78b3eb230)、[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)

#### <a id="u-6edf857adb"></a>L1–11 · 牌组页：电脑上左边是牌组、右边是牌；手机上选好的五张和费用吸在顶上，牌往下滚。

牌组页的布局、五个位置和借用角标。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d63a07f460"></a>L3 | `.du-builder` |  | 4 |
| <a id="u-87fddd36db"></a>L4 | `.du-side` |  | 3 |
| <a id="u-dc4e1da519"></a>L5 | `.du-setup` |  | 2 |
| <a id="u-a7acb57789"></a>L6 | `.du-setup > .du-pills` |  | 2 |
| <a id="u-eb05a82b7f"></a>L7 | `.du-guard-mark` |  | 11 |
| <a id="u-4137ffe3a4"></a>L8 | `.du-places` |  | 4 |
| <a id="u-f172f46fc0"></a>L9 | `.du-loan` |  | 12 |
| <a id="u-14a85d8f8d"></a>L10 | `.du-place` |  | 8 |
| <a id="u-2d21085781"></a>L11 | `span.du-place` |  | 2 |

#### <a id="u-dd752727c0"></a>L12–36 · 费用：黄色圆牌，放在右下角，和四边的方块点数分得开

费用的黄色圆牌、费用条和提示、按钮排布、筛选、牌的网格，以及平板和手机上的调整。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-33e7a8c5d9"></a>L13–26 | `.du-cost` |  | 12 |
| <a id="u-5e2ffaa36a"></a>L27 | `.du-budget` |  | 4 |
| <a id="u-9234de67ef"></a>L28 | `.du-budget small, .du-budget span` |  | 2 |
| <a id="u-104c1fcbc8"></a>L29 | `.du-budget .is-alert` |  | 2 |
| <a id="u-fe3f6c2a39"></a>L30 | `.du-budget b` |  | 2 |
| <a id="u-1b70694e6d"></a>L31 | `.du-deck-go` |  | 3 |
| <a id="u-cad3f27604"></a>L33 | `.du-filters` |  | 1 |
| <a id="u-5d99f2c98c"></a>L34 | `.du-filters span` |  | 4 |
| <a id="u-260d6f48f8"></a>L35 | `.du-grid` |  | 3 |
| <a id="u-e564f79b18"></a>L36 | `.du-tile` |  | 8 |

#### <a id="u-93775c24d6"></a>L37–86 · 屏幕外的牌不排版不绘制，快速滑动才跟得上；牌的大小由宽度定，不影响每格一样高

网格里的牌用 `content-visibility` 跳过屏幕外的绘制，字号单位改成固定像素；还有选中、不能带的遮条、筛选选项和手机上的吸顶。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6beb0d45c9"></a>L38 | `.du-tile .du-piece` |  | 3 |
| <a id="u-b6e1e04d55"></a>L39 | `.du-tile b` |  | 7 |
| <a id="u-df144f0cd7"></a>L40 | `.du-tile .du-piece` |  | 1 |
| <a id="u-d93a99bc48"></a>L41 | `.du-tile:not(.is-off):hover .du-piece` |  | 1 |
| <a id="u-64a0bcde26"></a>L42 | `.du-tile.is-off .du-piece` |  | 1 |
| <a id="u-7deb6dd305"></a>L43 | `.du-tile.is-off b` |  | 1 |
| <a id="u-f8f0dd2948"></a>L44 | `.du-tile.is-chosen .du-piece` |  | 2 |
| <a id="u-71c1bf13cb"></a>L45 | `.du-why` |  | 9 |
| <a id="u-1821cdb80f"></a>L46–56 | `.is-off .du-why` |  | 9 |
| <a id="u-57705e4648"></a>L57 | `.du-why .pl-icon` |  | 7 |
| <a id="u-4ac9f5fd2d"></a>L59 | `.du-options` |  | 3 |
| <a id="u-39513e9e36"></a>L60 | `.du-option` |  | 10 |
| <a id="u-24a05c1f94"></a>L61 | `.du-option.is-on` |  | 4 |
| <a id="u-2b70f57076"></a>L63–77 | `@media (max-width: 1000px)` |  | 5 条子规则 |
| <a id="u-5e39fc0d94"></a>L64 | `.du-builder` | `@media (max-width: 1000px)` | 2 |
| <a id="u-3cbd66b1ad"></a>L66 | `.du-side` | `@media (max-width: 1000px)` | 1 |
| <a id="u-265e22653a"></a>L67–75 | `.du-hold` | `@media (max-width: 1000px)` | 7 |
| <a id="u-6b1312e428"></a>L76 | `.du-hold .du-places` | `@media (max-width: 1000px)` | 2 |
| <a id="u-5671cc4ee5"></a>L78–86 | `@media (max-width: 760px)` |  | 7 条子规则 |
| <a id="u-9412b16784"></a>L79 | `.du-hold` | `@media (max-width: 760px)` | 3 |
| <a id="u-b755b68aa1"></a>L80 | `.du-hold .du-places` | `@media (max-width: 760px)` | 1 |
| <a id="u-695c1fba17"></a>L81 | `.du-filters` | `@media (max-width: 760px)` | 1 |
| <a id="u-75022dcdad"></a>L82 | `.du-tile .du-piece` | `@media (max-width: 760px)` | 1 |
| <a id="u-3afb6ee8aa"></a>L83 | `.du-filters .du-pill` | `@media (max-width: 760px)` | 1 |
| <a id="u-5ecaacd96b"></a>L84 | `.du-grid` | `@media (max-width: 760px)` | 2 |
| <a id="u-ba2ffee3b7"></a>L85 | `.du-tile b` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/duel/css/match.css` <a id="f-2d5e01e200"></a>

> 全屏对局和结算的样式：手机竖排、电脑和横屏左右排，棋盘、手牌、比分条、大字和结算卡。

- 类型 css · 222 行 · 11,984 字节 · blob `f4936eb8d6` · 解析：postcss · 索引单元 126
- 被引用：[`public/_v024/minigames/pass/duel/css/pages.css`](#f-b78b3eb230)、[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)

#### <a id="u-5426fa2f21"></a>L1–22 · 全屏对局。手机竖着排：对手、对手的牌、比分、棋盘、我的牌，一屏放完；电脑和横屏时手牌在两边、棋盘居中。

对局画面的整体网格、上下两端的双方颜色渐变，并在对局时藏起后面的页面。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6e1fc05bef"></a>L3–21 | `.du-match` |  | 14 |
| <a id="u-8583bff213"></a>L22 | `.is-playing > :is(.pl-top, .pl-stage, .pl-tabs)` |  | 1 |

#### <a id="u-f724008a4f"></a>L24–34 · 对手

顶上一行：对手头像、名字、台词、规约标签和认输按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ac0866cb31"></a>L26 | `.du-foe` |  | 5 |
| <a id="u-f661c4540d"></a>L27 | `.du-foe .pl-row-art` |  | 2 |
| <a id="u-bb37eaa0bd"></a>L28 | `.du-foe-copy` |  | 3 |
| <a id="u-5f1c6b0d16"></a>L29 | `.du-foe-copy > *` |  | 3 |
| <a id="u-704e54e4b8"></a>L30 | `.du-foe-copy b` |  | 2 |
| <a id="u-24793cd28f"></a>L31 | `.du-foe-copy small` |  | 2 |
| <a id="u-80286e1e20"></a>L32 | `.du-rules` |  | 8 |
| <a id="u-ed2b72c44e"></a>L33 | `.du-rules .pl-tag` |  | 3 |
| <a id="u-d7231e27e9"></a>L34 | `.du-foe .pl-top-btn` |  | 2 |

#### <a id="u-5c348724a0"></a>L35–38 · 和外壳的返回按钮一样，手机上用系统返回

760px 以下藏起对局里的返回按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e2b4a23ca4"></a>L36–38 | `@media (max-width: 760px)` |  | 1 条子规则 |
| <a id="u-969cd8cb15"></a>L37 | `.du-leave` | `@media (max-width: 760px)` | 1 |

#### <a id="u-f0696cc0df"></a>L40–53 · 手牌

双方五个手牌位、选中抬起、轮不到时变淡、暗手角标和拖动时跟手的牌。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-da9c1f3752"></a>L42 | `.du-hand` |  | 4 |
| <a id="u-476d179d92"></a>L43 | `.du-hand.is-foe` |  | 4 |
| <a id="u-c8eeccc565"></a>L44 | `.du-hand.is-mine` |  | 3 |
| <a id="u-af2624b457"></a>L45 | `.du-slot` |  | 4 |
| <a id="u-7d482f8622"></a>L46 | `.du-slot:empty` |  | 1 |
| <a id="u-a68aa74dfa"></a>L47 | `.is-mine .du-piece` |  | 2 |
| <a id="u-776b082f34"></a>L48 | `.is-mine .du-slot.is-picked .du-piece` |  | 1 |
| <a id="u-8612b28842"></a>L49 | `.is-mine .du-slot.is-picked` |  | 1 |
| <a id="u-0f714b481a"></a>L50 | `.is-mine .du-slot.is-away .du-piece` |  | 1 |
| <a id="u-3c717dfb58"></a>L51 | `.du-match[data-turn="foe"] .is-mine .du-piece, .du-match[data-turn="wait"] .is-mine .du-piece` |  | 1 |
| <a id="u-1e732c72e4"></a>L52 | `.du-veil` |  | 12 |
| <a id="u-5ad1b08a88"></a>L53 | `.du-ghost` |  | 7 |

#### <a id="u-b46d49b077"></a>L55–60 · 比分：两种颜色从两头拉

比分一行的三列布局和双方数字的颜色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b8b77693a3"></a>L57 | `.du-score` |  | 7 |
| <a id="u-93aae242d5"></a>L58 | `.du-count` |  | 3 |
| <a id="u-7cc474b45a"></a>L59 | `.du-count.is-me` |  | 1 |
| <a id="u-edeb42d80d"></a>L60 | `.du-count.is-foe` |  | 1 |

#### <a id="u-470a772019"></a>L61–84 · 条在上，同分归谁挂在正中下面，不挡住两边拉锯的分界

拉锯条的两种颜色、分界动画，以及正中下方的「同分归谁」标记。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-686fd40c7e"></a>L62 | `.du-tug` |  | 3 |
| <a id="u-97fecfd95e"></a>L63 | `.du-tug i` |  | 4 |
| <a id="u-23216c100c"></a>L64 | `.du-tug-foe` |  | 1 |
| <a id="u-be86cea169"></a>L65 | `.du-tug-me` |  | 5 |
| <a id="u-f338ab7cfd"></a>L66 | `.du-tug .du-tug-me` |  | 1 |
| <a id="u-624b4fdf56"></a>L67–80 | `.du-tie` |  | 12 |
| <a id="u-d7555fc737"></a>L81 | `.du-tie::before` |  | 8 |
| <a id="u-ae3f643adb"></a>L82 | `[data-theme="dark"] .du-tie::before` |  | 1 |
| <a id="u-cbf5fe320c"></a>L83 | `.du-tie[data-side="me"]` |  | 1 |
| <a id="u-389914be57"></a>L84 | `.du-tie[data-side="foe"]` |  | 2 |

#### <a id="u-948192be4a"></a>L86–118 · 棋盘

棋盘按可用空间定大小，格子、预览的淡牌、将要翻面的虚线框、地形标记和落子的光圈。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cdd81abbe1"></a>L88 | `.du-arena` |  | 5 |
| <a id="u-1e5c431849"></a>L89–99 | `.du-board` |  | 8 |
| <a id="u-b5d5438548"></a>L100–113 | `.du-cell` |  | 11 |
| <a id="u-219d99f653"></a>L114 | `.du-cell > .du-piece` |  | 5 |
| <a id="u-35d078805e"></a>L115 | `.du-cell:has(> .du-piece:not(.is-ghost))` |  | 2 |
| <a id="u-5857c77a8d"></a>L116 | `.du-cell.is-landing` |  | 1 |
| <a id="u-d8c2bcb80a"></a>L117 | `.is-choosing .du-cell:not(:has(.du-piece:not(.is-ghost)))` |  | 2 |
| <a id="u-243710a540"></a>L118 | `.du-piece.is-ghost` |  | 1 |

#### <a id="u-c27e362939"></a>L119–146 · 拖到格子上时，手里的那张吸进格子

拖到格子上时隐去手里的牌、把格子里的预览变实，并给出引导提示框和棋盘中间的大字样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6c0672c8be"></a>L120 | `.is-aiming .du-ghost` |  | 1 |
| <a id="u-eba1e09b31"></a>L121 | `.is-aiming:has(.du-ghost) .du-piece.is-ghost` |  | 1 |
| <a id="u-3620f82c72"></a>L122 | `.du-cell > .du-piece` |  | 1 |
| <a id="u-1a2d9f1bfb"></a>L123 | `.du-cell.will-flip` |  | 1 |
| <a id="u-652c2a9de1"></a>L124 | `.du-cell.will-flip > .du-piece` |  | 1 |
| <a id="u-12b7904e84"></a>L125 | `.du-cell.will-flip::after` |  | 7 |
| <a id="u-d688342b64"></a>L126 | `.du-mark` |  | 9 |
| <a id="u-b90ee21408"></a>L127 | `.du-mark .pl-icon` |  | 2 |
| <a id="u-f77c7b8822"></a>L128 | `.du-mark small` |  | 2 |
| <a id="u-3630fcb174"></a>L129 | `.du-ring` |  | 6 |
| <a id="u-70c3822907"></a>L130 | `.du-ring[data-side="foe"]` |  | 1 |
| <a id="u-678cb0ca48"></a>L131 | `.is-hinted::before` |  | 8 |
| <a id="u-6aad809c14"></a>L132 | `@keyframes du-hint` |  | 1 条子规则 |
| <a id="u-b2e1f64094"></a>L132 | `to` | `@keyframes du-hint` | 2 |
| <a id="u-1b3d973369"></a>L134 | `.du-shout` |  | 7 |
| <a id="u-3641d65c90"></a>L135 | `.du-shout.is-on` |  | 1 |
| <a id="u-402fd10b0c"></a>L136–145 | `.du-shout b` |  | 8 |
| <a id="u-9008b1ca7a"></a>L146 | `.du-shout[data-side="foe"] b` |  | 1 |

#### <a id="u-1e225d7c77"></a>L148–150 · 轮到谁

棋盘下面的提示条，颜色跟着轮到哪一方，没有字时不显示。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-630124c21e"></a>L150 | `.du-prompt` |  | 9 |

#### <a id="u-db302efbfc"></a>L151–156 · 拎起的牌会往上冒，提示跟着让开

选牌时提示条上移几像素；提示条按轮到哪一方换颜色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9f4ff3f6fa"></a>L152 | `.is-choosing .du-prompt` |  | 1 |
| <a id="u-9cc025c3d7"></a>L153 | `.du-prompt span` |  | 3 |
| <a id="u-bcc8c88468"></a>L154 | `.du-prompt span:empty` |  | 1 |
| <a id="u-fcc318e0ce"></a>L155 | `.du-prompt[data-tone="me"] span` |  | 2 |
| <a id="u-5db80d5ed0"></a>L156 | `.du-prompt[data-tone="foe"] span` |  | 3 |

#### <a id="u-5588a1f064"></a>L158–184 · 电脑和横屏

宽屏横放时把双方手牌移到棋盘两侧、返回按钮放到左上角，电脑上再放大比分。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-47e9b99013"></a>L160–179 | `@media (min-width: 700px) and (orientation: landscape)` |  | 5 条子规则 |
| <a id="u-7092c115ac"></a>L161–174 | `.du-match` | `@media (min-width: 700px) and (orientation: landscape)` | 6 |
| <a id="u-efb012c391"></a>L175 | `.du-hand.is-foe, .du-hand.is-mine` | `@media (min-width: 700px) and (orientation: landscape)` | 5 |
| <a id="u-af06288f38"></a>L176 | `.du-hand .du-slot:last-child` | `@media (min-width: 700px) and (orientation: landscape)` | 3 |
| <a id="u-a317bf2768"></a>L177 | `.du-score` | `@media (min-width: 700px) and (orientation: landscape)` | 1 |
| <a id="u-bfcdb6cdff"></a>L178 | `.du-leave` | `@media (min-width: 700px) and (orientation: landscape)` | 3 |
| <a id="u-633686232f"></a>L180–184 | `@media (min-width: 1001px)` |  | 3 条子规则 |
| <a id="u-989eccf2ff"></a>L181 | `.du-count` | `@media (min-width: 1001px)` | 1 |
| <a id="u-2ea14a4a2f"></a>L182 | `.du-tug` | `@media (min-width: 1001px)` | 2 |
| <a id="u-cfd31b0ba0"></a>L183 | `.du-tie` | `@media (min-width: 1001px)` | 2 |

#### <a id="u-d646165c09"></a>L186–222 · 结算

结算卡：海报上的胜负大字、比分、台词、指引、到账和去向按钮；窄屏缩小大字、收窄人物，斜纹不压字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5ae0312349"></a>L188 | `.du-result` |  | 8 |
| <a id="u-ab2f2b3a75"></a>L189 | `.du-result-card` |  | 8 |
| <a id="u-be8f4db057"></a>L190 | `.du-result .pl-poster` |  | 2 |
| <a id="u-fd423b38b2"></a>L191 | `.du-result.is-win .pl-poster` |  | 1 |
| <a id="u-9a34a481e6"></a>L192 | `.du-result h1` |  | 4 |
| <a id="u-c38697275e"></a>L193 | `@keyframes du-slam` |  | 1 条子规则 |
| <a id="u-8bb9fd6435"></a>L193 | `from` | `@keyframes du-slam` | 2 |
| <a id="u-c8c1b32c11"></a>L194 | `.du-result .pl-poster-foot` |  | 2 |
| <a id="u-e62fc9a79e"></a>L195 | `.du-result .pl-poster-foot b` |  | 1 |
| <a id="u-bb26302c30"></a>L196 | `.du-result .pl-poster-foot i` |  | 3 |
| <a id="u-3711deb35d"></a>L197 | `.du-result .pl-poster-foot small` |  | 1 |
| <a id="u-28869ec85b"></a>L198–203 | `@media (max-width: 760px)` |  | 4 条子规则 |
| <a id="u-ccbbf2f2b5"></a>L200 | `.du-result .pl-poster .pl-poster-cast` | `@media (max-width: 760px)` | 1 |
| <a id="u-75153c5dd1"></a>L201 | `.du-result .pl-poster-cast img` | `@media (max-width: 760px)` | 4 |
| <a id="u-4c8de7f4c6"></a>L202 | `.du-result h1` | `@media (max-width: 760px)` | 1 |
| <a id="u-81a4ce0ff2"></a>L204 | `.du-line` |  | 3 |
| <a id="u-858a3292a5"></a>L205 | `.du-tip` |  | 3 |
| <a id="u-71125e9e85"></a>L206 | `.du-gains` |  | 2 |
| <a id="u-cd0d987862"></a>L207 | `.du-gain` |  | 5 |
| <a id="u-46d92dcd15"></a>L208 | `.du-gain + .du-gain` |  | 1 |
| <a id="u-5d0cc54533"></a>L209 | `.du-gain b` |  | 2 |
| <a id="u-e851447bc1"></a>L210 | `.du-gain .du-quiet` |  | 1 |
| <a id="u-f10d0835d4"></a>L211 | `.du-gain small` |  | 2 |
| <a id="u-8faabb722e"></a>L212 | `.du-next` |  | 3 |
| <a id="u-bf0c9b0a1c"></a>L213 | `.du-gain .du-next` |  | 1 |
| <a id="u-ac1485992c"></a>L214 | `.du-next .pl-row-art` |  | 2 |
| <a id="u-2ec0074f45"></a>L215 | `.du-result-go` |  | 3 |
| <a id="u-03a1cb094a"></a>L216 | `.du-result-go .btn:first-child` |  | 3 |
| <a id="u-00f1d19313"></a>L217 | `.du-result-go .btn:nth-child(2):last-child` |  | 1 |
| <a id="u-8e774cbef6"></a>L218–222 | `@media (max-width: 380px)` |  | 3 条子规则 |
| <a id="u-863e751bd3"></a>L219 | `.du-foe` | `@media (max-width: 380px)` | 1 |
| <a id="u-f6bf012be9"></a>L220 | `.du-foe-copy small` | `@media (max-width: 380px)` | 1 |
| <a id="u-65cb76fc20"></a>L221 | `.du-result h1` | `@media (max-width: 380px)` | 1 |

### `public/_v024/minigames/pass/duel/css/pages.css` <a id="f-b78b3eb230"></a>

> 九宫对弈首页、擂台、榜单、规则和开打前弹层的样式。

- 类型 css · 160 行 · 8,484 字节 · blob `cbca25b4a4` · 解析：postcss · 索引单元 112
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)
- 引用：[`public/_v024/minigames/pass/duel/css/deck.css`](#f-adc9df6746)、[`public/_v024/minigames/pass/duel/css/match.css`](#f-2d5e01e200)

#### <a id="u-864717306f"></a>L1–4 · 对局首页、擂台、榜单、规则和开打前的弹层。棋盘在 match.css，牌组页在 deck.css。

文件开头，加减分用的绿、红两个文字颜色类。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0b5c2f49a1"></a>L3 | `.is-up` |  | 1 |
| <a id="u-1ce527436e"></a>L4 | `.is-down` |  | 1 |

#### <a id="u-45365d2356"></a>L6–24 · 没下完的一局、待领的奖励

「接着下」和「上赛季奖励」共用的横条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-aa95b926f0"></a>L8–19 | `.du-resume` |  | 10 |
| <a id="u-b3518004bf"></a>L20 | `.du-resume > span:not(.pl-row-art, .pl-price)` |  | 4 |
| <a id="u-68f088bde0"></a>L21 | `.du-resume b` |  | 4 |
| <a id="u-4cbef2af46"></a>L22 | `.du-resume small` |  | 2 |
| <a id="u-3723d24201"></a>L23 | `.du-resume .btn` |  | 1 |
| <a id="u-c59f7890e4"></a>L24 | `.du-resume.is-prize` |  | 1 |

#### <a id="u-145270e560"></a>L26 · 海报

海报一节的标题，具体样式在下一段。

#### <a id="u-bf3335c2ce"></a>L28–38 · 人物贴着画框，左边沿着画框的斜边收住，肩膀不会被切出一条直边。--tall 是人物比画框高多少

海报人物按画框斜边裁切，今日对局的大小、深色按钮、底条文字和擂台积分大字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-28566ef4cf"></a>L29 | `.pl-poster .pl-poster-cast` |  | 2 |
| <a id="u-04fdd21554"></a>L30 | `.pl-poster .pl-poster-cast img` |  | 2 |
| <a id="u-95049ff370"></a>L32 | `.du-today` |  | 1 |
| <a id="u-2a70998b8c"></a>L33 | `.du-today h1` |  | 1 |
| <a id="u-d498ce0973"></a>L34 | `.du-ink` |  | 6 |
| <a id="u-ab348d438e"></a>L35 | `.du-ink:hover` |  | 1 |
| <a id="u-2341857fe1"></a>L36 | `.pl-poster-foot .du-names` |  | 1 |
| <a id="u-0265c6b2bd"></a>L37 | `.du-points` |  | 3 |
| <a id="u-448dda80d5"></a>L38 | `.du-points small` |  | 2 |

#### <a id="u-e82113f4b9"></a>L40–66 · 守擂人

四章守擂人的两列排布，三位一行的立绘卡和已胜、奖励、未解锁的状态。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bb658c7b5e"></a>L42 | `.du-chapters` |  | 3 |
| <a id="u-edf763cd8f"></a>L43 | `.du-chapters .pl-panel-head` |  | 1 |
| <a id="u-ea70e861c4"></a>L44 | `.du-tally` |  | 3 |
| <a id="u-e1e400b78d"></a>L45 | `.du-keepers` |  | 3 |
| <a id="u-da5270e11f"></a>L46–58 | `.du-keeper` |  | 11 |
| <a id="u-f6cb9b5e1c"></a>L59 | `.du-keeper-art` |  | 5 |
| <a id="u-33c4475de6"></a>L60 | `.du-keeper-art img` |  | 7 |
| <a id="u-abc0e585ba"></a>L61 | `.du-keeper:not(:disabled):hover img` |  | 1 |
| <a id="u-0e48b44f68"></a>L62 | `.du-keeper b` |  | 5 |
| <a id="u-11e230914d"></a>L63 | `.du-state` |  | 5 |
| <a id="u-b8aa48f0b8"></a>L64 | `.du-state .pl-price` |  | 1 |
| <a id="u-561e76f443"></a>L65 | `.du-state .pl-icon` |  | 2 |
| <a id="u-8f9837fa76"></a>L66 | `.du-state.is-done` |  | 2 |

#### <a id="u-017413a444"></a>L67–77 · 现在该打的这一位：玩法底色加斜纹

下一位可挑战的守擂人用玩法底色加斜纹突出，未解锁的变灰变淡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-09bfc43b0c"></a>L68 | `.du-keeper.is-next` |  | 1 |
| <a id="u-1b86f6a4ff"></a>L69–74 | `.du-keeper.is-next .du-keeper-art` |  | 1 |
| <a id="u-9f0b2388bf"></a>L75 | `.du-keeper.is-locked .du-keeper-art` |  | 1 |
| <a id="u-f3a57af09f"></a>L76 | `.du-keeper.is-locked img` |  | 2 |
| <a id="u-e1a5194e8d"></a>L77 | `.du-keeper.is-locked b` |  | 1 |

#### <a id="u-53b1e9ae7e"></a>L79–99 · 开打前的弹层

对手小海报、规约列表、地形小棋盘、牌组选择和奖励一栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fdb38d0821"></a>L81 | `.du-clause` |  | 1 |
| <a id="u-18957b2f7a"></a>L82 | `.du-meet` |  | 1 |
| <a id="u-80744daaff"></a>L83 | `.du-meet .pl-poster-copy` |  | 2 |
| <a id="u-40376902f2"></a>L84 | `.du-meet p` |  | 4 |
| <a id="u-04afc2a8fb"></a>L85 | `.du-meet .pl-poster-cast` |  | 3 |
| <a id="u-e8f9245f8c"></a>L86 | `.du-rule-list` |  | 1 |
| <a id="u-7642f53232"></a>L87 | `.du-rule` |  | 4 |
| <a id="u-5c260d4b09"></a>L88 | `.du-rule + .du-rule` |  | 1 |
| <a id="u-cd0bcaf58f"></a>L89 | `.du-rule .pl-tag` |  | 2 |
| <a id="u-d096000eae"></a>L90 | `.du-rule p` |  | 5 |
| <a id="u-e70b599650"></a>L91 | `.du-ground` |  | 4 |
| <a id="u-d2a262fcbc"></a>L92 | `.du-ground i` |  | 6 |
| <a id="u-24f03b522b"></a>L93 | `.du-ground i:not(:empty)` |  | 2 |
| <a id="u-bc63fe50a3"></a>L94 | `.du-ground .pl-icon` |  | 3 |
| <a id="u-b7f80d1c39"></a>L95 | `.du-jobs` |  | 6 |
| <a id="u-f35c2cd6d1"></a>L96 | `.du-jobs span` |  | 3 |
| <a id="u-7a221e9e74"></a>L97 | `[data-decks] .du-pills` |  | 1 |
| <a id="u-25888ee32c"></a>L98 | `.du-stake` |  | 5 |
| <a id="u-54d28e8e5a"></a>L99 | `.du-stake small` |  | 2 |

#### <a id="u-81c3bee2c4"></a>L101–112 · 擂台

三位对手的卡片、换一批的标题行、胜负加减分和守阵空状态。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d8e0eb8669"></a>L103 | `.du-rival-head` |  | 4 |
| <a id="u-69854e1c02"></a>L104 | `.du-rival-head h2` |  | 1 |
| <a id="u-08f4260b0b"></a>L105 | `.du-rivals` |  | 3 |
| <a id="u-3d692b8bba"></a>L106 | `.du-rival` |  | 2 |
| <a id="u-04304cd366"></a>L107 | `.du-rival-who` |  | 4 |
| <a id="u-c0c281d859"></a>L108 | `.du-rival-who .pl-tag` |  | 1 |
| <a id="u-6475d15396"></a>L109 | `.du-rival-go` |  | 6 |
| <a id="u-9c74ab3913"></a>L110 | `.du-rival-go .btn` |  | 1 |
| <a id="u-e7b376e0d6"></a>L111 | `.du-empty-guard` |  | 4 |
| <a id="u-b96e82b210"></a>L112 | `[data-page="arena"] > .pl-panel .du-five` |  | 1 |

#### <a id="u-559140caac"></a>L114–124 · 榜单

榜单页撑满高度，名次和积分的数字，自己那一行贴在底部。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-53d2f7149b"></a>L116 | `.pl-stage[data-page="rank"]` |  | 3 |
| <a id="u-610d476bf1"></a>L117 | `.pl-stage > .du-rank, .pl-stage > .du-mine-box` |  | 2 |
| <a id="u-89adf309ea"></a>L118 | `.pl-stage > .du-rank` |  | 1 |
| <a id="u-b7bf25cc18"></a>L119 | `.du-score-no` |  | 3 |
| <a id="u-4b6779d717"></a>L120 | `.pl-row-no.is-top` |  | 2 |
| <a id="u-1cb5ed3e9d"></a>L121 | `.pl-stage > .du-mine-box` |  | 4 |
| <a id="u-81614aaf57"></a>L122 | `.du-mine` |  | 8 |
| <a id="u-5a7ebaf59c"></a>L123 | `.du-mine .pl-row-no, .du-mine small` |  | 2 |
| <a id="u-c554584efd"></a>L124 | `.du-ranks > .pl-skel + .pl-skel` |  | 1 |

#### <a id="u-e1af56eab9"></a>L126–160 · 规则

规则弹层里小棋盘加文字的两列布局、只在有鼠标的设备上显示的键盘说明，以及各页在平板和手机上的调整。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-08fafd7bcc"></a>L128 | `.du-lesson` |  | 5 |
| <a id="u-ebcdee660b"></a>L129 | `.du-lesson + .du-lesson` |  | 1 |
| <a id="u-9117fe382c"></a>L130 | `.du-lesson.is-plain` |  | 1 |
| <a id="u-cc21414298"></a>L131 | `.du-lesson h3` |  | 2 |
| <a id="u-f5615f2ccf"></a>L132 | `.du-lesson p` |  | 4 |
| <a id="u-fb79463b67"></a>L133 | `.du-keys kbd` |  | 10 |
| <a id="u-5645fabff0"></a>L134 | `.du-keys` |  | 1 |
| <a id="u-3e37f844c9"></a>L135–137 | `@media (hover: hover) and (pointer: fine)` |  | 1 条子规则 |
| <a id="u-2a47b4995b"></a>L136 | `.du-keys` | `@media (hover: hover) and (pointer: fine)` | 1 |
| <a id="u-27eb212024"></a>L138 | `.du-demo` |  | 3 |
| <a id="u-72e5c74df1"></a>L139 | `.du-tile-demo` |  | 4 |
| <a id="u-3cba95230d"></a>L140 | `.du-tile-demo .du-piece` |  | 2 |
| <a id="u-9190747563"></a>L141 | `.du-demo:not(.is-tinted) .du-edge` |  | 1 |
| <a id="u-975f7277a0"></a>L143–145 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-63f26ba17d"></a>L144 | `.du-rivals` | `@media (max-width: 1000px)` | 2 |
| <a id="u-989e825a46"></a>L146–160 | `@media (max-width: 760px)` |  | 13 条子规则 |
| <a id="u-d0a71b3726"></a>L147 | `.du-today` | `@media (max-width: 760px)` | 1 |
| <a id="u-c87ae0097a"></a>L148 | `.du-today p` | `@media (max-width: 760px)` | 1 |
| <a id="u-c5c4ae8edc"></a>L149 | `.du-today h1` | `@media (max-width: 760px)` | 2 |
| <a id="u-d22b8fb815"></a>L150 | `.du-today h1[data-long="5"]` | `@media (max-width: 760px)` | 1 |
| <a id="u-a664529906"></a>L151 | `.du-today h1[data-long="7"]` | `@media (max-width: 760px)` | 1 |
| <a id="u-2a30f03f3d"></a>L152 | `.du-today .pl-poster-cast` | `@media (max-width: 760px)` | 1 |
| <a id="u-15a59a3b9e"></a>L153 | `.du-ink` | `@media (max-width: 760px)` | 2 |
| <a id="u-ebbc4a1044"></a>L154 | `.du-points` | `@media (max-width: 760px)` | 1 |
| <a id="u-ca19d62c14"></a>L155 | `.du-chapters` | `@media (max-width: 760px)` | 2 |
| <a id="u-9a0c93f5dc"></a>L156 | `.du-keepers` | `@media (max-width: 760px)` | 1 |
| <a id="u-f2794b0f36"></a>L157 | `.du-mine` | `@media (max-width: 760px)` | 1 |
| <a id="u-f3ee00269b"></a>L158 | `.du-lesson` | `@media (max-width: 760px)` | 2 |
| <a id="u-6a6d547cf2"></a>L159 | `.du-lesson p` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/duel/css/piece.css` <a id="f-f89de94bc9"></a>

> 一张牌的样式，手牌、棋子、牌组和小牌共用；还有双方颜色和切换小按钮。

- 类型 css · 126 行 · 4,644 字节 · blob `865b95d085` · 解析：postcss · 索引单元 43
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)

#### <a id="u-abff98f9ea"></a>L1–27 · 一张牌：半身像铺满，四边点数和职业。大小跟着外面的格子，字号按 --u（宽度的百分之一）算。

双方颜色，以及一张牌的外框和半身像。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-003dfd0e70"></a>L3–11 | `[data-mode="duel"]` |  | 6 |
| <a id="u-8f79c45902"></a>L13–25 | `.du-piece` |  | 11 |
| <a id="u-9d3311fa38"></a>L26 | `.du-art` |  | 5 |
| <a id="u-c1d569eb23"></a>L27 | `.du-art img` |  | 8 |

#### <a id="u-d55282ec1c"></a>L29–42 · 我方：圆角、实色框。对方：切角、斜纹框

我方圆角实色框，对方切角斜纹框，不只靠颜色区分。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1864c1071a"></a>L30 | `.du-piece.is-me` |  | 1 |
| <a id="u-60936010a5"></a>L31 | `.du-piece.is-me .du-art` |  | 2 |
| <a id="u-c3b68db5d4"></a>L32–36 | `.du-piece.is-foe` |  | 3 |
| <a id="u-ee75431e82"></a>L37–42 | `.du-piece.is-foe .du-art` |  | 4 |

#### <a id="u-a275943dc0"></a>L44–77 · 四边的点数：贴着边的小深块

四边点数的小深块和加减变色，左下角的职业图标。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d4d359b0be"></a>L45–56 | `.du-edge` |  | 10 |
| <a id="u-1d8741b67e"></a>L57 | `.du-edge[data-at="0"]` |  | 3 |
| <a id="u-19d3248cab"></a>L58 | `.du-edge[data-at="1"]` |  | 3 |
| <a id="u-dd1ae67ace"></a>L59 | `.du-edge[data-at="2"]` |  | 3 |
| <a id="u-82a1e56370"></a>L60 | `.du-edge[data-at="3"]` |  | 3 |
| <a id="u-1437aadfeb"></a>L61 | `.du-edge.is-up` |  | 1 |
| <a id="u-21977454c3"></a>L62 | `.du-edge.is-down` |  | 1 |
| <a id="u-d1a5e06667"></a>L64–75 | `.du-job` |  | 10 |
| <a id="u-75048b44cf"></a>L76 | `.du-job .pl-icon` |  | 3 |
| <a id="u-0824f524b9"></a>L77 | `.is-foe .du-job` |  | 1 |

#### <a id="u-ff70d6319e"></a>L78–84 · 小牌上把脸放大些，才认得出是谁

牌窄时放大半身像，更窄时藏起职业。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fdaff0deb5"></a>L79–81 | `@container (max-width: 92px)` |  | 1 条子规则 |
| <a id="u-c8ec5ed94d"></a>L80 | `.du-art img` | `@container (max-width: 92px)` | 2 |
| <a id="u-6dca9063ea"></a>L82–84 | `@container (max-width: 60px)` |  | 1 条子规则 |
| <a id="u-48156af0b1"></a>L83 | `.du-job` | `@container (max-width: 60px)` | 1 |

#### <a id="u-bae25ce12f"></a>L86–100 · 盖着的牌

牌背：深色斜纹加九宫格图案，对方的牌背同样切角。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-236cd38597"></a>L87 | `.du-back` |  | 3 |
| <a id="u-ad2d61081e"></a>L88–98 | `.du-back::after` |  | 9 |
| <a id="u-0f474c6f1e"></a>L99 | `.is-foe .du-back` |  | 1 |
| <a id="u-70f071e0d8"></a>L100 | `.du-piece.is-back:not(.is-foe) .du-back` |  | 1 |

#### <a id="u-c79e811510"></a>L102–104 · 一排五张小牌

五张并排的小牌，带不了的变淡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-07b594a752"></a>L103 | `.du-five` |  | 3 |
| <a id="u-c347f3d5f9"></a>L104 | `.du-mini.is-missing` |  | 1 |

#### <a id="u-cc04bde7b7"></a>L106–108 · 真人头像不用放大对脸；没传图的放一个字

真人头像不放大，没传图的显示一个字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-af3dfde51e"></a>L107 | `.pl-row-art.is-photo img` |  | 2 |
| <a id="u-f81dd4e217"></a>L108 | `.pl-row-art.is-glyph` |  | 5 |

#### <a id="u-ad01cb2b1b"></a>L110–126 · 切换用的小按钮：选中是深底

牌组切换、筛选共用的小按钮，选中变深底，另有文字链接样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-640fcf8cae"></a>L111 | `.du-pills` |  | 3 |
| <a id="u-1524e3b2ab"></a>L112–123 | `.du-pill` |  | 10 |
| <a id="u-8629c762fb"></a>L124 | `.du-pill:hover` |  | 1 |
| <a id="u-30811ed50e"></a>L125 | `.du-pill.is-on` |  | 4 |
| <a id="u-dc2145c178"></a>L126 | `.du-pill.is-link` |  | 6 |

### `public/_v024/minigames/pass/expedition/css/battle-fx.css` <a id="f-303b6b645f"></a>

> 战斗里会动的东西：瞄准、伤害预告、指向线、跳数字、爆点、横幅、碎片和引导。

- 类型 css · 82 行 · 5,271 字节 · blob `c19f0d5c1c` · 解析：postcss · 索引单元 68
- 被引用：[`public/_v024/minigames/pass/expedition/css/battle.css`](#f-afced17b5e)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)

#### <a id="u-0dc739d59b"></a>L1–13 · 战斗里会动的东西：指向、受击、跳数字、横幅、碎片、引导。都只动位移、缩放、透明度。

特效层的底子：铺满屏幕不挡点击的 `.ex-layer`、我方受伤时闪一下的红边 `.ex-edge`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f3d167dbf0"></a>L3 | `.ex-layer` |  | 5 |
| <a id="u-c3ef6acdb6"></a>L4 | `.ex-edge` |  | 6 |
| <a id="u-d4ff5f2337"></a>L6 | `.ex-body > .ex-flash` |  | 1 |
| <a id="u-c09ca0a07e"></a>L7 | `.ex-body` |  | 2 |
| <a id="u-a2a3fd7ed1"></a>L8 | `.ex-body.is-ready` |  | 1 |
| <a id="u-2854371d12"></a>L9 | `.ex-body.is-gone > canvas:not(.ex-shard)` |  | 1 |
| <a id="u-ea4deba2a0"></a>L10 | `.ex-shard` |  | 2 |
| <a id="u-869c0fbbbd"></a>L11 | `.ex-foe.is-dead` |  | 1 |
| <a id="u-b6c10fbec9"></a>L12 | `.ex-foe.is-dead .ex-under, .ex-foe.is-dead .ex-intent` |  | 1 |
| <a id="u-71fc1ba0d8"></a>L13 | `.ex-foe.is-dead .ex-figure::before` |  | 2 |

#### <a id="u-1c44f21597"></a>L15–19 · 选中要打人的牌：能打的敌人脚下亮起一块，瞄准的那位再放大一点

选中需要目标的牌时，能打的敌人脚下亮起，瞄准的那位放大。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1426f816e2"></a>L16 | `.is-aiming .ex-foe .ex-figure::before` |  | 2 |
| <a id="u-c0706d8a5b"></a>L17 | `.ex-foe.is-hot .ex-figure` |  | 2 |
| <a id="u-9fce76d582"></a>L18 | `.ex-foe.is-hot .ex-figure::before` |  | 2 |
| <a id="u-929721b8b4"></a>L19 | `.ex-foe.is-hot .ex-under strong` |  | 1 |

#### <a id="u-102ef5a77f"></a>L21–29 · 预计打掉的一段先变白，右边写数字

选中牌时预告伤害：血条上要掉的一段变浅，旁边写数字或“击倒”。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-baf9907748"></a>L22 | `.ex-guess` |  | 9 |
| <a id="u-9491dda72d"></a>L23 | `.ex-guess:empty` |  | 1 |
| <a id="u-918a8c0c47"></a>L24 | `.is-kill .ex-guess` |  | 2 |
| <a id="u-072c7dc8d9"></a>L25 | `.has-guess .ex-hp-now` |  | 1 |
| <a id="u-5a4693d3b1"></a>L26 | `.has-guess .ex-hp-lose` |  | 2 |
| <a id="u-8b4047da41"></a>L28 | `.ex-aim` |  | 7 |
| <a id="u-206d548fc5"></a>L29 | `.ex-aim.is-on` |  | 1 |

#### <a id="u-bd1d83b00c"></a>L30–55 · 白边垫在底下，压在暗红的残影上也看得清

指向线的样式：白边、红线和箭头三层。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7a04e4e525"></a>L31 | `.ex-aim path:not(:last-child)` |  | 3 |
| <a id="u-a418b5b5d1"></a>L32 | `.ex-aim path:nth-child(2)` |  | 2 |
| <a id="u-0ed5349c1d"></a>L33 | `.ex-aim path:last-child` |  | 3 |
| <a id="u-2d39e26e58"></a>L34 | `.is-dragging` |  | 1 |
| <a id="u-6182f6db4f"></a>L36 | `.ex-pop` |  | 6 |
| <a id="u-6111efe968"></a>L37 | `.ex-pop b` |  | 2 |
| <a id="u-4208e4fc5f"></a>L38 | `.ex-pop .pl-icon` |  | 4 |
| <a id="u-2f5e438b50"></a>L39 | `.ex-pop.is-hit` |  | 1 |
| <a id="u-f52a432ed8"></a>L40 | `.ex-pop.is-block` |  | 1 |
| <a id="u-9163627ec0"></a>L41 | `.ex-pop.is-heal` |  | 1 |
| <a id="u-590d0710dc"></a>L42 | `.ex-pop.is-burn` |  | 1 |
| <a id="u-ee143d0b81"></a>L43 | `.ex-pop:is(.is-gain, .is-curse, .is-word) b` |  | 4 |
| <a id="u-93c01bfda2"></a>L44 | `.ex-pop.is-gain` |  | 1 |
| <a id="u-062a6b8f40"></a>L45 | `.ex-pop.is-curse` |  | 1 |
| <a id="u-0f9dfa3b12"></a>L46 | `.ex-badge` |  | 2 |
| <a id="u-f3659322e9"></a>L48 | `.ex-burst` |  | 2 |
| <a id="u-3cc42496d2"></a>L49 | `.ex-burst.is-block` |  | 1 |
| <a id="u-dcbdd560b4"></a>L50 | `.ex-burst.is-burn` |  | 1 |
| <a id="u-c0e7d31a62"></a>L51 | `.ex-burst i` |  | 1 |
| <a id="u-d75646fd66"></a>L52 | `.ex-burst i:first-child` |  | 3 |
| <a id="u-fadc7f6445"></a>L53 | `.ex-burst i:last-child` |  | 3 |
| <a id="u-99c4828e9c"></a>L55 | `.ex-card.is-flying` |  | 5 |

#### <a id="u-30d08e3e74"></a>L57–66 · 横幅

斜切色带的横幅，首领登场、换阶段、专属牌共用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b97e137451"></a>L59 | `.ex-banner` |  | 6 |
| <a id="u-628c4a937f"></a>L60 | `.ex-banner > i` |  | 4 |
| <a id="u-6b4b789515"></a>L61 | `.ex-banner img` |  | 6 |
| <a id="u-01dc927ded"></a>L62 | `.ex-banner span` |  | 9 |
| <a id="u-8370bb6f56"></a>L63 | `.ex-banner b` |  | 2 |
| <a id="u-c73a905c75"></a>L64 | `.ex-banner em` |  | 2 |
| <a id="u-8add4a00fe"></a>L65 | `.ex-banner.is-signature` |  | 2 |
| <a id="u-9e49d8a577"></a>L66 | `.ex-banner.is-phase b` |  | 1 |

#### <a id="u-b567144dd1"></a>L68–82 · 第一场的引导

第一场战斗的引导：挖出一块亮区的遮罩和说明框。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b3a4698cc9"></a>L70 | `.ex-coach` |  | 3 |
| <a id="u-d1fc9b226a"></a>L71 | `.ex-coach > i` |  | 4 |
| <a id="u-e8e28cc996"></a>L72 | `.ex-coach > p` |  | 11 |
| <a id="u-aa9e01e8de"></a>L73 | `.ex-coach b` |  | 3 |
| <a id="u-37082f15b2"></a>L75–82 | `@media (max-width: 760px)` |  | 6 条子规则 |
| <a id="u-945712ed41"></a>L76 | `.ex-banner` | `@media (max-width: 760px)` | 1 |
| <a id="u-d7b046309c"></a>L77 | `.ex-banner b` | `@media (max-width: 760px)` | 1 |
| <a id="u-5e63052f44"></a>L78 | `.ex-banner.is-signature` | `@media (max-width: 760px)` | 1 |
| <a id="u-d04b01e704"></a>L79 | `.ex-banner.is-phase b` | `@media (max-width: 760px)` | 1 |
| <a id="u-71a5cb9203"></a>L80 | `.ex-banner img` | `@media (max-width: 760px)` | 1 |
| <a id="u-5045202192"></a>L81 | `.ex-pop b` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/expedition/css/battle.css` <a id="f-afced17b5e"></a>

> 战斗画面的布局：背景、敌人、血条和状态、我方、手牌，以及矮屏的调整。

- 类型 css · 157 行 · 11,977 字节 · blob `4eeb5ca534` · 解析：postcss · 索引单元 139
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)
- 引用：[`public/_v024/minigames/pass/expedition/css/battle-fx.css`](#f-303b6b645f)

#### <a id="u-1d73b08e18"></a>L1–3 · 战斗画面的布局：敌人占上面，我方一条、费用和牌堆一条，手牌在最底下。动画和特效在 battle-fx.css。

战斗画面从上到下的弹性布局，手牌高度由 `--hand` 决定。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5a0a10ab46"></a>L3 | `.ex-battle` |  | 9 |

#### <a id="u-aebea180b1"></a>L5–9 · 背景：冷灰底上一块斜切的暗红，和海报同一套

战斗背景：浅底上一块斜切亮面和斜纹，第一层偏暗红。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1b40237e2a"></a>L6 | `.ex-ground` |  | 3 |
| <a id="u-f44e775c46"></a>L7 | `.ex-ground::before` |  | 5 |
| <a id="u-d288596530"></a>L8 | `.ex-ground::after` |  | 6 |
| <a id="u-14b0f23de7"></a>L9 | `.ex-ground i` |  | 4 |

#### <a id="u-1e35faf299"></a>L10–14 · 敌人是红色的残影，深色里第一层的底要偏冷偏灰，轮廓才分得开

第一层深色主题的底色：偏冷的灰，和红色敌人分开。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6398ff39b4"></a>L11 | `[data-theme="dark"] .ex-ground` |  | 1 |
| <a id="u-c0a0352075"></a>L12 | `[data-theme="dark"] .ex-ground::before` |  | 1 |
| <a id="u-df020d9d1a"></a>L13 | `[data-theme="dark"] .ex-ground::after` |  | 1 |
| <a id="u-9d56a2da8b"></a>L14 | `[data-theme="dark"] .ex-ground i` |  | 1 |

#### <a id="u-0d8a90e85f"></a>L15–26 · 第二层偏海蓝，第三层偏灰紫

第二、三层战斗背景的换色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e61eec1ecf"></a>L16 | `[data-act="2"] .ex-ground` |  | 1 |
| <a id="u-e66e03203d"></a>L17 | `[data-act="2"] .ex-ground::before` |  | 1 |
| <a id="u-259fade8e2"></a>L18 | `[data-act="2"] .ex-ground i` |  | 1 |
| <a id="u-60077b205c"></a>L19 | `[data-act="3"] .ex-ground` |  | 1 |
| <a id="u-56e567c78d"></a>L20 | `[data-act="3"] .ex-ground i` |  | 1 |
| <a id="u-d59ddfeda8"></a>L21 | `[data-theme="dark"] [data-act="2"] .ex-ground` |  | 1 |
| <a id="u-70e39a1e6e"></a>L22 | `[data-theme="dark"] [data-act="2"] .ex-ground::before` |  | 1 |
| <a id="u-e2b2107f02"></a>L23 | `[data-theme="dark"] [data-act="2"] .ex-ground i` |  | 1 |
| <a id="u-f4147567ed"></a>L24 | `[data-theme="dark"] [data-act="3"] .ex-ground` |  | 1 |
| <a id="u-cdad6d20fe"></a>L25 | `[data-theme="dark"] [data-act="3"] .ex-ground::before` |  | 1 |
| <a id="u-ea627f306b"></a>L26 | `[data-theme="dark"] [data-act="3"] .ex-ground i` |  | 1 |

#### <a id="u-04f8880e6b"></a>L28–51 · 敌人

敌人一排的布局、头顶的意图牌和残影立绘。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4c1d1fce1f"></a>L30 | `.ex-foes` |  | 7 |
| <a id="u-d8a0b35869"></a>L31 | `.ex-foe` |  | 7 |
| <a id="u-93a655f783"></a>L32 | `.ex-foe.is-boss` |  | 1 |
| <a id="u-12cf222cc3"></a>L33 | `.ex-intent` |  | 8 |
| <a id="u-215346fa35"></a>L34 | `.ex-intent span` |  | 9 |
| <a id="u-96538140f1"></a>L35 | `.ex-intent b` |  | 1 |
| <a id="u-538e8b67f3"></a>L36 | `.ex-intent .pl-icon` |  | 3 |
| <a id="u-8f84868d2a"></a>L37 | `.ex-intent .is-attack` |  | 3 |
| <a id="u-43f825f809"></a>L38 | `.ex-intent .is-attack b` |  | 1 |
| <a id="u-c9e39572a4"></a>L39 | `.ex-intent .is-attack small` |  | 1 |
| <a id="u-24309daf7d"></a>L40 | `.ex-intent .is-attack .pl-icon` |  | 2 |
| <a id="u-98e95e9779"></a>L41 | `.ex-intent :is(.is-block, .is-heal) .pl-icon` |  | 1 |
| <a id="u-6dc5c0d04a"></a>L42 | `.ex-intent .is-buff .pl-icon` |  | 1 |
| <a id="u-9f0b724d59"></a>L43 | `.ex-intent :is(.is-debuff, .is-noise) .pl-icon` |  | 1 |
| <a id="u-197c951841"></a>L44 | `.ex-intent:empty` |  | 1 |
| <a id="u-d12919b61b"></a>L46 | `.ex-figure` |  | 4 |
| <a id="u-3f50ca8d08"></a>L47 | `.ex-body` |  | 9 |
| <a id="u-3a6ee57e54"></a>L48 | `.ex-body > canvas:not(.ex-shard)` |  | 4 |
| <a id="u-1c6d491906"></a>L49 | `.ex-figure` |  | 3 |
| <a id="u-68770d4f05"></a>L50 | `.ex-body` |  | 4 |
| <a id="u-8e2fc1ebfd"></a>L51 | `.ex-figure::before` |  | 7 |

#### <a id="u-5f7a42ae2c"></a>L52–59 · 人多时每位矮一些，意图跟着落到头顶

按敌人数量调立绘高度，以及脚下的名字和血条区。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a9ef16caa6"></a>L53 | `[data-count="1"] .ex-figure` |  | 1 |
| <a id="u-e28248769e"></a>L54 | `[data-count="2"] .ex-figure` |  | 1 |
| <a id="u-dd81a18f3d"></a>L55 | `[data-count="3"] .ex-figure` |  | 1 |
| <a id="u-fb95e8945a"></a>L57 | `.ex-under` |  | 8 |
| <a id="u-0e4bb7b086"></a>L58 | `.ex-under strong` |  | 9 |
| <a id="u-ffb3a43da0"></a>L59 | `.ex-foe .ex-vital` |  | 2 |

#### <a id="u-a5c0889d12"></a>L61–75 · 生命条

血条、护盾和状态小牌；有护盾时血条变蓝。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-66b2b1dc6a"></a>L63 | `.ex-vital` |  | 3 |
| <a id="u-360d096898"></a>L64 | `.ex-hp` |  | 8 |
| <a id="u-18e46a2171"></a>L65 | `.ex-hp i` |  | 4 |
| <a id="u-db99cd9d8d"></a>L66 | `.ex-hp-now` |  | 2 |
| <a id="u-06a40fa2aa"></a>L67 | `.ex-hp-lose` |  | 2 |
| <a id="u-6a02453764"></a>L68 | `.ex-hp b` |  | 7 |
| <a id="u-058d7a1606"></a>L69 | `.is-guarded .ex-hp-now` |  | 1 |
| <a id="u-f0c49e72d4"></a>L70 | `.ex-shield` |  | 9 |
| <a id="u-8acc1b1fbf"></a>L71 | `.ex-shield .pl-icon` |  | 6 |
| <a id="u-fabb1572c8"></a>L72 | `.ex-shield b` |  | 3 |
| <a id="u-12c20da848"></a>L74 | `.ex-statuses` |  | 5 |
| <a id="u-502eb600ec"></a>L75 | `.ex-status` |  | 10 |

#### <a id="u-2ef1fbfaf5"></a>L76–84 · 看着小，按得到：把可点的范围往外撑

用伪元素撑大状态小牌的点击范围，以及各种状态的图标颜色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cd7aaebd5e"></a>L77 | `.ex-status::after` |  | 3 |
| <a id="u-675f4f5da0"></a>L78 | `.ex-status .pl-icon` |  | 3 |
| <a id="u-2efbfec1c0"></a>L79 | `.ex-status b` |  | 1 |
| <a id="u-8b6b02d95a"></a>L80 | `.ex-status:is(.is-strength, .is-aura, .is-passive) .pl-icon` |  | 1 |
| <a id="u-9c88e9335a"></a>L81 | `.ex-status:is(.is-regen) .pl-icon` |  | 1 |
| <a id="u-036d817bea"></a>L82 | `.ex-status.is-thorns .pl-icon` |  | 1 |
| <a id="u-457117667a"></a>L83 | `.ex-status.is-burn .pl-icon` |  | 1 |
| <a id="u-0fc8455423"></a>L84 | `.ex-status:is(.is-vulnerable, .is-weak, .is-bind) .pl-icon` |  | 1 |

#### <a id="u-b4c4d5ad61"></a>L86–115 · 我方

我方一条：队伍头像、血条和状态，下面是费用、牌堆和结束回合；选弃牌时这个按钮反色显示提示。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a9c372846b"></a>L88 | `.ex-me` |  | 9 |
| <a id="u-6599b5ef98"></a>L89 | `.ex-heads` |  | 2 |
| <a id="u-b236259a57"></a>L90 | `.ex-heads i` |  | 6 |
| <a id="u-cc4f94cda1"></a>L91 | `.ex-heads i:first-child` |  | 1 |
| <a id="u-7269d2824f"></a>L92 | `.ex-heads img` |  | 7 |
| <a id="u-17a3494c09"></a>L93 | `.ex-mine` |  | 4 |
| <a id="u-855d91c75e"></a>L94 | `.ex-mine .ex-hp` |  | 2 |
| <a id="u-954ccdbc3f"></a>L95 | `.ex-mine .ex-hp i` |  | 1 |
| <a id="u-eef5a2e832"></a>L96 | `.ex-mine .ex-hp-now` |  | 1 |
| <a id="u-ab58fa4b8a"></a>L97 | `.ex-mine .ex-hp b` |  | 2 |
| <a id="u-3e28d3a06d"></a>L98 | `.ex-mine.is-guarded .ex-hp-now` |  | 1 |
| <a id="u-7ba8d162b4"></a>L99 | `.ex-mine .ex-shield` |  | 2 |
| <a id="u-83225e3233"></a>L100 | `.ex-mine .ex-shield .pl-icon` |  | 2 |
| <a id="u-7e6d5f55d2"></a>L101 | `.ex-mine .ex-shield b` |  | 1 |
| <a id="u-0c3b484d79"></a>L102 | `.ex-mine .ex-statuses` |  | 1 |
| <a id="u-17f30e0a84"></a>L104 | `.ex-desk` |  | 10 |
| <a id="u-baf8bb2c57"></a>L105 | `.ex-energy` |  | 9 |
| <a id="u-5ba1f30120"></a>L106 | `.ex-energy.is-empty` |  | 2 |
| <a id="u-287cb054f4"></a>L107 | `.ex-pile` |  | 11 |
| <a id="u-92879ba1e8"></a>L108 | `.ex-pile b` |  | 2 |
| <a id="u-74f6bdef69"></a>L109 | `.ex-pile.is-stopped` |  | 2 |
| <a id="u-f4fc85fd77"></a>L110 | `.ex-end` |  | 8 |
| <a id="u-ee36eae178"></a>L111 | `.ex-end small` |  | 3 |
| <a id="u-b7f5161101"></a>L112 | `.ex-end small:empty` |  | 1 |
| <a id="u-0781fd1cd4"></a>L113 | `.is-foe-turn .ex-end` |  | 2 |
| <a id="u-c1d165da39"></a>L114 | `.ex-end.is-asking` |  | 3 |
| <a id="u-49fea2c60b"></a>L115 | `.ex-end.is-asking small` |  | 1 |

#### <a id="u-50a627367f"></a>L117–120 · 手牌

手牌扇形区的定位和单张牌的尺寸。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-17716dc8aa"></a>L119 | `.ex-hand` |  | 7 |
| <a id="u-1712a817b0"></a>L120 | `.ex-hand > .ex-card` |  | 8 |

#### <a id="u-7e6a54aec6"></a>L121–122 · 叠着时只露出左边一条，只放图标和数字

手牌挤在一起时只写要点，除代价外省掉名称。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c1b58f0dd7"></a>L122 | `.ex-hand .ex-card-brief :not(.is-cost) > em` |  | 1 |

#### <a id="u-fe72805454"></a>L123–150 · 牌叠着时右边会被下一张盖住，数字放在「全体」前面

手牌里要点的顺序：数字在前、对象在后；另有打不出、选牌中等状态的样子。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d4c956bfdf"></a>L124 | `.ex-hand .ex-card-brief i:not(:first-child):not(:has(+ b:empty))` |  | 1 |
| <a id="u-10705af2e8"></a>L125 | `.ex-hand.is-tight .ex-card-text` |  | 1 |
| <a id="u-ef24d32452"></a>L126 | `.ex-hand.is-tight .ex-card-brief` |  | 1 |
| <a id="u-d7cc682afe"></a>L127 | `.ex-hand > .is-lifted` |  | 1 |
| <a id="u-8f44b09c22"></a>L128 | `.ex-hand > .is-off .ex-card-art img` |  | 1 |
| <a id="u-491b7a9fc0"></a>L129 | `.ex-hand > .is-off` |  | 1 |
| <a id="u-f32e58c99a"></a>L130 | `.ex-hand > .is-off .ex-card-cost` |  | 1 |
| <a id="u-25b68469b5"></a>L131 | `.is-foe-turn .ex-hand` |  | 1 |
| <a id="u-074b229cae"></a>L132 | `.is-picking > .is-held` |  | 1 |
| <a id="u-60eac803a7"></a>L133 | `.is-picking > .is-chosen` |  | 1 |
| <a id="u-54dc950f42"></a>L135 | `.ex-focus` |  | 8 |
| <a id="u-6bc4ef9d36"></a>L136 | `.ex-focus:empty` |  | 1 |
| <a id="u-e24e99df17"></a>L137 | `.ex-focus .ex-card` |  | 2 |
| <a id="u-d1ee3083b4"></a>L138 | `.ex-focus .is-off` |  | 1 |
| <a id="u-f5583ee206"></a>L140–150 | `@media (max-width: 760px)` |  | 9 条子规则 |
| <a id="u-7ae325c40e"></a>L141 | `.ex-battle` | `@media (max-width: 760px)` | 1 |
| <a id="u-fc0708cc5a"></a>L142 | `.ex-foes` | `@media (max-width: 760px)` | 2 |
| <a id="u-9a045a3b5c"></a>L143 | `.ex-foe` | `@media (max-width: 760px)` | 1 |
| <a id="u-18c263ec44"></a>L144 | `.ex-foe .ex-vital` | `@media (max-width: 760px)` | 1 |
| <a id="u-7c1a2d9722"></a>L145 | `[data-count="3"] .ex-intent .is-attack` | `@media (max-width: 760px)` | 2 |
| <a id="u-c110984d54"></a>L146 | `[data-count="3"] .ex-intent .is-attack b` | `@media (max-width: 760px)` | 1 |
| <a id="u-2b8a7aeba4"></a>L147 | `.ex-desk` | `@media (max-width: 760px)` | 1 |
| <a id="u-5022352503"></a>L148 | `.ex-hand > .ex-card` | `@media (max-width: 760px)` | 1 |
| <a id="u-07b1c74f97"></a>L149 | `.ex-focus` | `@media (max-width: 760px)` | 2 |

#### <a id="u-388d170382"></a>L151–157 · 矮屏：把地方让给敌人和手牌

又窄又矮的屏幕上缩小手牌和放大的牌，把高度让给敌人。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-98fb00f94f"></a>L152–157 | `@media (max-width: 760px) and (max-height: 760px)` |  | 4 条子规则 |
| <a id="u-5264528972"></a>L153 | `.ex-battle` | `@media (max-width: 760px) and (max-height: 760px)` | 1 |
| <a id="u-aeb533d1e8"></a>L154 | `.ex-hand > .ex-card` | `@media (max-width: 760px) and (max-height: 760px)` | 1 |
| <a id="u-9346c4cf0e"></a>L155 | `.ex-focus` | `@media (max-width: 760px) and (max-height: 760px)` | 1 |
| <a id="u-662907a79e"></a>L156 | `.ex-foe .ex-under` | `@media (max-width: 760px) and (max-height: 760px)` | 1 |

### `public/_v024/minigames/pass/expedition/css/card.css` <a id="f-7e9453b4ae"></a>

> 牌面样式：干员图、文字区、要点和整句的切换、专属和精修的样子。

- 类型 css · 110 行 · 4,674 字节 · blob `d2e1b4bf1f` · 解析：postcss · 索引单元 51
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1)

#### <a id="u-d8f1230068"></a>L1–35 · 牌面：上面是干员，下面一块纸色印牌名和效果。所有字号跟着牌宽走；窄牌写要点，宽牌写整句。

牌面的结构和配色：上半幅干员图、下半幅纸色文字区，字号用容器单位跟着牌宽变；窄牌显示要点。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8cbc3b5a65"></a>L3–21 | `.ex-card` |  | 17 |
| <a id="u-48341b4295"></a>L22 | `.ex-card.is-attack` |  | 2 |
| <a id="u-de171de8e3"></a>L23 | `.ex-card.is-skill` |  | 2 |
| <a id="u-255dbd3a2f"></a>L24 | `.ex-card.is-power` |  | 2 |
| <a id="u-bbc8413cfb"></a>L25 | `button.ex-card:hover:not(:disabled)` |  | 1 |
| <a id="u-1548af3459"></a>L27–33 | `.ex-card-art` |  | 5 |
| <a id="u-7219e2d6ce"></a>L34 | `.ex-card-art` |  | 1 |
| <a id="u-5488850635"></a>L35 | `.ex-card-art img` |  | 7 |

#### <a id="u-0067962e0a"></a>L36–76 · 说明长、画面被压扁时往下挪，露出整张脸而不是额头

画面区宽高比过大时把干员图往下挪，另有杂音图标、角标、费用角、文字区和要点的样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-649c3dde9f"></a>L37–39 | `@container (min-aspect-ratio: 3 / 2)` |  | 1 条子规则 |
| <a id="u-d9abf13a34"></a>L38 | `.ex-card-art img` | `@container (min-aspect-ratio: 3 / 2)` | 1 |
| <a id="u-ff40826391"></a>L40 | `.ex-card-art > .pl-icon` |  | 6 |
| <a id="u-b248e011a6"></a>L41–52 | `.ex-card-art > small` |  | 10 |
| <a id="u-27124bdd62"></a>L54–67 | `.ex-card-cost` |  | 12 |
| <a id="u-84c711fa6c"></a>L69 | `.ex-card-copy` |  | 7 |
| <a id="u-4c84722e8c"></a>L70 | `.ex-card strong` |  | 3 |
| <a id="u-2b859d78af"></a>L71 | `.ex-card strong i` |  | 2 |
| <a id="u-ea2a660e1d"></a>L72 | `.ex-card-brief` |  | 5 |
| <a id="u-dbd1fe81be"></a>L73 | `.ex-card-brief > span` |  | 4 |
| <a id="u-e21ee48cc2"></a>L74 | `.ex-card-brief .pl-icon` |  | 3 |
| <a id="u-fb467b4438"></a>L75 | `.ex-card-brief :is(em, i)` |  | 1 |
| <a id="u-606205d152"></a>L76 | `.ex-card-brief i:first-child` |  | 1 |

#### <a id="u-0645fbe1f7"></a>L77–86 · 代价：深红底白字，和效果分得开

代价那一行的深红底白字，以及各类要点的颜色和整句说明的字体。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b50852a634"></a>L78 | `.ex-card-brief .is-cost` |  | 7 |
| <a id="u-4a536d69a5"></a>L79 | `.ex-card-brief .is-cost i:first-child` |  | 1 |
| <a id="u-60c0edd952"></a>L80 | `.ex-card-brief b` |  | 1 |
| <a id="u-426dcbe731"></a>L81 | `.ex-card-brief .is-hit` |  | 1 |
| <a id="u-760888389a"></a>L82 | `.ex-card-brief .is-block` |  | 1 |
| <a id="u-0a5f421145"></a>L83 | `.ex-card-brief .is-heal` |  | 1 |
| <a id="u-4631f5ae28"></a>L84 | `.ex-card-brief .is-burn` |  | 1 |
| <a id="u-8825be815f"></a>L85 | `.ex-card-text` |  | 5 |
| <a id="u-480dd8615a"></a>L86 | `.ex-card-text b` |  | 1 |

#### <a id="u-c843dc8840"></a>L87–89 · 数字比牌面写的高或低

变高的数字用绿色、变低的用红色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-08788d2de7"></a>L88 | `.ex-card .is-up` |  | 1 |
| <a id="u-fb80d704c9"></a>L89 | `.ex-card .is-down` |  | 1 |

#### <a id="u-fb21b47663"></a>L91–102 · 最窄的牌上「每回合 全体」已经占满，状态名让给图标

窄牌上时机和对象都写了的要点省掉状态名；牌够宽时改为显示整句说明。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-620d42803b"></a>L92–94 | `@container (max-width: 135px)` |  | 1 条子规则 |
| <a id="u-7af1f37101"></a>L93 | `.ex-card-brief i ~ i + em` | `@container (max-width: 135px)` | 1 |
| <a id="u-51b609684d"></a>L96–102 | `@container (min-width: 136px)` |  | 5 条子规则 |
| <a id="u-cc5232abe8"></a>L97 | `.ex-card-brief` | `@container (min-width: 136px)` | 1 |
| <a id="u-2deecc6b21"></a>L98 | `.ex-card-text` | `@container (min-width: 136px)` | 1 |
| <a id="u-43c1804af3"></a>L99 | `.ex-card-copy` | `@container (min-width: 136px)` | 1 |
| <a id="u-a29bbeef91"></a>L100 | `.ex-card-cost` | `@container (min-width: 136px)` | 3 |
| <a id="u-99694193d6"></a>L101 | `.ex-card-art > small` | `@container (min-width: 136px)` | 3 |

#### <a id="u-0d69fbde3e"></a>L104–110 · 专属牌镶一圈镭射边

专属牌的镭射描边，以及精修过的牌的样子。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4f3c1e5531"></a>L105 | `.ex-card.is-signature` |  | 2 |
| <a id="u-7c7c8d95c4"></a>L106 | `.ex-card.is-refined .ex-card-copy` |  | 1 |
| <a id="u-8bcd3557b9"></a>L108 | `.ex-card.is-unknown` |  | 5 |
| <a id="u-0985714489"></a>L109 | `.ex-card.is-unknown .pl-icon` |  | 2 |
| <a id="u-eef8acff2d"></a>L110 | `.ex-card-why` |  | 9 |

### `public/_v024/minigames/pass/expedition/css/frame.css` <a id="f-a513db9ffa"></a>

> 远征自己的外框：标题字体、颜色、局内常驻条、底部操作条、说明气泡和弹层零件。

- 类型 css · 169 行 · 7,158 字节 · blob `4627245d61` · 解析：postcss · 索引单元 82
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)
- 引用：[`design/play/make-font.py`](06-design-code.md#f-48e7ccd540)、[`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](04-frontend-html.md#f-67bffa9f37)

#### <a id="u-84b69c5e3d"></a>L1 · 远征自己的外框：颜色、局内常驻条、底部按钮条、说明气泡、菜单和规则。共用的外框在 ../play/shell.css。

文件说明：这里只放远征自己的外框，共用部分在 `play/shell.css`。

#### <a id="u-bf532bf66a"></a>L3–33 · 标题字，只含远征里会出现的字，由 design/play/make-font.py 裁出

声明标题字体 "Echo Print SC"，并定下远征的颜色变量。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2cfad4a347"></a>L4–9 | `@font-face` |  | 4 条子规则 |
| <a id="u-08f2c1f004"></a>L11–22 | `body` |  | 9 |
| <a id="u-2f6dfa0ad4"></a>L23–30 | `[data-theme="dark"] body` |  | 6 |
| <a id="u-89990d8ce9"></a>L32 | `.ex-running :is(.pl-top, .pl-tabs), .ex-deeper .pl-tabs` |  | 1 |
| <a id="u-4d12456090"></a>L33 | `.ex-fighting .pl-stage` |  | 1 |

#### <a id="u-d27d007e14"></a>L35–70 · 局内常驻条

局内顶栏 `.ex-hud`：生命、补给、收藏品、牌组和菜单按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0c8f5c6234"></a>L37–48 | `.ex-hud` |  | 10 |
| <a id="u-e6c37c44c3"></a>L49–60 | `.ex-hud button` |  | 10 |
| <a id="u-76949c8bd1"></a>L61 | `.ex-hud button:hover` |  | 2 |
| <a id="u-ec4c4cf68d"></a>L62 | `.ex-hud button b` |  | 2 |
| <a id="u-88ef9db0c8"></a>L63 | `.ex-hud .ex-hud-back` |  | 3 |
| <a id="u-ca388f85a9"></a>L64 | `.ex-hud-main` |  | 6 |
| <a id="u-303d11611b"></a>L65 | `.ex-hud-main > span:not(.pl-stamp)` |  | 4 |
| <a id="u-95ecda4eac"></a>L66 | `.ex-hud-main b` |  | 2 |
| <a id="u-b61979fca4"></a>L67 | `.ex-hud-main small` |  | 2 |
| <a id="u-d50793dbb3"></a>L68 | `.ex-hud-main i` |  | 1 |
| <a id="u-618136cad0"></a>L69 | `.ex-hud-hp .pl-icon` |  | 1 |
| <a id="u-b6eba11bde"></a>L70 | `.ex-hud-supply .pl-icon` |  | 1 |

#### <a id="u-957fe299f4"></a>L72–85 · 底部按钮条

底部操作条 `.ex-go` 的布局。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-aff9a522e8"></a>L74–84 | `.ex-go` |  | 9 |
| <a id="u-0620201317"></a>L85 | `.ex-go .btn` |  | 3 |

#### <a id="u-4fda90b34b"></a>L87–106 · 说明气泡

点状态、加成时弹出的说明气泡 `.ex-tip`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-293c3f63b6"></a>L89–102 | `.ex-tip` |  | 12 |
| <a id="u-aef2d89e80"></a>L103 | `.ex-tip p` |  | 4 |
| <a id="u-88a255fa27"></a>L104 | `.ex-tip p > b:first-child` |  | 1 |
| <a id="u-122b6178ae"></a>L105 | `.ex-tip b` |  | 1 |
| <a id="u-02554cccdb"></a>L106 | `.ex-tip span` |  | 3 |

#### <a id="u-6c888eb11f"></a>L108–120 · 菜单、规则、弹层里的零件

菜单里的开关、规则列表等弹层零件。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b6fecb532a"></a>L110 | `.ex-toggle > i` |  | 7 |
| <a id="u-a7367aecee"></a>L111 | `.ex-toggle > i::after` |  | 9 |
| <a id="u-3130acf01a"></a>L112 | `.ex-toggle[aria-pressed="true"] > i` |  | 1 |
| <a id="u-389331fd77"></a>L113 | `.ex-toggle[aria-pressed="true"] > i::after` |  | 1 |
| <a id="u-79b5b633b7"></a>L115 | `.ex-rules` |  | 3 |
| <a id="u-92bfdd9e75"></a>L116 | `.ex-rules li` |  | 4 |
| <a id="u-18eb2ebd72"></a>L117 | `.ex-rules i` |  | 8 |
| <a id="u-e5228ceb82"></a>L118 | `.ex-rules i .pl-icon` |  | 2 |
| <a id="u-28556a3219"></a>L119 | `.ex-rules b` |  | 2 |
| <a id="u-3260dcd4bc"></a>L120 | `.ex-rules span` |  | 3 |

#### <a id="u-b8be84e510"></a>L122–169 · 键盘操作，只给用鼠标的电脑看

规则弹层里的键盘说明，只在用鼠标的设备上显示；后面是放大牌面等弹层零件。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c36bc3c0dc"></a>L123 | `.ex-keys` |  | 7 |
| <a id="u-9f27a87cf4"></a>L124 | `.ex-keys kbd` |  | 6 |
| <a id="u-eb03189df7"></a>L125–127 | `@media (hover: hover) and (pointer: fine)` |  | 1 条子规则 |
| <a id="u-f79fa598bf"></a>L126 | `.ex-keys` | `@media (hover: hover) and (pointer: fine)` | 1 |
| <a id="u-2993b401ee"></a>L129 | `.ex-zoom` |  | 3 |
| <a id="u-b60865ed74"></a>L130 | `.ex-zoom .ex-card` |  | 1 |
| <a id="u-414d906e07"></a>L131 | `.ex-zoom.is-pair` |  | 3 |
| <a id="u-2e645a2160"></a>L132 | `.ex-zoom.is-pair .ex-card` |  | 1 |
| <a id="u-fe93ff8a65"></a>L133 | `.ex-zoom > .pl-icon` |  | 1 |
| <a id="u-527447ef79"></a>L134 | `.ex-words` |  | 3 |
| <a id="u-a8a6c302e3"></a>L135 | `.ex-words:empty` |  | 1 |
| <a id="u-8c41f53b8a"></a>L136 | `.ex-word` |  | 5 |
| <a id="u-494ff5cea6"></a>L137 | `.ex-word span` |  | 1 |
| <a id="u-c00a406295"></a>L138 | `.ex-grid` |  | 3 |
| <a id="u-8ee2e061b9"></a>L140 | `.ex-relic` |  | 8 |
| <a id="u-38aa53f576"></a>L141 | `.ex-relic .pl-icon` |  | 2 |
| <a id="u-2641fa8139"></a>L142 | `.ex-relic.is-boss` |  | 2 |
| <a id="u-5b17b88fe2"></a>L143 | `[data-theme="dark"] .ex-relic:not(.is-boss)` |  | 2 |
| <a id="u-014719a4b5"></a>L144 | `.ex-row-copy` |  | 4 |
| <a id="u-43345f5b91"></a>L145 | `.ex-row-copy b` |  | 1 |
| <a id="u-06a5fc8851"></a>L146 | `.ex-row-copy small` |  | 4 |
| <a id="u-c62087b30d"></a>L147 | `.ex-count` |  | 3 |
| <a id="u-85d79b1f1b"></a>L148 | `.ex-relic-big` |  | 5 |
| <a id="u-032e031c32"></a>L149 | `.ex-relic-big .ex-relic` |  | 3 |
| <a id="u-aca2c65a3d"></a>L150 | `.ex-relic-big .pl-icon` |  | 2 |
| <a id="u-8051751102"></a>L152–162 | `@media (max-width: 760px)` |  | 9 条子规则 |
| <a id="u-7033449483"></a>L153 | `.ex-hud` | `@media (max-width: 760px)` | 3 |
| <a id="u-e12a8aed25"></a>L154 | `.ex-hud .ex-hud-back` | `@media (max-width: 760px)` | 1 |
| <a id="u-1e99a3255d"></a>L155 | `.ex-hud-main` | `@media (max-width: 760px)` | 2 |
| <a id="u-23b9d2d634"></a>L156 | `.ex-hud-main b` | `@media (max-width: 760px)` | 1 |
| <a id="u-d59a2dc080"></a>L157 | `.ex-hud button` | `@media (max-width: 760px)` | 2 |
| <a id="u-638017cc82"></a>L158 | `.ex-go` | `@media (max-width: 760px)` | 2 |
| <a id="u-d13bb9accc"></a>L159 | `.ex-go .btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-df45f91088"></a>L160 | `.ex-go .btn:first-child:not(:last-child)` | `@media (max-width: 760px)` | 1 |
| <a id="u-ac107c878d"></a>L161 | `.ex-grid` | `@media (max-width: 760px)` | 2 |
| <a id="u-96078a73d7"></a>L163–169 | `@media (max-width: 380px)` |  | 5 条子规则 |
| <a id="u-5996a787b3"></a>L164 | `.ex-hud` | `@media (max-width: 380px)` | 1 |
| <a id="u-a3b67fb937"></a>L165 | `.ex-hud-main` | `@media (max-width: 380px)` | 1 |
| <a id="u-f7220afbee"></a>L166 | `.ex-hud-main b` | `@media (max-width: 380px)` | 1 |
| <a id="u-18cfee74cb"></a>L167 | `.ex-hud-main > span:not(.pl-stamp)` | `@media (max-width: 380px)` | 1 |
| <a id="u-1df0fdf99c"></a>L168 | `.ex-hud button` | `@media (max-width: 380px)` | 2 |

### `public/_v024/minigames/pass/expedition/css/library.css` <a id="f-79f8dc3251"></a>

> 图录的分类切换和格子，以及榜单行的样式。

- 类型 css · 35 行 · 2,548 字节 · blob `54708fa0b1` · 解析：postcss · 索引单元 29
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)

#### <a id="u-85a6236267"></a>L1–35 · 图录和榜单。

图录的分类切换和格子、没见过的问号格，以及榜单行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-95e840a721"></a>L3 | `.ex-seg` |  | 3 |
| <a id="u-e85f20bbb5"></a>L4 | `.ex-seg > b` |  | 4 |
| <a id="u-46a586141f"></a>L5 | `.ex-shelf` |  | 3 |
| <a id="u-957e955bfd"></a>L6 | `.ex-shelf.is-relics` |  | 1 |
| <a id="u-11e70c05cc"></a>L8 | `.ex-piece` |  | 8 |
| <a id="u-8f65e552f8"></a>L9 | `.ex-piece b` |  | 5 |
| <a id="u-ae7a63223c"></a>L10 | `.ex-piece .ex-relic` |  | 3 |
| <a id="u-89b61317af"></a>L11 | `.ex-piece.is-foe` |  | 3 |
| <a id="u-68fdb6c07f"></a>L12 | `.ex-piece.is-foe span` |  | 6 |
| <a id="u-e91ed1dffe"></a>L13 | `.ex-piece.is-foe img` |  | 4 |
| <a id="u-245176ca33"></a>L14 | `.ex-piece.is-foe b` |  | 1 |
| <a id="u-dd6526671b"></a>L15 | `.ex-piece.is-unknown` |  | 3 |
| <a id="u-4f5e2ace45"></a>L16 | `.ex-piece.is-unknown :is(.ex-relic, span)` |  | 2 |
| <a id="u-ce51685c2c"></a>L17 | `[data-theme="dark"] .ex-piece.is-unknown .ex-relic` |  | 2 |
| <a id="u-3708c68fda"></a>L18 | `.ex-piece.is-unknown span .pl-icon` |  | 2 |
| <a id="u-eae55739be"></a>L20 | `.ex-foe-big` |  | 3 |
| <a id="u-4a1ff73fd4"></a>L21 | `.ex-foe-big img` |  | 3 |
| <a id="u-f76ff72da7"></a>L22 | `.ex-foe-big div` |  | 4 |
| <a id="u-6d58eefa63"></a>L24 | `.ex-rank > .pl-panel` |  | 1 |
| <a id="u-c27a7a17cb"></a>L25 | `.ex-mine-rank` |  | 2 |
| <a id="u-3b243bcb87"></a>L26 | `.avatar` |  | 11 |
| <a id="u-05e82643ca"></a>L27 | `.avatar-emblem` |  | 1 |
| <a id="u-2a69e34fc6"></a>L28 | `.avatar img` |  | 5 |
| <a id="u-7b47361a5b"></a>L30–35 | `@media (max-width: 760px)` |  | 4 条子规则 |
| <a id="u-5342eb2a1b"></a>L31 | `.ex-shelf` | `@media (max-width: 760px)` | 2 |
| <a id="u-9e9f54a270"></a>L32 | `.ex-shelf.is-relics` | `@media (max-width: 760px)` | 2 |
| <a id="u-9de94d212d"></a>L33 | `.ex-piece .ex-relic` | `@media (max-width: 760px)` | 2 |
| <a id="u-c54455c050"></a>L34 | `.ex-piece b` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/expedition/css/lobby.css` <a id="f-bece14dc21"></a>

> 大厅的海报、深度和队伍，以及结算页的样式。

- 类型 css · 88 行 · 5,987 字节 · blob `f53e98e27a` · 解析：postcss · 索引单元 62
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)

#### <a id="u-2439a5de6d"></a>L1–15 · 大厅：大海报、深度、队伍；结算页也用这张海报。

大海报的底色和布局，大厅和结算页共用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-00c3875fa4"></a>L3–15 | `.ex-poster` |  | 8 |

#### <a id="u-1f6aa47ae9"></a>L16–37 · 右边斜切的亮面和黑斜纹

海报右侧的斜切亮面、黑斜纹和立绘位置。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2e4341f2c9"></a>L17 | `.ex-poster-cast` |  | 3 |
| <a id="u-f072ca65d5"></a>L18 | `.ex-poster-cast::before, .ex-poster-cast::after` |  | 3 |
| <a id="u-38d4bb3234"></a>L19 | `.ex-poster-cast::before` |  | 2 |
| <a id="u-d6402f7edb"></a>L20–25 | `.ex-poster-cast::after` |  | 4 |
| <a id="u-525c79966f"></a>L26 | `.ex-poster-cast img` |  | 9 |
| <a id="u-0837ac74d5"></a>L27 | `.ex-poster-copy` |  | 6 |
| <a id="u-e4f59e3613"></a>L28 | `.ex-poster h1` |  | 3 |
| <a id="u-020fb40bc7"></a>L29 | `.ex-poster p` |  | 1 |
| <a id="u-7efd246163"></a>L30 | `.ex-poster .btn` |  | 4 |
| <a id="u-a52b7646ff"></a>L32 | `.ex-depth-row` |  | 3 |
| <a id="u-43c8f3907d"></a>L33 | `.ex-depth-row button` |  | 8 |
| <a id="u-5f6ad2ac1a"></a>L34 | `.ex-depth-row b` |  | 1 |
| <a id="u-21e8e93b05"></a>L35 | `.ex-depth-row .is-locked` |  | 1 |
| <a id="u-62ac8b55ce"></a>L36 | `.ex-depth-row .is-locked .pl-icon` |  | 2 |
| <a id="u-ae4ea4e236"></a>L37 | `.ex-depth-row .is-on` |  | 3 |

#### <a id="u-7a64c76038"></a>L38–50 · 本周首通已经拿过的，底下一道短线

深度按钮上的已领短线，以及深度说明和队伍一栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5e631e295c"></a>L39 | `.ex-depth-row .is-done::after` |  | 7 |
| <a id="u-f1d39010e7"></a>L40 | `.ex-depth-text` |  | 5 |
| <a id="u-ab9e10aaea"></a>L41 | `.ex-depth-text small` |  | 3 |
| <a id="u-c0ee20160a"></a>L42 | `.ex-depth-text b` |  | 1 |
| <a id="u-a2b6cbf8e2"></a>L44 | `.ex-team-row` |  | 8 |
| <a id="u-89534a8b73"></a>L45 | `.ex-team-row span` |  | 3 |
| <a id="u-87008e6816"></a>L46 | `.ex-team-row i` |  | 6 |
| <a id="u-b838a08f67"></a>L47 | `.ex-team-row img` |  | 4 |
| <a id="u-4b6b4cacfe"></a>L48 | `.ex-team-row b` |  | 4 |
| <a id="u-55116357a1"></a>L49 | `.ex-team-row .is-empty i` |  | 3 |
| <a id="u-20e7deced5"></a>L50 | `.ex-team-row .is-empty b` |  | 2 |

#### <a id="u-79c23e6cd5"></a>L52–88 · 结算

结算页的海报、得分明细和奖励；手机上人物只画在标题右边，不垫在字下面。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f2db9129e0"></a>L54 | `.ex-poster.is-result` |  | 1 |
| <a id="u-683b55f38b"></a>L55 | `.is-result .ex-poster-cast` |  | 1 |
| <a id="u-742ce564de"></a>L56 | `.is-result .ex-poster-cast img` |  | 3 |
| <a id="u-af264b72da"></a>L57 | `.ex-poster.is-result strong` |  | 3 |
| <a id="u-7d6994ed32"></a>L58 | `.ex-tally li` |  | 7 |
| <a id="u-5670d51a85"></a>L59 | `.ex-tally li span` |  | 1 |
| <a id="u-a0fb681404"></a>L60 | `.ex-tally li small` |  | 2 |
| <a id="u-f3a100398c"></a>L61 | `.ex-tally li b` |  | 3 |
| <a id="u-79d489eacf"></a>L62 | `.ex-prizes` |  | 4 |
| <a id="u-9bd50be5f5"></a>L63 | `.ex-prizes span` |  | 8 |
| <a id="u-51f3babef1"></a>L64 | `.ex-prizes .is-coins b` |  | 1 |
| <a id="u-723c9eb8f5"></a>L66–88 | `@media (max-width: 760px)` |  | 20 条子规则 |
| <a id="u-769af109b1"></a>L67 | `.ex-poster` | `@media (max-width: 760px)` | 2 |
| <a id="u-c5be4ee33c"></a>L68 | `.ex-poster-cast` | `@media (max-width: 760px)` | 2 |
| <a id="u-78254ff145"></a>L69 | `.ex-poster-cast::before` | `@media (max-width: 760px)` | 1 |
| <a id="u-8f00df4843"></a>L70 | `.ex-poster-cast::after` | `@media (max-width: 760px)` | 4 |
| <a id="u-8a3d22f9f0"></a>L71 | `.ex-poster-cast img` | `@media (max-width: 760px)` | 3 |
| <a id="u-208a3d2757"></a>L72 | `.ex-poster-copy` | `@media (max-width: 760px)` | 3 |
| <a id="u-e68de65e4e"></a>L73 | `.ex-poster-copy > .btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-3a1e66b1d1"></a>L74 | `.ex-poster h1` | `@media (max-width: 760px)` | 2 |
| <a id="u-e901365b66"></a>L75 | `.ex-poster p` | `@media (max-width: 760px)` | 1 |
| <a id="u-a2f4803487"></a>L76 | `.ex-poster .btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-d7c1b2545d"></a>L77 | `.ex-depth-row` | `@media (max-width: 760px)` | 1 |
| <a id="u-8291c6aac0"></a>L78 | `.ex-depth-row button` | `@media (max-width: 760px)` | 2 |
| <a id="u-37a8878308"></a>L79 | `.ex-depth-row b` | `@media (max-width: 760px)` | 1 |
| <a id="u-0657a65b5c"></a>L81 | `.ex-poster.is-result` | `@media (max-width: 760px)` | 1 |
| <a id="u-e68340310c"></a>L83 | `.is-result .ex-poster-cast` | `@media (max-width: 760px)` | 4 |
| <a id="u-8ad0fe05cc"></a>L84 | `.is-result .ex-poster-cast::before` | `@media (max-width: 760px)` | 1 |
| <a id="u-ed24fcc74e"></a>L85 | `.is-result .ex-poster-cast::after` | `@media (max-width: 760px)` | 1 |
| <a id="u-bce6cc4312"></a>L86 | `.is-result .ex-poster-cast img` | `@media (max-width: 760px)` | 7 |
| <a id="u-c24edd09fc"></a>L87 | `.ex-poster.is-result strong` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/expedition/css/map.css` <a id="f-037b72ff20"></a>

> 路线图的样式：首领海报、连线和节点。

- 类型 css · 57 行 · 3,858 字节 · blob `e8ac2d21d4` · 解析：postcss · 索引单元 40
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)

#### <a id="u-f24e634793"></a>L1–44 · 路线图：手机上一条竖着的路，首领横在最上面；宽屏左边是首领的大海报，右边是路。节点间距在 js/map.js 里。

路线图的两栏布局、首领海报、连线和节点样式。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-431e442671"></a>L3 | `.ex-trail` |  | 5 |
| <a id="u-f15db726ed"></a>L4–18 | `.ex-boss` |  | 11 |
| <a id="u-32e981d5f3"></a>L19 | `.ex-boss::before` |  | 6 |
| <a id="u-46793c3b01"></a>L20 | `.ex-boss img` |  | 7 |
| <a id="u-6510e50f48"></a>L21 | `.ex-boss span` |  | 7 |
| <a id="u-2303eba9bf"></a>L22 | `.ex-boss b` |  | 4 |
| <a id="u-e22c241fd0"></a>L24 | `.ex-route` |  | 2 |
| <a id="u-e7a3659c0f"></a>L25 | `.ex-route > svg` |  | 5 |
| <a id="u-3bfb68c43e"></a>L26 | `.ex-route > svg path` |  | 5 |
| <a id="u-f934ac525d"></a>L27 | `.ex-route > svg .is-walked` |  | 3 |
| <a id="u-877d5329cb"></a>L28 | `.ex-route > svg .is-open` |  | 3 |
| <a id="u-7c687b6e08"></a>L30 | `.ex-node` |  | 10 |
| <a id="u-153af6979e"></a>L31 | `.ex-node > i` |  | 9 |
| <a id="u-0f0be6d5a1"></a>L32 | `.ex-node .pl-icon` |  | 2 |
| <a id="u-b765c52530"></a>L33 | `.ex-node > b` |  | 8 |
| <a id="u-6b6a4ca934"></a>L34 | `.ex-node.is-elite` |  | 1 |
| <a id="u-6b154b3498"></a>L35 | `.ex-node.is-event` |  | 1 |
| <a id="u-e6aafbe62b"></a>L36 | `.ex-node.is-shop` |  | 1 |
| <a id="u-b1baeb245b"></a>L37 | `.ex-node.is-rest` |  | 1 |
| <a id="u-ff0725f270"></a>L39 | `.ex-node.is-open > i` |  | 4 |
| <a id="u-aa527aa92a"></a>L40 | `.ex-node.is-open:not(.is-battle) > i` |  | 2 |
| <a id="u-2ef98063dd"></a>L41 | `[data-theme="dark"] .ex-node.is-open:not(.is-battle) > i` |  | 1 |
| <a id="u-2cb2eaa942"></a>L42 | `.ex-node.is-going > i` |  | 2 |
| <a id="u-c37d4eeea4"></a>L43 | `.ex-node.is-past > i` |  | 3 |
| <a id="u-436f873472"></a>L44 | `.ex-node.is-at > i` |  | 1 |

#### <a id="u-e1c0599cd0"></a>L45–57 · 走不到的往后退

还走不到的节点缩小变淡，能挑战的首领有动效。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6423ea866c"></a>L46 | `.ex-node:not(.is-open, .is-past) > i` |  | 4 |
| <a id="u-c2f24236ec"></a>L47 | `.ex-node:not(.is-open, .is-past) .pl-icon` |  | 2 |
| <a id="u-8487b8f567"></a>L48 | `.ex-boss.is-open` |  | 1 |
| <a id="u-3cdc4b076b"></a>L49 | `@keyframes ex-breathe` |  | 2 条子规则 |
| <a id="u-1ff792ae2c"></a>L49 | `from` | `@keyframes ex-breathe` | 1 |
| <a id="u-6510f18e58"></a>L49 | `to` | `@keyframes ex-breathe` | 1 |
| <a id="u-1baffc4db2"></a>L50 | `.ex-boss.is-open` |  | 1 |
| <a id="u-6b0186e217"></a>L51 | `@keyframes ex-breathe-soft` |  | 1 条子规则 |
| <a id="u-67850b9e54"></a>L51 | `to` | `@keyframes ex-breathe-soft` | 1 |
| <a id="u-56c3f38a5a"></a>L53–57 | `@media (max-width: 1000px)` |  | 3 条子规则 |
| <a id="u-cccfb2549b"></a>L54 | `.ex-trail` | `@media (max-width: 1000px)` | 2 |
| <a id="u-0f01346138"></a>L55 | `.ex-boss` | `@media (max-width: 1000px)` | 2 |
| <a id="u-7e65a3f028"></a>L56 | `.ex-boss img` | `@media (max-width: 1000px)` | 5 |

### `public/_v024/minigames/pass/expedition/css/rooms.css` <a id="f-d9aa573b69"></a>

> 行商、休整、际遇和战斗奖励页的样式。

- 类型 css · 112 行 · 7,936 字节 · blob `1a6b64cb15` · 解析：postcss · 索引单元 89
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55)

#### <a id="u-9152535255"></a>L1–3 · 不打架的节点：场景图、选项、货架，还有战斗后的三选一。

房间页内容的最大宽度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-eca8a00550"></a>L3 | `.ex-room > *` |  | 1 |

#### <a id="u-74b9902047"></a>L5–20 · 场景图：色块、斜切亮面、黑斜纹，加一张立绘

房间顶部的场景图：色块、斜切亮面、黑斜纹、立绘（两侧淡出）和标题。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1962ffe4bb"></a>L6–16 | `.ex-scene` |  | 7 |
| <a id="u-c8f8f5e6d7"></a>L17 | `.ex-scene::before` |  | 5 |
| <a id="u-21025cfc54"></a>L18 | `.ex-scene::after` |  | 6 |
| <a id="u-9a76340e08"></a>L19 | `.ex-scene-cast` |  | 2 |
| <a id="u-224b9ef033"></a>L20 | `.ex-scene-cast img` |  | 8 |

#### <a id="u-0e149df5e7"></a>L21–23 · 有的立绘衣摆画到了图边，宽屏上会露出一条直边，两侧淡出

场景人物左右两侧淡出，衣摆画到图边的立绘不露直边；全身姿势另定高度。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2809263f73"></a>L22 | `.ex-scene-cast img` |  | 1 |
| <a id="u-f30c497965"></a>L23 | `.ex-scene.is-full .ex-scene-cast img` |  | 1 |

#### <a id="u-80fee73460"></a>L24–47 · 只见其影：整个人压成一块暗色

场景的几种姿势：全身、压成暗影、镜像两人；后面是际遇正文和选项按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5b0269b747"></a>L25 | `.ex-scene.is-shade .ex-scene-cast img` |  | 1 |
| <a id="u-b027cd4865"></a>L26 | `.ex-scene.is-twin .ex-scene-cast img:first-child` |  | 1 |
| <a id="u-6257c73873"></a>L27 | `.ex-scene.is-twin .ex-scene-cast img:last-child` |  | 4 |
| <a id="u-869d60751b"></a>L28 | `.ex-scene h1` |  | 8 |
| <a id="u-71be23c6de"></a>L30 | `.ex-story` |  | 4 |
| <a id="u-f085962885"></a>L31 | `.ex-choices` |  | 2 |
| <a id="u-7748f06040"></a>L32 | `.ex-choices button` |  | 10 |
| <a id="u-1ee60da38d"></a>L33 | `.ex-choices button:not(:disabled):hover` |  | 1 |
| <a id="u-a071bf45af"></a>L34 | `.ex-choices button:active` |  | 1 |
| <a id="u-af4ef2d09a"></a>L35 | `.ex-choices button:disabled` |  | 1 |
| <a id="u-e567414379"></a>L36 | `.ex-choices button > b` |  | 2 |
| <a id="u-22f86704a5"></a>L37 | `.ex-effects` |  | 6 |
| <a id="u-e321e3e60e"></a>L38 | `.ex-effects > span` |  | 1 |
| <a id="u-ef8d46cf8d"></a>L39 | `:is(.ex-choices, .ex-effects) .is-gain` |  | 1 |
| <a id="u-a3067654b1"></a>L40 | `.ex-effects .is-loss` |  | 1 |
| <a id="u-b268cd3646"></a>L41 | `.ex-effects .is-odds` |  | 1 |
| <a id="u-3432864f09"></a>L42 | `.ex-outcome` |  | 3 |
| <a id="u-0931edc457"></a>L43 | `.ex-choices.is-pair` |  | 1 |
| <a id="u-e8b4a348fe"></a>L44 | `.is-pair button` |  | 5 |
| <a id="u-64fa366b18"></a>L45 | `.is-pair button > .pl-icon` |  | 2 |
| <a id="u-965d29ebd6"></a>L46 | `.is-pair button > b` |  | 1 |
| <a id="u-e6c5f72f15"></a>L47 | `.is-pair button > span` |  | 2 |

#### <a id="u-6225c4d4ba"></a>L49–60 · 行商

货架上的牌、价格、售出状态和收藏品行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0f9c319282"></a>L51 | `.ex-goods` |  | 3 |
| <a id="u-5c013d34df"></a>L52 | `.ex-good` |  | 3 |
| <a id="u-0a6d04a2d7"></a>L53 | `.ex-good .ex-card` |  | 1 |
| <a id="u-b5b8518207"></a>L54 | `.ex-price` |  | 6 |
| <a id="u-aae5ac1fc8"></a>L55 | `.ex-price .pl-icon` |  | 3 |
| <a id="u-2381601c2d"></a>L56 | `.ex-price.is-short` |  | 1 |
| <a id="u-f036eb0d11"></a>L57 | `.ex-price.is-sold` |  | 3 |
| <a id="u-492a5262a7"></a>L58 | `.is-sold .ex-card, .is-sold .ex-relic, .is-sold .ex-row-copy` |  | 1 |
| <a id="u-4df2d4c3ea"></a>L59 | `.ex-buy` |  | 6 |
| <a id="u-89cd08c32e"></a>L60 | `.ex-buy .pl-row` |  | 1 |

#### <a id="u-1c9dd9c52c"></a>L62–112 · 三选一

战斗奖励页：战利品一行、可选的牌或收藏品，以及窄屏的排法。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6ad564f243"></a>L64 | `.ex-reward` |  | 2 |
| <a id="u-a1b0fc2e90"></a>L65 | `.ex-reward > *` |  | 1 |
| <a id="u-2a0bcb1b75"></a>L67 | `.ex-loot` |  | 6 |
| <a id="u-e4bf7926c4"></a>L68 | `.ex-loot h1` |  | 1 |
| <a id="u-c77cd2304e"></a>L69 | `.ex-loot > div` |  | 3 |
| <a id="u-f890086b71"></a>L70 | `.ex-loot span` |  | 3 |
| <a id="u-9696737f7b"></a>L71 | `.ex-loot span .pl-icon` |  | 1 |
| <a id="u-afcc464330"></a>L72 | `.ex-loot span b` |  | 1 |
| <a id="u-d00fcd70c8"></a>L73 | `.ex-loot button` |  | 9 |
| <a id="u-1440a721bb"></a>L74 | `.ex-loot button .ex-relic` |  | 3 |
| <a id="u-94d1026297"></a>L75 | `.ex-offer` |  | 7 |
| <a id="u-eda00d8fc4"></a>L76 | `.ex-offer .ex-card` |  | 2 |
| <a id="u-3d5837c8d3"></a>L77 | `.ex-offer > .is-on` |  | 2 |
| <a id="u-8c343e303b"></a>L78 | `.ex-minis` |  | 1 |
| <a id="u-32744ca171"></a>L79 | `.ex-offer.is-relics > button` |  | 11 |
| <a id="u-cde33b5e3a"></a>L80 | `.ex-offer.is-relics > .is-on` |  | 1 |
| <a id="u-b18e73c81b"></a>L81 | `.ex-offer.is-relics .ex-relic` |  | 3 |
| <a id="u-8f6381700d"></a>L82 | `.ex-offer.is-relics .pl-icon` |  | 2 |
| <a id="u-591c5a556c"></a>L83 | `.ex-offer.is-relics b` |  | 1 |
| <a id="u-baa9794978"></a>L84 | `.ex-offer.is-relics span` |  | 3 |
| <a id="u-34fc8ea388"></a>L86–112 | `@media (max-width: 760px)` |  | 23 条子规则 |
| <a id="u-91a52722d1"></a>L87 | `.ex-scene` | `@media (max-width: 760px)` | 3 |
| <a id="u-0aca661639"></a>L88 | `.ex-scene h1` | `@media (max-width: 760px)` | 4 |
| <a id="u-c25c9c0c6e"></a>L89 | `.ex-scene-cast img` | `@media (max-width: 760px)` | 1 |
| <a id="u-90356ba5b9"></a>L90 | `.ex-scene.is-full .ex-scene-cast img` | `@media (max-width: 760px)` | 1 |
| <a id="u-d417ae1c3c"></a>L91 | `.ex-story` | `@media (max-width: 760px)` | 2 |
| <a id="u-8a1f66ecdd"></a>L92 | `.ex-choices button` | `@media (max-width: 760px)` | 1 |
| <a id="u-878d79a97b"></a>L93 | `.is-pair button` | `@media (max-width: 760px)` | 2 |
| <a id="u-063229a378"></a>L95 | `.ex-shop .ex-scene` | `@media (max-width: 760px)` | 1 |
| <a id="u-50863a5ae6"></a>L96 | `.ex-shop .ex-scene-cast img` | `@media (max-width: 760px)` | 1 |
| <a id="u-f3ab276e69"></a>L97 | `.ex-goods` | `@media (max-width: 760px)` | 2 |
| <a id="u-0375ce76e0"></a>L100 | `.ex-loot h1` | `@media (max-width: 760px)` | 1 |
| <a id="u-b052a15fa8"></a>L101 | `.ex-offer:not(.is-relics)` | `@media (max-width: 760px)` | 5 |
| <a id="u-6ebe2b53c1"></a>L102 | `.ex-offer:not(.is-relics) > .ex-card` | `@media (max-width: 760px)` | 6 |
| <a id="u-90005ac7a3"></a>L103 | `.ex-offer:not(.is-relics) > .ex-card.is-on` | `@media (max-width: 760px)` | 3 |
| <a id="u-90ecb8a00c"></a>L104 | `.ex-minis` | `@media (max-width: 760px)` | 6 |
| <a id="u-25bb7730a1"></a>L105 | `.ex-minis .ex-card` | `@media (max-width: 760px)` | 2 |
| <a id="u-7142200af1"></a>L106 | `.ex-minis .is-on` | `@media (max-width: 760px)` | 2 |
| <a id="u-e6a01bb66d"></a>L107 | `.ex-offer.is-relics` | `@media (max-width: 760px)` | 3 |
| <a id="u-899991b958"></a>L108 | `.ex-offer.is-relics > button` | `@media (max-width: 760px)` | 6 |
| <a id="u-0abc08beec"></a>L109 | `.ex-offer.is-relics .ex-relic` | `@media (max-width: 760px)` | 3 |
| <a id="u-f3e2f309cc"></a>L110 | `.ex-offer.is-relics > .is-on` | `@media (max-width: 760px)` | 1 |
| <a id="u-ca1303552f"></a>L111 | `.ex-offer.is-relics b` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/expedition/css/squad.css` <a id="f-375f492232"></a>

> 编队页的样式：台上四位、带来的牌、合计、筛选条和干员网格。

- 类型 css · 77 行 · 5,990 字节 · blob `0726d8757f` · 解析：postcss · 索引单元 63
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)

#### <a id="u-2b395494c0"></a>L1–77 · 编队：台上四位并排的全身立绘，底下可选的干员网格。

编队页：台上四位立绘、带来的牌、合计、筛选条和干员网格。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b7c8315470"></a>L3–10 | `.ex-stand` |  | 4 |
| <a id="u-d319da472a"></a>L11 | `.ex-stand::after` |  | 5 |
| <a id="u-271dfd6755"></a>L12 | `.ex-line` |  | 5 |
| <a id="u-3a804def41"></a>L13 | `.ex-slot` |  | 6 |
| <a id="u-bee5303004"></a>L14 | `.ex-slot::before` |  | 7 |
| <a id="u-3716879cc2"></a>L15 | `.ex-slot.is-on::before` |  | 1 |
| <a id="u-9c52b98ab2"></a>L16 | `.ex-slot img` |  | 8 |
| <a id="u-8c551b211c"></a>L17 | `.ex-slot b` |  | 13 |
| <a id="u-04930c8ca3"></a>L18 | `.ex-slot.is-on b` |  | 2 |
| <a id="u-f58a10ce72"></a>L19 | `.ex-slot.is-empty > .pl-icon` |  | 5 |
| <a id="u-db1c2a8b61"></a>L20 | `@keyframes ex-step` |  | 1 条子规则 |
| <a id="u-72890496d9"></a>L20 | `from` | `@keyframes ex-step` | 2 |
| <a id="u-72d8b9e209"></a>L22 | `.ex-bench` |  | 5 |
| <a id="u-0bda0791a1"></a>L23 | `.ex-brings` |  | 3 |
| <a id="u-11e99012a2"></a>L24 | `.ex-brings > span` |  | 1 |
| <a id="u-5e85a303eb"></a>L25 | `.ex-brings button` |  | 11 |
| <a id="u-77f4362183"></a>L26 | `.ex-brings .is-attack` |  | 1 |
| <a id="u-7ba357fb05"></a>L27 | `.ex-brings .is-power` |  | 1 |
| <a id="u-35c57e7335"></a>L28 | `.ex-brings .is-signature` |  | 2 |
| <a id="u-2f2e50d936"></a>L29 | `.ex-brings i` |  | 7 |
| <a id="u-eb3811ee47"></a>L30 | `.ex-brings b` |  | 1 |
| <a id="u-034ffe835d"></a>L31 | `.ex-totals` |  | 3 |
| <a id="u-c2a4687c20"></a>L32 | `.ex-totals > :is(span, button)` |  | 8 |
| <a id="u-2cc076b00f"></a>L33 | `.ex-totals b` |  | 2 |
| <a id="u-3bdfc9acb8"></a>L34 | `.ex-totals > span .pl-icon` |  | 1 |
| <a id="u-31842112c3"></a>L35 | `.ex-totals > div` |  | 2 |
| <a id="u-c08c3103ac"></a>L36 | `.ex-totals .pl-tag` |  | 3 |
| <a id="u-498f281f8d"></a>L38 | `.ex-chips` |  | 5 |
| <a id="u-45d03ae04b"></a>L39 | `.ex-chip` |  | 15 |
| <a id="u-4d49848589"></a>L40 | `.ex-chip .pl-icon` |  | 2 |
| <a id="u-9a5534c709"></a>L41 | `.ex-chip.is-on` |  | 3 |
| <a id="u-442113ba9e"></a>L42 | `[data-stars] .pl-icon, .ex-tile > i .pl-icon:last-child` |  | 3 |
| <a id="u-d92236910c"></a>L44 | `.ex-tiles` |  | 3 |
| <a id="u-e63f960786"></a>L45 | `.ex-tile` |  | 10 |
| <a id="u-ce2c983256"></a>L46 | `.ex-tile > span` |  | 5 |
| <a id="u-0a981c2c55"></a>L47 | `.ex-tile img` |  | 5 |
| <a id="u-a27c5dcce7"></a>L48 | `.ex-tile small` |  | 8 |
| <a id="u-1fab8b20d8"></a>L49 | `.ex-tile b` |  | 5 |
| <a id="u-bb943ab614"></a>L50 | `.ex-tile > i` |  | 6 |
| <a id="u-862f933729"></a>L51 | `.ex-tile > i .pl-icon` |  | 2 |
| <a id="u-d79b636977"></a>L52 | `.ex-tile em` |  | 2 |
| <a id="u-9053e7b57f"></a>L53 | `.ex-tile.is-on` |  | 2 |
| <a id="u-cee76b39ce"></a>L55–57 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-47e2f03fc2"></a>L56 | `.ex-bench` | `@media (max-width: 1000px)` | 2 |
| <a id="u-4c5596ff86"></a>L58–74 | `@media (max-width: 760px)` |  | 15 条子规则 |
| <a id="u-0cb9b6f2a8"></a>L59 | `.ex-squad` | `@media (max-width: 760px)` | 1 |
| <a id="u-a9f669f6cf"></a>L60 | `.ex-stand` | `@media (max-width: 760px)` | 3 |
| <a id="u-1fdfc2ddf2"></a>L61 | `.ex-line` | `@media (max-width: 760px)` | 1 |
| <a id="u-7e79d360e7"></a>L62 | `.ex-slot img` | `@media (max-width: 760px)` | 1 |
| <a id="u-db1d0385c8"></a>L63 | `.ex-slot b` | `@media (max-width: 760px)` | 3 |
| <a id="u-0c84b2498c"></a>L64 | `.ex-bench` | `@media (max-width: 760px)` | 1 |
| <a id="u-a95539ff10"></a>L65 | `.ex-brings` | `@media (max-width: 760px)` | 3 |
| <a id="u-b88fb8d321"></a>L66 | `.ex-brings > span` | `@media (max-width: 760px)` | 3 |
| <a id="u-c9c488a1df"></a>L67 | `.ex-brings button` | `@media (max-width: 760px)` | 2 |
| <a id="u-707c644df5"></a>L68 | `.ex-brings i` | `@media (max-width: 760px)` | 1 |
| <a id="u-d9806855bf"></a>L69 | `.ex-brings b` | `@media (max-width: 760px)` | 1 |
| <a id="u-4ec5d10b41"></a>L70 | `.ex-totals > div` | `@media (max-width: 760px)` | 3 |
| <a id="u-f9ffa06cf9"></a>L71 | `.ex-chips` | `@media (max-width: 760px)` | 2 |
| <a id="u-85fdf6bceb"></a>L72 | `.ex-tiles` | `@media (max-width: 760px)` | 2 |
| <a id="u-b389f96d73"></a>L73 | `.ex-tile b, .ex-tile > i` | `@media (max-width: 760px)` | 1 |
| <a id="u-37c111cb47"></a>L75–77 | `@media (max-width: 380px)` |  | 1 条子规则 |
| <a id="u-b604bebbcd"></a>L76 | `.ex-tile b` | `@media (max-width: 380px)` | 2 |

### `public/_v024/minigames/pass/farm/css/frame.css` <a id="f-8d7306e5d2"></a>

> 农庄外框：顶栏、导航、滚动区、按钮、提示和响应式布局，配色和字体来自主站的 `theme.css`。

- 类型 css · 266 行 · 9,696 字节 · blob `af54643b87` · 解析：postcss · 索引单元 116
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-42bcf4c429"></a>L1–51 · 农庄外框：顶栏、导航、滚动区、按钮、提示。和主站同一套样子，配色和字体在 ../theme.css。

农庄外框的公用部分：盒模型、状态色 `--go`、`--warn` 和它们的深色版、正文字体、整页竖排的布局，以及按钮、线条图标和输入框的基本样子；刘海和手势条的留边是 `--edge-top`、`--edge-bottom`，嵌在主页里时由 `app.js` 填。底色、文字、镭射渐变等配色来自主站的 `theme.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-28ab650639"></a>L3 | `*` |  | 2 |
| <a id="u-2fe6bba22d"></a>L5–10 | `:root` |  | 3 |
| <a id="u-3b8cc76bf1"></a>L12–27 | `body` |  | 13 |
| <a id="u-f76afbe279"></a>L28–32 | `[data-theme="dark"] body` |  | 3 |
| <a id="u-042bb8a0f7"></a>L34 | `h1, h2, h3, p, ul, dl, dd` |  | 2 |
| <a id="u-a42cd79881"></a>L35 | `ul` |  | 1 |
| <a id="u-6c6caf4dbb"></a>L36 | `button, input` |  | 1 |
| <a id="u-1a391ce7b3"></a>L37 | `button` |  | 4 |
| <a id="u-887b26b5ec"></a>L38 | `button:disabled` |  | 1 |
| <a id="u-cc5c37ba3f"></a>L39 | `:is(button, input, a):focus-visible` |  | 2 |
| <a id="u-fdee828a74"></a>L40 | `button:focus:not(:focus-visible)` |  | 1 |
| <a id="u-ffc9f0f48c"></a>L41 | `.glyphs` |  | 4 |
| <a id="u-6563ed4fb6"></a>L42–51 | `.icon` |  | 8 |

#### <a id="u-158990240e"></a>L53–115 · 顶栏

顶栏：左边头像和「缘缘农庄」连回主站，右边是余额胶囊、仓库、收件箱、手册和全屏几个圆按钮，按钮角上的数字是 `.top-badge`；安卓 APP 里和嵌在主页里时不显示全屏按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-87b6ebeff4"></a>L55–67 | `.topbar` |  | 11 |
| <a id="u-d711e5b18b"></a>L68 | `.brand` |  | 6 |
| <a id="u-af47b77d3d"></a>L69 | `.brand-back` |  | 4 |
| <a id="u-215e19a055"></a>L70 | `.brand:hover .brand-back` |  | 1 |
| <a id="u-624593fad7"></a>L71 | `.brand-logo` |  | 4 |
| <a id="u-317e069990"></a>L72 | `.brand-text` |  | 1 |
| <a id="u-6d34dd323a"></a>L73 | `.brand-text b` |  | 2 |
| <a id="u-20baf8cf20"></a>L74 | `.brand-text small` |  | 6 |
| <a id="u-31c6000e70"></a>L75 | `.topbar-right` |  | 3 |
| <a id="u-d48430a5d9"></a>L76–87 | `.balance-pill` |  | 10 |
| <a id="u-1b9d8fc4e0"></a>L88 | `.balance-pill b` |  | 2 |
| <a id="u-235b26c4c8"></a>L89–98 | `.top-btn` |  | 8 |
| <a id="u-cf8bf2d8e3"></a>L99 | `.top-btn > span` |  | 1 |
| <a id="u-d0a9d2d253"></a>L100 | `.top-btn:hover` |  | 2 |
| <a id="u-84f51dcca5"></a>L101–112 | `.top-badge` |  | 10 |
| <a id="u-84620e7a9a"></a>L113 | `.top-badge:is(:empty, [hidden])` |  | 1 |
| <a id="u-eb79fe156f"></a>L114 | `.top-badge.is-hot` |  | 2 |
| <a id="u-ecc499e250"></a>L115 | `:is(.in-app, .in-host) .fullscreen-btn` |  | 1 |

#### <a id="u-f52daf2014"></a>L117–142 · 导航：电脑在顶栏中间，手机和竖着的平板在底下

六个页签的导航：电脑上悬在顶栏中间，选中的底色块 `.tab-glide` 按 `--at` 滑到当前那一格。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4a8550f20f"></a>L119–128 | `.tab-bar` |  | 8 |
| <a id="u-0337dc5833"></a>L129 | `.tab-link` |  | 9 |
| <a id="u-9b2d167e62"></a>L130 | `.tab-link > span` |  | 1 |
| <a id="u-a25e88c655"></a>L131 | `.tab-link:hover` |  | 1 |
| <a id="u-d90fcce7aa"></a>L132 | `.tab-link.is-active` |  | 2 |
| <a id="u-7dd619bc2f"></a>L133 | `.tab-link .icon` |  | 1 |
| <a id="u-05309c0d36"></a>L134 | `.tab-link.is-active .icon` |  | 1 |
| <a id="u-b3358d9878"></a>L135–141 | `.tab-glide` |  | 5 |
| <a id="u-9b9e74f3c2"></a>L142 | `.tab-glide::before` |  | 5 |

#### <a id="u-fcf74e19b7"></a>L144–158 · 滚动区

正文滚动区：每块内容最宽 1240 像素居中；换页时带 `is-fresh`，前几块依次升起；`.cols`、`.stack`、`.side` 是两栏和竖排的布局，还有载入时的进度条位置。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-88a3c9d916"></a>L146 | `.workspace` |  | 6 |
| <a id="u-e1d4942ec0"></a>L147 | `.workspace > *` |  | 2 |
| <a id="u-a804e4c847"></a>L148 | `.workspace.is-fresh > *` |  | 1 |
| <a id="u-54295bc14b"></a>L149 | `.workspace.is-fresh > :nth-child(2)` |  | 1 |
| <a id="u-726d1052a9"></a>L150 | `.workspace.is-fresh > :nth-child(3)` |  | 1 |
| <a id="u-8ca9c571a4"></a>L151 | `@keyframes rise` |  | 1 条子规则 |
| <a id="u-920f7c6a5f"></a>L151 | `from` | `@keyframes rise` | 2 |
| <a id="u-d2b4db4154"></a>L152 | `.farm-loading` |  | 5 |
| <a id="u-97de4558a3"></a>L153 | `.farm-loading .bar` |  | 1 |
| <a id="u-58eebdb46a"></a>L155 | `.cols` |  | 4 |
| <a id="u-962b113b11"></a>L156 | `.cols.is-wide` |  | 1 |
| <a id="u-ceb0e2ffde"></a>L157 | `.cols.is-even` |  | 1 |
| <a id="u-a96f082b2d"></a>L158 | `.stack, .side` |  | 3 |

#### <a id="u-53c5ed6427"></a>L160–188 · 按钮

按钮 `.btn`：普通、小号、整行宽，以及主要 `primary`、要处理 `warn`、镭射 `foil` 三种醒目的样子。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c245f433e1"></a>L162–178 | `.btn` |  | 15 |
| <a id="u-feee41148b"></a>L179 | `.btn:hover` |  | 1 |
| <a id="u-6f27034bbf"></a>L180 | `.btn:active` |  | 1 |
| <a id="u-78473f1318"></a>L181 | `.btn:disabled` |  | 2 |
| <a id="u-65c711b70c"></a>L182 | `.btn .icon` |  | 2 |
| <a id="u-f2800990e2"></a>L183 | `.btn.small` |  | 4 |
| <a id="u-cfc09c269e"></a>L184 | `.btn.wide` |  | 3 |
| <a id="u-e29c5d7f20"></a>L185 | `.btn.primary` |  | 4 |
| <a id="u-c2a260d09f"></a>L186 | `.btn.warn` |  | 4 |
| <a id="u-595206feca"></a>L187 | `.btn.foil` |  | 4 |
| <a id="u-b4cbb35cb7"></a>L188 | `.btn:is(.primary, .warn, .foil):not(:disabled):hover` |  | 1 |

#### <a id="u-4d0de0ce86"></a>L190–205 · 提示

屏幕下方居中的提示条，几条竖着排，出现和消失都有过渡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a619a90b0b"></a>L192 | `.toast-root` |  | 9 |
| <a id="u-74bde2c74d"></a>L193–203 | `.toast` |  | 9 |
| <a id="u-e1434ca6a1"></a>L204 | `.toast.is-out` |  | 2 |
| <a id="u-39af0afd9f"></a>L205 | `@keyframes toast-in` |  | 1 条子规则 |
| <a id="u-7c10831153"></a>L205 | `from` | `@keyframes toast-in` | 2 |

#### <a id="u-805d06bef8"></a>L207–233 · 窄屏

窄屏调整：901–1160 像素导航靠左、只留文字；1000 以下两栏并成一栏；760 以下顶栏和按钮改小、留出刘海，提示条移到顶栏下面。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a1e25db333"></a>L209–212 | `@media (min-width: 901px) and (max-width: 1160px)` |  | 2 条子规则 |
| <a id="u-c72eca9b2b"></a>L210 | `.tab-bar` | `@media (min-width: 901px) and (max-width: 1160px)` | 3 |
| <a id="u-c892d15034"></a>L211 | `.tab-link .icon, .brand-text small` | `@media (min-width: 901px) and (max-width: 1160px)` | 1 |
| <a id="u-13d45910e5"></a>L213–215 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-b21b9b6722"></a>L214 | `.cols, .cols.is-wide, .cols.is-even` | `@media (max-width: 1000px)` | 1 |
| <a id="u-cbe857fd3a"></a>L216–233 | `@media (max-width: 760px)` |  | 16 条子规则 |
| <a id="u-ffd1197fb6"></a>L217 | `.topbar` | `@media (max-width: 760px)` | 2 |
| <a id="u-43c2a3c9b3"></a>L218 | `.brand` | `@media (max-width: 760px)` | 1 |
| <a id="u-30c100ec11"></a>L219 | `.brand-back` | `@media (max-width: 760px)` | 1 |
| <a id="u-7425856c13"></a>L220 | `.brand-logo` | `@media (max-width: 760px)` | 3 |
| <a id="u-5fb0f965d7"></a>L221 | `.brand-text b` | `@media (max-width: 760px)` | 1 |
| <a id="u-cfe2ad7f52"></a>L222 | `.brand-text small` | `@media (max-width: 760px)` | 1 |
| <a id="u-67e9022089"></a>L223 | `.topbar-right` | `@media (max-width: 760px)` | 1 |
| <a id="u-295529635c"></a>L224 | `.balance-pill` | `@media (max-width: 760px)` | 4 |
| <a id="u-8633cc7421"></a>L225 | `.balance-pill b` | `@media (max-width: 760px)` | 1 |
| <a id="u-ec1104ca9e"></a>L226 | `.balance-pill .coin-mark` | `@media (max-width: 760px)` | 2 |
| <a id="u-f2042eceb3"></a>L227 | `.top-btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-a20f27dd83"></a>L228 | `.top-btn .icon` | `@media (max-width: 760px)` | 2 |
| <a id="u-e7e44e56d2"></a>L229 | `.fullscreen-btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-a22d98b22b"></a>L230 | `.workspace` | `@media (max-width: 760px)` | 1 |
| <a id="u-6a00950539"></a>L231 | `.workspace > *` | `@media (max-width: 760px)` | 1 |
| <a id="u-1091c4ad20"></a>L232 | `.cols, .stack, .side` | `@media (max-width: 760px)` | 1 |

#### <a id="u-806bbac7b7"></a>L234–256 · 最窄的手机，顶栏只留头像

379 像素以下顶栏只留头像；900 以下导航移到屏幕底部，图标在上文字在下，选中的图标垫一块镭射色胶囊，并让出系统手势条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-be5c00ddbd"></a>L235–237 | `@media (max-width: 379px)` |  | 1 条子规则 |
| <a id="u-a217e163a2"></a>L236 | `.brand-text` | `@media (max-width: 379px)` | 1 |
| <a id="u-c863e81f4b"></a>L238–256 | `@media (max-width: 900px)` |  | 6 条子规则 |
| <a id="u-f9687b57c6"></a>L239 | `:root` | `@media (max-width: 900px)` | 1 |
| <a id="u-62023c0795"></a>L240–251 | `.tab-bar` | `@media (max-width: 900px)` | 10 |
| <a id="u-41d94e702f"></a>L252 | `.tab-link` | `@media (max-width: 900px)` | 5 |
| <a id="u-7dc96617eb"></a>L253 | `.tab-link.is-active .icon` | `@media (max-width: 900px)` | 1 |
| <a id="u-958f7746ed"></a>L254 | `.tab-glide::before` | `@media (max-width: 900px)` | 6 |
| <a id="u-0e44ddb94c"></a>L255 | `.toast-root` | `@media (max-width: 900px)` | 3 |

#### <a id="u-43801ee9bc"></a>L257–266 · 横屏手机高度很紧，导航只留文字

900 像素以下又很矮（横屏手机）时，底部导航只留文字、变矮；系统设了减少动态效果就关掉全部动画和过渡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8ac5689a26"></a>L258–263 | `@media (max-width: 900px) and (max-height: 560px)` |  | 4 条子规则 |
| <a id="u-20c111a59c"></a>L259 | `:root` | `@media (max-width: 900px) and (max-height: 560px)` | 1 |
| <a id="u-61e9db5f08"></a>L260 | `.tab-link .icon` | `@media (max-width: 900px) and (max-height: 560px)` | 1 |
| <a id="u-9b64b3b42a"></a>L261 | `.tab-link.is-active` | `@media (max-width: 900px) and (max-height: 560px)` | 1 |
| <a id="u-20614b4e90"></a>L262 | `.tab-glide::before` | `@media (max-width: 900px) and (max-height: 560px)` | 2 |
| <a id="u-103f0de1e9"></a>L264–266 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-f387f3ff1c"></a>L265 | `*, ::before, ::after` | `@media (prefers-reduced-motion: reduce)` | 2 |

### `public/_v024/minigames/pass/farm/css/pages.css` <a id="f-ab212943ff"></a>

> 农庄各页自己的样式：总览的产业卡和庄务、加工台的流水线、客栈的客人和菜单、好友。

- 类型 css · 132 行 · 9,517 字节 · blob `c9c064143f` · 解析：postcss · 索引单元 121
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-c00a308620"></a>L1 · 各页自己的部分：总览的产业卡和庄务、加工台的流水线、客栈的桌位和菜单、好友。

各页自己的样式文件，开头这行只是说明里面有哪几部分。

#### <a id="u-79b14cf166"></a>L3–19 · 总览

总览页的四张产业卡：整张可点进对应页面，左上角一小条产业色，中间一行大字说现在该做什么，下面是格子和按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7591914ae3"></a>L5 | `.boards` |  | 4 |
| <a id="u-291b00e852"></a>L6 | `.cols.is-wide` |  | 1 |
| <a id="u-adcd43d8b3"></a>L7 | `.board` |  | 9 |
| <a id="u-847e5292b4"></a>L8 | `.board::before` |  | 7 |
| <a id="u-5668284df7"></a>L9 | `.board-open` |  | 4 |
| <a id="u-3851161c93"></a>L10 | `.board:has(.board-open:hover)` |  | 1 |
| <a id="u-1d1f83e6e1"></a>L11 | `.board > :not(.board-open)` |  | 2 |
| <a id="u-6ab555bde6"></a>L12 | `.board .btn` |  | 1 |
| <a id="u-82a844164f"></a>L13 | `.board header` |  | 4 |
| <a id="u-2d3f396c72"></a>L14 | `.board header b` |  | 2 |
| <a id="u-23f8fdbde5"></a>L15 | `.board header span` |  | 3 |
| <a id="u-12c55f7288"></a>L16 | `.board > strong` |  | 5 |
| <a id="u-3db657d75c"></a>L17 | `.board footer` |  | 6 |
| <a id="u-66fb4e7830"></a>L18 | `.board footer small` |  | 3 |
| <a id="u-7f55f728ca"></a>L19 | `.board footer small b` |  | 2 |

#### <a id="u-7aec1208f5"></a>L20–39 · 一格一块地、一个栏、一单或一桌

产业卡里的一排小格子：一格代表一块地、一个栏、一单或一桌，可收是绿色、要处理是黄黑斜纹、进行中是灰；后面是今日庄务的列表和全部做完的奖励栏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5e3b60409e"></a>L21 | `.cells` |  | 2 |
| <a id="u-a085dc3760"></a>L22 | `.cells i` |  | 5 |
| <a id="u-36100711eb"></a>L23 | `.cells .is-busy` |  | 1 |
| <a id="u-0f6a1376cd"></a>L24 | `.cells .is-ready` |  | 1 |
| <a id="u-46224bd7ba"></a>L25 | `.cells .is-issue` |  | 1 |
| <a id="u-95c2aa8602"></a>L27 | `.task-list` |  | 2 |
| <a id="u-91ac7ba0e3"></a>L28 | `.task` |  | 4 |
| <a id="u-7855e5f036"></a>L29 | `.task .bar` |  | 2 |
| <a id="u-2d1d315c36"></a>L30 | `.task-copy` |  | 2 |
| <a id="u-56843cd375"></a>L31 | `.task-copy b` |  | 1 |
| <a id="u-ea297c62a0"></a>L32 | `.task-copy small` |  | 2 |
| <a id="u-215653add0"></a>L33 | `.task-side` |  | 3 |
| <a id="u-1eee78de0d"></a>L34 | `.task-side em` |  | 3 |
| <a id="u-a7eb801757"></a>L35 | `.task.is-done .bar i` |  | 1 |
| <a id="u-ef9d309ec2"></a>L36 | `.task-got` |  | 2 |
| <a id="u-52d52ac559"></a>L37 | `.task-bonus` |  | 7 |
| <a id="u-bcc21e2e60"></a>L38 | `.task-bonus > span` |  | 1 |
| <a id="u-15ac778542"></a>L39 | `.task-bonus small` |  | 2 |

#### <a id="u-4722ecf648"></a>L41–48 · 加工台

加工台「正在做」：左边原料、右边成品，各一张大图加名字和数量。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-390b259b8b"></a>L43 | `.flow` |  | 4 |
| <a id="u-e942178c07"></a>L44 | `.flow-end` |  | 5 |
| <a id="u-897c6f5cf5"></a>L45 | `.flow-end b` |  | 1 |
| <a id="u-9ceb8aca02"></a>L46 | `.flow-end small` |  | 2 |
| <a id="u-fbe9c360ab"></a>L47 | `.flow-art` |  | 7 |
| <a id="u-2b7d4df0e1"></a>L48 | `.flow-art :is(img, svg)` |  | 2 |

#### <a id="u-1388f5322f"></a>L49–53 · 传送带：斜箭头一直往右走

原料和成品之间的传送带：斜箭头不停往右走，两头淡出；下面一行是品质标签和剩余时间。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e901bc0a91"></a>L50 | `.flow-belt` |  | 7 |
| <a id="u-de2371e995"></a>L51 | `@keyframes belt` |  | 2 条子规则 |
| <a id="u-9da65eae13"></a>L51 | `from` | `@keyframes belt` | 1 |
| <a id="u-78f8a55916"></a>L51 | `to` | `@keyframes belt` | 1 |
| <a id="u-1f3625b947"></a>L52 | `.running-line` |  | 4 |
| <a id="u-44f91965d3"></a>L53 | `.running-line > b` |  | 2 |

#### <a id="u-e843bad164"></a>L55–97 · 客栈

客栈页：开张横条 `.shift`；客人卡 `.guest` 左边是立绘、右边是要什么和倒计时，下面一排能横着滑的菜 `.serves`；菜单格子 `.dish`，缺料的变淡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-682706e137"></a>L57 | `.shift` |  | 4 |
| <a id="u-319c6a8cd7"></a>L58 | `.shift p` |  | 2 |
| <a id="u-bb7f0cfa45"></a>L59 | `.shift .btn` |  | 3 |
| <a id="u-97de10da98"></a>L60 | `.shift .bar` |  | 1 |
| <a id="u-f5677c3588"></a>L61 | `.shift-count` |  | 2 |
| <a id="u-2fe1677427"></a>L62 | `.shift-count small` |  | 2 |
| <a id="u-78bcc5c7aa"></a>L64 | `.guests` |  | 3 |
| <a id="u-1c1ac23b9f"></a>L65 | `.guest` |  | 11 |
| <a id="u-83fab762c2"></a>L66 | `.guest > .unit-no` |  | 4 |
| <a id="u-ce78ef8fff"></a>L67 | `.guest.is-empty` |  | 6 |
| <a id="u-2f0a13a41b"></a>L68 | `.guest-photo` |  | 6 |
| <a id="u-07f2f8d97a"></a>L69 | `.guest-copy` |  | 4 |
| <a id="u-27b7169e59"></a>L70 | `.guest-copy header` |  | 3 |
| <a id="u-e7be5168c6"></a>L71 | `.guest-copy header b` |  | 1 |
| <a id="u-d84c63efd5"></a>L72 | `.guest-copy p` |  | 2 |
| <a id="u-b048f0817a"></a>L73 | `.guest-copy p span` |  | 2 |
| <a id="u-ed6b6e069a"></a>L74 | `.guest-copy .guest-pay` |  | 5 |
| <a id="u-9d10a48e95"></a>L75 | `.guest-pay .price` |  | 1 |
| <a id="u-45947d4b1c"></a>L76 | `.guest-time` |  | 4 |
| <a id="u-2ddd2aa6bf"></a>L77 | `.guest-time b` |  | 2 |
| <a id="u-27f562ec53"></a>L78 | `.guest.is-eating` |  | 1 |
| <a id="u-05cfc62949"></a>L79 | `.guest.is-eating .bar i` |  | 1 |
| <a id="u-e8c6e87bc1"></a>L80 | `.serves` |  | 8 |
| <a id="u-40cd7f58ed"></a>L81 | `.serves:empty` |  | 1 |
| <a id="u-e0d6bfff4a"></a>L82 | `.serve` |  | 10 |
| <a id="u-9e1e241bfe"></a>L83 | `.serve:not(:disabled):hover` |  | 1 |
| <a id="u-cb9247c7e5"></a>L84 | `.serve:active` |  | 1 |
| <a id="u-c48bfacc1a"></a>L85 | `.serve:disabled` |  | 1 |
| <a id="u-6db46f5ff4"></a>L86 | `.serve b` |  | 2 |
| <a id="u-e3b8678378"></a>L87 | `.serve > small` |  | 5 |
| <a id="u-6198027c9c"></a>L88 | `.serve-art, .serve-art img` |  | 2 |
| <a id="u-45ea911713"></a>L89 | `.guest-short` |  | 8 |
| <a id="u-d591e75bcd"></a>L91 | `.dishes` |  | 3 |
| <a id="u-d72641b076"></a>L92 | `.dish` |  | 9 |
| <a id="u-b43a4d3d3e"></a>L93 | `.dish-art, .dish-art img` |  | 2 |
| <a id="u-ee32c3209f"></a>L94 | `.dish > b` |  | 1 |
| <a id="u-b77f657fe0"></a>L95 | `.dish > small` |  | 4 |
| <a id="u-ae0b3522d8"></a>L96 | `.dish footer` |  | 5 |
| <a id="u-eee90e4c72"></a>L97 | `.dish.is-short .dish-art` |  | 2 |

#### <a id="u-b3c6e58559"></a>L99–132 · 好友

好友页的农庄号一栏和加好友的输入框；后面是手机上各页的调整：产业卡、客人卡和菜单都收小，加工台原料的按钮单独占一行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fab92b3539"></a>L101 | `.farm-id` |  | 7 |
| <a id="u-48440446c7"></a>L102 | `.farm-id small` |  | 3 |
| <a id="u-1e96e0e3fa"></a>L103 | `.farm-id code` |  | 2 |
| <a id="u-bcf256467c"></a>L104 | `.friend-add` |  | 2 |
| <a id="u-e02ba4bb85"></a>L105 | `.friend-add input` |  | 8 |
| <a id="u-4c87408239"></a>L106 | `.friend-add input::placeholder` |  | 1 |
| <a id="u-dcfe0a2194"></a>L108–132 | `@media (max-width: 760px)` |  | 23 条子规则 |
| <a id="u-ddc5f5753b"></a>L109 | `.boards` | `@media (max-width: 760px)` | 1 |
| <a id="u-4f16d94438"></a>L110 | `.board` | `@media (max-width: 760px)` | 3 |
| <a id="u-da792cb29f"></a>L111 | `.board header` | `@media (max-width: 760px)` | 1 |
| <a id="u-578e12d77e"></a>L112 | `.board header .icon` | `@media (max-width: 760px)` | 2 |
| <a id="u-87b329a27a"></a>L113 | `.board header span` | `@media (max-width: 760px)` | 1 |
| <a id="u-8f4f9416c3"></a>L114 | `.board > strong` | `@media (max-width: 760px)` | 1 |
| <a id="u-7d174cc85a"></a>L115 | `.board footer` | `@media (max-width: 760px)` | 3 |
| <a id="u-565c903213"></a>L116 | `.board footer small` | `@media (max-width: 760px)` | 1 |
| <a id="u-51356ff25f"></a>L117 | `.cells` | `@media (max-width: 760px)` | 1 |
| <a id="u-fa8e2f5eba"></a>L118 | `.cells i` | `@media (max-width: 760px)` | 2 |
| <a id="u-d09da03942"></a>L119 | `.flow-art` | `@media (max-width: 760px)` | 2 |
| <a id="u-654ceea865"></a>L120 | `.flow-art :is(img, svg)` | `@media (max-width: 760px)` | 2 |
| <a id="u-520da2fba8"></a>L121 | `.row.is-raw` | `@media (max-width: 760px)` | 1 |
| <a id="u-d30337f548"></a>L122 | `.row.is-raw .row-actions` | `@media (max-width: 760px)` | 1 |
| <a id="u-951f7e68e4"></a>L123 | `.row.is-raw .btn` | `@media (max-width: 760px)` | 1 |
| <a id="u-83f353ff6d"></a>L124 | `.shift .btn` | `@media (max-width: 760px)` | 3 |
| <a id="u-8ca73dea4b"></a>L125 | `.guests` | `@media (max-width: 760px)` | 2 |
| <a id="u-a08c3917a7"></a>L126 | `.guest` | `@media (max-width: 760px)` | 3 |
| <a id="u-8da9797559"></a>L127 | `.serves` | `@media (max-width: 760px)` | 3 |
| <a id="u-238e66e06e"></a>L128 | `.serve` | `@media (max-width: 760px)` | 1 |
| <a id="u-b130a38e83"></a>L129 | `.guest.is-empty` | `@media (max-width: 760px)` | 1 |
| <a id="u-c5de07a5d1"></a>L130 | `.guest-photo` | `@media (max-width: 760px)` | 2 |
| <a id="u-77f6323753"></a>L131 | `.dishes` | `@media (max-width: 760px)` | 2 |

### `public/_v024/minigames/pass/farm/css/parts.css` <a id="f-31f1da38ff"></a>

> 农庄各页共用的零件：海报、面板、标签、进度条、选择条、格子卡、列表行和升级面板。

- 类型 css · 217 行 · 13,153 字节 · blob `c36cb1af86` · 解析：postcss · 索引单元 166
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-686b5b60ee"></a>L1 · 各页共用的零件：海报、面板、标签、进度条、格子卡、选择条、行、升级面板。

各页共用零件的样式文件，开头这行只是说明里面有哪几部分。

#### <a id="u-403b451da8"></a>L3–24 · 海报

页头海报：六个页面各有自己的底色 `--coat` 和脸的高度 `--face`，底色上叠高光和斜向镭射；`.poster` 分成画面和下面的黑色数字栏两行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-caf3b86c6b"></a>L5 | `[data-page="overview"]` |  | 2 |
| <a id="u-033054dec6"></a>L6 | `[data-page="farm"]` |  | 2 |
| <a id="u-91b5d26637"></a>L7 | `[data-page="ranch"]` |  | 2 |
| <a id="u-25697a9ee0"></a>L8 | `[data-page="process"]` |  | 2 |
| <a id="u-82828a0533"></a>L9 | `[data-page="inn"]` |  | 2 |
| <a id="u-4349bc0cdb"></a>L10 | `[data-page="friends"]` |  | 2 |
| <a id="u-1205bf2ee3"></a>L12–24 | `.poster` |  | 8 |

#### <a id="u-9a54c35fef"></a>L25–52 · 右边一块斜切的画框放人物，左边沿着斜边印一条斜纹。--face 是脸在画里的高度

海报右边斜切的画框、画框左沿的斜纹、值守干员的竖条，以及左边的标签、标题、副标题和底下的数字栏、经验条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-df3dc54ead"></a>L26–27 | `.poster-print, .poster-cast` |  | 7 |
| <a id="u-64df39ed6e"></a>L28 | `.poster-print` |  | 4 |
| <a id="u-31778eb0fa"></a>L29 | `.poster-cast` |  | 1 |
| <a id="u-8ab36587e1"></a>L30 | `.poster-cast img` |  | 8 |
| <a id="u-fc1b6a0774"></a>L31–42 | `.poster-duty` |  | 10 |
| <a id="u-c4bbb3dea0"></a>L43 | `.poster-copy` |  | 3 |
| <a id="u-bd8149f0d9"></a>L44 | `.poster-tag` |  | 6 |
| <a id="u-af078cb76a"></a>L45 | `.poster h1` |  | 3 |
| <a id="u-8531dbdc60"></a>L46 | `.poster p` |  | 1 |
| <a id="u-ba1b591d1b"></a>L47 | `.poster-foot` |  | 6 |
| <a id="u-c88e824772"></a>L48 | `.poster-foot > span` |  | 6 |
| <a id="u-83d46e94d1"></a>L49 | `.poster-foot > span:first-of-type` |  | 1 |
| <a id="u-524c0aef81"></a>L50 | `.poster-foot small` |  | 2 |
| <a id="u-233fb5a27c"></a>L51 | `.poster-foot b` |  | 2 |
| <a id="u-9ebf91fa0b"></a>L52 | `.poster-xp` |  | 5 |

#### <a id="u-9efd32bac9"></a>L54–97 · 面板和小零件

面板 `.panel` 和小零件：切角标签 `.tag`、带金币的价钱 `.price`、进度条 `.bar`、什么都没有时的 `.empty`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2e8408d3bc"></a>L56 | `.panel` |  | 5 |
| <a id="u-08ea1b3547"></a>L57 | `.panel-head` |  | 5 |
| <a id="u-4fb2d5bfd5"></a>L58 | `.panel-head h2, .shift h2` |  | 3 |
| <a id="u-76055eb4a5"></a>L59 | `.panel-meta` |  | 3 |
| <a id="u-04d6929014"></a>L60 | `.panel-actions` |  | 3 |
| <a id="u-4e1893dcd6"></a>L61 | `.panel-text` |  | 1 |
| <a id="u-ce1d84187f"></a>L63–73 | `.tag` |  | 9 |
| <a id="u-65d5d31416"></a>L74 | `.tag.is-ready` |  | 2 |
| <a id="u-269b25de0e"></a>L75 | `[data-theme="dark"] .tag.is-ready` |  | 1 |
| <a id="u-c116e7a82d"></a>L76 | `.tag.is-issue` |  | 2 |
| <a id="u-f09aedfb9a"></a>L77 | `.tag.is-gold` |  | 2 |
| <a id="u-c4daacdbc5"></a>L78 | `.tag.is-blue` |  | 2 |
| <a id="u-412616ddfb"></a>L79 | `.tag.is-pink` |  | 2 |
| <a id="u-d17ec64df7"></a>L80 | `.tags` |  | 3 |
| <a id="u-8e3eee9011"></a>L81 | `.tags:empty` |  | 1 |
| <a id="u-a3850b06a2"></a>L83 | `.price` |  | 5 |
| <a id="u-78a83e5114"></a>L84 | `.price .coin-mark` |  | 2 |
| <a id="u-273f0204be"></a>L85 | `.btn .price` |  | 1 |
| <a id="u-ee8fcd9d17"></a>L87 | `.bar` |  | 4 |
| <a id="u-34065f51f5"></a>L88 | `.bar i` |  | 5 |
| <a id="u-c9893397f4"></a>L89 | `.bar.is-foil` |  | 2 |
| <a id="u-dd0d83b4a9"></a>L90 | `.bar.is-foil i` |  | 2 |
| <a id="u-47fc4b4334"></a>L91 | `.bar.is-busy` |  | 2 |
| <a id="u-32e3f76afc"></a>L92 | `@keyframes flow` |  | 1 条子规则 |
| <a id="u-5e7330a64d"></a>L92 | `to` | `@keyframes flow` | 1 |
| <a id="u-94e964c5db"></a>L94 | `.empty` |  | 6 |
| <a id="u-824f6a2321"></a>L95 | `.empty .icon` |  | 4 |
| <a id="u-abef367b4a"></a>L96 | `.empty b` |  | 2 |
| <a id="u-bd6f38375e"></a>L97 | `.empty span` |  | 1 |

#### <a id="u-c768adfdb8"></a>L99–111 · 种子、幼崽的选择条

种子、幼崽和鱼苗的选择条：一排能横着滑的小卡，选中的加黑边和右上角的折角，没解锁的变淡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8f53665305"></a>L101 | `.pick-row` |  | 8 |
| <a id="u-281411d5db"></a>L102 | `.pick-row::-webkit-scrollbar` |  | 1 |
| <a id="u-1abbd515d9"></a>L103 | `.pick` |  | 9 |
| <a id="u-b0598e915c"></a>L104 | `.pick:not(:disabled):hover` |  | 1 |
| <a id="u-04014b91c3"></a>L105 | `.pick b` |  | 1 |
| <a id="u-cda574309b"></a>L106 | `.pick small` |  | 2 |
| <a id="u-c52f8f770f"></a>L107 | `.pick .price` |  | 1 |
| <a id="u-79b5ba2062"></a>L108 | `.pick.is-on` |  | 2 |
| <a id="u-ab7ef247fd"></a>L109 | `.pick.is-on::after` |  | 7 |
| <a id="u-7d0055e4dc"></a>L110 | `.pick:disabled > *` |  | 1 |
| <a id="u-85875df0c7"></a>L111 | `.pick-art, .pick-art img` |  | 2 |

#### <a id="u-72af312522"></a>L113–126 · 格子卡

田、栏、塘共用的格子卡：上半是画面、大号编号和状态标签，右上角可清空，下面是名字、倒计时、进度条和按钮；可收的描绿边，图踩着底边轻轻伸缩。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2253ed29cf"></a>L115 | `.units` |  | 3 |
| <a id="u-4cb6f1a1a0"></a>L116 | `.units + .units` |  | 1 |
| <a id="u-b134628136"></a>L117 | `.unit` |  | 9 |
| <a id="u-4497ecc5c9"></a>L118 | `.unit > :not(.unit-scene)` |  | 1 |
| <a id="u-38b48ca8a8"></a>L119 | `.unit > .btn` |  | 2 |
| <a id="u-6ca0af5906"></a>L120 | `.unit-scene` |  | 6 |
| <a id="u-82dff4b82d"></a>L121 | `.unit-scene .tag` |  | 3 |
| <a id="u-70a87d2161"></a>L122 | `.unit-no` |  | 7 |
| <a id="u-64700c2458"></a>L123 | `.unit-clear` |  | 10 |
| <a id="u-21d2785af8"></a>L124 | `.unit-clear:hover` |  | 1 |
| <a id="u-2cc8e711fb"></a>L125 | `.unit-clear .icon` |  | 2 |
| <a id="u-bee5c239a9"></a>L126 | `.unit-art` |  | 4 |

#### <a id="u-1238918df1"></a>L127–129 · 脚下的影子，图是抠出来的，自己不带

格子卡里那张图下面的一团影子，让抠出来的植株和动物踩在地上；图标不加。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-7c7c912427"></a>L128 | `.unit-art:not(.icon)::before` |  | 6 |
| <a id="u-6b16f392b0"></a>L129 | `.unit-art img` |  | 1 |

#### <a id="u-9d8ddcfde3"></a>L130–145 · 鱼在水里游，没有影子

鱼塘的格子卡：鱼居中、没有脚下的影子，背景加一层水色；能起网时仍是绿色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-04af3f6c7f"></a>L131 | `.unit[data-pond-index] .unit-art::before` |  | 1 |
| <a id="u-954726f34f"></a>L132 | `.unit[data-pond-index] .unit-scene` |  | 3 |
| <a id="u-de7c5fafa0"></a>L133 | `.unit-art img` |  | 2 |
| <a id="u-68e2ca822c"></a>L134 | `.icon.unit-art` |  | 1 |
| <a id="u-731e430cb2"></a>L135 | `.unit-art.is-faint` |  | 1 |
| <a id="u-3409c4c9a2"></a>L136 | `.unit-copy` |  | 2 |
| <a id="u-9b37b81bac"></a>L137 | `.unit-copy b` |  | 1 |
| <a id="u-9ca3689453"></a>L138 | `.unit-copy span` |  | 3 |
| <a id="u-122e140e92"></a>L139 | `.unit-copy small` |  | 3 |
| <a id="u-91490290f0"></a>L140 | `.unit-wait` |  | 4 |
| <a id="u-e6dbdd5a8a"></a>L141 | `.unit.is-ready` |  | 1 |
| <a id="u-084ae55917"></a>L142 | `.unit.is-ready .unit-scene` |  | 1 |
| <a id="u-3ed8c47a03"></a>L143 | `.unit.is-ready .unit-art` |  | 1 |
| <a id="u-69546f5ed7"></a>L144 | `.unit.is-ready .bar i` |  | 1 |
| <a id="u-5e04d39f74"></a>L145 | `@keyframes ripe` |  | 1 条子规则 |
| <a id="u-73e034d92e"></a>L145 | `50%` | `@keyframes ripe` | 1 |

#### <a id="u-4ec92a869f"></a>L146–157 · 出了毛病：顶上一道警示斜纹

要处理的格子：黄边，画面底下一道黄黑警示斜纹；后面是空格子的虚线样子和扩建卡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-66024565b2"></a>L147 | `.unit.is-issue` |  | 1 |
| <a id="u-b91220c0ec"></a>L148 | `.unit.is-issue .unit-scene` |  | 1 |
| <a id="u-f134abad4e"></a>L149 | `.unit.is-issue .bar i` |  | 1 |
| <a id="u-8392ed99d0"></a>L150 | `.unit.is-empty` |  | 2 |
| <a id="u-473b455cff"></a>L151 | `.unit.is-empty .unit-scene` |  | 1 |
| <a id="u-99f2168250"></a>L152 | `.unit.is-build` |  | 7 |
| <a id="u-59f31ade37"></a>L153 | `button.unit.is-build:not(:disabled):hover` |  | 1 |
| <a id="u-a71490304a"></a>L154 | `.unit.is-build > .icon` |  | 3 |
| <a id="u-61d31385bb"></a>L155 | `.unit.is-build small` |  | 2 |
| <a id="u-1ee7995bee"></a>L156 | `.unit-building` |  | 3 |
| <a id="u-c24007ef3a"></a>L157 | `.unit-building .icon` |  | 2 |

#### <a id="u-29d4d6de8f"></a>L159–178 · 一行一条的列表

仓库、排队、原料、好友共用的一行一条的列表：图、名字和数量、按钮；还有半成品包装图和圆头像的样子。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b29d69f4b5"></a>L161 | `.rows > .row + .row` |  | 1 |
| <a id="u-8ca1d9a8fd"></a>L162 | `.row` |  | 4 |
| <a id="u-f83f882689"></a>L163 | `.rows > .row:first-child` |  | 1 |
| <a id="u-ff736a7bc1"></a>L164 | `.rows > .row:last-child` |  | 1 |
| <a id="u-66682a00d9"></a>L165 | `.row-no` |  | 3 |
| <a id="u-82e84ce936"></a>L166 | `.row-art` |  | 7 |
| <a id="u-45e3890c9f"></a>L167 | `.row-art :is(img, svg)` |  | 2 |
| <a id="u-5b28ebc8ca"></a>L168 | `.is-pack svg` |  | 3 |
| <a id="u-e22629d774"></a>L169 | `.is-pack text` |  | 1 |
| <a id="u-e1ba62504f"></a>L170 | `.row-copy` |  | 4 |
| <a id="u-d2e7c1746d"></a>L171 | `.row-copy b` |  | 2 |
| <a id="u-61cefef60f"></a>L172 | `.row-copy em` |  | 3 |
| <a id="u-f11ddb16b5"></a>L173 | `.row-copy small, .row-actions small` |  | 2 |
| <a id="u-8eb02dc619"></a>L174 | `.row-copy > .price` |  | 1 |
| <a id="u-8cacec1cf5"></a>L175 | `.row-actions` |  | 4 |
| <a id="u-6b1cb31f68"></a>L176 | `.row-time` |  | 3 |
| <a id="u-fa6f2bf949"></a>L177 | `.avatar` |  | 11 |
| <a id="u-4455e68cdf"></a>L178 | `.avatar img` |  | 5 |

#### <a id="u-621ad6faa1"></a>L180–217 · 升级面板

升级面板的五格等级、加成数字和条件说明；最后是手机上海报、面板、选择条和格子卡的收小版。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-abface2b0a"></a>L182 | `.level-cells` |  | 4 |
| <a id="u-b9196de1d2"></a>L183 | `.level-cells i` |  | 3 |
| <a id="u-c1bbea6892"></a>L184 | `.level-cells .is-on` |  | 1 |
| <a id="u-53278f9e95"></a>L185 | `.facts` |  | 2 |
| <a id="u-b1d0d19582"></a>L186 | `.facts > div` |  | 1 |
| <a id="u-acba4b7754"></a>L187 | `.facts > div + div` |  | 2 |
| <a id="u-6a38c3b119"></a>L188 | `.facts dt` |  | 2 |
| <a id="u-bae6c376e5"></a>L189 | `.facts dd` |  | 2 |
| <a id="u-49a447c0a1"></a>L190 | `.upgrade-need` |  | 7 |
| <a id="u-b832e3483e"></a>L191 | `.upgrade-need .icon` |  | 2 |
| <a id="u-3b0b946a16"></a>L192 | `.upgrade-need.is-short` |  | 1 |
| <a id="u-fb7ac32644"></a>L194–217 | `@media (max-width: 760px)` |  | 22 条子规则 |
| <a id="u-b9b8bbe371"></a>L195 | `.poster` | `@media (max-width: 760px)` | 2 |
| <a id="u-274aef3c5a"></a>L196 | `.poster-copy` | `@media (max-width: 760px)` | 1 |
| <a id="u-25f4d31036"></a>L197 | `.poster h1` | `@media (max-width: 760px)` | 2 |
| <a id="u-f0ac82952e"></a>L198 | `.poster p` | `@media (max-width: 760px)` | 1 |
| <a id="u-532c468185"></a>L199 | `.poster-print, .poster-cast` | `@media (max-width: 760px)` | 3 |
| <a id="u-f537db3a5d"></a>L200 | `.poster-print` | `@media (max-width: 760px)` | 3 |
| <a id="u-d7a784c8d9"></a>L201 | `.poster-duty` | `@media (max-width: 760px)` | 2 |
| <a id="u-df029b90b0"></a>L202 | `.poster-foot` | `@media (max-width: 760px)` | 1 |
| <a id="u-a33aa881f1"></a>L203 | `.poster-foot > span` | `@media (max-width: 760px)` | 4 |
| <a id="u-f23f886f57"></a>L204 | `.poster-foot b` | `@media (max-width: 760px)` | 1 |
| <a id="u-5c09f037ac"></a>L205 | `.panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-34c8a03e3e"></a>L206 | `.panel-head` | `@media (max-width: 760px)` | 1 |
| <a id="u-07d9ed5aed"></a>L207 | `.panel-head h2, .shift h2` | `@media (max-width: 760px)` | 1 |
| <a id="u-7299c1f179"></a>L208 | `.pick-row` | `@media (max-width: 760px)` | 4 |
| <a id="u-f755de2c57"></a>L209 | `.pick` | `@media (max-width: 760px)` | 1 |
| <a id="u-22a02b5183"></a>L210 | `.pick-art, .pick-art img` | `@media (max-width: 760px)` | 2 |
| <a id="u-d4d05fc0ba"></a>L211 | `.units` | `@media (max-width: 760px)` | 2 |
| <a id="u-7a3d638334"></a>L212 | `.units + .units` | `@media (max-width: 760px)` | 1 |
| <a id="u-b088d8bbff"></a>L213 | `.unit > :not(.unit-scene)` | `@media (max-width: 760px)` | 1 |
| <a id="u-7c92788236"></a>L214 | `.unit` | `@media (max-width: 760px)` | 1 |
| <a id="u-8b9cf008f1"></a>L215 | `.unit-scene` | `@media (max-width: 760px)` | 1 |
| <a id="u-8e48fdf26b"></a>L216 | `.unit-art` | `@media (max-width: 760px)` | 2 |

### `public/_v024/minigames/pass/farm/css/sheets.css` <a id="f-4d800814a5"></a>

> 农庄的弹层：仓库、收件箱和玩法手册。

- 类型 css · 44 行 · 3,631 字节 · blob `d346464752` · 解析：postcss · 索引单元 41
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

#### <a id="u-daf2f402f2"></a>L1–44 · 弹层：仓库、收件箱、玩法手册。手机从底下升起来，电脑从右边滑出来。

整个弹层：半透明背景、从右边滑出（手机从底下升起）的抽屉、顶上一条镭射色、标题和关闭按钮，以及仓库的分类标签、游商收购框和玩法手册的排版；已经打开时重画不再播动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-03db6b1ca9"></a>L3 | `.scrim` |  | 7 |
| <a id="u-b360f44f17"></a>L4 | `.sheet` |  | 7 |
| <a id="u-b4a11d2b36"></a>L5 | `.sheet.is-wide` |  | 1 |
| <a id="u-5070a7e987"></a>L6 | `.is-open :is(.scrim, .sheet)` |  | 1 |
| <a id="u-eae0bc1c39"></a>L7 | `@keyframes scrim-in` |  | 1 条子规则 |
| <a id="u-1b970e4757"></a>L7 | `from` | `@keyframes scrim-in` | 1 |
| <a id="u-d6694357e7"></a>L8 | `@keyframes sheet-side` |  | 1 条子规则 |
| <a id="u-e3b54e3ca2"></a>L8 | `from` | `@keyframes sheet-side` | 1 |
| <a id="u-41cab4e2a1"></a>L9 | `@keyframes sheet-up` |  | 1 条子规则 |
| <a id="u-c5cd07ac89"></a>L9 | `from` | `@keyframes sheet-up` | 1 |
| <a id="u-f9202449fd"></a>L10 | `.sheet-head` |  | 7 |
| <a id="u-e79cb5cda2"></a>L11 | `.sheet-head::before` |  | 5 |
| <a id="u-b6e7b54509"></a>L12 | `.sheet-head h2` |  | 2 |
| <a id="u-3b7b13b5d5"></a>L13 | `.sheet-head span` |  | 2 |
| <a id="u-7718b523db"></a>L14 | `.sheet-close` |  | 10 |
| <a id="u-8bb1076f93"></a>L15 | `.sheet-close:hover` |  | 1 |
| <a id="u-e1c24edceb"></a>L16 | `.sheet-body` |  | 5 |
| <a id="u-ea0cbababe"></a>L17 | `.sheet-note` |  | 5 |
| <a id="u-9decf92f8d"></a>L19 | `.chips` |  | 3 |
| <a id="u-18e71b4c36"></a>L20 | `.chip` |  | 7 |
| <a id="u-7dc8612693"></a>L21 | `.chip[aria-pressed="true"]` |  | 4 |
| <a id="u-3d8600a623"></a>L23 | `.merchant` |  | 7 |
| <a id="u-b9296accd9"></a>L24 | `.merchant > b` |  | 1 |
| <a id="u-575492d790"></a>L25 | `.merchant > span` |  | 3 |
| <a id="u-3b446eb247"></a>L26 | `.merchant > :is(.rows, p)` |  | 4 |
| <a id="u-b8f446b807"></a>L27 | `.merchant > p` |  | 2 |
| <a id="u-e934726ad8"></a>L28 | `.merchant.is-here` |  | 2 |
| <a id="u-fc259eeb97"></a>L30 | `.guide` |  | 2 |
| <a id="u-2b4cf910a8"></a>L31 | `.guide section` |  | 3 |
| <a id="u-f709cff05e"></a>L32 | `.guide .icon` |  | 7 |
| <a id="u-b94658068e"></a>L33 | `.guide h3` |  | 2 |
| <a id="u-f4da7fbddd"></a>L34 | `.guide ul` |  | 2 |
| <a id="u-3cf55e4cc9"></a>L35 | `.guide li` |  | 4 |
| <a id="u-7980072e26"></a>L36 | `.guide li::before` |  | 7 |
| <a id="u-e9d4b6d460"></a>L38–44 | `@media (max-width: 760px)` |  | 5 条子规则 |
| <a id="u-b897513f27"></a>L39 | `.scrim` | `@media (max-width: 760px)` | 1 |
| <a id="u-ead99ad5e9"></a>L40 | `.sheet, .sheet.is-wide` | `@media (max-width: 760px)` | 6 |
| <a id="u-bc33191ae0"></a>L41 | `.sheet-head` | `@media (max-width: 760px)` | 1 |
| <a id="u-f2f9232454"></a>L42 | `.sheet-close` | `@media (max-width: 760px)` | 2 |
| <a id="u-966eb7eac4"></a>L43 | `.sheet-body` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/home-play.css` <a id="f-ac2ecb6ca3"></a>

> 首页「玩法」区两张海报的样式、轮播里带人物那几页的样式，以及打开新玩法时先显示的外框和 iframe 的样式。

- 类型 css · 131 行 · 7,450 字节 · blob `0db3f95c79` · 解析：postcss · 索引单元 80
- 被引用：[`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)
- 引用：[`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6)、[`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

#### <a id="u-06a10e14a9"></a>L1 · 首页「玩法」区的两张海报、轮播里带人物的几张，以及点开新玩法时先放的外框（play-frame.js）。

文件说明注释。

#### <a id="u-40268f07df"></a>L3 · 两张海报

海报部分的分段注释。

#### <a id="u-1b49fcc812"></a>L5–49 · 和首页用同一组列宽，两张正好对齐上下的两列

「玩法」区的网格、两张海报各自的镭射底色、标题、底部状态行 `.play-card-line`、有奖励时的红点 `.is-hot`、人物和九宫格印花。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3caeb16df6"></a>L6 | `.home-play` |  | 4 |
| <a id="u-53606399ac"></a>L7–19 | `.play-card` |  | 11 |
| <a id="u-07d0394e40"></a>L20 | `.play-card:active` |  | 1 |
| <a id="u-1d9bfdbf0b"></a>L21–26 | `.play-card.is-duel` |  | 1 |
| <a id="u-b02de04931"></a>L27–33 | `.play-card.is-expedition` |  | 2 |
| <a id="u-ccd9624792"></a>L34 | `.play-card strong` |  | 5 |
| <a id="u-0cd687e07c"></a>L35–47 | `.play-card-line` |  | 11 |
| <a id="u-f287543c04"></a>L48 | `.play-card.is-hot::after` |  | 9 |
| <a id="u-5c4f5e1986"></a>L49 | `.play-card-cast` |  | 4 |

#### <a id="u-c74ead6033"></a>L50–55 · 图只裁了露得出来的部分：电脑上是上半截，手机上再去掉右边伸出去的一条。改这里的尺寸要同步 make-posters.py

电脑上海报里人物的位置和高度，以及九宫格印花的位置。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b145fe1146"></a>L51 | `.play-card-cast img` |  | 4 |
| <a id="u-e0b18e95bf"></a>L52 | `.is-expedition .play-card-cast` |  | 1 |
| <a id="u-804737dab1"></a>L53 | `.play-card-print` |  | 1 |
| <a id="u-cdda6e80ea"></a>L54 | `.is-duel .play-card-print` |  | 3 |
| <a id="u-d56e45e0ad"></a>L55 | `.play-card-print svg` |  | 3 |

#### <a id="u-51f1932d13"></a>L56–76 · 远征是几级往上走的斜纹

残响远征海报上的阶梯斜纹，以及手机和平板宽度下海报的尺寸。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2229292d30"></a>L57 | `.is-expedition .play-card-print` |  | 6 |
| <a id="u-230519c3b2"></a>L59–69 | `@media (max-width: 760px)` |  | 9 条子规则 |
| <a id="u-e49511cc56"></a>L60 | `.home-play` | `@media (max-width: 760px)` | 2 |
| <a id="u-c0c131b6cd"></a>L61 | `.play-card` | `@media (max-width: 760px)` | 1 |
| <a id="u-88efc103d0"></a>L62 | `.play-card strong` | `@media (max-width: 760px)` | 3 |
| <a id="u-40fecd1bd4"></a>L63 | `.play-card-line` | `@media (max-width: 760px)` | 4 |
| <a id="u-2a8add0816"></a>L64 | `.play-card-cast` | `@media (max-width: 760px)` | 2 |
| <a id="u-43ac027e32"></a>L65 | `.play-card-cast img` | `@media (max-width: 760px)` | 2 |
| <a id="u-99c2efda07"></a>L66 | `.is-duel .play-card-print` | `@media (max-width: 760px)` | 3 |
| <a id="u-efb69bcda4"></a>L67 | `.is-expedition .play-card-print` | `@media (max-width: 760px)` | 5 |
| <a id="u-4c5c552f2c"></a>L68 | `.play-card.is-hot::after` | `@media (max-width: 760px)` | 2 |
| <a id="u-a9ede77e97"></a>L70–76 | `@media (min-width: 761px) and (max-width: 1000px)` |  | 5 条子规则 |
| <a id="u-bf1db7d500"></a>L71 | `.home-play` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-e0fef346c6"></a>L72 | `.play-card strong` | `@media (min-width: 761px) and (max-width: 1000px)` | 2 |
| <a id="u-90140eeb87"></a>L73 | `.play-card-print` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-5e209d9e0b"></a>L74 | `.play-card-cast` | `@media (min-width: 761px) and (max-width: 1000px)` | 2 |
| <a id="u-c554c78d78"></a>L75 | `.play-card-cast img` | `@media (min-width: 761px) and (max-width: 1000px)` | 3 |

#### <a id="u-08af7a4f8d"></a>L78–82 · 轮播里带人物的

轮播右侧斜切画框里的人物 `.guide-slide-cast` 和旁边的斜纹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-18fc817b55"></a>L80 | `.guide-slide-cast` |  | 6 |
| <a id="u-2ba7420d33"></a>L81 | `.guide-slide-cast img` |  | 5 |
| <a id="u-579fb43ac2"></a>L82 | `.guide-slide-cast + .guide-slide-stripe` |  | 6 |

#### <a id="u-c82d800335"></a>L83–91 · 深底的一张用白字，页码和圆点跟着换

底色深的轮播页 `.is-dark` 改用白字、白按钮，页码和圆点一起变。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-32c0ebe5cf"></a>L84 | `.guide-slide.is-dark` |  | 1 |
| <a id="u-3831a2b3e8"></a>L85 | `.guide-slide.is-dark .guide-slide-cast` |  | 1 |
| <a id="u-af4570c610"></a>L86 | `.guide-slide.is-dark .guide-slide-badge` |  | 1 |
| <a id="u-53c5a1cf08"></a>L87–88 | `.guide-slide.is-dark .guide-slide-btn, .guide-slide.is-dark .guide-slide-btn:hover` |  | 3 |
| <a id="u-ce79c67aa2"></a>L89 | `.guide-carousel.is-dark .guide-carousel-footer` |  | 1 |
| <a id="u-9b5478b0ed"></a>L90 | `.guide-carousel.is-dark .guide-dot` |  | 1 |
| <a id="u-2c3c4b6f76"></a>L91 | `.guide-carousel.is-dark .guide-dot.active` |  | 1 |

#### <a id="u-52f43764fd"></a>L92–101 · 页码压在人物身上看不清，换成黑底小块

带人物的页面上页码垫黑底，以及手机上人物的尺寸；手机上不放斜纹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-65aea2e5cc"></a>L93 | `.guide-carousel.has-cast .guide-counter` |  | 4 |
| <a id="u-94feed1a50"></a>L95–101 | `@media (max-width: 760px)` |  | 5 条子规则 |
| <a id="u-b01da890ee"></a>L96 | `.guide-slide-cast, .guide-slide-cast + .guide-slide-stripe` | `@media (max-width: 760px)` | 1 |
| <a id="u-1c5932082f"></a>L97 | `.guide-slide-cast` | `@media (max-width: 760px)` | 1 |
| <a id="u-46999556b6"></a>L98 | `.guide-slide-cast img` | `@media (max-width: 760px)` | 3 |
| <a id="u-9c88e7237b"></a>L100 | `.guide-slide-cast + .guide-slide-stripe` | `@media (max-width: 760px)` | 1 |

#### <a id="u-d9be85b4c0"></a>L103–107 · 盖在主页上的新玩法，农庄的在 ui.css

新玩法 iframe `.play-frame` 盖满主页，载好并打开后才显示，这时主页隐藏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a17f8e6b9c"></a>L105 | `.play-frame` |  | 9 |
| <a id="u-c325458465"></a>L106 | `.play-open .play-frame:not(.is-loading)` |  | 2 |
| <a id="u-dc3a875447"></a>L107 | `.play-open #game` |  | 1 |

#### <a id="u-c16cc1e578"></a>L109–131 · 外框，尺寸和 play/shell.css、parts.css 的顶栏、骨架一样，换过去时不跳

网页没载好时先显示的外框 `.play-cover`：顶栏和三块骨架，尺寸和玩法页一致，含手机适配（返回按钮高 44px）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e55851ccba"></a>L110 | `.play-cover` |  | 6 |
| <a id="u-afcb4232d8"></a>L111 | `.play-cover[data-mode="expedition"]` |  | 1 |
| <a id="u-d7802c0787"></a>L112 | `.play-open .play-cover` |  | 1 |
| <a id="u-ead4299b27"></a>L113 | `.play-cover header` |  | 6 |
| <a id="u-0406049632"></a>L114 | `.play-cover button` |  | 8 |
| <a id="u-0e0ae39bae"></a>L115 | `.play-cover svg` |  | 8 |
| <a id="u-7a0cb5641c"></a>L116 | `.play-cover img` |  | 4 |
| <a id="u-0be97e5d1f"></a>L117 | `.play-cover b` |  | 2 |
| <a id="u-8cb87cf0a6"></a>L118 | `.play-cover > div` |  | 1 |
| <a id="u-3754c4e359"></a>L119 | `.play-cover i` |  | 6 |
| <a id="u-b544ed77ef"></a>L120 | `.play-cover i:first-child` |  | 2 |
| <a id="u-10a554cdcd"></a>L122–131 | `@media (max-width: 760px)` |  | 8 条子规则 |
| <a id="u-16c294cbc4"></a>L123 | `.play-cover header` | `@media (max-width: 760px)` | 3 |
| <a id="u-a3b5c69cbd"></a>L124 | `.play-cover button` | `@media (max-width: 760px)` | 2 |
| <a id="u-d0e079bcf9"></a>L125 | `.play-cover svg` | `@media (max-width: 760px)` | 1 |
| <a id="u-97135949c0"></a>L126 | `.play-cover img` | `@media (max-width: 760px)` | 3 |
| <a id="u-0de52d2807"></a>L127 | `.play-cover b` | `@media (max-width: 760px)` | 1 |
| <a id="u-f688315be3"></a>L128 | `.play-cover > div` | `@media (max-width: 760px)` | 1 |
| <a id="u-f365c4629a"></a>L129 | `.play-cover i` | `@media (max-width: 760px)` | 2 |
| <a id="u-1fb1ff9c5b"></a>L130 | `.play-cover i:first-child` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/intro.css` <a id="f-5b7147c47b"></a>

> 入场画面的样式：角标、大标题、载入条、点击提示、账号面板和化开进主页的过场，含横屏、竖屏、矮屏、没有 WebGL 和减少动态效果的适配。

- 类型 css · 233 行 · 12,378 字节 · blob `28c1e6023c` · 解析：postcss · 索引单元 133
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658)
- 引用：[`public/_v024/minigames/pass/intro-shader.js`](03-frontend-js.md#f-283414aedd)

#### <a id="u-9f89317a40"></a>L1–19 · 入场：载入画面、标题画面、账号面板和化开进主页的过场。#entry 的 data-phase 是 load、title 或 auth。 人…

整个入场画面：铺满屏幕的 `.entry` 和它的纸色、墨色、琥珀色（深浅各一套），底下是画布；没有 WebGL 时换成静止立绘加一道斜的琥珀色块。`data-phase` 决定显示载入、标题还是账号面板。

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

#### <a id="u-9f51ba0772"></a>L29–75 · 角标

左上角的标牌、右侧竖排小字、两个十字标记和右上角的明暗切换按钮。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a70feba2a6"></a>L30 | `.in-hud` |  | 3 |
| <a id="u-057c55cc03"></a>L31–42 | `.in-tag` |  | 10 |
| <a id="u-6679e4d439"></a>L43 | `.in-tag b` |  | 2 |
| <a id="u-f35f904b0d"></a>L44 | `.in-tag span` |  | 4 |
| <a id="u-b492d2adf8"></a>L45–54 | `.in-side` |  | 8 |
| <a id="u-58a4912279"></a>L55 | `.in-cross` |  | 5 |
| <a id="u-668a99cd5e"></a>L56 | `.in-cross-a` |  | 2 |
| <a id="u-dc7b9d1fc7"></a>L57 | `.in-cross-b` |  | 2 |
| <a id="u-8344abb8d8"></a>L58–73 | `.entry-theme` |  | 14 |
| <a id="u-08c2c1fa52"></a>L74–75 | `.theme-dark .entry-theme .icon:first-child, .theme-light .entry-theme .icon:last-child` |  | 1 |

#### <a id="u-4f9ae11495"></a>L77–96 · 大标题

大标题的位置、上下两半的描边和错开滑入、「通行证」色块的展开；载入时都藏着。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-bd651c449c"></a>L78–86 | `.in-logo` |  | 7 |
| <a id="u-1db80b036f"></a>L87 | `.in-half` |  | 6 |
| <a id="u-81f0f3447b"></a>L88 | `.in-plate` |  | 2 |
| <a id="u-f2dcdf2f69"></a>L89 | `.in-plate-back` |  | 1 |
| <a id="u-1d81f0e15f"></a>L90 | `.in-plate-word` |  | 1 |
| <a id="u-420b73667e"></a>L91 | `.in-plate-dark` |  | 1 |
| <a id="u-3895d2bb8d"></a>L92 | `.in-latin` |  | 2 |
| <a id="u-d773e0261b"></a>L93 | `.in-latin-thin` |  | 3 |
| <a id="u-2837af1278"></a>L94 | `[data-phase="load"] .in-upper` |  | 2 |
| <a id="u-8152c4f9bb"></a>L95 | `[data-phase="load"] .in-lower` |  | 2 |
| <a id="u-5feadb473a"></a>L96 | `[data-phase="load"] .in-plate` |  | 2 |

#### <a id="u-c7aeec74b6"></a>L98–111 · 载入

载入画面底部的黑条：大号百分数、进度条、提示文字、「点击屏幕跳过」和加载失败时的「重新加载」；离开载入阶段就滑下去。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d729cb8a63"></a>L99 | `.in-load` |  | 6 |
| <a id="u-3ae34ecd67"></a>L100 | `.in-bar` |  | 2 |
| <a id="u-160733fbcb"></a>L101 | `.in-bar i` |  | 5 |
| <a id="u-9fc36ee2bf"></a>L102 | `.in-foot` |  | 7 |
| <a id="u-f58f553720"></a>L103 | `.in-note::before` |  | 7 |
| <a id="u-ece0dbd5d0"></a>L104 | `.in-skip` |  | 2 |
| <a id="u-9943407433"></a>L105 | `.in-retry` |  | 8 |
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

#### <a id="u-15068ee66b"></a>L214–233 · 进主页：标题错开滑走，画面推近化开，主页从底下浮上来

进主页的过场：`in-away` 让标题上下两半错开滑走、画布推近并整体化开，`arriving` 让主页的顶栏、导航和内容各从上下浮进来；减少动态效果时全部关掉。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-76742934bd"></a>L215 | `.in-away` |  | 2 |
| <a id="u-45b9fd7740"></a>L216 | `.in-away .in-view` |  | 2 |
| <a id="u-f6edb4b58a"></a>L217 | `.in-away :is(.in-hud, .in-tap, .entry-theme)` |  | 3 |
| <a id="u-4b83c515da"></a>L218 | `.in-away .in-half` |  | 2 |
| <a id="u-5b18dab876"></a>L219 | `.in-away .in-upper` |  | 1 |
| <a id="u-b6698dc119"></a>L220 | `.in-away .in-lower` |  | 1 |
| <a id="u-088acf3d55"></a>L221 | `.in-away .in-plate` |  | 3 |
| <a id="u-b03e72a337"></a>L222 | `.in-away.entry .entry-card` |  | 2 |
| <a id="u-2437e0b452"></a>L223 | `@keyframes in-melt` |  | 1 条子规则 |
| <a id="u-5ac2fb4b89"></a>L223 | `to` | `@keyframes in-melt` | 1 |
| <a id="u-1f59be4622"></a>L224 | `.arriving .topbar` |  | 1 |
| <a id="u-fe71608b63"></a>L225 | `.arriving .tab-bar` |  | 1 |
| <a id="u-9383d070f8"></a>L226 | `.arriving .content > .view` |  | 1 |
| <a id="u-9d0e53a867"></a>L227 | `.arriving` |  | 1 |
| <a id="u-526f4544bc"></a>L228 | `@keyframes in-from-top` |  | 1 条子规则 |
| <a id="u-95550de12d"></a>L228 | `from` | `@keyframes in-from-top` | 1 |
| <a id="u-ecd64818cd"></a>L229 | `@keyframes in-from-foot` |  | 1 条子规则 |
| <a id="u-77cbf96a8e"></a>L229 | `from` | `@keyframes in-from-foot` | 1 |
| <a id="u-bfe758a17f"></a>L230–233 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-7a3206db06"></a>L231–232 | `.entry *, .entry *::before` | `@media (prefers-reduced-motion: reduce)` | 3 |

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

### `public/_v024/minigames/pass/play/parts.css` <a id="f-9778f930b7"></a>

> 两个新玩法共用的零件样式，类名都以 `pl-` 开头：海报、面板、标签、列表行、进度条、骨架和空状态。

- 类型 css · 152 行 · 8,055 字节 · blob `7395b82e5c` · 解析：postcss · 索引单元 90
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/play/shell.css`](#f-2198290513)

#### <a id="u-2b662cc4c8"></a>L1 · 两个玩法共用的零件：海报、面板、标签、列表行、进度条、骨架、空状态。

文件说明注释。

#### <a id="u-11d064224e"></a>L3–20 · 海报：镭射彩底、黑框小标签、大标题，右边斜切的画框放人物

海报 `.pl-poster` 的镭射底、标题和说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d2b0b9be18"></a>L5–17 | `.pl-poster` |  | 8 |
| <a id="u-c8160b584a"></a>L18 | `.pl-poster-copy` |  | 4 |
| <a id="u-0228f880d0"></a>L19 | `.pl-poster h1` |  | 3 |
| <a id="u-2817c16ee6"></a>L20 | `.pl-poster p` |  | 1 |

#### <a id="u-fe139955d1"></a>L21–34 · 画框贴着右边，宽度跟着人物走，人物高度跟着海报走；::before 是斜切的画框，::after 是左边那条斜纹

海报右侧的画框 `.pl-poster-cast`：贴着右边，宽度由人物图决定；两个伪元素画斜切底和斜纹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2dffa64f8c"></a>L22 | `.pl-poster-cast` |  | 8 |
| <a id="u-44f0dfa1f4"></a>L23 | `.pl-poster-cast::before, .pl-poster-cast::after` |  | 4 |
| <a id="u-565414b550"></a>L24–28 | `.pl-poster-cast::before` |  | 3 |
| <a id="u-664e38a5fc"></a>L29–34 | `.pl-poster-cast::after` |  | 4 |

#### <a id="u-90293496d4"></a>L35–43 · 头顶到肩膀正好露出来，肩膀以下被海报的下边挡住

海报里人物图的高度跟着海报走，肩膀以下被挡住；另有远征的画框配色和底部数据条。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-09ab72e05c"></a>L36 | `.pl-poster-cast img` |  | 8 |
| <a id="u-f79313cf0d"></a>L37 | `[data-mode="expedition"] .pl-poster-cast::before` |  | 1 |
| <a id="u-7f6b780f9f"></a>L38 | `.pl-poster-foot` |  | 7 |
| <a id="u-b08a984ddc"></a>L39 | `.pl-poster-foot > span` |  | 6 |
| <a id="u-c853a8c11e"></a>L40 | `.pl-poster-foot > span:first-child` |  | 1 |
| <a id="u-0326f179ca"></a>L41 | `.pl-poster-foot small` |  | 2 |
| <a id="u-e19bab3108"></a>L42 | `.pl-poster-foot b` |  | 2 |
| <a id="u-9b0decc7f0"></a>L43 | `.pl-poster:has(.pl-poster-foot) .pl-poster-cast` |  | 1 |

#### <a id="u-9a4b682ce7"></a>L45–46 · 黑框小标签，用在海报上

海报上的黑框小标签 `.pl-stamp`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-65c7690952"></a>L46 | `.pl-stamp` |  | 9 |

#### <a id="u-943fabadf9"></a>L48–57 · 面板

面板 `.pl-panel`、标题行、灰色说明文字，以及两列 `.pl-cols` 和竖排 `.pl-stack`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e568d1854c"></a>L50 | `.pl-panel` |  | 5 |
| <a id="u-bf4f71f10b"></a>L51 | `.pl-panel-head` |  | 5 |
| <a id="u-f7b568d8b2"></a>L52 | `.pl-panel-head h2` |  | 3 |
| <a id="u-8e55d0cf2b"></a>L53 | `.pl-panel-head > span` |  | 3 |
| <a id="u-17d6755d34"></a>L54 | `.pl-panel-head > .btn` |  | 1 |
| <a id="u-d770015f79"></a>L55 | `.pl-text` |  | 2 |
| <a id="u-3a03a8ea24"></a>L56 | `.pl-cols` |  | 4 |
| <a id="u-94e38c3c47"></a>L57 | `.pl-stack` |  | 3 |

#### <a id="u-7253f0dc93"></a>L59–76 · 标签

切角小标签 `.pl-tag`，分已选、玩法底色、好、坏几种。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ddcfa82126"></a>L61–71 | `.pl-tag` |  | 9 |
| <a id="u-273af4fed6"></a>L72 | `.pl-tag.is-on` |  | 2 |
| <a id="u-73195b42a1"></a>L73 | `.pl-tag.is-coat` |  | 2 |
| <a id="u-d129ff5792"></a>L74 | `.pl-tag.is-good` |  | 2 |
| <a id="u-088dd412f7"></a>L75 | `.pl-tag.is-bad` |  | 2 |
| <a id="u-6e4944704c"></a>L76 | `[data-theme="dark"] .pl-tag:is(.is-good, .is-bad)` |  | 1 |

#### <a id="u-e17281bbff"></a>L78–79 · 有事可做的小红点

小红点 `.pl-dot`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d49d264bce"></a>L79 | `.pl-dot` |  | 6 |

#### <a id="u-26131c8e4c"></a>L81–83 · 缘元数量

带钱币的缘元数量 `.pl-price`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c5b5da2cbd"></a>L82 | `.pl-price` |  | 6 |
| <a id="u-498066fc25"></a>L83 | `.pl-price .coin-mark` |  | 2 |

#### <a id="u-d208ff64ed"></a>L85–102 · 列表行

列表 `.pl-rows` 和一行 `.pl-row` 的排版、行尾箭头和序号。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-df1150c99d"></a>L87 | `.pl-rows > * + *` |  | 1 |
| <a id="u-2dad695aa4"></a>L88–100 | `.pl-row` |  | 11 |
| <a id="u-11f936c790"></a>L101 | `.pl-row > .pl-icon:last-child` |  | 3 |
| <a id="u-99567a2f82"></a>L102 | `.pl-row-no` |  | 5 |

#### <a id="u-9fa793ab4d"></a>L103–110 · 用 media/bust 的半身像，对准脸

列表小头像 `.pl-row-art` 放大对准脸；还有两行字的省略和标出自己的 `.is-me`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0c1d0d8acb"></a>L104 | `.pl-row-art` |  | 6 |
| <a id="u-507e35a02a"></a>L105 | `.pl-row-art img` |  | 7 |
| <a id="u-c1f60bb3fa"></a>L106 | `.pl-row-copy` |  | 4 |
| <a id="u-9bde0d8d9c"></a>L107 | `.pl-row-copy > *` |  | 3 |
| <a id="u-a9e3fb20a4"></a>L108 | `.pl-row-copy b` |  | 2 |
| <a id="u-d619f4e3e4"></a>L109 | `.pl-row-copy small` |  | 2 |
| <a id="u-4a1759815e"></a>L110 | `.pl-row.is-me` |  | 5 |

#### <a id="u-649226766f"></a>L112–116 · 进度条：--done 是 0–1

进度条 `.pl-bar`，按 `--done` 移动，`.is-foil` 是镭射色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-feee96b18d"></a>L114 | `.pl-bar` |  | 4 |
| <a id="u-8918222764"></a>L115 | `.pl-bar i` |  | 6 |
| <a id="u-934b86e908"></a>L116 | `.pl-bar.is-foil i` |  | 1 |

#### <a id="u-e0ac84c9b1"></a>L118–124 · 骨架：数据还没到时先占住位置

占位骨架 `.pl-skel` 的三种高度和呼吸动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c28db04be8"></a>L120 | `.pl-skel` |  | 3 |
| <a id="u-2384a29e4c"></a>L121 | `.pl-skel.is-poster` |  | 2 |
| <a id="u-d0696fa762"></a>L122 | `.pl-skel.is-block` |  | 1 |
| <a id="u-3c4eadb201"></a>L123 | `.pl-skel.is-row` |  | 1 |
| <a id="u-0f37d9e7b2"></a>L124 | `@keyframes pl-breathe` |  | 1 条子规则 |
| <a id="u-99a864774d"></a>L124 | `to` | `@keyframes pl-breathe` | 1 |

#### <a id="u-de2b1fb9e2"></a>L126–152 · 空状态

空状态 `.pl-empty`，以及全部零件在 1000px 和 760px 以下的适配。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5786184172"></a>L128 | `.pl-empty` |  | 7 |
| <a id="u-bb61791625"></a>L129 | `.pl-empty .pl-icon` |  | 4 |
| <a id="u-bc7b54df5c"></a>L130 | `.pl-empty b` |  | 2 |
| <a id="u-602545cdf7"></a>L131 | `.pl-empty .btn` |  | 1 |
| <a id="u-bae7454ccd"></a>L133–135 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-88086e4d57"></a>L134 | `.pl-cols` | `@media (max-width: 1000px)` | 1 |
| <a id="u-be51e9fd3e"></a>L136–152 | `@media (max-width: 760px)` |  | 15 条子规则 |
| <a id="u-0d6e575ae2"></a>L137 | `.pl-poster` | `@media (max-width: 760px)` | 2 |
| <a id="u-aed038676b"></a>L138 | `.pl-poster-copy` | `@media (max-width: 760px)` | 1 |
| <a id="u-480b911623"></a>L139 | `.pl-poster h1` | `@media (max-width: 760px)` | 2 |
| <a id="u-affab9468c"></a>L140 | `.pl-poster p` | `@media (max-width: 760px)` | 1 |
| <a id="u-f880c91d3f"></a>L141 | `.pl-poster-cast` | `@media (max-width: 760px)` | 4 |
| <a id="u-9ffb1a4f9f"></a>L142 | `.pl-poster-foot` | `@media (max-width: 760px)` | 1 |
| <a id="u-f29bd027f2"></a>L143 | `.pl-poster-foot > span` | `@media (max-width: 760px)` | 4 |
| <a id="u-d1e5654f1d"></a>L144 | `.pl-poster-foot b` | `@media (max-width: 760px)` | 1 |
| <a id="u-8ad2697c77"></a>L145 | `.pl-poster:has(.pl-poster-foot) .pl-poster-cast` | `@media (max-width: 760px)` | 1 |
| <a id="u-4973467043"></a>L146 | `.pl-panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-38708c0035"></a>L147 | `.pl-panel-head` | `@media (max-width: 760px)` | 1 |
| <a id="u-1f8146020a"></a>L148 | `.pl-panel-head h2` | `@media (max-width: 760px)` | 1 |
| <a id="u-d9e07e3b17"></a>L149 | `.pl-cols, .pl-stack` | `@media (max-width: 760px)` | 1 |
| <a id="u-1f317b94fe"></a>L150 | `.pl-skel` | `@media (max-width: 760px)` | 1 |
| <a id="u-7a2dac3a63"></a>L151 | `.pl-skel.is-poster` | `@media (max-width: 760px)` | 1 |

### `public/_v024/minigames/pass/play/shell.css` <a id="f-2198290513"></a>

> 两个新玩法共用的外框样式：各自的底色变量、顶栏、滚动区、导航、按钮、弹层和提示条，含窄屏和减少动态效果的适配。配色变量来自 `theme.css`。

- 类型 css · 272 行 · 11,068 字节 · blob `448a186e44` · 解析：postcss · 索引单元 122
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158)、[`public/_v024/minigames/pass/play/parts.css`](#f-9778f930b7)

#### <a id="u-9fa8df1acf"></a>L1–9 · 两个玩法共用的外框：顶栏、滚动区、底部导航、按钮、弹层、提示条。配色和字体在 ../theme.css，零件在 parts.css。

全局盒模型和刘海、手势条边距变量 `--edge-top`、`--edge-bottom`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0be0ac1cfc"></a>L3 | `*` |  | 2 |
| <a id="u-66cc5f5562"></a>L5–9 | `:root` |  | 2 |

#### <a id="u-d6f54a8bfa"></a>L11–59 · 每个玩法自己的底色和印在上面的字色：--coat 铺底，--coat-ink 是字，--coat-deep 用在小块的点缀上

两个玩法的底色变量 `--coat*`、好坏两种颜色、页面基础排版、焦点框和图标 `.pl-icon`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3a8fdaaa84"></a>L12–16 | `[data-mode="duel"]` |  | 3 |
| <a id="u-5d279608d2"></a>L17–21 | `[data-mode="expedition"]` |  | 3 |
| <a id="u-7bc3adc23d"></a>L23–36 | `body` |  | 12 |
| <a id="u-165430c888"></a>L37–41 | `[data-theme="dark"] body` |  | 3 |
| <a id="u-e32220157a"></a>L43 | `h1, h2, h3, p, ul, ol, dl, dd` |  | 2 |
| <a id="u-78b0180bdd"></a>L44 | `ul, ol` |  | 1 |
| <a id="u-4384abe515"></a>L45 | `button, input` |  | 1 |
| <a id="u-c96a445677"></a>L46 | `button` |  | 5 |
| <a id="u-27b3596c31"></a>L47 | `button:disabled` |  | 1 |
| <a id="u-b858079e83"></a>L48 | `:is(button, input, a):focus-visible` |  | 2 |
| <a id="u-0e209b9d24"></a>L49 | `[hidden]` |  | 1 |
| <a id="u-20ee460cbc"></a>L50–59 | `.pl-icon` |  | 8 |

#### <a id="u-3c6e38903b"></a>L61–107 · 顶栏

顶栏 `.pl-top`：头像和名字（英文小字 11px）、缘元 `.pl-coins`、圆形按钮 `.pl-top-btn`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1c33203a1c"></a>L63–75 | `.pl-top` |  | 11 |
| <a id="u-d09192a84c"></a>L76 | `.pl-brand` |  | 6 |
| <a id="u-81c58c3a01"></a>L77 | `.pl-brand > .pl-icon` |  | 3 |
| <a id="u-49e5d82d45"></a>L78 | `.pl-brand:hover > .pl-icon` |  | 1 |
| <a id="u-f2fe0be260"></a>L79 | `.pl-brand img` |  | 5 |
| <a id="u-0bac27accd"></a>L80 | `.pl-brand span` |  | 1 |
| <a id="u-66af75ebab"></a>L81 | `.pl-brand b` |  | 2 |
| <a id="u-4d06a47622"></a>L82 | `.pl-brand small` |  | 6 |
| <a id="u-b57252eec5"></a>L83 | `.pl-top-right` |  | 4 |
| <a id="u-4fbad64a70"></a>L84–94 | `.pl-coins` |  | 9 |
| <a id="u-16bc75504f"></a>L95 | `.pl-coins b` |  | 2 |
| <a id="u-1d28035d93"></a>L96–106 | `.pl-top-btn` |  | 9 |
| <a id="u-27c8d449a5"></a>L107 | `.pl-top-btn:hover` |  | 2 |

#### <a id="u-602a8885b0"></a>L109–112 · 滚动区

内容滚动区 `.pl-stage`，直接子元素最宽 1240 并居中。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b08bbd2c8f"></a>L111 | `.pl-stage` |  | 6 |
| <a id="u-5a398fc5a4"></a>L112 | `.pl-stage > *` |  | 2 |

#### <a id="u-37844570cc"></a>L113–117 · 换页时加上 is-fresh，内容依次升起来

加上 `.is-fresh` 时内容依次升起的入场动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f7fc6694dc"></a>L114 | `.pl-stage.is-fresh > *` |  | 1 |
| <a id="u-5d79178c37"></a>L115 | `.pl-stage.is-fresh > :nth-child(2)` |  | 1 |
| <a id="u-7c1da6cacb"></a>L116 | `.pl-stage.is-fresh > :nth-child(3)` |  | 1 |
| <a id="u-7e335a383a"></a>L117 | `@keyframes pl-rise` |  | 1 条子规则 |
| <a id="u-545c56869d"></a>L117 | `from` | `@keyframes pl-rise` | 2 |

#### <a id="u-28bd8b2b1b"></a>L119–141 · 底部导航：电脑在顶栏中间，手机在底下

导航 `.pl-tabs`、滑块和按钮 `.pl-tab`，电脑上放在顶栏中间。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f51ebabf05"></a>L121–130 | `.pl-tabs` |  | 8 |
| <a id="u-56aaacbc93"></a>L131–137 | `.pl-tabs > i` |  | 5 |
| <a id="u-c0a0a49a3b"></a>L138 | `.pl-tabs > i::before` |  | 5 |
| <a id="u-36c1a66a33"></a>L139 | `.pl-tab` |  | 10 |
| <a id="u-fa85c0a6b5"></a>L140 | `.pl-tab:hover` |  | 1 |
| <a id="u-0b39cbe9cb"></a>L141 | `.pl-tab.is-active` |  | 2 |

#### <a id="u-37eb361f23"></a>L143–172 · 按钮

按钮 `.btn` 及小、撑满、主要、镭射、危险几种。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6ee4c6774e"></a>L145–161 | `.btn` |  | 15 |
| <a id="u-e99de4903b"></a>L162 | `.btn:hover` |  | 1 |
| <a id="u-03c27e7eb7"></a>L163 | `.btn:active` |  | 1 |
| <a id="u-a3192744a6"></a>L164 | `.btn:disabled` |  | 2 |
| <a id="u-8cf2ee242a"></a>L165 | `.btn .pl-icon` |  | 2 |
| <a id="u-2da2486c7b"></a>L166 | `.btn.small` |  | 3 |
| <a id="u-1cf7b803a1"></a>L167 | `.btn.wide` |  | 1 |
| <a id="u-250c360696"></a>L168 | `.btn.primary` |  | 4 |
| <a id="u-5e42b9dcd4"></a>L169 | `.btn.foil` |  | 4 |
| <a id="u-6022bc629c"></a>L170 | `.btn.danger` |  | 4 |
| <a id="u-a3321e6a76"></a>L171 | `[data-theme="dark"] .btn.danger` |  | 1 |
| <a id="u-ffcd8196a5"></a>L172 | `.btn:is(.primary, .foil, .danger):not(:disabled):hover` |  | 1 |

#### <a id="u-5ea03393ca"></a>L174–206 · 弹层

遮罩 `.pl-scrim`、弹层 `.pl-sheet` 的标题、正文、底部，以及打开和收起动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-61966bb328"></a>L176 | `.pl-scrim` |  | 8 |
| <a id="u-609cb1ebd7"></a>L177–189 | `.pl-sheet` |  | 11 |
| <a id="u-2e974234df"></a>L190 | `.pl-sheet.is-wide` |  | 1 |
| <a id="u-e1be185fe8"></a>L191 | `.pl-sheet-head` |  | 7 |
| <a id="u-af3df72ffa"></a>L192 | `.pl-sheet-head h2` |  | 2 |
| <a id="u-561dd8238c"></a>L193 | `.pl-sheet-head span` |  | 5 |
| <a id="u-d8593d86c8"></a>L194 | `.pl-sheet-close` |  | 11 |
| <a id="u-87f160b6a6"></a>L195 | `.pl-sheet-close:hover` |  | 1 |
| <a id="u-fa5a49c52b"></a>L196 | `.pl-sheet-body` |  | 5 |
| <a id="u-20966a69c3"></a>L197 | `.pl-sheet-foot` |  | 7 |
| <a id="u-590b6d3257"></a>L198 | `.pl-sheet-foot:empty` |  | 1 |
| <a id="u-efea3c30da"></a>L199 | `.pl-scrim.is-closing` |  | 4 |
| <a id="u-864cfc9453"></a>L200 | `.is-closing .pl-sheet` |  | 1 |
| <a id="u-85faa44d7e"></a>L201 | `@keyframes pl-fade` |  | 1 条子规则 |
| <a id="u-a5020da5bf"></a>L201 | `from` | `@keyframes pl-fade` | 1 |
| <a id="u-fa9bf78a3f"></a>L202 | `@keyframes pl-out` |  | 1 条子规则 |
| <a id="u-d4c77c10e7"></a>L202 | `from` | `@keyframes pl-out` | 1 |
| <a id="u-30dae437f5"></a>L203 | `@keyframes pl-pop` |  | 1 条子规则 |
| <a id="u-96f917e6c8"></a>L203 | `from` | `@keyframes pl-pop` | 2 |
| <a id="u-1d7aa14b08"></a>L204 | `@keyframes pl-drop` |  | 1 条子规则 |
| <a id="u-005a2bc706"></a>L204 | `to` | `@keyframes pl-drop` | 2 |
| <a id="u-1a84791c12"></a>L205 | `@keyframes pl-up` |  | 1 条子规则 |
| <a id="u-10678eb8e0"></a>L205 | `from` | `@keyframes pl-up` | 1 |
| <a id="u-62395435f8"></a>L206 | `@keyframes pl-down` |  | 1 条子规则 |
| <a id="u-06ca00b18c"></a>L206 | `to` | `@keyframes pl-down` | 1 |

#### <a id="u-01a56b4124"></a>L208–222 · 提示条

提示条 `.pl-toast`，分普通、成功、出错。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f756a268a3"></a>L210 | `.pl-toasts` |  | 11 |
| <a id="u-33b42e7005"></a>L211–219 | `.pl-toast` |  | 7 |
| <a id="u-885a8f3003"></a>L220 | `.pl-toast.is-good` |  | 2 |
| <a id="u-bd6ee93320"></a>L221 | `.pl-toast.is-bad` |  | 2 |
| <a id="u-b68b882a05"></a>L222 | `.pl-toast.is-out` |  | 2 |

#### <a id="u-1da1f8d1d9"></a>L224–272 · 窄屏

手机上的顶栏（品牌按钮高 44px，放不下名字时只留头像）、滚动区和从底下升起的弹层，900px 以下导航换到底部，以及减少动态效果时关掉动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-9b0ea7a0d6"></a>L226–250 | `@media (max-width: 760px)` |  | 22 条子规则 |
| <a id="u-cfa14ef923"></a>L227 | `.pl-top` | `@media (max-width: 760px)` | 2 |
| <a id="u-c5d8aada51"></a>L229 | `.pl-brand` | `@media (max-width: 760px)` | 5 |
| <a id="u-28cb43275d"></a>L230 | `.pl-brand > .pl-icon, .pl-brand small` | `@media (max-width: 760px)` | 1 |
| <a id="u-6da43593ae"></a>L231 | `.pl-brand img` | `@media (max-width: 760px)` | 4 |
| <a id="u-1882d6d445"></a>L232 | `.pl-brand span` | `@media (max-width: 760px)` | 2 |
| <a id="u-a4e5c2abb4"></a>L233 | `.pl-brand b` | `@media (max-width: 760px)` | 1 |
| <a id="u-d10ec3bbc3"></a>L234 | `.pl-top-right` | `@media (max-width: 760px)` | 1 |
| <a id="u-b3bea55a48"></a>L235 | `.pl-coins` | `@media (max-width: 760px)` | 3 |
| <a id="u-e54f10050e"></a>L236 | `.pl-coins b` | `@media (max-width: 760px)` | 1 |
| <a id="u-42f8204587"></a>L237 | `.pl-coins .coin-mark` | `@media (max-width: 760px)` | 2 |
| <a id="u-6cfd9feb87"></a>L238 | `.pl-stage` | `@media (max-width: 760px)` | 1 |
| <a id="u-34aa2b8add"></a>L239 | `.pl-stage > *` | `@media (max-width: 760px)` | 1 |
| <a id="u-f1d3eb1e58"></a>L240 | `.pl-stage:has(~ .pl-tabs)` | `@media (max-width: 760px)` | 1 |
| <a id="u-991c022e54"></a>L242 | `.pl-scrim` | `@media (max-width: 760px)` | 2 |
| <a id="u-381040aac1"></a>L243 | `.pl-sheet, .pl-sheet.is-wide` | `@media (max-width: 760px)` | 5 |
| <a id="u-beee33cce4"></a>L244 | `.is-closing .pl-sheet` | `@media (max-width: 760px)` | 1 |
| <a id="u-b91208ed45"></a>L245 | `.pl-sheet-head` | `@media (max-width: 760px)` | 2 |
| <a id="u-f89bf05831"></a>L246 | `.pl-sheet-close` | `@media (max-width: 760px)` | 2 |
| <a id="u-e1b84b856d"></a>L247 | `.pl-sheet-body` | `@media (max-width: 760px)` | 1 |
| <a id="u-3fdb1e8ec3"></a>L248 | `.pl-sheet-body:last-child, .pl-sheet-body:has(+ :empty)` | `@media (max-width: 760px)` | 1 |
| <a id="u-d57566565c"></a>L249 | `.pl-sheet-foot` | `@media (max-width: 760px)` | 1 |
| <a id="u-14463344fd"></a>L251–268 | `@media (max-width: 900px)` |  | 5 条子规则 |
| <a id="u-7ee34129d3"></a>L252–263 | `.pl-tabs` | `@media (max-width: 900px)` | 10 |
| <a id="u-7d71841b2e"></a>L264 | `.pl-tab` | `@media (max-width: 900px)` | 5 |
| <a id="u-1dbeb5ef10"></a>L265 | `.pl-tab.is-active .pl-icon` | `@media (max-width: 900px)` | 1 |
| <a id="u-b684a29421"></a>L266 | `.pl-tabs > i::before` | `@media (max-width: 900px)` | 5 |
| <a id="u-f65ebef419"></a>L267 | `.pl-toasts` | `@media (max-width: 900px)` | 2 |
| <a id="u-da3ca193a6"></a>L270–272 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-8d83eb6eef"></a>L271 | `*, ::before, ::after` | `@media (prefers-reduced-motion: reduce)` | 2 |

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

- 类型 css · 36 行 · 3,868 字节 · blob `a0756304ae` · 解析：postcss · 索引单元 33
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

> 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3D 检视器各有自己的样式文件。配色变量和字体在先加载的 `theme.css`。前半部分是表单、按钮、顶栏、公告、小卡片 `.pass-tile`、图鉴、弹窗与提示的基础样式。后半部分是主界面锁定滚动的布局、全屏按钮、手机与横屏适配，以及图鉴和个人展示面板。抽卡页样式在 `draw.css`，不在这里。

- 类型 css · 872 行 · 28,991 字节 · blob `1e50730c81` · 解析：postcss · 索引单元 324
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)、[`public/_v024/minigames/pass/warehouse.css`](#f-d4eac4d787)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

#### <a id="u-003a1fb057"></a>L1–24 · (文件开头)

基础重置：盒模型、中文字体栈、`.hidden`、链接和按钮的默认样子，以及 2px `--accent` 焦点描边。配色变量在 `theme.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-25bb9a4adb"></a>L1 | `*` |  | 2 |
| <a id="u-27fdacd6de"></a>L3–11 | `html, body` |  | 7 |
| <a id="u-9a4ed0fb0d"></a>L13 | `body` |  | 2 |
| <a id="u-81b13794db"></a>L15 | `button, input, select` |  | 1 |
| <a id="u-3cd60f06ee"></a>L16 | `button` |  | 1 |
| <a id="u-f21749248c"></a>L17 | `.hidden` |  | 1 |
| <a id="u-23cc89affe"></a>L19–24 | `button:focus-visible, input:focus-visible, select:focus-visible` |  | 2 |

#### <a id="u-e9c57c9504"></a>L26–49 · 登录

登录相关的通用表单：输入框、提交按钮、错误提示和文字按钮的基本样子，入场画面里的账号面板在 `intro.css` 里再调整。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-932563e107"></a>L28–34 | `.brand-mark` |  | 5 |
| <a id="u-fc138d4488"></a>L36 | `.auth-form` |  | 2 |
| <a id="u-042f51ded0"></a>L37 | `.auth-form label` |  | 3 |
| <a id="u-6e7a7f821b"></a>L38–46 | `.auth-form input, .select-label select` |  | 6 |
| <a id="u-d5fbc57900"></a>L47 | `.auth-form input::placeholder` |  | 1 |
| <a id="u-216c7d8ef5"></a>L48 | `.auth-form .btn` |  | 1 |
| <a id="u-40ebfd11be"></a>L49 | `.form-error` |  | 4 |

#### <a id="u-a051bd3617"></a>L51–75 · buttons

通用按钮体系 `.btn`：边框/背景/文字全部取 `--btn-border`、`--btn-bg`、`--btn-text` 变量，圆角 10px，`:disabled` 时 `opacity: .36` 且 `cursor: not-allowed`。修饰类：`.primary`（`--accent` 实底 + `--accent-ink` 文字，hover 用 `filter: brightness(.96)`）、`.ghost`（透明底）、`.small`（紧凑尺寸、圆角 6px）、`.wide`（`width: 100%`）；登录表单、抽屉操作区和各弹窗的 `modal-actions` 都用它。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-f7807be96d"></a>L53–62 | `.btn` |  | 8 |
| <a id="u-95744a84dd"></a>L63 | `.btn:hover` |  | 2 |
| <a id="u-7900d54a0b"></a>L64 | `.btn:disabled` |  | 2 |
| <a id="u-31d7eb2794"></a>L65–70 | `.btn.primary` |  | 4 |
| <a id="u-2fd5eefdef"></a>L71 | `.btn.primary:hover` |  | 2 |
| <a id="u-890c9c6372"></a>L72 | `.btn.ghost` |  | 1 |
| <a id="u-b8c67aff11"></a>L73 | `.btn.ghost:hover` |  | 1 |
| <a id="u-5c692a93cf"></a>L74 | `.btn.small` |  | 3 |
| <a id="u-e5ed0f78b0"></a>L75 | `.btn.wide` |  | 1 |

#### <a id="u-50492059d2"></a>L77–201 · 主界面外壳

主界面外壳：吸顶的 `.topbar`、品牌区 `.brand-lockup`、余额胶囊 `.balance-pill` 与点开后的 `.balance-popover`、内容区 `.content`、通用面板 `.panel` 和标题行 `.panel-head`、灰色小字 `.muted`。印章的最终外观在 `ui.css`，缘元图标在 `theme.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-adb97d03d9"></a>L79–83 | `.game` |  | 3 |
| <a id="u-5c863afab1"></a>L85–96 | `.topbar` |  | 10 |
| <a id="u-3267096b6e"></a>L97–103 | `.topbar-left, .topbar-right` |  | 4 |
| <a id="u-173ab721ef"></a>L104 | `.topbar-right` |  | 1 |
| <a id="u-37b70dfe0a"></a>L106–111 | `.brand-lockup` |  | 4 |
| <a id="u-2e00d45ef4"></a>L112–124 | `.brand-logo` |  | 11 |
| <a id="u-346a752c56"></a>L125 | `.brand-text` |  | 1 |
| <a id="u-a67c863e15"></a>L126–132 | `.brand-sub` |  | 5 |
| <a id="u-f3738f5865"></a>L134 | `.balance-wrap` |  | 1 |
| <a id="u-1b789855be"></a>L135–146 | `.balance-pill` |  | 10 |
| <a id="u-182b8761da"></a>L147 | `.balance-pill:hover` |  | 1 |
| <a id="u-3ec8000e4a"></a>L148 | `.balance-pill.open` |  | 1 |
| <a id="u-6c1d44b2c8"></a>L149 | `#balance` |  | 2 |
| <a id="u-c5d42b0a80"></a>L150–163 | `.balance-popover` |  | 12 |
| <a id="u-9f842687cf"></a>L164–170 | `.balance-popover-label` |  | 5 |
| <a id="u-f376e9d7a3"></a>L171–178 | `.balance-popover-value` |  | 6 |
| <a id="u-6c2e2f9e11"></a>L180–182 | `.content` |  | 1 |
| <a id="u-f890e24f46"></a>L184 | `.view` |  | 1 |
| <a id="u-dddab1f2b4"></a>L185–192 | `.panel` |  | 6 |
| <a id="u-aebe456ebb"></a>L193–199 | `.panel-head` |  | 5 |
| <a id="u-11edac3dce"></a>L200 | `.panel h2` |  | 3 |
| <a id="u-9eaa79cb76"></a>L201 | `.muted` |  | 4 |

#### <a id="u-97e38c0aa5"></a>L202–287 · guide / home · 第1部分

首页基础样式：轮播 `.guide-carousel-viewport`/`.guide-carousel-track` 的拖动与翻页过渡（`guide.js` 的 `showSlide()` 写位移，拖动时加 `.dragging` 取消过渡），文字按钮 `.link-btn`，公告行 `.notice-row` 及标签 `.notice-tag`（三种 `kind-*` 类名来自 `guide.js` 的 `kindClass()`，现在配色相同），活动卡 `.event-card`，以及「更多」弹窗的 `.guide-more-item`。轮播每页的盒面样式在 `ui.css`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-95df40ec71"></a>L203–209 | `.guide-carousel-viewport` |  | 5 |
| <a id="u-c2191bfaef"></a>L210 | `.guide-carousel.dragging .guide-carousel-viewport` |  | 1 |
| <a id="u-eeed79de80"></a>L211–216 | `.guide-carousel-track` |  | 4 |
| <a id="u-06551c9b56"></a>L217 | `.guide-carousel.dragging .guide-carousel-track` |  | 1 |
| <a id="u-6e1046c3f1"></a>L218–225 | `.link-btn` |  | 6 |
| <a id="u-8b4d1b5675"></a>L226 | `.link-btn:hover` |  | 1 |
| <a id="u-5bd55e665a"></a>L227 | `.notice-list` |  | 1 |
| <a id="u-6744b0fc40"></a>L228–241 | `.notice-row` |  | 12 |
| <a id="u-a26a4809c6"></a>L242 | `.notice-row:first-child` |  | 1 |
| <a id="u-92ec5be1ff"></a>L243 | `.notice-row:hover` |  | 1 |
| <a id="u-bbee72061d"></a>L244–251 | `.notice-tag` |  | 6 |
| <a id="u-6854fcd4cd"></a>L252 | `.notice-tag.kind-announce` |  | 2 |
| <a id="u-92c75ec5fb"></a>L253 | `.notice-tag.kind-update` |  | 2 |
| <a id="u-8102b4c13a"></a>L254 | `.notice-tag.kind-activity` |  | 2 |
| <a id="u-3fcbc3a662"></a>L255 | `.notice-title` |  | 5 |
| <a id="u-7d647a088e"></a>L256 | `.notice-date` |  | 3 |
| <a id="u-aab6144e40"></a>L257 | `.event-list` |  | 2 |
| <a id="u-8218530b6a"></a>L258–269 | `.event-card` |  | 10 |
| <a id="u-86da67cf49"></a>L270 | `.event-card:hover` |  | 2 |
| <a id="u-0906de24c9"></a>L271–280 | `.event-badge` |  | 8 |
| <a id="u-53ddcc9907"></a>L281 | `.event-card strong` |  | 1 |
| <a id="u-7d237bec9e"></a>L282 | `.event-card > span:last-child` |  | 3 |
| <a id="u-d9776e5905"></a>L283 | `.guide-more-list` |  | 2 |
| <a id="u-8737aa6cf6"></a>L284 | `.guide-more-item` |  | 4 |
| <a id="u-d7f44c109b"></a>L285 | `.guide-more-head` |  | 5 |
| <a id="u-5cd050c060"></a>L286 | `.guide-more-head strong` |  | 1 |
| <a id="u-df3714e73c"></a>L287 | `.guide-more-head .notice-date` |  | 1 |

#### <a id="u-f80d5f1469"></a>L288 · guide / home · 第2部分

「更多」弹窗里公告正文段落 `.guide-more-item p` 的灰色小字样式，内容由 `guide.js` 的 `openMore()` 渲染。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c22ff47a97"></a>L288 | `.guide-more-item p` |  | 4 |

#### <a id="u-ef3ba43517"></a>L290–321 · 抽卡结果与仓库：同一种小卡片，字直接排在卡面下面，不再套框

抽卡结果和仓库共用的网格与小卡片 `.pass-tile`：上面是卡面 `.art`（带「新」标、特殊款式名角标 `.tile-finish` 和回收金额），下面依次是单行名称、星级与阶段、磨损等级与钢印号，按下时卡面略缩；还有空态 `.empty`。屏幕外的卡片延后渲染。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-cb9bf8e8ab"></a>L291–292 | `.result-grid, .inventory-list` |  | 3 |
| <a id="u-929c71a4ee"></a>L293–298 | `.art` |  | 4 |
| <a id="u-38c481fc40"></a>L299 | `.art img` |  | 4 |
| <a id="u-a75a868094"></a>L300–310 | `.tag-new` |  | 9 |
| <a id="u-dc00e3b89b"></a>L311 | `.pass-tile` |  | 4 |
| <a id="u-a79a85a157"></a>L312 | `.pass-tile .art` |  | 3 |
| <a id="u-0c11988708"></a>L313 | `.pass-tile:active .art` |  | 1 |
| <a id="u-c3d7b9f4fa"></a>L314 | `.pass-tile:focus-visible` |  | 3 |
| <a id="u-90d3b9eaaa"></a>L315 | `.pass-tile h3` |  | 8 |
| <a id="u-9f2d4360ab"></a>L316 | `.pass-tile p` |  | 8 |
| <a id="u-4d1d28c754"></a>L317 | `.pass-tile p b` |  | 2 |
| <a id="u-35b425bd27"></a>L318 | `.pass-tile .tile-serial` |  | 3 |
| <a id="u-b292d02d1f"></a>L319 | `.tile-finish` |  | 10 |
| <a id="u-0c578290fb"></a>L320 | `.tile-sold` |  | 9 |
| <a id="u-fe7c70b728"></a>L321 | `.empty` |  | 4 |

#### <a id="u-a2e7d0ee43"></a>L323–397 · collection

图鉴的下拉 `.select-label` 与 `.collection-grid`（这里的多列栅格会被后面卡面段落改成单列），以及几个共用小件：弹窗关闭按钮 `.icon-btn`、「我的」页账号文字 `.account-status`/`.player-line`、深色模式开关 `.theme-switch`。另有切换主题时全屏闪过的 `.theme-wash` 及其关键帧（`app.js` 加 `.active` 触发），和主界面各块的颜色过渡。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6daf6fbf82"></a>L324 | `.select-label` |  | 5 |
| <a id="u-4c8cc31b19"></a>L325 | `.select-label select` |  | 1 |
| <a id="u-fee35d7ef7"></a>L326–330 | `.collection-grid` |  | 3 |
| <a id="u-e1f044fe94"></a>L331–339 | `.icon-btn` |  | 7 |
| <a id="u-a259b06c07"></a>L340 | `.icon-btn:hover` |  | 1 |
| <a id="u-fff87a8f20"></a>L341 | `.account-status` |  | 3 |
| <a id="u-1afdb90b90"></a>L342 | `.player-line` |  | 5 |
| <a id="u-fd4716c10d"></a>L343–353 | `.theme-switch` |  | 9 |
| <a id="u-793b583758"></a>L354–364 | `.theme-switch-thumb` |  | 9 |
| <a id="u-c9c4f2b1c9"></a>L365 | `.theme-switch[aria-checked="true"]` |  | 2 |
| <a id="u-2e8286a80f"></a>L366 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |
| <a id="u-2a55776669"></a>L367–374 | `.theme-wash` |  | 6 |
| <a id="u-07304041ab"></a>L375–377 | `.theme-wash.active` |  | 1 |
| <a id="u-828c670b6e"></a>L378–382 | `@keyframes theme-wash` |  | 3 条子规则 |
| <a id="u-1e988d3ca3"></a>L379 | `0%` | `@keyframes theme-wash` | 1 |
| <a id="u-3a0816c910"></a>L380 | `30%` | `@keyframes theme-wash` | 1 |
| <a id="u-ec41a3ad9b"></a>L381 | `100%` | `@keyframes theme-wash` | 1 |
| <a id="u-10dae0a082"></a>L383–386 | `@keyframes theme-pan` |  | 2 条子规则 |
| <a id="u-82e75e53e6"></a>L384 | `0%` | `@keyframes theme-pan` | 1 |
| <a id="u-c500b6e319"></a>L385 | `100%` | `@keyframes theme-pan` | 1 |
| <a id="u-f16b4aa855"></a>L388 | `body.game-open` |  | 1 |
| <a id="u-7741626e10"></a>L389–397 | `body.game-open .game, body.game-open .topbar, body.game-open .panel, body.game-open .modal-card, body.game-open .balance-pill, body.game-open .event-card, body.game-open .notice-row` |  | 1 |

#### <a id="u-fa6f9dcd29"></a>L399–467 · modal / toast · 第1部分

通用弹窗与提示：`.modal` 遮罩、最宽 560px 且内部滚动的 `.modal-card`、标题行 `.modal-head`、按钮区 `.modal-actions` 和说明 `.modal-note`；自动售卖表单的 `.rule-group`/`.rule-row`/`.rule-hint`；概率表 `.odds-table` 与 `.odds-note`；底部居中的 `.toast` 及 `.error`/`.success` 两种边框文字色（由 `showToast()` 切换）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fbbd95174a"></a>L401–410 | `.modal` |  | 8 |
| <a id="u-cd0555e0c4"></a>L411–421 | `.modal-card` |  | 9 |
| <a id="u-88bc05a3a5"></a>L422 | `.modal-head` |  | 5 |
| <a id="u-35a39de960"></a>L423 | `.modal-head h3` |  | 2 |
| <a id="u-3795064b1f"></a>L424 | `.modal-actions` |  | 5 |
| <a id="u-b6d03778fe"></a>L425 | `.modal-note` |  | 4 |
| <a id="u-746ccd45c7"></a>L427 | `.rule-group` |  | 5 |
| <a id="u-6f2e454b59"></a>L428 | `.rule-group-title` |  | 3 |
| <a id="u-5197f1c67a"></a>L429 | `.rule-row` |  | 7 |
| <a id="u-232180e43c"></a>L430 | `.rule-label` |  | 3 |
| <a id="u-359efca4a2"></a>L431–440 | `.rule-row input[type="number"], .rule-row input[type="text"]` |  | 7 |
| <a id="u-c557b4ee03"></a>L441 | `.rule-row input[type="checkbox"]` |  | 3 |
| <a id="u-92e4f42fd2"></a>L442 | `.rule-hint` |  | 4 |
| <a id="u-5718556281"></a>L444 | `.odds-table` |  | 3 |
| <a id="u-6d24addb25"></a>L445 | `.odds-table th, .odds-table td` |  | 4 |
| <a id="u-1ef89f3524"></a>L446 | `.odds-table th` |  | 2 |
| <a id="u-55fb56139e"></a>L447 | `.odds-table td:last-child, .odds-table th:last-child` |  | 1 |
| <a id="u-d4a19b5db2"></a>L448 | `.odds-note` |  | 4 |
| <a id="u-d7b8064b04"></a>L450–465 | `.toast` |  | 14 |
| <a id="u-bb9ac116a3"></a>L466 | `.toast.error` |  | 2 |
| <a id="u-8b8b073bcf"></a>L467 | `.toast.success` |  | 2 |

#### <a id="u-0e69d43f19"></a>L469–495 · modal / toast · 第2部分

通用界面的两档小屏适配：760px 以内收紧顶栏、印章、余额和面板内边距，隐藏 `.brand-sub`，`.panel-head` 改为纵向，图鉴下拉占满整行；520px 以内再缩小品牌字、印章、余额胶囊和缘元图标。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6f1eebcb5e"></a>L469–483 | `@media (max-width: 760px)` |  | 13 条子规则 |
| <a id="u-64bbecb672"></a>L470 | `.topbar` | `@media (max-width: 760px)` | 2 |
| <a id="u-a96576fd7d"></a>L471 | `.topbar-left, .topbar-right` | `@media (max-width: 760px)` | 1 |
| <a id="u-30022b2c2d"></a>L472 | `.brand-logo` | `@media (max-width: 760px)` | 4 |
| <a id="u-3f073f6808"></a>L473 | `.brand-mark` | `@media (max-width: 760px)` | 1 |
| <a id="u-b6097fa6a7"></a>L474 | `.brand-sub` | `@media (max-width: 760px)` | 1 |
| <a id="u-6e7a0526a5"></a>L475 | `.balance-pill` | `@media (max-width: 760px)` | 1 |
| <a id="u-ce53df4b48"></a>L476 | `#balance` | `@media (max-width: 760px)` | 1 |
| <a id="u-acb2f6f76a"></a>L477 | `.content` | `@media (max-width: 760px)` | 1 |
| <a id="u-aa6297a652"></a>L478 | `.panel` | `@media (max-width: 760px)` | 2 |
| <a id="u-762fdadbcd"></a>L479 | `.panel-head` | `@media (max-width: 760px)` | 1 |
| <a id="u-de8e4873be"></a>L480 | `.collection-grid` | `@media (max-width: 760px)` | 1 |
| <a id="u-4bb095c447"></a>L481 | `.select-label` | `@media (max-width: 760px)` | 1 |
| <a id="u-7364ef91a9"></a>L482 | `.select-label select` | `@media (max-width: 760px)` | 1 |
| <a id="u-7f30127fd5"></a>L485–491 | `@media (max-width: 520px)` |  | 5 条子规则 |
| <a id="u-a766b8c477"></a>L486 | `.brand-mark` | `@media (max-width: 520px)` | 1 |
| <a id="u-47cb5ff899"></a>L487 | `.brand-logo` | `@media (max-width: 520px)` | 4 |
| <a id="u-6b79d38775"></a>L488 | `.balance-pill` | `@media (max-width: 520px)` | 2 |
| <a id="u-581b2d212d"></a>L489 | `.coin-mark` | `@media (max-width: 520px)` | 2 |
| <a id="u-a030680a77"></a>L490 | `#balance` | `@media (max-width: 520px)` | 1 |
| <a id="u-b229e9fcd9"></a>L493 | `body.theme-dark` |  | 1 |
| <a id="u-8902ebc3cc"></a>L494 | `.topbar` |  | 1 |
| <a id="u-4cacb69587"></a>L495 | `.topbar-right` |  | 1 |

#### <a id="u-05972097ad"></a>L497–565 · locked main interface

游戏主界面的“锁屏”布局：`html.game-locked` 与 `body.game-open`（由 `app.js` 的 `showGame()` 添加、`showEntry()` 移除）把页面固定为 `position: fixed; inset: 0; height: 100dvh`，禁止整页滚动/回弹、文本选择与长按菜单。`.game` 变为纵向 flex，`.topbar` 顶部留出 `16px + env(safe-area-inset-top)`，`.content` 成为唯一的纵向滚动容器（`overscroll-behavior: contain`，底部 `38px + env(safe-area-inset-bottom)`）。`input`/`textarea` 恢复可选中，`img` 禁止拖拽且 `pointer-events: none`，`button` 用 `touch-action: manipulation`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0796d4a70d"></a>L498–502 | `html.game-locked` |  | 3 |
| <a id="u-d42ce96240"></a>L503–508 | `html.game-locked body` |  | 4 |
| <a id="u-b10e32ab0d"></a>L509–520 | `body.game-open` |  | 10 |
| <a id="u-e50da56724"></a>L521–527 | `body.game-open .game` |  | 5 |
| <a id="u-12492d595b"></a>L528–533 | `body.game-open .topbar` |  | 4 |
| <a id="u-feb5b7b42d"></a>L534–544 | `body.game-open .content` |  | 9 |
| <a id="u-d2589dd2c8"></a>L545–549 | `body.game-open input, body.game-open textarea` |  | 2 |
| <a id="u-9c891a02cc"></a>L550–556 | `body.game-open img` |  | 5 |
| <a id="u-b089cd90db"></a>L557 | `body.game-open button` |  | 1 |
| <a id="u-782a7883a2"></a>L559–562 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-df021b1465"></a>L560 | `body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-7eb7242303"></a>L561 | `html.expanded-view body.game-open .topbar` | `@media (max-width: 760px)` | 1 |
| <a id="u-fc18c09fdb"></a>L563–565 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-8306b4af05"></a>L564 | `body.game-open .content` | `@media (max-width: 520px)` | 1 |

#### <a id="u-292fdd9fa3"></a>L567–587 · fullscreen toggle

顶栏全屏按钮 `.fullscreen-btn`（`#fullscreenButton`）：42px 圆形，进入和退出两个图标按 `aria-pressed` 切换显示，全屏时变为 `--accent` 实底。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1ec600b814"></a>L568–581 | `.fullscreen-btn` |  | 12 |
| <a id="u-bc233eea96"></a>L582 | `.fullscreen-btn:hover` |  | 2 |
| <a id="u-88701bea25"></a>L583 | `.fullscreen-btn:focus-visible` |  | 2 |
| <a id="u-b14e89520e"></a>L584 | `.fullscreen-btn svg` |  | 7 |
| <a id="u-79c6e8ea3a"></a>L585–586 | `.fullscreen-btn[aria-pressed="false"] .fs-exit, .fullscreen-btn[aria-pressed="true"] .fs-enter` |  | 1 |
| <a id="u-af03c0bf40"></a>L587 | `.fullscreen-btn[aria-pressed="true"]` |  | 3 |

#### <a id="u-e715e9aa72"></a>L589–613 · collection back button

仓库和图鉴顶部的返回按钮 `.collection-back`（带 `data-sub-back`）：小号描边按钮，文字用 `--accent`，含悬浮和焦点样式。段尾的关键帧 `confirmIn` 是抽卡确认框的淡入上移，由 `draw.css` 的 `.draw-confirm-card` 使用。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-d841a961d7"></a>L590–605 | `.collection-back` |  | 14 |
| <a id="u-04827de7bb"></a>L606 | `.collection-back span` |  | 2 |
| <a id="u-7240197385"></a>L607 | `.collection-back:hover` |  | 2 |
| <a id="u-127ad41269"></a>L608 | `.collection-back:focus-visible` |  | 2 |
| <a id="u-0074e07e17"></a>L610–613 | `@keyframes confirmIn` |  | 2 条子规则 |
| <a id="u-e40924e40c"></a>L611 | `from` | `@keyframes confirmIn` | 2 |
| <a id="u-8400fc55b7"></a>L612 | `to` | `@keyframes confirmIn` | 2 |

#### <a id="u-47fee8957a"></a>L614–628 · mobile/fullscreen adaptation

全屏按钮与返回按钮的小屏尺寸：760px 以内全屏按钮 37px，520px 以内 34px 并收紧 `.collection-back`。段尾的 `html.immersive` 规则用于无法进入原生全屏时的沉浸模式（由 `enterImmersive()` 加类），压缩顶栏上下留白并把印章缩到 36px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-17c5a9149f"></a>L615–618 | `@media (max-width: 760px)` |  | 2 条子规则 |
| <a id="u-3b12ae4dcd"></a>L616 | `.fullscreen-btn` | `@media (max-width: 760px)` | 2 |
| <a id="u-6b5e0c7b07"></a>L617 | `.fullscreen-btn svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-7ca67fdd84"></a>L619–623 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-38dcbb9099"></a>L620 | `.fullscreen-btn` | `@media (max-width: 520px)` | 2 |
| <a id="u-9f4488feb5"></a>L621 | `.fullscreen-btn svg` | `@media (max-width: 520px)` | 2 |
| <a id="u-ceb794d6af"></a>L622 | `.collection-back` | `@media (max-width: 520px)` | 3 |
| <a id="u-3034d9ec22"></a>L624–627 | `html.immersive body.game-open .topbar` |  | 2 |
| <a id="u-2b4ac7611e"></a>L628 | `html.immersive body.game-open .brand-logo` |  | 3 |

#### <a id="u-c2b9c87598"></a>L630–647 · 横屏手机：压缩顶栏

高度不超过 560px（横屏手机）时压缩顶栏：减小内边距、印章、品牌字、全屏按钮和余额胶囊，隐藏 `.brand-sub`，并收紧 `.content` 的内边距，把高度让给内容。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-5e93a51592"></a>L631–647 | `@media (max-height: 560px)` |  | 10 条子规则 |
| <a id="u-242a828527"></a>L632–637 | `body.game-open .topbar` | `@media (max-height: 560px)` | 4 |
| <a id="u-f0be6dfd3e"></a>L638 | `.topbar-left, .topbar-right` | `@media (max-height: 560px)` | 1 |
| <a id="u-2e51960ab9"></a>L639 | `.brand-logo` | `@media (max-height: 560px)` | 4 |
| <a id="u-ebbc54d96f"></a>L640 | `.brand-sub` | `@media (max-height: 560px)` | 1 |
| <a id="u-b9bef73e40"></a>L641 | `.brand-mark` | `@media (max-height: 560px)` | 1 |
| <a id="u-3e2b9c3a89"></a>L642 | `.fullscreen-btn` | `@media (max-height: 560px)` | 2 |
| <a id="u-7931deb61f"></a>L643 | `.fullscreen-btn svg` | `@media (max-height: 560px)` | 2 |
| <a id="u-9d60dcfb7f"></a>L644 | `.balance-pill` | `@media (max-height: 560px)` | 1 |
| <a id="u-b0475fe30f"></a>L645 | `#balance` | `@media (max-height: 560px)` | 1 |
| <a id="u-29f97c1049"></a>L646 | `.content` | `@media (max-height: 560px)` | 1 |

#### <a id="u-24108ce893"></a>L648–657 · 320px phones: keep the brand on one line and compress the entry card

320px 级窄屏适配：`max-width: 340px` 时缩小顶栏间距、`.brand-logo`、`.brand-mark`、`.balance-pill`、`#balance` 以及全屏按钮，让品牌名保持单行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ec5b1a989e"></a>L649–657 | `@media (max-width: 340px)` |  | 7 条子规则 |
| <a id="u-3850082fd7"></a>L650 | `.topbar-left, .topbar-right` | `@media (max-width: 340px)` | 1 |
| <a id="u-f42526c98b"></a>L651 | `.brand-lockup` | `@media (max-width: 340px)` | 1 |
| <a id="u-483fbb6f9b"></a>L652 | `.brand-logo` | `@media (max-width: 340px)` | 4 |
| <a id="u-411eff4f6e"></a>L653 | `.brand-mark` | `@media (max-width: 340px)` | 1 |
| <a id="u-a16f0809d5"></a>L654 | `.balance-pill` | `@media (max-width: 340px)` | 1 |
| <a id="u-1568f50ed0"></a>L655 | `#balance` | `@media (max-width: 340px)` | 1 |
| <a id="u-9d034f364b"></a>L656 | `.fullscreen-btn` | `@media (max-width: 340px)` | 2 |

#### <a id="u-168a3c0b6c"></a>L658–677 · all mobile views and generic dialogs: compact but usable

`max-width: 520px` 时通用弹窗的紧凑样式：`.modal` 内边距 8px，`.modal-card` 限高 `calc(100dvh - 16px)`、内边距 14px、圆角 14px、`overscroll-behavior: contain`，标题 16px、`.modal-note` 11px。同时压缩自动售卖规则弹窗（`app.js` 的 `openAutoSellModal()`）里的 `.rule-group`、`.rule-row`、`.rule-hint`，其中数字/文本输入框宽 64px。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3e1a5729f1"></a>L659–677 | `@media (max-width: 520px)` |  | 12 条子规则 |
| <a id="u-78dd9f6f80"></a>L660 | `.modal` | `@media (max-width: 520px)` | 1 |
| <a id="u-e33b60e80f"></a>L661–666 | `.modal-card` | `@media (max-width: 520px)` | 4 |
| <a id="u-6c4ce37ac9"></a>L667 | `.modal-head` | `@media (max-width: 520px)` | 1 |
| <a id="u-9f36c691c1"></a>L668 | `.modal-head h3` | `@media (max-width: 520px)` | 1 |
| <a id="u-14ea488b3d"></a>L669 | `.modal-note` | `@media (max-width: 520px)` | 3 |
| <a id="u-12cc17d4dd"></a>L670 | `.modal-actions` | `@media (max-width: 520px)` | 1 |
| <a id="u-622aa195b6"></a>L671 | `.rule-group` | `@media (max-width: 520px)` | 3 |
| <a id="u-83d8a18257"></a>L672 | `.rule-group-title` | `@media (max-width: 520px)` | 2 |
| <a id="u-63b679ae8e"></a>L673 | `.rule-row` | `@media (max-width: 520px)` | 3 |
| <a id="u-9b3fe05359"></a>L674 | `.rule-label` | `@media (max-width: 520px)` | 1 |
| <a id="u-24c975ea82"></a>L675 | `.rule-row input[type="number"], .rule-row input[type="text"]` | `@media (max-width: 520px)` | 2 |
| <a id="u-7307df20fc"></a>L676 | `.rule-hint` | `@media (max-width: 520px)` | 2 |

#### <a id="u-69fbf8021e"></a>L679–748 · v6.1 card faces, codex and showcase · 第1部分

卡面与图鉴展示区样式（上半）：`body.card-viewer-open` 锁滚动（由 `card-viewer.js` 切换）；`.art` 统一为 `1 / 2` 竖版卡面比例。图鉴顶部“我的展示”面板 `.showcase-panel`（`app.js` 渲染进 `#collectionShowcase`）左边是卡面缩略图 `.showcase-card`，右边是来源、大字卡名、资料行 `.showcase-meta`、操作按钮 `.showcase-action`（`.primary` 为 `--accent` 实底）和展示号，背景带一圈品质色光晕；`.showcase-empty` 是无卡时的单列空态。另含自定义展示弹窗的 `.showcase-picker-head`、`.showcase-auto-btn` 和限高 `min(58vh, 620px)` 可滚动的 `.showcase-picker-list`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-37c891d9ea"></a>L680 | `body.card-viewer-open` |  | 1 |
| <a id="u-345961322f"></a>L682 | `.art` |  | 2 |
| <a id="u-7c994bc66e"></a>L684 | `.collection-grid` |  | 1 |
| <a id="u-4a6bc16759"></a>L685 | `.codex-showcase` |  | 1 |
| <a id="u-89c1ad62c4"></a>L686–696 | `.showcase-panel` |  | 9 |
| <a id="u-dd63bd4f80"></a>L697–698 | `.showcase-panel p, .showcase-panel h3` |  | 1 |
| <a id="u-c0e6d18283"></a>L699 | `.showcase-copy` |  | 1 |
| <a id="u-2253b728d3"></a>L700–701 | `.showcase-kicker, .showcase-owner` |  | 2 |
| <a id="u-55ba71db76"></a>L702 | `.showcase-copy h3` |  | 4 |
| <a id="u-209e48833c"></a>L703 | `.showcase-meta` |  | 5 |
| <a id="u-a18641f365"></a>L704 | `.showcase-meta > *` |  | 1 |
| <a id="u-140a4422c6"></a>L705 | `.showcase-meta b` |  | 2 |
| <a id="u-68ae17dc38"></a>L706 | `.showcase-actions` |  | 4 |
| <a id="u-8116b590df"></a>L707–718 | `.showcase-action` |  | 10 |
| <a id="u-ac062812ab"></a>L719 | `.showcase-action:hover` |  | 1 |
| <a id="u-dfe2e7aa28"></a>L720 | `.showcase-action.primary` |  | 4 |
| <a id="u-18672774ba"></a>L721–731 | `.showcase-card` |  | 9 |
| <a id="u-6794c4361e"></a>L732 | `.showcase-card:hover` |  | 1 |
| <a id="u-2b16cde1dc"></a>L733 | `.showcase-card img` |  | 4 |
| <a id="u-6e61625253"></a>L734 | `.showcase-empty` |  | 1 |
| <a id="u-6106c100a0"></a>L735 | `.showcase-picker-head` |  | 5 |
| <a id="u-acd86d6405"></a>L736 | `.showcase-picker-head p` |  | 5 |
| <a id="u-5055c2d3c3"></a>L737–747 | `.showcase-auto-btn` |  | 9 |
| <a id="u-b3468d3119"></a>L748 | `.showcase-picker-list` |  | 6 |

#### <a id="u-8ab35c1cd3"></a>L749–851 · v6.1 card faces, codex and showcase · 第2部分

v6.1 样式（下半）：自定义展示弹窗的选项行 `.showcase-option`（42px 缩略卡面 + 省略号截断的名称 + 右侧标记，`.active` 时边框与标记变为强调色），以及图鉴按源文件/期分组的列表——`.dex-source` 是 `<details>`，用 `content-visibility: auto; contain-intrinsic-size: 620px` 延迟屏外渲染，`.dex-source-head` 隐藏原生三角，改用 `::after` 的 `▾` 随 `[open]` 旋转。`.dex-pairs` 为 `repeat(auto-fill, minmax(210px, 1fr))` 网格，每个 `.dex-pair` 内 `.dex-forms` 两列放精一/精二的 `.dex-form` 按钮，有 6 星卡的干员四张排成两行（`.dex-face` 比例 `1 / 2`），未点亮的 `.dex-form.locked` 图片做灰度变暗。`≤720px` 时展示面板缩小缩略图、`.dex-pairs` 改单列，`≤430px` 再缩小选项缩略图和文字；末尾把 `#collectionGrid.collection-grid` 定为单列 grid（`gap: 12px`）。`.dex-source-list` 在当前 `app.js`/`index.html` 中没有对应元素。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3cb0e30e57"></a>L749–762 | `.showcase-option` |  | 12 |
| <a id="u-410ed9916b"></a>L763 | `.showcase-option:hover, .showcase-option.active` |  | 1 |
| <a id="u-afab0dcf60"></a>L764 | `.showcase-option-art` |  | 5 |
| <a id="u-f138b89adf"></a>L765 | `.showcase-option-art img` |  | 4 |
| <a id="u-106bc16a8e"></a>L766 | `.showcase-option-info` |  | 4 |
| <a id="u-5346908591"></a>L767 | `.showcase-option-info strong` |  | 5 |
| <a id="u-35ed7f72ae"></a>L768 | `.showcase-option-info small` |  | 3 |
| <a id="u-2459454f34"></a>L769 | `.showcase-option-mark` |  | 3 |
| <a id="u-2ef396b89b"></a>L770 | `.showcase-option.active .showcase-option-mark` |  | 1 |
| <a id="u-fc207fe7a2"></a>L772 | `.dex-source-list` |  | 2 |
| <a id="u-06221d8241"></a>L773–780 | `.dex-source` |  | 6 |
| <a id="u-2c1801e22a"></a>L781–790 | `.dex-source-head` |  | 8 |
| <a id="u-e9760072f0"></a>L791 | `.dex-source-head::-webkit-details-marker` |  | 1 |
| <a id="u-527d86b162"></a>L792 | `.dex-source-head::after` |  | 5 |
| <a id="u-30f904f95f"></a>L793 | `.dex-source[open] > .dex-source-head::after` |  | 1 |
| <a id="u-4d7719f229"></a>L794 | `.dex-source-title` |  | 4 |
| <a id="u-06cc645c2d"></a>L795 | `.dex-source-title b` |  | 3 |
| <a id="u-1870e424ba"></a>L796 | `.dex-source-title i` |  | 3 |
| <a id="u-fed4ac9484"></a>L797 | `.dex-source-count` |  | 3 |
| <a id="u-c16b7fa619"></a>L798–803 | `.dex-pairs` |  | 4 |
| <a id="u-bbdbd33b2e"></a>L804–810 | `.dex-pair` |  | 5 |
| <a id="u-b5de67d695"></a>L811 | `.dex-pair-head` |  | 5 |
| <a id="u-45115e97ca"></a>L812 | `.dex-pair-head strong` |  | 7 |
| <a id="u-c2ba87a78c"></a>L813 | `.dex-pair-head span` |  | 3 |
| <a id="u-359558697d"></a>L814 | `.dex-forms` |  | 3 |
| <a id="u-406e95c8b2"></a>L815–826 | `.dex-form` |  | 10 |
| <a id="u-8a21eb2e7d"></a>L827 | `.dex-form:focus-visible` |  | 3 |
| <a id="u-8715b04544"></a>L828 | `.dex-face` |  | 6 |
| <a id="u-d435e7b488"></a>L829 | `.dex-face img` |  | 4 |
| <a id="u-21e8d0b0ed"></a>L830 | `.dex-form.locked .dex-face img` |  | 2 |
| <a id="u-752005f9e8"></a>L831 | `.dex-form.locked` |  | 1 |
| <a id="u-08050ac4c5"></a>L832 | `.dex-form-meta` |  | 3 |
| <a id="u-a928253d09"></a>L833 | `.dex-state` |  | 3 |
| <a id="u-fff95da7d8"></a>L834 | `.dex-form.locked .dex-state` |  | 1 |
| <a id="u-25d181a0a1"></a>L835–841 | `@media (max-width: 720px)` |  | 5 条子规则 |
| <a id="u-a00c43cf42"></a>L836 | `.showcase-panel` | `@media (max-width: 720px)` | 3 |
| <a id="u-223ac8787a"></a>L837 | `.showcase-empty` | `@media (max-width: 720px)` | 1 |
| <a id="u-62c39b359b"></a>L838 | `.dex-pairs` | `@media (max-width: 720px)` | 2 |
| <a id="u-7c44af1a8b"></a>L839 | `.dex-source-head` | `@media (max-width: 720px)` | 1 |
| <a id="u-19a6a199f6"></a>L840 | `.showcase-picker-list` | `@media (max-width: 720px)` | 1 |
| <a id="u-1d831135b2"></a>L842–846 | `@media (max-width: 430px)` |  | 3 条子规则 |
| <a id="u-3de0945055"></a>L843 | `.showcase-option-art` | `@media (max-width: 430px)` | 1 |
| <a id="u-0570f1fc12"></a>L844 | `.dex-pair` | `@media (max-width: 430px)` | 1 |
| <a id="u-614790d62b"></a>L845 | `.dex-pair-head strong` | `@media (max-width: 430px)` | 1 |
| <a id="u-75c1136d5c"></a>L848 | `#collectionGrid.collection-grid` |  | 2 |
| <a id="u-fc4cc7ec51"></a>L849 | `.dex-source` |  | 1 |
| <a id="u-fcebfdefe1"></a>L851 | `#collectionGrid.collection-grid` |  | 1 |

#### <a id="u-314d90cfac"></a>L853–855 · account gate helpers

找回密码弹窗里的表单 `.recover-form` 收紧字段和按钮间距。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-627301e032"></a>L854 | `.recover-form` |  | 1 |
| <a id="u-65eb19fbc5"></a>L855 | `.recover-form .modal-actions` |  | 1 |

#### <a id="u-6dfd0cd5d3"></a>L857–872 · account deletion

游客账号注销相关样式：`.btn.danger` 是透明底的危险色描边按钮（边框用 `color-mix` 混合 `--danger` 与 `--btn-border`，用于菜单抽屉的 `#deleteGuestButton`），`.btn.danger-solid` 是 `--danger` 实底白字的确认按钮（`#deleteGuestConfirm`）。`.delete-guest-target` 是 `app.js` 的 `openDeleteGuestModal()` 弹窗里显示“即将注销 / 玩家名 / 游客存档”的信息卡，带淡红边框和 `--field-bg` 底色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-39aa857182"></a>L858 | `.btn.danger` |  | 3 |
| <a id="u-2937e70d1e"></a>L859 | `.btn.danger:hover` |  | 2 |
| <a id="u-99e23cd201"></a>L860 | `.btn.danger-solid` |  | 3 |
| <a id="u-2d78744acd"></a>L861 | `.btn.danger-solid:hover` |  | 1 |
| <a id="u-f0383d2e1a"></a>L862–869 | `.delete-guest-target` |  | 6 |
| <a id="u-3017f8f3eb"></a>L870 | `.delete-guest-target span` |  | 2 |
| <a id="u-1ae077f03f"></a>L871 | `.delete-guest-target strong` |  | 3 |
| <a id="u-35fbe353c6"></a>L872 | `.delete-guest-target small` |  | 2 |

### `public/_v024/minigames/pass/theme.css` <a id="f-d9d5bc57e5"></a>

> 主站和农庄共用的配色与字体：四个本地字体、镭射渐变 `--foil`、深浅两套颜色变量和缘元图标，在其他样式之前加载。

- 类型 css · 101 行 · 3,045 字节 · blob `1fd81902c2` · 解析：postcss · 索引单元 12
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)、[`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a)
- 引用：[`public/_v024/minigames/pass/coin.svg`](04-frontend-html.md#f-837682bcdb)、[`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a)、[`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b)、[`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067)、[`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a)

#### <a id="u-bec5f5cbac"></a>L1–27 · 配色和印刷字体，主站和农庄共用这一份，在各自的样式之前加载。 整体是冷灰中性底，彩色只来自卡面、盒子和少量镭射装饰（--foil）。主站用…

文件说明和四个本地字体的声明：头像用的宋体 `YYZ Serif`，盒面印刷体 `Pass Print`、`Pass Print SC`、`Pass Narrow`；后面是不随明暗变化的镭射渐变 `--foil`、字体变量和印章色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-fb5bff89e6"></a>L4–9 | `@font-face` |  | 4 条子规则 |
| <a id="u-c86fb21b1a"></a>L10–15 | `@font-face` |  | 4 条子规则 |
| <a id="u-12e7884b05"></a>L16–21 | `@font-face` |  | 4 条子规则 |
| <a id="u-dd0198a5fd"></a>L22–27 | `@font-face` |  | 4 条子规则 |

#### <a id="u-b55c3caae8"></a>L29–39 · 缘元的钱币，主站和农庄到处都是这一枚；大小由所在的地方定

缘元图标 `.coin-mark`：底图是 `coin.svg`，默认 21 像素，各处按需要改大小。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3423927402"></a>L30 | `.coin-mark` |  | 4 |
| <a id="u-8ca37b6118"></a>L32–39 | `:root` |  | 5 |

#### <a id="u-18d4272cae"></a>L41–71 · 深色

深色方案的全部颜色变量。主站用 `body.theme-dark`，农庄用根节点的 `data-theme`，都认。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b3e6a5a77b"></a>L42–71 | `:root, body.theme-dark, [data-theme="dark"] body` |  | 26 |

#### <a id="u-7bfa51b850"></a>L73–101 · 浅色

浅色方案：把同名变量换成浅灰底白面板的一套，`--accent` 从近白换成近黑。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e6d1d6fee9"></a>L74–101 | `body` |  | 26 |

### `public/_v024/minigames/pass/ui.css` <a id="f-bcb1fd8276"></a>

> 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含品牌头像、嵌在主页上的农庄、画质选项、导航栏与滑块、页面切换过渡、盒面风格的首页轮播与首页各卡片、「我的」页、头像与编辑资料弹窗、小卡片的星级颜色与光效。配色变量和字体在 `theme.css`，抽卡页在 `draw.css`，开盒动画在 `reveal.css`。

- 类型 css · 391 行 · 22,880 字节 · blob `97f50e4ad5` · 解析：postcss · 索引单元 285
- 被引用：[`public/_v024/minigames/pass/home-play.css`](#f-ac2ecb6ca3)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/warehouse.css`](#f-d4eac4d787)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/draw.css`](#f-900fc6774e)、[`public/_v024/minigames/pass/home-play.css`](#f-ac2ecb6ca3)、[`public/_v024/minigames/pass/market.css`](#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e)、[`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79)、[`public/_v024/minigames/pass/style.css`](#f-a56c69a095)、[`public/_v024/minigames/pass/theme.css`](#f-d9d5bc57e5)

#### <a id="u-0ef6f31f65"></a>L1–19 · 界面层：徽记与缘元、导航栏、首页、我的。 在 style.css 与 market.css 之后加载，配色和字体在 theme.css；抽…

文件说明：这份样式管哪几部分、加载顺序，以及配色和字体在 `theme.css`；后面是正文的字号和点按时的焦点样子。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c5bcd95d28"></a>L4 | `:root` |  | 1 |
| <a id="u-b6bc005b73"></a>L5 | `.brand-mark` |  | 2 |
| <a id="u-a83a8987db"></a>L6–7 | `.panel h2, .modal-head h3` |  | 2 |
| <a id="u-a3205f2407"></a>L8 | `.panel h2` |  | 1 |
| <a id="u-77df3d1c9e"></a>L9–14 | `#balance, .balance-popover-value, .me-stats dd, .almanac-date strong, .home-codex b, .home-index strong` |  | 1 |
| <a id="u-93f9483e94"></a>L15 | `button` |  | 2 |
| <a id="u-d1a0fce174"></a>L16 | `button:focus:not(:focus-visible)` |  | 1 |
| <a id="u-fbdd986ad7"></a>L18 | `.icon-sprite` |  | 4 |
| <a id="u-32378ffaf6"></a>L19 | `.icon` |  | 8 |

#### <a id="u-3bbc279661"></a>L21–27 · 徽记与缘元

品牌头像 `img.brand-logo` 的圆角、「新」标和暗色模式开关滑块的配色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-514ac52823"></a>L22 | `img.brand-logo` |  | 3 |
| <a id="u-935aca534d"></a>L23 | `.tag-new` |  | 2 |
| <a id="u-d431f90965"></a>L24 | `.theme-switch[aria-checked="true"] .theme-switch-thumb` |  | 1 |
| <a id="u-32d556f93d"></a>L26 | `.link-btn` |  | 3 |
| <a id="u-0652c6958c"></a>L27 | `.link-btn:hover` |  | 1 |

#### <a id="u-873cb635d4"></a>L29–33 · 顶栏与导航

顶栏描边、余额胶囊与全屏按钮的底色，以及导航栏 `.tab-bar` 的横向排列。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-8560d3ca7e"></a>L30 | `.topbar` |  | 1 |
| <a id="u-db1990f05b"></a>L31–32 | `.balance-pill, .fullscreen-btn` |  | 1 |
| <a id="u-d8888e74a2"></a>L33 | `.tab-bar` |  | 1 |

#### <a id="u-f1d9664f96"></a>L34–50 · 安卓 APP 里本来就是全屏

APP 内隐藏全屏按钮（`.in-app`），以及导航按钮 `.tab-link` 的通用样式：当前页加粗、图标填色，并弹跳一下。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-1bf41df0f1"></a>L35 | `.in-app .fullscreen-btn` |  | 1 |
| <a id="u-b466a72abe"></a>L36–44 | `.tab-link` |  | 7 |
| <a id="u-b54471e778"></a>L45 | `.tab-link:hover` |  | 1 |
| <a id="u-4e3aedf373"></a>L46 | `.tab-link.active` |  | 2 |
| <a id="u-234b06cd45"></a>L47 | `.tab-link > *` |  | 1 |
| <a id="u-41adfab631"></a>L48 | `.tab-link .icon` |  | 1 |
| <a id="u-fe7503b494"></a>L49 | `.tab-link.active .icon` |  | 2 |
| <a id="u-abb9fe299d"></a>L50 | `@keyframes tab-pop` |  | 2 条子规则 |
| <a id="u-b1cff3ebe1"></a>L50 | `35%` | `@keyframes tab-pop` | 1 |
| <a id="u-29bab0b4b1"></a>L50 | `70%` | `@keyframes tab-pop` | 1 |

#### <a id="u-fcf679ec36"></a>L51–88 · 跟着当前页滑动的底块，位置由 motion.js 写入

导航栏的滑动底块 `.tab-glide` 和各宽度的布局：761px 以上位于顶栏中间，761–1000px 只留文字；760px 及以下固定在页面底部，图标在上文字在下，底块是图标后面的镭射色胶囊，并给手势条留空。同一断点里还把提示 `.toast` 移到顶部，并隐藏二级页的返回按钮 `.collection-back`（手机用侧滑返回）。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-b27f277b3d"></a>L52 | `.tab-glide` |  | 5 |
| <a id="u-191f84a504"></a>L53 | `.tab-glide::before` |  | 2 |
| <a id="u-9a7805c2ca"></a>L54 | `.tab-link:focus-visible` |  | 3 |
| <a id="u-5a6a92ce54"></a>L55–60 | `@media (min-width: 761px)` |  | 4 条子规则 |
| <a id="u-8eb9122f54"></a>L56 | `.tab-bar` | `@media (min-width: 761px)` | 7 |
| <a id="u-f3f023a5e4"></a>L57 | `.tab-link` | `@media (min-width: 761px)` | 4 |
| <a id="u-1e5b1e0676"></a>L58 | `.tab-glide::before` | `@media (min-width: 761px)` | 3 |
| <a id="u-359ca8989e"></a>L59 | `.tab-link .icon` | `@media (min-width: 761px)` | 2 |
| <a id="u-d8ce9e4f7d"></a>L61–65 | `@media (min-width: 761px) and (max-width: 1000px)` |  | 2 条子规则 |
| <a id="u-b573a8f984"></a>L62–63 | `.tab-link .icon, .brand-sub` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-755d574136"></a>L64 | `.tab-link` | `@media (min-width: 761px) and (max-width: 1000px)` | 1 |
| <a id="u-f2a2ffc549"></a>L66–68 | `@media (min-width: 761px) and (max-height: 560px)` |  | 1 条子规则 |
| <a id="u-a0e43956a2"></a>L67 | `.tab-bar` | `@media (min-width: 761px) and (max-height: 560px)` | 1 |
| <a id="u-195640d263"></a>L69–88 | `@media (max-width: 760px)` |  | 10 条子规则 |
| <a id="u-d76ceba0d0"></a>L70 | `:root` | `@media (max-width: 760px)` | 1 |
| <a id="u-90c6a4e117"></a>L71–79 | `.tab-bar` | `@media (max-width: 760px)` | 7 |
| <a id="u-13248f0cbe"></a>L80 | `.tab-link` | `@media (max-width: 760px)` | 6 |
| <a id="u-d0a1a2cf55"></a>L81 | `.tab-link.active .icon` | `@media (max-width: 760px)` | 1 |
| <a id="u-9d0c289717"></a>L82 | `.tab-glide` | `@media (max-width: 760px)` | 1 |
| <a id="u-e13c99073b"></a>L83 | `.tab-glide::before` | `@media (max-width: 760px)` | 7 |
| <a id="u-9b9c51a63d"></a>L84 | `body.game-open .content` | `@media (max-width: 760px)` | 1 |
| <a id="u-6fc0b5bf9e"></a>L85 | `.toast` | `@media (max-width: 760px)` | 5 |
| <a id="u-7299707c3c"></a>L87 | `.collection-back` | `@media (max-width: 760px)` | 1 |

#### <a id="u-59716294f9"></a>L89–99 · 横屏手机高度很紧，导航只留文字

宽度 760px 以内且高度 560px 以内的横屏手机：导航栏降到 34px 高，只显示文字，底块相应变矮。另含提示 `.toast` 的滑入动画。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-a858669442"></a>L90–96 | `@media (max-width: 760px) and (max-height: 560px)` |  | 5 条子规则 |
| <a id="u-3c56a7da35"></a>L91 | `:root` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-45b9b0c05a"></a>L92 | `.tab-link .icon` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-785376d32d"></a>L93 | `.tab-glide::before` | `@media (max-width: 760px) and (max-height: 560px)` | 2 |
| <a id="u-8328a4b1dc"></a>L94 | `.tab-link` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-4edda75470"></a>L95 | `.tab-link.active` | `@media (max-width: 760px) and (max-height: 560px)` | 1 |
| <a id="u-c36c57528d"></a>L98 | `.toast` |  | 1 |
| <a id="u-7ac0b8c86e"></a>L99 | `@keyframes toast-in` |  | 1 条子规则 |
| <a id="u-8c9488f3be"></a>L99 | `from` | `@keyframes toast-in` | 2 |

#### <a id="u-5039862615"></a>L101–118 · 页面切换（motion.js）

页面切换过渡：`motion.js` 在 `<html>` 上写 `data-go`，这里据此决定旧页面淡出、新页面从左右滑入或缩放进入；只动 `.content`，导航栏不参与。不支持 View Transitions 时只让新页面滑入。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ff36cea276"></a>L102 | `html[data-go]` |  | 2 |
| <a id="u-893c58173d"></a>L103 | `html[data-go="next"]` |  | 1 |
| <a id="u-c81a79cba0"></a>L104 | `html[data-go="prev"]` |  | 1 |
| <a id="u-221bd7cafa"></a>L105 | `html[data-go="in"]` |  | 1 |
| <a id="u-4eef319ea5"></a>L106 | `html[data-go="out"]` |  | 1 |
| <a id="u-53dd1ce8b9"></a>L107 | `html[data-go] .content` |  | 1 |
| <a id="u-2f2ee49a39"></a>L108 | `::view-transition` |  | 1 |
| <a id="u-d2c20e22d2"></a>L109 | `html[data-go]::view-transition-old(root)` |  | 1 |
| <a id="u-b4fb6ac28a"></a>L110 | `html[data-go]::view-transition-new(root)` |  | 1 |
| <a id="u-956413e565"></a>L111 | `html[data-go]::view-transition-group(page)` |  | 2 |
| <a id="u-bea910b994"></a>L112 | `html[data-go]::view-transition-old(page)` |  | 2 |
| <a id="u-1309c32474"></a>L113 | `html[data-go]::view-transition-new(page)` |  | 2 |
| <a id="u-6e6cbd14b3"></a>L114 | `@keyframes page-out` |  | 1 条子规则 |
| <a id="u-4e46e414ab"></a>L114 | `to` | `@keyframes page-out` | 2 |
| <a id="u-4c353cb2e4"></a>L115 | `@keyframes page-in` |  | 1 条子规则 |
| <a id="u-5c979d5cd5"></a>L115 | `from` | `@keyframes page-in` | 2 |
| <a id="u-799bd4d97c"></a>L116–118 | `@supports not (view-transition-name: none)` |  | 1 条子规则 |
| <a id="u-cca5b050f5"></a>L117 | `html[data-go] .content > .view` | `@supports not (view-transition-name: none)` | 1 |

#### <a id="u-791b6966ad"></a>L120–139 · 首页

首页布局 `.home-view`：宽屏为两列的网格（轮播与今日、横贯两列的玩法、最近抽到与行情、公告与活动），并定义各卡片的内边距、标题行和文字按钮大小。窄屏改单列的规则在轮播段落末尾。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-2cd0bb7241"></a>L121–128 | `.home-view` |  | 6 |
| <a id="u-ab200a8452"></a>L129 | `.home-view > *` |  | 1 |
| <a id="u-60ee37539a"></a>L130 | `.guide-carousel` |  | 3 |
| <a id="u-b5e6aa6df9"></a>L131 | `.home-today` |  | 1 |
| <a id="u-6abd9ed132"></a>L132 | `.home-market` |  | 1 |
| <a id="u-a628cad6c9"></a>L133 | `.home-recent` |  | 1 |
| <a id="u-019843f2d6"></a>L134 | `.notice-panel` |  | 1 |
| <a id="u-f275f064c7"></a>L135 | `.event-panel` |  | 1 |
| <a id="u-69fa2ec383"></a>L136 | `.home-view .panel` |  | 2 |
| <a id="u-5a2ee263d3"></a>L137 | `.home-view .panel-head` |  | 3 |
| <a id="u-f1b1ac4711"></a>L138 | `.home-view .panel-head h2` |  | 1 |
| <a id="u-640ed00192"></a>L139 | `.home-view .link-btn` |  | 3 |

#### <a id="u-b9ed713f52"></a>L141–246 · 轮播做成盒面的样子：镭射彩底、黑色印刷字、斜纹和四道短杠

首页各卡片的样式。轮播 `.guide-slide` 做成盒面：每页的底色 `--coat` 由 `guide.js` 写在元素上，叠镭射彩光，右侧 `.guide-slide-print` 是四道短杠和斜纹，下方圆点与页码。其后是今日日历 `.almanac`、签到低保按钮 `.home-welfare`、图鉴进度 `.home-codex`、行情 `.home-market`（红涨绿跌 `--rise`/`--fall`、折线 `.home-spark`、涨跌榜 `.home-movers`）、最近抽到 `.home-card`、各星级、红色大隐藏和棱彩版的描边色 `--rarity-line`，以及 1000px 和 760px 两档适配。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-256bf36590"></a>L142 | `.guide-carousel` |  | 2 |
| <a id="u-a959da3d9c"></a>L143–144 | `.guide-carousel-viewport, .guide-carousel-track` |  | 1 |
| <a id="u-3e6771447e"></a>L145–158 | `.guide-slide` |  | 9 |
| <a id="u-0bc7bafc48"></a>L159 | `.guide-slide-copy` |  | 3 |
| <a id="u-ff2b7e5dbd"></a>L160 | `.guide-slide-badge` |  | 6 |
| <a id="u-7741b18d6e"></a>L161 | `.guide-slide h2` |  | 4 |
| <a id="u-fff43ba168"></a>L162 | `.guide-slide p` |  | 3 |
| <a id="u-01e7052aab"></a>L163–164 | `.guide-slide .guide-slide-btn, .guide-slide .guide-slide-btn:hover` |  | 8 |
| <a id="u-6dd1264b71"></a>L165 | `.guide-slide-print` |  | 4 |
| <a id="u-d908858d4e"></a>L166 | `.guide-slide-print svg` |  | 3 |
| <a id="u-45cf612df9"></a>L167 | `.guide-slide-print::after` |  | 4 |
| <a id="u-efbffa7727"></a>L168 | `.guide-carousel-footer` |  | 7 |
| <a id="u-5e0f4e14c8"></a>L169 | `.guide-dots` |  | 3 |
| <a id="u-8bbb482de7"></a>L170 | `.guide-dot` |  | 5 |
| <a id="u-3ef8d344ac"></a>L171 | `.guide-dot.active` |  | 3 |
| <a id="u-7c5cccaf3c"></a>L172 | `.guide-counter` |  | 1 |
| <a id="u-cf22857edc"></a>L174 | `.home-today` |  | 4 |
| <a id="u-881b2e3dd3"></a>L175 | `.almanac` |  | 4 |
| <a id="u-f761680466"></a>L176 | `.almanac-date` |  | 5 |
| <a id="u-81578f3fee"></a>L177 | `.almanac-date strong` |  | 4 |
| <a id="u-7b28a24b21"></a>L178 | `.almanac-date span` |  | 3 |
| <a id="u-5337961a98"></a>L179 | `.almanac-lines` |  | 4 |
| <a id="u-8c5e736ad0"></a>L180 | `.almanac-lines div` |  | 3 |
| <a id="u-184ffd0fe1"></a>L181 | `.almanac-lines dt` |  | 10 |
| <a id="u-016b1e23bb"></a>L182 | `.almanac-lines div:last-child dt` |  | 2 |
| <a id="u-8921e97864"></a>L183 | `.almanac-lines dd` |  | 1 |
| <a id="u-dafacf9beb"></a>L184 | `.home-welfare` |  | 3 |
| <a id="u-aac0115a2a"></a>L185 | `.home-welfare .btn` |  | 3 |
| <a id="u-104d22c819"></a>L186 | `.home-welfare .btn:disabled` |  | 5 |
| <a id="u-d805c0399c"></a>L187 | `.home-codex` |  | 12 |
| <a id="u-7e6f839e25"></a>L188 | `.home-codex b` |  | 2 |
| <a id="u-ca32d105d9"></a>L189 | `.home-codex i` |  | 4 |
| <a id="u-1070c181fa"></a>L191 | `.home-market-body` |  | 2 |
| <a id="u-98507a26eb"></a>L192 | `.home-market-body button` |  | 6 |
| <a id="u-0a80c28e17"></a>L193 | `.home-market .mk-up` |  | 1 |
| <a id="u-cbed173a71"></a>L194 | `.home-market .mk-down` |  | 1 |
| <a id="u-c55d1bde74"></a>L195 | `body.game-open` |  | 2 |
| <a id="u-dcea55d8c3"></a>L196 | `body.game-open.theme-dark` |  | 2 |
| <a id="u-4eb1a4ef8c"></a>L197 | `.home-index` |  | 6 |
| <a id="u-c444097c5b"></a>L198 | `.home-index > span` |  | 3 |
| <a id="u-26aea2af46"></a>L199 | `.home-index strong` |  | 1 |
| <a id="u-e4499f53cb"></a>L200 | `.home-index small` |  | 3 |
| <a id="u-d5ab0a7a90"></a>L201 | `.home-spark` |  | 4 |
| <a id="u-f7cca19c8b"></a>L202 | `.home-spark polyline` |  | 4 |
| <a id="u-58ae616587"></a>L203 | `.home-spark polygon` |  | 2 |
| <a id="u-7f214c76d6"></a>L204 | `.home-movers` |  | 4 |
| <a id="u-6560a9097f"></a>L205 | `.home-movers button` |  | 7 |
| <a id="u-766ed2f672"></a>L206 | `.home-movers span` |  | 3 |
| <a id="u-d826fc86c5"></a>L207 | `.home-mine` |  | 3 |
| <a id="u-9ec8a40bf4"></a>L209 | `.home-recent-list` |  | 5 |
| <a id="u-6a0d459286"></a>L210 | `.home-recent-list::-webkit-scrollbar` |  | 1 |
| <a id="u-1e9c45e2a7"></a>L211 | `.home-card` |  | 8 |
| <a id="u-ffc1beeb06"></a>L212 | `.home-card img` |  | 6 |
| <a id="u-24552d57ed"></a>L213 | `.home-card span` |  | 5 |
| <a id="u-73839e89c7"></a>L214 | `.home-empty` |  | 8 |
| <a id="u-e1707ea455"></a>L215 | `.home-empty p` |  | 1 |
| <a id="u-52b5eed9a3"></a>L216 | `.s-1` |  | 1 |
| <a id="u-056df63b87"></a>L217 | `.s-2` |  | 1 |
| <a id="u-fb3b05466a"></a>L218 | `.s-3` |  | 1 |
| <a id="u-a19269858a"></a>L219 | `.s-4` |  | 1 |
| <a id="u-d6134b368d"></a>L220 | `.s-5` |  | 1 |
| <a id="u-a941923125"></a>L221 | `.s-6` |  | 1 |
| <a id="u-36378d9e61"></a>L222 | `.r-ultimate` |  | 1 |
| <a id="u-101e4b4ab0"></a>L223 | `.prism` |  | 1 |
| <a id="u-1bd767f708"></a>L225 | `.notice-row` |  | 1 |
| <a id="u-81673bcaec"></a>L226 | `.notice-title` |  | 1 |
| <a id="u-e17d535bef"></a>L227–228 | `.notice-date, .event-card > span:last-child` |  | 1 |
| <a id="u-b2fd80dc6a"></a>L229 | `.event-badge` |  | 1 |
| <a id="u-2ea6c41309"></a>L231–233 | `@media (max-width: 1000px)` |  | 1 条子规则 |
| <a id="u-1a29603dab"></a>L232 | `.home-view` | `@media (max-width: 1000px)` | 2 |
| <a id="u-6451e51b61"></a>L234–246 | `@media (max-width: 760px)` |  | 11 条子规则 |
| <a id="u-b02f9155b8"></a>L235 | `.home-view` | `@media (max-width: 760px)` | 1 |
| <a id="u-3ae35c8d45"></a>L236 | `.home-view .panel` | `@media (max-width: 760px)` | 1 |
| <a id="u-9b89c526ea"></a>L237 | `.guide-slide` | `@media (max-width: 760px)` | 2 |
| <a id="u-f56a3cb6a1"></a>L238 | `.guide-slide-copy` | `@media (max-width: 760px)` | 1 |
| <a id="u-ea4c32bdb5"></a>L239 | `.guide-slide h2` | `@media (max-width: 760px)` | 2 |
| <a id="u-e6770ed926"></a>L240 | `.guide-slide p` | `@media (max-width: 760px)` | 1 |
| <a id="u-b6c07afc34"></a>L241 | `.guide-slide .guide-slide-btn` | `@media (max-width: 760px)` | 3 |
| <a id="u-0362f39e8d"></a>L242 | `.guide-slide-print` | `@media (max-width: 760px)` | 3 |
| <a id="u-449d5ed879"></a>L243 | `.guide-slide-print svg` | `@media (max-width: 760px)` | 2 |
| <a id="u-9f2ae22c4d"></a>L244 | `.guide-slide-print::after` | `@media (max-width: 760px)` | 2 |
| <a id="u-041b0ecd21"></a>L245 | `.guide-carousel-footer` | `@media (max-width: 760px)` | 1 |

#### <a id="u-3048a0fb13"></a>L248–276 · 我的

「我的」页：最宽 640px 居中；账号卡含印章、账号文字和三格数字，下面是 54px 高的入口行；最下面 `.me-exit` 里是整行的退出按钮 `.me-logout` 和不显眼的注销文字按钮 `.me-delete`。宽度 520px 以内绑定按钮独占一行。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0c5ff48dc3"></a>L249 | `.me-view` |  | 4 |
| <a id="u-2508376fcf"></a>L250 | `.me-card` |  | 4 |
| <a id="u-a10f16b5b5"></a>L251 | `.me-card .brand-logo` |  | 3 |
| <a id="u-63c8acf6c0"></a>L252 | `.account-status` |  | 2 |
| <a id="u-bddedb02b8"></a>L253 | `.player-line` |  | 5 |
| <a id="u-e542b10d1c"></a>L254 | `.me-card .btn` |  | 1 |
| <a id="u-e927a5316e"></a>L255–258 | `@media (max-width: 520px)` |  | 2 条子规则 |
| <a id="u-d1c49d2124"></a>L256 | `.me-card` | `@media (max-width: 520px)` | 1 |
| <a id="u-6ba0610de9"></a>L257 | `.me-card .btn` | `@media (max-width: 520px)` | 1 |
| <a id="u-001121ad15"></a>L259 | `.me-stats` |  | 6 |
| <a id="u-093336aa90"></a>L260 | `.me-stats dt` |  | 2 |
| <a id="u-6e06cb5c09"></a>L261 | `.me-stats dd` |  | 4 |
| <a id="u-a4c36228a6"></a>L262 | `.me-list.panel` |  | 1 |
| <a id="u-f9650b7b99"></a>L263 | `.me-row` |  | 13 |
| <a id="u-d3684fbf10"></a>L264 | `.me-row:first-child` |  | 1 |
| <a id="u-3cfae07d94"></a>L265 | `button.me-row` |  | 1 |
| <a id="u-132e1db79e"></a>L266 | `button.me-row:hover` |  | 1 |
| <a id="u-e64eac4c88"></a>L267 | `.me-row > span` |  | 1 |
| <a id="u-91d7998e52"></a>L268 | `.me-row > .me-value` |  | 4 |
| <a id="u-6e0df42681"></a>L269 | `.me-row .icon:first-child` |  | 1 |
| <a id="u-e45d8986d8"></a>L270 | `.me-row .icon:last-child` |  | 3 |
| <a id="u-6f593cddf6"></a>L271 | `.me-exit` |  | 3 |
| <a id="u-fe4c3533d1"></a>L272 | `.me-logout` |  | 13 |
| <a id="u-ca3c89568f"></a>L273 | `.me-logout .icon` |  | 3 |
| <a id="u-80d746b25b"></a>L274 | `.me-logout:hover` |  | 1 |
| <a id="u-f2aa0bd12e"></a>L275 | `.me-delete` |  | 7 |
| <a id="u-bbf681ed62"></a>L276 | `.me-delete:hover` |  | 1 |

#### <a id="u-fc428b386e"></a>L278–298 · 仓库与抽卡结果的卡片

抽卡结果与仓库的小卡片：520px 以内每行三张；定义各星级、红色大隐藏和棱彩版的文字色 `--rarity-ink`，明暗各一套；棱彩版另有一段彩虹渐变 `--prism`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-c9d2a3182a"></a>L279–282 | `@media (max-width: 520px)` |  | 1 条子规则 |
| <a id="u-f9a12477ba"></a>L280–281 | `.result-grid, .inventory-list` | `@media (max-width: 520px)` | 2 |
| <a id="u-f93507f9c5"></a>L283 | `.s-1` |  | 1 |
| <a id="u-d1b4394853"></a>L284 | `.s-2` |  | 1 |
| <a id="u-a0a94501df"></a>L285 | `.s-3` |  | 1 |
| <a id="u-ba61700574"></a>L286 | `.s-4` |  | 1 |
| <a id="u-be9ce31c71"></a>L287 | `.s-5` |  | 1 |
| <a id="u-bf483fc265"></a>L288 | `.s-6` |  | 1 |
| <a id="u-53dfeccbfa"></a>L289 | `.r-ultimate` |  | 1 |
| <a id="u-15a0f7d1cf"></a>L290 | `.prism` |  | 2 |
| <a id="u-f69a06e0d4"></a>L291 | `.theme-dark .s-1` |  | 1 |
| <a id="u-7da4f7bfe4"></a>L292 | `.theme-dark .s-2` |  | 1 |
| <a id="u-28b709f8af"></a>L293 | `.theme-dark .s-3` |  | 1 |
| <a id="u-4eaf63c963"></a>L294 | `.theme-dark .s-4` |  | 1 |
| <a id="u-5ed5bf8c0d"></a>L295 | `.theme-dark .s-5` |  | 1 |
| <a id="u-589c490a79"></a>L296 | `.theme-dark .s-6` |  | 1 |
| <a id="u-64eb449ab6"></a>L297 | `.theme-dark .r-ultimate` |  | 1 |
| <a id="u-f08fa6c8ba"></a>L298 | `.theme-dark .prism` |  | 2 |

#### <a id="u-c3c0876456"></a>L299–301 · 棱彩版的星星是一段彩虹渐变

棱彩版小卡片和图鉴展示位上的星星：用 `--prism` 渐变做背景再裁成文字形状，六颗星连成一道彩虹。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-3eaa1668c2"></a>L300–301 | `.prism:is(.pass-tile, .showcase-panel) p b, .prism .showcase-meta b` |  | 4 |

#### <a id="u-a730876d2c"></a>L302–321 · 6 星和大隐藏的缩略图隔几秒扫过一道光。光带只有卡面一半宽：每张卡的动画各占一块显存，做大了一屏几十张就卡

6 星和大隐藏小卡片隔几秒扫过的光，颜色由 `--sheen` 定；光带只有卡面一半宽，免得一屏几十张时占太多显存。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-93db3e87ec"></a>L303–313 | `.pass-tile:is(.r-epic, .r-legendary, .r-ultimate) .art::after` |  | 9 |
| <a id="u-6d30e3c74b"></a>L314 | `.pass-tile.r-legendary .art::after` |  | 2 |
| <a id="u-7a84641c33"></a>L315 | `.pass-tile.r-ultimate .art::after` |  | 2 |
| <a id="u-5931717edd"></a>L316 | `.pass-tile.prism .art::after` |  | 1 |
| <a id="u-1a1c578390"></a>L317 | `.pass-tile.r-ultimate .art` |  | 1 |
| <a id="u-e8b8620a67"></a>L318 | `.pass-tile.prism .art` |  | 1 |
| <a id="u-259473c1dd"></a>L319 | `.pass-tile.r-legendary .art` |  | 1 |
| <a id="u-bf4ef13a5b"></a>L320 | `.pass-tile.r-epic .art` |  | 1 |
| <a id="u-e478d85aff"></a>L321 | `@keyframes tile-sweep` |  | 2 条子规则 |
| <a id="u-c856d3585e"></a>L321 | `0%, 55%` | `@keyframes tile-sweep` | 1 |
| <a id="u-5a85cca18c"></a>L321 | `100%` | `@keyframes tile-sweep` | 1 |

#### <a id="u-01379c3f0d"></a>L323–326 · 盖在主页上的农庄（play-frame.js），新玩法的在 home-play.css

农庄 iframe `.farm-frame` 盖满主页，打开后才显示，这时主页隐藏。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ba08e89db9"></a>L324 | `.farm-frame` |  | 9 |
| <a id="u-3a7e371f61"></a>L325 | `.farm-open .farm-frame` |  | 2 |
| <a id="u-eea445c38e"></a>L326 | `.farm-open #game` |  | 1 |

#### <a id="u-99a8b4fa01"></a>L328–347 · 选卡片画质

画质弹窗里的一排选项：名字加一句说明，右边一个圆圈，选中的描边并填上圆点。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-4e9fd4cfb1"></a>L329 | `.quality-list` |  | 2 |
| <a id="u-2e3992b498"></a>L330–340 | `.quality-list button` |  | 9 |
| <a id="u-24f5c6748d"></a>L341 | `.quality-list b` |  | 1 |
| <a id="u-79dd8c7134"></a>L342 | `.quality-list span` |  | 2 |
| <a id="u-045e762700"></a>L343–347 | `.quality-list [aria-checked="true"]` |  | 3 |

#### <a id="u-d77d39ee5f"></a>L349–366 · 图鉴与弹窗：手机上的小字放大到能看清

放大图鉴、展示位和弹窗里的小字，并把按钮高度调到便于点按；宽度 520px 以内再放大弹窗说明文字。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ab92ef037d"></a>L350 | `.dex-source-title b` |  | 1 |
| <a id="u-752555136e"></a>L351–353 | `.dex-source-title i, .dex-source-count, .dex-pair-head strong` |  | 1 |
| <a id="u-f8ac40e3b7"></a>L354–356 | `.dex-form-meta, .dex-state, .dex-pair-head span` |  | 1 |
| <a id="u-33e90c8de4"></a>L357 | `.collection-back` |  | 1 |
| <a id="u-08dc3e72cf"></a>L358 | `.modal-card` |  | 1 |
| <a id="u-87a64663f5"></a>L359–366 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-dfb88122fd"></a>L360–361 | `.modal-note, .rule-row` | `@media (max-width: 520px)` | 1 |
| <a id="u-77e091a7c0"></a>L362–364 | `.rule-group-title, .rule-hint, .odds-note` | `@media (max-width: 520px)` | 1 |
| <a id="u-8199e804d9"></a>L365 | `.modal .btn` | `@media (max-width: 520px)` | 1 |

#### <a id="u-2aa363d9ee"></a>L368–391 · 头像与资料

头像 `.avatar`（圆形、无图时显示字，没有名字的 `.avatar-emblem` 显示图标上的人像 `face.webp`）、「我的」页的头像一行 `.me-face`，以及「编辑资料」弹窗 `.pf-*` 的裁剪圆框、缩放滑块、选图按钮和昵称输入框。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-6d3405f3ce"></a>L369 | `.avatar` |  | 11 |
| <a id="u-70998d3df3"></a>L370 | `.avatar-emblem` |  | 1 |
| <a id="u-58d66e1085"></a>L371 | `.avatar img` |  | 5 |
| <a id="u-19270b4e20"></a>L372 | `.me-face` |  | 12 |
| <a id="u-71ea5a9d0f"></a>L373 | `.me-face .avatar` |  | 3 |
| <a id="u-cb834e4b68"></a>L374 | `.me-face .account-status` |  | 4 |
| <a id="u-ed77517d2c"></a>L375 | `.me-face .account-status span` |  | 3 |
| <a id="u-cfac1627d2"></a>L376 | `.me-face .account-status .icon` |  | 4 |
| <a id="u-4fcbeb3c8e"></a>L377 | `.pf-form` |  | 2 |
| <a id="u-564890cc8a"></a>L378 | `.pf-face` |  | 6 |
| <a id="u-e438c2926c"></a>L379 | `.pf-face .avatar` |  | 3 |
| <a id="u-5803efec05"></a>L380 | `.pf-face canvas` |  | 5 |
| <a id="u-d18d1341d5"></a>L381 | `.pf-face canvas:active` |  | 1 |
| <a id="u-b25b2b2652"></a>L382 | `.pf-zoom` |  | 6 |
| <a id="u-d87e9c8316"></a>L383 | `.pf-zoom input` |  | 3 |
| <a id="u-8b291bd115"></a>L384 | `.pf-pick` |  | 3 |
| <a id="u-02787741ef"></a>L385 | `.pf-pick .btn` |  | 4 |
| <a id="u-82735e224f"></a>L386 | `.pf-pick .btn:focus-within` |  | 2 |
| <a id="u-53385d9d7b"></a>L387 | `.pf-file` |  | 4 |
| <a id="u-a450bd2f58"></a>L388 | `.pf-name` |  | 3 |
| <a id="u-46203815fd"></a>L389 | `.pf-name input` |  | 8 |
| <a id="u-6a69aa27bd"></a>L390 | `.pf-form .modal-note` |  | 1 |
| <a id="u-3b10547555"></a>L391 | `.pf-form .form-error:empty` |  | 1 |

### `public/_v024/minigames/pass/update.css` <a id="f-05ce4d0741"></a>

> 更新提示弹窗的样式：切角卡片、干员立绘、大号版本号、分条的更新内容和下载中的按钮。

- 类型 css · 43 行 · 3,561 字节 · blob `f69fceeea4` · 解析：postcss · 索引单元 39
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c)
- 引用：[`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c)

#### <a id="u-1ae9e99aee"></a>L1–25 · 更新提示：和入场画面同一套硬切角、黑白加琥珀。内容由 update.js 放进通用弹窗，这里把弹窗的外壳换掉。

更新提示的样子：把通用弹窗的外壳换成切角的硬边卡片，上面是干员立绘、琥珀斜面和大号版本号，下面是分条的更新内容和两个按钮。只在弹窗里有 `.up` 时生效。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-07677fc317"></a>L2 | `.up` |  | 1 |
| <a id="u-4ce996c83c"></a>L3 | `.modal-card:has(.up)` |  | 7 |
| <a id="u-c82f98e9ec"></a>L4 | `.modal:has(.up) .modal-head` |  | 5 |
| <a id="u-be063bdce3"></a>L5 | `.modal:has(.up) .modal-head h3` |  | 4 |
| <a id="u-d030f3ea01"></a>L6 | `.modal:has(.up) #modalClose` |  | 7 |
| <a id="u-8c27027ccf"></a>L8 | `.up-hero` |  | 5 |
| <a id="u-14e0b37ca7"></a>L9 | `.up-hero::before` |  | 5 |
| <a id="u-681a4ff010"></a>L10 | `.up-hero::after` |  | 5 |
| <a id="u-e3c20d9e7d"></a>L11 | `.up-actor` |  | 7 |
| <a id="u-450e5004cc"></a>L12 | `.up-text` |  | 8 |
| <a id="u-c81578a95f"></a>L13 | `.up-kicker` |  | 5 |
| <a id="u-4fac992732"></a>L14 | `.up-version` |  | 3 |
| <a id="u-e4754b5e67"></a>L15 | `.up-version.word` |  | 1 |
| <a id="u-ab6097a36a"></a>L17 | `.up-body` |  | 1 |
| <a id="u-3617a89c7c"></a>L18 | `.up-body h4` |  | 3 |
| <a id="u-5780342fb4"></a>L19 | `.up-notes` |  | 9 |
| <a id="u-bca4ab67bb"></a>L20 | `.up-notes li` |  | 2 |
| <a id="u-6393a32a31"></a>L21 | `.up-notes li::before` |  | 7 |
| <a id="u-50696c75dd"></a>L22 | `.up-fine` |  | 4 |
| <a id="u-7b7c7d4e90"></a>L23 | `.up-actions` |  | 4 |
| <a id="u-a849ced4b9"></a>L24 | `.up-actions .in-guest` |  | 2 |
| <a id="u-22cf17e839"></a>L25 | `.up-actions .in-go:only-child` |  | 1 |

#### <a id="u-cf29dc805d"></a>L26–43 · 下载中：按钮上的斜纹一直往前走

下载中按钮上的斜纹一直往前走；后面是几段进场动画，以及矮屏和减少动态效果时的调整。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-0975d41791"></a>L27 | `.in-go.working` |  | 1 |
| <a id="u-1264390fe3"></a>L28 | `.in-go.working::after` |  | 5 |
| <a id="u-ceca2764a6"></a>L30 | `@keyframes up-slab` |  | 1 条子规则 |
| <a id="u-6dbb6eabf3"></a>L30 | `from` | `@keyframes up-slab` | 1 |
| <a id="u-d946878a02"></a>L31 | `@keyframes up-actor` |  | 1 条子规则 |
| <a id="u-0b674d585a"></a>L31 | `from` | `@keyframes up-actor` | 2 |
| <a id="u-1d5b0e3e94"></a>L32 | `@keyframes up-march` |  | 1 条子规则 |
| <a id="u-e8118465e4"></a>L32 | `to` | `@keyframes up-march` | 1 |
| <a id="u-929b682286"></a>L33–38 | `@media (max-height: 560px)` |  | 4 条子规则 |
| <a id="u-62135e3253"></a>L34 | `.up-hero` | `@media (max-height: 560px)` | 1 |
| <a id="u-30ec4fbe0f"></a>L35 | `.up-text` | `@media (max-height: 560px)` | 2 |
| <a id="u-6b19543040"></a>L36 | `.up-version` | `@media (max-height: 560px)` | 1 |
| <a id="u-2283a9f4bb"></a>L37 | `.up-notes` | `@media (max-height: 560px)` | 1 |
| <a id="u-670de0c0c1"></a>L39–43 | `@media (prefers-reduced-motion: reduce)` |  | 1 条子规则 |
| <a id="u-1090b0a13d"></a>L40–42 | `.up-hero::before, .up-actor, .in-go.working::after` | `@media (prefers-reduced-motion: reduce)` | 1 |

### `public/_v024/minigames/pass/warehouse.css` <a id="f-d4eac4d787"></a>

> 仓库的样式：星级分类条、筛选下拉、叠放的同款、小卡片的角标位置，以及整理重复和一摞明细的弹窗。在 `ui.css` 之后加载。

- 类型 css · 115 行 · 4,869 字节 · blob `a99263d334` · 解析：postcss · 索引单元 46
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)
- 引用：[`public/_v024/minigames/pass/style.css`](#f-a56c69a095)、[`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd)、[`public/_v024/minigames/pass/ui.css`](#f-bcb1fd8276)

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

#### <a id="u-aa83de3c67"></a>L49–51 · 小卡片露出整张卡面，挂绳孔和圆角外面透出底色；同款叠成一摞时后面露出另一张的边

小卡片按 1:2 露出整张卡面，挂绳孔和圆角外透出底色。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-e7d9ed10c1"></a>L50 | `.pass-tile` |  | 3 |
| <a id="u-40df23ab3d"></a>L51 | `.pass-tile .art` |  | 4 |

#### <a id="u-931d15b4f3"></a>L52–54 · 只有屏幕附近的几行在页面里（tile-window.js），上下的空白由它撑着，不要浏览器自己挪滚动位置

格子由脚本增减，关掉浏览器自己的滚动位置修正，每格单独排版。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-15acdff2b5"></a>L53 | `.inventory-list` |  | 1 |
| <a id="u-8ff3008058"></a>L54 | `.inventory-list .pass-tile` |  | 2 |

#### <a id="u-ad1e1f480a"></a>L55–115 · 右上角是印在卡面上的星级，款式和“新”都放左边

「新」标和款式名移到左上角、右下角的张数 `.tile-count`、叠放时后面露出的一张，以及弹窗里的列表 `.wh-rows`、`.wh-copy` 和手机上的排法。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-ecaa3b150e"></a>L56–57 | `.pass-tile .tag-new, .pass-tile .tile-finish` |  | 3 |
| <a id="u-b1c827b62c"></a>L58 | `.pass-tile .tag-new + .tile-finish` |  | 1 |
| <a id="u-017fc4e405"></a>L59–72 | `.tile-count` |  | 12 |
| <a id="u-e0bba240bc"></a>L73 | `.pass-tile.stacked` |  | 2 |
| <a id="u-722a8a64c9"></a>L74–82 | `.pass-tile.stacked::before` |  | 7 |
| <a id="u-aaceed3832"></a>L84 | `.wh-rows` |  | 3 |
| <a id="u-f9c73eb456"></a>L85–98 | `.wh-row, .wh-copy` |  | 11 |
| <a id="u-2f614ecd53"></a>L99 | `.wh-row b` |  | 1 |
| <a id="u-bac9b2de71"></a>L100–101 | `.wh-row span, .wh-copy span` |  | 3 |
| <a id="u-06dd33988f"></a>L102–103 | `.wh-row em, .wh-copy em` |  | 2 |
| <a id="u-b659ec9673"></a>L104 | `.wh-copies` |  | 2 |
| <a id="u-6fabb93fd1"></a>L105 | `.wh-copy` |  | 4 |
| <a id="u-8a608fd18c"></a>L106 | `.wh-copy:hover` |  | 1 |
| <a id="u-0bb7fdd9b4"></a>L107 | `.wh-copy b` |  | 2 |
| <a id="u-220b681316"></a>L108 | `.wh-copy i` |  | 4 |
| <a id="u-bcc5f3c37e"></a>L109 | `.wh-copy em` |  | 1 |
| <a id="u-339661c8fa"></a>L111–115 | `@media (max-width: 520px)` |  | 3 条子规则 |
| <a id="u-e54ea8cec1"></a>L112 | `.wh-tools` | `@media (max-width: 520px)` | 2 |
| <a id="u-477bba7f6e"></a>L113 | `.wh-tidy .modal-actions` | `@media (max-width: 520px)` | 1 |
| <a id="u-210fec93f0"></a>L114 | `.wh-tidy .modal-actions .primary` | `@media (max-width: 520px)` | 1 |

