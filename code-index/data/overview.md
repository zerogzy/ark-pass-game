## 项目总览

非商业同人网页抽卡游戏。浏览器或安卓 APP（网页外壳）↔ nginx（静态前端 + 反向代理）↔ Node.js / Fastify 单进程 ↔ SQLite 单文件库。前端是原生 JS / CSS / HTML，没有构建步骤。

```text
浏览器 / 安卓 APP
  │  /_v024/minigames/pass/              静态文件：index.html · style.css · market.css · ui.css · draw.css · reveal.css · app.js · motion.js · copy.js · avatar.js · profile-edit.js · home.js · market.js · market-chart.js · draw-stage.js · reveal.js · unbox.js · box-art.js · foley.js · update.js · card-viewer.js/.css · share-card.js · pass-inspect.js · pass-model.js · pass-glow.js · pass-traits.js · fonts/ · vendor/（three.js） · media/ · farm/（单独的农庄页）
  │  /_v024/minigames/pass/api/*   ──►   nginx 反代到 127.0.0.1:3010/api/*
  ▼
app/server.js（Fastify，{{routes}} 条路由）
  ├─ auth.js       会话 Cookie、游客设备绑定、登录 / 注册 / 游客注销 / 恢复码重置密码
  ├─ draw.js       抽卡、自动回收、按 request_id 幂等
  ├─ showcase.js   展示位（含免登录的公开展示）
  ├─ profile.js    昵称、头像和对外显示名
  ├─ market.js     模拟股市运行时：行情循环、下单、结算、资金池；计算在 market-engine.js，NPC 与快讯在 market-story.js，每日汇率在 market-macro.js
  ├─ farm.js       农庄接口：读写存档、旧存档换新、好友申请、串门和收件箱；规则在 farm-engine/ 的五个文件，数值表在 data/farm-catalog.json
  ├─ maintenance.js 启动时和每半小时清一次过期的会话、找回码和七天前的抽卡去重记录，不碰玩家存档
  ├─ welfare.js    每日签到与每周低保：签到加成取自股市返还基金
  ├─ release.js    安卓安装包的版本信息与下载：读 data/app/ 里的 release.json 和 APK
  ├─ catalog.js    data/catalog.json + data/card-assets.json → {{cards}} 张卡的元数据
  ├─ state.js      data/seed-state.json → 新存档模板；补动态字段
  ├─ stubs.js      尚未实现的功能返回结构完整的空响应
  ├─ limits.js / password.js / util.js / errors.js / config.js   限流、scrypt、工具、HttpError、环境变量
  └─ db.js         better-sqlite3；启动时执行 sql/sqlite-schema.sql（{{tables}} 张表）
```

