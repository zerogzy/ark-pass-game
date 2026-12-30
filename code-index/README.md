# 代码索引 · 缘缘庄通行证（ark-pass-game）

这是整个仓库的索引：每个文件、每个函数 / 样式规则 / 页面区块 / 数据字段 / 数据库对象都有一条带源码位置的条目，重要条目附中文说明。对应提交 `9cb644cec2`（zerogzy/modes-base），加上 130 个文件的未提交改动。

「有没有漏」不靠人看，靠程序比对：见 **[完整性证据](EVIDENCE.md)**（当前：校验 18/21 通过，变异自测 17/17 被检出）。

## 项目总览

非商业同人网页抽卡游戏。浏览器或安卓 APP（网页外壳）↔ nginx（静态前端 + 反向代理）↔ Node.js / Fastify 单进程 ↔ SQLite 单文件库。前端是原生 JS / CSS / HTML，没有构建步骤。

```text
浏览器 / 安卓 APP
  │  /_v024/minigames/pass/              静态文件：index.html · theme.css · style.css · market.css · ui.css · draw.css · reveal.css · app.js · guide-content.js · intro.js/.css · intro-scene.js · intro-shader.js · intro-title.js · warehouse.js/.css · warehouse-list.js · motion.js · copy.js · avatar.js · profile-edit.js · home.js · home-play.js/.css · guide.js · coin.svg · fullscreen.js · play-frame.js · quality.js · tile-window.js · market.js · market-chart.js · draw-stage.js · reveal.js · unbox.js · box-art.js · foley.js · foley-synth.js · update.js/.css · legacy.js · card-viewer.js/.css · share-card.js · pass-inspect.js · pass-model.js · pass-print.js · pass-back.js · pass-still.js · pass-press.js · pass-worker.js · pass-pool.js · sheet.js · pass-glow.js · pass-traits.js · fonts/ · vendor/（three.js） · media/ · farm/（单独的农庄页） · play/（两个玩法共用的外壳） · duel/、expedition/（两个玩法的页面）
  │  /_v024/minigames/pass/api/*   ──►   nginx 反代到 127.0.0.1:3010/api/*
  ▼
app/server.js（Fastify，64 条路由）
  ├─ auth.js       会话 Cookie、游客设备绑定、登录 / 注册 / 游客注销 / 恢复码重置密码
  ├─ draw.js       抽卡、自动回收
  ├─ recycle.js    回收仓库里的重复卡：每款至少留一张，按抽到时定下的单价入账
  ├─ idempotent.js 改存档的请求共用：按 request_id 只执行一次
  ├─ showcase.js   展示位（含免登录的公开展示）
  ├─ profile.js    昵称、头像和对外显示名
  ├─ market.js     模拟股市运行时：行情循环、下单、结算、资金池；计算在 market-engine.js，NPC 与快讯在 market-story.js，每日汇率在 market-macro.js
  ├─ farm.js       农庄接口：读写存档、旧存档换新、好友申请、串门和收件箱；规则在 farm-engine/ 的五个文件，数值表在 data/farm-catalog.json
  ├─ play/         新玩法共用：routes.js 首页摘要，rewards.js 发奖记账
  ├─ duel/         九宫对弈：接口、规则、电脑、牌组、擂台
  ├─ expedition/   残响远征：接口和存取，规则在 engine/（干员机制在 engine/ops/），牌、敌人、收藏品、分队和房间在 content/
  ├─ maintenance.js 启动时和每半小时清一次过期的会话、找回码、七天前的抽卡去重记录和 45 天前的玩法发奖次数，不碰玩家存档
  ├─ welfare.js    每日签到与每周低保：签到加成取自股市返还基金
  ├─ release.js    安卓安装包的版本信息与下载：读 data/app/ 里的 release.json 和 APK
  ├─ catalog.js    data/catalog.json + data/card-assets.json → 1062 张卡的元数据
  ├─ state.js      data/seed-state.json → 新存档模板；补动态字段
  ├─ stubs.js      尚未实现的功能返回结构完整的空响应
  ├─ limits.js / password.js / util.js / errors.js / config.js   限流、scrypt、工具、HttpError、环境变量
  └─ db.js         better-sqlite3；启动时执行 sql/sqlite-schema.sql（29 张表）
```

