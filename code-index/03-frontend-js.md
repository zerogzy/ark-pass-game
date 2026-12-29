# 前端脚本

`public/_v024/minigames/pass/` 下的 JavaScript。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](#f-c21d574608) | 2,181 | 283 | 「缘缘庄通行证」抽卡小游戏的前端主脚本（ES module），由 `public/_v024/minigames/pass/index.html` 末尾的 `<script ty… |
| [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) | 25 | 4 | 头像组件：有上传就用图片，否则显示一个字，没有名字时显示徽记。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit… |
| [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) | 602 | 70 | 包装盒的印刷面，全部用 canvas 现画。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒墙图和 `raysUrl`，以及给 `car… |
| [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) | 83 | 15 | 卡面右上角的品质标：`badgeArt` 按官方星级画几颗星、圆角框和底板，大小和位置照印在卡面上的来、颜色更亮，单独一层，由 `pass-letters.js` 的着色器做成立… |
| [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) | 59 | 15 | 卡面图：把图铺成 700×1400 的画布（`spread`、`readFace`、`readBitmap`，`fetchEarly` 提前取图），读卡的正面（`passFron… |
| [`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1) | 211 | 24 | 把成品卡面拆开：去掉文字栏，抹掉印的字、星星和卡顶左侧的小字，画面铺到卡底。`passLayers` 给所有的卡用，要前后错开的再分成立绘、底、边框和深度图几层；`wholeFa… |
| [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) | 324 | 58 | 通行证检视器：仓库、图鉴、抽卡结果和公开展示页共用。先弹出一张带扫光的垫图，检视舞台 `pass-inspect.js` 和备贴图的 `pass-press.js` 在后台备好后… |
| [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) | 200 | 20 | 卡面上的字：`splitBar` 从成品卡面上拆出原字，`typeset` 用字体在 `FINE` 倍大的画布上重新排一遍（卡底的放大，卡顶和左侧的照原样），按 `GROUPS`… |
| [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) | 28 | 1 | 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showca… |
| [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) | 57 | 6 | 抽卡页待机盒子的脚本（ES module），导出 `createDrawStage`，由 `app.js` 在 `boot()` 中用 `#drawBox` 创建。先垫一张 `b… |
| [`public/_v024/minigames/pass/farm/js/app.js`](#f-265954f7fd) | 796 | 104 | 农庄页的主程序：登录与接口、换页、弹窗、按钮操作、好友串门、定时同步、进度条、全屏和返回键。 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](#f-940375dd4f) | 57 | 9 | 食材、菜品、动物和鱼各用哪张图；没有图的半成品画成印着字的小包装。 |
| [`public/_v024/minigames/pass/farm/js/art-icons.js`](#f-1b5b007c90) | 39 | 3 | 农庄各页用的线条图标，按名字取一段 SVG；导出 `YYZ_ART.icon`，图片另在 `art-assets.js`。 |
| [`public/_v024/minigames/pass/farm/js/data.js`](#f-3e5e698b92) | 1,288 | 6 | 网页端数值表和查询函数，由 tools/sync-farm.mjs 从 data/farm-catalog.json 生成，不要手改。 |
| [`public/_v024/minigames/pass/farm/js/engine-farm.js`](#f-1f5f7807f9) | 379 | 30 | 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools… |
| [`public/_v024/minigames/pass/farm/js/engine-inn.js`](#f-81ee7900c4) | 245 | 12 | 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-pond.js`](#f-8c94478873) | 156 | 18 | 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](#f-ebb9d9d8fd) | 139 | 14 | 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](#f-ecb0ed234b) | 818 | 82 | 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件… |
| [`public/_v024/minigames/pass/farm/js/ui-farm.js`](#f-bdf962131f) | 77 | 11 | 农场页：选种、田块、施肥照料、收获、扩建和田地升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-friends.js`](#f-3c971efc14) | 91 | 18 | 画好友页、串门摘菜页和收件箱，头像和名字都经过转义。 |
| [`public/_v024/minigames/pass/farm/js/ui-inn.js`](#f-a36b20c172) | 99 | 18 | 客栈页：营业、客人点单和上菜、菜单、客栈升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-modals.js`](#f-e86196e316) | 80 | 16 | 抽屉外壳、仓库（含游商收购）和玩法手册。 |
| [`public/_v024/minigames/pass/farm/js/ui-overview.js`](#f-f1fca7abfe) | 119 | 29 | 总览页：季节天气的加成、四处产业各到哪一步和现在能做什么、今日庄务。 |
| [`public/_v024/minigames/pass/farm/js/ui-process.js`](#f-e39a12c103) | 64 | 11 | 加工台页：正在做的一单、排队和原料排产。 |
| [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](#f-c6698cbf1d) | 84 | 19 | 养殖页：买幼崽、投鱼苗、畜栏和鱼塘的照料收获、扩建和两项升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](#f-3de28b8e31) | 136 | 26 | 各页共用的零件：转义、时间和钱的写法、海报、面板、按钮、格子卡、扩建卡和升级面板。 |
| [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) | 257 | 28 | 开盒音效（ES module）：用 WebAudio 现场合成全部声音，没有音频文件，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存… |
| [`public/_v024/minigames/pass/guide-content.js`](#f-68361be4dd) | 145 | 3 | 首页的固定内容：轮播 `GUIDE_SLIDES`、系统公告 `GUIDE_NOTICES` 和活动 `GUIDE_EVENTS`，只有文字和点开后的动作；由 `app.js` … |
| [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) | 177 | 35 | 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新… |
| [`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707) | 152 | 21 | 入场画面的 WebGL2 画布：一块铺满的平面，人物位置和各种进度平滑地朝目标过去。导出 `createIntroScene`、上场干员 `CAST` 和取图地址的 `artOf… |
| [`public/_v024/minigames/pass/intro-shader.js`](#f-283414aedd) | 130 | 2 | 入场画面的着色器文本：底纹、色块、碎片和人物都在一张整屏里画。由 `intro-scene.js` 使用。 |
| [`public/_v024/minigames/pass/intro-title.js`](#f-918bd933d6) | 7 | 3 | 入场画面大标题的矢量轮廓，由 `design/icon/make-title.py` 从思源黑体生成，不用另外加载字体。由 `intro.js` 使用。 |
| [`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658) | 232 | 40 | 入场画面：载入（剪影随进度灌满）、停在标题画面等人点、账号面板，以及化开进主页的过场。被导入时就把内容放进 `#entry`；导出 `createIntro`，由 `app.js… |
| [`public/_v024/minigames/pass/legacy.js`](#f-c443eb6210) | 23 | 5 | 清掉早先版本留在浏览器里的 Service Worker 和缓存，免得一直拿到旧页面。导出 `cleanupLegacyWorkers`，由 `app.js` 启动时调用。 |
| [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) | 700 | 84 | 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交… |
| [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) | 914 | 162 | 模拟股市页面脚本（ES module），由 `app.js` 导入 `createMarketView` 并注入 `api`、提示和弹窗等能力。负责每 2 秒轮询行情、行情列表（… |
| [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) | 82 | 16 | 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。 |
| [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) | 79 | 12 | 做一张通行证两面的贴图：`composeArt` 决定画面要不要前后错开、字怎么排，卡面交给 `card-face.js`、`card-layers.js`，星星交给 `card… |
| [`public/_v024/minigames/pass/pass-back.js`](#f-0591177489) | 96 | 14 | 通行证的背面、挂带和布标，全部用 canvas 现画，印着字的都画成两倍大。卡背分成底 `rearGround` 和字 `rearInk` 两张，字单独盖上去才一直清楚；`rea… |
| [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) | 212 | 3 | 画面着色器里各种款式的光效（GLSL 文本），导出 `EFFECTS`（由 `pass-shader.js` 拼接）、两份着色器公用的 `BASICS`（`pass-print.… |
| [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) | 147 | 10 | 通行证背后的光晕和飘动的光点，以及亮相时的一闪；默认款式和前两档只有柔光，第三档的特殊款式有四种、第四档有三种，红色大隐藏是深红色的，背后有往下淌的光和慢慢落下的火星，棱彩版是掺… |
| [`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c) | 243 | 31 | 检视用的 3D 舞台：`Inspect` 在 `Stage` 上实现借常驻的画布、准备好才露面、拖动旋转、翻面、缩放平移、对光、卡顿时只降画面清晰度（字不降，不卡了再升回去）和分… |
| [`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc) | 124 | 11 | 印刷着色器里立体的字和星星的画法（GLSL 文本），导出 `CARVE`（函数）和 `WORDS`（`main` 里的一段），只由 `pass-print.js` 拼接使用。 |
| [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) | 323 | 47 | 通行证立体模型与公共 3D 工具：外形、挂带、资源释放（磨损图和画面贴图连同渲染目标一起释放）和画布舞台基类 `Stage`（画布始终按屏幕的原生分辨率，含后台编译 `compi… |
| [`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70) | 84 | 20 | 检视用的常驻画布：趁页面空闲开好并编译三种着色器，关掉检视也不收走，之后每次打开直接借用。导出 `warmPool` 和 `borrow`，由 `card-viewer.js` … |
| [`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56) | 51 | 9 | 备卡的调度：把 `composeArt` 交给后台线程 `pass-worker.js` 做，线程用不了就在页面里做。导出 `passArt` 和 `openPress`。 |
| [`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f) | 222 | 21 | 通行证正反两面的印刷，分两遍画：画面（`pass-shader.js`）先由 `shoot` 画进一张可以降清晰度的贴图，再铺到卡面上，盖上边框线、字、星级和磨损，这一遍始终按屏… |
| [`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7) | 189 | 3 | 卡面上那幅画的着色器：导出顶点着色器 `PRINT_VERTEX`（印刷那一遍也用）和片元着色器 `PICTURE_FRAGMENT`，后者拼入 `pass-effects.js… |
| [`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418) | 62 | 10 | 一张卡正对着的静止画面，和点开的 3D 卡同一套画法：`stillOf` 画一张，`sharpen` 把显示得比小图大的图换成按屏幕分辨率现画的。由 `reveal.js`、`s… |
| [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) | 169 | 36 | 通行证星级、分档与磨损的纯数据和绘制，不依赖 three.js：官方星级的文字和颜色（`starsOf`、`colorOf`）、阶段（`stageOf`）、抽取分档的名称和序号、… |
| [`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d) | 39 | 7 | 磨损的底子（磨边、掉漆、积灰的分布）：头一次画之前用显卡算好存成图，之后每帧直接取，不再逐像素反复算噪声。导出 `bakeWear`，由 `pass-print.js` 的 `p… |
| [`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a) | 52 | 10 | 后台线程：装好字体，用 `composeArt` 拆卡面、排字、画划痕，把结果换成像素数组交回页面，点开卡时界面不会卡住。由 `pass-press.js` 启动。 |
| [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) | 162 | 23 | 「编辑资料」弹窗：在本机把图片裁成 256 像素的正方形再上传，并修改昵称。导出 `openProfileEditor`，由 `app.js` 在「我的」页调用；头像显示用 `a… |
| [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) | 441 | 81 | 开盒演出：撕一次封条后自动播放，单抽亮出一张，连抽一张张翻开，翻完或点跳过后在卡墙摊开全部结果；3D 部分按需加载 `unbox.js`，不可用时用平面版。只做展示。导出 `pl… |
| [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) | 112 | 17 | 分享通行证：把当前这张画成 1800×2700 的图片，再走系统分享、保存或复制文字。只由 `card-viewer.js` 使用。 |
| [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) | 19 | 6 | 开画布和等印刷字体的两个小函数，画卡面的代码靠它们在页面和后台线程里都能跑。导出 `sheet` 和 `artFonts`。 |
| [`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84) | 107 | 19 | 展示页入口脚本：按地址参数 `u` 请求 `./api/public_showcase/<u>`，渲染展示卡片，支持复制链接，并调用 `card-viewer.js` 的 `op… |
| [`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd) | 773 | 83 | 3D 盒子：单盒撕易撕条、自动开盖出卡，整盒撕开后逐张发卡翻面，以及抽卡页的待机盒子（`Showcase`）；舞台基类和通行证模型来自 `pass-model.js`，贴图由 `… |
| [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) | 172 | 25 | 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`windo… |
| [`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e) | 88 | 37 | 仓库的纯计算部分：分类、筛选、归组、排序、哪些重复卡可以回收和总价，不碰页面；由 `warehouse.js` 使用，`test/recycle.test.mjs` 直接测试。 |
| [`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a) | 212 | 49 | 仓库界面：按星级分类、筛选、排序，同款叠成一摞，一键回收重复的、只留磨损最低的。导出 `createWarehouse`，由 `app.js` 的 `boot()` 创建；计算在… |

## 逐文件索引

### `public/_v024/minigames/pass/app.js` <a id="f-c21d574608"></a>

> 「缘缘庄通行证」抽卡小游戏的前端主脚本（ES module），由 `public/_v024/minigames/pass/index.html` 末尾的 `<script type="module" src="./app.js?v=…">` 加载，import `./card-viewer.js` 的 `openCardViewer`、`closeCardViewer` 与 `isCardViewerOpen`、`./home.js` 的 `createHomeView`、`./market.js` 的 `createMarketView`、`./box-art.js` 的 `coatOf`、`./draw-stage.js` 的 `createDrawStage`、`./reveal.js` 的 `playReveal` 与 `preloadReveal`、`./update.js` 的 `createUpdater`、`./copy.js` 的 `copyText`、`./intro.js` 的 `createIntro`、`./warehouse.js` 的 `createWarehouse`、`./legacy.js` 的 `cleanupLegacyWorkers`、`./guide-content.js` 的首页文案、`./motion.js` 的 `glide`、`createTabGlide` 与 `setSystemBars`、`./avatar.js` 的 `avatarElement`、`./profile-edit.js` 的 `openProfileEditor`，以及 `./pass-traits.js` 的星级、款式和磨损等级，自身没有导出。模块加载时把 DOM 节点缓存进 `refs`、建立全局状态 `S`，文件末尾调用 `boot()`：读取主题、生成设备 ID、绑定事件，再探测 `./api/session` 决定进入登录页还是游戏。它负责登录/注册/游客入口、首页（轮播、公告、活动，卡片部分交给 `home.js`）、「我的」页、签到与低保弹窗、抽卡（单抽/十连/百连）、仓库、图鉴与展示位、自动售卖和概率表弹窗、主题与全屏，以及安卓 APP 的返回键（`window.arkBack`）；所有后端交互经 `api()` 以 POST 发往 `./api/<action>`，卡池资料经 `loadCatalog()` 取自 `./api/catalog`。

- 类型 js · 2,181 行 · 87,405 字节 · blob `027809828b` · 解析：acorn (module) · 带 BOM · 索引单元 283
- 被引用：[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)、[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/guide-content.js`](#f-68361be4dd)、[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)、[`public/_v024/minigames/pass/legacy.js`](#f-c443eb6210)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)、[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-42f8cd0e12"></a>L1 | `./card-viewer.js?v=20261229-84` | `closeCardViewer, isCardViewerOpen, openCardViewer, passSeed, readyOnPress, warmViewer` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-ac671869a3"></a>L2 | `./market.js?v=20261229-84` | `createMarketView` | [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) |
| <a id="u-487b7fb5c6"></a>L3 | `./home.js?v=20261229-84` | `createHomeView` | [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) |
| <a id="u-66c6ca8377"></a>L4 | `./intro.js?v=20261229-84` | `createIntro` | [`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658) |
| <a id="u-9cfa5da713"></a>L5 | `./legacy.js?v=20261229-84` | `cleanupLegacyWorkers` | [`public/_v024/minigames/pass/legacy.js`](#f-c443eb6210) |
| <a id="u-5ebf7d64bb"></a>L6 | `./guide-content.js?v=20261229-84` | `GUIDE_EVENTS, GUIDE_NOTICES, GUIDE_SLIDES` | [`public/_v024/minigames/pass/guide-content.js`](#f-68361be4dd) |
| <a id="u-04c5b03fe0"></a>L7 | `./warehouse.js?v=20261229-84` | `createWarehouse` | [`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a) |
| <a id="u-ff06020f73"></a>L8 | `./box-art.js?v=20261229-84` | `coatOf` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-ee9ee1594c"></a>L9 | `./draw-stage.js?v=20261229-84` | `createDrawStage` | [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) |
| <a id="u-89fbe4a87b"></a>L10 | `./reveal.js?v=20261229-84` | `playReveal, preloadReveal` | [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) |
| <a id="u-ff64b007c0"></a>L11 | `./update.js?v=20261229-84` | `createUpdater` | [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) |
| <a id="u-99afc608ac"></a>L12 | `./avatar.js?v=20261229-84` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-72922ec348"></a>L13 | `./profile-edit.js?v=20261229-84` | `openProfileEditor` | [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) |
| <a id="u-77a25fab24"></a>L14 | `./copy.js?v=20261229-84` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |
| <a id="u-bafc871952"></a>L15 | `./motion.js?v=20261229-84` | `createTabGlide, glide, setSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-2adfde4623"></a>L16 | `./pass-traits.js?v=20261229-84` | `FINISHES, TIERS, TIER_NAME, finishOf, rankOf, stageOf, starCount, starsOf, tierClass, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-156847ea85"></a>L18 | 函数 | `$(selector, root = document)` | `querySelector` 的简写：返回 `root`（默认 `document`）下第一个匹配 `selector` 的元素，找不到为 `null`。主要用于构建 `refs` DOM 缓存。 | ← [`refs`](#u-50c5529adb) |
| <a id="u-6d1c254820"></a>L20–32 | const | `DEFAULT_AUTO_SELL` 键：`enabled` `tiers` `protect_serial_lte` `protect_heavy` `keep_last` | 自动售卖规则的前端默认配置，仅在 `S.state.auto_sell_cfg` 缺失或其中某档 `tiers[tier]` 缺失时被 `openAutoSellModal` 用来回填表单。`keep_wear_lt` 是 0–1 的归一化磨损阈值（界面乘 5 显示）：2 星 0、3 星和 4 星 0.9、5 星和 6 星 0.7 且5 星、6 星两档默认不勾选；另含 `protect_serial_lte: 10`、`protect_heavy: false`、`keep_last: false`，总开关 `enabled` 默认 `false`。 |  |
| <a id="u-a7f2524c18"></a>L34–41 | const | `SHOWCASE_CARD_IDS` | 抽卡页大图展示位的 6 个兜底干员 ID（`char_002_amiya`、`char_113_cqbw`、`char_400_weedy`、`char_010_chen`、`char_003_kalts`、`char_4247_oxi`）。`showcaseCards()` 先取当前精选期的卡，不足 6 张时按此列表补位（每个 ID 取 `stage` 最高的那张），仍不足再用图鉴中其余卡补齐。 |  |
| <a id="u-d9b0832528"></a>L44 | const | `SUB_VIEWS` | 仓库和图鉴两个二级页：导航栏高亮「我的」，带返回按钮，`setView` 和 `handleBack` 据此判断返回到哪。 |  |
| <a id="u-50c5529adb"></a>L46–131 | const | `refs` 键：`game` `content` `authLoginTab` `authRegisterTab` `authForm` `authEmail` `authPassword` `authConfirmWrap` `authConfirm` `authError` `authSubmit` `guestButton` … | 模块加载时一次性查询并缓存的 DOM 节点表，全文件的渲染和事件绑定都通过它访问页面元素。覆盖账号面板的 `#auth*` 与登录页主题按钮 `#entryTheme`（这些由 `intro.js` 在被导入时放进页面）、顶栏余额、首页轮播/公告/活动、抽卡页（卡池标签 `#poolList`、标题与说明、待机盒子 `#drawBox`、本池卡面与点亮数、单抽/十连/百连按钮、概率/自动售卖/仓库入口、结果面板）、股市、仓库、图鉴和「我的」（`#meAvatar`、`#meName`、`#meStats`、`#bindButton`、`#themeToggle` 等）、抽卡确认框 `#drawConfirm*`、通用弹窗 `#modal*` 和 `#toast`。多数按 id 查找；`navLinks` 是导航栏全部 `.tab-link` 的数组，`content`、`guideCarousel`、`guideViewport` 按类名查找。 | → [`$`](#u-156847ea85) |
| <a id="u-fe0802d7ab"></a>L133–153 | const | `S` 键：`state` `catalog` `cardMap` `issueMap` `selectedSeries` `lastResults` `lastCost` `resultsOpen` `pendingDraw` `subReturnView` `busy` `view` … | 前端唯一的全局可变状态对象。`state` 是服务端下发的玩家状态快照（经 `applyServerState` 写入，`null` 表示未登录），`catalog`/`cardMap`/`issueMap` 是 `loadCatalog` 载入的卡池资料及其索引。其余为界面状态：`selectedSeries`（0 为混盒池）、`lastResults`/`lastCost`/`resultsOpen`（上次抽卡结果面板）、`pendingDraw`（待确认的 `{mode, count}`）、`busy`（请求进行中的锁）、`view`（`guide`/`draw`/`farm`/`market`/`me`/`inventory`/`collection`）、`subReturnView`（离开仓库或图鉴后回到的视图，默认 `me`）、`guideSlide`、`theme`（`dark`/`light`）、`authMode`（`login`/`register`）、`collectionIssue` 与 `collectionSelectBuilt`（图鉴来源筛选），以及 `serverClockOffset`（服务器与本地时钟差，秒）和 `rotationRefreshFor`（已触发过刷新的 `reset_at`）。 |  |
| <a id="u-0e22b4e4d3"></a>L155 | let | `toastTimer` | `showToast` 自动隐藏定时器（3800ms）的句柄。再次弹提示时先 `clearTimeout` 它以重新计时，定时器触发后置回 `null`。 |  |
| <a id="u-0a1901df0f"></a>L156 | let | `drawStage` | 抽卡页待机盒子的控制器（`show` / `hide`），由 `boot()` 用 `createDrawStage(refs.drawBox)` 创建；`renderDrawShowcase` 让它显示当前卡池的盒子，`setView` 离开抽卡页和 `performDraw` 播开盒动画前让它停下。 |  |
| <a id="u-cc49025371"></a>L157 | let | `themeWashTimer` | `animateThemeWash` 中主题切换扫光动画的定时器句柄：980ms 后移除 `#themeWash` 的 `active` 类；连续切换主题时先清掉旧定时器。 |  |
| <a id="u-4fefb78d97"></a>L158 | let | `fullscreenPending` | `toggleFullscreen` 的防重入标志：等待 `requestFullscreen`/`exitFullscreen` 的 Promise 期间为 `true`，此时再点全屏按钮直接忽略，在 `finally` 中复位为 `false`。 |  |
| <a id="u-b9dc6a06a3"></a>L159 | let | `guideDrag` | 引导页轮播当前拖拽手势的状态，`null` 表示没有拖拽。在 `initEvents` 里 `refs.guideViewport`（`.guide-carousel-viewport`）的 `pointerdown` 处理器把它置为 `{id, startX, startY, dx, width, active}`，由 `pointermove`/`pointerup`/`pointercancel`/窗口 `blur` 处理器更新，并在 `endGuideDrag` 中清空；非空时 5500ms 的自动轮播会跳过本轮。 |  |
| <a id="u-7e76112956"></a>L160 | let | `guideAutoHoldUntil` | 轮播自动翻页的暂停截止时间（`Date.now()` 毫秒时间戳，初始 0）。用户完成一次有效拖拽后被设为当前时间加 6500ms，自动轮播的 `setInterval` 回调在此之前不翻页。 |  |
| <a id="u-74ba3ecc31"></a>L162 | let | `marketView` | 股市页面控制器，`boot()` 里由 `createMarketView` 创建，`setView`、`showEntry`、`applyTheme` 等通过它启停、重置或重画。 |  |
| <a id="u-1bcb210213"></a>L163 | let | `homeView` | 首页卡片控制器，`boot` 里用 `createHomeView` 创建。 |  |
| <a id="u-3bf271113d"></a>L164 | let | `warehouse` | 仓库界面，`boot()` 里由 `createWarehouse(warehouseDeps)` 创建。 |  |
| <a id="u-654538c746"></a>L165 | let | `intro` | 入场画面，`boot()` 里由 `createIntro()` 创建；载入、标题、账号面板和进游戏的过场都由它放。 |  |
| <a id="u-3bdbdf2d5e"></a>L166 | let | `updater` | 在线更新控制器，`boot` 里用 `createUpdater` 创建。 |  |
| <a id="u-8611cdc0a0"></a>L167 | let | `moveTab` | 底部导航的滑块控制函数，`boot` 里由 `createTabGlide` 创建，`setView` 每次切换时把当前页的按钮传给它。 |  |
| <a id="u-eabb59d0a8"></a>L169–173 | 函数 | `esc(value)` | HTML 转义工具：把值转成字符串（`null`/`undefined` 变空串）并转义 `&`、`<`、`>`、`"`、`'` 五个字符。拼进 `innerHTML` 模板的文本和属性值（卡名、公告、`cardFaceHtml` 的图片地址等）大多先经过它，但并非全部：`renderDrawShowcase` 里由 `card.id`、`card.stage` 拼出的展示图地址及其 `onerror` 兜底地址，以及期号 `issue.number`、下标等数值是不转义直接插入的。 | ← [`cardFaceHtml`](#u-a8589ff460) [`renderPoolBar`](#u-70d8b09395) [`renderDrawShowcase`](#u-3975438683) [`passTile`](#u-bc58814e37) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`showcaseOptionMarkup`](#u-1a4bc523ea) …+7 |
| <a id="u-23156748b5"></a>L170–172 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 里 `replace` 的替换回调：用对象字面量查表，把匹配到的单个字符 `ch` 换成对应实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-15704e2c81"></a>L175–181 | 函数 | `applyServerState(next)` | 把服务端返回的玩家状态写入 `S.state`（空值写成 `null`），并在 `next.server_time`（Unix 秒）为正有限数时更新 `S.serverClockOffset = server_time - Date.now() / 1000`，供轮换倒计时校正本地时钟。`loadSession`、`refreshState`、`performDraw`、保存自动售卖规则、绑定账号、`maybeReloadAfterError` 等每次拿到新状态后都调用它；它本身不触发渲染。 | ← [`warehouseDeps.recycle`](#u-bf88292419) [`loadSession`](#u-495405439e) [`submitAuth`](#u-7e9724b30e) [`refreshState`](#u-bb3ff4057d) [`performDraw`](#u-132d408a23) [`openAutoSellModal`](#u-259878e0fa) …+2 |
| <a id="u-97efa400fc"></a>L183–188 | 函数 | `nextDailyResetFallback()` | 状态里没有有效 `reset_at` 时的兜底：用本地时钟按 UTC+8 计算下一个每日 04:00 的卡池轮换时刻，返回 Unix 秒。只被 `updateRotationCountdown` 调用。 | ← [`updateRotationCountdown`](#u-5d71da4af4) |
| <a id="u-5d71da4af4"></a>L190–209 | 函数 | `updateRotationCountdown()` | 把 `#drawPoolNote`（`refs.drawPoolNote`）更新为距卡池轮换的剩余时间 `HH:MM:SS`，未登录时清空文本。目标时刻取 `S.state.reset_at`，无效则用 `nextDailyResetFallback()`，当前时间用 `S.serverClockOffset` 校正；倒计时归零且 `reset_at` 有效时调用一次 `refreshState()` 拉取新状态，并用 `S.rotationRefreshFor` 防止对同一 `reset_at` 重复刷新。由 `initEvents` 里每 1000ms 的 `setInterval` 以及 `renderPoolBar`、`renderDrawView` 调用。 | → [`nextDailyResetFallback`](#u-97efa400fc) [`refreshState`](#u-bb3ff4057d)<br>← [`renderPoolBar`](#u-70d8b09395) |
| <a id="u-9a4c745d19"></a>L207 | 回调 | ↳ `refreshState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-fda165a06b"></a>L211–213 | 函数 | `pad(value, width)` | 把 `value` 转成字符串后在左侧补 `0` 到 `width` 位。用于显示钢印编号（4 位，如 `#0001`）和图鉴里的源文件编号（2 位）。 | ← [`passTile`](#u-bc58814e37) [`buildCollectionSelect`](#u-67e09052e4) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`showcaseOptionMarkup`](#u-1a4bc523ea) [`renderCollectionView`](#u-ed36eb6f1f) [`performDraw`](#u-132d408a23) …+1 |
| <a id="u-5e2367dbd8"></a>L215–230 | 函数 | `requestId()` | 生成写操作用的幂等 `request_id`：优先 `crypto.randomUUID()`，不可用或抛错时取 16 个随机字节拼成 32 位十六进制串（没有 `getRandomValues` 则退回 `Math.random`）。目前随 `api('draw', …)` 和 `api('set_auto_sell', …)` 的请求体发送。 | ← [`warehouseDeps.recycle`](#u-bf88292419) [`performDraw`](#u-132d408a23) [`openAutoSellModal`](#u-259878e0fa) |
| <a id="u-0df6f1bcd5"></a>L229 | 回调 | ↳ `[...bytes].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-2149219103"></a>L232 | const | `DEVICE_STORAGE_KEY` | 设备 ID 在 `localStorage` 中的键名 `ark-device-id`，由 `ensureDeviceId` 读写。 |  |
| <a id="u-a726df29ef"></a>L233 | const | `DEVICE_COOKIE_NAME` | 设备 ID 的第一方 Cookie 名 `ark_device_id`，在 `localStorage` 不可用或被清空时作为备份来源，由 `ensureDeviceId` 读写。 |  |
| <a id="u-b892791cbc"></a>L234 | let | `deviceIdCache` | 设备 ID 的模块内存缓存，初始为空串。`ensureDeviceId` 首次算出后写入，之后直接返回它，避免每次请求都读 storage 和 cookie。 |  |
| <a id="u-d6a4540ce3"></a>L236–244 | 函数 | `randomHex(bytes = 32)` | 生成 `bytes` 个随机字节（默认 32）并返回小写十六进制串（默认 64 个字符）；优先 `crypto.getRandomValues`，否则退回 `Math.random`。仅被 `ensureDeviceId` 用来新建设备 ID。 | ← [`ensureDeviceId`](#u-a282911d30) |
| <a id="u-0e1e629f2e"></a>L243 | 回调 | ↳ `[...data].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-e01c3c2090"></a>L246–257 | 函数 | `readCookieValue(name)` | 从 `document.cookie` 中解析名为 `name` 的 Cookie，返回 `decodeURIComponent` 后的值；找不到或读取、解码抛错时返回空串。仅被 `ensureDeviceId` 用来读取 `ark_device_id`。 | ← [`ensureDeviceId`](#u-a282911d30) |
| <a id="u-a282911d30"></a>L259–277 | 函数 | `ensureDeviceId()` | 返回本浏览器的设备 ID（32–128 位小写十六进制）：依次取 `localStorage['ark-device-id']`、Cookie `ark_device_id` 中格式合法的值，都没有则用 `randomHex(32)` 新建。副作用是把结果同步回 `localStorage` 和 Cookie（`Path=/; Max-Age=31536000; SameSite=Lax`，https 下加 `Secure`）并缓存到 `deviceIdCache`，storage/cookie 异常一律忽略。`boot()` 启动时调用一次，`api()` 每次请求用它填 `X-RI-Device` 头；后端 `app/auth.js` 的 `requestDeviceHash` 以同一正则校验后取 SHA-256，用于识别设备（例如游客存档仅限原设备）。 | → [`readCookieValue`](#u-e01c3c2090) [`valid`](#u-be2ed3ddf4) [`randomHex`](#u-d6a4540ce3)<br>← [`api`](#u-220b805c66) [`boot`](#u-c4c0925ac0) |
| <a id="u-be2ed3ddf4"></a>L264 | 函数 | ↳ `valid(value)` | `ensureDeviceId` 内的局部校验函数：判断字符串是否匹配 `/^[0-9a-f]{32,128}$/`，用来筛掉 `localStorage` 和 Cookie 里格式不合法的旧设备 ID。 | ← [`ensureDeviceId`](#u-a282911d30) |
| <a id="u-8d22206eb4"></a>L279–287 | 函数 | `showToast(message, tone = '')` | 在 `#toast` 显示一条提示：写入 `message`，把 `className` 重置为 `toast` 加可选的 `tone`（代码中用到 `success`、`error` 或留空），这一步同时去掉了 `hidden`；并重置 2600ms 后自动隐藏的定时器 `toastTimer`。全局性的成功/失败提示（余额不足、规则已保存、全屏降级、启动时连不上服务器、`handleApiError` 的通用报错等）走它。 | ← [`onSaved`](#u-2e3e67eacd) [`openShowcasePicker`](#u-03326dc088) [`saveShowcase`](#u-ce8a537b08) [`copyShowcaseLink`](#u-1e25fa935a) [`render`](#u-8b0a11256d) [`openRecoverModal`](#u-63c38ebe44) …+11 |
| <a id="u-03afe657f4"></a>L283–286 | 回调 | ↳ `setTimeout(fn) callback()` | `showToast` 的定时回调：2600ms 后给 `#toast` 加上 `hidden` 类，并把 `toastTimer` 置回 `null`。 |  |
| <a id="u-220b805c66"></a>L289–322 | 函数 | `async api(path, body = {})` | 统一的后端调用封装：以 POST、JSON 请求体、`credentials: 'same-origin'` 请求 `./api/${path}`，附带 `X-RI-Device`（`ensureDeviceId()`）和已登录时的 `X-RI-Player`（`S.state.player`；后端 `checkPlayerHeader` 发现与会话不符会返回 412）。成功时返回解析后的 JSON（空响应为 `{}`）；单次请求最多等 25 秒，网络异常或超时抛 `Error('网络连接失败，请稍后再试。')` 且 `error.status = 0`；非 2xx 抛带 `error.status` 的 `Error`，消息取响应体的 `error` 字段或「请求失败（状态码）」，响应体不是合法 JSON 时消息为「服务器返回了异常数据。」。`session`、`state`、`draw`、`set_auto_sell`、`register` 等所有动作都经它发出。 | → [`ensureDeviceId`](#u-a282911d30)<br>← [`warehouseDeps.recycle`](#u-bf88292419) [`saveShowcase`](#u-ce8a537b08) [`openWelfare`](#u-217da641e4) [`render`](#u-8b0a11256d) [`loadSession`](#u-495405439e) [`openRecoverModal`](#u-63c38ebe44) …+10 |
| <a id="u-a5d35d11e4"></a>L324–336 | 函数 | `async loadCatalog()` | 以 GET（`credentials: 'same-origin'`、`cache: 'no-store'`）拉取 `./api/catalog`，把结果存入 `S.catalog`，并建立 `S.cardMap`（`card.key` → 卡）和 `S.issueMap`（`Number(issue.number)` → 期）两个索引。网络失败或非 2xx 抛 `Error('卡池资料加载失败。')`；仅在 `loadSession` 中 `S.catalog` 为空时调用一次。 | ← [`loadSession`](#u-495405439e) [`boot`](#u-c4c0925ac0) |
| <a id="u-8cdb59889f"></a>L334 | 回调 | ↳ `(payload.cards \|\| []).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-cce5e399e5"></a>L335 | 回调 | ↳ `(payload.issues \|\| []).map(fn) callback(issue)` | （内联小回调） |  |
| <a id="u-98e3924695"></a>L338–341 | 函数 | `costFor(series = S.selectedSeries)` | 返回指定卡池的单抽价格（缘元）：`series === 0`（混盒池）取 `S.state.costs.mixed`，缺省 10；其它期取 `S.state.costs.series`，缺省 25；`series` 默认 `S.selectedSeries`。`renderActions`、`openDrawConfirm`、`openOddsModal` 用它计算按钮文案、总价和余额校验。 | ← [`renderActions`](#u-0bc24223ec) [`openOddsModal`](#u-3421171407) [`openDrawConfirm`](#u-0fd2195b95) |
| <a id="u-f53321438c"></a>L343–348 | 函数 | `mixedLeft()` | 返回混盒池剩余可抽次数：`S.state.mixed_max_draws - S.state.mixed_draws`（不小于 0）；`mixed_max_draws` 为 0 或缺失表示不限次，返回 `Infinity`；未登录返回 0。`renderActions` 据此禁用单抽/十连/百连按钮，`openDrawConfirm` 据此拦截次数不足的抽卡。 | ← [`renderActions`](#u-0bc24223ec) [`openDrawConfirm`](#u-0fd2195b95) |
| <a id="u-8c0094d6d9"></a>L350–352 | 函数 | `poolName(series = S.selectedSeries)` | 卡池显示名：`series` 为 0 返回「混盒池」，否则返回「第 N 期」；默认取 `S.selectedSeries`。用于 `poolInfo`（进而是抽卡页标题 `#drawTitle` 和开盒界面标题）、卡池按钮的 `aria-label`、确认框 `#drawConfirmPool` 和概率表弹窗。 | ← [`poolInfo`](#u-35d4a62f83) [`renderPoolBar`](#u-70d8b09395) [`openOddsModal`](#u-3421171407) [`openDrawConfirm`](#u-0fd2195b95) |
| <a id="u-35d4a62f83"></a>L355–368 | 函数 | `poolInfo(series = S.selectedSeries)` | 汇总一个卡池的资料，给盒面和开盒动画用：`name`、`number`（0 为混盒池）、`tint`（该期 `issueMap` 里的期色，混盒池为空串）、`issues`（总期数）、`cards`（本池款数）、`operators`（本期干员名及其款数 `editions`，混盒池为空数组）。默认取 `S.selectedSeries`；由 `renderPoolBar`、`renderDrawShowcase`、`performDraw` 调用。 | → [`getPoolCards`](#u-801aef70df) [`poolName`](#u-8c0094d6d9)<br>← [`renderPoolBar`](#u-70d8b09395) [`renderDrawShowcase`](#u-3975438683) [`performDraw`](#u-132d408a23) |
| <a id="u-e08015559d"></a>L366 | 回调 | ↳ `[...editions].map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-bf357ab4c8"></a>L371–373 | 函数 | `cardFaceSrc(card)` | 返回列表和格子里用的小图地址：优先 `card.thumb`（`tools/make-thumbs.mjs` 画的，和点开的 3D 卡同一套画法），没有才用卡面图 `card.face`；`card` 为空返回空串。供 `cardFaceHtml` 使用，`performDraw` 也用它给开盒动画传小图。 | ← [`cardFaceHtml`](#u-a8589ff460) [`performDraw`](#u-132d408a23) |
| <a id="u-baffe2bcc0"></a>L375–377 | 函数 | `cardImageFallback(card)` | 图片加载失败时的兜底地址 `./media/cards/${card.id}.jpg`（不区分 `stage`），`card` 为空返回空串。被 `cardFaceHtml` 写进 `<img>` 的 `onerror`，`performDraw` 也把它作为备用图传给开盒动画。 | ← [`cardFaceHtml`](#u-a8589ff460) [`performDraw`](#u-132d408a23) |
| <a id="u-a8589ff460"></a>L379–382 | 函数 | `cardFaceHtml(card, lazy = true)` | 生成卡面图的 `<img>` HTML 字符串：`src` 取 `cardFaceSrc`，加载失败换 `cardImageFallback`，`lazy` 决定是否懒加载，`alt` 用 `displayName` 的中文名；`card` 为空返回空串。用于小卡片 `passTile`、图鉴的 `.dex-face`、展示位面板的 `.showcase-card` 和自定义展示选择列表 `.showcase-option-art`。 | → [`esc`](#u-eabb59d0a8) [`cardFaceSrc`](#u-bf357ab4c8) [`displayName`](#u-ef2fabf839) [`cardImageFallback`](#u-baffe2bcc0)<br>← [`recentCards`](#u-c189bc44c0) [`renderDrawShowcase`](#u-3975438683) [`passTile`](#u-bc58814e37) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`showcaseOptionMarkup`](#u-1a4bc523ea) [`renderCollectionView`](#u-ed36eb6f1f) |
| <a id="u-a9358cfeb7"></a>L384–388 | 函数 | `wearParts(wearFloat)` | 把服务端 0–1 的 `wear_float` 换算成界面用的 0–5 磨损值：先夹到 [0, 1]，乘 5 后再夹到 [0.000001, 5]。返回 `{ raw, percent, rawNumber }`：`raw` 是 6 位小数的字符串，`percent` 是占满磨损 5 的百分比（两位小数加 `%`），`rawNumber` 是数值；`performDraw`、`renderCodexShowcase`、`showcaseOptionMarkup` 使用。 | ← [`renderCodexShowcase`](#u-b1fcf2a5f2) [`showcaseOptionMarkup`](#u-1a4bc523ea) [`performDraw`](#u-132d408a23) |
| <a id="u-ef2fabf839"></a>L391–393 | 函数 | `displayName(card, fallback = '')` | 取卡片显示名：干员的中文名 `card.name`，没有或 `card` 为空时返回 `fallback`（调用方通常传卡的 `key` 或干员 ID）。抽卡结果、仓库、图鉴、展示位和首页的名称文案都用它；英文名 `card.title` 只印在卡面和卡背上。 | ← [`cardFaceHtml`](#u-a8589ff460) [`recentCards`](#u-c189bc44c0) [`passTile`](#u-bc58814e37) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`showcaseOptionMarkup`](#u-1a4bc523ea) [`renderCollectionView`](#u-ed36eb6f1f) …+1 |
| <a id="u-443e5851fa"></a>L395–397 | 函数 | `ownedInstances()` | 返回 `S.state.instances`（玩家当前持有的通行证实例数组）；`S.state` 为空或该字段不是数组时返回 `[]`。是 `bestInstanceFor`、`latestShowcaseSlot`、`openShowcasePicker`、`openInventoryViewer` 取仓库数据的统一入口。 | ← [`bestInstanceFor`](#u-a80c3c8333) [`latestShowcaseSlot`](#u-31ece46c0f) [`openInventoryViewer`](#u-d1ca88403f) [`renderMeView`](#u-e49dbb9c1b) [`recentCards`](#u-c189bc44c0) [`warehouseDeps.read`](#u-8b88c16aed) …+2 |
| <a id="u-a80c3c8333"></a>L399–414 | 函数 | `bestInstanceFor(cards = null)` | 在持有实例中挑出「成色最好」的一张：可选入参 `cards`（卡片 key 的数组）用来限定范围，按 `wear_float` 升序 → 星级（`rankOf`）降序 → `instance_id` 降序排序后取第一项，没有匹配实例返回 `null`。`selectedShowcase` 用它做默认展示，`openCodexFormViewer` 传 `[card.key]` 找该形态的最佳持有实例。 | → [`ownedInstances`](#u-443e5851fa) [`rankOf`](#u-7d2501a64b)<br>← [`selectedShowcase`](#u-8b8af4a1c0) [`openCodexFormViewer`](#u-ff5b0b2f38) |
| <a id="u-cbedf724a4"></a>L401 | 回调 | ↳ `ownedInstances().filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2192f4a32b"></a>L403–413 | 回调 | ↳ `[...items].sort(fn) callback(a, b)` | `bestInstanceFor` 的比较器：先比 `wear_float`（磨损小者在前），相同再用 `S.cardMap` 查卡片稀有度按 `rankOf` 高者在前（查不到按最低档算），最后 `instance_id` 大（较新获得）者在前。 |  |
| <a id="u-31ece46c0f"></a>L416–422 | 函数 | `latestShowcaseSlot()` | 读取 `S.state.showcase.instance_id`（玩家自定义的公开展示实例），在 `ownedInstances()` 中找到对应实例并返回。未设置、不是有限数、或该实例已不在仓库（例如被售出）时返回 `null`，调用方据此回退到自动展示。 | → [`ownedInstances`](#u-443e5851fa)<br>← [`warehouseDeps.read`](#u-8b88c16aed) [`selectedShowcase`](#u-8b8af4a1c0) |
| <a id="u-ce7609f609"></a>L421 | 回调 | ↳ `ownedInstances().find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-e668621b90"></a>L424–427 | 函数 | `openItemViewer(card, item, context = {})` | 对 `card-viewer.js` 导出的 `openCardViewer` 的薄封装：`card` 为空直接返回，否则以 `{ card, item, context, onClose }` 打开 3D 通行证查看器，`onClose` 仅在 `context.onClose` 是函数时传入。被展示位、图鉴形态、抽卡结果、仓库几处查看入口共用。 | → [`openCardViewer`](#u-694bc05228)<br>← [`openInventoryViewer`](#u-d1ca88403f) [`openShowcaseViewer`](#u-18daa6c1ae) [`openCodexFormViewer`](#u-ff5b0b2f38) [`openResultViewer`](#u-d8210ba36a) |
| <a id="u-d1ca88403f"></a>L429–434 | 函数 | `openInventoryViewer(instanceId, onClose)` | `openCard` 的实现：在 `ownedInstances()` 中按 `instance_id` 数值相等查找持有的那张，再用 `item.key` 从 `S.cardMap` 取卡牌，调用 `openItemViewer` 打开检视器，标明「仓库持有」，关上时执行 `onClose`（仓库的一摞明细用它回到明细）；找不到则不动作。 | → [`ownedInstances`](#u-443e5851fa) [`openItemViewer`](#u-e668621b90) |
| <a id="u-e414287a14"></a>L430 | 回调 | ↳ `ownedInstances().find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-ea692a1fc5"></a>L436–446 | 函数 | `absoluteOdds(series)` | 返回指定卡池四档稀有度（顺序同 `TIERS`）的归一化概率数组（和为 1）。优先取服务端下发的 `S.state.base_odds.mixed`（`series === 0`）或 `.series` 的 4 元权重，缺失时用内置默认 `[73.3, 21, 4.5, 1.2]`（混盒池）/ `[70, 27, 2.75, 0.25]`（期数池）；非数或非正权重按 0 处理，总和不大于 0 时返回硬编码小数。仅被 `openOddsModal` 使用。 | ← [`poolOdds`](#u-7a481426d1) |
| <a id="u-27189f8dcf"></a>L442 | 回调 | ↳ `source.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-08bbeab229"></a>L443 | 回调 | ↳ `cleaned.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-f3508e1c96"></a>L445 | 回调 | ↳ `cleaned.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-7a481426d1"></a>L449–456 | 函数 | `poolOdds(series, cards)` | 一个卡池前四档的款数和概率，返回 `[{ tier, count, odds }]`：取 `absoluteOdds` 的四档，卡池里没有的档记 0，其余按比例补足到 1。和服务端 `buildPool` 的规则一致，给概率表用。 | → [`absoluteOdds`](#u-ea692a1fc5)<br>← [`openOddsModal`](#u-3421171407) |
| <a id="u-28da6a6213"></a>L450–453 | 回调 | ↳ `absoluteOdds(series).map(fn) callback(weight, index)` | 数出这一档在卡池里有几款，没有就把概率记 0。 |  |
| <a id="u-2c57022bab"></a>L451 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-7e0ed9bb79"></a>L454 | 回调 | ↳ `rows.reduce(fn) callback(total, row)` | （内联小回调） |  |
| <a id="u-c24c39648a"></a>L455 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-801aef70df"></a>L459–465 | 函数 | `getPoolCards(series)` | 返回某卡池里能直接抽到的卡片对象数组：`series === 0`（混盒池）返回 `S.catalog.cards` 里除大隐藏以外的全部，否则从 `S.issueMap` 取该期的 `issue.cards`（key 列表）经 `S.cardMap` 解析并滤掉查不到的项；目录未加载或期号不存在返回 `[]`。被 `poolInfo`、`codexProgress`、`showcaseCards`、`renderDrawShowcase`、`renderCollectionView`、`openOddsModal` 使用。 | ← [`poolInfo`](#u-35d4a62f83) [`codexProgress`](#u-40cbae82b6) [`showcaseCards`](#u-25840d20b2) [`renderDrawShowcase`](#u-3975438683) [`renderCollectionView`](#u-ed36eb6f1f) [`openOddsModal`](#u-3421171407) |
| <a id="u-ec308b0104"></a>L461 | 回调 | ↳ `(S.catalog.cards \|\| []).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-eda0c054bf"></a>L464 | 回调 | ↳ `(issue.cards \|\| []).map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-0f514a8f92"></a>L467–471 | 函数 | `formatPercent(value)` | 把 0~1 的概率格式化为百分比字符串：不小于 1% 时保留 2 位小数，小于 1% 时保留 4 位，小于 0.001% 时保留 6 位。概率表里用来显示每一类和单款的概率。 | ← [`openOddsModal`](#u-3421171407) |
| <a id="u-2832c3bedc"></a>L474–481 | 函数 | `chosenTheme()` | 玩家自己选过的主题：读 `localStorage` 的 `ark-theme`，只认 `light` 和 `dark`，没选过或读取抛错返回 `null`。 | ← [`readStoredTheme`](#u-b9c1d96a03) [`initEvents`](#u-e56a167b35) |
| <a id="u-6c54d0628d"></a>L483 | const | `systemDark` | 系统深色模式的媒体查询，没选过主题时用它，系统切换时也监听它。 |  |
| <a id="u-b9c1d96a03"></a>L484–487 | 函数 | `readStoredTheme()` | 启动时该用的主题：玩家选过（`chosenTheme`）就用选的，否则跟随系统；安卓 APP 里的网页读不到系统明暗，改问外壳的 `ArkApp.isNight`。 | → [`chosenTheme`](#u-2832c3bedc)<br>← [`initEvents`](#u-e56a167b35) [`boot`](#u-c4c0925ac0) |
| <a id="u-7300210f8f"></a>L489–501 | 函数 | `applyTheme(theme, persist = true)` | 应用主题：把 `S.theme` 规整为 `light`/`dark`，切换 `document.body` 的 `theme-dark` / `theme-light` 类，同步 `#themeToggle` 的 `aria-checked`（深色为 `true`），并用 `setSystemBars` 同步系统栏颜色，用 `intro.setDark` 让入场画面换色。股市视图已创建时调 `marketView.redraw()` 让 K 线换色。`persist` 为真（默认）时写入 `localStorage` 的 `ark-theme`，写失败被忽略；`showGame` 以 `persist=false` 调用。 | → [`setSystemBars`](#u-ec9fb715c5)<br>← [`toggleTheme`](#u-647be157bf) [`showGame`](#u-7cd47d5b1b) [`initEvents`](#u-e56a167b35) [`boot`](#u-c4c0925ac0) |
| <a id="u-33533e7831"></a>L503–514 | 函数 | `animateThemeWash(targetTheme)` | 主题切换时的全屏过渡遮罩动画：给 `#themeWash` 设置目标主题对应的 135° 渐变背景，移除再加回 `active` 类（中间读 `offsetWidth` 强制重排以重启 CSS 动画），并用模块级 `themeWashTimer` 在 980ms 后移除 `active`。`refs.themeWash` 不存在时直接返回。 | ← [`toggleTheme`](#u-647be157bf) |
| <a id="u-7f344da319"></a>L513 | 回调 | ↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-647be157bf"></a>L516–520 | 函数 | `toggleTheme()` | `#themeToggle` 的点击处理函数：把 `S.theme` 在 `dark` 与 `light` 之间取反，先 `animateThemeWash(next)` 播过渡动画，再 `applyTheme(next)`（会持久化到 `ark-theme`）。 | → [`animateThemeWash`](#u-33533e7831) [`applyTheme`](#u-7300210f8f) |
| <a id="u-b40c26d886"></a>L522–529 | 函数 | `formatCompactAmount(value)` | 余额的紧凑显示：绝对值不小于 1 亿显示为 `x亿`，不小于 1 万显示为 `x万`（最多 2 位小数并去掉尾零），其余用 `Math.trunc` 截断成整数字符串；非有限数返回 `'0'`。`renderHeader` 用它写顶栏的 `#balance`。 | → [`trim`](#u-f433bb70f4)<br>← [`renderHeader`](#u-63663bac31) [`renderMeView`](#u-e49dbb9c1b) |
| <a id="u-f433bb70f4"></a>L525 | 函数 | ↳ `trim(n)` | `formatCompactAmount` 的内部小工具：`n.toFixed(2)` 后用正则 `/\.?0+$/` 去掉末尾的零及多余的小数点（如 `1.50` → `1.5`，`10.00` → `10`）。 | ← [`formatCompactAmount`](#u-b40c26d886) |
| <a id="u-0612ecd337"></a>L531–534 | 函数 | `formatExactAmount(value)` | 余额的精确显示：有限数则 `Math.trunc` 后转字符串，否则返回 `'0'`。`renderHeader` 用它写余额浮层里的 `#balanceExact`。 | ← [`renderHeader`](#u-63663bac31) |
| <a id="u-10c06b9578"></a>L536–544 | 函数 | `toggleBalancePopover(forceOpen)` | 打开或关闭余额详情浮层 `#balancePopover`：`forceOpen` 为布尔值时按其值，否则按浮层当前是否带 `hidden` 类取反；同时切换 `#balanceButton` 的 `open` 类和 `aria-expanded`。`#balanceButton` 的点击监听不带参数调用它。 | ← [`closeBalancePopover`](#u-2a63620feb) [`initEvents`](#u-e56a167b35) |
| <a id="u-2a63620feb"></a>L546–548 | 函数 | `closeBalancePopover()` | 等价于 `toggleBalancePopover(false)`。在点击 `#balanceWrap` 之外、按 Esc、`showGame`、`showEntry`、`openDrawConfirm` 时被调用以收起余额浮层。 | → [`toggleBalancePopover`](#u-10c06b9578)<br>← [`showGame`](#u-7cd47d5b1b) [`showEntry`](#u-2eb46bd539) [`openDrawConfirm`](#u-0fd2195b95) [`initEvents`](#u-e56a167b35) [`closeTopLayer`](#u-45539b6d61) |
| <a id="u-63663bac31"></a>L550–561 | 函数 | `renderHeader()` | 用 `S.state` 刷新余额和「我的」页的账户信息：`#balance`（紧凑）与 `#balanceExact`（精确）余额，`#meName` 显示名，`#meAvatar` 头像，`#playerLine` 写玩家编号和绑定状态。已注册时隐藏 `#bindButton` 和 `#deleteGuestButton`。`S.state` 为空时不做事；各处状态更新后都会调用。 | → [`formatCompactAmount`](#u-b40c26d886) [`formatExactAmount`](#u-0612ecd337) [`ownerLabel`](#u-0494cd5130) [`avatarElement`](#u-03d8ab0c66) [`avatarGlyph`](#u-f802d6ce51)<br>← [`onSaved`](#u-2e3e67eacd) [`setBalance`](#u-4f7b51a473) [`warehouseDeps.recycle`](#u-bf88292419) [`render`](#u-8b0a11256d) [`showGame`](#u-7cd47d5b1b) [`refreshState`](#u-bb3ff4057d) …+4 |
| <a id="u-0494cd5130"></a>L564–567 | 函数 | `ownerLabel()` | 自己对外显示的名字：昵称，没有则是 `PASS-` 加编号末 4 位，与服务器的 `ownerLabel` 一致。 | ← [`renderHeader`](#u-63663bac31) [`renderCodexShowcase`](#u-b1fcf2a5f2) |
| <a id="u-f802d6ce51"></a>L568 | 函数 | `avatarGlyph()` | 没上传头像时显示的字：昵称的第一个字，没有昵称返回空串，头像组件会改用徽记。 | ← [`renderHeader`](#u-63663bac31) [`openProfileModal`](#u-cf44978b05) |
| <a id="u-cf44978b05"></a>L570–581 | 函数 | `openProfileModal()` | 打开「编辑资料」弹窗（`openProfileEditor`），由「我的」页的头像一行触发；没有存档时不做事。 | → [`openProfileEditor`](#u-1b1f7e4b0e) [`avatarGlyph`](#u-f802d6ce51)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-2e3e67eacd"></a>L574–579 | 函数 | ↳ `onSaved(profile)` | 资料保存成功后把新资料写回 `S.state.profile`，重绘头部和当前视图并提示。 | → [`renderHeader`](#u-63663bac31) [`renderActiveView`](#u-c1a7afd20b) [`showToast`](#u-8d22206eb4) |
| <a id="u-4f7b51a473"></a>L583–587 | 函数 | `setBalance(balance)` | 只更新余额的入口：写入 `S.state.balance` 并重绘头部；股市和首页卡片在余额变化时调用，未登录时忽略。 | → [`renderHeader`](#u-63663bac31) |
| <a id="u-40cbae82b6"></a>L590–594 | 函数 | `codexProgress()` | 返回图鉴进度 `{ unlocked, hidden, total }`：已点亮款数和总款数都不含大隐藏，抽到过的大隐藏单独记在 `hidden`；资料没加载时总数按 784 算。首页、「我的」、仓库和图鉴共用。 | → [`getPoolCards`](#u-801aef70df)<br>← [`renderMeView`](#u-e49dbb9c1b) [`warehouseDeps.read`](#u-8b88c16aed) [`renderCollectionView`](#u-ed36eb6f1f) |
| <a id="u-8a74d15791"></a>L592 | 回调 | ↳ `keys.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-e49dbb9c1b"></a>L596–608 | 函数 | `renderMeView()` | 渲染「我的」页的数字：缘元、累计抽取、图鉴进度百分比，以及仓库张数、图鉴点亮数和自动售卖开关状态。未登录时不渲染；账号信息由 `renderHeader` 负责。 | → [`codexProgress`](#u-40cbae82b6) [`formatCompactAmount`](#u-b40c26d886) [`ownedInstances`](#u-443e5851fa)<br>← [`render`](#u-8b0a11256d) [`renderActiveView`](#u-c1a7afd20b) |
| <a id="u-e00ee1ccce"></a>L604 | 回调 | ↳ `[ ['缘元', formatCompactAmount(S.state.balance)], ['累计抽取', Nu…([label, value])` | （内联小回调） |  |
| <a id="u-c189bc44c0"></a>L611–619 | 函数 | `recentCards(limit)` | 取仓库里最近得到的若干张通行证（按 `instance_id` 倒序），返回编号、名称、品质类名 `tier`（`tierClass`）和卡面 HTML，供首页「最近抽到」使用。 | → [`ownedInstances`](#u-443e5851fa) [`displayName`](#u-ef2fabf839) [`tierClass`](#u-19c7ad1fe8) [`cardFaceHtml`](#u-a8589ff460) |
| <a id="u-c1c1aa2703"></a>L613 | 回调 | ↳ `[...ownedInstances()] .sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-c7d6317576"></a>L615–618 | 回调 | ↳ `[...ownedInstances()] .sort((a, b) => Number(b.instance_id …(item)` | 把一件藏品转成首页卡片数据：编号、名称、品质类名（品质优先用藏品自身的，棱彩版另加 `prism`）和卡面 HTML。 |  |
| <a id="u-70d8b09395"></a>L621–633 | 函数 | `renderPoolBar()` | 渲染卡池切换按钮到 `#poolList`：固定的混盒池（`data-series="0"`，文字 `MIX`，带 `mix` 类）加 `S.state.featured` 中每期一个 `button.draw-pool`（文字 `#N`，底色 `--coat` 取自 `coatOf`），当前 `S.selectedSeries` 的按钮带 `aria-selected="true"` 并滚动到可见处。若已选的期号不再出现在 `featured`（每日轮换后）则先把 `S.selectedSeries` 重置为 0；末尾调用 `updateRotationCountdown()`。 | → [`esc`](#u-eabb59d0a8) [`coatOf`](#u-6f701bb39d) [`poolInfo`](#u-35d4a62f83) [`poolName`](#u-8c0094d6d9) [`updateRotationCountdown`](#u-5d71da4af4)<br>← [`renderDrawView`](#u-c8c8630122) |
| <a id="u-91b58ee599"></a>L626–630 | 回调 | ↳ `[0, ...featured].map(fn) callback(number)` | 生成一个卡池按钮 `button.draw-pool`：混盒池加 `mix` 类、显示 `MIX`，期数池显示 `#N` 并把盒子颜色写进 `--coat`；用 `aria-selected` 标出当前池，`aria-label` 用 `poolName`，点击由 `#poolList` 的委托按 `data-series` 处理。 |  |
| <a id="u-610b72cba1"></a>L635–640 | 函数 | `poolNumbers()` | 返回当前可选的卡池编号数组 `[0, ...featured]`：0 代表混盒池，其后是 `S.state.featured` 里转成整数的期号。`selectPool` 用它校验入参是否合法。 | ← [`selectPool`](#u-2cf1e99944) |
| <a id="u-453ce4c1ad"></a>L637 | 回调 | ↳ `S.state.featured.map(Number).filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-2cf1e99944"></a>L642–651 | 函数 | `selectPool(series)` | 切换当前卡池：`S.busy` 为真、`S.state` 为空或编号不在 `poolNumbers()` 中时忽略；否则写 `S.selectedSeries`，清空 `S.lastResults`、`S.lastCost` 并把 `S.resultsOpen` 置假（收起上一次结果），然后 `renderDrawView()`。由 `#poolList` 上对 `button[data-series]` 的点击委托调用。 | → [`poolNumbers`](#u-610b72cba1) [`renderDrawView`](#u-c8c8630122)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-25840d20b2"></a>L653–688 | 函数 | `showcaseCards()` | 挑出抽卡页主视觉要展示的最多 6 张卡：先把 `S.catalog.cards`（去掉不再产出的 `retired`）按 `card.id` 去重并保留 `stage` 最高的形态；当前选的是期数池时优先放该池的卡（`getPoolCards`），再按常量 `SHOWCASE_CARD_IDS` 的顺序补齐，仍不足 6 张则用目录里剩余的卡补满。 | → [`getPoolCards`](#u-801aef70df)<br>← [`renderDrawShowcase`](#u-3975438683) |
| <a id="u-675de1b099"></a>L654 | 回调 | ↳ `(S.catalog?.cards \|\| []).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3975438683"></a>L690–704 | 函数 | `renderDrawShowcase()` | 渲染抽卡页主视觉区：`#drawTitle` 写卡池名，`#drawLede` 写本期干员名单（混盒池写总期数与「每盒随机 1 款」），`#drawRoster` / `#drawRosterLit` 写本池款数和已点亮数（按 `S.state.unlocked` 统计），并同步 `#drawCodexBtn` 的 `aria-label`；把 `showcaseCards()` 的最多 6 张卡面（外层类名来自 `tierClass`）写入 `#drawShowcase`。当前视图是抽卡页时再调 `drawStage.show(pool)` 切换待机盒子。 | → [`poolInfo`](#u-35d4a62f83) [`getPoolCards`](#u-801aef70df) [`showcaseCards`](#u-25840d20b2) [`esc`](#u-eabb59d0a8) [`tierClass`](#u-19c7ad1fe8) [`cardFaceHtml`](#u-a8589ff460)<br>← [`renderDrawView`](#u-c8c8630122) |
| <a id="u-851d077cf5"></a>L694 | 回调 | ↳ `getPoolCards(S.selectedSeries).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3f727d6cea"></a>L697 | 回调 | ↳ `pool.operators.map(fn) callback(operator)` | （内联小回调） |  |
| <a id="u-5f0452ccf0"></a>L702 | 回调 | ↳ `showcaseCards().map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-0bc24223ec"></a>L706–724 | 函数 | `renderActions()` | 按余额 `S.state.balance`、单价 `costFor()`、混盒池剩余次数 `mixedLeft()`（期数池视为无限）和 `S.busy` 刷新抽卡操作区：`#singleBtn` / `#tenBtn` / `#manyBtn`（1 / 10 / 100 抽）里 `b` 的总价，钱或次数不够时加 `lack` 类把价格标红，但按钮仍可点（点了由 `openDrawConfirm` 说明差多少），只有 `S.busy` 时禁用；另外更新 `#autoSellBtn` 的文案「自动售卖 开/关」、`aria-pressed`（取 `S.state.auto_sell_cfg.enabled`）和禁用态，以及 `#oddsBtn` 的禁用态。除 `renderDrawView` 外，`performDraw` 在置忙和结束时也单独调用它。 | → [`costFor`](#u-98e3924695) [`mixedLeft`](#u-f53321438c)<br>← [`renderDrawView`](#u-c8c8630122) [`performDraw`](#u-132d408a23) |
| <a id="u-bc58814e37"></a>L727–738 | 函数 | `passTile(card, item, { key, attrs, fresh = false, sold = 0, lazy = true, count = 1 })` | 一张通行证格子的模板 `article.pass-tile`，抽卡结果和仓库共用：带 `tierClass` 给出的类名（分档 `r-*`、星级 `s-*`，棱彩版另有 `prism`）、可聚焦的按钮语义和调用方给的 `attrs`（如 `data-result-index`、`data-instance-id`）。内容是完整卡面、`fresh` 时的「新」标、特殊款式和大隐藏的款式名角标 `.tile-finish`、`sold` 大于 0 时的「已回收 +金额」、名称、官方星级与阶段、磨损等级与四位钢印号；`lazy` 决定卡图是否懒加载；`count` 大于 1 时加 `stacked` 类，画成一摞并显示「×张数」，只有一张时才写上 `data-instance-id`，手指按下去就能认出是哪张、提前备卡。 | → [`displayName`](#u-ef2fabf839) [`toneOf`](#u-c794813f47) [`finishOf`](#u-d9779b911c) [`passSeed`](#u-c0c2b3739a) [`esc`](#u-eabb59d0a8) [`tierClass`](#u-19c7ad1fe8) …+5<br>← [`renderResults`](#u-fec842d298) |
| <a id="u-fec842d298"></a>L740–765 | 函数 | `renderResults()` | 渲染抽卡结果面板 `#drawResultsPanel`：`S.lastResults` 为空或 `S.resultsOpen` 为假时加 `hidden`（结果为空时还清空 `#resultSummary` 和 `#results`）并返回；否则显示面板，在 `#resultSummary` 写汇总（`抽取 N 次 · 消耗 {S.lastCost} 缘元`，有则追加 `新点亮 X 款`、`自动售卖 Y 张 +金额`），并把每条结果用 `passTile` 画成格子写入 `#results`（前 12 张立即加载图片，其余懒加载）。 | → [`passTile`](#u-bc58814e37)<br>← [`renderDrawView`](#u-c8c8630122) |
| <a id="u-3adb5fa5d7"></a>L751 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-8ff0f4b807"></a>L752 | 回调 | ↳ `sold.reduce(fn) callback(sum, r)` | （内联小回调） |  |
| <a id="u-c1addb240a"></a>L753 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-93f975deac"></a>L762–764 | 回调 | ↳ `results.map(fn) callback(result, index)` | 把单条抽卡结果交给 `passTile` 画成格子，带 `data-result-index` 供点击委托用；新点亮的有「新」标，自动卖掉的显示回收金额，前 12 张立即加载图片，其余懒加载。 |  |
| <a id="u-c8c8630122"></a>L767–772 | 函数 | `renderDrawView()` | 抽卡视图的总渲染入口：依次调用 `renderPoolBar`（末尾会更新轮换倒计时）、`renderDrawShowcase`、`renderActions`、`renderResults`。被 `renderActiveView`（默认分支）、`selectPool` 和 `performDraw` 的失败分支调用。 | → [`renderPoolBar`](#u-70d8b09395) [`renderDrawShowcase`](#u-3975438683) [`renderActions`](#u-0bc24223ec) [`renderResults`](#u-fec842d298)<br>← [`selectPool`](#u-2cf1e99944) [`renderActiveView`](#u-c1a7afd20b) [`performDraw`](#u-132d408a23) |
| <a id="u-a1a7f33a28"></a>L775–790 | const | `warehouseDeps` 键：`read` `esc` `passTile` `openModal` `closeModal` `showToast` `finishOf` `openCard` `onError` `recycle` | 交给仓库界面的数据和能力：读存档、图鉴进度和正在展示的那张，格子模板、弹窗、提示、款式、打开检视器和回收接口。 |  |
| <a id="u-8b88c16aed"></a>L776–778 | 函数 | ↳ `warehouseDeps.read()` | 返回仓库渲染要用的数据：持有的卡、卡牌表、正在展示的实例号，以及图鉴点亮数和总数。 | → [`ownedInstances`](#u-443e5851fa) [`latestShowcaseSlot`](#u-31ece46c0f) [`codexProgress`](#u-40cbae82b6) |
| <a id="u-40570e9b2b"></a>L780 | 函数 | ↳ `warehouseDeps.finishOf(card, item)` | 算出一张持有的卡是哪种款式，和检视器用同一套规则。 | → [`finishOf`](#u-d9779b911c) [`toneOf`](#u-c794813f47) [`passSeed`](#u-c0c2b3739a) |
| <a id="u-e7bd865bcd"></a>L782 | 函数 | ↳ `warehouseDeps.onError(error)` | 出错时交给 `handleApiError`，登录过期会回到登录页。 | → [`handleApiError`](#u-43f2d109a7) |
| <a id="u-bf88292419"></a>L783–789 | 函数 | ↳ `async warehouseDeps.recycle(ids)` | 请求 `./api/recycle` 回收指定的几张，换上新存档，重绘头部和当前视图，返回回收了几张和得到多少缘元。 | → [`api`](#u-220b805c66) [`requestId`](#u-5e2367dbd8) [`applyServerState`](#u-15704e2c81) [`renderHeader`](#u-63663bac31) [`renderActiveView`](#u-c1a7afd20b) |
| <a id="u-67e09052e4"></a>L792–801 | 函数 | `buildCollectionSelect()` | 一次性构建图鉴的来源下拉框 `#collectionIssue`：`全部来源`（值 `0`）加按期号升序排列的各期选项；若 `S.collectionIssue` 不在选项中则重置为 `'0'`，并把下拉框的值同步为它。完成后置 `S.collectionSelectBuilt = true`，之后再调用直接返回；目录未加载时也返回。由 `renderCollectionView` 调用。 | → [`pad`](#u-fda165a06b)<br>← [`renderCollectionView`](#u-ed36eb6f1f) |
| <a id="u-0c12f3a22e"></a>L794 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-5ae6813d13"></a>L795–797 | 回调 | ↳ `issues.map(fn) callback(issue)` | 为每一期生成一个 `<option value="{issue.number}">`，文案为 `源文件 {两位补零期号} · 第 N 期`。 |  |
| <a id="u-459a11625e"></a>L798 | 回调 | ↳ `[...refs.collectionIssue.options].some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-8b8af4a1c0"></a>L803–807 | 函数 | `selectedShowcase()` | 返回当前生效的展示位 `{ item, custom }`：有自定义展示实例（`latestShowcaseSlot()`）时 `custom: true`；否则 `item` 取 `bestInstanceFor()`（仓库为空时为 `null`），`custom: false`。被 `renderCodexShowcase`、`openShowcasePicker`、`openShowcaseViewer` 使用。 | → [`latestShowcaseSlot`](#u-31ece46c0f) [`bestInstanceFor`](#u-a80c3c8333)<br>← [`renderCodexShowcase`](#u-b1fcf2a5f2) [`openShowcasePicker`](#u-03326dc088) [`openShowcaseViewer`](#u-18daa6c1ae) |
| <a id="u-0bb187e298"></a>L809–811 | 函数 | `showcaseCardFor(item)` | 用实例的 `item.key` 在 `S.cardMap` 查出对应的卡片定义；`item` 为空或目录里没有这张卡时返回 `null`。 | ← [`renderCodexShowcase`](#u-b1fcf2a5f2) [`openShowcaseViewer`](#u-18daa6c1ae) |
| <a id="u-b1fcf2a5f2"></a>L813–847 | 函数 | `renderCodexShowcase()` | 渲染图鉴页顶部的「我的展示」面板到 `#collectionShowcase`：没有可展示的实例或卡片时输出空态和 `去抽通行证` 按钮（`data-showcase-action="draw"`）；否则左边是卡面缩略图（点开 3D），右边是来源（自选或成色最好）、卡名、官方星级、阶段与款式、磨损等级与百分比、钢印号，按钮有「换一张」「复制链接」和自选时的「恢复自动」，最下面是展示名（`ownerLabel()`）。款式和颜色按实例记下的分档查；面板带 `tierClass` 给出的类名，决定光晕颜色。 | → [`selectedShowcase`](#u-8b8af4a1c0) [`showcaseCardFor`](#u-0bb187e298) [`displayName`](#u-ef2fabf839) [`toneOf`](#u-c794813f47) [`finishOf`](#u-d9779b911c) [`passSeed`](#u-c0c2b3739a) …+9<br>← [`renderCollectionView`](#u-ed36eb6f1f) |
| <a id="u-1a4bc523ea"></a>L849–862 | 函数 | `showcaseOptionMarkup(item, currentId)` | 生成展示选择器中的一行 `button.showcase-option`（`data-showcase-instance` 为实例 id）：卡面图、名称、`星级 阶段 · #序列号 · 磨损 raw / percent`，与 `currentId` 相同的一项加 `active` 并标 `当前展示`，其余标 `选择`。卡片定义查不到时返回空串。 | → [`wearParts`](#u-a9358cfeb7) [`esc`](#u-eabb59d0a8) [`cardFaceHtml`](#u-a8589ff460) [`displayName`](#u-ef2fabf839) [`starsOf`](#u-2e13de2598) [`stageOf`](#u-201b2b797a) …+1<br>← [`openShowcasePicker`](#u-03326dc088) |
| <a id="u-03326dc088"></a>L864–889 | 函数 | `openShowcasePicker()` | 打开「自定义展示」模态框（`openModal`）：把持有实例按磨损升序、稀有度降序排好，用 `showcaseOptionMarkup` 列出；仓库为空时只弹 `showToast('仓库里还没有可以展示的通行证。', 'error')`。渲染后给 `#showcaseAutoBtn`（恢复自动）绑定 `saveShowcase(null)`，给每个 `[data-showcase-instance]` 按钮绑定 `saveShowcase(实例id)`。由展示面板的 `pick` 按钮触发。 | → [`ownedInstances`](#u-443e5851fa) [`rankOf`](#u-7d2501a64b) [`showToast`](#u-8d22206eb4) [`selectedShowcase`](#u-8b8af4a1c0) [`openModal`](#u-4b779b0b0d) [`showcaseOptionMarkup`](#u-1a4bc523ea) …+1<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-d6c9e2655d"></a>L865–872 | 回调 | ↳ `[...ownedInstances()].sort(fn) callback(a, b)` | 展示选择器的排序比较器：`wear_float` 小者在前，相同再按卡片星级（`rankOf`）降序（`S.cardMap` 查不到的卡按最低档算）。比 `bestInstanceFor` 的比较器少了 `instance_id` 这一级，磨损与稀有度都相同时保持 `ownedInstances()` 的原有顺序，所以并列时列表首项不一定是 `bestInstanceFor()` 选出的那一张。 |  |
| <a id="u-a481d132ab"></a>L883 | 回调 | ↳ `items.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8ce24e699a"></a>L885 | 回调 | ↳ `refs.modalBody.querySelector('#showcaseAutoBtn')?.addEventL…()` | （内联小回调） |  |
| <a id="u-7aed80aa39"></a>L886–888 | 回调 | ↳ `refs.modalBody.querySelectorAll('[data-showcase-instance]')…(button)` | 给模态框里每个选项按钮绑定点击：把 `button.dataset.showcaseInstance` 转成数字后调用 `saveShowcase`。 |  |
| <a id="u-8ac38d5048"></a>L887 | 回调 | 　↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-ce8a537b08"></a>L891–900 | 函数 | `async saveShowcase(instanceId)` | 保存展示位：通过 `api('showcase', { instance_id })` 调 `POST ./api/showcase`，`instanceId` 为 `null` 表示恢复自动（成色最佳）。成功后 `closeModal()`、`await refreshState()` 重拉状态并重绘，再 toast `展示已自定义。` 或 `已恢复自动展示成色最好的通行证。`；失败交给 `handleApiError`（401 回到登录入口，服务端另有 400 参数错误、404 实例不存在等，以错误 toast 显示）。 | → [`api`](#u-220b805c66) [`closeModal`](#u-008a2aa5af) [`refreshState`](#u-bb3ff4057d) [`showToast`](#u-8d22206eb4) [`handleApiError`](#u-43f2d109a7)<br>← [`openShowcasePicker`](#u-03326dc088) [`initEvents`](#u-e56a167b35) |
| <a id="u-1e25fa935a"></a>L902–909 | 函数 | `async copyShowcaseLink()` | 复制公开展示链接：以当前页面地址为基准解析 `./showcase.html`，清空原有查询串后加 `u={S.state.player}`，用 `copyText` 复制，成功或失败都用 toast 告知；没有 `S.state.player` 时直接返回。 | → [`copyText`](#u-7a8eabff69) [`showToast`](#u-8d22206eb4)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-18daa6c1ae"></a>L911–920 | 函数 | `openShowcaseViewer()` | 打开「我的公开展示」那张通行证的 3D 查看器：用 `selectedShowcase()` 取当前展示实例（自定义展示位，否则仓库里成色最好的一张），`showcaseCardFor` 取卡牌后调用 `openItemViewer(card, item, { owned: true, boxLabel: '公开展示位', … })`；没有实例或卡牌时直接返回。由图鉴页 `#collectionShowcase` 上 `data-showcase-action` 为 `view` 的点击委托触发。 | → [`selectedShowcase`](#u-8b8af4a1c0) [`showcaseCardFor`](#u-0bb187e298) [`openItemViewer`](#u-e668621b90)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-ff5b0b2f38"></a>L922–930 | 函数 | `openCodexFormViewer(cardKey)` | 图鉴里点某个形态时打开 3D 查看器：按 `cardKey` 从 `S.cardMap` 取卡，用 `bestInstanceFor([card.key])` 找仓库中该款磨损最低的实例；有实例则以 `owned: true`、`boxLabel: '仓库持有'` 打开，没有则 `item` 为 `null`、以 `'图鉴预览'` 预览。由 `#collectionGrid` 上 `.dex-form` 的点击委托（`initEvents`）调用。 | → [`bestInstanceFor`](#u-a80c3c8333) [`openItemViewer`](#u-e668621b90)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-ed36eb6f1f"></a>L932–986 | 函数 | `renderCollectionView()` | 渲染图鉴视图：先 `buildCollectionSelect()`、`renderCodexShowcase()`，再按 `S.collectionIssue`（`0` 表示全部期数并按 `number` 升序，否则只取 `S.issueMap` 中那一期）生成各期的 `<details class="dex-source">`，写入 `refs.collectionGrid.innerHTML`，并把「已点亮 x / total · 共 n 组 / m 张」写入 `refs.collectionSummary`（数字来自 `codexProgress`，抽到过大隐藏时另写「大隐藏 n」）。`S.state` 或 `S.catalog` 为空时不渲染，期数不存在时显示「没有找到这个源文件。」；被 `renderActiveView` 和 `#collectionIssue` 的 `change` 事件调用。 | → [`buildCollectionSelect`](#u-67e09052e4) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`codexProgress`](#u-40cbae82b6) [`getPoolCards`](#u-801aef70df) [`displayName`](#u-ef2fabf839) [`esc`](#u-eabb59d0a8) …+5<br>← [`renderActiveView`](#u-c1a7afd20b) [`initEvents`](#u-e56a167b35) |
| <a id="u-c9c8f5470f"></a>L940 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-21d5926769"></a>L944–983 | 回调 | ↳ `issueList.map(fn) callback(issue)` | 处理单期：`getPoolCards(Number(issue.number))` 取该期卡牌，按 `card.id`（同一干员）分组并保持出现顺序，同时累加外层的 `groupCount`/`cardCount`。返回一个默认展开的 `<details class="dex-source" open data-source>`，摘要为「源文件 NN · 第 N 期」和「x 位干员 · y 张」；该期没有卡时返回空串。 |  |
| <a id="u-af4f025b3c"></a>L960–975 | 回调 | 　↳ `groups.map(fn) callback(group)` | 把一个干员分组渲染成 `<article class="dex-pair">`：头部是干员名 `group.title` 和「单/双/三/四形态」（按张数），下方 `.dex-forms` 放各形态按钮，每行两个，抽到过的大隐藏（阶段 3、4）排在后面，没抽到过的不显示，也不算进形态数。 |  |
| <a id="u-f5899b1c70"></a>L962 | 回调 | 　　↳ `[3, 4].map(fn) callback(stage)` | （内联小回调） |  |
| <a id="u-f697611ab8"></a>L962 | 回调 | 　　↳ `` [3, 4].map((stage) => S.cardMap.get(`${group.id}:${stage}`)…(card) `` | （内联小回调） |  |
| <a id="u-d83ec7f853"></a>L963–970 | 回调 | 　　↳ `[...group.cards, ...found].map(fn) callback(card)` | 图鉴里的一个形态按钮 `.dex-form`（`data-card-key`）：卡面、官方星级加阶段（大隐藏写「大隐藏」）、已点亮或未点亮；未点亮的加 `locked`。 |  |
| <a id="u-33411d3b6e"></a>L988–992 | 函数 | `noticeKindClass(kind)` | 把公告类型文字映射成 CSS 类后缀：`'更新'` → `update`，`'活动'` → `activity`，其余（含 `'公告'`）→ `announce`；用于拼出 `notice-tag kind-*` 类名。 | ← [`openNoticeMore`](#u-77f04bb02f) [`renderGuideView`](#u-668af0099b) |
| <a id="u-d3ad1a50e1"></a>L994–998 | 函数 | `openGuideInfo(title, detail)` | 用 `openModal` 弹出一条引导页说明：`detail` 先经 `esc` 转义再把 `\n` 换成 `<br>` 放进 `.modal-note`，并给 `#guideInfoClose`（「知道了」）绑定 `closeModal`。被轮播 CTA、公告行、活动卡三处点击委托调用。 | → [`esc`](#u-eabb59d0a8) [`openModal`](#u-4b779b0b0d)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-217da641e4"></a>L1001–1042 | 函数 | `async openWelfare()` | 打开签到与低保弹窗：先请求 `welfare` 取状态，再渲染两行领取按钮，领取成功后刷新首页的签到按钮，在「我的」页时一并更新数字；请求失败交给 `handleApiError`。 | → [`render`](#u-8b0a11256d) [`api`](#u-220b805c66) [`handleApiError`](#u-43f2d109a7)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-8b0a11256d"></a>L1002–1036 | 函数 | ↳ `render(status)` | `openWelfare` 内的渲染函数：按服务器状态生成弹窗内容和按钮可用性，有签到加成时显示「额外加送」的数额，并绑定领取点击；领取成功后用新状态重新渲染。 | → [`openModal`](#u-4b779b0b0d) [`api`](#u-220b805c66) [`renderHeader`](#u-63663bac31) [`showToast`](#u-8d22206eb4) [`renderMeView`](#u-e49dbb9c1b) [`handleApiError`](#u-43f2d109a7)<br>← [`openWelfare`](#u-217da641e4) |
| <a id="u-f8a66e629a"></a>L1017–1034 | 回调 | 　↳ `async button.addEventListener('click') callback()` | 领取按钮的点击回调：请求 `welfare_checkin` 或 `welfare_relief`，成功后更新余额、提示并重绘弹窗，再同步首页签到按钮和「我的」页数字；401 交给 `handleApiError`，其他错误提示后恢复按钮。 |  |
| <a id="u-9423c03b9f"></a>L1044–1047 | 函数 | `openGuideMore(title, rowsHtml)` | 通用的「更多」列表弹窗：把调用方已拼好并转义的 `rowsHtml` 包进 `.guide-more-list`，加上 `#guideMoreClose` 关闭按钮后 `openModal(title, …)`。只被 `openNoticeMore` 和 `openEventMore` 使用。 | → [`openModal`](#u-4b779b0b0d)<br>← [`openNoticeMore`](#u-77f04bb02f) [`openEventMore`](#u-8dd3ddaa43) |
| <a id="u-77f04bb02f"></a>L1049–1061 | 函数 | `openNoticeMore()` | 把常量 `GUIDE_NOTICES` 的全部公告渲染成 `.guide-more-item` 列表，以标题「系统公告」调用 `openGuideMore`；绑定在首页 `#noticeMore` 按钮的点击上。 | → [`noticeKindClass`](#u-33411d3b6e) [`esc`](#u-eabb59d0a8) [`openGuideMore`](#u-9423c03b9f) |
| <a id="u-c0583df12a"></a>L1050–1059 | 回调 | ↳ `GUIDE_NOTICES.map(fn) callback(notice)` | 生成单条公告的完整条目 HTML：类型标签（`notice-tag kind-${noticeKindClass(notice.kind)}`）、标题、日期以及 `notice.detail` 正文，所有字段都经 `esc` 转义。 |  |
| <a id="u-8dd3ddaa43"></a>L1063–1075 | 函数 | `openEventMore()` | 把常量 `GUIDE_EVENTS` 的全部活动渲染成列表，以标题「活动」调用 `openGuideMore`；绑定在首页 `#eventMore` 按钮的点击上。 | → [`esc`](#u-eabb59d0a8) [`openGuideMore`](#u-9423c03b9f) |
| <a id="u-ce1f597548"></a>L1064–1073 | 回调 | ↳ `GUIDE_EVENTS.map(fn) callback(event)` | 生成单个活动的条目 HTML：`event.badge` 徽标、标题，以及 `event.period`、`event.detail` 两段文字，均经 `esc` 转义。 |  |
| <a id="u-8f8111f582"></a>L1077–1090 | 函数 | `showGuideSlide(index)` | 把首页轮播切到第 `index` 张：对 `GUIDE_SLIDES.length` 做正取模（负数和越界都循环）后写入 `S.guideSlide`，设置 `refs.guideTrack` 的 `translateX(-N*100%)`、`refs.guideCounter` 文本「n / 总数」，并同步圆点状态。被 `renderGuideView`、拖拽结束的 `endGuideDrag` 以及 5500ms 自动轮播定时器调用。 | ← [`renderGuideView`](#u-668af0099b) [`initEvents`](#u-e56a167b35) [`endGuideDrag`](#u-e1fa1707ef) |
| <a id="u-d99ee0b8ce"></a>L1084–1088 | 回调 | ↳ `[...refs.guideDots.querySelectorAll('.guide-dot')].forEach(…(dot, dotIndex)` | 遍历 `.guide-dot`：下标等于 `S.guideSlide` 的那个加 `active` 类并把 `aria-current` 设为 `true`，其余移除并设为 `false`。 |  |
| <a id="u-668af0099b"></a>L1092–1128 | 函数 | `renderGuideView()` | 渲染引导（首页）视图：用前端静态常量 `GUIDE_SLIDES`/`GUIDE_NOTICES`/`GUIDE_EVENTS` 重写 `refs.guideTrack`、`refs.guideDots`、`refs.noticeList`、`refs.eventList` 的 `innerHTML`，最后 `showGuideSlide(S.guideSlide)` 恢复当前张。不请求任何接口；`S.state` 为空直接返回。 | → [`esc`](#u-eabb59d0a8) [`noticeKindClass`](#u-33411d3b6e) [`showGuideSlide`](#u-8f8111f582)<br>← [`renderActiveView`](#u-c1a7afd20b) |
| <a id="u-f5ce659578"></a>L1095–1105 | 回调 | ↳ `GUIDE_SLIDES.map(fn) callback(slide, index)` | 生成一张轮播 `<article class="guide-slide">`：徽标、标题、描述、带 `data-slide-index` 的 CTA 按钮（`.guide-slide-btn`）和右侧的装饰印刷图案 `.guide-slide-print`（内联 SVG）。按钮点击由 `refs.guideTrack` 的委托处理：`slide.action` 为 `'draw'` 或 `'market'` 时跳到对应视图，否则 `openGuideInfo`。 |  |
| <a id="u-9daa17ca9f"></a>L1107–1109 | 回调 | ↳ `GUIDE_SLIDES.map(fn) callback(_, index)` | 为每张轮播生成一个 `<span class="guide-dot" data-guide-dot>` 指示点；带 `aria-hidden`，只做展示，不可点击。 |  |
| <a id="u-55aef12c9b"></a>L1111–1117 | 回调 | ↳ `GUIDE_NOTICES.map(fn) callback(notice, index)` | 生成公告列表的一行 `<button class="notice-row" data-notice-index>`：类型标签、标题、日期。点击由 `refs.noticeList` 的委托按下标取 `GUIDE_NOTICES` 并打开 `openGuideInfo`。 |  |
| <a id="u-b6e1947cc4"></a>L1119–1125 | 回调 | ↳ `GUIDE_EVENTS.map(fn) callback(event, index)` | 生成一张活动卡 `<button class="event-card" data-event-index>`：徽标、标题、活动期 `event.period`。点击由 `refs.eventList` 的委托按下标取 `GUIDE_EVENTS` 并打开 `openGuideInfo`。 |  |
| <a id="u-c1a7afd20b"></a>L1130–1140 | 函数 | `renderActiveView()` | 按 `S.view` 分派到对应视图的渲染函数：`'market'` → `marketView.show()`，`'guide'` → `renderGuideView` 加 `homeView.show()`，`'me'` → `renderMeView`，`'inventory'` → `warehouse.render()`，`'collection'` → `renderCollectionView`，其余（即 `'draw'`）→ `renderDrawView`；`S.state` 为空不渲染。在 `setView`、`refreshState` 以及抽卡、保存自动售卖、绑定账号成功后被调用。 | → [`renderGuideView`](#u-668af0099b) [`renderMeView`](#u-e49dbb9c1b) [`renderCollectionView`](#u-ed36eb6f1f) [`renderDrawView`](#u-c8c8630122)<br>← [`onSaved`](#u-2e3e67eacd) [`warehouseDeps.recycle`](#u-bf88292419) [`paintView`](#u-a8b4ce563b) [`refreshState`](#u-bb3ff4057d) [`performDraw`](#u-132d408a23) [`openAutoSellModal`](#u-259878e0fa) …+2 |
| <a id="u-4ffe42dcf6"></a>L1143–1167 | 函数 | `setView(view, { after, quiet = false } = {})` | 切换主视图（`guide`/`draw`/`market`/`me`/`inventory`/`collection`）：写 `S.view`，更新 `.tab-link` 的 `active` 与 `aria-current`（仓库和图鉴算在「我的」下）并移动导航滑块，再交给 `glide` 带过渡地执行 `paintView`；往右、往左、进二级页、回上级的方向由导航顺序决定。`farm` 不是这里的视图，直接跳到 `./farm/` 页面。从普通视图进入仓库或图鉴时，把来源记入 `S.subReturnView` 供返回。`after` 在新页面画好后执行；`quiet` 为真或还在同一页时不做过渡。 | → [`tabOf`](#u-3e1e6bbf51) [`swap`](#u-e6e4952c59) [`glide`](#u-e6cf71f419) [`orderOf`](#u-60543ac52f)<br>← [`showGame`](#u-7cd47d5b1b) [`initEvents`](#u-e56a167b35) [`handleBack`](#u-69da3d6bad) [`openMarket`](#u-3a2f9d3044) [`openView`](#u-6d1bb13dd0) |
| <a id="u-3e1e6bbf51"></a>L1149 | 函数 | ↳ `tabOf(name)` | 页面属于导航栏的哪一项：仓库和图鉴归「我的」，其余就是自己。 | ← [`setView`](#u-4ffe42dcf6) [`orderOf`](#u-60543ac52f) |
| <a id="u-60543ac52f"></a>L1150 | 函数 | ↳ `orderOf(name)` | 页面在导航栏里的次序，用来判断过渡往哪边滑。 | → [`tabOf`](#u-3e1e6bbf51)<br>← [`setView`](#u-4ffe42dcf6) |
| <a id="u-2dcd2c8f35"></a>L1150 | 回调 | 　↳ `refs.navLinks.findIndex(fn) callback(link)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e6e4952c59"></a>L1159–1164 | 函数 | ↳ `swap()` | 过渡里真正换内容的一步：画出新页面并执行 `after`。过渡会晚一帧，所以先确认目标页没再变、也没退出登录。 | → [`paintView`](#u-a8b4ce563b) [`after`](#u-e8db994046)<br>← [`setView`](#u-4ffe42dcf6) |
| <a id="u-a8b4ce563b"></a>L1169–1183 | 函数 | `paintView(view)` | 真正换页面内容：离开抽卡页时关掉抽卡确认框、停下待机盒子并收起结果面板；切换各 `#view-*` 容器的 `hidden`，停掉离开的股市和首页的轮询，切换 `body` 的 `view-draw` 类，然后 `renderActiveView()` 并把 `.content` 滚回顶部。 | → [`closeDrawConfirm`](#u-c8a199d941) [`renderActiveView`](#u-c1a7afd20b)<br>← [`swap`](#u-e6e4952c59) |
| <a id="u-7cd47d5b1b"></a>L1186–1198 | 函数 | `showGame(hold)` | 进入游戏主界面：先放开 `S.busy`，再交给 `intro.leave` 在入场画面底下换好主页（显示 `#game`、加外壳的类、定主题、关浮层和弹窗、画头部和当前视图），然后化开露出来；`hold` 为真时停在标题画面，等人点一下。返回的 Promise 在完全进入主页后完成。只被 `loadSession` 调用。 | → [`applyTheme`](#u-7300210f8f) [`closeBalancePopover`](#u-2a63620feb) [`closeModal`](#u-008a2aa5af) [`renderHeader`](#u-63663bac31) [`setView`](#u-4ffe42dcf6)<br>← [`loadSession`](#u-495405439e) |
| <a id="u-2c1307bda6"></a>L1188–1197 | 回调 | ↳ `intro.leave(fn) callback()` | 在入场画面底下执行：显示游戏界面、加上外壳用的类、定主题、关掉浮层和弹窗，再画头部和当前视图。 |  |
| <a id="u-2eb46bd539"></a>L1201–1227 | 函数 | `showEntry(error = '', direct = true)` | 回到入场画面并清空会话态：`S.state = null`、调 `marketView.reset()` 停止轮询并清空股市数据、调 `homeView.hide()` 停止首页轮询、调 `drawStage.hide()` 停下抽卡页的待机盒子、`S.busy = false`，清 `S.lastResults`/`S.lastCost`/`S.resultsOpen`/`S.pendingDraw`，`S.subReturnView` 复位为 `'me'`，关闭抽卡确认框、退出全屏（`leaveFullscreenForEntry`），关闭余额浮层与弹窗，隐藏 `#game`，移除 `game-open`/`view-draw`/`game-locked` 类；明暗沿用当前主题。`direct` 为真（默认）或有 `error` 时 `intro.show` 直接打开账号面板，否则先放标题画面。认证模式重置为登录、清空密码与确认密码框并恢复提交/游客按钮，`error` 显示在 `#authError`。被 `handleApiError` 的 401 分支、`performDraw` 的 401 分支、`logout`、注销游客成功后和 `boot` 调用。 | → [`closeDrawConfirm`](#u-c8a199d941) [`leaveFullscreenForEntry`](#u-b1c27c25fc) [`closeBalancePopover`](#u-2a63620feb) [`closeModal`](#u-008a2aa5af) [`setAuthMode`](#u-163081655a)<br>← [`openDeleteGuestModal`](#u-399964fe73) [`logout`](#u-b8b650e374) [`handleApiError`](#u-43f2d109a7) [`performDraw`](#u-132d408a23) [`boot`](#u-c4c0925ac0) |
| <a id="u-163081655a"></a>L1229–1240 | 函数 | `setAuthMode(mode)` | 切换登录/注册页签：只有传入 `'register'` 才进入注册态，其余一律归为 `'login'` 并写入 `S.authMode`。同步两个 tab 的 `active`/`aria-selected`、确认密码行 `#authConfirmWrap` 的显隐、提交按钮文字（「注册」/「登录」）、密码框的 `autocomplete`（`new-password`/`current-password`），并清空 `#authError`。 | ← [`showEntry`](#u-2eb46bd539) [`initEvents`](#u-e56a167b35) |
| <a id="u-495405439e"></a>L1243–1262 | 函数 | `async loadSession(loading = false)` | 取回存档并进游戏：`api('state', {})` 拉取存档并 `applyServerState`，`S.catalog` 为空时再 `loadCatalog()`；随后复位卡池选择、上次抽卡结果、待确认抽卡、图鉴筛选（`S.collectionIssue = '0'`、`S.collectionSelectBuilt = false`）等 UI 状态，把 `S.view` 设为 `'guide'`、`S.guideSlide` 设为 0；`loading` 为真（打开页面时已登录）先等载入画面的进度条走满，再停在标题画面等人点；`showGame()` 进了主页之后才检查更新，并用 `warmViewer()` 提前备好看卡要用的东西。接口或卡表加载失败会把异常抛给调用方（`submitAuth`、`enterGuest`、`boot`）。 | → [`api`](#u-220b805c66) [`applyServerState`](#u-15704e2c81) [`loadCatalog`](#u-a5d35d11e4) [`showGame`](#u-7cd47d5b1b) [`warmViewer`](#u-71db7fd30a)<br>← [`submitAuth`](#u-7e9724b30e) [`enterGuest`](#u-59097db029) [`boot`](#u-c4c0925ac0) |
| <a id="u-63c38ebe44"></a>L1264–1320 | 函数 | `openRecoverModal()` | 打开「找回密码」弹窗：表单 `#recoverForm` 含原注册邮箱、一次性恢复码（`RIPR` 开头，文案说明由站主核实后私发、2 小时内有效、重设后所有设备退出登录）、新密码与确认密码；取消按钮绑 `closeModal`，并注册 `submit` 回调。绑定在登录页 `#recoverLink` 的点击上。 | → [`openModal`](#u-4b779b0b0d) [`api`](#u-220b805c66) [`closeModal`](#u-008a2aa5af) [`showToast`](#u-8d22206eb4) |
| <a id="u-1069ae3b38"></a>L1286–1319 | 回调 | ↳ `async form.addEventListener('submit') callback(event)` | 找回密码表单提交：恢复码去掉空白和 `-` 后转大写，必须匹配 `/^RIPR[A-Z0-9]{28}$/`；新密码按码点计至少 8 个字符且两次一致，否则在 `#recoverError` 提示并返回。通过后调用 `api('reset_password', { email, code, password })`，成功则关弹窗、把邮箱回填到 `#authEmail`、toast「密码已重置，请使用新密码登录。」并聚焦密码框；失败显示 `error.message` 并重新启用提交按钮。 |  |
| <a id="u-7e9724b30e"></a>L1322–1364 | 函数 | `async submitAuth(event)` | 登录/注册表单 `#authForm` 的 `submit` 处理：校验邮箱和密码非空，注册态还要求两次密码一致且不少于 8 个字符。登录走 `api('login', { email, password })` 后 `loadSession()`；注册则先 `api('guest', {})` 取得本机游客存档（服务端对该设备已有的未绑定游客存档直接复用，没有才新建）并 `applyServerState`，再 `api('register', { email, password, player: guest.player })` 把这份存档绑定为账号，然后 `loadSession()`，并提示绑定的是本机已有的游客存档，或这台设备已领过新手缘元。期间 `S.busy = true` 并禁用提交按钮，失败信息写入 `#authError`（登录失败还会把 `S.state` 清空，注册失败则 `S.state` 仍是已取得的游客状态），`finally` 复位 `S.busy` 与按钮。 | → [`api`](#u-220b805c66) [`loadSession`](#u-495405439e) [`applyServerState`](#u-15704e2c81) [`showToast`](#u-8d22206eb4) |
| <a id="u-41737c52ea"></a>L1366 | const | `NO_STARTER` | 同一台设备再开新存档时的提示文案：新手缘元只发一次，新存档从 0 开始。 |  |
| <a id="u-59097db029"></a>L1368–1381 | 函数 | `async enterGuest()` | 「游客进入」按钮 `#guestButton` 的处理：用 `S.busy` 防重入并禁用按钮，`api('guest', {})` 取得本机游客存档后 `loadSession()`；这台设备已领过新手缘元时提示 `NO_STARTER`。失败时复位 `S.busy`、恢复按钮，把 `error.message`（缺省「游客进入失败。」）写入 `#authError`；成功路径的 `S.busy` 由 `loadSession`/`showGame` 复位。 | → [`api`](#u-220b805c66) [`loadSession`](#u-495405439e) [`showToast`](#u-8d22206eb4) |
| <a id="u-399964fe73"></a>L1383–1432 | 函数 | `openDeleteGuestModal()` | 打开「注销游客账号」二次确认弹窗，展示将被永久删除的 `玩家 ${S.state.player}` 及存档不可恢复、新存档从 0 缘元开始的说明，并绑定取消与确认按钮。若 `S.state.account.registered` 为真则只 toast「正式账号不支持自助注销。」不弹窗；由菜单里的 `#deleteGuestButton` 触发。 | → [`showToast`](#u-8d22206eb4) [`openModal`](#u-4b779b0b0d) [`esc`](#u-eabb59d0a8) [`api`](#u-220b805c66) [`closeModal`](#u-008a2aa5af) [`showEntry`](#u-2eb46bd539) …+1<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-918363df49"></a>L1408–1431 | 回调 | ↳ `async confirm.addEventListener('click') callback()` | 确认注销游客：`S.busy` 防重入并禁用两个按钮，调用 `api('delete_guest', {})`；成功后关弹窗、`showEntry()` 回登录页并 toast「游客账号已注销…」。失败时恢复按钮，`error.status === 401` 则关弹窗交给 `handleApiError`（回登录页），其他错误显示在 `#deleteGuestError`。 |  |
| <a id="u-b8b650e374"></a>L1434–1445 | 函数 | `async logout()` | 退出登录（菜单 `#logoutButton`）：`S.busy` 防重入，`api('logout')` 的失败被 `.catch` 吞掉；`finally` 中无论结果都清空 `S.state`、`showEntry()` 回登录页并 toast「已退出账号。」。 | → [`api`](#u-220b805c66) [`showEntry`](#u-2eb46bd539) [`showToast`](#u-8d22206eb4) |
| <a id="u-417295d8d4"></a>L1438 | 回调 | ↳ `api('logout').catch(fn) callback()` | （内联小回调） |  |
| <a id="u-4b779b0b0d"></a>L1447–1451 | 函数 | `openModal(title, html)` | 通用弹窗打开：`title` 以 `textContent` 写入 `#modalTitle`，`html` 原样写入 `#modalBody` 的 `innerHTML`（调用方负责转义），再移除 `#modal` 的 `hidden`。概率表、自动售卖、绑定、找回密码、注销游客、展示选择、引导说明等弹窗共用这一个容器，后打开的会覆盖前一个。 | ← [`openShowcasePicker`](#u-03326dc088) [`openGuideInfo`](#u-d3ad1a50e1) [`render`](#u-8b0a11256d) [`openGuideMore`](#u-9423c03b9f) [`openRecoverModal`](#u-63c38ebe44) [`openDeleteGuestModal`](#u-399964fe73) …+3 |
| <a id="u-008a2aa5af"></a>L1453–1457 | 函数 | `closeModal()` | 隐藏 `#modal` 并清空 `#modalBody` 的 `innerHTML`（其中临时绑定的监听随节点一并丢弃）；`refs.modal` 不存在时安全返回。被弹窗关闭按钮、遮罩点击、Esc、各弹窗的取消/完成路径以及 `showGame`/`showEntry` 调用。 | ← [`saveShowcase`](#u-ce8a537b08) [`showGame`](#u-7cd47d5b1b) [`showEntry`](#u-2eb46bd539) [`openRecoverModal`](#u-63c38ebe44) [`openDeleteGuestModal`](#u-399964fe73) [`openAutoSellModal`](#u-259878e0fa) …+3 |
| <a id="u-43f2d109a7"></a>L1459–1465 | 函数 | `handleApiError(error, { showEntryOn401 = true } = {})` | 统一的接口错误出口：`error.status === 401` 且 `showEntryOn401` 为真（默认）时调用 `showEntry(error.message \|\| '登录已过期，请重新登录。')` 回登录页；否则用 `showToast(…, 'error')` 显示 `error.message`，缺省文案「操作失败，请稍后再试。」。`performDraw` 以 `showEntryOn401: false` 调用，因为它已自行处理 401。 | → [`showEntry`](#u-2eb46bd539) [`showToast`](#u-8d22206eb4)<br>← [`warehouseDeps.onError`](#u-e7bd865bcd) [`saveShowcase`](#u-ce8a537b08) [`openWelfare`](#u-217da641e4) [`render`](#u-8b0a11256d) [`openDeleteGuestModal`](#u-399964fe73) [`refreshState`](#u-bb3ff4057d) …+3 |
| <a id="u-bb3ff4057d"></a>L1467–1476 | 函数 | `async refreshState()` | 重新调用 `api('state', {})` 拉取存档，`applyServerState` 后 `renderHeader()` 并 `renderActiveView()`；失败交给 `handleApiError`（401 会回登录页）。`S.state` 为空时不执行；被每日卡池轮换倒计时归零（`updateRotationCountdown`）、`saveShowcase` 成功后以及抽卡遇到 409 时调用。 | → [`applyServerState`](#u-15704e2c81) [`api`](#u-220b805c66) [`renderHeader`](#u-63663bac31) [`renderActiveView`](#u-c1a7afd20b) [`handleApiError`](#u-43f2d109a7)<br>← [`updateRotationCountdown`](#u-5d71da4af4) [`saveShowcase`](#u-ce8a537b08) [`performDraw`](#u-132d408a23) [`boot`](#u-c4c0925ac0) |
| <a id="u-132d408a23"></a>L1478–1539 | 函数 | `async performDraw(mode, extra = {})` | 执行一次抽卡请求：`S.busy` 防重入，向 `api('draw', …)` 发送期数 `series`、`mode`、`request_id` 和第二个参数里的字段，`mode === 'many'` 时 `count` 取第二个参数给的张数，缺省 100。成功后用 `response.state` 更新存档，把 `response.results`/`response.cost` 存入 `S.lastResults`/`S.lastCost`，有结果就置 `S.resultsOpen`、重绘头部，用 `drawStage.hide()` 停下待机盒子，再把结果和卡池信息（名称、期数、期色、总期数、款数和本期干员及其形态数，发请求前就取好，用来印盒面）交给 `playReveal`，等开盒动画结束后再重绘当前视图；动画开始前已放开 `S.busy`。出错时 401 直接 `showEntry('登录已过期，请重新登录。')`，其他错误 toast，409 再 `refreshState()`，否则重绘抽卡视图；`finally` 复位 `S.busy` 并 `renderActions()`。由 `confirmPendingDraw` 调用。 | → [`renderActions`](#u-0bc24223ec) [`poolInfo`](#u-35d4a62f83) [`requestId`](#u-5e2367dbd8) [`api`](#u-220b805c66) [`applyServerState`](#u-15704e2c81) [`renderHeader`](#u-63663bac31) …+16<br>← [`confirmPendingDraw`](#u-8fbe2272fb) |
| <a id="u-37f6378597"></a>L1499–1524 | 回调 | ↳ `S.lastResults.map(fn) callback(result)` | 把一条抽卡结果转成开盒动画需要的数据：分档、官方星级 `stars`、是否棱彩版（`prism`）、款式（`finishOf`）、中文名 `name`、印在卡背上的英文名 `title`、说明文字（阶段或「大隐藏」、特殊款式和大隐藏的款式名、编号与磨损百分比）、卡面原画（3D 画法用）、小图、备用图、透明底立绘和另一阶段卡面、是否新点亮，以及钢印号（可以是 0，原样传，不补默认值）、磨损值和磨损花纹种子。 |  |
| <a id="u-259878e0fa"></a>L1541–1624 | 函数 | `openAutoSellModal()` | 打开「自动售卖规则」弹窗：从 `S.state.auto_sell_cfg`（不是对象时用 `DEFAULT_AUTO_SELL`）读出总开关、四类（5 星及以下、6 星各分精一和精二，大隐藏不会被自动售卖所以不列）的启用与保留阈值、`protect_serial_lte`（钢印号 N 以内不回收）、`protect_heavy`（保护磨损 > 4.25）、`keep_last`（每款至少留一张）并填入表单。阈值在界面上按 0–5 的磨损刻度显示（`keep_wear_lt * 5`，为 0 时留空）；由抽卡页 `#autoSellBtn` 和「我的」页的自动售卖一行打开，并注册 `#asCancel`、`#asSave` 的回调。 | → [`openModal`](#u-4b779b0b0d) [`api`](#u-220b805c66) [`requestId`](#u-5e2367dbd8) [`applyServerState`](#u-15704e2c81) [`closeModal`](#u-008a2aa5af) [`renderHeader`](#u-63663bac31) …+2<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-d8b9674587"></a>L1554–1560 | 回调 | ↳ `kinds.map(fn) callback(tier)` | 生成一类的设置行：启用勾选框、类别名（`TIER_NAME`）和保留磨损输入框。 |  |
| <a id="u-2f249c07b3"></a>L1584–1623 | 回调 | ↳ `async body.querySelector('#asSave').addEventListener('click') cal…()` | 保存自动售卖规则：从表单组装 `config`（`enabled`、`tiers[tier] = { enabled, keep_wear_lt }`、`protect_serial_lte`、`protect_heavy`、`keep_last`），界面上的 0–5 磨损值除以 5 并钳制到 0–1，非有限数记 0。总开关开启却一类都没勾选时在 `#autoSellError` 报「至少勾选一类」且不提交；否则调用 `api('set_auto_sell', { config, request_id: requestId() })`，成功后用 `response.state` 更新存档、关弹窗、重绘并 toast，失败把 `error.message` 显示在弹窗内，`finally` 恢复保存按钮。 |  |
| <a id="u-0bfd88e17d"></a>L1602 | 回调 | 　↳ `kinds.some(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-3421171407"></a>L1626–1653 | 函数 | `openOddsModal()` | 打开当前卡池（`S.selectedSeries`）的概率表弹窗：用 `poolOdds` 给出的四类款数和概率，再加一行大隐藏（6 星精二的概率 × 特殊款式概率 × `hidden_share`）生成 `.odds-table`，标题为「概率表 · `poolName(series)`」，说明里带每抽价格 `costFor(series)` 和单款概率的算法。下方说明：星级是官方星级、阿米娅的概率按 6 星算，特殊款式的概率（取自目录的 `finish_odds`），大隐藏怎么来、有哪些款式，素面单抽和十连以上的平均磨损、特殊款式和大隐藏的平均和最高磨损，以及钢印号的范围、特殊含义的号更难出、小号只给特殊款式和大隐藏、小号概率（取自目录的 `serial`）和 0000 不会抽到。纯前端计算不请求接口；由抽卡页 `#oddsBtn` 和「我的」页的概率一行打开。 | → [`getPoolCards`](#u-801aef70df) [`poolOdds`](#u-7a481426d1) [`formatPercent`](#u-0f514a8f92) [`openModal`](#u-4b779b0b0d) [`poolName`](#u-8c0094d6d9) [`esc`](#u-eabb59d0a8) …+2<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-679728e39e"></a>L1633–1638 | 回调 | ↳ `odds.map(fn) callback({ tier, count, odds: chance })` | 概率表的一行：类别名、款数、这一类的概率、单款概率；卡池里没有的类概率写「—」。 |  |
| <a id="u-76fbc9b71f"></a>L1655–1709 | 函数 | `openBindModal()` | 打开「绑定账号」弹窗：表单 `#bindForm` 含邮箱、密码、确认密码，用于把当前游客存档绑定为可用邮箱密码登录的账号；`S.state` 为空时不弹。由「我的」页 `#bindButton` 触发，该按钮只对未注册的游客显示。 | → [`openModal`](#u-4b779b0b0d) [`api`](#u-220b805c66) [`applyServerState`](#u-15704e2c81) [`closeModal`](#u-008a2aa5af) [`renderHeader`](#u-63663bac31) [`renderActiveView`](#u-c1a7afd20b) …+1<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-6c43d0390e"></a>L1675–1708 | 回调 | ↳ `async body.querySelector('#bindForm').addEventListener('submit') …(event)` | 绑定表单提交：校验邮箱和密码非空、两次密码一致、密码不少于 8 个字符，错误显示在 `#bindError`。通过后调用 `api('register', { email, password, player: S.state.player })`，再 `api('state', {})` 刷新存档，关弹窗、重绘头部与当前视图并 toast「账号已绑定。」；失败显示 `error.message`，`finally` 重新启用 `#bindSubmit`。 |  |
| <a id="u-5f93003779"></a>L1711–1720 | 函数 | `async maybeReloadAfterError()` | 异步的「出错后重新拉状态」辅助：`S.state` 为空直接返回，否则 POST `./api/state`，用 `applyServerState` 更新后调用 `renderHeader()` 和 `renderActiveView()`；请求失败被静默吞掉（保留原错误提示，不走 `handleApiError`）。目前仓库内没有任何调用点，属于遗留的未使用函数，功能与 `refreshState` 基本重复。 | → [`applyServerState`](#u-15704e2c81) [`api`](#u-220b805c66) [`renderHeader`](#u-63663bac31) [`renderActiveView`](#u-c1a7afd20b) |
| <a id="u-0fd2195b95"></a>L1722–1743 | 函数 | `openDrawConfirm(mode, count = 1)` | 打开抽卡二次确认弹层 `#drawConfirm`：`S.state` 为空或 `S.busy` 时不动作；`mode === 'single'` 固定 1 抽，否则取 `count`（至少 1）。余额不足总价（`costFor()` × 抽数）时 toast「缘元不足，还差 N」，混盒池且 `mixedLeft()` 小于抽数时 toast「混盒池剩余次数不足。」并返回。校验通过后把 `{ mode, count }` 写入 `S.pendingDraw`，填写标题「抽 N 盒」、卡池名、消耗和抽完剩余，关闭余额气泡，显示弹层并聚焦 `#drawConfirmOk`，同时调 `preloadReveal()` 预取 3D 开盒的代码；由 `#singleBtn`、`#tenBtn`、`#manyBtn` 点击触发。 | → [`costFor`](#u-98e3924695) [`showToast`](#u-8d22206eb4) [`mixedLeft`](#u-f53321438c) [`poolName`](#u-8c0094d6d9) [`closeBalancePopover`](#u-2a63620feb) [`preloadReveal`](#u-a23015e296)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-c8a199d941"></a>L1745–1748 | 函数 | `closeDrawConfirm()` | 关闭抽卡确认弹层：把 `S.pendingDraw` 置为 `null` 并给 `#drawConfirm` 加 `hidden` 类。被关闭/取消按钮、点击遮罩、Esc、`confirmPendingDraw`、`setView`（切到非 `draw` 视图时）和 `showEntry` 调用。 | ← [`paintView`](#u-a8b4ce563b) [`showEntry`](#u-2eb46bd539) [`confirmPendingDraw`](#u-8fbe2272fb) [`initEvents`](#u-e56a167b35) [`closeTopLayer`](#u-45539b6d61) |
| <a id="u-8fbe2272fb"></a>L1750–1756 | 函数 | `confirmPendingDraw()` | `#drawConfirmOk` 的点击处理：取出 `S.pendingDraw`，为空或 `S.busy` 时返回；先 `closeDrawConfirm()`，再调用 `performDraw`——`mode === 'many'` 时传 `{ count: pending.count }`（十连/百连），否则 `performDraw(pending.mode)`（单抽），由后者 POST `./api/draw`。 | → [`closeDrawConfirm`](#u-c8a199d941) [`performDraw`](#u-132d408a23) |
| <a id="u-5b24f3a4c6"></a>L1758–1760 | 函数 | `nativeFullscreenElement()` | 返回当前浏览器原生全屏元素：`document.fullscreenElement \|\| document.webkitFullscreenElement \|\| null`，兼容 WebKit 前缀；全屏相关函数用它判断是否处于原生全屏。 | ← [`syncFullscreenUi`](#u-fe0fecaf68) [`enterImmersive`](#u-f62cf492fd) [`leaveFullscreenForEntry`](#u-b1c27c25fc) [`toggleFullscreen`](#u-0c271bf753) |
| <a id="u-fe0fecaf68"></a>L1762–1774 | 函数 | `syncFullscreenUi()` | 把全屏状态同步到界面：处于原生全屏时移除 `<html>` 的 `immersive` 类；原生全屏或沉浸模式任一生效就给 `<html>` 切上 `expanded-view` 类（供 CSS 调整顶栏等布局）；并更新 `#fullscreenButton` 的 `aria-pressed`、`aria-label`、`title`（「进入全屏」/「退出全屏」/「退出沉浸模式」）。在 `fullscreenchange`、`webkitfullscreenchange` 事件、`initEvents` 初始化以及各全屏切换函数末尾调用。 | → [`nativeFullscreenElement`](#u-5b24f3a4c6)<br>← [`enterImmersive`](#u-f62cf492fd) [`exitImmersive`](#u-0779e2b3e4) [`leaveFullscreenForEntry`](#u-b1c27c25fc) [`toggleFullscreen`](#u-0c271bf753) [`initEvents`](#u-e56a167b35) |
| <a id="u-f62cf492fd"></a>L1776–1781 | 函数 | `enterImmersive()` | 原生全屏不可用或请求失败时的降级方案：若已处于原生全屏或 `<html>` 已有 `immersive` 类则不动作；否则给 `<html>` 加 `immersive` 类（纯 CSS 的伪全屏布局），调用 `syncFullscreenUi()` 并 toast「浏览器未开启全屏，已切换到沉浸模式。再点一次可退出。」。 | → [`nativeFullscreenElement`](#u-5b24f3a4c6) [`syncFullscreenUi`](#u-fe0fecaf68) [`showToast`](#u-8d22206eb4)<br>← [`toggleFullscreen`](#u-0c271bf753) [`initEvents`](#u-e56a167b35) |
| <a id="u-0779e2b3e4"></a>L1783–1786 | 函数 | `exitImmersive()` | 退出沉浸模式：移除 `<html>` 的 `immersive` 类并调用 `syncFullscreenUi()`。由 `toggleFullscreen`（沉浸模式下再次点击全屏按钮）和全局 Esc 处理调用。 | → [`syncFullscreenUi`](#u-fe0fecaf68)<br>← [`toggleFullscreen`](#u-0c271bf753) [`initEvents`](#u-e56a167b35) |
| <a id="u-b1c27c25fc"></a>L1788–1800 | 函数 | `leaveFullscreenForEntry()` | 回到登录入口页时强制收起全屏：移除 `<html>` 的 `immersive` 类，若处于原生全屏则尽力调用 `document.exitFullscreen` / `webkitExitFullscreen`（同步异常和 Promise 拒绝都被吞掉），最后 `syncFullscreenUi()`。只被 `showEntry` 调用。 | → [`nativeFullscreenElement`](#u-5b24f3a4c6) [`syncFullscreenUi`](#u-fe0fecaf68)<br>← [`showEntry`](#u-2eb46bd539) |
| <a id="u-85ac7eacfe"></a>L1794 | 回调 | ↳ `result.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-0c271bf753"></a>L1802–1828 | 函数 | `async toggleFullscreen()` | `#fullscreenButton` 的点击处理（async），用模块级标志 `fullscreenPending` 防止重入。已在沉浸模式则 `exitImmersive()`；要进入全屏但缺少 `requestFullscreen`/`exitFullscreen`（含 `webkit` 前缀）或 `document.fullscreenEnabled === false` 时降级为 `enterImmersive()`；否则对 `document.documentElement` 进入或退出原生全屏。进入失败时降级到沉浸模式，退出失败且仍在全屏时 toast「请用系统返回键或 Esc 退出全屏。」，`finally` 中复位标志并 `syncFullscreenUi()`。 | → [`exitImmersive`](#u-0779e2b3e4) [`nativeFullscreenElement`](#u-5b24f3a4c6) [`enterImmersive`](#u-f62cf492fd) [`showToast`](#u-8d22206eb4) [`syncFullscreenUi`](#u-fe0fecaf68) |
| <a id="u-e56a167b35"></a>L1830–2054 | 函数 | `initEvents()` | 一次性绑定整个页面的事件，只在 `boot()` 中调用一次。覆盖：登录/注册页签与表单提交、游客进入、找回密码；全屏按钮与 `fullscreenchange` 系列事件；抽卡结果 `#results`、图鉴 `#collectionGrid`、展示位 `#collectionShowcase` 的事件委托；抽卡确认弹层；余额气泡、主题切换（「我的」页与登录页各一个，没自己选过时还跟随系统明暗变化）、导航栏、「我的」页各行与二级页返回按钮；首页轮播的指针拖拽翻页；公告/活动列表；卡池按钮、单抽/十连/百连、自动售卖、概率、本池图鉴入口 `#drawCodexBtn`（把图鉴切到当前卡池再打开）、绑定账号、删除游客、退出登录；通用模态框与全局 Esc。同时启动两个永不清除的 `setInterval`（每 5500ms 轮播自动翻页、每 1000ms 调 `updateRotationCountdown` 刷新卡池轮换倒计时）；函数体内还定义了局部函数 `openResultViewer`（打开某条抽卡结果的 3D 检视器）和 `endGuideDrag`（结束轮播拖拽并决定翻到哪张）。 | → [`setAuthMode`](#u-163081655a) [`enterImmersive`](#u-f62cf492fd) [`syncFullscreenUi`](#u-fe0fecaf68) [`readyOnPress`](#u-d6f301953b) [`ownedInstances`](#u-443e5851fa) [`setView`](#u-4ffe42dcf6) …+27<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-998679d615"></a>L1831 | 回调 | ↳ `refs.authLoginTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-c9095145a6"></a>L1832 | 回调 | ↳ `refs.authRegisterTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-463a901bdc"></a>L1840–1842 | 回调 | ↳ `document.addEventListener('webkitfullscreenerror') callback(event)` | `document` 的 `webkitfullscreenerror` 回调：出错目标是 `document.documentElement` 或 `document` 时调用 `enterImmersive()`，即 WebKit 拒绝全屏请求后自动降级到沉浸模式。 |  |
| <a id="u-dac02c212f"></a>L1846–1850 | 回调 | ↳ `readyOnPress(fn) callback(target)` | 交给 `readyOnPress` 的认卡函数：由按住的元素上的 `data-instance-id` 或 `data-copy` 找到仓库里那一张，返回卡和藏品；叠成一摞的没有编号，返回空就不备。 |  |
| <a id="u-8a704f2618"></a>L1848 | 回调 | 　↳ `ownedInstances().find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-d8210ba36a"></a>L1851–1863 | 函数 | ↳ `openResultViewer(index)` | `initEvents` 内的局部函数：按下标取 `S.lastResults[index]`，用 `result.key` 在 `S.cardMap` 查卡牌，然后 `openItemViewer(card, result.drawn, …)` 打开 3D 通行证查看器。`result.auto_sold > 0` 时传 `owned: false` 且备注「本张开出后已自动售卖」，否则不带备注；`boxLabel` 为「第 N 抽」（取 `draw_number`，缺省 1）。结果或卡牌不存在时静默返回。 | → [`openItemViewer`](#u-e668621b90)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-6f18d41767"></a>L1865 | 回调 | ↳ `refs.drawWarehouseBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-a49ab959b0"></a>L1866–1869 | 回调 | ↳ `refs.results.addEventListener('click') callback(event)` | `#results`（抽卡结果列表）的点击委托：点中 `.pass-tile` 时用其 `data-result-index` 调 `openResultViewer` 打开该结果的 3D 查看器。 |  |
| <a id="u-0b2d8e7c7f"></a>L1870–1876 | 回调 | ↳ `refs.results.addEventListener('keydown') callback(event)` | `#results` 的 `keydown` 委托（键盘可达性）：焦点在 `.pass-tile` 上按 `Enter` 或空格时 `preventDefault()` 并调用 `openResultViewer(Number(card.dataset.resultIndex))`，其他按键忽略。 |  |
| <a id="u-aebd62db4a"></a>L1877–1880 | 回调 | ↳ `refs.collectionGrid.addEventListener('click') callback(event)` | `#collectionGrid`（图鉴网格）的点击委托：点中形态按钮 `.dex-form` 时以其 `data-card-key` 调 `openCodexFormViewer`（有持有实例则展示成色最好的一张，否则以「图鉴预览」方式打开）。 |  |
| <a id="u-4366843129"></a>L1881–1890 | 回调 | ↳ `refs.collectionShowcase.addEventListener('click') callback(event)` | `#collectionShowcase`（图鉴页展示位面板）的点击委托，按最近的 `[data-showcase-action]` 分发：`view`→`openShowcaseViewer()`，`pick`→`openShowcasePicker()`，`share`→`copyShowcaseLink()`，`reset`→`saveShowcase(null)`（POST `./api/showcase` 恢复自动展示），`draw`→`setView('draw')`。 |  |
| <a id="u-bfb25311a3"></a>L1892 | 回调 | ↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-756b21e002"></a>L1896–1898 | 回调 | ↳ `refs.drawConfirm.addEventListener('click') callback(event)` | `#drawConfirm` 的点击回调：仅当 `event.target` 就是遮罩层本身时调用 `closeDrawConfirm()`，点击弹层内部内容不会关闭。 |  |
| <a id="u-02e44e2ea3"></a>L1900 | 回调 | ↳ `refs.balanceButton.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-e822e39325"></a>L1903–1905 | 回调 | ↳ `systemDark.addEventListener('change') callback()` | 系统明暗变了：玩家没自己选过主题就跟着换，不写进存储。 |  |
| <a id="u-08cbf80706"></a>L1906–1908 | 回调 | ↳ `document.addEventListener('click') callback(event)` | `document` 级点击回调：点击位置不在 `#balanceWrap` 内时调用 `closeBalancePopover()`，实现余额气泡「点外部即关闭」。 |  |
| <a id="u-4cb4422fde"></a>L1910–1912 | 回调 | ↳ `refs.navLinks.forEach(fn) callback(link)` | 遍历导航栏的 `.tab-link`，点击时切换到对应视图。 |  |
| <a id="u-d5bb70e94f"></a>L1911 | 回调 | 　↳ `link.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-a2a6c1782f"></a>L1913–1921 | 回调 | ↳ `refs.viewMe.addEventListener('click') callback(event)` | 「我的」页点击委托：带 `data-view` 的行切换视图，带 `data-action` 的行分别打开编辑资料、签到与低保、自动售卖、概率表弹窗，`app` 一行交给 `updater.open()` 下载安装包或检查更新。 |  |
| <a id="u-e1fa1707ef"></a>L1923–1935 | 函数 | ↳ `endGuideDrag(cancelled, event)` | 首页轮播拖拽的收尾函数（`initEvents` 内的局部箭头函数）。没有进行中的 `guideDrag` 或传入事件的 `pointerId` 不匹配时忽略；否则清空 `guideDrag`、移除 `.guide-carousel` 的 `dragging` 类。未取消且拖拽已激活时：位移 `\|dx\|` 达到 `Math.max(42, 视口宽度 × 0.14)` 就向左拖翻下一张、向右拖翻上一张，并把 `guideAutoHoldUntil` 设为当前时间 +6500ms 以暂停自动轮播；最后 `showGuideSlide(target)` 翻页或回弹归位。 | → [`showGuideSlide`](#u-8f8111f582)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-15f0a141e4"></a>L1936–1948 | 回调 | ↳ `refs.guideViewport.addEventListener('pointerdown') callback(event)` | `.guide-carousel-viewport` 的 `pointerdown` 回调：仅在已登录（`S.state`）、`S.view === 'guide'` 且没有进行中拖拽时开始记录；忽略鼠标非左键以及落在 `button, a` 上的按下（保留按钮点击）。初始化模块级 `guideDrag = { id, startX, startY, dx: 0, width, active: false }`，其中 `width` 取视口的 `getBoundingClientRect().width`。 |  |
| <a id="u-74a30f5a9d"></a>L1949–1966 | 回调 | ↳ `window.addEventListener('pointermove') callback(event)` | `window` 的 `pointermove` 回调（以 `{ passive: false }` 注册）：只处理与 `guideDrag.id` 匹配的指针。拖拽未激活时，纵向位移大于横向且超过 10px 判定为页面滚动并 `endGuideDrag(true, event)` 取消；横向不足 6px 不处理，达到后置 `drag.active = true` 并给 `.guide-carousel` 加 `dragging` 类。激活后更新 `drag.dx`，把 `#guideTrack` 的 `transform` 设为 `translateX(calc(-当前页×100% + dx px))` 实现跟手，并在事件可取消时 `preventDefault()`。 |  |
| <a id="u-926c796bcd"></a>L1967–1972 | 回调 | ↳ `window.addEventListener('pointerup') callback(event)` | `window` 的 `pointerup` 回调：对匹配 `guideDrag.id` 的指针用抬起位置更新最终 `drag.dx`，再调用 `endGuideDrag(false, event)` 结算是否翻页。 |  |
| <a id="u-eb0df376d9"></a>L1973–1975 | 回调 | ↳ `window.addEventListener('pointercancel') callback(event)` | `window` 的 `pointercancel` 回调：指针与当前 `guideDrag` 匹配时调用 `endGuideDrag(true, event)` 取消拖拽并让轮播回到当前页。 |  |
| <a id="u-42ff101736"></a>L1976–1978 | 回调 | ↳ `window.addEventListener('blur') callback()` | `window` 的 `blur` 回调：窗口失焦时若有进行中的轮播拖拽，就 `endGuideDrag(true)` 取消，避免拖拽状态卡住。 |  |
| <a id="u-0065972372"></a>L1979–1986 | 回调 | ↳ `refs.guideTrack.addEventListener('click') callback(event)` | `#guideTrack` 的点击委托：点中带 `data-slide-index` 的轮播按钮后取 `GUIDE_SLIDES[index]`；`slide.action` 有值时 `setView(slide.action)` 跳到对应视图，否则 `openGuideInfo(slide.title, slide.detail \|\| slide.desc)` 弹出说明模态框。 |  |
| <a id="u-e2cbd13819"></a>L1987–1992 | 回调 | ↳ `refs.noticeList.addEventListener('click') callback(event)` | `#noticeList` 的点击委托：按 `data-notice-index` 取 `GUIDE_NOTICES` 中的公告，调用 `openGuideInfo` 弹出标题为「`kind` · `title`」、正文为 `notice.detail` 的详情。 |  |
| <a id="u-51d9963a46"></a>L1993–1999 | 回调 | ↳ `refs.eventList.addEventListener('click') callback(event)` | `#eventList` 的点击委托：按 `data-event-index` 取 `GUIDE_EVENTS` 中的活动，`action` 为 `welfare` 时调用 `openWelfare`，其余调用 `openGuideInfo` 展示 `period` 与 `detail`。 |  |
| <a id="u-6020d896e3"></a>L2003–2008 | 回调 | ↳ `window.setInterval(fn) callback()` | 每 5500ms 触发一次的首页轮播自动翻页回调：仅当已登录且 `S.view === 'guide'`、没有进行中的拖拽、当前时间已过 `guideAutoHoldUntil`、且 `#modal` 未打开时，调用 `showGuideSlide(S.guideSlide + 1)`（内部取模循环）。定时器从不清除。 |  |
| <a id="u-da2c4719fc"></a>L2011–2015 | 回调 | ↳ `refs.poolList.addEventListener('click') callback(event)` | `#poolList` 的点击委托：点中 `button[data-series]` 卡池页签时调用 `selectPool(Number(button.dataset.series))`（`0` 为混盒池，其余为每日精选的期号）。 |  |
| <a id="u-6e664b118e"></a>L2017 | 回调 | ↳ `refs.singleBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-4c3306d1de"></a>L2018 | 回调 | ↳ `refs.tenBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-63506a5316"></a>L2019 | 回调 | ↳ `refs.manyBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-6c9d23d267"></a>L2023–2027 | 回调 | ↳ `refs.drawCodexBtn.addEventListener('click') callback()` | `#drawCodexBtn`（抽卡页的图鉴入口）点击回调：把 `S.collectionIssue` 设为当前卡池期号 `String(S.selectedSeries)`，置 `S.collectionSelectBuilt = false` 让期号下拉重建并选中该期，然后 `setView('collection')`。 |  |
| <a id="u-aaf6844bd8"></a>L2029–2031 | 回调 | ↳ `refs.bindButton.addEventListener('click') callback()` | `#bindButton` 点击回调：用 `openBindModal()` 打开游客绑定邮箱账号的弹窗。 |  |
| <a id="u-4ba31c0eb1"></a>L2032–2034 | 回调 | ↳ `refs.deleteGuestButton.addEventListener('click') callback()` | `#deleteGuestButton` 点击回调：用 `openDeleteGuestModal()` 打开删除游客存档的确认弹窗。 |  |
| <a id="u-ca6468d2f5"></a>L2037–2040 | 回调 | ↳ `refs.collectionIssue.addEventListener('change') callback()` | `#collectionIssue` 下拉框的 `change` 回调：把选中值写入 `S.collectionIssue`（`'0'` 表示全部来源）并调用 `renderCollectionView()` 按期号重新渲染图鉴。 |  |
| <a id="u-f964c9c17f"></a>L2043–2045 | 回调 | ↳ `refs.modal.addEventListener('click') callback(event)` | `#modal` 的点击回调：仅当 `event.target` 是遮罩层本身时调用 `closeModal()`（隐藏并清空 `#modalBody`），点击弹窗内容不关闭。 |  |
| <a id="u-ba59342074"></a>L2046–2053 | 回调 | ↳ `document.addEventListener('keydown') callback(event)` | `document` 级 `keydown` 回调，只处理 `Escape`：先用 `closeTopLayer` 关掉最上面的一层；没有可关的且处于沉浸模式时，`preventDefault()` 后 `exitImmersive()`。 |  |
| <a id="u-45539b6d61"></a>L2057–2065 | 函数 | `closeTopLayer()` | 关掉最上面的一层并返回是否关了：依次检查抽卡确认框、通用弹窗、余额浮层、股市（下单抽屉、全屏图表、手机上的个股详情）、抽卡结果面板。Esc 和返回键共用。 | → [`closeDrawConfirm`](#u-c8a199d941) [`closeModal`](#u-008a2aa5af) [`closeBalancePopover`](#u-2a63620feb) [`closeDrawResults`](#u-2ecf20cf09)<br>← [`initEvents`](#u-e56a167b35) [`handleBack`](#u-69da3d6bad) |
| <a id="u-69da3d6bad"></a>L2068–2079 | 函数 | `handleBack()` | 返回的统一处理，安卓 APP 的返回键（挂在 `window.arkBack` 上）和浏览器后退（`catchBrowserBack`）都走这里：依次关闭 3D 检视器、点开盒动画的 `.rv-skip`（第一次跳过，第二次关闭）、关掉最上面的一层，再从二级页回到来源页、从其他页回到首页。返回 `false` 表示已在首页或未登录，由 APP 或浏览器自己处理。 | → [`closeCardViewer`](#u-7e95a98c23) [`closeTopLayer`](#u-45539b6d61) [`setView`](#u-4ffe42dcf6)<br>← [`catchBrowserBack`](#u-c197fc6939) |
| <a id="u-c197fc6939"></a>L2085–2098 | 函数 | `catchBrowserBack()` | 让手机浏览器的后退手势先走 `handleBack`：登录后第一次点击时往历史里压一条记录，后退时拦下来处理，处理了就再压一条，没处理就让下一次后退真正离开。APP 里由外壳处理返回，不启用。 | → [`handleBack`](#u-69da3d6bad) [`arm`](#u-a62b3134ec)<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-a62b3134ec"></a>L2087–2091 | 函数 | ↳ `arm()` | 往浏览器历史里压一条记录，已经压过就跳过。 | ← [`catchBrowserBack`](#u-c197fc6939) |
| <a id="u-6a5baa7dd3"></a>L2092–2095 | 回调 | ↳ `window.addEventListener('popstate') callback()` | 浏览器后退时触发：交给 `handleBack`，处理了就重新压一条记录。 |  |
| <a id="u-25963942b4"></a>L2097 | 回调 | ↳ `document.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-2ecf20cf09"></a>L2100–2103 | 函数 | `closeDrawResults()` | 关闭抽卡结果面板：置 `S.resultsOpen = false` 并给 `#drawResultsPanel` 加 `hidden` 类，不清空 `S.lastResults`。由 `#drawResultsClose` 点击和全局 Esc 调用。 | ← [`closeTopLayer`](#u-45539b6d61) |
| <a id="u-c4c0925ac0"></a>L2105–2179 | 函数 | `async boot()` | 页面启动入口（async）：把 `handleBack` 挂到 `window.arkBack`，在安卓 APP 里给 `<html>` 加 `in-app` 类；创建入场画面 `intro`，用 `applyTheme(readStoredTheme(), false)` 定主题（玩家选过的优先，否则跟随系统）后马上放载入画面；用 `createTabGlide` 建导航滑块 `moveTab`，`ensureDeviceId()` 生成/同步设备 ID（localStorage `ark-device-id` 与 cookie `ark_device_id`），再依次创建股市 `marketView`、抽卡页待机盒子 `drawStage`、仓库 `warehouse`、首页 `homeView` 和更新 `updater`，然后 `initEvents()`、浏览器里 `catchBrowserBack()`、`cleanupLegacyWorkers()`。随后 POST `./api/session` 探测会话，把进度推到 0.65：`probe.authenticated` 为真则 `loadSession(true)`，进度条走满后停在标题画面，点一下进入游戏；否则按 `probe.reason`（`guest_device`、`device_missing`、`expired`）选提示文案，等立绘和进度条都好了再 `showEntry(message, false)` 放标题画面（有提示就直接打开账号面板），并提前取回图鉴。请求抛错时打开账号面板，且状态码不是 401 时再 toast 错误信息（缺省「无法连接服务器。」）。最后调用 `updater.check()` 检查更新。 | → [`createIntro`](#u-4ad5baf737) [`applyTheme`](#u-7300210f8f) [`readStoredTheme`](#u-b9c1d96a03) [`createTabGlide`](#u-b23458d59f) [`ensureDeviceId`](#u-a282911d30) [`createMarketView`](#u-94ef03f7dd) …+13<br>← [`boot()`](#u-14841fa5fc) |
| <a id="u-74f1fb5efc"></a>L2121 | 函数 | ↳ `onAuthError(error)` | `createMarketView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-43f2d109a7) |
| <a id="u-9d6626ec51"></a>L2130 | 函数 | ↳ `onAuthError(error)` | `createHomeView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-43f2d109a7) |
| <a id="u-3a2f9d3044"></a>L2131–2133 | 函数 | ↳ `openMarket(symbol)` | `createHomeView` 的回调：切到股市视图，传了标的代码时等页面画好再选中它。 | → [`setView`](#u-4ffe42dcf6) |
| <a id="u-e8db994046"></a>L2132 | 函数 | 　↳ `after()` | 切到股市页之后选中传入的标的，没传就不动。 | ← [`swap`](#u-e6e4952c59) |
| <a id="u-6d1bb13dd0"></a>L2134 | 函数 | ↳ `openView(view)` | `createHomeView` 的回调：按名字切换视图。 | → [`setView`](#u-4ffe42dcf6) |
| <a id="u-5d8a057242"></a>L2145 | 函数 | ↳ `canPrompt()` | 给 `createUpdater` 的判断：还在入场画面，请求进行中，或有弹窗、抽卡确认框、开卡动画、3D 检视器打开时，不弹更新提示。 | → [`isCardViewerOpen`](#u-fc1b85827e) |
| <a id="u-9ea28bcc09"></a>L2150–2154 | 回调 | ↳ `window.addEventListener('pageshow') callback(event)` | 浏览器从缓存里恢复主站页面时（多半是从农庄退回来），重新套用明暗主题并刷新余额和状态。 |  |
| <a id="u-47bceae336"></a>L2169 | 回调 | ↳ `loadCatalog().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-14841fa5fc"></a>L2181 | 语句 | `boot()` | 模块顶层语句：脚本加载后立即调用 `boot()` 启动整个前端，未 `await` 也没有 `.catch`。`boot` 内只有会话探测 `api('session')` / `loadSession()` 包在 try/catch 里；`readStoredTheme()`、`ensureDeviceId()`、`initEvents()`、`cleanupLegacyWorkers()` 在 try 之外，其中 `initEvents()` 若同步抛错（例如某个 `refs` 元素缺失）会成为未处理的 Promise 拒绝，页面停在启动画面。 | → [`boot`](#u-c4c0925ac0) |

### `public/_v024/minigames/pass/avatar.js` <a id="f-b0f5c85047"></a>

> 头像组件：有上传就用图片，否则显示一个字，没有名字时显示徽记。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`market.js`、`showcase.js` 使用。

- 类型 js · 25 行 · 931 字节 · blob `6c22e27f86` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)

**导出**：[`avatarElement`](#u-03d8ab0c66)、[`avatarHtml`](#u-a09ab1c6cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-00c901fb9d"></a>L2 | const | `TOKEN` | 头像编号的合法格式，不符合就不拼图片地址。 |  |
| <a id="u-1f9703d756"></a>L4–7 | 函数 | `glyphOf(label)` | 没有头像图片时显示的字：显示名去掉 `PASS-` 后的第一个字符，空的返回空串。 | ← [`avatarElement`](#u-03d8ab0c66) |
| <a id="u-03d8ab0c66"></a>L9–23 | 函数 | `avatarElement({ label, avatar } = {}, glyph = glyphOf(label))` | 创建头像元素 `.avatar`：底下是一个字，没有字时加 `avatar-emblem` 类显示徽记；有合法编号时上面盖 `./api/avatar/<编号>` 的图片，图片加载失败会自己移除，露出下面的。`glyph` 可以指定显示的字。 | → [`glyphOf`](#u-1f9703d756)<br>← [`renderHeader`](#u-63663bac31) [`avatarHtml`](#u-a09ab1c6cc) [`showFace`](#u-cc8ebc5e38) |
| <a id="u-a09ab1c6cc"></a>L25 | 函数 | `avatarHtml(owner, glyph)` | `avatarElement` 的 HTML 字符串版，供拼接模板的地方使用；文字已由 DOM 转义。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`list`](#u-a07f05bc5e) [`load`](#u-3649b6879f) |

### `public/_v024/minigames/pass/box-art.js` <a id="f-d0ed9ca401"></a>

> 包装盒的印刷面，全部用 canvas 现画。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒墙图和 `raysUrl`，以及给 `card-face.js`、`card-words.js`、`card-layers.js`、`card-badge.js`、`pass-art.js`、`pass-back.js` 用的画布 `surface`、写字 `type`、斜纹 `hatch`、塔徽 `tower`、油墨色和两种字体名；另被 `unbox.js`、`reveal.js`、`draw-stage.js`、`app.js` 导入。卡背、挂带和布标在 `pass-back.js`。

- 类型 js · 602 行 · 25,228 字节 · blob `8bd2af3210` · 解析：acorn (module) · 索引单元 70
- 被引用：[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a30e9d90fc"></a>L4 | `./sheet.js?v=20261229-84` | `sheet` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

**导出**：[`INK`](#u-411c34d216)、[`PAPER`](#u-d91b962c3a)、[`PRINT`](#u-fe414c63d0)、[`NARROW`](#u-ceef55cc92)、[`PACK`](#u-3edd63d8ad)、[`CASE`](#u-48b8840477)、[`TEAR`](#u-c42898ab58)、[`coatOf`](#u-6f701bb39d)、[`surface`](#u-8cea797c85)、[`type`](#u-32a41c65be)、[`hatch`](#u-d7f7c1b556)、[`tower`](#u-8a32d1c8dc)、[`packFront`](#u-a4dbc330f2)、[`packRear`](#u-4fb1584c83)、[`packSide`](#u-59e45986e0)、[`toothAt`](#u-b5db2b899e)、[`packTop`](#u-efa4523b55)、[`innerFlap`](#u-b549b637ef)、[`caseTop`](#u-2c0c239c82)、[`caseFront`](#u-27bb68cf59)、[`caseSide`](#u-30c1cd9538)、[`caseInside`](#u-74f1bc5517)、[`foilFlat`](#u-6d9d73dd0d)、[`wallPackUrls`](#u-6f0c462782)、[`packUrl`](#u-207d354a20)、[`raysUrl`](#u-530610ca49)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-411c34d216"></a>L6 | const | `INK` | 导出：印刷油墨的深黑色 `#17181b`。`surface` 把它设为新画布的默认填充和描边色，也是 `type`、`hatch` 的默认颜色；`pass-back.js` 的卡背和布标也用它。 |  |
| <a id="u-d91b962c3a"></a>L7 | const | `PAPER` | 导出：米白色 `#f3f3ef`，用作 `plate` 标签底、背面条码区底、塔徽里的留白和黑底上的反白文字；`pass-back.js` 挂带上的字和斜纹也用它。 |  |
| <a id="u-fe414c63d0"></a>L8 | const | `PRINT` | 盒面主印刷字体栈：自带的 `Pass Print` 优先，中文落到 `Pass Print SC`，再退到系统字体。`type` 的默认字体，`headline` 画期号也用它。 |  |
| <a id="u-ceef55cc92"></a>L9 | const | `NARROW` | 窄体字体栈，以自带的 `Pass Narrow` 开头，用于 `RHODES ISLAND`、`CHOEARTH`、`ARKNIGHTS AUTHORIZATION` 等窄长英文字样。 |  |
| <a id="u-9075bb3dde"></a>L10 | const | `HAN` | 中文字体栈，以自带的 `Pass Print SC` 开头，用于标签上的「通行认证」「挂饰」和整盒正面的「亚克力挂饰」。 |  |
| <a id="u-3edd63d8ad"></a>L13 | const | `PACK` 键：`width` `height` `depth` | 单盒贴图的像素尺寸：宽 768、高 1396、厚 216，比例照实物。单盒各面都按它建画布，`unbox.js` 用 `depth` 换算齿的伸入量，`packUrl`、`wallPackUrls` 用它算缩略图高度。 |  |
| <a id="u-48b8840477"></a>L15 | const | `CASE` 键：`width` `height` `depth` | 整盒（十连、百连用）贴图的像素尺寸：宽 1080、高 800、厚 790。`caseTop`、`caseFront`、`caseSide`、`caseInside` 按它建画布，`unbox.js` 用 `depth` 换算齿的伸入量。 |  |
| <a id="u-c42898ab58"></a>L17 | const | `TEAR` 键：`pack` `case` | 易撕条在盒顶的起止位置，从后往前占进深的比例，`pack` 是单盒、`case` 是整盒。`packTop`、`caseTop` 按它画刀线，`unbox.js` 的 `SHAPES` 按它切分盒顶网格。 |  |
| <a id="u-1ecbeb37aa"></a>L20–23 | const | `KNOWN` 键：`8` `28` `44` `47` `48` `49` `50` `52` | 照实物量出的盒色表：期号对应 `[盒身镭射纸色, 横条色]`，目前收 8、28、44、47–50、52 期。`coatOf` 优先查它，查不到再按期色推算。 |  |
| <a id="u-3dfdcd7322"></a>L24 | const | `STRIPES` | 五种备选横条色。`coatOf` 里的 `pick` 从中挑与盒色色相拉得开的一种，只用于混盒池和 `KNOWN` 里没有的期数。 |  |
| <a id="u-1a20bae215"></a>L26 | const | `MIX` | 混盒池轮换用的八种盒身颜色，`coatOf` 按盒号循环取；`wallPackUrls` 也借它的长度决定生成八张盒面。 |  |
| <a id="u-d23dc9e709"></a>L28 | 函数 | `channels(hex)` | 把 `#rrggbb` 拆成 `[r, g, b]` 三个 0–255 的整数，供 `hueOf` 使用；不支持三位简写。 | ← [`hueOf`](#u-2a89767e62) |
| <a id="u-a1ed79db96"></a>L28 | 回调 | ↳ `[1, 3, 5].map(fn) callback(at)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2a89767e62"></a>L30–37 | 函数 | `hueOf(hex)` | 求 `#rrggbb` 颜色的色相（0–360 度）；三通道最大差小于 12 时当作灰色，返回 -1。`coatOf` 用它推算盒色、挑横条色。 | → [`channels`](#u-d23dc9e709)<br>← [`coatOf`](#u-6f701bb39d) [`pick`](#u-eca7ce0bf7) |
| <a id="u-c6cb31f89c"></a>L39–46 | 函数 | `fromHsl(hue, saturation, light)` | 把 HSL 转成 `#rrggbb`：`hue` 是角度，`saturation` 和 `light` 是 0–1。`coatOf` 用它按期色的色相生成饱和度、亮度固定的盒色。 | → [`part`](#u-b633a06509)<br>← [`coatOf`](#u-6f701bb39d) |
| <a id="u-b633a06509"></a>L40–44 | 函数 | ↳ `part(n)` | `fromHsl` 的内部函数：按 HSL 公式算一个通道，返回两位十六进制；`n` 取 0、8、4 分别对应红、绿、蓝。 | ← [`fromHsl`](#u-c6cb31f89c) |
| <a id="u-6f701bb39d"></a>L49–64 | 函数 | `coatOf(pool, slot = 1)` | 决定一盒的镭射纸色和横条色，返回 `{ base, stripe }`。混盒池（`pool.number` 为 0）按 `slot`（从 1 起）在 `MIX` 八色里轮换；`KNOWN` 有的期数直接用实物色；其余按 `pool.tint` 的色相推算，黄色和灰白期色另有固定盒色。本文件各盒面函数和 `unbox.js` 用它上色，`app.js`、`draw-stage.js` 取 `base` 写进 CSS 变量 `--coat`。 | → [`pick`](#u-eca7ce0bf7) [`hueOf`](#u-2a89767e62) [`fromHsl`](#u-c6cb31f89c)<br>← [`renderPoolBar`](#u-70d8b09395) [`packFront`](#u-a4dbc330f2) [`packRear`](#u-4fb1584c83) [`packSide`](#u-59e45986e0) [`packTop`](#u-efa4523b55) [`caseTop`](#u-2c0c239c82) …+7 |
| <a id="u-eca7ce0bf7"></a>L50–57 | 函数 | ↳ `pick(base, seed)` | `coatOf` 的内部函数：给定盒色 `base`，从 `STRIPES` 里筛出色相拉得开的颜色，按 `seed` 取模选一种，返回 `{ base, stripe }`。 | → [`hueOf`](#u-2a89767e62)<br>← [`coatOf`](#u-6f701bb39d) |
| <a id="u-f33229839d"></a>L52–55 | 回调 | 　↳ `STRIPES.filter(fn) callback(color)` | `pick` 的筛选条件：横条色与盒色在色环上相差超过 60 度才保留；盒色是灰色（色相 -1）时全部保留。 |  |
| <a id="u-97df810bfa"></a>L66 | 注释 | `---------- 画笔 ----------` |  |  |
| <a id="u-8cea797c85"></a>L68–77 | 函数 | `surface(width, height, color)` | 用 `sheet.js` 的 `sheet` 新建指定尺寸的画布并返回 2D 上下文；给了 `color` 就先铺满底色，否则保持透明（透明处代表没有油墨的镭射纸）。填充和描边默认设为 `INK`。本文件所有贴图都从它开始。 | → [`sheet`](#u-0a53596d85)<br>← [`packFront`](#u-a4dbc330f2) [`packRear`](#u-4fb1584c83) [`packSide`](#u-59e45986e0) [`packTop`](#u-efa4523b55) [`innerFlap`](#u-b549b637ef) [`caseTop`](#u-2c0c239c82) …+24 |
| <a id="u-32a41c65be"></a>L80–96 | 函数 | `type(ctx, value, x, y, size, { font = PRINT, weight = 800, color = INK, align = 'left', width, slant = 0…)` | 写一行字的通用画笔，`x` 按 `align` 对齐，`y` 是基线，`size` 是字号。可选参数有字体、字重、颜色、字距 `spacing`、倾斜 `slant`、描边加粗线宽 `heavy`；给了 `width` 就把文字横向缩放到这个宽度。画完恢复上下文状态。 | ← [`choearth`](#u-add98c81e2) [`tower`](#u-8a32d1c8dc) [`lockup`](#u-f23fb6b0d3) [`plate`](#u-f7f6d264ca) [`barcode`](#u-ec10d52b2b) [`packFront`](#u-a4dbc330f2) …+9 |
| <a id="u-79024b0ea6"></a>L99–109 | 函数 | `headline(ctx, value, x, y, width, height)` | 画大号期号：量出文字的实际左右边界和数字 0 的高度，再缩放到正好填满 `x, y, width, height` 给定的框。用于单盒正面、背面、盒顶和整盒正面。 | ← [`packFront`](#u-a4dbc330f2) [`packRear`](#u-4fb1584c83) [`packTop`](#u-efa4523b55) [`caseFront`](#u-27bb68cf59) |
| <a id="u-f8ef298f8f"></a>L111–115 | 函数 | `polygon(ctx, points)` | 往当前路径里加一个闭合多边形，`points` 是 `[x1, y1, x2, y2, …]` 平铺坐标；不负责 `beginPath` 和填充，由调用方处理。 | ← [`ticks`](#u-2fd97c4bac) [`hatch`](#u-d7f7c1b556) [`wordmark`](#u-47ab695362) [`tower`](#u-8a32d1c8dc) |
| <a id="u-2fd97c4bac"></a>L118–132 | 函数 | `ticks(ctx, x, y, size)` | 在边长 `size` 的方框里画四道沿对角方向、朝向中心的短斜杠，两头削尖。用于单盒正面、侧面和整盒盒盖。 | → [`polygon`](#u-f8ef298f8f)<br>← [`packFront`](#u-a4dbc330f2) [`packSide`](#u-59e45986e0) [`caseTop`](#u-2c0c239c82) |
| <a id="u-d7f7c1b556"></a>L135–145 | 函数 | `hatch(ctx, x, y, width, height, pitch, color = INK)` | 导出：在给定矩形里画一排 45° 斜杠并裁掉框外部分；`pitch` 是斜杠间距，每道宽为间距的 0.56，`color` 默认 `INK`。用于盒背、整盒各面，以及 `pass-back.js` 的挂带和卡背。 | → [`polygon`](#u-f8ef298f8f)<br>← [`packRear`](#u-4fb1584c83) [`caseTop`](#u-2c0c239c82) [`caseFront`](#u-27bb68cf59) [`caseSide`](#u-30c1cd9538) [`strapArt`](#u-88cd74c0c2) [`rearGround`](#u-09d5b50051) |
| <a id="u-bfb6168c80"></a>L148–156 | const | `WORDMARK` | 「明日方舟」标准字的粗笔画，每项是一个多边形的平铺坐标，坐标系宽 890、高 415；由 `wordmark` 填充。 |  |
| <a id="u-d347c68cfb"></a>L157–160 | const | `HAIRLINES` | 「明日方舟」标准字的细笔画，每项是一条线段 `[x1, y1, x2, y2]`，与 `WORDMARK` 同一坐标系；由 `wordmark` 描线。 |  |
| <a id="u-47ab695362"></a>L163–186 | 函数 | `wordmark(ctx, x, y, width)` | 画「明日方舟」标准字：填充 `WORDMARK` 粗笔、描 `HAIRLINES` 细笔，再加左右两道斜线和底部横条。`x, y` 是左上角，`width` 是整体宽度，高度按比例缩放。用于单盒正面、整盒盒盖和正面。 | → [`polygon`](#u-f8ef298f8f)<br>← [`packFront`](#u-a4dbc330f2) [`caseTop`](#u-2c0c239c82) [`caseFront`](#u-27bb68cf59) |
| <a id="u-c07f706857"></a>L168 | 回调 | ↳ `WORDMARK.forEach(fn) callback(points)` | （内联小回调） |  |
| <a id="u-add98c81e2"></a>L189–225 | 函数 | `choearth(ctx, x, y, width)` | 画朝陇山标志：左边是线描的兔耳小人，右边是圆角黑牌，`CHOEARTH` 用 `destination-out` 镂空，露出底下的镭射纸。`x, y` 定位，`width` 是整体宽度。用于单盒正面、整盒盒盖和正面；镂空会擦掉该处已有的像素。 | → [`type`](#u-32a41c65be)<br>← [`packFront`](#u-a4dbc330f2) [`caseTop`](#u-2c0c239c82) [`caseFront`](#u-27bb68cf59) |
| <a id="u-8a32d1c8dc"></a>L228–258 | 函数 | `tower(ctx, x, y, width)` | 导出：画罗德岛塔徽：塔身多边形、`PAPER` 色留白、两侧斜线和圆点，底部用衬线字写 `RHODES ISLAND`。`x, y` 是左上角，`width` 是整体宽度。用于盒背，以及 `pass-back.js` 的布标和卡背。 | → [`polygon`](#u-f8ef298f8f) [`type`](#u-32a41c65be)<br>← [`packRear`](#u-4fb1584c83) [`labelArt`](#u-f79267ff22) [`rearInk`](#u-77b3ce482c) |
| <a id="u-f23fb6b0d3"></a>L261–270 | 函数 | `lockup(ctx, x, y, height)` | 画两行小字组合：左边加粗的 `RHODES` / `ISLAND`，中间竖线，右边 `ARKNIGHTS` / `AUTHORIZATION`。`height` 决定整体大小。用于单盒正面、单盒盒顶和整盒盒盖。 | → [`type`](#u-32a41c65be)<br>← [`packFront`](#u-a4dbc330f2) [`packTop`](#u-efa4523b55) [`caseTop`](#u-2c0c239c82) |
| <a id="u-667a4c8904"></a>L272 | 函数 | `two(number)` | 数字补零到两位。 | ← [`codeOf`](#u-65da16f81d) [`titleOf`](#u-46908c6e2b) [`packSide`](#u-59e45986e0) |
| <a id="u-65da16f81d"></a>L273 | 函数 | `codeOf(pool)` | 返回期号的两位数字文本，混盒池返回 `MIX`；用于 `plate` 标签和 `barcode` 下方的编号。 | → [`two`](#u-667a4c8904)<br>← [`plate`](#u-f7f6d264ca) [`barcode`](#u-ec10d52b2b) |
| <a id="u-46908c6e2b"></a>L274 | 函数 | `titleOf(pool)` | 返回带井号的期号，如 `#08`，混盒池返回 `MIX`；作为 `headline` 大号期号的内容。 | → [`two`](#u-667a4c8904)<br>← [`packFront`](#u-a4dbc330f2) [`packRear`](#u-4fb1584c83) [`packTop`](#u-efa4523b55) [`caseFront`](#u-27bb68cf59) |
| <a id="u-f7f6d264ca"></a>L277–296 | 函数 | `plate(ctx, pool, x, y, width)` | 画白底黑框的标签：左格是期号，右格上行「通行认证 / 挂饰」、下行 `ARKNIGHTS`。按 475×131 的坐标绘制，再缩放到 `width`；混盒的 `MIX` 会用更小的字号。用于单盒正面和整盒盒盖。 | → [`codeOf`](#u-65da16f81d) [`type`](#u-32a41c65be)<br>← [`packFront`](#u-a4dbc330f2) [`caseTop`](#u-2c0c239c82) |
| <a id="u-ec10d52b2b"></a>L299–308 | 函数 | `barcode(ctx, pool, x, y, width, height)` | 画装饰用条码：以期号为随机种子生成粗细、间隔不一的竖条，同一期每次结果相同，下方写 `YYZ-PASS-期号`。不是真实商品码，只用在 `packRear`。 | → [`next`](#u-0224bdd3d7) [`type`](#u-32a41c65be) [`codeOf`](#u-65da16f81d)<br>← [`packRear`](#u-4fb1584c83) |
| <a id="u-0224bdd3d7"></a>L301 | 函数 | ↳ `next()` | `barcode` 的伪随机数：线性同余，每次更新 `seed` 并返回 0–1 的小数，保证同一期的条纹固定。 | ← [`barcode`](#u-ec10d52b2b) |
| <a id="u-328c9f1135"></a>L310 | 注释 | `---------- 单盒 ----------` |  |  |
| <a id="u-a4dbc330f2"></a>L313–329 | 函数 | `packFront(pool, slot)` | 画单盒正面并返回画布：短斜杠、大号期号、标准字、朝陇山标志、两行小字、横条、标签和版权字样。没有底色，透明处由 `unbox.js` 的着色器或 `foilFlat` 补镭射纸。`slot` 是盒号，只影响混盒池的横条色。 | → [`coatOf`](#u-6f701bb39d) [`surface`](#u-8cea797c85) [`ticks`](#u-2fd97c4bac) [`headline`](#u-79024b0ea6) [`titleOf`](#u-46908c6e2b) [`wordmark`](#u-47ab695362) …+4<br>← [`wallPackUrls`](#u-6f0c462782) [`packUrl`](#u-207d354a20) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-4fb1584c83"></a>L332–367 | 函数 | `packRear(pool, slot)` | 画单盒背面并返回画布：左上圆形镭射贴、期号、款数说明、横条、斜纹、系列名、四行道具说明、条码和塔徽。文案是本游戏自己的信息，注明同人作品、非实体商品；单期与混盒池文字不同。由 `unbox.js` 的 `makeBox` 贴图。 | → [`coatOf`](#u-6f701bb39d) [`surface`](#u-8cea797c85) [`headline`](#u-79024b0ea6) [`titleOf`](#u-46908c6e2b) [`type`](#u-32a41c65be) [`hatch`](#u-d7f7c1b556) …+2<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-d6b26ee9b5"></a>L337 | 回调 | ↳ `['#e9edf1', '#c3ccd8', '#f4f1e2', '#b9c9d6', '#e5dbe8'].for…(color, index)` | （内联小回调） |  |
| <a id="u-f0404cbef8"></a>L355–359 | 回调 | ↳ `[['类别', '网页抽卡游戏道具，非实体商品'], ['价格', '每盒缘元 10 起，缘元仅限游戏内使用'], […([label, value], index)` | `packRear` 里逐行写出类别、价格、原型、说明四行信息，左列粗体标签、右列正文，行距 41 像素。 |  |
| <a id="u-59e45986e0"></a>L370–383 | 函数 | `packSide(pool, slot)` | 画单盒侧面并返回画布：上下两组短斜杠、`RHODES ISLAND`、本期干员名单，以及与正面等高的横条。混盒池没有干员名单，改写 `ALL SERIES` 和期数范围；超过 7 个字符的名字压到固定宽度。左右两侧共用。 | → [`coatOf`](#u-6f701bb39d) [`surface`](#u-8cea797c85) [`ticks`](#u-2fd97c4bac) [`type`](#u-32a41c65be) [`two`](#u-667a4c8904)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-dc40b42bda"></a>L376 | 回调 | ↳ `pool.operators.map(fn) callback(operator)` | （内联小回调） |  |
| <a id="u-3aadbb4ac5"></a>L377 | 回调 | ↳ `names.forEach(fn) callback(name, index)` | （内联小回调） |  |
| <a id="u-b5db2b899e"></a>L386–389 | 函数 | `toothAt(x, teeth)` | 计算易撕条一侧的齿形：`x` 是 0–1 的横向位置，`teeth` 是齿数，返回 0–1 的伸入量。每个齿前 72% 平直，之后斜着升到 1。`unbox.js` 用它切出盒顶和易撕条网格的边缘。 | ← [`backLine`](#u-b31eae825d) [`frontLine`](#u-e95af107c9) |
| <a id="u-146531bb3d"></a>L392–407 | 函数 | `scoreLine(ctx, width, y, reach, teeth)` | 画一条齿刀线：先画半透明暗缝，再叠一道偏白亮边，每个齿是一段平线加一段斜线，齿间留出断口。`y` 是平直段位置，`reach` 是斜进的距离，正负决定方向；画完把描边色还原为 `INK`。`packTop` 和 `caseTop` 用。 | ← [`packTop`](#u-efa4523b55) [`caseTop`](#u-2c0c239c82) |
| <a id="u-efa4523b55"></a>L410–429 | 函数 | `packTop(pool, slot)` | 画单盒盒顶并返回画布，上边是后侧、下边是前侧：后片印倒置的两行小字，前片印款数、期号和细横条，中间按 `TEAR.pack` 画两道 11 齿的刀线。`unbox.js` 把它贴到盒顶三片上，`caseInside` 用它铺小盒。 | → [`coatOf`](#u-6f701bb39d) [`surface`](#u-8cea797c85) [`lockup`](#u-f23fb6b0d3) [`type`](#u-32a41c65be) [`headline`](#u-79024b0ea6) [`titleOf`](#u-46908c6e2b) …+1<br>← [`caseInside`](#u-74f1bc5517) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-470c40b3da"></a>L420 | 回调 | ↳ `TEAR.pack.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-b549b637ef"></a>L432–444 | 函数 | `innerFlap()` | 画撕开后露出的内层糊口并返回画布：没有印刷，只有六道略斜的白色虚线刀点。由 `unbox.js` 的 `makeBox` 贴在前盖片下的内层上，单盒和整盒都用。 | → [`surface`](#u-8cea797c85)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-900221b671"></a>L446 | 注释 | `---------- 整盒 ----------` |  |  |
| <a id="u-2c0c239c82"></a>L449–468 | 函数 | `caseTop(pool, slot)` | 画整盒盒盖并返回画布：斜纹、四道短斜杠、按 `TEAR.case` 画的两道 13 齿刀线、两行小字、横条、标准字、朝陇山标志和标签。由 `unbox.js` 的 `makeBox` 使用。 | → [`coatOf`](#u-6f701bb39d) [`surface`](#u-8cea797c85) [`hatch`](#u-d7f7c1b556) [`ticks`](#u-2fd97c4bac) [`scoreLine`](#u-146531bb3d) [`lockup`](#u-f23fb6b0d3) …+3<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-e9cb58b15d"></a>L455 | 回调 | ↳ `TEAR.case.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-27bb68cf59"></a>L471–490 | 函数 | `caseFront(pool, slot)` | 画整盒正面并返回画布：斜纹、标准字、朝陇山标志、系列名黑牌、「亚克力挂饰」黑牌、大号期号、横条和版权字样。`unbox.js` 的 `makeBox` 把它同时用在整盒正面和背面。 | → [`coatOf`](#u-6f701bb39d) [`surface`](#u-8cea797c85) [`hatch`](#u-d7f7c1b556) [`wordmark`](#u-47ab695362) [`choearth`](#u-add98c81e2) [`type`](#u-32a41c65be) …+2<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-30c1cd9538"></a>L493–497 | 函数 | `caseSide(pool, slot)` | 画整盒侧面并返回画布：四周留白，中间是一整块横条色的粗斜纹。左右两侧共用。 | → [`surface`](#u-8cea797c85) [`hatch`](#u-d7f7c1b556) [`coatOf`](#u-6f701bb39d)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-74f1bc5517"></a>L500–513 | 函数 | `caseInside(pool, slot)` | 画掀开盒盖后看到的盒内：深灰底上铺两列、每列七个小盒盒顶，用 `foilFlat` 垫好镭射纸底，反光位置各不相同；混盒池每个小盒按序换盒色。返回不透明画布，由 `unbox.js` 贴在整盒内部。 | → [`surface`](#u-8cea797c85) [`foilFlat`](#u-6d9d73dd0d) [`packTop`](#u-efa4523b55) [`coatOf`](#u-6f701bb39d)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-3eff68025b"></a>L515 | 注释 | `---------- 平面镭射（不经过 WebGL 的地方用） ----------` |  |  |
| <a id="u-dd3c00fa90"></a>L517 | const | `RAINBOW` | 镭射反光用的七种彩虹色，`foilFlat` 按顺序排成横向渐变。 |  |
| <a id="u-6d9d73dd0d"></a>L520–553 | 函数 | `foilFlat(art, base, glow = 0.7)` | 给印刷画布垫上平面镭射纸底，返回同尺寸的不透明画布：先铺盒色 `base` 和明暗渐变，再用 `hard-light` 叠一片四周淡出的七色反光，最后画上 `art`。`glow`（0–1）是反光中心的横向位置。用于不经过 WebGL 的盒墙、平面盒面和 `caseInside`。 | → [`surface`](#u-8cea797c85)<br>← [`caseInside`](#u-74f1bc5517) [`wallPackUrls`](#u-6f0c462782) [`packUrl`](#u-207d354a20) |
| <a id="u-22040fe91a"></a>L532 | 回调 | ↳ `RAINBOW.forEach(fn) callback(color, index)` | （内联小回调） |  |
| <a id="u-f01282fad4"></a>L555–561 | 函数 | `urlOf(canvas, width, height)` | 把画布缩放到指定尺寸，用质量 0.9 的 jpeg 编码，返回 CSS `url("data:…")` 字符串；选 jpeg 是因为编码比 webp 快。供 `wallPackUrls` 和 `packUrl` 使用。 | → [`surface`](#u-8cea797c85)<br>← [`wallPackUrls`](#u-6f0c462782) [`packUrl`](#u-207d354a20) |
| <a id="u-6f0c462782"></a>L564–569 | 函数 | `wallPackUrls(pool, width)` | 生成盒墙用的小盒面：按八个盒号各画一张单盒正面，反光位置各不相同，缩到 `width` 宽，返回 8 个 CSS `url()` 的数组。`reveal.js` 的 `playWall` 把它们写进 `--pack0` 到 `--pack7`。 | → [`urlOf`](#u-f01282fad4) [`foilFlat`](#u-6d9d73dd0d) [`packFront`](#u-a4dbc330f2) [`coatOf`](#u-6f701bb39d)<br>← [`playWall`](#u-7f6429f527) |
| <a id="u-55ea3c8ad6"></a>L565–568 | 回调 | ↳ `MIX.map(fn) callback(_, index)` | `wallPackUrls` 里生成一张盒面：盒号为序号加 1，画正面、垫镭射底，再缩小转成 `url()`；只借用 `MIX` 的序号，不用颜色值。 |  |
| <a id="u-207d354a20"></a>L572 | 函数 | `packUrl(pool, width)` | 生成一张 1 号盒的平面盒面，缩到 `width` 宽，返回 CSS `url()`。`draw-stage.js` 把它写进 `--pack`，在抽卡页 3D 盒子就绪前垫着，3D 不可用时就一直显示它。 | → [`urlOf`](#u-f01282fad4) [`foilFlat`](#u-6d9d73dd0d) [`packFront`](#u-a4dbc330f2) [`coatOf`](#u-6f701bb39d)<br>← [`show`](#u-465d7e105a) |
| <a id="u-d352f1b649"></a>L574 | 注释 | `---------- 光芒 ----------` |  |  |
| <a id="u-2fb0622ee1"></a>L577 | let | `rays` | 金色光芒图的 `url(...)` 缓存，只画一次。 |  |
| <a id="u-530610ca49"></a>L578–602 | 函数 | `raysUrl()` | 画一张 22 道放射光的静态图并返回可用于 CSS 的 `url(...)`；旋转静态图比实时渐变加遮罩省。结果有缓存。 | → [`surface`](#u-8cea797c85)<br>← [`createShell`](#u-4f9caf8023) |

### `public/_v024/minigames/pass/card-badge.js` <a id="f-474d50e5f4"></a>

> 卡面右上角的品质标：`badgeArt` 按官方星级画几颗星、圆角框和底板，大小和位置照印在卡面上的来、颜色更亮，单独一层，由 `pass-letters.js` 的着色器做成立体的；另外记下旧品质标要抹掉的地方（`PRINTED`）和新的一块在哪里（`PATCH`）。

- 类型 js · 83 行 · 3,965 字节 · blob `e26c434a67` · 解析：acorn (module) · 索引单元 15
- 被引用：[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)
- 引用：[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-45237b12ff"></a>L2 | `./box-art.js?v=20261229-84` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |

**导出**：[`PRINTED`](#u-85637498b9)、[`PATCH`](#u-ee8b7a355a)、[`badgeArt`](#u-2aeda41c40)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-85637498b9"></a>L8 | const | `PRINTED` | 成品卡面上印的品质标占的地方 `[左, 上, 宽, 高]`（卡面 700×1400），`card-layers.js` 拆层时把它抹掉。比框四周多留几个像素，因为 `mend` 按两侧的颜色补，取到框线的话框里会蒙上一层灰。 |  |
| <a id="u-173ef5dff7"></a>L10 | const | `FRAME` | 品质标的圆角框在卡面上的位置 `[左, 上, 宽, 高]`，和 `make-stars.py` 印的框一样大；`badgeArt` 用它画框和底板。 |  |
| <a id="u-d319af926c"></a>L11 | const | `[MIDDLE, LEVEL]` | 一排星星的中心在卡面上的横、纵坐标，和 `make-stars.py` 印的位置一致，由 `badgeArt` 使用。 |  |
| <a id="u-ee8b7a355a"></a>L13 | const | `PATCH` | 导出：品质标连同四周留给侧壁和影子的整块地方 `[左, 上, 宽, 高]`。`badgeArt` 的画布是上下叠起来的两块这么大，`pass-letters.js` 按它算着色器里的位置，平面版的 `stampBadge` 按它贴。 |  |
| <a id="u-3e1054349b"></a>L15 | const | `ZOOM` | 品质标的画布比卡面清楚几倍（8 倍），凑到最近时星星的角还是尖的。 |  |
| <a id="u-c86efbe5a0"></a>L18 | const | `TONES` | 1–6 星在卡面上的颜色，按星数减一去取，和界面上的 `STAR_COLOR` 同一个色系但更亮更艳，因为卡上的星星只有几个像素大。`badgeArt` 用它画普通卡的星星和框。 |  |
| <a id="u-e830e82a17"></a>L20 | const | `CRIMSON` | 红色大隐藏的星星和框的颜色，比 `make-stars.py` 印的 `RED` 更正更亮，由 `badgeArt` 使用；亮的半边另用 `EMBER`。 |  |
| <a id="u-b30ea09947"></a>L21 | const | `EMBER` | 红色大隐藏的星星亮的那半边的颜色，是暖橙色，免得掺白以后发粉。由 `badgeArt` 传给 `star`。 |  |
| <a id="u-73ef242c43"></a>L23 | const | `PRISM` | 棱彩版的星星一颗一个颜色，和 `make-stars.py` 的 `PRISM` 同一套色相，更艳；外框是其中蓝到紫的渐变。由 `badgeArt` 使用。 |  |
| <a id="u-0f158ea88a"></a>L25 | 函数 | `lighten(color, much)` | 把一个 `#rrggbb` 颜色朝白色掺 `much`（0–1），返回 `rgb(…)`；`badgeArt` 用它算星星亮的那半边。 | ← [`badgeArt`](#u-2aeda41c40) |
| <a id="u-4411a68225"></a>L25 | 回调 | ↳ `[1, 3, 5].map(fn) callback(at)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8be697ccd8"></a>L28–49 | 函数 | `star(ctx, x, y, size, color, bright)` | 画一颗五角星：内角收得很小，角又细又尖；整颗先填纯色 `color`，再把每个角朝左上的半边填成更亮的 `bright`，中间的棱是一条硬边，没有过渡。 | → [`point`](#u-63a1727ec2)<br>← [`badgeArt`](#u-2aeda41c40) |
| <a id="u-63a1727ec2"></a>L30 | 函数 | ↳ `point(turn, reach)` | `star` 里的小函数：按角度和到中心的距离算出一个顶点的坐标。 | ← [`star`](#u-8be697ccd8) |
| <a id="u-2aeda41c40"></a>L55–83 | 函数 | `badgeArt(count, ultimate, prism)` | 导出：画右上角的品质标，大小和位置照 `make-stars.py` 印的来，颜色更亮。返回两个 `PATCH` 上下叠起来那么大的透明画布：上半是立起来的 `count` 颗星和圆角框，下半是平贴在卡面上的底板。星星的颜色按星数从 `TONES` 取；`ultimate` 是大隐藏，用 `CRIMSON`、底板是较深的暗红；其中 `prism` 为真的棱彩版一颗一个颜色、底板是白的；其余底板是淡淡的半透明深色。由 `passArt` 调用，着色器把它做成立体的。 | → [`surface`](#u-8cea797c85) [`star`](#u-8be697ccd8) [`lighten`](#u-0f158ea88a)<br>← [`composeArt`](#u-9d89b3512d) |

### `public/_v024/minigames/pass/card-face.js` <a id="f-2ba62f7a15"></a>

> 卡面图：把图铺成 700×1400 的画布（`spread`、`readFace`、`readBitmap`，`fetchEarly` 提前取图），读卡的正面（`passFront`），并记下成品卡面上文字栏的位置 `BAR_DARK`、`BAR_LIGHT`，供 `card-words.js`、`card-layers.js` 拆字和擦掉文字栏用。

- 类型 js · 59 行 · 2,477 字节 · blob `248afab84b` · 解析：acorn (module) · 索引单元 15
- 被引用：[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2ee5d93a6b"></a>L2 | `./box-art.js?v=20261229-84` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-4b4ba8cb98"></a>L3 | `./sheet.js?v=20261229-84` | `artFonts` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

**导出**：[`BAR_DARK`](#u-65ede59fa7)、[`BAR_LIGHT`](#u-ac251c7ac3)、[`spread`](#u-4b83004da5)、[`fetchEarly`](#u-2a37126e82)、[`readBitmap`](#u-3a93197f25)、[`readFace`](#u-f00ae4018c)、[`passFront`](#u-10eb2dcae2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-65ede59fa7"></a>L9 | const | `BAR_DARK` | 成品卡面上画面渐渐换成深色文字栏的那一段，从哪一行到哪一行（卡面高 1400）：1064 到 1120。`splitBar` 从第二个数起拆字，`card-layers.js` 从第一个数往上一点起把文字栏擦掉。 |  |
| <a id="u-ac251c7ac3"></a>L10 | const | `BAR_LIGHT` | 棱彩版（白色文字栏）的同一段：988 到 1096，比深色的长。用处同 `BAR_DARK`。 |  |
| <a id="u-4b83004da5"></a>L13–21 | 函数 | `spread(image)` | 把位图或画布按铺满方式画到 700×1400 画布，返回绘图上下文。 | → [`surface`](#u-8cea797c85)<br>← [`readFace`](#u-f00ae4018c) [`readFigure`](#u-270d3a4c96) [`rubbedFace`](#u-be67238866) |
| <a id="u-3ff00fbbd2"></a>L24 | const | `coming` | 已经在取、还没用上的图：地址到 `Promise` 的对照表，由 `fetchEarly` 放入、`readBitmap` 取走。 |  |
| <a id="u-204edeb9ee"></a>L25 | 函数 | `fetchBlob(url)` | 取一张图的原始数据，状态码不是 2xx 算失败。 | ← [`fetchEarly`](#u-2a37126e82) [`readBitmap`](#u-3a93197f25) |
| <a id="u-e146fb0575"></a>L25 | 回调 | ↳ `fetch(url).then(fn) callback(reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2a37126e82"></a>L28–33 | 函数 | `fetchEarly(url)` | 导出：先开始取一张图，等 `readBitmap` 要的时候接着用，省得几张图挨个等；同一地址只取一次。`composeArt` 用它提前取立绘和深度图。 | → [`fetchBlob`](#u-204edeb9ee)<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-760ec413e2"></a>L31 | 回调 | ↳ `blob.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-3a93197f25"></a>L36–40 | 函数 | `readBitmap(url)` | 导出：取图并用 `createImageBitmap` 在后台解码，避免大图卡住动画；`fetchEarly` 已经在取的直接接着用，读不到时返回 `null`。 | → [`fetchBlob`](#u-204edeb9ee)<br>← [`readFace`](#u-f00ae4018c) [`readFigure`](#u-270d3a4c96) [`passLayers`](#u-5ba6fd604f) |
| <a id="u-e477478c5d"></a>L39 | 回调 | ↳ `blob.then(fn) callback(data)` | （内联小回调） |  |
| <a id="u-22a4a5fe2b"></a>L39 | 回调 | ↳ `blob.then((data) => createImageBitmap(data)).catch(fn) call…()` | （内联小回调） |  |
| <a id="u-f00ae4018c"></a>L43–49 | 函数 | `async readFace(url)` | 导出：读一张成品卡面，铺满到 700×1400 的画布并返回，用完就释放位图；读不到返回 `null`。`passFront` 和 `passPair` 用。 | → [`readBitmap`](#u-3a93197f25) [`spread`](#u-4b83004da5)<br>← [`passFront`](#u-10eb2dcae2) [`passPair`](#u-8e549856c7) |
| <a id="u-10eb2dcae2"></a>L55–59 | 函数 | `async passFront(card)` | 导出：等印刷字体就绪后读卡的正面，返回 `{ face, printed }`。`card.image` 读得到时 `printed` 为真，表示是成品卡面、字和星星在固定的位置，可以拆下来换掉；读不到就用 `card.fallback` 原样铺上，`printed` 为假；都读不到时 `face` 是 `null`。 | → [`artFonts`](#u-d4d7c46dab) [`readFace`](#u-f00ae4018c)<br>← [`composeArt`](#u-9d89b3512d) |

### `public/_v024/minigames/pass/card-layers.js` <a id="f-352a7c0ce1"></a>

> 把成品卡面拆开：去掉文字栏，抹掉印的字、星星和卡顶左侧的小字，画面铺到卡底。`passLayers` 给所有的卡用，要前后错开的再分成立绘、底、边框和深度图几层；`wholeFace` 合成不错开的一整张；`passPair` 备好光栅卡翻出来的另一张。由 `pass-art.js` 的 `composeArt` 调用；`depthUrl` 给出深度图的地址。

- 类型 js · 211 行 · 9,942 字节 · blob `c0974901e8` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ddc23fa96a"></a>L3 | `./box-art.js?v=20261229-84` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-d91d554002"></a>L4 | `./card-badge.js?v=20261229-84` | `PRINTED` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-43d5799dbb"></a>L5 | `./card-face.js?v=20261229-84` | `BAR_DARK, BAR_LIGHT, readBitmap, readFace, spread` | [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) |
| <a id="u-48cd343474"></a>L6 | `./card-words.js?v=20261229-84` | `rubbed, splitBar, typeset` | [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) |

**导出**：[`depthUrl`](#u-4481f5fbe9)、[`wholeFace`](#u-dcbfa0dba1)、[`passLayers`](#u-5ba6fd604f)、[`passPair`](#u-8e549856c7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4481f5fbe9"></a>L9 | 函数 | `depthUrl(cutout)` | 导出：由立绘地址得到深度图地址，把 `/card-art/` 换成 `/card-depth/`。 | ← [`passLayers`](#u-5ba6fd604f) [`composeArt`](#u-9d89b3512d) |
| <a id="u-270d3a4c96"></a>L12–18 | 函数 | `async readFigure(url)` | 读取立绘并铺满到 700×1400 的画布，返回绘图环境；没给地址、读不到或不是 1:2 的返回 `null`。 | → [`readBitmap`](#u-3a93197f25) [`spread`](#u-4b83004da5)<br>← [`passLayers`](#u-5ba6fd604f) [`passPair`](#u-8e549856c7) |
| <a id="u-bd0fa21d6d"></a>L21 | const | `SMALL` | 卡顶一行小字和左侧竖字印在卡面上的两块地方 `[左, 上, 宽, 高]`。这些字由 `typeset` 重新排，原来印的由 `backOf`、`wholeFace`、`rubbedFace` 抹掉。 |  |
| <a id="u-2d8d3aefe3"></a>L24–32 | 函数 | `wipe(ctx, from, to)` | 把画布从 `from` 行到 `to` 行渐渐擦成透明，`to` 以下全部擦掉。用来去掉成品卡面的文字栏和渐渐变黑的底。 | ← [`backOf`](#u-94655fb48e) [`wholeFace`](#u-dcbfa0dba1) |
| <a id="u-b7fff43339"></a>L35–42 | 函数 | `isAiry(figure)` | 判断立绘透明的地方多不多（缩小后超过 6% 的点是透明的）：精一都是，背后露出卡面共用的底色；精二大多整幅画满。 | → [`surface`](#u-8cea797c85)<br>← [`backOf`](#u-94655fb48e) [`wholeFace`](#u-dcbfa0dba1) |
| <a id="u-59588f2afb"></a>L45–62 | 函数 | `liftGround(ctx)` | 把共用底色的下半截提亮：从中段往下按上面画面的平均颜色铺一层取亮的渐变，只略暗一点，卡底不发黑。`backOf` 在立绘透明处多时用。 | → [`surface`](#u-8cea797c85) [`tone`](#u-086eaccf6b)<br>← [`backOf`](#u-94655fb48e) |
| <a id="u-086eaccf6b"></a>L49–53 | 函数 | ↳ `tone(power)` | `liftGround` 里的小函数：取到的平均颜色乘上 `power`，返回 `rgb(...)`。 | ← [`liftGround`](#u-59588f2afb) |
| <a id="u-a0cbc8f507"></a>L49–53 | 回调 | 　↳ `[0, 1, 2].map(fn) callback(c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f9ef6d62cb"></a>L65–80 | 函数 | `fillHoles(ctx)` | 把画布上透明的洞用周围的颜色补上：一级级缩小，再从最小的开始一级级放大垫回来，越大的洞用的颜色越远。`backOf` 和 `rubbedFace` 用。 | → [`surface`](#u-8cea797c85)<br>← [`backOf`](#u-94655fb48e) [`rubbedFace`](#u-be67238866) |
| <a id="u-94655fb48e"></a>L83–100 | 函数 | `backOf(face, figure, open)` | 画面后面的底，返回画布的绘图环境。棱彩版（`open`）是一张白纸；其余从卡面上挖掉人物（往外多挖两个像素，免得留一圈影子）、印的星星、卡顶和左侧的小字（`SMALL`）以及文字栏，用 `fillHoles` 补上，立绘透明处多的再用 `liftGround` 提亮下半截。`wholeFace` 和 `passLayers` 用。 | → [`surface`](#u-8cea797c85) [`wipe`](#u-2d8d3aefe3) [`fillHoles`](#u-f9ef6d62cb) [`isAiry`](#u-b7fff43339) [`liftGround`](#u-59588f2afb)<br>← [`wholeFace`](#u-dcbfa0dba1) [`passLayers`](#u-5ba6fd604f) |
| <a id="u-285b66c62e"></a>L103–111 | 函数 | `frameOf(face)` | 从卡面上取最外面一圈边框，其余透明，返回画布。`passLayers` 用它做盖在最前面不动的 `cover`，`wholeFace` 用它把边框盖回最上面。 | → [`surface`](#u-8cea797c85)<br>← [`wholeFace`](#u-dcbfa0dba1) [`passLayers`](#u-5ba6fd604f) |
| <a id="u-08a3238345"></a>L117–145 | 函数 | `mend(top, whole, [left, up, wide, high], upright)` | 把卡面 `top` 上一块印着字或星星的地方换成底下的画面 `whole`。卡面比立绘多一道反光，差多少按这一块两头的边量出来、中间按距离过渡着补上，看不出一个方框。`upright` 为真时量上下两头，用于横着的一行字；否则量左右两头。只由 `wholeFace` 使用。 | → [`gap`](#u-692bfdfaec) [`seat`](#u-40dd8450cc)<br>← [`wholeFace`](#u-dcbfa0dba1) |
| <a id="u-40dd8450cc"></a>L121 | 函数 | ↳ `seat(line, step)` | `mend` 里的小函数：第几行、第几步换算成像素数据里的下标，`upright` 为真时行和列对调。 | ← [`mend`](#u-08a3238345) [`gap`](#u-692bfdfaec) |
| <a id="u-692bfdfaec"></a>L122–133 | 函数 | ↳ `gap(line, from, c)` | `mend` 里的小函数：某一行某一头，卡面比底下的画面亮多少，取周围一小块的平均。 | → [`seat`](#u-40dd8450cc)<br>← [`mend`](#u-08a3238345) |
| <a id="u-886f7868f9"></a>L134 | 回调 | ↳ `Array.from({ length: lines }) callback(_, line)` | （内联小回调） |  |
| <a id="u-4454b71233"></a>L134 | 回调 | 　↳ `[0, 1, 2].map(fn) callback(c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dcbfa0dba1"></a>L148–163 | 函数 | `wholeFace(face, figure, open)` | 导出：合成一整张没有字、没有星星、画面铺到卡底的卡面，返回画布。先铺 `backOf` 的底和立绘，再盖上抹掉星星和小字（`mend`）、擦掉文字栏的成品卡面（卡面上的反光还在），最后盖回边框；立绘透明处多的从左侧竖字下面就换成新的底，中间不会留一截发黑的。素面卡、光栅卡的两面和平面版用。 | → [`backOf`](#u-94655fb48e) [`surface`](#u-8cea797c85) [`mend`](#u-08a3238345) [`isAiry`](#u-b7fff43339) [`wipe`](#u-2d8d3aefe3) [`frameOf`](#u-285b66c62e)<br>← [`passLayers`](#u-5ba6fd604f) [`passPair`](#u-8e549856c7) [`flatFaces`](#u-53ad59c6fb) |
| <a id="u-be67238866"></a>L166–182 | 函数 | `rubbedFace(face, plain, printed, to)` | 立绘用不了时的退路：留着文字栏，把上面的字换成抹过的底 `plain`（只换字和它周围几个像素），再把印的星星、卡顶和左侧的小字挖掉补平，返回画布。 | → [`surface`](#u-8cea797c85) [`spread`](#u-4b83004da5) [`fillHoles`](#u-f9ef6d62cb)<br>← [`passLayers`](#u-5ba6fd604f) |
| <a id="u-5ba6fd604f"></a>L190–205 | 函数 | `async passLayers(face, cutout, { deep, raised, open = false, text = {} })` | 导出：拆一张成品卡面，返回 `{ front, words }`，要前后错开的（`deep`）另有 `layers`。所有的卡都用 `splitBar` 和 `typeset` 把字换成重新排的；不错开的 `front` 是 `wholeFace` 合好的一整张；错开的 `layers` 是 `{ figure, back, cover, relief }`：没印字的立绘、补好洞的底、边框、深度图（`raised` 为假时不读，整幅在同一层），`front` 是原来的卡面。立绘用不了时用 `rubbedFace`。`open` 为真是棱彩版。由 `composeArt` 调用。 | → [`readFigure`](#u-270d3a4c96) [`readBitmap`](#u-3a93197f25) [`depthUrl`](#u-4481f5fbe9) [`splitBar`](#u-1113f02a78) [`typeset`](#u-796b1a7f3f) [`rubbedFace`](#u-be67238866) …+4<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-8e549856c7"></a>L208–211 | 函数 | `async passPair(url, cutout)` | 导出：读取光栅卡倾斜时翻出来的另一张卡面，用它的立绘 `cutout` 合成铺到卡底、没有字和星星的一整张；立绘读不到就原样返回卡面，卡面读不到返回 `null`。 | → [`readFace`](#u-f00ae4018c) [`readFigure`](#u-270d3a4c96) [`wholeFace`](#u-dcbfa0dba1)<br>← [`composeArt`](#u-9d89b3512d) |

### `public/_v024/minigames/pass/card-viewer.js` <a id="f-c95f212e72"></a>

> 通行证检视器：仓库、图鉴、抽卡结果和公开展示页共用。先弹出一张带扫光的垫图，检视舞台 `pass-inspect.js` 和备贴图的 `pass-press.js` 在后台备好后淡入接上，画面丢失时重摆一次，失败时用平面版；`warmViewer` 提前备好代码、线程和着色器，`readyOnPress` 在手指按下时就开始备卡；分享面板在 `share-card.js`。导出 `openCardViewer`、`closeCardViewer`、`isCardViewerOpen`、`passSeed`、`warmViewer`、`readyOnPress`；被 `app.js` 和 `showcase.js` 导入。

- 类型 js · 324 行 · 14,788 字节 · blob `a205c98c6e` · 解析：acorn (module) · 索引单元 58
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-23d0a106c9"></a>L7 | `./pass-traits.js?v=20261229-84` | `FINISHES, PRISM_TINTS, WEAR_GRADES, colorOf, finishOf, flatMarks, seatOf, seedOf, stageOf, starsOf, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-cec3a5b615"></a>L8 | `./motion.js?v=20261229-84` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-af83758e46"></a>L9 | `./share-card.js?v=20261229-84` | `openShare` | [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) |

**导出**：[`warmViewer`](#u-71db7fd30a)、[`passSeed`](#u-c0c2b3739a)、[`readyOnPress`](#u-d6f301953b)、[`openCardViewer`](#u-694bc05228)、[`isCardViewerOpen`](#u-fc1b85827e)、[`closeCardViewer`](#u-7e95a98c23)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-80712b9622"></a>L11 | 函数 | `loadStage()` | 按需并行导入 `pass-inspect.js`（连带 `pass-model.js` 和 three.js）和 `pass-press.js`，返回两个模块。 | ← [`warmViewer`](#u-71db7fd30a) [`artFor`](#u-38cfadbd08) [`readyOnPress`](#u-d6f301953b) [`mount`](#u-723fb6a119) |
| <a id="u-71db7fd30a"></a>L14–19 | 函数 | `warmViewer()` | 导出：进了页面、画面稳下来以后调用，先取回模型代码、启动备卡的后台线程，再用 `warmPool` 编译着色器，点开第一张卡就不用等；失败不影响使用。由 `app.js` 和 `showcase.js` 调用。 | → [`loadStage`](#u-80712b9622)<br>← [`loadSession`](#u-495405439e) [`warmViewer()`](#u-187f56c348) |
| <a id="u-952929f601"></a>L15–18 | 回调 | ↳ `loadStage().then(fn) callback([, { openPress }])` | 模型代码取回来后启动后台线程，再取备画布的 `pass-pool.js`。 |  |
| <a id="u-84d5d15a16"></a>L18 | 回调 | ↳ `loadStage().then(([, { openPress }]) => { openPress(); retu…({ warmPool })` | （内联小回调） |  |
| <a id="u-d56dd12d2e"></a>L18 | 回调 | ↳ `loadStage().then(([, { openPress }]) => { openPress(); retu…()` | （内联小回调） |  |
| <a id="u-3d0a1f399f"></a>L20 | 函数 | `esc(value)` | HTML 转义：`null`/`undefined` 视为空串，把 `& < > " '` 换成实体。`openCardViewer` 拼模板时用于卡图地址、卡名、信息项和备注。 | ← [`openCardViewer`](#u-694bc05228) |
| <a id="u-86b19fd75d"></a>L20 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6139b91e8e"></a>L21 | 函数 | `svg(path)` | 用一段路径生成 24×24 的线条图标。 | ← [`ICON`](#u-d14ef00b44) |
| <a id="u-d14ef00b44"></a>L22–28 | const | `ICON` 键：`back` `share` `flip` `light` `close` | 检视器用到的图标：返回、分享、翻面、对光、看磨损。 | → [`svg`](#u-6139b91e8e) |
| <a id="u-d763384e73"></a>L29 | 函数 | `pad(value, width)` | 把值转成字符串并用 `0` 左补到 `width` 位（无默认值），`null`/`undefined` 按空串处理；用于钢印号（4 位）和期号（2 位）。 | ← [`looksOf`](#u-a3fb55f110) [`factsOf`](#u-b2fe689297) [`openCardViewer`](#u-694bc05228) [`share`](#u-e1b5d033ed) |
| <a id="u-c0c2b3739a"></a>L31 | 函数 | `passSeed(key, serial)` | 导出：用「卡片 `key`#钢印号」经 `seedOf` 算磨损伤痕的种子，使开盒、仓库和展示页看到的划痕一致。 | → [`seedOf`](#u-c5d9a70313)<br>← [`passTile`](#u-bc58814e37) [`warehouseDeps.finishOf`](#u-40570e9b2b) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`performDraw`](#u-132d408a23) [`looksOf`](#u-a3fb55f110) [`load`](#u-3649b6879f) |
| <a id="u-72cf294253"></a>L33 | let | `active` | 当前打开的检视器句柄 `{ close }`，没开时为 `null`；保证同时只有一个。 |  |
| <a id="u-a3fb55f110"></a>L36–60 | 函数 | `looksOf(card, item)` | 算出一张卡在检视里的样子：是不是真实藏品、分档（按抽到时的）、磨损、款式，以及交给 `passArt` 的说明 `spec`。提前备卡和正式打开都用它，结果才对得上。 | → [`passSeed`](#u-c0c2b3739a) [`toneOf`](#u-c794813f47) [`finishOf`](#u-d9779b911c) [`pad`](#u-d763384e73)<br>← [`readyOnPress`](#u-d6f301953b) [`openCardViewer`](#u-694bc05228) |
| <a id="u-436d571c5a"></a>L63 | let | `early` | 按下去就先备着的那张卡：`spec` 的文字和正在备的贴图，只留最近一张。 |  |
| <a id="u-38cfadbd08"></a>L66–73 | 函数 | `async artFor(spec)` | 取一张卡的贴图：和刚才按下时备的是同一张就接着用，否则现在交给 `passArt` 备。 | → [`loadStage`](#u-80712b9622)<br>← [`mount`](#u-723fb6a119) |
| <a id="u-d6f301953b"></a>L79–95 | 函数 | `readyOnPress(find)` | 导出：手指按在卡上、还没松开就开始备那张卡，点开时已经做了一截。`find` 由调用方给，从按到的元素认出是哪张卡；按下就滑走的不备。由 `app.js` 调用。 | → [`cancel`](#u-b5b4aeed84) [`find`](#u-488a83d673) [`loadStage`](#u-80712b9622) [`looksOf`](#u-a3fb55f110)<br>← [`initEvents`](#u-e56a167b35) |
| <a id="u-b5b4aeed84"></a>L81 | 函数 | ↳ `cancel()` | 取消还没开始的提前备卡，用在滑动、滚动或又按下另一处时。 | ← [`readyOnPress`](#u-d6f301953b) |
| <a id="u-8f3848e119"></a>L82–93 | 回调 | ↳ `document.addEventListener('pointerdown') callback(event)` | 按下时认出是哪张卡，30 毫秒后还没滑走就开始备；已经开着检视器时不管。 |  |
| <a id="u-a45c168c27"></a>L86–92 | 回调 | 　↳ `async setTimeout(fn) callback()` | 开始备卡并记进 `early`；同一张已经在备就不重复。 |  |
| <a id="u-44921b1160"></a>L98–121 | 函数 | `flatStage(stage, art, [front, rear])` | 没有 WebGL2 时的平面版：正反两张画布（`flatFaces` 做的，字已经印上去）叠在一起，各叠一层 `flatMarks` 划痕（背面种子 +977），按磨损给每一面加褐化和降饱和滤镜，点击翻面。返回 `{ flip, snapshot, dispose }`，`snapshot` 把正面摆在给定大小的画布中间，给分享图用。 | → [`flatMarks`](#u-7737df74f8)<br>← [`flat`](#u-82c73f5046) |
| <a id="u-b7694446ed"></a>L109 | 函数 | ↳ `flip()` | 切换平面版的 `back` 类实现翻面。 |  |
| <a id="u-f564bce40c"></a>L113–118 | 函数 | ↳ `snapshot(width, height)` | 平面版的分享用画面：把卡面正面画到指定大小的透明画布中间。 |  |
| <a id="u-a9533a93bd"></a>L119 | 函数 | ↳ `dispose()` | 清空舞台内容，释放平面版。 |  |
| <a id="u-ff8d9edcdb"></a>L124 | 函数 | `spanOf(text)` | 估算文字宽度：一个英文字母算 1，汉字等宽字符算 1.6；检视器用它给背后的大字和标题定字号。 | ← [`openCardViewer`](#u-694bc05228) |
| <a id="u-5c0ce7e1ee"></a>L124 | 回调 | ↳ `[...text].reduce(fn) callback(sum, char)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2fe689297"></a>L126–133 | 函数 | `factsOf({ card, context, owned })` | 组装信息面板的三项 [标签, 值]：期数（无期号记为「混盒」）、阶段（精一、精二或「精二大隐藏」）、来自（`context.boxLabel`，否则按是否拥有写「仓库」或「图鉴」）。 | → [`pad`](#u-d763384e73) [`stageOf`](#u-201b2b797a)<br>← [`openCardViewer`](#u-694bc05228) |
| <a id="u-c1c90385d3"></a>L135–144 | 函数 | `wearBlock(item)` | 生成磨损区 HTML：等级名、磨损值（0–5 制，六位小数）、百分比，以及按 `WEAR_GRADES` 分段的刻度条和指针。没有藏品时只返回「看到的是全新的样子」提示。 | → [`wearGrade`](#u-417da3340b)<br>← [`openCardViewer`](#u-694bc05228) |
| <a id="u-0603c6066c"></a>L139 | 回调 | ↳ `WEAR_GRADES.slice(1).map(fn) callback({ low })` | （内联小回调） |  |
| <a id="u-694bc05228"></a>L147–315 | 函数 | `openCardViewer({ card, item = null, context = {}, onClose = null } = {})` | 导出的检视器入口：`card` 为空返回 `null`，否则静默关掉旧检视器，用 `looksOf` 算出样子，在 `body` 上建全屏对话框（先按 `seatOf` 的位置垫一张小图 `card.thumb`，播放弹出和扫光，系统栏变深），再由 `mount` 在后台备好并摆出通行证，失败改平面版。`item` 带 `instance_id` 或 `serial_number` 才算真实藏品并显示钢印与磨损；款式名按 `toneOf` 查，大隐藏另加 `cv-crimson` 或 `cv-prism` 类换展台底色，`--tier` 颜色由 `colorOf` 按官方星级取，棱彩版用 `PRISM_TINTS` 写入星级标签的渐变底色 `--badge`。标题和背后的大字用中文名。返回 `{ close, back }`。 | → [`looksOf`](#u-a3fb55f110) [`colorOf`](#u-ccae5ee913) [`starsOf`](#u-2e13de2598) [`spanOf`](#u-ff8d9edcdb) [`esc`](#u-3d0a1f399f) [`stageOf`](#u-201b2b797a) …+9<br>← [`openItemViewer`](#u-e668621b90) [`openShowcase`](#u-83635c53b2) |
| <a id="u-248fa50480"></a>L186 | 回调 | ↳ `factsOf({ card, context, owned }).map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-488a83d673"></a>L193 | 函数 | ↳ `find(selector)` | 在外壳内按选择器取节点。 | ← [`readyOnPress`](#u-d6f301953b) [`openCardViewer`](#u-694bc05228) [`toast`](#u-71dce1dbe6) [`press`](#u-d94cf59818) [`onClose`](#u-ac2637f13c) [`flat`](#u-82c73f5046) |
| <a id="u-c8892297b0"></a>L200–202 | 回调 | ↳ `cover.addEventListener('error') callback()` | 小图读不到时换成备用的低清卡面，只换一次。 |  |
| <a id="u-71dce1dbe6"></a>L207–213 | 函数 | ↳ `toast(text)` | 在 `.cv-toast` 显示提示文字，1.8 秒后清空；重复调用会重新计时。 | → [`find`](#u-488a83d673) |
| <a id="u-1ae70fb48d"></a>L210–212 | 回调 | 　↳ `setTimeout(fn) callback()` | 1.8 秒到点后清空 `.cv-toast`，靠 `:empty` 样式隐藏。 |  |
| <a id="u-d94cf59818"></a>L214 | 函数 | ↳ `press(tool, on)` | 设置某个工具按钮（`data-tool`）的 `aria-pressed` 状态。 | → [`find`](#u-488a83d673)<br>← [`tools.light`](#u-2b61b5319d) [`tools.close`](#u-121114cdbd) [`lost`](#u-9c4015efbc) [`onZoom`](#u-a9c63dd73c) |
| <a id="u-b373cf809c"></a>L216–227 | 函数 | ↳ `close(notify = true)` | 关闭本检视器：只在自己仍是 `active` 时生效；清定时器、移除键盘监听、释放舞台和节点，还原系统栏颜色，把焦点还给打开前的元素。`notify` 为真时回调 `onClose`，被新检视器顶替时传 `false`。 | → [`coverSystemBars`](#u-77334cd7ea) [`onClose`](#u-ac2637f13c)<br>← [`openCardViewer`](#u-694bc05228) [`handle.back`](#u-4db61596ce) |
| <a id="u-e1b5d033ed"></a>L230–242 | 函数 | ↳ `share()` | 打开分享面板：把卡名、官方星级与款式及其颜色（棱彩版另给 `tints`）、钢印和磨损交给 `openShare`，画面用舞台的 `snapshot` 现拍。面板已打开或舞台还没建好时不动作。 | → [`pad`](#u-d763384e73) [`wearGrade`](#u-417da3340b) [`openShare`](#u-39432ea512) [`stageOf`](#u-201b2b797a)<br>← [`openCardViewer`](#u-694bc05228) |
| <a id="u-3cc841451b"></a>L235 | 回调 | 　↳ `openShare(root) callback(width, height)` | （内联小回调） |  |
| <a id="u-ac2637f13c"></a>L237–240 | 函数 | 　↳ `onClose()` | 分享面板关掉后清掉记录，焦点还给分享按钮。 | → [`find`](#u-488a83d673)<br>← [`close`](#u-b373cf809c) |
| <a id="u-7b9881523f"></a>L245 | 函数 | ↳ `tools.flip()` | 「翻面」：调用当前舞台的 `flip`，模型未就绪时无动作。 | ← [`onKey`](#u-8147c362cb) |
| <a id="u-2b61b5319d"></a>L246 | 函数 | ↳ `tools.light()` | 「对光」：舞台支持 `light` 时开关左右摆动，并同步按钮按下状态；平面版没有。 | → [`press`](#u-d94cf59818) |
| <a id="u-121114cdbd"></a>L247 | 函数 | ↳ `tools.close()` | 「看磨损」：舞台支持 `closeUp` 时放大或还原，并同步按钮按下状态。 | → [`press`](#u-d94cf59818) |
| <a id="u-8147c362cb"></a>L249–261 | 函数 | ↳ `onKey(event)` | 捕获阶段的键盘处理：`Escape` 走 `handle.back`，`F` 翻面，`Tab` 在首尾可用按钮间循环（分享面板打开时只在面板内）；面板打开时其他按键不处理，处理过的按键会阻止默认行为和继续传播。 | → [`handle.back`](#u-4db61596ce) [`tools.flip`](#u-7b9881523f) |
| <a id="u-612fd4315f"></a>L263–269 | 回调 | ↳ `root.addEventListener('click') callback(event)` | 检视器里的按钮点击分发：返回、分享，其余按 `data-tool` 调用 `tools` 里的翻面、对光、看磨损；分享面板里的按钮由面板自己处理。 |  |
| <a id="u-4db61596ce"></a>L274 | 函数 | ↳ `handle.back()` | 返回一步：分享面板开着就先收起面板，否则关掉检视器。 | → [`close`](#u-b373cf809c)<br>← [`onKey`](#u-8147c362cb) |
| <a id="u-723fb6a119"></a>L280–308 | 函数 | ↳ `async mount(again = false)` | 摆上立体的通行证：模型代码和贴图同时备，备好时已经关掉就停下；建不了 3D 舞台改平面版。`again` 为真表示画面丢过一次，这是重摆。 | → [`loadStage`](#u-80712b9622) [`artFor`](#u-38cfadbd08) [`flat`](#u-82c73f5046)<br>← [`openCardViewer`](#u-694bc05228) [`lost`](#u-9c4015efbc) |
| <a id="u-82c73f5046"></a>L284–290 | 函数 | 　↳ `async flat()` | 切到平面版：在页面里另做一份画布（后台线程交回来的是给显卡用的像素，用不了），交给 `flatStage`，并禁用「对光」「看磨损」按钮。 | → [`flatStage`](#u-44921b1160) [`find`](#u-488a83d673)<br>← [`mount`](#u-723fb6a119) [`lost`](#u-9c4015efbc) |
| <a id="u-b97999412c"></a>L292–295 | 函数 | 　↳ `onReady()` | 3D 画面准备好后给舞台加 `live` 让画布淡入，320ms 后撤掉垫图。 |  |
| <a id="u-f94044d956"></a>L294 | 回调 | 　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-9c4015efbc"></a>L297–301 | 函数 | 　↳ `lost()` | 画面被浏览器收走时调用：半秒后重摆一次，已经重摆过的就换平面版。 | → [`press`](#u-d94cf59818) [`flat`](#u-82c73f5046) [`mount`](#u-723fb6a119) |
| <a id="u-f4ec7e3861"></a>L300 | 回调 | 　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-a9c63dd73c"></a>L303 | 函数 | 　↳ `onZoom(on)` | 3D 舞台放大或还原时同步「看磨损」按钮的按下状态（作为 `onZoom` 传给 `createInspect`）。 | → [`press`](#u-d94cf59818) |
| <a id="u-35e3e1d354"></a>L309–313 | 回调 | ↳ `mount().catch(fn) callback(error)` | 模型代码没取回来：留着垫图，把翻面这些按钮停用。 |  |
| <a id="u-fc1b85827e"></a>L317 | 函数 | `isCardViewerOpen()` | 导出：当前是否有检视器打开；`app.js` 据此决定此时能否弹更新提示。 | ← [`canPrompt`](#u-5d8a057242) |
| <a id="u-7e95a98c23"></a>L320–324 | 函数 | `closeCardViewer()` | 导出的返回入口：检视器打开时走它的 `back`（先收分享面板，再关检视器）并返回 `true`，否则返回 `false`。`app.js` 的 `handleBack` 用它让返回键先处理检视器。 | ← [`handleBack`](#u-69da3d6bad) |

### `public/_v024/minigames/pass/card-words.js` <a id="f-0b8303225a"></a>

> 卡面上的字：`splitBar` 从成品卡面上拆出原字，`typeset` 用字体在 `FINE` 倍大的画布上重新排一遍（卡底的放大，卡顶和左侧的照原样），按 `GROUPS` 分成七块，`rubbed` 抹掉原字，`stampWords`、`stampBadge` 给没有 3D 的平面版直接印字和星星。由 `card-layers.js`、`pass-art.js` 和 `pass-letters.js` 导入。

- 类型 js · 200 行 · 10,617 字节 · blob `fe1307b29e` · 解析：acorn (module) · 索引单元 20
- 被引用：[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4e8b6826bd"></a>L2 | `./box-art.js?v=20261229-84` | `NARROW, PRINT, surface, type` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-fceb7091d7"></a>L3 | `./card-badge.js?v=20261229-84` | `PATCH` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-40bcc0d691"></a>L4 | `./card-face.js?v=20261229-84` | `BAR_DARK, BAR_LIGHT` | [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) |

**导出**：[`rubbed`](#u-b98e142c6d)、[`splitBar`](#u-1113f02a78)、[`GROUPS`](#u-c0bb9abf36)、[`SHEET_HIGH`](#u-83df320ec5)、[`FINE`](#u-755f24ec0d)、[`typeset`](#u-796b1a7f3f)、[`stampWords`](#u-e7b4aac8e5)、[`stampBadge`](#u-f3af60c9f9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b98e142c6d"></a>L7–16 | 函数 | `rubbed(bar, open)` | 把一条文字栏上的字抹掉，返回抹好的画布的绘图环境：深色文字栏上的字是亮的，每一点取周围最暗的颜色（往八个方向各偏两个距离叠上去取暗）；`open` 为真的棱彩版反过来取最亮。`bar` 是只有文字栏那么高的画布。`splitBar` 用。 | → [`surface`](#u-8cea797c85)<br>← [`splitBar`](#u-1113f02a78) |
| <a id="u-1113f02a78"></a>L22–53 | 函数 | `splitBar(face, open)` | 把成品卡面的文字栏拆成底和字，返回 `{ plain, words }`。用 `rubbed` 把字抹掉得到 `plain`；再和原来的比，差出来的就是字，浓淡取刚好够的那么多，放进只有文字栏那么高的 `words`（贴着卡边的一圈是边框，不算字；最上面十几行只有画面变暗剩下的渐变，用 `riseOf` 渐渐才算）。由 `passLayers` 调用。 | → [`surface`](#u-8cea797c85) [`rubbed`](#u-b98e142c6d) [`riseOf`](#u-4e50fc59b7)<br>← [`passLayers`](#u-5ba6fd604f) |
| <a id="u-c0bb9abf36"></a>L60–68 | const | `GROUPS` 键：`small` `serial` `name` `bars` `crest` `issue` `spine` | 导出：重新排的字分成七组，在画布上各占一块，四周留空，着色器给每组不同的厚度也互不影响，中间没有分界线。卡底四组：小字 `small`、钢印号 `serial`、名字 `name`、条码 `bars`；卡顶左右两行小字 `crest`、`issue`；左侧竖字 `spine`。`spot` 是这一组在卡面上的地方（连同侧壁和影子），`at` 是画在画布上的位置。`typeset`、`stampWords` 和 `pass-letters.js` 的 `seatOf` 使用。 |  |
| <a id="u-83df320ec5"></a>L70 | const | `SHEET_HIGH` | 导出：排字的画布有多高（按卡面像素算，实际是两倍大），由 `typeset` 和 `pass-letters.js` 的 `seatOf` 使用。 |  |
| <a id="u-755f24ec0d"></a>L72 | const | `FINE` | 导出：字的画布是卡面坐标的几倍（3 倍，画布宽 2100）。凑到最近看时低于三倍字就会发虚；`pass-letters.js` 按它推算取图的层级。 |  |
| <a id="u-796b1a7f3f"></a>L80–169 | 函数 | `typeset(printed, to, text, open)` | 把卡面上的字用字体重新排一遍，画在 `FINE` 倍大的画布上（按 `GROUPS` 分成七块，用 `onto` 切换，其余透明），放大了看也清楚。文字栏上的比印在卡面上的大一圈，卡顶和左侧的小字照原来的大小和位置。`printed` 是 `splitBar` 从卡面上拆出来的原字（从 `to` 那一行起），用来取条码的粗细（`column`；条码的颜色和名字一样）和各处字的颜色（`hue`；棱彩版印的是深色字，压在画面上看不清，一律换成白的）；`text` 是 `{ title, elite, issue, serial, accent }`，`accent` 是小字的颜色，不给就照卡面上的，猩红卡另给浅金色，免得红字压在红底上。先排卡顶的 RHODES ISLAND、`PASS ARCHIVE / 期数` 和左侧半透明的竖字（`spaced`），再排卡底：阶段（精英一/二阶段）和圆角框里的 E1/E2、大写的英文名（太长时缩到放得下）、RHODES ISLAND、NO.、钢印号（`serial` 为空就不印）、条码、「非卖品 · FAN PASS」。条码照原卡面的粗细重画：一列比左右几列里最实的一半还实就算在一条里，整条画成实心的，浓淡照原样；有钢印号时从钢印号右边开始；原卡面上找不到条码就不画。由 `passLayers` 调用。 | → [`hue`](#u-f341edb95d) [`surface`](#u-8cea797c85) [`onto`](#u-c4788224e9) [`spaced`](#u-b9166f07b6) [`type`](#u-32a41c65be) [`column`](#u-1fb9aa302c)<br>← [`passLayers`](#u-5ba6fd604f) |
| <a id="u-f341edb95d"></a>L83–95 | 函数 | ↳ `hue(left, top, right, bottom, fallback)` | `typeset` 里的小函数，棱彩版（`open`）直接返回 `fallback`；其余看卡面上一块地方（卡面坐标的左、上、右、下）的字是什么颜色，只算够实的点取平均，返回 `rgb(...)`；够实的点太少时返回 `fallback`。 | ← [`typeset`](#u-796b1a7f3f) |
| <a id="u-3dbbb654fd"></a>L94 | 回调 | 　↳ `sum.slice(0, 3).map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-c4788224e9"></a>L101 | 函数 | ↳ `onto({ spot, at })` | 把画布切换到 `GROUPS` 里某一组字的那一块，按 `FINE` 放大，之后坐标照样按卡面像素写。 | ← [`typeset`](#u-796b1a7f3f) |
| <a id="u-b9166f07b6"></a>L103–107 | 函数 | ↳ `spaced(value, x, y, size, wide, color)` | `typeset` 里的小函数：排一行小字，按给定的宽度算出字距，正好从 `x` 排到 `x + wide`。卡顶两行和左侧竖字用。 | → [`type`](#u-32a41c65be)<br>← [`typeset`](#u-796b1a7f3f) |
| <a id="u-1fb9aa302c"></a>L140–144 | 函数 | ↳ `column(x)` | `typeset` 里的小函数：原卡面条码那几行里，第 `x` 列有多实（0–1）。 | ← [`typeset`](#u-796b1a7f3f) |
| <a id="u-4e50fc59b7"></a>L172–177 | 函数 | `riseOf(ctx)` | 文字栏最上面十几行从透明到不透明的竖向渐变，给 `ctx` 当填充用；`splitBar` 拆字时用它让字从上沿起渐渐才算。 | ← [`splitBar`](#u-1113f02a78) |
| <a id="u-fd65d767ab"></a>L180–191 | 函数 | `stamp(front, sheet, spots)` | 没有 3D 的平面版：把一层字连同一道偏右下的影子印在卡面 `front` 上，`spots` 是一块块的位置，每块先是在 `sheet` 上的、后是在卡面上的；影子不跟着坐标缩放，按画布现在的倍数另外放大。只由 `stampWords` 使用。 | ← [`stampWords`](#u-e7b4aac8e5) |
| <a id="u-e7b4aac8e5"></a>L194 | 函数 | `stampWords(front, words)` | 导出：平面版印字，把 `typeset` 画布上按 `GROUPS` 分开的七块字各自缩回卡面大小，印到卡面上原来的位置。由 `passArt` 返回的 `flat` 调用。 | → [`stamp`](#u-fd65d767ab)<br>← [`flatFaces`](#u-53ad59c6fb) |
| <a id="u-177fd2990d"></a>L194 | 回调 | ↳ `Object.values(GROUPS).map(fn) callback({ spot, at })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dd84816462"></a>L194 | 回调 | 　↳ `[...at, spot[2], spot[3]].map(fn) callback(n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f3af60c9f9"></a>L196–200 | 函数 | `stampBadge(front, badge)` | 导出：平面版印右上角的星星，把 `badgeArt` 的画布分两次贴到 `PATCH` 的位置：先贴下半的底板，再贴上半的星星和框，不加影子。由 `passArt` 返回的 `flat` 调用。 | ← [`flatFaces`](#u-53ad59c6fb) |

### `public/_v024/minigames/pass/copy.js` <a id="f-38d015bce4"></a>

> 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showcase.js` 都用它。

- 类型 js · 28 行 · 912 字节 · blob `98709dbe77` · 解析：acorn (module) · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

**导出**：[`copyText`](#u-7a8eabff69)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7a8eabff69"></a>L2–28 | 函数 | `async copyText(text)` | 复制文字，返回是否成功：安全上下文里用剪贴板接口，不可用或没权限时临时放一个看不见的文本框，选中后用 `execCommand` 复制，再把焦点还回去。 | ← [`copyShowcaseLink`](#u-1e25fa935a) [`openShare`](#u-39432ea512) [`load`](#u-3649b6879f) |

### `public/_v024/minigames/pass/draw-stage.js` <a id="f-ee77c81558"></a>

> 抽卡页待机盒子的脚本（ES module），导出 `createDrawStage`，由 `app.js` 在 `boot()` 中用 `#drawBox` 创建。先垫一张 `box-art.js` 画的平面盒面，再按需加载 `unbox.js` 换成能拖着转的 3D 盒子；不支持 WebGL、加载失败或系统要求减少动态效果时一直用平面盒面。样式在 `draw.css` 的 `.draw-box`。

- 类型 js · 57 行 · 1,864 字节 · blob `2dea818591` · 解析：acorn (module) · 索引单元 6
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a7c1fca009"></a>L3 | `./box-art.js?v=20261229-84` | `coatOf, packUrl` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-c10f172893"></a>L4 | `./sheet.js?v=20261229-84` | `artFonts` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

**导出**：[`createDrawStage`](#u-a6dc7296a0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a6dc7296a0"></a>L6–57 | 函数 | `createDrawStage(host)` | 创建抽卡页待机盒子的控制器，`host` 是 `#drawBox`，返回 `{ show, hide }`。先用 `packUrl` 垫平面盒面，再按需加载 `unbox.js` 换成可转动的 3D 盒子；系统要求减少动态效果、加载失败或 WebGL 画面丢失时一直用平面盒面。内部用 `ticket` 丢弃切换卡池时过期的加载。由 `app.js` 的 `boot()` 创建。 | ← [`boot`](#u-c4c0925ac0) |
| <a id="u-643af47e0f"></a>L13–17 | 函数 | ↳ `drop()` | 放弃 3D、退回平面盒面：标记 `failed`（之后不再尝试 3D），清掉 `viewer`，去掉宿主的 `live` 类。画面丢失时由 `createShowcase` 回调，`show` 出错时也会调用。 | ← [`show`](#u-465d7e105a) |
| <a id="u-465d7e105a"></a>L20–48 | 函数 | ↳ `async show(pool)` | 切到 `pool` 这一期的盒子；与当前同一期时只恢复播放。写入光晕颜色 `--coat` 和 `aria-label`，等 `artFonts()` 后把平面盒面写进 `--pack`，再加载 `unbox.js`，用 `createShowcase` 建舞台（只建一次）、加 `live` 类并 `setPool(pool)`；期间已离开抽卡页则马上暂停，出错就释放舞台并 `drop()`。由 `renderDrawShowcase` 调用。 | → [`coatOf`](#u-6f701bb39d) [`artFonts`](#u-d4d7c46dab) [`packUrl`](#u-207d354a20) [`drop`](#u-643af47e0f) |
| <a id="u-df9a6310c2"></a>L51–54 | 函数 | ↳ `hide()` | 标记盒子不可见并暂停 3D 绘制，不占显卡。`setView` 离开抽卡页时和 `performDraw` 播放开盒动画前调用，下次 `show` 时恢复。 |  |

### `public/_v024/minigames/pass/farm/js/app.js` <a id="f-265954f7fd"></a>

> 农庄页的主程序：登录与接口、换页、弹窗、按钮操作、好友串门、定时同步、进度条、全屏和返回键。

- 类型 js · 796 行 · 30,446 字节 · blob `4fa62386a0` · 解析：acorn (module) · 索引单元 104
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/farm/js/ui-shared.js`](#f-3de28b8e31)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a4baba1225"></a>L5–796 | 语句 | `(IIFE)()` | 整页脚本的闭包：保存农庄状态和界面状态，定义全部函数，最后调用 init。 | → [`init`](#u-16d4d468fd) |
| <a id="u-8bbc44c340"></a>L5–796 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a5f5ea3eca"></a>L27–29 | 函数 | 　↳ `nowMs()` | 返回按服务端校准过的当前时间，也挂成 window.YYZ_NOW 给各页用。 | ← [`updateLive`](#u-5230143cdc) |
| <a id="u-ca921150cb"></a>L36–40 | 函数 | 　↳ `hashView()` | 从地址的 # 后面读出当前页面，旧的 pond 转到养殖页，认不出就回总览。 | ← [`go`](#u-2f6078f94f) [`bindEvents`](#u-769ba32fed) [`init`](#u-16d4d468fd) |
| <a id="u-c07c3839de"></a>L42–53 | 函数 | 　↳ `toast(message)` | 弹出一条提示，最多同时留 4 条，2.6 秒后淡出。 | ← [`applyActionPayload`](#u-b2956ccf1f) [`refreshState`](#u-fd8e9dc28d) [`loadSocial`](#u-3e49602ddd) [`openInbox`](#u-06f9fd3181) [`runServerAction`](#u-3b6c2205df) [`confirmed`](#u-905e94c966) …+5 |
| <a id="u-33d640c360"></a>L49–52 | 回调 | 　　↳ `window.setTimeout(fn) callback()` | 到时间后让提示条淡出，再从页面移除。 |  |
| <a id="u-e2b673cadd"></a>L51 | 回调 | 　　　↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-0939326890"></a>L59–68 | 函数 | 　↳ `readCookieValue(name)` | 按名字读一个 Cookie 的值，读不到返回空字符串。 | ← [`ensureDeviceId`](#u-56c3459c8a) |
| <a id="u-56c3459c8a"></a>L70–92 | 函数 | 　↳ `ensureDeviceId()` | 取得设备号：先用本地存储，再用 Cookie，都没有就随机生成，并写回两处，和主站共用。 | → [`readCookieValue`](#u-0939326890) [`valid`](#u-0a2e3ec5e0)<br>← [`api`](#u-f4f0e417d5) |
| <a id="u-0a2e3ec5e0"></a>L75 | 函数 | 　　↳ `valid(value)` | 检查设备号是不是 32 到 128 位的小写十六进制。 | ← [`ensureDeviceId`](#u-56c3459c8a) |
| <a id="u-504afa8666"></a>L82 | 回调 | 　　↳ `[...bytes].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-5f80740370"></a>L94–96 | 函数 | 　↳ `leave()` | 回到主站页面。 | ← [`goBack`](#u-e951683d76) |
| <a id="u-e951683d76"></a>L99–105 | 函数 | 　↳ `goBack()` | 安卓返回键的处理：依次关弹窗、退出串门、回总览、回主站，总是返回 true。 | → [`closeModal`](#u-da08108120) [`handleAction`](#u-0e56d6df32) [`go`](#u-2f6078f94f) [`leave`](#u-5f80740370) |
| <a id="u-f4f0e417d5"></a>L107–137 | 函数 | 　↳ `async api(path, body)` | 向主站接口发 POST，带上设备号和玩家号；401 时跳回主站登录，其他错误抛出中文提示。 | → [`ensureDeviceId`](#u-56c3459c8a)<br>← [`refreshState`](#u-fd8e9dc28d) [`loadSocial`](#u-3e49602ddd) [`openInbox`](#u-06f9fd3181) [`runServerAction`](#u-3b6c2205df) [`handleAction`](#u-0e56d6df32) [`poll`](#u-745f01e7d4) …+1 |
| <a id="u-fdc6a0eb72"></a>L139–148 | 函数 | 　↳ `applyPayload(payload)` | 用接口返回更新时钟差、农庄状态、玩家号和未读数。 | ← [`applyActionPayload`](#u-b2956ccf1f) [`refreshState`](#u-fd8e9dc28d) [`handleAction`](#u-0e56d6df32) [`poll`](#u-745f01e7d4) [`init`](#u-16d4d468fd) |
| <a id="u-5139f23e1f"></a>L150–154 | 函数 | 　↳ `hydrateIcons(root)` | 给带 data-icon 的元素填入对应的 SVG 图标。 | ← [`init`](#u-16d4d468fd) |
| <a id="u-86349fed36"></a>L151–153 | 回调 | 　　↳ `root.querySelectorAll('[data-icon]').forEach(fn) callback(el)` | 按元素的 data-icon 名称写入图标。 |  |
| <a id="u-d947833a93"></a>L156–171 | 函数 | 　↳ `syncHeader()` | 刷新顶栏的余额（用 `U.money` 写成带分位的数）、仓库种类数和未读消息数。 | ← [`render`](#u-406419952a) [`refreshState`](#u-fd8e9dc28d) [`openInbox`](#u-06f9fd3181) [`poll`](#u-745f01e7d4) |
| <a id="u-296bab349b"></a>L162–164 | 回调 | 　　↳ `Object.keys(state.inventory).filter(fn) callback(id)` | 只算有库存而且目录里有的货品。 |  |
| <a id="u-63b8a83f4d"></a>L173–181 | 函数 | 　↳ `updateNav()` | 标出当前页面对应的导航按钮，并把页面序号写进 `--at`，让选中底色滑过去。 | ← [`render`](#u-406419952a) |
| <a id="u-46050f2a51"></a>L175–180 | 回调 | 　　↳ `document.querySelectorAll('.tab-link').forEach(fn) callback(btn)` | 给每个导航按钮标上或去掉选中状态，供读屏软件读出当前页。 |  |
| <a id="u-e838f20258"></a>L183–190 | 函数 | 　↳ `renderView()` | 按当前页面调用对应的 U 函数，返回页面 HTML。 | ← [`render`](#u-406419952a) |
| <a id="u-88f22fdc65"></a>L193–200 | 函数 | 　↳ `repaint(root, html)` | 换掉一块地方的内容，里面标了 `data-keep` 的横条和列表留在原来滚到的位置。由 `render` 和 `renderModal` 使用。 | ← [`render`](#u-406419952a) [`renderModal`](#u-282eb86385) |
| <a id="u-155fbe5e1b"></a>L195 | 回调 | 　　↳ `root.querySelectorAll('[data-keep]').forEach(fn) callback(el)` | （内联小回调） |  |
| <a id="u-71279cf8e8"></a>L197–199 | 回调 | 　　↳ `root.querySelectorAll('[data-keep]').forEach(fn) callback(el)` | 记下每个 `data-keep` 区域现在滚到哪里，重画后照着还原。 |  |
| <a id="u-406419952a"></a>L203–212 | 函数 | 　↳ `render()` | 重画顶栏、页面内容、导航选中态和进度条；换了页才带上 `is-fresh` 播入场动画；还没有农庄状态时不动。 | → [`syncHeader`](#u-d947833a93) [`repaint`](#u-88f22fdc65) [`renderView`](#u-e838f20258) [`updateNav`](#u-63b8a83f4d) [`updateLive`](#u-5230143cdc)<br>← [`go`](#u-2f6078f94f) [`applyActionPayload`](#u-b2956ccf1f) [`refreshState`](#u-fd8e9dc28d) [`loadSocial`](#u-3e49602ddd) [`openInbox`](#u-06f9fd3181) [`handleAction`](#u-0e56d6df32) …+3 |
| <a id="u-282eb86385"></a>L214–223 | 函数 | 　↳ `renderModal()` | 按当前弹窗名画出仓库、收件箱或玩法手册，没有弹窗就清空；已经开着的加上 `is-open`，重画时不再播打开的动画，滚动位置也不变。 | → [`repaint`](#u-88f22fdc65)<br>← [`openModal`](#u-567fa4573e) [`closeModal`](#u-da08108120) [`applyActionPayload`](#u-b2956ccf1f) [`handleAction`](#u-0e56d6df32) |
| <a id="u-567fa4573e"></a>L225–228 | 函数 | 　↳ `openModal(name)` | 打开指定弹窗。 | → [`renderModal`](#u-282eb86385)<br>← [`openInbox`](#u-06f9fd3181) [`handleAction`](#u-0e56d6df32) |
| <a id="u-da08108120"></a>L230–234 | 函数 | 　↳ `closeModal()` | 关闭当前弹窗。 | → [`renderModal`](#u-282eb86385)<br>← [`goBack`](#u-e951683d76) [`go`](#u-2f6078f94f) [`handleAction`](#u-0e56d6df32) [`bindEvents`](#u-769ba32fed) |
| <a id="u-2f6078f94f"></a>L236–248 | 函数 | 　↳ `go(view)` | 切换页面：关掉弹窗后改地址的 #；已经在该页时直接重画并回到顶部，好友页会重新载入。 | → [`closeModal`](#u-da08108120) [`hashView`](#u-ca921150cb) [`loadSocial`](#u-3e49602ddd) [`render`](#u-406419952a)<br>← [`goBack`](#u-e951683d76) [`bindEvents`](#u-769ba32fed) |
| <a id="u-1d5c07399a"></a>L250–256 | 函数 | 　↳ `resetScroll()` | 不带滚动动画地把正文滚回顶部。 | ← [`handleAction`](#u-0e56d6df32) [`bindEvents`](#u-769ba32fed) [`init`](#u-16d4d468fd) |
| <a id="u-b2956ccf1f"></a>L258–266 | 函数 | 　↳ `applyActionPayload(payload, keepModal)` | 处理操作结果：弹出提示和最多 3 条事件，更新状态并重画，需要时连弹窗一起刷新。 | → [`toast`](#u-c07c3839de) [`applyPayload`](#u-fdc6a0eb72) [`render`](#u-406419952a) [`renderModal`](#u-282eb86385)<br>← [`runServerAction`](#u-3b6c2205df) |
| <a id="u-8f4a0ba019"></a>L261 | 回调 | 　　↳ `payload.events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-6ee5d78140"></a>L268–271 | 函数 | 　↳ `readIndex(el)` | 读按钮上的 data-index，不是数字就返回 -1。 | ← [`handleAction`](#u-0e56d6df32) |
| <a id="u-fd8e9dc28d"></a>L273–280 | 函数 | 　↳ `refreshState()` | 重新拉取农庄状态，操作失败后用来对齐；好友页只刷新顶栏。 | → [`api`](#u-f4f0e417d5) [`applyPayload`](#u-fdc6a0eb72) [`toast`](#u-c07c3839de) [`render`](#u-406419952a) [`syncHeader`](#u-d947833a93)<br>← [`runServerAction`](#u-3b6c2205df) |
| <a id="u-a81f9746d2"></a>L274–279 | 回调 | 　　↳ `api('farm/state').then(fn) callback(payload)` | 套用拉到的状态，弹出最多 3 条事件，再重画页面。 |  |
| <a id="u-47b5c924c5"></a>L276 | 回调 | 　　　↳ `payload.events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-3e49602ddd"></a>L282–293 | 函数 | 　↳ `async loadSocial()` | 载入好友、收到的申请和发出的申请，正在载入时不重复请求。 | → [`api`](#u-f4f0e417d5) [`toast`](#u-c07c3839de) [`render`](#u-406419952a)<br>← [`go`](#u-2f6078f94f) [`bindEvents`](#u-769ba32fed) [`init`](#u-16d4d468fd) |
| <a id="u-06f9fd3181"></a>L295–311 | 函数 | 　↳ `async openInbox()` | 打开收件箱：请求已读接口，把未读清零，并同步好友页的数据。 | → [`api`](#u-f4f0e417d5) [`openModal`](#u-567fa4573e) [`syncHeader`](#u-d947833a93) [`render`](#u-406419952a) [`toast`](#u-c07c3839de)<br>← [`handleAction`](#u-0e56d6df32) |
| <a id="u-3b6c2205df"></a>L313–327 | 函数 | 　↳ `async runServerAction(action, payload, el, keepModal)` | 提交一次农庄操作，期间禁用按钮并挡住重复点击；失败时提示并重新拉取状态。 | → [`api`](#u-f4f0e417d5) [`applyActionPayload`](#u-b2956ccf1f) [`toast`](#u-c07c3839de) [`refreshState`](#u-fd8e9dc28d)<br>← [`handleAction`](#u-0e56d6df32) |
| <a id="u-ab450fc84a"></a>L322 | 回调 | 　　↳ `refreshState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-905e94c966"></a>L337–344 | 函数 | 　↳ `confirmed(action, el)` | 清地、清栏、清塘和删好友要在 3 秒内对同一目标点两次才放行，第一次只提示。 | → [`toast`](#u-c07c3839de)<br>← [`handleAction`](#u-0e56d6df32) |
| <a id="u-0e56d6df32"></a>L346–492 | 函数 | 　↳ `async handleAction(action, el)` | 所有 data-action 按钮的入口：先处理弹窗、选种、好友、串门和摘菜，其余按对照表转成农庄操作提交；点鱼苗用 `stock-fry` 直接投进第一口空塘。 | → [`confirmed`](#u-905e94c966) [`openModal`](#u-567fa4573e) [`openInbox`](#u-06f9fd3181) [`closeModal`](#u-da08108120) [`renderModal`](#u-282eb86385) [`render`](#u-406419952a) …+6<br>← [`goBack`](#u-e951683d76) [`bindEvents`](#u-769ba32fed) |
| <a id="u-4d1942c519"></a>L456 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-57ee9a78f2"></a>L457 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-404ac75e92"></a>L458 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-f4040aa940"></a>L459 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7d502c91d3"></a>L460 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-3c3685840a"></a>L461 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-00550962ff"></a>L462 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-fe169d13e5"></a>L463 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-215cf3dadb"></a>L464 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-66a97031ab"></a>L465 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-e575338f91"></a>L466 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-39b26958d5"></a>L467 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-09daa7a004"></a>L468 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7b495ad1d9"></a>L469 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-2a5f8b6c98"></a>L470 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-d2be5d6504"></a>L471 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-1f46fb2fcd"></a>L472 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-328de34dcd"></a>L473 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-745b599c0e"></a>L474 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-c0a19c2857"></a>L475 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-94beb92c47"></a>L476 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-73f4536343"></a>L476 | 回调 | 　　　↳ `state.ponds.findIndex(fn) callback(pond)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c1bbe20336"></a>L477 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-28eedc8d8a"></a>L478 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-caf39c2fb3"></a>L479 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-434d6865ad"></a>L480 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-a6aa8cee65"></a>L481 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-c7f32c8095"></a>L482 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-28ea0f0e0e"></a>L483 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7d3af2fc1e"></a>L484 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-06af8ab3d3"></a>L485 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-eb7ce8e0ed"></a>L486 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-54117a8209"></a>L487 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-5230143cdc"></a>L494–587 | 函数 | 　↳ `updateLive()` | 每秒更新当前页面的进度条、倒计时和所有标了 `data-due` 的到点时间，客人到点或加工完成时提前同步一次。 | → [`nowMs`](#u-a5f5ea3eca) [`poll`](#u-745f01e7d4)<br>← [`render`](#u-406419952a) [`poll`](#u-745f01e7d4) |
| <a id="u-3326371285"></a>L498 | 回调 | 　　↳ `workspace.querySelectorAll('[data-due]').forEach(fn) callba…(el)` | （内联小回调） |  |
| <a id="u-6f107dba86"></a>L501–512 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | 更新一块田的成长进度和剩余时间文字。 |  |
| <a id="u-a955a3a646"></a>L516–527 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, index)` | 更新生产中畜栏的进度条和倒计时。 |  |
| <a id="u-5ef8163010"></a>L531–544 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, index)` | 更新一口鱼塘的成长进度、倒计时和水质条。 |  |
| <a id="u-ff288097d7"></a>L548–566 | 回调 | 　　↳ `state.orders.forEach(fn) callback(order, index)` | 更新客人的耐心或用餐进度，快到点时标记要同步。 |  |
| <a id="u-807364e578"></a>L585 | 回调 | 　　↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-1fc54da314"></a>L585 | 回调 | 　　　↳ `poll().catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7c1f781e73"></a>L589–597 | 函数 | 　↳ `innLayoutSig(farm)` | 把客栈等级、各客位的客人和点单、营业批次拼成一串，用来判断客位布局有没有变。 | ← [`poll`](#u-745f01e7d4) |
| <a id="u-2bfa392ff4"></a>L594–596 | 回调 | 　　↳ `orders.map(fn) callback(o)` | 把一个客位的阶段、客人、点单数量和是否老饕拼成短串，空位用下划线。 |  |
| <a id="u-745f01e7d4"></a>L599–639 | 函数 | 　↳ `async poll()` | 每 5 秒同步农庄：页面隐藏或正在操作时跳过，有事件或客位变化才重画，串门时一并刷新对方农庄，有新来信就提示。 | → [`innLayoutSig`](#u-7c1f781e73) [`api`](#u-f4f0e417d5) [`applyPayload`](#u-fdc6a0eb72) [`toast`](#u-c07c3839de) [`render`](#u-406419952a) [`syncHeader`](#u-d947833a93) …+1<br>← [`updateLive`](#u-5230143cdc) [`bindEvents`](#u-769ba32fed) |
| <a id="u-0d6f21e545"></a>L612 | 回调 | 　　↳ `events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-dd0c597441"></a>L623–628 | 回调 | 　　↳ `api('farm/visit', { player: ui.visit.owner.id }).then(fn) c…(visit)` | 仍在串门时，用新的拜访数据重画。 |  |
| <a id="u-4c7082c412"></a>L628 | 回调 | 　　↳ `api('farm/visit', { player: ui.visit.owner.id }).then(funct…()` | （内联小回调） |  |
| <a id="u-77a6ecc12a"></a>L644–646 | 函数 | 　↳ `nativeFullscreenElement()` | 返回当前全屏元素，兼容 webkit 前缀。 | ← [`syncFullscreenUi`](#u-aa98d04df7) [`enterImmersive`](#u-7e2a10c483) [`toggleFullscreen`](#u-c35477555b) |
| <a id="u-aa98d04df7"></a>L648–661 | 函数 | 　↳ `syncFullscreenUi()` | 按全屏或沉浸状态更新根节点类名和全屏按钮的文字。 | → [`nativeFullscreenElement`](#u-77a6ecc12a)<br>← [`enterImmersive`](#u-7e2a10c483) [`exitImmersive`](#u-870921ec97) [`toggleFullscreen`](#u-c35477555b) [`bindEvents`](#u-769ba32fed) |
| <a id="u-7e2a10c483"></a>L663–668 | 函数 | 　↳ `enterImmersive()` | 浏览器不能全屏时改用沉浸模式，并提示怎么退出。 | → [`nativeFullscreenElement`](#u-77a6ecc12a) [`syncFullscreenUi`](#u-aa98d04df7) [`toast`](#u-c07c3839de)<br>← [`toggleFullscreen`](#u-c35477555b) [`bindEvents`](#u-769ba32fed) |
| <a id="u-870921ec97"></a>L670–673 | 函数 | 　↳ `exitImmersive()` | 退出沉浸模式并刷新按钮。 | → [`syncFullscreenUi`](#u-aa98d04df7)<br>← [`toggleFullscreen`](#u-c35477555b) |
| <a id="u-c35477555b"></a>L675–701 | 函数 | 　↳ `async toggleFullscreen()` | 切换全屏：沉浸中就退出，不支持或被拒绝时改用沉浸模式，处理中忽略重复点击。 | → [`exitImmersive`](#u-870921ec97) [`nativeFullscreenElement`](#u-77a6ecc12a) [`enterImmersive`](#u-7e2a10c483) [`toast`](#u-c07c3839de) [`syncFullscreenUi`](#u-aa98d04df7) |
| <a id="u-769ba32fed"></a>L703–756 | 函数 | 　↳ `bindEvents()` | 绑定全页点击、全屏、Esc、换页、切回前台、返回缓存和主题变化事件。 | → [`closeModal`](#u-da08108120) [`go`](#u-2f6078f94f) [`handleAction`](#u-0e56d6df32) [`enterImmersive`](#u-7e2a10c483) [`syncFullscreenUi`](#u-aa98d04df7) [`hashView`](#u-ca921150cb) …+4<br>← [`init`](#u-16d4d468fd) |
| <a id="u-28e18dd3de"></a>L704–719 | 回调 | 　　↳ `document.addEventListener('click') callback(event)` | 点击总入口：点遮罩关弹窗，点导航换页，点带 data-action 的按钮执行操作。 |  |
| <a id="u-e9a063ccf4"></a>L725–727 | 回调 | 　　↳ `document.addEventListener('webkitfullscreenerror') callback(event)` | webkit 全屏失败时改用沉浸模式。 |  |
| <a id="u-60694a66cf"></a>L730–732 | 回调 | 　　↳ `document.addEventListener('keydown') callback(event)` | 按 Esc 关闭弹窗。 |  |
| <a id="u-26f0228c37"></a>L734–743 | 回调 | 　　↳ `window.addEventListener('hashchange') callback()` | 地址的 # 变化时换页：关弹窗、清掉串门、需要时载入好友，再重画并回到顶部。 |  |
| <a id="u-94a03e73d6"></a>L745–747 | 回调 | 　　↳ `document.addEventListener('visibilitychange') callback()` | 页面切回前台时立刻同步一次。 |  |
| <a id="u-7d31c6dab0"></a>L748–752 | 回调 | 　　↳ `window.addEventListener('pageshow') callback(event)` | 从浏览器缓存返回时重新套用主题并同步。 |  |
| <a id="u-d78b4b1c6d"></a>L753–755 | 回调 | 　　↳ `window.addEventListener('storage') callback(event)` | 别的标签页改了主题时跟着切换。 |  |
| <a id="u-16d4d468fd"></a>L758–793 | 函数 | 　↳ `async init()` | 启动农庄：设好返回键、图标和事件，载入状态并画首屏，支持用 visit 参数直接串门，再开启每秒刷新和每 5 秒同步；载入失败时给出返回链接。 | → [`hashView`](#u-ca921150cb) [`hydrateIcons`](#u-5139f23e1f) [`bindEvents`](#u-769ba32fed) [`api`](#u-f4f0e417d5) [`applyPayload`](#u-fdc6a0eb72) [`render`](#u-406419952a) …+3<br>← [`(IIFE)()`](#u-a4baba1225) |

### `public/_v024/minigames/pass/farm/js/art-assets.js` <a id="f-940375dd4f"></a>

> 食材、菜品、动物和鱼各用哪张图；没有图的半成品画成印着字的小包装。

- 类型 js · 57 行 · 2,621 字节 · blob `1724fb9a31` · 解析：acorn (module) · 索引单元 9
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0110b05f73"></a>L4–57 | 语句 | `(IIFE)()` | 建立 `YYZ_ART` 取食材、菜品、动物和鱼图的几个函数，图片地址由这个脚本的位置推出。 |  |
| <a id="u-4449a1c381"></a>L4–57 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fa60a3bd00"></a>L11 | 函数 | 　↳ `pictureUrl(path)` | 拼出 `farm/assets/` 里一张 WebP 的完整地址，带上和本脚本相同的版本戳，换图后不会被浏览器缓存挡住。海报的立绘也用它。 | ← [`picture`](#u-47b0159a2e) |
| <a id="u-47b0159a2e"></a>L19–21 | 函数 | 　↳ `picture(file, label, cls)` | 带名字说明的图片，外面套一层指定的 class。 | → [`pictureUrl`](#u-fa60a3bd00)<br>← [`A.token`](#u-fa37c4b239) [`A.dish`](#u-9668436959) [`A.animalBadge`](#u-141696f689) [`A.fishBadge`](#u-2ff97472b3) |
| <a id="u-0a022d3f0d"></a>L30–35 | 函数 | 　↳ `pack(id, product, cls)` | 给没有图的半成品画一只小包装：酱、浆、蛋液和糖画成罐，其余画成袋，颜色用货品的颜色，标签上印一个字。 | ← [`A.token`](#u-fa37c4b239) |
| <a id="u-fa37c4b239"></a>L39–43 | 函数 | 　↳ `A.token(id, cls)` | 货品图：食材用图片，半成品用 `pack` 画包装，编号不认识时返回空。 | → [`picture`](#u-47b0159a2e) [`pack`](#u-0a022d3f0d) |
| <a id="u-9668436959"></a>L45–48 | 函数 | 　↳ `A.dish(id, cls)` | 菜品图，文件名就是菜的编号；没有这道菜时返回空。 | → [`picture`](#u-47b0159a2e) |
| <a id="u-141696f689"></a>L50–52 | 函数 | 　↳ `A.animalBadge(id, cls)` | 动物图，说明文字取自数值表里的名字。 | → [`picture`](#u-47b0159a2e) |
| <a id="u-2ff97472b3"></a>L54–56 | 函数 | 　↳ `A.fishBadge(id, cls)` | 鱼的图，说明文字用鱼的名字。 | → [`picture`](#u-47b0159a2e) |

### `public/_v024/minigames/pass/farm/js/art-icons.js` <a id="f-1b5b007c90"></a>

> 农庄各页用的线条图标，按名字取一段 SVG；导出 `YYZ_ART.icon`，图片另在 `art-assets.js`。

- 类型 js · 39 行 · 3,489 字节 · blob `1481dd66c3` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d0f10ca70f"></a>L1–39 | 语句 | `(IIFE)()` | 定义全部线条图标，并建立 `YYZ_ART`，里面先只有取图标的 `icon`。 |  |
| <a id="u-a22830c480"></a>L1–39 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f070e72800"></a>L33–36 | 函数 | 　↳ `icon(name, cls)` | 按名字返回 SVG 图标，找不到时用总览图标。 |  |

### `public/_v024/minigames/pass/farm/js/data.js` <a id="f-3e5e698b92"></a>

> 网页端数值表和查询函数，由 tools/sync-farm.mjs 从 data/farm-catalog.json 生成，不要手改。

- 类型 js · 1,288 行 · 24,928 字节 · blob `13102beaed` · 解析：acorn (module) · 索引单元 6
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c8f6a0c5e5"></a>L1–1288 | 语句 | `(IIFE)()` | 由 sync-farm.mjs 从 farm-catalog.json 生成的数值表，连同查询函数挂到 YYZ_DATA。 |  |
| <a id="u-863d60f5ca"></a>L1–1288 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-54215a7276"></a>L1274 | 函数 | 　↳ `byId(list, id)` | 按 id 在列表里找一项，找不到返回 null。 |  |
| <a id="u-ddae0abe80"></a>L1275 | 函数 | 　↳ `getLevel(xp, thresholds)` | 按经验和门槛表算出等级。 |  |
| <a id="u-c2e137c9b5"></a>L1276–1285 | 函数 | 　↳ `getRating(rep)` | 按客栈声望算出评级、下一阶名称和进度，声望低于本阶时进度可为负。 |  |
| <a id="u-1640b4847f"></a>L1286 | 函数 | 　↳ `productName(id)` | 返回货品名称，没有就返回 id。 |  |

### `public/_v024/minigames/pass/farm/js/engine-farm.js` <a id="f-1f5f7807f9"></a>

> 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools/sync-farm.mjs` 同步的相同文件。

- 类型 js · 379 行 · 16,673 字节 · blob `82376f941a` · 解析：acorn (module) · 索引单元 30
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-af4a3cde90"></a>L5–379 | 语句 | `(IIFE)()` | 把农场和加工台的规则挂到 `window.YYZ_ENGINE` 上；依赖 `engine-state.js` 先加载。 |  |
| <a id="u-6977361747"></a>L5–379 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e1e8b1c4b"></a>L12–14 | 函数 | 　↳ `farmLevel(state)` | 返回当前农场等级。 | ← [`E.plant`](#u-4ba8b7a0a9) |
| <a id="u-e2acd44cc8"></a>L16–26 | 函数 | 　↳ `scheduleIssue(p, crop, now)` | 播种时按 `CONFIG.issueChance` 决定这一茬会不会出问题：在生长 35%–75% 处预排杂草、害虫或缺水，离成熟不到一秒的不排。 | ← [`E.plant`](#u-4ba8b7a0a9) |
| <a id="u-4ba8b7a0a9"></a>L28–46 | 函数 | 　↳ `E.plant(state, index, seedId, now)` | 播种：地要空着，种子存在、农场等级和缘元够；扣种子钱、加 2 农场经验、排好可能的问题并记庄务「播种」。 | → [`farmLevel`](#u-3e1e8b1c4b) [`scheduleIssue`](#u-e2acd44cc8) |
| <a id="u-f66a14a2cd"></a>L48–60 | 函数 | 　↳ `finishIssue(state, p, now)` | 处理完问题后的收尾：成熟时间按停下时剩余的时长重算，清掉问题字段，加 2 农场经验和 1 缘元，记庄务「照料」。 | ← [`E.fixPlot`](#u-5c1590b152) [`E.careAll`](#u-16a2763d51) |
| <a id="u-5c1590b152"></a>L62–68 | 函数 | 　↳ `E.fixPlot(state, index, now)` | 处理一块地的问题，没有问题时返回失败提示。 | → [`finishIssue`](#u-f66a14a2cd) |
| <a id="u-716243b9c4"></a>L71–86 | 函数 | 　↳ `E.fertilize(state, index, now)` | 施肥：扣 `CONFIG.fertilizerCost`，剩余时间减半并取消预排的问题；每茬只能一次，有问题、已成熟或缘元不够都会被拒。 |  |
| <a id="u-6b39e0c410"></a>L88–105 | 函数 | 　↳ `harvestPlot(state, index, now)` | 真正收一块地：产量按田地升级和天气季节修正，经 `E.addGain` 分品质入仓，加经验、记庄务并清空这块地；不可收时返回 `null`。 | ← [`E.harvest`](#u-2e1e76739d) [`E.harvestAll`](#u-4cebfb2d4c) |
| <a id="u-84b2d397b8"></a>L107–115 | 函数 | 　↳ `gainText(r)` | 把收获结果拼成提示文字，带上精良、优质和变异的份数。 | ← [`E.harvest`](#u-2e1e76739d) |
| <a id="u-2e1e76739d"></a>L117–132 | 函数 | 　↳ `E.harvest(state, index, now)` | 收获一块地，未成熟或有问题时返回提示；成功时带上各品质份数。服务端另外叠加好友祈福的增产。 | → [`harvestPlot`](#u-6b39e0c410) [`gainText`](#u-84b2d397b8) |
| <a id="u-16a2763d51"></a>L134–144 | 函数 | 　↳ `E.careAll(state, now)` | 一键照料：处理所有有问题的地，返回块数。 | → [`finishIssue`](#u-f66a14a2cd) |
| <a id="u-68c5aab264"></a>L136–141 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | 对有作物又有问题的地调用 `finishIssue` 并计数。 |  |
| <a id="u-4cebfb2d4c"></a>L146–155 | 函数 | 　↳ `E.harvestAll(state, now)` | 一键收获所有成熟且没问题的地，提示里列出每块的产量。 | → [`harvestPlot`](#u-6b39e0c410) |
| <a id="u-fc06a93908"></a>L148–152 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | 跳过不可收的地，其余调用 `harvestPlot` 并记下名称与份数。 |  |
| <a id="u-e45e8b9a23"></a>L158–161 | 函数 | 　↳ `E.processQueueList(state)` | 取加工队列，存档里没有时补一个空数组。 | ← [`rescheduleEstimates`](#u-dd56227fba) [`E.processItem`](#u-b5d743c7d0) [`E.tickProcessQueue`](#u-99c0e81d99) |
| <a id="u-dd56227fba"></a>L163–169 | 函数 | 　↳ `rescheduleEstimates(state)` | 从正在生产的第一单起，依次重算后面各单的开始和完成时间。 | → [`E.processQueueList`](#u-e45e8b9a23)<br>← [`E.processItem`](#u-b5d743c7d0) |
| <a id="u-b5d743c7d0"></a>L172–225 | 函数 | 　↳ `E.processItem(state, productId, count, now)` | 把原料排进加工台：队列最多 `PROCESSING.maxJobs` 单，份数不超过库存；原料立刻扣掉，优质、精良标签优先投入并随单 1:1 传给半成品。每份 4 秒，一单在 1 秒到 30 分钟之间；高级占比高的排前面，但不打断正在生产的第一单。 | → [`E.processQueueList`](#u-e45e8b9a23) [`rescheduleEstimates`](#u-dd56227fba)<br>← [`E.processAllQueued`](#u-52fc5dd24b) |
| <a id="u-52fc5dd24b"></a>L228–248 | 函数 | 　↳ `E.processAllQueued(state, now)` | 一键排产：把仓库里所有能加工的原料按高级占比从高到低逐个排进队列，满了就停在已排的批数。 | → [`rank`](#u-3caf6a36d0) [`E.processItem`](#u-b5d743c7d0) |
| <a id="u-6ced8bfc5d"></a>L230–233 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | 挑出有加工去向且仓库里有货的原料。 |  |
| <a id="u-3caf6a36d0"></a>L235–239 | 函数 | 　　↳ `rank(id)` | 一种原料的高级占比，优质算两分、精良算一分，除以库存。 | ← [`E.processAllQueued`](#u-52fc5dd24b) |
| <a id="u-55ec9e1b22"></a>L240 | 回调 | 　　↳ `ids.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-99c0e81d99"></a>L251–276 | 函数 | 　↳ `E.tickProcessQueue(state, now, events)` | 按完成时间逐单结算到当前时刻，离线期间能连续完成多单；半成品和品质标签入库，按份数记庄务「加工」。 | → [`E.processQueueList`](#u-e45e8b9a23) |
| <a id="u-c1332e4ba4"></a>L278–295 | 函数 | 　↳ `E.clearPlot(state, index)` | 清空一块地，连同访客和祈福一起清掉，不退任何钱。 |  |
| <a id="u-5687632cad"></a>L297–306 | 函数 | 　↳ `E.clearPen(state, index)` | 清空一个畜栏，不退幼崽的钱。 |  |
| <a id="u-2802ec4d3e"></a>L308–320 | 函数 | 　↳ `E.clearPond(state, index)` | 清空一口鱼塘并恢复默认水质，不退鱼苗的钱。 |  |
| <a id="u-22f00f0ca5"></a>L323–334 | 函数 | 　↳ `startBuild(state, kind, index, now)` | 按 `EXPAND` 的价格和等级要求开工扩建：扣钱并往 `state.builds` 加一条带完工时间的记录。 | ← [`E.expand`](#u-f096cafa67) |
| <a id="u-f096cafa67"></a>L336–345 | 函数 | 　↳ `E.expand(state, kind, now)` | 扩建田地、畜栏或鱼塘，只认 `plot`、`pen`、`pond`；已有数加施工中的数到上限就拒绝，价格按已扩建次数取。 | → [`startBuild`](#u-22f00f0ca5) |
| <a id="u-194814e98f"></a>L341 | 回调 | 　　↳ `state.builds.filter(fn) callback(b)` | （内联小回调） |  |
| <a id="u-c5835e3a9e"></a>L348–376 | 函数 | 　↳ `E.startUpgrade(state, kind, now)` | 开始一项升级：检查没在施工、没到顶、等级（客栈看评级）和缘元够，然后扣钱并设完工时间。 |  |

### `public/_v024/minigames/pass/farm/js/engine-inn.js` <a id="f-81ee7900c4"></a>

> 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。

- 类型 js · 245 行 · 11,159 字节 · blob `f06a202ee6` · 解析：acorn (module) · 索引单元 12
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-inn.js`](02-backend.md#f-84177ca8d6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cc4cc991a8"></a>L6–245 | 语句 | `(IIFE)()` | 把客栈、庄务奖励、出售和游商的规则挂到 `window.YYZ_ENGINE` 上。 |  |
| <a id="u-7166536e5c"></a>L6–245 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fbbd9ca759"></a>L15–108 | 函数 | 　↳ `E.serveOrder(state, index, now, dishId)` | 给一位等待中的客人上一道菜或配饮。先校验口味范围、食材和本轮同一道菜的次数上限，再扣食材；收入为菜价加小费，按食材品质、客栈评级、老饕和「精细」事件加成，上得越快小费越高。菜和饮料都齐了就进入用餐。 |  |
| <a id="u-8384c2d340"></a>L110–116 | 函数 | 　↳ `E.claimDaily(state)` | 全部庄务完成后领一次额外奖励 `E.TASK_BONUS`。 |  |
| <a id="u-c26588a10f"></a>L119–128 | 函数 | 　↳ `E.claimTask(state, taskKey)` | 领取单项庄务的奖励，必须已完成且没领过。 |  |
| <a id="u-fcbc59c319"></a>L121 | 回调 | 　　↳ `tasks.find(fn) callback(x)` | （内联小回调） |  |
| <a id="u-e4fa62d62d"></a>L130–153 | 函数 | 　↳ `E.sellProduct(state, productId, count)` | 按常价卖出半成品、牧产和水产，原料不收；优质、精良标签先算，按占比加价。 |  |
| <a id="u-11e9e16b29"></a>L156–178 | 函数 | 　↳ `E.rollMerchantOffers(state)` | 生成游商这次的报价：从原料、牧产、水产里不重复地抽 `minOffers`–`maxOffers` 种，价格是常价的 140%–230% 再加 1，每种限量 `stockPerOffer`。 | ← [`E.ensureMerchant`](#u-bf8d310a55) |
| <a id="u-dfc008f2de"></a>L158–161 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | 挑出原料、牧产和水产里有售价的货品。 |  |
| <a id="u-bf8d310a55"></a>L180–209 | 函数 | 　↳ `E.ensureMerchant(state, now)` | 推进游商的到访和离开：到点就来并生成报价，待满 `durationMs` 就走，隔 `intervalMs` 再来；状态有变返回 `true`。 | → [`E.rollMerchantOffers`](#u-11e9e16b29)<br>← [`E.sellToMerchant`](#u-5b5e8970e3) |
| <a id="u-db920e9ff9"></a>L211–213 | 函数 | 　↳ `E.merchantActive(state, now)` | 游商此刻是否在庄里。 | ← [`E.sellToMerchant`](#u-5b5e8970e3) |
| <a id="u-5b5e8970e3"></a>L215–242 | 函数 | 　↳ `E.sellToMerchant(state, productId, count, now)` | 把货卖给游商：份数受库存和剩余额度限制，品质标签按剩余库存裁剪，不另外加价。 | → [`E.ensureMerchant`](#u-bf8d310a55) [`E.merchantActive`](#u-db920e9ff9) |

### `public/_v024/minigames/pass/farm/js/engine-pond.js` <a id="f-8c94478873"></a>

> 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。

- 类型 js · 156 行 · 6,720 字节 · blob `33d1f606df` · 解析：acorn (module) · 索引单元 18
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-pond.js`](02-backend.md#f-08cf591515)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-80616faefb"></a>L6–156 | 语句 | `(IIFE)()` | 把鱼塘和合并养殖页的一键操作挂到 `window.YYZ_ENGINE` 上。 |  |
| <a id="u-52a3d201b3"></a>L6–156 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e5111073e2"></a>L13–15 | 函数 | 　↳ `getPond(state, index)` | 按序号取鱼塘，没有时返回 `null`。 | ← [`E.stockPond`](#u-ab70734c31) [`E.feedPond`](#u-51f475fbc1) [`E.oxygenatePond`](#u-0d9b3ba074) [`harvestPond`](#u-adf38379de) [`E.harvestPond`](#u-d08665e3c5) |
| <a id="u-c733b644d4"></a>L17–19 | 函数 | 　↳ `pondLevel(state)` | 返回当前鱼塘等级。 | ← [`E.stockPond`](#u-ab70734c31) |
| <a id="u-ab70734c31"></a>L21–41 | 函数 | 　↳ `E.stockPond(state, index, speciesId, now)` | 往空塘投鱼苗：检查鱼塘等级和缘元，扣钱并设成熟时间，水质从 90 开始。 | → [`getPond`](#u-e5111073e2) [`pondLevel`](#u-c733b644d4) |
| <a id="u-51f475fbc1"></a>L43–56 | 函数 | 　↳ `E.feedPond(state, index, now)` | 撒食：扣 `CONFIG.feedPondCost`，剩余生长时间缩到 72%，水质加 12；每轮一次。 | → [`getPond`](#u-e5111073e2)<br>← [`E.livestockCareAll`](#u-13bf691470) |
| <a id="u-0d9b3ba074"></a>L58–67 | 函数 | 　↳ `E.oxygenatePond(state, index)` | 增氧：扣 `CONFIG.oxygenCost`，水质加 25；已到 96 就不用。记庄务「撒食增氧」。 | → [`getPond`](#u-e5111073e2) |
| <a id="u-adf38379de"></a>L69–98 | 函数 | 　↳ `harvestPond(state, index, now)` | 真正起一口塘：按鱼种的各项产出逐个入仓，加鱼塘经验、记庄务并清空鱼塘；没长成返回 `null`。 | → [`getPond`](#u-e5111073e2)<br>← [`E.harvestPond`](#u-d08665e3c5) [`E.harvestAllPonds`](#u-2629b0160b) |
| <a id="u-eba22cade6"></a>L77–93 | 回调 | 　　↳ `Object.keys(species.yield).forEach(fn) callback(id)` | 算一种产出的份数：按鱼塘升级和天气季节修正，鳞肉在水质低于 60 时少一份、不低于 90 时多一份，入仓后拼提示文字。 |  |
| <a id="u-d08665e3c5"></a>L100–106 | 函数 | 　↳ `E.harvestPond(state, index, now)` | 起一口塘，没鱼或没长成时返回提示。 | → [`getPond`](#u-e5111073e2) [`harvestPond`](#u-adf38379de)<br>← [`E.livestockHarvestAll`](#u-ba30915a62) |
| <a id="u-2629b0160b"></a>L108–118 | 函数 | 　↳ `E.harvestAllPonds(state, now)` | 起所有长成的鱼塘，提示里列出每塘的产出。 | → [`harvestPond`](#u-adf38379de) |
| <a id="u-fd1f9c4639"></a>L110–115 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, index)` | 对长成的塘调用 `harvestPond` 并收集文字。 |  |
| <a id="u-13bf691470"></a>L121–133 | 函数 | 　↳ `E.livestockCareAll(state, now)` | 一键照料：给饿着的栏喂食、清扫洁净度低于 70 的栏、给没撒过食的塘撒食；玉米或缘元不够的自动跳过。 | → [`E.feedPond`](#u-51f475fbc1) |
| <a id="u-188e6ac3e7"></a>L123–126 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | 对一个畜栏依次尝试喂食和清扫，成功才计数。 |  |
| <a id="u-549f86747d"></a>L127–129 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | 给正在生长且没撒过食的塘撒食，成功才计数。 |  |
| <a id="u-ba30915a62"></a>L135–153 | 函数 | 　↳ `E.livestockHarvestAll(state, now)` | 一键收取所有可收的畜栏和鱼塘，返回各收了几处。 | → [`E.harvestPond`](#u-d08665e3c5) |
| <a id="u-d5b8a9b81f"></a>L137–142 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | 对可收取的畜栏调用 `E.collectPen`。 |  |
| <a id="u-9ccb83faa7"></a>L144–149 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | 对可起网的鱼塘调用 `E.harvestPond`。 |  |

### `public/_v024/minigames/pass/farm/js/engine-ranch.js` <a id="f-ebb9d9d8fd"></a>

> 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。

- 类型 js · 139 行 · 5,885 字节 · blob `267d1bf5d5` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-ranch.js`](02-backend.md#f-17c9d52cc8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-22d8f29898"></a>L5–139 | 语句 | `(IIFE)()` | 把牧场的规则挂到 `window.YYZ_ENGINE` 上。 |  |
| <a id="u-e81b7a9235"></a>L5–139 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-413bf8b7a9"></a>L11–13 | 函数 | 　↳ `getPen(state, index)` | 按序号取畜栏，没有时返回 `null`。 | ← [`collectPen`](#u-b119c0d89c) [`E.feedPen`](#u-8aab75034a) [`E.collectPen`](#u-7c976b32a3) [`E.cleanPen`](#u-15b3a8f324) |
| <a id="u-b119c0d89c"></a>L15–35 | 函数 | 　↳ `collectPen(state, index)` | 真正收一栏：产量按牧场升级和天气季节修正，洁净度低于 60 少收一份，分品质入仓、加牧场经验，之后回到待喂食、洁净度减 8；不可收时返回 `null`。 | → [`getPen`](#u-413bf8b7a9)<br>← [`E.collectPen`](#u-7c976b32a3) [`E.collectAllPens`](#u-abdf3a0f2d) |
| <a id="u-20dfa66508"></a>L37–46 | 函数 | 　↳ `gainText(r)` | 把收取结果拼成提示文字，栏舍脏时说明少收了一份。 | ← [`E.collectPen`](#u-7c976b32a3) |
| <a id="u-8aab75034a"></a>L48–75 | 函数 | 　↳ `E.feedPen(state, index, now)` | 喂一栏：扣玉米（先用无标签的，再用精良、优质）、设出产时间、洁净度加 25，记庄务「喂食」。 | → [`getPen`](#u-413bf8b7a9) |
| <a id="u-7c976b32a3"></a>L77–83 | 函数 | 　↳ `E.collectPen(state, index)` | 收取一栏，空着或还没出产时返回提示。 | → [`getPen`](#u-413bf8b7a9) [`collectPen`](#u-b119c0d89c) [`gainText`](#u-20dfa66508) |
| <a id="u-15b3a8f324"></a>L85–92 | 函数 | 　↳ `E.cleanPen(state, index)` | 把一栏的洁净度恢复到 100，记庄务「清扫」。 | → [`getPen`](#u-413bf8b7a9) |
| <a id="u-abdf3a0f2d"></a>L94–104 | 函数 | 　↳ `E.collectAllPens(state)` | 收取所有可收的畜栏，提示里列出产出。 | → [`collectPen`](#u-b119c0d89c) |
| <a id="u-acb1fa6848"></a>L96–101 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, index)` | 对可收取的栏调用 `collectPen` 并记下名称与份数。 |  |
| <a id="u-c1718efd1a"></a>L106–117 | 函数 | 　↳ `E.cleanAllPens(state)` | 把所有不干净的栏恢复到 100，按栏数记庄务。 |  |
| <a id="u-dbdc44ceda"></a>L108–113 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen)` | 洁净度不满的栏设为 100 并计数。 |  |
| <a id="u-8d4fef422b"></a>L119–136 | 函数 | 　↳ `E.buyAnimal(state, animalId)` | 买幼崽放进第一个空栏：检查牧场等级、空位和缘元，入栏后是待喂食状态。 |  |
| <a id="u-6a82351f97"></a>L124 | 回调 | 　　↳ `state.pens.findIndex(fn) callback(pen)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/engine-state.js` <a id="f-ecb0ed234b"></a>

> 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件，只用来算倒计时和加成。

- 类型 js · 818 行 · 32,947 字节 · blob `fd44939c6d` · 解析：acorn (module) · 索引单元 82
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 内容完全相同的副本：[`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ccaf15cf95"></a>L6–818 | 语句 | `(IIFE)()` | 农庄引擎的基础部分：建立 `window.YYZ_ENGINE`，挂上存档、庄务、天气、客人点单和时间推进的函数。 |  |
| <a id="u-6eacd9ab0d"></a>L6–818 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ed1dfb689c"></a>L17–20 | 函数 | 　↳ `E.dayKey(ts)` | 返回庄务日期的键，按本地时间每天 04:00 换日；服务端的 `loadEngine` 会换成北京时间的算法。 | ← [`E.ensureDaily`](#u-1ec34f38d0) |
| <a id="u-577af6e722"></a>L23–30 | 函数 | 　↳ `seedOf(str)` | 把字符串散列成 32 位种子（FNV-1a）。 | ← [`E.dayRandom`](#u-171b983ff1) [`E.rollDailyClimate`](#u-d7e7deac50) |
| <a id="u-8a48682d53"></a>L31–39 | 函数 | 　↳ `mulberry(seed)` | 用种子建一个确定性随机数生成器（mulberry32）。 | ← [`E.dayRandom`](#u-171b983ff1) |
| <a id="u-e634d832d5"></a>L33–38 | 回调 | 　　↳ `(returned fn)()` | 返回下一个 0–1 的伪随机数。 |  |
| <a id="u-171b983ff1"></a>L40–42 | 函数 | 　↳ `E.dayRandom(key, salt)` | 按日期键和用途取一个确定性随机数生成器，同一天所有人抽到一样的结果。 | → [`mulberry`](#u-8a48682d53) [`seedOf`](#u-577af6e722)<br>← [`E.rollDailyTasks`](#u-3c966df104) [`E.rollDailyClimate`](#u-d7e7deac50) |
| <a id="u-5cf174f88b"></a>L45–47 | 函数 | 　↳ `E.product(id)` | 按编号取货品，只认 `PRODUCTS` 自己的键，否则返回 `null`，防止传入 `__proto__` 之类。 |  |
| <a id="u-6afe6bf7f6"></a>L50–53 | 函数 | 　↳ `E.toCount(value)` | 把玩家传来的份数变成正整数，不合格的一律按 1。 |  |
| <a id="u-2c66b36d18"></a>L55–57 | 函数 | 　↳ `E.addItem(state, id, count)` | 给仓库里的一种货加份数。 | ← [`E.addGain`](#u-783393a986) |
| <a id="u-189ba852df"></a>L59–64 | 函数 | 　↳ `E.hasItems(state, need)` | 仓库是否够一份需求表。 | ← [`E.hasNeed`](#u-f328073014) |
| <a id="u-db74326cd7"></a>L67–69 | 函数 | 　↳ `E.mutantCount(state, id)` | 某种变异材料的数量。 | ← [`E.hasNeed`](#u-f328073014) |
| <a id="u-f328073014"></a>L71–79 | 函数 | 　↳ `E.hasNeed(state, dish)` | 能不能做这道菜：普通食材和变异材料都要够。 | → [`E.hasItems`](#u-189ba852df) [`E.mutantCount`](#u-db74326cd7)<br>← [`E.makeableDishes`](#u-e784b79e99) [`E.makeableFoods`](#u-5e19345083) [`E.makeableDrinks`](#u-a8e4fc7e1f) |
| <a id="u-3a19c25e28"></a>L81–102 | 函数 | 　↳ `E.takeNeed(state, dish)` | 做菜时扣食材，优质、精良先用；返回用掉的份数和按占比算出的品质加成百分比。 |  |
| <a id="u-c760decaa9"></a>L105–115 | 函数 | 　↳ `E.qualitySplit(total, rand)` | 把一批收成逐份掷成普通、精良、优质，大约是 70%、22%、8%。 | ← [`E.addGain`](#u-783393a986) |
| <a id="u-783393a986"></a>L118–136 | 函数 | 　↳ `E.addGain(state, id, total, rareBonusPct)` | 收成入仓：加库存、记品质标签，再按 `CONFIG.mutationChance` 加稀有加成独立判一次变异，成功时多给一些变异材料。 | → [`E.qualitySplit`](#u-c760decaa9) [`E.addItem`](#u-2c66b36d18) |
| <a id="u-6da16b237c"></a>L139–147 | 函数 | 　↳ `E.climate(state)` | 把当天天气和季节的作物、畜产、稀有修正相加。 |  |
| <a id="u-a6047bc6ca"></a>L150–160 | 函数 | 　↳ `E.upgradeBonus(state, kind)` | 累加某项升级到当前等级为止的产量和稀有加成。 |  |
| <a id="u-90be24b268"></a>L162–164 | 函数 | 　↳ `E.emptyPlot()` | 一块空地的初始字段。 | ← [`E.createInitialState`](#u-2f56000ea4) [`E.tick`](#u-d994896132) |
| <a id="u-ba1b0063f8"></a>L166–168 | 函数 | 　↳ `E.emptyPen(id)` | 一个空畜栏的初始字段。 | ← [`E.createInitialState`](#u-2f56000ea4) [`E.tick`](#u-d994896132) |
| <a id="u-e9fafcc184"></a>L170–172 | 函数 | 　↳ `E.emptyPond(id)` | 一口空鱼塘的初始字段，水质 90。 | ← [`E.tick`](#u-d994896132) |
| <a id="u-3c966df104"></a>L178–199 | 函数 | 　↳ `E.rollDailyTasks(key)` | 抽当天的庄务：四件容易、两件中等，一成概率把最后一件换成困难的；按日期确定，所有人一样。 | → [`E.dayRandom`](#u-171b983ff1) [`pick`](#u-418be9791e)<br>← [`E.ensureDaily`](#u-1ec34f38d0) |
| <a id="u-27d60caa13"></a>L181 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-ad251654f1"></a>L182 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-ebbdae1026"></a>L183 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-418be9791e"></a>L184–191 | 函数 | 　　↳ `pick(arr, n)` | 从列表里不重复地抽 `n` 件。 | ← [`E.rollDailyTasks`](#u-3c966df104) |
| <a id="u-326b38f67b"></a>L196–198 | 回调 | 　　↳ `chosen.map(fn) callback(t)` | 把庄务定义转成存档里的记录，进度从 0 开始，奖励按难度取 `E.TASK_REWARD`。 |  |
| <a id="u-d7e7deac50"></a>L201–217 | 函数 | 　↳ `E.rollDailyClimate(key)` | 算当天的季节和天气：季节每 `CONFIG.seasonDays` 天轮换，天气按日期确定性抽取。 | → [`E.dayRandom`](#u-171b983ff1) [`seedOf`](#u-577af6e722)<br>← [`E.ensureDaily`](#u-1ec34f38d0) |
| <a id="u-29967495a8"></a>L219–229 | 函数 | 　↳ `E.tasks(state)` | 把当天庄务转成界面用的列表，带进度、是否完成和是否已领。 | ← [`E.allTasksDone`](#u-1f685c612b) |
| <a id="u-9a1ce74c87"></a>L221–228 | 回调 | 　　↳ `(daily.tasks \|\| []).map(fn) callback(t)` | 单件庄务的显示数据，进度不超过目标。 |  |
| <a id="u-1f685c612b"></a>L231–234 | 函数 | 　↳ `E.allTasksDone(state)` | 当天庄务是否全部完成。 | → [`E.tasks`](#u-29967495a8) |
| <a id="u-24815dc0a6"></a>L233 | 回调 | 　　↳ `list.every(fn) callback(t)` | （内联小回调） |  |
| <a id="u-0a9185dd1c"></a>L236–247 | 函数 | 　↳ `E.progressTask(state, key, n)` | 给某件庄务加进度，不超过目标；没有这件或已满时返回 0。 | ← [`E.tick`](#u-d994896132) |
| <a id="u-d78e9bd898"></a>L249–254 | 函数 | 　↳ `E.plotStatus(p, now)` | 一块地的状态：`empty`、`issue`、`ready` 或 `growing`。 |  |
| <a id="u-c69b3b2926"></a>L256–260 | 函数 | 　↳ `E.plotRemaining(p, now)` | 一块地离成熟还有多少毫秒；出了问题时按停下那一刻算，不再减少。 | ← [`E.plotProgress`](#u-486a84597f) |
| <a id="u-9ceb124b18"></a>L263–295 | 函数 | 　↳ `E.settlePlotIssueState(p, now, events, index)` | 推进一块地的问题：到点就让问题出现并停止生长，成熟之后不再触发；存档里停在 0 秒的异常问题直接解除，最后标记是否已成熟。有变化返回 `true`。 | ← [`E.hydrate`](#u-d90d3b5b0d) [`E.tick`](#u-d994896132) |
| <a id="u-486a84597f"></a>L297–302 | 函数 | 　↳ `E.plotProgress(p, now)` | 一块地的生长进度，0 到 1。 | → [`E.plotRemaining`](#u-c69b3b2926) |
| <a id="u-44e29a5b61"></a>L304–308 | 函数 | 　↳ `E.orderRemaining(order, now)` | 客人当前阶段的剩余时间：等待时是耐心，用餐时是吃完的时间。 | ← [`E.orderProgress`](#u-3f97c4f220) |
| <a id="u-3f97c4f220"></a>L310–314 | 函数 | 　↳ `E.orderProgress(order, now)` | 客人当前阶段剩余时间的占比，用来画进度条。 | → [`E.orderRemaining`](#u-44e29a5b61) |
| <a id="u-9a000407db"></a>L316–329 | 函数 | 　↳ `E.feedBatch(state, now)` | 按经过的时间降低鱼塘水质，有变化返回 `true`。 | ← [`E.hydrate`](#u-d90d3b5b0d) [`E.tick`](#u-d994896132) |
| <a id="u-4177b2bc4d"></a>L318–327 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | 每过一个 `CONFIG.waterTickMs` 水质减 1，最低 35。 |  |
| <a id="u-a8a00282c6"></a>L332–351 | 函数 | 　↳ `E.makeOrder(slot, spec, now)` | 由点单要求生成一位在座客人的记录，耐心从现在开始计。 | ← [`E.fillSlot`](#u-220063802c) |
| <a id="u-d12fa9f290"></a>L354–356 | 函数 | 　↳ `E.isDrink(dish)` | 是否是饮料：带 `drink` 标记或分类为「饮品」。 | ← [`E.makeableFoods`](#u-5e19345083) [`E.makeableDrinks`](#u-a8e4fc7e1f) |
| <a id="u-e784b79e99"></a>L359–361 | 函数 | 　↳ `E.makeableDishes(state)` | 当前食材能做的所有菜和饮料。 | → [`E.hasNeed`](#u-f328073014)<br>← [`E.rollOrderSpec`](#u-f51f722967) |
| <a id="u-81b7909065"></a>L360 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-5e19345083"></a>L363–365 | 函数 | 　↳ `E.makeableFoods(state)` | 当前食材能做的菜，不含饮料。 | → [`E.isDrink`](#u-d12fa9f290) [`E.hasNeed`](#u-f328073014)<br>← [`E.rollOrderSpec`](#u-f51f722967) [`E.startBatch`](#u-c6234f259f) |
| <a id="u-7e94974440"></a>L364 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-a8e4fc7e1f"></a>L367–369 | 函数 | 　↳ `E.makeableDrinks(state)` | 当前食材能做的饮料。 | → [`E.isDrink`](#u-d12fa9f290) [`E.hasNeed`](#u-f328073014)<br>← [`E.rollOrderSpec`](#u-f51f722967) |
| <a id="u-fe4bfaf344"></a>L368 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-9d13f1fbc8"></a>L372–387 | 函数 | 　↳ `E.pickWeightedDish(list, r, counts)` | 按菜品 `weight` 加权抽一道，本轮已经抽到过的降权。 | → [`w`](#u-c5838aa2f2)<br>← [`E.rollOrderSpec`](#u-f51f722967) |
| <a id="u-c5838aa2f2"></a>L373–378 | 函数 | 　　↳ `w(d)` | 一道菜的抽取权重：基础权重除以（1 加出现次数的两倍）。 | ← [`E.pickWeightedDish`](#u-9d13f1fbc8) |
| <a id="u-f51f722967"></a>L389–444 | 函数 | 　↳ `E.rollOrderSpec(state, rand, counts)` | 生成一位客人的要求，只围绕现在做得出来的菜：可能指定品类或某种食材，小概率是老饕（要多道、要精细或没耐心），并有 `INN.drinkChance` 的概率配一杯饮料；一道都做不出时返回 `null`。 | → [`E.makeableFoods`](#u-5e19345083) [`E.makeableDishes`](#u-e784b79e99) [`E.pickWeightedDish`](#u-9d13f1fbc8) [`E.innBonus`](#u-aa13834206) [`E.makeableDrinks`](#u-a8e4fc7e1f)<br>← [`E.startBatch`](#u-c6234f259f) |
| <a id="u-be5751a2a9"></a>L447–451 | 函数 | 　↳ `E.dishMatchesPref(dish, pref)` | 一道菜是否合客人的口味：没有要求、品类相同或含指定食材。 |  |
| <a id="u-a1edb06f22"></a>L453–455 | 函数 | 　↳ `E.initialOrders(now)` | 初始客人列表，固定为空，要点「开始营业」才来人。 |  |
| <a id="u-026184ffa8"></a>L457–459 | 函数 | 　↳ `E.minDishesToOpen()` | 开张至少需要几道能做的菜，默认 5。 | ← [`E.startBatch`](#u-c6234f259f) |
| <a id="u-3836e25067"></a>L461–467 | 函数 | 　↳ `E.batchDishCap(state)` | 一轮营业里同一道菜最多能上几次，按客人数的 35% 向上取整，至少 3 次。 |  |
| <a id="u-c6234f259f"></a>L469–493 | 函数 | 　↳ `E.startBatch(state, now)` | 开始一轮营业：上一轮要已结束，能做的菜要够数；随机定 10–15 位客人，全部要求先排好，再把客位坐满。 | → [`E.makeableFoods`](#u-5e19345083) [`E.minDishesToOpen`](#u-026184ffa8) [`E.rollOrderSpec`](#u-f51f722967) [`E.innSlots`](#u-eb414340fe) [`E.fillSlot`](#u-220063802c) |
| <a id="u-eb414340fe"></a>L495–500 | 函数 | 　↳ `E.innSlots(state)` | 当前客位数，客栈升级后变多。 | ← [`E.startBatch`](#u-c6234f259f) |
| <a id="u-aa13834206"></a>L502–513 | 函数 | 　↳ `E.innBonus(state)` | 累加客栈升级带来的耐心、小费和老饕概率加成。 | ← [`E.rollOrderSpec`](#u-f51f722967) [`E.fillSlot`](#u-220063802c) |
| <a id="u-220063802c"></a>L515–532 | 函数 | 　↳ `E.fillSlot(state, slot, now)` | 从队伍里叫下一位客人坐到指定客位，尽量不和在座的人重复，耐心按客栈升级延长；没人排队就空出客位。 | → [`E.innBonus`](#u-aa13834206) [`E.makeOrder`](#u-a8a00282c6)<br>← [`E.startBatch`](#u-c6234f259f) [`E.tick`](#u-d994896132) |
| <a id="u-041d7496de"></a>L522–524 | 回调 | 　　↳ `state.orders.forEach(fn) callback(o, i)` | 记下其他客位上还没离开的客人编号。 |  |
| <a id="u-1406798c46"></a>L525 | 回调 | 　　↳ `D.CUSTOMERS.filter(fn) callback(c)` | （内联小回调） |  |
| <a id="u-77aac63fcb"></a>L534–537 | 函数 | 　↳ `E.batchFinished(state)` | 本轮是否已接待完但仍标着营业中。 |  |
| <a id="u-2c7d183b22"></a>L540–543 | 函数 | 　↳ `E.upgradeDef(kind, level)` | 取某项升级指定等级的定义，没有时返回 `null`。 |  |
| <a id="u-f077c8dbd2"></a>L542 | 回调 | 　　↳ `list.find(fn) callback(u)` | （内联小回调） |  |
| <a id="u-2f56000ea4"></a>L545–590 | 函数 | 　↳ `E.createInitialState(now)` | 生成一座新农庄：带几块种着东西的地、几样存货和养着的牲口鱼群，缘元为 `CONFIG.startYuan`（服务端会换成玩家自己的余额）。 | → [`E.emptyPlot`](#u-90be24b268) [`E.emptyPen`](#u-ba1b0063f8) [`E.ensureDaily`](#u-1ec34f38d0)<br>← [`E.hydrate`](#u-d90d3b5b0d) |
| <a id="u-1ec34f38d0"></a>L592–625 | 函数 | 　↳ `E.ensureDaily(state, now)` | 换日时重抽庄务、天气和季节并重置营业批次；同时补齐存档里缺少的字段。 | → [`E.dayKey`](#u-ed1dfb689c) [`E.rollDailyClimate`](#u-d7e7deac50) [`E.rollDailyTasks`](#u-3c966df104)<br>← [`E.createInitialState`](#u-2f56000ea4) [`E.hydrate`](#u-d90d3b5b0d) |
| <a id="u-a67407897c"></a>L627–646 | 函数 | 　↳ `E.levels(state)` | 算出农场、牧场、鱼塘的等级与经验进度，以及客栈评级。 |  |
| <a id="u-2500cb0798"></a>L630–643 | 回调 | 　　↳ `['farm', 'ranch', 'pond'].forEach(fn) callback(key)` | 按一条线的经验和门槛算等级、本级起点、下一级和进度。 |  |
| <a id="u-d90d3b5b0d"></a>L648–674 | 函数 | 　↳ `E.hydrate(raw, now)` | 网页端拿到存档后的整理：不合格就新建一座，否则补字段并把田地、栏、塘和加工推进到现在。 | → [`E.createInitialState`](#u-2f56000ea4) [`E.ensureDaily`](#u-1ec34f38d0) [`E.settlePlotIssueState`](#u-9ceb124b18) [`E.feedBatch`](#u-9a000407db) |
| <a id="u-fbcad9e1bd"></a>L655–657 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | 推进一块地的问题和成熟标记，不记事件。 |  |
| <a id="u-1cd30ee56f"></a>L659–661 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p)` | 到点的畜栏改为可收取。 |  |
| <a id="u-588b818715"></a>L663–665 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | 到点的鱼塘改为可起网。 |  |
| <a id="u-05bebbab3a"></a>L677–699 | 函数 | 　↳ `E.settleBatchPenalty(state, b)` | 一轮营业结束时按流失客人的比例扣掉部分收入并降低客栈口碑，缘元不会扣到负数，每轮只结算一次。 | ← [`E.tick`](#u-d994896132) |
| <a id="u-d994896132"></a>L701–815 | 函数 | 　↳ `E.tick(state, now)` | 把整座农庄推进到 `now`：田地、畜栏、鱼塘、扩建、升级、水质、加工、游商和客人依次结算，返回是否有变化和给玩家看的事件。 | → [`E.settlePlotIssueState`](#u-9ceb124b18) [`E.emptyPlot`](#u-90be24b268) [`E.emptyPen`](#u-ba1b0063f8) [`E.emptyPond`](#u-e9fafcc184) [`E.feedBatch`](#u-9a000407db) [`E.fillSlot`](#u-220063802c) …+2 |
| <a id="u-aa86716dd3"></a>L705–712 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | 推进一块地，刚成熟时记一条事件。 |  |
| <a id="u-53b120cfe8"></a>L714–720 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p, index)` | 畜栏到点改为可收取并记事件。 |  |
| <a id="u-7af0b25927"></a>L722–728 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p, index)` | 鱼塘到点改为可起网并记事件。 |  |
| <a id="u-b56698537e"></a>L749–761 | 回调 | 　　↳ `['field', 'ranch', 'pond', 'inn'].forEach(fn) callback(kind)` | 升级到点就加一级并记事件，计时器异常时清零。 |  |
| <a id="u-172ea5b00d"></a>L773–811 | 回调 | 　　↳ `state.orders.forEach(fn) callback(order, slot)` | 推进一位客人：耐心耗尽或吃完就离席，隔 `CONFIG.nextGuestMs` 叫下一位；全部走完时结束本轮并结算流失。 |  |
| <a id="u-ccfabb0aaf"></a>L793 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |
| <a id="u-7f44c86d3c"></a>L794 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-farm.js` <a id="f-bdf962131f"></a>

> 农场页：选种、田块、施肥照料、收获、扩建和田地升级。

- 类型 js · 77 行 · 4,306 字节 · blob `281d060d20` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-854c0947ac"></a>L4–77 | 语句 | `(IIFE)()` | 农场页的闭包，定义田块卡片和整页渲染。 |  |
| <a id="u-4628c105d8"></a>L4–77 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-927c783af3"></a>L16–21 | 函数 | 　↳ `blessing(plot)` | 田块上的祈福说明：这茬有朋友摘过菜，写访客人数和下一茬增产多少；否则写这一茬已有的增产；都没有返回空。 | ← [`plotCard`](#u-d503b704a6) |
| <a id="u-58f953e5fc"></a>L18 | 回调 | 　　↳ `visitors.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-d503b704a6"></a>L23–48 | 函数 | 　↳ `plotCard(plot, index, now, seed)` | 画一块田：空地显示会种下什么和播种价钱；种了的按生长、出毛病、成熟给出倒计时、进度条和施肥、处理或收获按钮，右上角可以清理。 | → [`blessing`](#u-927c783af3)<br>← [`U.farm`](#u-3d1c8f5ca7) |
| <a id="u-c4726cd4c7"></a>L37 | 函数 | 　　↳ `ready()` | 成熟的田给「收获」按钮。 |  |
| <a id="u-b12dcbae43"></a>L38 | 函数 | 　　↳ `issue()` | 出了毛病的田给对应的除草、杀虫或浇水按钮。 |  |
| <a id="u-85ac3ac96c"></a>L39 | 函数 | 　　↳ `growing()` | 还在长的田给「施肥」按钮，这一茬施过就点不了。 |  |
| <a id="u-3d1c8f5ca7"></a>L50–76 | 函数 | 　↳ `U.farm(state, ui)` | 画农场页：海报、种子选择条、田垄网格（最后一格是扩建）和田地升级；选中的种子没解锁时换回第一种。 | → [`plotCard`](#u-d503b704a6) |
| <a id="u-4258b20e2f"></a>L57–63 | 回调 | 　　↳ `D.CROPS.map(fn) callback(crop)` | 画一张种子卡：图、名字、长多久和收几份、价钱；等级不够时写几级解锁并点不了。 |  |
| <a id="u-26302fe10c"></a>L65 | 回调 | 　　↳ `state.plots.map(fn) callback(plot, index)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-friends.js` <a id="f-3c971efc14"></a>

> 画好友页、串门摘菜页和收件箱，头像和名字都经过转义。

- 类型 js · 91 行 · 6,378 字节 · blob `91bc577d1d` · 解析：acorn (module) · 索引单元 18
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/farm/js/ui-modals.js`](#f-e86196e316)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5af0b0e30b"></a>L4–91 | 语句 | `(IIFE)()` | 好友页、串门页和收件箱的闭包。 |  |
| <a id="u-5ca6ce50b5"></a>L4–91 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9a3d91b725"></a>L12–16 | 函数 | 　↳ `avatar(name, token)` | 头像：先显示名字首字，有上传头像就盖在上面，图片坏了自动移除。 | ← [`friendRow`](#u-3b8474ba53) [`U.inbox`](#u-2340daa80a) |
| <a id="u-94c756cad7"></a>L18 | 函数 | 　↳ `when(ms)` | 把时间写成「月/日 时:分」，没有时间返回空。 | ← [`U.inbox`](#u-2340daa80a) |
| <a id="u-3b8474ba53"></a>L20–28 | 函数 | 　↳ `friendRow({ id, label, avatar: token }, mode)` | 画一行好友或申请，按类型给出串门删除、同意拒绝或撤回按钮。 | → [`avatar`](#u-9a3d91b725)<br>← [`list`](#u-7b9718c83a) |
| <a id="u-25feed4302"></a>L21 | 函数 | 　　↳ `act(text, action, kind)` | 生成带对方玩家号的按钮。 | ← [`friend`](#u-2bf7f76a47) [`incoming`](#u-1d6b4c475d) [`outgoing`](#u-028f8bbd2a) |
| <a id="u-2bf7f76a47"></a>L23 | 函数 | 　　↳ `friend()` | 好友：去串门、删除。 | → [`act`](#u-25feed4302) |
| <a id="u-1d6b4c475d"></a>L24 | 函数 | 　　↳ `incoming()` | 收到的申请：同意、拒绝。 | → [`act`](#u-25feed4302) |
| <a id="u-028f8bbd2a"></a>L25 | 函数 | 　　↳ `outgoing()` | 发出的申请：写明等对方同意，可以撤回。 | → [`act`](#u-25feed4302) |
| <a id="u-142993b5d9"></a>L31–46 | 函数 | 　↳ `visitCard(plot, owner, now)` | 画朋友田里的一块地：成熟、没摘过、访客没满才有「摘」按钮，否则说明为什么摘不了。 | ← [`visitPage`](#u-4ab43fd6b4) |
| <a id="u-420bf11732"></a>L38 | 回调 | 　　↳ `visitors.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4ab43fd6b4"></a>L48–57 | 函数 | 　↳ `visitPage({ owner, levels, plots })` | 画串门页：对方的名字和等级、田块网格和返回好友的按钮。 | → [`visitCard`](#u-142993b5d9)<br>← [`U.friends`](#u-b660df073c) |
| <a id="u-d501e746a8"></a>L55 | 回调 | 　　↳ `plots.map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-b660df073c"></a>L59–76 | 函数 | 　↳ `U.friends(state, ui)` | 画好友页：我的农庄号和加好友、新申请、已发出、好友列表和摘菜记录入口；列表还没读到时写明；正在串门时改画 `visitPage`。 | → [`visitPage`](#u-4ab43fd6b4) [`list`](#u-7b9718c83a) |
| <a id="u-7b9718c83a"></a>L67 | 函数 | 　　↳ `list(title, rows, mode)` | 画一组好友或申请的面板，没有人就不画。 | → [`friendRow`](#u-3b8474ba53)<br>← [`U.friends`](#u-b660df073c) |
| <a id="u-7c32a8aaca"></a>L67 | 回调 | 　　　↳ `rows.map(fn) callback(row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2340daa80a"></a>L78–90 | 函数 | 　↳ `U.inbox(state, ui)` | 画收件箱抽屉，列出谁摘了哪块田的什么、留下多少祈福；没有消息时显示空状态。 | → [`avatar`](#u-9a3d91b725) [`when`](#u-94c756cad7) |
| <a id="u-daa4e61643"></a>L80–85 | 回调 | 　　↳ `items.map(fn) callback(item)` | 画收件箱的一条：头像、名字、内容、时间和摘走的份数，没读过的带标记。 |  |

### `public/_v024/minigames/pass/farm/js/ui-inn.js` <a id="f-a36b20c172"></a>

> 客栈页：营业、客人点单和上菜、菜单、客栈升级。

- 类型 js · 99 行 · 6,509 字节 · blob `b532127848` · 解析：acorn (module) · 索引单元 18
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-24b2f9e2db"></a>L4–99 | 语句 | `(IIFE)()` | 客栈页的闭包，定义点单、客位、营业批次、升级和整页渲染。 |  |
| <a id="u-7e163e7065"></a>L4–99 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-97f54e8729"></a>L14–17 | 函数 | 　↳ `needText(dish)` | 把一道菜要的材料写成「名字×数量」，变异材料也写上。 | ← [`menuCard`](#u-666612e401) |
| <a id="u-68b2d8764d"></a>L15 | 回调 | 　　↳ `Object.entries(dish.need).map(fn) callback([id, n])` | （内联小回调） |  |
| <a id="u-e2840f6b6a"></a>L16 | 回调 | 　　↳ `Object.entries(dish.needMutant \|\| {}).map(fn) callback([id, n])` | （内联小回调） |  |
| <a id="u-379f04dc9f"></a>L20–30 | 函数 | 　↳ `dishButtons(state, dishes, index)` | 生成能上的菜的按钮，营业时角上写本轮已上几份、最多几份，上满了点不了。 | ← [`orderMenu`](#u-1e241b2126) |
| <a id="u-03f2ee3913"></a>L23–29 | 回调 | 　　↳ `dishes.map(fn) callback(dish)` | 画一个上菜按钮：图、名字、价钱和本轮已上的份数。 |  |
| <a id="u-1e241b2126"></a>L32–40 | 函数 | 　↳ `orderMenu(state, order, index)` | 画一位客人能选的菜和饮料：只列合口味、料够的；缺哪样就写出来并给「去加工」按钮。 | → [`dishButtons`](#u-379f04dc9f)<br>← [`guestCard`](#u-1757361a9b) |
| <a id="u-4a9a5bbe6c"></a>L33 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(dish)` | （内联小回调） |  |
| <a id="u-a0c7f1432d"></a>L34 | 回调 | 　　↳ `E.makeableDrinks(state).filter(fn) callback(dish)` | （内联小回调） |  |
| <a id="u-1757361a9b"></a>L42–60 | 函数 | 　↳ `guestCard(state, order, index, now)` | 画一桌：空桌、等上菜（口味、要几道、耐心倒计时和可选的菜）或正在用餐（付多少、还要多久）。 | → [`orderMenu`](#u-1e241b2126)<br>← [`U.inn`](#u-90470c2468) |
| <a id="u-82cdbb3fb8"></a>L62–77 | 函数 | 　↳ `shiftPanel(state)` | 画营业横条：营业中显示接待和走掉的人数；没开张时写上一轮结果或还差几道菜，够了给「开始营业」，不够给「去备料」。 | ← [`U.inn`](#u-90470c2468) |
| <a id="u-666612e401"></a>L79–83 | 函数 | 　↳ `menuCard(state, dish)` | 画菜单里的一道菜：图、材料、价钱，料不够的变淡并标「缺料」。 | → [`needText`](#u-97f54e8729)<br>← [`U.inn`](#u-90470c2468) |
| <a id="u-90470c2468"></a>L85–98 | 函数 | 　↳ `U.inn(state)` | 画客栈页：海报、营业横条、出餐口的各桌客人、菜单和客栈升级。 | → [`guestCard`](#u-1757361a9b) [`shiftPanel`](#u-82cdbb3fb8) [`menuCard`](#u-666612e401) |
| <a id="u-2e2c11f432"></a>L88 | 回调 | 　　↳ `D.RATINGS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ceade6cb54"></a>L89 | 回调 | 　　↳ `Array.from({ length: E.innSlots(state) }) callback(_, index)` | （内联小回调） |  |
| <a id="u-0c881533aa"></a>L90 | 回调 | 　　↳ `state.orders.filter(fn) callback(order)` | （内联小回调） |  |
| <a id="u-bf0d1b5db3"></a>L96 | 回调 | 　　↳ `D.DISHES.map(fn) callback(dish)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-modals.js` <a id="f-e86196e316"></a>

> 抽屉外壳、仓库（含游商收购）和玩法手册。

- 类型 js · 80 行 · 5,464 字节 · blob `fe629188ed` · 解析：acorn (module) · 索引单元 16
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/farm/js/ui-friends.js`](#f-3c971efc14)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d015fd2122"></a>L4–80 | 语句 | `(IIFE)()` | 弹层的闭包：抽屉外壳、仓库和玩法手册。 |  |
| <a id="u-ceb1274b13"></a>L4–80 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7e72ec2e75"></a>L13–19 | 函数 | 　↳ `U.sheet({ title, meta, body, wide = false })` | 抽屉外壳：标题、说明、关闭按钮和可滚动的正文；仓库、收件箱和手册共用。 | ← [`U.warehouse`](#u-fdce52294f) [`U.guide`](#u-8795d13443) |
| <a id="u-d4b8b8b9c2"></a>L23–32 | 函数 | 　↳ `bagRow(state, id)` | 画仓库里的一行货品；农作物写「等游商来收」，其余显示单价，可以卖 1 份或全卖；带品质和变异标签。 | ← [`U.warehouse`](#u-fdce52294f) |
| <a id="u-1bf6281f03"></a>L34–46 | 函数 | 　↳ `merchantBlock(state)` | 画游商一栏：没来时写还有多久，来了列出收什么、什么价、还收几份，可以卖 1 份或全卖。 | ← [`U.warehouse`](#u-fdce52294f) |
| <a id="u-a65f79eae6"></a>L38–44 | 回调 | 　　↳ `offers.filter((offer) => offer.left > 0).map(fn) callback({ id, price, left })` | 画游商收购的一行，手里没有这样货时按钮点不了。 |  |
| <a id="u-53a113c5fa"></a>L38 | 回调 | 　　↳ `offers.filter(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-fdce52294f"></a>L48–60 | 函数 | 　↳ `U.warehouse(state, ui)` | 画仓库抽屉：种类数和总值、游商、五个分类标签、货品列表和品质说明。 | → [`U.sheet`](#u-7e72ec2e75) [`merchantBlock`](#u-1bf6281f03) [`bagRow`](#u-d4b8b8b9c2) |
| <a id="u-3d22a9e219"></a>L50 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-082853a3f8"></a>L51 | 回调 | 　　↳ `owned.reduce(fn) callback(sum, id)` | （内联小回调） |  |
| <a id="u-41744cd852"></a>L52 | 回调 | 　　↳ `owned.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-ad02cadf82"></a>L53 | 回调 | 　　↳ `Object.entries(TABS).map(fn) callback([id, label])` | （内联小回调） |  |
| <a id="u-2dee4e3ca9"></a>L57 | 回调 | 　　↳ `shown.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-8795d13443"></a>L75–79 | 函数 | 　↳ `U.guide()` | 画玩法手册：农场、养殖、加工、客栈、好友各一段，内容来自 `GUIDE`，最后说明天气、升级和存档。 | → [`U.sheet`](#u-7e72ec2e75) |
| <a id="u-f1a3fc4640"></a>L77 | 回调 | 　　↳ `GUIDE.map(fn) callback([icon, title, lines])` | （内联小回调） |  |
| <a id="u-bbf5efec08"></a>L77 | 回调 | 　　　↳ `lines.map(fn) callback(line)` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/farm/js/ui-overview.js` <a id="f-f1fca7abfe"></a>

> 总览页：季节天气的加成、四处产业各到哪一步和现在能做什么、今日庄务。

- 类型 js · 119 行 · 7,506 字节 · blob `d4f8e5b76d` · 解析：acorn (module) · 索引单元 29
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-08421a46e0"></a>L4–119 | 语句 | `(IIFE)()` | 总览页的闭包，定义各项概况、任务、入口卡和整页渲染。 |  |
| <a id="u-0a3e255f9a"></a>L4–119 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-259a0c6579"></a>L11 | 函数 | 　↳ `count(cells, state)` | 数一组格子里某种状态有几个。 | ← [`farmBoard`](#u-398d472560) [`ranchBoard`](#u-eaf91aef45) [`innBoard`](#u-b3e0864b94) |
| <a id="u-c4616ba0c3"></a>L11 | 回调 | 　　↳ `cells.filter(fn) callback(cell)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-398d472560"></a>L15–24 | 函数 | 　↳ `farmBoard(state, now)` | 算出农场卡的内容：每块田的状态，一句话说该收获、照料还是播种，配对应按钮和最快成熟的时间。 | → [`count`](#u-259a0c6579) [`noteOf`](#u-f3e05644b8)<br>← [`U.overview`](#u-e95574b46d) |
| <a id="u-ccd9c34a86"></a>L16 | 回调 | 　　↳ `state.plots.map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-bb2346df7d"></a>L17 | 回调 | 　　↳ `['ready', 'issue', 'busy', ''].map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-cc4d3c08c8"></a>L18 | 回调 | 　　↳ `state.plots.filter(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-5f88a5b733"></a>L18 | 回调 | 　　↳ `state.plots.filter((plot) => E.plotStatus(plot, now) === 'g…(plot)` | （内联小回调） |  |
| <a id="u-eaf91aef45"></a>L26–42 | 函数 | 　↳ `ranchBoard(state)` | 算出养殖卡的内容：畜栏和鱼塘合在一起，说该收获、喂食还是添置，写上牧场和鱼塘的等级。 | → [`count`](#u-259a0c6579) [`noteOf`](#u-f3e05644b8)<br>← [`U.overview`](#u-e95574b46d) |
| <a id="u-47ed2c5337"></a>L28 | 回调 | 　　↳ `state.pens.map(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-7040b58a99"></a>L29 | 回调 | 　　↳ `state.ponds.map(fn) callback(pond)` | （内联小回调） |  |
| <a id="u-7e88e0f438"></a>L31 | 回调 | 　　↳ `['ready', 'issue', 'busy', ''].map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-195d714cef"></a>L33 | 回调 | 　　↳ `state.pens.filter(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-ff11f2154b"></a>L33 | 回调 | 　　↳ `state.pens.filter((pen) => pen.animalId && pen.state === 'p…(pen)` | （内联小回调） |  |
| <a id="u-148e0bcbf3"></a>L34 | 回调 | 　　↳ `state.ponds.filter(fn) callback(pond)` | （内联小回调） |  |
| <a id="u-6852370afc"></a>L34 | 回调 | 　　↳ `state.ponds.filter((pond) => pond.speciesId && pond.state !…(pond)` | （内联小回调） |  |
| <a id="u-a2ffafad66"></a>L44–54 | 函数 | 　↳ `processBoard(state)` | 算出加工卡的内容：排了几单、还有几种原料没加工，能排产就给「一键排产」。 | → [`noteOf`](#u-f3e05644b8)<br>← [`U.overview`](#u-e95574b46d) |
| <a id="u-f8f18b2edb"></a>L47 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-de870bedde"></a>L48 | 回调 | 　　↳ `Array.from({ length: max }) callback(_, index)` | （内联小回调） |  |
| <a id="u-b3e0864b94"></a>L56–67 | 函数 | 　↳ `innBoard(state)` | 算出客栈卡的内容：几位客人在等菜、是否在营业、能做几道菜，给上菜或开张的按钮。 | → [`count`](#u-259a0c6579)<br>← [`U.overview`](#u-e95574b46d) |
| <a id="u-6fff04dd9f"></a>L57 | 回调 | 　　↳ `Array.from({ length: E.innSlots(state) }) callback(_, index)` | （内联小回调） |  |
| <a id="u-f3e05644b8"></a>L70–74 | 函数 | 　↳ `noteOf(amount, unit, due, label = '最快')` | 拼出「3 块在长 · 最快 02:15」这样的小字，时间带 `data-due` 由 `app.js` 每秒更新；数量是 0 就不写。 | ← [`farmBoard`](#u-398d472560) [`ranchBoard`](#u-eaf91aef45) [`processBoard`](#u-a2ffafad66) |
| <a id="u-ff6c306f34"></a>L76–82 | 函数 | 　↳ `boardCard({ nav, icon, name, level, cells, title, action, note })` | 把一处产业的概况画成卡片，整张可以点进对应页面。 |  |
| <a id="u-bce42b38be"></a>L80 | 回调 | 　　↳ `cells.map(fn) callback(cell)` | （内联小回调） |  |
| <a id="u-5f72841fab"></a>L84–103 | 函数 | 　↳ `tasksPanel(state)` | 画今日庄务：每件的进度和奖励，做完可领；全部做完可再领一份，由 `E.allTasksDone` 判断。 | ← [`U.overview`](#u-e95574b46d) |
| <a id="u-56d4f7fc3e"></a>L86 | 回调 | 　　↳ `tasks.filter(fn) callback(task)` | （内联小回调） |  |
| <a id="u-0fccf8c674"></a>L87–96 | 回调 | 　　↳ `tasks.map(fn) callback(task)` | 画一件庄务：名字、说明、进度条，右边是奖励、领取按钮或「已领」。 |  |
| <a id="u-e95574b46d"></a>L105–118 | 函数 | 　↳ `U.overview(state)` | 画总览页：写着季节天气和加成的海报、四张产业卡和今日庄务。 | → [`farmBoard`](#u-398d472560) [`ranchBoard`](#u-eaf91aef45) [`processBoard`](#u-a2ffafad66) [`innBoard`](#u-b3e0864b94) [`tasksPanel`](#u-5f72841fab) |

### `public/_v024/minigames/pass/farm/js/ui-process.js` <a id="f-e39a12c103"></a>

> 加工台页：正在做的一单、排队和原料排产。

- 类型 js · 64 行 · 3,872 字节 · blob `8b5f953fcf` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-60fdaa7b6f"></a>L4–64 | 语句 | `(IIFE)()` | 加工台页的闭包。 |  |
| <a id="u-c93e0ad6d3"></a>L4–64 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ccfbb1b8d6"></a>L14–19 | 函数 | 　↳ `U.quality(fine = 0, premium = 0, total = 0, mutant = 0)` | 把优质、精良、变异和普通各多少写成彩色标签，数量是 0 的不写。仓库也用它。 | ← [`running`](#u-be0f0e3bff) [`queueRow`](#u-0cf84e9aee) [`rawRow`](#u-9ea9e62f6e) |
| <a id="u-be0f0e3bff"></a>L21–30 | 函数 | 　↳ `running(job, now)` | 画正在做的一单：原料到成品、品质、剩余时间和进度条；没有单子时提示去排产。 | → [`end`](#u-e0cb97bcdf) [`U.quality`](#u-ccfbb1b8d6)<br>← [`U.processDesk`](#u-0380db0a68) |
| <a id="u-e0cb97bcdf"></a>L24 | 函数 | 　　↳ `end(id, label)` | 画流水线一头的图、名字和数量。 | ← [`running`](#u-be0f0e3bff) |
| <a id="u-0cf84e9aee"></a>L32–35 | 函数 | 　↳ `queueRow(job, index)` | 画排队的一单：序号、成品、品质和要多久。 | → [`U.quality`](#u-ccfbb1b8d6) |
| <a id="u-9ea9e62f6e"></a>L37–47 | 函数 | 　↳ `rawRow(state, id, full)` | 画一种原料：有多少、做成什么、品质，以及 1 份、10 份、全部三个按钮；数量重复的只留一个，单子满了点不了。 | → [`U.quality`](#u-ccfbb1b8d6)<br>← [`U.processDesk`](#u-0380db0a68) |
| <a id="u-9a78d51dd9"></a>L42 | 回调 | 　　↳ `[...new Set([1, some, have])].map(fn) callback(n)` | （内联小回调） |  |
| <a id="u-0380db0a68"></a>L49–63 | 函数 | 　↳ `U.processDesk(state)` | 画加工台页：海报、正在做的一单、排队、原料列表和一键排产。 | → [`running`](#u-be0f0e3bff) [`rawRow`](#u-9ea9e62f6e) |
| <a id="u-ccf2e53f7f"></a>L52 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-9832e77b1d"></a>L60 | 回调 | 　　↳ `raw.map(fn) callback(id)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-ranch.js` <a id="f-c6698cbf1d"></a>

> 养殖页：买幼崽、投鱼苗、畜栏和鱼塘的照料收获、扩建和两项升级。

- 类型 js · 84 行 · 6,038 字节 · blob `083c7d5ff0` · 解析：acorn (module) · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6f760ac66f"></a>L4–84 | 语句 | `(IIFE)()` | 养殖页的闭包。 |  |
| <a id="u-4f8aaeeb09"></a>L4–84 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2be6729492"></a>L13–32 | 函数 | 　↳ `penCard(pen, index, now)` | 画一个畜栏：空栏、产出中（可清扫）、待喂食或可收，带洁净度、进度条和对应按钮，右上角可以放走动物。 | ← [`U.livestock`](#u-a10ee826e7) |
| <a id="u-62b17c1957"></a>L20 | 函数 | 　　↳ `ready()` | 可收的栏给「收取」按钮。 |  |
| <a id="u-c6675ed219"></a>L21 | 函数 | 　　↳ `issue()` | 饿了的栏给「喂玉米」按钮，写明要几根。 |  |
| <a id="u-a099c0ae63"></a>L22 | 函数 | 　　↳ `growing()` | 产出中的栏：不够干净给「清扫」，干净就只显示产出中。 |  |
| <a id="u-014c335632"></a>L34–48 | 函数 | 　↳ `pondCard(pond, index, now)` | 画一口鱼塘：空塘、生长中（可撒食一次）或可起网，带水质和进度条，右上角可以清空。 | ← [`U.livestock`](#u-a10ee826e7) |
| <a id="u-e999e08b49"></a>L51–53 | 函数 | 　↳ `pickCard({ action, data, art, name, note, price, need, full })` | 画一张幼崽或鱼苗的选择卡，等级不够或没有空位时写明原因并点不了。 | ← [`U.livestock`](#u-a10ee826e7) |
| <a id="u-a10ee826e7"></a>L55–83 | 函数 | 　↳ `U.livestock(state)` | 画养殖页：海报、幼崽和鱼苗的选择条、畜栏和鱼塘两组格子（各带扩建），旁边是畜栏升级和鱼塘升级。 | → [`pickCard`](#u-e999e08b49) [`penCard`](#u-2be6729492) [`pondCard`](#u-014c335632) |
| <a id="u-11811ab4a4"></a>L58 | 回调 | 　　↳ `state.pens.filter(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-e8af2dec11"></a>L58 | 回调 | 　　↳ `state.ponds.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7d1f78956c"></a>L59 | 回调 | 　　↳ `state.pens.filter(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-8689626dc8"></a>L59 | 回调 | 　　↳ `state.ponds.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-5d322633f7"></a>L60 | 回调 | 　　↳ `state.pens.every(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-7e5fe83904"></a>L60 | 回调 | 　　↳ `state.ponds.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0f7361135a"></a>L62–65 | 回调 | 　　↳ `D.ANIMALS.map(fn) callback(animal)` | 把一种动物变成选择卡，点了就买来放进空栏。 |  |
| <a id="u-041a06766e"></a>L65–68 | 回调 | 　　↳ `D.SPECIES.map(fn) callback(fish)` | 把一种鱼苗变成选择卡，点了就投进第一口空塘。 |  |
| <a id="u-ea7b9bd06c"></a>L70 | 回调 | 　　↳ `state.pens.map(fn) callback(pen, index)` | （内联小回调） |  |
| <a id="u-c3a227c4ad"></a>L72 | 回调 | 　　↳ `state.ponds.map(fn) callback(item, index)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-shared.js` <a id="f-3de28b8e31"></a>

> 各页共用的零件：转义、时间和钱的写法、海报、面板、按钮、格子卡、扩建卡和升级面板。

- 类型 js · 136 行 · 7,861 字节 · blob `dd849e056f` · 解析：acorn (module) · 索引单元 26
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- 引用：[`public/_v024/minigames/pass/farm/js/app.js`](#f-265954f7fd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8f4f16ea32"></a>L4–136 | 语句 | `(IIFE)()` | 各页共用函数的闭包，建立 YYZ_UI。 |  |
| <a id="u-932101edf3"></a>L4–136 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-57c58e670b"></a>L15–20 | 函数 | 　↳ `U.esc(value)` | 把文字转义成可以放进 HTML 和属性的内容，包括单双引号。 | ← [`attrs`](#u-199e7f8aa2) [`U.btn`](#u-55cc123009) [`U.poster`](#u-38df126731) [`U.tag`](#u-0e1899b6bf) [`U.unit`](#u-d6fa5182be) |
| <a id="u-89df9c2f5d"></a>L22–26 | 函数 | 　↳ `U.fmtTime(ms)` | 把毫秒写成「分:秒」，到点或没有时间时是 00:00。 | ← [`U.upgrade`](#u-6c0e26dd56) |
| <a id="u-0eebcf6cde"></a>L29 | 函数 | 　↳ `U.span(ms)` | 把毫秒写成「2.5 分钟」或「30 秒」，用在时长说明里。 | ← [`U.upgrade`](#u-6c0e26dd56) |
| <a id="u-d662e06004"></a>L31 | 函数 | 　↳ `U.money(value)` | 把缘元写成带分位逗号的数，10 万以上写成两位小数的「万」。 | ← [`U.price`](#u-e0408f9285) |
| <a id="u-45f50a3f68"></a>L34 | 函数 | 　↳ `U.signed(value)` | 带正负号的百分比，0 不带号。 | ← [`U.upgrade`](#u-6c0e26dd56) |
| <a id="u-ae2254165b"></a>L36 | 函数 | 　↳ `U.icon(name, cls)` | 返回指定图标，转调 YYZ_ART。 | ← [`U.btn`](#u-55cc123009) [`U.empty`](#u-026a4374eb) [`U.unit`](#u-d6fa5182be) [`U.expandTile`](#u-88bda108f6) [`U.upgrade`](#u-6c0e26dd56) |
| <a id="u-970bcd95a0"></a>L37 | 函数 | 　↳ `U.token(id, cls)` | 返回货品图，转调 `YYZ_ART`。 |  |
| <a id="u-e0408f9285"></a>L40 | 函数 | 　↳ `U.price(value)` | 带金币图标的缘元价钱。 | → [`U.money`](#u-d662e06004)<br>← [`U.expandTile`](#u-88bda108f6) [`U.upgrade`](#u-6c0e26dd56) |
| <a id="u-199e7f8aa2"></a>L42 | 函数 | 　↳ `attrs(data)` | 把一组键值写成转义过的 `data-*` 属性。 | → [`U.esc`](#u-57c58e670b)<br>← [`U.btn`](#u-55cc123009) |
| <a id="u-3ef1c506df"></a>L42 | 回调 | 　　↳ `Object.entries(data \|\| {}).map(fn) callback([key, value])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-55cc123009"></a>L45–48 | 函数 | 　↳ `U.btn(label, action, data, { kind = '', icon = '', disabled = false, title = '' } = {})` | 生成按钮：文字、动作、附带数据，以及样子、图标、是否可点和悬停说明。 | → [`U.esc`](#u-57c58e670b) [`attrs`](#u-199e7f8aa2) [`U.icon`](#u-ae2254165b)<br>← [`U.upgrade`](#u-6c0e26dd56) |
| <a id="u-d6052c9fbb"></a>L50 | 函数 | 　↳ `U.go(label, view, kind = '')` | 生成换页按钮，点了去指定的页面。 |  |
| <a id="u-38df126731"></a>L53–62 | 函数 | 　↳ `U.poster({ page, tag, title, sub, stats, progress = null })` | 画页头海报：标签、标题、副标题、值守干员的立绘和名字，下面是黑色数字栏，给了 `progress` 就加一条经验进度。 | → [`U.esc`](#u-57c58e670b) |
| <a id="u-384cc49a8c"></a>L60 | 回调 | 　　↳ `stats.map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-3886b7ad8f"></a>L64–67 | 函数 | 　↳ `U.panel({ title, meta = '', actions = '', body, cls = '' })` | 画一个面板：标题、旁边的小字、右上角的按钮和正文。 | ← [`U.upgrade`](#u-6c0e26dd56) |
| <a id="u-026a4374eb"></a>L69 | 函数 | 　↳ `U.empty(icon, title, text)` | 什么都没有时的图标加两行说明。 | → [`U.icon`](#u-ae2254165b) |
| <a id="u-0e1899b6bf"></a>L72 | 函数 | 　↳ `U.tag(text, tone = '')` | 切角小标签，`tone` 决定颜色。 | → [`U.esc`](#u-57c58e670b)<br>← [`U.unit`](#u-d6fa5182be) |
| <a id="u-e31c779a9d"></a>L74 | 函数 | 　↳ `U.bar(pct, hook = '', cls = '')` | 进度条，百分比限制在 0–100；`hook` 是给 `app.js` 实时更新用的属性。 |  |
| <a id="u-d6fa5182be"></a>L80–87 | 函数 | 　↳ `U.unit({ hook, index, state, tag, art, clear, name, time, note = '', bar = '', action = '' })` | 田、栏、塘和串门共用的格子卡：编号、状态标签、画面、名字、倒计时、备注、进度条和按钮，可选右上角的清空按钮。 | → [`U.tag`](#u-0e1899b6bf) [`U.icon`](#u-ae2254165b) [`U.esc`](#u-57c58e670b) |
| <a id="u-88bda108f6"></a>L90–101 | 函数 | 　↳ `U.expandTile(state, kind, { name, list, first, max, level, at })` | 扩建卡：排在格子最后，写价钱或几级解锁，正在施工的写明几处；到上限就不显示。 | → [`U.icon`](#u-ae2254165b) [`U.price`](#u-e0408f9285) |
| <a id="u-f6580b0b31"></a>L91 | 回调 | 　　↳ `(state.builds \|\| []).filter(fn) callback(build)` | （内联小回调） |  |
| <a id="u-6c0e26dd56"></a>L111–135 | 函数 | 　↳ `U.upgrade(state, kind)` | 画升级面板：五格等级、现在的加成、升下一级的价钱、条件和施工时间；施工中显示倒计时，满级写明。田地、畜栏、鱼塘、客栈共用。 | → [`U.signed`](#u-45f50a3f68) [`U.icon`](#u-ae2254165b) [`U.fmtTime`](#u-89df9c2f5d) [`U.btn`](#u-55cc123009) [`U.price`](#u-e0408f9285) [`U.span`](#u-0eebcf6cde) …+1 |
| <a id="u-7348962fc9"></a>L129 | 回调 | 　　↳ `Array.from({ length: 5 }) callback(_, step)` | （内联小回调） |  |
| <a id="u-afea340711"></a>L133 | 回调 | 　　↳ `facts.map(fn) callback([label, value])` | （内联小回调） |  |

### `public/_v024/minigames/pass/foley.js` <a id="f-dd3658b1c8"></a>

> 开盒音效（ES module）：用 WebAudio 现场合成全部声音，没有音频文件，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存在 `localStorage`，由 `reveal.js` 的声音按钮切换；播放由 `reveal.js` 和 `unbox.js` 触发。

- 类型 js · 257 行 · 9,552 字节 · blob `e6f9c02f02` · 解析：acorn (module) · 索引单元 28
- 被引用：[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

**导出**：[`foley`](#u-cc9e8cc7c7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d31b5c8350"></a>L2 | const | `RATE` | 合成音效用的采样率 44100 Hz。 |  |
| <a id="u-9a4df294b5"></a>L3 | const | `MUTED_KEY` | 声音开关在 `localStorage` 里的键名，值为 `1` 表示静音。 |  |
| <a id="u-d56cfb3185"></a>L4–7 | const | `LENGTHS` 键：`lift` `grip` `fiber` `rip` `pop` `slide` `flip` `on` `common` `rare` `epic` `legendary` … | 各个音效的时长（毫秒），也用来判断音效名是否存在。 |  |
| <a id="u-62d92c10d1"></a>L8 | const | `TUNED` | 有音高的音效名集合，播放时不做随机变速，避免跑调。 |  |
| <a id="u-a1a10af878"></a>L9 | 函数 | `frames(ms)` | 把毫秒换算成采样数。 | ← [`render`](#u-b4bb460d08) [`band`](#u-59741f72e4) |
| <a id="u-31164ddab0"></a>L10 | 函数 | `jitter(amount)` | 返回正负 `amount` 之间的随机数，让每次声音略有不同。 | ← [`render`](#u-b4bb460d08) [`rub`](#u-b85489172d) [`foley.play`](#u-b180e54cc8) |
| <a id="u-b4bb460d08"></a>L13–186 | 函数 | `render(context, name, position)` | 合成一个双声道音效缓冲：按名称叠加几种发声单元，再加短回声、压限和收尾淡出。`position` 是 0–1 的左右位置，只有撕封条的 `fiber` 用到。6 星的揭晓音是在 5 星的上面再叠低音和三个高音。 | → [`frames`](#u-a1a10af878) [`rub`](#u-b85489172d) [`tap`](#u-0e7c7fce86) [`band`](#u-59741f72e4) [`jitter`](#u-31164ddab0) [`metal`](#u-e3f2b35961) …+1<br>← [`foley.play`](#u-b180e54cc8) |
| <a id="u-59741f72e4"></a>L20–51 | 函数 | ↳ `band(at, length, hz, level, pan, q = 0, attack = 0.7)` | 基本发声单元：`q` 为 0 时生成衰减正弦，大于 0 时生成带通噪声，按左右位置混入两个声道。 | → [`frames`](#u-a1a10af878)<br>← [`render`](#u-b4bb460d08) [`tap`](#u-0e7c7fce86) [`rub`](#u-b85489172d) [`metal`](#u-e3f2b35961) [`glass`](#u-d4929f5f0a) |
| <a id="u-0e7c7fce86"></a>L52–57 | 函数 | ↳ `tap(at, pitch, level, pan = 0)` | 敲击声：两层低频加两下短噪声。 | → [`band`](#u-59741f72e4)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-b85489172d"></a>L58–65 | 函数 | ↳ `rub(at, ms, level, from, to, pitch = 1)` | 摩擦声：两层带通噪声加一串随机细碎声，声像从 `from` 移到 `to`。 | → [`band`](#u-59741f72e4) [`jitter`](#u-31164ddab0)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-e3f2b35961"></a>L66–71 | 函数 | ↳ `metal(at, pitch, level, pan, ms)` | 金属碰撞声：一下起音加三层泛音。 | → [`band`](#u-59741f72e4)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-d4929f5f0a"></a>L72–78 | 函数 | ↳ `glass(at, pitch, level, pan, ms)` | 玻璃质感的和声音符，由基音、轻微失谐的副本和两个泛音组成；品质音效用它搭和弦。 | → [`band`](#u-59741f72e4)<br>← [`render`](#u-b4bb460d08) |
| <a id="u-a134ce3093"></a>L188 | const | `cache` | 已合成音效的缓存，撕封条和摇盒子除外。 |  |
| <a id="u-853a82c75e"></a>L189 | const | `sources` | 正在播放的声源集合，最多同时 10 个，静音时全部停掉。 |  |
| <a id="u-edcf96e2d8"></a>L190 | let | `context` | 共用的 `AudioContext`，首次 `unlock` 时创建。 |  |
| <a id="u-172b8831a3"></a>L191 | let | `muted` | 是否静音，启动时从 `localStorage` 读取。 |  |
| <a id="u-b1868fda2e"></a>L192 | let | `tooth` | 撕封条已经响到第几格，防止同一格重复出声。 |  |
| <a id="u-7d3f7efc80"></a>L193 | let | `lastFiber` | 上一次纤维声的播放时间，用来限制间隔。 |  |
| <a id="u-2508c41465"></a>L194–196 | 语句 | `try` | 模块加载时读取静音设置；读不到就默认开声音。 |  |
| <a id="u-9024bf507f"></a>L198–203 | 函数 | `stop(source)` | 停止并移除一个声源，已经停了也不报错。 | ← [`foley.toggle`](#u-d3ca6a4f0b) [`foley.play`](#u-b180e54cc8) |
| <a id="u-cc9e8cc7c7"></a>L205–257 | const | `foley` 键：`muted` `unlock` `toggle` `play` `tear` | 开盒音效的对外接口：`muted`、`unlock`、`toggle`、`play` 和 `tear`，由 `reveal.js` 与 `unbox.js` 共用。 |  |
| <a id="u-6d060e4cae"></a>L206–208 | 函数 | ↳ `foley.muted()` | 返回当前是否静音。 |  |
| <a id="u-09825a829d"></a>L210–216 | 函数 | ↳ `foley.unlock()` | 在用户操作之后创建或恢复 `AudioContext`；静音或浏览器不支持时不动作。 |  |
| <a id="u-5725108c9b"></a>L215 | 回调 | 　↳ `context.resume().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-d3ca6a4f0b"></a>L217–228 | 函数 | ↳ `foley.toggle()` | 切换静音并保存设置：关掉时停止所有声音，打开时播一声提示音；返回切换后的状态。 | → [`stop`](#u-9024bf507f) |
| <a id="u-b180e54cc8"></a>L229–245 | 函数 | ↳ `foley.play(name, position = 0.5)` | 播放一个音效；静音、没调过 `unlock` 或音效名不存在时什么都不做。除 `fiber` 每次按 `position`（0–1 的左右位置）重新合成外，其余合成一次后缓存。开关提示音和四档品质音保持原调，其他音效带一点随机变速；同时发声满 10 个时先停掉最早的。 | → [`render`](#u-b4bb460d08) [`jitter`](#u-31164ddab0) [`stop`](#u-9024bf507f) |
| <a id="u-f1571707ad"></a>L241 | 函数 | 　↳ `source.onended()` | 声源播完后从集合里移除。 |  |
| <a id="u-2fab396b21"></a>L247–256 | 函数 | ↳ `foley.tear(progress)` | 撕封条时按进度出声：进度分 32 格，每进一格播一次纤维断裂声，两声间隔不小于 31 毫秒；进度回退后重新计数。 |  |

### `public/_v024/minigames/pass/guide-content.js` <a id="f-68361be4dd"></a>

> 首页的固定内容：轮播 `GUIDE_SLIDES`、系统公告 `GUIDE_NOTICES` 和活动 `GUIDE_EVENTS`，只有文字和点开后的动作；由 `app.js` 渲染。发新版时在这里加公告。

- 类型 js · 145 行 · 9,801 字节 · blob `972ce84105` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)

**导出**：[`GUIDE_SLIDES`](#u-838ae291d5)、[`GUIDE_NOTICES`](#u-481aee7c91)、[`GUIDE_EVENTS`](#u-b483f69cad)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-838ae291d5"></a>L3–46 | const | `GUIDE_SLIDES` | 引导首页轮播的 6 张静态幻灯片（农庄/赛事/股市/活动/公告/通行证），字段为 `badge`、`title`、`desc`、`cta`，另带 `detail`（点按钮后经 `openGuideInfo` 弹窗展示的说明）或 `action`（`'draw'`、`'market'`，直接 `setView` 到对应视图）。`renderGuideView` 把它渲染进 `#guideTrack` 和 `#guideDots`，点击在 `initEvents` 中按 `data-slide-index` 分发。内容写死在前端，不来自接口。 |  |
| <a id="u-481aee7c91"></a>L49–122 | const | `GUIDE_NOTICES` | 引导页「系统公告」的静态数据，字段 `kind`（公告/更新/活动，决定 `kind-*` 样式类）、`title`、`date`、`detail`。`renderGuideView` 渲染到 `#noticeList`，点击某行用 `openGuideInfo` 弹出详情，`openNoticeMore` 用它生成全量公告弹窗。 |  |
| <a id="u-b483f69cad"></a>L125–145 | const | `GUIDE_EVENTS` | 引导页「活动」卡片的 3 条静态数据，字段 `badge`、`title`、`period`、`detail` 和可选的 `action`。第一条「每日签到与低保」的 `action` 为 `welfare`，点击打开 `openWelfare`；冬日签到和幸运轮盘仍写明入口筹备中，没有后端功能。`renderGuideView` 渲染到 `#eventList`，`openEventMore` 的「活动」弹窗也读它。 |  |

### `public/_v024/minigames/pass/home.js` <a id="f-bb7b01695a"></a>

> 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新）和最近抽到的卡；轮播、公告和活动仍由 `app.js` 渲染。

- 类型 js · 177 行 · 7,400 字节 · blob `6f0ba90f41` · 解析：acorn (module) · 索引单元 35
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)

**导出**：[`createHomeView`](#u-c3534b4ef9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ee7cc4fb4b"></a>L2 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createHomeView`](#u-c3534b4ef9) |
| <a id="u-b550edf3c3"></a>L3 | const | `POLL_MS` | 首页行情摘要的刷新间隔，15 秒。 |  |
| <a id="u-e540b211e0"></a>L4 | const | `DAY` | 一天的秒数。 |  |
| <a id="u-20131a6c8e"></a>L5 | const | `INDEX_CODE` | 首页展示的大盘指数代码 `TERRA-ETF`。 |  |
| <a id="u-75ed8955a7"></a>L6 | const | `WEEKDAYS` | 周几的中文字。 |  |
| <a id="u-ccc8c9efd7"></a>L8 | const | `GOOD` | 黄历「宜」的候选词。 |  |
| <a id="u-10aa6953c9"></a>L9 | const | `BAD` | 黄历「忌」的候选词。 |  |
| <a id="u-c4559f2b83"></a>L11 | 函数 | `formatPercent(value)` | 把比例转成带正号、两位小数的百分比文字。 | ← [`renderMarket`](#u-42eb12ea7d) |
| <a id="u-dc49dcab31"></a>L12 | 函数 | `toneOf(value)` | 按正负返回 `up`、`down` 或 `flat`，用于拼接 `mk-*` 颜色类。 | ← [`renderMarket`](#u-42eb12ea7d) |
| <a id="u-2eab274b64"></a>L15–19 | 函数 | `pickTwo(list, seed)` | 按种子从列表里取两个不重复的词；同一天种子相同，所以所有人看到的黄历一样。 | ← [`renderAlmanac`](#u-e3cd071250) |
| <a id="u-41aed313fa"></a>L21–29 | 函数 | `sparkline(bars, tone)` | 把 K 线收盘价画成一条带底色的 SVG 走势线，少于两根时返回空串。 | ← [`renderMarket`](#u-42eb12ea7d) |
| <a id="u-f74fbdb85c"></a>L23 | 回调 | ↳ `bars.map(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-08743241fc"></a>L26 | 回调 | ↳ `closes.map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-c3534b4ef9"></a>L31–177 | 函数 | `createHomeView({ api, esc, showToast, onBalance, onAuthError, openMarket, openView, openCard, recentCards, codexPr…)` | 创建首页卡片控制器：黄历、签到与低保、图鉴进度、行情摘要和最近抽到。所需能力由 `app.js` 注入，返回 `show`、`hide`、`refreshWelfare`。用 `token` 作废离开页面后才返回的请求。 | → [`$`](#u-ee7cc4fb4b) [`claim`](#u-82b940600d)<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-e3cd071250"></a>L48–55 | 函数 | ↳ `renderAlmanac()` | 按北京时间显示日期、周几和当天的宜忌。 | → [`pickTwo`](#u-2eab274b64)<br>← [`show`](#u-2aae6af703) |
| <a id="u-a94e447c43"></a>L54 | 回调 | 　↳ `[['宜', GOOD, seed * 31], ['忌', BAD, seed * 17]] .map(fn) ca…([label, list, key])` | （内联小回调） |  |
| <a id="u-f997562619"></a>L57–62 | 函数 | ↳ `renderWelfare({ checkin, relief })` | 渲染签到按钮（写明能领多少，已签到则禁用）；符合条件时才出现领低保按钮。 | ← [`loadWelfare`](#u-eb32b50d00) [`claim`](#u-82b940600d) |
| <a id="u-d90cab23e6"></a>L64–68 | 函数 | ↳ `renderCodex()` | 更新图鉴进度文字和进度条。 | ← [`show`](#u-2aae6af703) |
| <a id="u-2fa803a3c0"></a>L70–75 | 函数 | ↳ `renderRecent()` | 渲染最近抽到的 10 张卡（中文名，类名用传入的 `tier`）；一张都没有时显示去抽卡的引导。 | ← [`show`](#u-2aae6af703) |
| <a id="u-bc899a19b0"></a>L73 | 回调 | 　↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-42eb12ea7d"></a>L77–94 | 函数 | ↳ `renderMarket(data)` | 渲染行情摘要：大盘指数价格与走势线、当日涨跌幅最大的 3 个标的，以及自己的持仓笔数和浮动盈亏。 | → [`toneOf`](#u-dc49dcab31) [`formatPercent`](#u-c4559f2b83) [`sparkline`](#u-41aed313fa)<br>← [`loadMarket`](#u-1977e85fb6) |
| <a id="u-6cefe8e43f"></a>L78 | 回调 | 　↳ `data.symbols.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3c40d352fb"></a>L79 | 回调 | 　↳ `data.symbols.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-516e9858ad"></a>L80 | 回调 | 　↳ `data.symbols.filter((item) => item !== index) .sort(fn) cal…(a, b)` | （内联小回调） |  |
| <a id="u-70a5c9f900"></a>L82 | 回调 | 　↳ `mine.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-2ae237859d"></a>L90–91 | 回调 | 　↳ `movers.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-eb32b50d00"></a>L96–105 | 函数 | ↳ `async loadWelfare()` | 请求 `welfare` 并渲染签到区；401 回登录页，其他错误直接显示在卡片里。 | → [`renderWelfare`](#u-f997562619)<br>← [`claim`](#u-82b940600d) [`show`](#u-2aae6af703) [`refreshWelfare`](#u-bd13ae3a27) |
| <a id="u-1977e85fb6"></a>L107–115 | 函数 | ↳ `async loadMarket()` | 请求 `market_snapshot` 取大盘指数最近一天的 15 分钟 K 线并渲染摘要；请求失败时在卡片里显示原因，401 不处理。 | → [`renderMarket`](#u-42eb12ea7d)<br>← [`schedule`](#u-84396700f8) [`show`](#u-2aae6af703) |
| <a id="u-84396700f8"></a>L117–124 | 函数 | ↳ `schedule()` | 每 15 秒安排一次行情刷新，离开首页后停止。 | → [`loadMarket`](#u-1977e85fb6)<br>← [`show`](#u-2aae6af703) |
| <a id="u-7af9111bd7"></a>L120–123 | 回调 | 　↳ `async setTimeout(fn) callback()` | 定时回调：页面可见时刷新行情，再安排下一次。 |  |
| <a id="u-82b940600d"></a>L126–144 | 函数 | ↳ `async claim(button)` | 领取签到或低保：防重复点击，成功后更新余额、提示并重绘按钮；失败时提示并重新拉取状态，401 回登录页。 | → [`renderWelfare`](#u-f997562619) [`loadWelfare`](#u-eb32b50d00)<br>← [`createHomeView`](#u-c3534b4ef9) |
| <a id="u-15056e5262"></a>L146–154 | 回调 | ↳ `refs.root.addEventListener('click') callback(event)` | 首页点击委托：按 `data-*` 分发领取、打开某个标的、切换视图和查看卡片。 |  |
| <a id="u-2aae6af703"></a>L157–166 | 函数 | ↳ `show()` | 进入首页：渲染黄历、最近抽到和图鉴进度，拉取签到状态与行情，并开始定时刷新。 | → [`renderAlmanac`](#u-e3cd071250) [`renderRecent`](#u-2fa803a3c0) [`renderCodex`](#u-d90cab23e6) [`loadWelfare`](#u-eb32b50d00) [`loadMarket`](#u-1977e85fb6) [`schedule`](#u-84396700f8) |
| <a id="u-a6981dab1e"></a>L167–171 | 函数 | ↳ `hide()` | 离开首页：作废未返回的请求并停止定时刷新。 |  |
| <a id="u-bd13ae3a27"></a>L173–175 | 函数 | ↳ `refreshWelfare()` | 在弹窗里签到或领低保后，重新拉取首页的签到状态。 | → [`loadWelfare`](#u-eb32b50d00) |

### `public/_v024/minigames/pass/intro-scene.js` <a id="f-56d0e63707"></a>

> 入场画面的 WebGL2 画布：一块铺满的平面，人物位置和各种进度平滑地朝目标过去。导出 `createIntroScene`、上场干员 `CAST` 和取图地址的 `artOf`，由 `intro.js` 使用；着色器在 `intro-shader.js`。

- 类型 js · 152 行 · 6,473 字节 · blob `9079ef6240` · 解析：acorn (module) · 索引单元 21
- 被引用：[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)
- 引用：[`public/_v024/minigames/pass/intro-shader.js`](#f-283414aedd)、[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-fe190d21d9"></a>L2 | `./intro-shader.js?v=20261229-84` | `INTRO_FRAGMENT, INTRO_VERTEX` | [`public/_v024/minigames/pass/intro-shader.js`](#f-283414aedd) |

**导出**：[`CAST`](#u-13f049ad21)、[`artOf`](#u-2f672ad792)、[`createIntroScene`](#u-1a92c00e97)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-13f049ad21"></a>L5–11 | const | `CAST` | 能上场的五位干员：缄默德克萨斯、陈、银灰、W、斯卡蒂，`aside` 是往旁边挪多少（占身高的比例）。`createIntro` 每次随机挑一位。 |  |
| <a id="u-2f672ad792"></a>L12–14 | 函数 | `artOf(id)` | 一位干员要用的三张图：精一立绘、它的深度图、精二画面（剪影里的场景用）。 | ← [`createIntro`](#u-4ad5baf737) [`start`](#u-5bf8529ffb) [`prompt`](#u-666948ad95) |
| <a id="u-8a33d66a88"></a>L16–19 | const | `TONES` 键：`light` `dark` | 浅色和深色两套颜色：底色、线条、还没灌满的剪影，`night` 告诉着色器是不是深色。 |  |
| <a id="u-ed457318cd"></a>L20 | const | `ACCENT` | 强调用的琥珀色，色块、等高线和灌满时的亮边都用它。 |  |
| <a id="u-6cd13dbc00"></a>L22 | const | `PACE` 键：`x` `y` `tall` `filled` `shown` `formed` `slabX` `slabWide` | 位置、大小和各种进度追上目标的快慢，越大越快。 |  |
| <a id="u-53f228426e"></a>L24–30 | 函数 | `compile(gl, kind, source)` | 编译一段着色器，编译不过就抛错。 | ← [`createIntroScene`](#u-1a92c00e97) |
| <a id="u-1a92c00e97"></a>L32–152 | 函数 | `createIntroScene(canvas)` | 导出：在画布上建入场画面，返回 `load`、`aim`、`setDark`、`lookAt`、`start`、`stop`、`ratio`、`refresh`。画布不支持 WebGL2 时返回 `null`；着色器编译不过会抛错，两种情况 `intro.js` 都换成静止立绘。 | → [`compile`](#u-53f228426e) [`at`](#u-004ce9e428)<br>← [`createIntro`](#u-4ad5baf737) |
| <a id="u-004ce9e428"></a>L47–50 | 函数 | ↳ `at(name)` | 取 uniform 的位置，取过的记下来。 | ← [`createIntroScene`](#u-1a92c00e97) [`paint`](#u-76a07b5119) |
| <a id="u-8c1790163a"></a>L52–57 | 回调 | ↳ `names.forEach(fn) callback(name, unit)` | 给立绘、深度图和场景各备一个贴图单元，先放一个透明像素，图没取回来也能画。 |  |
| <a id="u-8d0a19be60"></a>L69–80 | 函数 | ↳ `async load(name, url)` | 取一张图，在后台线程解码后传到显卡并生成多级缩小图；读不到就空着。场景图越界时镜像重复，另外两张停在边上。 |  |
| <a id="u-76a07b5119"></a>L82–98 | 函数 | ↳ `paint()` | 画一帧：画布清晰度最高 1.75 倍，把当前的位置、进度、颜色和时间交给着色器。 | → [`at`](#u-004ce9e428)<br>← [`step`](#u-f47dbf30bd) [`settle`](#u-5b8227d8fb) |
| <a id="u-f47dbf30bd"></a>L100–111 | 函数 | ↳ `step(stamp)` | 每帧调用：各个量和视线按时间平滑地朝目标靠近，再画一帧；没有鼠标牵着时视线自己慢慢晃，停在标题画面也有立体感。 | → [`paint`](#u-76a07b5119) |
| <a id="u-5b8227d8fb"></a>L114–118 | 函数 | ↳ `settle()` | 减少动态效果时用：所有量直接到目标值，画一张静止的。 | → [`paint`](#u-76a07b5119)<br>← [`aim`](#u-80d4c6278e) [`setDark`](#u-8eb34815e3) [`start`](#u-abc998f5f5) [`refresh`](#u-528fb4958d) |
| <a id="u-80d4c6278e"></a>L123–127 | 函数 | ↳ `aim(next, jump = false)` | 设定新的目标值；`jump` 为真时直接到位。 | → [`settle`](#u-5b8227d8fb) |
| <a id="u-8eb34815e3"></a>L128–131 | 函数 | ↳ `setDark(dark)` | 切换浅色和深色两套颜色。 | → [`settle`](#u-5b8227d8fb) |
| <a id="u-109d856232"></a>L132–134 | 函数 | ↳ `lookAt(x, y)` | 鼠标在屏幕上的位置（-1 到 1），人物和背景跟着轻轻错开；之后就不再自己晃。 |  |
| <a id="u-abc998f5f5"></a>L135–142 | 函数 | ↳ `start(quiet = false)` | 开始画；`quiet` 为真时只画一张静止的，不循环。 | → [`settle`](#u-5b8227d8fb) |
| <a id="u-f58a9f6aa1"></a>L143–146 | 函数 | ↳ `stop()` | 停下每帧的循环，进入游戏后不再占用显卡。 |  |
| <a id="u-d76b351832"></a>L147–149 | 函数 | ↳ `ratio()` | 画布的宽高比，`intro.js` 用它决定按横屏还是竖屏摆放。 |  |
| <a id="u-528fb4958d"></a>L150 | 函数 | ↳ `refresh()` | 静止时重画一张，窗口大小变了用。 | → [`settle`](#u-5b8227d8fb) |

### `public/_v024/minigames/pass/intro-shader.js` <a id="f-283414aedd"></a>

> 入场画面的着色器文本：底纹、色块、碎片和人物都在一张整屏里画。由 `intro-scene.js` 使用。

- 类型 js · 130 行 · 7,305 字节 · blob `0a127cbc36` · 解析：acorn (module) · 索引单元 2
- 被引用：[`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707)、[`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b)

**导出**：[`INTRO_VERTEX`](#u-88bf8ececa)、[`INTRO_FRAGMENT`](#u-4c655e234b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-88bf8ececa"></a>L2–4 | const | `INTRO_VERTEX` | 顶点着色器：一个三角形铺满整屏。 |  |
| <a id="u-4c655e234b"></a>L11–130 | const | `INTRO_FRAGMENT` | 入场画面的片元着色器，整屏一张：地面网格、等高线、斜切色块、背后放大的影子、飘落的碎片，再画人物——横条拼合、按深度错开、剪影从脚灌到头、斜着刷成原画，立绘碰到图边的地方用网点散开。 |  |

### `public/_v024/minigames/pass/intro-title.js` <a id="f-918bd933d6"></a>

> 入场画面大标题的矢量轮廓，由 `design/icon/make-title.py` 从思源黑体生成，不用另外加载字体。由 `intro.js` 使用。

- 类型 js · 7 行 · 8,573 字节 · blob `d965fb7f51` · 解析：acorn (module) · 索引单元 3
- 被引用：[`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3)、[`design/icon/make-title.py`](06-design-code.md#f-228b098c1a)、[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)
- 引用：[`design/icon/make-title.py`](06-design-code.md#f-228b098c1a)

**导出**：[`BIG`](#u-09ea950079)、[`SMALL`](#u-59c63f22cb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e814a56fd8"></a>L1 | 注释 | `入场画面大标题的矢量轮廓，由 design/icon/make-title.py 生成，不要手改。…` |  |  |
| <a id="u-09ea950079"></a>L4 | const | `BIG` 键：`wide` `path` | 大标题「缘缘庄」的宽度和矢量轮廓。 |  |
| <a id="u-59c63f22cb"></a>L7 | const | `SMALL` 键：`wide` `path` | 色块里「通行证」的宽度和矢量轮廓。 |  |

### `public/_v024/minigames/pass/intro.js` <a id="f-6cf7f00658"></a>

> 入场画面：载入（剪影随进度灌满）、停在标题画面等人点、账号面板，以及化开进主页的过场。被导入时就把内容放进 `#entry`；导出 `createIntro`，由 `app.js` 的 `boot()` 创建。画布在 `intro-scene.js`，样式在 `intro.css`。

- 类型 js · 232 行 · 10,512 字节 · blob `a78e6ab242` · 解析：acorn (module) · 索引单元 40
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707)、[`public/_v024/minigames/pass/intro-title.js`](#f-918bd933d6)、[`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-875816a7d3"></a>L3 | `./intro-scene.js?v=20261229-84` | `CAST, artOf, createIntroScene` | [`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707) |
| <a id="u-ae9190e862"></a>L4 | `./intro-title.js?v=20261229-84` | `BIG, SMALL` | [`public/_v024/minigames/pass/intro-title.js`](#f-918bd933d6) |

**导出**：[`createIntro`](#u-4ad5baf737)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-63006ab806"></a>L6 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`$('#entry .in-view').insertAdjacentHTML('afterend')`](#u-8aa83855a5) [`$('#entry').insertAdjacentHTML('beforeend')`](#u-4f8d70c955) [`createIntro`](#u-4ad5baf737) [`leave`](#u-c57efe37f6) |
| <a id="u-b7bc4757b1"></a>L7 | const | `quiet` | 系统是不是要求减少动态效果。 |  |
| <a id="u-d10145aafb"></a>L8 | 函数 | `pause(ms)` | 等若干毫秒。 | ← [`start`](#u-5bf8529ffb) [`leave`](#u-c57efe37f6) |
| <a id="u-8b97e4e6e4"></a>L8 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5ee35c527b"></a>L10 | const | `LEAST` | 载入画面最少放多久，2.3 秒；点一下屏幕就不等。 |  |
| <a id="u-28bd5c8067"></a>L12 | const | `SETTLED` | 标题画面落定要多久，1.5 秒，和 `intro.css` 里大标题的过渡对得上。`leave` 等它放完再在底下换主页，免得卡住动画。 |  |
| <a id="u-52ebde034d"></a>L13 | const | `MELT` | 进主页化开的过场放多久，0.9 秒，和 `intro.css` 的 `in-away` 对得上。 |  |
| <a id="u-9e4ff9b1ea"></a>L14 | const | `NOTES` | 载入时按进度轮换的提示文字。 |  |
| <a id="u-8f078b9ac5"></a>L16 | 函数 | `icon(name)` | 生成引用页面图标库的 SVG。 | ← [`panel`](#u-8041e6742b) [`$('#entry .in-view').insertAdjacentHTML('afterend')`](#u-8aa83855a5) |
| <a id="u-5190db20bf"></a>L19–34 | const | `titleArt` | 大标题的 SVG：「缘缘庄」斜着切成上下两半、稍微错开，下面是「通行证」色块和英文小字。 |  |
| <a id="u-8041e6742b"></a>L36–57 | const | `panel` | 账号面板的 HTML：登录/注册页签、邮箱、密码、确认密码、错误提示、提交、游客进入、找回密码和安卓 APP 下载。各个 id 由 `app.js` 的 `refs` 取用。 | → [`icon`](#u-8f078b9ac5) |
| <a id="u-8aa83855a5"></a>L59–65 | 语句 | `$('#entry .in-view').insertAdjacentHTML('afterend')` | 在画布后面放好角标、右侧竖字、十字标记、明暗按钮和大标题，早于 `app.js` 取元素。 | → [`$`](#u-63006ab806) [`icon`](#u-8f078b9ac5) |
| <a id="u-4f8d70c955"></a>L66 | 语句 | `$('#entry').insertAdjacentHTML('beforeend')` | 在 `#entry` 末尾放「点击任意位置进入」的提示和账号面板。 | → [`$`](#u-63006ab806) |
| <a id="u-954a17835e"></a>L69–82 | 函数 | `seatFor(phase, wide, aside)` | 算出某个阶段人物的位置和大小、色块的位置和宽度，横屏和竖屏各一套，以画面高度为 1。 | ← [`place`](#u-914a15be13) |
| <a id="u-4ad5baf737"></a>L84–232 | 函数 | `createIntro()` | 导出：创建入场画面的控制器，随机挑一位干员，返回 `{ start, progress, full, show, leave, setDark }`。没有 WebGL2 或着色器出错时给 `#entry` 加 `in-plain`，用静止立绘。登录、注册的逻辑在 `app.js`。 | → [`$`](#u-63006ab806) [`createIntroScene`](#u-1a92c00e97) [`artOf`](#u-2f672ad792) [`enter`](#u-91ac3d4cab) [`place`](#u-914a15be13)<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-914a15be13"></a>L110–114 | 函数 | ↳ `place(jump = false)` | 按当前阶段和画面比例给人物和色块设目标位置。 | → [`seatFor`](#u-954a17835e)<br>← [`createIntro`](#u-4ad5baf737) [`enter`](#u-91ac3d4cab) [`start`](#u-5bf8529ffb) |
| <a id="u-91ac3d4cab"></a>L116–122 | 函数 | ↳ `enter(next)` | 切到某个阶段：写 `data-phase`，不在账号阶段时面板不能操作；离开载入阶段就让人物全部显出来。 | → [`place`](#u-914a15be13)<br>← [`createIntro`](#u-4ad5baf737) [`start`](#u-5bf8529ffb) [`show`](#u-69207fc8d0) [`leave`](#u-c57efe37f6) |
| <a id="u-adc7b99797"></a>L125–136 | 函数 | ↳ `tick(stamp)` | 每帧推进进度条：匀速往真实进度追，最快也要放够 `LEAST` 毫秒，点了屏幕或减少动态效果时不等；同步百分数、提示和剪影灌满的高度，走满时通知 `full()`。 |  |
| <a id="u-958d182a71"></a>L138–140 | 函数 | ↳ `wake()` | 开始画画布，减少动态效果时只画一张静止的。 | ← [`start`](#u-5bf8529ffb) [`show`](#u-69207fc8d0) |
| <a id="u-cff0375a87"></a>L142–145 | 函数 | ↳ `sleep()` | 停下进度条和画布。 | ← [`leave`](#u-c57efe37f6) |
| <a id="u-ec2f3ce82e"></a>L147–153 | 回调 | ↳ `root.addEventListener('click') callback(event)` | 点一下：载入时跳过等待；已登录停在标题画面时进主页；没登录的从标题打开账号面板，竖屏时点面板外面回到标题。点在面板或明暗按钮上不算。 |  |
| <a id="u-88fafe967d"></a>L154–156 | 回调 | ↳ `root.addEventListener('pointermove') callback(event)` | 鼠标移动时人物和背景跟着轻轻错开，触屏不跟。 |  |
| <a id="u-4637f0b2b8"></a>L157 | 回调 | ↳ `window.addEventListener('resize') callback()` | （内联小回调） |  |
| <a id="u-fbcb391c7e"></a>L158–163 | 回调 | ↳ `document.addEventListener('keydown') callback(event)` | 载入和标题阶段按回车或空格等于点一下。 |  |
| <a id="u-5bf8529ffb"></a>L167–176 | 函数 | ↳ `start()` | 打开页面时调用：接着页面里写好的第一帧进入载入阶段，同时取三张图；立绘和深度图到了就把人物拼起来。返回的 Promise 在图都到了或过了 6 秒后完成，把进度推到 0.45。 | → [`enter`](#u-91ac3d4cab) [`place`](#u-914a15be13) [`wake`](#u-958d182a71) [`artOf`](#u-2f672ad792) [`pause`](#u-d10145aafb) |
| <a id="u-48749036dc"></a>L173 | 回调 | 　↳ `Object.keys(urls).map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-34309e039c"></a>L173 | 回调 | 　　↳ `scene.load(name, urls[name]).catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9c828e28bb"></a>L174 | 回调 | 　↳ `Promise.all(jobs.slice(0, 2)).then(fn) callback()` | （内联小回调） |  |
| <a id="u-617d626599"></a>L175 | 回调 | 　↳ `Promise.race([Promise.all(jobs), pause(6000)]).then(fn) cal…()` | （内联小回调） |  |
| <a id="u-d5aaca772a"></a>L178–180 | 函数 | ↳ `progress(value)` | 报告真实进度，0–1，只增不减。 |  |
| <a id="u-1918c82919"></a>L182–187 | 函数 | ↳ `full()` | 把真实进度设为 1，返回进度条走满时完成的 Promise。 |  |
| <a id="u-396600b3df"></a>L184–186 | 回调 | 　↳ `Promise(fn) callback(resolve)` | 记下回调，等 `tick` 走满时调用。 |  |
| <a id="u-69207fc8d0"></a>L189–193 | 函数 | ↳ `show(direct = false)` | 显示标题画面；`direct` 为真或减少动态效果时直接到账号面板。 | → [`enter`](#u-91ac3d4cab) [`wake`](#u-958d182a71) |
| <a id="u-c57efe37f6"></a>L198–227 | 函数 | ↳ `async leave(swap, hold = false)` | 离开入场画面：先用 `swap` 在底下换好主页，再把标题滑走、画面推近化开。`hold` 为真时先停在标题画面，动画落定后趁空备好主页，等人点一下才化开；这期间主页不能操作。入场画面本来就没显示时直接换，减少动态效果时不放过场。 | → [`$`](#u-63006ab806) [`enter`](#u-91ac3d4cab) [`pause`](#u-d10145aafb) [`sleep`](#u-cff0375a87) |
| <a id="u-e177b9decf"></a>L205 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-8210674aa7"></a>L218 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-77e3e1d9ed"></a>L218 | 回调 | 　　↳ `requestAnimationFrame(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ac54305e2d"></a>L228–230 | 函数 | ↳ `setDark(dark)` | 把明暗交给画布。 |  |

### `public/_v024/minigames/pass/legacy.js` <a id="f-c443eb6210"></a>

> 清掉早先版本留在浏览器里的 Service Worker 和缓存，免得一直拿到旧页面。导出 `cleanupLegacyWorkers`，由 `app.js` 启动时调用。

- 类型 js · 23 行 · 799 字节 · blob `98f32da55e` · 解析：acorn (module) · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)

**导出**：[`cleanupLegacyWorkers`](#u-330b8887ca)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-330b8887ca"></a>L2–23 | 函数 | `async cleanupLegacyWorkers()` | 尽力清理旧版离线缓存残留：注销 scope 含 `/_v024/minigames/pass/` 的所有 Service Worker 注册，并删除名称匹配 `/pelican\|ri-pass/i` 的 Cache Storage 条目；两步各自 try/catch，失败静默。由 `app.js` 的 `boot()` 不等结果地调用。 | ← [`boot`](#u-c4c0925ac0) |
| <a id="u-9778e4918c"></a>L7 | 回调 | ↳ `registrations .filter(fn) callback(registration)` | （内联小回调） |  |
| <a id="u-ed9fca12a0"></a>L8 | 回调 | ↳ `registrations .filter((registration) => registration.scope.…(registration)` | （内联小回调） |  |
| <a id="u-1b8d24bc5c"></a>L17 | 回调 | ↳ `keys .filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-092e3f9272"></a>L18 | 回调 | ↳ `keys .filter((key) => /pelican\|ri-pass/i.test(key)) .map(fn…(key)` | （内联小回调） |  |

### `public/_v024/minigames/pass/market-chart.js` <a id="f-c4e3dc4c2d"></a>

> 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交量，以及 MACD、RSI、KDJ 之一的副图，指标都在前端由 K 线算出；支持鼠标、触摸和键盘操作，涨跌同时用颜色和空心实心区分。

- 类型 js · 700 行 · 26,448 字节 · blob `b671dcb6ae` · 解析：acorn (module) · 索引单元 84
- 被引用：[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

**导出**：[`pad2`](#u-2e9343ada0)、[`formatPrice`](#u-e8b869b23e)、[`formatPercent`](#u-2d68ffbd59)、[`toneOf`](#u-2f8f034ff1)、[`formatVolume`](#u-9e8c21bae5)、[`formatTime`](#u-35be9a2355)、[`createChart`](#u-1902a66651)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7f742a402a"></a>L6 | const | `AXIS_W` | 图表右侧价格轴的宽度（CSS 像素）。 |  |
| <a id="u-07c24170a9"></a>L7 | const | `AXIS_H` | 图表底部时间轴的高度（CSS 像素）。 |  |
| <a id="u-dbbbc87d5f"></a>L8 | const | `MIN_COUNT` | 缩放时最少显示的 K 线根数。 |  |
| <a id="u-a5603e78a1"></a>L9 | const | `MAX_COUNT` | 缩放时最多显示的 K 线根数；分时图可放宽到当天全部数据。 |  |
| <a id="u-464e17c2fb"></a>L10 | const | `EASE_MS` | 最新价滑动过渡的时长（毫秒），`glide` 使用。 |  |
| <a id="u-2e9343ada0"></a>L12 | 函数 | `pad2(value)` | 把数字补足两位；导出给 `market.js` 显示倒计时用。 | ← [`formatTime`](#u-35be9a2355) [`renderBrief`](#u-c7ff9d6733) [`renderTicker`](#u-74a5f39bdf) |
| <a id="u-e8b869b23e"></a>L13 | 函数 | `formatPrice(value)` | 价格保留两位小数，非有限数显示破折号；导出给 `market.js`。 | ← [`writeLegend`](#u-fb6e5e0239) [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`tag`](#u-75ea1338de) [`renderBrief`](#u-c7ff9d6733) [`patchSymbols`](#u-f5ff22e6c4) …+7 |
| <a id="u-2d68ffbd59"></a>L14 | 函数 | `formatPercent(value, digits = 2)` | 比例转带正号的百分数，默认两位小数；导出给 `market.js`。 | ← [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`renderBrief`](#u-c7ff9d6733) [`patchSymbols`](#u-f5ff22e6c4) [`renderQuote`](#u-86a4d8cbf5) [`renderSpot`](#u-d4d627b2d8) …+2 |
| <a id="u-2f8f034ff1"></a>L15 | 函数 | `toneOf(value)` | 按正负返回 `up`、`down` 或 `flat`，用于拼接 `mk-*` 颜色类；导出给 `market.js`。 | ← [`writeTip`](#u-1633623693) [`renderBrief`](#u-c7ff9d6733) [`patchSymbols`](#u-f5ff22e6c4) [`renderQuote`](#u-86a4d8cbf5) [`renderSpot`](#u-d4d627b2d8) [`netOf`](#u-6e9fd83a6b) …+4 |
| <a id="u-9e8c21bae5"></a>L18–23 | 函数 | `formatVolume(value)` | 成交量缩写：过亿显示「亿」，过万显示「万」，其余取整，非有限数显示破折号。 | ← [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`renderQuote`](#u-86a4d8cbf5) |
| <a id="u-35be9a2355"></a>L26–32 | 函数 | `formatTime(seconds, mode = 'time')` | 把秒级时间戳按北京时间格式化成时分、月日（`day`）或月日时分（`full`）；导出给 `market.js`。 | → [`pad2`](#u-2e9343ada0)<br>← [`writeTip`](#u-1633623693) [`draw`](#u-10d83b0f0f) [`renderBrief`](#u-c7ff9d6733) [`renderTicker`](#u-74a5f39bdf) [`closedHtml`](#u-b2bb169841) [`feedHtml`](#u-1db7b2e9df) |
| <a id="u-085be5c278"></a>L34 | 注释 | `---------- 指标 ----------` |  |  |
| <a id="u-e3f69cdc6d"></a>L37–44 | 函数 | `sma(values, size)` | 简单移动平均，返回与输入等长的数组，前 `size - 1` 个位置为 `null`。 | ← [`boll`](#u-c01f7dca6f) [`compute`](#u-e317be7e10) |
| <a id="u-5046979624"></a>L39–43 | 回调 | ↳ `values.map(fn) callback(value, index)` | 滑动窗口求和：加入新值、减去移出窗口的旧值，攒够 `size` 个才返回均值。 |  |
| <a id="u-2a8412ad44"></a>L46–50 | 函数 | `ema(values, size)` | 指数移动平均，以首个值为初值，返回等长数组。 | ← [`macd`](#u-e280af1abb) |
| <a id="u-4cc1fabe60"></a>L49 | 回调 | ↳ `values.map(fn) callback(value)` | （内联小回调） |  |
| <a id="u-c01f7dca6f"></a>L52–61 | 函数 | `boll(closes, size = 20)` | 布林带：以 20 周期均线为中轨，上下各两倍标准差，返回 `[上轨, 中轨, 下轨]`，数据不足的位置为 `null`。 | → [`sma`](#u-e3f69cdc6d)<br>← [`compute`](#u-e317be7e10) |
| <a id="u-c73a901dc9"></a>L54–59 | 回调 | ↳ `mid.map(fn) callback(value, index)` | 算某个位置的带宽，即窗口内收盘价标准差的两倍；均线为 `null` 时也返回 `null`。 |  |
| <a id="u-0518ede3d8"></a>L60 | 回调 | ↳ `mid.map(fn) callback(value, i)` | （内联小回调） |  |
| <a id="u-4778166be9"></a>L60 | 回调 | ↳ `mid.map(fn) callback(value, i)` | （内联小回调） |  |
| <a id="u-e280af1abb"></a>L63–68 | 函数 | `macd(closes)` | MACD：12 与 26 周期 `ema` 之差为 `dif`，其 9 周期 `ema` 为 `dea`，柱值 `hist` 是两者之差的两倍。 | → [`ema`](#u-2a8412ad44) |
| <a id="u-9c70f9a274"></a>L65 | 回调 | ↳ `ema(closes, 12).map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-8b79eded19"></a>L67 | 回调 | ↳ `dif.map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-10bdaa1b78"></a>L70–82 | 函数 | `rsi(closes, size = 14)` | 14 周期 RSI，用平滑后的平均涨跌幅计算，前 14 个位置为 `null`，没有波动时返回 50。 |  |
| <a id="u-224cc93f56"></a>L73–81 | 回调 | ↳ `closes.map(fn) callback(value, index)` | 逐根更新平滑涨幅与跌幅并算出当前 RSI；头几根按已有根数加权。 |  |
| <a id="u-9296162a2b"></a>L84–103 | 函数 | `kdj(bars, size = 9)` | KDJ：9 周期 RSV 经两次三分之一平滑得到 K、D，J 为 `3K - 2D`，返回三条等长数组。 |  |
| <a id="u-0c73123c14"></a>L88–101 | 回调 | ↳ `bars.forEach(fn) callback(bar, index)` | 取窗口内最高最低价算 RSV，更新 K、D 并写入三条结果线；窗口内无波动时 RSV 取 50。 |  |
| <a id="u-b9170a865f"></a>L106–114 | 函数 | `averagePrice(bars)` | 分时图的均价线：按成交量加权的累计平均价。 | ← [`compute`](#u-e317be7e10) |
| <a id="u-b87a5e5bfd"></a>L109–113 | 回调 | ↳ `bars.map(fn) callback(bar)` | 累加成交额和成交量后返回当前均价；还没有成交量时用收盘价代替。 |  |
| <a id="u-49022d3d34"></a>L116 | 注释 | `---------- 图表 ----------` |  |  |
| <a id="u-1902a66651"></a>L119–700 | 函数 | `createChart({ canvas, legend, tip })` | 创建看盘图表控制器：接收画布、图例和十字线读数三个节点，持有视图状态与指标结果，绑定鼠标、触摸和键盘事件，返回 `zoom`、`redraw`、`update`、`reset`。 | → [`zoom`](#u-4d3cbb717b) [`locate`](#u-4462b3a59d) [`spread`](#u-a2b26db02e) [`draw`](#u-10d83b0f0f) [`clampOffset`](#u-bc8e230ba0) [`release`](#u-8d0649e7e4)<br>← [`createMarketView`](#u-94ef03f7dd) |
| <a id="u-39ec4790f9"></a>L128–136 | 函数 | ↳ `colors()` | 从画布的计算样式读取涨跌色、三条指标线颜色和主题色，使画布跟随明暗主题；结果缓存在 `palette`，换主题时由 `redraw` 清掉。 | → [`read`](#u-3d5fb4c5c6)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-3d5fb4c5c6"></a>L130 | 函数 | 　↳ `read(name)` | 读取单个 CSS 变量并去掉空白。 | ← [`colors`](#u-39ec4790f9) |
| <a id="u-e317be7e10"></a>L138–149 | 函数 | ↳ `compute()` | 按当前周期类型和选中的指标重算主图线（均价、均线或布林带）与副图数据，存入 `series`；只在数据或指标变化时调用。 | → [`averagePrice`](#u-b9170a865f) [`sma`](#u-e3f69cdc6d) [`boll`](#u-c01f7dca6f)<br>← [`update`](#u-c5e8056054) [`reset`](#u-7381308589) |
| <a id="u-52041f8210"></a>L140 | 回调 | 　↳ `bars.map(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-768b954c10"></a>L144 | 回调 | 　↳ `[5, 10, 20].map(fn) callback(size)` | （内联小回调） |  |
| <a id="u-12e3d9c5db"></a>L145 | 回调 | 　↳ `boll(closes).map(fn) callback(values, index)` | （内联小回调） |  |
| <a id="u-ba0d912824"></a>L147 | 函数 | 　↳ `macd()` | 选中 MACD 副图时的计算入口。 |  |
| <a id="u-d093776471"></a>L147 | 函数 | 　↳ `rsi()` | 选中 RSI 副图时的计算入口。 |  |
| <a id="u-b1bd8b8f08"></a>L147 | 函数 | 　↳ `kdj()` | 选中 KDJ 副图时的计算入口。 |  |
| <a id="u-bc8e230ba0"></a>L151–153 | 函数 | ↳ `clampOffset()` | 限制向左拖动的偏移量，至少保留 10 根 K 线可见。 | ← [`createChart`](#u-1902a66651) [`zoom`](#u-4d3cbb717b) [`update`](#u-c5e8056054) |
| <a id="u-84682637c7"></a>L155–158 | 函数 | ↳ `range()` | 按显示根数和回看偏移算出当前可见 K 线的起止下标。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-fb6e5e0239"></a>L161–163 | 函数 | ↳ `writeLegend(index)` | 把主图各指标在指定位置的数值写进图例，色条颜色取 `--mk-line-1` 到 `--mk-line-3`。 | → [`formatPrice`](#u-e8b869b23e)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-11bdfa8ab5"></a>L162 | 回调 | 　↳ `series.main.map(fn) callback([name, values], at)` | （内联小回调） |  |
| <a id="u-1633623693"></a>L165–182 | 函数 | ↳ `writeTip(index, mark, x, width)` | 更新十字线读数框：时间、开高低收（分时图为价格与均价）、涨跌和成交量，有复盘标记时附上原文；读数框放在十字线的另一侧。涨跌在 K 线图里相对前一根收盘，在分时图里相对开盘。 | → [`formatPrice`](#u-e8b869b23e) [`formatTime`](#u-35be9a2355) [`toneOf`](#u-2f8f034ff1) [`formatPercent`](#u-2d68ffbd59) [`formatVolume`](#u-9e8c21bae5)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-a48a54b8e1"></a>L174 | 回调 | 　↳ `rows.map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-10d83b0f0f"></a>L184–530 | 函数 | ↳ `draw()` | 重画整张图：网格与刻度、分时面积线或蜡烛（涨空心、跌实心）、主图指标、可见区间最高最低价、成交量、副图、复盘标记、最新价、持仓线与价签、十字线，并同步图例和读数框。没有数据时只清空。 | → [`colors`](#u-39ec4790f9) [`range`](#u-84682637c7) [`closeAt`](#u-b8130bdef2) [`y`](#u-0482b47c78) [`hline`](#u-872c9af3e0) [`formatPrice`](#u-e8b869b23e) …+11<br>← [`createChart`](#u-1902a66651) [`glide`](#u-812f2d3148) [`move`](#u-521dee82d6) [`zoom`](#u-4d3cbb717b) [`release`](#u-8d0649e7e4) [`redraw`](#u-0937a8c24f) …+1 |
| <a id="u-b8130bdef2"></a>L206 | 函数 | 　↳ `closeAt(index)` | 取某根 K 线的收盘价；最后一根在过渡动画期间用 `shown` 代替。 | ← [`draw`](#u-10d83b0f0f) [`rising`](#u-d551311a66) |
| <a id="u-05ba3e9b8d"></a>L209 | 函数 | 　↳ `x(index)` | 把 K 线序号换算成画布横坐标。 | ← [`draw`](#u-10d83b0f0f) [`curve`](#u-bfaa1f555e) |
| <a id="u-0482b47c78"></a>L250 | 函数 | 　↳ `y(price)` | 把价格换算成主图区的画布纵坐标。 | ← [`draw`](#u-10d83b0f0f) [`tag`](#u-75ea1338de) |
| <a id="u-872c9af3e0"></a>L253–258 | 函数 | 　↳ `hline(at, from = 0, to = plot)` | 在指定高度画一条水平线，默认横贯绘图区。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-bfaa1f555e"></a>L259–273 | 函数 | 　↳ `curve(values, scale, stroke, size = 1.5)` | 把一组数值连成折线，跳过 `null`；纵坐标换算函数由调用方传入，主图和副图共用。 | → [`x`](#u-05ba3e9b8d)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-04f1a77adf"></a>L285 | 回调 | 　↳ `view.lines.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-0f3f29e191"></a>L285 | 回调 | 　↳ `[closeAt(last), ...view.lines.map((line) => line.price)].ev…(value)` | （内联小回调） |  |
| <a id="u-d551311a66"></a>L305 | 函数 | 　↳ `rising(index)` | 判断某根是涨是跌：K 线图比较收盘与开盘，分时图比较前一分钟。 | → [`closeAt`](#u-b8130bdef2)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-311299b95e"></a>L324 | 回调 | 　↳ `bars.map(fn) callback(bar, index)` | （内联小回调） |  |
| <a id="u-1a480885df"></a>L348 | 回调 | 　↳ `series.main.forEach(fn) callback([, values], index)` | （内联小回调） |  |
| <a id="u-d118523286"></a>L386 | 函数 | 　↳ `sy(value)` | 把副图数值换算成画布纵坐标。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-075bfe3e18"></a>L406 | 回调 | 　↳ `lines.forEach(fn) callback(values, index)` | （内联小回调） |  |
| <a id="u-b34f44a63e"></a>L409–417 | 回调 | 　↳ `names.forEach(fn) callback(name, index)` | 画副图标题里一项指标的色条、名称和当前值，并累加横向位置。 |  |
| <a id="u-75ea1338de"></a>L445–452 | 函数 | 　↳ `tag(price, fill, ink = '#ffffff')` | 在右侧价格轴上画一个圆角价签，用于最新价、持仓线和十字线。 | → [`y`](#u-0482b47c78) [`formatPrice`](#u-e8b869b23e)<br>← [`draw`](#u-10d83b0f0f) |
| <a id="u-231473aa02"></a>L477 | 回调 | 　↳ `view.lines.filter(fn) callback(line)` | （内联小回调） |  |
| <a id="u-ff5aaab96c"></a>L478 | 函数 | 　↳ `lineInk(line)` | 持仓线的颜色：强平线用警示色，开仓和成本线用正文色。 | ← [`draw`](#u-10d83b0f0f) |
| <a id="u-9b71223c67"></a>L490 | 回调 | 　↳ `used.some(fn) callback(box)` | （内联小回调） |  |
| <a id="u-812f2d3148"></a>L533–548 | 函数 | ↳ `glide(from, to)` | 新报价到达时启动最新价的滑动过渡；没有旧值、价格没变、页面不可见或系统要求减少动态效果时直接重画。 | → [`draw`](#u-10d83b0f0f)<br>← [`update`](#u-c5e8056054) |
| <a id="u-521dee82d6"></a>L541–546 | 函数 | 　↳ `move(now)` | 过渡动画的单帧：按缓出曲线更新 `shown` 并重画，结束时清空 `shown`。 | → [`draw`](#u-10d83b0f0f) |
| <a id="u-4d3cbb717b"></a>L551–558 | 函数 | ↳ `zoom(factor, anchor = 1)` | 以 `anchor`（0 为最左，1 为最右）为中心按倍数调整可见根数，限制在 `MIN_COUNT` 与 `MAX_COUNT` 之间（分时图上限为当天根数），然后重画。 | → [`clampOffset`](#u-bc8e230ba0) [`draw`](#u-10d83b0f0f)<br>← [`createChart`](#u-1902a66651) |
| <a id="u-4462b3a59d"></a>L568–571 | 函数 | ↳ `locate(event)` | 把指针事件的坐标换算成画布内坐标。 | ← [`createChart`](#u-1902a66651) [`release`](#u-8d0649e7e4) |
| <a id="u-a2b26db02e"></a>L572–575 | 函数 | ↳ `spread()` | 两根手指之间的距离，用于双指缩放。 | ← [`createChart`](#u-1902a66651) |
| <a id="u-9553e7e1dc"></a>L577–580 | 回调 | ↳ `canvas.addEventListener('wheel') callback(event)` | 滚轮以指针所在位置为中心缩放，并阻止页面滚动。 |  |
| <a id="u-8a3160255f"></a>L582–600 | 回调 | ↳ `canvas.addEventListener('pointerdown') callback(event)` | 记录按下的指针并捕获；两根手指时进入缩放，单指时记录拖动起点，触摸还会启动长按计时。 |  |
| <a id="u-e4ce737049"></a>L594–598 | 回调 | 　↳ `setTimeout(fn) callback()` | 长按 260 毫秒后进入读数状态，十字线跟着手指走。 |  |
| <a id="u-c8a351e6d2"></a>L602–625 | 回调 | ↳ `canvas.addEventListener('pointermove') callback(event)` | 处理移动：双指按间距变化缩放；鼠标或长按后更新十字线；单指或鼠标拖动超过 6 像素后平移 K 线。 |  |
| <a id="u-8d0649e7e4"></a>L627–635 | 函数 | ↳ `release(event, tapped)` | 结束手势，`pointerup` 与 `pointercancel` 共用；触摸轻点会显示或收起十字线。 | → [`locate`](#u-4462b3a59d) [`draw`](#u-10d83b0f0f)<br>← [`createChart`](#u-1902a66651) |
| <a id="u-3f5f282514"></a>L636 | 回调 | ↳ `canvas.addEventListener('pointerup') callback(event)` | （内联小回调） |  |
| <a id="u-75060fec5a"></a>L637 | 回调 | ↳ `canvas.addEventListener('pointercancel') callback(event)` | （内联小回调） |  |
| <a id="u-48293ff741"></a>L638–642 | 回调 | ↳ `canvas.addEventListener('pointerleave') callback(event)` | 鼠标离开画布时隐藏十字线并重画，触摸不处理。 |  |
| <a id="u-00556641f7"></a>L644 | 回调 | ↳ `canvas.addEventListener('touchmove') callback(event)` | （内联小回调） |  |
| <a id="u-e82ce7db5b"></a>L646–665 | 回调 | ↳ `canvas.addEventListener('keydown') callback(event)` | 键盘操作：左右键逐根移动十字线并在到边时翻页，加减号缩放，Esc 收起十字线且不再向上冒泡。 |  |
| <a id="u-aea9623903"></a>L666–669 | 回调 | ↳ `canvas.addEventListener('blur') callback()` | 画布失去焦点时收起十字线。 |  |
| <a id="u-0937a8c24f"></a>L675–678 | 函数 | ↳ `redraw()` | 丢弃缓存的颜色并重画，主题切换后调用。 | → [`draw`](#u-10d83b0f0f) |
| <a id="u-c5e8056054"></a>L679–691 | 函数 | ↳ `update(patch)` | 合并新数据并重算指标；正在回看历史时按新增根数后移，保持画面不动；最后一根仍是同一根时用 `glide` 过渡，否则直接重画。 | → [`clampOffset`](#u-bc8e230ba0) [`compute`](#u-e317be7e10) [`glide`](#u-812f2d3148) |
| <a id="u-3804488d7f"></a>L682 | 回调 | 　↳ `patch.bars.filter(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-7381308589"></a>L692–698 | 函数 | ↳ `reset(patch)` | 换标的或周期时停掉过渡动画，清空数据、偏移和十字线，并套用传入的新设置。 | → [`compute`](#u-e317be7e10) [`draw`](#u-10d83b0f0f) |

### `public/_v024/minigames/pass/market.js` <a id="f-010ff28e7d"></a>

> 模拟股市页面脚本（ES module），由 `app.js` 导入 `createMarketView` 并注入 `api`、提示和弹窗等能力。负责每 2 秒轮询行情、行情列表（筛选、排序、自选、当日走势）、个股报价与消息、囤股和杠杆下单、持仓与历史、资讯和榜单；图表交给 `market-chart.js`。宽屏三栏，1100px 以下下单收进抽屉，760px 以下分列表和详情两级。周期、指标和自选存在本机。

- 类型 js · 914 行 · 41,906 字节 · blob `4e3ba873d1` · 解析：acorn (module) · 索引单元 162
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9d793757bd"></a>L8 | `./avatar.js?v=20261229-84` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-ec2782ac3a"></a>L9 | `./market-chart.js?v=20261229-84` | `createChart, formatPercent, formatPrice, formatTime, formatVolume, pad2, toneOf` | [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) |

**导出**：[`createMarketView`](#u-94ef03f7dd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e20bacbcd2"></a>L12 | const | `FRAMES` | 图表周期列表；`line` 是分时图，其余为 K 线秒数。 |  |
| <a id="u-40b771b793"></a>L13 | const | `OVERLAYS` | 主图可叠加的指标：均线、布林带。 |  |
| <a id="u-5402eec4f1"></a>L14 | const | `SUBS` | 可选的副图指标：MACD、RSI、KDJ。 |  |
| <a id="u-a648e144a5"></a>L15 | const | `CAT_LABEL` 键：`futures` `equity` `index` | 标的分类到中文的映射：期货、股票、指数。 |  |
| <a id="u-8d75f5baf2"></a>L16 | const | `FEED_LABEL` 键：`news` `review` `whale` `liq` `rumor` `macro` `split` `earnings` | 快讯类型到标签文字的映射，含财报夜。 |  |
| <a id="u-0d4b19b174"></a>L17 | const | `REASON_LABEL` 键：`liq` `cap` `tp` `sl` `manual` `cancel` | 持仓了结原因到中文的映射：强平、封顶止盈、止盈、止损、平仓、撤单。 |  |
| <a id="u-105d743a69"></a>L19–23 | const | `SUB_TABS` 键：`positions` `feed` `rank` | 持仓、资讯、榜单三个标签各自的二级分类及显示名称。 |  |
| <a id="u-ac8f5004d3"></a>L24–29 | const | `FEED_FILTER` 键：`main` `whale` `review` `mine` | 资讯二级分类的筛选函数表，`feedHtml` 与 `renderTicker` 使用。 |  |
| <a id="u-51094af0ea"></a>L25 | 函数 | ↳ `FEED_FILTER.main(item)` | 要闻：排除大户动作、爆仓和复盘后的消息。 | ← [`renderTicker`](#u-74a5f39bdf) |
| <a id="u-975ca648bb"></a>L26 | 函数 | ↳ `FEED_FILTER.whale(item)` | 大户动作：大户开平仓与爆仓消息。 |  |
| <a id="u-4de0de9598"></a>L27 | 函数 | ↳ `FEED_FILTER.review(item)` | 只保留庄家行情结束后的复盘。 |  |
| <a id="u-7194532f0b"></a>L28 | 函数 | ↳ `FEED_FILTER.mine(item, symbol)` | 只保留当前标的的消息。 |  |
| <a id="u-fd835a80f9"></a>L30 | const | `POLL_MS` | 轮询间隔，2000 毫秒，与服务器一跳相同。 |  |
| <a id="u-e1a2d9e1d9"></a>L31 | const | `TREND_MS` | 行情列表当日走势的刷新间隔（毫秒）。 |  |
| <a id="u-ab738e544d"></a>L32 | const | `RESORT_MS` | 按价格或涨跌幅排序时，重新排列名次的最短间隔（毫秒），避免列表每 2 秒乱跳。 |  |
| <a id="u-a8623939d3"></a>L33 | const | `MAX_BARS` | 前端最多保留的 K 线数量，1500。 |  |
| <a id="u-ce353b4421"></a>L34 | const | `PREFS_KEY` | 保存看盘偏好的 localStorage 键名。 |  |
| <a id="u-9e6aaeb034"></a>L36 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createMarketView`](#u-94ef03f7dd) [`openProtect`](#u-3c86d2d6d9) |
| <a id="u-0be14589c0"></a>L37 | 函数 | `formatNet(value)` | 盈亏金额保留两位小数，正数带加号。 | ← [`renderQuote`](#u-86a4d8cbf5) [`renderSpot`](#u-d4d627b2d8) [`netOf`](#u-6e9fd83a6b) [`closedHtml`](#u-b2bb169841) [`whalesHtml`](#u-f0ad3e660c) [`rankHtml`](#u-2d1a4e4269) …+3 |
| <a id="u-03ee60f7e2"></a>L38 | 函数 | `dayStart(seconds)` | 取某一时刻所在北京日零点的秒级时间戳，分时图据此截取当天数据。 | ← [`renderChart`](#u-58f4b5ecf1) [`load`](#u-f1d664cf7d) |
| <a id="u-aff7d959fa"></a>L41–51 | 函数 | `readPrefs()` | 读取本机保存的周期、指标和自选；内容损坏或周期无效时用默认值（分时图、均线、无副图、空自选）。 | ← [`createMarketView`](#u-94ef03f7dd) |
| <a id="u-574fb6f076"></a>L45 | 回调 | ↳ `FRAMES.some(fn) callback([key])` | （内联小回调） |  |
| <a id="u-4cae3364ce"></a>L54–61 | 函数 | `sparkline(points)` | 把当日走势点画成列表里的迷你折线 SVG 片段，虚线为开盘价；少于两个点返回空串。 | → [`y`](#u-837c415e1c)<br>← [`patchSymbols`](#u-f5ff22e6c4) |
| <a id="u-837c415e1c"></a>L58 | 函数 | ↳ `y(value)` | 把走势值换算成迷你图的纵坐标。 | ← [`sparkline`](#u-4cae3364ce) |
| <a id="u-736108751a"></a>L59 | 回调 | ↳ `points.map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-94ef03f7dd"></a>L63–914 | 函数 | `createMarketView({ api, esc, requestId, showToast, openModal, closeModal, onBalance, onAuthError })` | 创建股市页面控制器：缓存节点、读取看盘偏好、维护状态 `V`、绑定全部事件，返回供 `app.js` 使用的 `show`、`select`、`back`、`hide`、`reset`、`redraw`。 | → [`$`](#u-9e6aaeb034) [`readPrefs`](#u-aff7d959fa) [`createChart`](#u-1902a66651) [`renderTools`](#u-ada15cc6e4) [`toggleSheet`](#u-90a9c52319) [`savePrefs`](#u-d0033c5299) …+4<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-054eac9173"></a>L142 | 函数 | ↳ `isLine()` | 当前是否为分时图。 | ← [`tf`](#u-7e5957dfc8) [`renderChart`](#u-58f4b5ecf1) [`load`](#u-f1d664cf7d) [`renderTools`](#u-ada15cc6e4) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-7e5957dfc8"></a>L143 | 函数 | ↳ `tf()` | 当前周期对应的 K 线秒数，分时图取 60。 | → [`isLine`](#u-054eac9173)<br>← [`renderChart`](#u-58f4b5ecf1) [`load`](#u-f1d664cf7d) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-b88c9cd28f"></a>L144 | 函数 | ↳ `quote()` | 返回当前选中标的的报价。 | ← [`renderQuote`](#u-86a4d8cbf5) [`renderChart`](#u-58f4b5ecf1) [`renderSpot`](#u-d4d627b2d8) [`renderEstimate`](#u-5ef4b38feb) [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-05daff1e51"></a>L144 | 回调 | 　↳ `V.data?.symbols.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2161e866ef"></a>L145–147 | 函数 | ↳ `pressed(box, key, value)` | 把一组按钮里 `data-*` 等于指定值的那个标为 `aria-pressed`，其余取消。 | ← [`renderSpot`](#u-d4d627b2d8) [`renderTicket`](#u-c9b862fdc5) [`renderTools`](#u-ada15cc6e4) [`actions.filter`](#u-4cea9018ce) |
| <a id="u-d0033c5299"></a>L148–154 | 函数 | ↳ `savePrefs()` | 把看盘偏好写回 localStorage；存储不可用时忽略。 | ← [`createMarketView`](#u-94ef03f7dd) [`actions.frame`](#u-260d10ae5a) [`actions.overlay`](#u-42a69ccc4e) [`actions.study`](#u-304e70d0c3) |
| <a id="u-c7ff9d6733"></a>L158–172 | 函数 | ↳ `renderBrief()` | 渲染列表顶部的指数卡：泰拉指数价格与涨跌、上涨和下跌家数的比例条、下一场财报夜时间或进行中的倒计时。整张卡是按钮，点击打开指数。 | → [`toneOf`](#u-2f8f034ff1) [`formatPrice`](#u-e8b869b23e) [`formatPercent`](#u-2d68ffbd59) [`pad2`](#u-2e9343ada0) [`formatTime`](#u-35be9a2355)<br>← [`render`](#u-dba35684db) |
| <a id="u-885bcb55c1"></a>L160 | 回调 | 　↳ `symbols.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8ae1bf0045"></a>L161 | 回调 | 　↳ `symbols.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-13a675d2ae"></a>L162 | 回调 | 　↳ `others.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0807dafa84"></a>L163 | 回调 | 　↳ `others.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-46e01c2568"></a>L174–179 | 函数 | ↳ `listed()` | 按当前筛选（全部、自选、期货、股票）和排序返回要显示的标的；未指定排序时用服务器顺序。 | ← [`buildSymbols`](#u-5c325da676) |
| <a id="u-2ee49235a9"></a>L176 | 回调 | 　↳ `V.data.symbols.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3873156484"></a>L178 | 回调 | 　↳ `[...list].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-5c325da676"></a>L181–200 | 函数 | ↳ `buildSymbols()` | 按筛选和排序重建行情列表，登记每行的可变节点到 `V.rows`，更新表头的排序箭头；自选为空时显示提示。 | → [`listed`](#u-46e01c2568) [`patchSymbols`](#u-f5ff22e6c4)<br>← [`createMarketView`](#u-94ef03f7dd) [`renderSymbols`](#u-ae28c072de) [`actions.filter`](#u-4cea9018ce) [`actions.sort`](#u-5cdc456fc8) |
| <a id="u-eb9afddf7a"></a>L185–191 | 回调 | 　↳ `list.map(fn) callback(item)` | 生成一行标的按钮的骨架 HTML，数字和走势由 `patchSymbols` 填入。 |  |
| <a id="u-f5ff22e6c4"></a>L203–215 | 函数 | ↳ `patchSymbols()` | 只更新已有行的价格、涨跌、迷你走势和选中状态，不重建按钮，避免打断点击与滚动。 | → [`toneOf`](#u-2f8f034ff1) [`formatPrice`](#u-e8b869b23e) [`formatPercent`](#u-2d68ffbd59) [`sparkline`](#u-4cae3364ce)<br>← [`buildSymbols`](#u-5c325da676) [`renderSymbols`](#u-ae28c072de) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-ae28c072de"></a>L217–221 | 函数 | ↳ `renderSymbols()` | 决定行情列表重建还是局部更新：有排序且超过 `RESORT_MS`、又没有按住屏幕时重排，其余只更新数字。 | → [`buildSymbols`](#u-5c325da676) [`patchSymbols`](#u-f5ff22e6c4)<br>← [`render`](#u-dba35684db) |
| <a id="u-86a4d8cbf5"></a>L225–249 | 函数 | ↳ `renderQuote()` | 刷新报价区和下单抽屉标题：名称、代码、自选星标、现价、涨跌额与涨跌幅、最高最低、开盘、振幅、成交量和散户多空比。 | → [`quote`](#u-b88c9cd28f) [`toneOf`](#u-2f8f034ff1) [`formatPrice`](#u-e8b869b23e) [`formatNet`](#u-0be14589c0) [`formatPercent`](#u-2d68ffbd59) [`formatVolume`](#u-9e8c21bae5)<br>← [`createMarketView`](#u-94ef03f7dd) [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-814cfff32c"></a>L245 | 回调 | 　↳ `[ ['最高', formatPrice(item.high), toneOf(item.high - item.op…([label, value, color])` | （内联小回调） |  |
| <a id="u-74a5f39bdf"></a>L252–262 | 函数 | ↳ `renderTicker()` | 渲染图表上方的单行消息：财报夜进行中优先，其次是当前标的半小时内的非大户消息，再次是全市场最新要闻；整行点击打开资讯。 | → [`FEED_FILTER.main`](#u-51094af0ea) [`pad2`](#u-2e9343ada0) [`formatTime`](#u-35be9a2355)<br>← [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-23fa22374f"></a>L254 | 回调 | 　↳ `feed.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-980939f9c9"></a>L255 | 回调 | 　↳ `feed.find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-58f4b5ecf1"></a>L264–283 | 函数 | ↳ `renderChart()` | 把 K 线（分时图只取当天）、复盘标记、杠杆持仓的开仓线与强平线、囤股成本线和指标选择交给图表；换标的或周期后首次有数据时按画布宽度设定可见根数。 | → [`isLine`](#u-054eac9173) [`dayStart`](#u-03ee60f7e2) [`tf`](#u-7e5957dfc8) [`quote`](#u-b88c9cd28f)<br>← [`render`](#u-dba35684db) [`actions.overlay`](#u-42a69ccc4e) [`actions.study`](#u-304e70d0c3) |
| <a id="u-e4cea1246c"></a>L272 | 回调 | 　↳ `V.data.holdings.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-974575e0e1"></a>L275 | 回调 | 　↳ `V.bars.filter(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-bef33337b1"></a>L286–290 | 函数 | ↳ `renderMine()` | 渲染手机详情页图表下方当前标的的仓位卡片，没有仓位时清空；宽屏由样式隐藏。 | ← [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-a20a889070"></a>L287 | 函数 | 　↳ `own(item)` | 判断一笔仓位是否属于当前标的。 |  |
| <a id="u-5d71532695"></a>L295 | 函数 | ↳ `spotFee()` | 当前的囤股单边手续费率，取自接口的 `trader.spot_fee_rate`。 | ← [`renderSpot`](#u-d4d627b2d8) |
| <a id="u-3ce69ad187"></a>L297–299 | 函数 | ↳ `fillEstimate(box, rows, note)` | 把标签与数值的二元组列表渲染进预估框，可附一行说明，两个表单共用。 | ← [`renderSpot`](#u-d4d627b2d8) [`renderEstimate`](#u-5ef4b38feb) |
| <a id="u-c652722244"></a>L298 | 回调 | 　↳ `rows.map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-d4d627b2d8"></a>L301–339 | 函数 | ↳ `renderSpot()` | 渲染囤股表单。买入时预估股数、手续费和回本价；卖出时显示可卖股数、比例按钮、到手金额与盈亏，没有持股或已有待成交订单时禁用提交。按住期间不重建比例按钮。 | → [`quote`](#u-b88c9cd28f) [`pressed`](#u-2161e866ef) [`fillEstimate`](#u-3ce69ad187) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) [`formatPrice`](#u-e8b869b23e) …+2<br>← [`renderEstimate`](#u-5ef4b38feb) [`actions.action`](#u-2953d46265) [`actions.percent`](#u-382d75e385) |
| <a id="u-24dd3bde68"></a>L305 | 回调 | 　↳ `V.data.holdings.find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-81bdda6424"></a>L306 | 回调 | 　↳ `V.data.spot_orders.some(fn) callback(order)` | （内联小回调） |  |
| <a id="u-9c1ad0609b"></a>L317 | 回调 | 　↳ `rules.sell_percents.map(fn) callback(percent)` | （内联小回调） |  |
| <a id="u-5ef4b38feb"></a>L341–364 | 函数 | ↳ `renderEstimate()` | 先刷新囤股表单和可用余额，再按杠杆表单内容预估仓位价值、强平价、最大盈亏、手续费和抽成，并更新提交按钮。强平价公式与后端 `liquidationPrice` 一致，维持保证金率取自接口的 `rules`。 | → [`renderSpot`](#u-d4d627b2d8) [`quote`](#u-b88c9cd28f) [`fillEstimate`](#u-3ce69ad187) [`formatPrice`](#u-e8b869b23e) [`formatPercent`](#u-2d68ffbd59)<br>← [`renderTicket`](#u-c9b862fdc5) [`render`](#u-dba35684db) [`reloadSeries`](#u-6bbb825795) [`placeOrder`](#u-b4ce2edc72) [`actions.share`](#u-7462a22060) |
| <a id="u-90a9c52319"></a>L367 | 函数 | ↳ `toggleSheet(open)` | 打开或收起下单抽屉，即切换 `#view-market` 的 `sheet-open` 类；1100px 以上下单区常驻，这个类不起作用。 | ← [`createMarketView`](#u-94ef03f7dd) [`closeDetail`](#u-69d0c4dc12) [`placeOrder`](#u-b4ce2edc72) [`actions.sheet`](#u-625336bba0) [`back`](#u-1832a45a5b) [`hide`](#u-74e7dd28cb) |
| <a id="u-c9b862fdc5"></a>L369–377 | 函数 | ↳ `renderTicket()` | 渲染杠杆倍数按钮、多空方向和玩法切换的选中状态，按玩法显示对应表单，然后刷新预估。 | → [`pressed`](#u-2161e866ef) [`renderEstimate`](#u-5ef4b38feb)<br>← [`load`](#u-f1d664cf7d) [`actions.sheet`](#u-625336bba0) [`actions.mode`](#u-eeb0590195) [`actions.side`](#u-65301b9fe3) [`actions.leverage`](#u-af9c48c856) |
| <a id="u-b0061e0673"></a>L370 | 回调 | 　↳ `V.data.rules.leverages.map(fn) callback(value)` | （内联小回调） |  |
| <a id="u-cf042bac3f"></a>L381 | 函数 | ↳ `sideTag(item)` | 生成「多 / 空 + 杠杆」标签的 HTML，颜色由 `mk-side-long`、`mk-side-short` 决定。 | ← [`positionCard`](#u-25dc69f8cc) [`closedHtml`](#u-b2bb169841) [`whalesHtml`](#u-f0ad3e660c) |
| <a id="u-d2e3f9e5df"></a>L383 | 函数 | ↳ `symbolLink(item)` | 生成可点击的标的名称按钮，点击后打开该标的。 | ← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) [`openHtml`](#u-bcc38f9f39) |
| <a id="u-1e5e20c3fa"></a>L384 | 函数 | ↳ `cells(list)` | 把「标签、数值、颜色类」列表渲染成仓位卡片里的数据格；数值较长的加 `wide` 类，在手机上占整行。 | ← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) [`openHtml`](#u-bcc38f9f39) |
| <a id="u-da0c560005"></a>L384 | 回调 | 　↳ `list.map(fn) callback([label, value, tone])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6e9fd83a6b"></a>L385 | 函数 | ↳ `netOf(net, base)` | 生成盈亏金额加收益率的 HTML，按正负着色。 | → [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) [`formatPercent`](#u-2d68ffbd59)<br>← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) |
| <a id="u-fbf458373b"></a>L386 | 函数 | ↳ `priceOf(code)` | 从最新快照里取某个标的的现价。 | ← [`holdingCard`](#u-aca4214e1e) [`positionCard`](#u-25dc69f8cc) |
| <a id="u-1424e047e3"></a>L386 | 回调 | 　↳ `V.data.symbols.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aca4214e1e"></a>L388–395 | 函数 | ↳ `holdingCard(item)` | 生成一笔囤股的卡片 HTML：盈亏、股数、成本、均价、现价和「全部卖出」按钮；有待成交订单时禁用按钮。 | → [`symbolLink`](#u-d2e3f9e5df) [`netOf`](#u-6e9fd83a6b) [`cells`](#u-1e5e20c3fa) [`formatPrice`](#u-e8b869b23e) [`priceOf`](#u-fbf458373b) |
| <a id="u-1c9ab3c634"></a>L389 | 回调 | 　↳ `V.data.spot_orders.some(fn) callback(order)` | （内联小回调） |  |
| <a id="u-25dc69f8cc"></a>L397–409 | 函数 | ↳ `positionCard(item)` | 生成一笔杠杆仓位的卡片 HTML：盈亏、保证金、开仓与现价、强平价及距离、止盈止损，以及「止盈止损」「平仓」按钮；待成交时只显示保证金和「撤单」。 | → [`priceOf`](#u-fbf458373b) [`formatPrice`](#u-e8b869b23e) [`symbolLink`](#u-d2e3f9e5df) [`sideTag`](#u-cf042bac3f) [`netOf`](#u-6e9fd83a6b) [`cells`](#u-1e5e20c3fa) |
| <a id="u-bcc38f9f39"></a>L411–419 | 函数 | ↳ `openHtml()` | 「持有中」列表：依次列出待成交的囤股订单、囤股和杠杆仓位，全空时显示引导。 | → [`symbolLink`](#u-d2e3f9e5df) [`cells`](#u-1e5e20c3fa) |
| <a id="u-64b8f71f42"></a>L413–416 | 回调 | 　↳ `orders.map(fn) callback(order)` | 生成单笔待成交囤股订单的 HTML，说明买入金额或卖出比例。 |  |
| <a id="u-5b527048a2"></a>L421 | 函数 | ↳ `reasonOf(item)` | 返回历史记录的了结原因文字；囤股手动卖出显示为「卖出」。 | ← [`closedHtml`](#u-b2bb169841) [`announceClosed`](#u-9374d3db85) |
| <a id="u-b2bb169841"></a>L423–432 | 函数 | ↳ `closedHtml()` | 「已结束」列表：先给出总笔数、赚钱笔数和累计最高曾赚，再逐笔列出了结的交易。 | → [`sideTag`](#u-cf042bac3f) [`reasonOf`](#u-5b527048a2) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) [`formatTime`](#u-35be9a2355) [`formatPrice`](#u-e8b869b23e) |
| <a id="u-e8a9bd13d5"></a>L426–431 | 回调 | 　↳ `history.map(fn) callback(item)` | 生成单笔已了结交易的 HTML：名称、玩法、了结原因、净盈亏、时间与价格。 |  |
| <a id="u-1db7b2e9df"></a>L434–441 | 函数 | ↳ `feedHtml()` | 按二级分类筛出最多 30 条消息生成 HTML；要闻顶部附当天宏观文案，带标的的消息可点击打开该标的。 | → [`formatTime`](#u-35be9a2355)<br>← [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-aa629a3570"></a>L436 | 回调 | 　↳ `V.data.feed.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ade331bec8"></a>L439–440 | 回调 | 　↳ `items.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f0ad3e660c"></a>L443–454 | 函数 | ↳ `whalesHtml()` | 生成大户列表 HTML，每行一个 NPC 席位。 | → [`sideTag`](#u-cf042bac3f) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0) |
| <a id="u-8f691cb112"></a>L444–453 | 回调 | 　↳ `V.data.npcs.map(fn) callback(npc)` | 生成单个 NPC 席位的 HTML：名称、当前仓位方向与杠杆、累计盈亏、风格说明和浮动盈亏。 |  |
| <a id="u-a51905dbd1"></a>L446 | 回调 | 　　↳ `V.data.symbols.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2d1a4e4269"></a>L456–461 | 函数 | ↳ `rankHtml()` | 生成周榜 HTML，榜单未载入时显示提示；同时显示自己本周的笔数和盈亏。 | → [`formatNet`](#u-0be14589c0) [`list`](#u-a07f05bc5e) |
| <a id="u-a07f05bc5e"></a>L458 | 函数 | 　↳ `list(title, rows)` | `rankHtml` 里生成单个榜单（标题加名次列表，每行有名次、头像、显示名和盈亏）的 HTML。 | → [`avatarHtml`](#u-a09ab1c6cc) [`toneOf`](#u-2f8f034ff1) [`formatNet`](#u-0be14589c0)<br>← [`rankHtml`](#u-2d1a4e4269) |
| <a id="u-9d077f1746"></a>L458 | 回调 | 　　↳ `rows.map(fn) callback(row, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ff18f2f949"></a>L463–473 | 函数 | ↳ `renderAccount()` | 渲染持仓标签顶部的资金概览：可用缘元、持仓价值、浮动盈亏、累计净盈亏。 | → [`formatNet`](#u-0be14589c0) [`toneOf`](#u-2f8f034ff1)<br>← [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-266165555c"></a>L465 | 回调 | 　↳ `holdings.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-5a10c83fb5"></a>L465 | 回调 | 　↳ `positions.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-301e02b239"></a>L466 | 回调 | 　↳ `[...holdings, ...positions].reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-8c896bbf88"></a>L472 | 回调 | 　↳ `[ ['可用缘元', balance], ['持仓价值', value.toFixed(2)], ['浮动盈亏', f…([label, text, tone])` | （内联小回调） |  |
| <a id="u-543f9a8501"></a>L475 | 函数 | ↳ `showsQuotes()` | 手机列表页当前是否停在「行情」标签；宽屏始终为否。 | ← [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-43ea30d4a6"></a>L477–492 | 函数 | ↳ `renderPanel()` | 按当前标签渲染下方面板：同步根元素的 `is-detail`、`tab-quotes` 类、标签选中状态与持仓数量、资金概览和二级分类，再填入列表。 | → [`showsQuotes`](#u-543f9a8501) [`renderAccount`](#u-ff18f2f949) [`quote`](#u-b88c9cd28f) [`feedHtml`](#u-1db7b2e9df)<br>← [`createMarketView`](#u-94ef03f7dd) [`render`](#u-dba35684db) [`loadRank`](#u-3e6580471f) [`reloadSeries`](#u-6bbb825795) [`showTab`](#u-4829330a6a) [`actions.sub`](#u-29bc21c41f) |
| <a id="u-8b189560a8"></a>L489 | 回调 | 　↳ `SUB_TABS[V.tab].map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-dba35684db"></a>L494–505 | 函数 | ↳ `render()` | 每次收到数据后刷新页面；手指或鼠标按住期间不重建仓位卡片和下方面板，避免点击落空。 | → [`renderQuote`](#u-86a4d8cbf5) [`renderTicker`](#u-74a5f39bdf) [`renderChart`](#u-58f4b5ecf1) [`renderEstimate`](#u-5ef4b38feb) [`renderBrief`](#u-c7ff9d6733) [`renderSymbols`](#u-ae28c072de) …+2<br>← [`load`](#u-f1d664cf7d) |
| <a id="u-657f01c8aa"></a>L509–516 | 函数 | ↳ `mergeBars(snapshot)` | 合并增量 K 线：用新数据替换重叠部分并限制总数；全量请求则直接覆盖。 | ← [`load`](#u-f1d664cf7d) |
| <a id="u-272f4ff986"></a>L515 | 回调 | 　↳ `V.bars.filter(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-9374d3db85"></a>L519–531 | 函数 | ↳ `announceClosed(history)` | 按 `key` 对比已见过的历史，对新了结的交易弹提示，爆仓时加红色闪光；首次载入只记录。 | → [`reasonOf`](#u-5b527048a2) [`formatNet`](#u-0be14589c0)<br>← [`load`](#u-f1d664cf7d) |
| <a id="u-ef3bf21217"></a>L520 | 回调 | 　↳ `history.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3625b510d4"></a>L521 | 回调 | 　↳ `history.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f1d664cf7d"></a>L533–563 | 函数 | ↳ `async load(full = false)` | 请求 `market_snapshot` 并刷新页面，用令牌丢弃过期响应；分时图全量载入时只取当天，当日走势每 `TREND_MS` 附带请求一次；遇到拆合股会重新全量载入，401 交给登录处理。 | → [`isLine`](#u-054eac9173) [`dayStart`](#u-03ee60f7e2) [`tf`](#u-7e5957dfc8) [`mergeBars`](#u-657f01c8aa) [`announceClosed`](#u-9374d3db85) [`renderTicket`](#u-c9b862fdc5) …+1<br>← [`createMarketView`](#u-94ef03f7dd) [`schedule`](#u-0a4ba00620) [`reloadSeries`](#u-6bbb825795) [`placeOrder`](#u-b4ce2edc72) [`closeOrder`](#u-536fdbc3af) [`openProtect`](#u-3c86d2d6d9) …+1 |
| <a id="u-8219627625"></a>L542 | 回调 | 　↳ `snapshot.feed.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3e6580471f"></a>L565–572 | 函数 | ↳ `async loadRank()` | 请求 `market_rank` 并刷新周榜。 | → [`renderPanel`](#u-43ea30d4a6)<br>← [`showTab`](#u-4829330a6a) |
| <a id="u-0a4ba00620"></a>L574–581 | 函数 | ↳ `schedule()` | 安排下一次轮询；页面不可见时跳过请求，离开视图后停止。 | → [`load`](#u-f1d664cf7d)<br>← [`show`](#u-16304ffc6f) |
| <a id="u-9899bb4892"></a>L577–580 | 回调 | 　↳ `async setTimeout(fn) callback()` | 到时执行一次轮询，完成后再安排下一次。 |  |
| <a id="u-ada15cc6e4"></a>L583–588 | 函数 | ↳ `renderTools()` | 同步周期和指标按钮的选中状态；分时图下禁用均线和布林带按钮。 | → [`pressed`](#u-2161e866ef) [`isLine`](#u-054eac9173)<br>← [`createMarketView`](#u-94ef03f7dd) [`actions.frame`](#u-260d10ae5a) [`actions.overlay`](#u-42a69ccc4e) [`actions.study`](#u-304e70d0c3) |
| <a id="u-6bbb825795"></a>L591–606 | 函数 | ↳ `reloadSeries()` | 换标的或换周期时清空图表与旧 K 线，先用已有快照刷新文字部分，再全量载入。 | → [`tf`](#u-7e5957dfc8) [`isLine`](#u-054eac9173) [`patchSymbols`](#u-f5ff22e6c4) [`renderQuote`](#u-86a4d8cbf5) [`renderTicker`](#u-74a5f39bdf) [`renderEstimate`](#u-5ef4b38feb) …+3<br>← [`pickSymbol`](#u-897c15fd40) [`actions.frame`](#u-260d10ae5a) |
| <a id="u-9126a2dde0"></a>L610 | 函数 | ↳ `scroller()` | 返回页面的滚动容器 `.content`，找不到时用文档滚动元素。 | ← [`openDetail`](#u-18ae315c8a) [`closeDetail`](#u-69d0c4dc12) |
| <a id="u-18ae315c8a"></a>L612–618 | 函数 | ↳ `openDetail()` | 手机上从列表进入个股详情：记住列表滚动位置、加 `is-detail` 类并回到顶部；宽屏或已在详情时不处理。 | → [`scroller`](#u-9126a2dde0)<br>← [`pickSymbol`](#u-897c15fd40) |
| <a id="u-69d0c4dc12"></a>L620–625 | 函数 | ↳ `closeDetail()` | 从个股详情返回列表：收起下单抽屉、去掉 `is-detail` 类并恢复列表滚动位置。 | → [`toggleSheet`](#u-90a9c52319) [`scroller`](#u-9126a2dde0)<br>← [`actions.openFeed`](#u-4954aae03d) [`back`](#u-1832a45a5b) |
| <a id="u-b9ab4ff406"></a>L627–630 | 函数 | ↳ `toggleMax(open)` | 开关全屏看图，即切换 `.mk-main` 的 `is-max` 类并同步按钮状态。 | ← [`actions.max`](#u-718b4a610e) [`back`](#u-1832a45a5b) [`hide`](#u-74e7dd28cb) |
| <a id="u-897c15fd40"></a>L632–639 | 函数 | ↳ `pickSymbol(symbol)` | 打开一只标的：与当前不同时切换并重新载入 K 线，手机上同时进入详情页。 | → [`reloadSeries`](#u-6bbb825795) [`openDetail`](#u-18ae315c8a) |
| <a id="u-4829330a6a"></a>L641–646 | 函数 | ↳ `showTab(tab)` | 切换标签；`quotes` 只在手机上出现，其余记入 `V.tab`；切到榜单时请求周榜。 | → [`renderPanel`](#u-43ea30d4a6) [`loadRank`](#u-3e6580471f)<br>← [`actions.openFeed`](#u-4954aae03d) |
| <a id="u-b4ce2edc72"></a>L651–672 | 函数 | ↳ `async placeOrder(path, body)` | 下单共用流程：防重复点击、带请求编号调用接口、更新余额、切到「持有中」并收起下单抽屉；失败时弹提示并返回 `false`。 | → [`renderEstimate`](#u-5ef4b38feb) [`toggleSheet`](#u-90a9c52319) [`load`](#u-f1d664cf7d)<br>← [`submitSpot`](#u-a626554415) [`submitOrder`](#u-9b65e49854) [`actions.sell`](#u-8beb96e644) |
| <a id="u-a626554415"></a>L674–678 | 函数 | ↳ `submitSpot(event)` | 囤股表单提交处理：按当前方向调用 `placeOrder`，买入传金额，卖出传比例。 | → [`placeOrder`](#u-b4ce2edc72) |
| <a id="u-9b65e49854"></a>L680–692 | 函数 | ↳ `async submitOrder(event)` | 杠杆表单提交处理：收集方向、保证金、杠杆和止盈止损交给 `placeOrder`，成功后清空止盈止损。 | → [`placeOrder`](#u-b4ce2edc72) |
| <a id="u-536fdbc3af"></a>L694–702 | 函数 | ↳ `async closeOrder(id)` | 提交平仓或撤单请求并立即刷新。 | → [`load`](#u-f1d664cf7d)<br>← [`actions.close`](#u-7afffd5a39) |
| <a id="u-3c86d2d6d9"></a>L704–726 | 函数 | ↳ `openProtect(id)` | 打开某笔持仓的止盈止损弹窗。 | → [`formatPrice`](#u-e8b869b23e) [`$`](#u-9e6aaeb034) [`load`](#u-f1d664cf7d)<br>← [`actions.protect`](#u-6867334ac6) |
| <a id="u-afa92b17a3"></a>L705 | 回调 | 　↳ `V.data.positions.find(fn) callback(position)` | （内联小回调） |  |
| <a id="u-a9d5821526"></a>L715–725 | 回调 | 　↳ `async $('#marketProtect').addEventListener('submit') callback(event)` | 保存止盈止损，成功后关闭弹窗并刷新，失败则提示原因。 |  |
| <a id="u-29f73fadad"></a>L728–742 | 函数 | ↳ `openRules()` | 打开规则弹窗，说明成交方式、两种玩法、费用以下单显示为准、诱多诱空和财报夜，数值取自接口的 `rules`。不写平衡设计相关的内容。 |  |
| <a id="u-237c030a12"></a>L747 | 回调 | ↳ `FRAMES.map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-8a5ab43881"></a>L748 | 回调 | ↳ `OVERLAYS.map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-4f67475d99"></a>L748 | 回调 | ↳ `SUBS.map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-b4fac005ea"></a>L749 | 回调 | ↳ `Object.entries(TOOL_ICON).map(fn) callback([key, label])` | （内联小回调） |  |
| <a id="u-2f993a904c"></a>L753 | 回调 | ↳ `refs.root.addEventListener('pointerdown') callback()` | （内联小回调） |  |
| <a id="u-30cf1ca9f7"></a>L755 | 回调 | ↳ `window.addEventListener(name) callback()` | （内联小回调） |  |
| <a id="u-92993b14aa"></a>L755 | 回调 | 　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8beb96e644"></a>L760–763 | 函数 | ↳ `actions.sell(value, button)` | 仓位卡片上的「全部卖出」：禁用按钮后按比例提交该标的的卖单。 | → [`placeOrder`](#u-b4ce2edc72) |
| <a id="u-4954aae03d"></a>L766–771 | 函数 | ↳ `actions.openFeed()` | 点击图表上方的消息：手机先退出详情，再切到资讯的要闻分类；宽屏把标签栏滚进视野。 | → [`closeDetail`](#u-69d0c4dc12) [`showTab`](#u-4829330a6a) |
| <a id="u-260d10ae5a"></a>L772–778 | 函数 | ↳ `actions.frame(value)` | 切换图表周期，记住选择并重新载入；点当前周期不处理。 | → [`savePrefs`](#u-d0033c5299) [`renderTools`](#u-ada15cc6e4) [`reloadSeries`](#u-6bbb825795) |
| <a id="u-42a69ccc4e"></a>L779–784 | 函数 | ↳ `actions.overlay(value)` | 切换主图指标，再点一次关闭，记住选择并重画。 | → [`savePrefs`](#u-d0033c5299) [`renderTools`](#u-ada15cc6e4) [`renderChart`](#u-58f4b5ecf1) |
| <a id="u-304e70d0c3"></a>L785–790 | 函数 | ↳ `actions.study(value)` | 切换副图指标，再点一次关闭，记住选择并重画。 | → [`savePrefs`](#u-d0033c5299) [`renderTools`](#u-ada15cc6e4) [`renderChart`](#u-58f4b5ecf1) |
| <a id="u-dc1d28af49"></a>L791 | 函数 | ↳ `actions.zoom(value)` | 加减按钮缩放图表。 |  |
| <a id="u-718b4a610e"></a>L792 | 函数 | ↳ `actions.max()` | 切换全屏看图。 | → [`toggleMax`](#u-b9ab4ff406) |
| <a id="u-4cea9018ce"></a>L793–797 | 函数 | ↳ `actions.filter(value)` | 切换行情列表的筛选并重建列表。 | → [`pressed`](#u-2161e866ef) [`buildSymbols`](#u-5c325da676) |
| <a id="u-5cdc456fc8"></a>L798–803 | 函数 | ↳ `actions.sort(value)` | 点击表头排序：依次为降序、升序、恢复默认顺序。 | → [`buildSymbols`](#u-5c325da676) |
| <a id="u-625336bba0"></a>L804–808 | 函数 | ↳ `actions.sheet(value)` | 手机底部的「囤股」「杠杆」按钮：切到对应玩法并打开下单抽屉。 | → [`renderTicket`](#u-c9b862fdc5) [`toggleSheet`](#u-90a9c52319) |
| <a id="u-eeb0590195"></a>L809–812 | 函数 | ↳ `actions.mode(value)` | 在下单区内切换囤股与杠杆。 | → [`renderTicket`](#u-c9b862fdc5) |
| <a id="u-2953d46265"></a>L813–817 | 函数 | ↳ `actions.action(value)` | 切换囤股的买入与卖出；先清除按住状态，保证表单立即重建。 | → [`renderSpot`](#u-d4d627b2d8) |
| <a id="u-382d75e385"></a>L818–822 | 函数 | ↳ `actions.percent(value)` | 选择卖出比例；先清除按住状态，保证按钮立即刷新。 | → [`renderSpot`](#u-d4d627b2d8) |
| <a id="u-65301b9fe3"></a>L823–826 | 函数 | ↳ `actions.side(value)` | 切换杠杆的做多与做空。 | → [`renderTicket`](#u-c9b862fdc5) |
| <a id="u-af9c48c856"></a>L827–830 | 函数 | ↳ `actions.leverage(value)` | 选择杠杆倍数。 | → [`renderTicket`](#u-c9b862fdc5) |
| <a id="u-7462a22060"></a>L831–838 | 函数 | ↳ `actions.share(value)` | 按余额比例填写买入金额或保证金，并受接口给出的剩余额度限制（做多做空的最大赔付不同，额度也不同）。 | → [`renderEstimate`](#u-5ef4b38feb) |
| <a id="u-29bc21c41f"></a>L840–843 | 函数 | ↳ `actions.sub(value)` | 切换当前标签的二级分类。 | → [`renderPanel`](#u-43ea30d4a6) |
| <a id="u-7afffd5a39"></a>L844–847 | 函数 | ↳ `actions.close(value, button)` | 平仓或撤单：禁用按钮后调用 `closeOrder`。 | → [`closeOrder`](#u-536fdbc3af) |
| <a id="u-6867334ac6"></a>L848 | 函数 | ↳ `actions.protect(value)` | 打开某笔仓位的止盈止损弹窗。 | → [`openProtect`](#u-3c86d2d6d9) |
| <a id="u-ef0ac34142"></a>L850–859 | 回调 | ↳ `refs.root.addEventListener('click') callback(event)` | 页面点击委托：点遮罩或关闭按钮收起下单抽屉，其余按钮按 `data-*` 名称到 `actions` 里找对应动作执行；还没有数据时忽略。 |  |
| <a id="u-83d58fc2b6"></a>L857 | 回调 | 　↳ `Object.keys(actions).find(fn) callback(name)` | （内联小回调） |  |
| <a id="u-f49bb25963"></a>L860–868 | 回调 | ↳ `refs.star.addEventListener('click') callback()` | 星标按钮：把当前标的加入或移出自选，保存到本机并提示；正在看自选列表时重建列表。 |  |
| <a id="u-635db4e16c"></a>L863 | 回调 | 　↳ `prefs.stars.filter(fn) callback(code)` | （内联小回调） |  |
| <a id="u-9ac6cce094"></a>L874 | 回调 | ↳ `phone.addEventListener('change') callback()` | （内联小回调） |  |
| <a id="u-f4a06a82da"></a>L875–877 | 回调 | ↳ `document.addEventListener('visibilitychange') callback()` | 页面重新可见时立即刷新一次行情。 |  |
| <a id="u-16304ffc6f"></a>L880–885 | 函数 | ↳ `show()` | 进入股市视图时启动载入和轮询，重复调用无副作用。 | → [`load`](#u-f1d664cf7d) [`schedule`](#u-0a4ba00620) |
| <a id="u-1832a45a5b"></a>L889–895 | 函数 | ↳ `back()` | 供安卓返回键和 Esc 使用，依次收起下单抽屉、全屏图表、手机上的个股详情；没有可收的返回 `false`。 | → [`toggleSheet`](#u-90a9c52319) [`toggleMax`](#u-b9ab4ff406) [`closeDetail`](#u-69d0c4dc12) |
| <a id="u-74e7dd28cb"></a>L896–902 | 函数 | ↳ `hide()` | 离开股市视图时收起下单抽屉和全屏图表、停止轮询并作废未返回的请求。 | → [`toggleSheet`](#u-90a9c52319) [`toggleMax`](#u-b9ab4ff406) |
| <a id="u-d0bace6408"></a>L904–910 | 函数 | ↳ `reset()` | 换账号时停掉页面并清空快照、K 线、榜单、走势和列表，手机回到行情列表。 |  |

### `public/_v024/minigames/pass/motion.js` <a id="f-eb085def8e"></a>

> 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。

- 类型 js · 82 行 · 2,764 字节 · blob `e1b69449b9` · 解析：acorn (module) · 索引单元 16
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

**导出**：[`glide`](#u-e6cf71f419)、[`createTabGlide`](#u-b23458d59f)、[`setSystemBars`](#u-ec9fb715c5)、[`coverSystemBars`](#u-77334cd7ea)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-702368cae3"></a>L3 | const | `root` | `<html>` 元素，过渡方向写在它的 `data-go` 上，由 `ui.css` 决定动画。 |  |
| <a id="u-c20e65275f"></a>L4 | const | `still` | 系统「减少动态效果」的媒体查询；命中时页面直接切换、导航滑块不动画。 |  |
| <a id="u-9ca50dce44"></a>L5 | let | `current` | 正在进行的那次过渡的标记，用来判断收尾时有没有被新的过渡顶替。 |  |
| <a id="u-e6cf71f419"></a>L8–28 | 函数 | `glide(update, go = 'fade')` | 带过渡地换页面内容。`update` 负责换内容，`go` 是方向（`next`、`prev`、`in`、`out`、`fade`）；支持 View Transitions 的浏览器先截下旧画面，新旧两张一起动，内容换得慢也不卡；不支持时只让新页面滑入。页面在后台或系统要求减少动态效果时直接换。 | ← [`setView`](#u-4ffe42dcf6) |
| <a id="u-d1cdb149bd"></a>L16–18 | 函数 | ↳ `done()` | 过渡结束后去掉方向标记，被新的过渡顶替时不动。 |  |
| <a id="u-0517d872cb"></a>L22 | 回调 | ↳ `run.ready.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-b23458d59f"></a>L31–59 | 函数 | `createTabGlide(bar)` | 给导航栏加一个跟着当前页滑动的底块 `.tab-glide`，返回一个函数，把当前页的按钮传给它就滑过去；导航栏尺寸变化时重新对位。 | → [`place`](#u-0f80f8e532)<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-0f80f8e532"></a>L38–43 | 函数 | ↳ `place()` | 把底块放到当前按钮的位置和宽度，按钮还没有宽度时跳过。 | ← [`createTabGlide`](#u-b23458d59f) |
| <a id="u-2e864e9184"></a>L45–58 | 回调 | ↳ `(returned fn)(next)` | 把底块滑到新的按钮下面：先直接就位，再从旧位置播一段动画，中途按距离拉长一点；第一次定位、位置没变或减少动态效果时不播。 |  |
| <a id="u-2a4649239a"></a>L52 | 回调 | 　↳ `glider.getAnimations().forEach(fn) callback(animation)` | （内联小回调） |  |
| <a id="u-b5e5f43f17"></a>L61 | 注释 | `---------- 系统栏 ----------` |  |  |
| <a id="u-be391b83a4"></a>L63 | let | `themeDark` | 当前主题是不是深色，由 `setSystemBars` 写入。 |  |
| <a id="u-88e924e47c"></a>L64 | let | `covered` | 是否有全屏深色画面盖着，由 `coverSystemBars` 写入。 |  |
| <a id="u-be4973176a"></a>L66–70 | 函数 | `paintBars()` | 按主题和是否被深色画面盖住，设置浏览器地址栏颜色（`theme-color`，跳过按系统明暗写死的那种）和安卓 APP 的系统栏。 | ← [`setSystemBars`](#u-ec9fb715c5) [`coverSystemBars`](#u-77334cd7ea) |
| <a id="u-ec9fb715c5"></a>L73–76 | 函数 | `setSystemBars(dark)` | 系统栏跟随主题，由 `app.js` 的 `applyTheme` 调用。 | → [`paintBars`](#u-be4973176a)<br>← [`applyTheme`](#u-7300210f8f) |
| <a id="u-77334cd7ea"></a>L79–82 | 函数 | `coverSystemBars(on)` | 检视、开盒这类全屏深色画面打开时让系统栏也变深，关掉时传假换回来。 | → [`paintBars`](#u-be4973176a)<br>← [`openCardViewer`](#u-694bc05228) [`close`](#u-b373cf809c) [`playReveal`](#u-f3922c2074) |

### `public/_v024/minigames/pass/pass-art.js` <a id="f-fa313c4d41"></a>

> 做一张通行证两面的贴图：`composeArt` 决定画面要不要前后错开、字怎么排，卡面交给 `card-face.js`、`card-layers.js`，星星交给 `card-badge.js`，卡背交给 `pass-back.js`，伤痕也在这里画好；`flatFaces` 合出没有 3D 时用的正反面；另导出 `isLens`。不依赖 three.js、不碰页面，平时在后台线程 `pass-worker.js` 里跑，由 `pass-press.js` 调度。

- 类型 js · 79 行 · 4,083 字节 · blob `cfb3f0247b` · 解析：acorn (module) · 索引单元 12
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)、[`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-09b6c35251"></a>L2 | `./card-badge.js?v=20261229-84` | `badgeArt` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-9a9092b50b"></a>L3 | `./card-face.js?v=20261229-84` | `fetchEarly, passFront` | [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) |
| <a id="u-766f0e488b"></a>L4 | `./card-layers.js?v=20261229-84` | `depthUrl, passLayers, passPair, wholeFace` | [`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1) |
| <a id="u-914574d06e"></a>L5 | `./card-words.js?v=20261229-84` | `stampBadge, stampWords` | [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) |
| <a id="u-e20dab2434"></a>L6 | `./box-art.js?v=20261229-84` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-0aa43fd0a0"></a>L7 | `./pass-back.js?v=20261229-84` | `rearFlat, rearGround, rearInk` | [`public/_v024/minigames/pass/pass-back.js`](#f-0591177489) |
| <a id="u-f598aa4eff"></a>L8 | `./pass-traits.js?v=20261229-84` | `colorOf, marksOf, rankOf, starCount` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`isLens`](#u-0797cbfe24)、[`composeArt`](#u-9d89b3512d)、[`flatFaces`](#u-53ad59c6fb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0797cbfe24"></a>L11 | 函数 | `isLens(tier, finish)` | 判断是不是光栅卡：稀有品质、`finish` 为 3。 | ← [`composeArt`](#u-9d89b3512d) [`pictureOf`](#u-5b98929684) |
| <a id="u-ee6f8bb1ef"></a>L14 | 函数 | `otherArt(url)` | 由立绘地址得到同一位干员另一阶段（精一换精二，精二换精一）的立绘地址，光栅卡翻出来的另一张卡面用。 | ← [`composeArt`](#u-9d89b3512d) |
| <a id="u-3c6e356979"></a>L14 | 回调 | ↳ `url?.replace(/_([12])\.webp/) callback(_, stage)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9d89b3512d"></a>L21–67 | 函数 | `async composeArt(card)` | 导出：做好通行证两面的贴图，返回的图都是画布。`rear` 是卡背的底，`ink` 是印在上面的字。成品卡面都交给 `passLayers` 去掉文字栏、把字换成重新排的，星星用 `badgeArt` 按官方星级另画；`deep` 决定画面要不要前后错开：特殊款式（光栅除外）和大隐藏的所有款式才错开，其余是合好的一整张，最低一档不读深度图。排字用的 `text` 有英文名、精英几阶段（看图的地址）、第几期（卡面图文件名）和钢印号（没有就用文件名开头的样卡编号，`false` 就不印）。`marks` 是正反面的伤痕图，背面种子 +977。一开始就用 `fetchEarly` 同时取立绘和深度图。不碰页面，后台线程里也能跑。 | → [`colorOf`](#u-ccae5ee913) [`rankOf`](#u-7d2501a64b) [`isLens`](#u-0797cbfe24) [`depthUrl`](#u-4481f5fbe9) [`fetchEarly`](#u-2a37126e82) [`passFront`](#u-10eb2dcae2) …+9<br>← [`passArt`](#u-a7d02b14fe) [`self.onmessage`](#u-db4203caa4) |
| <a id="u-53ad59c6fb"></a>L70–79 | 函数 | `flatFaces({ front, rear, ink, layers, words, badge, prism })` | 导出：没有 3D 时用的平面正反面。分了层的先合成一张，再把字和星星直接印上去；卡背把底和字合成一张。只认页面里做的画布。 | → [`rearFlat`](#u-880ea44a18) [`surface`](#u-8cea797c85) [`wholeFace`](#u-dcbfa0dba1) [`stampWords`](#u-e7b4aac8e5) [`stampBadge`](#u-f3af60c9f9) |

### `public/_v024/minigames/pass/pass-back.js` <a id="f-0591177489"></a>

> 通行证的背面、挂带和布标，全部用 canvas 现画，印着字的都画成两倍大。卡背分成底 `rearGround` 和字 `rearInk` 两张，字单独盖上去才一直清楚；`rearFlat` 合成一张给没有 3D 时用。由 `pass-art.js` 和 `pass-model.js` 导入，画笔来自 `box-art.js`。

- 类型 js · 96 行 · 3,682 字节 · blob `f78fa278d7` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-87fadd05f5"></a>L2 | `./box-art.js?v=20261229-84` | `INK, NARROW, PAPER, PRINT, hatch, surface, tower, type` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |

**导出**：[`strapArt`](#u-88cd74c0c2)、[`labelArt`](#u-f79267ff22)、[`rearGround`](#u-09d5b50051)、[`rearInk`](#u-77b3ce482c)、[`rearFlat`](#u-880ea44a18)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-57794715c8"></a>L5 | const | `FINE` | 印着字的画布比坐标大几倍（2 倍），凑近了看字也清楚。只由 `page` 使用。 |  |
| <a id="u-59807e71ab"></a>L8–12 | 函数 | `page(width, height, color)` | 按 `FINE` 倍大小开一块画布并放大坐标，之后照原来的尺寸写。`strapArt`、`labelArt`、`rearInk` 用。 | → [`surface`](#u-8cea797c85)<br>← [`strapArt`](#u-88cd74c0c2) [`labelArt`](#u-f79267ff22) [`rearInk`](#u-77b3ce482c) |
| <a id="u-461074f8a0"></a>L15–18 | 函数 | `once(draw)` | 包一层，让每张卡都一样的图只画一次，之后返回同一张画布。 | ← [`strapArt`](#u-88cd74c0c2) [`labelArt`](#u-f79267ff22) |
| <a id="u-a52d211b6a"></a>L17 | 回调 | ↳ `(returned fn)()` | （内联小回调） |  |
| <a id="u-88cd74c0c2"></a>L21–40 | const | `strapArt` | 导出：黑色挂带的贴图：平纹织带，中间一块斜纹，旁边竖排 RHODES ISLAND。只画一次。 | → [`once`](#u-461074f8a0) [`page`](#u-59807e71ab) [`hatch`](#u-d7f7c1b556) [`type`](#u-32a41c65be)<br>← [`makeStrap`](#u-629964d2c7) |
| <a id="u-05c94976fc"></a>L21–40 | 回调 | ↳ `once(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f79267ff22"></a>L43–53 | const | `labelArt` | 导出：缝在挂带侧面的米白布标的贴图，印着字和小图案。只画一次。 | → [`once`](#u-461074f8a0) [`page`](#u-59807e71ab) [`tower`](#u-8a32d1c8dc) [`type`](#u-32a41c65be)<br>← [`makeStrap`](#u-629964d2c7) |
| <a id="u-e406407d51"></a>L43–53 | 回调 | ↳ `once(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-09d5b50051"></a>L56–64 | 函数 | `rearGround(color)` | 导出：卡背的底，700×1400：左侧浅灰一条，其余是星级颜色的色块和一排斜纹，不带字。由 `passArt` 调用。 | → [`surface`](#u-8cea797c85) [`hatch`](#u-d7f7c1b556)<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-77b3ce482c"></a>L67–88 | 函数 | `rearInk(card)` | 导出：印在卡背上的字、条码和罗德岛塔徽，其余透明，两倍大。单独一层，由印刷着色器按屏幕的分辨率盖上去才一直清楚。长名字在 THE 前面折成两行，再缩到放得下。`card` 用 `name`、`title`、`sub`。由 `composeArt` 调用。 | → [`page`](#u-59807e71ab) [`type`](#u-32a41c65be) [`tower`](#u-8a32d1c8dc)<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-965f3d9404"></a>L83 | 回调 | ↳ `lines.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-974ba2d083"></a>L84 | 回调 | ↳ `lines.reverse().forEach(fn) callback(line, index)` | （内联小回调） |  |
| <a id="u-880ea44a18"></a>L91–96 | 函数 | `rearFlat(ground, ink)` | 导出：把卡背的底和字合成一张两倍大的画布，没有 3D 或卡面读不到时用。 | → [`surface`](#u-8cea797c85)<br>← [`composeArt`](#u-9d89b3512d) [`flatFaces`](#u-53ad59c6fb) |

### `public/_v024/minigames/pass/pass-effects.js` <a id="f-cc4d603bb4"></a>

> 画面着色器里各种款式的光效（GLSL 文本），导出 `EFFECTS`（由 `pass-shader.js` 拼接）、两份着色器公用的 `BASICS`（`pass-print.js` 也用）和噪声函数 `NOISE`（`pass-wear.js` 也用）。

- 类型 js · 212 行 · 13,756 字节 · blob `7ed1a0c93f` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)、[`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d)
- 引用：[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)、[`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d)

**导出**：[`NOISE`](#u-bbcb25ba88)、[`BASICS`](#u-5cf3d2af44)、[`EFFECTS`](#u-0a1169a915)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bbcb25ba88"></a>L3–9 | const | `NOISE` | 随机数 `hash`、噪声 `noise` 和四层叠加的 `fbm`（GLSL 文本），`EFFECTS` 和 `pass-wear.js` 共用。 |  |
| <a id="u-5cf3d2af44"></a>L12–19 | const | `BASICS` | 导出：画面和印刷两份着色器都要的公用函数（GLSL 文本）：`NOISE` 的随机数和噪声、彩虹色 `rainbow`、到卡边或挂孔边的距离 `rimOf`。`EFFECTS` 和 `pass-print.js` 拼接使用。 |  |
| <a id="u-0a1169a915"></a>L21–212 | const | `EFFECTS` | 导出：画面着色器里各种款式的光效函数（GLSL 文本），拼进 `pass-shader.js` 的 `PICTURE_FRAGMENT`，放在 `main` 前面：先拼进公用的 `BASICS`，再是按宏分开的三份款式——不带宏的 `simple`、`rare`、`epic`，`HIGH` 的 `corona`、`flames`、`iris`、`cascade` 和猩红的光幕 `cascade` 和血（`rivulet` 是一股血有多厚，`melt` 让挨着的融到一起，`bleeding` 把卡顶渗出来的一层和大小三排往下淌的加起来，`bleed` 按厚度画出颜色、影子和湿亮的高光，不留固定的血渍），`PRISM` 的 `beams`、`prismatic`。 |  |

### `public/_v024/minigames/pass/pass-glow.js` <a id="f-cbf964e954"></a>

> 通行证背后的光晕和飘动的光点，以及亮相时的一闪；默认款式和前两档只有柔光，第三档的特殊款式有四种、第四档有三种，红色大隐藏是深红色的，背后有往下淌的光和慢慢落下的火星，棱彩版是掺白的彩虹色、不带光点。导出 `makeGlow`，检视（`pass-inspect.js`）和开盒（`unbox.js`）共用。

- 类型 js · 147 行 · 8,298 字节 · blob `5fc7ec2704` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a65fc03401"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |

**导出**：[`makeGlow`](#u-15a4883787)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bd1f53d3e9"></a>L5 | const | `FLAT_VERTEX` | 背景光平面的顶点着色器，只传出 `uv`。 |  |
| <a id="u-157387b67d"></a>L6–70 | const | `AURA_FRAGMENT` | 背景光片元着色器：中心向外的柔光，默认款式和前两档只有这一层；第三档的特殊款式按 `finish` 分为光芒、极光、星河旋臂、六道分色光，第四档以上分为双层放射光（日冕）、火舌（流火）、旋转彩环（虹彩），红色大隐藏把颜色换成深红、中心略亮，另加一道道往下淌的光，棱彩版（`prism`）换成绕圈流动的彩虹色，掺了一些白，默认款式时掺得更多。`burst` 小于 1 时再叠加亮相的一闪：中心闪光、往外荡的光环，第三档以上多一圈光芒。 |  |
| <a id="u-495ee9165a"></a>L72–90 | const | `MOTE_VERTEX` | 光点顶点着色器：每个点按 `born` 里的起点、相位和速度循环运动，`flow` 决定往上飘、往下落、绕着卡转还是像火星往上窜；亮相时（`burst`）从中心往外散开并放大，点大小随距离缩放；把明暗 `life` 传给片元着色器。 |  |
| <a id="u-ca7364cb86"></a>L91–97 | const | `MOTE_FRAGMENT` | 光点片元着色器：在点精灵里画带十字星芒的亮点，颜色是 `tint` 按 `pale` 掺白（平时一半，红色大隐藏的火星只掺一点）。 |  |
| <a id="u-d934e8b877"></a>L98 | const | `FLOW` 键：`2` `3` `4` | 史诗（2）、传说（3）和大隐藏（4）的各款式（首位是默认款式）各自用哪种光点动法，数字含义见 `MOTE_VERTEX` 的 `flow`；红色大隐藏的默认款式是往下落。 |  |
| <a id="u-15a4883787"></a>L101–147 | 函数 | `makeGlow({ tier, finish, prism }, color)` | 按分档、款式和是否棱彩版建一组背景光，最低一档的素面卡返回 `null`。含一块光晕平面，第三档以上的特殊款式再加一群光点（第三档 52 个，再往上 120 个）；红色大隐藏的默认款式猩红也有 48 个橙红的火星慢慢往下落；棱彩版不带光点。返回 `group`、`tick`、`dispose`。由 `pass-inspect.js` 和 `unbox.js` 使用。 | → [`glowing`](#u-15d22216a5)<br>← [`Inspect.constructor`](#u-bb0c2c168f) [`warmPool`](#u-2768a7571a) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-b594c89c13) |
| <a id="u-15d22216a5"></a>L108–110 | 函数 | ↳ `glowing(vertexShader, fragmentShader, extra)` | 用给定着色器和 uniforms 造一个叠加混合、透明、不写深度的发光材质，颜色、时间、亮度、亮相进度共用同一份 uniforms，另带是否棱彩版的 `prism`。 | ← [`makeGlow`](#u-15a4883787) |
| <a id="u-e2b76d4563"></a>L134–138 | 函数 | ↳ `tick(now, level = 1, flash = 1)` | 每帧更新时间、亮度和亮相闪光的进度（1 表示放完）。 |  |
| <a id="u-3d4691bafe"></a>L139–145 | 函数 | ↳ `dispose()` | 从场景移除并释放几何和材质。 |  |

### `public/_v024/minigames/pass/pass-inspect.js` <a id="f-796b92f88c"></a>

> 检视用的 3D 舞台：`Inspect` 在 `Stage` 上实现借常驻的画布、准备好才露面、拖动旋转、翻面、缩放平移、对光、卡顿时只降画面清晰度（字不降，不卡了再升回去）和分享用的拍照，背景光来自 `pass-glow.js`。导出 `createInspect`，只由 `card-viewer.js` 按需导入。

- 类型 js · 243 行 · 8,937 字节 · blob `c383b9836b` · 解析：acorn (module) · 索引单元 31
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-6fb313e018"></a>L2 | `./pass-model.js?v=20261229-84` | `Stage, clamp, makePass` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-33e58c48ad"></a>L3 | `./pass-traits.js?v=20261229-84` | `LOW, ROOM` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-b36f220187"></a>L4 | `./pass-glow.js?v=20261229-84` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-8c38d4aecd"></a>L5 | `./pass-pool.js?v=20261229-84` | `borrow` | [`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70) |
| <a id="u-718e0df04f"></a>L6 | `./foley.js?v=20261229-84` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createInspect`](#u-e134555fcd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fc3634d059"></a>L8 | const | `ZOOM_MAX` | 检视时放大倍数的上限。 |  |
| <a id="u-fbdc732a5a"></a>L9 | const | `FRAME` | 检视器待机时的最小帧间隔（约 31 帧每秒），用于省电。 |  |
| <a id="u-e5fa534333"></a>L11 | const | `SLOW` | 两帧间隔超过这么多毫秒（45）就算卡，`Inspect.pace` 用它判断要不要降画面的清晰度；字不降。 |  |
| <a id="u-8cd5ca9f5f"></a>L12 | const | `PICTURE_MIN` | 画面最低降到每个 CSS 像素几个点（0.75），`Inspect.pace` 按画布的倍率换算成 `detail` 的下限。 |  |
| <a id="u-d193872dc2"></a>L14 | const | `CALM` | 连着多少帧不卡（120 帧）就把画面的清晰度升回一档，`Inspect.pace` 用。 |  |
| <a id="u-9a493c1e08"></a>L15 | const | `still` | 系统「减少动态效果」的媒体查询；命中时不做待机摆动，静止后停止重绘。 |  |
| <a id="u-dc79955332"></a>L17–240 | 类 | `class Inspect extends Stage` | 检视舞台，继承 `Stage`：准备好才露面，拖动旋转、点按翻面、双指或滚轮放大后平移，可对光摆动和凑近看磨损，背后的光由 `makeGlow` 提供，显卡跟不上时只降画面的清晰度、字不降，还能拍正面照给分享用。由 `createInspect` 创建。 | ← [`createInspect`](#u-e134555fcd) |
| <a id="u-bb0c2c168f"></a>L18–42 | 方法 | ↳ `Inspect.constructor(stage, art, { color, onZoom, onReady, lost })` | 用 `borrow` 借 `pass-pool.js` 备好的画布（没有就新开），初始化视角与缩放状态，记下画面能到的最高清晰度 `best`，用 `makePass` 摆出通行证，用 `makeGlow` 加上背景光（最低一档的素面卡没有），绑定滚轮缩放，先摆好一帧的位置，再调 `enter` 在后台准备。`color` 是星级颜色，`onZoom` 在放大/还原切换时回调，`onReady` 在能露面时回调。 | → [`borrow`](#u-7cfdb0ccf2) [`makePass`](#u-258979a9ad) [`makeGlow`](#u-15a4883787) |
| <a id="u-b9355f6e02"></a>L36–39 | 函数 | 　↳ `stage.onwheel(event)` | 滚轮缩放：按 `deltaY` 指数调整目标倍数，并阻止页面滚动。 |  |
| <a id="u-c2074b9372"></a>L45–57 | 方法 | ↳ `async Inspect.enter(onReady)` | 入场：先藏起卡背，等 `prime` 把看得见的都备好（期间关掉就停下），调 `onReady`、播放音效，从正对着的位置左右晃一下，1.3 秒收住；晃完再传卡背的贴图并露出来，不耽误露面。 |  |
| <a id="u-771860048c"></a>L51–53 | 回调 | 　↳ `this.animate(1300) callback(t)` | 入场补间的每一帧：让角度按一个逐渐收小的正弦左右晃一次。 |  |
| <a id="u-df0478f610"></a>L61–65 | 方法 | ↳ `Inspect.flip()` | 翻面：播放音效，目标角度对齐到整面后再转半圈。 |  |
| <a id="u-a1f83c3e42"></a>L68–73 | 方法 | ↳ `Inspect.light()` | 开关「对光」左右摆动，记录起始时间，返回现在是否开着。 |  |
| <a id="u-83f663eff2"></a>L76–81 | 方法 | ↳ `Inspect.closeUp()` | 未放大时放到 2.5 倍并对准右上角看磨损，已放大则退回；返回是否进入了近看。 |  |
| <a id="u-6ff684fdcb"></a>L83–90 | 方法 | ↳ `Inspect.setZoom(value)` | 设置目标倍数（限制在 1 到 `ZOOM_MAX`，低于 1.05 归 1）并按新倍数收紧平移范围；跨过 1.2 倍阈值时调用 `onZoom`。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-430f4a6a1b"></a>L92–96 | 方法 | ↳ `Inspect.pan(dx, dy)` | 按增量移动平移目标，可移范围随放大倍数增大，未放大时为零。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-c3d54360b4"></a>L100–108 | 方法 | ↳ `Inspect.down(event)` | 记录按下的指针（只认主键，最多两指），解锁音频并重置拖动状态。 |  |
| <a id="u-d4448d78f5"></a>L110–134 | 方法 | ↳ `Inspect.move(event)` | 指针移动（超过 6px 才算拖动）：双指按间距缩放；放大超过 1.2 倍时单指平移；否则横向旋转、纵向俯仰。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-01f8beaf63"></a>L136–147 | 方法 | ↳ `Inspect.up(event)` | 所有指针松开后：没拖动则翻面；未放大时顺着甩动方向停到最近的一面并回正俯仰。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-1c87ba575c"></a>L152–161 | 方法 | ↳ `Inspect.render(now)` | 覆盖 `Stage.render` 做限帧：没有补间也没有指针按着时约 30 帧，拖动和入场时全速；不在补间时把两帧间隔交给 `pace`。 |  |
| <a id="u-6a97870c7b"></a>L167–183 | 方法 | ↳ `Inspect.pace(gap)` | 两帧间隔超过 `SLOW` 就累计，攒够 6 次把场景的 `userData.detail`（画面的清晰度）乘 0.7，最低到 `PICTURE_MIN`；连着 `CALM` 帧不卡就升回一档，升上去又卡就把这一档当作最高，以后不再升。画布的分辨率从不改变，字、星级和边框始终清楚。 |  |
| <a id="u-5485c7fd3e"></a>L185–208 | 方法 | ↳ `Inspect.draw(now, damping)` | 每帧让角度、俯仰、缩放、平移和摆幅平滑趋近目标，摆好通行证、更新光效时间和镜头距离；卡背还没备好就翻过去的，直接让它露面；始终返回真，一直画下去。系统要求减少动态效果时只停卡的自动摆动，特效照常流动。 | → [`glide`](#u-0621d0757b) |
| <a id="u-0621d0757b"></a>L186–189 | 函数 | 　↳ `glide(key, goal)` | 把实例上的某个数值按阻尼趋近目标，差距小于 0.0005 时直接对齐。 | ← [`Inspect.draw`](#u-5485c7fd3e) |
| <a id="u-0859ea576e"></a>L210–215 | 方法 | ↳ `Inspect.dispose()` | 解除滚轮监听、释放光效的几何和材质，再走 `Stage.dispose`。 |  |
| <a id="u-8847c1dfcb"></a>L218–239 | 方法 | ↳ `Inspect.snapshot(width, height)` | 拍一张给分享图用的正面照：把通行证摆正、临时改成指定大小、画面用最高清晰度渲染一帧，复制到透明底的画布返回，再恢复原来的尺寸和当前的清晰度。 |  |
| <a id="u-e134555fcd"></a>L243 | 函数 | `createInspect(stage, art, on)` | 导出：建一个检视舞台 `Inspect`。第三个参数是 `{ color, onZoom, onReady, lost }`，由 `card-viewer.js` 调用。 | → [`Inspect`](#u-dc79955332) |

### `public/_v024/minigames/pass/pass-letters.js` <a id="f-a442a0a5dc"></a>

> 印刷着色器里立体的字和星星的画法（GLSL 文本），导出 `CARVE`（函数）和 `WORDS`（`main` 里的一段），只由 `pass-print.js` 拼接使用。

- 类型 js · 124 行 · 8,716 字节 · blob `de2b06cbfd` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)
- 引用：[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-cfac9869b3"></a>L2 | `./card-badge.js?v=20261229-84` | `PATCH` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-c55b3df6be"></a>L3 | `./card-words.js?v=20261229-84` | `FINE, GROUPS, SHEET_HIGH` | [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) |

**导出**：[`CARVE`](#u-67c5369d41)、[`WORDS`](#u-ecd5ac6c0f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b09256decd"></a>L5 | 函数 | `vec(...values)` | 把几个数拼成 GLSL 的 `vec2` 或 `vec4`。 | ← [`seatOf`](#u-18a4fb69dd) [`WORDS`](#u-ecd5ac6c0f) |
| <a id="u-aae583e213"></a>L5 | 回调 | ↳ `values.map(fn) callback(value)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a16482fafe"></a>L8 | const | `SHRINK` | 字整体缩小多少，错开时碰不到边框。 |  |
| <a id="u-782c30f19c"></a>L9 | const | `CENTER` | 缩小时以卡面上哪一点为中心（卡面像素）。 |  |
| <a id="u-18a4fb69dd"></a>L12–21 | 函数 | `seatOf({ spot: [left, top, wide, high], at: [x, y] }, shrink = SHRINK)` | 给出一组字从卡面坐标换到字的画布上的换算 `fit` 和它在画布上占的那一块 `box`，拼成 GLSL 赋值语句，`WORDS` 用。`shrink` 是整体缩小多少，卡底的字默认缩一点，错开时碰不到边框。 | → [`vec`](#u-b09256decd)<br>← [`WORDS`](#u-ecd5ac6c0f) |
| <a id="u-aaab1f2df8"></a>L24 | const | `FIXED` | 卡顶和左侧的小字不缩小，`seatOf` 的 `shrink` 给 1。 |  |
| <a id="u-6c8f29d56e"></a>L26 | const | `EXTRA` | 字的画布比两倍大的清楚几级（由 `FINE` 算出），`carve` 取模糊的影子和暗边时要多退这么多级。 |  |
| <a id="u-67c5369d41"></a>L29–67 | const | `CARVE` | GLSL 文本：`within` 判断一点在不在一块里；`carve` 把一张透明底的图做成 2.5D 画在画面上，字和星星共用：顶面随倾斜错开（`rise`），底脚留在卡面上，侧壁从顶面往底脚一层层叠出来、朝下的一面更暗，顶面左上的边迎光、右下的边暗一线，影子落在底脚旁边，四周按 `halo` 压一圈贴着字的暗边；`dusk` 是侧壁、背光的边和影子暗下去几成，小的东西给小一点才不发灰，最后记进 `veil`。`trim` 是侧壁的颜色，不给就用字本身的颜色加深，越深越浓、不发灰；取图都写明密度或层级，否则部分手机会画出虚线。 |  |
| <a id="u-ecd5ac6c0f"></a>L70–124 | const | `WORDS` | GLSL 文本：印刷着色器 `main` 里画最上面一层的一段，所有的卡都有。卡底的字按 `GROUPS` 分四组，一组一组往上叠：名字最厚，钢印号次之，小字薄一些，条码最薄；每组单独取图，侧壁和影子可以伸到别的字那里，没有分界线。名字和钢印号的侧壁镶成金色（6 星精二和猩红）、钢蓝色（其余）或随转动变化的彩虹色（棱彩版），小字和条码用自己加深的颜色。卡顶两行小字是薄薄一层，左侧的竖字半透明、平着印。最后在 `PATCH` 的位置画右上角的品质标（`badged`）：先把底板平贴在框的底脚，再立起星星和框，侧壁很薄、颜色深，和亮的顶面分开；画好的样子记在 `crest` 里，`main` 最后再盖一次，不受后面的光和磨损影响。取图都比屏幕的实际密度细一些，边才利落。立体的部分都交给 `carve`。 | → [`seatOf`](#u-18a4fb69dd) [`vec`](#u-b09256decd) |

### `public/_v024/minigames/pass/pass-model.js` <a id="f-176f0e65b8"></a>

> 通行证立体模型与公共 3D 工具：外形、挂带、资源释放（磨损图和画面贴图连同渲染目标一起释放）和画布舞台基类 `Stage`（画布始终按屏幕的原生分辨率，含后台编译 `compile` 和露面前上传贴图的 `prime`）。正反两面的印刷由 `pass-print.js` 贴上去，贴图由 `pass-press.js` 的 `passArt` 备好传进来。导出 `makePass`、`release`、`Stage` 及 `clamp` 等小工具，由 `unbox.js`、`pass-inspect.js` 和 `pass-still.js` 使用。

- 类型 js · 323 行 · 13,071 字节 · blob `7847b53908` · 解析：acorn (module) · 索引单元 47
- 被引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)、[`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8)
- 引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5c77d70ff3"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-a8c23d435c"></a>L4 | `./pass-back.js?v=20261229-84` | `labelArt, strapArt` | [`public/_v024/minigames/pass/pass-back.js`](#f-0591177489) |
| <a id="u-abf58d7820"></a>L5 | `./pass-print.js?v=20261229-84` | `compilePictures, makeTarget, print` | [`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f) |

**导出**：[`clamp`](#u-a9075cb7f2)、[`ease`](#u-74ce89c60e)、[`textureOf`](#u-4a20680ae4)、[`add`](#u-df5c3d5fdd)、[`pivot`](#u-5260d88a1c)、[`block`](#u-ab10ca9670)、[`makePass`](#u-258979a9ad)、[`release`](#u-63517926a7)、[`newRenderer`](#u-6e26e95ffb)、[`light`](#u-a586d55047)、[`Stage`](#u-74a5f9f034)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a9075cb7f2"></a>L7 | 函数 | `clamp(value, low = 0, high = 1)` | 导出：把数值限制在 `low` 到 `high` 之间，默认 0 到 1；动画进度、手势、缩放和像素比都用它。 | ← [`Inspect.setZoom`](#u-6ff684fdcb) [`Inspect.pan`](#u-430f4a6a1b) [`Inspect.move`](#u-d4448d78f5) [`Inspect.up`](#u-01f8beaf63) [`ease`](#u-74ce89c60e) [`Stage.render`](#u-f483cecda3) …+7 |
| <a id="u-74ce89c60e"></a>L8–11 | 函数 | `ease(value)` | 导出的平滑缓动：先限制在 0 到 1，再按两端平缓的曲线映射。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.unseal`](#u-b618227a2a) [`Unbox.suspense`](#u-98820c9385) [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) [`Unbox.show`](#u-acb34f8d9c) …+3 |
| <a id="u-4a20680ae4"></a>L13–17 | 函数 | `textureOf(canvas)` | 导出：把画布变成贴图，并开 8 倍各向异性过滤让斜看时更清楚。 | ← [`textile`](#u-9174fb4398) [`foilMaterial`](#u-9d7b604103) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-df5c3d5fdd"></a>L19–24 | 函数 | `add(parent, geometry, material, z = 0)` | 导出：建一个网格，设好前后位置 `z` 并加到父节点，返回网格。 | ← [`block`](#u-ab10ca9670) [`makeStrap`](#u-629964d2c7) [`makePass`](#u-258979a9ad) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-5260d88a1c"></a>L26–31 | 函数 | `pivot(parent, x, y, z)` | 导出：在 `parent` 下建一个位于 (x, y, z) 的空组并返回，当作转轴或挂点。 | ← [`makeStrap`](#u-629964d2c7) [`makePass`](#u-258979a9ad) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-ab10ca9670"></a>L33–35 | 函数 | `block(group, w, h, d, material)` | 导出：往组里加一个 w × h × d 的长方体网格并返回。 | → [`add`](#u-df5c3d5fdd)<br>← [`makeStrap`](#u-629964d2c7) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-a9a03c8c8f"></a>L37 | 注释 | `---------- 通行证 ----------` |  |  |
| <a id="u-63a909e3ea"></a>L39–53 | 函数 | `roundedRect(width, height, radius)` | 生成圆角长方形的 three.js 外形。 | ← [`passShape`](#u-2857c396ca) |
| <a id="u-2857c396ca"></a>L55–65 | 函数 | `passShape()` | 生成通行证外形：圆角长方形，顶部开一条穿挂带的长孔，比挂带宽一圈；尺寸要和着色器里的 `rimOf` 一致。 | → [`roundedRect`](#u-63a909e3ea)<br>← [`makePass`](#u-258979a9ad) |
| <a id="u-629964d2c7"></a>L68–103 | 函数 | `makeStrap(parent, wear)` | 搭出扣环、扣针、黑色挂带、侧面布标（`labelArt`）和顶上一道圆柱折边，加到 `parent`。挂带是前后两层贴着 `strapArt` 的织带，中间的芯到卡顶上面为止，两层夹着卡顶的横梁往下，在长孔里由半个圆筒兜个弯接上，花纹接着前面那层往下织。`wear` 越高织带和布标越发灰黄。由 `makePass` 调用。 | → [`pivot`](#u-5260d88a1c) [`add`](#u-df5c3d5fdd) [`point`](#u-36dbc4bf3d) [`block`](#u-ab10ca9670) [`textile`](#u-9174fb4398) [`strapArt`](#u-88cd74c0c2) …+1<br>← [`makePass`](#u-258979a9ad) |
| <a id="u-36dbc4bf3d"></a>L71 | 函数 | ↳ `point([x, y])` | 把二维坐标变成曲线用的三维点。 | ← [`makeStrap`](#u-629964d2c7) |
| <a id="u-9174fb4398"></a>L78–82 | 函数 | ↳ `textile(canvas)` | 把画布做成双面布料材质（sRGB），按磨损程度向灰黄色调色；用于挂带和布标。 | → [`textureOf`](#u-4a20680ae4)<br>← [`makeStrap`](#u-629964d2c7) |
| <a id="u-258979a9ad"></a>L106–118 | 函数 | `makePass(art)` | 导出：按 `passArt()` 的结果搭出带厚度倒角的通行证（机身随磨损发黄变糙）、正反印刷面（两面共用一张画面贴图）和挂带；`userData` 存 `art`、挂带转轴 `fitting` 、卡背 `back` 和两面画面的材质 `faces`。 | → [`passShape`](#u-2857c396ca) [`add`](#u-df5c3d5fdd) [`makeTarget`](#u-b882ca5685) [`print`](#u-fc6b1452a6) [`pivot`](#u-5260d88a1c) [`makeStrap`](#u-629964d2c7)<br>← [`Inspect.constructor`](#u-bb0c2c168f) [`warmPool`](#u-2768a7571a) [`stillOf`](#u-69bb2a0b32) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-b594c89c13) |
| <a id="u-d1e3c83778"></a>L116 | 回调 | ↳ `[front, back].map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-63517926a7"></a>L121–132 | 函数 | `release(group)` | 导出：把一个组从场景移除，并释放其中网格和它们带的画面（`userData.picture`）的几何体、普通贴图、着色器里的贴图（磨损图和画面贴图连同渲染目标）和材质；传空值时什么也不做。 | ← [`Stage.dispose`](#u-c69326134f) [`stillOf`](#u-69bb2a0b32) [`Unbox.clearOld`](#u-6ae8778b46) [`Unbox.present`](#u-652e22e1a6) [`Unbox.show`](#u-acb34f8d9c) [`Unbox.dispose`](#u-55cfd4c735) …+1 |
| <a id="u-cef6312ad0"></a>L123–131 | 回调 | ↳ `group?.traverse(fn) callback(object)` | 释放单个网格和它带的画面网格的几何体、`map` 贴图、uniforms 里的所有贴图（有渲染目标的释放渲染目标）和材质；非网格对象跳过。 |  |
| <a id="u-111af708ea"></a>L134 | 注释 | `---------- 舞台 ----------` |  |  |
| <a id="u-112b35940d"></a>L137 | const | `UPLOAD` | 传贴图时一帧里最多占多久，6 毫秒，超过就留到下一帧。 |  |
| <a id="u-989efaaec5"></a>L140–146 | 函数 | `nextFrame()` | 等下一帧的 Promise；页面在后台时没有下一帧，最多等 100 毫秒。`Stage.prime` 用它把准备工作拆到各帧里。 | ← [`Stage.prime`](#u-c21f07c524) [`Stage.upload`](#u-e26707c942) |
| <a id="u-0064247f00"></a>L140–146 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f0d439030d"></a>L142–145 | 回调 | 　↳ `requestAnimationFrame(fn) callback()` | 下一帧到了：取消 100 毫秒的兜底计时并放行。 |  |
| <a id="u-6e26e95ffb"></a>L149–157 | 函数 | `newRenderer()` | 导出：新开一块透明画布和渲染器，没有 WebGL2 就报错。只在本机开发时检查着色器错误，手机上省去等编译结果的时间。 | ← [`Stage.constructor`](#u-067436832c) [`warmPool`](#u-2768a7571a) |
| <a id="u-a586d55047"></a>L160–165 | 函数 | `light(scene)` | 导出：给场景放上固定的一套灯光。灯的数量变了着色器就要重编，所以提前编译的 `pass-pool.js` 和舞台都用它。 | ← [`Stage.constructor`](#u-067436832c) [`warmPool`](#u-2768a7571a) |
| <a id="u-74a5f9f034"></a>L168–323 | 类 | `class Stage` | 导出的 3D 舞台基类：管理画布、WebGL2 渲染器、镜头、灯光、单个补间、尺寸监听、按需绘制、后台编译（`compile`）、露面前的准备（`prime`）和指针事件，`Unbox`、`Showcase`、`Inspect` 都继承它。画布始终按屏幕的原生分辨率。子类实现 `draw(now, damping)`（返回真表示继续画）和 `down`/`move`/`up`；可以用借来的画布；不支持 WebGL2 时抛错。 |  |
| <a id="u-067436832c"></a>L169–197 | 方法 | ↳ `Stage.constructor(stage, lost, kept = null)` | 在 `stage` 元素里建好场景、镜头、灯光和透明画布（`kept` 是借来的画布，不给就新开），绑定尺寸监听和指针事件；画布用屏幕的原生分辨率（最少 1.5 倍），卡面画面的清晰度 `scene.userData.detail` 定成相当于最多两倍屏。不支持 WebGL2 时抛错。画面丢失时先销毁自己再调 `lost()`。 | → [`newRenderer`](#u-6e26e95ffb) [`light`](#u-a586d55047) |
| <a id="u-604ea7ab22"></a>L181–186 | 函数 | 　↳ `this.onLost(event)` | 画面被浏览器收走时先销毁自己，再通知调用方。 |  |
| <a id="u-72fc5e19cb"></a>L191 | 回调 | 　↳ `ResizeObserver(fn) callback()` | （内联小回调） |  |
| <a id="u-d25d94edf5"></a>L194 | 函数 | 　↳ `stage.onpointerdown(event)` | 把按下事件交给 `down`。 |  |
| <a id="u-f8695d6a6a"></a>L195 | 函数 | 　↳ `stage.onpointermove(event)` | 把移动事件交给 `move`。 |  |
| <a id="u-225e672e87"></a>L196 | 函数 | 　↳ `stage.onlostpointercapture(event)` | 抬起、取消和失去捕获都交给 `up`。 |  |
| <a id="u-eace4fb8ce"></a>L199–206 | 方法 | ↳ `Stage.resize()` | 按舞台元素当前大小更新画布尺寸和镜头宽高比，并请求重画；构造时调一次，之后由 ResizeObserver 触发。 |  |
| <a id="u-c647c8f2fd"></a>L209–212 | 方法 | ↳ `Stage.fit(width, height)` | 返回镜头要退到多远，才能在当前宽高比下完整看到 `width` × `height` 的范围；子类的 `draw` 用它定镜头距离。 |  |
| <a id="u-380f2f8a93"></a>L215–220 | 方法 | ↳ `Stage.compile(...groups)` | 在后台编译还没摆进场景的几组东西，连同卡面上的画面（`compilePictures`），画面编译失败时不管。`Unbox.warm` 用。 | → [`compilePictures`](#u-edfe7ebe80) |
| <a id="u-3cc7537302"></a>L218 | 回调 | 　↳ `compilePictures(this.renderer, group, this.camera).catch(fn…()` | （内联小回调） |  |
| <a id="u-c21f07c524"></a>L226–242 | 方法 | ↳ `async Stage.prime()` | 露面前的准备：暂停绘制，在后台编译着色器（`compileAsync`，画面另用 `compilePictures`），用 `upload` 把看得见的东西的贴图传完，再空画一遍，之后动起来不会卡。都好了返回真，期间舞台被销毁返回假。 | → [`compilePictures`](#u-edfe7ebe80) [`nextFrame`](#u-989efaaec5) |
| <a id="u-bda3896613"></a>L234 | 回调 | 　↳ `scene.traverseVisible(fn) callback(object)` | （内联小回调） |  |
| <a id="u-e26707c942"></a>L245–265 | 方法 | ↳ `async Stage.upload(objects)` | 把一组东西用到的贴图分几帧传给显卡，每帧最多占 `UPLOAD` 毫秒；期间舞台被销毁返回假。由 `prime` 和 `Inspect.enter` 调用。 | → [`collect`](#u-c97adfbf77) [`nextFrame`](#u-989efaaec5) |
| <a id="u-c97adfbf77"></a>L247 | 函数 | 　↳ `collect(value)` | `prime` 里的小函数：是贴图、又不是渲染目标的才收进待上传的集合。 | ← [`Stage.upload`](#u-e26707c942) |
| <a id="u-b7637aafa1"></a>L267–269 | 方法 | ↳ `Stage.request()` | 请求下一帧绘制；已经排了一帧、已销毁或已暂停时不重复请求。 |  |
| <a id="u-12cc26d75b"></a>L271–278 | 方法 | ↳ `Stage.animate(ms, update)` | 开始一段 `ms` 毫秒的补间，每帧用 0 到 1 的进度调用 `update`，播完或被打断都会兑现返回的 Promise。同时只有一段，新的会先停掉旧的；已销毁时直接兑现，不播放。 |  |
| <a id="u-e37fe468d4"></a>L274–277 | 回调 | 　↳ `Promise(fn) callback(resolve)` | 记录补间参数并请求绘制，结束时由 `render` 或 `stop` 完成它。 |  |
| <a id="u-62bc6a6577"></a>L280–284 | 方法 | ↳ `Stage.stop()` | 中止当前补间并兑现它的 Promise，不会补调最后一次 `update`；没有补间时什么也不做。 |  |
| <a id="u-f483cecda3"></a>L286–304 | 方法 | ↳ `Stage.render(now)` | 每帧的绘制入口：推进补间，按帧间隔算出与帧率无关的阻尼系数，调用子类 `draw` 后渲染；还有补间或 `draw` 返回真就继续请求下一帧，否则停下来。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-c69326134f"></a>L306–322 | 方法 | ↳ `Stage.dispose()` | 销毁舞台：停掉补间、动画帧和尺寸监听，解绑指针事件，释放盒子和通行证，借来的画布还回去，自己开的销毁渲染器并移除画布；重复调用无效。画面丢失和 `reveal.js`、`draw-stage.js` 收尾时调用。 | → [`release`](#u-63517926a7) |

### `public/_v024/minigames/pass/pass-pool.js` <a id="f-80cebf9a70"></a>

> 检视用的常驻画布：趁页面空闲开好并编译三种着色器，关掉检视也不收走，之后每次打开直接借用。导出 `warmPool` 和 `borrow`，由 `card-viewer.js` 和 `pass-inspect.js` 使用。

- 类型 js · 84 行 · 3,175 字节 · blob `275ee01624` · 解析：acorn (module) · 索引单元 20
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-db51d2507b"></a>L5 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-019aa1713b"></a>L6 | `./box-art.js?v=20261229-84` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-32cfc84ba6"></a>L7 | `./pass-glow.js?v=20261229-84` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-6c4daa2bdb"></a>L8 | `./pass-model.js?v=20261229-84` | `light, makePass, newRenderer` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-64a394d1af"></a>L9 | `./pass-print.js?v=20261229-84` | `compilePictures` | [`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f) |

**导出**：[`warmPool`](#u-2768a7571a)、[`borrow`](#u-7cfdb0ccf2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0db9315825"></a>L12 | const | `TINY` | 没人用的时候画布缩到 8 像素，不占显存。 |  |
| <a id="u-c7080725af"></a>L13 | let | `kept` | 常驻的那一份画布：渲染器、是否借出去了和留着的样卡；没备好时是空。 |  |
| <a id="u-0cdc049017"></a>L15 | 函数 | `idle()` | 等页面空闲，最多等 1.2 秒；不支持空闲回调的浏览器等 60 毫秒。 | ← [`warmPool`](#u-2768a7571a) |
| <a id="u-58b87fcc4f"></a>L15 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9c1defd19b"></a>L15 | 回调 | 　↳ `(anonymous fn)(run)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3ad7fe8e27"></a>L17–20 | 函数 | `shrink(renderer)` | 把画布缩到 `TINY` 大小。 | ← [`warmPool`](#u-2768a7571a) [`back`](#u-f26b634d8b) |
| <a id="u-91ebca63ff"></a>L22–25 | 函数 | `drop(entry)` | 丢掉一份画布并释放渲染器。 | ← [`warmPool`](#u-2768a7571a) [`back`](#u-f26b634d8b) |
| <a id="u-8536503d20"></a>L28–33 | 函数 | `samples()` | 编译用的三张样卡，各用到一种着色器：1–5 星、6 星和棱彩。贴图都是空的。 | → [`dot`](#u-4c4172c1e9)<br>← [`warmPool`](#u-2768a7571a) |
| <a id="u-4c4172c1e9"></a>L29 | 函数 | ↳ `dot()` | 一张 2×2 的空画布，充当样卡的贴图。 | → [`surface`](#u-8cea797c85)<br>← [`samples`](#u-8536503d20) |
| <a id="u-3b273a0ade"></a>L30–32 | 回调 | ↳ `[[0, 0, false], [3, 1, false], [4, 4, true]].map(fn) callba…([tier, finish, prism])` | 把一组分档、款式、是否棱彩变成 `makePass` 要的样子。 |  |
| <a id="u-2768a7571a"></a>L36–68 | 函数 | `async warmPool()` | 导出：趁页面空闲开好画布，把三张样卡的着色器编译好，正反面各空画一遍；样卡的材质留着，着色器才不会被回收。可以重复调用；没有 WebGL2 就不做。由 `warmViewer` 调用。 | → [`newRenderer`](#u-6e26e95ffb) [`shrink`](#u-3ad7fe8e27) [`drop`](#u-91ebca63ff) [`samples`](#u-8536503d20) [`idle`](#u-0cdc049017) [`makePass`](#u-258979a9ad) …+3 |
| <a id="u-2929d11337"></a>L47 | 回调 | ↳ `renderer.domElement.addEventListener('webglcontextlost') ca…()` | （内联小回调） |  |
| <a id="u-f80bb18289"></a>L66 | 回调 | ↳ `pass.traverse(fn) callback({ material })` | （内联小回调） |  |
| <a id="u-7cfdb0ccf2"></a>L71–84 | 函数 | `borrow()` | 导出：借走常驻的画布，返回 `{ renderer, back }`；没备好或已经借出去了返回空，调用方自己新开。由 `Inspect` 使用。 | ← [`Inspect.constructor`](#u-bb0c2c168f) |
| <a id="u-f26b634d8b"></a>L77–82 | 函数 | ↳ `back()` | 还画布：从页面上摘下来并缩小留着；画面已经丢失的就丢掉。 | → [`drop`](#u-91ebca63ff) [`shrink`](#u-3ad7fe8e27) |

### `public/_v024/minigames/pass/pass-press.js` <a id="f-f263dd0d56"></a>

> 备卡的调度：把 `composeArt` 交给后台线程 `pass-worker.js` 做，线程用不了就在页面里做。导出 `passArt` 和 `openPress`。

- 类型 js · 51 行 · 1,733 字节 · blob `4738817f15` · 解析：acorn (module) · 索引单元 9
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8)
- 引用：[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f3400dfa86"></a>L2 | `./pass-art.js?v=20261229-84` | `composeArt` | [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) |

**导出**：[`openPress`](#u-11e0170e86)、[`passArt`](#u-a7d02b14fe)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-805c34855e"></a>L4 | const | `waiting` | 交给后台线程、还没做完的卡：编号到 `Promise` 两个回调的对照表。 |  |
| <a id="u-46a9a1b7ee"></a>L5 | let | `worker` | 备卡的后台线程；没启动过是未定义，用不了是空。 |  |
| <a id="u-6689d95f55"></a>L6 | let | `count` | 给每张交出去的卡编号，用来对上回来的结果。 |  |
| <a id="u-9bedaed350"></a>L9–14 | 函数 | `giveUp()` | 后台线程出错时调用：停掉线程，排队的都退回页面里做，以后也不再试。 |  |
| <a id="u-11e0170e86"></a>L17–34 | 函数 | `openPress()` | 导出：取后台线程，没有就启动；浏览器不支持返回空。`warmViewer` 提前调用一次，点开第一张卡就不用等它启动。 | ← [`passArt`](#u-a7d02b14fe) |
| <a id="u-889bb92a52"></a>L27–32 | 函数 | ↳ `worker.onmessage({ data: { id, art, error } })` | 收到后台线程的结果，按编号交给等着的那一张；做失败的报错，由 `passArt` 改在页面里做。 |  |
| <a id="u-a7d02b14fe"></a>L37–51 | 函数 | `async passArt(card)` | 导出：备一张通行证的贴图，内容见 `composeArt`。优先交给后台线程，图是像素数组；线程用不了或做失败就在页面里做，图是画布。由 `card-viewer.js`、`unbox.js` 和 `pass-still.js` 使用。 | → [`openPress`](#u-11e0170e86) [`composeArt`](#u-9d89b3512d)<br>← [`stillOf`](#u-69bb2a0b32) [`Unbox.prepare`](#u-3c2bbbe4b6) [`createUnbox`](#u-4b23db5451) |
| <a id="u-d55188773a"></a>L41–45 | 回调 | ↳ `Promise(fn) callback(resolve, reject)` | 把一张卡编号后交给后台线程，等 `worker.onmessage` 送回结果。 |  |

### `public/_v024/minigames/pass/pass-print.js` <a id="f-435d179a9f"></a>

> 通行证正反两面的印刷，分两遍画：画面（`pass-shader.js`）先由 `shoot` 画进一张可以降清晰度的贴图，再铺到卡面上，盖上边框线、字、星级和磨损，这一遍始终按屏幕的原生分辨率，所以字不管什么情况都清楚。导出 `print`、`makeTarget`、`compilePictures`，由 `pass-model.js` 使用。

- 类型 js · 222 行 · 10,995 字节 · blob `ef1ddcc93b` · 解析：acorn (module) · 索引单元 21
- 被引用：[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)
- 引用：[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)、[`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8c1304e6cb"></a>L6 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-1738571047"></a>L7 | `./pass-art.js?v=20261229-84` | `isLens` | [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) |
| <a id="u-d830da357a"></a>L8 | `./pass-effects.js?v=20261229-84` | `BASICS` | [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) |
| <a id="u-c548eddc20"></a>L9 | `./pass-letters.js?v=20261229-84` | `CARVE, WORDS` | [`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc) |
| <a id="u-2f4601df21"></a>L10 | `./pass-shader.js?v=20261229-84` | `PICTURE_FRAGMENT, PRINT_VERTEX` | [`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7) |
| <a id="u-8a049c7edc"></a>L11 | `./pass-wear.js?v=20261229-84` | `bakeWear` | [`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d) |

**导出**：[`makeTarget`](#u-b882ca5685)、[`print`](#u-fc6b1452a6)、[`compilePictures`](#u-edfe7ebe80)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ad3236b646"></a>L14–76 | const | `PRINT_FRAGMENT` | 通行证印刷面的片元着色器，铺在画面上面，始终按画布的原生分辨率画：先按屏幕位置从 `shot`（`shoot` 画好的画面贴图）取底色，第二档以上画一圈边框线（6 星红色大隐藏是红金色、棱彩版是彩虹渐变，特殊款式和大隐藏另有流动的光）；正面用 `pass-letters.js` 的 `WORDS` 画立体的字和星星，背面（宏 `REAR`）盖上 `ink` 里平印的字、条码和塔徽。最后按 `wear` 和 `seed` 画磨损：磨边、整块掉漆和积灰的分布取自 `worn`（`pass-wear.js` 预先算好的图），细颗粒仍逐像素算，划痕取自 `marks`；字褪色少，右上角的星级完全不褪色、不积灰，也不蒙扫过的光。磨掉的地方露出塑料底，字也跟着没了。 |  |
| <a id="u-738d62e3b1"></a>L79–90 | 函数 | `sheetOf(source, inked = false)` | 把一张图做成 three.js 贴图，没有图返回空。画布直接用；后台线程交来的像素（已经翻好、乘好浓淡）用 `DataTexture`，页面不用再转换。`inked` 表示透明底、颜色已乘过浓淡。 | ← [`pictureOf`](#u-5b98929684) [`print`](#u-fc6b1452a6) |
| <a id="u-176dee0d3c"></a>L93 | 函数 | `depthOf(tier, finish)` | 画面最前和最后之间的高低差：立体款式最高（1），6 星精二和大隐藏 0.95（大隐藏的默认款式也有），6 星精一 0.85，镭射和水纹 0.6；光栅、最低一档和其余默认款式为 0。 | ← [`pictureOf`](#u-5b98929684) |
| <a id="u-dba88203a5"></a>L96–105 | 函数 | `mapped(geometry, rear)` | 按卡面大小（1.8×3.6）给几何体铺贴图坐标；卡背左右翻转、调换三角形绕向。`pictureOf` 和 `print` 用。 | ← [`pictureOf`](#u-5b98929684) [`print`](#u-fc6b1452a6) |
| <a id="u-5b98929684"></a>L108–141 | 函数 | `pictureOf(art, rear, grade, shared)` | 建好卡面上那幅画的独立场景，返回 `{ scene, mesh }`。平面比卡面大一圈，铺回去时边上取得到颜色。按 `art` 的分档、款式配好画面着色器：正面用 `passLayers` 的各层贴图、深度和光栅的另一张图，背面只有底；立绘和深度图在边上镜像延伸。棱彩版定义 `PRISM` 宏和白底亮度 `PAPER`、关掉金属感 `foil`，5 星以上定义 `HIGH`。`shared` 是和印刷着色器共用的几个数。 | → [`isLens`](#u-0797cbfe24) [`sheetOf`](#u-738d62e3b1) [`mapped`](#u-dba88203a5) [`depthOf`](#u-176dee0d3c)<br>← [`print`](#u-fc6b1452a6) |
| <a id="u-b9537b2d13"></a>L143 | const | `size` | `shoot` 反复用的二维向量，存当前画布或渲染目标的像素大小，免得每帧新建。 |  |
| <a id="u-fe4dbc88c0"></a>L144 | const | `spot` | `shoot` 反复用的向量，存这一面在世界里的位置。 |  |
| <a id="u-87855e1109"></a>L145 | const | `eye` | `shoot` 反复用的向量，存从这一面指向镜头的方向。 |  |
| <a id="u-493184f8f4"></a>L146 | const | `facing` | `shoot` 反复用的向量，存这一面朝哪边。 |  |
| <a id="u-09d9a5a3bb"></a>L149–164 | 函数 | `shoot(renderer, camera, detail, face, { scene, mesh, target })` | 把画面画进贴图 `target`：大小是当前画布乘 `detail`，和卡面同一个姿势、同一个镜头，再换回原来的渲染目标，并把画布大小写进印刷着色器的 `span`。背对着镜头的一面不画。每次画这一面之前由 `print` 挂的 `onBeforeRender` 调用。 | ← [`face.onBeforeRender`](#u-c7418f18b0) |
| <a id="u-b882ca5685"></a>L167 | 函数 | `makeTarget()` | 导出：新建正反两面共用的画面贴图（渲染目标，不带深度缓冲），大小由 `shoot` 调整。`makePass` 用。 | ← [`makePass`](#u-258979a9ad) |
| <a id="u-fc6b1452a6"></a>L170–209 | 函数 | `print(parent, shape, art, target, rear = false)` | 导出：把一面印刷贴到通行证外形上，`rear` 为真时左右翻转、调换绕向并朝背面。先用 `pictureOf` 建好画面，再给这一面配印刷着色器：画面贴图、最上面一层的字 `art.words` 和星星 `art.badge`（只在正面，有的时候 `worded`、`badged` 为 1）、卡背的字 `art.ink` 和伤痕图（背面光效弱一档、种子错开，大隐藏的背面不降档）；棱彩版定义宏 `PRISM`，背面定义 `REAR`。磨损、种子、时间等和画面共用同一份参数。画面存在 `face.userData.picture`，伤痕图取 `art.marks` 里对应的一张；返回这一面，画面的材质从里面取。 | → [`pictureOf`](#u-5b98929684) [`sheetOf`](#u-738d62e3b1) [`mapped`](#u-dba88203a5)<br>← [`makePass`](#u-258979a9ad) |
| <a id="u-c7418f18b0"></a>L204–207 | 函数 | ↳ `face.onBeforeRender(renderer, scene, camera)` | 画这一面之前：头一次用 `bakeWear` 算好磨损图放进 `worn`，再用 `shoot` 按场景的 `userData.detail` 把画面画进贴图。 | → [`bakeWear`](#u-0e87589012) [`shoot`](#u-09d9a5a3bb) |
| <a id="u-edfe7ebe80"></a>L212–222 | 函数 | `compilePictures(renderer, group, camera)` | 导出：在后台编译一组东西里所有的画面着色器，返回 Promise。画面是画进贴图的，和画到屏幕上的不是同一份程序，要先切到它的渲染目标再编译，完了切回来。`Stage` 的 `compile` 和 `prime` 用。 | ← [`Stage.compile`](#u-380f2f8a93) [`Stage.prime`](#u-c21f07c524) [`warmPool`](#u-2768a7571a) |
| <a id="u-2749bf2860"></a>L215–219 | 回调 | ↳ `group.traverse(fn) callback({ userData: { picture } })` | 遍历到带画面的网格就切到它的渲染目标，把编译它的 Promise 收进 `jobs`；没有画面的跳过。 |  |

### `public/_v024/minigames/pass/pass-shader.js` <a id="f-1e2d9ec4e7"></a>

> 卡面上那幅画的着色器：导出顶点着色器 `PRINT_VERTEX`（印刷那一遍也用）和片元着色器 `PICTURE_FRAGMENT`，后者拼入 `pass-effects.js` 的光效；分层错位、棱彩底色、光栅翻图和各款式的特效都在它的 `main` 里，字、星级、边框线和磨损不在这里。由 `pass-print.js` 使用。

- 类型 js · 189 行 · 13,313 字节 · blob `1afe738869` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)
- 引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bd28673970"></a>L2 | `./pass-effects.js?v=20261229-84` | `EFFECTS` | [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) |

**导出**：[`PRINT_VERTEX`](#u-c458ed45f2)、[`PICTURE_FRAGMENT`](#u-f62bed1ceb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c458ed45f2"></a>L4–6 | const | `PRINT_VERTEX` | 印刷面的顶点着色器：传出贴图坐标和法线。 |  |
| <a id="u-f62bed1ceb"></a>L19–189 | const | `PICTURE_FRAGMENT` | 导出：卡面上那幅画的片元着色器，从下往上是底图、立绘、不动的边框、特效；字、星级、边框线和磨损不在这里，由 `pass-print.js` 盖在上面。它最费显卡，画进一张可以降清晰度的贴图。分层时（`split`）用固定步数的对半查找，在 `heightAt` 给出的高度上找出错开到当前像素的画面，整幅立绘各处按深度图 `relief` 错开，从上到下都是立体的；所有的卡都不切画面，没有单独一块文字栏，下面也不压暗。取图的密度由深度图的坡度直接算出来，侧着看人物不发虚；取图都写明层级或密度，否则部分手机显卡会画出虚线；再按坡向加明暗和影子，远处略暗，立体款式在远处另蒙一层蓝雾。`cover`（边框）盖在前面不动。光栅卡（`lens`）向两侧转过一定角度后竖条纹翻到 `pair` 那张，没有就翻成银蓝单色。特效正面一直到卡底（背面到印字的地方为止，`low`），主要上在背景上，人物身上正看几乎不加光，倾斜时也只泛出很淡的一层，旧了的卡特效淡一些。`finish` 为 0 是默认款式，1–4 是特殊款式。着色器按宏分三份编译，每份只带自己用得到的款式，免得编译变慢。不带宏的一份给前三档：`simple`（流光、珠光、星点、柔晕）、`rare`（镭射和水纹；立体和光栅不加光）、`epic`（碎冰、极光、星河、棱镜）。`HIGH` 给第四档和红色大隐藏：日冕 `corona` 是人物背后的一轮太阳和往外流的光；流火 `flames` 是从下面烧上来、两侧窜得高的火和火星，热气让背景微微晃动，画面下半截可以烧到人物身前一点；虹彩 `iris` 是绕着人物转的彩光；日冕和流火还在人物朝光的一侧打一道光。红色大隐藏只有默认款式猩红，只在正面：背景按明暗换成从近黑到朱红的一套红，原画都看得见，`cascade` 给出一道道往下淌的红光、光幕之间的暗处和积在卡底的雾，歪过去时扫过一道红金色的光、背景亮处泛金，人物不盖，只在朝上的轮廓打一圈光；背景上另有 `bleed` 的血从卡顶渗出来，一股股往下淌，人物站在前面。两种大隐藏的人物按深度图绿色通道里的蒙版避开，从头到脚。棱彩版用宏 `PRISM` 编译：分层时从白纸开始放立绘，再乘上 `beams` 的彩光，空白处最浓、场景上淡一些，倾斜时两组光带往相反方向移动，背面的色块上也照一层；特殊款式只有幻晶，由 `prismatic` 给出颜色和浓淡，空白处先退成白色再上色，画了东西的地方减半。 |  |

### `public/_v024/minigames/pass/pass-still.js` <a id="f-4f54f8f418"></a>

> 一张卡正对着的静止画面，和点开的 3D 卡同一套画法：`stillOf` 画一张，`sharpen` 把显示得比小图大的图换成按屏幕分辨率现画的。由 `reveal.js`、`showcase.js` 按需导入，`tools/make-thumbs.html` 也用它画列表小图。

- 类型 js · 62 行 · 2,687 字节 · blob `18e1540cdb` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)
- 引用：[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-53ff4572b8"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-fb8b9f50cd"></a>L4 | `./pass-press.js?v=20261229-84` | `passArt` | [`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56) |
| <a id="u-eff56050f6"></a>L5 | `./pass-model.js?v=20261229-84` | `makePass, release` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |

**导出**：[`THUMB_WIDTH`](#u-40ae6f3f16)、[`stillOf`](#u-69bb2a0b32)、[`sharpen`](#u-2eb44bb1a2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-40ae6f3f16"></a>L8 | const | `THUMB_WIDTH` | 导出：列表小图有多宽（420 像素），高是两倍。仓库和图鉴里最宽显示约 139 个 CSS 像素，三倍屏正好够；`sharpen` 按它判断要不要现画，`tools/make-thumbs.html` 按它画小图。 |  |
| <a id="u-627370429a"></a>L10 | const | `IDLE` | 现画的舞台画完多久没再用就关掉（15 秒），`stillOf` 每画一张重新计时。 |  |
| <a id="u-c5dfb48b1a"></a>L12 | let | `studio` | 现画用的画布、渲染器和正交镜头，放在一起；没开或已经关掉时是空的。 |  |
| <a id="u-da41a3e4e3"></a>L14–22 | 函数 | `openStudio()` | 打开现画的舞台：建一块离屏画布、渲染器和正对着卡面的正交镜头，已经开着就直接返回。 | ← [`stillOf`](#u-69bb2a0b32) |
| <a id="u-e4604c4b0d"></a>L24–28 | 函数 | `closeStudio()` | 关掉现画的舞台，释放渲染器并主动交还 WebGL 上下文。 |  |
| <a id="u-69bb2a0b32"></a>L31–50 | 函数 | `async stillOf(card, width, time = 14)` | 导出：正对着画一张静止的卡，返回 `width × 2·width` 的画布，和点开的 3D 卡同一套画法。备贴图、搭模型、藏起挂带、把流动的光定在 `time` 秒，先画成两倍大再缩小，画完释放；圆角外和挂绳孔是透明的。`sharpen` 和 `tools/make-thumbs.html` 用。 | → [`passArt`](#u-a7d02b14fe) [`openStudio`](#u-da41a3e4e3) [`makePass`](#u-258979a9ad) [`release`](#u-63517926a7)<br>← [`sharpen`](#u-2eb44bb1a2) |
| <a id="u-2eb44bb1a2"></a>L53–62 | 函数 | `async sharpen(image, card)` | 导出：页面上的小图显示宽度乘屏幕倍率超过 `THUMB_WIDTH` 时，按屏幕的分辨率用 `stillOf` 现画一张换上去，最宽 1400；够清楚就不动，没有 WebGL 或原画读不到就留着小图。`reveal.js` 的放大亮相和 `showcase.js` 的大图用。 | → [`stillOf`](#u-69bb2a0b32) |

### `public/_v024/minigames/pass/pass-traits.js` <a id="f-ecaf34567e"></a>

> 通行证星级、分档与磨损的纯数据和绘制，不依赖 three.js：官方星级的文字和颜色（`starsOf`、`colorOf`）、阶段（`stageOf`）、抽取分档的名称和序号、各档的款式名和取款式的 `finishOf`（取消了的款式在这里换掉）、区分红色与棱彩大隐藏的 `toneOf` 和 `tierClass`、棱彩渐变色 `PRISM_TINTS`、检视时通行证的位置（`ROOM`、`LOW`、`seatOf`）、磨损等级、固定种子和划痕图。由 `app.js`、`card-viewer.js`、`pass-model.js`、`reveal.js`、`showcase.js` 等使用。

- 类型 js · 169 行 · 8,904 字节 · blob `94ae29735b` · 解析：acorn (module) · 索引单元 36
- 被引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e)、[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-431bad4ef6"></a>L2 | `./sheet.js?v=20261229-84` | `sheet` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

**导出**：[`TIERS`](#u-e301a73612)、[`TIER_NAME`](#u-70e0283a9b)、[`PRISM_TINTS`](#u-b2a4788372)、[`toneOf`](#u-c794813f47)、[`starCount`](#u-d78427c472)、[`starsOf`](#u-2e13de2598)、[`tierClass`](#u-19c7ad1fe8)、[`colorOf`](#u-ccae5ee913)、[`stageOf`](#u-201b2b797a)、[`rankOf`](#u-7d2501a64b)、[`FINISHES`](#u-213332f7e4)、[`finishOf`](#u-d9779b911c)、[`ROOM`](#u-40eb847f20)、[`LOW`](#u-c3d07a3bdc)、[`seatOf`](#u-f602866d80)、[`WEAR_GRADES`](#u-2a97c57469)、[`wearGrade`](#u-417da3340b)、[`seedOf`](#u-c5d9a70313)、[`marksOf`](#u-9d645f2274)、[`flatMarks`](#u-7737df74f8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e301a73612"></a>L8 | const | `TIERS` | 导出：抽取分档的有序数组，由低到高；下标即档位。它决定概率、回收价和卡面款式，不是星级，和 `app/catalog.js` 的 `TIERS` 相同。 |  |
| <a id="u-70e0283a9b"></a>L9 | const | `TIER_NAME` 键：`common` `rare` `epic` `legendary` `ultimate` | 导出：分档到界面文字的映射（「5 星及以下 · 精一」「6 星 · 精二」「大隐藏」等），概率表和自动售卖规则用。 |  |
| <a id="u-a31f869757"></a>L11 | const | `STAR_COLOR` | 1–6 星的颜色，下标是星级减一；和 `make-stars.py` 印在卡面上的 `INK` 一致。只被 `colorOf` 使用。 |  |
| <a id="u-b2a4788372"></a>L13 | const | `PRISM_TINTS` | 棱彩版从粉到紫的六个颜色，检视器的星级标签（`--badge`）和分享图上的星级文字用它做渐变。 |  |
| <a id="u-c794813f47"></a>L15 | 函数 | `toneOf(card)` | 导出：查 `FINISHES` 用的键，棱彩版返回 `prism`，其余返回分档，没有卡时返回 `common`。 | ← [`passTile`](#u-bc58814e37) [`warehouseDeps.finishOf`](#u-40570e9b2b) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`performDraw`](#u-132d408a23) [`looksOf`](#u-a3fb55f110) [`load`](#u-3649b6879f) |
| <a id="u-d78427c472"></a>L16 | 函数 | `starCount(card)` | 导出：干员的官方星级，取整并钳制到 1–6，缺省按 1 算。 | ← [`renderCollectionView`](#u-ed36eb6f1f) [`performDraw`](#u-132d408a23) [`composeArt`](#u-9d89b3512d) [`starsOf`](#u-2e13de2598) [`tierClass`](#u-19c7ad1fe8) [`colorOf`](#u-ccae5ee913) …+3 |
| <a id="u-2e13de2598"></a>L17 | 函数 | `starsOf(card)` | 导出：官方星级那么多颗「★」。 | → [`starCount`](#u-d78427c472)<br>← [`passTile`](#u-bc58814e37) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`showcaseOptionMarkup`](#u-1a4bc523ea) [`renderCollectionView`](#u-ed36eb6f1f) [`openCardViewer`](#u-694bc05228) [`captionOf`](#u-370c04d6a4) …+1 |
| <a id="u-19c7ad1fe8"></a>L19 | 函数 | `tierClass(card, rarity = card?.rarity \|\| 'common')` | 导出：一张卡的 CSS 类名 `r-<分档> s-<官方星级>`，棱彩版后面再加 `prism`：`r-` 管光效强弱，`s-` 管颜色，大隐藏和棱彩的颜色盖过星级；`rarity` 可以另给，缺省取卡的分档。 | → [`starCount`](#u-d78427c472)<br>← [`recentCards`](#u-c189bc44c0) [`renderDrawShowcase`](#u-3975438683) [`passTile`](#u-bc58814e37) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`captionOf`](#u-370c04d6a4) [`reveal`](#u-163e1fa19b) …+5 |
| <a id="u-ccae5ee913"></a>L20 | 函数 | `colorOf(card, rarity = card?.rarity)` | 导出：一张卡的主色，棱彩版近白、红色大隐藏是红，其余按官方星级取 `STAR_COLOR`；检视、开盒的光和展示页用。 | → [`starCount`](#u-d78427c472)<br>← [`openCardViewer`](#u-694bc05228) [`composeArt`](#u-9d89b3512d) [`build`](#u-5c25dad812) [`load`](#u-3649b6879f) |
| <a id="u-201b2b797a"></a>L22 | 函数 | `stageOf(card)` | 导出：阶段文字，阶段 1 是「精一」，其余（包括大隐藏）是「精二」。 | ← [`passTile`](#u-bc58814e37) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`showcaseOptionMarkup`](#u-1a4bc523ea) [`renderCollectionView`](#u-ed36eb6f1f) [`performDraw`](#u-132d408a23) [`factsOf`](#u-b2fe689297) …+3 |
| <a id="u-7d2501a64b"></a>L23 | 函数 | `rankOf(rarity)` | 导出：返回品质序号，0 为普通、3 为传说，未知品质按 0。 | ← [`bestInstanceFor`](#u-a80c3c8333) [`openShowcasePicker`](#u-03326dc088) [`composeArt`](#u-9d89b3512d) [`buzz`](#u-1988516d66) [`dealAll`](#u-200dbfe264) [`open`](#u-e9ae9a00f9) …+1 |
| <a id="u-213332f7e4"></a>L26–33 | const | `FINISHES` 键：`common` `rare` `epic` `legendary` `ultimate` `prism` | 各档的款式名，每档五个位置：第一个是默认款式（红色大隐藏叫猩红，棱彩大隐藏叫殿堂，其余叫素面），后面四个是特殊款式（`common`：流光、珠光、星点、柔晕；`rare`：镭射、立体、光栅、水纹；`epic`：碎冰、极光、星河、棱镜；`legendary`：日冕、空、流火、虹彩；`ultimate`：没有；`prism`：只有第 4 种幻晶），`null` 是取消了的款式。位置与 `pass-model.js`、`pass-glow.js` 着色器里 `finish` 的取值一致，也要和服务端 `catalog.js` 的 `FINISH_KINDS` 一致。 |  |
| <a id="u-c3966e0d6c"></a>L36 | const | `REPLACED` 键：`legendary` `ultimate` `prism` | 取消了的款式改成哪一种：`legendary` 的第 2 种改成日冕，`ultimate` 的四种特殊款式都改回默认的猩红，`prism` 的第 1–3 种改成幻晶。`finishOf` 用它换掉早先抽到的卡，存档不改。 |  |
| <a id="u-d9779b911c"></a>L42–48 | 函数 | `finishOf(tone, item, seed)` | 取一张通行证的款式序号：没有 `item`（图鉴预览）是默认款式；有 `item.finish` 就用它；早先抽到、没记款式的卡，`common` 是素面，其余按种子算，和当时看到的一样。取消了的款式再按 `REPLACED` 换掉，查不到名字的当默认款式。 | ← [`passTile`](#u-bc58814e37) [`warehouseDeps.finishOf`](#u-40570e9b2b) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`performDraw`](#u-132d408a23) [`looksOf`](#u-a3fb55f110) [`load`](#u-3649b6879f) |
| <a id="u-40eb847f20"></a>L51 | const | `ROOM` | 检视时画面至少要容下的宽和高（舞台单位），`pass-inspect.js` 算镜头距离、`seatOf` 算垫图位置都用它。 |  |
| <a id="u-c3d07a3bdc"></a>L52 | const | `LOW` | 通行证中心比画面中心低多少（舞台单位，负数是往下），`pass-inspect.js` 和 `seatOf` 共用。 |  |
| <a id="u-f602866d80"></a>L54–57 | 函数 | `seatOf(width, height)` | 按舞台的像素宽高算出通行证正对着时的宽、高和上边位置，`card-viewer.js` 照着摆垫图，换成立体时看不出来。 | ← [`openCardViewer`](#u-694bc05228) |
| <a id="u-a8bb9f274a"></a>L59 | 注释 | `---------- 磨损 ----------` |  |  |
| <a id="u-2a97c57469"></a>L62–69 | const | `WEAR_GRADES` | 导出：磨损等级表，`low` 为该级下限（磨损值 0–1，越小越新），从「崭新」到「战痕累累」共六级。 |  |
| <a id="u-417da3340b"></a>L70 | 函数 | `wearGrade(wear)` | 导出：按磨损值返回等级名，取下限不超过它的最高一级。 | ← [`passTile`](#u-bc58814e37) [`renderCodexShowcase`](#u-b1fcf2a5f2) [`wearBlock`](#u-c1c90385d3) [`share`](#u-e1b5d033ed) [`load`](#u-3649b6879f) [`openStack`](#u-234b3a8268) |
| <a id="u-a9aca46751"></a>L70 | 回调 | ↳ `WEAR_GRADES.filter(fn) callback(grade)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c5d9a70313"></a>L73–77 | 函数 | `seedOf(text)` | 导出：对字符串做 FNV-1a 式散列并对 1000003 取模，得到固定的伤痕种子。 | ← [`passSeed`](#u-c0c2b3739a) |
| <a id="u-89d431a5b1"></a>L79–87 | 函数 | `randomOf(seed)` | 按种子造一个确定性伪随机数生成器，返回的函数每次给出 [0, 1) 的数。 | ← [`drawMarks`](#u-1fea5c7d5f) |
| <a id="u-ca37219608"></a>L81–86 | 回调 | ↳ `(returned fn)()` | 生成下一个伪随机数并推进内部状态。 |  |
| <a id="u-1fea5c7d5f"></a>L93–132 | 函数 | `drawMarks(seed, wear, line)` | 按种子和磨损值生成划痕笔画，经 `line(kind, alpha, width, points)` 落笔：细划痕随磨损增多，再依次出现蹭花（`wear`>0.1）、露底深划痕（>0.22）和角部折痕（>0.65）。坐标以 700×1400 卡面为准。 | → [`randomOf`](#u-89d431a5b1) [`between`](#u-53b82b5307) [`jagged`](#u-ec2f9e1b14)<br>← [`marksOf`](#u-9d645f2274) [`flatMarks`](#u-7737df74f8) |
| <a id="u-53b82b5307"></a>L95 | 函数 | ↳ `between(low, high)` | 在 `low` 与 `high` 之间取一个种子随机数。 | ← [`drawMarks`](#u-1fea5c7d5f) [`jagged`](#u-ec2f9e1b14) |
| <a id="u-ec2f9e1b14"></a>L113–117 | 函数 | ↳ `jagged(from, to, steps, shake)` | 在两点间生成 `steps` 段的抖动折线，两端点不抖，中间点偏移不超过 `shake`；用于深划痕和折痕。 | → [`between`](#u-53b82b5307)<br>← [`drawMarks`](#u-1fea5c7d5f) |
| <a id="u-ecd55c04cd"></a>L113–117 | 回调 | 　↳ `Array.from({ length: steps + 1 }) callback(_, n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a3b2ec3635"></a>L134–138 | 函数 | `stroke(ctx, points)` | 按点列描一条折线。 | ← [`marksOf`](#u-9d645f2274) [`flatMarks`](#u-7737df74f8) |
| <a id="u-8d9cce433c"></a>L136 | 回调 | ↳ `points.forEach(fn) callback([x, y], index)` | （内联小回调） |  |
| <a id="u-6724d969ca"></a>L140–144 | 函数 | `blank(width, height)` | 建一个指定尺寸的画布（用 `sheet.js` 的 `sheet`，页面和后台线程里都能开），返回圆头圆角的画笔。 | → [`sheet`](#u-0a53596d85)<br>← [`marksOf`](#u-9d645f2274) [`flatMarks`](#u-7737df74f8) |
| <a id="u-9d645f2274"></a>L147–158 | 函数 | `marksOf(seed, wear)` | 导出：生成给着色器用的 700×1400 黑底伤痕图，红、绿、蓝通道分别是细划痕、深划痕、蹭花。 | → [`blank`](#u-6724d969ca) [`drawMarks`](#u-1fea5c7d5f) [`stroke`](#u-a3b2ec3635)<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-fd17109a6b"></a>L152–156 | 回调 | ↳ `drawMarks(seed) callback(kind, alpha, width, points)` | 把一笔划痕按种类写进对应颜色通道（叠加混合）。 |  |
| <a id="u-7737df74f8"></a>L161–169 | 函数 | `flatMarks(seed, wear)` | 导出：生成透明底的浅色划痕画布，供没有 WebGL 时盖在平面卡面上。 | → [`blank`](#u-6724d969ca) [`drawMarks`](#u-1fea5c7d5f) [`stroke`](#u-a3b2ec3635)<br>← [`flatStage`](#u-44921b1160) |
| <a id="u-f653237a22"></a>L163–167 | 回调 | ↳ `drawMarks(seed) callback(kind, alpha, width, points)` | 用米白色画一笔划痕，不透明度按种类打折（深划痕最明显）。 |  |

### `public/_v024/minigames/pass/pass-wear.js` <a id="f-7304e87d6d"></a>

> 磨损的底子（磨边、掉漆、积灰的分布）：头一次画之前用显卡算好存成图，之后每帧直接取，不再逐像素反复算噪声。导出 `bakeWear`，由 `pass-print.js` 的 `print` 使用。

- 类型 js · 39 行 · 1,734 字节 · blob `755bcf4b98` · 解析：acorn (module) · 索引单元 7
- 被引用：[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)
- 引用：[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1d229a0a9a"></a>L5 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-041b9f53c2"></a>L6 | `./pass-effects.js?v=20261229-84` | `NOISE` | [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) |

**导出**：[`bakeWear`](#u-0e87589012)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1374acc6bc"></a>L9–16 | const | `WEAR_FRAGMENT` | 算磨损图的片元着色器：r 是磨边的深浅，g 是离整块掉漆还差多少（在阈值附近放大四倍），b 是积灰。 |  |
| <a id="u-ec3d6ae6a0"></a>L18 | const | `camera` | 画磨损图用的空镜头，顶点着色器不用它的矩阵。 |  |
| <a id="u-e7f0dee6b6"></a>L19–25 | const | `sheet` | 铺满画面的一块平面，材质是 `WEAR_FRAGMENT`，所有卡共用。 |  |
| <a id="u-c6d0827207"></a>L26 | 语句 | `sheet.frustumCulled =` | 平面不参与视锥裁剪，总会被画。 |  |
| <a id="u-0e87589012"></a>L29–39 | 函数 | `bakeWear(renderer, wear, seed)` | 按磨损值和种子用显卡算出一面 700×1400、每通道 10 位的磨损图，画完恢复原来的渲染目标，返回贴图。 | ← [`face.onBeforeRender`](#u-c7418f18b0) |

### `public/_v024/minigames/pass/pass-worker.js` <a id="f-0ad0eed93a"></a>

> 后台线程：装好字体，用 `composeArt` 拆卡面、排字、画划痕，把结果换成像素数组交回页面，点开卡时界面不会卡住。由 `pass-press.js` 启动。

- 类型 js · 52 行 · 2,556 字节 · blob `8d209f00fc` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)
- 引用：[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f8d07d8582"></a>L2 | `./pass-art.js?v=20261229-84` | `composeArt` | [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-745994f316"></a>L5–7 | 语句 | `for (… of [['Pass Print', 'print-latin', '500 900…)` | 在后台线程里另外装一遍三款印刷字体，页面里声明的字体线程用不了。 |  |
| <a id="u-354a0a355e"></a>L10 | const | `INKED` | 透明底的几张图的名字，颜色要先乘上浓淡，缩小时边上才不会发黑。 |  |
| <a id="u-31b2a9dd82"></a>L13–27 | 函数 | `pixelsOf(canvas, inked)` | 把画布变成一串像素，上下翻好，透明底的先乘好浓淡；页面拿到直接拷给显卡，比传位图快几倍。 | ← [`turn`](#u-8e84c7e13e) |
| <a id="u-127859794f"></a>L30–43 | 函数 | `pack(art)` | 把 `composeArt` 的结果里所有画布换成像素，并收集要移交的内存；分了层的不交整张的正面。 | → [`turn`](#u-8e84c7e13e)<br>← [`self.onmessage`](#u-db4203caa4) |
| <a id="u-8e84c7e13e"></a>L32–41 | 函数 | ↳ `turn(value, name)` | 逐层处理：画布换成像素，数组和对象往里走，其余原样。 | → [`pixelsOf`](#u-31b2a9dd82)<br>← [`pack`](#u-127859794f) |
| <a id="u-6b965ce1fa"></a>L38 | 回调 | 　↳ `value.map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-d5ec726844"></a>L39 | 回调 | 　↳ `Object.entries(value).map(fn) callback([key, part])` | （内联小回调） |  |
| <a id="u-fd4d013645"></a>L45–52 | 语句 | `self.onmessage =` | 挂上后台线程收消息的入口。 |  |
| <a id="u-db4203caa4"></a>L45–52 | 函数 | ↳ `async self.onmessage({ data: { id, card } })` | 做一张卡：调用 `composeArt`，把像素连同编号移交给页面；出错把原因送回去。 | → [`pack`](#u-127859794f) [`composeArt`](#u-9d89b3512d) |

### `public/_v024/minigames/pass/profile-edit.js` <a id="f-8dabb4dc91"></a>

> 「编辑资料」弹窗：在本机把图片裁成 256 像素的正方形再上传，并修改昵称。导出 `openProfileEditor`，由 `app.js` 在「我的」页调用；头像显示用 `avatar.js`，样式在 `ui.css` 的 `.pf-*`。

- 类型 js · 162 行 · 6,481 字节 · blob `0e7e7b568a` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4d88ac98c4"></a>L6 | `./avatar.js?v=20261229-84` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |

**导出**：[`openProfileEditor`](#u-1b1f7e4b0e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7b10b7b1a6"></a>L8 | const | `SIDE` | 裁剪画布和上传头像的边长，256 像素。 |  |
| <a id="u-b9197fb88b"></a>L9 | const | `ZOOM_MAX` | 裁剪时最多放大到 4 倍。 |  |
| <a id="u-db8ab3845c"></a>L10 | const | `NAME_MAX` | 昵称的字数上限，与服务器的 `NICKNAME_MAX` 一致。 |  |
| <a id="u-d019423b23"></a>L13–69 | 函数 | `mountCropper(box, picture)` | 在 `box` 里放一块正方形裁剪画布：拖动移位，双指或滚轮缩放（会派发 `zoom` 事件让滑块跟着动）。返回 `{ setZoom, export }`。 | → [`spread`](#u-d885b5935d) [`setZoom`](#u-2f49cb3031) [`draw`](#u-dbf465d591)<br>← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-dbf465d591"></a>L24–33 | 函数 | ↳ `draw()` | 按当前位移和缩放重画裁剪画布；位移限制在图片始终盖满画布，透明处垫白底。 | ← [`mountCropper`](#u-d019423b23) [`setZoom`](#u-2f49cb3031) |
| <a id="u-2f49cb3031"></a>L34–40 | 函数 | ↳ `setZoom(next)` | 把缩放限制在 1 到 `ZOOM_MAX`，位移按比例跟着变，重画后返回实际缩放值。 | → [`draw`](#u-dbf465d591)<br>← [`mountCropper`](#u-d019423b23) |
| <a id="u-d885b5935d"></a>L43–46 | 函数 | ↳ `spread()` | 两根手指之间的距离，双指缩放用。 | ← [`mountCropper`](#u-d019423b23) |
| <a id="u-2bb7d537e2"></a>L47–50 | 回调 | ↳ `canvas.addEventListener('pointerdown') callback(event)` | 记下按下的手指位置并捕获指针，拖出画布也能继续。 |  |
| <a id="u-5dd01328c3"></a>L51–61 | 回调 | ↳ `canvas.addEventListener('pointermove') callback(event)` | 拖动时按画布显示比例移动图片；有两根手指时再按间距变化缩放，并通知滑块。 |  |
| <a id="u-94d692578b"></a>L62 | 回调 | ↳ `canvas.addEventListener(type) callback(event)` | （内联小回调） |  |
| <a id="u-f7c8123011"></a>L63–66 | 回调 | ↳ `canvas.addEventListener('wheel') callback(event)` | 滚轮缩放裁剪图，阻止弹窗跟着滚动。 |  |
| <a id="u-044cbc98d1"></a>L68 | 函数 | ↳ `export()` | 导出裁好的头像：JPEG 的 Base64，不带 `data:` 前缀。 |  |
| <a id="u-884dac983a"></a>L71–82 | 函数 | `async readPicture(file)` | 把选中的文件读成图片并等解码完成；打不开或尺寸为空时抛错，临时地址总会释放。 | ← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-1b1f7e4b0e"></a>L84–162 | 函数 | `openProfileEditor({ api, esc, openModal, closeModal, modalBody, state, glyph, onSaved })` | 打开「编辑资料」弹窗：选图裁剪、恢复默认、改昵称，保存时只提交改过的头像。接口、弹窗和提示由 `app.js` 注入，成功后调用 `onSaved`。 | → [`$`](#u-88300779d5) [`showFace`](#u-cc8ebc5e38) [`mountCropper`](#u-d019423b23) [`readPicture`](#u-884dac983a)<br>← [`openProfileModal`](#u-cf44978b05) |
| <a id="u-88300779d5"></a>L103 | 函数 | ↳ `$(selector)` | 在弹窗内容里按选择器取元素。 | ← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-cc8ebc5e38"></a>L107 | 函数 | ↳ `showFace(avatar)` | 把头像框换回当前头像或默认的字。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-d972c95832"></a>L110–112 | 回调 | ↳ `face.addEventListener('zoom') callback(event)` | 画布上缩放后同步滑块的值。 |  |
| <a id="u-9fd60a97cd"></a>L113 | 回调 | ↳ `range.addEventListener('input') callback()` | （内联小回调） |  |
| <a id="u-82f98f86ae"></a>L114–120 | 回调 | ↳ `$('.pf-file').addEventListener('click') callback(event)` | 旧版安卓 APP（版本号低于 7）打不开选图界面，拦下点击并提示先更新；其他环境不拦。 |  |
| <a id="u-dce75decde"></a>L121–135 | 回调 | ↳ `async $('.pf-file').addEventListener('change') callback({ target })` | 选好图片后读入并换成裁剪画布，显示缩放滑块；打不开时提示换一张。 |  |
| <a id="u-f3bf3d800e"></a>L136–142 | 回调 | ↳ `$('.pf-clear').addEventListener('click') callback()` | 恢复默认头像：丢掉裁剪结果并记下要清除，保存时才生效。 |  |
| <a id="u-6ce49aa640"></a>L144–161 | 回调 | ↳ `async $('form').addEventListener('submit') callback(event)` | 保存资料：先查昵称字数，再调 `profile` 接口；换了图才传图，点过恢复默认传 `null`。成功关弹窗，失败把原因写在表单里并恢复按钮。 |  |

### `public/_v024/minigames/pass/reveal.js` <a id="f-64eba894c7"></a>

> 开盒演出：撕一次封条后自动播放，单抽亮出一张，连抽一张张翻开，翻完或点跳过后在卡墙摊开全部结果；3D 部分按需加载 `unbox.js`，不可用时用平面版。只做展示。导出 `playReveal`、`preloadReveal`，由 `app.js` 调用。

- 类型 js · 441 行 · 17,323 字节 · blob `76f3a3666f` · 解析：acorn (module) · 索引单元 81
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-c8ad4b538d"></a>L3 | `./box-art.js?v=20261229-84` | `raysUrl, wallPackUrls` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-413f2463b5"></a>L4 | `./sheet.js?v=20261229-84` | `artFonts` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |
| <a id="u-5ca6f5f99c"></a>L5 | `./motion.js?v=20261229-84` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-2933017417"></a>L6 | `./foley.js?v=20261229-84` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |
| <a id="u-9df83c1faf"></a>L7 | `./pass-traits.js?v=20261229-84` | `colorOf, rankOf, starCount, starsOf, tierClass` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`preloadReveal`](#u-a23015e296)、[`playReveal`](#u-f3922c2074)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-93f307a76f"></a>L9 | const | `BOX_TIMEOUT` | 3D 开盒最多加载 8 秒，超时改用盒墙。 |  |
| <a id="u-dc2ed2614a"></a>L11–14 | const | `PACE` 键：`few` `many` | 连抽逐张翻开的节奏，按 `TIERS` 的五档排列：`speed` 是翻卡时长倍率，`charge` 是翻开前抖多久，`hold` 是亮相后停多久（毫秒）。十张以内用 `few`，更多用 `many`。 |  |
| <a id="u-5ddfbde75b"></a>L16 | 函数 | `loadBox()` | 按需导入 `unbox.js`，它会连带体积较大的 three.js。 | ← [`preloadReveal`](#u-a23015e296) [`build`](#u-5c25dad812) |
| <a id="u-a23015e296"></a>L19–21 | 函数 | `preloadReveal()` | 提前取回 3D 开盒的代码，由 `app.js` 在单抽确认框弹出时调用；失败不提示，正式播放时会再试。 | → [`loadBox`](#u-5ddfbde75b)<br>← [`openDrawConfirm`](#u-0fd2195b95) |
| <a id="u-f76d34ef72"></a>L20 | 回调 | ↳ `loadBox().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-1988516d66"></a>L23–25 | 函数 | `buzz(card)` | 4 星以上出现时让手机振动，5 星、6 星振两下且更久。 | → [`rankOf`](#u-7d2501a64b)<br>← [`reveal`](#u-163e1fa19b) [`openAll`](#u-4ac697770d) |
| <a id="u-4f9caf8023"></a>L28–80 | 函数 | `createShell(pool, count, esc)` | 搭好全屏外壳并返回各区域的节点，以及更新星级统计、进度文字和切换阶段的方法；绑定声音开关和 Esc（等于点跳过）。跳过和主按钮的行为由 `playBox` 或 `playWall` 设置。 | → [`raysUrl`](#u-530610ca49) [`find`](#u-455c720b87) [`showSound`](#u-b0f70dc2ea)<br>← [`playReveal`](#u-f3922c2074) |
| <a id="u-455c720b87"></a>L45 | 函数 | ↳ `find(selector)` | 在外壳内按选择器取节点。 | ← [`createShell`](#u-4f9caf8023) [`ui.tally`](#u-f051e928db) [`ui.count`](#u-30056331fb) [`ui.phase`](#u-86632db376) |
| <a id="u-f051e928db"></a>L54–56 | 函数 | ↳ `ui.tally(cards)` | 顶上按官方星级从 6 星到 1 星统计数量，只数传进来的、已经翻开的卡。 | → [`find`](#u-455c720b87) [`starCount`](#u-d78427c472)<br>← [`dealAll`](#u-200dbfe264) [`shown`](#u-9105b3b816) [`playWall`](#u-7f6429f527) [`finish`](#u-5e1366a5de) [`openAll`](#u-4ac697770d) |
| <a id="u-d655fb7062"></a>L55 | 回调 | 　↳ `[6, 5, 4, 3, 2, 1].map(fn) callback(stars)` | （内联小回调） |  |
| <a id="u-b09655a665"></a>L55 | 回调 | 　　↳ `cards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-30056331fb"></a>L57 | 函数 | ↳ `ui.count(text)` | 改写标题旁的小字，如「第 3 / 10 张」。 | → [`find`](#u-455c720b87)<br>← [`dealAll`](#u-200dbfe264) [`playWall`](#u-7f6429f527) |
| <a id="u-86632db376"></a>L58–62 | 函数 | ↳ `ui.phase(value, label, tip)` | 切换阶段（写到 `data-phase`），可同时更新主按钮文字和底部提示。 | → [`find`](#u-455c720b87)<br>← [`playBox`](#u-2e56b54dca) [`finish`](#u-89bbdf5642) [`dealAll`](#u-200dbfe264) [`shown`](#u-9105b3b816) [`open`](#u-e9ae9a00f9) [`playWall`](#u-7f6429f527) …+2 |
| <a id="u-b0f70dc2ea"></a>L65–68 | 函数 | ↳ `showSound()` | 按当前静音状态更新声音按钮的文字和 `aria-pressed`。 | ← [`createShell`](#u-4f9caf8023) |
| <a id="u-18e9146333"></a>L70–73 | 回调 | ↳ `sound.addEventListener('click') callback()` | 切换静音并刷新按钮。 |  |
| <a id="u-cbe571db56"></a>L74–78 | 回调 | ↳ `root.addEventListener('keydown') callback(event)` | Esc 等同于点「跳过」，并阻止事件传到页面，避免顺带关掉别的层。 |  |
| <a id="u-2c8f983ae7"></a>L82–84 | 函数 | `fallBack(image, src)` | 图片读不到时换成 `src` 指的备用图，只换一次。`playWall` 和其中的 `show` 用。 | ← [`playWall`](#u-7f6429f527) [`show`](#u-01521a98bb) |
| <a id="u-1eba180b84"></a>L82–84 | 回调 | ↳ `image.addEventListener('error') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-370c04d6a4"></a>L86 | 函数 | `captionOf(card, esc)` | 生成一张卡的说明 HTML：官方星级、名称、新点亮标记，以及阶段、编号与磨损。 | → [`tierClass`](#u-19c7ad1fe8) [`starsOf`](#u-2e13de2598)<br>← [`finish`](#u-89bbdf5642) [`shown`](#u-9105b3b816) [`show`](#u-01521a98bb) |
| <a id="u-2d03dd3fbd"></a>L88 | 注释 | `---------- 撕盒子 ----------` |  |  |
| <a id="u-2e56b54dca"></a>L94–288 | 函数 | `async playBox(ui, cards)` | 撕盒子的 3D 流程：一张时拆一盒并亮出通行证，多张时拆整盒再由 `dealAll` 一张张翻开。返回 `'done'`（单抽看完）、`'dealt'`（连抽翻完或点了跳过，该摊开卡墙）或 `'none'`（加载失败、超时或画面丢失，改用平面版；已经开始翻卡时改为 `'dealt'`）；结束时释放舞台。 | → [`ui.phase`](#u-86632db376) [`next`](#u-6dec9b9932) [`build`](#u-5c25dad812) [`prepare`](#u-38b7f9ce9b)<br>← [`playReveal`](#u-f3922c2074) |
| <a id="u-41ad44f382"></a>L106 | 回调 | ↳ `cards.map(fn) callback()` | （内联小回调） |  |
| <a id="u-500693c5ec"></a>L114–117 | 回调 | ↳ `Promise(fn) callback(resolve, reject)` | 建立关闭动画的 Promise，把完成和失败两个出口交给外层使用。 |  |
| <a id="u-21f4accc55"></a>L118 | 回调 | ↳ `closed.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-89bbdf5642"></a>L125–130 | 函数 | ↳ `finish()` | 进入完成阶段：显示卡片说明，主按钮变成「查看结果」，跳过按钮变成「关闭」。 | → [`ui.phase`](#u-86632db376) [`captionOf`](#u-370c04d6a4)<br>← [`open`](#u-e9ae9a00f9) [`ui.skip.onclick`](#u-5f1bf3cd2d) [`ui.next.onclick`](#u-d23343947a) [`ui.skip.onclick`](#u-ee6fdb6477) |
| <a id="u-163e1fa19b"></a>L131–135 | 函数 | ↳ `reveal(shown)` | 出卡瞬间：光晕减弱为微光，播放品质音效和振动。 | → [`tierClass`](#u-19c7ad1fe8) [`buzz`](#u-1988516d66)<br>← [`shown`](#u-9105b3b816) [`open`](#u-e9ae9a00f9) [`ui.skip.onclick`](#u-5f1bf3cd2d) |
| <a id="u-f78fdff410"></a>L138–150 | 函数 | ↳ `hold(ms)` | 亮相后停留一段时间再继续；`advance` 可以提前结束，手还按在卡上时等松手。 | ← [`dealAll`](#u-200dbfe264) |
| <a id="u-56851c2ac9"></a>L138–150 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1d3b093bb7"></a>L140–143 | 函数 | 　　↳ `tick()` | 到时间后检查手是否还按着，按着就再等 700ms，否则继续。 | → [`advance`](#u-f32f7a8d8d) |
| <a id="u-f32f7a8d8d"></a>L144–148 | 函数 | 　　↳ `advance()` | 结束当前停留，进入下一张。 | ← [`tick`](#u-1d3b093bb7) [`next`](#u-6dec9b9932) |
| <a id="u-6dec9b9932"></a>L152–159 | 函数 | ↳ `next()` | 看下一张：正在停留就立刻继续，动画正在播就加快播完并缩短停留。 | → [`advance`](#u-f32f7a8d8d)<br>← [`playBox`](#u-2e56b54dca) [`ui.next.onclick`](#u-6023fa899b) |
| <a id="u-38b7f9ce9b"></a>L161–165 | 函数 | ↳ `prepare(index)` | 提前备好第几张卡的贴图，已经备过或超出范围就跳过。 | ← [`playBox`](#u-2e56b54dca) [`dealAll`](#u-200dbfe264) |
| <a id="u-5fb1466ed6"></a>L164 | 回调 | 　↳ `arts[index].catch(fn) callback()` | （内联小回调） |  |
| <a id="u-200dbfe264"></a>L167–203 | 函数 | ↳ `async dealAll()` | 连抽的主循环：第一张从盒里升出，其余一张张落下来翻开；翻开前只透出史诗以上的光，不写星级和名字，翻开时才更新统计、名字和进度。每次提前备好后两张；全部翻完以 `'dealt'` 结束。 | → [`ui.tally`](#u-f051e928db) [`rankOf`](#u-7d2501a64b) [`ui.phase`](#u-86632db376) [`ui.count`](#u-30056331fb) [`prepare`](#u-38b7f9ce9b) [`tierClass`](#u-19c7ad1fe8) …+1<br>← [`open`](#u-e9ae9a00f9) |
| <a id="u-9105b3b816"></a>L182–191 | 函数 | 　↳ `shown()` | 一张卡翻到正面时调用：播放音效，更新品质统计和名字，并点亮它的小卡槽或推进进度条。 | → [`reveal`](#u-163e1fa19b) [`ui.tally`](#u-f051e928db) [`ui.phase`](#u-86632db376) [`captionOf`](#u-370c04d6a4) [`tierClass`](#u-19c7ad1fe8) |
| <a id="u-e9ae9a00f9"></a>L205–220 | 函数 | ↳ `async open()` | 撕开后的自动流程，仅在 `sealed` 阶段生效：`unseal()` 开盖；连抽交给 `dealAll()`；单抽亮品质光晕、`suspense()` 蓄势、`present()` 出卡（翻面时触发 `reveal`），最后 `finish()`。每步检查是否已跳过或舞台已释放。 | → [`ui.phase`](#u-86632db376) [`dealAll`](#u-200dbfe264) [`tierClass`](#u-19c7ad1fe8) [`rankOf`](#u-7d2501a64b) [`reveal`](#u-163e1fa19b) [`finish`](#u-89bbdf5642)<br>← [`ui.next.onclick`](#u-6023fa899b) |
| <a id="u-d417923ef5"></a>L218 | 回调 | 　↳ `viewer.present(viewer.art) callback()` | （内联小回调） |  |
| <a id="u-32efdaf948"></a>L222–226 | 函数 | ↳ `seam({ left, right })` | 舞台在等待撕封条时回调的函数，参数是易撕条左右两端的像素坐标；把它们写进提示 `.rv-hint` 的 `--x`、`--y` 和滑动距离 `--run`（条长的 72%，向左），让提示跟着撕条走。 |  |
| <a id="u-6023fa899b"></a>L227–232 | 函数 | ↳ `ui.next.onclick()` | 撕盒子阶段的主按钮：`sealed` 时自动拆开（调 `open`），`done` 时关闭并返回 `'done'`，连抽翻卡时看下一张。 | → [`open`](#u-e9ae9a00f9) [`next`](#u-6dec9b9932) |
| <a id="u-791ede4df1"></a>L234–236 | 回调 | ↳ `view.addEventListener('pointerdown') callback(event)` | 记下手指按下的位置。 |  |
| <a id="u-cda2faf44f"></a>L237–240 | 回调 | ↳ `view.addEventListener('pointerup') callback(event)` | 松手时若几乎没移动，就当作点了一下，看下一张。 |  |
| <a id="u-5f1bf3cd2d"></a>L241–250 | 函数 | ↳ `ui.skip.onclick()` | 撕盒子阶段的跳过按钮：连抽直接以 `'dealt'` 结束，由卡墙摊开全部结果；单抽在舞台没建好或已完成时关闭，否则置 `skipped`，立刻展示通行证。 | → [`reveal`](#u-163e1fa19b) [`finish`](#u-89bbdf5642) |
| <a id="u-5c25dad812"></a>L253–257 | 函数 | ↳ `async build()` | 并行加载 3D 代码和盒面字体，再用 `createUnbox` 建立舞台，传入撕开（`open`）、撕条位置（`seam`）和画面丢失（`lost`）三个回调。单抽用星级颜色（`colorOf`）和卡片资料，整盒用暖白光、不带卡片。 | → [`loadBox`](#u-5ddfbde75b) [`artFonts`](#u-d4d7c46dab) [`colorOf`](#u-ccae5ee913)<br>← [`playBox`](#u-2e56b54dca) |
| <a id="u-c834b6540c"></a>L256 | 函数 | 　↳ `lost()` | WebGL 画面丢失时让流程失败，改用盒墙。 |  |
| <a id="u-aec2ff7d45"></a>L260 | 回调 | ↳ `building.then(fn) callback #0(built)` | （内联小回调） |  |
| <a id="u-b50343e845"></a>L260 | 回调 | ↳ `building.then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-34d0ab1d97"></a>L261–264 | 回调 | ↳ `Promise(fn) callback(_, reject)` | 加载计时器：到 `BOX_TIMEOUT` 还没好就判定超时，并标记晚到的舞台要释放。 |  |
| <a id="u-0e64711bf7"></a>L261–264 | 回调 | 　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-77372c1a40"></a>L273 | 回调 | ↳ `Promise.resolve(viewer.art \|\| arts[0]).then(fn) callback(art)` | （内联小回调） |  |
| <a id="u-cf9a552f31"></a>L273 | 回调 | ↳ `Promise.resolve(viewer.art \|\| arts[0]).then((art) => viewer…(error)` | （内联小回调） |  |
| <a id="u-7c2da30c42"></a>L290 | 注释 | `---------- 十连 / 百连 ----------` |  |  |
| <a id="u-7f6429f527"></a>L296–420 | 函数 | `async playWall(ui, cards, waiting)` | 卡墙流程：生成盒子和星级统计。`waiting` 为假时直接摊开全部结果；为真是没有 3D 时的平面版，等玩家横划或点按钮，再按顺序一盒盒拆。拆的过程中主按钮和跳过都会直接摊开全部；拆完可点卡面放大，关闭后返回并清定时器。 | → [`wallPackUrls`](#u-6f0c462782) [`fallBack`](#u-2c8f983ae7) [`ui.tally`](#u-f051e928db) [`ui.count`](#u-30056331fb) [`show`](#u-01521a98bb) [`openAll`](#u-4ac697770d) …+3<br>← [`playReveal`](#u-f3922c2074) |
| <a id="u-93053f8768"></a>L301 | 回调 | ↳ `wallPackUrls(ui.pool, few ? 400 : 150).forEach(fn) callback(url, index)` | （内联小回调） |  |
| <a id="u-2d2c84f073"></a>L302–308 | 回调 | ↳ `cards.map(fn) callback(card, index)` | 生成一个盒子的 HTML：光晕、卡面、盒身，盒面按序号在八张贴图里轮换；卡面都用小图，十连以内显示名称；新点亮的带「新」标，特殊款式带 ✦。这时还不加品质类，免得提前看出结果。 |  |
| <a id="u-48c4ca1760"></a>L316 | 函数 | ↳ `later(job, wait)` | 登记一个定时任务，便于跳过时统一取消。 | ← [`openAll`](#u-4ac697770d) |
| <a id="u-30913913a5"></a>L317–322 | 函数 | ↳ `halt()` | 取消全部定时任务，收起放大的卡片。 | ← [`playWall`](#u-7f6429f527) [`finish`](#u-5e1366a5de) |
| <a id="u-01521a98bb"></a>L328–338 | 函数 | ↳ `show(index, ms)` | 把一张卡的小图放大到中间；给了时长就自动收起，否则停留到再点一下，并用 `pass-still.js` 的 `sharpen` 换成按屏幕分辨率现画的，字才清楚。小图读不到时用备用图。 | → [`tierClass`](#u-19c7ad1fe8) [`captionOf`](#u-370c04d6a4) [`fallBack`](#u-2c8f983ae7)<br>← [`playWall`](#u-7f6429f527) [`openAll`](#u-4ac697770d) |
| <a id="u-13619a7a6a"></a>L336 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-a4f3ee4604"></a>L337 | 回调 | 　↳ `import('./pass-still.js?v=20261229-84').then(fn) callback #0({ sharpen })` | （内联小回调） |  |
| <a id="u-84d8698070"></a>L337 | 回调 | 　↳ `import('./pass-still.js?v=20261229-84').then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-5c300efba1"></a>L340–346 | 函数 | ↳ `open(index)` | 把一个盒子标记为拆开，这时才加上 `tierClass` 的类名并更新读屏文字；已经拆开的返回 `false`。 | → [`tierClass`](#u-19c7ad1fe8) [`starCount`](#u-d78427c472)<br>← [`finish`](#u-5e1366a5de) [`openAll`](#u-4ac697770d) |
| <a id="u-5e1366a5de"></a>L348–356 | 函数 | ↳ `finish()` | 结束盒墙动画：取消剩余任务，拆开全部盒子，进入 `done` 阶段并显示总盒数和新点亮数量；主按钮变成「查看结果」，跳过按钮变成「关闭」。 | → [`halt`](#u-30913913a5) [`open`](#u-5c300efba1) [`ui.tally`](#u-f051e928db) [`ui.phase`](#u-86632db376)<br>← [`playWall`](#u-7f6429f527) |
| <a id="u-2fb76b3c17"></a>L350 | 回调 | 　↳ `boxes.forEach(fn) callback(_, index)` | （内联小回调） |  |
| <a id="u-067993425c"></a>L352 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-4ac697770d"></a>L359–376 | 函数 | ↳ `openAll()` | 平面版按顺序一盒盒拆，品质越高停得越久；十盒以内每张都放大亮相，更多时只放大 6 星和大隐藏；全部排完后调用 `finish`。 | → [`ui.phase`](#u-86632db376) [`rankOf`](#u-7d2501a64b) [`later`](#u-48c4ca1760) [`open`](#u-5c300efba1) [`ui.tally`](#u-f051e928db) [`buzz`](#u-1988516d66) …+1<br>← [`playWall`](#u-7f6429f527) [`ui.next.onclick`](#u-d23343947a) |
| <a id="u-fbc6297a4e"></a>L363–374 | 回调 | 　↳ `cards.forEach(fn) callback(card, index)` | 给一个盒子排上拆开的时间，并把下一盒往后推。 |  |
| <a id="u-fcf42e0ef3"></a>L366–372 | 回调 | 　　↳ `later(fn) callback()` | 到时间拆开一个盒子，更新品质统计，播放音效和振动，需要时放大亮相。 |  |
| <a id="u-25b1732e2f"></a>L378–381 | 回调 | ↳ `grid.addEventListener('click') callback(event)` | 盒墙的点击委托：全部拆开后（`done` 阶段）点某个盒子，用 `show` 把那张卡放大到中间；其他阶段点击不起作用。 |  |
| <a id="u-d3cadbf476"></a>L384–386 | 回调 | ↳ `grid.addEventListener('pointerdown') callback(event)` | 平面版撕封条手势的起点：记下按下时的横坐标 `from`。 |  |
| <a id="u-4dd07f1d10"></a>L387–392 | 回调 | ↳ `grid.addEventListener('pointermove') callback(event)` | 平面版撕封条手势：鼠标没按着时先清掉起点，避免在盒墙外松手后移回来误触发；在 `sealed` 阶段从按下处横向划过 60 像素以上，就清掉起点并调用 `openAll()` 开始拆盒。 |  |
| <a id="u-7f380558b0"></a>L393–395 | 回调 | ↳ `grid.addEventListener('pointerup') callback()` | 松开手指时清掉手势起点 `from`，本次划动作废。 |  |
| <a id="u-520c870933"></a>L396 | 回调 | ↳ `spot.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-a0b50d9af7"></a>L399–416 | 回调 | ↳ `Promise(fn) callback(resolve)` | 绑定卡墙的主按钮和跳过按钮，直到玩家关闭才完成。`waiting` 为假直接 `finish()`，否则进入 `sealed` 阶段等玩家撕开。主按钮在 `sealed` 时开始拆、`opening` 时直接摊开、`done` 时关闭；跳过按钮在完成前摊开、完成后关闭。 |  |
| <a id="u-d23343947a"></a>L400–405 | 函数 | 　↳ `ui.next.onclick()` | 盒墙主按钮：依阶段全部拆开、跳过动画或关闭。 | → [`openAll`](#u-4ac697770d) [`finish`](#u-89bbdf5642) |
| <a id="u-ee6fdb6477"></a>L406–409 | 函数 | 　↳ `ui.skip.onclick()` | 盒墙的跳过按钮：已完成时关闭，否则直接拆完。 | → [`finish`](#u-89bbdf5642) |
| <a id="u-f3922c2074"></a>L427–441 | 函数 | `async playReveal(cards, { esc, pool })` | 导出：播放开盒动画，看完或跳过后返回。先用 `playBox` 撕盒子出卡，连抽结束或 3D 不可用时再交给 `playWall`。无卡或开启减少动态效果时直接返回；期间系统栏变深，结束时移除外壳并还原。由 `app.js` 调用。 | → [`createShell`](#u-4f9caf8023) [`coverSystemBars`](#u-77334cd7ea) [`playBox`](#u-2e56b54dca) [`playWall`](#u-7f6429f527)<br>← [`performDraw`](#u-132d408a23) |

### `public/_v024/minigames/pass/share-card.js` <a id="f-584053fb2b"></a>

> 分享通行证：把当前这张画成 1800×2700 的图片，再走系统分享、保存或复制文字。只由 `card-viewer.js` 使用。

- 类型 js · 112 行 · 5,114 字节 · blob `5a6f8fcf01` · 解析：acorn (module) · 索引单元 17
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-fce0422605"></a>L3 | `./copy.js?v=20261229-84` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |

**导出**：[`openShare`](#u-39432ea512)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-951bd1f483"></a>L5 | const | `WIDTH` | 分享图的宽度（像素）。 |  |
| <a id="u-20b99c2490"></a>L6 | const | `HEIGHT` | 分享图的高度（像素）。 |  |
| <a id="u-f0edc76da5"></a>L8 | const | `SCALE` | 分享图按排版尺寸的几倍画（2 倍，实际 1800×2700），放大看字才不糊。 |  |
| <a id="u-7d6d2bc3fa"></a>L9 | const | `NUMERALS` | 分享图上文字用的字体。 |  |
| <a id="u-3b455f36ea"></a>L12–50 | 函数 | `paint({ title, tier, color, tints, lines }, picture)` | 画分享图：画布是 `WIDTH × HEIGHT` 的 `SCALE` 倍，坐标照原尺寸写。深色底加品质色光晕，上方是 `picture` 给的同样倍数的卡片画面，下方渐暗后写品质与工艺（有 `tints` 时印成渐变色）、名字（太长会缩小）和一行左右两端的小字，返回画布。 | ← [`openShare`](#u-39432ea512) |
| <a id="u-951273baad"></a>L35 | 回调 | ↳ `tints.forEach(fn) callback(tint, index)` | （内联小回调） |  |
| <a id="u-39432ea512"></a>L56–112 | 函数 | `openShare(root, card, text, picture, { toast, onClose })` | 在 `root` 里弹出分享面板，返回关闭函数。先画预览，再按环境决定有哪些按钮：安卓 APP 走外壳的 `shareImage`、`saveImage`，浏览器支持分享文件时有「分享图片」，都能「保存图片」「复制文字」；旧版外壳或画图失败时只留复制。 | → [`paint`](#u-3b455f36ea) [`find`](#u-db5883e6a4) [`file`](#u-d500a4e388) [`close`](#u-700fcb6e5a) [`copyText`](#u-7a8eabff69)<br>← [`share`](#u-e1b5d033ed) |
| <a id="u-db5883e6a4"></a>L70 | 函数 | ↳ `find(selector)` | 在面板里按选择器找元素。 | ← [`openShare`](#u-39432ea512) |
| <a id="u-d500a4e388"></a>L71 | 函数 | ↳ `file()` | 把分享图包成 JPEG 文件，文件名用卡名，去掉不能用的字符。 | ← [`openShare`](#u-39432ea512) |
| <a id="u-700fcb6e5a"></a>L73–76 | 函数 | ↳ `close()` | 关掉面板并通知调用方。 | ← [`openShare`](#u-39432ea512) |
| <a id="u-e494ed731a"></a>L78–89 | 回调 | ↳ `async (IIFE)()` | 画出预览并备好图片数据：APP 要 Base64，浏览器要 `Blob`；备好后才显示保存和分享按钮。 |  |
| <a id="u-ee6759c4c4"></a>L85 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-5389a243ba"></a>L89 | 回调 | ↳ `(async () => { const canvas = paint(card, picture); canvas.…(error)` | （内联小回调） |  |
| <a id="u-61ba900628"></a>L91–109 | 回调 | ↳ `async sheet.addEventListener('click') callback(event)` | 面板的点击处理：点空白处或「关闭」就关；复制文字、分享图片、保存图片各自执行并用 toast 告知结果。用户主动取消系统分享时不提示。 |  |
| <a id="u-cac11c8a91"></a>L99 | 回调 | 　↳ `navigator.share({ files: [file()], text }).catch(fn) callba…(error)` | （内联小回调） |  |
| <a id="u-692feb7759"></a>L105 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/sheet.js` <a id="f-f813f699a1"></a>

> 开画布和等印刷字体的两个小函数，画卡面的代码靠它们在页面和后台线程里都能跑。导出 `sheet` 和 `artFonts`。

- 类型 js · 19 行 · 1,059 字节 · blob `7ef847e2f3` · 解析：acorn (module) · 索引单元 6
- 被引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)
- 引用：[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)

**导出**：[`sheet`](#u-0a53596d85)、[`artFonts`](#u-d4d7c46dab)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e57cd78a30"></a>L2 | const | `onPage` | 是不是在页面里运行；后台线程里没有 `document`。 |  |
| <a id="u-33553976ad"></a>L3 | const | `fonts` | 取字体的地方：页面里是 `document.fonts`，后台线程里是线程自己的 `fonts`。 |  |
| <a id="u-0a53596d85"></a>L6–9 | 函数 | `sheet(width, height)` | 开一块画布并返回画笔。页面里用普通画布；后台线程里用 `OffscreenCanvas` 并声明会反复读像素，不占显卡，免得拖慢页面动画。 | ← [`surface`](#u-8cea797c85) [`blank`](#u-6724d969ca) |
| <a id="u-d4d7c46dab"></a>L12–19 | 函数 | `artFonts()` | 等 `Pass Print`、`Pass Narrow`、`Pass Print SC` 三种印刷字体加载好，最多等 1.5 秒；超时或加载失败也照常完成，画布改用后备字体。画卡面的 `passFront`、搭 3D 盒子的 `reveal.js` 和画待机盒面的 `draw-stage.js` 用它。 | ← [`passFront`](#u-10eb2dcae2) [`show`](#u-465d7e105a) [`build`](#u-5c25dad812) |
| <a id="u-9681cabd52"></a>L17 | 回调 | ↳ `Promise.all([ fonts?.load('900 100px "Pass Print"', '#01234…()` | （内联小回调） |  |
| <a id="u-e6370366db"></a>L18 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |

### `public/_v024/minigames/pass/showcase.js` <a id="f-eebb43dc84"></a>

> 展示页入口脚本：按地址参数 `u` 请求 `./api/public_showcase/<u>`，渲染展示卡片，支持复制链接，并调用 `card-viewer.js` 的 `openCardViewer` 打开 3D 检视（渲染后自动弹一次），关掉后用 `pass-still.js` 把大图换清楚；无导出。

- 类型 js · 107 行 · 4,425 字节 · blob `3e4315a804` · 解析：acorn (module) · 带 BOM · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2d4f67d1f5"></a>L1 | `./card-viewer.js?v=20261229-84` | `openCardViewer, passSeed, warmViewer` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-94cebe2665"></a>L2 | `./pass-traits.js?v=20261229-84` | `FINISHES, colorOf, finishOf, stageOf, starsOf, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-4dd3c94f3a"></a>L3 | `./avatar.js?v=20261229-84` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-9eab7f8a59"></a>L4 | `./copy.js?v=20261229-84` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d07bb733ae"></a>L6 | const | `content` | 展示页主体容器，即 `showcase.html` 里的 `<section id="showcaseContent">`（初始内容是「正在读取展示…」）。`renderError` 和 `load` 通过改写它的 `innerHTML` 渲染错误提示或展示卡，两个按钮也从它内部查询。 |  |
| <a id="u-28c843804e"></a>L8–12 | 函数 | `esc(value)` | HTML 转义函数，与 `card-viewer.js` 的 `esc` 实现完全相同：把值转字符串（`null`/`undefined` 为空串）并转义 `& < > " '`。`renderError` 和 `load` 拼接 `innerHTML` 时对标题、钢印号、磨损、展示号、图片地址等都用它。 | ← [`renderError`](#u-9c4ba0c3a0) [`load`](#u-3649b6879f) |
| <a id="u-c8c807e3a6"></a>L9–11 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 内 `replace` 的替换回调：把命中的字符 `ch` 查表换成对应的 HTML 实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-168f07deae"></a>L14–16 | 函数 | `pad(value, width = 4)` | 左补零工具：`String(value ?? '').padStart(width, '0')`，默认 4 位。展示页用 4 位显示 `item.serial_number`（`NO. 0042`），用 2 位显示期号 `card.issue \|\| card.number`。 | ← [`load`](#u-3649b6879f) |
| <a id="u-9c4ba0c3a0"></a>L18–20 | 函数 | `renderError(title, message)` | 把 `#showcaseContent` 的内容整体替换为错误提示块 `<div class="showcase-error"><strong>标题</strong>说明</div>`，`title` 与 `message` 均经 `esc` 转义。`load` 在缺少参数、网络失败、接口非 2xx、展示为空四种情况下调用。 | → [`esc`](#u-28c843804e)<br>← [`load`](#u-3649b6879f) |
| <a id="u-83635c53b2"></a>L22–34 | 函数 | `openShowcase(data, onClose)` | 用接口返回的 `data` 打开 3D 检视器：`data.card` 缺失时不做事，否则调用 `openCardViewer({ card, item, context, onClose })`，其中 `context` 固定为 `owned: true`、`boxLabel: '公开展示位'`、`note: '来自 <owner.label> 的公开分享'`（无 `owner.label` 时用 `PASS-OWNER`），`onClose` 是关掉检视器后要做的事。由 `load` 里的 `view` 调用。 | → [`openCardViewer`](#u-694bc05228)<br>← [`view`](#u-d77291b3ea) |
| <a id="u-3649b6879f"></a>L36–104 | 函数 | `async load()` | 展示页主流程：从地址参数 `u` 请求 `./api/public_showcase/<u>`，缺参、网络错误、非 2xx、空展示分别显示错误提示；成功则渲染展示卡（小图、玩家头像与来源、中文名、官方星级、阶段与款式、磨损、钢印号、期数），点卡面或「查看 3D」用 `view` 打开检视器，「复制链接」复制当前地址，随后马上自动打开检视器。 | → [`renderError`](#u-9c4ba0c3a0) [`toneOf`](#u-c794813f47) [`passSeed`](#u-c0c2b3739a) [`finishOf`](#u-d9779b911c) [`colorOf`](#u-ccae5ee913) [`esc`](#u-28c843804e) …+7<br>← [`load()`](#u-69422a33dd) |
| <a id="u-d021661706"></a>L50 | 回调 | ↳ `response.json().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-d77291b3ea"></a>L80–96 | 函数 | ↳ `view()` | `load` 里的小函数：打开检视器；关掉之后用 `sharpen` 把页面上的大图换成按屏幕分辨率现画的，只换一次。 | → [`openShowcase`](#u-83635c53b2)<br>← [`load`](#u-3649b6879f) |
| <a id="u-bf8dbb98d4"></a>L80–96 | 回调 | 　↳ `openShowcase(data) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cb321400cd"></a>L81–95 | 回调 | 　　↳ `import('./pass-still.js?v=20261229-84').then(fn) callback #0({ sharpen })` | 关掉检视器后，用 `sharpen` 把页面上的大图换成按屏幕分辨率现画的。 |  |
| <a id="u-d8dfbfd8c4"></a>L95 | 回调 | 　　↳ `import('./pass-still.js?v=20261229-84').then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-c1ea9d9336"></a>L99–102 | 回调 | ↳ `async content.querySelector('#showcaseCopyLink').addEventListener…()` | 「复制链接」按钮的点击回调：用 `copyText` 复制当前页地址，再把按钮文字改成 `已复制链接` 或 `复制失败`，之后不会恢复原文案。 |  |
| <a id="u-187f56c348"></a>L106 | 语句 | `warmViewer()` | 页面一打开就提前备好看卡要用的模型代码和后台线程，和取展示数据同时进行。 | → [`warmViewer`](#u-71db7fd30a) |
| <a id="u-69422a33dd"></a>L107 | 语句 | `load()` | 模块顶层的启动语句：脚本加载后立即调用一次 `load()`（未 `await`、未挂 `catch`），触发展示数据的拉取与渲染。由于 `showcase.html` 以 `type="module"` 引入，执行时 `#showcaseContent` 已在 DOM 中。 | → [`load`](#u-3649b6879f) |

### `public/_v024/minigames/pass/unbox.js` <a id="f-6db4a31dcd"></a>

> 3D 盒子：单盒撕易撕条、自动开盖出卡，整盒撕开后逐张发卡翻面，以及抽卡页的待机盒子（`Showcase`）；舞台基类和通行证模型来自 `pass-model.js`，贴图由 `pass-press.js` 备好，背景光来自 `pass-glow.js`。导出 `createUnbox`（`reveal.js` 按需导入）和 `createShowcase`（`draw-stage.js` 按需导入）。

- 类型 js · 773 行 · 31,212 字节 · blob `ee65053e38` · 解析：acorn (module) · 索引单元 83
- 被引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-04acc3d34e"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-be1f63a589"></a>L4 | `./box-art.js?v=20261229-84` | `CASE, PACK, TEAR, caseFront, caseInside, caseSide, caseTop, coatOf, innerFlap, packFront, packRear, packSide, packTop, toothAt` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-5e2b626f69"></a>L5 | `./pass-model.js?v=20261229-84` | `Stage, add, block, clamp, ease, makePass, pivot, release, textureOf` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-0cc4b68f35"></a>L6 | `./pass-press.js?v=20261229-84` | `passArt` | [`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56) |
| <a id="u-8cb0b0cb18"></a>L7 | `./pass-glow.js?v=20261229-84` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-430740e011"></a>L8 | `./foley.js?v=20261229-84` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createUnbox`](#u-4b23db5451)、[`createShowcase`](#u-201b66deed)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-917611799e"></a>L10 | 函数 | `settle(value)` | 先快后慢的三次缓出曲线，输入会先限制在 0 到 1；盒子入场升起、待机盒子换期时用。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.placePass`](#u-34a8b3496a) [`Showcase.setPool`](#u-f07e04cec6) |
| <a id="u-d709a45620"></a>L12–15 | 函数 | `spring(value)` | 带一点回弹的缓动：从 0 升到略超过 1 再落回 1，输入先限制在 0 到 1。盒盖和防尘翼弹开、通行证翻到正面时用。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) [`Unbox.placeBox`](#u-abe6cb58aa) |
| <a id="u-adb19af6d4"></a>L17 | 函数 | `part(t, from, to)` | 取整段进度 `t` 中 `from` 到 `to` 这一截，换算成 0 到 1 的分段进度，超出部分截断；用来把一段补间拆成先后错开的几个动作。 | → [`clamp`](#u-a9075cb7f2)<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.unseal`](#u-b618227a2a) [`Unbox.suspense`](#u-98820c9385) [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) [`Unbox.draw`](#u-39e264b977) …+2 |
| <a id="u-e2df1959cd"></a>L20–23 | const | `SHAPES` 键：`pack` `case` | 单盒 `pack` 和整盒 `case` 的外形参数：场景单位的宽高深、易撕条前后边位置 `tear`、齿数 `teeth` 和齿深 `reach`（与 `box-art.js` 的刀线一致）、防尘翼长 `flap`、俯身角 `lean`、初始偏转 `yaw`。`makeBox` 读取并存进 `userData`。 |  |
| <a id="u-e3cfbfd63b"></a>L25 | 注释 | `---------- 镭射纸 ----------` |  |  |
| <a id="u-1304df2277"></a>L27–36 | const | `FOIL_VERTEX` | 镭射纸的顶点着色器：把贴图坐标、视图空间里的法线、纸面横向和顶点位置传给 `FOIL_FRAGMENT` 算反光。 |  |
| <a id="u-99333913f7"></a>L39–79 | const | `FOIL_FRAGMENT` | 镭射纸的片元着色器：用三盏写死的灯和视线的半向量，沿纸面分量算出光栅虹彩、高光和细颗粒；画布透明处露出底色为 `base` 的镭射纸，有油墨处只留一点光泽，四边加亮成折痕。 |  |
| <a id="u-9d7b604103"></a>L81–94 | 函数 | `foilMaterial(canvas, base, width, height)` | 用盒面画布建镭射纸着色器材质：`base` 是 `#rrggbb` 底色，`width` / `height` 是这一面的场景尺寸，用来算颗粒和折痕的大小。贴图设为预乘透明度，避免缩小时标签四周出黑边。`makeBox` 的各印刷面都用它。 | → [`textureOf`](#u-4a20680ae4)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-77cb450ab3"></a>L88 | 回调 | ↳ `[1, 3, 5].map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-6b4f7ee3d1"></a>L96 | const | `GLOW_VERTEX` | 发光面的顶点着色器：只传贴图坐标并做常规投影，供 `glowMaterial` 的两种光共用。 |  |
| <a id="u-eb44f9b6cf"></a>L98–122 | 函数 | `glowMaterial(beam)` | 建发光面材质：`beam` 为真是从盒口往上散开、带光束纹理的光柱，否则是铺在盒口、边缘渐隐的一片光。加色混合、双面、不写深度；颜色由 `tint`、强度由 `power`（初始 0）控制，`Unbox` 逐帧改强度。 | ← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-6cd2fd4e07"></a>L124 | 注释 | `---------- 盒子 ----------` |  |  |
| <a id="u-8d0f644db8"></a>L127–148 | 函数 | `slab(width, depth, columns, from, to, rows = 1)` | 生成一片平躺盒顶的几何体：宽 `width`、盒深 `depth`，横向分 `columns` 格、前后分 `rows` 格，后边和前边由函数 `from(x)`、`to(x)`（0 到 1）给出，所以能切成齿形。坐标以盒顶中心为原点，贴图坐标按整张盒顶算，几片可共用一张图。 | ← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-a67b7a8adc"></a>L151–230 | 函数 | `makeBox(kind, pool, slot)` | 照实物搭纸盒并返回组：四面镭射印刷加内衬、盒底、分成后片 / 易撕条 / 前片的盒顶、前片下的内层糊口、两片防尘翼，以及盒口漏光、盒内光和光柱；`kind` 为 `case` 时盒内再铺一张 `caseInside` 图。`pool`、`slot` 决定印刷和底色；可动部件与外形参数存进 `userData`，供 `Unbox`、`curlStrip` 使用。 | → [`coatOf`](#u-6f701bb39d) [`packSide`](#u-59e45986e0) [`caseSide`](#u-30c1cd9538) [`packFront`](#u-a4dbc330f2) [`caseFront`](#u-27bb68cf59) [`packRear`](#u-4fb1584c83) …+12<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`swap`](#u-a1b757b8c4) |
| <a id="u-b31eae825d"></a>L179 | 函数 | ↳ `backLine(x)` | 盒顶后片与易撕条之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置（0 到 1），齿尖朝前。 | → [`toothAt`](#u-b5db2b899e) |
| <a id="u-e95af107c9"></a>L180 | 函数 | ↳ `frontLine(x)` | 易撕条与盒顶前片之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置，齿尖朝后，与 `backLine` 相对。 | → [`toothAt`](#u-b5db2b899e) |
| <a id="u-ac6007b54d"></a>L181–188 | 函数 | ↳ `lid(geometry, z)` | 把一片盒顶几何体挂到盒子顶边、前后位置为 `z` 的转轴上，正面贴盒顶镭射纸，下方叠一层双面纸板，返回转轴；前后两片盒盖绕它翻开。 | → [`pivot`](#u-5260d88a1c) [`add`](#u-df5c3d5fdd)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-36908498dc"></a>L189 | 回调 | ↳ `slab(w) callback()` | （内联小回调） |  |
| <a id="u-8cbee0e21c"></a>L190 | 回调 | ↳ `slab(w) callback()` | （内联小回调） |  |
| <a id="u-6cb8de3068"></a>L192 | 回调 | ↳ `slab(w - 0.03) callback #3()` | （内联小回调） |  |
| <a id="u-c6598c788f"></a>L192 | 回调 | ↳ `slab(w - 0.03) callback #4()` | （内联小回调） |  |
| <a id="u-f9e924f9e4"></a>L198–202 | 回调 | ↳ `[-1, 1].map(fn) callback(sign)` | 建一侧的防尘翼：转轴放在左（-1）或右（1）侧壁顶端，翼片朝盒内平伸，返回转轴；两侧左右对称。 |  |
| <a id="u-eeb4c5bfe7"></a>L233–251 | 函数 | `curlStrip(box, peel, dir)` | 把易撕条从一端卷起来：`peel` 是撕开的比例，`dir` 为 -1 从右往左撕、1 从左往右。按 `userData` 里存的原始顶点重算每个点，撕开的部分绕圆弧翘起再拖成尾巴并带轻微波纹，直接改写几何体顶点和法线。由 `Unbox.placeBox` 在比例变化时调用。 | ← [`Unbox.placeBox`](#u-abe6cb58aa) |
| <a id="u-3ac139173c"></a>L253 | 注释 | `---------- 拆盒 ----------` |  |  |
| <a id="u-906f7f371d"></a>L256 | const | `FLASH` | 翻到正面时背景光闪光的时长（毫秒），按品质从低到高。 |  |
| <a id="u-a1875213f4"></a>L258–662 | 类 | `class Unbox extends Stage` | 拆盒舞台，继承 `Stage`：单盒撕开后出一张通行证，整盒撕开后可以用 `deal` 接着一张张翻。`mode` 依次为 `enter`、`sealed`、`auto`、`pass`。撕够了调 `on.open`，等待时用 `on.seam` 报告撕条位置，画面丢失调 `on.lost`；流程由 `reveal.js` 的 `playBox` 驱动。 | ← [`createUnbox`](#u-4b23db5451) |
| <a id="u-0911cbf4b9"></a>L260–274 | 方法 | ↳ `Unbox.constructor(stage, kind, color, on)` | 调基类建舞台，记下盒子种类 `kind`（`pack` 单盒 / `case` 整盒）、光色 `color` 和回调 `on`，把撕开、开盖、出卡、发光、转角等动画状态清零；模式从 `enter` 开始，默认从右往左撕。 |  |
| <a id="u-0fe6bd4f3c"></a>L277–287 | 方法 | ↳ `Unbox.hang(art)` | 换上一张通行证和它的背景光（颜色是 `passArt` 给的 `color`）（有 `warm` 提前搭好的就直接用），光先压暗，翻到正面再亮。 | → [`makePass`](#u-258979a9ad) [`makeGlow`](#u-15a4883787) |
| <a id="u-a0690957bb"></a>L290–293 | 方法 | ↳ `Unbox.blaze()` | 翻到正面时让背景光亮起并开始闪光。 |  |
| <a id="u-225884b43b"></a>L296–300 | 方法 | ↳ `Unbox.rest()` | 动画放完停在正面，转入 `pass` 模式并继续绘制，光效才会一直流动。 |  |
| <a id="u-b594c89c13"></a>L303–308 | 方法 | ↳ `Unbox.warm(art)` | 趁玩家还没撕开，先搭好第一张通行证和一组最复杂的背景光，用 `Stage` 的 `compile` 编译好着色器（连同卡面画面的），出卡时不会卡一下。 | → [`makePass`](#u-258979a9ad) [`makeGlow`](#u-15a4883787) |
| <a id="u-6ae8778b46"></a>L311–315 | 方法 | ↳ `Unbox.clearOld()` | 释放上一张通行证和它的背景光。 | → [`release`](#u-63517926a7) |
| <a id="u-1b8bd8e97a"></a>L320–334 | 方法 | ↳ `async Unbox.enter(pool)` | 放入纸盒（盒号随机取 1 到 8）并给三处光上色，播放从下方旋转升起、先给正面再俯身露出盒顶的入场动画；播完把模式改为 `sealed` 等玩家撕，中途被跳过则不改。 | → [`makeBox`](#u-a67b7a8adc) [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-c704c7d5fa"></a>L326–329 | 回调 | 　↳ `this.animate(1500) callback(t)` | 入场动画的一帧：前半段盒子从下方升到位，后半段逐渐俯身，把盒顶转到眼前。 |  |
| <a id="u-b618227a2a"></a>L337–361 | 方法 | ↳ `async Unbox.unseal()` | 拆封：转回正面，把剩下的易撕条撕完，再播放条子飞走、盒盖和防尘翼弹开、盒内光亮起，沿途配音效。模式改为 `auto` 不再响应手势；撕完时若已被跳过就停止。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-b2a0920b53"></a>L343–346 | 回调 | 　↳ `this.animate(120 + 420 * (1 - from)) callback(t)` | 自动撕完剩余部分的一帧：从松手时的比例推进到 1，并按进度播放撕纸声；剩得越多播得越久。 |  |
| <a id="u-65bcbb8234"></a>L352–360 | 回调 | 　↳ `this.animate(860) callback(t)` | 开盖动画的一帧：易撕条先飞走，稍后响一次弹开声，盒盖打开、光逐渐变亮。 |  |
| <a id="u-98820c9385"></a>L364–372 | 方法 | ↳ `async Unbox.suspense(rank)` | 出卡前的悬念：按品质等级 `rank`（0 到 4）让盒子抖动并加强光，2 级 460 毫秒、3 级 820 毫秒、4 级 1200 毫秒，0 和 1 级不播；不在 `auto` 模式时也直接返回，结束后抖动归零。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-4eb4c5f805"></a>L367–370 | 回调 | 　↳ `this.animate(ms) callback(t)` | 悬念动画的一帧：抖动逐渐加强、临近结束时收住，光强从 1 升到 1.55。 |  |
| <a id="u-652e22e1a6"></a>L375–401 | 方法 | ↳ `async Unbox.present(art, onReveal)` | 出卡：用 `hang` 挂上通行证，让它背面朝外从盒里升出，盒子退场并释放，再凑近翻到正面，翻面途中调一次 `onReveal`，最后 `rest()`。`art` 是 `passArt` 备好的贴图；每段之前都检查模式，被跳过就停止。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`release`](#u-63517926a7) [`spring`](#u-d709a45620) |
| <a id="u-dfb77d39cc"></a>L381–385 | 回调 | 　↳ `this.animate(1050) callback(t)` | 升出动画的一帧：盒子从俯身转回直立，通行证抽出、盒子下沉，后半段光渐暗。 |  |
| <a id="u-ceb5a18219"></a>L390–399 | 回调 | 　↳ `this.animate(700) callback(t)` | 翻面动画的一帧：通行证凑近并带回弹地从背面转到正面，进度过 0.42 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-3c2bbbe4b6"></a>L404–406 | 方法 | ↳ `Unbox.prepare(card)` | 提前备好一张卡的贴图，交给 `present` 或 `deal`；卡背不印名字和编号，翻开前看不出是谁。 | → [`passArt`](#u-a7d02b14fe) |
| <a id="u-ba8a089c93"></a>L412–443 | 方法 | ↳ `async Unbox.deal(art, { speed, charge }, onReveal)` | 连抽的下一张：上一张往下收走，新的背面朝外落下来，抖 `charge` 毫秒再翻开。`speed` 是时长倍率，翻面途中调一次 `onReveal`，最后 `rest()`。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`spring`](#u-d709a45620) |
| <a id="u-48b53788ce"></a>L421–423 | 回调 | 　↳ `this.animate(320 * speed) callback(t)` | 落下动画的一帧，新旧两张的位置都由 `drop` 决定。 |  |
| <a id="u-8af63f2f35"></a>L426–428 | 回调 | 　↳ `this.animate(charge) callback(t)` | 翻开前的抖动，越来越强，最后一小段停住。 |  |
| <a id="u-48ea6e7e21"></a>L433–441 | 回调 | 　↳ `this.animate(460 * speed) callback(t)` | 翻面动画的一帧：带回弹地转到正面，进度过 0.24 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-b311ebb765"></a>L446–451 | 方法 | ↳ `Unbox.hasten()` | 把正在播的这一段动画剩下的时间缩到约三分之一。 |  |
| <a id="u-acb34f8d9c"></a>L454–468 | 方法 | ↳ `Unbox.show(art)` | 跳过时用：停掉当前动画、移除盒子，直接展示正面朝前的通行证（没有就用 `art` 现建）并亮起背景光，再用 360 毫秒凑近到位，模式改为 `pass`。 | → [`release`](#u-63517926a7) [`ease`](#u-74ce89c60e) |
| <a id="u-06a24b6d77"></a>L465–467 | 回调 | 　↳ `this.animate(360) callback(t)` | 跳过后凑近通行证的一帧：从当前的靠近程度缓动到 1。 |  |
| <a id="u-c19dc67dde"></a>L473–485 | 方法 | ↳ `Unbox.seam()` | 把易撕条左右两端投影成舞台里的像素坐标，返回 `{ left, right, reach }`，其中 `left`、`right` 各为 `{ x, y }`，`reach` 是上下可触发的距离（至少 46 像素）。`near` 用它判定手势，`draw` 等待时把它交给 `on.seam` 摆提示。 | → [`at`](#u-18a27ede1a) |
| <a id="u-18a27ede1a"></a>L479–482 | 函数 | 　↳ `at(x, depth)` | 把盒顶上一点（横向 -1 到 1、前后位置 `depth`）经盒子变换和镜头投影，换成舞台内的像素坐标 `{ x, y }`。 | ← [`Unbox.seam`](#u-c19dc67dde) |
| <a id="u-798710ba2e"></a>L488–498 | 方法 | ↳ `Unbox.near(event)` | 判断指针是否落在易撕条附近，左右可越界 60 像素，上下按 `seam` 的 `reach` 放宽；命中返回撕条的像素宽度 `{ width }`，否则或不在 `sealed` 模式时返回 `null`。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-0093d36ffe"></a>L500–508 | 方法 | ↳ `Unbox.down(event)` | 按下时决定手势：落在易撕条附近是撕（`tear`），其余是转动（`rotate`），记下起点并捕获指针，顺便解锁音效。补间播放中、入场和自动阶段、已有指针、非主指针或非左键都不响应。 |  |
| <a id="u-5bd4f59d0c"></a>L510–538 | 方法 | ↳ `Unbox.move(event)` | 处理拖动，移动超过 5 像素才算。撕：按横向距离增加撕开比例，只增不减，未撕开时由划动方向决定从哪头撕，到 0.97 就调 `on.open`；转动：改目标转角和俯仰，未拆封时左右限制在 0.7 弧度。没按下时只切换鼠标光标。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-70acc553be"></a>L540–558 | 方法 | ↳ `Unbox.up(event)` | 松手时结算：撕到 0.42 以上就调 `on.open` 自动拆完，不够则盒子转回正面、已撕部分保留；未拆封时的转动也回正；看通行证时吸附到最近一面，单抽轻点则翻面，连抽的轻点由 `reveal.js` 处理。 |  |
| <a id="u-8d21200915"></a>L560–564 | 方法 | ↳ `Unbox.flip()` | 把目标角度转到另一面并播放翻面声。 |  |
| <a id="u-39e264b977"></a>L568–596 | 方法 | ↳ `Unbox.draw(now, damping)` | 每帧让转角和俯仰趋近目标，等待撕条时让拉舌隔一会儿翘一下，摆好盒子和通行证、按阶段算镜头距离并回报撕条位置，更新卡面和背景光的时间。返回是否继续画：等待中、转动未停，或亮出的是稀有以上（有流动的光）。 | → [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) [`clamp`](#u-a9075cb7f2) |
| <a id="u-abe6cb58aa"></a>L598–624 | 方法 | ↳ `Unbox.placeBox(now)` | 按当前动画状态摆放盒子：整体位置、转角和抖动，易撕条的卷起与飞走，前后盒盖和防尘翼的开合，以及漏光、盒内光、光柱的强度；强度接近 0 的光会隐藏。 | → [`curlStrip`](#u-eeb4c5bfe7) [`spring`](#u-d709a45620) [`part`](#u-adb19af6d4) |
| <a id="u-34a8b3496a"></a>L627–652 | 方法 | ↳ `Unbox.placePass(now)` | 按当前动画状态摆放通行证：还有盒子时先跟着盒子走，抽出的后半程逐渐摆正，随 `close` 放大凑近，最后叠加翻面角度 `turn`；挂带在抽出时跟着升起并轻微摆动。连抽时新的一张按 `drop` 从上方落下，上一张缩小往下退场、光一起暗下去。 | → [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) [`part`](#u-adb19af6d4) |
| <a id="u-55cfd4c735"></a>L654–661 | 方法 | ↳ `Unbox.dispose()` | 释放整个舞台：先释放上一张、背景光和 `warm` 提前搭好的东西，再走 `Stage.dispose`。重复调用无效果。 | → [`release`](#u-63517926a7) |
| <a id="u-4b23db5451"></a>L665–668 | 函数 | `async createUnbox(stage, kind, color, on, card)` | 导出：建拆盒舞台并返回 `Unbox`。给了 `card`（单盒）时先用 `passArt`（`pass-press.js`）备好两面贴图，存进返回的 `Unbox` 的 `art`；`stage` 需已在页面上，不支持 WebGL2 时抛错。由 `reveal.js` 的 `playBox` 调用。 | → [`passArt`](#u-a7d02b14fe) [`Unbox`](#u-a1875213f4) |
| <a id="u-24f1e04dc1"></a>L670 | 注释 | `---------- 抽卡页的待机盒子 ----------` |  |  |
| <a id="u-88a4223944"></a>L672 | const | `IDLE_FRAME` | 待机盒子的最短帧间隔（毫秒），约合每秒 30 帧；`Showcase.render` 用它限帧省电。 |  |
| <a id="u-f9218977f2"></a>L674–770 | 类 | `class Showcase extends Stage` | 抽卡页的待机盒子，继承 `Stage`：单盒慢慢左右摆，可拖着转，换期时转一圈换新盒，可暂停。由 `createShowcase` 创建，`draw-stage.js` 使用。 | ← [`createShowcase`](#u-201b66deed) |
| <a id="u-47073751cd"></a>L675–683 | 方法 | ↳ `Showcase.constructor(stage, lost)` | 调基类建舞台，并把转角、换期旋转、俯仰、升起和限帧时间等状态清零；盒子要等 `setPool` 才放进来。 |  |
| <a id="u-f07e04cec6"></a>L686–713 | 方法 | ↳ `async Showcase.setPool(pool)` | 换成 `pool` 这一期的单盒：首次显示时盒子从下方旋转升起，之后转一圈并在途中换上新盒，暂停时直接换。用 `ticket` 标记最近一次调用，过期的调用不会再换盒；动画被打断也会补换。 | → [`swap`](#u-a1b757b8c4) [`settle`](#u-917611799e) [`ease`](#u-74ce89c60e) |
| <a id="u-a1b757b8c4"></a>L688–693 | 函数 | 　↳ `swap()` | 释放旧盒子并放入这一期的新盒子（盒号固定为 1）；调用已过期或舞台已销毁时不做。 | → [`release`](#u-63517926a7) [`makeBox`](#u-a67b7a8adc)<br>← [`Showcase.setPool`](#u-f07e04cec6) |
| <a id="u-4fd46a3d9f"></a>L696–699 | 回调 | 　↳ `this.animate(this.paused ? 0 : 620) callback(t)` | 首次显示的一帧：盒子从下方升起并转到位；暂停时时长为 0。 |  |
| <a id="u-6ac74c3d1b"></a>L703–709 | 回调 | 　↳ `this.animate(560) callback(t)` | 换期动画的一帧：盒子转满一圈，进度过 0.42 时换上新盒，只换一次。 |  |
| <a id="u-6f13a0bea0"></a>L715–727 | 方法 | ↳ `Showcase.pause(value)` | 暂停或恢复待机盒子：暂停时取消动画帧、中止补间并复位换期旋转和升起，恢复时重新请求绘制；状态没变则不处理。`draw-stage.js` 在离开或回到抽卡页时调用。 |  |
| <a id="u-3409bb37a5"></a>L729–733 | 方法 | ↳ `Showcase.down(event)` | 按下时记录起点、当时的转角和是否触屏，并捕获指针；已有指针、非主指针或非左键不响应。 |  |
| <a id="u-c0d4be0efa"></a>L735–741 | 方法 | ↳ `Showcase.move(event)` | 拖动时按横向距离转动盒子；鼠标还能上下拖改俯仰，触屏不改。 | → [`clamp`](#u-a9075cb7f2) |
| <a id="u-7e2f9381cc"></a>L743–748 | 方法 | ↳ `Showcase.up(event)` | 松手时让俯仰回零，并把目标转角设为离当前最近的正面或背面，由 `draw` 平滑转过去。 |  |
| <a id="u-23333459fc"></a>L751–759 | 方法 | ↳ `Showcase.render(now)` | 覆盖基类的绘制入口：没有补间也没在拖动时限制在约 30 帧，间隔不够就跳过这一帧，否则交给 `Stage.render`。 |  |
| <a id="u-8aadc35087"></a>L761–769 | 方法 | ↳ `Showcase.draw(now, damping)` | 每帧给盒子叠加缓慢的左右摆动、点头和上下浮动，再加上拖动转角、换期旋转和升起偏移，并调好镜头距离；还没有盒子时返回假停止绘制，否则一直返回真。 |  |
| <a id="u-201b66deed"></a>L773 | 函数 | `createShowcase(stage, lost)` | 创建抽卡页的待机盒子并返回 `Showcase` 实例，`draw-stage.js` 用它的 `setPool`、`pause`、`dispose`；画面丢失时调 `lost()`，不支持 WebGL2 时抛错。 | → [`Showcase`](#u-f9218977f2) |

### `public/_v024/minigames/pass/update.js` <a id="f-3998f3fd8c"></a>

> 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`window.ArkApp`、`window.arkUpdate`）的配合。真正的下载安装由外壳的 `Updater` 完成。

- 类型 js · 172 行 · 7,208 字节 · blob `a32805b814` · 解析：acorn (module) · 索引单元 25
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707)、[`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b990810640"></a>L2 | `./intro-scene.js?v=20261229-84` | `CAST, artOf` | [`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707) |

**导出**：[`createUpdater`](#u-d17dc376a8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ec4d4fc6d3"></a>L4 | const | `CHECK_GAP` | 两次自动检查的最短间隔，5 分钟。 |  |
| <a id="u-8b948d6dcd"></a>L5 | const | `LATER_MS` | 点「稍后」后不再弹出的时长，24 小时。 |  |
| <a id="u-28a9be7269"></a>L6 | const | `LATER_KEY` | `localStorage` 里记录「稍后」的键名，值是内容标识和时间。 |  |
| <a id="u-99b7bcee50"></a>L8–15 | const | `FAILURES` 键：`network` `blocked` `cancelled` `storage` `conflict` `install` | APP 回报的失败原因对应的提示文字：网络、未授权、取消、空间不足、签名冲突、安装失败。 |  |
| <a id="u-043924d401"></a>L18–25 | 函数 | `snoozed(id)` | 判断某个更新在 24 小时内是否点过「稍后」。 | ← [`check`](#u-c574be1027) |
| <a id="u-0203a5983c"></a>L27–29 | 函数 | `snooze(id)` | 记下某个更新点了「稍后」以及时间。 | ← [`prompt`](#u-666948ad95) |
| <a id="u-d17dc376a8"></a>L31–172 | 函数 | `createUpdater({ esc, showToast, openModal, closeModal, canPrompt })` | 创建更新控制器：控制登录页和「我的」页的下载入口，检查安装包和页面是否有新版并弹提示，处理 APP 回传的安装结果。返回 `check` 和 `open`。没有版本接口的 1.0.0 外壳按版本 1 处理。 | → [`check`](#u-c574be1027)<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-51091c3e7d"></a>L41 | 函数 | ↳ `outdated()` | 在 APP 里且服务器版本号更高时返回真。 | ← [`render`](#u-8a0ae5c12b) [`check`](#u-c574be1027) [`open`](#u-ba603f92cc) |
| <a id="u-8a0ae5c12b"></a>L43–50 | 函数 | ↳ `render()` | 按发布情况显示下载入口：没发布或苹果设备时隐藏；在 APP 里隐藏登录页链接，「我的」页改为「检查更新」并标出新版本。 | → [`outdated`](#u-51091c3e7d)<br>← [`loadRelease`](#u-3e14ac4343) |
| <a id="u-3e14ac4343"></a>L52–57 | 函数 | ↳ `async loadRelease()` | 请求 `./api/app_release` 并刷新下载入口。 | → [`render`](#u-8a0ae5c12b)<br>← [`check`](#u-c574be1027) [`open`](#u-ba603f92cc) |
| <a id="u-52bf2b0379"></a>L60–66 | 函数 | ↳ `async pageOutdated()` | 重新取一次首页，看它引用的 `app.js` 地址是否和当前页面不同，不同说明页面已经旧了。 | ← [`check`](#u-c574be1027) [`open`](#u-ba603f92cc) |
| <a id="u-666948ad95"></a>L69–89 | 函数 | ↳ `prompt({ id, title, kicker, hero, plain = false, body, action, onConfirm })` | 通用的更新弹窗：上面随机一位干员、小标签和版本号，下面是说明和按钮。「稍后」记下时间并关闭，另一个按钮执行 `onConfirm`；没有 `action` 就只给一个「知道了」。 | → [`artOf`](#u-2f672ad792) [`snooze`](#u-0203a5983c) [`onConfirm`](#u-fd72855121)<br>← [`promptApp`](#u-a9d158f38c) [`promptPage`](#u-b8e08be3d8) |
| <a id="u-596f2f2117"></a>L84–87 | 回调 | 　↳ `root.querySelector('[data-update="later"]').addEventListene…()` | 点「稍后」：记下时间并关闭弹窗。 |  |
| <a id="u-610b05a657"></a>L88 | 回调 | 　↳ `root.querySelector('[data-update="now"]')?.addEventListener…(event)` | （内联小回调） |  |
| <a id="u-a9d158f38c"></a>L91–110 | 函数 | ↳ `promptApp()` | 提示 APP 有新版：更新说明按换行分成一条条，写上安装包大小；外壳不支持在线更新时，改为提示用浏览器重新下载。 | → [`prompt`](#u-666948ad95)<br>← [`check`](#u-c574be1027) [`open`](#u-ba603f92cc) |
| <a id="u-f4e1e1f0c5"></a>L97 | 回调 | 　↳ `release.notes.split(/\n+/).map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-6259f5ca3b"></a>L100 | 回调 | 　↳ `notes.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-fd72855121"></a>L103–108 | 函数 | 　↳ `onConfirm(button)` | 点「立即更新」：禁用按钮、写「正在下载」并走斜纹，调用外壳的 `update()` 开始下载。 | ← [`prompt`](#u-666948ad95) |
| <a id="u-b8e08be3d8"></a>L112–123 | 函数 | ↳ `promptPage()` | 提示页面有新版，确认后刷新。 | → [`prompt`](#u-666948ad95)<br>← [`check`](#u-c574be1027) [`open`](#u-ba603f92cc) |
| <a id="u-bab4201237"></a>L121 | 函数 | 　↳ `onConfirm()` | 点「刷新」：重新加载页面。 |  |
| <a id="u-c574be1027"></a>L126–138 | 函数 | ↳ `async check()` | 自动检查：先查安装包，再查页面，每次最多弹一个提示。有别的弹窗开着或请求失败时不打扰，下次回到前台再试。 | → [`loadRelease`](#u-3e14ac4343) [`pageOutdated`](#u-52bf2b0379) [`outdated`](#u-51091c3e7d) [`snoozed`](#u-043924d401) [`promptApp`](#u-a9d158f38c) [`promptPage`](#u-b8e08be3d8)<br>← [`createUpdater`](#u-d17dc376a8) |
| <a id="u-5bb1ad2837"></a>L141–148 | 函数 | ↳ `window.arkUpdate(status)` | APP 回传更新结果的入口：失败时提示原因并把按钮改成「重新下载」，系统安装界面打开后按钮显示「等待安装」。 |  |
| <a id="u-56daf54107"></a>L150–152 | 回调 | ↳ `document.addEventListener('visibilitychange') callback()` | 页面回到前台时触发一次自动检查。 |  |
| <a id="u-ba603f92cc"></a>L157–170 | 函数 | ↳ `async open()` | 「我的」页那一行的点击处理：浏览器里直接下载安装包；APP 里先查安装包有没有新版，没有再查页面是不是旧的，都是最新才提示「已经是最新版本」。 | → [`loadRelease`](#u-3e14ac4343) [`outdated`](#u-51091c3e7d) [`promptApp`](#u-a9d158f38c) [`pageOutdated`](#u-52bf2b0379) [`promptPage`](#u-b8e08be3d8) |

### `public/_v024/minigames/pass/warehouse-list.js` <a id="f-41660e9e2e"></a>

> 仓库的纯计算部分：分类、筛选、归组、排序、哪些重复卡可以回收和总价，不碰页面；由 `warehouse.js` 使用，`test/recycle.test.mjs` 直接测试。

- 类型 js · 88 行 · 4,326 字节 · blob `a8c8c1eba5` · 解析：acorn (module) · 索引单元 37
- 被引用：[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)
- 引用：[`app/recycle.js`](02-backend.md#f-1979374fe1)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1094f5e8a2"></a>L2 | `./pass-traits.js?v=20261229-84` | `starCount` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`GROUPS`](#u-d1438fe00f)、[`SORTS`](#u-cc34ffd385)、[`DEFAULTS`](#u-31e3749953)、[`groupOf`](#u-d1c0fd1ddc)、[`readShelf`](#u-6d446a8b87)、[`filterShelf`](#u-e887e239c6)、[`countGroups`](#u-31ecdcf842)、[`stackShelf`](#u-f7284f74c9)、[`sortStacks`](#u-1e25261bcb)、[`spareOf`](#u-3a3ee701f2)、[`priceOf`](#u-c80c4afeff)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d1438fe00f"></a>L5 | const | `GROUPS` | 按星级分的七类，从高到低，大隐藏单独一类。 |  |
| <a id="u-cc34ffd385"></a>L6–12 | const | `SORTS` 键：`rank` `fresh` `wear` `serial` `many` | 排序方式和界面上的名字。 |  |
| <a id="u-31e3749953"></a>L13 | const | `DEFAULTS` 键：`star` `stage` `finish` `sort` `stack` | 默认的筛选和排序：全部、按星级从高到低、同款叠放。 |  |
| <a id="u-d1c0fd1ddc"></a>L15 | 函数 | `groupOf(card)` | 一张卡归在哪一类：大隐藏是 `hidden`，其余是官方星级。 | → [`starCount`](#u-d78427c472)<br>← [`readShelf`](#u-6d446a8b87) |
| <a id="u-f52c3e0b43"></a>L16 | 函数 | `wearOf(item)` | 取磨损值，没有就是 0。 | ← [`byWear`](#u-cc1ccbf4d1) [`ORDER.wear`](#u-bea09c3c30) |
| <a id="u-725d661977"></a>L17 | 函数 | `idOf(item)` | 取一张卡的实例号并转成数字，没有就是 0。 | ← [`byWear`](#u-cc1ccbf4d1) [`newest`](#u-6e5cb2e034) [`spareOf`](#u-3a3ee701f2) |
| <a id="u-00cfb3b456"></a>L18 | 函数 | `serialOf(item)` | 取一张卡的钢印号并转成数字，没有就是 0。 | ← [`byWear`](#u-cc1ccbf4d1) [`ORDER.serial`](#u-3d4c063696) |
| <a id="u-cc1ccbf4d1"></a>L20 | 函数 | `byWear(a, b)` | 同款之间的先后：磨损低的在前，一样时钢印号小的在前，再一样时先抽到的在前。 | → [`wearOf`](#u-f52c3e0b43) [`serialOf`](#u-00cfb3b456) [`idOf`](#u-725d661977)<br>← [`stackShelf`](#u-f7284f74c9) |
| <a id="u-6d446a8b87"></a>L26–32 | 函数 | `readShelf(instances, cardMap, finishOf)` | 给仓库里的每张卡配上图鉴资料，返回 `{ item, card, finish, group, kind }`；`kind` 相同（同一干员、同一阶段、同一款式）就是同款。 | → [`groupOf`](#u-d1c0fd1ddc)<br>← [`render`](#u-bc636194c4) |
| <a id="u-2947521ab6"></a>L27–31 | 回调 | ↳ `instances.map(fn) callback(item)` | 给一张卡配上图鉴资料、款式、星级分类和同款标记。 |  |
| <a id="u-e9f98b5d4c"></a>L35–36 | 函数 | `fits({ card, finish }, { stage, finish: style })` | 是否符合阶段和款式条件；大隐藏算精二，也不算素面。 | ← [`filterShelf`](#u-e887e239c6) [`countGroups`](#u-31ecdcf842) |
| <a id="u-e887e239c6"></a>L38–40 | 函数 | `filterShelf(shelf, options)` | 按星级、阶段和款式筛选。 | → [`fits`](#u-e9f98b5d4c)<br>← [`renderList`](#u-0227c8f12d) [`openTidy`](#u-f1d5df4069) |
| <a id="u-6cd88a0e85"></a>L39 | 回调 | ↳ `shelf.filter(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-31ecdcf842"></a>L43–47 | 函数 | `countGroups(shelf, options)` | 在阶段和款式条件下，每一类星级各有多少张。 | → [`fits`](#u-e9f98b5d4c)<br>← [`renderBar`](#u-958e7deeeb) |
| <a id="u-bc5164bc81"></a>L44 | 回调 | ↳ `GROUPS.map(fn) callback(group)` | （内联小回调） |  |
| <a id="u-f7284f74c9"></a>L50–58 | 函数 | `stackShelf(entries, together = true)` | 把同款归成一摞，磨损最低的在最前；`together` 为假时每张自成一摞。 | → [`byWear`](#u-cc1ccbf4d1)<br>← [`spareOf`](#u-3a3ee701f2) [`renderList`](#u-0227c8f12d) |
| <a id="u-263890b961"></a>L51 | 回调 | ↳ `entries.map(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-24bef61c5e"></a>L57 | 回调 | ↳ `[...stacks.values()].map(fn) callback(stack)` | （内联小回调） |  |
| <a id="u-ca2c1eadc8"></a>L57 | 回调 | 　↳ `stack.sort(fn) callback(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6e5cb2e034"></a>L60 | 函数 | `newest(stack)` | 一摞里最近获得的实例号。 | → [`idOf`](#u-725d661977)<br>← [`sortStacks`](#u-1e25261bcb) |
| <a id="u-6e64c85924"></a>L60 | 回调 | ↳ `stack.map(fn) callback({ item })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6f9c0eb83a"></a>L62 | 函数 | `rankOf([{ card, group }])` | 按星级排序用的分数：大隐藏最高，其次按星级，同星级里精二在前。 | ← [`ORDER.rank`](#u-f1ed760f7d) [`ORDER.many`](#u-c95cb0a386) |
| <a id="u-ce9b254b67"></a>L63–69 | const | `ORDER` 键：`rank` `fresh` `wear` `serial` `many` | 各种排序方式的比较函数。 |  |
| <a id="u-f1ed760f7d"></a>L64 | 函数 | ↳ `ORDER.rank(a, b)` | 按星级从高到低。 | → [`rankOf`](#u-6f9c0eb83a) |
| <a id="u-65ccb49bfb"></a>L65 | 函数 | ↳ `ORDER.fresh()` | 都算一样，由 `sortStacks` 按最近获得排。 |  |
| <a id="u-bea09c3c30"></a>L66 | 函数 | ↳ `ORDER.wear(a, b)` | 按每摞最低的磨损，从低到高。 | → [`wearOf`](#u-f52c3e0b43) |
| <a id="u-3d4c063696"></a>L67 | 函数 | ↳ `ORDER.serial(a, b)` | 按每摞最小的钢印号，从小到大。 | → [`serialOf`](#u-00cfb3b456) |
| <a id="u-02beccdf02"></a>L67 | 回调 | 　↳ `a.map(fn) callback({ item })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1dea6dfbb1"></a>L67 | 回调 | 　↳ `b.map(fn) callback({ item })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c95cb0a386"></a>L68 | 函数 | ↳ `ORDER.many(a, b)` | 按每摞的张数从多到少，一样多时按星级。 | → [`rankOf`](#u-6f9c0eb83a) |
| <a id="u-1e25261bcb"></a>L72 | 函数 | `sortStacks(stacks, sort)` | 给一摞摞卡排先后，分不出时最近获得的在前；不认识的方式按星级排。 | → [`newest`](#u-6e5cb2e034)<br>← [`renderList`](#u-0227c8f12d) |
| <a id="u-c0b9b32476"></a>L72 | 回调 | ↳ `[...stacks].sort(fn) callback(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3a3ee701f2"></a>L78–86 | 函数 | `spareOf(entries, { shown = null, special = false } = {})` | 重复卡里可以回收的：每款留下磨损最低的一张，锁定、置顶和正在展示的也留着；`special` 为假时不动特殊款式和大隐藏。保证每款至少留一张，和 `app/recycle.js` 的规则一致。 | → [`stackShelf`](#u-f7284f74c9) [`idOf`](#u-725d661977)<br>← [`renderList`](#u-0227c8f12d) [`openTidy`](#u-f1d5df4069) [`paint`](#u-fd646d57c1) [`openStack`](#u-234b3a8268) |
| <a id="u-297861d6db"></a>L83 | 回调 | ↳ `stack.slice(1).filter(fn) callback({ item })` | （内联小回调） |  |
| <a id="u-c80c4afeff"></a>L88 | 函数 | `priceOf(entries)` | 一组卡的回收价总和，按每张抽到时定下的 `resale`。 | ← [`paint`](#u-fd646d57c1) [`openStack`](#u-234b3a8268) |
| <a id="u-d3051398fe"></a>L88 | 回调 | ↳ `entries.reduce(fn) callback(sum, { item })` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/warehouse.js` <a id="f-78ef9aa21a"></a>

> 仓库界面：按星级分类、筛选、排序，同款叠成一摞，一键回收重复的、只留磨损最低的。导出 `createWarehouse`，由 `app.js` 的 `boot()` 创建；计算在 `warehouse-list.js`，样式在 `warehouse.css`。

- 类型 js · 212 行 · 10,635 字节 · blob `71f7b6c45c` · 解析：acorn (module) · 索引单元 49
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ef64cce8d3"></a>L2 | `./warehouse-list.js?v=20261229-84` | `DEFAULTS, GROUPS, SORTS, countGroups, filterShelf, priceOf, readShelf, sortStacks, spareOf, stackShelf` | [`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e) |
| <a id="u-5a31651e9c"></a>L3 | `./pass-traits.js?v=20261229-84` | `wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`createWarehouse`](#u-39825a2103)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2ce17adca6"></a>L5 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createWarehouse`](#u-39825a2103) [`openTidy`](#u-f1d5df4069) [`openStack`](#u-234b3a8268) |
| <a id="u-6d31ce7cf4"></a>L6 | const | `MEMORY` | 本机存储里记住排序和叠放的键名。 |  |
| <a id="u-ec2e737423"></a>L8 | const | `PAGE` | 一次先画 90 摞，滑到底再接着画。 |  |
| <a id="u-f91270dc6d"></a>L9 | const | `STAGES` 键：`all` `1` `2` | 阶段下拉的选项。 |  |
| <a id="u-21f05beaa8"></a>L10 | const | `STYLES` 键：`all` `plain` `special` | 款式下拉的选项。 |  |
| <a id="u-d61b7de6dd"></a>L12 | 函数 | `number(value)` | 数字加千位分隔。 | ← [`renderBar`](#u-958e7deeeb) [`renderList`](#u-0227c8f12d) [`render`](#u-bc636194c4) [`submit`](#u-03598f0443) [`paint`](#u-fd646d57c1) [`openStack`](#u-234b3a8268) |
| <a id="u-3ce726e879"></a>L13 | 函数 | `labelOf(group)` | 一类星级在界面上的名字。 | ← [`renderBar`](#u-958e7deeeb) [`paint`](#u-fd646d57c1) |
| <a id="u-4ddd4077b0"></a>L14 | 函数 | `toneOf(group)` | 一类星级的颜色类名。 | ← [`renderBar`](#u-958e7deeeb) [`paint`](#u-fd646d57c1) |
| <a id="u-83b21bac37"></a>L15 | 函数 | `optionsOf(names, chosen)` | 生成下拉框的选项。 | ← [`picker`](#u-f000690d37) |
| <a id="u-b86e17b2c9"></a>L15 | 回调 | ↳ `Object.entries(names).map(fn) callback([value, name])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1c96a49177"></a>L18–25 | 函数 | `recall()` | 取回上次选的排序和叠放；筛选条件不记，读不出时用默认值。 | ← [`createWarehouse`](#u-39825a2103) |
| <a id="u-39825a2103"></a>L31–212 | 函数 | `createWarehouse({ read, esc, passTile, finishOf, recycle, openCard, openModal, closeModal, showToast, onError })` | 导出：创建仓库界面，返回 `{ render }`。读存档、格子模板、弹窗、回收接口和打开检视器都由 `app.js` 的 `warehouseDeps` 传进来；事件只绑一次，另用 `IntersectionObserver` 看 `#warehouseEnd`，快到底时画下一页。 | → [`$`](#u-2ce17adca6) [`recall`](#u-1c96a49177) [`change`](#u-8d484d8dba) [`open`](#u-67118c643a) [`drawMore`](#u-5fec507b27)<br>← [`boot`](#u-c4c0925ac0) |
| <a id="u-0f8270cc58"></a>L39 | 函数 | ↳ `nameOf({ card, item })` | 卡的中文名，图鉴里没有就用 key。 | ← [`openStack`](#u-234b3a8268) |
| <a id="u-cc467ece87"></a>L40 | 函数 | ↳ `narrowed()` | 当前有没有筛选条件。 | ← [`paint`](#u-fd646d57c1) |
| <a id="u-f05e959480"></a>L42–46 | 函数 | ↳ `remember()` | 把排序和叠放存到本机，存不了就算了。 | ← [`change`](#u-8d484d8dba) |
| <a id="u-958e7deeeb"></a>L48–65 | 函数 | ↳ `renderBar()` | 画筛选条：各类星级和张数（没有的不能点）、阶段、款式、排序三个下拉和同款叠放按钮。 | → [`countGroups`](#u-31ecdcf842) [`toneOf`](#u-4ddd4077b0) [`labelOf`](#u-3ce726e879) [`number`](#u-d61b7de6dd) [`picker`](#u-f000690d37)<br>← [`render`](#u-bc636194c4) [`change`](#u-8d484d8dba) |
| <a id="u-f85f9837e4"></a>L50–55 | 回调 | 　↳ `['all', ...GROUPS].map(fn) callback(group)` | 画一类星级的按钮，带张数和是否选中。 |  |
| <a id="u-a9ebde45a7"></a>L51 | 回调 | 　　↳ `Object.values(counts).reduce(fn) callback(sum, value)` | （内联小回调） |  |
| <a id="u-f000690d37"></a>L56 | 函数 | 　↳ `picker(key, names, label)` | 画一个下拉框。 | → [`optionsOf`](#u-83b21bac37)<br>← [`renderBar`](#u-958e7deeeb) |
| <a id="u-7c4e8025d7"></a>L67–70 | 函数 | ↳ `tileOf(stack, index)` | 画一摞卡的格子，只显示最前面那张，角上写张数；前 12 摞马上取图，其余懒加载。 | ← [`drawMore`](#u-5fec507b27) |
| <a id="u-5fec507b27"></a>L73–78 | 函数 | ↳ `drawMore()` | 把下一页接到列表后面。 | → [`tileOf`](#u-7c4e8025d7)<br>← [`createWarehouse`](#u-39825a2103) [`renderList`](#u-0227c8f12d) |
| <a id="u-6ead930d0e"></a>L77 | 回调 | 　↳ `stacks.slice(from, drawn).map(fn) callback(stack, n)` | （内联小回调） |  |
| <a id="u-0227c8f12d"></a>L80–90 | 函数 | ↳ `renderList()` | 按条件筛选、归组、排序后从头画列表；没有卡或没有符合条件的显示提示；更新「整理重复」上的张数，没有可回收的就停用。 | → [`filterShelf`](#u-e887e239c6) [`sortStacks`](#u-1e25261bcb) [`stackShelf`](#u-f7284f74c9) [`drawMore`](#u-5fec507b27) [`spareOf`](#u-3a3ee701f2) [`number`](#u-d61b7de6dd)<br>← [`render`](#u-bc636194c4) [`change`](#u-8d484d8dba) |
| <a id="u-bc636194c4"></a>L92–100 | 函数 | ↳ `render()` | 从存档重新读一遍数据，更新摘要「已点亮 x / 总数 · 持有 n 张」、筛选条和列表。切到仓库或存档变化时由 `renderActiveView` 调用。 | → [`readShelf`](#u-6d446a8b87) [`number`](#u-d61b7de6dd) [`renderBar`](#u-958e7deeeb) [`renderList`](#u-0227c8f12d) |
| <a id="u-8d484d8dba"></a>L102–107 | 函数 | ↳ `change(patch)` | 改筛选、排序或叠放后重画。 | → [`remember`](#u-f05e959480) [`renderBar`](#u-958e7deeeb) [`renderList`](#u-0227c8f12d)<br>← [`createWarehouse`](#u-39825a2103) |
| <a id="u-03598f0443"></a>L110–120 | 函数 | ↳ `async submit(entries, button)` | 提交回收：按钮先停用，成功后关弹窗并提示张数和缘元，出错时放开按钮并交给 `onError`。 | → [`number`](#u-d61b7de6dd)<br>← [`paint`](#u-fd646d57c1) [`openStack`](#u-234b3a8268) |
| <a id="u-03ecc0c04b"></a>L113 | 回调 | 　↳ `entries.map(fn) callback({ item })` | （内联小回调） |  |
| <a id="u-f1d5df4069"></a>L123–149 | 函数 | ↳ `openTidy()` | 「整理重复」弹窗：只处理当前筛选出来的卡，列出每类星级回收几张、值多少，确认后才提交。特殊款式和大隐藏默认不动，可以勾选一起整理；只剩它们有重复时默认勾上。 | → [`filterShelf`](#u-e887e239c6) [`spareOf`](#u-3a3ee701f2) [`$`](#u-2ce17adca6) [`paint`](#u-fd646d57c1) |
| <a id="u-30e80007ad"></a>L125 | 回调 | 　↳ `spareOf(picked, { shown, special: true }).some(fn) callback({ card, finish })` | （内联小回调） |  |
| <a id="u-fd646d57c1"></a>L130–147 | 函数 | 　↳ `paint()` | 按当前勾选重画弹窗内容并绑定按钮。 | → [`spareOf`](#u-3a3ee701f2) [`narrowed`](#u-cc467ece87) [`toneOf`](#u-4ddd4077b0) [`labelOf`](#u-3ce726e879) [`number`](#u-d61b7de6dd) [`priceOf`](#u-c80c4afeff) …+1<br>← [`openTidy`](#u-f1d5df4069) |
| <a id="u-8fc94340a9"></a>L132 | 回调 | 　　↳ `GROUPS.map(fn) callback(group)` | （内联小回调） |  |
| <a id="u-8ef287a81d"></a>L132 | 回调 | 　　　↳ `spare.filter(fn) callback(entry)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-96db8079d5"></a>L132 | 回调 | 　　↳ `GROUPS.map((group) => [group, spare.filter((entry) => entry…([, list])` | （内联小回调） |  |
| <a id="u-f54fde3ecb"></a>L135 | 回调 | 　　↳ `rows.map(fn) callback([group, list])` | （内联小回调） |  |
| <a id="u-08a324e7cf"></a>L142 | 回调 | 　　↳ `root.querySelector('[data-go]').addEventListener('click') c…(event)` | （内联小回调） |  |
| <a id="u-b86a6ee4cd"></a>L143–146 | 回调 | 　　↳ `root.querySelector('[data-special]')?.addEventListener('cha…(event)` | 勾选是否连特殊款式和大隐藏一起整理，然后重画。 |  |
| <a id="u-234b3a8268"></a>L152–180 | 函数 | ↳ `openStack(stack)` | 打开一摞的明细弹窗：每一张的钢印号、磨损、回收价，标出磨损最低和展示中的；可以只留磨损最低的，或点一张看 3D，看完回到明细。 | → [`spareOf`](#u-3a3ee701f2) [`wearGrade`](#u-417da3340b) [`number`](#u-d61b7de6dd) [`nameOf`](#u-0f8270cc58) [`priceOf`](#u-c80c4afeff) [`$`](#u-2ce17adca6) …+1<br>← [`open`](#u-67118c643a) |
| <a id="u-2337c95dfe"></a>L155–164 | 回调 | 　↳ `stack.map(fn) callback({ item }, index)` | 画明细里的一行。 |  |
| <a id="u-90a9165ed2"></a>L173 | 回调 | 　↳ `root.querySelector('[data-go]').addEventListener('click') c…(event)` | （内联小回调） |  |
| <a id="u-81bf4d2dd3"></a>L174–179 | 回调 | 　↳ `root.addEventListener('click') callback(event)` | 点明细里的一行：关掉弹窗打开检视器，关上检视器后再打开明细。 |  |
| <a id="u-2f3b4a11fe"></a>L178 | 回调 | 　　↳ `openCard(copy.dataset.copy) callback()` | （内联小回调） |  |
| <a id="u-67118c643a"></a>L182–187 | 函数 | ↳ `open(tile)` | 点开一个格子：多张时打开明细，只有一张时直接打开检视器。 | → [`openStack`](#u-234b3a8268)<br>← [`createWarehouse`](#u-39825a2103) |
| <a id="u-5c238bb441"></a>L189–193 | 回调 | ↳ `refs.bar.addEventListener('click') callback(event)` | 点星级分类或同款叠放按钮。 |  |
| <a id="u-bd8c4c87ae"></a>L194–197 | 回调 | ↳ `refs.bar.addEventListener('change') callback(event)` | 改阶段、款式或排序的下拉框。 |  |
| <a id="u-6c06f27ebb"></a>L199–202 | 回调 | ↳ `refs.list.addEventListener('click') callback(event)` | 点仓库里的格子，按有几张打开明细或检视器。 |  |
| <a id="u-27326813b5"></a>L203–208 | 回调 | ↳ `refs.list.addEventListener('keydown') callback(event)` | 在格子上按回车或空格等于点击。 |  |
| <a id="u-0dfdaf1963"></a>L209 | 回调 | ↳ `IntersectionObserver(fn) callback([entry])` | （内联小回调） |  |