| 主题 | 要点 | 详见 |
|---|---|---|
| 入口 | 服务端 `app/server.js`（`npm start`、systemd）；运维命令行 `app/admin.js`；本地预览 `app/dev.js`（`npm run dev`，一条命令起服务端和网页，不用 nginx）；主页面 `index.html` → `app.js` 末尾的 `boot()`；公开展示页 `showcase.html` → `showcase.js`（样式 `showcase.css`） | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 存档模型 | 每个玩家一行 `players`，整份存档是一段 JSON，存在 `state_json` 列；改存档的接口在事务里「读 → 改 → 写回」，并用 `idempotency` 表按 `request_id` 去重 | [数据库结构](09-sql.md)、[运行时数据](08-data.md) |
| 身份 | 游客按设备绑定（请求头 `X-RI-Device` → `guest_devices` 表）；正式账号在 `accounts` 表（scrypt 哈希）；会话在 `sessions` 表 + HttpOnly Cookie。新手缘元、当天签到和当周低保在 `device_perks` 表按设备记账，绑定或注销后再开新存档不会重复领。昵称和头像编号在存档的 `profile` 字段，图片在 `avatars` 表，由 `profile.js` 读写，前端用 `avatar.js` 显示、`profile-edit.js` 裁剪上传 | [后端 · auth.js](02-backend.md) |
| 卡池数据 | {{issues}} 期 / {{operators}} 名干员 / {{cards}} 张通行证，卡的 key 是 `<干员id>:<stage>`；界面和卡面上的星星是官方星级 `stars`；抽取用的分档（`rarity`）由 `core` 与阶段推算，代码里叫 `common`、`rare`、`epic`、`legendary`。6 星干员和阿米娅另有两张大隐藏（阶段 3 是红色版，阶段 4 是白色棱彩版，后者带 `prism` 标记，分档 `ultimate`），不在卡池里，由 `rollHidden` 从精二变来 | [运行时数据](08-data.md) |
| 前端结构 | `index.html` 静态声明全部区域，`app.js` 按 id 取节点后填充，首页卡片交给 `home.js`，抽卡页的待机盒子交给 `draw-stage.js`（先放平面盒面，再换成 `unbox.js` 的 3D 盒子），开盒动画交给 `reveal.js`：按需加载 `unbox.js`（three.js 画的 3D 纸盒），玩家只撕一次盒顶的易撕条，之后自动播放；单抽拆单盒出通行证，十连和百连拆整盒后一张张翻开（`playBox` 的 `dealAll`），全部翻完或点跳过才在卡墙摊开全部结果。盒面由 `box-art.js` 对照实物照用 canvas 现画，不含素材图片文件，开盒里的立体通行证来自 `pass-model.js`，音效由 `foley.js` 合成，样式在 `reveal.css`；没有 WebGL2 或加载失败时改用平面盒面，仍可划开，按顺序一盒盒拆。切换页面的过渡、导航滑块和系统栏颜色在 `motion.js`；主题没选过时跟随系统明暗。导航栏有首页、抽卡、农庄、股市、我的五项（手机在底部，宽屏在顶栏中间），仓库和图鉴是「我的」下的二级页，「农庄」会离开主页面，跳到 `farm/`。基础样式在 `style.css`，界面层外观和手机布局在 `ui.css`，抽卡页在 `draw.css`；配色是冷灰中性底加镭射渐变 `--foil`，彩色主要来自卡面和盒子 | [前端页面](04-frontend-html.md)、[前端样式](05-frontend-css.md) |
| 模拟股市 | `startMarket()` 每 2 秒调一次 `tickMarket()`：推进价格 → 聚合 K 线 → 杠杆与囤股的成交、强平和结算 → 跨周时结算资金池 → 一个事务内落库，成功后才替换内存状态。玩法有杠杆（`market_positions`）和囤股（`market_holdings`，订单在 `market_spot_orders`）。下单和平仓只登记，按下一跳价格成交。余额仍在 `players.state_json`，用 `json_set` 增减；账目恒等式是 余额 + 零头 + 押金 + 资金池 + 已销毁 + 返还基金 不变。前端 `market.js` 每 2 秒轮询 `POST /api/market_snapshot`，图表和技术指标在 `market-chart.js`，样式在 `market.css`；宽屏三栏，手机分列表和详情两级 | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 通行证检视 | 仓库、图鉴、抽卡结果和公开展示页共用 `card-viewer.js`（样式 `card-viewer.css`），按需加载 `pass-inspect.js` 的检视舞台；立体模型与着色器分别在 `pass-model.js` 和 `pass-shader.js`（各款式的光效在 `pass-effects.js`，立体字在 `pass-letters.js`，磨损的分布由 `pass-wear.js` 预先算成一张图；卡面图的读取、排字和拆层在 `card-face.js`、`card-words.js`、`card-layers.js`），与开盒动画共用。品质分级、磨损等级和伤痕生成是 `pass-traits.js` 里的纯函数：磨损值决定磨边、掉漆和划痕的程度，卡号加钢印号决定位置，所以同一张在哪里看都一样。款式由服务器在抽到时决定，记在藏品的 `finish` 里（`draw.js` 的 `rollFinish`，概率在 `catalog.js`）：多数是素面，只有反光和品质色边框；小概率是特殊款式，每档有哪几种由 `catalog.js` 的 `FINISH_KINDS` 定（名字在 `FINISHES`），最低一档的只是简单光效，磨损最高 50%，也不会被自动售卖。早先没记款式的卡由 `finishOf` 按种子算，和原来一样。钢印号由 `draw.js` 的 `takeSerial` 随机发：同一款卡不重复（`pass_stamps` 的主键保证，回收掉的号也不再发），号码越小越难出，小于 100 的只给特殊款式和大隐藏，520、1314 这类有特殊含义的号更难出，0 只能用 `admin.js` 的 `give-pass` 手动发，规则常量在 `catalog.js` 的 `SERIAL_*`；0 是有效的号，前端判断有没有钢印要用 `!= null`。特殊款式由 `card-layers.js` 的 `passLayers` 拆成底、没印字的立绘、文字栏上的字和不动的前景（边框、品质标），稀有以上的着色器按 `media/card-depth/` 的深度图让整幅立绘各处错开（深度图里人物保持高度，旁边的背景从轮廓往外按有上限的坡降下去，侧看不会扯开；明暗和影子也按它算；深色的卡不切画面，没有单独一块文字栏，下面也不压暗：立绘画到卡底的，画面和人物的腿一直铺下去，整张卡面从上到下是同一幅立体的画；文字栏上的字是最上面的一层，不用卡面上原来印的，由 `typeset` 按英文名、精英阶段和钢印号用字体重新排一遍，比原来大一圈、画在两倍大的画布上（颜色和条码的粗细取自原卡面），着色器把它做成 2.5D：一块块有厚度的字浮在卡面上，歪过去时顶面错开、露出侧壁，影子留在卡面上，四周压一圈贴着字的暗边，名字最厚、钢印号次之，这两样白字的侧壁镶成金色（6 星精二和猩红）或钢蓝色（其余），小字和条码薄一些；红色大隐藏的人物从头到脚都是原来的颜色，背景一直红到卡底：`make-stars.py` 用整幅立绘认人物，蒙版存在深度图的绿色通道里，着色器按它避开人物；不分层的卡面由 `passWhole` 同样把字换成重新排的、画面铺到卡底（列表里的小图、垫图和分享图仍是带文字栏的成品卡面，字是原来印的大小）；精一的立绘只到小腿，文字栏留着，棱彩版下面是白纸、画面到那里渐渐淡掉，字同样是立体的；光栅卡用原来的卡面，字不拆；不分层的卡面 `passFront` 还给文字栏垫一层从画面漫下来的倒影和星级颜色的底光；取图的密度由深度图的坡度算出，侧看人物不发虚；循环和分叉里取图一律写明层级，否则部分手机显卡会画出虚线），特效只上在背景上，不盖人物；6 星精二的日冕、流火分别是人物背后的太阳和烧上来的火，红色大隐藏的默认款式猩红是深红的背景上一道道往下淌的红光，人物带轮廓光，大隐藏的默认款式也有立体感；取消了的款式由 `pass-traits.js` 的 `REPLACED` 换成现有的；检视时先弹出垫图，着色器和贴图在后台备好再淡入；着色器按棱彩版、5 星以上、其余分三份编译；检视时显卡跟不上会自动降低清晰度，系统要求减少动态效果时只停卡的自动摆动、特效照常流动，画面被浏览器收走会重摆一次；光栅卡倾斜时翻到同一位干员另一阶段的卡面（目录里的 `pair`）。背景光和亮相闪光在 `pass-glow.js`。分享由 `share-card.js` 把当前这张画成图片，再走系统分享、保存或复制文字。没有 WebGL 时改用可翻面的平面版 | [前端脚本](03-frontend-js.md) |
| 农庄 | 存档是 `players.state_json` 里的 `farm`（只认 `version: 1`），缘元只以 `balance` 为准，与抽卡、股市共用；第一次读到旧版存档时由 `farm.js` 的 `upgradeOldFarm` 换成新的。规则是 `app/farm-engine/` 的五个文件，`farm.js` 用 `node:vm` 载入；每次读取或动作先用 `E.tick` 把进度推到当前时间，不需要后台任务。收入没有每日上限，时间不走就赚不到钱（有测试守着）。好友在 `friends` 表，申请在 `friend_requests` 表，对方同意才能串门；旧的 `follows` 表只在迁移 `007_farm_friends` 时读一次。农庄数据只由 `/api/farm/*` 下发，其他接口用 `publicState` 去掉。前端是单独的页面 `farm/index.html`：`js/app.js` 管请求、换页和返回主站，`js/ui-*.js` 各画一页，图形在 `js/art-*.js` 和 `assets/`；规则引擎、数值表和浅色主题 `css/light.css` 由 `tools/sync-farm.mjs` 从服务端同步或生成，不手改 | [后端](02-backend.md)、[前端脚本](03-frontend-js.md) |
| 安卓 APP | `android/` 是 WebView 外壳，界面仍从服务器加载，所以网页更新后不用重装。网页通过 `window.ArkApp` 调 APP（状态栏颜色、断网重试、读系统明暗、分享图片、存进相册；分享的文件由 `ShareProvider.java` 提供），APP 的返回键调网页的 `window.arkBack()`。用 `android/build.mjs` 打包，网址和签名文件由参数传入，不进仓库。在线更新：`update.js` 查 `GET /api/app_release`，有新版就提示，确认后由 `Updater.java` 下载 `/api/app_download` 并调起系统安装；`update.js` 同时检查页面自身是否过期 | [部署与元文件](10-deploy-meta.md) |
| 农庄的文件 | 规则引擎 `app/farm-engine/`：`engine-state.js` 存档与结算、`engine-farm.js` 田块与加工台、`engine-ranch.js` 畜栏、`engine-pond.js` 鱼塘、`engine-inn.js` 客栈，网页 `farm/js/` 里有同名副本，和数值表 `data.js`、浅色样式 `light.css` 一样由 `tools/sync-farm.mjs` 生成。页面脚本：`app.js` 总控，`ui-shared.js` 共用函数，`ui-overview.js`、`ui-farm.js`、`ui-ranch.js`（畜栏和鱼塘）、`ui-process.js`、`ui-inn.js`、`ui-friends.js` 各管一页，`ui-modals.js` 仓库和手册，图形在 `art-icons.js`、`art-creatures.js`、`art-assets.js`、`art-hero.js`、`art-inn.js`。样式 `farm/css/`：`base.css` 公用，`overview.css`、`farm.css`、`ranch.css`、`process.css`、`inn.css`、`friends.css`、`overlays.css` 对应各页和弹层，`responsive.css`、`farm-compact.css` 管窄屏，`ui-refresh.css` 是较后加载的覆盖 | [前端脚本](03-frontend-js.md)、[前端样式](05-frontend-css.md) |
| 测试 | `npm test` 运行 `test/` 下的股市测试（引擎性质 + 临时库流程）、农庄引擎、接口与旧存档迁移测试、清理与停服测试、本地预览测试、安装包发布测试和代码行数规范测试（检查器 `tools/code-style.mjs`） | [部署与元文件](10-deploy-meta.md) |
| 素材 | `media/` 下 {{mediaDirs}} 个目录共 {{mediaImages}} 张（卡面 {{faces}}、立绘 {{arts}}、缩略图 {{thumbs}}、小卡图 {{smallCards}}、展示图 {{showcases}}，以及稀有以上卡面的深度图 `card-depth/`）；另有设计用图 {{otherImages}} 张 | [图片素材](11-assets.md) |
| 设计流水线（离线） | `build-cards.mjs` → `resolve-art.mjs` → `resolve-print.mjs` → `render-cards*.mjs`（Playwright 截图）→ `manifest.csv/json`；产出的文件名与 `media/card-faces/` 一一同名，但现在的卡面是另外成套换入的。其余素材由 `make-cards.py` 一条命令做：默认缺什么补什么，`--add` 登记新干员，`--all` 在整套换卡面后全部重做，模型自动下载到 `.tools/card-models/`。它依次调用 `make-cutout.py`（从精一卡面抠出 `media/card-art/` 的立绘，并做精一、精二的 `media/thumbs/`；推算出的共用底图存在 `e1-ground.png`）、`make-depth.py`（用立绘生成 `media/card-depth/`）、`make-people.py`（重抠自动认不准的人物）和 `make-stars.py`（把品质标画成官方星级的星星，给 6 星干员和阿米娅做红色和白色棱彩两种大隐藏）。重做过已有的图要把 `app/catalog.js` 的 `ART_VERSION` 加 1 | [设计脚本](06-design-code.md)、[设计数据](07-design-data.md) |
| 部署 | `deploy/bootstrap.sh` 安装 systemd 单元与 nginx 配置，环境变量放 `/etc/ark-game.env` | [部署与元文件](10-deploy-meta.md) |

一次典型的访问：`boot()` → `POST /api/session` 探测会话 →（未登录则走登录或游客入口）→ `POST /api/state` 取存档、`GET /api/catalog` 取卡池 → `POST /api/draw` 抽卡 → 点开卡片进入 3D 检视器。完整的「前端调用 ↔ 后端路由」对照见 [交叉引用 · HTTP 路由](13-xref.md#http-路由)。