| 主题 | 要点 | 详见 |
|---|---|---|
| 入口 | 服务端 `app/server.js`（`npm start`、systemd）；运维命令行 `app/admin.js`；本地预览 `app/dev.js`（`npm run dev`，一条命令起服务端和网页，不用 nginx）；主页面 `index.html` → `app.js` 末尾的 `boot()`；公开展示页 `showcase.html` → `showcase.js`（样式 `showcase.css`） | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 存档模型 | 每个玩家一行 `players`，整份存档是一段 JSON，存在 `state_json` 列；改存档的接口在事务里「读 → 改 → 写回」，并用 `idempotency` 表按 `request_id` 去重 | [数据库结构](09-sql.md)、[运行时数据](08-data.md) |
| 身份 | 游客按设备绑定（请求头 `X-RI-Device` → `guest_devices` 表）；正式账号在 `accounts` 表（scrypt 哈希）；会话在 `sessions` 表 + HttpOnly Cookie。新手缘元、当天签到和当周低保在 `device_perks` 表按设备记账，绑定或注销后再开新存档不会重复领。昵称和头像编号在存档的 `profile` 字段，图片在 `avatars` 表，由 `profile.js` 读写，前端用 `avatar.js` 显示、`profile-edit.js` 裁剪上传 | [后端 · auth.js](02-backend.md) |
| 卡池数据 | 56 期 / 407 名干员 / 1062 张通行证，卡的 key 是 `<干员id>:<stage>`；界面和卡面上的星星是官方星级 `stars`；抽取用的分档（`rarity`）由 `core` 与阶段推算，代码里叫 `common`、`rare`、`epic`、`legendary`。6 星干员和阿米娅另有两张大隐藏（阶段 3 是红色版，阶段 4 是白色棱彩版，后者带 `prism` 标记，分档 `ultimate`），不在卡池里，由 `rollHidden` 从精二变来 | [运行时数据](08-data.md) |
| 前端结构 | `index.html` 静态声明全部区域，`app.js` 按 id 取节点后填充，首页卡片交给 `home.js`，抽卡页的待机盒子交给 `draw-stage.js`（先放平面盒面，再换成 `unbox.js` 的 3D 盒子），开盒动画交给 `reveal.js`：按需加载 `unbox.js`（three.js 画的 3D 纸盒），玩家只撕一次盒顶的易撕条，之后自动播放；单抽拆单盒出通行证，十连和百连拆整盒后一张张翻开（`playBox` 的 `dealAll`），全部翻完或点跳过才在卡墙摊开全部结果。盒面由 `box-art.js` 对照实物照用 canvas 现画，不含素材图片文件，开盒里的立体通行证来自 `pass-model.js`，音效由 `foley.js` 合成，样式在 `reveal.css`；没有 WebGL2 或加载失败时改用平面盒面，仍可划开，按顺序一盒盒拆。切换页面的过渡、导航滑块和系统栏颜色在 `motion.js`；主题没选过时跟随系统明暗。导航栏有首页、抽卡、农庄、股市、我的五项（手机在底部，宽屏在顶栏中间），仓库和图鉴是「我的」下的二级页，「农庄」会离开主页面，跳到 `farm/`。配色和字体在 `theme.css`（农庄也用这一份），基础样式在 `style.css`，界面层外观和手机布局在 `ui.css`，抽卡页在 `draw.css`，更新提示在 `update.css`；配色是冷灰中性底加镭射渐变 `--foil`，彩色主要来自卡面和盒子 | [前端页面](04-frontend-html.md)、[前端样式](05-frontend-css.md) |
| 入场画面 | 载入的第一帧直接写在 `index.html` 的 `#entry` 里，脚本还没到就能看见；`intro.js`（样式 `intro.css`）在被导入时补上大标题、角标和账号面板，`app.js` 随后按 id 取用，登录、注册、游客的逻辑仍在 `app.js`。先放载入画面（干员剪影随真实进度从脚灌到头，可点击跳过），播完都停在标题画面等人点：没登录的点一下滑出账号面板，已登录的点一下进主页。`intro.leave` 趁停着的时候先在底下把主页换好，点了以后标题滑走、画面化开，露出来的就是画完的主页。`legacy.js` 在启动时清掉早先版本的 Service Worker 和缓存。画面是 `intro-scene.js` 的一块 WebGL2 画布，着色器在 `intro-shader.js`，五位干员随机出现一位；大标题的矢量轮廓在 `intro-title.js`，由 `design/icon/make-title.py` 生成。没有 WebGL2 时换成静止立绘，减少动态效果时直接到账号面板。首页的轮播、公告和活动文字在 `guide-content.js` | [前端脚本](03-frontend-js.md)、[前端样式](05-frontend-css.md) |
| 仓库 | `warehouse.js`（样式 `warehouse.css`）画界面，`warehouse-list.js` 只做计算、测试直接引用。按官方星级分类，大隐藏单独一类，可再按阶段和款式筛选、五种方式排序；同一位干员、同一阶段、同一款式算同款，默认叠成一摞、磨损最低的在最前。「整理重复」每款留下磨损最低的一张，其余交给 `POST /api/recycle`（`app/recycle.js`）回收，默认不动特殊款式和大隐藏；锁定、置顶和正在展示的不能收，图鉴点亮记录不变。前后端各查一遍，规则要一起改。卡再多也只画屏幕附近的几行：`tile-window.js` 按行高算出露面的那一段，其余用上下留白撑开 | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 模拟股市 | `startMarket()` 每 2 秒调一次 `tickMarket()`：推进价格 → 聚合 K 线 → 杠杆与囤股的成交、强平和结算 → 跨周时结算资金池 → 一个事务内落库，成功后才替换内存状态。玩法有杠杆（`market_positions`）和囤股（`market_holdings`，订单在 `market_spot_orders`）。下单和平仓只登记，按下一跳价格成交。余额仍在 `players.state_json`，用 `json_set` 增减；账目恒等式是 余额 + 零头 + 押金 + 资金池 + 已销毁 + 返还基金 不变。前端 `market.js` 每 2 秒轮询 `POST /api/market_snapshot`，图表和技术指标在 `market-chart.js`，样式在 `market.css`；宽屏三栏，手机分列表和详情两级 | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 通行证检视 | 仓库、图鉴、抽卡结果和公开展示页共用 `card-viewer.js`（样式 `card-viewer.css`），按需加载 `pass-inspect.js` 的检视舞台；进主页后 `warmViewer` 先取回代码、启动备卡线程，并由 `pass-pool.js` 备好一块常驻画布和编译好的着色器，手指按下卡片就开始备那一张，所以点开很快；立体模型在 `pass-model.js`。正反两面的印刷由 `pass-print.js` 分两遍画：画面（`pass-shader.js`，各款式的光效在 `pass-effects.js`）先画进一张贴图，手机跟不上时只降这一张的清晰度；边框线、立体的字和星星（`pass-letters.js`）和磨损（分布由 `pass-wear.js` 预先算成一张图）再盖上去，始终按屏幕的原生分辨率画，所以字不管什么情况都清楚。卡背、挂带和布标画在 `pass-back.js`；列表小图和要放大显示的静止画面由 `pass-still.js` 用同一套画法画出来（两面的贴图由 `pass-art.js` 的 `composeArt` 做，平时由 `pass-press.js` 的 `passArt` 交给后台线程 `pass-worker.js` 跑，交回来的是像素数组，线程用不了才在页面里做；`sheet.js` 让同一份代码在两边都能开画布；卡面图的读取、排字、画星星和拆层在 `card-face.js`、`card-words.js`、`card-badge.js`、`card-layers.js`），与开盒动画共用。品质分级、磨损等级和伤痕生成是 `pass-traits.js` 里的纯函数：磨损值决定磨边、掉漆和划痕的程度，卡号加钢印号决定位置，所以同一张在哪里看都一样。款式由服务器在抽到时决定，记在藏品的 `finish` 里（`draw.js` 的 `rollFinish`，概率在 `catalog.js`）：多数是素面，只有反光和品质色边框；小概率是特殊款式，每档有哪几种由 `catalog.js` 的 `FINISH_KINDS` 定（名字在 `FINISHES`），最低一档的只是简单光效，磨损最高 50%，也不会被自动售卖。早先没记款式的卡由 `finishOf` 按种子算，和原来一样。钢印号由 `draw.js` 的 `takeSerial` 随机发：同一款卡不重复（`pass_stamps` 的主键保证，回收掉的号也不再发），号码越小越难出，小于 100 的只给特殊款式和大隐藏，520、1314 这类有特殊含义的号更难出，0 只能用 `admin.js` 的 `give-pass` 手动发，规则常量在 `catalog.js` 的 `SERIAL_*`；0 是有效的号，前端判断有没有钢印要用 `!= null`。所有的卡都不切画面：`card-layers.js` 的 `passLayers` 把成品卡面上的文字栏擦掉、星星抹掉，画面和人物的腿一直铺到卡底，下面不压暗（立绘透明、露出共用底色的，从中段往下保持上面那套颜色，不发黑）；立绘都是从头到脚的，精一的由 `make-figure.py` 用官方全身立绘按卡面上的位置摆好。字和右上角的星星是最上面的一层，不用卡面上原来印的：字由 `typeset` 按英文名、精英阶段和钢印号用字体重新排，比原来大一圈、画在两倍大的画布上（颜色和条码的粗细取自原卡面，棱彩版一律用白字），星星由 `badgeArt` 按官方星级画；着色器的 `carve` 把它们做成 2.5D：一块块有厚度地浮在卡面上，歪过去时顶面错开、露出侧壁，影子留在卡面上，四周压一圈贴着字的暗边，名字最厚、钢印号次之，这两样的侧壁镶成金色（6 星精二和猩红）、彩虹色（棱彩版）或钢蓝色（其余），小字和条码薄一些。特殊款式和大隐藏另外分层：底、没印字的立绘和不动的边框，稀有以上的着色器按 `media/card-depth/` 的深度图让整幅立绘各处错开（深度图里人物保持高度，旁边的背景从轮廓往外按有上限的坡降下去，侧看不会扯开；明暗和影子也按它算）；素面和光栅卡不错开，是合好的一整张（`wholeFace`）。两种大隐藏的人物从头到脚都是原来的颜色：`make-stars.py` 用整幅立绘认人物，蒙版存在深度图的绿色通道里，着色器按它避开人物。列表里的小图 `media/thumbs/` 由 `tools/make-thumbs.mjs` 用同一套 3D 画法正对着画成，看卡弹窗的垫图、开盒卡墙和展示页也用它；3D 画法自己用的原画是成品卡面 `card.face`，两者不能混用。改了卡面画法要重画小图。画质由 `quality.js` 管：默认按设备自动，玩家可在「我的」里固定成流畅、标准、精致、高清或 AI 超分，只影响画面这一遍的清晰度、背景光和帧数，不动字和边框；AI 超分另取 `media/card-hd/` 里放大两倍的立绘（`card-layers.js` 的 `readFine`，由 `make-hd.py` 做，不进仓库，没有就和高清一样），分层卡直接换掉立绘，合成一张的把多出来的细节加上去。取图的密度由深度图的坡度算出，侧看人物不发虚；循环和分叉里取图一律写明层级，否则部分手机显卡会画出虚线。特效只上在背景上，一直到卡底，不盖人物、字和星星；6 星精二的日冕、流火分别是人物背后的太阳和烧上来的火，红色大隐藏的默认款式猩红是深红的背景上，血从卡顶渗出来、一股股走走停停地往下淌，走过就没了，不留固定的血渍，人物带轮廓光，大隐藏的默认款式也有立体感；取消了的款式由 `pass-traits.js` 的 `REPLACED` 换成现有的；检视时先弹出垫图，着色器和贴图在后台备好后，立体卡先正对着和垫图重合、静止淡入，垫图撤掉才开始摆动，两层不会错开；着色器按棱彩版、5 星以上、其余分三份编译；检视时显卡跟不上会自动降低清晰度，系统要求减少动态效果时只停卡的自动摆动、特效照常流动，画面被浏览器收走会重摆一次；光栅卡倾斜时翻到同一位干员另一阶段的卡面（目录里的 `pair`，同样铺到卡底），字和星星不翻。背景光和亮相闪光在 `pass-glow.js`。分享由 `share-card.js` 把当前这张画成图片，再走系统分享、保存或复制文字。没有 WebGL 时改用可翻面的平面版 | [前端脚本](03-frontend-js.md) |
| 农庄 | 存档是 `players.state_json` 里的 `farm`（只认 `version: 1`），缘元只以 `balance` 为准，与抽卡、股市共用；第一次读到旧版存档时由 `farm.js` 的 `upgradeOldFarm` 换成新的。规则是 `app/farm-engine/` 的五个文件，`farm.js` 用 `node:vm` 载入；每次读取或动作先用 `E.tick` 把进度推到当前时间，不需要后台任务。收入没有每日上限，时间不走就赚不到钱（有测试守着）。好友在 `friends` 表，申请在 `friend_requests` 表，对方同意才能串门；旧的 `follows` 表只在迁移 `007_farm_friends` 时读一次。农庄数据只由 `/api/farm/*` 下发，其他接口用 `publicState` 去掉。前端是单独的页面 `farm/index.html`，由主页的 `play-frame.js` 嵌在常驻的 iframe 里：进主页后趁空闲先载好，点开马上显示，不显示时不同步；直接打开这个网址也能用。`js/app.js` 管请求、换页和返回主站，`js/ui-*.js` 各画一页，图形在 `js/art-*.js` 和 `assets/`；规则引擎和数值表由 `tools/sync-farm.mjs` 从服务端同步，不手改；配色和字体用主站的 `theme.css` | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 安卓 APP | `android/` 是 WebView 外壳，界面仍从服务器加载，所以网页更新后不用重装。网页通过 `window.ArkApp` 调 APP（状态栏颜色、断网重试、读系统明暗、分享图片、存进相册；分享的文件由 `ShareProvider.java` 提供），APP 的返回键调网页的 `window.arkBack()`。用 `android/build.mjs` 打包，网址和签名文件由参数传入，不进仓库。在线更新：`update.js` 查 `GET /api/app_release`，有新版就提示，确认后由 `Updater.java` 下载 `/api/app_download` 并调起系统安装；`update.js` 同时检查页面自身是否过期 | [部署与元文件](10-deploy-meta.md) |
| 农庄的文件 | 规则引擎 `app/farm-engine/`：`engine-state.js` 存档与结算、`engine-farm.js` 田块与加工台、`engine-ranch.js` 畜栏、`engine-pond.js` 鱼塘、`engine-inn.js` 客栈，网页 `farm/js/` 里有同名副本，和数值表 `data.js` 一样由 `tools/sync-farm.mjs` 同步。页面脚本：`app.js` 总控，`ui-shared.js` 共用零件（海报、面板、格子卡、升级面板），`ui-overview.js`、`ui-farm.js`、`ui-ranch.js`（畜栏和鱼塘）、`ui-process.js`、`ui-inn.js`、`ui-friends.js` 各管一页，`ui-modals.js` 仓库和手册，`ui-live.js` 只更新走着的倒计时、进度条和植株的样子；图标在 `art-icons.js`（导航用的直接写在 `index.html` 里，脚本没到就能看见），图片对照在 `art-assets.js`。田里按进度换三张图：嫩芽、植株、挂果。样式 `farm/css/`：`frame.css` 外框、导航和按钮，`parts.css` 各页共用的零件，`pages.css` 各页自己的部分，`sheets.css` 弹层，窄屏的调整写在各自文件里。作物、食材、动物和鱼的图由 `design/farm/draw-art.py` 用 Z-Image-Turbo 画、`cut-art.py` 抠底，在 `assets/art/` 的 `ingredients`、`plots`、`creatures` | [前端脚本](03-frontend-js.md)、[前端样式](05-frontend-css.md) |
| 新玩法的共用部分 | 九宫对弈（`duel/`）和残响远征（`expedition/`）都是单独的网页，共用 `play/` 里的外壳：`shell.js` 是唯一的入口，汇总 `host.js`（和主站对接、返回键、显示与隐藏）、`net.js`（请求、断网重发、余额）、`sheet.js`（弹层和提示条）、`sound.js`（音效，和开盒音效共用 `foley-synth.js`）、`icons.js`（线条图标，两个玩法共用的职业图标和职业名也在这里），`theme.js` 在 `<head>` 里先定好明暗；样式 `shell.css` 是外框，`parts.css` 是海报、面板这些零件。主页的 `play-frame.js` 把农庄和两个玩法嵌进 iframe：农庄进主页后提前载好，两个玩法只预先取文件，点开时先放外框，用过后留着，同时只留一个。首页的两张海报是 `home-play.js`（样式 `home-play.css`），一行状态取自 `POST /api/play_summary`（`app/play/routes.js`，两个玩法各出一个摘要函数，一个出错不影响另一个）；轮播和公告由 `guide.js` 画。两个玩法发缘元只走 `app/play/rewards.js` 的 `payReward`：在改玩法存档的同一个事务里，按玩家和设备各记一次到 `play_rewards`，取次数多的那个，换新存档不能重复领；`maintenance.js` 删掉 45 天没动过的记录，`period` 为 `once` 的一直留着 | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 九宫对弈 | 3×3 棋盘，双方各五张牌轮流落子。接口在 `app/duel/index.js`（`/api/duel/*`），`play.js` 管开局、走一步和认输的存档、去重与发奖，`match.js` 是一局的纯数据流程，`rules.js` 是棋盘规则，`ai.js` 是电脑（看不见的牌换成未知再搜，拿不到真牌），`points.js` 由干员资料推出每张卡的四边点数和费用，`values.js` 放全部数值，`seed.js` 是由字符串推出的固定随机数；`decks.js` 管三套牌组和守阵，`builder.js` 替电脑凑牌，`keepers.js` 是守擂人、今日对局和赛季规约，`arena.js` 是擂台、榜单和赛季奖励，`store.js` 读写 `duel_players`（每人一行）和 `duel_matches`（每人最近一局）。走一步：前端先在本地演自己的落子，同时发 `POST /api/duel/move`，服务器连电脑那步一起算完返回 `events`，播完用 `match` 校准；`turn` 对不上返回 409，同一步重发得到同样的结果。前端 `duel/index.html`，脚本 `duel/js/`：`app.js` 总控，`home.js`、`arena.js`、`deck.js`、`rank.js` 各一页，`versus.js` 开打前的弹层，`match.js` 对局，`table-view.js`、`table-motion.js` 画面和动画，`pointer.js` 操作，`rules.js` 是规则的前端版（和服务端必须一致，`test/duel-ui.test.mjs` 守着），`piece.js` 一张牌，`auto-deck.js` 自动组牌，`lesson.js` 引导，`manual.js` 规则页，`result.js` 结算，`data.js` 数据；样式 `match.css`、`piece.css`、`pages.css`、`deck.css` | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 残响远征 | 一到三位干员组队（首批十二位，每位一套自己的牌和机制），横屏走三层路线，边打边加牌。接口在 `app/expedition/index.js`（`/api/expedition/*`），`store.js` 管存取：一个事务里读出这一局、执行一步、连同返回一起存回 `expedition_runs`，同一步重发直接给上次的返回；局面版本不同的旧局作废，进度和周榜在 `expedition_progress`。`guide.js` 给不变的图鉴、可用干员和组队预览，`codex.js` 记见过的牌、收藏品和敌人。 规则在 `engine/`，不碰数据库和时间。流程：`run.js` 一局，`map.js` 路线，`actions.js` 动作核对，`notes.js` 局内通知口，`score.js` 计分，`rng.js` 随机数，`view.js` 公开局面（不含种子、抽牌顺序和没翻开的内容）。战斗：`battle.js` 流程，`play.js` 出牌，`hand.js` 牌堆，`effects.js` 逐条执行效果，`triggers.js` 触发时机，`values.js` 数值，`statuses.js` 状态，`traits.js` 牌此刻的样子，`gauges.js` 计数，`summons.js` 召唤物，`spawn.js` 敌人登场，`intent.js` 敌人意图，`ask.js` 选牌，`preview.js` 出牌预计，`fork.js` 复制战斗，`rules.js` 特殊作战的限制。文字：`text.js`、`brief.js`、`describe.js`。战斗外：`squad.js` 组队，`bands.js` 分队和任务，`loot.js` 收获，`pool.js` 取牌取敌人，`shop.js` 行商，`rest.js` 休整，`chips.js`、`install.js` 芯片，`outside.js` 收藏品在战斗外的作用，`rooms.js`、`room-kit.js`、`visits.js`、`fates.js`、`items.js`、`run-effects.js` 问号房间。 干员的机制在 `engine/ops/`，由 `mechs.js` 登记，加人不用改引擎：`index.js`、`load.js`，`bluep.js`、`chen.js`、`crow.js`、`exusiai.js`、`heyak.js`、`hoshiguma.js`、`mlyss.js`、`necras.js`、`sbell.js`、`surtr.js`、`texas.js`、`w.js`，公共的 `common.js`、`hold.js`、`chips.js`、`relics.js`。 内容在 `content/`：每位干员的牌在 `content/ops/`（文件名同上，写牌的工具在 `kit.js`），`cards.js` 汇总，`neutral.js` 中立牌，`links.js`、`links-b.js` 联动牌，`cards-room.js` 房间里的牌，`pairs.js` 编队的一句话，`roster.js` 名单，`talks.js` 休整谈话，`fuse.js` 焊接，`chips.js` 芯片，`bands.js` 分队，`relics.js` 汇总 `relics-front.js`、`relics-middle.js`、`relics-room.js`、`relics-boss.js`，`enemies.js` 汇总 `enemies-normal.js`、`enemies-strong.js`、`enemies-room.js`，`events.js` 汇总 `events-games.js`、`events-puzzles.js`、`events-craft.js`、`events-fights.js`、`events-paths.js`、`events-visits.js`、`events-fates.js`、`events-story.js`、`events-story2.js`，`depths.js` 深度，`keywords.js` 名称，`balance.js` 数值。 前端 `expedition/index.html`，脚本 `expedition/js/`：`app.js` 总控，`store.js` 局面和请求，`lobby.js`、`squad.js`、`roster.js`、`ops.js` 大厅和编队，`band.js` 选分队，`field.js` 横屏场地，`map.js` 路线图，`hud.js` 常驻条；战斗 `battle.js`、`board.js`、`foe.js`、`stage-plan.js`、`cast.js`、`gauges.js`、`hand.js`、`card.js`、`card-focus.js`、`words.js`、`pick.js`、`player.js`、`fx.js`、`field-art.js`、`explain.js`、`tip.js`、`coach.js`；房间 `event.js`、`event-fx.js`、`moments.js`、`scenes.js`、`scene-art.js`、`things.js`、`tiles.js`、`minis.js`、`boards.js`、`boards-games.js`、`boards-fates.js`、`boards-more.js`、`boards-tale.js`、`tales.js`、`tales-b.js`、`tales-kit.js`；其余 `rooms.js` 行商和休整、`chest.js` 宝箱、`offer.js` 拿牌、`result.js` 结算、`library.js` 图录和榜单、`views.js`、`rules.js`、`art.js`、`icons.js`。小人在 `js/units/`：`index.js`、`model.js`、`inflate.js`、`pose.js`、`actor.js`、`cut.js`、`paint.js`、`plain.js`、`ghost.js`，读 `media/units/` 里烘焙好的骨骼动画。 样式 `frame.css`、`run.css`、`lobby.css`、`squad.css`、`band.css`、`map.css`、`battle.css`、`battle-fx.css`、`card.css`、`event.css`、`set.css`、`rooms.css`、`games.css`、`games-two.css`、`fates.css`、`more.css`、`tales.css`、`tales-two.css`、`loot.css`、`library.css` | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 测试 | `npm test` 运行 `test/` 下的股市测试（引擎性质 + 临时库流程）、农庄引擎、接口与旧存档迁移测试、仓库筛选与回收测试、清理与停服测试、认玩家地址与限流的测试、九宫对弈（规则、点数、接口、擂台、前端规则一致）、残响远征（引擎、内容、接口、公平性）和共用发奖的测试、本地预览测试、安装包发布测试和代码行数规范测试（检查器 `tools/code-style.mjs`） | [部署与元文件](10-deploy-meta.md) |
| 素材 | `media/` 下 19 个目录共 6,912 张（卡面 1062、立绘 1062、缩略图 1062、小卡图 407、展示图 36，以及稀有以上卡面的深度图 `card-depth/`、「AI 超分」画质用的放大立绘 `card-hd/`、两个玩法用的半身像 `bust/` 和海报人物 `play/`）；另有设计用图 121 张 | [图片素材](11-assets.md) |
| 设计流水线（离线） | `build-cards.mjs` → `resolve-art.mjs` → `resolve-print.mjs` → `render-cards*.mjs`（Playwright 截图）→ `manifest.csv/json`；产出的文件名与 `media/card-faces/` 一一同名，但现在的卡面是另外成套换入的。其余素材由 `make-cards.py` 一条命令做：默认缺什么补什么，`--add` 登记新干员，`--all` 在整套换卡面后全部重做，模型自动下载到 `.tools/card-models/`。它依次调用 `make-cutout.py`（从精一卡面抠出 `media/card-art/` 的立绘；推算出的共用底图存在 `e1-ground.png`）、`make-figure.py`（下载官方全身立绘，按特征点对到卡面上的位置，换掉抠出来的精一立绘；原图放在 `.tools/card-source/`，不进仓库）、`make-depth.py`（用立绘生成 `media/card-depth/`）、`make-people.py`（重抠自动认不准的人物）和 `make-stars.py`（把品质标画成官方星级的星星，给 6 星干员和阿米娅做红色和白色棱彩两种大隐藏），最后用 `tools/make-thumbs.mjs` 画小图（借 `tools/browser.mjs` 无头打开本机的 Edge 或 Chrome）。图标只有 `design/icon/make-icon.mjs` 一份定义，网页和安卓的各种格式都由它生成；上面的人像 `texas.webp` 由 `make-face.py` 从立绘裁出、放大、抠图。「AI 超分」的立绘由 `make-hd.py` 用 Real-ESRGAN 单独做，`make-cards.py` 不管它。重做过已有的图要把 `app/catalog.js` 的 `ART_VERSION` 加 1 | [设计脚本](06-design-code.md)、[设计数据](07-design-data.md) |
| 新玩法的素材和模拟 | `design/bust/make-bust.py` 从放大立绘裁出全部半身像（用 `align.py` 对位），`design/play/make-posters.py` 裁海报人物（首页的在 `media/play/home/`，按露出范围和屏幕倍率各一张，页面用 `play-art.js` 挑），`design/play/make-font.py` 裁远征的标题字体。调数值用 `tools/duel-sim.mjs`、`tools/expedition-sim.mjs`（电脑玩家在 `expedition-bot.mjs`），`tools/expedition-loops.mjs` 找一回合打不完的牌组 | [设计脚本](06-design-code.md)、[部署与元文件](10-deploy-meta.md) |
| 部署 | `deploy/bootstrap.sh` 安装 systemd 单元与 nginx 配置，环境变量放 `/etc/ark-game.env`。带 `?v=` 版本戳的脚本、样式长期缓存，网页和不带戳的不缓存 | [部署与元文件](10-deploy-meta.md) |

