# 部署与仓库元文件

nginx / systemd / 一键部署脚本，以及仓库根目录的说明、依赖声明与忽略规则。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`.env.example`](#f-d4dae00d11) | 18 | 11 | 环境变量样例文件，对应服务器上的 `/etc/ark-game.env`（root 属主、权限 600，由 systemd 的 `EnvironmentFile` 加载）；共 1… |
| [`.gitignore`](#f-a5cc2925ca) | 19 | 19 | Git 忽略规则，核心目的是不让线上数据和密钥进仓库：忽略 `node_modules/`、`*.log`、系统垃圾文件（`.DS_Store`、`Thumbs.db`）、`.e… |
| [`CLAUDE.md`](#f-2d5d10cfc5) | 34 | 3 | 给 Claude Code 的项目规则，每次会话自动加载。规定两件事：找代码、加功能之前先读 `code-index/` 索引再按位置核实源码，不凭印象；改了 `code-ind… |
| [`NOTICE.md`](#f-392074a183) | 7 | 1 | 权利声明文件，共五条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；农… |
| [`README.md`](#f-8ec9a00bfd) | 350 | 22 | 项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 784 款通行证、卡面和界面用官方星级、四类卡在两个卡池的固定概率、大隐藏（6 星干员和阿… |
| [`android/AndroidManifest.xml`](#f-b6e80bbb65) | 30 | 1 | 安卓 APP 的清单：包名、权限、主题、网络安全规则、唯一的界面 `MainActivity` 和分享图片用的 `ShareProvider`。 |
| [`android/assets/offline.html`](#f-80750b0a06) | 21 | 22 | APP 内置的断网页，明暗跟随系统：主页面加载失败或服务器返回 5xx 时显示，「重新连接」按钮调用 `ArkApp.retry()` 重新打开首页。 |
| [`android/build.mjs`](#f-d790f97635) | 81 | 47 | 安卓 APP 打包脚本，不依赖 Gradle：传入游戏网址和签名文件，依次编译资源、Java 和 dex，对齐并签名，输出 `android/build/ark-pass-<版本… |
| [`android/res/drawable/icon_back.xml`](#f-18ee9117c0) | 7 | 1 | 安卓自适应桌面图标的底层：浅底、琥珀色斜面和深色斜线，前景是 `icon_front.webp`。由 `design/icon/make-icon.mjs` 生成。 |
| [`android/res/mipmap-anydpi-v26/icon.xml`](#f-26bffa6725) | 6 | 1 | 自适应桌面图标，由浅底和琥珀色斜面、德克萨斯面部特写的前景和单色剪影组成。 |
| [`android/res/values-night/app.xml`](#f-342f13911d) | 6 | 1 | 系统为深色时替换的底色、状态栏图标深浅和基础主题。 |
| [`android/res/values-v31/app.xml`](#f-6787c25368) | 12 | 1 | 安卓 12 及以上使用的主题：系统启动页只留纯色底，不放图标。 |
| [`android/res/values/app.xml`](#f-4df54152c2) | 17 | 1 | APP 的文字、浅色配色和默认主题。 |
| [`android/src/app/arkpass/MainActivity.java`](#f-ce7a1418fa) | 268 | 1 | 安卓外壳的唯一界面：用 WebView 打开打包时写入的游戏网址，处理系统栏留空与明暗、返回键、外部链接、断网页、登录 Cookie 保存、网页选图、图片分享与存相册，并把在线更… |
| [`android/src/app/arkpass/ShareProvider.java`](#f-ab6fbcb9a8) | 98 | 1 | 把网页传来的分享图交给系统分享面板，或存进相册。 |
| [`android/src/app/arkpass/Updater.java`](#f-bf98112844) | 152 | 1 | APP 的在线更新：引导授权、下载安装包、调起系统安装并回报结果。 |
| [`deploy/ark-game.nginx.conf`](#f-7899303cbe) | 108 | 15 | 生产环境的 nginx 站点配置，由 `deploy/bootstrap.sh` 安装为 `/etc/nginx/conf.d/ark-game.conf`。只有一个 `serv… |
| [`deploy/ark-game.service`](#f-d0262d13f3) | 20 | 3 | API 进程的 systemd 单元文件，由 `deploy/bootstrap.sh` 安装为 `/etc/systemd/system/ark-game.service` 并… |
| [`deploy/bootstrap.sh`](#f-f6fa93b13c) | 59 | 11 | 一键部署脚本（可重复执行），在目标 Linux 服务器上以 root 运行 `sudo bash deploy/bootstrap.sh`，前提是完整仓库已放在 `/opt/ar… |
| [`package-lock.json`](#f-fa288d1472) | 1,080 | 120 | npm 自动生成的依赖锁文件（`lockfileVersion` 3，1080 行），把 `package.json` 的两个直接依赖连同全部传递依赖锁定到确定版本和完整性哈希，… |
| [`package.json`](#f-7030d0b2f7) | 19 | 16 | 服务端的 npm 清单：包名 `ark-game-server`、版本 `0.1.0`、`private`、ES Module（`type` 为 `module`）、要求 Nod… |
| [`test/account.test.mjs`](#f-1c8d3be68c) | 277 | 101 | 账号测试：用临时数据库核对绑定和重开存档不会多出缘元、签到低保不能靠换存档重复领，以及昵称头像的校验、卡池的分档与概率、大隐藏怎么来、款式概率、磨损分布、特殊款式不自动售卖，以及… |
| [`test/code-style.test.mjs`](#f-3020246dc4) | 72 | 23 | 代码行数规范的测试：检查整个仓库，并验证检查器能拦住超行数、删空行、并行、超长行和放宽旧账。 |
| [`test/dev.test.mjs`](#f-74e3acff70) | 124 | 39 | 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面（含两个新玩法页引用的文件）、图片、图标、接口转发、登录状态和越界路径；`npm test… |
| [`test/duel-arena.test.mjs`](#f-979e29991e) | 273 | 70 | 九宫对弈擂台的测试：挑对手、陪练、积分、守阵胜负、次数、赛季更替和奖励期限、榜单、资料缓存。 |
| [`test/duel-lab.mjs`](#f-a28a634870) | 66 | 24 | 对弈接口测试共用的临时数据库、建玩家和摆残局的工具。 |
| [`test/duel-play.test.mjs`](#f-5e1b83127f) | 271 | 59 | 九宫对弈接口的测试：开局、走棋、事件、重发、暗手不泄漏、守擂和今日对局的奖励、残局过期。 |
| [`test/duel-points.test.mjs`](#f-7d5a80c6da) | 164 | 75 | 九宫对弈点数表、守擂人、今日对局、陪练、难度分档和组牌校验的测试。 |
| [`test/duel-rules.test.mjs`](#f-a14eb4aa97) | 194 | 55 | 九宫对弈规则和电脑的测试：每条规约、组合、连锁先后、张数一样时的胜负。 |
| [`test/duel-ui.test.mjs`](#f-38cb8475f2) | 68 | 24 | 九宫对弈前端的测试：前端推演和服务端一致，自动组牌合规。 |
| [`test/expedition-api.test.mjs`](#f-01c3c02bc1) | 252 | 66 | 远征接口的测试：开局核对、续局、重发、奖励次数、深度解锁、图录、周榜和路由，用临时数据库。 |
| [`test/expedition-brief.test.mjs`](#f-2f29d8e442) | 73 | 55 | 逐张核对小牌面的要点和整句说明，以后加牌漏写会失败。 |
| [`test/expedition-content.test.mjs`](#f-158212eb1e) | 367 | 158 | 远征内容的测试：每张牌、每件收藏品和加成真打一遍，与说明逐项比对，并检查内容数量。 |
| [`test/expedition-engine.test.mjs`](#f-1a3672fe05) | 380 | 118 | 远征规则的测试：结算顺序、状态、意图、阶段、路线、整局流程、计分和信息不泄漏。 |
| [`test/expedition-fair.test.mjs`](#f-9186dd5698) | 144 | 44 | 远征的公平性测试：意图数字等于实际伤害，同一回合不能无限打下去。 |
| [`test/expedition-front.test.mjs`](#f-8a652ccc37) | 78 | 30 | 不开浏览器测远征网页：开局接回进行中的一局、小牌面画全要点。 |
| [`test/expedition-kit.mjs`](#f-9b5e6780b0) | 97 | 18 | 远征测试共用：摆指定的战斗局面，把说明和事件整理成可比对的样子。 |
| [`test/farm-engine.test.mjs`](#f-03ffc72a11) | 403 | 71 | 农庄规则引擎的测试：不经过接口，直接用 `app/farm.js` 载入的引擎检查各项规则，并确认网页端的文件已同步。`npm test` 运行。 |
| [`test/farm.test.mjs`](#f-2992658507) | 300 | 76 | 农庄接口的测试：存取、好友、串门、旧存档升级、防刷钱和怪参数，用临时数据库。`npm test` 运行。 |
| [`test/fixtures/farm-v1-saves.json`](#f-0b96e445b8) | 9 | 222 | 旧版农庄的存档样本，由升级前的引擎生成，供 `test/farm.test.mjs` 检查升级；不含真实玩家数据。 |
| [`test/market-engine.test.mjs`](#f-ee7c61ab26) | 156 | 35 | 行情引擎的性质测试，不用数据库：单跳上限、涨跌对称、不穿仓、强平价一致、盯盘等级单调、汇率系数有界、散户一边倒时仍无正期望、囤股估值和财报夜日程。 |
| [`test/market.test.mjs`](#f-0e40c5d9ad) | 320 | 59 | 股市流程测试：在系统临时目录建库，跑初始化与当日走势、下单、撤单、容量限制、随机交易守恒、囤股买卖、自动卖出、匿名、注销、拆股、每周结算、签到与低保，结束后删除临时目录。 |
| [`test/play.test.mjs`](#f-8b8f642c89) | 145 | 53 | 两个新玩法公共部分的测试：首页摘要、发奖次数上限、旧记录清理和期限、改昵称后两个榜单同步、首页人物图的文件和大小，以及 nginx 对新页面的缓存规则。 |
| [`test/proxy.test.mjs`](#f-a79de7d136) | 124 | 49 | 认玩家地址的测试：启动真的服务端，前面放一层像 nginx 那样追加地址的代理，伪造 `X-Forwarded-For` 也绕不过登录和游客的限流；`npm test` 运行。 |
| [`test/recycle.test.mjs`](#f-b949e3efa4) | 95 | 40 | 仓库测试：筛选、归组、哪些重复卡能回收，以及回收接口记账；`npm test` 运行。 |
| [`test/release.test.mjs`](#f-bf40e70210) | 59 | 30 | `app/release.js` 的测试：未发布、缺文件、正常发布、下载、越界路径和损坏的发布信息。 |
| [`test/seeded.mjs`](#f-c3eaed9d23) | 10 | 2 | 测试共用的可复现随机源，不用于线上行情。 |
| [`test/upgrade.test.mjs`](#f-6c48c7e7e7) | 84 | 33 | 旧数据库升级、定时清理和停服的测试，用临时数据库和真正的服务端进程。`npm test` 运行。 |
| [`tools/browser.mjs`](#f-82ba74ceb9) | 79 | 19 | 开发工具共用：无头启动本机的 Edge 或 Chrome 打开网页并在里面执行脚本。导出 `TYPES`、`openPage`、`untilReady`，由 `shader-be… |
| [`tools/code-style-baseline.json`](#f-e52031e5cc) | 80 | 7 | 代码行数规范建立之前就超标的文件记录，每个文件只许变好、不许变差；由 `tools/code-style.mjs --tighten` 收紧。 |
| [`tools/code-style.mjs`](#f-3cfa920ff2) | 225 | 46 | 代码行数规范的检查器：单文件不超过 400 行，并拦截靠删空行、并行、超长行凑行数的做法；旧文件按 `tools/code-style-baseline.json` 只减不增。由… |
| [`tools/duel-sim.mjs`](#f-8daede52f2) | 136 | 54 | 九宫对弈的平衡模拟脚本：水平互打、先手胜率、费用分配、守擂人难度、今日对局和陪练各档的胜率，可按项并行跑。 |
| [`tools/expedition-bot.mjs`](#f-3e24959710) | 145 | 47 | 模拟和测试用的电脑玩家，正式服务端不引用。 |
| [`tools/expedition-loops.mjs`](#f-859036633c) | 140 | 61 | 找同一回合能无限打下去的牌组：薄牌组配上全部能抽牌、回费的收藏品，两种牌以内全查，更多种的随机抽查。 |
| [`tools/expedition-sim.mjs`](#f-a5cb5674d9) | 169 | 89 | 平衡模拟脚本：低中高三种队伍各跑几百局，统计通关率、每样东西的贡献，也能逐张比较专属牌、逐件比较收藏品。 |
| [`tools/make-thumbs.html`](#f-a48917567a) | 23 | 20 | 画小图的页面，由 `make-thumbs.mjs` 打开，直接用网页里的 `pass-still.js`，字体声明取自 `theme.css`。 |
| [`tools/make-thumbs.mjs`](#f-b48060cc43) | 78 | 30 | 重画仓库、图鉴和抽卡结果里的小图，和点开的 3D 卡同一套画法。改了卡面画法或加了新卡后运行，再把 `ART_VERSION` 加 1；`--only-new` 只补缺的，`--… |
| [`tools/shader-bench.html`](#f-d116798ec8) | 116 | 29 | 着色器新旧对比的测速页，由 `tools/shader-bench.mjs` 打开，只用于开发。 |
| [`tools/shader-bench.mjs`](#f-98f9a24828) | 88 | 26 | 着色器新旧对比工具：用 `browser.mjs` 无头启动本机的 Edge 或 Chrome，对样本卡在同一时刻、同一角度量每帧耗时并逐像素比较。只用于开发。 |
| [`tools/sync-farm.mjs`](#f-d3c24d9802) | 40 | 20 | 把农庄的规则引擎和数值表从服务端同步到网页端；加 `--check` 只检查，有没同步的就以 1 退出。 |

## 逐文件索引

### `.env.example` <a id="f-d4dae00d11"></a>

> 环境变量样例文件，对应服务器上的 `/etc/ark-game.env`（root 属主、权限 600，由 systemd 的 `EnvironmentFile` 加载）；共 11 个变量，股市和汇率以外的 8 个与 `deploy/bootstrap.sh` 首次生成的那份相同，另外 3 个控制模拟股市与每日汇率。这 11 个变量都由 `app/config.js` 读取，其中 10 个的样例值就是代码默认值，`ARK_DB_PATH` 的代码默认值则是 `<仓库根>/data/ark-game.sqlite`（设了 `ARK_DATA_DIR` 时在该目录下），只有仓库放在 `/opt/ark-game` 时才与样例相同，所以全都不设也能启动；代码本身不会自动加载 `.env` 文件（没有 dotenv），本地开发要在命令行内联或自行 `set -a; . 文件`。`app/config.js` 还支持没有列在这里的 `ARK_FX_BASE_URL`、`ARK_DATA_DIR`、`ARK_COOKIE_NAME`、`ARK_BODY_LIMIT`、`ARK_LOGIN_RATE_LIMIT`、`ARK_LOGIN_RATE_WINDOW_SEC`、`ARK_GUEST_RATE_LIMIT`、`ARK_RELEASE_DIR`、`ARK_RECOVERY_TTL_HOURS`。

- 类型 env · 18 行 · 910 字节 · blob `d6f8a3c8f6` · 解析：KEY=VALUE · 索引单元 11

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-eac1636cd3"></a>L3 | 环境变量 | `ARK_HOST` = `127.0.0.1` | API 进程的监听地址，`app/config.js` 读成 `config.host`（未设置时默认同样是 `127.0.0.1`），`app/server.js` 的 `app.listen({ host, port })` 使用。只绑定回环地址，外部访问全部经 nginx 反向代理进来；`deploy/bootstrap.sh` 生成的 `/etc/ark-game.env` 写入的也是这个值。 |
| <a id="u-25fd702ce9"></a>L4 | 环境变量 | `ARK_PORT` = `3010` | API 进程的监听端口，`app/config.js` 用 `intEnv` 以 `parseInt` 解析成 `config.port`，不是数字时回退到 `3010`。`deploy/ark-game.nginx.conf` 里两处 `proxy_pass http://127.0.0.1:3010` 把端口写死了，改这个变量必须同步改 nginx 配置。 |
| <a id="u-a742963e44"></a>L5 | 环境变量 | `ARK_DB_PATH` = `/opt/ark-game/data/ark-game.sqlite` | SQLite 数据库文件的路径，读成 `config.sqlitePath`；未设置时默认是仓库根下的 `data/ark-game.sqlite`。`app/db.js` 启动时会创建其父目录、用 better-sqlite3 打开并开启 WAL（同目录会出现 `-wal`、`-shm` 伴生文件），再执行 `sql/sqlite-schema.sql` 建表；`app/admin.js` 也按它定位数据库，README 的开发示例用的是 `./data/dev.sqlite`。 |
| <a id="u-f7c3fff753"></a>L6 | 环境变量 | `ARK_SESSION_DAYS` = `30` | 登录会话的有效天数，`app/config.js` 读成 `config.sessionDays`，并换算出 `config.sessionTtlSec`（天数 × 86400）。`app/auth.js` 用 `sessionTtlSec` 作为会话 Cookie 的 `Max-Age`，以及正式账号和游客会话写入 `sessions.expires_at` 的过期时间；不是整数时回退到 30。 |
| <a id="u-cc73575f63"></a>L7 | 环境变量 | `ARK_DAILY_RESET_HOUR` = `4` | 每日卡池轮换倒计时的整点小时（按北京时间，取值 0–23，默认 4 即 04:00），读成 `config.dailyResetHour`。只被 `app/state.js` 的 `applyDynamicState` 用来通过 `nextDailyResetShanghai` 计算下发给前端的 `state.reset_at`，该函数会把值夹到 0–23、无效时回退 4；同一处的 `state.day` 仍按北京时间 0 点切日，不随这个变量变化。 |
| <a id="u-0ba4ada51e"></a>L8 | 环境变量 | `ARK_LOG_LEVEL` = `info` | 日志级别，读成 `config.logLevel`（默认 `info`），在 `app/server.js` 里传给 Fastify 的 `logger: { level }`（底层是 pino）。服务端同时设置了 `disableRequestLogging: true`，所以不会逐请求打日志；systemd 部署下日志进 journald。 |
| <a id="u-139ddff1b9"></a>L12 | 环境变量 | `ARK_TRUST_PROXY` = `1` | 服务前面有几层自己的代理，默认 1（只有 nginx）；前面还有 CDN 就加上去，不经过代理填 `false`。填大了玩家能伪造地址，填小了会把很多玩家当成同一个人限流。 |
| <a id="u-1447cbb03f"></a>L14 | 环境变量 | `ARK_MARKET_ENABLED` = `true` | 模拟股市开关，读成 `config.marketEnabled`；设为 `false` 时不启动行情循环，股市接口返回 503。 |
| <a id="u-5a9d57e80d"></a>L15 | 环境变量 | `ARK_MARKET_POOL` = `50000` | 资金池初始缘元，读成 `config.marketPool`，默认 50000、最低 1000；只在首次建 `market_pool` 行时生效，也是股市净发出缘元的上限。 |
| <a id="u-8d2639973d"></a>L17 | 环境变量 | `ARK_FX_ENABLED` = `true` | 是否每天取公开汇率调节波动，读成 `config.fxEnabled`；设为 `false` 时沿用已有系数，默认为 1。 |
| <a id="u-dd55b43260"></a>L18 | 环境变量 | `NODE_ENV` = `production` | Node 运行环境标识，`app/config.js` 读成 `config.nodeEnv`（未设置时默认也是 `production`）。目前 `app/` 下没有任何代码引用 `config.nodeEnv`，这个变量只对自行读取 `NODE_ENV` 的 npm 与第三方库有意义。 |

### `.gitignore` <a id="f-a5cc2925ca"></a>

> Git 忽略规则，核心目的是不让线上数据和密钥进仓库：忽略 `node_modules/`、`*.log`、系统垃圾文件（`.DS_Store`、`Thumbs.db`）、`.env`、`*.pw`、所有 SQLite 数据库及其 WAL 伴生文件（`*.sqlite`、`*.sqlite-*`、`data/*.sqlite*`、`data/*.sqlite-*`）、`backups/`、`reference/`、`.tools/`（做卡用的模型和临时文件）、`__pycache__/`。还忽略安卓打包产物和签名文件（`android/build/`、发布目录 `data/app/`、`*.keystore`、`*.apk`）。另外忽略合并后的预览包 `design/card3d-all/ark-pass-card-v6.1-previews.zip`，仓库里只提交它的两个分卷 `.part-00` 和 `.part-01`。

- 类型 gitignore · 19 行 · 234 字节 · blob `b6ebb6b8d9` · 解析：逐行 · 索引单元 19

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c11a24a702"></a>L1 | 忽略规则 | `node_modules/` |  |
| <a id="u-030dcf9798"></a>L2 | 忽略规则 | `*.log` |  |
| <a id="u-d1f3179279"></a>L3 | 忽略规则 | `.DS_Store` |  |
| <a id="u-dd98ba4608"></a>L4 | 忽略规则 | `Thumbs.db` |  |
| <a id="u-a218d85b26"></a>L5 | 忽略规则 | `.env` |  |
| <a id="u-c75e1c03c4"></a>L6 | 忽略规则 | `*.pw` |  |
| <a id="u-ac3cc02776"></a>L7 | 忽略规则 | `*.sqlite` |  |
| <a id="u-964258c086"></a>L8 | 忽略规则 | `*.sqlite-*` |  |
| <a id="u-f38ba1b646"></a>L9 | 忽略规则 | `data/*.sqlite*` |  |
| <a id="u-25b6104971"></a>L10 | 忽略规则 | `data/*.sqlite-*` |  |
| <a id="u-0b00c3e2a3"></a>L11 | 忽略规则 | `backups/` |  |
| <a id="u-f1eb47564e"></a>L12 | 忽略规则 | `reference/` |  |
| <a id="u-c1c30ba18e"></a>L13 | 忽略规则 | `.tools/` |  |
| <a id="u-64a3fe3d29"></a>L14 | 忽略规则 | `design/card3d-all/ark-pass-card-v6.1-previews.zip` |  |
| <a id="u-f0e70d2d84"></a>L15 | 忽略规则 | `android/build/` |  |
| <a id="u-aeca209995"></a>L16 | 忽略规则 | `data/app/` |  |
| <a id="u-62912289b2"></a>L17 | 忽略规则 | `*.keystore` |  |
| <a id="u-0b01a64336"></a>L18 | 忽略规则 | `*.apk` |  |
| <a id="u-714b248e8e"></a>L19 | 忽略规则 | `__pycache__/` |  |

### `CLAUDE.md` <a id="f-2d5d10cfc5"></a>

> 给 Claude Code 的项目规则，每次会话自动加载。规定两件事：找代码、加功能之前先读 `code-index/` 索引再按位置核实源码，不凭印象；改了 `code-index/` 以外的任何文件，都要在同一次任务里运行 `code-index/tools/update.mjs` 更新索引，直到显示「索引已是最新」。

- 类型 markdown · 34 行 · 2,522 字节 · blob `5aeb40c12e` · 解析：Markdown 标题 · 索引单元 3

- <a id="u-f11452506d"></a>L1–34 `# 项目规则`
  - <a id="u-9370a52da9"></a>L5–19 `## 1. 找代码：先读索引，不凭印象`
  - <a id="u-f79c4cf56c"></a>L20–34 `## 2. 改代码：同一次任务里更新索引`

### `NOTICE.md` <a id="f-392074a183"></a>

> 权利声明文件，共五条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；农庄的作物、食材、动物和鱼用 Z-Image-Turbo 画成，画法在 `design/farm/`；代码不附带商业使用授权，二次分发或部署需遵守原素材与平台条款；仓库不包含真实账号、线上数据库、会话、服务器 IP、域名、备份或任何密钥。纯文档，不被任何代码读取。

- 类型 markdown · 7 行 · 732 字节 · blob `c809de3c13` · 解析：Markdown 标题 · 索引单元 1

- <a id="u-bd5eb025db"></a>L1–7 `# NOTICE / 权利声明`

### `README.md` <a id="f-8ec9a00bfd"></a>

> 项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 784 款通行证、卡面和界面用官方星级、四类卡在两个卡池的固定概率、大隐藏（6 星干员和阿米娅的精二，红色和白色棱彩各一张）怎么来、仓库、图鉴、3D 卡面检视、默认款式（素面，红色大隐藏叫猩红、棱彩大隐藏叫殿堂）与小概率特殊款式（6 星精二三种，其余三类各四种，大隐藏另有自己的，含按深度图分前后的立体卡与光栅卡，磨损最高 50%）、随机且同款不重复的钢印号、默认款式单抽与连抽的磨损差别、分享图片、逐张翻开的连抽、公开展示、模拟股市（囤股与杠杆）、每日签到与每周低保、农庄、手机五个入口与安卓 APP、设备绑定游客（新手缘元每台设备只发一次）、自定义昵称和头像、正式账号等）、技术栈和仓库目录结构。给出在 Linux 上克隆到 `/opt/ark-game` 后执行 `deploy/bootstrap.sh` 的搭建步骤与首次运行行为（含有 CDN 时怎么设 `ARK_TRUST_PROXY`）、用 `npm run dev` 在本地运行的方法、需要的 Node 版本、`node app/admin.js` 的七个管理子命令（含清空违规昵称头像的 `clear-profile` 和手动发卡的 `give-pass`）。「模拟股市」一节说明两种玩法、财报夜和相关环境变量，并提醒改数值前先看 `app/market-engine.js` 开头的说明，「农庄」一节说明收入没有每日上限、施肥、加工与客栈、每天 04:00 换庄务天气、加好友要对方同意、旧存档自动升级，以及改数值、引擎或样式后要运行 `tools/sync-farm.mjs`，「九宫对弈」「残响远征」两节说明怎么玩、残局和赛季奖励留 30 天、代码在哪、怎么用 Node 20 跑模拟和重裁标题字体，「签到与低保」一节说明发放数额与来源、领取记录同时记在设备上，「安卓 APP」一节说明打包命令、发布方法、两个下载接口、在线更新的规则、签名文件备份、换网址要重新打包和版本号修改。还说明 `design/` 下脚本的用途（含画农庄图的 `design/farm/`、裁半身像的 `design/bust/`、裁海报和字体的 `design/play/`）、用 `make-cards.py` 一条命令做卡（补缺、重做某一张、整套换卡面）和加新干员的步骤、预览包两个分卷的大小与合并校验方法（含 SHA-256）、设计脚本用的 `ARK_PASS_API_BASE` 与 `ARK_PASS_PUBLIC_BASE` 环境变量，以及数据隐私和权利声明；「AI 超分用的立绘」一节说明放大的立绘在 `media/card-hd/`、随仓库一起下载，换立绘或加卡后用 `make-hd.py` 补做；做卡一节说明小图由 `tools/make-thumbs.mjs` 画（要 Node 22 和 Edge 或 Chrome）；仓库目录结构里也列出改着色器时对比耗时和画面的 `tools/shader-bench.mjs`。

- 类型 markdown · 350 行 · 24,179 字节 · blob `fc92bc28b4` · 解析：Markdown 标题 · 索引单元 22
- 引用：[`android/build.mjs`](#f-d790f97635)、[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/duel/ai.js`](02-backend.md#f-f4f068864b)、[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2)、[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/release.js`](02-backend.md#f-39429b437c)、[`app/state.js`](02-backend.md#f-607e749407)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)、[`deploy/ark-game.nginx.conf`](#f-7899303cbe)、[`deploy/ark-game.service`](#f-d0262d13f3)、[`deploy/bootstrap.sh`](#f-f6fa93b13c)、[`design/bust/make-bust.py`](06-design-code.md#f-a962737481)、[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37)、[`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c)、[`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634)、[`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`design/play/make-font.py`](06-design-code.md#f-48e7ccd540)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)、[`test/account.test.mjs`](#f-1c8d3be68c)、[`tools/code-style-baseline.json`](#f-e52031e5cc)、[`tools/code-style.mjs`](#f-3cfa920ff2)、[`tools/duel-sim.mjs`](#f-8daede52f2)、[`tools/expedition-loops.mjs`](#f-859036633c)、[`tools/expedition-sim.mjs`](#f-a5cb5674d9)、[`tools/make-thumbs.mjs`](#f-b48060cc43)、[`tools/shader-bench.mjs`](#f-98f9a24828)、[`tools/sync-farm.mjs`](#f-d3c24d9802)

- <a id="u-175d58d8fa"></a>L1–350 `# 缘缘庄通行证 · Ark Pass Game`
  - <a id="u-046c57aca3"></a>L7–38 `## 功能`
  - <a id="u-627112a69d"></a>L39–46 `## 技术栈`
  - <a id="u-52b395e640"></a>L47–81 `## 仓库结构`
  - <a id="u-a350b9b78d"></a>L82–123 `## 快速搭建`
    - <a id="u-dfca7e5819"></a>L109–123 `### 首次运行行为`
  - <a id="u-1529ef876c"></a>L124–139 `## 本地运行（开发）`
  - <a id="u-15d85e1e23"></a>L140–159 `## 模拟股市`
  - <a id="u-c405046a69"></a>L160–175 `## 农庄`
  - <a id="u-c9e9481086"></a>L176–190 `## 九宫对弈`
  - <a id="u-6a05cbea40"></a>L191–208 `## 残响远征`
  - <a id="u-1d1ff01d86"></a>L209–215 `## 签到与低保`
  - <a id="u-4d0b49c7a6"></a>L216–249 `## 安卓 APP`
    - <a id="u-a919cce164"></a>L228–242 `### 发布与在线更新`
    - <a id="u-afd2c31958"></a>L243–249 `### 注意`
  - <a id="u-a1848d70ac"></a>L250–264 `## 管理命令`
  - <a id="u-21ce9e2ba6"></a>L265–340 `## 设计/卡面脚本`
    - <a id="u-07b0f9f312"></a>L295–315 `### 做卡`
    - <a id="u-89fce5178b"></a>L316–325 `### AI 超分用的立绘`
    - <a id="u-14b72d6c53"></a>L326–340 `### 加新干员`
  - <a id="u-8b2091382a"></a>L341–347 `## 数据与隐私`
  - <a id="u-8341fd3dee"></a>L348–350 `## 权利声明`

### `android/AndroidManifest.xml` <a id="f-b6e80bbb65"></a>

> 安卓 APP 的清单：包名、权限、主题、网络安全规则、唯一的界面 `MainActivity` 和分享图片用的 `ShareProvider`。

- 类型 other · 30 行 · 1,336 字节 · blob `ae0e19314f` · 解析：整文件 · 索引单元 1
- 被引用：[`android/build.mjs`](#f-d790f97635)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-691b880014"></a>L1–30 | 文件 | `(整个文件)` | 安卓 APP 的清单：包名 `app.arkpass`，申请联网、振动和安装应用（`REQUEST_INSTALL_PACKAGES`，在线更新用）三个权限；关闭系统备份，网络安全规则指向打包时生成的 `@xml/network`。唯一的界面是 `MainActivity`，`singleTask` 启动，旋转、分屏、深色切换和字体密度变化时不重建界面，键盘弹出时缩小窗口。另注册 `ShareProvider`（地址 `app.arkpass.share`），不对外公开，只按次授权给用户选中的分享目标读图。 |

### `android/assets/offline.html` <a id="f-80750b0a06"></a>

> APP 内置的断网页，明暗跟随系统：主页面加载失败或服务器返回 5xx 时显示，「重新连接」按钮调用 `ArkApp.retry()` 重新打开首页。

- 类型 html · 21 行 · 1,162 字节 · blob `4a6176f277` · 解析：parse5 · 索引单元 22
- 被引用：[`tools/code-style-baseline.json`](#f-e52031e5cc)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-46d4f902e2"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-9dac6258d9"></a>L2 | 结构 | `<html>` |  |
| <a id="u-da8e91fe9f"></a>L3 | 结构 | `<head>` |  |
| <a id="u-c2db6e29e8"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-8f7f39c28e"></a>L5 | head | `meta viewport=width=device-width, initial-scale=1` |  |
| <a id="u-4f5e5f8b47"></a>L6 | head | `title: 连接不上` |  |
| <a id="u-1e19ce1384"></a>L7–14 | style | `style (inline)` | 断网页的内联样式：浅色和深色各一组冷灰配色，跟随系统；内容整屏居中，按钮不小于 160×46 像素。 |
| <a id="u-5aa1300877"></a>L15 | 结构 | `</head>` |  |
| <a id="u-a40d68a511"></a>L16 | 结构 | `<body>` |  |
| <a id="u-a4013eb9dc"></a>L17 | 区块 | `h1` | 断网页标题「连接不上缘缘庄」。 |
| <a id="u-a325a076e7"></a>L18 | 区块 | `p` | 断网页说明：请玩家检查网络，或等服务器维护结束。 |
| <a id="u-7aafaa4e32"></a>L19 | 区块 | `button[type=button]` | 「重新连接」按钮，点击调用外壳提供的 `ArkApp.retry()`，重新打开游戏首页。 |
| <a id="u-5f46d569ba"></a>L20 | 结构 | `</body>` |  |
| <a id="u-318854f3fe"></a>L21 | 结构 | `</html>` |  |

**内联样式**

#### <a id="u-99c33b0a49"></a>L8–13 · (文件开头)

断网页的内联样式内容：`:root` 里的明暗两组颜色变量，以及 `body`、`h1`、`p`、`button` 四条规则；页面正文是断网提示和「重新连接」按钮，按钮调用外壳提供的 `ArkApp.retry()`。

| 位置 | 选择器 / @规则 | 所在上下文 | 声明数 |
|---|---|---|---|
| <a id="u-907a75f468"></a>L8 | `:root` |  | 5 |
| <a id="u-04f76e3a63"></a>L9 | `@media (prefers-color-scheme: dark)` |  | 1 条子规则 |
| <a id="u-e59dc9be87"></a>L9 | `:root` | `@media (prefers-color-scheme: dark)` | 5 |
| <a id="u-414ec72014"></a>L10 | `body` |  | 12 |
| <a id="u-2000c8e7ff"></a>L11 | `h1` |  | 2 |
| <a id="u-4cab6e0e7e"></a>L12 | `p` |  | 2 |
| <a id="u-80cfcd6f73"></a>L13 | `button` |  | 8 |

### `android/build.mjs` <a id="f-d790f97635"></a>

> 安卓 APP 打包脚本，不依赖 Gradle：传入游戏网址和签名文件，依次编译资源、Java 和 dex，对齐并签名，输出 `android/build/ark-pass-<版本名>.apk` 和发布用的 `release.json`。需要 JDK 17 以上和安卓 SDK 35；签名密码从 `ARK_KEYSTORE_PASSWORD` 读取，签名文件不存在时会新建。在系统临时目录里打包，因为 `aapt2` 不认中文路径。

- 类型 js · 81 行 · 5,554 字节 · blob `a0f73d1344` · 解析：acorn (module) · 索引单元 47
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`app/release.js`](02-backend.md#f-39429b437c)、[`tools/code-style-baseline.json`](#f-e52031e5cc)
- 引用：[`android/AndroidManifest.xml`](#f-b6e80bbb65)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d655feb97c"></a>L7 | `node:child_process` | `execFileSync` | 外部模块 |
| <a id="u-4704549df7"></a>L8 | `node:fs` | `fs` | 外部模块 |
| <a id="u-f2cf40a0c0"></a>L9 | `node:os` | `os` | 外部模块 |
| <a id="u-62ec01cacd"></a>L10 | `node:path` | `path` | 外部模块 |
| <a id="u-d278463d05"></a>L11 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8fdad72fc9"></a>L13 | const | `VERSION_NAME` | APP 的版本名，写进 APK、浏览器标识（`ArkPassApp/` 后面的部分）、输出文件名和 `release.json`；发新版时手动修改。 |  |
| <a id="u-e6c976da25"></a>L14 | const | `VERSION_CODE` | APP 的版本号，发新版时要加 1，否则 APP 和系统都不认为是更新。 |  |
| <a id="u-2ec69e72a4"></a>L15 | const | `MIN_SDK` | 支持的最低安卓版本 API 26（安卓 8.0），传给 `aapt2 link` 和 D8。 |  |
| <a id="u-fd0e9d7142"></a>L16 | const | `TARGET_SDK` | 目标安卓版本 API 35（安卓 15），传给 `aapt2 link`。 |  |
| <a id="u-a521ad97e2"></a>L18 | const | `here` | 脚本所在的 `android/` 目录，用来找资源和存放成品。 |  |
| <a id="u-1e93961b4a"></a>L19 | const | `[site, keystore, notes = '']` | 命令行参数：游戏网址、签名文件路径，以及可选的更新说明。 |  |
| <a id="u-85f277c5e2"></a>L20 | const | `password` | 签名密码，从环境变量 `ARK_KEYSTORE_PASSWORD` 读取，没有就是空串。 |  |
| <a id="u-f959ca569d"></a>L21–24 | 语句 | `if (!site \|\| !keystore \|\| password.length < 6)` | 缺少网址、签名文件，或密码不足 6 位时，打印用法并以状态 1 退出。 |  |
| <a id="u-36b87e9146"></a>L25 | const | `url` | 解析后的游戏网址，格式不对会直接抛错。 |  |
| <a id="u-3e94ccd8bf"></a>L26 | 语句 | `if (!['http:', 'https:'].includes(url.protocol))` | 网址不是 `http:` 或 `https:` 时抛错停止打包。 |  |
| <a id="u-4d1f2fa5d3"></a>L28 | const | `sdk` | 安卓 SDK 目录：优先用 `ANDROID_HOME`，否则按系统取默认安装位置。 |  |
| <a id="u-b71fcdde61"></a>L29 | const | `tools` | SDK 里 `build-tools/35.0.0` 的目录。 |  |
| <a id="u-42ef6208e0"></a>L30 | const | `platform` | 编译用的安卓 35 平台库 `android.jar`。 |  |
| <a id="u-7f7dc5a34a"></a>L31 | 函数 | `exe(name)` | 拼出 `build-tools` 里某个工具的完整路径，Windows 上补 `.exe`。 | ← [`run(exe('aapt2'))`](#u-4689587867) [`run(exe('aapt2'))`](#u-dde4751631) [`run(exe('aapt2'))`](#u-da99ac633c) [`run(exe('zipalign'))`](#u-f2250adfed) |
| <a id="u-462c8ad9b5"></a>L32 | 函数 | `run(command, ...args)` | 运行一个外部命令并把输出直接显示出来；命令失败会抛错，打包随之中止。 | ← [`run(exe('aapt2'))`](#u-4689587867) [`run(exe('aapt2'))`](#u-dde4751631) [`run(exe('aapt2'))`](#u-da99ac633c) [`run('javac')`](#u-d8246cf31b) [`run('java')`](#u-500d81175c) [`run('jar')`](#u-9b9655ff89) …+3 |
| <a id="u-db2851fc41"></a>L35 | const | `out` | 系统临时目录里新建的工作目录；`aapt2` 不认中文路径，所以不在项目目录里打包。 |  |
| <a id="u-c8c106b6b9"></a>L36 | 语句 | `for (… of ['res', 'assets', 'src', 'AndroidManife…)` | 把资源、断网页、源码和清单拷进工作目录 `out`。 |  |
| <a id="u-9eb61dfc91"></a>L37 | 语句 | `for (… of ['gen/res/values', 'gen/res/xml', 'java…)` | 在工作目录里建好生成资源、Java、类文件和 dex 的子目录。 |  |
| <a id="u-488fbff2b7"></a>L40 | 函数 | `xml(text)` | 把 `&<>"'` 转成 XML 数字实体，供写入网址和域名时使用。 | ← [`fs.writeFileSync(path.join(out, 'gen/res/values/site.xml…)`](#u-54dec62002) [`fs.writeFileSync(path.join(out, 'gen/res/xml/network.xml…)`](#u-584465d977) |
| <a id="u-1c4fab96cd"></a>L40 | 回调 | ↳ `text.replace(/[&<>"']/g) callback(char)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-54dec62002"></a>L41–47 | 语句 | `fs.writeFileSync(path.join(out, 'gen/res/values/site.xml…)` | 生成 `site.xml`：把游戏网址写成 `home_url`、版本名写成 `version`、版本号写成 `version_code`，供 `MainActivity` 读取。网址只在打包时写入，不进仓库。 | → [`xml`](#u-488fbff2b7) |
| <a id="u-584465d977"></a>L48–53 | 语句 | `fs.writeFileSync(path.join(out, 'gen/res/xml/network.xml…)` | 生成 `network.xml`：默认禁止明文连接；网址是 `http:` 时只对这一个域名放行。 | → [`xml`](#u-488fbff2b7) |
| <a id="u-ac9b153799"></a>L55 | 函数 | `file(name)` | 拼出工作目录 `out` 里某个文件的路径。 | ← [`run(exe('aapt2'))`](#u-4689587867) [`run(exe('aapt2'))`](#u-dde4751631) [`run(exe('aapt2'))`](#u-da99ac633c) [`run('javac')`](#u-d8246cf31b) [`classes`](#u-59c3c96794) [`run('java')`](#u-500d81175c) …+4 |
| <a id="u-4689587867"></a>L56 | 语句 | `run(exe('aapt2'))` | 用 `aapt2 compile` 把 `res` 目录编译成 `res.zip`。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-dde4751631"></a>L57 | 语句 | `run(exe('aapt2'))` | 用 `aapt2 compile` 把打包时生成的资源编译成 `gen.zip`。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-da99ac633c"></a>L58–60 | 语句 | `run(exe('aapt2'))` | 用 `aapt2 link` 合并清单、两份资源和断网页，写入版本与 API 级别，得到 `base.apk`，同时生成 `R.java`。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-d8246cf31b"></a>L61–62 | 语句 | `run('javac')` | 用 `javac` 按 Java 11 编译 `src/app/arkpass` 下的全部 Java 文件和生成的 `R.java`，新增类不用改这里。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-af3fdf4b02"></a>L62 | 回调 | ↳ `fs.readdirSync(file('src/app/arkpass')).map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-59c3c96794"></a>L63 | const | `classes` | 列出编译出来的全部类文件（含内部类），交给 D8。 | → [`file`](#u-ac9b153799) |
| <a id="u-7524b99396"></a>L63 | 回调 | ↳ `fs.readdirSync(file('classes/app/arkpass')).map(fn) callback(name)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-500d81175c"></a>L64 | 语句 | `run('java')` | 用 SDK 自带的 D8 把类文件转成安卓可执行的 `classes.dex`。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-9b9655ff89"></a>L65 | 语句 | `run('jar')` | 用 `jar` 把 `classes.dex` 不压缩地加进 `base.apk`。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-f2250adfed"></a>L66 | 语句 | `run(exe('zipalign'))` | 用 `zipalign` 按 4 字节对齐，得到 `aligned.apk`；必须在签名之前做。 | → [`run`](#u-462c8ad9b5) [`exe`](#u-7f7dc5a34a) [`file`](#u-ac9b153799) |
| <a id="u-c868330d50"></a>L68–73 | 语句 | `if (!fs.existsSync(keystore))` | 签名文件不存在时，用 `keytool` 新建一个（RSA 3072、有效期 18250 天、别名 `ark-pass`），并提醒备份。 | → [`run`](#u-462c8ad9b5) |
| <a id="u-831df97c35"></a>L74 | const | `signed` | 签名后 APK 在工作目录里的路径。 | → [`file`](#u-ac9b153799) |
| <a id="u-205ded75a4"></a>L75 | 语句 | `run('java')` | 用 `apksigner` 给对齐后的 APK 签名，密码通过环境变量传入，不出现在命令行里。 | → [`run`](#u-462c8ad9b5) [`file`](#u-ac9b153799) |
| <a id="u-00ac4d6805"></a>L76 | const | `apk` | 成品路径：`android/build/ark-pass-<版本名>.apk`。 |  |
| <a id="u-36d26ec472"></a>L77 | 语句 | `fs.mkdirSync(path.dirname(apk))` | 确保成品目录存在。 |  |
| <a id="u-103013b4fe"></a>L78 | 语句 | `fs.copyFileSync(signed)` | 把签好名的 APK 拷到成品路径。 |  |
| <a id="u-e0e444bfaf"></a>L79 | 语句 | `fs.writeFileSync(path.join(here, 'build', 'release.json'))` | 生成 `release.json`：版本号、版本名、安装包文件名和更新说明，与安装包一起放到服务器上发布，由 `app/release.js` 读取。 |  |
| <a id="u-cf0d974bab"></a>L80 | 语句 | `fs.rmSync(out)` | 打包完成后删除临时工作目录；中途失败时不会执行到这里。 |  |
| <a id="u-91b15febcc"></a>L81 | 语句 | `console.log('完成：${apk}（${(fs.statSync(apk).size / 1024).toFixed(…} KB）')` | 打印成品路径和大小。 |  |

### `android/res/drawable/icon_back.xml` <a id="f-18ee9117c0"></a>

> 安卓自适应桌面图标的底层：浅底、琥珀色斜面和深色斜线，前景是 `icon_front.webp`。由 `design/icon/make-icon.mjs` 生成。

- 类型 other · 7 行 · 562 字节 · blob `21afe6d2f6` · 解析：整文件 · 索引单元 1
- 引用：[`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-99828093db"></a>L1–7 | 文件 | `(整个文件)` | 桌面图标的底层：108×108 的画布铺满浅灰底，右侧一块琥珀色斜面，交界压一道深色斜线。由 `design/icon/make-icon.mjs` 生成。 |

### `android/res/mipmap-anydpi-v26/icon.xml` <a id="f-26bffa6725"></a>

> 自适应桌面图标，由浅底和琥珀色斜面、德克萨斯面部特写的前景和单色剪影组成。

- 类型 other · 6 行 · 306 字节 · blob `7c9a4be978` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-6d945f0d3a"></a>L1–6 | 文件 | `(整个文件)` | 自适应桌面图标：背景 `icon_back`，前景 `icon_front`，主题图标用 `icon_mono`。 |

### `android/res/values-night/app.xml` <a id="f-342f13911d"></a>

> 系统为深色时替换的底色、状态栏图标深浅和基础主题。

- 类型 other · 6 行 · 215 字节 · blob `5c3884bc0e` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f973e3a7d5"></a>L1–6 | 文件 | `(整个文件)` | 系统为深色时替换的资源：`ink` 换成近黑，`light` 为假，基础主题 `Base` 换成深色的 Material 主题。 |

### `android/res/values-v31/app.xml` <a id="f-6787c25368"></a>

> 安卓 12 及以上使用的主题：系统启动页只留纯色底，不放图标。

- 类型 other · 12 行 · 668 字节 · blob `93b10d07cc` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-6211293128"></a>L1–12 | 文件 | `(整个文件)` | 安卓 12 及以上的主题 `App`，继承 `Base`：窗口、状态栏、导航栏和系统启动页的底色都是 `ink`，启动页的大图标换成透明的，让网页的入场动画直接接上；状态栏图标深浅由 `light` 决定，明暗随系统。 |

### `android/res/values/app.xml` <a id="f-4df54152c2"></a>

> APP 的文字、浅色配色和默认主题。

- 类型 other · 17 行 · 904 字节 · blob `e00e80f09f` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-df1e5d770e"></a>L1–17 | 文件 | `(整个文件)` | APP 的文字、颜色和默认主题：应用名「缘缘庄通行证」、返回键退出提示、允许安装应用的提示、分享失败提示、下载接口的相对地址 `update_file`，浅色时的底色 `ink` 与开关 `light`（深色版在 `values-night`），以及启动时只露纯色 `ink` 的主题 `App` 和它的浅色基础主题 `Base`。 |

### `android/src/app/arkpass/MainActivity.java` <a id="f-ce7a1418fa"></a>

> 安卓外壳的唯一界面：用 WebView 打开打包时写入的游戏网址，处理系统栏留空与明暗、返回键、外部链接、断网页、登录 Cookie 保存、网页选图、图片分享与存相册，并把在线更新交给 `Updater`。

- 类型 other · 268 行 · 10,563 字节 · blob `7c4be07e7a` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-588d316da5"></a>L1–268 | 文件 | `(整个文件)` | 安卓外壳的唯一界面：全屏 WebView 打开打包时写入的 `home_url`。`applyInsets` 给系统栏、刘海和键盘留空；`setBars` 按深浅色改系统栏，网页没画出来之前露的底色用 `PAPER_DARK`、`PAPER_LIGHT`，和入场动画的底色一致，启动时用 `settings` 里记的上次明暗，第一次跟随系统；返回键先调网页的 `window.arkBack()`，网页没处理时 2 秒内连按两次才退出；切到后台时把 Cookie 写盘以保持登录。`Bridge` 以 `ArkApp` 的名字给网页提供 `setDark`、`isNight`、`shareImage`、`saveImage`、`retry`、`versionCode` 和 `update`：图片以 Base64 的 JPEG 传入，交给 `ShareProvider` 分享或存相册（存相册要安卓 10 以上）；`update` 交给 `Updater` 下载安装，结果通过 `window.arkUpdate` 回传。`Picker` 在网页请求选文件时打开系统选图界面，结果由 `picked` 交回网页（取消也要回一次空）。`Client` 只在 APP 内打开本站地址，其他 http(s) 链接交给浏览器，主页面加载失败或返回 5xx 时显示断网页。 |

### `android/src/app/arkpass/ShareProvider.java` <a id="f-ab6fbcb9a8"></a>

> 把网页传来的分享图交给系统分享面板，或存进相册。

- 类型 other · 98 行 · 3,878 字节 · blob `16c58534a5` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d78bed6ee3"></a>L1–98 | 文件 | `(整个文件)` | 分享图的内容提供者。`share` 把图写进缓存里固定的一个文件，返回带读取授权的系统分享面板；`save` 用 MediaStore 存进相册的「缘缘庄」文件夹，写失败就删掉半成品。`openFile`、`query`、`getType` 供接收方读图，增删改都不支持。 |

### `android/src/app/arkpass/Updater.java` <a id="f-bf98112844"></a>

> APP 的在线更新：引导授权、下载安装包、调起系统安装并回报结果。

- 类型 other · 152 行 · 5,888 字节 · blob `e52efe60ef` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-787f0879f8"></a>L1–152 | 文件 | `(整个文件)` | 在线更新器：`start` 先确认玩家允许「安装未知应用」，没允许就打开对应设置页，返回后由 `onPermissionResult` 继续；`download` 在后台线程把安装包写进系统的 `PackageInstaller` 会话并提交，`onStatus` 收到系统回执后弹出安装确认框或回报失败原因。会话限定只能更新本应用，签名不同或版本更低的包由系统拒绝。 |

### `deploy/ark-game.nginx.conf` <a id="f-7899303cbe"></a>

> 生产环境的 nginx 站点配置，由 `deploy/bootstrap.sh` 安装为 `/etc/nginx/conf.d/ark-game.conf`。只有一个 `server` 块：监听 80 端口，以 `/opt/ark-game/public` 为根提供前端静态文件，把 `/_v024/minigames/pass/api/` 反向代理到 `127.0.0.1:3010/api/`、把 `/healthz` 反向代理到后端健康检查，并按文件类别设置缓存策略（HTML `no-store`，脚本、样式、字体等带 `?v=` 版本戳的缓存一年、不带的不缓存，`vendor/` 缓存 30 天，`media/` 与 `farm/assets/` 素材缓存 7 天）。不含 HTTPS 配置，`server_name _` 是占位符（README 让用 `sed` 换成自己的域名），后端端口 `3010` 写死，改 `ARK_PORT` 时要同步改这里。

- 类型 nginx · 108 行 · 3,579 字节 · blob `18341e6581` · 解析：nginx 花括号/分号 · 索引单元 15
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`app/dev.js`](02-backend.md#f-533c6ec596)、[`test/play.test.mjs`](#f-8b8f642c89)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-92484a2b34"></a>L4–7 | 区块 | `map $arg_v $ark_game_cache` <br>`"" "no-store"` `default "public, max-age=31536000, immutable"` | 按网址里的 `v` 参数决定缓存：没带版本戳的 `no-store`，带了的缓存一年（版本戳每次发版都会换），结果放在 `$ark_game_cache`。 |
| <a id="u-eaa6b54344"></a>L9–108 | 区块 | `server` <br>`listen 80` `server_name _` `root /opt/ark-game/public` `index index.html` `charset utf-8` `client_max_body_size 2m` `access_log /var/log/nginx/ark-game.access.log` `error_log /var/log/nginx/ark-game.error.log` `gzip on` `gzip_min_length 512` `gzip_comp_level 5` `gzip_vary on` `gzip_proxied any` `gzip_types text/css application/javascript application/json application/manifest+json ima…` | 整个站点唯一的 `server` 块：`listen 80`（没有 TLS）、`server_name _`（占位，README 让替换成自己的域名）、`root /opt/ark-game/public`、`charset utf-8`、`client_max_body_size 2m`（与后端 `config.bodyLimit` 默认的 2 MiB 一致）、访问/错误日志写到 `/var/log/nginx/ark-game.access.log` 和 `ark-game.error.log`。开启 gzip（响应不小于 512 字节、压缩级别 5，覆盖 CSS、JS、JSON、manifest、SVG），内含 13 个 `location`：API 反代、健康检查、主页、农庄页和两个新玩法页的 HTML 禁缓存、脚本样式按版本戳缓存、`vendor/` 缓存 30 天、`media/` 与 `farm/assets/` 长缓存、其余静态文件、根路径和 `/favicon.ico` 跳转、兜底 404 和隐藏文件拒绝访问。 |
| <a id="u-815db72548"></a>L32–45 | 区块 | ↳ `location /_v024/minigames/pass/api/` <br>`proxy_pass http://127.0.0.1:3010/api/` `proxy_http_version 1.1` `proxy_set_header Host $host` `proxy_set_header X-Real-IP $remote_addr` `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for` `proxy_set_header X-Forwarded-Proto $scheme` `proxy_connect_timeout 5s` `proxy_read_timeout 60s` `proxy_send_timeout 60s` | 把公开路径 `/_v024/minigames/pass/api/*` 去掉页面前缀后反向代理到 `http://127.0.0.1:3010/api/*`；之所以带前缀，是因为前端 `app.js`、`showcase.js` 用相对路径 `./api/...` 发请求。使用 HTTP/1.1，转发 `Host`、`X-Real-IP`、`X-Forwarded-For`、`X-Forwarded-Proto`：`X-Forwarded-For` 是把对方地址接在客户端带来的内容后面，后端按 `ARK_TRUST_PROXY` 的层数从右边数，得到真实 `req.ip`（限流、会话记录用），`app/auth.js` 的 `isSecureRequest` 靠 `X-Forwarded-Proto` 决定 Cookie 是否加 `Secure`。连接超时 5 秒，读、写超时各 60 秒；端口 `3010` 写死，需与 `ARK_PORT` 一致。 |
| <a id="u-48e78d8566"></a>L47–51 | 区块 | ↳ `location = /healthz` <br>`proxy_pass http://127.0.0.1:3010/healthz` `proxy_set_header Host $host` `proxy_set_header X-Forwarded-Proto $scheme` | 精确匹配 `/healthz`，反向代理到后端的 `GET /healthz`（`app/server.js` 返回 `{ ok: true }`），只转发 `Host` 和 `X-Forwarded-Proto`。供外部探活或监控确认 API 进程在线。 |
| <a id="u-99b4fcdbc5"></a>L55–58 | 区块 | ↳ `location = /_v024/minigames/pass/` <br>`add_header Cache-Control "no-store"` `try_files /_v024/minigames/pass/index.html =404` | 精确匹配游戏入口目录 URL `/_v024/minigames/pass/`，用 `try_files` 直接返回同目录的 `index.html`（文件不存在则 404），并加 `Cache-Control: no-store`。UI 壳文件名不带内容哈希，禁止缓存是为了重新部署后浏览器下一次请求就能拿到新版。 |
| <a id="u-cbe041d69b"></a>L63–66 | 区块 | ↳ `location ~ ^/_v024/minigames/pass/((farm\|play\|duel\|expedition)/)?[\w-]+\.html$` <br>`add_header Cache-Control "no-store"` `try_files $uri =404` | 主页、农庄、两个新玩法和共用外壳目录下的 HTML 都用 `no-store`，发新版后马上生效。 |
| <a id="u-f54cfc1c7e"></a>L68–71 | 区块 | ↳ `location ~ ^/_v024/minigames/pass/((farm\|play\|duel\|expedition)/((css\|js)/)?\|fon…` <br>`add_header Cache-Control $ark_game_cache` `try_files $uri =404` | 这些目录（含各自的 `css/`、`js/` 和主站的 `fonts/`）里的脚本、样式、字体、manifest 和 SVG：网址带版本戳的长期缓存，不带的不缓存。 |
| <a id="u-a5e4291d34"></a>L74–77 | 区块 | ↳ `location ^~ /_v024/minigames/pass/vendor/` <br>`add_header Cache-Control "public, max-age=2592000"` `try_files $uri =404` | `vendor/`（three.js）同名文件不会变，缓存 30 天。 |
| <a id="u-4d7745023f"></a>L79–82 | 区块 | ↳ `location ~* ^/_v024/minigames/pass/(media\|farm/assets)/` <br>`add_header Cache-Control "public, max-age=604800"` `try_files $uri =404` | 卡面等素材 `media/` 和农庄图片 `farm/assets/`，浏览器缓存 7 天。 |
| <a id="u-1f0b93fa76"></a>L84–86 | 区块 | ↳ `location /_v024/` <br>`try_files $uri $uri/ =404` | `/_v024/` 前缀下其余静态文件的通用规则：`try_files $uri $uri/ =404`，从 `/opt/ark-game/public` 直接读文件，不加任何缓存头。`card-viewer.js`、`card-viewer.css`、`showcase.html`、`showcase.js`、`showcase.css` 这些没被前面正则覆盖的前端文件都走这里。 |
| <a id="u-644eadb570"></a>L88–90 | 区块 | ↳ `location /assets/` <br>`try_files $uri =404` | 把 `/assets/*` 作为 `public/assets/` 下的静态文件提供，找不到返回 404。当前仓库的 `public/` 下并没有 `assets/` 目录，`app/` 和 `public/` 的代码里也没有引用 `/assets/` 的地方，这条规则目前不会命中任何文件。 |
| <a id="u-4fdd5d497e"></a>L92–94 | 区块 | ↳ `location = /` <br>`return 302 /_v024/minigames/pass/` | 精确匹配站点根路径 `/`，返回 302 跳转到游戏入口 `/_v024/minigames/pass/`。 |
| <a id="u-7fcf598ce9"></a>L97–99 | 区块 | ↳ `location = /favicon.ico` <br>`return 302 /_v024/minigames/pass/favicon.png` | 浏览器打开没写图标的页面时会自己要 `/favicon.ico`，跳到现有的 `favicon.png`，免得 404。 |
| <a id="u-73644c443f"></a>L101–103 | 区块 | ↳ `location /` <br>`return 404` | 兜底规则：没有被其它 `location` 匹配的路径一律返回 404，避免 `root` 目录下预期之外的内容被访问到。 |
| <a id="u-d2b18e0036"></a>L105–107 | 区块 | ↳ `location ~ /\.` <br>`deny all` | 正则 `/\.` 匹配路径里任何以点开头的文件或目录（如 `.git`、`.env`），`deny all` 返回 403。它在声明顺序上排在最后，nginx 按顺序取第一个命中的正则 `location`，所以已被前面 UI 壳文件正则或 `media/` 正则命中的路径不会走到这条规则。 |

### `deploy/ark-game.service` <a id="f-d0262d13f3"></a>

> API 进程的 systemd 单元文件，由 `deploy/bootstrap.sh` 安装为 `/etc/systemd/system/ark-game.service` 并 `enable`。以 `arkgame` 用户在 `/opt/ark-game` 下运行 `/usr/bin/node /opt/ark-game/app/server.js`，环境变量取自 `/etc/ark-game.env`，进程退出后 3 秒自动重启，并带 `NoNewPrivileges`、`PrivateTmp`、`ProtectSystem=full`、`ProtectHome` 几项沙箱加固。

- 类型 ini · 20 行 · 382 字节 · blob `341a5b141f` · 解析：INI · 索引单元 3
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`deploy/bootstrap.sh`](#f-f6fa93b13c)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-2163650415"></a>L1–3 | 段 | `[Unit]` <br>`Description=缘缘庄通行证 API (fan server)` `After=network.target` | 单元描述为「缘缘庄通行证 API (fan server)」，`After=network.target` 让服务排在网络初始化之后启动。没有声明对 nginx 或其它服务的依赖。 |
| <a id="u-717254476b"></a>L5–17 | 段 | `[Service]` <br>`Type=simple` `User=arkgame` `Group=arkgame` `WorkingDirectory=/opt/ark-game` `EnvironmentFile=/etc/ark-game.env` `ExecStart=/usr/bin/node /opt/ark-game/app/server.js` `Restart=always` `RestartSec=3` `NoNewPrivileges=true` `PrivateTmp=true` `ProtectSystem=full` `ProtectHome=true` | 服务运行方式：`Type=simple`，以 `arkgame` 用户和组、工作目录 `/opt/ark-game` 执行 `/usr/bin/node /opt/ark-game/app/server.js`（node 路径写死），环境变量来自 `/etc/ark-game.env`。`Restart=always` 加 `RestartSec=3` 使进程无论因何退出都在 3 秒后被拉起。加固项有 `NoNewPrivileges=true`、`PrivateTmp=true`、`ProtectSystem=full`（`/usr`、`/boot`、`/etc` 对进程只读，`/opt/ark-game/data` 仍可写）和 `ProtectHome=true`。 |
| <a id="u-c6be8324a8"></a>L19–20 | 段 | `[Install]` <br>`WantedBy=multi-user.target` | `WantedBy=multi-user.target`：执行 `systemctl enable ark-game.service`（`deploy/bootstrap.sh` 会做）后，服务随系统进入多用户模式时开机自启。 |

### `deploy/bootstrap.sh` <a id="f-f6fa93b13c"></a>

> 一键部署脚本（可重复执行），在目标 Linux 服务器上以 root 运行 `sudo bash deploy/bootstrap.sh`，前提是完整仓库已放在 `/opt/ark-game`，且 Node.js、npm、nginx、systemd 已装好（脚本不安装它们，也不检查 Node 版本）。依次完成：创建 `arkgame` 系统用户和 `data/` 目录、首次生成权限 600 的 `/etc/ark-game.env`、检查前端入口文件、按需 `npm ci --omit=dev`、修正目录属主与权限、安装 systemd 单元和 nginx 配置、`nginx -t` 后启用并重启 `ark-game.service`、重载 nginx、打印服务状态。它不创建数据库，SQLite 库由 `app/db.js` 在服务首次启动时按 `sql/sqlite-schema.sql` 建表。

- 类型 shell · 59 行 · 1,639 字节 · blob `381def2c13` · 解析：shell 分段 · 索引单元 11
- 被引用：[`README.md`](#f-8ec9a00bfd)
- 引用：[`deploy/ark-game.service`](#f-d0262d13f3)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-46c38e0c01"></a>L1–4 | 步骤 | `set -euo pipefail` | 脚本头部：`#!/usr/bin/env bash` 加两行注释，说明这是 SQLite 版部署的幂等引导脚本，要在目标服务器上以 root 运行，且仓库已解压到 `/opt/ark-game`。`set -euo pipefail` 让任一命令失败、引用未定义变量或管道中任一段失败时脚本立即中止。 |
| <a id="u-76c8b41e6d"></a>L6–9 | 步骤 | `APP_DIR=/opt/ark-game` | 定义脚本用到的四个常量：`APP_DIR=/opt/ark-game`、`ENV_FILE=/etc/ark-game.env`、`APP_USER=arkgame`、`DB_FILE=$APP_DIR/data/ark-game.sqlite`。这些路径和用户名与 `deploy/ark-game.service`、`deploy/ark-game.nginx.conf` 里写死的值一致，换安装目录要三个文件一起改。 |
| <a id="u-0f227aebdc"></a>L11–13 | 步骤 | `if ! id -u "$APP_USER" >/dev/null 2>&1; then` | 系统里没有 `arkgame` 用户时，用 `useradd --system` 创建它，家目录设为 `/opt/ark-game`，登录 shell 设为 `/usr/sbin/nologin`（不可登录）。用户已存在则跳过。 |
| <a id="u-8c05728c8e"></a>L15 | 步骤 | `install -d -m 0755 -o "$APP_USER" -g "$APP_USER" "$APP_DIR" "$APP_DIR…` | 用 `install -d -m 0755 -o arkgame -g arkgame` 创建 `/opt/ark-game` 和 `/opt/ark-game/data`，已存在时把属主和权限修正为该值。`data/` 是 SQLite 数据库文件所在目录，服务用户必须可写。 |
| <a id="u-9cf363da3b"></a>L17–33 | 步骤 | `if [ ! -f "$ENV_FILE" ]; then` | 仅当 `/etc/ark-game.env` 不存在时生成它：在 `umask 077` 的子 shell 里用 heredoc 写入 `ARK_HOST=127.0.0.1`、`ARK_PORT=3010`、`ARK_DB_PATH=/opt/ark-game/data/ark-game.sqlite`、`ARK_SESSION_DAYS=30`、`ARK_DAILY_RESET_HOUR=4`、`ARK_LOG_LEVEL=info`、`ARK_TRUST_PROXY=1`、`NODE_ENV=production`（与 `.env.example` 相同），再 `chown root:root` 并 `chmod 600`。已有文件不会被覆盖，重复运行不会冲掉手工改过的配置。 |
| <a id="u-9f7b375d13"></a>L35–39 | 步骤 | `if [ ! -f "$APP_DIR/public/_v024/minigames/pass/index.html" ]; then` | 前置检查：`/opt/ark-game/public/_v024/minigames/pass/index.html` 不存在时，向标准错误输出 `Missing public/_v024/minigames/pass/index.html; copy the full repository first.` 并以退出码 1 结束，防止只拷了部分仓库就继续部署。 |
| <a id="u-e3313923e9"></a>L41–44 | 步骤 | `cd "$APP_DIR"` | 切到 `/opt/ark-game`，当 `node_modules/fastify` 或 `node_modules/better-sqlite3` 任一目录缺失时执行 `npm ci --omit=dev --no-audit --no-fund`，按 `package-lock.json` 安装生产依赖。两个目录都在就跳过，所以更新了依赖版本后要先删掉 `node_modules` 才会重装。 |
| <a id="u-2fca8f466d"></a>L46–47 | 步骤 | `chown -R "$APP_USER:$APP_USER" "$APP_DIR"` | 把 `/opt/ark-game` 整棵目录树递归 `chown` 给 `arkgame:arkgame`，再 `chmod -R u=rwX,go=rX`：属主可读写，其他人只读，目录和原本可执行的文件保留执行位。这样服务用户能写 `data/`，nginx 的工作进程也能读 `public/`。 |
| <a id="u-8b1df8b58b"></a>L49–50 | 步骤 | `install -m 0644 "$APP_DIR/deploy/ark-game.service" /etc/systemd/syste…` | 用 `install -m 0644` 把 `deploy/ark-game.service` 复制为 `/etc/systemd/system/ark-game.service`，把 `deploy/ark-game.nginx.conf` 复制为 `/etc/nginx/conf.d/ark-game.conf`。每次运行都会覆盖目标文件，直接在服务器上改过的这两个文件会被仓库版本替换。 |
| <a id="u-a84804d2f9"></a>L52–56 | 步骤 | `nginx -t` | 先 `nginx -t` 校验 nginx 配置，失败时因 `set -e` 中止，后面的命令都不执行。通过后依次 `systemctl daemon-reload`、`systemctl enable ark-game.service`、`systemctl restart ark-game.service`、`systemctl reload nginx`，让新的单元文件和站点配置生效并（重新）启动 API 进程。 |
| <a id="u-82147ff6e7"></a>L58–59 | 步骤 | `sleep 2` | 等待 2 秒后打印 `systemctl --no-pager --full status ark-game.service` 输出的前 12 行，供人工确认服务是否正常运行。由于开了 `pipefail`，服务不在运行状态时 `systemctl status` 返回非零，整个脚本会以失败退出。 |

### `package-lock.json` <a id="f-fa288d1472"></a>

> npm 自动生成的依赖锁文件（`lockfileVersion` 3，1080 行），把 `package.json` 的两个直接依赖连同全部传递依赖锁定到确定版本和完整性哈希，共 85 个包条目，全部来自 `registry.npmjs.org`。`deploy/bootstrap.sh` 的 `npm ci --omit=dev` 和 README 开发流程里的 `npm ci` 都严格按它安装；不应手工编辑，改依赖后由 npm 重新生成。

- 类型 json · 1,080 行 · 38,891 字节 · blob `7319d3e7c1` · 解析：JSON.parse + 结构推断 · 索引单元 120

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-65282e60de"></a>L1–1080 | 文件 | `(整个文件)` | npm 锁文件，`lockfileVersion` 为 3，根条目是 `ark-game-server@0.1.0`（Node `>=20 <24`），锁定两个直接依赖及其传递依赖共 85 个包，全部来自 `registry.npmjs.org`，没有 dev 或 optional 条目。当前解析出的版本是 `fastify` 5.12.10、`better-sqlite3` 11.10.0、`pino` 10.4.0 等；`better-sqlite3` 是唯一带安装脚本的包（原生模块，依赖 `bindings` 和 `prebuild-install`）。`deploy/bootstrap.sh` 的 `npm ci --omit=dev` 按它精确安装。 |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-11866578c3"></a>`$` | object | 1 | 5 个键 |  |
| <a id="u-4b49bf3baf"></a>`$.name` | string | 1 | `ark-game-server`×1 |  |
| <a id="u-d9df1d7d72"></a>`$.version` | string | 1 | `0.1.0`×1 |  |
| <a id="u-932a13e88e"></a>`$.lockfileVersion` | number | 1 | `3`×1 |  |
| <a id="u-2cb1cf406d"></a>`$.requires` | boolean | 1 | `true`×1 |  |
| <a id="u-42183c865c"></a>`$.packages` | object | 1 | 映射表，键例：`` `node_modules/@fastify/ajv-compiler` `node_modules/@fastify/deepmerge` |  |
| <a id="u-a04fc1e97c"></a>`$.packages.*` | object | 86 | 4–8 个键 |  |
| <a id="u-e729e506be"></a>`$.packages.*.name` | string | 1 | `ark-game-server`×1 |  |
| <a id="u-dce8f825c6"></a>`$.packages.*.version` | string | 86 | 例：`0.1.0` `4.0.9` `3.2.4`（不同值 >40） |  |
| <a id="u-64dc628295"></a>`$.packages.*.dependencies` | object | 37 | 1–15 个键 |  |
| <a id="u-b87a67cea2"></a>`$.packages.*.dependencies."better-sqlite3"` | string | 1 | `^11.10.0`×1 |  |
| <a id="u-06c429d8d7"></a>`$.packages.*.dependencies.fastify` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-4efcf8fa88"></a>`$.packages.*.engines` | object | 26 | 1–2 个键 |  |
| <a id="u-a81450d174"></a>`$.packages.*.engines.node` | string | 26 | 例：`>=20 <24` `>=8.0.0` `>=22`（不同值 14） |  |
| <a id="u-de89422be4"></a>`$.packages.*.resolved` | string | 85 | 例：`https://registry.npmjs.org/@fastify/ajv-compiler/-/ajv-comp…` `https://registry.npmjs.org/@fastify/deepmerge/-/deepmerge-3…` `https://registry.npmjs.org/@fastify/error/-/error-4.3.0.tgz`（不同值 >40） |  |
| <a id="u-0d95f2b792"></a>`$.packages.*.integrity` | string | 85 | 例：`sha512-r7l+tGli5qCwRda9RUxpm97PweKFAQQtSNjqSPaArN6Jhz0iEm1K…` `sha512-kc8GQq5gX9RRhw0rov3DMrN8wS8yRlxJRdDzsYwwdBV/wazuVgc/…` `sha512-mtIdc4R7HnUMOuUDQgnJkEF+Omr2p3JrSSJ44+RME/eAQ5TqdDy5…`（不同值 >40） |  |
| <a id="u-1907cc2981"></a>`$.packages.*.funding` | array×23 object×5 | 28 | 长度 2–3（共 52 项）；1–2 个键 |  |
| <a id="u-bc7fe6794c"></a>`$.packages.*.funding[]` | object | 52 | 2 个键 |  |
| <a id="u-219cb1e813"></a>`$.packages.*.funding[].type` | string | 52 | `github`×23 `opencollective`×17 `patreon`×6 `consulting`×6 |  |
| <a id="u-2325765349"></a>`$.packages.*.funding[].url` | string | 52 | `https://github.com/sponsors/fastify`×17 `https://opencollective.com/fastify`×17 `https://github.com/sponsors/feross`×6 `https://www.patreon.com/feross`×6 `https://feross.org/support`×6 |  |
| <a id="u-38e13a11eb"></a>`$.packages.*.license` | string | 85 | `MIT`×68 `BSD-3-Clause`×5 `ISC`×8 `Apache-2.0`×2 `(MIT OR WTFPL)`×1 `(BSD-2-Clause OR MIT OR Apache-2.0)`×1 |  |
| <a id="u-6da76be790"></a>`$.packages.*.dependencies.ajv` | string | 3 | `^8.12.0`×2 `^8.0.0`×1 |  |
| <a id="u-29e911a875"></a>`$.packages.*.dependencies."ajv-formats"` | string | 2 | `^3.0.1`×2 |  |
| <a id="u-1619ec3e52"></a>`$.packages.*.dependencies."fast-uri"` | string | 3 | `^4.0.0`×2 `^3.0.1`×1 |  |
| <a id="u-d8a45ce378"></a>`$.packages.*.dependencies."fast-json-stringify"` | string | 2 | `^7.3.0`×1 `^7.0.0`×1 |  |
| <a id="u-6892178141"></a>`$.packages.*.dependencies.dequal` | string | 2 | `^2.0.3`×2 |  |
| <a id="u-3753b51a94"></a>`$.packages.*.dependencies."@fastify/forwarded"` | string | 1 | `^3.0.0`×1 |  |
| <a id="u-9a012bf1ad"></a>`$.packages.*.dependencies."ipaddr.js"` | string | 1 | `^2.1.0`×1 |  |
| <a id="u-8e9b0ddb62"></a>`$.packages.*.dependencies."fast-deep-equal"` | string | 2 | `^3.1.3`×2 |  |
| <a id="u-223241a1e8"></a>`$.packages.*.dependencies."json-schema-traverse"` | string | 1 | `^1.0.0`×1 |  |
| <a id="u-b49dd33749"></a>`$.packages.*.dependencies."require-from-string"` | string | 1 | `^2.0.2`×1 |  |
| <a id="u-c3ff9836ab"></a>`$.packages.*.funding.type` | string | 2 | `github`×1 `opencollective`×1 |  |
| <a id="u-2af3895e8f"></a>`$.packages.*.funding.url` | string | 5 | `https://github.com/sponsors/epoberezkin`×1 `https://opencollective.com/express`×1 `https://github.com/sponsors/sindresorhus`×2 `https://github.com/sponsors/ljharb`×1 |  |
| <a id="u-df18088884"></a>`$.packages.*.peerDependencies` | object | 1 | 1 个键 |  |
| <a id="u-83d9e737d2"></a>`$.packages.*.peerDependencies.ajv` | string | 1 | `^8.0.0`×1 |  |
| <a id="u-0606f77ed1"></a>`$.packages.*.peerDependenciesMeta` | object | 1 | 1 个键 |  |
| <a id="u-2badbc754a"></a>`$.packages.*.peerDependenciesMeta.ajv` | object | 1 | 1 个键 |  |
| <a id="u-2ebc279e3d"></a>`$.packages.*.peerDependenciesMeta.ajv.optional` | boolean | 1 | `true`×1 |  |
| <a id="u-fcaffc1cc9"></a>`$.packages.*.dependencies."@fastify/error"` | string | 2 | `^4.0.0`×2 |  |
| <a id="u-fdbb0b6e6e"></a>`$.packages.*.dependencies.fastq` | string | 1 | `^1.17.1`×1 |  |
| <a id="u-5be5cbc598"></a>`$.packages.*.hasInstallScript` | boolean | 1 | `true`×1 |  |
| <a id="u-78417e7ef7"></a>`$.packages.*.dependencies.bindings` | string | 1 | `^1.5.0`×1 |  |
| <a id="u-582968e7c4"></a>`$.packages.*.dependencies."prebuild-install"` | string | 1 | `^7.1.1`×1 |  |
| <a id="u-5ea200ce46"></a>`$.packages.*.dependencies."file-uri-to-path"` | string | 1 | `1.0.0`×1 |  |
| <a id="u-b3ffc67aa3"></a>`$.packages.*.dependencies.buffer` | string | 1 | `^5.5.0`×1 |  |
| <a id="u-d02fccec64"></a>`$.packages.*.dependencies.inherits` | string | 3 | `^2.0.4`×1 `^2.0.3`×2 |  |
| <a id="u-c26798dec4"></a>`$.packages.*.dependencies."readable-stream"` | string | 2 | `^3.4.0`×1 `^3.1.1`×1 |  |
| <a id="u-f3a1138ae0"></a>`$.packages.*.dependencies."base64-js"` | string | 1 | `^1.3.1`×1 |  |
| <a id="u-9997a86cf3"></a>`$.packages.*.dependencies.ieee754` | string | 1 | `^1.1.13`×1 |  |
| <a id="u-c57fcf5c6c"></a>`$.packages.*.dependencies."mimic-response"` | string | 1 | `^3.1.0`×1 |  |
| <a id="u-ecfdc3cc08"></a>`$.packages.*.dependencies.once` | string | 3 | `^1.4.0`×1 `^1.3.1`×2 |  |
| <a id="u-fa40cd8aef"></a>`$.packages.*.dependencies."@fastify/merge-json-schemas"` | string | 1 | `^0.2.0`×1 |  |
| <a id="u-0d9f698717"></a>`$.packages.*.dependencies."json-schema-ref-resolver"` | string | 1 | `^3.0.0`×1 |  |
| <a id="u-3a346c6908"></a>`$.packages.*.dependencies.rfdc` | string | 2 | `^1.2.0`×1 `^1.3.1`×1 |  |
| <a id="u-8a1aa7c08c"></a>`$.packages.*.dependencies."fast-decode-uri-component"` | string | 1 | `^1.0.1`×1 |  |
| <a id="u-ff69f49752"></a>`$.packages.*.dependencies."@fastify/ajv-compiler"` | string | 1 | `^4.0.5`×1 |  |
| <a id="u-806326c3e6"></a>`$.packages.*.dependencies."@fastify/fast-json-stringify-compiler"` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-1552cc0f1a"></a>`$.packages.*.dependencies."@fastify/proxy-addr"` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-df79319265"></a>`$.packages.*.dependencies."abstract-logging"` | string | 1 | `^2.0.1`×1 |  |
| <a id="u-1d8c33d015"></a>`$.packages.*.dependencies.avvio` | string | 1 | `^9.0.0`×1 |  |
| <a id="u-56f83f7e60"></a>`$.packages.*.dependencies."find-my-way"` | string | 1 | `^9.10.0`×1 |  |
| <a id="u-0e4b08777b"></a>`$.packages.*.dependencies."light-my-request"` | string | 1 | `^6.0.0`×1 |  |
| <a id="u-a86942edeb"></a>`$.packages.*.dependencies.pino` | string | 1 | `^9.14.0 \|\| ^10.1.0`×1 |  |
| <a id="u-5208dbaf04"></a>`$.packages.*.dependencies."process-warning"` | string | 3 | `^5.1.0`×1 `^5.0.0`×2 |  |
| <a id="u-8e6ed53943"></a>`$.packages.*.dependencies."secure-json-parse"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-111226e99b"></a>`$.packages.*.dependencies.semver` | string | 2 | `^7.6.0`×1 `^7.3.5`×1 |  |
| <a id="u-0530b59b27"></a>`$.packages.*.dependencies."toad-cache"` | string | 1 | `^3.7.0`×1 |  |
| <a id="u-4053efa668"></a>`$.packages.*.dependencies.reusify` | string | 1 | `^1.0.4`×1 |  |
| <a id="u-e7af7eb7ef"></a>`$.packages.*.dependencies."fast-querystring"` | string | 1 | `^1.0.0`×1 |  |
| <a id="u-273c7e1409"></a>`$.packages.*.dependencies."safe-regex2"` | string | 1 | `^5.0.0`×1 |  |
| <a id="u-8bf44af91c"></a>`$.packages.*.dependencies."@fastify/deepmerge"` | string | 1 | `^3.1.0`×1 |  |
| <a id="u-354b493fed"></a>`$.packages.*.dependencies.cookie` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-86354d2840"></a>`$.packages.*.dependencies."set-cookie-parser"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-62947e7de9"></a>`$.packages.*.dependencies.wrappy` | string | 1 | `1`×1 |  |
| <a id="u-cac44abb85"></a>`$.packages.*.dependencies."@pinojs/redact"` | string | 1 | `^0.4.0`×1 |  |
| <a id="u-f0fb91bdff"></a>`$.packages.*.dependencies."atomic-sleep"` | string | 2 | `^1.0.0`×2 |  |
| <a id="u-499a4dd1d2"></a>`$.packages.*.dependencies."on-exit-leak-free"` | string | 1 | `^2.1.0`×1 |  |
| <a id="u-b41db55bc3"></a>`$.packages.*.dependencies."pino-abstract-transport"` | string | 1 | `^3.0.0`×1 |  |
| <a id="u-975da6f17a"></a>`$.packages.*.dependencies."pino-std-serializers"` | string | 1 | `^7.0.0`×1 |  |
| <a id="u-85c63afbb6"></a>`$.packages.*.dependencies."quick-format-unescaped"` | string | 1 | `^4.0.3`×1 |  |
| <a id="u-8e91832b78"></a>`$.packages.*.dependencies."real-require"` | string | 2 | `^1.0.0`×2 |  |
| <a id="u-704a88b356"></a>`$.packages.*.dependencies."safe-stable-stringify"` | string | 1 | `^2.3.1`×1 |  |
| <a id="u-4a909cc488"></a>`$.packages.*.dependencies."sonic-boom"` | string | 1 | `^4.0.1`×1 |  |
| <a id="u-b386a72ae1"></a>`$.packages.*.dependencies."thread-stream"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-43dde03252"></a>`$.packages.*.bin` | object | 5 | 1 个键 |  |
| <a id="u-c1c73c3478"></a>`$.packages.*.bin.pino` | string | 1 | `bin.js`×1 |  |
| <a id="u-5c29edb633"></a>`$.packages.*.dependencies.split2` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-e2439cfd04"></a>`$.packages.*.deprecated` | string | 1 | `No longer maintained. Please contact the author of the rele…`×1 |  |
| <a id="u-055e2989d6"></a>`$.packages.*.dependencies."detect-libc"` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-7b9be90d13"></a>`$.packages.*.dependencies."expand-template"` | string | 1 | `^2.0.3`×1 |  |
| <a id="u-ddb02d198a"></a>`$.packages.*.dependencies."github-from-package"` | string | 1 | `0.0.0`×1 |  |
| <a id="u-262e8229bb"></a>`$.packages.*.dependencies.minimist` | string | 2 | `^1.2.3`×1 `^1.2.0`×1 |  |
| <a id="u-8f09bdca60"></a>`$.packages.*.dependencies."mkdirp-classic"` | string | 2 | `^0.5.3`×1 `^0.5.2`×1 |  |
| <a id="u-642609d3ec"></a>`$.packages.*.dependencies."napi-build-utils"` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-13d55830e0"></a>`$.packages.*.dependencies."node-abi"` | string | 1 | `^3.3.0`×1 |  |
| <a id="u-4894a34324"></a>`$.packages.*.dependencies.pump` | string | 2 | `^3.0.0`×2 |  |
| <a id="u-d1b20c355b"></a>`$.packages.*.dependencies.rc` | string | 1 | `^1.2.7`×1 |  |
| <a id="u-5453127f41"></a>`$.packages.*.dependencies."simple-get"` | string | 1 | `^4.0.0`×1 |  |
| <a id="u-b5a5888c59"></a>`$.packages.*.dependencies."tar-fs"` | string | 1 | `^2.0.0`×1 |  |
| <a id="u-bd4c962305"></a>`$.packages.*.dependencies."tunnel-agent"` | string | 1 | `^0.6.0`×1 |  |
| <a id="u-c1457fda15"></a>`$.packages.*.bin."prebuild-install"` | string | 1 | `bin.js`×1 |  |
| <a id="u-ee74768dec"></a>`$.packages.*.dependencies."end-of-stream"` | string | 2 | `^1.1.0`×1 `^1.4.1`×1 |  |
| <a id="u-dd04bc11d6"></a>`$.packages.*.dependencies."deep-extend"` | string | 1 | `^0.6.0`×1 |  |
| <a id="u-c4e869c0ea"></a>`$.packages.*.dependencies.ini` | string | 1 | `~1.3.0`×1 |  |
| <a id="u-db75f7c34e"></a>`$.packages.*.dependencies."strip-json-comments"` | string | 1 | `~2.0.1`×1 |  |
| <a id="u-3a8139c95c"></a>`$.packages.*.bin.rc` | string | 1 | `cli.js`×1 |  |
| <a id="u-ceff81dbc9"></a>`$.packages.*.dependencies.string_decoder` | string | 1 | `^1.1.1`×1 |  |
| <a id="u-2969c8a304"></a>`$.packages.*.dependencies."util-deprecate"` | string | 1 | `^1.0.1`×1 |  |
| <a id="u-13ba73c586"></a>`$.packages.*.engines.iojs` | string | 1 | `>=1.0.0`×1 |  |
| <a id="u-546eb0bd52"></a>`$.packages.*.dependencies.ret` | string | 1 | `~0.5.0`×1 |  |
| <a id="u-d5ca191a54"></a>`$.packages.*.bin."safe-regex2"` | string | 1 | `bin/safe-regex2.js`×1 |  |
| <a id="u-f29570f541"></a>`$.packages.*.bin.semver` | string | 1 | `bin/semver.js`×1 |  |
| <a id="u-d3cb309d31"></a>`$.packages.*.dependencies."decompress-response"` | string | 1 | `^6.0.0`×1 |  |
| <a id="u-fc6a7b4419"></a>`$.packages.*.dependencies."simple-concat"` | string | 1 | `^1.0.0`×1 |  |
| <a id="u-5fafe27b30"></a>`$.packages.*.dependencies."safe-buffer"` | string | 2 | `~5.2.0`×1 `^5.0.1`×1 |  |
| <a id="u-ddace1cc0c"></a>`$.packages.*.dependencies.chownr` | string | 1 | `^1.1.1`×1 |  |
| <a id="u-42ec3ef406"></a>`$.packages.*.dependencies."tar-stream"` | string | 1 | `^2.1.4`×1 |  |
| <a id="u-4bbc3ee4cc"></a>`$.packages.*.dependencies.bl` | string | 1 | `^4.0.3`×1 |  |
| <a id="u-f49eca5c55"></a>`$.packages.*.dependencies."fs-constants"` | string | 1 | `^1.0.0`×1 |  |

### `package.json` <a id="f-7030d0b2f7"></a>

> 服务端的 npm 清单：包名 `ark-game-server`、版本 `0.1.0`、`private`、ES Module（`type` 为 `module`）、要求 Node `>=20 <24`。有四个脚本 `start`（`node app/server.js`）、`dev`（`node app/dev.js`，本地预览）、`admin`（`node app/admin.js`）和 `test`（Node 自带测试运行器执行 `test/`），运行时依赖只有 `fastify` 与 `better-sqlite3`。没有 devDependencies，也没有构建脚本；前端是原生 JS 无打包步骤，`design/card3d-all/` 的渲染脚本用到的 Playwright 不在这里声明。

- 类型 json · 19 行 · 380 字节 · blob `d60c56ff1c` · 解析：JSON.parse + 结构推断 · 索引单元 16
- 引用：[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/dev.js`](02-backend.md#f-533c6ec596)、[`app/server.js`](02-backend.md#f-75230ab44c)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-75d690b3a1"></a>L1–19 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-ee161169d9"></a>`$` | object | 1 | 7 个键 | 清单的根对象，包含 `name`、`version`、`private`、`type`、`engines`、`scripts`、`dependencies` 七个键。没有 `devDependencies`、`main`、`bin`，也没有测试或构建相关配置。 |
| <a id="u-749f3a95c1"></a>`$.name` | string | 1 | `ark-game-server`×1 | npm 包名 `ark-game-server`。因为 `private` 为 `true` 不会发布，只起标识作用，同名也出现在 `package-lock.json` 的根条目里。 |
| <a id="u-ab05efe636"></a>`$.version` | string | 1 | `0.1.0`×1 | 包版本号 `0.1.0`。`app/`、`public/`、`deploy/` 里没有任何代码读取 `package.json` 或这个版本号，前端的缓存版本用的是另一套 `?v=<版本>` 形式的查询串。 |
| <a id="u-af4a21f1d3"></a>`$.private` | boolean | 1 | `true`×1 | 标记为私有包（`true`），npm 会拒绝 `npm publish`，防止把这个服务端项目误发布到 registry。 |
| <a id="u-110280978f"></a>`$.type` | string | 1 | `module`×1 | 取值 `module`，让该 `package.json` 管辖范围内的 `.js` 文件都按 ES Module 解析。`app/*.js` 因此可以直接写 `import`/`export`，`app/server.js` 还用了顶层 `await`；想写 CommonJS 就得改用 `.cjs` 扩展名。 |
| <a id="u-299286403b"></a>`$.engines` | object | 1 | 1 个键 | 运行环境约束对象，只有 `node` 一项。 |
| <a id="u-722f264f67"></a>`$.engines.node` | string | 1 | `>=20 <24`×1 | 要求 Node.js 20 到 23：锁定的 `better-sqlite3` 只给 20、22、23 提供编译好的文件，更新的版本要自己编译或装不上。npm 默认只在不满足时给出警告而不阻止安装，`deploy/bootstrap.sh` 也不检查 Node 版本，`deploy/ark-game.service` 直接调用 `/usr/bin/node`。 |
| <a id="u-4cd5d9c849"></a>`$.scripts` | object | 1 | 4 个键 | npm 脚本表，只有 `start` 和 `admin` 两项，没有 build、test、lint 之类的脚本。 |
| <a id="u-d332172001"></a>`$.scripts.start` | string | 1 | `node app/server.js`×1 | `npm start` 执行 `node app/server.js`，启动 Fastify API 进程（默认监听 `127.0.0.1:3010`）。生产环境不经过 npm，由 `deploy/ark-game.service` 的 `ExecStart` 直接运行 `/usr/bin/node /opt/ark-game/app/server.js`。 |
| <a id="u-68ae96c933"></a>`$.scripts.dev` | string | 1 | `node app/dev.js`×1 | `npm run dev` 执行 `node app/dev.js`，在本机同时启动服务端和网页，只用于开发。 |
| <a id="u-5a8238f47e"></a>`$.scripts.admin` | string | 1 | `node app/admin.js`×1 | `npm run admin -- <子命令> [邮箱]` 执行 `node app/admin.js`，即运维命令行，子命令有 `issue-recovery-code`、`revoke-sessions`、`revoke-recovery-codes`、`list-accounts`。它直接读写 `ARK_DB_PATH` 指向的 SQLite 库，README 的「管理命令」一节要求先 `set -a; . /etc/ark-game.env; set +a` 再运行，以保证操作的是线上数据库。 |
| <a id="u-1bbb9c6250"></a>`$.scripts.test` | string | 1 | `node --test test/*.test.mjs`×1 | `npm test`：用 Node 自带的测试运行器执行 `test/` 下的 `*.test.mjs`。 |
| <a id="u-54f497ed0a"></a>`$.dependencies` | object | 1 | 2 个键 | 运行时依赖表，只有 `better-sqlite3` 和 `fastify` 两个包。`deploy/bootstrap.sh` 正是用 `node_modules/` 下这两个目录是否存在来判断要不要执行 `npm ci`。 |
| <a id="u-071111b150"></a>`$.dependencies."better-sqlite3"` | string | 1 | `^11.10.0`×1 | 同步式 SQLite 驱动（原生模块），版本范围 `^11.10.0`，锁文件解析为 11.10.0。只有 `app/db.js` 导入它（`import Database from 'better-sqlite3'`），用来打开 `config.sqlitePath`，设置 WAL、外键和 `busy_timeout`，并执行 `sql/sqlite-schema.sql`。安装时要能拿到对应平台的预编译二进制，否则需要本机编译工具链。 |
| <a id="u-7e42732c53"></a>`$.dependencies.fastify` | string | 1 | `^5.0.0`×1 | HTTP 框架 Fastify，版本范围 `^5.0.0`，锁文件解析为 5.12.10。只有 `app/server.js` 导入它，用来创建应用实例、注册 `/healthz` 和全部 `/api/*` 路由、自定义 JSON 解析器、`onSend` 钩子以及 404/错误处理器。 |

### `test/account.test.mjs` <a id="f-1c8d3be68c"></a>

> 账号测试：用临时数据库核对绑定和重开存档不会多出缘元、签到低保不能靠换存档重复领，以及昵称头像的校验、卡池的分档与概率、大隐藏怎么来、款式概率、磨损分布、特殊款式不自动售卖，以及钢印号的分布、不重复、特殊号、旧号迁移和手动发卡；`npm test` 运行。

- 类型 js · 277 行 · 17,100 字节 · blob `fb0184bd72` · 解析：acorn (module) · 索引单元 101
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`tools/code-style-baseline.json`](#f-e52031e5cc)
- 引用：[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/market.js`](02-backend.md#f-e2b32bc91f)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b9379b3b26"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-124f8f5886"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-cc23dca6e6"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-b74c391c2f"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-a072a3a6e8"></a>L8 | `node:test` | `after, test` | 外部模块 |
| <a id="u-2c04e02820"></a>L9 | `better-sqlite3` | `Database` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-27f79cbbce"></a>L11 | const | `dir` | 本次测试用的临时目录，结束时删除。 |  |
| <a id="u-8261bcf74f"></a>L12 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-b006953c86"></a>L13 | 语句 | `process.env.ARK_FX_ENABLED =` | 测试时关闭汇率请求，不访问外网。 |  |
| <a id="u-73aaa6c5ec"></a>L15 | const | `{ createGuest, deleteGuestAccount, registerAccount, requestDeviceHash }` | 动态导入的账号函数：游客进入、注销、绑定和设备哈希。 |  |
| <a id="u-d537f6c33b"></a>L16 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-352cb8b13a"></a>L17 | const | `{ SERIAL_LOW, TIERS, getCard, getCatalogPayload, getPoolKeys, hiddenCardsOf, lo…` | 导入卡池目录、分档和小号概率相关的函数，以及查一张卡能变成哪些大隐藏的 `hiddenCardsOf`。 |  |
| <a id="u-4b55f52b23"></a>L18 | const | `{ buildPool, draw, givePass, keepSerial, rollFinish, rollHidden, rollSerial, ro…` | 从 `app/draw.js` 取要测的抽卡、发卡和随机函数。 |  |
| <a id="u-2bf50099d7"></a>L19 | const | `{ stopMarket }` | 动态导入的股市停止函数，收尾时调用。 |  |
| <a id="u-1eeece9d28"></a>L20 | const | `{ clearProfile, ownerLabel, saveProfile, sendAvatar }` | 动态导入的昵称头像函数。 |  |
| <a id="u-c48e0bb5d7"></a>L21 | const | `{ claimCheckin, claimRelief, welfareStatus }` | 动态导入的签到、低保函数。 |  |
| <a id="u-a61edc475d"></a>L22 | const | `{ seeded }` | 动态导入的可复现随机源。 |  |
| <a id="u-b695439aac"></a>L24–28 | 语句 | `after(fn)` | 全部测试结束后停掉股市、关数据库并删除临时目录。 |  |
| <a id="u-d841c362fc"></a>L24–28 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2fc43563ed"></a>L30 | 函数 | `request(device)` | 造一个带设备头的假请求，参数是重复 32 次的一个十六进制字符。 | ← [`enter`](#u-a94b66de94) |
| <a id="u-a94b66de94"></a>L31–35 | 函数 | `async enter(device)` | 用指定设备以游客身份进入，返回进入结果、请求和带设备号的会话。 | → [`request`](#u-2fc43563ed)<br>← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-ef025b8648) [`test('新存档隔天照常签到')`](#u-b55a463ab5) [`test('昵称：清理隐藏字符，限制长度，清空后恢复编号')`](#u-2bcc6deb03) [`test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')`](#u-d7327ff802) [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')`](#u-779a5d1c0b) [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')`](#u-c8cffcdefc) …+1 |
| <a id="u-5e081a4dd1"></a>L36 | 函数 | `async stateOf(id)` | 读出并解析某玩家存库的 `state_json`。 | ← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-ef025b8648) [`test('昵称：清理隐藏字符，限制长度，清空后恢复编号')`](#u-2bcc6deb03) |
| <a id="u-9361e6517b"></a>L37 | 函数 | `setBalance(id, balance)` | 直接改库里某玩家的余额。 | ← [`test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')`](#u-ef025b8648) [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')`](#u-779a5d1c0b) [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')`](#u-c8cffcdefc) |
| <a id="u-b400d002e7"></a>L40–46 | 函数 | `jpeg(width, height = width)` | 造一段只有尺寸信息的最小 JPEG，返回 Base64。 | ← [`test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')`](#u-d7327ff802) |
| <a id="u-ef025b8648"></a>L48–69 | 语句 | `test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保')` | 绑定后余额不变；之后同一台设备反复开新存档都是 0 缘元，也不能再签到和领低保；换一台设备照常发新手缘元。 | → [`enter`](#u-a94b66de94) [`stateOf`](#u-5e081a4dd1) [`setBalance`](#u-9361e6517b) |
| <a id="u-19fed4bd88"></a>L48–69 | 回调 | ↳ `async test('绑定账号不改余额；同一台设备再开新存档不再发缘元，也不能重复签到和领低保') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b55a463ab5"></a>L71–80 | 语句 | `test('新存档隔天照常签到')` | 注销后新开的存档当天算签过到，第二天可以照常签到。 | → [`enter`](#u-a94b66de94) |
| <a id="u-2f88534fb7"></a>L71–80 | 回调 | ↳ `async test('新存档隔天照常签到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2bcc6deb03"></a>L82–92 | 语句 | `test('昵称：清理隐藏字符，限制长度，清空后恢复编号')` | 昵称会去掉隐藏字符和多余空白，过长、格式不对、组合符号过多会被拒绝，清空后恢复编号，且不影响余额。 | → [`enter`](#u-a94b66de94) [`stateOf`](#u-5e081a4dd1) |
| <a id="u-63ff3dbb67"></a>L82–92 | 回调 | ↳ `async test('昵称：清理隐藏字符，限制长度，清空后恢复编号') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d7327ff802"></a>L94–110 | 语句 | `test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删')` | 非 JPEG、非正方形、过大和残缺的图片都被拒绝；换头像后旧编号失效；清除资料和删除存档后图片取不到。 | → [`enter`](#u-a94b66de94) [`jpeg`](#u-b400d002e7) |
| <a id="u-cd41059dbf"></a>L94–110 | 回调 | ↳ `async test('头像：只收小的正方形 JPEG，换图换编号，删存档一起删') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f21d623ef0"></a>L96 | 函数 | 　↳ `reply.header()` | 假的响应对象方法，返回自身以便连写。 |  |
| <a id="u-de42d14baf"></a>L96 | 函数 | 　↳ `reply.type()` | 假的响应对象方法，返回自身以便连写。 |  |
| <a id="u-21f39cb87d"></a>L96 | 函数 | 　↳ `reply.send(data)` | 假的响应对象方法，直接返回图片数据供断言。 |  |
| <a id="u-153c6b6bf3"></a>L112–120 | 语句 | `test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')` | 各抽两万次素面磨损，核对单抽平均约 0.645、十连约 0.435，并且两种都出得到极新和极旧的。 | → [`sample`](#u-4129677565) [`mean`](#u-b2758f45dd) |
| <a id="u-9224bab144"></a>L112–120 | 回调 | ↳ `test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4129677565"></a>L114 | 函数 | 　↳ `sample(count)` | 按给定张数抽两万个素面磨损值。 | ← [`test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')`](#u-153c6b6bf3) |
| <a id="u-f3dfa22e94"></a>L114 | 回调 | 　　↳ `Array.from({ length: 20000 }) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2758f45dd"></a>L115 | 函数 | 　↳ `mean(list)` | 求一组数的平均值，用来核对磨损的分布。 | ← [`test('磨损：素面单抽偏旧，连抽成色更好，两种都覆盖全部范围')`](#u-153c6b6bf3) |
| <a id="u-992d678ea4"></a>L115 | 回调 | 　　↳ `list.reduce(fn) callback(sum, value)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a4da98157f"></a>L119 | 回调 | 　↳ `list.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-68376361c4"></a>L119 | 回调 | 　↳ `list.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-d91e8859e4"></a>L119 | 回调 | 　↳ `list.every(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-1d146b9c4b"></a>L122–135 | 语句 | `test('卡池：784 款，按官方星级和阶段分四档，单期池没有的档不参与')` | 核对卡池：784 款都是精一或精二、没有大隐藏，分档符合「6 星和阿米娅占高两档、精二比精一高一档」，卡面不重复；混盒和每一期的权重等于固定概率，没有卡的档为 0。 |  |
| <a id="u-15814f02b7"></a>L122–135 | 回调 | ↳ `test('卡池：784 款，按官方星级和阶段分四档，单期池没有的档不参与') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6b54cefac8"></a>L125 | 回调 | 　↳ `all.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-2be32d2bd3"></a>L127 | 回调 | 　↳ `all.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-d54f04c79a"></a>L128 | 回调 | 　↳ `all.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3f878872e7"></a>L130 | 回调 | 　↳ `all.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-4731182b96"></a>L133 | 回调 | 　↳ `weights.forEach(fn) callback(weight, tier)` | （内联小回调） |  |
| <a id="u-b170f519b1"></a>L137–155 | 语句 | `test('大隐藏：只从 6 星干员和阿米娅的精二变来，红色和棱彩各半，早先发过的都还查得到')` | 核对大隐藏：278 张都有卡面和立绘，其中 270 张还能产出；对每款卡用固定的随机数调 `rollHidden`，只有 6 星和阿米娅的精二会变，红色和棱彩各半，红色的都是默认款式，棱彩的有默认款式和第 4 种，能变出的正好是那 270 张。 |  |
| <a id="u-ea56a6485d"></a>L137–155 | 回调 | ↳ `test('大隐藏：只从 6 星干员和阿米娅的精二变来，红色和棱彩各半，早先发过的都还查得到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c514faef79"></a>L139 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-fc864f6da1"></a>L141 | 回调 | 　↳ `hidden.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-a4676953e6"></a>L143 | 回调 | 　↳ `hidden.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-95eb2db359"></a>L147 | 回调 | 　↳ `[0, 0.49, 0.51, 0.99].map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-24f92ed860"></a>L151 | 回调 | 　↳ `got.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-0a4c1c0082"></a>L152 | 回调 | 　↳ `got.forEach(fn) callback(one)` | （内联小回调） |  |
| <a id="u-ddfea0cad8"></a>L154 | 回调 | 　↳ `drawable.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-15a8fdfec2"></a>L157–173 | 语句 | `test('特殊款式：约一成概率，现有的几种均等，磨损偏低且不超过 50%')` | 核对 `rollFinish` 和 `rollWear`：每档约一成出特殊款式，`finishKindsOf` 给出的几种均等、取消了的不会出现，随机数的边界值对得上；红色大隐藏没有特殊款式，总是 0；特殊款式不管单抽连抽，磨损都不超过 50%，平均约 20%。 | → [`share`](#u-a404a65fd9) |
| <a id="u-a510e430a7"></a>L157–173 | 回调 | ↳ `test('特殊款式：约一成概率，现有的几种均等，磨损偏低且不超过 50%') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b84084d8e5"></a>L160 | 回调 | 　↳ `[0, 0.05, 0.0999999, 0.5].every(fn) callback(unit)` | （内联小回调） |  |
| <a id="u-1de742dd9c"></a>L162 | 回调 | 　↳ `Array.from({ length: 40000 }) callback()` | （内联小回调） |  |
| <a id="u-a404a65fd9"></a>L163 | 函数 | 　↳ `share(finish)` | 某个款式在样本里占的比例。 | ← [`test('特殊款式：约一成概率，现有的几种均等，磨损偏低且不超过 50%')`](#u-15a8fdfec2) |
| <a id="u-a38e94d266"></a>L163 | 回调 | 　　↳ `styles.filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c7f931315a"></a>L166 | 回调 | 　↳ `[0, 0.0999999, 0.1, 0.999999].map(fn) callback(unit)` | （内联小回调） |  |
| <a id="u-a2fc55bdfc"></a>L169 | 回调 | 　↳ `Array.from({ length: 20000 }) callback()` | （内联小回调） |  |
| <a id="u-12a32a3708"></a>L170 | 回调 | 　↳ `wears.every(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-c75556fee9"></a>L170 | 回调 | 　↳ `wears.some(fn) callback(wear)` | （内联小回调） |  |
| <a id="u-c418466be5"></a>L171 | 回调 | 　↳ `wears.reduce(fn) callback(sum, wear)` | （内联小回调） |  |
| <a id="u-779a5d1c0b"></a>L175–191 | 语句 | `test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')` | 真实抽 1000 张并打开全部分档的自动售卖：每张都记有 0–4 的款式，素面全部卖掉，特殊款式和大隐藏全部留下、受保护且磨损不超过 0.5，数量在合理范围内。 | → [`enter`](#u-a94b66de94) [`setBalance`](#u-9361e6517b) [`isSpecial`](#u-8a255992ce) |
| <a id="u-9e8ae3916b"></a>L175–191 | 回调 | ↳ `async test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3ed7b61461"></a>L179 | 回调 | 　↳ `TIERS.map(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-8a255992ce"></a>L182 | 函数 | 　↳ `isSpecial(item)` | 是不是特殊款式或大隐藏。 | ← [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖')`](#u-779a5d1c0b) |
| <a id="u-49d687bd52"></a>L183 | 回调 | 　↳ `results.filter(fn) callback({ drawn })` | （内联小回调） |  |
| <a id="u-dc63c90809"></a>L193–214 | 语句 | `test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到')` | 核对 `rollSerial`：两端能取到 0 和 9999，素面从 100 起，小号份额的分界正确；再按一成特殊款式均匀取样二十万次，和 1.25 次方曲线误差在 2% 内，并且每一百个号的概率逐段变大。 | → [`below`](#u-c22b6b0295) |
| <a id="u-9b170ed613"></a>L193–214 | 回调 | ↳ `test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c22b6b0295"></a>L210 | 函数 | 　↳ `below(n)` | 小于 n 的钢印号的概率之和。 | ← [`test('钢印号：越小越难出，小号只给特殊款式，两端都抽得到')`](#u-dc63c90809) |
| <a id="u-322f23dcc1"></a>L210 | 回调 | 　　↳ `chance.slice(0, n).reduce(fn) callback(sum, value)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9de5e0cc65"></a>L212 | 回调 | 　↳ `Array.from({ length: 100 }) callback(_, index)` | （内联小回调） |  |
| <a id="u-00ca083b24"></a>L213 | 回调 | 　↳ `blocks.every(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-c8cffcdefc"></a>L216–238 | 语句 | `test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')` | 把某期每款卡和它们能变成的大隐藏的 100–8999 都标成已发，再抽 8000 张：同款没有重复，每张都记进 `pass_stamps`，标过的号和 0 都没出现，小号都是受保护的特殊款式或大隐藏，四位数快发完后出现五位数。 | → [`enter`](#u-a94b66de94) [`setBalance`](#u-9361e6517b) |
| <a id="u-c9f5c00cf6"></a>L216–238 | 回调 | ↳ `async test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4b16c35549"></a>L222 | 回调 | 　↳ `getPoolKeys(series).flatMap(fn) callback(key)` | （内联小回调） |  |
| <a id="u-630c5dda8d"></a>L222 | 回调 | 　　↳ `hiddenCardsOf(getCard(key)).map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-81d3e0577e"></a>L230 | 回调 | 　↳ `results.map(fn) callback(result)` | （内联小回调） |  |
| <a id="u-da0bb8e794"></a>L232 | 回调 | 　↳ `drawn.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ab3ce8e05d"></a>L234 | 回调 | 　↳ `drawn.every(fn) callback({ serial_number: serial })` | （内联小回调） |  |
| <a id="u-5b87ba7cb0"></a>L235 | 回调 | 　↳ `drawn.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d348b7b726"></a>L236 | 回调 | 　↳ `low.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f890a08c08"></a>L237 | 回调 | 　↳ `drawn.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-c38c833624"></a>L240–244 | 语句 | `test('钢印号：0 不会抽到，有特殊含义的号十次只留一次')` | 核对 `keepSerial`：0 一律不要，520、1314、叠号和顺子按 0.1 的界线留下，普通号和五位数都要。 |  |
| <a id="u-4f5384c606"></a>L240–244 | 回调 | ↳ `test('钢印号：0 不会抽到，有特殊含义的号十次只留一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b25582af44"></a>L241 | 回调 | 　↳ `[0, 0.05, 0.99].some(fn) callback(unit)` | （内联小回调） |  |
| <a id="u-dd31c86e6a"></a>L246–262 | 语句 | `test('手动发卡：可以发 0000，同一款的同一个号只能发一次')` | 核对 `givePass`：能发 0000，红色大隐藏发出来是默认款式，棱彩的不指定就是第 4 种；不改缘元和抽数，图鉴和持有数跟着更新；同款同号再发、款式不对、卡号不对、玩家不存在都报错，失败的不占号。 | → [`enter`](#u-a94b66de94) |
| <a id="u-05a50895da"></a>L246–262 | 回调 | ↳ `async test('手动发卡：可以发 0000，同一款的同一个号只能发一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6fc08e5519"></a>L264–277 | 语句 | `test('钢印号：改成随机之前按顺序发的号只搬一次')` | 用带旧 `pass_serials` 的临时库执行表结构脚本：旧号 1 到 `last_serial` 搬进 `pass_stamps`，再执行一次不会重复搬。 | → [`stamps`](#u-578af411fb) |
| <a id="u-3842c85263"></a>L264–277 | 回调 | ↳ `test('钢印号：改成随机之前按顺序发的号只搬一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-578af411fb"></a>L271 | 函数 | 　↳ `stamps()` | 列出临时库里 `pass_stamps` 的全部记录，写成「卡面键#号」。 | ← [`test('钢印号：改成随机之前按顺序发的号只搬一次')`](#u-6fc08e5519) |
| <a id="u-f17e3cf528"></a>L271 | 回调 | 　　↳ `db.prepare("SELECT card_key \|\| '#' \|\| serial AS s FROM pass…(row)` | （与所在语句同范围，说明见其上级） |  |

### `test/code-style.test.mjs` <a id="f-3020246dc4"></a>

> 代码行数规范的测试：检查整个仓库，并验证检查器能拦住超行数、删空行、并行、超长行和放宽旧账。

- 类型 js · 72 行 · 2,973 字节 · blob `1026520124` · 解析：acorn (module) · 索引单元 23
- 被引用：[`tools/code-style.mjs`](#f-3cfa920ff2)
- 引用：[`tools/code-style.mjs`](#f-3cfa920ff2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d9e410ab04"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-3804064942"></a>L5 | `node:test` | `test` | 外部模块 |
| <a id="u-bf3782b57d"></a>L6 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-9b77392f36"></a>L7 | `../tools/code-style.mjs` | `checkFile, loosened, measure, report` | [`tools/code-style.mjs`](#f-3cfa920ff2) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e176586b26"></a>L10 | 函数 | `normal(total)` | 造一份排版正常的假代码：共 `total` 行，每 10 行里 9 行语句、1 行空行，返回行数组。 | ← [`test('检查器：400 行通过，401 行不通过')`](#u-10e5180adb) [`test('检查器：旧文件只许减、不许增')`](#u-138e6cece2) [`test('检查器：拦住删空行')`](#u-4b20cf55a0) [`test('检查器：正常删代码时，跟着少的空行不算')`](#u-ec586e580d) [`test('检查器：拦住并行和超长行')`](#u-aae651d2f6) [`test('检查器：旧文件原有的违规行不报，只指出新增的')`](#u-0420d94966) |
| <a id="u-1e24d40511"></a>L10 | 回调 | ↳ `Array.from({ length: total }) callback(_, i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5d999d4cd3"></a>L11 | 函数 | `js(lines)` | 把行数组拼成 `a.js` 的内容，交给 `measure` 得到度量结果。 | → [`measure`](#u-d3b2fe8951)<br>← [`test('检查器：400 行通过，401 行不通过')`](#u-10e5180adb) [`test('检查器：旧文件只许减、不许增')`](#u-138e6cece2) [`test('检查器：拦住删空行')`](#u-4b20cf55a0) [`test('检查器：正常删代码时，跟着少的空行不算')`](#u-ec586e580d) [`test('检查器：拦住并行和超长行')`](#u-aae651d2f6) [`test('检查器：旧文件原有的违规行不报，只指出新增的')`](#u-0420d94966) |
| <a id="u-9e9aac4982"></a>L13–19 | 语句 | `test('单文件不超过 400 行，没有压缩排版')` | 对整个仓库调用 `report`；有问题就抛错，并把 `error.stack` 换成说明文字，失败时只输出原因、不带调用栈。 | → [`report`](#u-600ed1df63) |
| <a id="u-b9ed982fed"></a>L13–19 | 回调 | ↳ `test('单文件不超过 400 行，没有压缩排版') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-10e5180adb"></a>L21–24 | 语句 | `test('检查器：400 行通过，401 行不通过')` | 排版正常的 400 行文件没有问题，401 行报超出 1 行。 | → [`checkFile`](#u-4235bcbb8f) [`js`](#u-5d999d4cd3) [`normal`](#u-e176586b26) |
| <a id="u-c5c9fdaf73"></a>L21–24 | 回调 | ↳ `test('检查器：400 行通过，401 行不通过') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-138e6cece2"></a>L26–29 | 语句 | `test('检查器：旧文件只许减、不许增')` | 记录为 500 行的旧文件，500 行通过，501 行报「不许增」。 | → [`checkFile`](#u-4235bcbb8f) [`js`](#u-5d999d4cd3) [`normal`](#u-e176586b26) |
| <a id="u-76f527e907"></a>L26–29 | 回调 | ↳ `test('检查器：旧文件只许减、不许增') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4b20cf55a0"></a>L31–39 | 语句 | `test('检查器：拦住删空行')` | 删光空行报占比 0%；把一个空行换成代码、总行数不变，也会报少了 1 个空行。 | → [`js`](#u-5d999d4cd3) [`normal`](#u-e176586b26) [`checkFile`](#u-4235bcbb8f) |
| <a id="u-556d49db2b"></a>L31–39 | 回调 | ↳ `test('检查器：拦住删空行') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ec586e580d"></a>L41–45 | 语句 | `test('检查器：正常删代码时，跟着少的空行不算')` | 连同所带空行删掉 10 行代码，不算凑行数。 | → [`normal`](#u-e176586b26) [`checkFile`](#u-4235bcbb8f) [`js`](#u-5d999d4cd3) |
| <a id="u-f7a74863af"></a>L41–45 | 回调 | ↳ `test('检查器：正常删代码时，跟着少的空行不算') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aae651d2f6"></a>L47–56 | 语句 | `test('检查器：拦住并行和超长行')` | 能指出挤了多条语句的行和超过 160 字符的行；`for` 括号里和字符串里的分号不误报。 | → [`normal`](#u-e176586b26) [`checkFile`](#u-4235bcbb8f) [`js`](#u-5d999d4cd3) |
| <a id="u-4bdbc8ecc3"></a>L47–56 | 回调 | ↳ `test('检查器：拦住并行和超长行') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0420d94966"></a>L58–66 | 语句 | `test('检查器：旧文件原有的违规行不报，只指出新增的')` | 旧文件原有的违规行不报；再加一行时，说明里只指出新增的那一行。 | → [`normal`](#u-e176586b26) [`js`](#u-5d999d4cd3) [`checkFile`](#u-4235bcbb8f) |
| <a id="u-2fc699d249"></a>L58–66 | 回调 | ↳ `test('检查器：旧文件原有的违规行不报，只指出新增的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cfd6f9222a"></a>L68–72 | 语句 | `test('检查器：旧账只能收紧，不能放宽')` | `loosened` 对收紧的记录不报，对调高行数、调低空行占比、新增条目各报一条。 | → [`loosened`](#u-fc99936927) |
| <a id="u-f515c9b1fa"></a>L68–72 | 回调 | ↳ `test('检查器：旧账只能收紧，不能放宽') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/dev.test.mjs` <a id="f-74e3acff70"></a>

> 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面（含两个新玩法页引用的文件）、图片、图标、接口转发、登录状态和越界路径；`npm test` 运行。

- 类型 js · 124 行 · 5,838 字节 · blob `09d499e6d4` · 解析：acorn (module) · 索引单元 39
- 被引用：[`tools/code-style-baseline.json`](#f-e52031e5cc)
- 引用：[`app/dev.js`](02-backend.md#f-533c6ec596)、[`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3af76ddb75"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-f406c82533"></a>L5 | `node:child_process` | `spawn` | 外部模块 |
| <a id="u-70226c6985"></a>L6 | `node:events` | `once` | 外部模块 |
| <a id="u-39d091e9cc"></a>L7 | `node:fs` | `fs` | 外部模块 |
| <a id="u-a788da4e42"></a>L8 | `node:http` | `http` | 外部模块 |
| <a id="u-ae48e76b49"></a>L9 | `node:net` | `net` | 外部模块 |
| <a id="u-0157db93d2"></a>L10 | `node:os` | `os` | 外部模块 |
| <a id="u-fb83408470"></a>L11 | `node:path` | `path` | 外部模块 |
| <a id="u-74f272bfdf"></a>L12 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c6cea426d4"></a>L14 | const | `root` | 测试用的临时目录，放数据库，结束时删除。 |  |
| <a id="u-b0d543a924"></a>L15–22 | 函数 | `async freePort()` | 向系统要一个空闲端口：临时监听一下，记下端口号再关掉。 | ← [`[api, web]`](#u-c5ea39153b) |
| <a id="u-c5ea39153b"></a>L23 | const | `[api, web]` | 服务端和网页各用一个空闲端口，不会和正在运行的预览冲突。 | → [`freePort`](#u-b0d543a924) |
| <a id="u-d60849d3ec"></a>L24–27 | const | `child` | 启动 `app/dev.js` 子进程，端口和数据库都用临时的，不查汇率。 |  |
| <a id="u-3bb2d34e1f"></a>L28–32 | 语句 | `after(fn)` | 结束时停掉子进程，等它退出后删除临时目录。 |  |
| <a id="u-04effc934d"></a>L28–32 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7367518c1a"></a>L33–36 | 语句 | `Promise.race([ new Promise((resolve) => child.stdout…)` | 等子进程打印出网址再开始测试；提前退出就报错。 |  |
| <a id="u-0aa824b36b"></a>L34 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-e612e54225"></a>L34 | 回调 | 　↳ `child.stdout.on('data') callback(text)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bfeaad09b5"></a>L35 | 回调 | ↳ `once(child, 'exit').then(fn) callback()` | （内联小回调） |  |
| <a id="u-bbc9878bde"></a>L39–45 | 函数 | `async get(url, options = {})` | 发一个请求并收完响应，返回状态码、响应头和内容。不用 `fetch`，因为它会先化简路径里的 `..`。 | ← [`test('打开根路径跳到游戏，页面和图片都能取到')`](#u-5d7dda488f) [`test('页面引用的图标都在，浏览器自己要的 favicon.ico 也有')`](#u-28a74a8a83) [`test('农庄页有没有斜杠都能打开，图片能取到')`](#u-a938767078) [`test('两个新玩法的页面能打开，引用的脚本和样式都在')`](#u-33da206210) [`test('接口转发到服务端，登录状态能带上')`](#u-ff05011404) [`post`](#u-808d885bb7) …+1 |
| <a id="u-723b80d374"></a>L46 | const | `HOME` | 游戏页面的路径。 |  |
| <a id="u-5d7dda488f"></a>L48–59 | 语句 | `test('打开根路径跳到游戏，页面和图片都能取到')` | 核对根路径跳转到游戏页面，页面和图片都是 200，`Content-Type` 正确。 | → [`get`](#u-bbc9878bde) |
| <a id="u-f395e7a854"></a>L48–59 | 回调 | ↳ `async test('打开根路径跳到游戏，页面和图片都能取到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-28a74a8a83"></a>L61–78 | 语句 | `test('页面引用的图标都在，浏览器自己要的 favicon.ico 也有')` | 核对五个页面和安装清单引用的图标都能取到、类型是 PNG，`/favicon.ico` 能跳到现有图标。 | → [`get`](#u-bbc9878bde) [`add`](#u-ecba69b0ba) |
| <a id="u-1860dde7c4"></a>L61–78 | 回调 | ↳ `async test('页面引用的图标都在，浏览器自己要的 favicon.ico 也有') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ecba69b0ba"></a>L66 | 函数 | 　↳ `add(from, list)` | 把一组图标地址按所在页面换成完整路径，放进待查的集合。 | ← [`test('页面引用的图标都在，浏览器自己要的 favicon.ico 也有')`](#u-28a74a8a83) |
| <a id="u-316220f1ab"></a>L66 | 回调 | 　　↳ `list.forEach(fn) callback(url)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5cd2c8a540"></a>L68 | 回调 | 　↳ `` [...String((await get(`${HOME}${page}`)).body).matchAll(/<l…([, url]) `` | （内联小回调） |  |
| <a id="u-86eed1b7d5"></a>L72 | 回调 | 　↳ `` JSON.parse((await get(`${HOME}manifest.webmanifest`)).body)…(icon) `` | （内联小回调） |  |
| <a id="u-a938767078"></a>L80–89 | 语句 | `test('农庄页有没有斜杠都能打开，图片能取到')` | 不带末尾斜杠的 `farm` 会 301 到 `farm/`，带斜杠的返回农庄页，页里的图片也能取到。 | → [`get`](#u-bbc9878bde) |
| <a id="u-608f4d2311"></a>L80–89 | 回调 | ↳ `async test('农庄页有没有斜杠都能打开，图片能取到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-33da206210"></a>L91–99 | 语句 | `test('两个新玩法的页面能打开，引用的脚本和样式都在')` | 打开九宫对弈和残响远征的网页，核对它们引用的每个脚本和样式都能取到。 | → [`get`](#u-bbc9878bde) |
| <a id="u-5fa03bebaf"></a>L91–99 | 回调 | ↳ `async test('两个新玩法的页面能打开，引用的脚本和样式都在') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-81fd82eb34"></a>L95 | 回调 | 　↳ `[...String(page.body).matchAll(/(?:src\|href)="([^"]+\.(?:cs…([, url])` | （内联小回调） |  |
| <a id="u-ff05011404"></a>L101–116 | 语句 | `test('接口转发到服务端，登录状态能带上')` | 核对目录接口能取到，游客登录后带着 Cookie 能读存档；玩法摘要没登录时是 401，登录后返回两个玩法。 | → [`get`](#u-bbc9878bde) [`post`](#u-808d885bb7) |
| <a id="u-5f9632c9fd"></a>L101–116 | 回调 | ↳ `async test('接口转发到服务端，登录状态能带上') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-808d885bb7"></a>L105 | 函数 | 　↳ `post(name, headers = {})` | 带设备号向接口发一个空的 POST 请求。 | → [`get`](#u-bbc9878bde)<br>← [`test('接口转发到服务端，登录状态能带上')`](#u-ff05011404) |
| <a id="u-d2a1492378"></a>L118–124 | 语句 | `test('走不出 public 目录，奇怪的路径也不会让它停掉')` | 核对各种越界路径、点开头的文件和目录都是 404，解码失败是 400，之后服务仍然正常。 | → [`get`](#u-bbc9878bde) |
| <a id="u-bc63156600"></a>L118–124 | 回调 | ↳ `async test('走不出 public 目录，奇怪的路径也不会让它停掉') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/duel-arena.test.mjs` <a id="f-979e29991e"></a>

> 九宫对弈擂台的测试：挑对手、陪练、积分、守阵胜负、次数、赛季更替和奖励期限、榜单、资料缓存。

- 类型 js · 273 行 · 14,108 字节 · blob `0e693835a7` · 解析：acorn (module) · 索引单元 70
- 引用：[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/duel/arena.js`](02-backend.md#f-1c919fc4be)、[`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`test/duel-lab.mjs`](#f-a28a634870)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3192bcd9d1"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-397fa549d0"></a>L5 | `node:child_process` | `execFileSync` | 外部模块 |
| <a id="u-e502888ad8"></a>L6 | `node:test` | `after, beforeEach, test` | 外部模块 |
| <a id="u-6083bbfd35"></a>L7 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-ae1dfe6daa"></a>L8–10 | `./duel-lab.mjs` | `DAY, LOAN, MONDAY, addPlayer, balanceOf, cleanUp, lastMove, one, play, playOut, query, start, status` | [`test/duel-lab.mjs`](#f-a28a634870) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2fdf2a953d"></a>L12 | const | `{ pointsChange }` | 被测的积分计算函数。 |  |
| <a id="u-bbcb90f4e8"></a>L13 | const | `{ deleteGuestAccount }` | 导入游客注销函数，用于验证注销后榜单和对手里不再出现。 |  |
| <a id="u-88eafd8cb4"></a>L14 | const | `{ runMaintenance }` | 导入清理函数，用于验证奖励比记账先过期。 |  |
| <a id="u-7617bb3204"></a>L15 | const | `{ saveProfile }` | 导入改资料函数，用于验证改名后缓存失效。 |  |
| <a id="u-e699a17bc6"></a>L17 | 语句 | `after(cleanUp)` | 全部测完后关库并删掉临时目录。 |  |
| <a id="u-b6afeb6b39"></a>L18–21 | 语句 | `beforeEach(fn)` | 每条测试前清空玩家和发奖记录，互不影响。 |  |
| <a id="u-a5fbde9ae7"></a>L18–21 | 回调 | ↳ `async beforeEach(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7117677b3f"></a>L23 | const | `NEXT_WEEK` | 测试用的下一周周一中午。 |  |
| <a id="u-16c45e9447"></a>L24 | 函数 | `async pointsOf(id)` | 直接从库里读一位玩家的擂台积分。 | ← [`test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0')`](#u-37ff8a418b) [`test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励')`](#u-9f4cc688ba) |
| <a id="u-d024152491"></a>L25 | 函数 | `setPoints(id, points)` | 直接改一位玩家的擂台积分。 | ← [`defender`](#u-dcc79736c0) [`test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0')`](#u-37ff8a418b) [`test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励')`](#u-9f4cc688ba) [`test('榜单：只列打过的，前 50 加自己的名次')`](#u-7caf371183) [`test('跨周下完的擂台局：结算时先发掉没领的赛季奖励，重发和重进都看得到，不会再发一次')`](#u-7ff31099bb) |
| <a id="u-879e696cd2"></a>L26 | 函数 | `async offersOf(me, now = MONDAY, body = {})` | 取一位玩家当前的三位对手。 | ← [`fight`](#u-13baeed27c) [`test('没有别的玩家时全是陪练，并且标明')`](#u-38e4d8f810) [`test('挑积分接近的玩家，不够才用陪练补；没设守阵的不会被挑到')`](#u-b08b442b6d) [`test('同一对手一天两次，第二天恢复；旧的对手编号不能再用')`](#u-2e87ff07a0) [`test('对手撤了守阵或注销后换一批；开打以后不受影响')`](#u-680ebcc810) [`test('赛季奖励没领就开打，会先自动发；隔几周再来也还在；同一设备只发一次')`](#u-865032d2f6) …+3 |
| <a id="u-dcc79736c0"></a>L29–34 | 函数 | `async defender(id, points = 1000, more = {})` | 建一位玩家并设好守阵和积分。 | → [`addPlayer`](#u-7b26920f63) [`setPoints`](#u-d024152491)<br>← [`test('没有别的玩家时全是陪练，并且标明')`](#u-38e4d8f810) [`test('挑积分接近的玩家，不够才用陪练补；没设守阵的不会被挑到')`](#u-b08b442b6d) [`test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0')`](#u-37ff8a418b) [`test('同一对手一天两次，第二天恢复；旧的对手编号不能再用')`](#u-2e87ff07a0) [`test('对手撤了守阵或注销后换一批；开打以后不受影响')`](#u-680ebcc810) [`test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励')`](#u-9f4cc688ba) …+3 |
| <a id="u-13baeed27c"></a>L37–40 | 函数 | `async fight(me, outcome, now = MONDAY, wanted = () => true)` | 挑第一位符合条件的对手，把这局直接下到指定结果。 | → [`offersOf`](#u-879e696cd2) [`playOut`](#u-cc13fcc298)<br>← [`test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0')`](#u-37ff8a418b) [`test('同一对手一天两次，第二天恢复；旧的对手编号不能再用')`](#u-2e87ff07a0) [`test('奖励：每天前 5 胜各 20，第二天重新算')`](#u-b79a626201) [`test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励')`](#u-9f4cc688ba) [`test('赛季奖励没领就开打，会先自动发；隔几周再来也还在；同一设备只发一次')`](#u-865032d2f6) [`test('榜单：只列打过的，前 50 加自己的名次')`](#u-7caf371183) …+3 |
| <a id="u-2fef605078"></a>L37 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-38e4d8f810"></a>L42–51 | 语句 | `test('没有别的玩家时全是陪练，并且标明')` | 只有自己时三位都是陪练，名字和 bot 字段都标明，不刷新就不换，开局后也标着。 | → [`defender`](#u-dcc79736c0) [`offersOf`](#u-879e696cd2) [`start`](#u-4f4747db25) |
| <a id="u-0d19a1621f"></a>L42–51 | 回调 | ↳ `async test('没有别的玩家时全是陪练，并且标明') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1f4e7ed622"></a>L46 | 回调 | 　↳ `offers.every(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-1aacc9ca36"></a>L47 | 回调 | 　↳ `offers.map(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-b08b442b6d"></a>L53–66 | 语句 | `test('挑积分接近的玩家，不够才用陪练补；没设守阵的不会被挑到')` | 优先挑有守阵、积分接近的玩家，不够用陪练补；返回里没有玩家编号，积分差很多的不会被挑到。 | → [`addPlayer`](#u-7b26920f63) [`defender`](#u-dcc79736c0) [`offersOf`](#u-879e696cd2) |
| <a id="u-bcc543aedc"></a>L53–66 | 回调 | ↳ `async test('挑积分接近的玩家，不够才用陪练补；没设守阵的不会被挑到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-96bbf77d99"></a>L59 | 回调 | 　↳ `offers.map(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-6caaeb9cd9"></a>L60 | 回调 | 　↳ `offers.slice(0, 2).map(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-36aea69d82"></a>L65 | 回调 | 　↳ `near.every(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-4df2153ed6"></a>L68–74 | 语句 | `test('积分：赢加输扣；对手越强赢得越多；打陪练只算一半')` | `pointsChange` 的加减、随对手强弱的变化、陪练减半和上下限。 |  |
| <a id="u-f9db422ab1"></a>L68–74 | 回调 | ↳ `test('积分：赢加输扣；对手越强赢得越多；打陪练只算一半') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-991b0bfcdb"></a>L69 | 回调 | 　↳ `['win', 'lose'].map(fn) callback(outcome)` | （内联小回调） |  |
| <a id="u-37ff8a418b"></a>L76–97 | 语句 | `test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0')` | 打赢、打输，以及张数一样按最后翻子算时，双方积分和守阵胜负都对；分数不低于 0，换周后守阵胜负清零。 | → [`addPlayer`](#u-7b26920f63) [`defender`](#u-dcc79736c0) [`fight`](#u-13baeed27c) [`pointsOf`](#u-16c45e9447) [`guardOf`](#u-6d0f7350af) [`setPoints`](#u-d024152491) |
| <a id="u-75bd409041"></a>L76–97 | 回调 | ↳ `async test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e50cd6232c"></a>L79 | 函数 | 　↳ `real(offer)` | 这位对手是真玩家，不是陪练。 |  |
| <a id="u-6d0f7350af"></a>L89 | 函数 | 　↳ `async guardOf(now)` | 取守方大厅里的守阵守住和失守次数。 | ← [`test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0')`](#u-37ff8a418b) |
| <a id="u-2e87ff07a0"></a>L99–109 | 语句 | `test('同一对手一天两次，第二天恢复；旧的对手编号不能再用')` | 旧编号失效、剩余次数减少、打满两次后不再出现、第二天恢复。 | → [`addPlayer`](#u-7b26920f63) [`defender`](#u-dcc79736c0) [`fight`](#u-13baeed27c) [`start`](#u-4f4747db25) [`status`](#u-f24c0a4c03) [`offersOf`](#u-879e696cd2) |
| <a id="u-0bd1f892be"></a>L99–109 | 回调 | ↳ `async test('同一对手一天两次，第二天恢复；旧的对手编号不能再用') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3650be03b4"></a>L102 | 函数 | 　↳ `real(offer)` | 这位对手是真玩家，不是陪练。 |  |
| <a id="u-3d12d53c30"></a>L107 | 回调 | 　↳ `(await offersOf(me)).every(fn) callback(one)` | （内联小回调） |  |
| <a id="u-680ebcc810"></a>L111–126 | 语句 | `test('对手撤了守阵或注销后换一批；开打以后不受影响')` | 对手撤了守阵就不能开打并换人；开打后对手注销，这局仍能认输结算。 | → [`addPlayer`](#u-7b26920f63) [`defender`](#u-dcc79736c0) [`offersOf`](#u-879e696cd2) [`start`](#u-4f4747db25) [`status`](#u-f24c0a4c03) |
| <a id="u-ef611368cf"></a>L111–126 | 回调 | ↳ `async test('对手撤了守阵或注销后换一批；开打以后不受影响') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9944cdb95a"></a>L114 | 回调 | 　↳ `(await offersOf(me)).find(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-23107c3496"></a>L117 | 回调 | 　↳ `(await offersOf(me)).every(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-fedaaa1215"></a>L120 | 回调 | 　↳ `(await offersOf(me, MONDAY, { refresh: true })).find(fn) ca…(offer)` | （内联小回调） |  |
| <a id="u-b79a626201"></a>L128–135 | 语句 | `test('奖励：每天前 5 胜各 20，第二天重新算')` | 连赢六局只有前五局有缘元，第二天重新算。 | → [`addPlayer`](#u-7b26920f63) [`fight`](#u-13baeed27c) |
| <a id="u-14aa555a17"></a>L128–135 | 回调 | ↳ `async test('奖励：每天前 5 胜各 20，第二天重新算') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9f4cc688ba"></a>L137–154 | 语句 | `test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励')` | 换周后积分收一半、战绩清零、打过的人有奖励且并发领取只到账一次，没打过的没有奖励。 | → [`addPlayer`](#u-7b26920f63) [`fight`](#u-13baeed27c) [`setPoints`](#u-d024152491) [`defender`](#u-dcc79736c0) [`pointsOf`](#u-16c45e9447) [`balanceOf`](#u-c82fdd9cfe) |
| <a id="u-20082b9c07"></a>L137–154 | 回调 | ↳ `async test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-feb4d0d35d"></a>L152 | 回调 | 　↳ `claims.map(fn) callback(claim)` | （内联小回调） |  |
| <a id="u-865032d2f6"></a>L156–170 | 语句 | `test('赛季奖励没领就开打，会先自动发；隔几周再来也还在；同一设备只发一次')` | 没领的奖励隔几周仍在，开打擂台时自动发；同一台设备换存档再领到账 0。 | → [`addPlayer`](#u-7b26920f63) [`fight`](#u-13baeed27c) [`defender`](#u-dcc79736c0) [`offersOf`](#u-879e696cd2) [`start`](#u-4f4747db25) |
| <a id="u-a09a5de602"></a>L156–170 | 回调 | ↳ `async test('赛季奖励没领就开打，会先自动发；隔几周再来也还在；同一设备只发一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7caf371183"></a>L172–187 | 语句 | `test('榜单：只列打过的，前 50 加自己的名次')` | 榜单只有前 50、不含玩家编号；榜外的自己有名次，没打过的名次是 null。 | → [`addPlayer`](#u-7b26920f63) [`fight`](#u-13baeed27c) [`setPoints`](#u-d024152491) |
| <a id="u-40d7fbf025"></a>L172–187 | 回调 | ↳ `async test('榜单：只列打过的，前 50 加自己的名次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ddb68c0bf3"></a>L184 | 回调 | 　↳ `rank.list.some(fn) callback(row)` | （内联小回调） |  |
| <a id="u-7ff31099bb"></a>L189–209 | 语句 | `test('跨周下完的擂台局：结算时先发掉没领的赛季奖励，重发和重进都看得到，不会再发一次')` | 跨周结算时自动发掉没领的奖励并写进结果，重发和重进都看得到，下一周只剩新的一份。 | → [`addPlayer`](#u-7b26920f63) [`fight`](#u-13baeed27c) [`setPoints`](#u-d024152491) [`start`](#u-4f4747db25) [`offersOf`](#u-879e696cd2) [`lastMove`](#u-96b3628242) …+1 |
| <a id="u-53bfaa5a8e"></a>L189–209 | 回调 | ↳ `async test('跨周下完的擂台局：结算时先发掉没领的赛季奖励，重发和重进都看得到，不会再发一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6911f2bb82"></a>L211–224 | 语句 | `test('赛季奖励在赛季结束 30 天后过期，早于记账清理，换存档领不到第二份')` | 到期前后各查一次大厅、一行字和领奖；记账还没清时同设备第二个账号领到 0。 | → [`addPlayer`](#u-7b26920f63) [`fight`](#u-13baeed27c) [`status`](#u-f24c0a4c03) |
| <a id="u-bba7319522"></a>L211–224 | 回调 | ↳ `async test('赛季奖励在赛季结束 30 天后过期，早于记账清理，换存档领不到第二份') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5d5b8190c2"></a>L226–243 | 语句 | `test('大厅不读别人的存档；换对手和榜单热了以后也不读')` | 把别人的存档弄坏，验证大厅不受影响，榜单和换对手取过一次后也不再解析。 | → [`addPlayer`](#u-7b26920f63) [`fight`](#u-13baeed27c) [`defender`](#u-dcc79736c0) [`breakSaves`](#u-cd39889ce9) [`mend`](#u-20c43b6d91) [`offersOf`](#u-879e696cd2) |
| <a id="u-db85249831"></a>L226–243 | 回调 | ↳ `async test('大厅不读别人的存档；换对手和榜单热了以后也不读') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cd39889ce9"></a>L231 | 函数 | 　↳ `breakSaves()` | 把守方的存档改成坏的 JSON，一解析就报错。 | ← [`test('大厅不读别人的存档；换对手和榜单热了以后也不读')`](#u-5d5b8190c2) |
| <a id="u-20c43b6d91"></a>L232 | 函数 | 　↳ `mend()` | 把弄坏的存档改回来。 | ← [`test('大厅不读别人的存档；换对手和榜单热了以后也不读')`](#u-5d5b8190c2) |
| <a id="u-5916cfea65"></a>L241 | 回调 | 　↳ `(await offersOf(me, MONDAY, { refresh: true })).map(fn) cal…(offer)` | （内联小回调） |  |
| <a id="u-3b4b605f3b"></a>L245–262 | 语句 | `test('改昵称、运维在另一个进程清掉昵称、注销，榜单和对手马上跟着变')` | 改昵称、另一个进程运行 `clear-profile`、注销之后，榜单和对手的名字立刻是新的。 | → [`addPlayer`](#u-7b26920f63) [`defender`](#u-dcc79736c0) [`seen`](#u-e473dd6e88) |
| <a id="u-6dcd715eb7"></a>L245–262 | 回调 | ↳ `async test('改昵称、运维在另一个进程清掉昵称、注销，榜单和对手马上跟着变') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e473dd6e88"></a>L249–252 | 函数 | 　↳ `async seen()` | 取榜单第一名和擂台对手现在显示的名字。 | → [`offersOf`](#u-879e696cd2)<br>← [`test('改昵称、运维在另一个进程清掉昵称、注销，榜单和对手马上跟着变')`](#u-3b4b605f3b) |
| <a id="u-da99f64fc7"></a>L251 | 回调 | 　　↳ `(await offersOf(me)).find(fn) callback(offer)` | （内联小回调） |  |
| <a id="u-695b988560"></a>L264–273 | 语句 | `test('守阵里的牌没了：不标成借用，也不能拿来开局')` | 持有清空后不再标成借用，用它开局被拒绝。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`status`](#u-f24c0a4c03) |
| <a id="u-d0354b1f6c"></a>L264–273 | 回调 | ↳ `async test('守阵里的牌没了：不标成借用，也不能拿来开局') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-367284fc84"></a>L271 | 回调 | 　↳ `home.decks[0].cards.map(fn) callback(card)` | （内联小回调） |  |

### `test/duel-lab.mjs` <a id="f-a28a634870"></a>

> 对弈接口测试共用的临时数据库、建玩家和摆残局的工具。

- 类型 js · 66 行 · 3,003 字节 · blob `4016dfad0b` · 解析：acorn (module) · 索引单元 24
- 被引用：[`test/duel-arena.test.mjs`](#f-979e29991e)、[`test/duel-play.test.mjs`](#f-5e1b83127f)
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/duel/play.js`](02-backend.md#f-104ee3933e)、[`app/duel/values.js`](02-backend.md#f-04ba689abb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-87e6e92022"></a>L2 | `node:fs` | `fs` | 外部模块 |
| <a id="u-481a8b2492"></a>L3 | `node:os` | `os` | 外部模块 |
| <a id="u-0cee99dc26"></a>L4 | `node:path` | `path` | 外部模块 |

**导出**：[`{ closeDb, one, query }`](#u-dceccedf60)、[`play`](#u-3c27bd7b4a)、[`{ LOAN_KEYS }`](#u-3ce019db25)、[`LOAN`](#u-ccff66d3da)、[`MONDAY`](#u-eddde9fe1c)、[`DAY`](#u-a63c2da8ef)、[`cleanUp`](#u-8dfb18e55d)、[`addPlayer`](#u-7b26920f63)、[`balanceOf`](#u-c82fdd9cfe)、[`start`](#u-4f4747db25)、[`lastMove`](#u-96b3628242)、[`playOut`](#u-cc13fcc298)、[`status`](#u-f24c0a4c03)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2a64f1e982"></a>L6 | const | `dir` | 本次测试专用的临时目录。 |  |
| <a id="u-3b538ee29c"></a>L7 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-f6716f61c3"></a>L8 | 语句 | `process.env.ARK_FX_ENABLED =` | 测试时关闭汇率请求，不访问外网。 |  |
| <a id="u-dceccedf60"></a>L10 | const | `{ closeDb, one, query }` | 设好环境变量后再导入的数据库函数。 |  |
| <a id="u-3c27bd7b4a"></a>L11 | const | `play` | 对弈接口实现模块，测试直接调用里面的函数。 |  |
| <a id="u-3ce019db25"></a>L12 | const | `{ LOAN_KEYS }` | 借用牌列表。 |  |
| <a id="u-ccff66d3da"></a>L14 | const | `LOAN` | 测试默认用的一套牌：前五张借用牌。 |  |
| <a id="u-eddde9fe1c"></a>L16 | const | `MONDAY` | 测试用的固定时间，2027-02-01 周一中午（北京时间）。 |  |
| <a id="u-a63c2da8ef"></a>L17 | const | `DAY` | 一天的秒数。 |  |
| <a id="u-2758c6cc03"></a>L18 | let | `requests` | 已经用掉几个请求编号，保证每次开局编号不同。 |  |
| <a id="u-8dfb18e55d"></a>L20–23 | 函数 | `async cleanUp()` | 关掉数据库并删除临时目录。 |  |
| <a id="u-7b26920f63"></a>L25–30 | 函数 | `async addPlayer(id, { keys = [], device = id, nickname = '' } = {})` | 建一位有 100 缘元的玩家，可指定卡、设备和昵称，返回会话对象。 | ← [`defender`](#u-dcc79736c0) [`test('挑积分接近的玩家，不够才用陪练补；没设守阵的不会被挑到')`](#u-b08b442b6d) [`test('打完改双方积分：守方被打赢小扣，守住小加，张数一样时按最后翻子算；分数不会低于 0')`](#u-37ff8a418b) [`test('同一对手一天两次，第二天恢复；旧的对手编号不能再用')`](#u-2e87ff07a0) [`test('对手撤了守阵或注销后换一批；开打以后不受影响')`](#u-680ebcc810) [`test('奖励：每天前 5 胜各 20，第二天重新算')`](#u-b79a626201) …+23 |
| <a id="u-0bcb051c2d"></a>L26 | 回调 | ↳ `keys.map(fn) callback(key, index)` | （内联小回调） |  |
| <a id="u-c82fdd9cfe"></a>L32–34 | 函数 | `async balanceOf(id)` | 直接从存档读一位玩家的缘元。 | ← [`test('赛季：周一换，积分向 1000 收一半，打过的能领一次奖励')`](#u-9f4cc688ba) [`test('跨周下完的擂台局：结算时先发掉没领的赛季奖励，重发和重进都看得到，不会再发一次')`](#u-7ff31099bb) [`test('重发最后一步和认输：奖励和战绩只记一次')`](#u-a854e55411) [`test('张数一样：最后翻子的一方赢，照常发奖；重发结果不变')`](#u-4466d72386) [`test('守擂：赢了解锁下一位；每周首胜才有奖励，输了没有')`](#u-fb46dd4d0b) [`test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能重复领')`](#u-164714cf96) |
| <a id="u-4f4747db25"></a>L36–39 | 函数 | `start(session, body, now)` | 开一局，自动配上新的请求编号和默认牌组。 | ← [`test('没有别的玩家时全是陪练，并且标明')`](#u-38e4d8f810) [`test('同一对手一天两次，第二天恢复；旧的对手编号不能再用')`](#u-2e87ff07a0) [`test('对手撤了守阵或注销后换一批；开打以后不受影响')`](#u-680ebcc810) [`test('赛季奖励没领就开打，会先自动发；隔几周再来也还在；同一设备只发一次')`](#u-865032d2f6) [`test('跨周下完的擂台局：结算时先发掉没领的赛季奖励，重发和重进都看得到，不会再发一次')`](#u-7ff31099bb) [`test('守阵里的牌没了：不标成借用，也不能拿来开局')`](#u-695b988560) …+15 |
| <a id="u-e29f8567e9"></a>L41 | 函数 | `piece(side, value)` | 造一枚四边相同的测试棋子。 | ← [`lastMove`](#u-96b3628242) |
| <a id="u-96b3628242"></a>L44–58 | 函数 | `async lastMove(session, outcome)` | 把进行中的一局改成只剩玩家最后一手、下完必定是指定结果（含张数一样的赢和输），返回要发的请求。 | → [`piece`](#u-e29f8567e9)<br>← [`test('跨周下完的擂台局：结算时先发掉没领的赛季奖励，重发和重进都看得到，不会再发一次')`](#u-7ff31099bb) [`playOut`](#u-cc13fcc298) [`test('重发最后一步和认输：奖励和战绩只记一次')`](#u-a854e55411) [`test('张数一样：最后翻子的一方赢，照常发奖；重发结果不变')`](#u-4466d72386) [`test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能重复领')`](#u-164714cf96) [`test('没下完的局 30 天后作废：不能再下完领旧奖励，能直接开新的')`](#u-e6180f024b) |
| <a id="u-fc40274ed1"></a>L49 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | （内联小回调） |  |
| <a id="u-cc13fcc298"></a>L61–64 | 函数 | `async playOut(session, body, outcome, now)` | 开一局并直接下到指定结果，返回最后一步的响应。 | → [`start`](#u-4f4747db25) [`lastMove`](#u-96b3628242)<br>← [`fight`](#u-13baeed27c) [`resultOf`](#u-880afcbfa6) [`test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能重复领')`](#u-164714cf96) [`test('没下完的局 30 天后作废：不能再下完领旧奖励，能直接开新的')`](#u-e6180f024b) |
| <a id="u-f24c0a4c03"></a>L66 | 函数 | `status(code)` | 生成检查错误状态码的函数，给 `assert.rejects` 用。 | ← [`test('同一对手一天两次，第二天恢复；旧的对手编号不能再用')`](#u-2e87ff07a0) [`test('对手撤了守阵或注销后换一批；开打以后不受影响')`](#u-680ebcc810) [`test('赛季奖励在赛季结束 30 天后过期，早于记账清理，换存档领不到第二份')`](#u-6911f2bb82) [`test('守阵里的牌没了：不标成借用，也不能拿来开局')`](#u-695b988560) [`test('整局：手牌、盘面和事件一直对得上，结束时有结果')`](#u-f6e51af5bd) [`test('走棋校验：不是这张牌、不是空格、步数对不上都不动局面')`](#u-d1ecfc4925) …+5 |
| <a id="u-576797954c"></a>L66 | 回调 | ↳ `(anonymous fn)(error)` | （与所在语句同范围，说明见其上级） |  |

### `test/duel-play.test.mjs` <a id="f-5e1b83127f"></a>

> 九宫对弈接口的测试：开局、走棋、事件、重发、暗手不泄漏、守擂和今日对局的奖励、残局过期。

- 类型 js · 271 行 · 15,039 字节 · blob `b552989b68` · 解析：acorn (module) · 索引单元 59
- 引用：[`app/duel/keepers.js`](02-backend.md#f-76e8e363b9)、[`app/duel/values.js`](02-backend.md#f-04ba689abb)、[`test/duel-lab.mjs`](#f-a28a634870)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4c54b75273"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-9707e9ae7d"></a>L5 | `node:test` | `after, test` | 外部模块 |
| <a id="u-fd02523f31"></a>L6–8 | `./duel-lab.mjs` | `DAY, LOAN, MONDAY, addPlayer, balanceOf, cleanUp, lastMove, one, play, playOut, query, start, status` | [`test/duel-lab.mjs`](#f-a28a634870) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5b7c0b6d65"></a>L10 | const | `{ KEEPERS, todayMatch }` | 被测的守擂人表和今日对局函数。 |  |
| <a id="u-dee1fefff5"></a>L11 | const | `{ LOAN_KEYS }` | 导入借用牌名单。 |  |
| <a id="u-9bb19e4ffe"></a>L13 | 语句 | `after(cleanUp)` | 全部测完后关库并删掉临时目录。 |  |
| <a id="u-394d878d67"></a>L15 | const | `first` 键：`mode` `target` | 开第一位守擂人的请求内容。 |  |
| <a id="u-451567c7bc"></a>L16 | const | `today` 键：`mode` | 开今日对局的请求内容。 |  |
| <a id="u-1f2dd42b35"></a>L19–29 | 函数 | `async playThrough(session, opening, check)` | 一直走第一张能走的牌直到下完，每次响应都交给 check 检查。 | ← [`test('整局：手牌、盘面和事件一直对得上，结束时有结果')`](#u-f6e51af5bd) [`test('事件：只照着事件一件件播，盘面和服务端给的完全一样')`](#u-b7150e09ef) [`test('暗手：对手盖着的牌打出来之前，任何返回里都没有')`](#u-8b4f650677) |
| <a id="u-8e5230c0fa"></a>L31–39 | 语句 | `test('大厅：新玩家直接能打第一位，其他都没解锁')` | 新玩家的大厅：只有第一位解锁，没有残局、牌组和名次，拥有的牌为空，返回里不带对手的牌组。 | → [`addPlayer`](#u-7b26920f63) |
| <a id="u-2b818acb1e"></a>L31–39 | 回调 | ↳ `async test('大厅：新玩家直接能打第一位，其他都没解锁') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-df8bc2f152"></a>L34 | 回调 | 　↳ `home.chapters.flatMap(fn) callback(one)` | （内联小回调） |  |
| <a id="u-bc35d54d92"></a>L34 | 回调 | 　↳ `home.chapters.flatMap((one) => one.keepers).map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-f6e51af5bd"></a>L41–54 | 语句 | `test('整局：手牌、盘面和事件一直对得上，结束时有结果')` | 下完整局，每一步检查盘面、手牌、张数和事件对得上；结束后重读局面一致，不能再认输。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`playThrough`](#u-1f2dd42b35) [`status`](#u-f24c0a4c03) |
| <a id="u-e17080bc07"></a>L41–54 | 回调 | ↳ `async test('整局：手牌、盘面和事件一直对得上，结束时有结果') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b3332c0304"></a>L44–50 | 回调 | 　↳ `playThrough(me) callback({ events, match: view })` | 检查一次响应：棋子数、总张数、剩余手牌、轮到谁，以及落子事件和盘面一致。 |  |
| <a id="u-1473844ab1"></a>L49 | 回调 | 　　↳ `events.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-b7150e09ef"></a>L56–78 | 语句 | `test('事件：只照着事件一件件播，盘面和服务端给的完全一样')` | 在有共鸣、地形、同数、加算的几局里只按事件重建盘面和最后翻子的一方，每步都和服务端返回的一致，并覆盖四种事件。 | → [`addPlayer`](#u-7b26920f63) [`playThrough`](#u-1f2dd42b35) [`start`](#u-4f4747db25) |
| <a id="u-7921e747ed"></a>L56–78 | 回调 | ↳ `async test('事件：只照着事件一件件播，盘面和服务端给的完全一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b10aa0f412"></a>L59 | 回调 | 　↳ `KEEPERS.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-c6cb896a3c"></a>L65–75 | 回调 | 　↳ `playThrough(me) callback({ events, match })` | 按事件更新本地盘面和最后翻子的一方，再和返回的局面比对。 |  |
| <a id="u-9c026b8257"></a>L73 | 回调 | 　　↳ `match.board.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-0fb0e524d5"></a>L77 | 回调 | 　↳ `['place', 'boost', 'flip', 'end'].every(fn) callback(kind)` | （内联小回调） |  |
| <a id="u-d1ecfc4925"></a>L80–93 | 语句 | `test('走棋校验：不是这张牌、不是空格、步数对不上都不动局面')` | 手牌、格子、步数、局编号不对时报 400 或 409，局面不变；正确的一步仍能走。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`send`](#u-ec2ac1edd8) [`status`](#u-f24c0a4c03) |
| <a id="u-a77b4814ef"></a>L80–93 | 回调 | ↳ `async test('走棋校验：不是这张牌、不是空格、步数对不上都不动局面') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ec2ac1edd8"></a>L84 | 函数 | 　↳ `send(more)` | 在一步正确的请求上改几个字段再发。 | ← [`test('走棋校验：不是这张牌、不是空格、步数对不上都不动局面')`](#u-d1ecfc4925) |
| <a id="u-70b5cb2b7b"></a>L95–104 | 语句 | `test('重发同一步：结果一样，不会多走；同一步换了内容会被拒绝')` | 并发重发同一步结果相同且只走一步，同一步换了格子被拒绝。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`status`](#u-f24c0a4c03) |
| <a id="u-1f55378b60"></a>L95–104 | 回调 | ↳ `async test('重发同一步：结果一样，不会多走；同一步换了内容会被拒绝') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-665c0b802d"></a>L98 | 回调 | 　↳ `[...match.board.keys()].filter(fn) callback(cell)` | （内联小回调） |  |
| <a id="u-a854e55411"></a>L106–119 | 语句 | `test('重发最后一步和认输：奖励和战绩只记一次')` | 最后一步和认输重发都返回同样的结果，缘元和战绩只记一次。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`lastMove`](#u-96b3628242) [`balanceOf`](#u-c82fdd9cfe) |
| <a id="u-581dda48f2"></a>L106–119 | 回调 | ↳ `async test('重发最后一步和认输：奖励和战绩只记一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4466d72386"></a>L121–131 | 语句 | `test('张数一样：最后翻子的一方赢，照常发奖；重发结果不变')` | 开局时 tie 是先手；最后张数一样、玩家最后翻子时算赢并发奖，重发同一步结果和余额不变。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`lastMove`](#u-96b3628242) [`balanceOf`](#u-c82fdd9cfe) |
| <a id="u-ac45b9befa"></a>L121–131 | 回调 | ↳ `async test('张数一样：最后翻子的一方赢，照常发奖；重发结果不变') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9cc62c8abc"></a>L133–145 | 语句 | `test('开局：并发只成一局，同一编号重发拿到同一局，换了内容会被拒绝')` | 并发开两局只成一局；同一编号并发重发拿到同一局，换内容或缺编号被拒绝。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`status`](#u-f24c0a4c03) |
| <a id="u-1461badb82"></a>L133–145 | 回调 | ↳ `async test('开局：并发只成一局，同一编号重发拿到同一局，换了内容会被拒绝') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d7375e0007"></a>L136 | 回调 | 　↳ `results.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-d6a9bf3fdf"></a>L137 | 回调 | 　↳ `results.find(fn) callback(one)` | （内联小回调） |  |
| <a id="u-2038367036"></a>L147–160 | 语句 | `test('开局核对卡：没有的不行；开局后卡没了照样下')` | 没有的卡不能开局；开局后清空仓库，照样能打出那张卡。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`status`](#u-f24c0a4c03) |
| <a id="u-4bfb233f78"></a>L147–160 | 回调 | ↳ `async test('开局核对卡：没有的不行；开局后卡没了照样下') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cd915ba9a6"></a>L155 | 回调 | 　↳ `match.hand.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-8b4f650677"></a>L162–188 | 语句 | `test('暗手：对手盖着的牌打出来之前，任何返回里都没有')` | 对每位带暗手规约的守擂人下完整局，盖着的牌打出前不出现在任何返回里，没打出的一直不出现。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`playThrough`](#u-1f2dd42b35) |
| <a id="u-9f880bd599"></a>L162–188 | 回调 | ↳ `async test('暗手：对手盖着的牌打出来之前，任何返回里都没有') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-587b446d78"></a>L165 | 回调 | 　↳ `KEEPERS.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-e998d1048c"></a>L168 | 回调 | 　↳ `KEEPERS.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-17e3523b85"></a>L172 | 回调 | 　↳ `opening.events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-165f072e1c"></a>L172 | 回调 | 　↳ `opening.events.filter((event) => event.type === 'place').ma…(event)` | （内联小回调） |  |
| <a id="u-7fe0742d24"></a>L174 | 回调 | 　↳ `covered[1].map(fn) callback(slot)` | （内联小回调） |  |
| <a id="u-c3c327164b"></a>L179–184 | 回调 | 　↳ `playThrough(me) callback(response)` | 把已经打出的牌移出秘密名单，再检查响应全文不含名单里的牌。 |  |
| <a id="u-fb46dd4d0b"></a>L190–212 | 语句 | `test('守擂：赢了解锁下一位；每周首胜才有奖励，输了没有')` | 没解锁不能打、赢了解锁下一位、每周只有首胜给奖励、输了（含张数一样的输）不给、换周重新算。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`status`](#u-f24c0a4c03) [`resultOf`](#u-880afcbfa6) [`balanceOf`](#u-c82fdd9cfe) |
| <a id="u-6ccc3b47a2"></a>L190–212 | 回调 | ↳ `async test('守擂：赢了解锁下一位；每周首胜才有奖励，输了没有') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-880afcbfa6"></a>L197 | 函数 | 　↳ `async resultOf(...args)` | 下到指定结果并只取结算内容。 | → [`playOut`](#u-cc13fcc298)<br>← [`test('守擂：赢了解锁下一位；每周首胜才有奖励，输了没有')`](#u-fb46dd4d0b) |
| <a id="u-164714cf96"></a>L214–231 | 语句 | `test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能重复领')` | 每天首胜 40、跨零点算开局那天、删玩家时对弈存档级联删除、同一设备换存档领不到。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`lastMove`](#u-96b3628242) [`playOut`](#u-cc13fcc298) [`balanceOf`](#u-c82fdd9cfe) |
| <a id="u-5509043dfe"></a>L214–231 | 回调 | ↳ `async test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能重复领') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b552212c1a"></a>L233–241 | 语句 | `test('一行字：没玩过不建存档，有残局时提醒')` | 没玩过时有默认的一行字且不建存档，有残局时提醒，大厅也能看到残局。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) |
| <a id="u-4a27fbddbf"></a>L233–241 | 回调 | ↳ `async test('一行字：没玩过不建存档，有残局时提醒') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ad1fdba5c7"></a>L243–252 | 语句 | `test('接着下的局带着原来那五张牌，打出去、被翻走都还在；旧局没有就是 null')` | 局面一直带着开局的五张牌，旧局没有这个字段时是 null。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) |
| <a id="u-0b68799b32"></a>L243–252 | 回调 | ↳ `async test('接着下的局带着原来那五张牌，打出去、被翻走都还在；旧局没有就是 null') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e6180f024b"></a>L254–271 | 语句 | `test('没下完的局 30 天后作废：不能再下完领旧奖励，能直接开新的')` | 到期后大厅、一行字、走棋和认输都当作没有这局，能开新局；下完的局不受影响。 | → [`addPlayer`](#u-7b26920f63) [`start`](#u-4f4747db25) [`playOut`](#u-cc13fcc298) [`lastMove`](#u-96b3628242) [`status`](#u-f24c0a4c03) |
| <a id="u-8ca6b339e1"></a>L254–271 | 回调 | ↳ `async test('没下完的局 30 天后作废：不能再下完领旧奖励，能直接开新的') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/duel-points.test.mjs` <a id="f-7d5a80c6da"></a>

> 九宫对弈点数表、守擂人、今日对局、陪练、难度分档和组牌校验的测试。

- 类型 js · 164 行 · 8,720 字节 · blob `3e14b90b13` · 解析：acorn (module) · 索引单元 75
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/duel/builder.js`](02-backend.md#f-0b847ac357)、[`app/duel/decks.js`](02-backend.md#f-f0cabccdfd)、[`app/duel/keepers.js`](02-backend.md#f-76e8e363b9)、[`app/duel/points.js`](02-backend.md#f-5132f7d3b1)、[`app/duel/rules.js`](02-backend.md#f-85c4c7e626)、[`app/duel/seed.js`](02-backend.md#f-8755817912)、[`app/duel/values.js`](02-backend.md#f-04ba689abb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-dfa146b7af"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-2c541dfdaf"></a>L5 | `node:test` | `test` | 外部模块 |
| <a id="u-4137a5ef8e"></a>L6 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-09b818be1d"></a>L7 | `../app/duel/builder.js` | `buildDeck` | [`app/duel/builder.js`](02-backend.md#f-0b847ac357) |
| <a id="u-212486e725"></a>L8 | `../app/duel/decks.js` | `checkDeck, decksView, editDeck, setDefense` | [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd) |
| <a id="u-2be9754c8c"></a>L9 | `../app/duel/keepers.js` | `CHAPTERS, KEEPERS, SPARRING_IDS, seasonRules, sparringPartner, todayMatch` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| <a id="u-12df020a72"></a>L10 | `../app/duel/points.js` | `allDuelCards, costOf, duelCard` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| <a id="u-b57b1df7e0"></a>L11 | `../app/duel/rules.js` | `RULE_CODES` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| <a id="u-d57fce3714"></a>L12 | `../app/duel/seed.js` | `seededRandom` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| <a id="u-5d538effe0"></a>L13 | `../app/duel/values.js` | `ARENA, BUDGET, LOAN_KEYS, REWARDS, SPARRING_TIERS, TODAY_TIERS, TOTALS, seasonCoins, tierOf` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-efc0b304c2"></a>L15 | const | `cards` | 全部对弈牌。 | → [`allDuelCards`](02-backend.md#u-56af3282e0) |
| <a id="u-f6f98e687c"></a>L16 | 函数 | `sum(edges)` | 一组点数的总和，用来核对每张牌的总点数。 | ← [`average`](#u-8a498afdbc) [`test('点数：都在 1–10，总和按星级和阶段落在各自的范围，没有四边都 9 以上的')`](#u-3afaca759a) |
| <a id="u-ee6c373ae8"></a>L16 | 回调 | ↳ `edges.reduce(fn) callback(total, edge)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8a498afdbc"></a>L17 | 函数 | `average(list)` | 一组数的平均值，用来比较各职业的偏向。 | → [`sum`](#u-f6f98e687c)<br>← [`side`](#u-8ef2670891) [`peak`](#u-377cf9b3a8) |
| <a id="u-3bb2591068"></a>L18 | 函数 | `of(profession, stars)` | 取某职业某星级的全部精一牌。 | ← [`test('点数：职业各有偏向')`](#u-968948b0bd) [`peak`](#u-377cf9b3a8) |
| <a id="u-8edf7d9a0b"></a>L18 | 回调 | ↳ `cards.filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3afaca759a"></a>L20–28 | 语句 | `test('点数：都在 1–10，总和按星级和阶段落在各自的范围，没有四边都 9 以上的')` | 每张牌四边是 1–10 的整数、总和落在该档范围、不会四边都到 9，星级越高总和越高。 | → [`sum`](#u-f6f98e687c) |
| <a id="u-0374a83d6a"></a>L20–28 | 回调 | ↳ `test('点数：都在 1–10，总和按星级和阶段落在各自的范围，没有四边都 9 以上的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-26e4a389ed"></a>L22 | 回调 | 　↳ `edges.every(fn) callback(edge)` | （内联小回调） |  |
| <a id="u-cf67f11eb9"></a>L25 | 回调 | 　↳ `edges.some(fn) callback(edge)` | （内联小回调） |  |
| <a id="u-3cdeda8374"></a>L30–38 | 语句 | `test('点数：同一位干员精二每条边都不低于精一，低星至少有一条硬边')` | 精二和大隐藏每条边都不低于精一，三星及以下至少有一条 6 或 7 以上的边。 | → [`duelCard`](02-backend.md#u-dbbfe98bc1) |
| <a id="u-0ab5e92fa6"></a>L30–38 | 回调 | ↳ `test('点数：同一位干员精二每条边都不低于精一，低星至少有一条硬边') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e719ea950"></a>L34 | 回调 | 　↳ `one.edges.every(fn) callback(edge, i)` | （内联小回调） |  |
| <a id="u-968948b0bd"></a>L40–54 | 语句 | `test('点数：职业各有偏向')` | 重装差距小、特种一高一低、先锋偏左上、近卫偏上下、狙击和术师的最高边高过医疗和辅助。 | → [`of`](#u-3bb2591068) [`side`](#u-8ef2670891) [`peak`](#u-377cf9b3a8) |
| <a id="u-d8181d57a5"></a>L40–54 | 回调 | ↳ `test('点数：职业各有偏向') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8ef2670891"></a>L47 | 函数 | 　↳ `side(list, at)` | 一批牌在指定几条边上的平均点数。 | → [`average`](#u-8a498afdbc)<br>← [`test('点数：职业各有偏向')`](#u-968948b0bd) |
| <a id="u-4cb0c64726"></a>L47 | 回调 | 　　↳ `list.map(fn) callback({ edges })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7bd29617e4"></a>L47 | 回调 | 　　　↳ `at.map(fn) callback(i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-377cf9b3a8"></a>L50 | 函数 | 　↳ `peak(profession)` | 某职业最高那条边的平均点数。 | → [`average`](#u-8a498afdbc) [`of`](#u-3bb2591068)<br>← [`test('点数：职业各有偏向')`](#u-968948b0bd) |
| <a id="u-6b50674513"></a>L50 | 回调 | 　　↳ `of(profession, stars).map(fn) callback({ edges })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cb5827535f"></a>L56–61 | 语句 | `test('费用：全 6 星带不下，五张 5 星精一刚好带得下，最便宜的也要 2')` | 最便宜的牌是 2，6 星最多带三张，五张 5 星精一不超上限。 | → [`cheapest`](#u-ecb725e173) |
| <a id="u-77f6bbd40d"></a>L56–61 | 回调 | ↳ `test('费用：全 6 星带不下，五张 5 星精一刚好带得下，最便宜的也要 2') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ecb725e173"></a>L57 | 函数 | 　↳ `cheapest(stars)` | 某个星级最便宜的费用。 | ← [`test('费用：全 6 星带不下，五张 5 星精一刚好带得下，最便宜的也要 2')`](#u-cb5827535f) |
| <a id="u-fa1a9e18ff"></a>L57 | 回调 | 　　↳ `cards.filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0ffb456f89"></a>L57 | 回调 | 　　↳ `cards.filter((one) => one.stars === stars).map(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-33957b98d8"></a>L58 | 回调 | 　↳ `cards.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-b0879a6eeb"></a>L63–68 | 语句 | `test('借用牌：8–10 张低星，干员不重复，随便挑五张都合规')` | 借用牌数量、星级、干员不重复，随便五张都能组牌，自己有的不算借。 | → [`duelCard`](02-backend.md#u-dbbfe98bc1) [`checkDeck`](02-backend.md#u-0c2529c22e) |
| <a id="u-1a97ba0edf"></a>L63–68 | 回调 | ↳ `test('借用牌：8–10 张低星，干员不重复，随便挑五张都合规') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bf8896bd33"></a>L65 | 回调 | 　↳ `LOAN_KEYS.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-331ec621ea"></a>L66 | 回调 | 　↳ `LOAN_KEYS.every(fn) callback(key)` | （内联小回调） |  |
| <a id="u-3457ef120c"></a>L70–81 | 语句 | `test('组牌校验：张数、认不认识、重复干员、费用、没有的牌')` | `checkDeck` 对每种不合规的牌组都报对应的错。 | → [`checkDeck`](02-backend.md#u-0c2529c22e) |
| <a id="u-e8d7ea3029"></a>L70–81 | 回调 | ↳ `test('组牌校验：张数、认不认识、重复干员、费用、没有的牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-367a2c548b"></a>L72 | 回调 | 　↳ `cards.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-0111597ef6"></a>L73 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-16ec8ced69"></a>L74 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-a8fb0e1006"></a>L75 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-217e77f970"></a>L76 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-f8955452bb"></a>L77 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-12b1eb8d29"></a>L78 | 回调 | 　↳ `cards.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-2e5daec5d2"></a>L78 | 回调 | 　↳ `cards.filter((one) => one.stars === 6 && one.stage === 1).s…(one)` | （内联小回调） |  |
| <a id="u-b60f41e854"></a>L79 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-d55fbeb076"></a>L80 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-fb1dce15d0"></a>L83–93 | 语句 | `test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵')` | 存牌组、标记借用牌、设守阵、清空时撤守阵，以及空牌组和错误序号被拒绝。 | → [`editDeck`](02-backend.md#u-3d159f76a1) [`decksView`](02-backend.md#u-37ad49e745) [`setDefense`](02-backend.md#u-8dec0ff8c0) |
| <a id="u-882b43a247"></a>L83–93 | 回调 | ↳ `test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9068573a29"></a>L88 | 回调 | 　↳ `decksView(row.decks, new Set([LOAN_KEYS[0]]))[1].cards.map(…(one)` | （内联小回调） |  |
| <a id="u-16a3aa6bbe"></a>L89 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-9a33537861"></a>L90 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-d6e8042cdc"></a>L95–109 | 语句 | `test('守擂人：四章各三位，牌组合规，规约不超过两条，奖励递增')` | 守擂人每章三位、牌组合规、名字对得上卡目录、台词不过长、难度不降、奖励递增且首尾是 20 和 60。 | → [`checkDeck`](02-backend.md#u-0c2529c22e) [`getCard`](02-backend.md#u-f490bffee4) |
| <a id="u-1f628c8f90"></a>L95–109 | 回调 | ↳ `test('守擂人：四章各三位，牌组合规，规约不超过两条，奖励递增') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e3475f0c6c"></a>L97 | 回调 | 　↳ `KEEPERS.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-8e53a03651"></a>L98 | 回调 | 　↳ `cards.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-a608293e9b"></a>L99–107 | 回调 | 　↳ `KEEPERS.forEach(fn) callback(keeper, index)` | 检查一位守擂人的牌组、名字、规约、地形、台词和奖励。 |  |
| <a id="u-6218220639"></a>L103 | 回调 | 　　↳ `keeper.rules.every(fn) callback(code)` | （内联小回调） |  |
| <a id="u-c7b82acc9b"></a>L105 | 回调 | 　　↳ `Object.values(keeper.lines).every(fn) callback(line)` | （内联小回调） |  |
| <a id="u-3bd925f737"></a>L111–134 | 语句 | `test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')` | 连续 28 天的今日对局可复现，各难度档只差水平和牌组、费用合规；规约条数和地形标记合规、对手不怎么重复。 | → [`todayMatch`](02-backend.md#u-6cd9c652e5) [`checkDeck`](02-backend.md#u-0c2529c22e) [`costOf`](02-backend.md#u-ac106d019d) [`seasonRules`](02-backend.md#u-6131215917) |
| <a id="u-dd3f173c22"></a>L111–134 | 回调 | ↳ `test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-26c2382f7b"></a>L112 | 回调 | 　↳ `cards.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-de4c53e9ed"></a>L136–151 | 语句 | `test('陪练和随机牌组都合规，费用基本用满')` | 每一档的全部陪练水平和费用对得上，随机牌组合规且费用基本用满。 | → [`sparringPartner`](02-backend.md#u-8325928129) [`checkDeck`](02-backend.md#u-0c2529c22e) [`costOf`](02-backend.md#u-ac106d019d) [`seededRandom`](02-backend.md#u-a207a44440) [`buildDeck`](02-backend.md#u-98bd2a17d4) |
| <a id="u-c313fc1db3"></a>L136–151 | 回调 | ↳ `test('陪练和随机牌组都合规，费用基本用满') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8d4fb440b0"></a>L137 | 回调 | 　↳ `cards.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-52764a6619"></a>L153–160 | 语句 | `test('难度分档：最后一档兜底，进度越高越难；起步分上下的陪练在同一档')` | 两张分档表从高到低、有兜底，起步分上下 60 分在同一档。 | → [`tierOf`](02-backend.md#u-471dd4329a) |
| <a id="u-39be51edae"></a>L153–160 | 回调 | ↳ `test('难度分档：最后一档兜底，进度越高越难；起步分上下的陪练在同一档') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-067cc1690f"></a>L157 | 回调 | 　↳ `tiers.slice(1).forEach(fn) callback(tier, at)` | （内联小回调） |  |
| <a id="u-3552f7662c"></a>L162–164 | 语句 | `test('赛季奖励分档')` | `seasonCoins` 在各档边界的取值。 |  |
| <a id="u-14e2831074"></a>L162–164 | 回调 | ↳ `test('赛季奖励分档') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/duel-rules.test.mjs` <a id="f-a14eb4aa97"></a>

> 九宫对弈规则和电脑的测试：每条规约、组合、连锁先后、张数一样时的胜负。

- 类型 js · 194 行 · 9,571 字节 · blob `1bc7aad21d` · 解析：acorn (module) · 索引单元 55
- 引用：[`app/duel/ai.js`](02-backend.md#f-f4f068864b)、[`app/duel/builder.js`](02-backend.md#f-0b847ac357)、[`app/duel/points.js`](02-backend.md#f-5132f7d3b1)、[`app/duel/rules.js`](02-backend.md#f-85c4c7e626)、[`app/duel/seed.js`](02-backend.md#f-8755817912)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-290e3c04ea"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-c519c8b198"></a>L5 | `node:test` | `test` | 外部模块 |
| <a id="u-358ad59c34"></a>L6 | `../app/duel/ai.js` | `UNKNOWN, chooseMove` | [`app/duel/ai.js`](02-backend.md#f-f4f068864b) |
| <a id="u-8a27f9000e"></a>L7 | `../app/duel/builder.js` | `buildDeck` | [`app/duel/builder.js`](02-backend.md#f-0b847ac357) |
| <a id="u-00bf839942"></a>L8 | `../app/duel/points.js` | `duelCard` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| <a id="u-79a526df8e"></a>L9 | `../app/duel/rules.js` | `beats, boostsOf, createTable, edgesAt, playCard, scoreOf, sideToMove, undoCard, winnerOf` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| <a id="u-ee6649efb6"></a>L10 | `../app/duel/seed.js` | `seededRandom` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f442f6fa5e"></a>L12 | 函数 | `card(edges, team = '', profession = 'tank')` | 造一张测试牌，可指定四边、阵营和职业。 | ← [`flat`](#u-40d8fe71f1) [`test('普通：大的翻小的，相等不翻，只翻相接的对方棋子')`](#u-cbe025f76b) [`test('普通：比的是相对的两条边，翻过来的不会连锁')`](#u-f7e1db26f0) [`test('加算：两处以上的和相等，和不同的那处不算')`](#u-bdaafeb5e5) [`test('连锁：同数翻来的棋子接着按普通规则翻旁边的，一轮一轮往外')`](#u-ecb2dd997a) [`test('先后：同数、加算、普通、连锁依次来，同一枚只翻一次')`](#u-e7faf052d8) |
| <a id="u-40d8fe71f1"></a>L13 | 函数 | `flat(value, team, profession)` | 造一张四边相同的测试牌。 | → [`card`](#u-f442f6fa5e)<br>← [`test('普通：大的翻小的，相等不翻，只翻相接的对方棋子')`](#u-cbe025f76b) [`test('普通：比的是相对的两条边，翻过来的不会连锁')`](#u-f7e1db26f0) [`test('同数：两边以上相等才触发，自己的棋子也能凑数，但只翻对方的')`](#u-8c2303b673) [`test('加算：两处以上的和相等，和不同的那处不算')`](#u-bdaafeb5e5) [`test('先后：同数、加算、普通、连锁依次来，同一枚只翻一次')`](#u-e7faf052d8) [`test('逆位和破王：小翻大；1 翻 A；一起用时 A 翻 1')`](#u-2cdada40ca) …+7 |
| <a id="u-0069a87e81"></a>L16–22 | 函数 | `drop(cell, mine, board, rules = [], terrain = [])` | 摆好盘面后落一子，返回棋盘、翻面批次和便于比对的简写。 | → [`createTable`](02-backend.md#u-c2cc4c3d91) [`playCard`](02-backend.md#u-23c6a52e94)<br>← [`test('普通：大的翻小的，相等不翻，只翻相接的对方棋子')`](#u-cbe025f76b) [`test('普通：比的是相对的两条边，翻过来的不会连锁')`](#u-f7e1db26f0) [`test('同数：两边以上相等才触发，自己的棋子也能凑数，但只翻对方的')`](#u-8c2303b673) [`test('加算：两处以上的和相等，和不同的那处不算')`](#u-bdaafeb5e5) [`test('连锁：同数翻来的棋子接着按普通规则翻旁边的，一轮一轮往外')`](#u-ecb2dd997a) [`test('先后：同数、加算、普通、连锁依次来，同一枚只翻一次')`](#u-e7faf052d8) …+4 |
| <a id="u-669009b099"></a>L21 | 回调 | ↳ `waves.map(fn) callback(wave)` | （内联小回调） |  |
| <a id="u-c6d35fa6c8"></a>L23 | 函数 | `sidesOf(table)` | 把盘面写成九个字符，方便比对归属。 | ← [`test('普通：大的翻小的，相等不翻，只翻相接的对方棋子')`](#u-cbe025f76b) |
| <a id="u-e151c57004"></a>L23 | 回调 | ↳ `table.cells.map(fn) callback(piece)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cbe025f76b"></a>L25–29 | 语句 | `test('普通：大的翻小的，相等不翻，只翻相接的对方棋子')` | 只翻相接、点数更小的对方棋子，相等的、更大的和不相邻的不动。 | → [`drop`](#u-0069a87e81) [`card`](#u-f442f6fa5e) [`flat`](#u-40d8fe71f1) [`sidesOf`](#u-c6d35fa6c8) |
| <a id="u-f48d5ba870"></a>L25–29 | 回调 | ↳ `test('普通：大的翻小的，相等不翻，只翻相接的对方棋子') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f7e1db26f0"></a>L31–34 | 语句 | `test('普通：比的是相对的两条边，翻过来的不会连锁')` | 比较的是相对的两条边，普通翻面不会连锁。 | → [`drop`](#u-0069a87e81) [`card`](#u-f442f6fa5e) [`flat`](#u-40d8fe71f1) |
| <a id="u-1f8c792e8b"></a>L31–34 | 回调 | ↳ `test('普通：比的是相对的两条边，翻过来的不会连锁') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8c2303b673"></a>L36–41 | 语句 | `test('同数：两边以上相等才触发，自己的棋子也能凑数，但只翻对方的')` | 两处相等才触发，自己的棋子也算一处但不会翻，没有这条规约时不触发。 | → [`flat`](#u-40d8fe71f1) [`drop`](#u-0069a87e81) |
| <a id="u-14a96b1e75"></a>L36–41 | 回调 | ↳ `test('同数：两边以上相等才触发，自己的棋子也能凑数，但只翻对方的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bdaafeb5e5"></a>L43–48 | 语句 | `test('加算：两处以上的和相等，和不同的那处不算')` | 和相等的几处一起翻，和不同的不翻，没有这条规约时不触发。 | → [`card`](#u-f442f6fa5e) [`flat`](#u-40d8fe71f1) [`drop`](#u-0069a87e81) |
| <a id="u-a05488cffc"></a>L43–48 | 回调 | ↳ `test('加算：两处以上的和相等，和不同的那处不算') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ecb2dd997a"></a>L50–60 | 语句 | `test('连锁：同数翻来的棋子接着按普通规则翻旁边的，一轮一轮往外')` | 同数翻来的棋子一轮轮往外按普通规则翻，记录每一轮的来源。 | → [`card`](#u-f442f6fa5e) [`drop`](#u-0069a87e81) [`scoreOf`](02-backend.md#u-1c1e4f1053) |
| <a id="u-7ffb446c54"></a>L50–60 | 回调 | ↳ `test('连锁：同数翻来的棋子接着按普通规则翻旁边的，一轮一轮往外') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e7faf052d8"></a>L62–72 | 语句 | `test('先后：同数、加算、普通、连锁依次来，同一枚只翻一次')` | 四种翻面按固定先后出现，每枚只记一次。 | → [`card`](#u-f442f6fa5e) [`flat`](#u-40d8fe71f1) [`drop`](#u-0069a87e81) |
| <a id="u-21787c763d"></a>L62–72 | 回调 | ↳ `test('先后：同数、加算、普通、连锁依次来，同一枚只翻一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2cdada40ca"></a>L74–80 | 语句 | `test('逆位和破王：小翻大；1 翻 A；一起用时 A 翻 1')` | 逆位、破王单独和一起用时谁能翻谁。 | → [`drop`](#u-0069a87e81) [`flat`](#u-40d8fe71f1) [`beats`](02-backend.md#u-00725183b4) |
| <a id="u-0f795ebc7a"></a>L74–80 | 回调 | ↳ `test('逆位和破王：小翻大；1 翻 A；一起用时 A 翻 1') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e01e430b94"></a>L82–89 | 语句 | `test('共鸣：双方的同阵营都算，自己不算，落子后马上生效，最高到 10')` | 共鸣按双方同阵营的其他棋子数加点，落子当时就生效，封顶 10，没阵营的不加。 | → [`flat`](#u-40d8fe71f1) [`drop`](#u-0069a87e81) [`boostsOf`](02-backend.md#u-732a256bc4) [`edgesAt`](02-backend.md#u-b84c276956) |
| <a id="u-231b68c125"></a>L82–89 | 回调 | ↳ `test('共鸣：双方的同阵营都算，自己不算，落子后马上生效，最高到 10') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d98c69cf1c"></a>L91–98 | 语句 | `test('地形：对应职业 +1，其他职业 -1，最低到 1；没有这条规约时标记不起作用')` | 地形对上职业 +1、对不上 -1，最低 1，没有规约时标记无效。 | → [`flat`](#u-40d8fe71f1) [`drop`](#u-0069a87e81) [`edgesAt`](02-backend.md#u-b84c276956) |
| <a id="u-6daf04441f"></a>L91–98 | 回调 | ↳ `test('地形：对应职业 +1，其他职业 -1，最低到 1；没有这条规约时标记不起作用') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f369a82cde"></a>L100–106 | 语句 | `test('组合：同数按加成后的点数算，逆位下连锁也是小翻大')` | 地形加成后再比同数；逆位局里连锁也按小翻大。 | → [`flat`](#u-40d8fe71f1) [`drop`](#u-0069a87e81) |
| <a id="u-db4fb20efb"></a>L100–106 | 回调 | ↳ `test('组合：同数按加成后的点数算，逆位下连锁也是小翻大') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8a74d4d599"></a>L109–113 | 函数 | `finished(mine, left, more = {})` | 造一张下满的棋盘，可指定先手占几格、双方手里剩几张和最后翻子的一方。 | → [`createTable`](02-backend.md#u-c2cc4c3d91) [`flat`](#u-40d8fe71f1)<br>← [`test('胜负：张数多的赢；一样多时最后翻子的一方赢')`](#u-edb21b5a14) |
| <a id="u-3e95381d4f"></a>L110 | 回调 | ↳ `left.map(fn) callback(count)` | （内联小回调） |  |
| <a id="u-dd3504035c"></a>L111 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | （内联小回调） |  |
| <a id="u-edb21b5a14"></a>L115–120 | 语句 | `test('胜负：张数多的赢；一样多时最后翻子的一方赢')` | 张数不同时不看最后翻子，张数一样时由最后翻子的一方赢。 | → [`winnerOf`](02-backend.md#u-6f80a88aba) [`finished`](#u-8a74d4d599) |
| <a id="u-f72656ce8c"></a>L115–120 | 回调 | ↳ `test('胜负：张数多的赢；一样多时最后翻子的一方赢') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c4d2a6e2cc"></a>L122–134 | 语句 | `test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')` | 整局没人翻子时先手赢；翻到子才换成自己，没翻到保持不变。 | → [`createTable`](02-backend.md#u-c2cc4c3d91) [`flat`](#u-40d8fe71f1) [`playCard`](02-backend.md#u-23c6a52e94) [`sideToMove`](02-backend.md#u-69fee9ca9a) [`scoreOf`](02-backend.md#u-1c1e4f1053) [`winnerOf`](02-backend.md#u-6f80a88aba) |
| <a id="u-c35904aff4"></a>L122–134 | 回调 | ↳ `test('最后翻子：开局算先手的，翻到子才换手，没翻到不变') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2b05510c29"></a>L129–132 | 回调 | 　↳ `[[0, 0, 4], [1, 0, 1], [0, 1, 8], [1, 1, 6]].map(fn) callba…([side, slot, cell])` | 走一手，返回这时最后翻子的一方。 |  |
| <a id="u-bb808ddcd6"></a>L136–151 | 语句 | `test('撤回一步后局面和原来一模一样')` | 每一步试走再撤回，局面和之前完全一致；电脑选步也不改局面；总张数始终是 10。 | → [`seededRandom`](02-backend.md#u-a207a44440) [`buildDeck`](02-backend.md#u-98bd2a17d4) [`createTable`](02-backend.md#u-c2cc4c3d91) [`sideToMove`](02-backend.md#u-69fee9ca9a) [`chooseMove`](02-backend.md#u-5c10ba3a98) [`undoCard`](02-backend.md#u-dd13356da7) …+2 |
| <a id="u-8487b10443"></a>L136–151 | 回调 | ↳ `test('撤回一步后局面和原来一模一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-969b7d0932"></a>L138 | 回调 | 　↳ `[0, 1].map(fn) callback()` | （内联小回调） |  |
| <a id="u-bb75c91ed4"></a>L153–171 | 语句 | `test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖')` | 四档电脑在有看不见的牌时都走得合法，思考时间的中位数低于 40 毫秒。 | → [`seededRandom`](02-backend.md#u-a207a44440) [`buildDeck`](02-backend.md#u-98bd2a17d4) [`createTable`](02-backend.md#u-c2cc4c3d91) [`sideToMove`](02-backend.md#u-69fee9ca9a) [`chooseMove`](02-backend.md#u-5c10ba3a98) [`playCard`](02-backend.md#u-23c6a52e94) |
| <a id="u-084b32a82c"></a>L153–171 | 回调 | ↳ `test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0284492b93"></a>L157 | 回调 | 　↳ `[0, 1].map(fn) callback()` | （内联小回调） |  |
| <a id="u-e5498b62ee"></a>L158 | 回调 | 　↳ `hands[1].map(fn) callback(one, slot)` | （内联小回调） |  |
| <a id="u-3f2e29311e"></a>L170 | 回调 | 　↳ `costs.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-4f089ca31a"></a>L173–181 | 语句 | `test('电脑：能一步定胜负时不会放过')` | 只剩一格时，最高水平会用能翻面的那张牌。 | → [`createTable`](02-backend.md#u-c2cc4c3d91) [`flat`](#u-40d8fe71f1) [`chooseMove`](02-backend.md#u-5c10ba3a98) |
| <a id="u-68efa6b919"></a>L173–181 | 回调 | ↳ `test('电脑：能一步定胜负时不会放过') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cc5892218c"></a>L175–177 | 回调 | 　↳ `[1, 0, 1, 0, 1, 0, 1].forEach(fn) callback(side, cell)` | 按给定归属把棋子摆到对应格子。 |  |
| <a id="u-fbc10c3e78"></a>L183–194 | 语句 | `test('最后一手追成平分：翻子的一方赢')` | 最后一手翻一枚追成五比五，最后翻子的一方赢。 | → [`createTable`](02-backend.md#u-c2cc4c3d91) [`flat`](#u-40d8fe71f1) [`chooseMove`](02-backend.md#u-5c10ba3a98) [`playCard`](02-backend.md#u-23c6a52e94) [`scoreOf`](02-backend.md#u-1c1e4f1053) [`winnerOf`](02-backend.md#u-6f80a88aba) |
| <a id="u-1db3acd51e"></a>L183–194 | 回调 | ↳ `test('最后一手追成平分：翻子的一方赢') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f8a6b1c1b1"></a>L187 | 回调 | 　↳ `sides.map(fn) callback(side, cell)` | （内联小回调） |  |

### `test/duel-ui.test.mjs` <a id="f-38cb8475f2"></a>

> 九宫对弈前端的测试：前端推演和服务端一致，自动组牌合规。

- 类型 js · 68 行 · 3,630 字节 · blob `2f05371bd5` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a)
- 引用：[`app/duel/match.js`](02-backend.md#f-722e6539c4)、[`app/duel/points.js`](02-backend.md#f-5132f7d3b1)、[`app/duel/rules.js`](02-backend.md#f-85c4c7e626)、[`app/duel/seed.js`](02-backend.md#f-8755817912)、[`app/duel/values.js`](02-backend.md#f-04ba689abb)、[`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb)、[`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8020ec654c"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-43657c53cd"></a>L5 | `node:test` | `test` | 外部模块 |
| <a id="u-a1b5d0efd4"></a>L6 | `../app/duel/match.js` | `openMatch, takeTurn, viewOf` | [`app/duel/match.js`](02-backend.md#f-722e6539c4) |
| <a id="u-26a33cf485"></a>L7 | `../app/duel/points.js` | `allDuelCards, costOf, duelCard` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| <a id="u-e30b72cdd8"></a>L8 | `../app/duel/rules.js` | `RULE_CODES` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| <a id="u-c9a3ba0cfe"></a>L9 | `../app/duel/seed.js` | `shuffled` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| <a id="u-76f9fc5985"></a>L10 | `../app/duel/values.js` | `BUDGET, LOAN_KEYS` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| <a id="u-b806673c4e"></a>L11 | `../public/_v024/minigames/pass/duel/js/auto-deck.js` | `autoDeck` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) |
| <a id="u-b0d2e7bebb"></a>L12 | `../public/_v024/minigames/pass/duel/js/rules.js` | `applyEvent, playOut, winnerOf` | [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a) |
| <a id="u-46e133dd71"></a>L13 | `./seeded.mjs` | `seeded` | [`test/seeded.mjs`](#f-c3eaed9d23) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cd7bd3483b"></a>L15 | const | `JOBS` | 随机地形用的职业代号。 |  |
| <a id="u-4911f85c13"></a>L16 | 函数 | `info(key)` | 按键取牌的点数、阵营和职业。 | → [`duelCard`](02-backend.md#u-dbbfe98bc1) |
| <a id="u-e7f814e67a"></a>L19–26 | 函数 | `randomMatch(rand)` | 随机开一局，同阵营的牌排在前面，让共鸣和同数更常出现。 | → [`shuffled`](02-backend.md#u-c3c94d6637) [`allDuelCards`](02-backend.md#u-56af3282e0) [`openMatch`](02-backend.md#u-1fa4be4925)<br>← [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](#u-d1db0c62cb) |
| <a id="u-0c675d942e"></a>L21 | 回调 | ↳ `shuffled(allDuelCards(), rand).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-c9fe4296c7"></a>L21 | 回调 | ↳ `shuffled(allDuelCards(), rand).sort((a, b) => (b.team === t…(card)` | （内联小回调） |  |
| <a id="u-7cb0a45331"></a>L23 | 回调 | ↳ `Array.from({ length: 9 }) callback()` | （内联小回调） |  |
| <a id="u-d1db0c62cb"></a>L28–56 | 语句 | `test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')` | 下 250 局随机对局，每一步的前端推演和记账都和服务端相同，并确认各种翻面都遇到过。 | → [`seeded`](#u-b145cf7dfa) [`randomMatch`](#u-e7f814e67a) [`viewOf`](02-backend.md#u-010cddc9cd) [`shuffled`](02-backend.md#u-c3c94d6637) [`playOut`](03-frontend-js.md#u-5b0aa255f3) [`takeTurn`](02-backend.md#u-0c23c20ea4) …+2 |
| <a id="u-4360dc9438"></a>L28–56 | 回调 | ↳ `test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ad8c05c857"></a>L36 | 回调 | 　↳ `[...view.board.keys()].filter(fn) callback(at)` | （内联小回调） |  |
| <a id="u-74912bcbf5"></a>L42 | 回调 | 　↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-6309b80eb8"></a>L58–68 | 语句 | `test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')` | 借用牌、部分牌和全部牌都能组出五位不同干员，不超费用，四个方向都有 8 点以上；不够五张返回 null。 | → [`seeded`](#u-b145cf7dfa) [`shuffled`](02-backend.md#u-c3c94d6637) [`allDuelCards`](02-backend.md#u-56af3282e0) [`autoDeck`](03-frontend-js.md#u-f7f39e897c) [`duelCard`](02-backend.md#u-dbbfe98bc1) [`costOf`](02-backend.md#u-ac106d019d) |
| <a id="u-ce2dad775c"></a>L58–68 | 回调 | ↳ `test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e95472e47a"></a>L63 | 回调 | 　↳ `keys.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-9b5a6db417"></a>L65 | 回调 | 　↳ `keys.map(fn) callback(key)` | （内联小回调） |  |

### `test/expedition-api.test.mjs` <a id="f-01c3c02bc1"></a>

> 远征接口的测试：开局核对、续局、重发、奖励次数、深度解锁、图录、周榜和路由，用临时数据库。

- 类型 js · 252 行 · 13,984 字节 · blob `106cce2472` · 解析：acorn (module) · 索引单元 66
- 引用：[`app/config.js`](02-backend.md#f-ac5176d362)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144)、[`app/expedition/index.js`](02-backend.md#f-dc8fba2760)、[`app/expedition/store.js`](02-backend.md#f-c3196939e1)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/util.js`](02-backend.md#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-c670868469"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-e106c727b0"></a>L3 | `node:fs` | `fs` | 外部模块 |
| <a id="u-3e25777aea"></a>L4 | `node:os` | `os` | 外部模块 |
| <a id="u-f54ab30f72"></a>L5 | `node:path` | `path` | 外部模块 |
| <a id="u-5a878b4b32"></a>L6 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-13556fd17f"></a>L8 | const | `dir` | 放测试数据库的临时目录。 |  |
| <a id="u-221bba3274"></a>L9 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-520de53b77"></a>L11 | const | `store` | 动态导入远征的存取模块。 |  |
| <a id="u-9edcc836ef"></a>L12 | const | `{ registerExpedition }` | 动态导入路由注册函数。 |  |
| <a id="u-76dfc51385"></a>L13 | const | `{ guide }` | 动态导入图鉴函数。 |  |
| <a id="u-2a88d70baa"></a>L14 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-7044f109c1"></a>L15 | const | `{ saveProfile }` | 导入改资料函数，用于验证周榜马上显示新昵称。 |  |
| <a id="u-d80d5245f7"></a>L16 | const | `{ sha256Hex }` | 动态导入哈希函数，用来造会话。 |  |
| <a id="u-2ba66123b9"></a>L17 | const | `{ default: Fastify }` | 动态导入 Fastify，用来测路由。 |  |
| <a id="u-b29d8f1476"></a>L19–22 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-aedc0e4916"></a>L19–22 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-48927fc5d9"></a>L24 | const | `DAY` | 一天的秒数。 |  |
| <a id="u-5f89a5c1ce"></a>L25 | const | `NOW` | 测试用的固定时间，一个周三。 |  |
| <a id="u-d68d6846ad"></a>L26 | const | `SQUAD` | 测试队伍：三张自己的，一张借用的芙蓉。 |  |
| <a id="u-be9b567da5"></a>L28 | let | `seq` | 测试玩家的序号。 |  |
| <a id="u-513714f555"></a>L29–35 | 函数 | `async addPlayer(keys = SQUAD.slice(0, 3), device = '')` | 新建一位拥有指定卡的玩家，可带设备号。 | ← [`test('开局：只能带自己有的和借用的，不能重复，不能跳级')`](#u-337f1bc31d) [`test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打')`](#u-596df1ac78) [`test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')`](#u-e69a384cf0) [`test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')`](#u-56082c4133) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d808e0c606) [`test('同一台设备换个新存档，也领不了第三次')`](#u-89a3736bb6) …+5 |
| <a id="u-5f7c890312"></a>L32 | 回调 | ↳ `keys.map(fn) callback(key, index)` | （内联小回调） |  |
| <a id="u-37d6b63262"></a>L36 | 函数 | `async balance(me)` | 读玩家的缘元。 | ← [`test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')`](#u-56082c4133) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d808e0c606) |
| <a id="u-cf58493acc"></a>L37–40 | 函数 | `begin(me, more = {}, now = NOW)` | 用新的请求编号开一局。 | ← [`finish`](#u-32830f0a83) [`test('开局：只能带自己有的和借用的，不能重复，不能跳级')`](#u-337f1bc31d) [`bad`](#u-825f6f0f37) [`test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打')`](#u-596df1ac78) [`test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')`](#u-e69a384cf0) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d808e0c606) …+2 |
| <a id="u-cb22558b6f"></a>L43–48 | 函数 | `async patchRun(me, change)` | 直接改数据库里存着的局面。 | ← [`finish`](#u-32830f0a83) |
| <a id="u-32830f0a83"></a>L51–64 | 函数 | `async finish(me, { win = true, depth = 1, battles = 9, now = NOW } = {})` | 开一局并摆到收尾处，然后打赢或放弃。 | → [`begin`](#u-cf58493acc) [`patchRun`](#u-cb22558b6f)<br>← [`test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')`](#u-56082c4133) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d808e0c606) [`test('同一台设备换个新存档，也领不了第三次')`](#u-89a3736bb6) [`test('周榜：按本周最高分排，带自己的名次，换周清空')`](#u-7f17d24e80) |
| <a id="u-69eb88aa37"></a>L53–56 | 回调 | ↳ `patchRun(me) callback(save)` | 改存着的局面：先补统计并跳到第三层，再把当前战斗改成只差一击的首领战。 |  |
| <a id="u-ddfd23f97d"></a>L59–62 | 回调 | ↳ `patchRun(me) callback(save)` | 改存着的局面：先补统计并跳到第三层，再把当前战斗改成只差一击的首领战。 |  |
| <a id="u-89a1c4ba62"></a>L61 | 回调 | 　↳ `save.battle.enemies.forEach(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-337f1bc31d"></a>L66–83 | 语句 | `test('开局：只能带自己有的和借用的，不能重复，不能跳级')` | 队伍不合规、深度不对、缺编号和已有一局时都开不了。 | → [`addPlayer`](#u-513714f555) [`bad`](#u-825f6f0f37) [`begin`](#u-cf58493acc) |
| <a id="u-e1ebba7333"></a>L66–83 | 回调 | ↳ `async test('开局：只能带自己有的和借用的，不能重复，不能跳级') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-825f6f0f37"></a>L68 | 函数 | 　↳ `bad(more, message)` | 断言某种开局会被拒绝。 | → [`begin`](#u-cf58493acc)<br>← [`test('开局：只能带自己有的和借用的，不能重复，不能跳级')`](#u-337f1bc31d) |
| <a id="u-9b1f6cb435"></a>L81 | 回调 | 　↳ `run.squad.filter(fn) callback(member)` | （内联小回调） |  |
| <a id="u-596df1ac78"></a>L85–94 | 语句 | `test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打')` | 重发开局得到同一局；卡没了照样能继续。 | → [`addPlayer`](#u-513714f555) [`begin`](#u-cf58493acc) |
| <a id="u-8bd42a853c"></a>L85–94 | 回调 | ↳ `async test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e69a384cf0"></a>L96–114 | 语句 | `test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')` | 重发不执行两次，步数、局号、参数不对会报错，不合法动作不算一步。 | → [`addPlayer`](#u-513714f555) [`begin`](#u-cf58493acc) [`act`](#u-c660f8408a) |
| <a id="u-0299a7b00b"></a>L96–114 | 回调 | ↳ `async test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c660f8408a"></a>L99 | 函数 | 　↳ `act(step, action)` | 对这一局执行一步。 | ← [`test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')`](#u-e69a384cf0) |
| <a id="u-56082c4133"></a>L116–138 | 语句 | `test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')` | 检查缘元、每周首通、深度解锁，以及每天两次、换天换周的规则。 | → [`addPlayer`](#u-513714f555) [`finish`](#u-32830f0a83) [`balance`](#u-37d6b63262) |
| <a id="u-151d617820"></a>L116–138 | 回调 | ↳ `async test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d808e0c606"></a>L140–154 | 语句 | `test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')` | 开局就放弃不给奖励也不占次数，重发结算不多发。 | → [`addPlayer`](#u-513714f555) [`begin`](#u-cf58493acc) [`balance`](#u-37d6b63262) [`finish`](#u-32830f0a83) |
| <a id="u-4b246a90ce"></a>L140–154 | 回调 | ↳ `async test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-89a3736bb6"></a>L156–162 | 语句 | `test('同一台设备换个新存档，也领不了第三次')` | 同一设备的两个存档共用奖励次数。 | → [`addPlayer`](#u-513714f555) [`finish`](#u-32830f0a83) |
| <a id="u-af6be21cb4"></a>L156–162 | 回调 | ↳ `async test('同一台设备换个新存档，也领不了第三次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7f17d24e80"></a>L164–184 | 语句 | `test('周榜：按本周最高分排，带自己的名次，换周清空')` | 检查排序、自己的名次、换周清空、不泄漏玩家编号，取过一次后不再解析别人的存档，改名马上生效。 | → [`addPlayer`](#u-513714f555) [`finish`](#u-32830f0a83) |
| <a id="u-5d9c56b923"></a>L164–184 | 回调 | ↳ `async test('周榜：按本周最高分排，带自己的名次，换周清空') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bde0c7e49d"></a>L186–200 | 语句 | `test('选人：拥有的每位一条，预览带生命、加成和牌；图鉴齐全')` | 检查干员列表、预览和图鉴，图鉴里没有禁用的档位词。 | → [`addPlayer`](#u-513714f555) |
| <a id="u-aa8bdaa479"></a>L186–200 | 回调 | ↳ `async test('选人：拥有的每位一条，预览带生命、加成和牌；图鉴齐全') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-82189957f5"></a>L189 | 回调 | 　↳ `owned.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-e3fa1ed087"></a>L192 | 回调 | 　↳ `owned[0].cards.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-14086e68dc"></a>L195 | 回调 | 　↳ `preview.bonuses.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-fd95de0e3a"></a>L198 | 回调 | 　↳ `relics.every(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-fcad19279b"></a>L202–221 | 语句 | `test('图录：见过的才给内容，打完一局还在，没见过的只有代号')` | 见过的牌、收藏品和敌人才下发内容，一局结束后仍然记得；没见过的只有代号。 | → [`addPlayer`](#u-513714f555) [`begin`](#u-cf58493acc) [`count`](#u-611def92f1) |
| <a id="u-745e5af31f"></a>L202–221 | 回调 | ↳ `async test('图录：见过的才给内容，打完一局还在，没见过的只有代号') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-611def92f1"></a>L204 | 函数 | 　↳ `count(list)` | 数出见过的有几个。 | ← [`test('图录：见过的才给内容，打完一局还在，没见过的只有代号')`](#u-fcad19279b) |
| <a id="u-e551f90642"></a>L204 | 回调 | 　　↳ `list.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a8bc1cf7e9"></a>L207 | 回调 | 　↳ `empty.enemies.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-fde8bce7e9"></a>L207 | 回调 | 　↳ `empty.cards.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2452a7efc2"></a>L212 | 回调 | 　↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-c991a75613"></a>L214 | 回调 | 　↳ `during.cards.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1696f2af07"></a>L214 | 回调 | 　↳ `during.cards.filter((item) => item.seen).every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b9744a03aa"></a>L223–230 | 语句 | `test('入口上的一句话不超过 11 个字')` | 检查没玩过、进行中和结束后的三种文案。 | → [`addPlayer`](#u-513714f555) [`begin`](#u-cf58493acc) |
| <a id="u-afcd85e3b1"></a>L223–230 | 回调 | ↳ `async test('入口上的一句话不超过 11 个字') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-22ad285b46"></a>L232–252 | 语句 | `test('路由都要登录，登录后能用')` | 未登录全部 401，登录后各接口可用，包括图录。 | → [`post`](#u-ac28528b12) [`addPlayer`](#u-513714f555) |
| <a id="u-61552f999f"></a>L232–252 | 回调 | ↳ `async test('路由都要登录，登录后能用') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ac28528b12"></a>L235 | 函数 | 　↳ `post(name, payload, headers)` | 向测试实例发一个远征请求。 | ← [`test('路由都要登录，登录后能用')`](#u-22ad285b46) |

### `test/expedition-brief.test.mjs` <a id="f-2f29d8e442"></a>

> 逐张核对小牌面的要点和整句说明，以后加牌漏写会失败。

- 类型 js · 73 行 · 5,001 字节 · blob `d6366fc622` · 解析：acorn (module) · 索引单元 55
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421)、[`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2d7a73da39"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-80e59b1083"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-31a07554db"></a>L4 | `../app/expedition/content/cards.js` | `CARD_IDS, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-c3ff9e8a69"></a>L5 | `../app/expedition/content/keywords.js` | `STATUSES` | [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) |
| <a id="u-b9b8d4ec92"></a>L6 | `../app/expedition/engine/text.js` | `briefOf` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| <a id="u-8e2d51924f"></a>L7 | `../app/expedition/engine/view.js` | `cardView, publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-d7932470b4"></a>L8 | `./expedition-kit.mjs` | `card, fight` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1c911ac0fc"></a>L10 | const | `EVERY` | 参加核对的全部牌，原版和精修各一份，不含杂音。 |  |
| <a id="u-e1af3e9109"></a>L10 | 回调 | ↳ `CARD_IDS.flatMap(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3b865d2ee3"></a>L10 | 回调 | ↳ `CARD_IDS.flatMap((id) => [[id, false], [id, true]]).filter(…([id])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-18eeb80446"></a>L11 | const | `STATUS_ID` | 状态中文名到代号的表。 |  |
| <a id="u-eea72d0eee"></a>L11 | 回调 | ↳ `Object.entries(STATUSES).map(fn) callback([id, { name }])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c32420e55a"></a>L14–34 | const | `RULES` | 说明里的写法和要点里必须有的内容，一一对应。 | → [`has`](#u-0aae393c89) |
| <a id="u-f535319ba4"></a>L15 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-b14bde3bef"></a>L16 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-1f113383c4"></a>L17 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-f363894048"></a>L18 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-24672b85ff"></a>L19 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-3ef261562b"></a>L20 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-015466bcd0"></a>L21 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-4c9eafa64a"></a>L22 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-2fcd0b77fe"></a>L23 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-3468c77207"></a>L24 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-f6f7a76f04"></a>L25 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-f7d6c3395b"></a>L26 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-d76267bd30"></a>L27 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-bce57a88bf"></a>L28 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-7a71683572"></a>L29 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-9cdaa04b34"></a>L30 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-ac3f01643b"></a>L31 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-0db7d8aaa0"></a>L32 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-c96cc2653c"></a>L33 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
| <a id="u-f8ef03b13f"></a>L36 | 函数 | `matches(item, want)` | 一条要点是否符合给出的各个字段。 | ← [`has`](#u-0aae393c89) |
| <a id="u-3fbef83640"></a>L36 | 回调 | ↳ `Object.entries(want).every(fn) callback([key, value])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3a608c84bd"></a>L38–48 | 语句 | `test('小牌面：说明里的代价、条件、持续、对象和次数，要点里都有')` | 逐张核对：说明里写的代价、条件、持续、对象、次数在要点里都有。 | → [`cardView`](02-backend.md#u-932762c90a) [`card`](#u-f3e91cc6d7) |
| <a id="u-3e4c78c513"></a>L38–48 | 回调 | ↳ `test('小牌面：说明里的代价、条件、持续、对象和次数，要点里都有') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0aae393c89"></a>L41 | 函数 | 　↳ `has(want)` | 这张牌有没有一条符合要求的要点。 | → [`matches`](#u-f8ef03b13f)<br>← [`RULES`](#u-c32420e55a) |
| <a id="u-d1df171492"></a>L41 | 回调 | 　　↳ `brief.some(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-04f3b3faee"></a>L46 | 回调 | 　↳ `brief.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-eb27439bf8"></a>L50–64 | 语句 | `test('小牌面：效果数据里的每一条都有着落，代价排在最前，没有条件的不乱加记号')` | 逐张核对：每条效果都有要点，代价在最前，没有条件的不带记号，最多四条。 | → [`briefOf`](02-backend.md#u-e99a5a37b5) [`card`](#u-f3e91cc6d7) |
| <a id="u-7b8552539a"></a>L50–64 | 回调 | ↳ `test('小牌面：效果数据里的每一条都有着落，代价排在最前，没有条件的不乱加记号') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-720c1831a3"></a>L54 | 回调 | 　↳ `def.fx.flatMap(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-89f784a8db"></a>L54 | 回调 | 　　↳ `fx.fx.map(fn) callback(inner)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-71aed28cd1"></a>L55 | 回调 | 　↳ `brief.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-535f4a66e9"></a>L57 | 回调 | 　↳ `brief.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3f4727894d"></a>L57 | 回调 | 　↳ `flat.filter(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-5c348cd254"></a>L58 | 回调 | 　↳ `flat.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-ea21e6fcd2"></a>L59 | 回调 | 　↳ `brief.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b15d0bbf54"></a>L60 | 回调 | 　↳ `brief.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a56fbb32df"></a>L60 | 回调 | 　↳ `brief.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8ce9e9f59f"></a>L60 | 回调 | 　↳ `brief.map((item) => item.cost).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-b0f7bfd0a6"></a>L62 | 回调 | 　↳ `brief.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-204095a350"></a>L66–73 | 语句 | `test('小牌面：手牌里的数字跟着局面变，和整句里的一样')` | 手牌要点里的伤害跟着攻势变，和整句说明一致。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`publicRun`](02-backend.md#u-23c76df20d) |
| <a id="u-d632de03eb"></a>L66–73 | 回调 | ↳ `test('小牌面：手牌里的数字跟着局面变，和整句里的一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0914dbd44a"></a>L72 | 回调 | 　↳ `live.some(fn) callback(part)` | （内联小回调） |  |

### `test/expedition-content.test.mjs` <a id="f-158212eb1e"></a>

> 远征内容的测试：每张牌、每件收藏品和加成真打一遍，与说明逐项比对，并检查内容数量。

- 类型 js · 367 行 · 18,074 字节 · blob `5ce5bfd6ca` · 解析：acorn (module) · 索引单元 158
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5)、[`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd)、[`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/content/squads.js`](02-backend.md#f-3777fedaa6)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-836d774db0"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-828f14c488"></a>L5 | `node:test` | `test` | 外部模块 |
| <a id="u-bc83dc8d7a"></a>L6 | `../app/catalog.js` | `getCard, getCatalogPayload` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-11b7612e8a"></a>L7 | `../app/expedition/content/cards.js` | `CARD_IDS, CARDS, startingCards` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-bc07387029"></a>L8 | `../app/expedition/content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| <a id="u-b30ede7f64"></a>L9 | `../app/expedition/content/events.js` | `EVENTS` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| <a id="u-07693d8228"></a>L10 | `../app/expedition/content/keywords.js` | `PROFESSIONS, STATUSES, TEAMS` | [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) |
| <a id="u-554683cbd0"></a>L11 | `../app/expedition/content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-3fb86fa725"></a>L12 | `../app/expedition/content/squads.js` | `BORROWED, PROFESSION_BONUS` | [`app/expedition/content/squads.js`](02-backend.md#f-3777fedaa6) |
| <a id="u-5134982907"></a>L13 | `../app/expedition/engine/battle.js` | `endTurn, playCard, startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-c38e8c010d"></a>L14 | `../app/expedition/engine/effects.js` | `drawCards, exhaustCard, healUnit, loseHp` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| <a id="u-a551478aef"></a>L15 | `../app/expedition/engine/loot.js` | `gainRelic, priceOf, rollCards` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-8d85728b0e"></a>L16 | `../app/expedition/engine/run.js` | `restAmount` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-18bcc1d167"></a>L17 | `../app/expedition/engine/text.js` | `cardParts, plain, triggerText` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| <a id="u-6b709b5516"></a>L18 | `../app/expedition/engine/view.js` | `relicView` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-f01d0133c1"></a>L19 | `./expedition-kit.mjs` | `card, fight, happened, newRun, promised` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-dc3ea15abe"></a>L21 | const | `RANDOM` | 目标随机、需要单独测的牌。 |  |
| <a id="u-921ff24c75"></a>L24 | 函数 | `immediate(text)` | 从说明里去掉条件句和持续效果，只留打出时必然发生的。 | ← [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](#u-ddd1f8a026) |
| <a id="u-a3e2adc1d3"></a>L24 | 回调 | ↳ `text.split('。').filter(fn) callback(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ddd1f8a026"></a>L26–45 | 语句 | `test('每张牌打出后发生的，和说明写的一样（原版和精修）')` | 每张牌的原版和精修都打一遍，事件和说明里的数字一致。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`playCard`](02-backend.md#u-fa76fc1641) [`plain`](02-backend.md#u-aef6ab1f32) [`cardParts`](02-backend.md#u-6e66dbc676) [`happened`](#u-7973596c70) …+2 |
| <a id="u-a8547e779a"></a>L26–45 | 回调 | ↳ `test('每张牌打出后发生的，和说明写的一样（原版和精修）') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ee85fb460d"></a>L39 | 回调 | 　↳ `def.fx.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-43bfe81877"></a>L40 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-3b30104343"></a>L47–65 | 语句 | `test('随局面增加的牌、随机目标的牌、立刻结算灼燃的牌')` | 检查随局面增加、随机目标和立刻结算灼燃的牌。 | → [`hits`](#u-7aa8610290) [`total`](#u-4a9fa102fd) |
| <a id="u-b2fed37c78"></a>L47–65 | 回调 | ↳ `test('随局面增加的牌、随机目标的牌、立刻结算灼燃的牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4a9fa102fd"></a>L48–55 | 函数 | 　↳ `total(id, prepare = () => {}, up = false)` | 打出指定的牌，返回全部事件。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`playCard`](02-backend.md#u-fa76fc1641)<br>← [`test('随局面增加的牌、随机目标的牌、立刻结算灼燃的牌')`](#u-3b30104343) |
| <a id="u-e8daca94e5"></a>L48 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7aa8610290"></a>L56 | 函数 | 　↳ `hits(events)` | 取出每段伤害。 | ← [`test('随局面增加的牌、随机目标的牌、立刻结算灼燃的牌')`](#u-3b30104343) |
| <a id="u-7a293429be"></a>L56 | 回调 | 　　↳ `events.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af63da5141"></a>L56 | 回调 | 　　↳ `events.filter((event) => event.type === 'hit').map(fn) call…(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ffa63a7483"></a>L57 | 回调 | 　↳ `total('warrior_pursue') callback({ battle })` | （内联小回调） |  |
| <a id="u-841abd95d1"></a>L58 | 回调 | 　↳ `total('tank_edge') callback({ me })` | （内联小回调） |  |
| <a id="u-ee938dd579"></a>L59 | 回调 | 　↳ `total('sig_hoshiguma') callback({ me })` | （内联小回调） |  |
| <a id="u-2818347dc4"></a>L60 | 回调 | 　↳ `total('sig_mlynar') callback({ battle })` | （内联小回调） |  |
| <a id="u-3cdf10f6dc"></a>L61 | 回调 | 　↳ `total('support_bless').find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-db08bd5773"></a>L64 | 回调 | 　↳ `total('sig_logos').filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-fd763926d8"></a>L64 | 回调 | 　↳ `total('sig_logos').filter((event) => event.type === 'lose')…(event)` | （内联小回调） |  |
| <a id="u-5477923d66"></a>L67–85 | 语句 | `test('带条件的效果：条件满足才生效')` | 条件满足和不满足时各测一次。 | → [`count`](#u-1e3e6bff27) [`run`](#u-e658be404e) |
| <a id="u-9d7af0bff0"></a>L67–85 | 回调 | ↳ `test('带条件的效果：条件满足才生效') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e658be404e"></a>L68–75 | 函数 | 　↳ `run(id, prepare)` | 摆好局面后打出一张牌，返回事件类型。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`playCard`](02-backend.md#u-fa76fc1641)<br>← [`test('带条件的效果：条件满足才生效')`](#u-5477923d66) |
| <a id="u-3852a43494"></a>L74 | 回调 | 　　↳ `events.map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-1e3e6bff27"></a>L76 | 函数 | 　↳ `count(types, type)` | 数某种事件出现几次。 | ← [`test('带条件的效果：条件满足才生效')`](#u-5477923d66) |
| <a id="u-f6d558dbce"></a>L76 | 回调 | 　　↳ `types.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-664b3c2fb6"></a>L77 | 回调 | 　↳ `run('pioneer_hold') callback({ battle })` | （内联小回调） |  |
| <a id="u-b4ac193c48"></a>L78 | 回调 | 　↳ `run('pioneer_hold') callback({ battle })` | （内联小回调） |  |
| <a id="u-9d20a2e998"></a>L79 | 回调 | 　↳ `run('special_ambush') callback()` | （内联小回调） |  |
| <a id="u-95361a44bd"></a>L80 | 回调 | 　↳ `run('warrior_execute') callback({ foe })` | （内联小回调） |  |
| <a id="u-24d2ab8d39"></a>L81 | 回调 | 　↳ `run('warrior_execute') callback()` | （内联小回调） |  |
| <a id="u-9cbc99306b"></a>L82 | 回调 | 　↳ `run('sniper_weakspot') callback({ foe })` | （内联小回调） |  |
| <a id="u-88da991022"></a>L83 | 回调 | 　↳ `run('sig_shining') callback({ me })` | （内联小回调） |  |
| <a id="u-abfef5698d"></a>L84 | 回调 | 　↳ `run('sig_shining') callback()` | （内联小回调） |  |
| <a id="u-6d729c17d1"></a>L87 | 函数 | `context({ run, battle }, events)` | 造一份效果结算的上下文。 | ← [`CAUSES.exhaust`](#u-f763a8aad9) [`CAUSES.heal`](#u-98bd2d7be0) [`CAUSES.hurt`](#u-935cb0a5e6) [`CAUSES.kill`](#u-f9f6a8b401) [`CAUSES.shuffle`](#u-e730cad38b) [`hurt`](#u-b916369df2) …+1 |
| <a id="u-42b34e688b"></a>L90–110 | const | `CAUSES` 键：`turnStart` `turnEnd` `discard` `play` `playAttack` `playSkill` `exhaust` `heal` `hurt` `kill` `shuffle` `battleEnd` | 让每种触发时机发生一次的办法。 |  |
| <a id="u-c298f38661"></a>L91 | 函数 | ↳ `CAUSES.turnStart(scene, events)` | 结束回合，进入下一回合。 | → [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-0c2ab6d539"></a>L92 | 函数 | ↳ `CAUSES.turnEnd(scene, events)` | 结束回合，引发回合结束的触发。 | → [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-a4e9d95425"></a>L93 | 函数 | ↳ `CAUSES.discard(scene, events)` | 打一张会弃牌的牌。 | → [`play`](#u-2baf0c9333) |
| <a id="u-a7466fd9cf"></a>L94 | 函数 | ↳ `CAUSES.play(scene, events)` | 打出一张闪身，引发出牌的触发。 | → [`play`](#u-2baf0c9333) |
| <a id="u-396722d91a"></a>L95 | 函数 | ↳ `CAUSES.playAttack(scene, events)` | 打一张攻击牌。 | → [`play`](#u-2baf0c9333) |
| <a id="u-02a8f8505d"></a>L96 | 函数 | ↳ `CAUSES.playSkill(scene, events)` | 打一张技巧牌。 | → [`play`](#u-2baf0c9333) |
| <a id="u-f763a8aad9"></a>L97 | 函数 | ↳ `CAUSES.exhaust(scene, events)` | 消耗一张牌。 | → [`exhaustCard`](02-backend.md#u-9605bc21b8) [`context`](#u-6d729c17d1) [`card`](#u-f3e91cc6d7) |
| <a id="u-98bd2d7be0"></a>L98 | 函数 | ↳ `CAUSES.heal(scene, events)` | 回复一次生命。 | → [`healUnit`](02-backend.md#u-0f5fb0846d) [`context`](#u-6d729c17d1) |
| <a id="u-935cb0a5e6"></a>L99 | 函数 | ↳ `CAUSES.hurt(scene, events)` | 失去一次生命。 | → [`loseHp`](02-backend.md#u-082b8724f3) [`context`](#u-6d729c17d1) |
| <a id="u-f9f6a8b401"></a>L100 | 函数 | ↳ `CAUSES.kill(scene, events)` | 击倒第二名敌人。 | → [`loseHp`](02-backend.md#u-082b8724f3) [`context`](#u-6d729c17d1) |
| <a id="u-e730cad38b"></a>L101–104 | 函数 | ↳ `CAUSES.shuffle(scene, events)` | 清空抽牌堆再抽牌，引发洗牌。 | → [`drawCards`](02-backend.md#u-6d7f390d28) [`context`](#u-6d729c17d1) |
| <a id="u-3db962fd07"></a>L105–109 | 函数 | ↳ `CAUSES.battleEnd(scene, events)` | 用群攻一次打倒全部敌人。 | → [`play`](#u-2baf0c9333)<br>← [`test('队伍加成：每个职业的两档都触发，效果和说明一样')`](#u-91265fc8ab) |
| <a id="u-2baf0c9333"></a>L112–117 | 函数 | `play({ run, battle }, id, events)` | 给手里塞一张指定的牌并打出。 | → [`card`](#u-f3e91cc6d7) [`playCard`](02-backend.md#u-fa76fc1641)<br>← [`CAUSES.discard`](#u-a4e9d95425) [`CAUSES.play`](#u-a7466fd9cf) [`CAUSES.playAttack`](#u-396722d91a) [`CAUSES.playSkill`](#u-02a8f8505d) [`CAUSES.battleEnd`](#u-3db962fd07) [`checked.thermometer`](#u-43a5a4949a) …+2 |
| <a id="u-baa944f65e"></a>L120–130 | 函数 | `effectsAfter(events, mark, trigger, foes)` | 找到触发标记，取出其后的效果和说明里承诺的效果。 | → [`promised`](#u-db683542dd) [`triggerText`](02-backend.md#u-dd91040eda) [`happened`](#u-7973596c70)<br>← [`test('收藏品的触发：时机、次数和效果都和说明一样')`](#u-2fdd9e572d) [`test('队伍加成：每个职业的两档都触发，效果和说明一样')`](#u-91265fc8ab) |
| <a id="u-35a117dc02"></a>L126–128 | 回调 | ↳ `got.forEach(fn) callback(item, index)` | 抽牌数多于承诺时按承诺的算，避免和后续抽牌混在一起。 |  |
| <a id="u-f643d6b737"></a>L132–157 | 语句 | `test('持续牌：到了时机就触发，效果和说明一样')` | 每张持续牌到时机才触发，效果和说明一致。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`playCard`](02-backend.md#u-fa76fc1641) [`promised`](#u-db683542dd) [`triggerText`](02-backend.md#u-dd91040eda) [`happened`](#u-7973596c70) |
| <a id="u-f4de4e43fe"></a>L132–157 | 回调 | ↳ `test('持续牌：到了时机就触发，效果和说明一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b119b257af"></a>L134–155 | 回调 | 　↳ `CARDS.get(id).fx.filter((fx) => fx.op === 'aura').forEach(f…(aura)` | 测一个持续效果的原版和精修。 |  |
| <a id="u-2144c1c983"></a>L134 | 回调 | 　↳ `CARDS.get(id).fx.filter(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-f7f22812ab"></a>L144 | 回调 | 　　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-f599ffe104"></a>L147 | 回调 | 　　↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-e8c1895764"></a>L151 | 回调 | 　　↳ `got.forEach(fn) callback(item, index)` | （内联小回调） |  |
| <a id="u-1b9da8a38e"></a>L153 | 回调 | 　　↳ `got.map(fn) callback([kind, n])` | （内联小回调） |  |
| <a id="u-17e6b99650"></a>L153 | 回调 | 　　↳ `want.map(fn) callback([kind, n])` | （内联小回调） |  |
| <a id="u-2fdd9e572d"></a>L159–187 | 语句 | `test('收藏品的触发：时机、次数和效果都和说明一样')` | 每件有触发的收藏品按时机、次数和条件检查。 | → [`fight`](#u-44c1cb3308) [`effectsAfter`](#u-baa944f65e) [`strip`](#u-d2dfe56874) [`relicView`](02-backend.md#u-1853d08b4f) [`triggerText`](02-backend.md#u-dd91040eda) |
| <a id="u-0d9890bd70"></a>L159–187 | 回调 | ↳ `test('收藏品的触发：时机、次数和效果都和说明一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-55d88d6668"></a>L170 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-7482a13be9"></a>L175 | 回调 | 　↳ `effectsAfter(events) callback(event)` | （内联小回调） |  |
| <a id="u-d2dfe56874"></a>L176 | 函数 | 　↳ `strip(list)` | 只留效果种类和数值。 | ← [`test('收藏品的触发：时机、次数和效果都和说明一样')`](#u-2fdd9e572d) |
| <a id="u-7c76182fe5"></a>L176 | 回调 | 　　↳ `list.map(fn) callback([kind, n])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6f88df1e78"></a>L182 | 回调 | 　↳ `more.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-8e0ab56f24"></a>L184 | 回调 | 　↳ `fight({ relics: [id] }).opening.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-7332cdbed2"></a>L189–213 | 语句 | `test('荆棘手套：每回合第一次受伤让全体敌人各失去 1 点生命，挡住的不算，换一场重新计')` | 手套的次数、全挡住不触发、跨战斗重新计数和说明文字。 | → [`fight`](#u-44c1cb3308) [`relicView`](02-backend.md#u-1853d08b4f) [`endTurn`](02-backend.md#u-512bb486fe) [`hurt`](#u-b916369df2) [`startBattle`](02-backend.md#u-e75b1f989b) |
| <a id="u-0b7c6faacd"></a>L189–213 | 回调 | ↳ `test('荆棘手套：每回合第一次受伤让全体敌人各失去 1 点生命，挡住的不算，换一场重新计') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b916369df2"></a>L191–195 | 函数 | 　↳ `hurt()` | 让我方受一次伤，返回敌人各失去多少生命。 | → [`loseHp`](02-backend.md#u-082b8724f3) [`context`](#u-6d729c17d1)<br>← [`test('荆棘手套：每回合第一次受伤让全体敌人各失去 1 点生命，挡住的不算，换一场重新计')`](#u-7332cdbed2) |
| <a id="u-0d27a88e48"></a>L194 | 回调 | 　　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-3745294196"></a>L194 | 回调 | 　　↳ `events.filter((event) => event.type === 'lose' && event.who…(event)` | （内联小回调） |  |
| <a id="u-9f3dac43c1"></a>L202 | 回调 | 　↳ `blocked.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-f4330cf51c"></a>L202 | 回调 | 　↳ `blocked.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-93d143ac0b"></a>L215–223 | 语句 | `test('荆棘手套：改之前开的局接着打不出错，已经拿到的反击留着')` | 旧局带着旧手套接着打不出错，已有的反击保留。 | → [`fight`](#u-44c1cb3308) [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-b826f3e80d"></a>L215–223 | 回调 | ↳ `test('荆棘手套：改之前开的局接着打不出错，已经拿到的反击留着') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-eface63b15"></a>L221 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-453b0d1341"></a>L225–279 | 语句 | `test('收藏品的常驻修正逐个生效')` | 每件带常驻修正的收藏品都有对应检查，一件不漏。 |  |
| <a id="u-a36f52fe71"></a>L225–279 | 回调 | ↳ `test('收藏品的常驻修正逐个生效') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f67ee66886"></a>L226 | 函数 | 　↳ `has(...ids)` | 摆一场带指定收藏品的战斗。 | → [`fight`](#u-44c1cb3308)<br>← [`checked.thermometer`](#u-43a5a4949a) [`checked.rope`](#u-e9c60d49ac) [`checked.lens`](#u-1895df64c7) [`checked.needle`](#u-37d3416f87) [`checked.reactor`](#u-f6671834d3) [`checked.backpack`](#u-32e35c4e61) …+4 |
| <a id="u-43a5a4949a"></a>L228–232 | 函数 | 　↳ `checked.thermometer()` | 施加灼燃多 1 层。 | → [`has`](#u-f67ee66886) [`play`](#u-2baf0c9333) |
| <a id="u-e9c60d49ac"></a>L233–237 | 函数 | 　↳ `checked.rope()` | 施加束缚多 1 层。 | → [`has`](#u-f67ee66886) [`play`](#u-2baf0c9333) |
| <a id="u-1895df64c7"></a>L238–244 | 函数 | 　↳ `checked.lens()` | 易伤伤害提高到 175%。 | → [`has`](#u-f67ee66886) [`play`](#u-2baf0c9333) |
| <a id="u-4a59e377e9"></a>L243 | 回调 | 　　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-37d3416f87"></a>L245–251 | 函数 | 　↳ `checked.needle()` | 倒下时回复一次，第二次就输。 | → [`has`](#u-f67ee66886) [`loseHp`](02-backend.md#u-082b8724f3) [`context`](#u-6d729c17d1) |
| <a id="u-f6671834d3"></a>L252–256 | 函数 | 　↳ `checked.reactor()` | 费用多 1、抽牌少 1。 | → [`has`](#u-f67ee66886) |
| <a id="u-169f23afeb"></a>L254 | 回调 | 　　↳ `opening.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-63155c06db"></a>L255 | 回调 | 　　↳ `opening.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-32e35c4e61"></a>L257–260 | 函数 | 　↳ `checked.backpack()` | 费用多 1、休整回复变少。 | → [`has`](#u-f67ee66886) [`restAmount`](02-backend.md#u-dc90518d6a) |
| <a id="u-30a6697b1b"></a>L258 | 回调 | 　　↳ `has('backpack').opening.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-28ef472865"></a>L261 | 函数 | 　↳ `checked.recorder()` | 第一回合共抽 7 张。 | → [`has`](#u-f67ee66886) |
| <a id="u-2aeb0d913e"></a>L261 | 回调 | 　　↳ `has('recorder').opening.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-16f5aa2cd2"></a>L262–270 | 函数 | 　↳ `checked.bulwark()` | 回合开始保留一半护盾。 | → [`has`](#u-f67ee66886) [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-25357c2e3d"></a>L267 | 回调 | 　　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-08eda2aa3c"></a>L268 | 回调 | 　　↳ `events.slice(0, events.indexOf(kept)).filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-65cbf0c9ec"></a>L271 | 函数 | 　↳ `checked.card()` | 行商打八折。 | → [`priceOf`](02-backend.md#u-7fa21abc59) [`has`](#u-f67ee66886) |
| <a id="u-b4f677a5ab"></a>L272 | 函数 | 　↳ `checked.lunchbox()` | 休整回复变多。 | → [`restAmount`](02-backend.md#u-dc90518d6a) [`has`](#u-f67ee66886) |
| <a id="u-cc999ac6e0"></a>L273 | 函数 | 　↳ `checked.map()` | 说明写着补给 +30%。 | → [`relicView`](02-backend.md#u-1853d08b4f) |
| <a id="u-52c8d4c035"></a>L274 | 函数 | 　↳ `checked.sketchbook()` | 说明写着多 1 张可选。 | → [`relicView`](02-backend.md#u-1853d08b4f) |
| <a id="u-d058b0d9ae"></a>L276 | 回调 | 　↳ `[...RELICS.values()].filter(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-a47689824d"></a>L276 | 回调 | 　↳ `[...RELICS.values()].filter((relic) => relic.mods).map(fn) …(relic)` | （内联小回调） |  |
| <a id="u-5ab80d377f"></a>L281–290 | 语句 | `test('拿到就生效的收藏品')` | 检查补给、生命上限和随机精修立刻生效。 | → [`newRun`](#u-0cb7f86f25) [`gainRelic`](02-backend.md#u-d545e46a4b) |
| <a id="u-0d53f659ea"></a>L281–290 | 回调 | ↳ `test('拿到就生效的收藏品') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b5c0bb6359"></a>L289 | 回调 | 　↳ `run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-91265fc8ab"></a>L292–306 | 语句 | `test('队伍加成：每个职业的两档都触发，效果和说明一样')` | 每个职业的两档加成都触发且效果一致。 | → [`getCatalogPayload`](02-backend.md#u-07c75f3369) [`fight`](#u-44c1cb3308) [`CAUSES.battleEnd`](#u-3db962fd07) [`effectsAfter`](#u-baa944f65e) |
| <a id="u-0ca2612fd0"></a>L292–306 | 回调 | ↳ `test('队伍加成：每个职业的两档都触发，效果和说明一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-67a88fd997"></a>L293 | 回调 | 　↳ `getCatalogPayload().cards.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ca9772fc92"></a>L295–304 | 回调 | 　↳ `levels.forEach(fn) callback([trigger], level)` | 组一支凑够人数的队伍，检查这一档加成。 |  |
| <a id="u-9bee1a73e6"></a>L296 | 回调 | 　　↳ `cards.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-40fd5c56c8"></a>L297 | 回调 | 　　↳ `cards.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7c3e77d911"></a>L298 | 回调 | 　　↳ `[...same, ...rest].map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1869dbe770"></a>L302 | 回调 | 　　↳ `effectsAfter(events) callback(event)` | （内联小回调） |  |
| <a id="u-f058aeae01"></a>L303 | 回调 | 　　↳ `got.map(fn) callback([kind, n])` | （内联小回调） |  |
| <a id="u-14a5e8e075"></a>L303 | 回调 | 　　↳ `want.map(fn) callback([kind, n])` | （内联小回调） |  |
| <a id="u-c488bb7b56"></a>L308–323 | 语句 | `test('内容数量和要求一致')` | 检查状态、敌人、收藏品、际遇和专属牌的数量，名字和效果不重复。 | → [`kinds`](#u-e552b552c2) [`relicView`](02-backend.md#u-1853d08b4f) |
| <a id="u-f5a6465023"></a>L308–323 | 回调 | ↳ `test('内容数量和要求一致') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e552b552c2"></a>L309 | 函数 | 　↳ `kinds(kind)` | 取某一类敌人。 | ← [`test('内容数量和要求一致')`](#u-c488bb7b56) |
| <a id="u-ff96bfc82d"></a>L309 | 回调 | 　　↳ `[...ENEMIES.values()].filter(fn) callback(enemy)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4c7faa866e"></a>L315 | 回调 | 　↳ `CARD_IDS.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-49c39b45be"></a>L316 | 回调 | 　↳ `[...RELICS.values()].map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-1d0d3788c5"></a>L317 | 回调 | 　↳ `[...CARDS.values()].map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-5314850339"></a>L318 | 回调 | 　↳ `[...RELICS.keys()].map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-b3df4dfc98"></a>L321 | 回调 | 　↳ `[...CARDS.values()].filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0e575882f8"></a>L325–335 | 语句 | `test('敌人、专属牌和借用干员都是目录里真有的干员，首领是 6 星精二')` | 检查干员 id 存在、首领是 6 星精二、动作顺序都有定义。 | → [`getCard`](02-backend.md#u-f490bffee4) [`getCatalogPayload`](02-backend.md#u-07c75f3369) |
| <a id="u-d7fd98b30a"></a>L325–335 | 回调 | ↳ `test('敌人、专属牌和借用干员都是目录里真有的干员，首领是 6 星精二') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d784261684"></a>L332 | 回调 | 　↳ `CARD_IDS.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-accb471273"></a>L337–347 | 语句 | `test('每位干员固定带三张牌，有攻有防；同职业的带法不止一种')` | 检查分配稳定、有攻有防，同职业至少 6 种带法。 | → [`getCatalogPayload`](02-backend.md#u-07c75f3369) [`startingCards`](02-backend.md#u-3b3afc1ec4) |
| <a id="u-00d2dfc2c4"></a>L337–347 | 回调 | ↳ `test('每位干员固定带三张牌，有攻有防；同职业的带法不止一种') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5bb206f794"></a>L342 | 回调 | 　↳ `CARDS.get(list[0]).fx.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-8ed7d7f7c9"></a>L343 | 回调 | 　↳ `CARDS.get(list[1]).fx.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-6a0f1afbce"></a>L349–360 | 语句 | `test('一次摆出来的牌里，同一位干员最多两张：行商五张、强敌四张都一样，没有客串也摆得满')` | 三百个种子下，行商和强敌奖励里同一位干员都不超过两张，且数量摆满。 | → [`newRun`](#u-0cb7f86f25) [`rollCards`](02-backend.md#u-9226a87d8b) |
| <a id="u-b1ec0fa60d"></a>L349–360 | 回调 | ↳ `test('一次摆出来的牌里，同一位干员最多两张：行商五张、强敌四张都一样，没有客串也摆得满') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2873b238a"></a>L354 | 回调 | 　↳ `rollCards(run, kind, count).map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0ef06c0b78"></a>L356 | 回调 | 　↳ `keys.every(fn) callback(key)` | （内联小回调） |  |
| <a id="u-17c7238f10"></a>L356 | 回调 | 　　↳ `keys.filter(fn) callback(other)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d6c69be919"></a>L362–367 | 语句 | `test('三选一里会出现没带来的干员的牌')` | 检查队外干员的牌会出现并带标记。 | → [`newRun`](#u-0cb7f86f25) [`rollCards`](02-backend.md#u-9226a87d8b) |
| <a id="u-1d77b26ed7"></a>L362–367 | 回调 | ↳ `test('三选一里会出现没带来的干员的牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1c2eb6fcd2"></a>L364 | 回调 | 　↳ `Array.from({ length: 40 }) callback()` | （内联小回调） |  |
| <a id="u-c54c13bd8f"></a>L365 | 回调 | 　↳ `seen.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3e5949c330"></a>L366 | 回调 | 　↳ `seen.every(fn) callback(item)` | （内联小回调） |  |

### `test/expedition-engine.test.mjs` <a id="f-1a3672fe05"></a>

> 远征规则的测试：结算顺序、状态、意图、阶段、路线、整局流程、计分和信息不泄漏。

- 类型 js · 380 行 · 18,018 字节 · blob `fc99245a1a` · 解析：acorn (module) · 索引单元 118
- 引用：[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616)、[`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892)、[`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64)、[`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323)、[`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1)、[`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)、[`test/seeded.mjs`](#f-c3eaed9d23)、[`tools/expedition-bot.mjs`](#f-3e24959710)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8566ac97f8"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-c0e9b083ca"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-693822e7d1"></a>L4 | `../app/expedition/content/balance.js` | `REWARD` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-52b51d7490"></a>L5 | `../app/expedition/content/depths.js` | `depthMods, MAX_DEPTH` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| <a id="u-d21f0bbb16"></a>L6 | `../app/expedition/content/enemies-normal.js` | `ENCOUNTERS` | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) |
| <a id="u-d92b4e62d6"></a>L7 | `../app/expedition/content/enemies-strong.js` | `BOSS_BY_ACT, ELITES_BY_ACT` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| <a id="u-e3d7cfc249"></a>L8 | `../app/expedition/content/events.js` | `EVENTS` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| <a id="u-867ef09ad5"></a>L9 | `../app/expedition/engine/battle.js` | `endTurn, playCard` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-b05f2ff24d"></a>L10 | `../app/expedition/engine/intent.js` | `intentOf` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| <a id="u-2eca8ef67a"></a>L11 | `../app/expedition/engine/map.js` | `createMap, nextNodes, ROWS` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| <a id="u-a8b297fa44"></a>L12 | `../app/expedition/engine/preview.js` | `previewCard` | [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0) |
| <a id="u-286bd2c8e7"></a>L13 | `../app/expedition/engine/run.js` | `createRun, perform, step` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-504cb5473a"></a>L14 | `../app/expedition/engine/score.js` | `coinsOf, scoreOf` | [`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302) |
| <a id="u-81c2407c74"></a>L15 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-65f910278f"></a>L16 | `../tools/expedition-bot.mjs` | `nextAction` | [`tools/expedition-bot.mjs`](#f-3e24959710) |
| <a id="u-bdbeed8633"></a>L17 | `./expedition-kit.mjs` | `card, fight, newRun, PLAIN` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |
| <a id="u-fa8e56d2a3"></a>L18 | `./seeded.mjs` | `seeded` | [`test/seeded.mjs`](#f-c3eaed9d23) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-306e447565"></a>L20–24 | 函数 | `use({ run }, item, more = {})` | 对第一名敌人打出一张牌，返回事件。 | → [`playCard`](02-backend.md#u-fa76fc1641)<br>← [`test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命')`](#u-67b86d9e21) [`test('穿透不看护盾；连击逐段结算，每段都挨反击')`](#u-9fa7112030) [`test('预计伤害和真打出去的一样，算预计不改动局面')`](#u-030d6dfc1d) [`test('每个敌人的意图和实际行动一致，行动顺序有规律')`](#u-4dcfcfcd89) [`test('首领换阶段：越过血线立刻换，立刻更新意图')`](#u-308454e151) |
| <a id="u-01e3abb5ac"></a>L25 | 函数 | `hitsIn(events)` | 取出攻击事件。 | ← [`test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命')`](#u-67b86d9e21) [`test('穿透不看护盾；连击逐段结算，每段都挨反击')`](#u-9fa7112030) [`test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用')`](#u-8b7b4abf2b) [`test('预计伤害和真打出去的一样，算预计不改动局面')`](#u-030d6dfc1d) |
| <a id="u-18f586381a"></a>L25 | 回调 | ↳ `events.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-67b86d9e21"></a>L27–36 | 语句 | `test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命')` | 检查攻势、虚弱、易伤、取整和护盾的先后。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`hitsIn`](#u-01e3abb5ac) [`use`](#u-306e447565) |
| <a id="u-fa58bc9ed9"></a>L27–36 | 回调 | ↳ `test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9fa7112030"></a>L38–47 | 语句 | `test('穿透不看护盾；连击逐段结算，每段都挨反击')` | 检查无视护盾、连击分段和逐段反击。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`hitsIn`](#u-01e3abb5ac) [`use`](#u-306e447565) |
| <a id="u-28580c7b4f"></a>L38–47 | 回调 | ↳ `test('穿透不看护盾；连击逐段结算，每段都挨反击') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-61e31456e7"></a>L45 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-a2e7b10482"></a>L45 | 回调 | 　↳ `events.filter((event) => ['hit', 'lose'].includes(event.typ…(event)` | （内联小回调） |  |
| <a id="u-27653c8faf"></a>L49–59 | 语句 | `test('灼燃：行动前按层数失去生命再减 1 层，不看护盾')` | 检查灼燃在行动前结算、不看护盾、每次减 1 层。 | → [`fight`](#u-44c1cb3308) [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-eb5c63e3c0"></a>L49–59 | 回调 | ↳ `test('灼燃：行动前按层数失去生命再减 1 层，不看护盾') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0ecc27d244"></a>L55 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-98f2d4eb6c"></a>L57 | 回调 | 　↳ `events.map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-4d8522b2b2"></a>L61–76 | 语句 | `test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮')` | 检查再生，以及易伤、虚弱减层的时机。 | → [`fight`](#u-44c1cb3308) [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-080be1c62f"></a>L61–76 | 回调 | ↳ `test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b07c34f6bd"></a>L69 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-8b7b4abf2b"></a>L78–89 | 语句 | `test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用')` | 检查敌人跳过行动、上限提高和玩家少费用。 | → [`fight`](#u-44c1cb3308) [`intentOf`](02-backend.md#u-1018e40baa) [`endTurn`](02-backend.md#u-512bb486fe) [`hitsIn`](#u-01e3abb5ac) |
| <a id="u-bec2eccf4c"></a>L78–89 | 回调 | ↳ `test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e384328d7f"></a>L91–101 | 语句 | `test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌')` | 检查护盾清空、弃手牌和洗牌。 | → [`fight`](#u-44c1cb3308) [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-04d6245cda"></a>L91–101 | 回调 | ↳ `test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d226d15e4e"></a>L99 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-7063955b94"></a>L103–115 | 语句 | `test('不合规矩的出牌会被挡下，局面不变')` | 检查各种不合法出牌的报错。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`bad`](#u-9bccd80f0f) |
| <a id="u-d44f1a7de0"></a>L103–115 | 回调 | ↳ `test('不合规矩的出牌会被挡下，局面不变') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9bccd80f0f"></a>L106 | 函数 | 　↳ `bad(more, message)` | 断言某次出牌会报错。 | → [`playCard`](02-backend.md#u-fa76fc1641)<br>← [`test('不合规矩的出牌会被挡下，局面不变')`](#u-7063955b94) |
| <a id="u-43488753c9"></a>L106 | 回调 | 　　↳ `assert.throws(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-030d6dfc1d"></a>L117–132 | 语句 | `test('预计伤害和真打出去的一样，算预计不改动局面')` | 预计与实际逐段相同，且计算预计不改动局面。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`previewCard`](02-backend.md#u-b58dcbefc7) [`hitsIn`](#u-01e3abb5ac) [`use`](#u-306e447565) [`sort`](#u-8c90d36e49) |
| <a id="u-5aa57dc31c"></a>L117–132 | 回调 | ↳ `test('预计伤害和真打出去的一样，算预计不改动局面') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-341989be29"></a>L128 | 回调 | 　↳ `(preview.e1 \|\| preview.all).flatMap(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-c710d4608b"></a>L128 | 回调 | 　　↳ `entry.hits.map(fn) callback(n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8c90d36e49"></a>L129 | 函数 | 　↳ `sort(items)` | 排序后比较，不计先后。 | ← [`test('预计伤害和真打出去的一样，算预计不改动局面')`](#u-030d6dfc1d) |
| <a id="u-bfa66221b5"></a>L130 | 回调 | 　↳ `actual.map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-b75effc68a"></a>L135–149 | 函数 | `checkActs(shown, events, act)` | 比对意图和敌人真正做的事。 | ← [`test('每个敌人的意图和实际行动一致，行动顺序有规律')`](#u-4dcfcfcd89) |
| <a id="u-506821a70f"></a>L137 | 回调 | ↳ `mine.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-5a588c8e65"></a>L141 | 回调 | ↳ `own.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-bc7a03cad2"></a>L142 | 回调 | ↳ `shown.parts.filter(fn) callback(part)` | （内联小回调） |  |
| <a id="u-67f718c504"></a>L142 | 回调 | ↳ `shown.parts.filter((part) => part.type === 'attack').flatMa…(part)` | （内联小回调） |  |
| <a id="u-fd5109fba4"></a>L143 | 回调 | ↳ `hits.map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-f496b2e6c5"></a>L144 | 回调 | ↳ `shown.parts.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4ffe45383c"></a>L145 | 回调 | ↳ `own.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-95905c226a"></a>L147 | 回调 | ↳ `shown.parts.filter(fn) callback(part)` | （内联小回调） |  |
| <a id="u-2abd76ca6f"></a>L147 | 回调 | ↳ `shown.parts.filter((part) => part.type === 'noise').reduce(…(sum, part)` | （内联小回调） |  |
| <a id="u-5b61334870"></a>L148 | 回调 | ↳ `own.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-4dcfcfcd89"></a>L151–174 | 语句 | `test('每个敌人的意图和实际行动一致，行动顺序有规律')` | 每种敌人连打 12 回合，走遍各阶段逐次比对。 | → [`fight`](#u-44c1cb3308) [`card`](#u-f3e91cc6d7) [`use`](#u-306e447565) [`intentOf`](02-backend.md#u-1018e40baa) [`endTurn`](02-backend.md#u-512bb486fe) [`checkActs`](#u-b75effc68a) |
| <a id="u-60ac14f739"></a>L151–174 | 回调 | ↳ `test('每个敌人的意图和实际行动一致，行动顺序有规律') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-05b9ae3f50"></a>L152 | 回调 | 　↳ `ENCOUNTERS.flatMap(fn) callback(act)` | （内联小回调） |  |
| <a id="u-c57f436c04"></a>L168 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-308454e151"></a>L176–186 | 语句 | `test('首领换阶段：越过血线立刻换，立刻更新意图')` | 越过血线立刻换阶段并更新意图。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`use`](#u-306e447565) |
| <a id="u-1589efec4e"></a>L176–186 | 回调 | ↳ `test('首领换阶段：越过血线立刻换，立刻更新意图') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4a758a6dc7"></a>L182 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-c5c83dcbb7"></a>L185 | 回调 | 　↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-9f25b6adc3"></a>L188–193 | 语句 | `test('拖到后面敌人会越来越强，不能无限拖下去')` | 检查拖延时敌人加攻势。 | → [`fight`](#u-44c1cb3308) [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-494c641951"></a>L188–193 | 回调 | ↳ `test('拖到后面敌人会越来越强，不能无限拖下去') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-77162b3255"></a>L195–220 | 语句 | `test('路线：第一排作战、首领前休整，没有交叉、断头和连着的重复，每层都有行商、强敌和际遇')` | 用 300 个种子检查路线的全部规则。 | → [`createMap`](02-backend.md#u-4393881025) [`parents`](#u-557283655e) [`count`](#u-1c1337f0d6) |
| <a id="u-141ca64863"></a>L195–220 | 回调 | ↳ `test('路线：第一排作战、首领前休整，没有交叉、断头和连着的重复，每层都有行商、强敌和际遇') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b4c224b2c4"></a>L200 | 回调 | 　↳ `nodes.map(fn) callback(node)` | （内联小回调） |  |
| <a id="u-557283655e"></a>L201 | 函数 | 　↳ `parents(id)` | 取连到某节点的上一排节点。 | ← [`test('路线：第一排作战、首领前休整，没有交叉、断头和连着的重复，每层都有行商、强敌和际遇')`](#u-77162b3255) |
| <a id="u-b71960e161"></a>L201 | 回调 | 　　↳ `nodes.filter(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dff0ed8cca"></a>L204 | 回调 | 　↳ `node.next.every(fn) callback(id)` | （内联小回调） |  |
| <a id="u-26349c4259"></a>L209 | 回调 | 　↳ `node.next.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-ddcc49e8d9"></a>L211 | 回调 | 　↳ `next.next.every(fn) callback(id)` | （内联小回调） |  |
| <a id="u-4d33fb2614"></a>L213 | 回调 | 　↳ `nodes.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1c1337f0d6"></a>L217 | 函数 | 　↳ `count(kind)` | 数某种类型的节点。 | ← [`test('路线：第一排作战、首领前休整，没有交叉、断头和连着的重复，每层都有行商、强敌和际遇')`](#u-77162b3255) |
| <a id="u-c6c8c930a2"></a>L217 | 回调 | 　　↳ `nodes.filter(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2468ddb39a"></a>L222–231 | 语句 | `test('只能走相邻的节点；画面不对的动作会被挡下')` | 检查走错路和画面不对的动作会报错，`step` 不改原局面。 | → [`newRun`](#u-0cb7f86f25) [`step`](02-backend.md#u-e12a502d6f) [`nextNodes`](02-backend.md#u-c2ff3bb974) |
| <a id="u-57d1375349"></a>L222–231 | 回调 | ↳ `test('只能走相邻的节点；画面不对的动作会被挡下') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6494610642"></a>L224 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-fc5532d701"></a>L225 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-747a8ce4db"></a>L226 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-aed10d9fce"></a>L234–238 | 函数 | `at(screen, more = {})` | 直接造一个处于某画面的局。 | → [`newRun`](#u-0cb7f86f25)<br>← [`test('休整二选一；行商买牌、买收藏品、删牌，补给不够就买不了')`](#u-ab2a820843) [`test('际遇：每个选项都能选，补给和牌的条件挡得住，选完才能走')`](#u-174f8fed79) |
| <a id="u-ab2a820843"></a>L240–269 | 语句 | `test('休整二选一；行商买牌、买收藏品、删牌，补给不够就买不了')` | 检查休整、买牌、买收藏品和删牌的规则。 | → [`at`](#u-aed10d9fce) [`perform`](02-backend.md#u-9f6bfb6fa9) [`newRun`](#u-0cb7f86f25) |
| <a id="u-148004bc8e"></a>L240–269 | 回调 | ↳ `test('休整二选一；行商买牌、买收藏品、删牌，补给不够就买不了') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fc8f431b5d"></a>L249 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-a6e0a3e888"></a>L252 | 回调 | 　↳ `run.map.nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-32014d4b8a"></a>L253 | 回调 | 　↳ `run.map.nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-d964c79026"></a>L259 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-4ecac4702d"></a>L264 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-4b7944a92b"></a>L266 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-0036a52844"></a>L271–296 | 语句 | `test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层')` | 检查各类战斗的奖励、影响奖励的收藏品和进入下一层。 | → [`win`](#u-f8110fc46b) [`perform`](02-backend.md#u-9f6bfb6fa9) |
| <a id="u-e41c4b86a2"></a>L271–296 | 回调 | ↳ `test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f8110fc46b"></a>L272–283 | 函数 | 　↳ `win(kind, relics = [])` | 造一场一击就赢的战斗并打赢。 | → [`newRun`](#u-0cb7f86f25) [`fight`](#u-44c1cb3308) [`card`](#u-f3e91cc6d7) [`perform`](02-backend.md#u-9f6bfb6fa9)<br>← [`test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层')`](#u-0036a52844) |
| <a id="u-f14802a228"></a>L274 | 回调 | 　　↳ `relics.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-174f8fed79"></a>L298–316 | 语句 | `test('际遇：每个选项都能选，补给和牌的条件挡得住，选完才能走')` | 每个际遇的每个选项都选一遍，并检查条件和死亡。 | → [`at`](#u-aed10d9fce) [`perform`](02-backend.md#u-9f6bfb6fa9) |
| <a id="u-d044021dfc"></a>L298–316 | 回调 | ↳ `test('际遇：每个选项都能选，补给和牌的条件挡得住，选完才能走') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-011310e2ec"></a>L300–311 | 回调 | 　↳ `options.forEach(fn) callback(option, index)` | 用几个种子测一个选项。 |  |
| <a id="u-23d2e10ff5"></a>L304 | 回调 | 　　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-d453090737"></a>L310 | 回调 | 　　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-be1fb256fe"></a>L318–324 | 语句 | `test('深度：限制逐级叠加，起始生命和敌人数值跟着变')` | 检查限制叠加和起始生命。 | → [`depthMods`](02-backend.md#u-04aaf0f463) [`start`](#u-36aec3c303) |
| <a id="u-ff8a7d1dd2"></a>L318–324 | 回调 | ↳ `test('深度：限制逐级叠加，起始生命和敌人数值跟着变') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-11669309cb"></a>L320 | 回调 | 　↳ `Object.values(depthMods(MAX_DEPTH)).every(fn) callback(value)` | （内联小回调） |  |
| <a id="u-36aec3c303"></a>L321 | 函数 | 　↳ `start(depth)` | 按深度新开一局。 | → [`newRun`](#u-0cb7f86f25)<br>← [`test('深度：限制逐级叠加，起始生命和敌人数值跟着变')`](#u-be1fb256fe) |
| <a id="u-7902c6acf0"></a>L326–340 | 语句 | `test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120')` | 检查分数、深度倍率、最低胜场和封顶。 | → [`newRun`](#u-0cb7f86f25) [`scoreOf`](02-backend.md#u-a4a03b1e5b) [`coinsOf`](02-backend.md#u-e14d3bd63b) |
| <a id="u-dca3c692bc"></a>L326–340 | 回调 | ↳ `test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c9e7118c82"></a>L343–356 | 函数 | `checkHidden(run)` | 检查公开局面没有内部字段，且换抽牌顺序后内容不变。 | → [`publicRun`](02-backend.md#u-23c76df20d)<br>← [`play`](#u-9da5334090) |
| <a id="u-6e3e8b1dd2"></a>L348 | 回调 | ↳ `run.battle.draw.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-c3b941ae40"></a>L349 | 回调 | ↳ `view.battle.draw.cards.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-365dd9e71a"></a>L350 | 回调 | ↳ `[...shown].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-e9bb21d303"></a>L350 | 回调 | ↳ `[...order].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-8d9e9e2b78"></a>L358–380 | 语句 | `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的')` | 自动打 10 局，检查不卡住、可存取、可复现和不泄漏。 | → [`play`](#u-9da5334090) |
| <a id="u-4ea3d0c84f"></a>L358–380 | 回调 | ↳ `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9da5334090"></a>L360–377 | 函数 | 　↳ `play(reload)` | 自动打完一局，可选每步存取一遍。 | → [`seeded`](#u-b145cf7dfa) [`createRun`](02-backend.md#u-f4a8ecb483) [`newRun`](#u-0cb7f86f25) [`checkHidden`](#u-c9e7118c82) [`perform`](02-backend.md#u-9f6bfb6fa9) [`nextAction`](#u-086fb39ec6)<br>← [`test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的')`](#u-8d9e9e2b78) |
| <a id="u-e91c16360f"></a>L374 | 回调 | 　　↳ `run.deck.map(fn) callback(item)` | （内联小回调） |  |

### `test/expedition-fair.test.mjs` <a id="f-9186dd5698"></a>

> 远征的公平性测试：意图数字等于实际伤害，同一回合不能无限打下去。

- 类型 js · 144 行 · 7,105 字节 · blob `1c82f565f5` · 解析：acorn (module) · 索引单元 44
- 被引用：[`tools/expedition-loops.mjs`](#f-859036633c)
- 引用：[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892)、[`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)、[`test/seeded.mjs`](#f-c3eaed9d23)、[`tools/expedition-loops.mjs`](#f-859036633c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-88f3a81326"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-6bf53b426a"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-a38680e364"></a>L4 | `../app/expedition/content/balance.js` | `PLAY_CAP` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-8defed5674"></a>L5 | `../app/expedition/content/cards.js` | `CARD_IDS, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-2b914b6e80"></a>L6 | `../app/expedition/content/enemies-strong.js` | `BOSS_BY_ACT, ELITES_BY_ACT` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| <a id="u-9ed58da977"></a>L7 | `../app/expedition/content/enemies-normal.js` | `ENCOUNTERS` | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) |
| <a id="u-59cf97a4c7"></a>L8 | `../app/expedition/content/relics.js` | `BOSS_RELICS, NORMAL_RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-f922e2e960"></a>L9 | `../app/expedition/engine/battle.js` | `endTurn, forecast, playCard` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-bc528a0646"></a>L10 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-ea8e5f1576"></a>L11 | `../tools/expedition-loops.mjs` | `findLoops, longestTurn` | [`tools/expedition-loops.mjs`](#f-859036633c) |
| <a id="u-acdae5b222"></a>L12 | `./expedition-kit.mjs` | `card, fight` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |
| <a id="u-4c43c4726c"></a>L13 | `./seeded.mjs` | `seeded` | [`test/seeded.mjs`](#f-c3eaed9d23) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-84474b1738"></a>L15 | const | `GROUPS` | 游戏里会遇到的全部敌人组合，强敌和首领各算一组。 |  |
| <a id="u-bf4d2ff931"></a>L15 | 回调 | ↳ `ENCOUNTERS.flatMap(fn) callback(act)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-06eebff596"></a>L15 | 回调 | ↳ `[...ELITES_BY_ACT.flat(), ...BOSS_BY_ACT].map(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5bafa9086e"></a>L16 | const | `RELIC_IDS` | 全部收藏品代号，用来随机搭配。 |  |
| <a id="u-a5629c8f68"></a>L17 | 函数 | `attacksOf(intent)` | 把意图里的攻击摊开成逐段的数字。 | ← [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-56c49610c9) [`test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发')`](#u-6caf5b5e07) |
| <a id="u-0463c99b4e"></a>L17 | 回调 | ↳ `intent.parts.filter(fn) callback(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-292b692f92"></a>L17 | 回调 | ↳ `intent.parts.filter((part) => part.type === 'attack').flatM…(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dc865582e8"></a>L20–43 | 函数 | `scramble(random)` | 随机摆一个局面：敌人、行动步数、生命、状态、收藏品和持续牌都随机。 | → [`pick`](#u-6372d48332) [`int`](#u-ee132562f9) [`fight`](#u-44c1cb3308) [`card`](#u-f3e91cc6d7) [`playCard`](02-backend.md#u-fa76fc1641)<br>← [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-56c49610c9) [`test('意图：预演不改动局面，也不受随机种子影响')`](#u-b170bf37bc) |
| <a id="u-ee132562f9"></a>L21 | 函数 | ↳ `int(max)` | 取一个小于上限的随机整数。 | ← [`scramble`](#u-dc865582e8) [`pick`](#u-6372d48332) |
| <a id="u-6372d48332"></a>L22 | 函数 | ↳ `pick(list)` | 从列表里随机取一项。 | → [`int`](#u-ee132562f9)<br>← [`scramble`](#u-dc865582e8) |
| <a id="u-1836051806"></a>L23 | 回调 | ↳ `Array.from({ length: 3 }) callback()` | （内联小回调） |  |
| <a id="u-d65dea4987"></a>L24 | 回调 | ↳ `Array.from({ length: int(5) }) callback()` | （内联小回调） |  |
| <a id="u-7033b396dc"></a>L25 | 回调 | ↳ `CARD_IDS.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-52c6fae79d"></a>L26 | 回调 | ↳ `Array.from({ length: int(3) }) callback()` | （内联小回调） |  |
| <a id="u-baba8ca4c7"></a>L28 | 回调 | ↳ `battle.hand.filter(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-1ae4cdb5d0"></a>L46–58 | 函数 | `actsIn(events)` | 从事件里收集每名敌人的动作和逐段攻击，只看到我方下一回合开始之前。 | ← [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-56c49610c9) |
| <a id="u-1154c3c562"></a>L47 | 回调 | ↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-56c49610c9"></a>L60–84 | 语句 | `test('意图：直接结束回合，每段攻击都等于意图上的数字')` | 1500 个随机局面直接结束回合，逐段核对意图与实际，公开局面里的意图也要一致。 | → [`seeded`](#u-b145cf7dfa) [`scramble`](#u-dc865582e8) [`forecast`](02-backend.md#u-81862a4bff) [`publicRun`](02-backend.md#u-23c76df20d) [`endTurn`](02-backend.md#u-512bb486fe) [`actsIn`](#u-1ae4cdb5d0) …+1 |
| <a id="u-fde17b9618"></a>L60–84 | 回调 | ↳ `test('意图：直接结束回合，每段攻击都等于意图上的数字') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f709709813"></a>L75 | 回调 | 　↳ `battle.enemies.find(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-6caf5b5e07"></a>L86–108 | 语句 | `test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发')` | 检查前排的易伤和攻势算进后排，打倒前排、束缚叠满后重发意图。 | → [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`attacksOf`](#u-a5629c8f68) [`forecast`](02-backend.md#u-81862a4bff) [`playCard`](02-backend.md#u-fa76fc1641) [`publicRun`](02-backend.md#u-23c76df20d) |
| <a id="u-db52149cce"></a>L86–108 | 回调 | ↳ `test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-075cfe44f2"></a>L95 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-4ccd98451f"></a>L105 | 回调 | 　↳ `bound.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-81f211bfd9"></a>L105 | 回调 | 　↳ `bound.filter((event) => event.type === 'intent').map(fn) ca…(event)` | （内联小回调） |  |
| <a id="u-b170bf37bc"></a>L110–121 | 语句 | `test('意图：预演不改动局面，也不受随机种子影响')` | 预演前后局面相同，换种子和抽牌顺序后结果不变。 | → [`seeded`](#u-b145cf7dfa) [`scramble`](#u-dc865582e8) [`forecast`](02-backend.md#u-81862a4bff) |
| <a id="u-739663f6fa"></a>L110–121 | 回调 | ↳ `test('意图：预演不改动局面，也不受随机种子影响') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2ef6dd8494"></a>L123–127 | 语句 | `test('循环：薄牌组加上所有抽牌、回费、弃牌的牌和收藏品，同一回合也打得完')` | 查一部分薄牌组搭配，不能有打不完的；完整的由 `tools/expedition-loops.mjs` 查。 | → [`findLoops`](#u-604f5d2b13) |
| <a id="u-b042d982a1"></a>L123–127 | 回调 | ↳ `test('循环：薄牌组加上所有抽牌、回费、弃牌的牌和收藏品，同一回合也打得完') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7bc01bc7b2"></a>L129–144 | 语句 | `test('保底：一回合打满次数后不再抽牌，提示一次，下回合恢复')` | 出牌到上限后不再抽牌且只提示一次，下回合恢复。 | → [`longestTurn`](#u-1ed74485ba) [`card`](#u-f3e91cc6d7) [`fight`](#u-44c1cb3308) [`playCard`](02-backend.md#u-fa76fc1641) [`publicRun`](02-backend.md#u-23c76df20d) [`endTurn`](02-backend.md#u-512bb486fe) |
| <a id="u-68a8be8065"></a>L129–144 | 回调 | ↳ `test('保底：一回合打满次数后不再抽牌，提示一次，下回合恢复') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8371b46f6d"></a>L138 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |

### `test/expedition-front.test.mjs` <a id="f-8a652ccc37"></a>

> 不开浏览器测远征网页：开局接回进行中的一局、小牌面画全要点。

- 类型 js · 78 行 · 3,828 字节 · blob `de704503f7` · 解析：acorn (module) · 索引单元 30
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-44b5ebc5d6"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-00574205af"></a>L3 | `node:module` | `register` | 外部模块 |
| <a id="u-f116d4c529"></a>L4 | `node:test` | `test` | 外部模块 |
| <a id="u-e5d0ee73aa"></a>L5 | `../app/expedition/content/cards.js` | `CARD_IDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-3dc6c91253"></a>L6 | `../app/expedition/engine/view.js` | `cardView` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-ceffbaeeee"></a>L7 | `./expedition-kit.mjs` | `card` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6b6b92c859"></a>L9–16 | const | `SHELL` | 假外壳模块的源码，接口和提示都转给测试控制。 |  |
| <a id="u-1d16538343"></a>L16 | 回调 | ↳ `Object.entries({ api: '(...args) => globalThis.fakeShell.ap…([name, code])` | （内联小回调） |  |
| <a id="u-db16c72ee4"></a>L17 | 函数 | `asUrl(code)` | 把一段代码变成能直接导入的 data 地址。 | ← [`` register(asUrl(`export const resolve = (name, co…) ``](#u-59601340ad) |
| <a id="u-59601340ad"></a>L18–19 | 语句 | `` register(asUrl(`export const resolve = (name, co…) `` | 加载模块时把网页外壳换成假的。 | → [`asUrl`](#u-db16c72ee4) |
| <a id="u-f5ec7c8378"></a>L21 | const | `shell` 键：`toasts` `api` | 假外壳的状态：弹过的提示和当前的接口。 |  |
| <a id="u-abf30af452"></a>L22 | 语句 | `globalThis.fakeShell =` | 让假外壳模块能拿到测试里的状态。 |  |
| <a id="u-ca56d2bcf6"></a>L23 | 语句 | `globalThis.localStorage \|\|=` | 补一个空的本地存储，网页模块加载时要读。 |  |
| <a id="u-5f4e483145"></a>L23 | 函数 | ↳ `globalThis.localStorage.getItem()` | 读什么都当作没存过。 |  |
| <a id="u-6b3585605a"></a>L23 | 函数 | ↳ `globalThis.localStorage.setItem()` | 写入直接忽略，不做任何事。 |  |
| <a id="u-6b23e22191"></a>L24 | const | `FRONT` | 远征网页脚本所在的目录。 |  |
| <a id="u-82927157b4"></a>L25 | const | `{ game, startRun }` | 载入网页的状态模块，测试开局用。 |  |
| <a id="u-5e8fa6f463"></a>L26 | const | `{ cardFace }` | 载入网页的牌面模块，测试小牌面用。 |  |
| <a id="u-d4aa97f5a2"></a>L28 | 函数 | `refuse(status)` | 造一个带状态码的服务器拒绝。 | ← [`test('开局：服务器说还有一局，就取回来接着打，步数也对上')`](#u-6381bfb38f) [`test('开局：没有进行中的局，或者是别的错误，原样报出来')`](#u-6d452f2056) |
| <a id="u-e3cfcad849"></a>L30–41 | 函数 | `serve(start, run)` | 设好服务器的回答并清空状态，返回被调用过的接口列表。 | ← [`test('开局：正常时直接用回应里的一局，不多问一次')`](#u-613fa96086) [`test('开局：服务器说还有一局，就取回来接着打，步数也对上')`](#u-6381bfb38f) [`test('开局：没有进行中的局，或者是别的错误，原样报出来')`](#u-6d452f2056) |
| <a id="u-df22d53e3d"></a>L34–39 | 函数 | ↳ `async shell.api(path)` | 假接口：记下调用，取状态和开局各给预设的回答。 |  |
| <a id="u-613fa96086"></a>L43–47 | 语句 | `test('开局：正常时直接用回应里的一局，不多问一次')` | 正常开局只请求一次，不弹提示。 | → [`serve`](#u-e3cfcad849) |
| <a id="u-d885af352b"></a>L43–47 | 回调 | ↳ `async test('开局：正常时直接用回应里的一局，不多问一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6381bfb38f"></a>L49–54 | 语句 | `test('开局：服务器说还有一局，就取回来接着打，步数也对上')` | 收到 409 时取回进行中的一局，局面和步数都对上。 | → [`serve`](#u-e3cfcad849) [`refuse`](#u-d4aa97f5a2) |
| <a id="u-6d3df4bda4"></a>L49–54 | 回调 | ↳ `async test('开局：服务器说还有一局，就取回来接着打，步数也对上') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6d452f2056"></a>L56–62 | 语句 | `test('开局：没有进行中的局，或者是别的错误，原样报出来')` | 没有可接的局或其他错误时照样报错。 | → [`serve`](#u-e3cfcad849) [`refuse`](#u-d4aa97f5a2) |
| <a id="u-f765ee3534"></a>L56–62 | 回调 | ↳ `async test('开局：没有进行中的局，或者是别的错误，原样报出来') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-db0819e252"></a>L64–78 | 语句 | `test('小牌面：服务器给的每条要点都画出来，时机、对象、数字和加号一个不少')` | 要点逐条画出来，时机、对象、数字、加号和代价底色都在。 | → [`cardView`](02-backend.md#u-932762c90a) [`card`](#u-f3e91cc6d7) |
| <a id="u-81c81da930"></a>L64–78 | 回调 | ↳ `test('小牌面：服务器给的每条要点都画出来，时机、对象、数字和加号一个不少') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d0601ac003"></a>L70–76 | 回调 | 　↳ `view.brief.forEach(fn) callback(item, index)` | 核对一条要点对应的 HTML。 |  |

### `test/expedition-kit.mjs` <a id="f-9b5e6780b0"></a>

> 远征测试共用：摆指定的战斗局面，把说明和事件整理成可比对的样子。

- 类型 js · 97 行 · 4,934 字节 · blob `ee3c06bba8` · 解析：acorn (module) · 索引单元 18
- 被引用：[`test/expedition-brief.test.mjs`](#f-2f29d8e442)、[`test/expedition-content.test.mjs`](#f-158212eb1e)、[`test/expedition-engine.test.mjs`](#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)、[`test/expedition-front.test.mjs`](#f-8a652ccc37)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-211d10a4b5"></a>L2 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-1ada117174"></a>L3 | `../app/expedition/content/keywords.js` | `STATUSES` | [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) |
| <a id="u-6db04cee09"></a>L4 | `../app/expedition/engine/battle.js` | `startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-17a81da22c"></a>L5 | `../app/expedition/engine/run.js` | `createRun` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-d89bfb0100"></a>L6 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |

**导出**：[`PLAIN`](#u-bc4eb0f9fd)、[`newRun`](#u-0cb7f86f25)、[`card`](#u-f3e91cc6d7)、[`fight`](#u-44c1cb3308)、[`promised`](#u-db683542dd)、[`happened`](#u-7973596c70)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bc4eb0f9fd"></a>L9 | const | `PLAIN` | 没有任何队伍加成的四人队伍。 |  |
| <a id="u-0cb7f86f25"></a>L11–13 | 函数 | `newRun(more = {})` | 用固定种子新开一局。 | → [`createRun`](02-backend.md#u-f4a8ecb483) [`memberOf`](02-backend.md#u-74bc9572d4) [`getCard`](02-backend.md#u-f490bffee4)<br>← [`test('拿到就生效的收藏品')`](#u-5ab80d377f) [`test('一次摆出来的牌里，同一位干员最多两张：行商五张、强敌四张都一样，没有客串也摆得满')`](#u-6a0f1afbce) [`test('三选一里会出现没带来的干员的牌')`](#u-d6c69be919) [`test('只能走相邻的节点；画面不对的动作会被挡下')`](#u-2468ddb39a) [`at`](#u-aed10d9fce) [`test('休整二选一；行商买牌、买收藏品、删牌，补给不够就买不了')`](#u-ab2a820843) …+5 |
| <a id="u-0a02c0faf6"></a>L12 | 回调 | ↳ `(more.squad \|\| PLAIN).map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-416501a0f2"></a>L15 | let | `uid` | 测试牌的编号，从 1000 起。 |  |
| <a id="u-f3e91cc6d7"></a>L16–19 | 函数 | `card(id, up = false)` | 造一张强度为 1 的牌。 | ← [`test('小牌面：说明里的代价、条件、持续、对象和次数，要点里都有')`](#u-3a608c84bd) [`test('小牌面：效果数据里的每一条都有着落，代价排在最前，没有条件的不乱加记号')`](#u-eb27439bf8) [`test('小牌面：手牌里的数字跟着局面变，和整句里的一样')`](#u-204095a350) [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](#u-ddd1f8a026) [`total`](#u-4a9fa102fd) [`run`](#u-e658be404e) …+15 |
| <a id="u-44c1cb3308"></a>L25–41 | 函数 | `fight({ hand = [], enemies = ['nearl', 'nearl'], relics = [], kind = 'battle', hp = 500, squad } = {})` | 摆一场战斗：指定手牌、敌人和收藏品，抽牌堆垫满杂音。 | → [`newRun`](#u-0cb7f86f25) [`card`](#u-f3e91cc6d7) [`startBattle`](02-backend.md#u-e75b1f989b)<br>← [`test('小牌面：手牌里的数字跟着局面变，和整句里的一样')`](#u-204095a350) [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](#u-ddd1f8a026) [`total`](#u-4a9fa102fd) [`run`](#u-e658be404e) [`test('持续牌：到了时机就触发，效果和说明一样')`](#u-f643d6b737) [`test('收藏品的触发：时机、次数和效果都和说明一样')`](#u-2fdd9e572d) …+19 |
| <a id="u-f6bb499545"></a>L27 | 回调 | ↳ `relics.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-785d3f9a65"></a>L30 | 回调 | ↳ `Array.from({ length: 30 }) callback()` | （内联小回调） |  |
| <a id="u-9dfe1928fe"></a>L43 | const | `STATUS_ID` | 状态中文名到代号的表。 |  |
| <a id="u-8c03e0b05a"></a>L43 | 回调 | ↳ `Object.entries(STATUSES).map(fn) callback([id, { name }])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-db683542dd"></a>L46–65 | 函数 | `promised(text)` | 从说明文字里读出承诺的效果。 | ← [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](#u-ddd1f8a026) [`effectsAfter`](#u-baa944f65e) [`test('持续牌：到了时机就触发，效果和说明一样')`](#u-f643d6b737) |
| <a id="u-7973596c70"></a>L68–97 | 函数 | `happened(events, foes = 2)` | 把事件整理成和 `promised` 相同的格式。 | → [`add`](#u-120cc93d87)<br>← [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](#u-ddd1f8a026) [`effectsAfter`](#u-baa944f65e) [`test('持续牌：到了时机就触发，效果和说明一样')`](#u-f643d6b737) |
| <a id="u-120cc93d87"></a>L70–74 | 函数 | ↳ `add(kind, n, who)` | 记一条效果，对多名敌人的相同效果并在一起。 | ← [`happened`](#u-7973596c70) |

### `test/farm-engine.test.mjs` <a id="f-03ffc72a11"></a>

> 农庄规则引擎的测试：不经过接口，直接用 `app/farm.js` 载入的引擎检查各项规则，并确认网页端的文件已同步。`npm test` 运行。

- 类型 js · 403 行 · 22,533 字节 · blob `4c7971540c` · 解析：acorn (module) · 索引单元 71
- 被引用：[`test/farm.test.mjs`](#f-2992658507)、[`tools/code-style-baseline.json`](#f-e52031e5cc)
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`test/farm.test.mjs`](#f-2992658507)、[`tools/sync-farm.mjs`](#f-d3c24d9802)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f458bb58aa"></a>L5 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-819686b8b4"></a>L6 | `node:child_process` | `spawnSync` | 外部模块 |
| <a id="u-110f36e7e8"></a>L7 | `node:fs` | `fs` | 外部模块 |
| <a id="u-f06332bfb7"></a>L8 | `node:os` | `os` | 外部模块 |
| <a id="u-5efbbdeb08"></a>L9 | `node:path` | `path` | 外部模块 |
| <a id="u-cb652e6d7d"></a>L10 | `node:test` | `after, test` | 外部模块 |
| <a id="u-a90d5eaf71"></a>L11 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2012265077"></a>L13 | const | `dir` | 本次测试的临时目录。 |  |
| <a id="u-a5707e391e"></a>L14 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-d97e9dcc02"></a>L16 | const | `{ catalog, farmEngine: E }` | 导入数值表和规则引擎。 |  |
| <a id="u-145ce6c0d2"></a>L17 | const | `{ closeDb }` | 导入关库函数，测试结束时用。 |  |
| <a id="u-52ae3d74fc"></a>L18 | const | `{ CONFIG: C, INN: I }` | 通用配置和客栈设置的简写。 |  |
| <a id="u-a1c847b538"></a>L20–23 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-b17e8906f0"></a>L20–23 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-069b201b25"></a>L25 | 函数 | `ok(cond, name)` | `assert.ok` 的简写。 | ← [`invariant`](#u-8cb3dabb05) [`test('从初始存档走一遍：任务、季节、收获、加工、扩建、升级、一整轮营业和领赏')`](#u-eff25697b8) [`test('成熟卡 0 秒根因修复：离线/超时跨过成熟点后不得触发排期问题；历史卡死存档自动修复')`](#u-1335f42692) [`test('作物成熟时间拉长且逐类差异化')`](#u-e5fd062a83) [`test('吃完统一等待 5 秒离开')`](#u-bedb78853a) [`test('至少 5 道菜库存才能营业 + 同一道菜每轮限量')`](#u-3db68862e9) …+6 |
| <a id="u-8cb3dabb05"></a>L28–35 | 函数 | `invariant(st, label)` | 检查库存、品质、变异和缘元都是非负整数，带品质的份数不超过库存。 | → [`ok`](#u-069b201b25)<br>← [`test('从初始存档走一遍：任务、季节、收获、加工、扩建、升级、一整轮营业和领赏')`](#u-eff25697b8) [`test('原料直售关闭 + 游商到访高价收购')`](#u-679bf9fcf3) [`test('加工队列高级优先排序（不打断首单，新高级单插到低级单前）')`](#u-8cb70ac7d8) [`test('喂养优先消耗低级（普通）玉米且保持品质标签守恒')`](#u-64cd8cfe66) [`test('合并养殖：一键照料、一键收获全部、撒食自动增氧')`](#u-eecf2dae00) |
| <a id="u-d37b51a3ac"></a>L37–40 | 语句 | `test('网页端的引擎和数值表都已同步')` | 检查 `farm/js/` 里的规则引擎和 `data.js` 与服务端一致：以 `--check` 运行 `tools/sync-farm.mjs`，退出码不是 0 就失败。 |  |
| <a id="u-961e24ff32"></a>L37–40 | 回调 | ↳ `test('网页端的引擎和数值表都已同步') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-eff25697b8"></a>L42–184 | 语句 | `test('从初始存档走一遍：任务、季节、收获、加工、扩建、升级、一整轮营业和领赏')` | 按顺序走一遍主要规则：换日、庄务、季节、收获品质、加工、变异菜、扩建上限、升级、整轮营业和领赏。 | → [`ok`](#u-069b201b25) [`invariant`](#u-8cb3dabb05) [`D_buildMs`](#u-03a8cdbb3e) [`matches`](#u-f16d5d1d55) |
| <a id="u-2bf28011dd"></a>L42–184 | 回调 | ↳ `test('从初始存档走一遍：任务、季节、收获、加工、扩建、升级、一整轮营业和领赏') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5bac5060f7"></a>L52 | 回调 | 　↳ `tA.every(fn) callback(t)` | （内联小回调） |  |
| <a id="u-2af6d6497b"></a>L53 | 回调 | 　↳ `catalog.TASK_POOL.map(fn) callback(t)` | （内联小回调） |  |
| <a id="u-8a31157e9a"></a>L60 | 回调 | 　↳ `[...poolKeys].filter(fn) callback(k)` | （内联小回调） |  |
| <a id="u-a6c2b96eb2"></a>L75 | 回调 | 　↳ `runs.slice(1, -1).every(fn) callback(r)` | （内联小回调） |  |
| <a id="u-24050bccf5"></a>L114 | 回调 | 　↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-03a8cdbb3e"></a>L127 | 函数 | 　↳ `D_buildMs()` | 测试里取田地扩建要用的施工时间。 | ← [`test('从初始存档走一遍：任务、季节、收获、加工、扩建、升级、一整轮营业和领赏')`](#u-eff25697b8) |
| <a id="u-9b43bec506"></a>L145 | 回调 | 　↳ `st.orders.findIndex(fn) callback(o)` | （内联小回调） |  |
| <a id="u-0444ba69a0"></a>L148 | 回调 | 　↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-f16d5d1d55"></a>L152–156 | 函数 | 　↳ `matches(d, pref)` | 测试里自己判断一道菜合不合客人的口味。 | ← [`test('从初始存档走一遍：任务、季节、收获、加工、扩建、升级、一整轮营业和领赏')`](#u-eff25697b8) |
| <a id="u-a71286c442"></a>L159–167 | 回调 | 　↳ `st.orders.forEach(fn) callback(o, idx)` | 给每位等待的客人上能做的菜和配饮。 |  |
| <a id="u-95ce7c6586"></a>L161 | 回调 | 　　↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-c7654eb3a6"></a>L164 | 回调 | 　　↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-927660cd1f"></a>L175 | 回调 | 　↳ `st.daily.tasks.forEach(fn) callback(t2)` | （内联小回调） |  |
| <a id="u-2e06fc0a38"></a>L180 | 回调 | 　↳ `st.daily.tasks.forEach(fn) callback(t2)` | （内联小回调） |  |
| <a id="u-1335f42692"></a>L186–224 | 语句 | `test('成熟卡 0 秒根因修复：离线/超时跨过成熟点后不得触发排期问题；历史卡死存档自动修复')` | 离线跨过成熟点时不再触发问题，处理问题后按剩余时间恢复，旧的卡死存档能收；施肥只减半且每茬一次。 | → [`ok`](#u-069b201b25) |
| <a id="u-b8c546c9f5"></a>L186–224 | 回调 | ↳ `test('成熟卡 0 秒根因修复：离线/超时跨过成熟点后不得触发排期问题；历史卡死存档自动修复') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e5fd062a83"></a>L226–229 | 语句 | `test('作物成熟时间拉长且逐类差异化')` | 作物至少要两分钟成熟，后面的比前面的慢。 | → [`ok`](#u-069b201b25) |
| <a id="u-59047442e1"></a>L226–229 | 回调 | ↳ `test('作物成熟时间拉长且逐类差异化') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5dc739baa8"></a>L227 | 回调 | 　↳ `catalog.CROPS.map(fn) callback(c)` | （内联小回调） |  |
| <a id="u-f2d9492b94"></a>L228 | 回调 | 　↳ `gs.every(fn) callback(g)` | （内联小回调） |  |
| <a id="u-cb7905027e"></a>L228 | 回调 | 　↳ `gs.every(fn) callback(g, i)` | （内联小回调） |  |
| <a id="u-bedb78853a"></a>L231–246 | 语句 | `test('吃完统一等待 5 秒离开')` | 菜上齐后用餐 5 秒再离席，进度条准确。 | → [`ok`](#u-069b201b25) |
| <a id="u-c9e837ca40"></a>L231–246 | 回调 | ↳ `test('吃完统一等待 5 秒离开') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1707a3249c"></a>L237 | 回调 | 　↳ `s6.orders.findIndex(fn) callback(o)` | （内联小回调） |  |
| <a id="u-c543a28a8e"></a>L240 | 回调 | 　↳ `catalog.DISHES.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-3db68862e9"></a>L248–274 | 语句 | `test('至少 5 道菜库存才能营业 + 同一道菜每轮限量')` | 能做的菜不到五道不能开张，同一道菜达到本轮上限后不能再上。 | → [`ok`](#u-069b201b25) |
| <a id="u-7570442caa"></a>L248–274 | 回调 | ↳ `test('至少 5 道菜库存才能营业 + 同一道菜每轮限量') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-95bed79b14"></a>L259 | 回调 | 　↳ `catalog.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-2bb62c3117"></a>L260 | 回调 | 　↳ `normalDishes.forEach(fn) callback(d)` | （内联小回调） |  |
| <a id="u-a2e4e745a8"></a>L276–295 | 语句 | `test('流失客人按流失比例扣收益、降客栈等级进度（可为负），且只结算一次')` | 全程不接待时扣收入和口碑，口碑可以是负数，只结算一次。 | → [`ok`](#u-069b201b25) |
| <a id="u-7ebf390eb3"></a>L276–295 | 回调 | ↳ `test('流失客人按流失比例扣收益、降客栈等级进度（可为负），且只结算一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9955021fc1"></a>L280 | 回调 | 　↳ `catalog.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-422f242a2e"></a>L281 | 回调 | 　↳ `normalDishes.forEach(fn) callback(d)` | （内联小回调） |  |
| <a id="u-679bf9fcf3"></a>L297–318 | 语句 | `test('原料直售关闭 + 游商到访高价收购')` | 原料不能按常价卖，游商在时能卖、离开后不能卖，成交的库存、额度和缘元都对得上。 | → [`ok`](#u-069b201b25) [`invariant`](#u-8cb3dabb05) |
| <a id="u-8bf2317661"></a>L297–318 | 回调 | ↳ `test('原料直售关闭 + 游商到访高价收购') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-51ca78bbbf"></a>L309 | 回调 | 　↳ `m.offers.find(fn) callback(o)` | （内联小回调） |  |
| <a id="u-2673c35413"></a>L321–348 | 语句 | `test('饮料扩充（>=6 种饮品）与随菜点单（配饮需求与上菜扣减）')` | 至少有六种饮料；客人常带配饮，菜和配饮都上齐才开始用餐，上错饮料会被拒绝。 | → [`ok`](#u-069b201b25) |
| <a id="u-40160bc384"></a>L321–348 | 回调 | ↳ `test('饮料扩充（>=6 种饮品）与随菜点单（配饮需求与上菜扣减）') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0ef997d56e"></a>L322 | 回调 | 　↳ `catalog.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-b5d2e5da4c"></a>L331 | 回调 | 　↳ `catalog.DISHES.find(fn) callback(x)` | （内联小回调） |  |
| <a id="u-b3ab424831"></a>L340 | 回调 | 　↳ `drinks.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-8e65555510"></a>L344 | 回调 | 　↳ `drinks.find(fn) callback(d)` | （内联小回调） |  |
| <a id="u-8cb70ac7d8"></a>L350–374 | 语句 | `test('加工队列高级优先排序（不打断首单，新高级单插到低级单前）')` | 排产时高级占比高的插到前面但不打断第一单，离线后一次结算全部单子，标签不串。 | → [`ok`](#u-069b201b25) [`invariant`](#u-8cb3dabb05) |
| <a id="u-5aff73c995"></a>L350–374 | 回调 | ↳ `test('加工队列高级优先排序（不打断首单，新高级单插到低级单前）') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2b01b3297"></a>L362 | 回调 | 　↳ `pq.map(fn) callback(j)` | （内联小回调） |  |
| <a id="u-64cd8cfe66"></a>L376–388 | 语句 | `test('喂养优先消耗低级（普通）玉米且保持品质标签守恒')` | 喂食先用没有标签的玉米，标签份数不变。 | → [`ok`](#u-069b201b25) [`penCleanRaised`](#u-8ae07d2c47) [`invariant`](#u-8cb3dabb05) |
| <a id="u-bd673198d2"></a>L376–388 | 回调 | ↳ `test('喂养优先消耗低级（普通）玉米且保持品质标签守恒') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8ae07d2c47"></a>L386 | 函数 | 　↳ `penCleanRaised(s, i)` | 某一栏的洁净度是否比喂食前高。 | ← [`test('喂养优先消耗低级（普通）玉米且保持品质标签守恒')`](#u-64cd8cfe66) |
| <a id="u-eecf2dae00"></a>L390–403 | 语句 | `test('合并养殖：一键照料、一键收获全部、撒食自动增氧')` | 畜栏和鱼塘的一键照料、一键收取能同时处理两边。 | → [`ok`](#u-069b201b25) [`invariant`](#u-8cb3dabb05) |
| <a id="u-84834ce8ea"></a>L390–403 | 回调 | ↳ `test('合并养殖：一键照料、一键收获全部、撒食自动增氧') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6fe2330873"></a>L395 | 回调 | 　↳ `sl.ponds.some(fn) callback(p)` | （内联小回调） |  |

### `test/farm.test.mjs` <a id="f-2992658507"></a>

> 农庄接口的测试：存取、好友、串门、旧存档升级、防刷钱和怪参数，用临时数据库。`npm test` 运行。

- 类型 js · 300 行 · 17,910 字节 · blob `39c2044f97` · 解析：acorn (module) · 索引单元 76
- 被引用：[`test/farm-engine.test.mjs`](#f-03ffc72a11)、[`tools/code-style-baseline.json`](#f-e52031e5cc)
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`app/state.js`](02-backend.md#f-607e749407)、[`test/farm-engine.test.mjs`](#f-03ffc72a11)、[`test/fixtures/farm-v1-saves.json`](#f-0b96e445b8)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-cc5727c0b9"></a>L5 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-38596b7e0b"></a>L6 | `node:fs` | `fs` | 外部模块 |
| <a id="u-4cd0392356"></a>L7 | `node:os` | `os` | 外部模块 |
| <a id="u-330228e530"></a>L8 | `node:path` | `path` | 外部模块 |
| <a id="u-77f90e5b03"></a>L9 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-44deb4e4c6"></a>L11 | const | `dir` | 测试用临时目录，存放本次的 SQLite 数据库。 |  |
| <a id="u-4402ea63c0"></a>L12 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-e5933dfabc"></a>L14 | const | `farm` | 动态导入农庄存取与好友模块 `app/farm.js`。 |  |
| <a id="u-ce759cb910"></a>L15 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-1eaba3c8dd"></a>L16 | const | `{ publicState }` | 动态导入 `publicState`，用来验证主站状态不含农庄。 |  |
| <a id="u-7a1a06bb68"></a>L17 | const | `{ seeded }` | 动态导入的可复现随机源。 |  |
| <a id="u-9d2f65b610"></a>L18 | const | `{ catalog }` | 取出数值表。 |  |
| <a id="u-3c3ab6d6ca"></a>L19 | const | `OLD_SAVES` | 旧引擎生成的存档样本。 |  |
| <a id="u-22c7d414a6"></a>L21–24 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-0e7e789afd"></a>L21–24 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-771fa7dff2"></a>L26 | const | `START` | 固定的测试起始时刻：2027-01-04 02:00 UTC（北京时间 10 点）。 |  |
| <a id="u-bf2dd68761"></a>L27 | const | `HOUR` | 一小时的毫秒数。 |  |
| <a id="u-db9a55f85a"></a>L28 | 函数 | `session(id)` | 由玩家编号构造最小会话对象。 | ← [`addPlayer`](#u-22915a65f3) |
| <a id="u-a0af9986ed"></a>L29 | 函数 | `async stateOf(id)` | 读出并解析某玩家存库的 `state_json`。 | ← [`patchFarm`](#u-05a7bfa42a) [`test('第一次打开就有一座农庄；缘元与主站共用，存档里不另记一份，主站状态不带农庄')`](#u-3383a2064c) [`test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福')`](#u-de5b460d48) [`test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额')`](#u-214f6373c4) [`test('旧存档：没有版本号的占位数据新开一座，其余的能接着玩，不出错也不凭空多出钱')`](#u-52ba434d9c) [`test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')`](#u-ecd2759d04) …+1 |
| <a id="u-702289c916"></a>L30 | 函数 | `act(me, action, body = {}, now = START)` | 替一个玩家执行农庄动作，默认在固定的起始时刻。 | ← [`test('第一次打开就有一座农庄；缘元与主站共用，存档里不另记一份，主站状态不带农庄')`](#u-3383a2064c) [`test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福')`](#u-de5b460d48) [`test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额')`](#u-214f6373c4) [`test('旧存档：没有版本号的占位数据新开一座，其余的能接着玩，不出错也不凭空多出钱')`](#u-52ba434d9c) [`test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')`](#u-ecd2759d04) [`test('放走动物、清塘、清地都不退钱；施肥只减半，每茬一次')`](#u-d57060edbc) …+1 |
| <a id="u-78a0785732"></a>L32 | let | `seq` | 测试玩家的序号。 |  |
| <a id="u-22915a65f3"></a>L33–38 | 函数 | `async addPlayer(balance = 1000, extra = {})` | 向临时库插入一个玩家，可指定余额和其他存档字段，返回会话对象。 | → [`session`](#u-db9a55f85a)<br>← [`test('第一次打开就有一座农庄；缘元与主站共用，存档里不另记一份，主站状态不带农庄')`](#u-3383a2064c) [`test('农庄里的名字用通行证的昵称')`](#u-c86bc28ad0) [`test('好友：先申请再同意，对方也申请过就直接成为好友，可以拒绝、撤回和删除')`](#u-43f8edbbd2) [`test('好友和申请合计有上限')`](#u-c43b10052c) [`test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福')`](#u-de5b460d48) [`test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额')`](#u-214f6373c4) …+5 |
| <a id="u-05a7bfa42a"></a>L40–44 | 函数 | `async patchFarm(me, change)` | 直接改一个玩家存档里的农庄或存档本身。 | → [`stateOf`](#u-a0af9986ed)<br>← [`test('第一次打开就有一座农庄；缘元与主站共用，存档里不另记一份，主站状态不带农庄')`](#u-3383a2064c) [`test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福')`](#u-de5b460d48) [`test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额')`](#u-214f6373c4) [`test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')`](#u-ecd2759d04) [`test('奇怪的参数只会得到提示，不会报 500，也刷不出东西')`](#u-7562a286be) |
| <a id="u-c704d800e3"></a>L45–48 | 函数 | `async befriend(a, b)` | 让两个玩家通过申请和同意成为好友。 | ← [`test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福')`](#u-de5b460d48) [`test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额')`](#u-214f6373c4) |
| <a id="u-0e3114f107"></a>L51–57 | 函数 | `checkFarm(state, label)` | 检查存档里的库存、品质、变异和缘元都合法，且货品编号都认识。 | ← [`test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福')`](#u-de5b460d48) [`test('旧存档：没有版本号的占位数据新开一座，其余的能接着玩，不出错也不凭空多出钱')`](#u-52ba434d9c) [`test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')`](#u-ecd2759d04) [`test('奇怪的参数只会得到提示，不会报 500，也刷不出东西')`](#u-7562a286be) |
| <a id="u-3383a2064c"></a>L59–75 | 语句 | `test('第一次打开就有一座农庄；缘元与主站共用，存档里不另记一份，主站状态不带农庄')` | 第一次打开就建好农庄；缘元扣在主站余额上，存档的农庄里没有 `yuan`，`publicState` 不带农庄。 | → [`addPlayer`](#u-22915a65f3) [`act`](#u-702289c916) [`stateOf`](#u-a0af9986ed) [`patchFarm`](#u-05a7bfa42a) |
| <a id="u-370888a8fe"></a>L59–75 | 回调 | ↳ `async test('第一次打开就有一座农庄；缘元与主站共用，存档里不另记一份，主站状态不带农庄') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fb9369c62e"></a>L73 | 回调 | 　↳ `patchFarm(me) callback(_, saved)` | （内联小回调） |  |
| <a id="u-c86bc28ad0"></a>L77–84 | 语句 | `test('农庄里的名字用通行证的昵称')` | 农庄和好友列表显示通行证昵称，没设昵称时显示默认编号。 | → [`addPlayer`](#u-22915a65f3) |
| <a id="u-17dd1e0ed3"></a>L77–84 | 回调 | ↳ `async test('农庄里的名字用通行证的昵称') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-43f8edbbd2"></a>L86–112 | 语句 | `test('好友：先申请再同意，对方也申请过就直接成为好友，可以拒绝、撤回和删除')` | 好友申请的完整流程：自己、不存在、重复申请会被拒；互相申请直接成为好友；可以拒绝、撤回、删除，被拒后只能由对方来加。 | → [`addPlayer`](#u-22915a65f3) |
| <a id="u-13735b4d45"></a>L86–112 | 回调 | ↳ `async test('好友：先申请再同意，对方也申请过就直接成为好友，可以拒绝、撤回和删除') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5cde7b8023"></a>L89 | 回调 | 　↳ `assert.rejects(farm.sendFriendRequest(a, { player: 'RI…) ca…(error)` | （内联小回调） |  |
| <a id="u-0f9dbcafdc"></a>L94 | 回调 | 　↳ `assert.rejects(farm.visitFarm(a, { player: b.player_id…) ca…(error)` | （内联小回调） |  |
| <a id="u-7221f8c5ba"></a>L95 | 回调 | 　↳ `assert.rejects(farm.respondFriendRequest(a, { player: …) ca…(error)` | （内联小回调） |  |
| <a id="u-1849e09e86"></a>L111 | 回调 | 　↳ `assert.rejects(farm.visitFarm(a, { player: b.player_id…) ca…(error)` | （内联小回调） |  |
| <a id="u-c43b10052c"></a>L114–123 | 语句 | `test('好友和申请合计有上限')` | 好友加申请到上限后，不能再申请也不能再同意。 | → [`addPlayer`](#u-22915a65f3) |
| <a id="u-fb2cab385e"></a>L114–123 | 回调 | ↳ `async test('好友和申请合计有上限') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-de5b460d48"></a>L125–165 | 语句 | `test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福')` | 只能摘成熟的，每人每茬一次、最多三人；主人收到来信，收获时扣掉摘走的，下一茬带祈福；来访者看不到库存和其他访客编号。 | → [`addPlayer`](#u-22915a65f3) [`befriend`](#u-c704d800e3) [`act`](#u-702289c916) [`patchFarm`](#u-05a7bfa42a) [`stateOf`](#u-a0af9986ed) [`checkFarm`](#u-0e3114f107) |
| <a id="u-37d41190c2"></a>L125–165 | 回调 | ↳ `async test('串门：成熟才能摘，每人每茬一次，最多三人；对方收到来信，下一茬有祈福') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-64daff0331"></a>L130 | 回调 | 　↳ `patchFarm(host) callback(save)` | （内联小回调） |  |
| <a id="u-f21449ad2f"></a>L133 | 回调 | 　↳ `assert.rejects(farm.stealFarm(guests[0], { player: hos…) ca…(error)` | （内联小回调） |  |
| <a id="u-0e2208cfec"></a>L139 | 回调 | 　↳ `assert.rejects(farm.stealFarm(guests[0], { player: hos…) ca…(error)` | （内联小回调） |  |
| <a id="u-214f6373c4"></a>L167–179 | 语句 | `test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额')` | 好友来访会把主人的营业推进到结束，流失扣的缘元写进主人余额。 | → [`addPlayer`](#u-22915a65f3) [`befriend`](#u-c704d800e3) [`patchFarm`](#u-05a7bfa42a) [`act`](#u-702289c916) [`stateOf`](#u-a0af9986ed) |
| <a id="u-4c4ff3ab8e"></a>L167–179 | 回调 | ↳ `async test('拜访会把好友的农庄推进到现在，怠工扣掉的钱也记进好友的余额') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a89b67099b"></a>L172 | 回调 | 　↳ `patchFarm(host) callback(save)` | （内联小回调） |  |
| <a id="u-52ba434d9c"></a>L181–217 | 语句 | `test('旧存档：没有版本号的占位数据新开一座，其余的能接着玩，不出错也不凭空多出钱')` | 每份旧存档都能升级：库存按茬数换算且只换一次，作物、祈福、动物和经验不变；再把所有动作随机点一遍，不报 500、不出坏数据。 | → [`addPlayer`](#u-22915a65f3) [`checkFarm`](#u-0e3114f107) [`stateOf`](#u-a0af9986ed) [`act`](#u-702289c916) [`pick`](#u-c7942ff40f) |
| <a id="u-4a3273ff5e"></a>L181–217 | 回调 | ↳ `async test('旧存档：没有版本号的占位数据新开一座，其余的能接着玩，不出错也不凭空多出钱') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6a5003e1c5"></a>L194 | 回调 | 　↳ `catalog.CROPS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-18fdf64b94"></a>L198 | 回调 | 　↳ `save.plots.map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-c2f05d9f19"></a>L198 | 回调 | 　↳ `old.farm.plots.map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-f9ed7f525f"></a>L199 | 回调 | 　↳ `save.plots.map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-03ce79335d"></a>L199 | 回调 | 　↳ `old.farm.plots.map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-dfbc705f38"></a>L200 | 回调 | 　↳ `save.pens.map(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-b80bc3e595"></a>L200 | 回调 | 　↳ `old.farm.pens.map(fn) callback(pen)` | （内联小回调） |  |
| <a id="u-c7942ff40f"></a>L207 | 函数 | 　↳ `pick(list)` | 从列表里随机取一项。 | ← [`test('旧存档：没有版本号的占位数据新开一座，其余的能接着玩，不出错也不凭空多出钱')`](#u-52ba434d9c) [`test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')`](#u-ecd2759d04) |
| <a id="u-4728065fe8"></a>L213 | 回调 | 　↳ `act(me, farm.FARM_ACTIONS[i % farm.FARM_ACTIONS.length], { …(error)` | （内联小回调） |  |
| <a id="u-6a3cbbfd22"></a>L219–226 | 语句 | `test('今天领过庄务奖励的旧存档，升级后不能再领一次')` | 当天已领庄务奖励的旧存档升级后不能再领，前一天领的不受影响。 | → [`addPlayer`](#u-22915a65f3) |
| <a id="u-f8b371493d"></a>L219–226 | 回调 | ↳ `async test('今天领过庄务奖励的旧存档，升级后不能再领一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ecd2759d04"></a>L228–254 | 语句 | `test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加')` | 防刷钱：满级、缘元充足、时钟不动，庄务都已领、仓库清空，随机执行全部动作，缘元只减不增；用三个种子各跑一遍。 | → [`addPlayer`](#u-22915a65f3) [`patchFarm`](#u-05a7bfa42a) [`pick`](#u-c7942ff40f) [`act`](#u-702289c916) [`checkFarm`](#u-0e3114f107) [`stateOf`](#u-a0af9986ed) |
| <a id="u-e7ca73ef88"></a>L228–254 | 回调 | ↳ `async test('时间不走就赚不到钱：手头的东西处理完，再怎么操作缘元都不增加') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-15853a4234"></a>L231 | 函数 | 　↳ `pick(list)` | 从列表里随机取一项。 |  |
| <a id="u-0e1e687773"></a>L234–240 | 回调 | 　↳ `patchFarm(me) callback(save)` | 把存档改成满级、游商收所有原料、庄务已领、仓库为空。 |  |
| <a id="u-3012f9f0bc"></a>L236 | 回调 | 　　↳ `Object.keys(catalog.PRODUCTS).slice(0, 15).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-5b3c81f9af"></a>L247 | 回调 | 　↳ `act(me, pick(farm.FARM_ACTIONS), body).catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-d57060edbc"></a>L256–270 | 语句 | `test('放走动物、清塘、清地都不退钱；施肥只减半，每茬一次')` | 买动物、投鱼、播种后清掉都不退钱；施肥只减半剩余时间，每茬一次，下一茬重新计。 | → [`addPlayer`](#u-22915a65f3) [`act`](#u-702289c916) |
| <a id="u-c2780dffcb"></a>L256–270 | 回调 | ↳ `async test('放走动物、清塘、清地都不退钱；施肥只减半，每茬一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7562a286be"></a>L272–300 | 语句 | `test('奇怪的参数只会得到提示，不会报 500，也刷不出东西')` | 把各种怪参数传给每个动作和好友接口，只允许返回 4xx，库存不会变多，存档保持合法。 | → [`addPlayer`](#u-22915a65f3) [`patchFarm`](#u-05a7bfa42a) [`stateOf`](#u-a0af9986ed) [`act`](#u-702289c916) [`checkFarm`](#u-0e3114f107) [`total`](#u-fbd5294ad4) |
| <a id="u-48c7f05e5d"></a>L272–300 | 回调 | ↳ `async test('奇怪的参数只会得到提示，不会报 500，也刷不出东西') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e0309fb664"></a>L275–278 | 回调 | 　↳ `patchFarm(me) callback(save)` | 给每种货 5 份，并让游商在场。 |  |
| <a id="u-fbd5294ad4"></a>L280 | 函数 | 　↳ `total(state)` | 仓库和加工队列里的总份数。 | ← [`test('奇怪的参数只会得到提示，不会报 500，也刷不出东西')`](#u-7562a286be) |
| <a id="u-ad65a54d3c"></a>L280 | 回调 | 　　↳ `Object.values(state.farm.inventory).reduce(fn) callback(sum, n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b939f63c10"></a>L280 | 回调 | 　　↳ `(state.farm.processQueue \|\| []).reduce(fn) callback(sum, job)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9141bcc0d9"></a>L286 | 回调 | 　↳ `act(me, action, body).catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-d98537f2c5"></a>L294 | 回调 | 　↳ `assert.rejects(farm.farmAction(me, { action }, START)) call…(error)` | （内联小回调） |  |
| <a id="u-388801ac76"></a>L297 | 回调 | 　↳ `call(me, { player, index: 0, action: 'accept' }, START).cat…(error)` | （内联小回调） |  |

### `test/fixtures/farm-v1-saves.json` <a id="f-0b96e445b8"></a>

> 旧版农庄的存档样本，由升级前的引擎生成，供 `test/farm.test.mjs` 检查升级；不含真实玩家数据。

- 类型 json · 9 行 · 52,277 字节 · blob `e0b7f92c99` · 解析：JSON.parse + 结构推断 · 索引单元 222
- 被引用：[`test/farm.test.mjs`](#f-2992658507)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-0fd0b7fda9"></a>L1–9 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-2490f66364"></a>`$` | array | 1 | 长度 7 | 旧引擎（v1）生成的七份农庄存档样本，供升级测试使用。 |
| <a id="u-54b89dc89c"></a>`$[]` | object | 7 | 4 个键 | 一份样本：`name` 说明场景，`now` 是存档时刻，`balance` 是主站余额，`farm` 是旧农庄。 |
| <a id="u-4b4940f0a0"></a>`$[].name` | string | 7 | `刚开张`×1 `各阶段作物牧场鱼塘，有访客`×1 `收完带祈福的空地`×1 `偷来的零头`×1 `玩了一段时间 3`×1 `玩了一段时间 11`×1 `种子里没有版本号的占位数据`×1 |  |
| <a id="u-9067e7e687"></a>`$[].now` | number | 7 | `1799028000000`×2 `1799028030000`×3 `1799046134189`×1 `1799046080951`×1 |  |
| <a id="u-23566b7c41"></a>`$[].balance` | number | 7 | `5000`×1 `318`×1 `319`×2 `5`×1 `691`×1 `100`×1 |  |
| <a id="u-52f8ff32a5"></a>`$[].farm` | object | 7 | 14–35 个键 |  |
| <a id="u-7e25ff5300"></a>`$[].farm.version` | number | 6 | `1`×6 |  |
| <a id="u-c274cc1da3"></a>`$[].farm.farmXp` | number | 6 | `0`×2 `610`×1 `618`×1 `9388`×1 `9182`×1 |  |
| <a id="u-65fb4b30fe"></a>`$[].farm.ranchXp` | number | 6 | `0`×2 `300`×2 `709`×1 `608`×1 |  |
| <a id="u-a369507495"></a>`$[].farm.pondXp` | number | 6 | `0`×2 `100`×2 `244`×1 `364`×1 |  |
| <a id="u-1ff83ffd2c"></a>`$[].farm.innRep` | number | 6 | `0`×4 `993`×1 `908`×1 |  |
| <a id="u-7461b7cf0d"></a>`$[].farm.served` | number | 6 | `0`×4 `51`×1 `47`×1 |  |
| <a id="u-299631b6e1"></a>`$[].farm.plots` | array | 7 | 长度 4–12（共 61 项） |  |
| <a id="u-8504235cdc"></a>`$[].farm.plots[]` | object×57 null×4 | 61 | 10 个键 |  |
| <a id="u-cfc4af8a69"></a>`$[].farm.plots[].crop` | null×28 string×29 | 57 | `nuomi`×6 `tomato`×3 `ginseng`×2 `corn`×3 `potato`×2 `chili`×5 `gourd`×7 `rice`×1 |  |
| <a id="u-e168fcea2e"></a>`$[].farm.plots[].plantedAt` | number | 57 | `0`×28 `1799028000000`×9 `1799045976865`×3 `1799046070378`×2 `1799046095992`×5 `1799045742611`×7 `1799045987211`×1 `1799045840828`×1 `1799045834230`×1 |  |
| <a id="u-35967682d6"></a>`$[].farm.plots[].readyAt` | number | 57 | 例：`0` `1799028020000` `1799028028000`（不同值 20）；范围 0–1799046157992 |  |
| <a id="u-b630ad6c44"></a>`$[].farm.plots[].issue` | null×52 string×5 | 57 | `杂草`×1 `害虫`×3 `缺水`×1 |  |
| <a id="u-45965b9daa"></a>`$[].farm.plots[].pending` | null×55 string×2 | 57 | `杂草`×2 |  |
| <a id="u-3e2a856b17"></a>`$[].farm.plots[].issueAt` | number | 57 | `0`×55 `1799028031500`×2 |  |
| <a id="u-d11649838a"></a>`$[].farm.plots[].stoppedAt` | number | 57 | `0`×52 `1799028007000`×1 `1799045990014`×1 `1799046088562`×1 `1799045989591`×1 `1799045989677`×1 |  |
| <a id="u-7d487b4bc4"></a>`$[].farm.plots[].fertilized` | boolean | 57 | `false`×53 `true`×4 |  |
| <a id="u-014517a2a3"></a>`$[].farm.plots[].visitors` | array | 57 | 长度 0–2（共 4 项） |  |
| <a id="u-f01495659a"></a>`$[].farm.plots[].blessingPct` | number | 57 | `0`×56 `10`×1 |  |
| <a id="u-a56d7ec0d0"></a>`$[].farm.inventory` | object | 6 | 6–13 个键 |  |
| <a id="u-8ea330d064"></a>`$[].farm.inventory.nuomi` | number | 6 | `2`×2 `3.8`×1 `2.2`×1 `193`×1 `175`×1 |  |
| <a id="u-0141aa3366"></a>`$[].farm.inventory.tomato` | number | 6 | `2`×3 `2.2`×1 `20`×1 `83`×1 |  |
| <a id="u-8db3f73c37"></a>`$[].farm.inventory.corn` | number | 6 | `1`×2 `6`×2 `70`×1 `88`×1 |  |
| <a id="u-8cb6de1ad3"></a>`$[].farm.inventory.milk` | number | 6 | `1`×4 `10`×1 `12`×1 |  |
| <a id="u-5059f6bee0"></a>`$[].farm.inventory.egg` | number | 6 | `2`×4 `5`×1 `44`×1 |  |
| <a id="u-290ed73e3f"></a>`$[].farm.inventory.scale` | number | 6 | `2`×4 `40`×1 `29`×1 |  |
| <a id="u-9ed56a6903"></a>`$[].farm.pens` | array | 6 | 长度 4（共 24 项） |  |
| <a id="u-4d131cb65f"></a>`$[].farm.pens[]` | object | 24 | 5 个键 |  |
| <a id="u-4fb2d00f68"></a>`$[].farm.pens[].id` | number | 24 | `1`×6 `2`×6 `3`×6 `4`×6 |  |
| <a id="u-02f762e78a"></a>`$[].farm.pens[].animalId` | null×8 string×16 | 24 | `hen`×5 `cow`×7 `sheep`×2 `bee`×2 |  |
| <a id="u-86a92f3671"></a>`$[].farm.pens[].state` | string | 24 | `empty`×8 `ready`×2 `producing`×3 `hungry`×11 |  |
| <a id="u-bffb289f7c"></a>`$[].farm.pens[].readyAt` | number | 24 | `0`×19 `1799028028000`×2 `1799028055000`×2 `1799046086421`×1 |  |
| <a id="u-65b0b851a3"></a>`$[].farm.pens[].clean` | number | 24 | `100`×24 |  |
| <a id="u-ae268d9e37"></a>`$[].farm.ponds` | array | 6 | 长度 3（共 18 项） |  |
| <a id="u-047c94a2d0"></a>`$[].farm.ponds[]` | object | 18 | 8 个键 |  |
| <a id="u-45b7357693"></a>`$[].farm.ponds[].id` | number | 18 | `1`×6 `2`×6 `3`×6 |  |
| <a id="u-cfaf163007"></a>`$[].farm.ponds[].speciesId` | null×13 string×5 | 18 | `carp`×3 `koi`×2 |  |
| <a id="u-a783ebe4de"></a>`$[].farm.ponds[].state` | string | 18 | `empty`×13 `growing`×4 `ready`×1 |  |
| <a id="u-a88be37924"></a>`$[].farm.ponds[].readyAt` | number | 18 | `0`×13 `1799028050000`×2 `1799028057600`×2 `1799046028512`×1 |  |
| <a id="u-e7261a15c2"></a>`$[].farm.ponds[].stockedAt` | number | 18 | `0`×13 `1799028000000`×4 `1799045978512`×1 |  |
| <a id="u-4575ea4268"></a>`$[].farm.ponds[].quality` | number | 18 | `90`×13 `89`×4 `86`×1 |  |
| <a id="u-0ebff9e584"></a>`$[].farm.ponds[].fed` | boolean | 18 | `false`×16 `true`×2 |  |
| <a id="u-3ec8d97156"></a>`$[].farm.ponds[].lastWaterAt` | number | 18 | `0`×13 `1799028025000`×4 `1799046078512`×1 |  |
| <a id="u-7e49d416bf"></a>`$[].farm.daily` | object | 6 | 6 个键 |  |
| <a id="u-dc94e0e5c1"></a>`$[].farm.daily.key` | string | 6 | `2027-01-04`×6 |  |
| <a id="u-c8568d8f4c"></a>`$[].farm.daily.crop` | number | 6 | `0`×3 `1`×1 `619`×1 `632`×1 |  |
| <a id="u-640cff986e"></a>`$[].farm.daily.ranch` | number | 6 | `0`×4 `67`×1 `64`×1 |  |
| <a id="u-08bf139896"></a>`$[].farm.daily.pond` | number | 6 | `0`×4 `24`×1 `35`×1 |  |
| <a id="u-3f95b041a3"></a>`$[].farm.daily.inn` | number | 6 | `0`×4 `51`×1 `47`×1 |  |
| <a id="u-8e1e5caabf"></a>`$[].farm.daily.claimed` | boolean | 6 | `false`×4 `true`×2 |  |
| <a id="u-8339788cfa"></a>`$[].farm.orders` | array | 6 | 长度 3（共 18 项） |  |
| <a id="u-2b15f2813e"></a>`$[].farm.orders[]` | object | 18 | 11 个键 |  |
| <a id="u-dd49d6f0db"></a>`$[].farm.orders[].slot` | number | 18 | `0`×6 `1`×6 `2`×6 |  |
| <a id="u-6e022dc87e"></a>`$[].farm.orders[].customerId` | string | 18 | `yifeng`×6 `peilika`×6 `laiwanting`×6 |  |
| <a id="u-02fdf59096"></a>`$[].farm.orders[].dishId` | string | 18 | `nuomilianggao`×4 `fanqiechaodan`×5 `xiangjianlinrou`×4 `tangzifanqie`×1 `hongjiaotudou`×1 `zhenzhulianggao`×1 `nuomituanzi`×1 `linroushuijiao`×1 |  |
| <a id="u-104a1607a9"></a>`$[].farm.orders[].phase` | string | 18 | `waiting`×17 `leaving`×1 |  |
| <a id="u-784ac5c0e3"></a>`$[].farm.orders[].arrivedAt` | number | 18 | `1799028000000`×12 `1799046115539`×1 `1799046089776`×1 `1799046134189`×1 `1799046073291`×1 `1799046064317`×1 `1799046011140`×1 |  |
| <a id="u-c8578eab56"></a>`$[].farm.orders[].patienceMs` | number | 18 | `52000`×4 `44000`×4 `58000`×4 `60000`×5 `115000`×1 |  |
| <a id="u-3aabb9a43a"></a>`$[].farm.orders[].patienceEnd` | number | 18 | `1799028052000`×4 `1799028044000`×4 `1799028058000`×4 `1799046175539`×1 `1799046149776`×1 `1799046194189`×1 `1799046133291`×1 `1799046124317`×1 `1799046126140`×1 |  |
| <a id="u-cb574190c4"></a>`$[].farm.orders[].eatEnd` | number | 18 | `0`×18 |  |
| <a id="u-053901a280"></a>`$[].farm.orders[].nextAt` | number | 18 | `0`×17 `1799046136989`×1 |  |
| <a id="u-1ecfb14326"></a>`$[].farm.orders[].usedBuy` | boolean | 18 | `false`×18 |  |
| <a id="u-fc36c9b8b1"></a>`$[].farm.orders[].reward` | number | 18 | `0`×18 |  |
| <a id="u-074c8c0074"></a>`$[].farm.inbox` | array | 6 | 长度 0–1（共 2 项） |  |
| <a id="u-8dd1d2dcaf"></a>`$[].farm.lastSeen` | number | 6 | `1799028000000`×2 `1799028030000`×2 `1799046134189`×1 `1799046080951`×1 |  |
| <a id="u-41ec85c4fd"></a>`$[].farm.plots[].visitors[]` | object | 4 | 4 个键 |  |
| <a id="u-906a278e9d"></a>`$[].farm.plots[].visitors[].player` | string | 4 | `RI-FRIEND0001`×3 `RI-FRIEND0002`×1 |  |
| <a id="u-f8adebd254"></a>`$[].farm.plots[].visitors[].label` | string | 4 | `来客`×3 `来客二`×1 |  |
| <a id="u-f09c0c6098"></a>`$[].farm.plots[].visitors[].pct` | number | 4 | `5`×2 `10`×2 |  |
| <a id="u-9e0614138c"></a>`$[].farm.plots[].visitors[].at` | number | 4 | `1799028030000`×4 |  |
| <a id="u-491996120d"></a>`$[].farm.inbox[]` | object | 2 | 9 个键 |  |
| <a id="u-dff6fa1279"></a>`$[].farm.inbox[].id` | string | 2 | `a`×2 |  |
| <a id="u-6617e2cbd2"></a>`$[].farm.inbox[].from` | string | 2 | `RI-FRIEND0001`×2 |  |
| <a id="u-a291ff786e"></a>`$[].farm.inbox[].fromLabel` | string | 2 | `来客`×2 |  |
| <a id="u-bed47371d2"></a>`$[].farm.inbox[].fieldNo` | number | 2 | `1`×2 |  |
| <a id="u-5b0635e559"></a>`$[].farm.inbox[].crop` | string | 2 | `nuomi`×2 |  |
| <a id="u-535b277fca"></a>`$[].farm.inbox[].pct` | number | 2 | `7`×2 |  |
| <a id="u-a75c62e2c0"></a>`$[].farm.inbox[].amount` | number | 2 | `0.14`×2 |  |
| <a id="u-f356f99f30"></a>`$[].farm.inbox[].at` | number | 2 | `1799028030000`×2 |  |
| <a id="u-3f3319f7b1"></a>`$[].farm.inbox[].read` | boolean | 2 | `false`×2 |  |
| <a id="u-479f730bd4"></a>`$[].farm.inventory.gourd` | number | 2 | `142`×1 `145`×1 |  |
| <a id="u-345424c852"></a>`$[].farm.inventory.cane` | number | 2 | `109`×1 `107`×1 |  |
| <a id="u-fdfdfe63a2"></a>`$[].farm.inventory.potato` | number | 2 | `93`×1 `52`×1 |  |
| <a id="u-9552d16c84"></a>`$[].farm.inventory.chili` | number | 2 | `58`×1 `0`×1 |  |
| <a id="u-da66c7553f"></a>`$[].farm.inventory.rice` | number | 2 | `49`×1 `0`×1 |  |
| <a id="u-b1bf6a157d"></a>`$[].farm.inventory.ginseng` | number | 2 | `67`×1 `38`×1 |  |
| <a id="u-7ce1ad1c90"></a>`$[].farm.inventory.pearl` | number | 2 | `0`×1 `1`×1 |  |
| <a id="u-438e71aa6f"></a>`$[].farm.period` | number | 1 | `1798120200`×1 |  |
| <a id="u-f3906f0959"></a>`$[].farm.next_at` | number | 1 | `1798120800`×1 |  |
| <a id="u-a79a66145a"></a>`$[].farm.step` | number | 1 | `600`×1 |  |
| <a id="u-aed6be8681"></a>`$[].farm.grow_sec` | number | 1 | `7200`×1 |  |
| <a id="u-121a68b846"></a>`$[].farm.hold_cooldown` | number | 1 | `600`×1 |  |
| <a id="u-6a6aa828e3"></a>`$[].farm.sow_types` | number | 1 | `7`×1 |  |
| <a id="u-ff5a4faaa5"></a>`$[].farm.closed` | boolean | 1 | `false`×1 |  |
| <a id="u-62a0f03c5e"></a>`$[].farm.market_open` | boolean | 1 | `true`×1 |  |
| <a id="u-e1bc605cdb"></a>`$[].farm.reopen_at` | null | 1 |  |  |
| <a id="u-2d53ad5d38"></a>`$[].farm.closes_at` | null | 1 |  |  |
| <a id="u-74fda883ed"></a>`$[].farm.period_times` | array | 1 | 长度 12 |  |
| <a id="u-2157211ee8"></a>`$[].farm.period_times[]` | number | 12 | `1798113600`×1 `1798114200`×1 `1798114800`×1 `1798115400`×1 `1798116000`×1 `1798116600`×1 `1798117200`×1 `1798117800`×1 `1798118400`×1 `1798119000`×1 `1798119600`×1 `1798120200`×1 |  |
| <a id="u-c8c33d920c"></a>`$[].farm.period_times36` | array | 1 | 长度 36 |  |
| <a id="u-bd624b0df1"></a>`$[].farm.period_times36[]` | number | 36 | 例：`1798099200` `1798099800` `1798100400`（不同值 36）；范围 1798099200–1798120200 |  |
| <a id="u-c1421088a9"></a>`$[].farm.event` | object | 1 | 7 个键 |  |
| <a id="u-cd7237ebad"></a>`$[].farm.event.code` | string | 1 | `furnace_duel`×1 |  |
| <a id="u-d0057b8521"></a>`$[].farm.event.tag` | string | 1 | `本期观察`×1 |  |
| <a id="u-781791617b"></a>`$[].farm.event.tone` | string | 1 | `hot`×1 |  |
| <a id="u-d115a5bb8c"></a>`$[].farm.event.title` | string | 1 | `年泡泡 · 望泡泡`×1 |  |
| <a id="u-b531260d05"></a>`$[].farm.event.desc` | string | 1 | `本期关注品种，报价按常规规则变化。`×1 |  |
| <a id="u-bc996991b0"></a>`$[].farm.event.crops` | array | 1 | 长度 2 |  |
| <a id="u-ba4f3d39c6"></a>`$[].farm.event.crops[]` | number | 2 | `0`×1 `6`×1 |  |
| <a id="u-186a48a42d"></a>`$[].farm.event.tight_spread` | boolean | 1 | `false`×1 |  |
| <a id="u-118b41a8c1"></a>`$[].farm.recent_majors` | array | 1 | 长度 1 |  |
| <a id="u-7de766dff6"></a>`$[].farm.recent_majors[]` | object | 1 | 6 个键 |  |
| <a id="u-8e59f0f1cd"></a>`$[].farm.recent_majors[].period` | number | 1 | `1797750000`×1 |  |
| <a id="u-859c5d786b"></a>`$[].farm.recent_majors[].code` | string | 1 | `rally_sui_harvest`×1 |  |
| <a id="u-36ade0e38f"></a>`$[].farm.recent_majors[].kind` | string | 1 | `rally`×1 |  |
| <a id="u-e00398d0e9"></a>`$[].farm.recent_majors[].tag` | string | 1 | `特大利好 · 期货沸腾`×1 |  |
| <a id="u-df825e91da"></a>`$[].farm.recent_majors[].title` | string | 1 | `大荒岁兽丰年大典 · 龙泡泡期货全线大涨`×1 |  |
| <a id="u-0ad38a4947"></a>`$[].farm.recent_majors[].crops` | array | 1 | 长度 5 |  |
| <a id="u-b09ba92a9c"></a>`$[].farm.recent_majors[].crops[]` | number | 5 | `0`×1 `1`×1 `2`×1 `3`×1 `5`×1 |  |
| <a id="u-34f158d651"></a>`$[].farm.news_feed` | array | 1 | 长度 10 |  |
| <a id="u-f195ea421c"></a>`$[].farm.news_feed[]` | object | 10 | 5–7 个键 |  |
| <a id="u-77cd32504a"></a>`$[].farm.news_feed[].period` | number | 10 | `1798120200`×1 `1798119600`×1 `1798119000`×1 `1798118400`×1 `1798117800`×1 `1798117200`×1 `1798116600`×1 `1798116000`×1 `1798115400`×1 `1798114800`×1 |  |
| <a id="u-1a5f2f0a0f"></a>`$[].farm.news_feed[].tag` | string | 10 | `动态`×3 `快讯`×1 `突发利空 · 获利回吐`×1 `研报`×1 `小幅利好 · 期货`×2 `小幅利空 · 期货`×1 `突发利空 · 虫害预警`×1 |  |
| <a id="u-731821f402"></a>`$[].farm.news_feed[].text` | string | 10 | `望轻摇折扇点评大盘：世人只看眼前一子，不顾十步之外强平线`×1 `黍泡泡继续在 280 至 360 券间慢步耕耘，稳健度全场独一档`×1 `大荒炉火系期货大户集中平仓，年泡泡与余泡泡快速杀跌`×1 `无胄盟被传暗中分析酒馆胜率榜，官方对此未作任何回应`×1 `分析师指出喀兰常规振幅全场最低，适合作为压舱石底仓`×1 `某玩家在资金池借满万币冲杠杆，旁边围观群众齐刷刷捏把汗`×1 `大荒早市年泡泡精品货源偏紧，现货报价小幅上调`×1 `文创展销热度回落，夕泡泡期货温和回调`×1 `大荒局部田块突发虫害防治加码，黍泡泡罕见回调`×1 `大荒南区商队集中补货，年/夕/令泡泡小幅飘红`×1 |  |
| <a id="u-42c923fb4d"></a>`$[].farm.news_feed[].tone` | string | 10 | `daily`×5 `swan`×2 `mild_up`×2 `mild_down`×1 |  |
| <a id="u-00271978ad"></a>`$[].farm.news_feed[].crops` | array | 10 | 长度 1–3（共 16 项） |  |
| <a id="u-5e38bd84c1"></a>`$[].farm.news_feed[].crops[]` | number | 16 | `6`×1 `4`×2 `0`×4 `5`×2 `3`×1 `13`×1 `9`×1 `14`×1 `1`×2 `2`×1 |  |
| <a id="u-2c6e36dd5e"></a>`$[].farm.news_feed[].tier` | string | 5 | `breaking`×2 `mild`×3 |  |
| <a id="u-66c2bad9fb"></a>`$[].farm.news_feed[].kind` | string | 5 | `down`×3 `up`×2 |  |
| <a id="u-cad189c092"></a>`$[].farm.macro_pulse` | object | 1 | 3 个键 |  |
| <a id="u-08ce0f0267"></a>`$[].farm.macro_pulse.shop` | number | 1 | `10`×1 |  |
| <a id="u-ea33725bd8"></a>`$[].farm.macro_pulse.energy` | number | 1 | `0`×1 |  |
| <a id="u-d9e2f2cfad"></a>`$[].farm.macro_pulse.arena` | number | 1 | `0`×1 |  |
| <a id="u-a762fe3dcd"></a>`$[].farm.prices` | array | 1 | 长度 15 |  |
| <a id="u-60c20425c5"></a>`$[].farm.prices[]` | object | 15 | 38 个键 |  |
| <a id="u-d6bb1cb3a5"></a>`$[].farm.prices[].type` | number | 15 | 例：`0` `1` `2`（不同值 15）；范围 0–14 |  |
| <a id="u-4a55c4936c"></a>`$[].farm.prices[].code` | string | 15 | 例：`NM-01` `NM-02` `NM-03`（不同值 15） |  |
| <a id="u-d7719955c2"></a>`$[].farm.prices[].category` | string | 15 | `futures`×7 `equity`×7 `index`×1 |  |
| <a id="u-35ebc37d41"></a>`$[].farm.prices[].buy` | number | 15 | 例：`277` `392` `262`（不同值 14）；范围 73–1442 |  |
| <a id="u-463250cad9"></a>`$[].farm.prices[].sell` | number | 15 | 例：`275` `391` `261`（不同值 14）；范围 72–1439 |  |
| <a id="u-23d9d6ac1b"></a>`$[].farm.prices[].mark_price` | number | 15 | 例：`275` `392` `262`（不同值 15）；范围 72–1439 |  |
| <a id="u-1e147cb4f9"></a>`$[].farm.prices[].anchor_price` | number | 15 | 例：`275` `392` `262`（不同值 15）；范围 72–1439 |  |
| <a id="u-5a87e64032"></a>`$[].farm.prices[].anchor_series` | array | 15 | 长度 145（共 2175 项） |  |
| <a id="u-fd54ea840e"></a>`$[].farm.prices[].anchor_series[]` | number | 2175 | 例：`279` `277` `265`（不同值 >40）；范围 62–1945 |  |
| <a id="u-904b4da166"></a>`$[].farm.prices[].anchor_end` | number | 15 | `1798120200`×15 |  |
| <a id="u-95d3347c40"></a>`$[].farm.prices[].twap_price` | number | 15 | 例：`290` `397` `259`（不同值 15）；范围 74–1443 |  |
| <a id="u-b079cf54de"></a>`$[].farm.prices[].seed` | number | 15 | `0`×15 |  |
| <a id="u-5681be7153"></a>`$[].farm.prices[].spread` | number | 15 | `2`×2 `1`×12 `3`×1 |  |
| <a id="u-d5488310d9"></a>`$[].farm.prices[].history` | array | 15 | 长度 12（共 180 项） |  |
| <a id="u-75b653f46c"></a>`$[].farm.prices[].history[]` | number | 180 | 例：`257` `263` `287`（不同值 >40）；范围 67–1586 |  |
| <a id="u-ec48e19768"></a>`$[].farm.prices[].history36` | array | 15 | 长度 36（共 540 项） |  |
| <a id="u-393ddf22fb"></a>`$[].farm.prices[].history36[]` | number | 540 | 例：`231` `237` `239`（不同值 >40）；范围 67–1762 |  |
| <a id="u-de6da0e061"></a>`$[].farm.prices[].flow_hist36` | array | 15 | 长度 36（共 540 项） |  |
| <a id="u-4a125ee7bd"></a>`$[].farm.prices[].flow_hist36[]` | number | 540 | 例：`0` `394` `-27004243`（不同值 >40）；范围 -40653111–4902086 |  |
| <a id="u-8a53bf282a"></a>`$[].farm.prices[].day_open` | number | 15 | 例：`231` `321` `291`（不同值 15）；范围 78–1224 |  |
| <a id="u-6b4a8816eb"></a>`$[].farm.prices[].day_chg_pct` | number | 15 | 例：`19` `21.8` `-10.3`（不同值 15）；范围 -35.9–38.5 |  |
| <a id="u-26e2942c95"></a>`$[].farm.prices[].limit_state` | string | 15 | ``×15 |  |
| <a id="u-f725b96d83"></a>`$[].farm.prices[].flow_buy` | number | 15 | `0`×12 `289854964`×1 `11206`×1 `322`×1 |  |
| <a id="u-2eb7c15330"></a>`$[].farm.prices[].flow_sell` | number | 15 | `0`×14 `523256715`×1 |  |
| <a id="u-099213aa91"></a>`$[].farm.prices[].flow_eff_net` | number | 15 | `0`×13 `-17182`×1 `11231`×1 |  |
| <a id="u-ff6d8e4810"></a>`$[].farm.prices[].flow_prev_net` | number | 15 | `0`×11 `1928`×1 `760`×1 `3504`×1 `129360`×1 |  |
| <a id="u-78d2e3e649"></a>`$[].farm.prices[].flow_est_bps` | number | 15 | `0`×12 `-600`×1 `600`×1 `1`×1 |  |
| <a id="u-cd3a64c072"></a>`$[].farm.prices[].mark_flow_est_bps` | number | 15 | `0`×13 `-2`×1 `1`×1 |  |
| <a id="u-237b1b6abd"></a>`$[].farm.prices[].flow_prev_bps` | number | 15 | `0`×13 `13`×1 `1`×1 |  |
| <a id="u-53c16ab62f"></a>`$[].farm.prices[].flow_max_bps` | number | 15 | `600`×15 |  |
| <a id="u-286416caa1"></a>`$[].farm.prices[].catalyst_bps` | number | 15 | `0`×15 |  |
| <a id="u-0c011dd224"></a>`$[].farm.prices[].flow_depth` | number | 15 | `4500000`×6 `5000000`×1 `8000000`×1 `3500000`×1 `7000000`×2 `6000000`×2 `5500000`×1 `12000000`×1 |  |
| <a id="u-edeee92cd1"></a>`$[].farm.prices[].slip_free_pct` | number | 15 | `0.6`×15 |  |
| <a id="u-046082c7f5"></a>`$[].farm.prices[].slip_slope` | number | 15 | `760`×15 |  |
| <a id="u-e907f9e78d"></a>`$[].farm.prices[].slip_cap` | number | 15 | `350`×15 |  |
| <a id="u-be9ee1893a"></a>`$[].farm.prices[].ma5` | number | 15 | 例：`299.4` `402.8` `253.8`（不同值 14）；范围 73.6–1440.6 |  |
| <a id="u-ec3e0d7519"></a>`$[].farm.prices[].ma12` | number | 15 | 例：`292.1` `404.2` `250.3`（不同值 15）；范围 71.7–1472.8 |  |
| <a id="u-5fc7ed2390"></a>`$[].farm.prices[].pos_pct` | number | 15 | `48`×1 `54`×2 `81`×1 `0`×6 `5`×1 `38`×1 `4`×1 `100`×1 `96`×1 |  |
| <a id="u-828bbb1203"></a>`$[].farm.prices[].streak` | number | 15 | `-4`×2 `-3`×2 `4`×1 `-1`×4 `-5`×1 `-2`×3 `1`×2 |  |
| <a id="u-2d413fb781"></a>`$[].farm.prices[].trend_label` | string | 15 | `震荡偏弱`×4 `空头波段回调`×1 `多头波段拉升`×1 `超跌筑底 · 看企稳`×5 `窄幅横盘蓄势`×2 `震荡偏强`×2 |  |
| <a id="u-9f0f2a56fc"></a>`$[].farm.prices[].trend_tone` | string | 15 | `down`×5 `up`×3 `mint`×5 `flat`×2 |  |
| <a id="u-ab3c2fc0da"></a>`$[].farm.prices[].reasons` | array | 15 | 长度 1–3（共 28 项） |  |
| <a id="u-bc21f7a699"></a>`$[].farm.prices[].reasons[]` | string | 28 | 例：`连跌 4 期，短线卖压释放中` `本期盘面催化：本期观察` `连跌 3 期，短线卖压释放中`（不同值 19） |  |
| <a id="u-85207101c5"></a>`$[].farm.tickets` | number | 1 | `0`×1 |  |
| <a id="u-c8dbe0b39a"></a>`$[].farm.remainder` | number | 1 | `0`×1 |  |
| <a id="u-7704ade0ef"></a>`$[].farm.stock` | array | 1 | 长度 15 |  |
| <a id="u-4ace6ee4e9"></a>`$[].farm.stock[]` | number | 15 | `0`×15 |  |
| <a id="u-50fac014ab"></a>`$[].farm.limits` | object | 1 | 5 个键 |  |
| <a id="u-2df7eb17fc"></a>`$[].farm.limits.open` | array | 1 | 长度 0 |  |
| <a id="u-4203558534"></a>`$[].farm.limits.recent` | array | 1 | 长度 0 |  |
| <a id="u-1cc6250e36"></a>`$[].farm.limits.reserved_tickets` | number | 1 | `0`×1 |  |
| <a id="u-b43cdc9a8f"></a>`$[].farm.limits.reserved_qty` | array | 1 | 长度 15 |  |
| <a id="u-807e080fca"></a>`$[].farm.limits.reserved_qty[]` | number | 15 | `0`×15 |  |
| <a id="u-1d51cd05d9"></a>`$[].farm.limits.max_open` | number | 1 | `30`×1 |  |
| <a id="u-77deae4dca"></a>`$[].farm.sellable` | array | 1 | 长度 15 |  |
| <a id="u-0f2e967e74"></a>`$[].farm.sellable[]` | number | 15 | `0`×15 |  |
| <a id="u-4d9759be6a"></a>`$[].farm.unlock_at` | array | 1 | 长度 15 |  |
| <a id="u-5de580c153"></a>`$[].farm.unlock_at[]` | number | 15 | `0`×15 |  |
| <a id="u-01d26ef905"></a>`$[].farm.available_tickets` | number | 1 | `0`×1 |  |
| <a id="u-680792529a"></a>`$[].farm.basis` | array | 1 | 长度 15 |  |
| <a id="u-7cdd2349aa"></a>`$[].farm.basis[]` | number | 15 | `0`×15 |  |
| <a id="u-f6e96ab748"></a>`$[].farm.bought` | number | 1 | `0`×1 |  |
| <a id="u-0fe02a73a7"></a>`$[].farm.sown` | number | 1 | `0`×1 |  |
| <a id="u-1a9724ee7e"></a>`$[].farm.free_seed` | boolean | 1 | `true`×1 |  |
| <a id="u-9928767d70"></a>`$[].farm.converted` | number | 1 | `0`×1 |  |
| <a id="u-0d76691b06"></a>`$[].farm.exchanged` | number | 1 | `0`×1 |  |
| <a id="u-b518eb668c"></a>`$[].farm.limit` | number | 1 | `0`×1 |  |
| <a id="u-2ff3f0b2fc"></a>`$[].farm.dividends` | array | 1 | 长度 0 |  |
| <a id="u-82aa066ff0"></a>`$[].farm.karlan_div_hr` | number | 1 | `2`×1 |  |
| <a id="u-36536afe9d"></a>`$[].farm.shareholders` | array | 1 | 长度 15 |  |
| <a id="u-d98897cce1"></a>`$[].farm.shareholders[]` | object | 15 | 2 个键 |  |
| <a id="u-baa65a92fa"></a>`$[].farm.shareholders[].total_qty` | number | 15 | 例：`13856530` `9300` `49935`（不同值 15）；范围 605–32835251 |  |
| <a id="u-7a47b5d119"></a>`$[].farm.shareholders[].top` | array | 15 | 长度 3（共 45 项） |  |
| <a id="u-6718ae29f6"></a>`$[].farm.shareholders[].top[]` | object | 45 | 7 个键 |  |
| <a id="u-bbee2913ac"></a>`$[].farm.shareholders[].top[].rank` | number | 45 | `1`×15 `2`×15 `3`×15 |  |
| <a id="u-8691c85399"></a>`$[].farm.shareholders[].top[].title` | string | 45 | `头号大仓`×7 `二号大仓`×7 `三号大仓`×7 `董事长`×7 `副董事长`×7 `核心股东`×7 `头号基民`×1 `二号基民`×1 `三号基民`×1 |  |
| <a id="u-2a6206b341"></a>`$[].farm.shareholders[].top[].player` | string | 45 | 例：`RI-CBE3522B58` `RI-E11F7D99BE` `RI-89F6C38A4F`（不同值 33） |  |
| <a id="u-84d170eaa5"></a>`$[].farm.shareholders[].top[].name` | string | 45 | 例：`宫之辉 不是给` `清` `能天使老公`（不同值 33） |  |
| <a id="u-8929041294"></a>`$[].farm.shareholders[].top[].qty` | number | 45 | 例：`12262226` `1329566` `112287`（不同值 >40）；范围 100–16668358 |  |
| <a id="u-6f49779f32"></a>`$[].farm.shareholders[].top[].pct` | number | 45 | 例：`88.5` `9.6` `0.8`（不同值 40）；范围 0–97.4 |  |
| <a id="u-721195d1d5"></a>`$[].farm.shareholders[].top[].is_me` | boolean | 45 | `false`×45 |  |

### `test/market-engine.test.mjs` <a id="f-ee7c61ab26"></a>

> 行情引擎的性质测试，不用数据库：单跳上限、涨跌对称、不穿仓、强平价一致、盯盘等级单调、汇率系数有界、散户一边倒时仍无正期望、囤股估值和财报夜日程。

- 类型 js · 156 行 · 6,852 字节 · blob `d3199290b3` · 解析：acorn (module) · 索引单元 35
- 引用：[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/market-macro.js`](02-backend.md#f-eb4b31f808)、[`app/market-story.js`](02-backend.md#f-d7244098bc)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-870f2af643"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-9aab1d8de6"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-ca5c4c5466"></a>L4 | `../app/market-engine.js` | `engine` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| <a id="u-e6ca80a7c1"></a>L5 | `../app/market-macro.js` | `summarizeRates` | [`app/market-macro.js`](02-backend.md#f-eb4b31f808) |
| <a id="u-3cd7a49db5"></a>L6 | `../app/market-story.js` | `earningsAt, earningsLeads` | [`app/market-story.js`](02-backend.md#f-d7244098bc) |
| <a id="u-06ca9e7e21"></a>L7 | `./seeded.mjs` | `seeded` | [`test/seeded.mjs`](#f-c3eaed9d23) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1ab5640f31"></a>L9–11 | 函数 | `newMarket(rand)` | 用给定随机源创建全部标的的初始行情状态。 | ← [`test('单跳不超过上限，加最高手续费仍小于维持保证金率')`](#u-0612311aff) |
| <a id="u-8aacac23f6"></a>L10 | 回调 | ↳ `engine.SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-0612311aff"></a>L13–26 | 语句 | `test('单跳不超过上限，加最高手续费仍小于维持保证金率')` | 检查上限加最高档手续费小于维持保证金率，并在财报夜最大波动、散户一边倒的条件下推进 4 万跳确认没有超限。 | → [`seeded`](#u-b145cf7dfa) [`newMarket`](#u-1ab5640f31) |
| <a id="u-8ddebc4531"></a>L13–26 | 回调 | ↳ `test('单跳不超过上限，加最高手续费仍小于维持保证金率') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-79ea98810c"></a>L21 | 回调 | 　↳ `[...states.values()].map(fn) callback(state)` | （内联小回调） |  |
| <a id="u-99b8586eb0"></a>L22 | 函数 | 　↳ `crowdOf()` | 测试用的散户多空比，固定返回做多 90%。 |  |
| <a id="u-b65c95434d"></a>L23 | 回调 | 　↳ `[...states.values()].forEach(fn) callback(state, at)` | （内联小回调） |  |
| <a id="u-a9f855ed02"></a>L28–46 | 语句 | `test('同样的历史下，涨和跌严格对称（期望为 0）')` | 在 2 万个不同状态上用互补随机数各推进一次（散户偏多），断言两次涨跌互为相反数。 | → [`seeded`](#u-b145cf7dfa) [`run`](#u-716674617e) |
| <a id="u-520ca0300e"></a>L28–46 | 回调 | ↳ `test('同样的历史下，涨和跌严格对称（期望为 0）') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-716674617e"></a>L36–40 | 函数 | 　↳ `run(values, common)` | 用固定随机数推进状态副本一跳，返回涨跌幅，不影响原状态。 | ← [`test('同样的历史下，涨和跌严格对称（期望为 0）')`](#u-a9f855ed02) |
| <a id="u-87e25727c9"></a>L39 | 回调 | 　　↳ `engine.stepSymbol(copy) callback()` | （内联小回调） |  |
| <a id="u-9579495e61"></a>L42 | 回调 | 　↳ `draws.map(fn) callback(value)` | （内联小回调） |  |
| <a id="u-4aa30a2cf7"></a>L48–67 | 语句 | `test('死扛到强平也不会穿仓')` | 各杠杆在财报夜主角的最大波动和最高费率下各跑 60 笔，持有到强平或封顶，断言扣费后不为负，且赔付不超过锁定额。 | → [`seeded`](#u-b145cf7dfa) |
| <a id="u-6816d1ff50"></a>L48–67 | 回调 | ↳ `test('死扛到强平也不会穿仓') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aeb9915b82"></a>L69–78 | 语句 | `test('强平价与强平判定一致')` | 检查 `liquidationPrice` 两侧极小偏移时，`valuePosition` 的强平判定正好相反。 |  |
| <a id="u-c752b05339"></a>L69–78 | 回调 | ↳ `test('强平价与强平判定一致') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ddaf5a4d32"></a>L80–87 | 语句 | `test('盯盘等级随净赚升高，费用只增不减')` | 检查等级门槛，以及手续费倍数和抽成逐级递增。 |  |
| <a id="u-df75119f36"></a>L80–87 | 回调 | ↳ `test('盯盘等级随净赚升高，费用只增不减') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a37131c20b"></a>L89–96 | 语句 | `test('汇率只换算成有界的波动系数')` | 异常大波动的系数封顶在 1.35，空数据和错误响应返回 `null`。 | → [`summarizeRates`](02-backend.md#u-0fa7eac8e3) |
| <a id="u-ec63ea21e1"></a>L89–96 | 回调 | ↳ `test('汇率只换算成有界的波动系数') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2fc8ca0b43"></a>L90–92 | 回调 | 　↳ `Array.from({ length: 30 }) callback(_, i)` | 生成 30 天的日元汇率样本，最后一天放大 20%。 |  |
| <a id="u-ca3fff55f9"></a>L98–130 | 语句 | `test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望')` | 检查散户偏多时诱多明显多于诱空、偏空时相反，再模拟 6000 次一边倒行情，断言收场平均收益与 0 无显著差异。 | → [`seeded`](#u-b145cf7dfa) [`count`](#u-a08db72dbe) |
| <a id="u-3857c52980"></a>L98–130 | 回调 | ↳ `test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a08db72dbe"></a>L101–109 | 函数 | 　↳ `count(crowd)` | 在指定散户占比下抽 2 万次剧本，返回各剧本出现的次数。 | ← [`test('散户一边倒时诱多诱空的比例会偏，但跟着买和反着买都没有正期望')`](#u-ca3fff55f9) |
| <a id="u-a18ae5c87d"></a>L132–141 | 语句 | `test('囤股估值：手续费和抽成从收益里扣，最多到成本的封顶倍数')` | 检查囤股估值：平价卖出只扣手续费，暴涨时市值封顶为成本的 3 倍且到手更少。 |  |
| <a id="u-53a80d80c8"></a>L132–141 | 回调 | ↳ `test('囤股估值：手续费和抽成从收益里扣，最多到成本的封顶倍数') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0a0ea21423"></a>L143–156 | 语句 | `test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')` | 检查财报夜的开始、结束和跨日后的下一场时间，并确认主角是 3 个不重复的非指数标的。 | → [`at`](#u-5e5e3bdce3) [`earningsLeads`](02-backend.md#u-ecc17717bd) [`seeded`](#u-b145cf7dfa) |
| <a id="u-666c291b5c"></a>L143–156 | 回调 | ↳ `test('财报夜每天两场，按北京时间 12:30 和 20:30 开始') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5e5e3bdce3"></a>L145 | 函数 | 　↳ `at(hour, minute)` | 返回测试日指定时刻的财报夜状态。 | → [`earningsAt`](02-backend.md#u-1361580a8f)<br>← [`test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')`](#u-0a0ea21423) |

### `test/market.test.mjs` <a id="f-0e40c5d9ad"></a>

> 股市流程测试：在系统临时目录建库，跑初始化与当日走势、下单、撤单、容量限制、随机交易守恒、囤股买卖、自动卖出、匿名、注销、拆股、每周结算、签到与低保，结束后删除临时目录。

- 类型 js · 320 行 · 16,761 字节 · blob `a675317644` · 解析：acorn (module) · 索引单元 59
- 被引用：[`tools/code-style-baseline.json`](#f-e52031e5cc)
- 引用：[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/market.js`](02-backend.md#f-e2b32bc91f)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`test/seeded.mjs`](#f-c3eaed9d23)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-12030cf838"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-0fd314a964"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-20f884b2ef"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-8fb0dbdd40"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-6b08e895bc"></a>L8 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7c9d19f47b"></a>L10 | const | `dir` | 本次测试专用的系统临时目录。 |  |
| <a id="u-fa7d75599d"></a>L11 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-46e027b970"></a>L12 | 语句 | `process.env.ARK_FX_ENABLED =` | 测试时关闭汇率请求，不访问外网。 |  |
| <a id="u-7e6479deed"></a>L13 | 语句 | `process.env.ARK_MARKET_POOL =` | 把资金池初始资金固定为 50000。 |  |
| <a id="u-f6f2722f41"></a>L15 | const | `engine` | 动态导入的行情引擎模块，须在设置环境变量之后。 |  |
| <a id="u-2c6a82a658"></a>L16 | const | `market` | 动态导入的股市运行时模块。 |  |
| <a id="u-4848f57517"></a>L17 | const | `{ closeDb, one, query, withTransaction }` | 动态导入的数据库工具，用于准备数据和核对账目。 |  |
| <a id="u-d418a7ee87"></a>L18 | const | `{ seeded }` | 动态导入的可复现随机源。 |  |
| <a id="u-ca580594e7"></a>L19 | const | `{ deleteGuestAccount }` | 动态导入的游客注销函数，用于验证保证金没收。 |  |
| <a id="u-ae5e58686b"></a>L20 | const | `welfare` | 动态导入的签到与低保模块，需在设置数据库环境变量之后加载。 |  |
| <a id="u-a05562ce80"></a>L22–26 | 语句 | `after(fn)` | 测试结束后停止股市、关闭数据库并删除临时目录。 |  |
| <a id="u-eb8ff0abda"></a>L22–26 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-93bdad25ba"></a>L28 | const | `players` | 三个测试玩家的编号。 |  |
| <a id="u-80edac265f"></a>L29 | let | `clock` | 测试用的模拟时间（秒），每跳加 2。 |  |
| <a id="u-bf5f191634"></a>L30 | 函数 | `session(id)` | 由玩家编号构造最小会话对象。 | ← [`test('初始化：补历史 K 线，重复启动不重置行情')`](#u-0e7d4af94c) [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('未成交就撤单，全额退款且不计战绩')`](#u-7a00c7cd34) [`test('资金池容量限制：单人占用和总赔付都有上限')`](#u-4f92fb6395) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')`](#u-19d8584e16) …+5 |
| <a id="u-2f8c2ddf87"></a>L31 | 函数 | `async balanceOf(id)` | 从存档 JSON 读取玩家余额。 | ← [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('未成交就撤单，全额退款且不计战绩')`](#u-7a00c7cd34) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('注销游客时没收未了结保证金，账目不破')`](#u-fd057bb413) [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人')`](#u-067bb233e1) |
| <a id="u-340cbf5221"></a>L33–38 | 函数 | `async totalMilli()` | 汇总资金池、押金、已销毁、返还基金、零头和全部玩家余额（厘），用于检验守恒。 | ← [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')`](#u-19d8584e16) [`test('随机交易 6000 跳，账目始终守恒且池子付得起')`](#u-9d5ff0fb40) [`test('注销游客时没收未了结保证金，账目不破')`](#u-fd057bb413) [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金')`](#u-32754a1abb) …+1 |
| <a id="u-e1632810fb"></a>L41–50 | 函数 | `async assertLedger()` | 核对资金池的押金和锁定额与杠杆持仓、囤股、待成交买单的明细之和一致，且余额不低于锁定额。 | ← [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('随机交易 6000 跳，账目始终守恒且池子付得起')`](#u-9d5ff0fb40) [`test('注销游客时没收未了结保证金，账目不破')`](#u-fd057bb413) |
| <a id="u-37531c74b7"></a>L53–61 | 函数 | `async movePrice(code, factor)` | 测试助手：直接改库把某标的价格乘以系数，再重新载入内存行情。 | ← [`test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')`](#u-19d8584e16) |
| <a id="u-cebfc3cb82"></a>L54–59 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `movePrice` 的事务体：读出标的状态，整体缩放价格后写回。 |  |
| <a id="u-c7f5e6c648"></a>L63–65 | 函数 | `async rejects(promise, status)` | 断言 Promise 以指定 HTTP 状态码失败。 | ← [`test('下单校验、幂等与下一跳成交')`](#u-a4d60c92c7) [`test('资金池容量限制：单人占用和总赔付都有上限')`](#u-4f92fb6395) [`test('囤股：校验、幂等、合并成本、部分卖出和清仓')`](#u-f37ffcde47) [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人')`](#u-067bb233e1) |
| <a id="u-7045ce4bf6"></a>L64 | 回调 | ↳ `assert.rejects(promise) callback(error)` | （内联小回调） |  |
| <a id="u-0e7d4af94c"></a>L67–87 | 语句 | `test('初始化：补历史 K 线，重复启动不重置行情')` | 创建测试玩家，检查标的数量、K 线高低价合法、当日走势只在请求时返回且首尾是开盘价与现价，并确认再次初始化后价格不变。 | → [`session`](#u-bf5f191634) |
| <a id="u-449a579af5"></a>L67–87 | 回调 | ↳ `async test('初始化：补历史 K 线，重复启动不重置行情') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a4d60c92c7"></a>L89–118 | 语句 | `test('下单校验、幂等与下一跳成交')` | 覆盖非法参数、重复请求编号、下一跳成交价、越权平仓、重复平仓和账目守恒。 | → [`session`](#u-bf5f191634) [`rejects`](#u-c7f5e6c648) [`totalMilli`](#u-340cbf5221) [`balanceOf`](#u-2f8c2ddf87) |
| <a id="u-6e6ef2c8e0"></a>L89–118 | 回调 | ↳ `async test('下单校验、幂等与下一跳成交') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7a00c7cd34"></a>L120–127 | 语句 | `test('未成交就撤单，全额退款且不计战绩')` | 挂单未成交时撤单，余额复原且交易数为 0。 | → [`session`](#u-bf5f191634) [`balanceOf`](#u-2f8c2ddf87) |
| <a id="u-ae376bf8e7"></a>L120–127 | 回调 | ↳ `async test('未成交就撤单，全额退款且不计战绩') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4f92fb6395"></a>L129–134 | 语句 | `test('资金池容量限制：单人占用和总赔付都有上限')` | 检查单笔过大和累计占用超限都会被拒绝。 | → [`session`](#u-bf5f191634) [`rejects`](#u-c7f5e6c648) |
| <a id="u-1de5cebc43"></a>L129–134 | 回调 | ↳ `async test('资金池容量限制：单人占用和总赔付都有上限') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f37ffcde47"></a>L136–172 | 语句 | `test('囤股：校验、幂等、合并成本、部分卖出和清仓')` | 检查囤股的参数校验、重复请求、未成交时拒绝新单、分批买入合并成本、按比例卖出和清仓，全程账目守恒。 | → [`session`](#u-bf5f191634) [`rejects`](#u-c7f5e6c648) [`totalMilli`](#u-340cbf5221) [`balanceOf`](#u-2f8c2ddf87) [`assertLedger`](#u-e1632810fb) |
| <a id="u-2220080066"></a>L136–172 | 回调 | ↳ `async test('囤股：校验、幂等、合并成本、部分卖出和清仓') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6ba562d0c1"></a>L168 | 回调 | 　↳ `view.history.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-19d8584e16"></a>L174–187 | 语句 | `test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额')` | 把价格拉到 3 倍以上，断言持股自动卖出、净赚不超过成本的 2 倍且总额不变。 | → [`session`](#u-bf5f191634) [`totalMilli`](#u-340cbf5221) [`movePrice`](#u-37531c74b7) |
| <a id="u-585edb9d4f"></a>L174–187 | 回调 | ↳ `async test('囤股涨到成本 3 倍自动卖出，赔付不超过锁定额') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9d5ff0fb40"></a>L189–226 | 语句 | `test('随机交易 6000 跳，账目始终守恒且池子付得起')` | 两名玩家随机开平杠杆仓并买卖囤股 6000 跳，定期断言总额不变、押金与锁定和明细一致，并确认存档其他字段未被破坏。 | → [`totalMilli`](#u-340cbf5221) [`session`](#u-bf5f191634) [`assertLedger`](#u-e1632810fb) |
| <a id="u-49676dd2be"></a>L189–226 | 回调 | ↳ `async test('随机交易 6000 跳，账目始终守恒且池子付得起') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9e93b56b78"></a>L201 | 回调 | 　↳ `market.openPosition(session(id), { symbol: engine.SYMBOLS[M…(error)` | （内联小回调） |  |
| <a id="u-aa878b26a0"></a>L212 | 回调 | 　↳ `market.tradeSpot(session(id), { symbol, ...order, request_i…(error)` | （内联小回调） |  |
| <a id="u-851c492498"></a>L222 | 回调 | 　↳ `stats.every(fn) callback(row)` | （内联小回调） |  |
| <a id="u-59ea22bf2c"></a>L228–234 | 语句 | `test('榜单匿名，接口不泄露剧本')` | 检查榜单不含玩家编号，快照不含剧本相关字段。 | → [`session`](#u-bf5f191634) |
| <a id="u-19251c6a23"></a>L228–234 | 回调 | ↳ `async test('榜单匿名，接口不泄露剧本') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fd057bb413"></a>L236–249 | 语句 | `test('注销游客时没收未了结保证金，账目不破')` | 让游客同时持有杠杆仓、囤股和待成交买单后注销，核对总额、押金和锁定与剩余明细一致。 | → [`session`](#u-bf5f191634) [`totalMilli`](#u-340cbf5221) [`balanceOf`](#u-2f8c2ddf87) [`assertLedger`](#u-e1632810fb) |
| <a id="u-5849fd80bf"></a>L236–249 | 回调 | ↳ `async test('注销游客时没收未了结保证金，账目不破') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c5aa7e29a2"></a>L251–275 | 语句 | `test('拆股后价格、持仓和 K 线同比例调整')` | 把价格改到基准价 5 倍以上，推进一跳后检查价格回落，杠杆开仓价和囤股价值同步调整。 | → [`session`](#u-bf5f191634) |
| <a id="u-2b4c1fb9b7"></a>L251–275 | 回调 | ↳ `async test('拆股后价格、持仓和 K 线同比例调整') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bc1f7b4b55"></a>L259–266 | 回调 | 　↳ `async withTransaction(fn) callback(conn)` | 直接改库，把喀兰贸易的价格放大到基准价 5.2 倍，并同步测试持仓的开仓价和囤股股数。 |  |
| <a id="u-3574586ed4"></a>L271 | 回调 | 　↳ `view.positions.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-04e6046fe2"></a>L273 | 回调 | 　↳ `view.holdings.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-32754a1abb"></a>L277–291 | 语句 | `test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金')` | 把资金池抬高后跨周推进一跳，断言总额不变、超额部分 80% 销毁，且同一周不会重复结算。 | → [`totalMilli`](#u-340cbf5221) |
| <a id="u-ef0e8b4817"></a>L277–291 | 回调 | ↳ `async test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aff53bde69"></a>L278–280 | 回调 | 　↳ `async withTransaction(fn) callback(conn)` | 测试用的事务：把资金池余额改到比初始资金多 1 万缘元，并用已销毁金额抵平总账。 |  |
| <a id="u-067bb233e1"></a>L293–320 | 语句 | `test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人')` | 检查签到每天一次且加成出自返还基金，低保每周一次，并确认把钱换成囤股后不能冒领低保。 | → [`session`](#u-bf5f191634) [`totalMilli`](#u-340cbf5221) [`rejects`](#u-c7f5e6c648) [`balanceOf`](#u-2f8c2ddf87) |
| <a id="u-5812995092"></a>L293–320 | 回调 | ↳ `async test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/play.test.mjs` <a id="f-8b8f642c89"></a>

> 两个新玩法公共部分的测试：首页摘要、发奖次数上限、旧记录清理和期限、改昵称后两个榜单同步、首页人物图的文件和大小，以及 nginx 对新页面的缓存规则。

- 类型 js · 145 行 · 6,926 字节 · blob `f6857dc912` · 解析：acorn (module) · 索引单元 53
- 引用：[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/duel/play.js`](02-backend.md#f-104ee3933e)、[`app/expedition/store.js`](02-backend.md#f-c3196939e1)、[`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2)、[`app/market.js`](02-backend.md#f-e2b32bc91f)、[`app/play/rewards.js`](02-backend.md#f-64c2f9da22)、[`app/play/routes.js`](02-backend.md#f-d25a189084)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`deploy/ark-game.nginx.conf`](#f-7899303cbe)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409)、[`public/_v024/minigames/pass/expedition/css/map.css`](05-frontend-css.md#f-037b72ff20)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd)、[`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd)、[`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5)、[`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513)、[`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-88c468ee63"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-5b3f3e28b9"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-4cc0efc161"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-6c27a6125f"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-f72cad7c0d"></a>L8 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ec6ae6c815"></a>L10 | const | `dir` | 测试用的临时目录。 |  |
| <a id="u-daba313eda"></a>L11 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-f1a3b37b02"></a>L13 | const | `{ createGuest, deleteGuestAccount, requestDeviceHash }` | 导入建游客、注销游客和算设备哈希的函数。 |  |
| <a id="u-af51df3bca"></a>L14 | const | `{ closeDb, query, withTransaction }` | 导入数据库的关闭、查询和事务函数。 |  |
| <a id="u-c14599745d"></a>L15 | const | `{ duelRank }` | 导入对弈榜单接口。 |  |
| <a id="u-1d3ce3b82d"></a>L16 | const | `{ getRank }` | 导入远征榜单接口。 |  |
| <a id="u-d027d616f3"></a>L17 | const | `{ runMaintenance }` | 导入清理函数。 |  |
| <a id="u-9012601bc8"></a>L18 | const | `{ weekKey }` | 导入算本周编号的函数。 |  |
| <a id="u-4116bb2fd5"></a>L19 | const | `{ CLAIM_KEEP, LEDGER_KEEP, balanceOf, payReward, rewardUsed }` | 导入发奖函数和两个期限。 |  |
| <a id="u-bccdc1e0e5"></a>L20 | const | `{ playSummary }` | 导入首页摘要函数。 |  |
| <a id="u-3ab0809b3d"></a>L21 | const | `{ saveProfile }` | 两个新玩法公共部分的测试：首页摘要、发奖次数上限、旧记录清理和期限、改昵称后两个榜单同步、首页人物图的文件和大小，以及 nginx 对新页面的缓存规则。 |  |
| <a id="u-6d63e7c943"></a>L23–26 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-c450a3c1b0"></a>L23–26 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-65461d1ba1"></a>L28 | const | `now` | 固定的当前时间，让结果不随日期变。 |  |
| <a id="u-df912579ce"></a>L29–33 | 函数 | `async enter(device)` | 用指定设备建一个游客，返回登录信息。 | ← [`test('发奖：同一周期不超过次数，注销后在同一台设备重开也不行')`](#u-12c91b536b) [`test('同一个人在两个榜上，改了昵称两边都立刻是新名字')`](#u-10cdd77d14) |
| <a id="u-b2f08156f2"></a>L34–36 | 函数 | `pay(session, extra = {})` | 在事务里发一次对弈奖励，默认 40 缘元、每天一次。 | ← [`test('发奖：同一周期不超过次数，注销后在同一台设备重开也不行')`](#u-12c91b536b) |
| <a id="u-f17fc0da0f"></a>L34–36 | 回调 | ↳ `withTransaction(fn) callback(conn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-794ed50cb2"></a>L38–45 | 语句 | `test('摘要：没接玩法时给默认的话，不提示奖励')` | 没接玩法时两个摘要都有默认的话，长度不超限，不亮红点。 |  |
| <a id="u-04213df515"></a>L38–45 | 回调 | ↳ `async test('摘要：没接玩法时给默认的话，不提示奖励') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-872b19429d"></a>L47–60 | 语句 | `test('摘要：把登录信息交给玩法；一个出错不影响另一个')` | 摘要函数能收到登录信息，多余字段不外传；一个抛错时另一个照常，并记一条警告。 |  |
| <a id="u-770745d308"></a>L47–60 | 回调 | ↳ `async test('摘要：把登录信息交给玩法；一个出错不影响另一个') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-601176a9b4"></a>L51 | 函数 | 　↳ `async sources.duel(session)` | 假的对弈摘要，带一个不该传出去的字段。 |  |
| <a id="u-8cd0e87438"></a>L52 | 函数 | 　↳ `async sources.expedition()` | 假的远征摘要，故意抛错。 |  |
| <a id="u-03950c5910"></a>L54 | 函数 | 　↳ `log.warn(error)` | 收集警告，核对只记了一条。 |  |
| <a id="u-12c91b536b"></a>L62–75 | 语句 | `test('发奖：同一周期不超过次数，注销后在同一台设备重开也不行')` | 同一周期只到账一次，换周期可以再领；注销后在同一台设备重开领不到，换设备可以。 | → [`enter`](#u-df912579ce) [`pay`](#u-b2f08156f2) |
| <a id="u-09e5c92dc9"></a>L62–75 | 回调 | ↳ `async test('发奖：同一周期不超过次数，注销后在同一台设备重开也不行') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fa4606bd2c"></a>L64 | 回调 | 　↳ `withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-df397576fd"></a>L67 | 回调 | 　↳ `withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-cdda697bd3"></a>L77–94 | 语句 | `test('清理：45 天前按天按周的次数删掉，只发一次的和近期的留着')` | 超过 45 天的周记录被删，`once` 的和刚好没到期的留着。 | → [`add`](#u-494f6ba643) [`count`](#u-192ea73d14) |
| <a id="u-2c75cd9b96"></a>L77–94 | 回调 | ↳ `async test('清理：45 天前按天按周的次数删掉，只发一次的和近期的留着') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-494f6ba643"></a>L81–84 | 函数 | 　↳ `add(period, at)` | 往发奖表里插一条指定周期和时间的记录。 | ← [`test('清理：45 天前按天按周的次数删掉，只发一次的和近期的留着')`](#u-cdda697bd3) |
| <a id="u-192ea73d14"></a>L90 | 函数 | 　↳ `async count(period)` | 查某个周期还剩几次记录。 | ← [`test('清理：45 天前按天按周的次数删掉，只发一次的和近期的留着')`](#u-cdda697bd3) |
| <a id="u-0f5ed48f81"></a>L90 | 回调 | 　　↳ `withTransaction(fn) callback(conn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-10cdd77d14"></a>L96–109 | 语句 | `test('同一个人在两个榜上，改了昵称两边都立刻是新名字')` | 把同一个玩家放上两个榜单，先后改两次昵称，两个榜都要立刻是新名字、不留旧名字。 | → [`enter`](#u-df912579ce) [`boards`](#u-09c32b86a4) |
| <a id="u-0daf196259"></a>L96–109 | 回调 | ↳ `async test('同一个人在两个榜上，改了昵称两边都立刻是新名字') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-09c32b86a4"></a>L101 | 函数 | 　↳ `async boards()` | 取两个榜单，转成文字方便查名字。 | ← [`test('同一个人在两个榜上，改了昵称两边都立刻是新名字')`](#u-10cdd77d14) |
| <a id="u-f0cd3741de"></a>L101 | 回调 | 　　↳ `[await duelRank(me, {}, now), await getRank(me, {}, now)].m…(board)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f0cd19b1ef"></a>L111–113 | 语句 | `test('待领的奖励比记账先过期，至少差一周')` | 两个期限之间至少差一周。 |  |
| <a id="u-7d7b9851e6"></a>L111–113 | 回调 | ↳ `test('待领的奖励比记账先过期，至少差一周') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-12a9cfb644"></a>L115–128 | 语句 | `test('nginx：新页面不缓存，脚本和样式按版本戳缓存')` | 从配置里取出缓存规则，核对新页面不缓存、脚本和样式按版本戳缓存、其他目录不匹配。 | → [`cacheOf`](#u-8a9b101436) |
| <a id="u-cf35e8db13"></a>L115–128 | 回调 | ↳ `test('nginx：新页面不缓存，脚本和样式按版本戳缓存') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8e60fe7a7e"></a>L118 | 回调 | 　↳ `[...conf.matchAll(/location ~ (\^\/_v024\S+) \{\s+add_heade…([, pattern, cache])` | （内联小回调） |  |
| <a id="u-8a9b101436"></a>L119 | 函数 | 　↳ `cacheOf(file)` | 某个文件会用到哪条缓存规则。 | ← [`test('nginx：新页面不缓存，脚本和样式按版本戳缓存')`](#u-12a9cfb644) |
| <a id="u-68f88dec30"></a>L119 | 回调 | 　　↳ `rules.find(fn) callback({ pattern })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dcb5a1410f"></a>L130–145 | 语句 | `test('首页人物图：每种屏幕倍率的文件都在，首屏三张加起来不超过 200 KB（电脑 3 倍屏 240）')` | 核对首页三张人物图每种倍率的文件都在，同一种屏幕加起来不超过 200 KB，电脑 3 倍屏不超过 240 KB。 |  |
| <a id="u-9c061cddf8"></a>L130–145 | 回调 | ↳ `async test('首页人物图：每种屏幕倍率的文件都在，首屏三张加起来不超过 200 KB（电脑 3 倍屏 240）') ca…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-66bc70d06a"></a>L134 | 回调 | 　↳ `GUIDE_SLIDES.map(fn) callback(slide)` | （内联小回调） |  |
| <a id="u-a7b02a576e"></a>L137 | 回调 | 　↳ `[...castPicture(name).matchAll(/\.\/(media\/[^?"]+)\?/g)].m…([, file])` | （内联小回调） |  |

### `test/proxy.test.mjs` <a id="f-a79de7d136"></a>

> 认玩家地址的测试：启动真的服务端，前面放一层像 nginx 那样追加地址的代理，伪造 `X-Forwarded-For` 也绕不过登录和游客的限流；`npm test` 运行。

- 类型 js · 124 行 · 5,670 字节 · blob `87ca0659f3` · 解析：acorn (module) · 索引单元 49
- 引用：[`app/config.js`](02-backend.md#f-ac5176d362)、[`app/dev.js`](02-backend.md#f-533c6ec596)、[`app/server.js`](02-backend.md#f-75230ab44c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8db0a86674"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-98f98114c9"></a>L5 | `node:child_process` | `spawn` | 外部模块 |
| <a id="u-ee8d4115c9"></a>L6 | `node:events` | `once` | 外部模块 |
| <a id="u-4e4cdf62ff"></a>L7 | `node:fs` | `fs` | 外部模块 |
| <a id="u-f727a39b91"></a>L8 | `node:http` | `http` | 外部模块 |
| <a id="u-d74002c6bc"></a>L9 | `node:net` | `net` | 外部模块 |
| <a id="u-f53be5e0e3"></a>L10 | `node:os` | `os` | 外部模块 |
| <a id="u-5f37f82563"></a>L11 | `node:path` | `path` | 外部模块 |
| <a id="u-497c07fb80"></a>L12 | `node:test` | `after, test` | 外部模块 |
| <a id="u-e088e767aa"></a>L13 | `../app/config.js` | `config, proxyHops` | [`app/config.js`](02-backend.md#f-ac5176d362) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6747978eee"></a>L15 | const | `dir` | 临时目录，放各个服务端进程的数据库。 |  |
| <a id="u-ad02428b44"></a>L16 | const | `LIMIT` | 测试用的限流次数，登录和游客都设成它。 |  |
| <a id="u-10ce68ab0c"></a>L17 | const | `closing` | 测试结束时要逐个关掉的服务端和代理。 |  |
| <a id="u-4eea0c21e8"></a>L18–21 | 语句 | `after(fn)` | 关掉所有服务端和代理，再删临时目录。 |  |
| <a id="u-5dde4da7c3"></a>L18–21 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-69f4ee0653"></a>L23–30 | 函数 | `async freePort()` | 向系统要一个空闲端口：临时监听一下，记下端口号再关掉。 | ← [`startServer`](#u-07e7e7a902) |
| <a id="u-07e7e7a902"></a>L32–50 | 函数 | `async startServer(name, extra)` | 按给定的环境变量真正启动一个服务端进程，等健康检查通过后返回端口；股市和汇率关掉，限流调低。 | → [`freePort`](#u-69f4ee0653)<br>← [`test('默认只信 nginx 一层：换着伪造头照样按真实来源拦，别的玩家不受牵连')`](#u-a5867548b4) [`test('两层代理：填 2 按 CDN 报来的玩家地址分开算，再往左伪造的不算')`](#u-cc07ee1bfc) [`test('不信代理时完全不看请求头')`](#u-d43781ae3c) |
| <a id="u-bd7438602b"></a>L40–43 | 回调 | ↳ `async closing.push(fn) callback()` | 停掉服务端进程，等它退出。 |  |
| <a id="u-14c4f26577"></a>L45 | 回调 | ↳ `` fetch(`http://127.0.0.1:${port}/healthz`).then(fn) callback…(res) `` | （内联小回调） |  |
| <a id="u-1f8444cb8d"></a>L45 | 回调 | ↳ `` fetch(`http://127.0.0.1:${port}/healthz`).then(fn) callback…() `` | （内联小回调） |  |
| <a id="u-826fbed754"></a>L47 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-98e6f59fbb"></a>L53–69 | 函数 | `async startProxy(target)` | 起一层照 nginx 的 `$proxy_add_x_forwarded_for` 写的代理：客户端带来的 `X-Forwarded-For` 原样留着，把 `peer` 头指定的对方地址接在后面。 | ← [`test('默认只信 nginx 一层：换着伪造头照样按真实来源拦，别的玩家不受牵连')`](#u-a5867548b4) [`test('两层代理：填 2 按 CDN 报来的玩家地址分开算，再往左伪造的不算')`](#u-cc07ee1bfc) |
| <a id="u-d1c0937899"></a>L54–62 | 回调 | ↳ `http.createServer(fn) callback(req, res)` | 改好请求头，把请求转给服务端。 |  |
| <a id="u-970e056706"></a>L58–61 | 回调 | 　↳ `http.request({ host: '127.0.0.1', port: target, meth…) call…(reply)` | 把服务端的回应原样交回去。 |  |
| <a id="u-7c8f60ccc6"></a>L64–67 | 回调 | ↳ `closing.push(fn) callback()` | 关掉代理和它剩下的连接。 |  |
| <a id="u-31d09b2dd1"></a>L64–67 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3198e41d09"></a>L71 | let | `device` | 设备编号，每发一次加一，免得碰到按设备的限制。 |  |
| <a id="u-fdb6f470b1"></a>L72–79 | 函数 | `async post(port, url, headers)` | 换一个新设备发一次空请求，返回状态码。 | ← [`spam`](#u-21a50d277e) [`test('默认只信 nginx 一层：换着伪造头照样按真实来源拦，别的玩家不受牵连')`](#u-a5867548b4) |
| <a id="u-21a50d277e"></a>L81–85 | 函数 | `async spam(port, url, peer, forge)` | 每次换一个伪造的头，连发到超过限流次数，返回被拦下几次。 | → [`post`](#u-fdb6f470b1)<br>← [`test('默认只信 nginx 一层：换着伪造头照样按真实来源拦，别的玩家不受牵连')`](#u-a5867548b4) [`test('两层代理：填 2 按 CDN 报来的玩家地址分开算，再往左伪造的不算')`](#u-cc07ee1bfc) [`test('不信代理时完全不看请求头')`](#u-d43781ae3c) |
| <a id="u-0cfdebf504"></a>L86–90 | const | `FORGED` | 三种伪造方法：只写一个假地址、写一串假地址、改用 `X-Real-IP` 和 `Forwarded`。 |  |
| <a id="u-df6d73e21f"></a>L87 | 回调 | ↳ `(anonymous fn)(i)` | （内联小回调） |  |
| <a id="u-f6cf0ceef4"></a>L88 | 回调 | ↳ `(anonymous fn)(i)` | （内联小回调） |  |
| <a id="u-569fa2ed66"></a>L89 | 回调 | ↳ `(anonymous fn)(i)` | （内联小回调） |  |
| <a id="u-a5867548b4"></a>L92–100 | 语句 | `test('默认只信 nginx 一层：换着伪造头照样按真实来源拦，别的玩家不受牵连')` | 默认设置下，登录和游客两个接口换着三种伪造头连发，都按真实来源拦下，另一个来源不受影响。 | → [`startProxy`](#u-98e6f59fbb) [`startServer`](#u-07e7e7a902) [`spam`](#u-21a50d277e) [`post`](#u-fdb6f470b1) |
| <a id="u-028839aa76"></a>L92–100 | 回调 | ↳ `async test('默认只信 nginx 一层：换着伪造头照样按真实来源拦，别的玩家不受牵连') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cc07ee1bfc"></a>L102–108 | 语句 | `test('两层代理：填 2 按 CDN 报来的玩家地址分开算，再往左伪造的不算')` | 设为 2 层时，按 CDN 报来的玩家地址分开限流，玩家自己再往前加的假地址不算。 | → [`startProxy`](#u-98e6f59fbb) [`startServer`](#u-07e7e7a902) [`spam`](#u-21a50d277e) [`viaCdn`](#u-586c73abaa) |
| <a id="u-b1c854b973"></a>L102–108 | 回调 | ↳ `async test('两层代理：填 2 按 CDN 报来的玩家地址分开算，再往左伪造的不算') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-586c73abaa"></a>L104 | 函数 | 　↳ `viaCdn(player, forge = '')` | 拼出经过 CDN 的请求头，玩家地址前面可以再加伪造的内容。 | ← [`test('两层代理：填 2 按 CDN 报来的玩家地址分开算，再往左伪造的不算')`](#u-cc07ee1bfc) |
| <a id="u-3efd0bab50"></a>L106 | 回调 | 　↳ `spam(nginx) callback(i)` | （内联小回调） |  |
| <a id="u-8fd98360db"></a>L107 | 回调 | 　↳ `spam(nginx) callback(i)` | （内联小回调） |  |
| <a id="u-d43781ae3c"></a>L110–113 | 语句 | `test('不信代理时完全不看请求头')` | 设为 `false` 时直接连服务端，伪造头完全不起作用。 | → [`startServer`](#u-07e7e7a902) [`spam`](#u-21a50d277e) |
| <a id="u-b276d6511f"></a>L110–113 | 回调 | ↳ `async test('不信代理时完全不看请求头') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ef76697aa9"></a>L115–119 | 语句 | `test('ARK_TRUST_PROXY 的写法：层数、true、false，其他写法直接报错')` | 核对 `proxyHops` 认得的写法和会报错的写法，并防止 `trustProxy` 又被写成数字。 | → [`proxyHops`](02-backend.md#u-7c07976af6) |
| <a id="u-fa1f78a269"></a>L115–119 | 回调 | ↳ `test('ARK_TRUST_PROXY 的写法：层数、true、false，其他写法直接报错') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1f89c593b8"></a>L116 | 回调 | 　↳ `[undefined, '', 'true', ' 1 ', '2', 'false', 'FALSE', '0'].…(value)` | （内联小回调） |  |
| <a id="u-d96521b71f"></a>L117 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-52bba1f4db"></a>L121–124 | 语句 | `test('只有一处认玩家地址：别的代码不自己读代理头')` | 扫一遍 `app/`，除本地预览外不许别的代码自己读代理头或连接地址。 |  |
| <a id="u-c1c81911dd"></a>L121–124 | 回调 | ↳ `test('只有一处认玩家地址：别的代码不自己读代理头') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c31aabad3b"></a>L122 | 回调 | 　↳ `fs.readdirSync('app', { recursive: true }).filter(fn) callb…(name)` | （内联小回调） |  |

### `test/recycle.test.mjs` <a id="f-b949e3efa4"></a>

> 仓库测试：筛选、归组、哪些重复卡能回收，以及回收接口记账；`npm test` 运行。

- 类型 js · 95 行 · 5,809 字节 · blob `53cb028b5f` · 解析：acorn (module) · 索引单元 40
- 引用：[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/recycle.js`](02-backend.md#f-1979374fe1)、[`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5fbd3a3584"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-76dcb09711"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-7311ec1fe2"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-1555f81e2d"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-d64a073549"></a>L8 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-56882d460f"></a>L10 | const | `dir` | 测试用的临时目录，放数据库。 |  |
| <a id="u-01fd1df9a5"></a>L11 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-72fcffc506"></a>L12 | 语句 | `process.env.ARK_FX_ENABLED =` | 测试时关闭汇率请求，不访问外网。 |  |
| <a id="u-cb96c49cb5"></a>L14 | const | `{ createGuest, requestDeviceHash }` | 被测的服务端函数：建游客、算设备指纹。 |  |
| <a id="u-10d9ef6ba4"></a>L15 | const | `{ getCard, getCatalogPayload }` | 取卡牌资料。 |  |
| <a id="u-d40cec2116"></a>L16 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-9fda488d7f"></a>L17 | const | `{ recycle }` | 被测的回收接口。 |  |
| <a id="u-c91eada0f6"></a>L18–20 | const | `{ DEFAULTS, countGroups, filterShelf, priceOf, readShelf, sortStacks, spareOf, …` | 被测的前端纯计算函数，直接从 `warehouse-list.js` 导入。 |  |
| <a id="u-ae2e724f05"></a>L22–25 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-981d863a00"></a>L22–25 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e4e7706708"></a>L27 | const | `KEYS` 键：`plain` `top` `red` | 测试用的三张卡：低星、6 星精二和红色大隐藏。 |  |
| <a id="u-e2f293f49f"></a>L28 | let | `last` | 实例号计数。 |  |
| <a id="u-fba6529138"></a>L29–32 | 函数 | `pass(key, wear, more = {})` | 造一张持有的卡，磨损可指定，其他字段可用 `more` 覆盖。 | ← [`test('分类：按官方星级数张数，大隐藏单独一类，阶段和款式也能筛')`](#u-b16bf83e60) [`test('归组：同款叠成一摞，磨损最低的在最前；大隐藏排在 6 星前面')`](#u-88481610c2) [`test('整理重复：留磨损最低的，特殊款式默认不动，展示中和锁定的都留着')`](#u-9fa99f78f0) [`test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得')`](#u-d07ea9903d) |
| <a id="u-f9e520bc08"></a>L33 | const | `cardMap` | 图鉴里的全部卡牌，按 key 查。 |  |
| <a id="u-2fe7e57027"></a>L33 | 回调 | ↳ `getCatalogPayload().cards.map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-464d340983"></a>L34 | 函数 | `shelfOf(items)` | 把造的卡配上图鉴资料。 | ← [`test('分类：按官方星级数张数，大隐藏单独一类，阶段和款式也能筛')`](#u-b16bf83e60) [`test('归组：同款叠成一摞，磨损最低的在最前；大隐藏排在 6 星前面')`](#u-88481610c2) [`test('整理重复：留磨损最低的，特殊款式默认不动，展示中和锁定的都留着')`](#u-9fa99f78f0) |
| <a id="u-f6bade6414"></a>L34 | 回调 | ↳ `readShelf(items) callback(card, item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f061e66bd4"></a>L35 | 函数 | `idsOf(entries)` | 取出一组卡的实例号并排序，方便比较。 | ← [`test('整理重复：留磨损最低的，特殊款式默认不动，展示中和锁定的都留着')`](#u-9fa99f78f0) |
| <a id="u-5c5b28e9e0"></a>L35 | 回调 | ↳ `entries.map(fn) callback({ item })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-62889c19e4"></a>L35 | 回调 | ↳ `entries.map(({ item }) => item.instance_id).sort(fn) callba…(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b16bf83e60"></a>L37–46 | 语句 | `test('分类：按官方星级数张数，大隐藏单独一类，阶段和款式也能筛')` | 核对每类星级的张数、大隐藏单独一类，以及阶段和款式筛选。 | → [`shelfOf`](#u-464d340983) [`pass`](#u-fba6529138) |
| <a id="u-241cbcc86d"></a>L37–46 | 回调 | ↳ `test('分类：按官方星级数张数，大隐藏单独一类，阶段和款式也能筛') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-88481610c2"></a>L48–55 | 语句 | `test('归组：同款叠成一摞，磨损最低的在最前；大隐藏排在 6 星前面')` | 核对同款归成一摞、磨损最低的在前、大隐藏排在最前，关掉叠放时每张单独一摞。 | → [`pass`](#u-fba6529138) [`shelfOf`](#u-464d340983) |
| <a id="u-18e54fbb41"></a>L48–55 | 回调 | ↳ `test('归组：同款叠成一摞，磨损最低的在最前；大隐藏排在 6 星前面') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ab04f37b53"></a>L51 | 回调 | 　↳ `stacks.map(fn) callback(stack)` | （内联小回调） |  |
| <a id="u-b96997397f"></a>L52 | 回调 | 　↳ `stacks.find(fn) callback(stack)` | （内联小回调） |  |
| <a id="u-60795b4c8c"></a>L53 | 回调 | 　↳ `pair.map(fn) callback({ item })` | （内联小回调） |  |
| <a id="u-9fa99f78f0"></a>L57–66 | 语句 | `test('整理重复：留磨损最低的，特殊款式默认不动，展示中和锁定的都留着')` | 核对可回收的卡：默认不动特殊款式，锁定和展示中的留着，勾选后才算上特殊款式，以及总价。 | → [`pass`](#u-fba6529138) [`shelfOf`](#u-464d340983) [`idsOf`](#u-f061e66bd4) |
| <a id="u-149e6043ee"></a>L57–66 | 回调 | ↳ `test('整理重复：留磨损最低的，特殊款式默认不动，展示中和锁定的都留着') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d07ea9903d"></a>L68–95 | 语句 | `test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得')` | 用临时数据库核对回收接口：参数错误、不存在、展示中、锁定、会让一款一张不剩的都拒绝；成功后余额、持有、计数正确，点亮记录不变，重发同一编号结果一样。 | → [`pass`](#u-fba6529138) [`send`](#u-c7c2e5e65e) [`ids`](#u-dddede8651) |
| <a id="u-4790b3d333"></a>L68–95 | 回调 | ↳ `async test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dddede8651"></a>L77 | 函数 | 　↳ `ids(...picked)` | 按序号取测试卡的实例号。 | ← [`test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得')`](#u-d07ea9903d) |
| <a id="u-5c630648a3"></a>L77 | 回调 | 　　↳ `picked.map(fn) callback(index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c7c2e5e65e"></a>L78 | 函数 | 　↳ `` send(instance_ids, request_id = `r${Math.random()}`) `` | 调用一次回收接口。 | ← [`test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得')`](#u-d07ea9903d) |
| <a id="u-a9490dc87b"></a>L90 | 回调 | 　↳ `first.state.instances.map(fn) callback(item)` | （内联小回调） |  |

### `test/release.test.mjs` <a id="f-bf40e70210"></a>

> `app/release.js` 的测试：未发布、缺文件、正常发布、下载、越界路径和损坏的发布信息。

- 类型 js · 59 行 · 2,389 字节 · blob `c61db00052` · 解析：acorn (module) · 索引单元 30
- 引用：[`app/release.js`](02-backend.md#f-39429b437c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7378c00ba7"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-ab3e1ebc3f"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-491a1a3dfb"></a>L6 | `node:os` | `os` | 外部模块 |
| <a id="u-9d96dcfb8a"></a>L7 | `node:path` | `path` | 外部模块 |
| <a id="u-41b591b923"></a>L8 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d31a326822"></a>L10 | const | `root` | 测试用的临时目录。 |  |
| <a id="u-4978f1523f"></a>L11 | const | `dir` | 临时目录里的发布目录。 |  |
| <a id="u-7841015923"></a>L12 | 语句 | `fs.mkdirSync(dir)` | 建好发布目录。 |  |
| <a id="u-a4dec1c2e1"></a>L13 | 语句 | `process.env.ARK_RELEASE_DIR =` | 导入模块之前指定发布目录，避免读到真实数据。 |  |
| <a id="u-f10593bb74"></a>L15 | const | `{ currentRelease, releaseInfo, sendApk }` | 被测的三个函数，在设好环境变量后导入。 |  |
| <a id="u-2db5c6863f"></a>L17 | 语句 | `after(fn)` | 测试结束后删除临时目录。 |  |
| <a id="u-3585283c65"></a>L17 | 回调 | ↳ `after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-67fab9e49f"></a>L19 | 函数 | `publish(info)` | 写入一份发布信息。 | ← [`test('只有发布信息、没有安装包时按未发布处理')`](#u-b996adef65) [`test('发布信息不能指向目录以外的文件')`](#u-2ec6873427) |
| <a id="u-550f953a7d"></a>L20 | const | `info` 键：`version_code` `version_name` `file` `notes` | 测试用的发布信息。 |  |
| <a id="u-d262d501ae"></a>L22–25 | 语句 | `test('没有发布时返回空，下载报 404')` | 验证没发布时版本信息为空、下载报 404。 |  |
| <a id="u-e2426b6dfb"></a>L22–25 | 回调 | ↳ `async test('没有发布时返回空，下载报 404') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-190522e718"></a>L24 | 回调 | 　↳ `assert.rejects(sendApk({})) callback(error)` | （内联小回调） |  |
| <a id="u-b996adef65"></a>L27–30 | 语句 | `test('只有发布信息、没有安装包时按未发布处理')` | 验证安装包文件缺失时按未发布处理。 | → [`publish`](#u-67fab9e49f) |
| <a id="u-31586d8bb3"></a>L27–30 | 回调 | ↳ `async test('只有发布信息、没有安装包时按未发布处理') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-245e7e9162"></a>L32–35 | 语句 | `test('发布后返回版本信息，大小取自文件，不带服务器路径')` | 验证返回的版本信息正确，大小取自实际文件，且不含服务器路径。 |  |
| <a id="u-a4c329771e"></a>L32–35 | 回调 | ↳ `async test('发布后返回版本信息，大小取自文件，不带服务器路径') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b3e71a63bb"></a>L37–48 | 语句 | `test('下载返回安装包内容和文件名')` | 用假的响应对象验证下载的类型、文件名和内容。 |  |
| <a id="u-00fd85ec40"></a>L37–48 | 回调 | ↳ `async test('下载返回安装包内容和文件名') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a9e626e007"></a>L40 | 函数 | 　↳ `reply.type(value)` | 假响应：记录内容类型。 |  |
| <a id="u-532b01a99b"></a>L41 | 函数 | 　↳ `reply.header(name, value)` | 假响应：记录响应头。 |  |
| <a id="u-ac14997fb8"></a>L42 | 函数 | 　↳ `reply.send(body)` | 假响应：记录响应内容。 |  |
| <a id="u-2ec6873427"></a>L50–54 | 语句 | `test('发布信息不能指向目录以外的文件')` | 验证文件名里带 `../` 也读不到发布目录以外的文件。 | → [`publish`](#u-67fab9e49f) |
| <a id="u-a22315bac0"></a>L50–54 | 回调 | ↳ `async test('发布信息不能指向目录以外的文件') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-772aae1f88"></a>L56–59 | 语句 | `test('发布信息损坏时报错，不当成未发布')` | 验证 `release.json` 损坏时抛错，而不是当成没发布。 |  |
| <a id="u-e6d3d900e3"></a>L56–59 | 回调 | ↳ `async test('发布信息损坏时报错，不当成未发布') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/seeded.mjs` <a id="f-c3eaed9d23"></a>

> 测试共用的可复现随机源，不用于线上行情。

- 类型 js · 10 行 · 305 字节 · blob `ed9e33bf8d` · 解析：acorn (module) · 索引单元 2
- 被引用：[`test/account.test.mjs`](#f-1c8d3be68c)、[`test/duel-ui.test.mjs`](#f-38cb8475f2)、[`test/expedition-engine.test.mjs`](#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)、[`test/farm.test.mjs`](#f-2992658507)、[`test/market-engine.test.mjs`](#f-ee7c61ab26)、[`test/market.test.mjs`](#f-0e40c5d9ad)、[`tools/code-style-baseline.json`](#f-e52031e5cc)

**导出**：[`seeded`](#u-b145cf7dfa)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b145cf7dfa"></a>L2–10 | 函数 | `seeded(seed)` | 按整数种子创建 mulberry32 伪随机数函数，结果可复现。 | ← [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](#u-d1db0c62cb) [`test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')`](#u-6309b80eb8) [`play`](#u-9da5334090) [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-56c49610c9) [`test('意图：预演不改动局面，也不受随机种子影响')`](#u-b170bf37bc) [`test('单跳不超过上限，加最高手续费仍小于维持保证金率')`](#u-0612311aff) …+4 |
| <a id="u-b125b4b76e"></a>L4–9 | 回调 | ↳ `(returned fn)()` | 推进内部状态并返回下一个 [0, 1) 伪随机数。 |  |

### `test/upgrade.test.mjs` <a id="f-6c48c7e7e7"></a>

> 旧数据库升级、定时清理和停服的测试，用临时数据库和真正的服务端进程。`npm test` 运行。

- 类型 js · 84 行 · 4,864 字节 · blob `04987a5d96` · 解析：acorn (module) · 索引单元 33
- 被引用：[`tools/code-style-baseline.json`](#f-e52031e5cc)
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2)、[`app/server.js`](02-backend.md#f-75230ab44c)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-052a4a1613"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-913b3ef452"></a>L5 | `node:child_process` | `spawn` | 外部模块 |
| <a id="u-373377c187"></a>L6 | `node:events` | `once` | 外部模块 |
| <a id="u-2f4d68bed3"></a>L7 | `node:fs` | `fs` | 外部模块 |
| <a id="u-4eb97f934d"></a>L8 | `node:os` | `os` | 外部模块 |
| <a id="u-42f3e9e303"></a>L9 | `node:path` | `path` | 外部模块 |
| <a id="u-d2bfb820a4"></a>L10 | `node:test` | `after, test` | 外部模块 |
| <a id="u-9a8d226224"></a>L11 | `better-sqlite3` | `Database` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7feff59165"></a>L13 | const | `dir` | 本次测试的临时目录。 |  |
| <a id="u-7984aa7892"></a>L14 | const | `file` | 临时数据库文件。 |  |
| <a id="u-f4cd99b962"></a>L15 | 语句 | `process.env.ARK_DB_PATH =` | 在导入后端模块前把数据库指向临时文件，避免碰到真实存档。 |  |
| <a id="u-7482444a90"></a>L16 | const | `schema` | 建表脚本的内容。 |  |
| <a id="u-89d85aa153"></a>L19 | const | `old` | 直接打开的临时数据库，用来造一份升级前的数据。 |  |
| <a id="u-09157392b5"></a>L20 | 语句 | `old.exec(schema)` | 先按现在的脚本建表。 |  |
| <a id="u-2f8b4d61c7"></a>L21 | 语句 | `old.exec('DROP TABLE friends; DROP TABLE friend_requests; DELETE FROM schema_mi…` | 删掉好友表和迁移记录，回到升级前的样子。 |  |
| <a id="u-6871493dba"></a>L22 | 语句 | `for (… of ['RI-A', 'RI-B', 'RI-C', 'RI-D'])` | 插入四个玩家。 |  |
| <a id="u-626882aaf5"></a>L23 | 语句 | `for (… of [['RI-B', 'RI-A'], ['RI-A', 'RI-B'], ['…)` | 插入一对互相关注和两条单向关注。 |  |
| <a id="u-490042f28b"></a>L24 | 语句 | `old.close()` | 关掉造数据用的连接，之后由 `app/db.js` 打开并升级。 |  |
| <a id="u-0921f71ce7"></a>L26 | const | `{ closeDb, query }` | 导入数据库模块，导入时就会执行升级。 |  |
| <a id="u-2481d9776a"></a>L27 | const | `{ runMaintenance }` | 导入清理函数。 |  |
| <a id="u-e5884989f6"></a>L29–32 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-3122bf69d2"></a>L29–32 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2169e7076a"></a>L34–46 | 语句 | `test('互相关注变成好友，单向关注变成待处理的申请，只搬一次')` | 互相关注变成好友、单向关注变成待处理申请；删掉后再执行一次建表脚本，不会重新出现。 |  |
| <a id="u-c949108ba6"></a>L34–46 | 回调 | ↳ `async test('互相关注变成好友，单向关注变成待处理的申请，只搬一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b0255d0fbe"></a>L48–64 | 语句 | `test('定时清理只清过期的登录、找回码和去重记录，不碰玩家')` | 只删过期会话、用过或过期的找回码和七天前的去重记录；没有任何账号时游客也都还在。 |  |
| <a id="u-42893fd5b0"></a>L48–64 | 回调 | ↳ `async test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-54aa619def"></a>L56 | 回调 | 　↳ `(await query('SELECT token_hash FROM sessions')).map(fn) ca…(row)` | （内联小回调） |  |
| <a id="u-18587c7d3f"></a>L57 | 回调 | 　↳ `(await query('SELECT request_id FROM idempotency ORDER BY r…(row)` | （内联小回调） |  |
| <a id="u-d499554a41"></a>L62 | 回调 | 　↳ `(await query('SELECT code_hash FROM recovery_codes')).map(f…(row)` | （内联小回调） |  |
| <a id="u-e63cc96d90"></a>L67–84 | 语句 | `test('停服时关接口、停行情、关数据库，然后正常退出')` | 真正启动一次服务端并触发 `SIGTERM`：以 0 退出、没有报错，数据库的 WAL 文件已合并。 |  |
| <a id="u-84369f5863"></a>L67–84 | 回调 | ↳ `async test('停服时关接口、停行情、关数据库，然后正常退出') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-998d70e31b"></a>L76 | 回调 | 　↳ `child.stdout.on('data') callback(text)` | （内联小回调） |  |
| <a id="u-febf2f5129"></a>L77 | 回调 | 　↳ `child.stderr.on('data') callback(text)` | （内联小回调） |  |

### `tools/browser.mjs` <a id="f-82ba74ceb9"></a>

> 开发工具共用：无头启动本机的 Edge 或 Chrome 打开网页并在里面执行脚本。导出 `TYPES`、`openPage`、`untilReady`，由 `shader-bench.mjs`、`make-thumbs.mjs` 和 `design/icon/make-icon.mjs` 使用；需要 Node 22 以上。

- 类型 js · 79 行 · 3,387 字节 · blob `a2a387fa03` · 解析：acorn (module) · 索引单元 19
- 被引用：[`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3)、[`tools/make-thumbs.mjs`](#f-b48060cc43)、[`tools/shader-bench.mjs`](#f-98f9a24828)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8786a45fd3"></a>L2 | `node:child_process` | `spawn` | 外部模块 |
| <a id="u-1d267cd2a0"></a>L3 | `node:fs` | `fs` | 外部模块 |

**导出**：[`TYPES`](#u-4bad449e00)、[`openPage`](#u-8c343bad1b)、[`untilReady`](#u-539e49fbf8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4bad449e00"></a>L6 | const | `TYPES` 键：`.js` `.html` `.css` `.webp` `.jpg` `.woff2` | 开发脚本的本机静态服务用的文件类型表：脚本、样式、网页、WebP、JPEG 和字体。 |  |
| <a id="u-07328fa082"></a>L9–21 | 函数 | `browserPath()` | 找到本机的 Edge 或 Chrome，`ARK_BROWSER` 优先；找不到就抛错。 | ← [`openPage`](#u-8c343bad1b) |
| <a id="u-cf1c16f975"></a>L18 | 回调 | ↳ `spots.find(fn) callback(spot)` | （内联小回调） |  |
| <a id="u-8c343bad1b"></a>L24–71 | 函数 | `async openPage(url, profile)` | 无头启动浏览器打开网址，通过调试协议连上页面，返回 `evaluate` 和 `close`。 | → [`browserPath`](#u-07328fa082)<br>← [`page`](06-design-code.md#u-b81e10aa73) [`work`](#u-279f381294) [`page`](#u-75f2a340a3) |
| <a id="u-ae73a6363c"></a>L29–37 | 回调 | ↳ `Promise(fn) callback(resolve, reject)` | 等浏览器在错误输出里报出调试端口；提前退出就报错。 |  |
| <a id="u-11e99ea3d4"></a>L31–35 | 回调 | 　↳ `child.stderr.on('data') callback(chunk)` | 攒错误输出，从中找调试端口。 |  |
| <a id="u-473857a11f"></a>L36 | 回调 | 　↳ `child.on('exit') callback()` | （内联小回调） |  |
| <a id="u-bb02627a2c"></a>L41 | 回调 | ↳ `pages.find(fn) callback(page)` | （内联小回调） |  |
| <a id="u-4ee7a846d3"></a>L42 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-e499481f50"></a>L46–49 | 回调 | ↳ `Promise(fn) callback(resolve, reject)` | 等调试连接打开。 |  |
| <a id="u-79dfc8f8a5"></a>L52–56 | 函数 | ↳ `socket.onmessage({ data })` | 按编号把调试协议的回复交给等待的调用。 |  |
| <a id="u-aa947feae0"></a>L58–66 | 函数 | ↳ `async evaluate(expression)` | 在页面里执行表达式并等它完成，返回结果；页面里出错就抛出。 |  |
| <a id="u-10e732b683"></a>L61 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-ec5198f066"></a>L67–70 | 函数 | ↳ `close()` | 关掉浏览器并等它退出。 |  |
| <a id="u-ad7cebef3d"></a>L67–70 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-539e49fbf8"></a>L74–79 | 函数 | `async untilReady(page)` | 等网页把标题换成 `ready`，每 0.1 秒看一次，约 10 秒还没好就抛错。 | ← [`work`](#u-279f381294) [`try`](#u-3f90b7aec4) |
| <a id="u-bc3b4a550d"></a>L77 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |

### `tools/code-style-baseline.json` <a id="f-e52031e5cc"></a>

> 代码行数规范建立之前就超标的文件记录，每个文件只许变好、不许变差；由 `tools/code-style.mjs --tighten` 收紧。

- 类型 json · 80 行 · 4,743 字节 · blob `cad5de6168` · 解析：JSON.parse + 结构推断 · 索引单元 7
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`tools/code-style.mjs`](#f-3cfa920ff2)
- 引用：[`android/assets/offline.html`](#f-80750b0a06)、[`android/build.mjs`](#f-d790f97635)、[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/errors.js`](02-backend.md#f-e9332ddcda)、[`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b)、[`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415)、[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`app/market.js`](02-backend.md#f-e2b32bc91f)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84)、[`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62)、[`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2)、[`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639)、[`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357)、[`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653)、[`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca)、[`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f)、[`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54)、[`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6)、[`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d)、[`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a)、[`design/card3d/index.html`](06-design-code.md#f-2820f42f84)、[`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd)、[`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4)、[`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e)、[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd)、[`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90)、[`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f)、[`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14)、[`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172)、[`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316)、[`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe)、[`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103)、[`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d)、[`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8)、[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d)、[`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1)、[`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d)、[`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)、[`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a)、[`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84)、[`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)、[`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd)、[`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)、[`test/account.test.mjs`](#f-1c8d3be68c)、[`test/dev.test.mjs`](#f-74e3acff70)、[`test/farm-engine.test.mjs`](#f-03ffc72a11)、[`test/farm.test.mjs`](#f-2992658507)、[`test/market.test.mjs`](#f-0e40c5d9ad)、[`test/seeded.mjs`](#f-c3eaed9d23)、[`test/upgrade.test.mjs`](#f-6c48c7e7e7)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-97ef7a2ab3"></a>L1–80 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-89838fb93d"></a>`$` | object | 1 | 映射表，键例：`android/assets/offline.html` `android/build.mjs` `app/admin.js` | 旧文件的超标记录：键是仓库相对路径，值是该文件允许保留的超标量。由 `tools/code-style.mjs --tighten` 写出，`report` 读取。 |
| <a id="u-b632148e03"></a>`$.*` | object | 78 | 1–4 个键 | 一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-7a67728d59"></a>`$.*.long` | number | 66 | 例：`2` `3` `1`（不同值 17）；范围 1–58 | 允许保留的超过 160 字符的行数。 |
| <a id="u-e53d7da67b"></a>`$.*.lines` | number | 21 | 例：`414` `818` `524`（不同值 20）；范围 403–2114 | 总行数上限，只有超过 400 行的旧文件才有。 |
| <a id="u-3cd791251e"></a>`$.*.blankPct` | number | 19 | `0`×13 `3.7`×1 `2.7`×2 `1.1`×2 `1.4`×1 | 空行占比（%）的下限，只有低于常规下限的旧文件才有。 |
| <a id="u-86614764cd"></a>`$.*.crowded` | number | 27 | 例：`3` `12` `1`（不同值 17）；范围 1–71 | 允许保留的一行挤了多条语句的行数。 |

### `tools/code-style.mjs` <a id="f-3cfa920ff2"></a>

> 代码行数规范的检查器：单文件不超过 400 行，并拦截靠删空行、并行、超长行凑行数的做法；旧文件按 `tools/code-style-baseline.json` 只减不增。由 `test/code-style.test.mjs` 调用，也可直接运行。

- 类型 js · 225 行 · 10,161 字节 · blob `700d4f7b08` · 解析：acorn (module) · 索引单元 46
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`test/code-style.test.mjs`](#f-3020246dc4)
- 引用：[`test/code-style.test.mjs`](#f-3020246dc4)、[`tools/code-style-baseline.json`](#f-e52031e5cc)、[`tools/sync-farm.mjs`](#f-d3c24d9802)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-845af1c35a"></a>L9 | `node:child_process` | `execFileSync` | 外部模块 |
| <a id="u-8b165253a5"></a>L10 | `node:fs` | `fs` | 外部模块 |
| <a id="u-d879a7c6ae"></a>L11 | `node:path` | `path` | 外部模块 |
| <a id="u-5e3a6f8115"></a>L12 | `node:url` | `fileURLToPath` | 外部模块 |

**导出**：[`MAX_LINES`](#u-4136668ae2)、[`measure`](#u-d3b2fe8951)、[`checkFile`](#u-4235bcbb8f)、[`loosened`](#u-fc99936927)、[`scan`](#u-628ae878ec)、[`report`](#u-600ed1df63)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4136668ae2"></a>L14 | const | `MAX_LINES` | 单文件总行数上限，400，空行也算。 |  |
| <a id="u-623f7f7877"></a>L15 | const | `MAX_WIDTH` | 单行字符数上限，160。 |  |
| <a id="u-65cf7d7653"></a>L17 | const | `LAYOUT_FROM` | 现在或上次提交时超过 300 行的文件才查排版（行宽、并行、空行）。 |  |
| <a id="u-c29a242206"></a>L19 | const | `NEAR_LIMIT` | 现在或上次提交时超过 360 行的文件，与上次提交比较空行数。 |  |
| <a id="u-ee804247d4"></a>L21 | const | `MIN_BLANK_PCT` 键：`css` `other` | 空行占比下限：CSS 为 2%，其他代码为 4%；HTML 不查。 |  |
| <a id="u-ab9eab0039"></a>L23 | const | `BASELINE` | 旧文件超标记录的仓库相对路径。 |  |
| <a id="u-f1507fd7d0"></a>L24 | const | `CODE` | 要检查的代码文件后缀：js、mjs、cjs、css、html、py、java、sh。 |  |
| <a id="u-c53d8aec44"></a>L26 | const | `GENERATED` | 跳过由 `tools/sync-farm.mjs` 生成的农庄网页端文件：引擎副本和 `data.js`。 |  |
| <a id="u-b442d27de1"></a>L28 | 函数 | `splitLines(text)` | 去掉末尾一个换行后按行切开，兼容 CRLF。 | ← [`measure`](#u-d3b2fe8951) |
| <a id="u-ac7484795f"></a>L29 | 函数 | `blankPct(m)` | 度量结果的空行占比（%），向下取到一位小数。 | ← [`checkFile`](#u-4235bcbb8f) [`debtOf`](#u-a7e2b6e44e) |
| <a id="u-65cd2f8200"></a>L32–35 | 函数 | `stripLine(line)` | 去掉一行里的字符串和注释，避免把其中的分号算成语句。 | ← [`isCrowded`](#u-c6f933be03) |
| <a id="u-c6f933be03"></a>L38–55 | 函数 | `isCrowded(line, ext)` | 判断一行是否挤了多条语句：不计圆括号、方括号里的分号，花括号外有 2 个以上，或总共有 4 个以上。只查 js、mjs、cjs、css、java。 | → [`stripLine`](#u-65cd2f8200)<br>← [`measure`](#u-d3b2fe8951) |
| <a id="u-d3b2fe8951"></a>L57–69 | 函数 | `measure(file, text)` | 度量一个文件：后缀、各行内容、总行数、空行数，以及超长行和多语句行的行号。 | → [`splitLines`](#u-b442d27de1) [`pick`](#u-35e8a367e1) [`isCrowded`](#u-c6f933be03)<br>← [`js`](#u-5d999d4cd3) [`scan`](#u-628ae878ec) |
| <a id="u-35e8a367e1"></a>L60 | 函数 | ↳ `pick(test)` | 返回满足条件的行的行号（从 1 起）。 | ← [`measure`](#u-d3b2fe8951) |
| <a id="u-753de0fd46"></a>L60 | 回调 | 　↳ `lines.flatMap(fn) callback(line, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-271f47617a"></a>L65 | 回调 | ↳ `pick(fn) callback(line)` | （内联小回调） |  |
| <a id="u-535cc89410"></a>L66 | 回调 | ↳ `pick(fn) callback(line)` | （内联小回调） |  |
| <a id="u-a9c02da626"></a>L67 | 回调 | ↳ `pick(fn) callback(line)` | （内联小回调） |  |
| <a id="u-10f31af8e9"></a>L71 | 函数 | `at(numbers)` | 把行号列表写成「第 … 行」，最多列 8 个。 | ← [`where`](#u-9c372ff402) |
| <a id="u-4235bcbb8f"></a>L74–111 | 函数 | `checkFile(now, allowed = {}, before = null)` | 检查一个文件并返回问题说明数组：总行数、超长行、多语句行、空行占比，以及与上次提交相比是否净删空行。`allowed` 是旧账，`before` 是上次提交时的度量结果，也用来在旧文件里只指出新增的违规行；净删代码时，允许少掉的空行为所减代码行数的一半。 | → [`count`](#u-d57c489b10) [`where`](#u-9c372ff402) [`blankPct`](#u-ac7484795f)<br>← [`test('检查器：400 行通过，401 行不通过')`](#u-10e5180adb) [`test('检查器：旧文件只许减、不许增')`](#u-138e6cece2) [`test('检查器：拦住删空行')`](#u-4b20cf55a0) [`test('检查器：正常删代码时，跟着少的空行不算')`](#u-ec586e580d) [`test('检查器：拦住并行和超长行')`](#u-aae651d2f6) [`test('检查器：旧文件原有的违规行不报，只指出新增的')`](#u-0420d94966) …+1 |
| <a id="u-9c372ff402"></a>L85–88 | 函数 | ↳ `where(list)` | 写出违规行的位置：与上次提交对比后，优先只列内容不在上次提交里的行，否则列全部。 | → [`at`](#u-10f31af8e9)<br>← [`checkFile`](#u-4235bcbb8f) |
| <a id="u-6b902ace6a"></a>L86 | 回调 | 　↳ `list.filter(fn) callback(number)` | （内联小回调） |  |
| <a id="u-d57c489b10"></a>L89 | 函数 | ↳ `count(list, max)` | 写出违规行数，旧文件附上原有的行数。 | ← [`checkFile`](#u-4235bcbb8f) |
| <a id="u-fc99936927"></a>L114–121 | 函数 | `loosened(now, before)` | 比较现在和上次提交的旧账，返回被放宽或新增的条目说明；没有上次的记录时返回空数组。 | ← [`test('检查器：旧账只能收紧，不能放宽')`](#u-cfd6f9222a) [`report`](#u-600ed1df63) |
| <a id="u-52b926ca26"></a>L116–120 | 回调 | ↳ `Object.entries(now).flatMap(fn) callback([file, entry])` | 逐个文件、逐个项目比较：`blankPct` 变小、其他项目变大都算放宽。 |  |
| <a id="u-155c9eb211"></a>L116–120 | 回调 | 　↳ `Object.entries(entry).flatMap(fn) callback([key, value])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a7e2b6e44e"></a>L123–130 | 函数 | `debtOf(m)` | 从度量结果算出该文件的超标项目，没有超标就是空对象。 | → [`blankPct`](#u-ac7484795f)<br>← [`tighten`](#u-7dcc43b790) |
| <a id="u-c7b71b50be"></a>L132–140 | 函数 | `git(root, args, input)` | 在仓库根目录运行 git，返回输出的 Buffer；失败时返回 `null`。 | ← [`readHead`](#u-c2cb346391) [`scan`](#u-628ae878ec) |
| <a id="u-c2cb346391"></a>L143–157 | 函数 | `readHead(root, files)` | 用一次 `git cat-file --batch` 取回多个文件在 `HEAD` 里的内容，返回路径到文本的 Map，不存在的跳过。 | → [`git`](#u-c7b71b50be)<br>← [`scan`](#u-628ae878ec) |
| <a id="u-6c863e1dab"></a>L145 | 回调 | ↳ `files.map(fn) callback(file)` | （内联小回调） |  |
| <a id="u-628ae878ec"></a>L159–176 | 函数 | `scan(root)` | 列出仓库里已跟踪和未忽略的代码文件，返回度量结果、现在的旧账和 `HEAD` 里的旧账；有改动的文件附上次提交时的度量结果。不在 git 仓库里会抛错。 | → [`git`](#u-c7b71b50be) [`readHead`](#u-c2cb346391) [`measure`](#u-d3b2fe8951)<br>← [`report`](#u-600ed1df63) [`tighten`](#u-7dcc43b790) |
| <a id="u-7635aecbe9"></a>L163 | 回调 | ↳ `[...new Set(listed.toString('utf8').split('\0'))] .filter(f…(file)` | （内联小回调） |  |
| <a id="u-ae6e3fff47"></a>L165 | 回调 | ↳ `files.filter(fn) callback(file)` | （内联小回调） |  |
| <a id="u-651ebd27c2"></a>L170–174 | 回调 | ↳ `files.map(fn) callback(file)` | 为一个文件组出路径、现在的度量结果和上次提交时的度量结果（没改动或是新文件时为 `null`）。 |  |
| <a id="u-600ed1df63"></a>L179–195 | 函数 | `report(root)` | 检查整个仓库，返回按文件列出原因和改法的说明，没有问题时返回空字符串。旧文件降到 400 行以内时提示收紧记录，旧账被放宽也会报。 | → [`scan`](#u-628ae878ec) [`checkFile`](#u-4235bcbb8f) [`loosened`](#u-fc99936927)<br>← [`test('单文件不超过 400 行，没有压缩排版')`](#u-9e9aac4982) [`if (process.argv[1] && path.resolve(process.argv[1]) …)`](#u-7efea54d1a) |
| <a id="u-d6b1acaeaf"></a>L181–187 | 回调 | ↳ `files.flatMap(fn) callback({ file, now, before })` | 检查一个文件，把它的问题拼成一段说明；没有问题就不输出。 |  |
| <a id="u-9b625d2329"></a>L186 | 回调 | 　↳ `problems.map(fn) callback(text)` | （内联小回调） |  |
| <a id="u-7dcc43b790"></a>L198–214 | 函数 | `tighten(root)` | 重写旧账文件：首次建立时记下全部现状，之后只收紧已有条目，不新增也不放宽。 | → [`scan`](#u-628ae878ec) [`debtOf`](#u-a7e2b6e44e)<br>← [`if (process.argv[1] && path.resolve(process.argv[1]) …)`](#u-7efea54d1a) |
| <a id="u-a57482fbbf"></a>L205–208 | 回调 | ↳ `Object.entries(debt).filter(([key]) => first \|\| old?.[key] …([key, value])` | 算出一个项目的新记录值：首次取现状，之后 `blankPct` 取较大值、其他取较小值。 |  |
| <a id="u-d13fd1694f"></a>L205 | 回调 | ↳ `Object.entries(debt).filter(fn) callback([key])` | （内联小回调） |  |
| <a id="u-22211e2b46"></a>L211 | 回调 | ↳ `Object.keys(next).sort().map(fn) callback(file)` | （内联小回调） |  |
| <a id="u-7efea54d1a"></a>L216–225 | 语句 | `if (process.argv[1] && path.resolve(process.argv[1]) …)` | 直接运行时的入口：带 `--tighten` 就收紧旧账，否则打印检查结果，不通过时退出码为 1。 | → [`tighten`](#u-7dcc43b790) [`report`](#u-600ed1df63) |

### `tools/duel-sim.mjs` <a id="f-8daede52f2"></a>

> 九宫对弈的平衡模拟脚本：水平互打、先手胜率、费用分配、守擂人难度、今日对局和陪练各档的胜率，可按项并行跑。

- 类型 js · 136 行 · 6,832 字节 · blob `7ad19053b4` · 解析：acorn (module) · 索引单元 54
- 被引用：[`README.md`](#f-8ec9a00bfd)
- 引用：[`app/duel/ai.js`](02-backend.md#f-f4f068864b)、[`app/duel/builder.js`](02-backend.md#f-0b847ac357)、[`app/duel/keepers.js`](02-backend.md#f-76e8e363b9)、[`app/duel/points.js`](02-backend.md#f-5132f7d3b1)、[`app/duel/rules.js`](02-backend.md#f-85c4c7e626)、[`app/duel/seed.js`](02-backend.md#f-8755817912)、[`app/duel/values.js`](02-backend.md#f-04ba689abb)、[`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-fc14abb25d"></a>L6 | `../app/duel/ai.js` | `UNKNOWN, chooseMove` | [`app/duel/ai.js`](02-backend.md#f-f4f068864b) |
| <a id="u-20cdd419e8"></a>L7 | `../app/duel/builder.js` | `buildDeck` | [`app/duel/builder.js`](02-backend.md#f-0b847ac357) |
| <a id="u-46d4c9fb01"></a>L8 | `../app/duel/points.js` | `allDuelCards, costOf, duelCard` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| <a id="u-d72beaec65"></a>L9 | `../app/duel/rules.js` | `createTable, playCard, scoreOf, sideToMove, winnerOf` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| <a id="u-5a70c20608"></a>L10 | `../app/duel/seed.js` | `pick, seededRandom, shuffled` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| <a id="u-52d9dd6af6"></a>L11 | `../app/duel/values.js` | `BUDGET, LOAN_KEYS, SPARRING_TIERS, TODAY_TIERS` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| <a id="u-1bc56c9b44"></a>L12 | `../public/_v024/minigames/pass/duel/js/auto-deck.js` | `autoDeck` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a4638e218a"></a>L14 | const | `[what = 'levels', countText = '200', seed = 'sim']` | 命令行参数：跑哪一项、多少局、随机种子。 |  |
| <a id="u-c5b7f26415"></a>L15 | const | `count` | 每组跑多少局。 |  |
| <a id="u-2b7293a661"></a>L16 | const | `[onlyLevel, onlyRule]` | 只跑某个水平、守擂人或规约时的附加参数。 |  |
| <a id="u-477571fc58"></a>L17 | const | `onlyKeeper` | 只测第几位守擂人，不是 keepers 时为 false。 |  |
| <a id="u-76a61f2d83"></a>L18 | const | `rand` | 由种子得到的随机数函数，结果可复现（除去思考时间的影响）。 | → [`seededRandom`](02-backend.md#u-a207a44440) |
| <a id="u-b43ab181ae"></a>L19 | let | `slowest` | 目前为止电脑最慢的一步用了多少毫秒。 |  |
| <a id="u-ca0b60c9fd"></a>L20 | let | `ties` | 当前这组对局里有几局张数一样、靠最后翻子分胜负。 |  |
| <a id="u-8132168420"></a>L23–38 | 函数 | `duel(decks, levels, { first, rules = [], terrain = [] })` | 双方各按水平下完一局，0 方赢返回 1，输返回 0；暗手局里互相看不见盖着的牌。 | → [`createTable`](02-backend.md#u-c2cc4c3d91) [`shuffled`](02-backend.md#u-c3c94d6637) [`sideToMove`](02-backend.md#u-69fee9ca9a) [`chooseMove`](02-backend.md#u-5c10ba3a98) [`playCard`](02-backend.md#u-23c6a52e94) [`scoreOf`](02-backend.md#u-1c1e4f1053) …+1<br>← [`levels`](#u-1274e60e9d) [`first`](#u-e648143142) [`costs`](#u-34cc7d38ff) [`against`](#u-389dcffdc6) [`tiers`](#u-a754235c2a) |
| <a id="u-cbac20ce44"></a>L24 | 回调 | ↳ `decks.map(fn) callback(deck)` | （内联小回调） |  |
| <a id="u-fc505f0164"></a>L25 | 回调 | ↳ `decks.map(fn) callback()` | （内联小回调） |  |
| <a id="u-d4297d7214"></a>L28 | 回调 | ↳ `table.hands.map(fn) callback(hand)` | （内联小回调） |  |
| <a id="u-d9e92897f4"></a>L40–45 | 函数 | `rate(times, play)` | 重复下多局，返回胜率和靠最后翻子分胜负的比例。 | ← [`levels`](#u-1274e60e9d) [`first`](#u-e648143142) [`costs`](#u-34cc7d38ff) [`against`](#u-389dcffdc6) [`tiers`](#u-a754235c2a) |
| <a id="u-1274e60e9d"></a>L47–52 | 函数 | `levels()` | 各档水平互打，先后手轮换，打印高档的得分率。 | → [`rate`](#u-d9e92897f4) [`duel`](#u-8132168420) [`buildDeck`](02-backend.md#u-98bd2a17d4) |
| <a id="u-29fd0e1d44"></a>L49 | 回调 | ↳ `rate(count) callback(i)` | （内联小回调） |  |
| <a id="u-0f8e2e54c6"></a>L54 | const | `RULE_SETS` | 测先后手时依次跑的规约组合。 |  |
| <a id="u-e648143142"></a>L55–63 | 函数 | `first()` | 双方同水平、随机满费牌，按每种规约打印先手胜率。 | → [`rate`](#u-d9e92897f4) [`duel`](#u-8132168420) [`buildDeck`](02-backend.md#u-98bd2a17d4) |
| <a id="u-a8006044f2"></a>L59 | 回调 | ↳ `rate(count) callback()` | （内联小回调） |  |
| <a id="u-34cc7d38ff"></a>L66–84 | 函数 | `costs()` | 几种分配费用的办法互打，看有没有一家独大。 | → [`allDuelCards`](02-backend.md#u-56af3282e0) [`rate`](#u-d9e92897f4) [`pick`](02-backend.md#u-828034bebf) [`duel`](#u-8132168420) [`make`](#u-2f559978e6) |
| <a id="u-2f559978e6"></a>L70–75 | 函数 | ↳ `make(shape)` | 按费用分布随机凑一套干员不重复的牌。 | → [`pick`](02-backend.md#u-828034bebf)<br>← [`costs`](#u-34cc7d38ff) |
| <a id="u-46cb787065"></a>L72 | 回调 | 　↳ `shape.map(fn) callback(cost)` | （内联小回调） |  |
| <a id="u-c011b9b472"></a>L73 | 回调 | 　↳ `deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-01323c5695"></a>L73 | 回调 | 　↳ `deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-37be569130"></a>L78–81 | 回调 | ↳ `rate(count) callback(i)` | 随机挑另一种分配办法对打一局。 |  |
| <a id="u-8230df1922"></a>L79 | 回调 | 　↳ `names.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-81c2166426"></a>L87–96 | 函数 | `async keepers()` | 分别用借用牌和满费牌去打守擂人，打印得分率。 | → [`against`](#u-389dcffdc6) [`shuffled`](02-backend.md#u-c3c94d6637) [`buildDeck`](02-backend.md#u-98bd2a17d4) [`costOf`](02-backend.md#u-ac106d019d) |
| <a id="u-b41a862fbf"></a>L90 | 函数 | ↳ `setup(i)` | 第几局的先手、规约和地形。 | ← [`against`](#u-389dcffdc6) |
| <a id="u-389dcffdc6"></a>L91 | 函数 | ↳ `against(deck, level)` | 用给定牌组和水平去打当前守擂人的得分率。 | → [`rate`](#u-d9e92897f4) [`duel`](#u-8132168420) [`setup`](#u-b41a862fbf)<br>← [`keepers`](#u-81c2166426) |
| <a id="u-37261b55d6"></a>L91 | 回调 | 　↳ `rate(count) callback(i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-202547df0b"></a>L92 | 回调 | ↳ `against(fn) callback()` | （内联小回调） |  |
| <a id="u-c38fc7aa35"></a>L93 | 回调 | ↳ `against(fn) callback()` | （内联小回调） |  |
| <a id="u-635c8d829c"></a>L98 | const | `DAY` | 一天的毫秒数。 |  |
| <a id="u-1402e0a9eb"></a>L99 | const | `FIRST_MONDAY` | 模拟用的第一个周一。 |  |
| <a id="u-7ea755e271"></a>L100 | 函数 | `dateAfter(days)` | 从第一个周一起过几天的日期字符串。 | ← [`today`](#u-fb07d85543) [`sparring`](#u-d602994e6b) |
| <a id="u-a754235c2a"></a>L103–116 | 函数 | `async tiers(list, foeOn)` | 四种玩家牌组分别打每一档的对手，先后手各一次，打印胜率。 | → [`autoDeck`](03-frontend-js.md#u-f7f39e897c) [`allDuelCards`](02-backend.md#u-56af3282e0) [`rate`](#u-d9e92897f4) [`duel`](#u-8132168420)<br>← [`today`](#u-fb07d85543) [`sparring`](#u-d602994e6b) |
| <a id="u-31830487c0"></a>L107 | 函数 | ↳ `decks.借用牌随便选()` | 每局从借用牌里随机取五张。 | → [`shuffled`](02-backend.md#u-c3c94d6637) |
| <a id="u-b6376d3924"></a>L107 | 函数 | ↳ `decks.借用牌自动组()` | 新玩家默认的那套：借用牌自动组牌。 |  |
| <a id="u-2ffccba5a0"></a>L107 | 函数 | ↳ `decks.满费随机()` | 每局随机凑一套满费牌。 | → [`buildDeck`](02-backend.md#u-98bd2a17d4) |
| <a id="u-e3a9d0ed81"></a>L107 | 函数 | ↳ `decks.全图鉴自动组()` | 全部卡都有时自动组出的最强一套。 |  |
| <a id="u-c77cdec5a5"></a>L110–113 | 回调 | ↳ `Object.entries(decks).map(fn) callback([name, deck])` | 算一种玩家牌组在这一档的胜率。 |  |
| <a id="u-97df9d9711"></a>L110–113 | 回调 | 　↳ `rate(count) callback(i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fb07d85543"></a>L118–124 | 函数 | `async today()` | 量今日对局每一档的胜率，每两局换一天。 | → [`tiers`](#u-a754235c2a) [`dateAfter`](#u-7ea755e271) |
| <a id="u-aca94856b9"></a>L120–123 | 回调 | ↳ `tiers(TODAY_TIERS) callback(at, beaten)` | 取某一天、某个进度的今日对局作对手。 |  |
| <a id="u-d602994e6b"></a>L126–132 | 函数 | `async sparring()` | 量擂台陪练每一档的胜率，每两局换一个赛季和陪练。 | → [`tiers`](#u-a754235c2a) [`dateAfter`](#u-7ea755e271) |
| <a id="u-8ebd22f865"></a>L128–131 | 回调 | ↳ `tiers(SPARRING_TIERS) callback(at, points)` | 取某个赛季、某个积分的陪练和规约。 |  |
| <a id="u-4dccfd32f1"></a>L134 | const | `started` | 开始时间，用来算总用时。 |  |
| <a id="u-c9fce72a24"></a>L135 | 语句 | `{ levels, first, costs, keepers, today, sparring }[what]()` | 按第一个参数运行对应的模拟。 |  |
| <a id="u-ea222f34fd"></a>L136 | 语句 | `console.log('用时 ${((performance.now() - started) / 1000).…} 秒，最慢一步 ${slowest.to…` | 打印总用时和电脑最慢一步。 |  |

### `tools/expedition-bot.mjs` <a id="f-3e24959710"></a>

> 模拟和测试用的电脑玩家，正式服务端不引用。

- 类型 js · 145 行 · 7,234 字节 · blob `2c15640751` · 解析：acorn (module) · 索引单元 47
- 被引用：[`test/expedition-engine.test.mjs`](#f-1a3672fe05)、[`tools/expedition-sim.mjs`](#f-a5cb5674d9)
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/event.js`](02-backend.md#f-8f74f87df4)、[`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1)、[`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`tools/expedition-sim.mjs`](#f-a5cb5674d9)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-702b284452"></a>L5 | `../app/expedition/content/cards.js` | `CARDS, CARD_IDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-002c2ac671"></a>L6 | `../app/expedition/content/events.js` | `EVENT_BY_ID` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| <a id="u-aa05afc58f"></a>L7 | `../app/expedition/engine/battle.js` | `blockedReason, forecast, needsTarget, pickCount, playCard` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-40648ef6d3"></a>L8 | `../app/expedition/engine/event.js` | `optionLocked, PICKS` | [`app/expedition/engine/event.js`](02-backend.md#f-8f74f87df4) |
| <a id="u-c573302009"></a>L9 | `../app/expedition/engine/loot.js` | `priceOf, removePrice` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-affef0676f"></a>L10 | `../app/expedition/engine/map.js` | `nextNodes` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| <a id="u-d8f2a31d83"></a>L11 | `../app/expedition/engine/fork.js` | `forkBattle` | [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) |
| <a id="u-a65f3066b7"></a>L12 | `../app/expedition/engine/run-effects.js` | `refinable` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| <a id="u-eb51947426"></a>L13 | `../app/expedition/engine/values.js` | `alive, stacks` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |

**导出**：[`nextAction`](#u-086fb39ec6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0b025aa132"></a>L15–17 | 函数 | `threat(intent)` | 一份意图总共会造成多少伤害。 | ← [`rate`](#u-6b5b0a3047) |
| <a id="u-2759ba439b"></a>L16 | 回调 | ↳ `intent.parts.reduce(fn) callback(sum, part)` | （内联小回调） |  |
| <a id="u-6b5b0a3047"></a>L20–45 | 函数 | `rate(run)` | 给战斗局面打分：敌人剩余生命、按 `forecast` 将受的伤害、状态和持续效果。 | → [`forecast`](02-backend.md#u-81862a4bff) [`alive`](02-backend.md#u-b1fc58fd0c) [`stacks`](02-backend.md#u-50384b402e) [`threat`](#u-0b025aa132) [`blockedReason`](02-backend.md#u-40b054ca40)<br>← [`fightAction`](#u-3bb3961795) |
| <a id="u-aa6ba89515"></a>L43 | 回调 | ↳ `battle.hand.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-403dac4717"></a>L48–52 | 函数 | `choosePicks(battle, card, count)` | 要选手牌时挑最没用的几张。 | → [`cost`](#u-d0517cf6b0)<br>← [`fightAction`](#u-3bb3961795) |
| <a id="u-d0517cf6b0"></a>L50 | 函数 | ↳ `cost(item)` | 在 `choosePicks` 里给手牌排丢弃顺序，在 `eventAction` 里算选项最多掉多少生命。 | ← [`choosePicks`](#u-403dac4717) |
| <a id="u-8f90901f0b"></a>L51 | 回调 | ↳ `battle.hand.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f700046801"></a>L51 | 回调 | ↳ `battle.hand.filter((item) => item !== card).sort(fn) callba…(a, b)` | （内联小回调） |  |
| <a id="u-7f6e2629e2"></a>L51 | 回调 | ↳ `battle.hand.filter((item) => item !== card).sort((a, b) => …(item)` | （内联小回调） |  |
| <a id="u-3bb3961795"></a>L54–75 | 函数 | `fightAction(run)` | 把每张能打的牌和目标都试一遍，选得分最高的，没有更好的就结束回合。 | → [`rate`](#u-6b5b0a3047) [`blockedReason`](02-backend.md#u-40b054ca40) [`choosePicks`](#u-403dac4717) [`pickCount`](02-backend.md#u-9187843b4f) [`needsTarget`](02-backend.md#u-5758ab7665) [`alive`](02-backend.md#u-b1fc58fd0c) …+2<br>← [`nextAction`](#u-086fb39ec6) |
| <a id="u-0790c41a84"></a>L64 | 回调 | ↳ `alive(run.battle).map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-873697651c"></a>L77–90 | 函数 | `moveAction(run, random)` | 按生命和补给选下一个节点。 | → [`nextNodes`](02-backend.md#u-c2ff3bb974) [`score`](#u-87b5120055)<br>← [`nextAction`](#u-086fb39ec6) |
| <a id="u-05adb54f33"></a>L87 | 回调 | ↳ `nextNodes(run.map).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-55d59ef849"></a>L87 | 回调 | 　↳ `run.map.nodes.find(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-87b5120055"></a>L88 | 函数 | ↳ `score(node)` | 节点的偏好分，带一点随机。 | ← [`moveAction`](#u-873697651c) |
| <a id="u-0e7b450c5d"></a>L89 | 回调 | ↳ `options.map(fn) callback(node)` | （内联小回调） |  |
| <a id="u-546965fac9"></a>L89 | 回调 | ↳ `options.map((node) => [score(node), node.id]).sort(fn) call…(a, b)` | （内联小回调） |  |
| <a id="u-1d0f00902d"></a>L92 | 函数 | `rare(id)` | 是否稀有牌或专属牌。 | ← [`cardWorth`](#u-4d8cec0921) [`shopAction`](#u-5bbc429ab7) [`bestToRefine`](#u-5c32b98ad9) [`wanted`](#u-4ec014ff56) |
| <a id="u-a0a9dd9ceb"></a>L93 | 函数 | `defends(id)` | 牌是否给护盾。 | ← [`cardWorth`](#u-4d8cec0921) |
| <a id="u-0a0e263fc5"></a>L93 | 回调 | ↳ `CARDS.get(id).fx.some(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4d8cec0921"></a>L96–99 | 函数 | `cardWorth(run, card)` | 牌值不值得拿：稀有、精修、防守比例和牌组大小。 | → [`defends`](#u-a0a9dd9ceb) [`rare`](#u-1d0f00902d)<br>← [`rewardAction`](#u-e9ee80d942) |
| <a id="u-56c2c721a8"></a>L97 | 回调 | ↳ `run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-e9ee80d942"></a>L101–105 | 函数 | `rewardAction(run, random)` | 处理战斗奖励：随机拿首领收藏品，选最值得的牌。 | → [`cardWorth`](#u-4d8cec0921)<br>← [`nextAction`](#u-086fb39ec6) |
| <a id="u-d260b732db"></a>L103 | 回调 | ↳ `run.reward.cards.map(fn) callback(card, index)` | （内联小回调） |  |
| <a id="u-4385ac2c9e"></a>L103 | 回调 | ↳ `run.reward.cards.map((card, index) => ({ index, worth: card…(a, b)` | （内联小回调） |  |
| <a id="u-5bbc429ab7"></a>L107–116 | 函数 | `shopAction(run)` | 先买收藏品，再买稀有牌，最后删杂音。 | → [`priceOf`](02-backend.md#u-7fa21abc59) [`rare`](#u-1d0f00902d) [`removePrice`](02-backend.md#u-afdaf4e12c)<br>← [`nextAction`](#u-086fb39ec6) |
| <a id="u-e8a290fc20"></a>L109 | 回调 | ↳ `relics.findIndex(fn) callback(item)` | （内联小回调） |  |
| <a id="u-c7d6e23270"></a>L111 | 回调 | ↳ `cards.findIndex(fn) callback(item)` | （内联小回调） |  |
| <a id="u-720cb441e6"></a>L113 | 回调 | ↳ `run.deck.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-5c32b98ad9"></a>L118–121 | 函数 | `bestToRefine(run)` | 挑最值得精修的牌。 | → [`rare`](#u-1d0f00902d)<br>← [`eventAction`](#u-102b408be5) [`nextAction`](#u-086fb39ec6) |
| <a id="u-f3e431fd48"></a>L120 | 回调 | ↳ `list.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-102b408be5"></a>L123–135 | 函数 | `eventAction(run, random)` | 在能选且不太伤的选项里随机选。 | → [`optionLocked`](02-backend.md#u-009445278d) [`cost`](#u-7af8f2798c) [`bestToRefine`](#u-5c32b98ad9)<br>← [`nextAction`](#u-086fb39ec6) |
| <a id="u-7af8f2798c"></a>L126 | 函数 | ↳ `cost(list)` | 在 `choosePicks` 里给手牌排丢弃顺序，在 `eventAction` 里算选项最多掉多少生命。 | ← [`eventAction`](#u-102b408be5) |
| <a id="u-253700f886"></a>L126 | 回调 | 　↳ `list.reduce(fn) callback(sum, fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9ce9d16568"></a>L127 | 回调 | ↳ `options.map(fn) callback(option, index)` | （内联小回调） |  |
| <a id="u-c5166fc196"></a>L128 | 回调 | ↳ `options.map((option, index) => ({ option, index })) .filter…({ option })` | （内联小回调） |  |
| <a id="u-4ec014ff56"></a>L132 | 函数 | ↳ `wanted(item)` | 复制时要稀有牌，其余情况要处理掉杂音。 | → [`rare`](#u-1d0f00902d) |
| <a id="u-086fb39ec6"></a>L137–145 | 函数 | `nextAction(run, random)` | 按当前画面决定下一步动作。 | → [`moveAction`](#u-873697651c) [`fightAction`](#u-3bb3961795) [`rewardAction`](#u-e9ee80d942) [`shopAction`](#u-5bbc429ab7) [`eventAction`](#u-102b408be5) [`bestToRefine`](#u-5c32b98ad9)<br>← [`play`](#u-9da5334090) [`playRun`](#u-c717315a36) |

### `tools/expedition-loops.mjs` <a id="f-859036633c"></a>

> 找同一回合能无限打下去的牌组：薄牌组配上全部能抽牌、回费的收藏品，两种牌以内全查，更多种的随机抽查。

- 类型 js · 140 行 · 7,067 字节 · blob `15bc0bfa4e` · 解析：acorn (module) · 索引单元 61
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ac35d048cb"></a>L7 | `node:child_process` | `fork` | 外部模块 |
| <a id="u-6d573ca82f"></a>L8 | `node:os` | `os` | 外部模块 |
| <a id="u-0f817abf8f"></a>L9 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-40ea5a8d4c"></a>L10 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-f3f562796e"></a>L11 | `../app/expedition/content/balance.js` | `PLAY_CAP` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-b4acbd510f"></a>L12 | `../app/expedition/content/cards.js` | `CARD_IDS, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-da1bd73271"></a>L13 | `../app/expedition/content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-56f3630103"></a>L14 | `../app/expedition/engine/battle.js` | `blockedReason, needsTarget, pickCount, playCard, startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-19f6d36552"></a>L15 | `../app/expedition/engine/rng.js` | `random as nextRandom` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| <a id="u-6ef44bd72b"></a>L16 | `../app/expedition/engine/run.js` | `createRun` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-bd655133a4"></a>L17 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| <a id="u-203820add0"></a>L18 | `../app/expedition/engine/values.js` | `val` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |

**导出**：[`LOOP_CARDS`](#u-98423cc515)、[`LOOP_RELICS`](#u-ea3184a5b7)、[`longestTurn`](#u-1ed74485ba)、[`findLoops`](#u-604f5d2b13)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c9cef93984"></a>L21 | const | `SQUAD` | 试打用的队伍，特种居多，开场多抽牌。 | → [`memberOf`](02-backend.md#u-74bc9572d4) |
| <a id="u-fbac3eec7f"></a>L21 | 回调 | ↳ `['char_237_gravel:1', 'char_214_kafka:1', 'char_1028_texas2…(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-81721eba79"></a>L23 | 函数 | `inner(fx)` | 取出持续效果里面的效果，其他效果原样返回。 |  |
| <a id="u-5cb4b0c27f"></a>L24 | 函数 | `givesMore(list)` | 一串效果里有没有抽牌或回费。 | ← [`LOOP_CARDS`](#u-98423cc515) [`LOOP_RELICS`](#u-ea3184a5b7) [`order`](#u-642fa058ca) |
| <a id="u-320b28c4a9"></a>L24 | 回调 | ↳ `list.flatMap(inner).some(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-98423cc515"></a>L27–30 | const | `LOOP_CARDS` | 能让一回合变长的牌：抽牌、回费、处理手牌，或精修后不要费用。 | → [`givesMore`](#u-5cb4b0c27f) [`val`](02-backend.md#u-0ab373c010) |
| <a id="u-3c0565c1d9"></a>L27–30 | 回调 | ↳ `CARD_IDS.filter(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ea3184a5b7"></a>L33–35 | const | `LOOP_RELICS` | 能抽牌、回费的收藏品，试打时一次全带上。 | → [`givesMore`](#u-5cb4b0c27f) |
| <a id="u-7237773d0c"></a>L34 | 回调 | ↳ `[...RELICS.values()] .filter(fn) callback({ mods = {}, triggers = [] })` | （内联小回调） |  |
| <a id="u-bd274063e8"></a>L34 | 回调 | 　↳ `triggers.some(fn) callback({ fx })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e871b24a45"></a>L35 | 回调 | ↳ `[...RELICS.values()] .filter(({ mods = {}, triggers = [] })…({ id })` | （内联小回调） |  |
| <a id="u-642fa058ca"></a>L38–42 | 函数 | `order(card)` | 出牌先后：先持续牌，再便宜的和能抽牌的。 | → [`val`](02-backend.md#u-0ab373c010) [`givesMore`](#u-5cb4b0c27f)<br>← [`longestTurn`](#u-1ed74485ba) |
| <a id="u-4e7a36f64c"></a>L44 | const | `BLANK` | 试打共用的空白局，避免每副牌都重新生成路线。 | → [`createRun`](02-backend.md#u-f4a8ecb483) |
| <a id="u-1ed74485ba"></a>L47–65 | 函数 | `longestTurn(deck, limit = PLAY_CAP)` | 用一副牌打一个回合，直到没牌可打或到达上限，返回打了几张、算不算循环。 | → [`startBattle`](02-backend.md#u-e75b1f989b) [`blockedReason`](02-backend.md#u-40b054ca40) [`order`](#u-642fa058ca) [`playCard`](02-backend.md#u-fa76fc1641) [`needsTarget`](02-backend.md#u-5758ab7665) [`pickCount`](02-backend.md#u-9187843b4f)<br>← [`test('保底：一回合打满次数后不再抽牌，提示一次，下回合恢复')`](#u-7bc01bc7b2) [`check`](#u-c013cfa78c) |
| <a id="u-90b5e3823f"></a>L49 | 回调 | ↳ `LOOP_RELICS.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-a43aa22ec2"></a>L50 | 回调 | ↳ `deck.map(fn) callback([id, up], index)` | （内联小回调） |  |
| <a id="u-9a818e6163"></a>L58 | 回调 | ↳ `battle.hand.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-cb24ce1a09"></a>L58 | 回调 | ↳ `battle.hand.filter((item) => !blockedReason(run, item)).sor…(a, b)` | （内联小回调） |  |
| <a id="u-d5c5018986"></a>L61 | 回调 | ↳ `battle.hand.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-12aa107040"></a>L61 | 回调 | ↳ `battle.hand.filter((item) => item !== card).sort(fn) callba…(a, b)` | （内联小回调） |  |
| <a id="u-cd28f0dff7"></a>L62 | 回调 | ↳ `others.slice(0, pickCount(battle, def)).map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-99a9fd9ee5"></a>L67 | const | `pool` | 参加搭配的牌，每种有精修和原版两份。 |  |
| <a id="u-e425f5b21b"></a>L67 | 回调 | ↳ `LOOP_CARDS.flatMap(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e161a53b70"></a>L70–80 | 函数 | `*decks(kinds)` | 逐个生成不超过指定种数、每副 5–8 张的搭配。 | → [`grow`](#u-13f0f0987a)<br>← [`findLoops`](#u-604f5d2b13) |
| <a id="u-13f0f0987a"></a>L71–78 | 函数 | ↳ `*grow(from, left, room, deck)` | 递归往牌组里加下一种牌。 | ← [`decks`](#u-e161a53b70) |
| <a id="u-ef523bf6de"></a>L83–89 | 函数 | `*randomDecks(count, random)` | 随机生成 5–8 张的搭配，最多 6 种牌。 | → [`int`](#u-45d69978a9)<br>← [`findLoops`](#u-604f5d2b13) |
| <a id="u-45d69978a9"></a>L84 | 函数 | ↳ `int(max)` | 取一个小于上限的随机整数。 | ← [`randomDecks`](#u-ef523bf6de) |
| <a id="u-65ee836676"></a>L86 | 回调 | ↳ `Array.from({ length: 3 + int(4) }) callback()` | （内联小回调） |  |
| <a id="u-1c21842d29"></a>L87 | 回调 | ↳ `Array.from({ length: 5 + int(4) }) callback()` | （内联小回调） |  |
| <a id="u-ed988e4d94"></a>L91–98 | 函数 | `nameOf(deck)` | 把一副牌写成“牌名×张数”。 | ← [`check`](#u-c013cfa78c) |
| <a id="u-486b2b95c2"></a>L97 | 回调 | ↳ `[...counts].map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-604f5d2b13"></a>L101–117 | 函数 | `findLoops({ part = 0, parts = 1, extra = 0 } = {})` | 查一遍搭配，返回查了多少副、打不完的和最长的一回合；可以只查其中一份。 | → [`decks`](#u-e161a53b70) [`check`](#u-c013cfa78c) [`randomDecks`](#u-ef523bf6de) [`random`](02-backend.md#u-ef65407275)<br>← [`test('循环：薄牌组加上所有抽牌、回费、弃牌的牌和收藏品，同一回合也打得完')`](#u-2ef6dd8494) [`if (process.argv[2] === '--child')`](#u-8d1596bacf) |
| <a id="u-c013cfa78c"></a>L104–109 | 函数 | ↳ `check(deck)` | 试打一副牌并记进结果。 | → [`longestTurn`](#u-1ed74485ba) [`nameOf`](#u-ed988e4d94)<br>← [`findLoops`](#u-604f5d2b13) |
| <a id="u-d7a68a05d1"></a>L115 | 回调 | ↳ `randomDecks(extra) callback()` | （内联小回调） |  |
| <a id="u-ac5684e039"></a>L119–136 | 函数 | `async main()` | 分给几个子进程查，再汇总输出。 | ← [`if (process.argv[2] === '--child')`](#u-8d1596bacf) |
| <a id="u-2a417008a3"></a>L122–127 | 回调 | ↳ `Array.from({ length: parts }) callback(_, part)` | 启动一个子进程查其中一份，出错就拒绝。 |  |
| <a id="u-658c30ab60"></a>L122–127 | 回调 | 　↳ `Promise(fn) callback(resolve, reject)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b958192b3d"></a>L125 | 回调 | 　　↳ `child.once('exit') callback(code)` | （内联小回调） |  |
| <a id="u-4fe32fff7a"></a>L128 | 回调 | ↳ `results.flatMap(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ae856e4d1b"></a>L129 | 回调 | ↳ `results.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-1141296568"></a>L130 | 回调 | ↳ `LOOP_RELICS.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-aaa57b1e2d"></a>L131 | 回调 | ↳ `results.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-fed72a842e"></a>L133 | 回调 | ↳ `loops.flatMap(fn) callback(deck)` | （内联小回调） |  |
| <a id="u-1fdba233d6"></a>L133 | 回调 | 　↳ `deck.split(' ').map(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8a3f15464b"></a>L134 | 回调 | ↳ `[...involved].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-bd6597152a"></a>L134 | 回调 | ↳ `[...involved].sort((a, b) => b[1] - a[1]).map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-8d1596bacf"></a>L138–140 | 语句 | `if (process.argv[2] === '--child')` | 子进程模式只查分到的一份；直接运行时进入 `main`。 | → [`findLoops`](#u-604f5d2b13) [`main`](#u-ac5684e039) |
| <a id="u-1af262ca1b"></a>L139 | 回调 | ↳ `process.once('message') callback(job)` | （内联小回调） |  |
| <a id="u-7783e0c558"></a>L139 | 回调 | 　↳ `process.send(findLoops(job)) callback()` | （与所在语句同范围，说明见其上级） |  |

### `tools/expedition-sim.mjs` <a id="f-a5cb5674d9"></a>

> 平衡模拟脚本：低中高三种队伍各跑几百局，统计通关率、每样东西的贡献，也能逐张比较专属牌、逐件比较收藏品。

- 类型 js · 169 行 · 9,040 字节 · blob `39e9a637a5` · 解析：acorn (module) · 索引单元 89
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`tools/expedition-bot.mjs`](#f-3e24959710)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/cards-signature.js`](02-backend.md#f-23b525b6d7)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)、[`tools/expedition-bot.mjs`](#f-3e24959710)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-c694c39763"></a>L9 | `node:child_process` | `fork` | 外部模块 |
| <a id="u-c187459042"></a>L10 | `node:os` | `os` | 外部模块 |
| <a id="u-8452c8ecf8"></a>L11 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-e50c5a966b"></a>L12 | `../app/catalog.js` | `getCatalogPayload` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-802c665245"></a>L13 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-67e4f6bffe"></a>L14 | `../app/expedition/content/cards-signature.js` | `SIGNATURE_CARDS` | [`app/expedition/content/cards-signature.js`](02-backend.md#f-23b525b6d7) |
| <a id="u-ab53fb1066"></a>L15 | `../app/expedition/content/relics.js` | `NORMAL_RELICS, RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-b5d1ba4528"></a>L16 | `../app/expedition/engine/run.js` | `createRun, perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-ed6d651b1b"></a>L17 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| <a id="u-9a018cf2e5"></a>L18 | `../app/expedition/engine/loot.js` | `gainRelic` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-b727d8ac48"></a>L19 | `./expedition-bot.mjs` | `nextAction` | [`tools/expedition-bot.mjs`](#f-3e24959710) |

**导出**：[`playRun`](#u-c717315a36)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-be4ed0498d"></a>L21 | const | `visible` | 可参加模拟的卡：精一和精二。 | → [`getCatalogPayload`](02-backend.md#u-07c75f3369) |
| <a id="u-306963bff3"></a>L21 | 回调 | ↳ `getCatalogPayload().cards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2fdb9a9758"></a>L22–26 | const | `TIERS` 键：`low` `mid` `high` | 三种队伍的选人条件和队外干员数量。 |  |
| <a id="u-09ea9da3c1"></a>L23 | 函数 | ↳ `TIERS.low.squad(card)` | 低档队伍：3 星精一。 |  |
| <a id="u-537f76e2ef"></a>L23 | 函数 | ↳ `TIERS.low.guests(card)` | 低档的队外干员：4 星以下精一。 |  |
| <a id="u-4139b58593"></a>L24 | 函数 | ↳ `TIERS.mid.squad(card)` | 中档队伍：4 星和 5 星。 |  |
| <a id="u-75cee4fcd9"></a>L24 | 函数 | ↳ `TIERS.mid.guests(card)` | 中档的队外干员：5 星以下。 |  |
| <a id="u-55c54beacc"></a>L25 | 函数 | ↳ `TIERS.high.squad(card)` | 高档队伍：6 星精二。 |  |
| <a id="u-1c9afcd9c8"></a>L25 | 函数 | ↳ `TIERS.high.guests()` | 高档的队外干员：不限。 |  |
| <a id="u-27ac34aae4"></a>L27 | const | `NAMES` 键：`low` `mid` `high` | 三种队伍在输出里的名字。 |  |
| <a id="u-ba28f5853b"></a>L30 | const | `STEP_LIMIT` | 一局最多多少步，超过视为死循环。 |  |
| <a id="u-a1a01e399d"></a>L32–38 | 函数 | `sampler(seed)` | 模拟用的可复现随机源，与局内种子分开。 | ← [`playRun`](#u-c717315a36) |
| <a id="u-e9430c3ee8"></a>L34–37 | 回调 | ↳ `(returned fn)()` | 推进随机源，返回 0 到 1 的数。 |  |
| <a id="u-e94be6099c"></a>L41–57 | 函数 | `pickSquad(tier, random, lead)` | 随机组一队和队外干员，可指定必带的一位。 | → [`take`](#u-8594cd31cc) [`memberOf`](02-backend.md#u-74bc9572d4)<br>← [`playRun`](#u-c717315a36) |
| <a id="u-8594cd31cc"></a>L43–50 | 函数 | ↳ `take(list, size)` | 从列表里随机取若干位不同的干员。 | ← [`pickSquad`](#u-e94be6099c) |
| <a id="u-79d92c8cfc"></a>L51 | 回调 | ↳ `visible.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-726eeea757"></a>L52 | 回调 | ↳ `visible.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-b8ac2b1926"></a>L54 | 回调 | ↳ `members.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-166974de5a"></a>L55 | 回调 | ↳ `take(visible.filter(guests), count).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-d5d9989eb9"></a>L56 | 回调 | ↳ `members.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-75614968b5"></a>L56 | 回调 | ↳ `rest.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-c717315a36"></a>L59–72 | 函数 | `playRun(tier, depth, seed, lead)` | 让电脑玩家打完一局，可指定必带的干员或开局就有的收藏品；返回结果和进第二层时的牌与收藏品。 | → [`sampler`](#u-a1a01e399d) [`createRun`](02-backend.md#u-f4a8ecb483) [`pickSquad`](#u-e94be6099c) [`gainRelic`](02-backend.md#u-d545e46a4b) [`perform`](02-backend.md#u-9f6bfb6fa9) [`nextAction`](#u-086fb39ec6)<br>← [`if (process.argv[2] === '--child')`](#u-36a2662248) |
| <a id="u-70a80e4167"></a>L69 | 回调 | ↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-cb52e8645b"></a>L69 | 回调 | ↳ `run.relics.map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-f6004de365"></a>L74 | 函数 | `percent(part, all)` | 格式化百分比。 | ← [`reportTier`](#u-77d1f58c8e) |
| <a id="u-77d1f58c8e"></a>L76–81 | 函数 | `reportTier(tier, depth, list)` | 输出一种队伍在某深度的通关率、倒在哪层、平均分和回合。 | → [`percent`](#u-f6004de365) [`mean`](#u-8395be10d5)<br>← [`main`](#u-20c9b1db07) |
| <a id="u-63de1bcb4a"></a>L77 | 回调 | ↳ `list.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4ae70a4969"></a>L78 | 回调 | ↳ `[1, 2, 3].map(fn) callback(act)` | （内联小回调） |  |
| <a id="u-b3a2596162"></a>L78 | 回调 | 　↳ `list.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8395be10d5"></a>L79 | 函数 | ↳ `mean(field)` | 某个字段的平均值。 | ← [`reportTier`](#u-77d1f58c8e) |
| <a id="u-c626020f76"></a>L79 | 回调 | 　↳ `list.reduce(fn) callback(sum, item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a72e632a43"></a>L84–108 | 函数 | `reportItems(list)` | 输出每件收藏品和每张牌相对平均通关率的差。 | ← [`main`](#u-20c9b1db07) |
| <a id="u-6e46686977"></a>L86 | 回调 | ↳ `list.filter(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-522d6739c2"></a>L94 | 回调 | ↳ `group.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-10ee420401"></a>L104 | 回调 | ↳ `[...stats].map(fn) callback([id, { n, lift }])` | （内联小回调） |  |
| <a id="u-1a917c9743"></a>L104 | 回调 | ↳ `[...stats].map(([id, { n, lift }]) => ({ id, n, lift: (100 …(a, b)` | （内联小回调） |  |
| <a id="u-e0de0c3366"></a>L106 | 回调 | ↳ `rows.map(fn) callback({ id, n, lift })` | （内联小回调） |  |
| <a id="u-7d43ae94d5"></a>L110–117 | 函数 | `reportSignatures(list, cards)` | 输出带各张专属牌时的通关率，从高到低。 | ← [`main`](#u-20c9b1db07) |
| <a id="u-f0627b3907"></a>L111–114 | 回调 | ↳ `cards.map(fn) callback({ op, name })` | 算一张专属牌的通关率。 |  |
| <a id="u-87fb8aab06"></a>L112 | 回调 | 　↳ `list.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4219188662"></a>L113 | 回调 | 　↳ `mine.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-21a909cfc1"></a>L115 | 回调 | ↳ `rows.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-5cb41dbab1"></a>L116 | 回调 | ↳ `rows.map(fn) callback({ name, rate })` | （内联小回调） |  |
| <a id="u-b6b536d0af"></a>L119–124 | 函数 | `reportRelics(list, ids)` | 输出开局带某件收藏品比不带时通关率高多少。 | → [`rateOf`](#u-e30b329754)<br>← [`main`](#u-20c9b1db07) |
| <a id="u-e30b329754"></a>L120 | 函数 | ↳ `rateOf(part)` | 一批局的通关率，百分数。 | ← [`reportRelics`](#u-b6b536d0af) |
| <a id="u-7fba2a5133"></a>L120 | 回调 | 　↳ `part.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cf63a53c0c"></a>L121 | 回调 | ↳ `list.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b02cdff110"></a>L122 | 回调 | ↳ `ids.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-709a36ecb4"></a>L122 | 回调 | 　↳ `list.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-787d87652f"></a>L122 | 回调 | ↳ `ids.map((id) => ({ id, lift: rateOf(list.filter((item) => i…(a, b)` | （内联小回调） |  |
| <a id="u-0113a3dab1"></a>L123 | 回调 | ↳ `rows.map(fn) callback({ id, lift })` | （内联小回调） |  |
| <a id="u-6ddf0715ae"></a>L127–137 | 函数 | `async runAll(jobs)` | 把任务分给几个子进程跑。 | ← [`main`](#u-20c9b1db07) |
| <a id="u-238822bc2d"></a>L129 | 回调 | ↳ `Array.from({ length: workers }) callback(_, i)` | （内联小回调） |  |
| <a id="u-72ed593d97"></a>L129 | 回调 | 　↳ `jobs.filter(fn) callback(job, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e8071df067"></a>L130–135 | 回调 | ↳ `parts.map(fn) callback(part)` | 启动一个子进程跑一份任务，出错就拒绝。 |  |
| <a id="u-6b04438135"></a>L130–135 | 回调 | 　↳ `Promise(fn) callback(resolve, reject)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5720784550"></a>L133 | 回调 | 　　↳ `child.once('exit') callback(code)` | （内联小回调） |  |
| <a id="u-20c9b1db07"></a>L139–163 | 函数 | `async main()` | 解析参数、分配任务并输出报告；可以只跑指定的队伍、干员或收藏品，比较收藏品时也能换队伍档次。 | → [`reportSignatures`](#u-7d43ae94d5) [`runAll`](#u-6ddf0715ae) [`reportRelics`](#u-b6b536d0af) [`reportTier`](#u-77d1f58c8e) [`reportItems`](#u-a72e632a43)<br>← [`if (process.argv[2] === '--child')`](#u-36a2662248) |
| <a id="u-66461cf5af"></a>L141 | 回调 | ↳ `args.filter(fn) callback(arg)` | （内联小回调） |  |
| <a id="u-d2e712c9cb"></a>L141 | 回调 | ↳ `args.filter((arg) => !arg.startsWith('--')).map(fn) callback(arg)` | （内联小回调） |  |
| <a id="u-e3606dbbf3"></a>L143 | 回调 | ↳ `args.find(fn) callback(arg)` | （内联小回调） |  |
| <a id="u-e8238706a9"></a>L144 | 回调 | ↳ `Array.from({ length: count }) callback(_, i)` | （内联小回调） |  |
| <a id="u-dbb51dabfd"></a>L146 | 回调 | ↳ `SIGNATURE_CARDS.filter(fn) callback({ op })` | （内联小回调） |  |
| <a id="u-882f3d66ee"></a>L147 | 回调 | ↳ `cards.flatMap(fn) callback({ op })` | （内联小回调） |  |
| <a id="u-51a646cc4a"></a>L147 | 回调 | 　↳ `seeds.map(fn) callback(seed)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f05f4b71cd"></a>L151 | 回调 | ↳ `NORMAL_RELICS.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-0b91a1bf99"></a>L152 | 回调 | ↳ `args.find(fn) callback(arg)` | （内联小回调） |  |
| <a id="u-24b4c75d2e"></a>L153 | 回调 | ↳ `['', ...ids].flatMap(fn) callback(id)` | （内联小回调） |  |
| <a id="u-0ae603f1b1"></a>L153 | 回调 | 　↳ `seeds.map(fn) callback(seed)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-02911450a1"></a>L156 | 回调 | ↳ `args.find(fn) callback(arg)` | （内联小回调） |  |
| <a id="u-3ceb2da794"></a>L157 | 回调 | ↳ `depths.flatMap(fn) callback(level)` | （内联小回调） |  |
| <a id="u-401e31d0b0"></a>L157 | 回调 | 　↳ `only.flatMap(fn) callback(tier)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bca8db4985"></a>L157 | 回调 | 　　↳ `Array.from({ length: count }) callback(_, i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5b6bfcb905"></a>L160 | 回调 | ↳ `results.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-36a2662248"></a>L165–169 | 语句 | `if (process.argv[2] === '--child')` | 子进程模式只跑分到的局；直接运行时进入 `main`。 | → [`playRun`](#u-c717315a36) [`main`](#u-20c9b1db07) |
| <a id="u-485cdcbe35"></a>L166–168 | 回调 | ↳ `process.once('message') callback(jobs)` | 收到任务后逐局跑完，把结果发回再退出。 |  |
| <a id="u-b7a4c53732"></a>L167 | 回调 | 　↳ `jobs.map(fn) callback(job)` | （内联小回调） |  |
| <a id="u-4ebe67c342"></a>L167 | 回调 | 　↳ `process.send(jobs.map((job) => playRun(...job))) callback()` | （内联小回调） |  |

### `tools/make-thumbs.html` <a id="f-a48917567a"></a>

> 画小图的页面，由 `make-thumbs.mjs` 打开，直接用网页里的 `pass-still.js`，字体声明取自 `theme.css`。

- 类型 html · 23 行 · 873 字节 · blob `62c8b353ad` · 解析：parse5 · 索引单元 20
- 被引用：[`tools/make-thumbs.mjs`](#f-b48060cc43)
- 引用：[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)、[`tools/make-thumbs.mjs`](#f-b48060cc43)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-949c984407"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-97d11c5c5f"></a>L2 | 结构 | `<html>` |  |
| <a id="u-9d35aac70a"></a>L3 | 结构 | `<head>` |  |
| <a id="u-0e1294c012"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-7be48b61a3"></a>L5 | head | `title: 重画小图` |  |
| <a id="u-c6fdc55e5e"></a>L6 | head | `base` |  |
| <a id="u-e064756108"></a>L7 | 注释 | `卡面上的字用的字体在这里声明` |  |
| <a id="u-a61adc1450"></a>L8 | head | `link[rel=stylesheet] ./theme.css` |  |
| <a id="u-ecd57f18ae"></a>L9 | 结构 | `</head>` |  |
| <a id="u-9f8c9b7219"></a>L10 | 结构 | `<body>` |  |
| <a id="u-65050d85d2"></a>L11–21 | script | `script (inline) [type=module]` | 由 `make-thumbs.mjs` 打开的页面：等卡面用的字体到齐，用网页里的 `pass-still.js` 正对着把一张卡画成小图，挂到 `window.shoot`，再把标题改成 `ready`。 |
| <a id="u-58fa4dd479"></a>L22 | 结构 | `</body>` |  |
| <a id="u-bea259c9cc"></a>L23 | 结构 | `</html>` |  |

**内联脚本**

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5b3d7e89c9"></a>L13 | `/site/pass-still.js` | `THUMB_WIDTH, stillOf` | — |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d0be725d55"></a>L16 | 语句 | ↳ `window.shoot =` | 把 `shoot` 挂到 `window`，供脚本调用。 |  |
| <a id="u-16fbcbce9f"></a>L16 | 函数 | 　↳ `async window.shoot(card, time)` | 画一张卡：用 `stillOf` 按 `THUMB_WIDTH` 画好，返回 WebP 的 data 网址；圆角外和挂绳孔是透明的。 |  |
| <a id="u-c1ef562177"></a>L18 | const | ↳ `loaded` | 页面里声明的全部字体（来自 `ui.css`），都加载完才算准备好；没到齐就画，字会变成系统字体，和点开的卡对不上。 |  |
| <a id="u-892ae87bf2"></a>L18 | 回调 | 　↳ `[...document.fonts].map(fn) callback(font)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f8d7ee0e8a"></a>L19 | 语句 | ↳ `if (!loaded.length)` | 一个字体都没读到就报错停下，免得画出字体不对的小图。 |  |
| <a id="u-24ccc8fb02"></a>L20 | 语句 | ↳ `document.title =` | 标题改成 `ready`，表示可以开始画。 |  |

### `tools/make-thumbs.mjs` <a id="f-b48060cc43"></a>

> 重画仓库、图鉴和抽卡结果里的小图，和点开的 3D 卡同一套画法。改了卡面画法或加了新卡后运行，再把 `ART_VERSION` 加 1；`--only-new` 只补缺的，`--cards` 只画点名的。

- 类型 js · 78 行 · 3,592 字节 · blob `d607bb787a` · 解析：acorn (module) · 索引单元 30
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418)、[`tools/make-thumbs.html`](#f-a48917567a)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`tools/browser.mjs`](#f-82ba74ceb9)、[`tools/make-thumbs.html`](#f-a48917567a)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0d4217e88c"></a>L10 | `node:fs` | `fs` | 外部模块 |
| <a id="u-e4efdf821f"></a>L11 | `node:http` | `http` | 外部模块 |
| <a id="u-ab556edef7"></a>L12 | `node:os` | `os` | 外部模块 |
| <a id="u-f4e475f49d"></a>L13 | `node:path` | `path` | 外部模块 |
| <a id="u-c1ab1f414e"></a>L14 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-53a17cacf9"></a>L15 | `../app/catalog.js` | `getCatalogPayload` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-8b0a2fc85b"></a>L16 | `./browser.mjs` | `TYPES, openPage, untilReady` | [`tools/browser.mjs`](#f-82ba74ceb9) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2a58f34beb"></a>L18 | const | `root` | 仓库根目录，由本文件的位置推出。 |  |
| <a id="u-73842a7976"></a>L19 | const | `site` | 网页素材目录。 |  |
| <a id="u-f7fed47090"></a>L20 | const | `folder` | 小图的输出目录 `media/thumbs`。 |  |
| <a id="u-f520150b40"></a>L21 | 函数 | `option(name)` | 读取 `--名称=值` 形式的命令行参数，没有时是 `undefined`。 | ← [`picked`](#u-888df80392) [`try`](#u-b7e5c31ddf) |
| <a id="u-d9d4ea8cb5"></a>L21 | 回调 | ↳ `process.argv.find(fn) callback(arg)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0ecfc7ce93"></a>L22 | 函数 | `fileOf(card)` | 一张卡的小图路径，`<干员>_<阶段>.webp`。 | ← [`queue`](#u-7d7943db5e) [`work`](#u-279f381294) |
| <a id="u-888df80392"></a>L24 | const | `picked` | `--cards` 点名的卡，没有就是 `undefined`。 | → [`option`](#u-f520150b40) |
| <a id="u-7d7943db5e"></a>L25 | const | `queue` | 要画的卡：点名的，或带 `--only-new` 时还没有小图的，否则全部。 | → [`getCatalogPayload`](02-backend.md#u-07c75f3369) [`fileOf`](#u-0ecfc7ce93) |
| <a id="u-4e4a8851bd"></a>L25 | 回调 | ↳ `getCatalogPayload().cards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-04080b1e52"></a>L26 | const | `total` | 一共要画几张。 |  |
| <a id="u-c1a49cd737"></a>L27–30 | 语句 | `if (!total)` | 没有要画的就提示并退出。 |  |
| <a id="u-65dc1c69f6"></a>L32–39 | 函数 | `serve(req, res)` | 本地小服务：`/thumbs` 给画图页面，`/site/` 下给网页素材；带 `..` 的路径和读不到的返回 404。 |  |
| <a id="u-3848862ea0"></a>L35–38 | 回调 | ↳ `fs.readFile(file) callback(error, body)` | 读到文件就按扩展名返回，否则 404。 |  |
| <a id="u-937fa17706"></a>L42 | 函数 | `seedOf(key)` | 由 key 算出花纹种子，同一张卡每次画出来都一样。 | ← [`sheetOf`](#u-778a7f616e) |
| <a id="u-dc1540d386"></a>L42 | 回调 | ↳ `[...key].reduce(fn) callback(sum, letter)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-778a7f616e"></a>L44–49 | 函数 | `sheetOf(card)` | 画一张卡要的资料：默认款式、全新、不印钢印号。 | → [`seedOf`](#u-937fa17706)<br>← [`work`](#u-279f381294) |
| <a id="u-2b16dc3cec"></a>L51 | const | `server` | 本地服务，端口随机，只监听本机。 |  |
| <a id="u-1dafe7f4fe"></a>L52 | 语句 | `Promise(fn)` | 等本地服务开始监听。 |  |
| <a id="u-0ca269041c"></a>L52 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2cd6ea8c1f"></a>L53 | 语句 | `fs.mkdirSync(folder)` | 确保输出目录存在。 |  |
| <a id="u-e7c452b47e"></a>L54 | let | `done` | 已经画好几张。 |  |
| <a id="u-279f381294"></a>L56–72 | 函数 | `async work()` | 一个浏览器的活：打开画图页，从队列里一张张取来画并存成 WebP，每 50 张报一次进度，最后关浏览器、删临时目录。 | → [`openPage`](#u-8c343bad1b) [`untilReady`](#u-539e49fbf8) [`sheetOf`](#u-778a7f616e) [`fileOf`](#u-0ecfc7ce93) |
| <a id="u-b7e5c31ddf"></a>L74–78 | 语句 | `try` | 同时开几个浏览器一起画（默认 3 个），画完停掉本地服务。 | → [`option`](#u-f520150b40) |

### `tools/shader-bench.html` <a id="f-d116798ec8"></a>

> 着色器新旧对比的测速页，由 `tools/shader-bench.mjs` 打开，只用于开发。

- 类型 html · 116 行 · 4,824 字节 · blob `eeae42dc87` · 解析：parse5 · 索引单元 29
- 被引用：[`tools/shader-bench.mjs`](#f-98f9a24828)
- 引用：[`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56)、[`tools/shader-bench.mjs`](#f-98f9a24828)

| 位置 | 类型 | 元素 | 说明 |
|---|---|---|---|
| <a id="u-f998b4f321"></a>L1 | 结构 | `<!DOCTYPE>` |  |
| <a id="u-ab5db255cd"></a>L2 | 结构 | `<html>` |  |
| <a id="u-02dfbed3dc"></a>L3 | 结构 | `<head>` |  |
| <a id="u-38277985bb"></a>L4 | head | `meta charset=utf-8` |  |
| <a id="u-9d64f8edb7"></a>L5 | head | `title: 着色器新旧对比` |  |
| <a id="u-8e71fcba15"></a>L6 | head | `base` |  |
| <a id="u-22becfd498"></a>L7 | 结构 | `</head>` |  |
| <a id="u-6de43ba19c"></a>L8 | 结构 | `<body>` |  |
| <a id="u-b7d655e242"></a>L9–114 | script | `script (inline) [type=module]` | 测速页的脚本：载入新旧两版模型，提供 `window.run`，准备好后把标题改成 `ready`。 |
| <a id="u-6c795d8980"></a>L115 | 结构 | `</body>` |  |
| <a id="u-87c6ff8fa3"></a>L116 | 结构 | `</html>` |  |

**内联脚本**

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fd0f83ff6d"></a>L11–14 | const | ↳ `THREE` 键：`old` `new` | 新旧两版各自的 three.js 模块。 |  |
| <a id="u-7b9baef7fa"></a>L15–18 | const | ↳ `MODEL` 键：`old` `new` | 新旧两版各自的 `pass-model.js` 模块。 |  |
| <a id="u-cc2fd43314"></a>L20 | 函数 | ↳ `async passArtOf(side)` | 找出一版脚本里备贴图的 `passArt`：现在在 `pass-press.js`，早先的版本在 `pass-art.js`，再早在 `pass-model.js`。由 `build` 使用。 | ← [`build`](#u-7ec61517ca) |
| <a id="u-9190c675db"></a>L20 | 回调 | 　↳ `` import(`/${side}/pass-press.js`).catch(fn) callback() `` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a83bb7c085"></a>L21 | const | ↳ `[WIDTH, HEIGHT]` | 比像素时的画布大小，900×1700。 |  |
| <a id="u-2dba867857"></a>L23 | const | ↳ `HEAVY` | 计时时画布长宽各放大的倍数，2，让着色器占大头。 |  |
| <a id="u-50f390c48b"></a>L25–31 | const | ↳ `VIEWS` 键：`正面` `侧转` `放大文字栏` `放大右上角` `背面` | 五个角度：转角、俯仰、镜头距离、横移、纵移。 |  |
| <a id="u-55f91df173"></a>L32 | 函数 | ↳ `median(list)` | 取中位数（会把传入的数组排序）。 | ← [`window.run`](#u-fb0b1c0723) |
| <a id="u-dcbe88e7e0"></a>L32 | 回调 | 　↳ `list.sort(fn) callback(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7ec61517ca"></a>L34–78 | 函数 | ↳ `async build(side, card)` | 用指定一版的代码搭出一张卡和渲染器，返回画、计时、截图、释放的方法和显卡名称。 | → [`passArtOf`](#u-cc2fd43314)<br>← [`window.run`](#u-fb0b1c0723) |
| <a id="u-0ef142e82b"></a>L47–54 | 函数 | 　↳ `draw(view, time)` | 按角度和时刻画一帧。 | ← [`clock`](#u-b602d28ae7) [`shoot`](#u-669ed58be0) |
| <a id="u-b602d28ae7"></a>L56–64 | 函数 | 　↳ `clock(view, count)` | 放大画布连画若干帧，读一个像素逼显卡画完，返回平均每帧毫秒。 | → [`draw`](#u-0ef142e82b) |
| <a id="u-669ed58be0"></a>L65–71 | 函数 | 　↳ `shoot(view)` | 在固定时刻画一帧，返回像素和 PNG 数据地址。 | → [`draw`](#u-0ef142e82b) |
| <a id="u-c5d1d9dc91"></a>L72–76 | 函数 | 　↳ `free()` | 释放模型和渲染器，并主动丢掉 WebGL 上下文。 |  |
| <a id="u-cfc70fc3ca"></a>L80–90 | 函数 | ↳ `compare(a, b)` | 逐像素比较两张图，返回最大和平均色差，以及色差超过 2 和 8 的像素数。 | ← [`window.run`](#u-fb0b1c0723) |
| <a id="u-0c50c5cfa4"></a>L93–112 | 语句 | ↳ `window.run =` | 把测一张卡的函数挂到 `window` 上，由 `shader-bench.mjs` 调用。 |  |
| <a id="u-fb0b1c0723"></a>L93–112 | 函数 | 　↳ `async window.run(card, { frames, rounds })` | 测一张卡：新旧交替计时取中位数，再逐个角度截图比像素，返回各角度的数据。 | → [`build`](#u-7ec61517ca) [`median`](#u-55f91df173) [`compare`](#u-cfc70fc3ca) |
| <a id="u-ae704de1d9"></a>L113 | 语句 | ↳ `document.title =` | 标题改成 `ready`，表示可以开始测。 |  |

### `tools/shader-bench.mjs` <a id="f-98f9a24828"></a>

> 着色器新旧对比工具：用 `browser.mjs` 无头启动本机的 Edge 或 Chrome，对样本卡在同一时刻、同一角度量每帧耗时并逐像素比较。只用于开发。

- 类型 js · 88 行 · 4,511 字节 · blob `765717539c` · 解析：acorn (module) · 索引单元 26
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`tools/shader-bench.html`](#f-d116798ec8)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`tools/browser.mjs`](#f-82ba74ceb9)、[`tools/shader-bench.html`](#f-d116798ec8)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ed45a0ff78"></a>L10 | `node:child_process` | `execFileSync` | 外部模块 |
| <a id="u-a117860d39"></a>L11 | `node:fs` | `fs` | 外部模块 |
| <a id="u-8fcff18efa"></a>L12 | `node:http` | `http` | 外部模块 |
| <a id="u-8525184f7b"></a>L13 | `node:os` | `os` | 外部模块 |
| <a id="u-a64757d6df"></a>L14 | `node:path` | `path` | 外部模块 |
| <a id="u-39d23c418d"></a>L15 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-014ffb907a"></a>L16 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-033f1f3b2e"></a>L17 | `./browser.mjs` | `TYPES, openPage, untilReady` | [`tools/browser.mjs`](#f-82ba74ceb9) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e778e8b90f"></a>L19 | const | `root` | 仓库根目录，由本文件的位置推出。 |  |
| <a id="u-1919cecbd3"></a>L20 | const | `site` | 网页文件在仓库里的目录。 |  |
| <a id="u-f0aa394475"></a>L21 | 函数 | `option(name)` | 读取 `--名称=值` 形式的命令行参数，没有时是 `undefined`。 | ← [`try`](#u-3f90b7aec4) |
| <a id="u-d4f324e72d"></a>L21 | 回调 | ↳ `process.argv.find(fn) callback(arg)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8d5c9d0b26"></a>L22–23 | const | `base` | 对比基准的提交：命令行给的，默认是本分支从 `main` 分出来的地方。 |  |
| <a id="u-0ba6f9aa2d"></a>L22 | 回调 | ↳ `process.argv.slice(2).find(fn) callback(arg)` | （内联小回调） |  |
| <a id="u-1605e32a64"></a>L26–35 | const | `SAMPLES` 键：`普通素面` `普通珠光旧` `立体` `星河` `流火` `日冕很旧` `猩红` `幻晶` | 八张样本卡：卡片 key、款式、磨损，每种着色器和新旧程度都占到。 |  |
| <a id="u-b2b3529f2f"></a>L37–50 | 函数 | `serve(req, res)` | 测速用的本地服务：`/bench` 是测速页，`/old/` 的脚本取自基准提交，其余取自工作目录。 |  |
| <a id="u-a05553ad48"></a>L52–58 | 函数 | `cardOf([key, finish, wear])` | 把样本换成 `passArt` 要的卡片参数，钢印号和种子固定。 | → [`getCard`](02-backend.md#u-f490bffee4)<br>← [`try`](#u-3f90b7aec4) |
| <a id="u-656e1ded95"></a>L60 | const | `server` | 本地服务，端口随机，只监听本机。 |  |
| <a id="u-a02e008931"></a>L61 | 语句 | `Promise(fn)` | 等本地服务开始监听。 |  |
| <a id="u-0c6baaf487"></a>L61 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d002845317"></a>L62 | const | `profile` | 浏览器用的临时用户目录，结束时删掉。 |  |
| <a id="u-75f2a340a3"></a>L63 | const | `page` | 打开的测速页。 | → [`openPage`](#u-8c343bad1b) |
| <a id="u-3f90b7aec4"></a>L64–88 | 语句 | `try` | 等页面准备好后逐张测，打印各角度的耗时和色差，给了 `--shots` 就存截图；最后关浏览器、停服务、删临时目录。 | → [`untilReady`](#u-539e49fbf8) [`option`](#u-f0aa394475) [`cardOf`](#u-a05553ad48) [`total`](#u-9669ca3fea) |
| <a id="u-9669ca3fea"></a>L82 | 函数 | ↳ `total(side)` | 各角度耗时的合计。 | ← [`try`](#u-3f90b7aec4) |
| <a id="u-316d2f9952"></a>L82 | 回调 | 　↳ `rows.reduce(fn) callback(sum, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5d50c139e0"></a>L83 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |

### `tools/sync-farm.mjs` <a id="f-d3c24d9802"></a>

> 把农庄的规则引擎和数值表从服务端同步到网页端；加 `--check` 只检查，有没同步的就以 1 退出。

- 类型 js · 40 行 · 1,958 字节 · blob `5d79245a5c` · 解析：acorn (module) · 索引单元 20
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`test/farm-engine.test.mjs`](#f-03ffc72a11)、[`tools/code-style.mjs`](#f-3cfa920ff2)
- 引用：[`data/farm-catalog.json`](08-data.md#f-06002241b1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-965807473e"></a>L10 | `node:fs` | `fs` | 外部模块 |
| <a id="u-6fbf5a19e1"></a>L11 | `node:path` | `path` | 外部模块 |
| <a id="u-f0f259b325"></a>L12 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-02921bb706"></a>L14 | const | `root` | 仓库根目录，由本文件的位置推出。 |  |
| <a id="u-541dcb56e1"></a>L15 | const | `engineDir` | 服务端引擎目录 `app/farm-engine/`。 |  |
| <a id="u-31e020270d"></a>L16 | const | `farmDir` | 网页端农庄目录 `pass/farm/`。 |  |
| <a id="u-9496fb6486"></a>L17 | 函数 | `read(file)` | 读文件并统一成 LF 换行。 | ← [`dataJs`](#u-544bed75a9) [`targets`](#u-0061231cd6) [`stale`](#u-ebdbaf405e) |
| <a id="u-08f67b0303"></a>L19 | 注释 | `---------- 数值表 ----------` |  |  |
| <a id="u-544bed75a9"></a>L21–26 | 函数 | `dataJs(old)` | 把 `data/farm-catalog.json` 填进 `data.js` 的 `DATA` 那一段，其余代码不动。 | → [`read`](#u-9496fb6486)<br>← [`targets`](#u-0061231cd6) |
| <a id="u-6aae2c960a"></a>L28 | 注释 | `---------- 写文件 ----------` |  |  |
| <a id="u-ee4d4d1bd5"></a>L30 | const | `checkOnly` | 是否只检查不写。 |  |
| <a id="u-9eb9554fa6"></a>L31 | const | `dataFile` | 网页端数值表文件。 |  |
| <a id="u-0061231cd6"></a>L32–35 | const | `targets` | 所有要生成的文件和它们应有的内容。 | → [`read`](#u-9496fb6486) [`dataJs`](#u-544bed75a9) |
| <a id="u-f7268ace87"></a>L33 | 回调 | ↳ `fs.readdirSync(engineDir).map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-ebdbaf405e"></a>L36 | const | `stale` | 与应有内容不一致的文件。 | → [`read`](#u-9496fb6486) |
| <a id="u-e9e77610cc"></a>L36 | 回调 | ↳ `targets.filter(fn) callback([file, text])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7ca8d84670"></a>L37 | 语句 | `if (!checkOnly)` | 不是只检查时，把不一致的写进去。 |  |
| <a id="u-8336883f95"></a>L38 | 语句 | `for (… of stale)` | 列出不一致或已更新的文件。 |  |
| <a id="u-b5e1b8b059"></a>L39 | 语句 | `if (!stale.length)` | 全部一致时说一声。 |  |
| <a id="u-b1c84c99b2"></a>L40 | 语句 | `if (checkOnly && stale.length)` | 只检查且有不一致时以 1 退出。 |  |