一次典型的访问：`boot()` → `POST /api/session` 探测会话 →（未登录则停在入场画面，登录或以游客进入）→ `POST /api/state` 取存档、`GET /api/catalog` 取卡池 → `POST /api/draw` 抽卡 → 点开卡片进入 3D 检视器。完整的「前端调用 ↔ 后端路由」对照见 [交叉引用 · HTTP 路由](13-xref.md#http-路由)。

## 怎么查

| 想找什么 | 去哪里 |
|---|---|
| 某个文件是干什么的 | [文件清单](01-files.md) |
| 某个后端函数 / 路由处理逻辑 | [后端](02-backend.md)；路由总表在 [交叉引用 · HTTP 路由](13-xref.md#http-路由) |
| 某个前端函数、事件处理 | [前端脚本](03-frontend-js.md)；[事件绑定](13-xref.md#事件绑定) |
| 页面上某个元素 / id | [前端页面](04-frontend-html.md)；[HTML id 索引](13-xref.md#html-id-索引) |
| 某个 class 在哪定义、哪里用 | [CSS 类索引](14-css-classes.md)；样式分段说明在 [前端样式](05-frontend-css.md) |
| 数据库表、列、哪段代码读写 | [数据库结构](09-sql.md)；[交叉引用 · 数据库](13-xref.md#数据库) |
| 数据文件的字段含义 | [运行时数据](08-data.md)、[设计数据](07-design-data.md) |
| 环境变量、部署配置 | [部署与元文件](10-deploy-meta.md)；[环境变量](13-xref.md#环境变量) |
| 图片素材的命名、尺寸、谁在用 | [图片素材](11-assets.md)、[逐条清单](12-assets-list.md) |
| 卡面生成 / 渲染脚本 | [设计脚本](06-design-code.md) |
| 机器可读的完整索引 | `data/index.json`（机械层）、`data/semantic.json`（说明文字） |

## 规模

| 项 | 数量 |
|---|---|
| 文件 | 7,691（图片 7,033 + 非图片 658） |
| 文本行 | 192,950 |
| 索引单元 | 21,720，其中附文字说明 5,810 |
| HTTP 路由 | 64 |
| 数据库表（SQLite） | 29 |
| 事件绑定 / DOM 选择器调用 | 246 / 616 |
| CSS 规则 | 4459 |

## 文档目录

| 文档 | 内容 | 行数 |
|---|---|---|
| [01-files.md](01-files.md) | 文件清单：全部文件一览 | 723 |
| [02-backend.md](02-backend.md) | 后端 app/：逐文件、逐函数 | 7,033 |
| [03-frontend-js.md](03-frontend-js.md) | 前端脚本：app.js、card-viewer.js、showcase.js | 7,084 |
| [04-frontend-html.md](04-frontend-html.md) | 前端页面：index.html、showcase.html、图标、PWA 清单 | 684 |
| [05-frontend-css.md](05-frontend-css.md) | 前端样式：分段说明 + 全部规则 | 6,832 |
| [06-design-code.md](06-design-code.md) | 设计脚本与原型页 | 3,509 |
| [07-design-data.md](07-design-data.md) | 设计数据与文档 | 1,688 |
| [08-data.md](08-data.md) | 运行时数据：卡池、资源映射、种子存档 | 1,082 |
| [09-sql.md](09-sql.md) | 数据库结构 | 419 |
| [10-deploy-meta.md](10-deploy-meta.md) | 部署与仓库元文件 | 5,499 |
| [11-assets.md](11-assets.md) | 图片素材：按目录 | 386 |
| [12-assets-list.md](12-assets-list.md) | 图片素材：逐条清单 | 7,240 |
| [13-xref.md](13-xref.md) | 交叉引用：路由、环境变量、SQL、事件、DOM、依赖… | 5,990 |
| [14-css-classes.md](14-css-classes.md) | CSS 类索引、变量、动画、断点 | 1,838 |
| [EVIDENCE.md](EVIDENCE.md) | 完整性证据：校验结果、变异自测、复现方法 | — |

## 索引粒度

一条「单元」= 源码里一段有名字、有行范围的内容。下表是各类单元的数量；标 ✎ 的类型每条都有文字说明，其余只有机械条目（位置、名称、所属上级）。

| 类型 | 数量 | 含义 |
|---|---|---|
| 函数 | 5076 | ✎ 具名函数（声明、赋值给变量 / 属性的函数） |
| 规则 | 4459 | CSS 规则 |
| 回调 | 3656 | 匿名回调；3 行及以上的 ✎ 有说明 |
| 字段 | 2364 | JSON 字段路径；浅层的 ✎ 有说明 |
| import | 1784 | import 语句 |
| const | 1395 | ✎ 模块级 const |
| 语句 | 789 | ✎ 模块级语句（路由注册、启动调用等） |
| 段 | 380 | ✎ CSS 段（按注释划分） |
| 列 | 246 | ✎ 数据库列 / CSV 列 |
| 区块 | 235 | HTML 区块（带 id 或语义标签）；跨多行的 ✎ 有说明 |
| head | 224 | <head> 内的元素 |
| @规则 | 209 | CSS @规则（@media、@keyframes…） |
| 赋值 | 146 | ✎ Python 模块级赋值 |
| 文件 | 138 | 整文件条目 |
| 结构 | 112 | html/head/body 标签行 |
| let | 112 | ✎ 模块级 let |
| 注释 | 83 | 独立注释块 |
| 方法 | 64 | ✎ 类方法 |
| 章节 | 59 | Markdown 章节 |
| script | 42 | <script> |
| 表 | 38 | ✎ 数据库表 |
| 约束 | 36 | 表级约束 |
| 忽略规则 | 19 | .gitignore 规则 |
| 索引 | 16 | ✎ 数据库索引 |
| 环境变量 | 11 | ✎ 环境变量 |
| 步骤 | 11 | ✎ shell 脚本步骤 |
| 类 | 9 | ✎ 类 |
| export | 4 |  |
| style | 2 | ✎ 内联 <style> |
| 类字段 | 1 | 类字段 |

## 整理发现

首次建索引时（提交 `1b934ce`）由程序比对出来的事实，都没有改动项目文件，是否处理由你决定。处理掉一条，就从 `data/findings.md` 里删掉对应的行。

| 发现 | 依据 |
|---|---|
| `data/seed-state.json` 内嵌了 43 个其他玩家的编号（`RI-…`）和昵称：`farm.shareholders[].top[]` 33 个、`polish.leaderboard[]` 15 个，其中 5 个两处都有。`newGuestState()` 会把整份模板深拷贝进每个新游客存档，再经 `POST /api/state` 原样下发 | [运行时数据](08-data.md)、`app/state.js` 的 `newGuestState()` |
| 种子存档 57 个顶层字段里，有 36 个的字段名在后端和前端代码里一次都没出现（`farm`、`hideout`、`polish` 等遗留内容） | [运行时数据 · seed-state.json](08-data.md) 的「字段名在代码中出现」一列 |
| `media/cards/` 与 `media/thumbs/` 有 249 组字节级相同的图片；`design/card3d-all/viewer.css` 与 `design/card3d/viewer.css`、`design/card3d-all/card-assets.json` 与 `data/card-assets.json` 也完全相同 | [图片素材 · 内容完全相同的图片](11-assets.md)、[交叉引用](13-xref.md) |
| `design/card3d-all/render-local.html` 引用的 `./cards-render-local.js` 不在仓库里 | [交叉引用 · 引用了但仓库里不存在的文件](13-xref.md) |
| 设计数据里写死了域名 `ark.rainfall.asia`（7 个数据文件，每个 784 或 1568 处），而 README 要求不要写死服务器地址 | [交叉引用 · 出现的外部域名](13-xref.md) |
| 代码读取、但 `.env.example` 没列出的环境变量：`ARK_DATA_DIR`、`ARK_COOKIE_NAME`、`ARK_TRUST_PROXY`、`ARK_BODY_LIMIT`、`ARK_LOGIN_RATE_LIMIT`、`ARK_LOGIN_RATE_WINDOW_SEC`、`ARK_RECOVERY_TTL_HOURS`（后端）；`ARK_PASS_API_BASE`、`ARK_PASS_PUBLIC_BASE`、`START_ISSUE`、`WORKERS`、`RENDER_HTML`（设计脚本） | [交叉引用 · 环境变量](13-xref.md#环境变量) |
| 后端有 6 条 `POST` 路由当前前端没有调用：`/api/quotes`、`/api/broadcasts`、`/api/system_stock`、`/api/app_portfolio_pulse`、`/api/serial_lookup`、`/api/lungmen` | [交叉引用 · HTTP 路由](13-xref.md#http-路由) |
| `schema_migrations` 表有建表语句，但代码里没有任何 SQL 用到它 | [交叉引用 · 数据库](13-xref.md#数据库) |
| 12 个文件在仓库里本身是 CRLF 或混合换行（含 `app.js`、`index.html`、`card-viewer.js`、`data/catalog.json`），其余文本文件是 LF；本机 `core.autocrlf=true`，编辑这些文件时容易产生整文件的换行符差异 | `git ls-files --eol`；各文件小节的「仓库内换行」 |
| 语义复核另外标出了一批「有定义、无调用」的代码，例如 `getSession`、`sleep`、`allIssueNumbers`、`getCards`、`emptyOverview`、`closeCardViewer`（仓库内无人导入）、`maybeReloadAfterError`，以及 `style.css` 里已没有对应 DOM 的遗留样式（`.hero*`、`.tray-grid`、`.top-nav` 等） | 对应条目的说明文字 |

## 维护

改了项目里的任何文件之后，在仓库根目录运行：

```bash
npm install --prefix code-index/tools   # 仅首次
node code-index/tools/update.mjs
```

它会重新提取、渲染、校验，并把还缺说明或说明可能过期的条目写进 `todo.json`。逐条对照源码填好 `desc`、把 `done` 改成 `true`，再运行同一条命令，直到显示「索引已是最新」。加 `--check` 只检查索引与当前代码是否一致。

- 本目录的 Markdown 都是生成的，直接改会被覆盖。能手改的只有 `todo.json`、`data/overview.md`（项目总览）和 `data/findings.md`（整理发现）。
- 条目按「文件 + 类型 + 名字 + 内容」认说明：行号移动不影响说明；内容变了、或说明里提到的名字被删掉了，会列为待核对。
- 发现某条说明写错了：在 `todo.json` 里写 `{ "items": [{ "id": "…", "desc": "改正后的说明", "done": true }] }` 再运行上面的命令。`id` 到 `data/index.json` 里查，文件小结的 `id` 就是文件路径。
- 说明里引用的别处代码如果只是改了行为、名字还在，程序发现不了。改动影响面较大时，用 [交叉引用](13-xref.md) 看一眼调用方的说明。
- 本目录不参与项目的运行与部署。

