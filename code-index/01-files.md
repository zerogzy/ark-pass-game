# 文件清单

全部 7,691 个文件（提交 `9cb644cec2`（zerogzy/modes-base），加上 130 个文件的未提交改动）。

[← 返回索引首页](README.md)

## 按类别

| 类别 | 文件数 | 字节 | 文本行数 |
|---|---|---|---|
| 后端 app/ | 157 | 839,855 | 18,426 |
| 前端（不含素材） | 288 | 4,955,489 | 34,309 |
| 前端图片素材 | 6979 | 1,188,080,285 | 29,995 |
| 运行时数据 data/ | 4 | 390,555 | 7,647 |
| 数据库 sql/ | 5 | 19,166 | 480 |
| 部署 deploy/ | 3 | 5,609 | 187 |
| 设计脚本与数据 design/ | 126 | 179,149,031 | 90,780 |
| 设计用图片 | 45 | 69,866,522 | 0 |
| 仓库根元文件 | 84 | 702,623 | 11,126 |
| **合计** | **7691** | **1,444,009,135** | **192,950** |

## 非图片文件（逐个）

| 文件 | 类型 | 行数 | 字节 | 单元 | 小结 |
|---|---|---|---|---|---|
| [`.env.example`](10-deploy-meta.md#f-d4dae00d11) | env | 18 | 910 | 11 | 环境变量样例文件，对应服务器上的 `/etc/ark-game.env`（root 属主、权限 600，由 systemd 的 `EnvironmentFile` 加载）；共 11 个变量，股市和汇率以外的 8 个与 … |
| [`.gitignore`](10-deploy-meta.md#f-a5cc2925ca) | gitignore | 19 | 234 | 19 | Git 忽略规则，核心目的是不让线上数据和密钥进仓库：忽略 `node_modules/`、`*.log`、系统垃圾文件（`.DS_Store`、`Thumbs.db`）、`.env`、`*.pw`、所有 SQLite… |
| [`CLAUDE.md`](10-deploy-meta.md#f-2d5d10cfc5) | markdown | 34 | 2,522 | 3 | 给 Claude Code 的项目规则，每次会话自动加载。规定两件事：找代码、加功能之前先读 `code-index/` 索引再按位置核实源码，不凭印象；改了 `code-index/` 以外的任何文件，都要在同一次任… |
| [`NOTICE.md`](10-deploy-meta.md#f-392074a183) | markdown | 9 | 1,871 | 1 | 权利声明文件，共五条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；农庄的作物、食材、动物和鱼用 Z-Imag… |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | markdown | 353 | 24,888 | 22 | 项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 784 款通行证、卡面和界面用官方星级、四类卡在两个卡池的固定概率、大隐藏（6 星干员和阿米娅的精二，红色和白色棱彩各一张）怎么来… |
| [`TODO.md`](10-deploy-meta.md#f-b5b096f958) | markdown | 29 | 2,127 | 4 |  |
| [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | other | 30 | 1,336 | 1 | 安卓 APP 的清单：包名、权限、主题、网络安全规则、唯一的界面 `MainActivity` 和分享图片用的 `ShareProvider`。 |
| [`android/assets/offline.html`](10-deploy-meta.md#f-80750b0a06) | html | 21 | 1,162 | 22 | APP 内置的断网页，明暗跟随系统：主页面加载失败或服务器返回 5xx 时显示，「重新连接」按钮调用 `ArkApp.retry()` 重新打开首页。 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | js | 81 | 5,554 | 47 | 安卓 APP 打包脚本，不依赖 Gradle：传入游戏网址和签名文件，依次编译资源、Java 和 dex，对齐并签名，输出 `android/build/ark-pass-<版本名>.apk` 和发布用的 `relea… |
| [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | other | 7 | 562 | 1 | 安卓自适应桌面图标的底层：浅底、琥珀色斜面和深色斜线，前景是 `icon_front.webp`。由 `design/icon/make-icon.mjs` 生成。 |
| [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725) | other | 6 | 306 | 1 | 自适应桌面图标，由浅底和琥珀色斜面、德克萨斯面部特写的前景和单色剪影组成。 |
| [`android/res/values-night/app.xml`](10-deploy-meta.md#f-342f13911d) | other | 6 | 215 | 1 | 系统为深色时替换的底色、状态栏图标深浅和基础主题。 |
| [`android/res/values-v31/app.xml`](10-deploy-meta.md#f-6787c25368) | other | 12 | 668 | 1 | 安卓 12 及以上使用的主题：系统启动页只留纯色底，不放图标。 |
| [`android/res/values/app.xml`](10-deploy-meta.md#f-4df54152c2) | other | 17 | 904 | 1 | APP 的文字、浅色配色和默认主题。 |
| [`android/src/app/arkpass/MainActivity.java`](10-deploy-meta.md#f-ce7a1418fa) | other | 268 | 10,563 | 1 | 安卓外壳的唯一界面：用 WebView 打开打包时写入的游戏网址，处理系统栏留空与明暗、返回键、外部链接、断网页、登录 Cookie 保存、网页选图、图片分享与存相册，并把在线更新交给 `Updater`。 |
| [`android/src/app/arkpass/ShareProvider.java`](10-deploy-meta.md#f-ab6fbcb9a8) | other | 98 | 3,878 | 1 | 把网页传来的分享图交给系统分享面板，或存进相册。 |
| [`android/src/app/arkpass/Updater.java`](10-deploy-meta.md#f-bf98112844) | other | 152 | 5,888 | 1 | APP 的在线更新：引导授权、下载安装包、调起系统安装并回报结果。 |
| [`app/admin.js`](02-backend.md#f-fefad14ecf) | js | 100 | 3,978 | 10 | 运维用的命令行脚本（`node app/admin.js <子命令> [参数]`，也可用 `npm run admin --`），直接读写与服务端同一个 SQLite 库。七个子命令：`clear-profile` 清… |
| [`app/auth.js`](02-backend.md#f-e8a50a699f) | js | 414 | 15,481 | 30 | 服务端的账号与会话层：负责会话 Cookie 的写入/清除、按 Cookie 令牌查会话、游客存档与设备（`X-RI-Device` 头）的绑定校验，以及游客入场、登录、绑定邮箱注册、游客注销、登出、恢复码重置密码、签… |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf) | js | 136 | 5,829 | 33 | 卡池目录模块：模块加载时把 `data/catalog.json`（期 → 干员）展开成以 `<干员id>:<stage>` 为 key 的卡片元数据并推算分档，同时合并可选的 `data/card-assets.js… |
| [`app/config.js`](02-backend.md#f-ac5176d362) | js | 52 | 2,518 | 9 | 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、安装包发布目录、模拟股市与汇率开关）。模… |
| [`app/db.js`](02-backend.md#f-c18ecdc614) | js | 91 | 2,815 | 28 | SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 `sql/sqlite-schema.s… |
| [`app/dev.js`](02-backend.md#f-533c6ec596) | js | 95 | 3,995 | 28 | 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.nginx.conf` 一致，不用装 nginx… |
| [`app/draw.js`](02-backend.md#f-4d730287a9) | js | 363 | 15,726 | 37 | 抽卡与自动回收的服务端逻辑。导出 `draw`（`POST /api/draw`）和 `setAutoSell`（`POST /api/set_auto_sell`），以及管理命令用的 `givePass`（手动发卡）… |
| [`app/duel/ai.js`](02-backend.md#f-f4f068864b) | js | 135 | 5,167 | 24 | 九宫对弈的电脑：四档水平的搜索和打分，每次思考有步数和时间上限；看不见的牌只当成一张中等牌。 |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be) | js | 181 | 8,115 | 32 | 九宫对弈的擂台：挑对手和陪练、算双方积分、记守阵胜负、榜单、上赛季奖励。 |
| [`app/duel/builder.js`](02-backend.md#f-0b847ac357) | js | 31 | 1,442 | 13 | 按费用上限随机凑牌组，给今日对局的对手和擂台陪练用。 |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd) | js | 54 | 2,841 | 18 | 九宫对弈的组牌：检查五张牌能不能用，改三套牌组和守阵。 |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8) | js | 53 | 2,481 | 25 | 九宫对弈的对外入口：`registerDuel` 注册全部路由，`duelSummary` 给玩法列表提供一行状态。 |
| [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) | js | 146 | 7,933 | 30 | 九宫对弈的对手数据：12 位守擂人、按日期生成的今日对局、按赛季生成的擂台规约和陪练；后两种的水平和牌组按进度、积分分档。 |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4) | js | 156 | 5,957 | 34 | 一局对弈的开局、走步和给前端看的局面；对手盖着的牌只在这里过滤。 |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e) | js | 254 | 12,756 | 55 | 九宫对弈各接口的实现：大厅、组牌、开局、走棋、认输、结算发奖、重发处理和玩法列表的一行字。 |
| [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) | js | 81 | 2,954 | 28 | 九宫对弈的点数表和费用：由干员编号、星级、阶段、职业推出，启动时算好。 |
| [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) | js | 163 | 6,675 | 35 | 九宫对弈的棋盘规则，纯函数：落子、七条规约的翻面先后、撤回、计分和判胜负（张数一样看最后翻子）。 |
| [`app/duel/seed.js`](02-backend.md#f-8755817912) | js | 31 | 907 | 6 | 由字符串推出的固定随机数，以及随机取一个和打乱数组。 |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc) | js | 86 | 4,065 | 11 | 九宫对弈的存取：每人一行的存档、最近一局（没下完的 30 天作废）、每周一换赛季。 |
| [`app/duel/values.js`](02-backend.md#f-04ba689abb) | js | 93 | 3,061 | 17 | 九宫对弈的全部数值：费用、点数、借用牌、奖励、擂台积分、对手难度分档。 |
| [`app/errors.js`](02-backend.md#f-e9332ddcda) | js | 7 | 153 | 2 | 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`draw.js`、`showcase.js`、… |
| [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a) | js | 49 | 2,386 | 26 | 图录：记下一局里见过的牌、收藏品和敌人，拼出整本图录，没见过的不给内容。 |
| [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) | js | 64 | 2,893 | 25 | 远征的数值表：手牌和费用、每回合抽牌保底、干员强度倍率与生命、三层敌人倍率、束缚上限、休整回复、补给与价格、拿牌概率、计分和缘元。调平衡主要改这里。 |
| [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) | js | 104 | 5,182 | 10 |  |
| [`app/expedition/content/cards-room.js`](02-backend.md#f-4578f40d38) | js | 18 | 1,208 | 6 |  |
| [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) | js | 35 | 1,926 | 31 | 汇总全部牌，决定每位干员固定带哪三张、途中能掉哪些牌。 |
| [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) | js | 22 | 1,620 | 5 |  |
| [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) | js | 22 | 1,122 | 3 | 深度 1–8 的限制，逐级叠加。 |
| [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) | js | 103 | 9,134 | 7 | 三层共 16 种一般残响的动作与行动顺序，以及每层的遭遇组合。 |
| [`app/expedition/content/enemies-room.js`](02-backend.md#f-bed2bbb693) | js | 6 | 448 | 1 |  |
| [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) | js | 121 | 7,589 | 15 | 6 种强敌和 3 位首领，带阶段变化和独特机制。 |
| [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) | js | 13 | 718 | 7 | 把一般残响、强敌和首领整理成同一种结构并按代号索引。 |
| [`app/expedition/content/events-craft.js`](02-backend.md#f-e203d3e07f) | js | 215 | 8,755 | 67 |  |
| [`app/expedition/content/events-fates.js`](02-backend.md#f-f1b64068bd) | js | 343 | 12,004 | 80 |  |
| [`app/expedition/content/events-fights.js`](02-backend.md#f-6aec735c97) | js | 162 | 6,557 | 32 |  |
| [`app/expedition/content/events-games.js`](02-backend.md#f-df07cb0bb6) | js | 279 | 11,316 | 61 |  |
| [`app/expedition/content/events-paths.js`](02-backend.md#f-432c110bc6) | js | 267 | 9,127 | 47 |  |
| [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76) | js | 311 | 13,438 | 86 |  |
| [`app/expedition/content/events-story.js`](02-backend.md#f-30cf45ad75) | js | 241 | 10,514 | 80 |  |
| [`app/expedition/content/events-story2.js`](02-backend.md#f-981f9fbdf8) | js | 281 | 11,448 | 75 |  |
| [`app/expedition/content/events-visits.js`](02-backend.md#f-4064dfa6b7) | js | 93 | 3,430 | 25 |  |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) | js | 31 | 1,605 | 14 | 14 个际遇的情境、选项、得失和选后的一句话。 |
| [`app/expedition/content/fuse.js`](02-backend.md#f-939f649dd3) | js | 78 | 2,963 | 18 |  |
| [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) | js | 77 | 3,040 | 6 | 状态、职业、阵营、节点和牌种类的代号与中文名。 |
| [`app/expedition/content/links-b.js`](02-backend.md#f-6775119e70) | js | 43 | 3,381 | 5 |  |
| [`app/expedition/content/links.js`](02-backend.md#f-1973fdc5f1) | js | 34 | 1,756 | 5 |  |
| [`app/expedition/content/neutral.js`](02-backend.md#f-b58af194a4) | js | 27 | 2,165 | 2 |  |
| [`app/expedition/content/ops/bluep.js`](02-backend.md#f-70c45d6051) | js | 53 | 3,837 | 3 |  |
| [`app/expedition/content/ops/chen.js`](02-backend.md#f-50e34130cd) | js | 48 | 3,454 | 4 |  |
| [`app/expedition/content/ops/crow.js`](02-backend.md#f-a2c6aeae63) | js | 50 | 4,033 | 3 |  |
| [`app/expedition/content/ops/exusiai.js`](02-backend.md#f-bfd0b95178) | js | 54 | 3,693 | 3 |  |
| [`app/expedition/content/ops/heyak.js`](02-backend.md#f-404775b808) | js | 52 | 3,877 | 5 |  |
| [`app/expedition/content/ops/hoshiguma.js`](02-backend.md#f-5568a738ed) | js | 51 | 3,478 | 4 |  |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525) | js | 18 | 656 | 13 |  |
| [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) | js | 26 | 1,885 | 19 |  |
| [`app/expedition/content/ops/mlyss.js`](02-backend.md#f-cb470add3a) | js | 49 | 4,227 | 3 |  |
| [`app/expedition/content/ops/necras.js`](02-backend.md#f-882cd56e19) | js | 59 | 4,276 | 3 |  |
| [`app/expedition/content/ops/sbell.js`](02-backend.md#f-ab29231c29) | js | 60 | 4,604 | 6 |  |
| [`app/expedition/content/ops/surtr.js`](02-backend.md#f-f3b8c398f1) | js | 54 | 3,625 | 4 |  |
| [`app/expedition/content/ops/texas.js`](02-backend.md#f-70a40a5bee) | js | 54 | 3,984 | 2 |  |
| [`app/expedition/content/ops/w.js`](02-backend.md#f-a9b4bd9f23) | js | 45 | 3,338 | 3 |  |
| [`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2) | js | 74 | 5,081 | 5 |  |
| [`app/expedition/content/relics-boss.js`](02-backend.md#f-44375be1d2) | js | 17 | 1,745 | 3 |  |
| [`app/expedition/content/relics-front.js`](02-backend.md#f-073cf45ee5) | js | 54 | 4,075 | 12 |  |
| [`app/expedition/content/relics-middle.js`](02-backend.md#f-5f326a0239) | js | 51 | 3,848 | 12 |  |
| [`app/expedition/content/relics-room.js`](02-backend.md#f-37711bc8dc) | js | 5 | 402 | 1 |  |
| [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) | js | 122 | 8,230 | 24 | 收藏品数据：普通 32 件，首领三选一的 7 件。 |
| [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) | js | 6 | 400 | 8 |  |
| [`app/expedition/content/talks.js`](02-backend.md#f-2b40f2bd24) | js | 20 | 2,125 | 5 |  |
| [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27) | js | 20 | 725 | 7 |  |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) | js | 89 | 4,326 | 20 |  |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7) | js | 80 | 3,701 | 20 |  |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) | js | 345 | 13,233 | 53 | 一场战斗的流程：开战、玩家回合、出牌、敌人行动、换阶段和胜负判定。 |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c) | js | 107 | 6,651 | 50 | 小牌面的要点：由效果数据生成，写出代价、条件、持续、对象和次数。 |
| [`app/expedition/engine/chips.js`](02-backend.md#f-a527527fd6) | js | 15 | 652 | 4 |  |
| [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd) | js | 80 | 3,841 | 35 |  |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) | js | 285 | 12,289 | 51 | 效果结算：牌、敌人动作、收藏品共用的 `{ op, ... }` 在这里逐条执行并记录事件。 |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0) | js | 112 | 4,950 | 35 |  |
| [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) | js | 27 | 1,215 | 6 | 复制一场战斗，给预计伤害、预演敌人回合和模拟用的电脑玩家试着打。 |
| [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7) | js | 21 | 927 | 5 |  |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) | js | 180 | 7,615 | 47 |  |
| [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3) | js | 17 | 878 | 5 |  |
| [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) | js | 36 | 2,240 | 10 | 按传进来的局面算敌人下一步的动作和数字，和真正行动用同一套公式；给玩家看的由 `forecast` 预演得出。 |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) | js | 82 | 3,819 | 44 |  |
| [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) | js | 101 | 4,638 | 34 | 途中的收获：随机牌（同一位干员最多两张）、收藏品、行商进货和价格。 |
| [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) | js | 97 | 4,408 | 33 | 生成一层的分叉路线并给节点定类型。 |
| [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) | js | 61 | 3,775 | 17 |  |
| [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) | js | 9 | 483 | 3 |  |
| [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9) | js | 196 | 9,485 | 71 |  |
| [`app/expedition/engine/ops/chen.js`](02-backend.md#f-ae88ee7e1c) | js | 74 | 2,937 | 23 |  |
| [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd) | js | 107 | 3,586 | 27 |  |
| [`app/expedition/engine/ops/common.js`](02-backend.md#f-1e8a4ee25d) | js | 6 | 379 | 4 |  |
| [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973) | js | 250 | 12,104 | 80 |  |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87) | js | 116 | 5,421 | 39 |  |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f) | js | 301 | 15,502 | 115 |  |
| [`app/expedition/engine/ops/hold.js`](02-backend.md#f-7f6046c022) | js | 7 | 492 | 3 |  |
| [`app/expedition/engine/ops/hoshiguma.js`](02-backend.md#f-b888c18c5e) | js | 82 | 3,767 | 34 |  |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca) | js | 18 | 733 | 13 |  |
| [`app/expedition/engine/ops/load.js`](02-backend.md#f-9e4cd1bb9e) | js | 6 | 307 | 4 |  |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343) | js | 341 | 16,248 | 119 |  |
| [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e) | js | 270 | 12,919 | 98 |  |
| [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728) | js | 120 | 4,021 | 36 |  |
| [`app/expedition/engine/ops/sbell.js`](02-backend.md#f-c0f95b6fbf) | js | 232 | 11,980 | 85 |  |
| [`app/expedition/engine/ops/surtr.js`](02-backend.md#f-267d9e1b51) | js | 111 | 4,344 | 30 |  |
| [`app/expedition/engine/ops/texas.js`](02-backend.md#f-bdb1e8a092) | js | 33 | 1,317 | 13 |  |
| [`app/expedition/engine/ops/w.js`](02-backend.md#f-c8995d998d) | js | 153 | 7,366 | 49 |  |
| [`app/expedition/engine/outside.js`](02-backend.md#f-408fb75f19) | js | 38 | 1,478 | 11 |  |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) | js | 95 | 4,569 | 22 |  |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) | js | 58 | 3,086 | 31 |  |
| [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0) | js | 61 | 2,812 | 17 | 出牌前的预计伤害：复制战斗真打一遍，只取结果。 |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578) | js | 44 | 2,196 | 24 |  |
| [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) | js | 33 | 1,221 | 8 | 种子存在局里的随机数工具，同样的局面和动作结果一定相同。 |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) | js | 85 | 3,366 | 41 |  |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) | js | 108 | 4,781 | 23 |  |
| [`app/expedition/engine/rules.js`](02-backend.md#f-cda8f7bd00) | js | 2 | 250 | 1 |  |
| [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) | js | 109 | 4,825 | 54 | 战斗之外的效果（际遇选项、收藏品拿到时）及其得失说明。 |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) | js | 299 | 10,194 | 67 | 整局流程：开局、走节点、战斗奖励、行商、休整、际遇和结束；引擎对外的入口。 |
| [`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302) | js | 28 | 1,576 | 5 | 一局结束时按进度和深度计分，并把分数换算成缘元。 |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) | js | 93 | 4,176 | 37 |  |
| [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894) | js | 40 | 1,581 | 9 |  |
| [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) | js | 24 | 1,167 | 11 | 组队：队员数据、队伍加成、生命、补给和初始牌组。 |
| [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) | js | 4 | 202 | 2 |  |
| [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98) | js | 93 | 3,977 | 19 |  |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) | js | 282 | 13,302 | 69 | 由效果数据生成的文字：整句说明，以及小牌面上带代价、条件、持续和对象的要点。 |
| [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) | js | 49 | 2,354 | 20 |  |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) | js | 84 | 4,634 | 15 | 触发机制：收藏品、队伍加成、持续牌和敌人机制都挂在同一批时机上。 |
| [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) | js | 117 | 7,857 | 65 | 数值公式：精修、强度、修正、条件和伤害，结算、预计和说明共用。 |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) | js | 265 | 9,997 | 64 | 发给前端的公开局面；不含随机种子、抽牌顺序和没翻开的内容。 |
| [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57) | js | 69 | 3,147 | 22 |  |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144) | js | 114 | 5,344 | 46 | 不随局面变化的内容：图鉴、可带的干员、队伍核对和组队预览。 |
| [`app/expedition/index.js`](02-backend.md#f-dc8fba2760) | js | 27 | 1,191 | 15 | 注册全部 `POST /api/expedition/*` 路由（含图录），并提供入口上那句话的 `expeditionSummary`。 |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1) | js | 228 | 11,909 | 46 | 远征的存取：开局、执行动作、去重、结算发奖、进度、图录和周榜。 |
| [`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b) | js | 379 | 16,673 | 30 | 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools/sync-farm.mjs` 同步的相… |
| [`app/farm-engine/engine-inn.js`](02-backend.md#f-84177ca8d6) | js | 245 | 11,159 | 12 | 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-pond.js`](02-backend.md#f-08cf591515) | js | 156 | 6,720 | 18 | 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-ranch.js`](02-backend.md#f-17c9d52cc8) | js | 139 | 5,885 | 14 | 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415) | js | 818 | 32,947 | 82 | 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件，只用来算倒计时和加成。 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d) | js | 524 | 25,334 | 135 | 农庄的存取、好友和串门：在事务里读写 `players.state_json` 的 `farm` 字段以及 `friends`、`friend_requests` 表，载入 `farm-engine/` 的规则并把旧版… |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76) | js | 51 | 2,273 | 6 | 改存档的请求共用的幂等流程：同一个请求编号只执行一次。导出 `runIdempotent`，由 `draw.js` 和 `recycle.js` 使用。 |
| [`app/limits.js`](02-backend.md#f-5a5c51a8c6) | js | 32 | 1,093 | 3 | 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。`server.js`、`play/routes.js`、`due… |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) | js | 31 | 1,405 | 10 | 定期清理：过期的会话、用过或过期的找回码、七天前的抽卡去重记录、45 天前的玩法发奖次数。由 `app/server.js` 启动和停止。 |
| [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) | js | 250 | 10,731 | 33 | 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳上限小于维持保证金率、盈利封顶并锁定赔付… |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808) | js | 49 | 2,401 | 11 | 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 `refreshMacro` 调用。 |
| [`app/market-story.js`](02-backend.md#f-d7244098bc) | js | 159 | 7,016 | 32 | 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行情循环和快照接口里调用。 |
| [`app/market.js`](02-backend.md#f-e2b32bc91f) | js | 983 | 42,778 | 122 | 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最高赔付再接单，每周结算收割款，账目恒等式… |
| [`app/password.js`](02-backend.md#f-f02d9e2d0f) | js | 69 | 1,986 | 14 | 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`），不碰数据库。导出 `hashPass… |
| [`app/play/rewards.js`](02-backend.md#f-64c2f9da22) | js | 65 | 2,674 | 10 | 两个新玩法共用的发奖记账：每个玩法每个周期最多发几次，次数按玩家和设备各记一份，注销游客重开也不能重复领；也写着记账和待领奖励的两个期限。读写 `play_rewards` 表，由各玩法在自己的事务里调用。 |
| [`app/play/routes.js`](02-backend.md#f-d25a189084) | js | 44 | 1,510 | 10 | 两个新玩法共用的接口，目前只有首页「玩法」区的一行状态 `POST /api/play_summary`；各玩法的摘要函数接在 `SOURCES`，对弈和远征都已接上。 |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d) | js | 124 | 6,491 | 24 | 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clearProfile`、带内存缓存的批量取资… |
| [`app/recycle.js`](02-backend.md#f-1979374fe1) | js | 43 | 2,133 | 13 | 手动回收仓库里的重复卡：检查能不能收、按抽到时定下的单价入账。导出 `recycle`（`POST /api/recycle`）和纯计算的 `recycleFrom`；由 `server.js` 挂到路由上。 |
| [`app/release.js`](02-backend.md#f-39429b437c) | js | 38 | 1,547 | 7 | 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两条 GET 路由使用。 |
| [`app/server.js`](02-backend.md#f-75230ab44c) | js | 387 | 12,710 | 134 | 后端进程入口（`npm start`、systemd 的 `ark-game.service` 都执行 `node app/server.js`）：创建 Fastify 实例，装上自定义 JSON 解析器和统一响应头，… |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c) | js | 116 | 4,170 | 16 | 「展示通行证」功能：从玩家存档里选出要展示的一张实例（手动指定的 `state.showcase.instance_id`，否则自动取磨损最低的一张）并拼出对外展示数据。导出 `showcasePayload`、`se… |
| [`app/state.js`](02-backend.md#f-607e749407) | js | 46 | 1,550 | 9 | 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`applyDynamicState`（补上服务… |
| [`app/stubs.js`](02-backend.md#f-1b08db705e) | js | 72 | 1,604 | 7 | 为旧版客户端启动时会请求、但本服务尚未实现的只读功能（广播、系统库存、持仓脉冲、编号查询）提供结构完整的空响应，让界面能渲染空状态而不是因缺字段报错。导出 `emptyOverview`、`serialLookupRe… |
| [`app/util.js`](02-backend.md#f-232b5e880d) | js | 92 | 2,816 | 16 | 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shanghai（固定 UTC+8）计算日期串和下一次… |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | js | 95 | 4,336 | 17 | 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句写进玩家存档，同时记到设备表 `devi… |
| [`data/card-assets.json`](08-data.md#f-38644af639) | json | 6,374 | 212,646 | 7 | 卡片 key（`<干员id>:<stage>`）到卡面资源的映射，共 1062 条、多行格式化 JSON，为每张卡补上成品卡面 `face`、立绘 `art`、立绘类型 `artKind` 和预览序号 `preview… |
| [`data/catalog.json`](08-data.md#f-1ae6b22425) | json | 1 | 71,311 | 17 | 卡池目录的静态数据源：一个单行 JSON 数组，共 56 期、每期 7~9 名干员（合计 407 名，`id` 全局唯一），每名干员按 `editions` 展开成 1~2 张通行证，共 784 张；另有 278 张大… |
| [`data/farm-catalog.json`](08-data.md#f-06002241b1) | json | 1,271 | 23,782 | 257 | 农庄数值表：货品、品质、加工、作物、动物、鱼种、菜品、顾客、评级、等级门槛、庄务、季节天气、升级扩建、客栈、游商、通用配置和好友规则；由 `app/farm.js` 读取，`tools/sync-farm.mjs` 同… |
| [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | json | 1 | 82,816 | 730 | 新游客存档的模板（单行 JSON，约 83 KB，57 个顶层字段）：`app/state.js` 启动时读入为 `seedState`，`newGuestState()` 用 `structuredClone` 深拷… |
| [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | nginx | 108 | 3,588 | 15 | 生产环境的 nginx 站点配置，由 `deploy/bootstrap.sh` 安装为 `/etc/nginx/conf.d/ark-game.conf`。只有一个 `server` 块：监听 80 端口，以 `/o… |
| [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | ini | 20 | 382 | 3 | API 进程的 systemd 单元文件，由 `deploy/bootstrap.sh` 安装为 `/etc/systemd/system/ark-game.service` 并 `enable`。以 `arkgame… |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | shell | 59 | 1,639 | 11 | 一键部署脚本（可重复执行），在目标 Linux 服务器上以 root 运行 `sudo bash deploy/bootstrap.sh`，前提是完整仓库已放在 `/opt/ark-game`，且 Node.js、np… |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e) | python | 100 | 4,659 | 25 | 对位工具：把官方小队卡的半身像对到我们的立绘上，再在半身像里找脸，给 `make-bust.py` 定裁切框用，一般不单独运行。 |
| [`design/bust/fixes.json`](07-design-data.md#f-67c89ccf13) | json | 5 | 170 | 11 | 半身像的手动修正，键是「干员id_阶段」：`box` 直接给裁切框，`above` 给官方全身原图在立绘上的位置，用来补画布外被切掉的耳朵。 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481) | python | 170 | 8,155 | 34 | 给全体干员生成 384×512 的半身像，存到 `media/bust/`，对弈棋子和远征手牌都用它。先用 `align.py` 对位，再按脸的位置和大小统一构图，从高清立绘直接裁；对位结果记在 `spots.json… |
| [`design/bust/requirements.txt`](07-design-data.md#f-4eebe9715b) | text | 4 | 92 | 1 | 生成半身像用的 Python 依赖：numpy、Pillow 和 4.x 的 opencv（5 去掉了找脸用的分类器）。 |
| [`design/bust/spots.json`](07-design-data.md#f-93ba20fbbc) | json | 786 | 65,203 | 7 | 全部半身像的对位记录，由 `make-bust.py` 写入，有记录的不再下载和对位。键是「干员id_阶段」。 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3) | text | 32 | 1,456 | 1 | 随预览 ZIP `ark-pass-card-v6.1-previews.zip` 一起分发的简版中文说明（32 行纯文本），面向拿到压缩包的人而不是开发者。说明包内有什么（`cards/` 784 张 700×140… |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589) | markdown | 66 | 3,775 | 7 | `design/card3d-all/` 目录的开发者说明，标题为「v6.1 全卡面导出源文件（居中/全身修复）」，开头声明只是预览导出、未改动线上 `server/ui`、未部署。内容包括导出范围（784 张 = 5… |
| [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | binary | — | 94,371,840 | 1 | 预览合集 `ark-pass-card-v6.1-previews.zip` 按字节硬切出的第 1 分卷（94,371,840 字节 = 90 MiB），因为完整 ZIP 超过 GitHub 单文件 100 MB 限制… |
| [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | binary | — | 81,275,265 | 1 | 同一预览 ZIP 的第 2（最后）分卷，81,275,265 字节，包含后半部分卡面 JPEG 以及 ZIP 的中央目录和结尾记录，单独无法解压。与 `.part-00` 拼接后得到 175,647,105 字节的完整… |
| [`design/card3d-all/art-list.txt`](07-design-data.md#f-7ff3a37f97) | text | 535 | 12,242 | 1 | 卡面 2D 立绘文件名清单：535 行、每行一个 `{id}_{stage}.webp`，无重复，是 784 张卡去重后实际用到的素材文件集合。它与线上 `public/_v024/minigames/pass/med… |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | js | 22 | 931 | 15 | v6.1 全卡面导出流水线的第一步（一次性 Node ESM 脚本，顶层 await）。从运行中的通行证服务端 `${ARK_PASS_API_BASE}/api/catalog` 拉取图鉴，按 `issues` 的期… |
| [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | json | 6,374 | 212,646 | 7 | （与 `data/card-assets.json` 内容完全相同的副本。）卡片 key（`<干员id>:<stage>`）到卡面资源的映射，共 1062 条、多行格式化 JSON，为每张卡补上成品卡面 `face`、… |
| [`design/card3d-all/cards-print.json`](07-design-data.md#f-95590cf659) | json | 16,466 | 457,394 | 22 | 印刷图解析的遗留中间数据：784 项，前 17 个字段与 `cards-resolved.json` 逐项相同（`art`/`artKind` 仍是 full/portrait 原值），另加 `printArt`/`p… |
| [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | js（数据） | 1 | 368,133 | 22 | v6.1 当前使用的数据型 JS：单行把 784 张卡的数组赋给全局 `window.CARDS`，内容与 `cards-resolved-print.json` 相同，结构比 `cards-resolved.js` … |
| [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | json | 16,466 | 462,197 | 22 | 当前（v6.1）实际使用的卡面数据：在 `cards-resolved.json` 基础上把 `art`/`artKind` 换成源站 1:2 印刷图（`print` 534、`print-e2-fallback` 2… |
| [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | js（数据） | 1 | 274,960 | 20 | v6 历史素材方案的数据型 JS：单行把 784 张卡（56 期 × 14 张）的数组赋给全局 `window.CARDS`，内容与 `cards-resolved.json` 完全相同，由 `resolve-art.… |
| [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | json | 14,898 | 359,616 | 20 | 管线第二步产物：`resolve-art.mjs` 读 `cards.json`，对源站 `https://ark.rainfall.asia` 做 HEAD 探测，为每张卡补上 `serial`（数组下标 + 1）、… |
| [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | json | 12,546 | 257,341 | 17 | 卡面导出管线的第一步产物：`build-cards.mjs` 请求服务端 `GET /api/catalog`（基址取 `ARK_PASS_API_BASE`，默认 `http://127.0.0.1:3010`），按… |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2) | python | 22 | 1,087 | 9 | Python（Pillow）后处理脚本：把 `render-print-sheets.mjs` 截出的整期长图 `sheets/issue-NN.png` 按同名 `issue-NN.json` 里记录的卡片矩形（CS… |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639) | js | 32 | 1,899 | 23 | 把 `cards-resolved-print.json` 里引用的远程立绘批量下载到本地 `art-print/` 的一次性脚本：按 `art` URL 去重后用 32 个并发 worker 下载（120 秒超时、小… |
| [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) | css | 70 | 2,398 | 27 | 预览画廊页 `gallery.html` 的全部样式：深色主题变量、页头与筛选控件、自适应列数的卡面缩略图网格（1:2 比例图、hover 上浮描金边）、空状态，以及 `max-width: 700px` 的移动端断点… |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | html | 37 | 1,302 | 20 | 「通行证 v6 · 全卡面预览」页面骨架：页头（标题、计数行 `#countLabel`、搜索框 `#search` 与 `#issue`/`#stage`/`#rarity` 三个筛选下拉）加一个空的 `main#g… |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e) | js | 64 | 2,715 | 24 | 本地全卡面预览页 `gallery.html` 的脚本（普通 `<script>`，无导出）。从 `window.CARDS` 读取 784 张卡的数据，动态填充期数下拉，按搜索词/期数/阶段/品质筛选后把缩略图链接整… |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | python | 235 | 11,442 | 34 | 做卡的总入口：自动下载模型并按顺序调用 `make-cutout.py`、`make-figure.py`、`make-depth.py`、`make-people.py`、`make-stars.py`，最后用 `t… |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | python | 186 | 10,357 | 27 | 离线脚本：精一只有成品卡面，用它求出共用底图（存成 `e1-ground.png`），把人物抠成透明立绘写到 `media/card-art/`。人物识别用 anime-seg，可分几份同时跑；`--only-new`… |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | python | 96 | 4,928 | 19 | 离线脚本：用 Depth Anything V2 Small 给稀有及以上的卡面生成 196×392 的深度图，写到 `media/card-depth/`，文件名与立绘相同，可分几份同时跑；人物保持高度、旁边的背景缓… |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | python | 126 | 6,367 | 25 | 离线脚本：下载官方的精一全身立绘，按特征点对到成品卡面上人物的位置，换掉 `make-cutout.py` 抠出来的、没有腿脚的 `media/card-art/<id>_1.webp`，这样画面才能铺到卡底。也可以给… |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634) | python | 94 | 4,454 | 21 | 用 Real-ESRGAN 把立绘放大两倍，给「AI 超分」画质用。要显卡；做出来的图在 `media/card-hd/`，随仓库提交，已有的会跳过。 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | python | 137 | 12,080 | 18 | 离线脚本：用 SAM 2.1 按手工指定的点，重新抠 39 名 `make-stars.py` 自动认不准的干员，结果放进临时目录，要在 `make-stars.py` 之前运行。卡面位置和尺寸复用 `make-cut… |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | python | 334 | 18,572 | 40 | 离线脚本：把精一和精二成品卡面上的品质标换成官方星级的 1–6 颗星；再给每名 `core` 干员从精二卡面做出红色背景（人物从头到脚保持原色）和白色棱彩两种大隐藏，并更新两份 `card-assets.json`。卡… |
| [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | csv | 785 | 169,413 | 13 | `manifest.json` 的 CSV 版本，由 `render-cards.mjs` 同时写出：带 UTF-8 BOM，1 行表头加 784 行数据，12 列（`serial,issue,key,id,title… |
| [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | json | 10,978 | 318,284 | 15 | 784 张导出卡面的映射清单（2 空格缩进的 JSON 数组，每条 12 个字段：编号、期数、卡片 key、英文名、阶段、品质、图片文件名、素材 URL 与类型）。写出它的是 `render-cards.mjs` 的收… |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653) | js | 73 | 2,896 | 32 | `render-cards.mjs` 的并发「快速」变体：同样用 Playwright 逐期打开 `render.html?issue=N` 并把 `.render-card` 截成 JPEG 写入 `cards/`，… |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca) | js | 46 | 2,665 | 31 | v6.1 印刷版（1:2 print 素材、人物居中修复）卡面的并发导出脚本：读取 `cards-resolved-print.json`，按期打开 `render-print.html?issue=N`，把每期 14… |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f) | js | 49 | 2,870 | 34 | v6 卡面批量导出的「断点续跑」版：读取 `cards-resolved.json`（784 张，full/portrait 素材），按 `fileName` 逐张检查 `cards/` 下对应 JPEG 是否存在且大… |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | js | 93 | 3,990 | 37 | 「标准」全量卡面导出脚本（README 里的 `node render-cards.mjs`）：用 Playwright 无头 Chromium 按期顺序串行打开 `file://…/render.html?issue… |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315) | html | 15 | 515 | 15 | 「本地缓存渲染」变体导出页，结构与 `render.html` 相同，唯一区别是数据脚本换成 `./cards-render-local.js`。该数据文件在仓库中不存在，直接打开时 `window.CARDS` 未定… |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459) | html | 18 | 577 | 18 | v6.1「单行批量渲染」导出页：在 `render-print.html` 的基础上多一段内联样式把 `.render-grid` 改为 `flex-wrap: nowrap`，让一期 14 张卡排成一条横向长图。由 … |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6) | js | 26 | 1,486 | 20 | 印刷版卡面的「整期拼版」导出脚本：对 `cards-resolved-print.json` 中的每一期打开 `render-print-sheet.html?issue=N`（14 张卡单行不换行），整页截图为 `s… |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) | html | 15 | 510 | 15 | v6.1「居中修复」卡面导出页，结构与 `render.html` 相同，但数据脚本改为 `cards-resolved-print.js`：主图用源站 1:2 print 卡面图，`artKind` 为 `print… |
| [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) | css | 66 | 1,440 | 14 | 叠加在 `viewer.css`（v6 3D 查看器卡面样式）之上的平面导出覆盖样式，被四个 `render*.html` 页面引用。它解除查看器的全屏与溢出隐藏，把每张卡固定为 350×700px 的无 3D 变换卡… |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | html | 15 | 487 | 15 | 基础卡面导出页（标题「通行证 v6 · 全部卡面」）：`body.card-render` 内只有一个空的 `main#grid.render-grid`，加载 `viewer.css` + `render.css` … |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) | js | 83 | 3,464 | 18 | 卡面导出渲染页的共享脚本，被 `render.html`、`render-local.html`、`render-print.html`、`render-print-sheet.html` 四个页面引用（普通 `<sc… |
| [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | text | 4 | 48 | 1 | 做卡脚本的 Python 依赖清单，用 `pip install -r` 安装；网站运行时用不到。 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | js | 56 | 1,966 | 19 | 流水线第二步（README 称为“历史数据”）：读 `cards.json`，对每张卡用 HEAD 请求探测源站 `https://ark.rainfall.asia` 上的 full 立绘 / 精一 portrait… |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | js | 44 | 1,720 | 18 | 流水线第三步、v6.1“居中/全身修复”的核心：读 `cards-resolved.json`，把每张卡的主图换成源站 1:2 卡面印刷图 `print/<id>_<stage>.webp`；精一缺图时回退到同干员精二… |
| [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) | css | 1,021 | 33,463 | 268 | 3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容完全相同，是从那里复制来的 v6 卡面 CSS 源）：定义配色变量、虚化背景、顶栏、3D 舞台装饰、卡体 `.rig`/`.pas… |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc) | markdown | 54 | 3,897 | 6 | 3D 检视视觉提案的说明文档，开头声明状态为「仅设计稿 / mockup，未修改线上前端、未部署」。内容包括 v6 修订要点（主名改官方英文 `AMIYA`、卡面删除 `.front-wear`、纯黑 `#03070c… |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | html | 169 | 7,900 | 29 | 「通行证 3D 检视」v6 视觉提案的静态原型页，只引用同目录 `./viewer.css` 和 `./assets/` 下的样例图（`backdrop-desktop.png`、`backdrop-mobile.pn… |
| [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) | css | 1,021 | 33,463 | 268 | （与 `design/card3d-all/viewer.css` 内容完全相同的副本。）3D 检视原型的全部样式（与 `design/card3d/viewer.css` 内容完全相同，是从那里复制来的 v6 卡面 … |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607) | markdown | 45 | 2,548 | 5 |  |
| [`design/cards/arts.json`](07-design-data.md#f-b9de90548b) | json | 47 | 2,532 | 3 |  |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1) | python | 170 | 7,705 | 26 |  |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108) | js | 38 | 1,745 | 23 |  |
| [`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6) | python | 260 | 12,733 | 32 |  |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b) | js | 73 | 3,288 | 24 |  |
| [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f) | python | 176 | 8,645 | 21 |  |
| [`design/cards/poses.json`](07-design-data.md#f-0262de9d78) | json | 135 | 11,000 | 9 |  |
| [`design/cards/recipes/any.json`](07-design-data.md#f-addf0c71c9) | json | 23 | 4,625 | 31 |  |
| [`design/cards/recipes/bluep.json`](07-design-data.md#f-f55d65c841) | json | 23 | 5,091 | 33 |  |
| [`design/cards/recipes/chen.json`](07-design-data.md#f-bc65b9a43d) | json | 23 | 3,777 | 28 |  |
| [`design/cards/recipes/crow.json`](07-design-data.md#f-3962838e10) | json | 22 | 4,575 | 37 |  |
| [`design/cards/recipes/exusiai.json`](07-design-data.md#f-1430b4e775) | json | 24 | 5,190 | 28 |  |
| [`design/cards/recipes/foe.json`](07-design-data.md#f-74b28932f1) | json | 10 | 2,024 | 102 |  |
| [`design/cards/recipes/heyak.json`](07-design-data.md#f-7f82978037) | json | 22 | 5,281 | 41 |  |
| [`design/cards/recipes/hoshiguma.json`](07-design-data.md#f-10468ee444) | json | 23 | 4,182 | 31 |  |
| [`design/cards/recipes/link.json`](07-design-data.md#f-50199ad041) | json | 26 | 7,103 | 34 |  |
| [`design/cards/recipes/mlyss.json`](07-design-data.md#f-d742f6f4f0) | json | 22 | 5,119 | 38 |  |
| [`design/cards/recipes/necras.json`](07-design-data.md#f-9e9748c3f2) | json | 22 | 4,507 | 31 |  |
| [`design/cards/recipes/sbell.json`](07-design-data.md#f-4ff740dc68) | json | 23 | 4,369 | 35 |  |
| [`design/cards/recipes/surtr.json`](07-design-data.md#f-6ac6622cd8) | json | 23 | 3,835 | 27 |  |
| [`design/cards/recipes/texas.json`](07-design-data.md#f-acf08d2834) | json | 26 | 4,382 | 30 |  |
| [`design/cards/recipes/w.json`](07-design-data.md#f-55e9c99ebb) | json | 23 | 3,521 | 26 |  |
| [`design/farm/cut-art.py`](06-design-code.md#f-123440f382) | python | 75 | 3,368 | 16 | 给 `draw-art.py` 画的农庄图抠底、裁切、统一大小，存成 WebP。 |
| [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c) | python | 143 | 8,576 | 18 | 用 Z-Image-Turbo 画农庄的作物、植株、产物、动物和鱼，所有描述都在这里。 |
| [`design/icon/make-face.py`](06-design-code.md#f-cf0edae3f3) | python | 65 | 2,292 | 17 | 做图标用的人像：从德克萨斯的精二立绘裁出头和肩膀，放大 4 倍再抠掉背景，写成 `texas.webp`。只在换人像时手动运行，需要另下两个 ONNX 模型。 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | js | 107 | 6,229 | 28 | 图标的唯一定义：德克萨斯的面部特写，浅底加琥珀色斜带，带黑边的大字直接压在人物身上。运行一次就重新生成网页的 `favicon.png`、`face.webp`、三张 PNG 图标和安卓的底层、前景、单色三个文件；位图… |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a) | python | 45 | 2,041 | 13 | 把入场画面的大标题转成矢量轮廓，写进 `intro-title.js`；需要 fonttools 和思源黑体的可变字体。 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb) | markdown | 13 | 894 | 1 |  |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67) | python | 111 | 5,168 | 17 |  |
| [`design/icons/chips.py`](06-design-code.md#f-d392585357) | python | 137 | 4,593 | 25 |  |
| [`design/icons/icons.json`](07-design-data.md#f-63c356f954) | json | 143 | 4,710 | 27 |  |
| [`design/icons/mask.json`](07-design-data.md#f-ebb5c3db44) | json | 21 | 875 | 13 |  |
| [`design/icons/touch.py`](06-design-code.md#f-8ffb0a09e5) | python | 32 | 1,490 | 7 |  |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540) | python | 46 | 1,912 | 15 | 裁出残响远征标题字体的脚本：收集会用到的字，从思源黑体里裁出粗体子集。 |
| [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6) | python | 63 | 2,937 | 21 | 从 `media/card-hd` 的精一立绘裁出首页两张海报的人物和轮播用的两人同框图，按首页露出的范围和屏幕倍率各存一张到 `media/play/home/`，另存远征大厅用的整张海报。换人或改构图时改 `POS… |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2) | markdown | 22 | 1,318 | 2 |  |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09) | python | 65 | 2,893 | 13 |  |
| [`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2) | js | 310 | 12,936 | 47 |  |
| [`design/props/gear.js`](06-design-code.md#f-6fa7152dff) | js | 244 | 12,561 | 28 |  |
| [`design/props/keepsakes.js`](06-design-code.md#f-689a888eaa) | js | 259 | 13,107 | 38 |  |
| [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) | js | 136 | 5,610 | 32 |  |
| [`design/props/official.json`](07-design-data.md#f-7b9e1f3a8a) | json | 9 | 238 | 9 |  |
| [`design/props/page.html`](06-design-code.md#f-130ff5724a) | html | 11 | 303 | 11 |  |
| [`design/props/page.js`](06-design-code.md#f-eba893d339) | js | 73 | 3,374 | 28 |  |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4) | js | 56 | 2,315 | 17 |  |
| [`design/props/rooms-a.js`](06-design-code.md#f-c56615c310) | js | 225 | 10,176 | 38 |  |
| [`design/props/rooms-b.js`](06-design-code.md#f-a2f8e5b5f8) | js | 345 | 14,969 | 69 |  |
| [`design/props/rooms-c.js`](06-design-code.md#f-1d591464a8) | js | 96 | 4,958 | 15 |  |
| [`design/props/shadow.py`](06-design-code.md#f-52a2cccf63) | python | 54 | 2,498 | 11 |  |
| [`design/props/sheet.py`](06-design-code.md#f-9c23037375) | python | 17 | 709 | 11 |  |
| [`design/props/trinkets.js`](06-design-code.md#f-f34c8c6b53) | js | 295 | 14,585 | 39 |  |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686) | python | 86 | 3,294 | 17 |  |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80) | python | 66 | 2,760 | 13 |  |
| [`design/scenes/bosses.json`](07-design-data.md#f-da2966d367) | json | 8 | 263 | 8 |  |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559) | python | 65 | 2,890 | 13 |  |
| [`design/scenes/fields.json`](07-design-data.md#f-6bc40b46e2) | json | 14 | 938 | 50 |  |
| [`design/scenes/scenes.json`](07-design-data.md#f-be198ba106) | json | 95 | 3,122 | 20 |  |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30) | markdown | 54 | 3,359 | 7 |  |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c) | js | 97 | 4,958 | 29 |  |
| [`design/units/bytes.mjs`](06-design-code.md#f-59b02179b5) | js | 53 | 1,708 | 10 |  |
| [`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6) | js | 272 | 11,358 | 56 |  |
| [`design/units/face.json`](07-design-data.md#f-0e6bb6dab3) | json | 19 | 809 | 33 |  |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc) | python | 48 | 1,972 | 12 |  |
| [`design/units/faces.json`](07-design-data.md#f-178ca0c435) | json | 52 | 5,098 | 9 |  |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b) | js | 77 | 3,335 | 25 |  |
| [`design/units/moves.json`](07-design-data.md#f-9909ef3fb0) | json | 93 | 5,118 | 56 |  |
| [`design/units/moves.mjs`](06-design-code.md#f-3645087bd9) | js | 30 | 1,628 | 11 |  |
| [`design/units/roster.json`](07-design-data.md#f-cce9ea1f3f) | json | 83 | 2,891 | 33 |  |
| [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f) | js | 12 | 630 | 5 |  |
| [`design/units/sample.mjs`](06-design-code.md#f-5f89cc4c25) | js | 116 | 5,531 | 17 |  |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa) | js | 86 | 3,542 | 20 |  |
| [`design/units/spine.mjs`](06-design-code.md#f-0666531aca) | js | 31 | 1,504 | 10 |  |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49) | html | 83 | 3,060 | 28 |  |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | js | 56 | 2,367 | 17 |  |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536) | python | 151 | 6,754 | 22 |  |
| [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | json | 1,080 | 38,891 | 120 | npm 自动生成的依赖锁文件（`lockfileVersion` 3，1080 行），把 `package.json` 的两个直接依赖连同全部传递依赖锁定到确定版本和完整性哈希，共 85 个包条目，全部来自 `regi… |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7) | json | 19 | 380 | 16 | 服务端的 npm 清单：包名 `ark-game-server`、版本 `0.1.0`、`private`、ES Module（`type` 为 `module`）、要求 Node `>=20 <24`。有四个脚本 `… |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | js | 1,927 | 77,635 | 262 | 「缘缘庄通行证」抽卡小游戏的前端主脚本（ES module），由 `public/_v024/minigames/pass/index.html` 末尾的 `<script type="module" src="./a… |
| [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) | js | 25 | 931 | 4 | 头像组件：有上传就用图片，否则显示一个字，没有名字时显示徽记。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`market.js`、`sh… |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | js | 602 | 25,228 | 70 | 包装盒的印刷面，全部用 canvas 现画。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒墙图和 `raysUrl`，以及给 `card-face.js`、`card-wor… |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | js | 83 | 3,965 | 15 | 卡面右上角的品质标：`badgeArt` 按官方星级画几颗星、圆角框和底板，大小和位置照印在卡面上的来、颜色更亮，单独一层，由 `pass-letters.js` 的着色器做成立体的；另外记下旧品质标要抹掉的地方（`P… |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) | js | 59 | 2,477 | 15 | 卡面图：把图铺成 700×1400 的画布（`spread`、`readFace`、`readBitmap`，`fetchEarly` 提前取图），读卡的正面（`passFront`），并记下成品卡面上文字栏的位置 `… |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) | js | 221 | 10,330 | 25 | 把成品卡面拆开：去掉文字栏，抹掉印的字、星星和卡顶左侧的小字，画面铺到卡底。`passLayers` 给所有的卡用，要前后错开的再分成立绘、底、边框和深度图几层；`wholeFace` 合成不错开的一整张；`passP… |
| [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) | css | 142 | 11,161 | 106 | 通行证检视器样式表（`.cv` 前缀），由 `index.html` 和 `showcase.html` 用 `<link>` 引入。全屏深色展台（大隐藏另有自己的底色）、准备立体画面时先弹出来的垫图、圆形按钮、工具条… |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | js | 327 | 15,123 | 60 | 通行证检视器：仓库、图鉴、抽卡结果和公开展示页共用。先弹出一张带扫光的垫图，检视舞台 `pass-inspect.js` 和备贴图的 `pass-press.js` 在后台备好后淡入接上，画面丢失时重摆一次，失败时用平… |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | js | 200 | 10,617 | 20 | 卡面上的字：`splitBar` 从成品卡面上拆出原字，`typeset` 用字体在 `FINE` 倍大的画布上重新排一遍（卡底的放大，卡顶和左侧的照原样），按 `GROUPS` 分成七块，`rubbed` 抹掉原字，… |
| [`public/_v024/minigames/pass/coin.svg`](04-frontend-html.md#f-837682bcdb) | svg | 12 | 1,245 | 1 | 缘元图标，圆形方孔的金币，主页和农庄共用。 |
| [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) | js | 28 | 912 | 1 | 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showcase.js` 都用它。 |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558) | js | 57 | 1,864 | 6 | 抽卡页待机盒子的脚本（ES module），导出 `createDrawStage`，由 `app.js` 在 `boot()` 中用 `#drawBox` 创建。先垫一张 `box-art.js` 画的平面盒面，再按… |
| [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) | css | 172 | 10,188 | 119 | 抽卡页的样式，由 `index.html` 在 `ui.css` 之后、`reveal.css` 之前加载：卡池按钮、待机盒子与说明、本池卡面、次要入口、抽卡按钮、结果面板和抽卡确认框，以及平板、手机、矮屏和横屏的布局… |
| [`public/_v024/minigames/pass/duel/css/deck.css`](05-frontend-css.md#f-adc9df6746) | css | 86 | 4,821 | 48 | 九宫对弈牌组页的样式：牌组面板、五个位置、费用条、筛选按钮和牌的网格。 |
| [`public/_v024/minigames/pass/duel/css/match.css`](05-frontend-css.md#f-2d5e01e200) | css | 222 | 11,984 | 126 | 全屏对局和结算的样式：手机竖排、电脑和横屏左右排，棋盘、手牌、比分条、大字和结算卡。 |
| [`public/_v024/minigames/pass/duel/css/pages.css`](05-frontend-css.md#f-b78b3eb230) | css | 155 | 8,130 | 108 | 九宫对弈首页、擂台、榜单、规则和开打前弹层的样式。 |
| [`public/_v024/minigames/pass/duel/css/piece.css`](05-frontend-css.md#f-f89de94bc9) | css | 126 | 4,644 | 43 | 一张牌的样式，手牌、棋子、牌组和小牌共用；还有双方颜色和切换小按钮。 |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992) | html | 71 | 3,947 | 52 | 九宫对弈的网页：顶栏、骨架和底部导航的外壳，加载四份样式、预取全部脚本，入口是 `js/app.js`。平时由主站的 `play-frame.js` 嵌着显示，也能单独打开。 |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409) | js | 90 | 3,536 | 33 | 九宫对弈的入口：四个页面的切换和点击分发，取大厅数据，第一次来先走引导。 |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea) | js | 115 | 5,379 | 29 | 擂台页：积分海报、上赛季奖励、三位对手和自己的守阵。 |
| [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) | js | 59 | 2,973 | 22 | 自动组牌：在费用内挑五位不同干员，总点数高且四个方向都有大数。纯计算，测试直接引用。 |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) | js | 80 | 3,396 | 23 | 对弈前端的数据：牌表、干员资料、大厅内容、拥有的卡，以及记在本机的小事。 |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6) | js | 270 | 10,427 | 70 | 牌组页：三套牌切换、五个位置、费用条、筛选排序、自动组牌、守阵；凑满五张自动保存。 |
| [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64) | js | 89 | 4,731 | 27 | 对局首页：没下完的一局、主位海报（新玩家是下一位守擂人，之后是今日对局）和四章守擂人。 |
| [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30) | js | 95 | 3,517 | 20 | 第一次进来的引导：一盘摆好的残局，三步下完，不连服务器。 |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43) | js | 155 | 6,184 | 29 | 规则弹层：每条规约配一块小棋盘，循环演示；电脑上多一段键盘说明。 |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) | js | 335 | 12,109 | 65 | 一局对弈的流程：选牌预览、本地先演、发请求、演对手、校准、重试、认输和收尾。 |
| [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) | js | 52 | 2,692 | 14 | 一张牌的 HTML 和就地更新，手牌、棋子、牌组、头像和地形小棋盘共用。 |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec) | js | 154 | 6,244 | 19 | 对局的操作：点选、拖动、悬停预览和键盘，只判断意图，由 `match.js` 决定能不能做。 |
| [`public/_v024/minigames/pass/duel/js/rank.js`](03-frontend-js.md#f-4c0cbca9ca) | js | 61 | 2,446 | 12 | 榜单页：本周前 50 名，自己那一行贴在底部。 |
| [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae) | js | 81 | 4,022 | 14 | 结算画面：胜负大字、比分、怎么赢的、台词、到账和去向按钮。 |
| [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a) | js | 97 | 4,588 | 28 | 棋盘规则的前端版：预览和先演自己那一步用，结果和 `app/duel/rules.js` 一致。 |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265) | js | 141 | 6,545 | 23 | 对局里的动画：发牌、落子、翻面、大字、比分拉锯和点数跳动，只动 transform、scale 和 opacity。 |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f) | js | 104 | 5,787 | 23 | 对局画面的静态部分：骨架、手牌、棋盘、比分、提示条和按局面校准。 |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923) | js | 174 | 7,928 | 46 | 开打前的弹层，以及开局、接着下、下完以后的去处和给新玩家的指引。 |
| [`public/_v024/minigames/pass/expedition/css/band.css`](05-frontend-css.md#f-f14b00ad3a) | css | 37 | 4,699 | 37 |  |
| [`public/_v024/minigames/pass/expedition/css/battle-fx.css`](05-frontend-css.md#f-303b6b645f) | css | 84 | 6,678 | 71 | 战斗里会动的东西：瞄准、伤害预告、指向线、跳数字、爆点、横幅、碎片和引导。 |
| [`public/_v024/minigames/pass/expedition/css/battle.css`](05-frontend-css.md#f-afced17b5e) | css | 207 | 17,743 | 182 | 战斗画面的布局：背景、敌人、血条和状态、我方、手牌，以及矮屏的调整。 |
| [`public/_v024/minigames/pass/expedition/css/card.css`](05-frontend-css.md#f-7e9453b4ae) | css | 117 | 5,655 | 59 | 牌面样式：干员图、文字区、要点和整句的切换、专属和精修的样子。 |
| [`public/_v024/minigames/pass/expedition/css/event.css`](05-frontend-css.md#f-d5f60668eb) | css | 155 | 11,448 | 145 |  |
| [`public/_v024/minigames/pass/expedition/css/fates.css`](05-frontend-css.md#f-8077d082c0) | css | 121 | 9,297 | 117 |  |
| [`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa) | css | 123 | 5,876 | 60 | 远征自己的外框：标题字体、颜色、局内常驻条、底部操作条、说明气泡和弹层零件。 |
| [`public/_v024/minigames/pass/expedition/css/games-two.css`](05-frontend-css.md#f-676cfeee93) | css | 117 | 11,270 | 118 |  |
| [`public/_v024/minigames/pass/expedition/css/games.css`](05-frontend-css.md#f-3e11bfb1f7) | css | 159 | 13,665 | 149 |  |
| [`public/_v024/minigames/pass/expedition/css/library.css`](05-frontend-css.md#f-79f8dc3251) | css | 40 | 3,099 | 34 | 图录的分类切换和格子，以及榜单行的样式。 |
| [`public/_v024/minigames/pass/expedition/css/lobby.css`](05-frontend-css.md#f-bece14dc21) | css | 66 | 4,418 | 44 | 大厅的海报、深度和队伍，以及结算页的样式。 |
| [`public/_v024/minigames/pass/expedition/css/loot.css`](05-frontend-css.md#f-5a8f29141c) | css | 78 | 7,147 | 80 |  |
| [`public/_v024/minigames/pass/expedition/css/map.css`](05-frontend-css.md#f-037b72ff20) | css | 101 | 6,122 | 49 | 路线图的样式：首领海报、连线和节点。 |
| [`public/_v024/minigames/pass/expedition/css/more.css`](05-frontend-css.md#f-22f47137bc) | css | 208 | 19,095 | 212 |  |
| [`public/_v024/minigames/pass/expedition/css/rooms.css`](05-frontend-css.md#f-d9aa573b69) | css | 62 | 5,174 | 57 | 行商、休整、际遇和战斗奖励页的样式。 |
| [`public/_v024/minigames/pass/expedition/css/run.css`](05-frontend-css.md#f-107ea84fa7) | css | 93 | 5,261 | 55 |  |
| [`public/_v024/minigames/pass/expedition/css/set.css`](05-frontend-css.md#f-d9128202e5) | css | 72 | 5,941 | 51 |  |
| [`public/_v024/minigames/pass/expedition/css/squad.css`](05-frontend-css.md#f-375f492232) | css | 68 | 5,297 | 53 | 编队页的样式：台上四位、带来的牌、合计、筛选条和干员网格。 |
| [`public/_v024/minigames/pass/expedition/css/tales-two.css`](05-frontend-css.md#f-9b754c1775) | css | 142 | 14,760 | 142 |  |
| [`public/_v024/minigames/pass/expedition/css/tales.css`](05-frontend-css.md#f-aa11468bc9) | css | 177 | 19,488 | 175 |  |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f) | html | 144 | 8,819 | 121 | 残响远征的网页骨架：顶栏、局内常驻条、主区域、战斗区、底部操作条、特效层和分页条，内容由 `js/app.js` 起头画。平时由主站的 `play-frame.js` 嵌着显示，也能单独打开。 |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c) | js | 201 | 6,536 | 56 | 远征页面的入口：管大厅、编队、局内之间的切换、返回键、发动作，以及进来和回来时的刷新。 |
| [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) | js | 38 | 1,864 | 12 | 干员图片的地址、三层首领名单和图片加载缓存。 |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653) | js | 102 | 4,769 | 30 |  |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e) | js | 389 | 15,473 | 76 | 战斗画面：搭起各部分，处理点击、键盘和选牌，发动作并按服务器局面校准。 |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5) | js | 130 | 5,935 | 35 | 战斗里我方血条、费用、牌堆和结束回合按钮的画法和小动画。 |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379) | js | 90 | 6,745 | 37 |  |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1) | js | 130 | 10,925 | 50 |  |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f) | js | 119 | 8,960 | 47 |  |
| [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd) | js | 63 | 4,441 | 30 |  |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f) | js | 23 | 1,272 | 11 |  |
| [`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135) | js | 70 | 5,475 | 4 |  |
| [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) | js | 51 | 3,378 | 15 | 牌面的 HTML，手牌、奖励、货架和图录共用。 |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868) | js | 255 | 11,180 | 60 |  |
| [`public/_v024/minigames/pass/expedition/js/chest.js`](03-frontend-js.md#f-24c8738661) | js | 10 | 655 | 4 |  |
| [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384) | js | 47 | 1,814 | 8 | 第一场战斗的四步引导，每台设备只出现一次。 |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e) | js | 221 | 10,887 | 76 |  |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e) | js | 187 | 8,890 | 54 |  |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a) | js | 43 | 2,179 | 13 |  |
| [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385) | js | 16 | 853 | 5 |  |
| [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) | js | 115 | 4,867 | 32 |  |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca) | js | 148 | 7,349 | 39 | 一名敌人：立绘、血条、意图、状态和它的全部动画。 |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) | js | 147 | 6,504 | 27 | 战斗特效的零件：动画封装、位置缓存、跳数字、爆点、晃动、飞牌和横幅。 |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab) | js | 99 | 5,039 | 39 |  |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9) | js | 306 | 11,949 | 41 | 手牌区：扇形排列、放大、滑动、拖拽瞄准和选牌的手势。 |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7) | js | 128 | 5,637 | 31 | 局内顶部常驻条（生命、补给、收藏品、牌组）和菜单，菜单里能放弃这一局。 |
| [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) | js | 83 | 7,816 | 3 | 远征自己的线条图标，没有的名字转用外壳的图标。 |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc) | js | 114 | 5,777 | 47 | 图录和榜单两个分页：画格子、点开详情、列出本周名次。 |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c) | js | 120 | 5,548 | 31 | 大厅分页：海报、深度、队伍和出发。 |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc) | js | 124 | 6,175 | 45 | 路线图：节点位置、连线和走一步。 |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4) | js | 63 | 2,448 | 14 |  |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef) | js | 87 | 5,087 | 33 |  |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2) | js | 91 | 4,448 | 32 | 战斗后的奖励页：拿牌或拿收藏品。 |
| [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) | js | 30 | 1,783 | 10 |  |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d) | js | 100 | 4,111 | 27 |  |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7) | js | 360 | 11,207 | 67 | 战斗事件播放器：把服务器返回的事件一件件演出来。 |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1) | js | 73 | 4,063 | 24 | 结算页：得分明细、奖励和再来一次。 |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1) | js | 155 | 7,795 | 54 | 行商、休整和际遇三种房间的页面和操作。 |
| [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56) | js | 30 | 1,169 | 12 | 能带的干员名单、上次的队伍和自动编队。 |
| [`public/_v024/minigames/pass/expedition/js/rules.js`](03-frontend-js.md#f-c8b1615f5c) | js | 22 | 1,167 | 5 | 规则弹层：几条图标加一句话的说明，电脑上另有键盘操作。 |
| [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9) | js | 38 | 2,411 | 6 |  |
| [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55) | js | 22 | 1,222 | 8 | 房间顶部的场景图：谁在场、什么颜色、什么姿势。 |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1) | js | 171 | 6,888 | 55 | 编队页：台上四位、可选干员、筛选和开局。 |
| [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) | js | 81 | 4,566 | 21 |  |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) | js | 91 | 3,081 | 13 | 页面共用的状态和远征接口：取总览、开局、执行动作、错误提示和快速战斗开关。 |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8) | js | 253 | 14,210 | 76 |  |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f) | js | 97 | 4,968 | 22 |  |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53) | js | 195 | 10,773 | 58 |  |
| [`public/_v024/minigames/pass/expedition/js/things.js`](03-frontend-js.md#f-3644d2a7ff) | js | 18 | 1,070 | 7 |  |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) | js | 61 | 3,413 | 22 |  |
| [`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99) | js | 37 | 1,522 | 8 | 点状态、加成时弹出的说明气泡，再点或点别处收起。 |
| [`public/_v024/minigames/pass/expedition/js/units/actor.js`](03-frontend-js.md#f-7378c32a25) | js | 145 | 4,657 | 26 |  |
| [`public/_v024/minigames/pass/expedition/js/units/cut.js`](03-frontend-js.md#f-d773941a3d) | js | 54 | 2,218 | 11 |  |
| [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](03-frontend-js.md#f-0757b42886) | js | 60 | 2,479 | 9 |  |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f) | js | 311 | 10,662 | 59 |  |
| [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](03-frontend-js.md#f-d05409bde8) | js | 121 | 4,031 | 14 |  |
| [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) | js | 184 | 6,755 | 29 |  |
| [`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994) | js | 201 | 8,235 | 25 |  |
| [`public/_v024/minigames/pass/expedition/js/units/plain.js`](03-frontend-js.md#f-07990e1ada) | js | 27 | 1,049 | 4 |  |
| [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce) | js | 158 | 5,948 | 17 |  |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) | js | 172 | 7,203 | 47 | 看牌、挑牌、确认买牌和收藏品列表这些弹层。 |
| [`public/_v024/minigames/pass/expedition/js/words.js`](03-frontend-js.md#f-18ee88e9f8) | js | 26 | 1,469 | 8 | 牌面上的字怎么写：整句说明、要点里的数字，以及变过的数字的颜色。 |
| [`public/_v024/minigames/pass/farm/css/frame.css`](05-frontend-css.md#f-8d7306e5d2) | css | 266 | 9,696 | 116 | 农庄外框：顶栏、导航、滚动区、按钮、提示和响应式布局，配色和字体来自主站的 `theme.css`。 |
| [`public/_v024/minigames/pass/farm/css/pages.css`](05-frontend-css.md#f-ab212943ff) | css | 132 | 9,517 | 121 | 农庄各页自己的样式：总览的产业卡和庄务、加工台的流水线、客栈的客人和菜单、好友。 |
| [`public/_v024/minigames/pass/farm/css/parts.css`](05-frontend-css.md#f-31f1da38ff) | css | 217 | 13,153 | 166 | 农庄各页共用的零件：海报、面板、标签、进度条、选择条、格子卡、列表行和升级面板。 |
| [`public/_v024/minigames/pass/farm/css/sheets.css`](05-frontend-css.md#f-4d800814a5) | css | 44 | 3,631 | 41 | 农庄的弹层：仓库、收件箱和玩法手册。 |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149) | html | 149 | 8,204 | 66 | 农庄页的骨架：先定明暗主题，再放顶栏、正文、导航和弹层容器，按顺序加载样式、数值、规则引擎和各页脚本。 |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) | js | 734 | 27,373 | 99 | 农庄页的主程序：登录与接口、换页、弹窗、按钮操作、好友串门、定时同步、全屏和返回键，以及嵌在主页里时的显示与收起。 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f) | js | 63 | 3,110 | 13 | 食材、菜品、动物、鱼和田里的植株各用哪张图；没有图的半成品画成印着字的小包装。 |
| [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) | js | 39 | 3,489 | 3 | 农庄各页用的线条图标，按名字取一段 SVG；导出 `YYZ_ART.icon`，图片另在 `art-assets.js`。 |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92) | js | 1,288 | 24,928 | 6 | 网页端数值表和查询函数，由 tools/sync-farm.mjs 从 data/farm-catalog.json 生成，不要手改。 |
| [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9) | js | 379 | 16,673 | 30 | 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools/sync-farm.mjs` 同步的相… |
| [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4) | js | 245 | 11,159 | 12 | 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873) | js | 156 | 6,720 | 18 | 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd) | js | 139 | 5,885 | 14 | 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b) | js | 818 | 32,947 | 82 | 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件，只用来算倒计时和加成。 |
| [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) | js | 86 | 4,504 | 12 | 农场页：选种、田块、施肥照料、收获、扩建和田地升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) | js | 92 | 6,448 | 18 | 画好友页、串门摘菜页和收件箱，头像和名字都经过转义。 |
| [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) | js | 99 | 6,509 | 18 | 客栈页：营业、客人点单和上菜、菜单、客栈升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-live.js`](03-frontend-js.md#f-763b79dd68) | js | 89 | 3,387 | 16 | 农庄每一跳的实时更新：倒计时、进度条、田里植株的样子，有客人或加工到点就告诉 `app.js` 去同步。 |
| [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) | js | 80 | 5,464 | 16 | 抽屉外壳、仓库（含游商收购）和玩法手册。 |
| [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) | js | 119 | 7,506 | 29 | 总览页：季节天气的加成、四处产业各到哪一步和现在能做什么、今日庄务。 |
| [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) | js | 64 | 3,872 | 11 | 加工台页：正在做的一单、排队和原料排产。 |
| [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) | js | 84 | 6,038 | 19 | 养殖页：买幼崽、投鱼苗、畜栏和鱼塘的照料收获、扩建和两项升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31) | js | 136 | 7,861 | 26 | 各页共用的零件：转义、时间和钱的写法、海报、面板、按钮、格子卡、扩建卡和升级面板。 |
| [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65) | js | 158 | 6,313 | 23 | 音效合成器（ES module）：用 WebAudio 现场合成短音，没有音频文件。导出 `createFoley` 和 `jitter`，开盒音效 `foley.js` 和两个玩法的 `play/sound.js` … |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) | js | 132 | 4,623 | 9 | 开盒音效（ES module）：每个音怎么写在这里，合成和播放用 `foley-synth.js`，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存在 `localStora… |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | text | 101 | 4,909 | 1 | 本目录各字体（Outfit、Bebas Neue、Noto Sans SC、Noto Serif SC）的版权声明与 SIL Open Font License 1.1 授权文本，含远征标题字体的来源。 |
| [`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](04-frontend-html.md#f-67bffa9f37) | other | 377 | 103,331 | 1 | 残响远征标题用的字体，思源黑体粗体的子集，由 `design/play/make-font.py` 生成。 |
| [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) | other | 51 | 14,456 | 1 | 盒面与界面数字用的拉丁印刷体：Outfit 的可变字重子集，在 `ui.css` 里叫 `Pass Print`。 |
| [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) | other | 22 | 4,100 | 1 | 盒面与挂绳用的窄体英文：Bebas Neue 的子集，在 `ui.css` 里叫 `Pass Narrow`。 |
| [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) | other | 125 | 28,044 | 1 | 盒面汉字用的黑体：Noto Sans SC 的可变字重子集，在 `ui.css` 里叫 `Pass Print SC`。 |
| [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) | other | 5 | 2,552 | 1 | 品牌名、登录标题和印章用的宋体：思源宋体粗体的子集，在 `ui.css` 里叫 `YYZ Serif`。 |
| [`public/_v024/minigames/pass/fullscreen.js`](03-frontend-js.md#f-6ad2326b61) | js | 75 | 2,611 | 11 | 全屏按钮：浏览器自带全屏，不行就用沉浸模式。从 `app.js` 拆出来。 |
| [`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd) | js | 219 | 14,406 | 5 | 首页的固定内容：轮播 `GUIDE_SLIDES`、系统公告 `GUIDE_NOTICES` 和活动 `GUIDE_EVENTS`，只有文字和点开后的动作；由 `guide.js` 渲染。发新版时在这里加公告。 |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa) | js | 191 | 8,247 | 32 | 首页的轮播、系统公告和活动（ES module），导出 `createGuide`。内容取自 `guide-content.js`，这里负责画出来、自动翻页、拖动翻页和点开详情。 |
| [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3) | css | 131 | 7,450 | 80 | 首页「玩法」区两张海报的样式、轮播里带人物那几页的样式，以及打开新玩法时先显示的外框和 iframe 的样式。 |
| [`public/_v024/minigames/pass/home-play.js`](03-frontend-js.md#f-e0c1e64a67) | js | 46 | 1,775 | 5 | 首页「玩法」区（ES module）：画出九宫对弈和残响远征两张海报，并从 `play_summary` 接口取一行状态和红点。由 `home.js` 创建。 |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) | js | 181 | 7,591 | 36 | 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新）和最近抽到的卡；「玩法」区交给 `ho… |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | html | 467 | 27,536 | 195 | 主应用的单页骨架，线上由 nginx 在 `/_v024/minigames/pass/` 以 `Cache-Control: no-store` 提供。它静态声明了全部顶层区域：入场画面 `#entry`（载入的第一… |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707) | js | 152 | 6,473 | 21 | 入场画面的 WebGL2 画布：一块铺满的平面，人物位置和各种进度平滑地朝目标过去。导出 `createIntroScene`、上场干员 `CAST` 和取图地址的 `artOf`，由 `intro.js` 使用；着色… |
| [`public/_v024/minigames/pass/intro-shader.js`](03-frontend-js.md#f-283414aedd) | js | 130 | 7,305 | 2 | 入场画面的着色器文本：底纹、色块、碎片和人物都在一张整屏里画。由 `intro-scene.js` 使用。 |
| [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) | js | 7 | 8,573 | 3 | 入场画面大标题的矢量轮廓，由 `design/icon/make-title.py` 从思源黑体生成，不用另外加载字体。由 `intro.js` 使用。 |
| [`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b) | css | 233 | 12,378 | 133 | 入场画面的样式：角标、大标题、载入条、点击提示、账号面板和化开进主页的过场，含横屏、竖屏、矮屏、没有 WebGL 和减少动态效果的适配。 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658) | js | 232 | 10,512 | 40 | 入场画面：载入（剪影随进度灌满）、停在标题画面等人点、账号面板，以及化开进主页的过场。被导入时就把内容放进 `#entry`；导出 `createIntro`，由 `app.js` 的 `boot()` 创建。画布在 … |
| [`public/_v024/minigames/pass/legacy.js`](03-frontend-js.md#f-c443eb6210) | js | 23 | 799 | 5 | 清掉早先版本留在浏览器里的 Service Worker 和缓存，免得一直拿到旧页面。导出 `cleanupLegacyWorkers`，由 `app.js` 启动时调用。 |
| [`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a) | json | 13 | 482 | 14 | Web App Manifest（PWA 清单），由 `index.html` 的 `<link rel="manifest" href="./manifest.webmanifest?v=<版本>">` 引用，让浏览… |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | js | 700 | 26,448 | 84 | 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交量，以及 MACD、RSI、KDJ 之一… |
| [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | css | 475 | 23,270 | 274 | 模拟股市页面的样式，由 `index.html` 在 `style.css` 之后加载，桌面、中屏和手机三种布局都在这里。类名以 `mk-` 开头，沿用 `style.css` 的主题变量，另在 `.market-vi… |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) | js | 914 | 41,906 | 162 | 模拟股市页面脚本（ES module），由 `app.js` 导入 `createMarketView` 并注入 `api`、提示和弹窗等能力。负责每 2 秒轮询行情、行情列表（筛选、排序、自选、当日走势）、个股报价与… |
| [`public/_v024/minigames/pass/media/units/char_002_amiya.bin`](10-deploy-meta.md#f-1a3699f1f8) | other | 526 | 147,833 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_003_kalts.bin`](10-deploy-meta.md#f-2a3acaea4b) | other | 500 | 124,128 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_010_chen.bin`](10-deploy-meta.md#f-4a0199bd4e) | other | 1,032 | 275,331 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_1028_texas2.bin`](10-deploy-meta.md#f-e3ba3bf268) | other | 629 | 155,444 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_103_angel.bin`](10-deploy-meta.md#f-3adbc4aa91) | other | 306 | 83,430 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_1046_sbell2.bin`](10-deploy-meta.md#f-a3f4141df6) | other | 1,644 | 421,730 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_113_cqbw.bin`](10-deploy-meta.md#f-3a7ab4a4b8) | other | 501 | 128,933 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_129_bluep.bin`](10-deploy-meta.md#f-8059336b7a) | other | 305 | 75,379 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_136_hsguma.bin`](10-deploy-meta.md#f-d20e65959f) | other | 394 | 94,408 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_180_amgoat.bin`](10-deploy-meta.md#f-6bddd2cc0e) | other | 476 | 124,309 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_222_bpipe.bin`](10-deploy-meta.md#f-24afda19ce) | other | 540 | 137,777 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_249_mlyss.bin`](10-deploy-meta.md#f-4b6ca75ca2) | other | 775 | 213,330 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_250_phatom.bin`](10-deploy-meta.md#f-0f3990349e) | other | 729 | 189,983 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_350_surtr.bin`](10-deploy-meta.md#f-b91691f815) | other | 1,038 | 262,898 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_358_lisa.bin`](10-deploy-meta.md#f-6e74149bd2) | other | 629 | 148,693 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_4027_heyak.bin`](10-deploy-meta.md#f-d484e17d90) | other | 1,339 | 328,638 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_421_crow.bin`](10-deploy-meta.md#f-cbc4670ef3) | other | 569 | 135,585 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_450_necras.bin`](10-deploy-meta.md#f-5cd5891c85) | other | 1,201 | 276,750 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1000_gopro.bin`](10-deploy-meta.md#f-2f111e5523) | other | 190 | 44,690 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1001_bigbo.bin`](10-deploy-meta.md#f-080813f201) | other | 346 | 88,887 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1002_nsabr.bin`](10-deploy-meta.md#f-4c53062eea) | other | 227 | 55,727 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1003_ncbow.bin`](10-deploy-meta.md#f-8d0cd8797e) | other | 228 | 65,863 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1006_shield.bin`](10-deploy-meta.md#f-1e8e39273d) | other | 223 | 52,049 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1007_slime.bin`](10-deploy-meta.md#f-b61ae87d99) | other | 72 | 17,442 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1010_demon.bin`](10-deploy-meta.md#f-d7af3cf6cf) | other | 805 | 204,652 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1011_wizard.bin`](10-deploy-meta.md#f-de41e676ec) | other | 195 | 47,686 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1012_dcross.bin`](10-deploy-meta.md#f-214f4a1d3c) | other | 334 | 79,864 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1015_litamr.bin`](10-deploy-meta.md#f-9d284b3712) | other | 205 | 52,404 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1016_diaman.bin`](10-deploy-meta.md#f-59f2d2c8eb) | other | 115 | 28,543 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1019_jshoot.bin`](10-deploy-meta.md#f-dad487177a) | other | 247 | 60,784 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1021_bslime.bin`](10-deploy-meta.md#f-3dcc2d7b3b) | other | 110 | 26,152 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1022_dmage.bin`](10-deploy-meta.md#f-d637c79b68) | other | 295 | 70,481 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1025_reveng.bin`](10-deploy-meta.md#f-5fa5a5aa26) | other | 252 | 68,959 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1027_mob.bin`](10-deploy-meta.md#f-4405330f78) | other | 214 | 51,744 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1041_lazerd.bin`](10-deploy-meta.md#f-23edf3ade8) | other | 193 | 52,035 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1043_zomsbr.bin`](10-deploy-meta.md#f-cb91be958b) | other | 230 | 60,506 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1044_zomstr_2.bin`](10-deploy-meta.md#f-1f97014a1d) | other | 282 | 71,314 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1062_rager_2.bin`](10-deploy-meta.md#f-2b01cbecdc) | other | 267 | 61,868 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1063_rageth.bin`](10-deploy-meta.md#f-7c8c7072cb) | other | 314 | 72,564 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1064_snsbr.bin`](10-deploy-meta.md#f-3f782f9591) | other | 274 | 69,411 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1066_snbow.bin`](10-deploy-meta.md#f-bfcd91d319) | other | 277 | 75,956 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1067_snslime.bin`](10-deploy-meta.md#f-8ceaf8906c) | other | 143 | 40,335 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1068_snmage.bin`](10-deploy-meta.md#f-7d640f5a90) | other | 259 | 61,427 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1069_icebrk.bin`](10-deploy-meta.md#f-55929f1f7a) | other | 192 | 52,277 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1072_dlancer.bin`](10-deploy-meta.md#f-fb069cab2c) | other | 339 | 85,710 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1074_dbskar_2.bin`](10-deploy-meta.md#f-db6ae51a18) | other | 303 | 84,704 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1075_dmgswd.bin`](10-deploy-meta.md#f-9f731ce215) | other | 355 | 91,012 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1078_sotisc.bin`](10-deploy-meta.md#f-7c6ac3815d) | other | 220 | 55,816 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1080_sotidp.bin`](10-deploy-meta.md#f-86ec62759f) | other | 281 | 70,529 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1081_sotisd_2.bin`](10-deploy-meta.md#f-e9068984e0) | other | 258 | 63,022 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1090_mdsnpr.bin`](10-deploy-meta.md#f-d1f0848e8c) | other | 326 | 80,189 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1091_mdhmmr.bin`](10-deploy-meta.md#f-e54cedafc0) | other | 347 | 78,581 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1092_mdgint.bin`](10-deploy-meta.md#f-18646b8769) | other | 253 | 64,449 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1111_ucommd.bin`](10-deploy-meta.md#f-ed6ae77f11) | other | 248 | 64,289 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1500_skulsr.bin`](10-deploy-meta.md#f-28da115b5f) | other | 379 | 90,013 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1501_demonk.bin`](10-deploy-meta.md#f-96b998ba72) | other | 473 | 124,564 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1502_crowns.bin`](10-deploy-meta.md#f-02c635ceee) | other | 912 | 250,526 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1503_talula.bin`](10-deploy-meta.md#f-a53eb0b4e9) | other | 622 | 174,461 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1505_frstar.bin`](10-deploy-meta.md#f-859de075bb) | other | 404 | 101,201 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1506_patrt.bin`](10-deploy-meta.md#f-071be0c984) | other | 612 | 143,320 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1507_mephi.bin`](10-deploy-meta.md#f-2b8d99fb47) | other | 381 | 107,740 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1508_faust.bin`](10-deploy-meta.md#f-d1c57f4f6c) | other | 417 | 111,409 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1515_bsnake.bin`](10-deploy-meta.md#f-98fb3bc3e2) | other | 1,197 | 282,727 | 1 |  |
| [`public/_v024/minigames/pass/media/units/index.json`](10-deploy-meta.md#f-746751d881) | json | 269 | 4,747 | 6 |  |
| [`public/_v024/minigames/pass/media/units/token_10002_kalts_mon3tr.bin`](10-deploy-meta.md#f-1f92a8f73f) | other | 297 | 85,733 | 1 |  |
| [`public/_v024/minigames/pass/media/units/token_10030_mlyss_wtrman.bin`](10-deploy-meta.md#f-0194e37bbb) | other | 666 | 172,144 | 1 |  |
| [`public/_v024/minigames/pass/media/units/token_10043_necras_skeltn.bin`](10-deploy-meta.md#f-637785a63a) | other | 814 | 191,085 | 1 |  |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | js | 82 | 2,764 | 16 | 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。 |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) | js | 86 | 4,476 | 13 | 做一张通行证两面的贴图：`composeArt` 决定画面要不要前后错开、字怎么排，卡面交给 `card-face.js`、`card-layers.js`，星星交给 `card-badge.js`，卡背交给 `pas… |
| [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489) | js | 96 | 3,682 | 14 | 通行证的背面、挂带和布标，全部用 canvas 现画，印着字的都画成两倍大。卡背分成底 `rearGround` 和字 `rearInk` 两张，字单独盖上去才一直清楚；`rearFlat` 合成一张给没有 3D 时用… |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) | js | 212 | 13,756 | 3 | 画面着色器里各种款式的光效（GLSL 文本），导出 `EFFECTS`（由 `pass-shader.js` 拼接）、两份着色器公用的 `BASICS`（`pass-print.js` 也用）和噪声函数 `NOISE`… |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | js | 147 | 8,298 | 10 | 通行证背后的光晕和飘动的光点，以及亮相时的一闪；默认款式和前两档只有柔光，第三档的特殊款式有四种、第四档有三种，红色大隐藏是深红色的，背后有往下淌的光和慢慢落下的火星，棱彩版是掺白的彩虹色、不带光点。导出 `makeG… |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c) | js | 255 | 9,707 | 32 | 检视用的 3D 舞台：`Inspect` 在 `Stage` 上实现借常驻的画布、准备好才露面、拖动旋转、翻面、缩放平移、对光、按画质档位定清晰度和帧数、「自动」时卡顿只降画面清晰度（字不降，不卡了再升回去）和分享用的… |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) | js | 124 | 8,716 | 11 | 印刷着色器里立体的字和星星的画法（GLSL 文本），导出 `CARVE`（函数）和 `WORDS`（`main` 里的一段），只由 `pass-print.js` 拼接使用。 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | js | 324 | 13,122 | 48 | 通行证立体模型与公共 3D 工具：外形、挂带、资源释放（磨损图和画面贴图连同渲染目标一起释放）和画布舞台基类 `Stage`（画布始终按屏幕的原生分辨率，含后台编译 `compile` 和露面前上传贴图的 `prime… |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70) | js | 84 | 3,175 | 20 | 检视用的常驻画布：趁页面空闲开好并编译三种着色器，关掉检视也不收走，之后每次打开直接借用。导出 `warmPool` 和 `borrow`，由 `card-viewer.js` 和 `pass-inspect.js` … |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) | js | 56 | 2,083 | 11 | 备卡的调度：把 `composeArt` 和 `composeFine` 交给后台线程 `pass-worker.js` 做，线程用不了就在页面里做。导出 `passArt`、`fineArt` 和 `openPres… |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) | js | 245 | 11,898 | 22 | 通行证正反两面的印刷，分两遍画：画面（`pass-shader.js`）先由 `shoot` 画进一张可以降清晰度的贴图，再铺到卡面上，盖上边框线、字、星级和磨损，这一遍始终按屏幕的原生分辨率，所以字不管什么情况都清楚… |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | js | 201 | 14,358 | 3 | 卡面上那幅画的着色器：导出顶点着色器 `PRINT_VERTEX`（印刷那一遍也用）和片元着色器 `PICTURE_FRAGMENT`，后者拼入 `pass-effects.js` 的光效；分层错位、棱彩底色、光栅翻图… |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418) | js | 62 | 2,687 | 10 | 一张卡正对着的静止画面，和点开的 3D 卡同一套画法：`stillOf` 画一张，`sharpen` 把显示得比小图大的图换成按屏幕分辨率现画的。由 `reveal.js`、`showcase.js` 按需导入，`to… |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | js | 169 | 8,904 | 36 | 通行证星级、分档与磨损的纯数据和绘制，不依赖 three.js：官方星级的文字和颜色（`starsOf`、`colorOf`）、阶段（`stageOf`）、抽取分档的名称和序号、各档的款式名和取款式的 `finishO… |
| [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) | js | 39 | 1,734 | 7 | 磨损的底子（磨边、掉漆、积灰的分布）：头一次画之前用显卡算好存成图，之后每帧直接取，不再逐像素反复算噪声。导出 `bakeWear`，由 `pass-print.js` 的 `print` 使用。 |
| [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a) | js | 53 | 2,708 | 11 | 后台线程：装好字体，用 `composeArt` 拆卡面、排字、画划痕，或用 `composeFine` 取 AI 放大的立绘，把结果换成像素数组交回页面，点开卡时界面不会卡住。由 `pass-press.js` 启动。 |
| [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) | js | 8 | 738 | 3 | 首页海报和轮播共用的人物图（ES module），导出 `castPicture`；图在 `media/play/home/`，由 `design/play/make-posters.py` 裁好。 |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79) | js | 192 | 6,677 | 32 | 把农庄和两个新玩法的网页用 iframe 嵌在主页里（ES module），导出 `createFrames`。农庄提前整个载好；新玩法只预取文件，点开时先放外框，两个共用一个位置，同时只留一个。和里面网页的对接口是 … |
| [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) | js | 109 | 3,192 | 24 | 两个新玩法和主站的对接（ES module）：显示和隐藏、按级返回、刘海边距。平时嵌在主站里，由 `play-frame.js` 挂的 `arkPlayHost` 对接；单独打开网址时改用浏览器自己的返回。 |
| [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) | js | 40 | 2,984 | 4 | 两个新玩法共用的线条图标（ES module）：`icon(名字)` 返回内联 SVG；八个职业的图标也在这里，另导出职业名 `JOBS` 和单独出现时带读屏名字的 `jobIcon`。 |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26) | js | 88 | 3,478 | 19 | 两个新玩法请求接口用的模块（ES module），导出 `api`、`requestId`、`setPlayer`。带上设备号和玩家编号，把断网、超时和服务器错误换成能看懂的话，登录过期交给主站。 |
| [`public/_v024/minigames/pass/play/parts.css`](05-frontend-css.md#f-9778f930b7) | css | 161 | 8,703 | 96 | 两个新玩法共用的零件样式，类名都以 `pl-` 开头：海报、面板、标签、列表行、进度条、骨架、空状态和规则弹层里的键盘说明。 |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0) | js | 141 | 5,223 | 24 | 两个新玩法共用的弹层、确认框和提示条（ES module），导出 `openSheet`、`closeSheets`、`ask`、`toast`、`esc`。手机上从底下升起，电脑上居中。 |
| [`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513) | css | 272 | 11,068 | 122 | 两个新玩法共用的外框样式：各自的底色变量、顶栏、滚动区、导航、按钮、弹层和提示条，含窄屏和减少动态效果的适配。配色变量来自 `theme.css`。 |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) | js | 138 | 5,231 | 34 | 两个新玩法共用外壳的入口（ES module），玩法页面只引用它。汇总导出接口、弹层、返回、音效等功能，另有余额、防连点和导航；加载后自动接好顶栏按钮、声音、明暗和主站。 |
| [`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595) | js | 68 | 2,250 | 6 | 两个新玩法共用的界面音效（ES module），导出 `sound`：点按、落子、翻面、抽牌、命中、格挡、到账、获胜、失败。用 `foley-synth.js` 合成，开关两个玩法共用。 |
| [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb) | js | 23 | 1,109 | 7 | 放在 `<head>` 里直接执行的小脚本：样式出来之前定好明暗，免得闪一下；主站或系统换明暗时跟着换。规则和主站一致。 |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91) | js | 162 | 6,481 | 23 | 「编辑资料」弹窗：在本机把图片裁成 256 像素的正方形再上传，并修改昵称。导出 `openProfileEditor`，由 `app.js` 在「我的」页调用；头像显示用 `avatar.js`，样式在 `ui.cs… |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28) | js | 65 | 3,369 | 11 | 卡片画质的档位和选择弹窗：自动、流畅、标准、精致、高清、AI 超分。只管画面，不管字和边框。 |
| [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) | css | 182 | 12,205 | 130 | 开盒动画的样式，由 `index.html` 在 `draw.css` 之后加载：全屏外壳、连抽进度、3D 画布的光晕与撕条提示、摊开全部结果的卡墙、放大亮相和关键帧，并为横屏手机压缩上下两条。类名以 `rv-`、`h… |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | js | 441 | 17,323 | 81 | 开盒演出：撕一次封条后自动播放，单抽亮出一张，连抽一张张翻开，翻完或点跳过后在卡墙摊开全部结果；3D 部分按需加载 `unbox.js`，不可用时用平面版。只做展示。导出 `playReveal`、`preloadRe… |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b) | js | 112 | 5,114 | 17 | 分享通行证：把当前这张画成 1800×2700 的图片，再走系统分享、保存或复制文字。只由 `card-viewer.js` 使用。 |
| [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1) | js | 19 | 1,059 | 6 | 开画布和等印刷字体的两个小函数，画卡面的代码靠它们在页面和后台线程里都能跑。导出 `sheet` 和 `artFonts`。 |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) | css | 36 | 3,868 | 33 | 公开展示页 `showcase.html` 的样式表，含字体声明、跟随系统的明暗配色和居中的展示布局。检视器样式另在 `card-viewer.css`。 |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) | html | 25 | 1,109 | 19 | 公开展示页骨架：打开 `showcase.html?u=<玩家号>` 查看某玩家的展示通行证，链接由 `app.js` 的 `copyShowcaseLink` 生成。引入 `showcase.css`、`card-v… |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) | js | 107 | 4,425 | 19 | 展示页入口脚本：按地址参数 `u` 请求 `./api/public_showcase/<u>`，渲染展示卡片，支持复制链接，并调用 `card-viewer.js` 的 `openCardViewer` 打开 3D … |
| [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | css | 872 | 28,991 | 324 | 「缘缘庄通行证」主界面的基础样式表，只被 `index.html` 引入，其后由 `market.css`、`ui.css`、`draw.css` 等补充或覆盖；公开展示页和 3D 检视器各有自己的样式文件。配色变量和… |
| [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) | css | 101 | 3,045 | 12 | 主站和农庄共用的配色与字体：四个本地字体、镭射渐变 `--foil`、深浅两套颜色变量和缘元图标，在其他样式之前加载。 |
| [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd) | js | 76 | 3,071 | 9 | 让几千张卡的仓库也滑得动：只保留屏幕附近几行的网格列表。 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | css | 391 | 22,880 | 285 | 界面层样式，在 `style.css` 和 `market.css` 之后加载并覆盖它们。包含品牌头像、嵌在主页上的农庄、画质选项、导航栏与滑块、页面切换过渡、盒面风格的首页轮播与首页各卡片、「我的」页、头像与编辑资料… |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | js | 773 | 31,212 | 83 | 3D 盒子：单盒撕易撕条、自动开盖出卡，整盒撕开后逐张发卡翻面，以及抽卡页的待机盒子（`Showcase`）；舞台基类和通行证模型来自 `pass-model.js`，贴图由 `pass-press.js` 备好，背景… |
| [`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741) | css | 43 | 3,561 | 39 | 更新提示弹窗的样式：切角卡片、干员立绘、大号版本号、分条的更新内容和下载中的按钮。 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c) | js | 172 | 7,208 | 25 | 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`window.ArkApp`、`window.ar… |
| [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](04-frontend-html.md#f-fceed44257) | text | 21 | 1,081 | 1 | three.js 的 MIT 许可证，分发库文件时需要保留。 |
| [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | other | 6 | 381,124 | 1 | three.js 0.180.0 的核心压缩文件，供 `three.module.min.js` 导入，由 `unbox.js` 间接使用。 |
| [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) | other | 6 | 338,908 | 1 | three.js 0.180.0 的主模块压缩文件，由 `unbox.js` 按需导入，用于单抽的 3D 开盒。 |
| [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e) | js | 88 | 4,326 | 37 | 仓库的纯计算部分：分类、筛选、归组、排序、哪些重复卡可以回收和总价，不碰页面；由 `warehouse.js` 使用，`test/recycle.test.mjs` 直接测试。 |
| [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787) | css | 115 | 4,869 | 46 | 仓库的样式：星级分类条、筛选下拉、叠放的同款、小卡片的角标位置，以及整理重复和一摞明细的弹窗。在 `ui.css` 之后加载。 |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a) | js | 202 | 10,298 | 47 | 仓库界面：按星级分类、筛选、排序，同款叠成一摞，一键回收重复的、只留磨损最低的；卡再多也只画屏幕附近的几行。导出 `createWarehouse`，由 `app.js` 的 `boot()` 创建；计算在 `ware… |
| [`sql/001_init.sql`](09-sql.md#f-1bf4e21b16) | sql | 78 | 3,468 | 61 | 历史 MySQL/MariaDB 迁移脚本的第 0 阶段（文件头注明 `ark-game, phase 0 (accounts + save storage)`，原用法 `mysql -uarkgame -p ark_… |
| [`sql/002_draw.sql`](09-sql.md#f-8398799e54) | sql | 16 | 668 | 10 | 历史 MySQL/MariaDB 迁移脚本第 2 步：为抽卡层增加两张全局计数表 `pass_serials`（按卡面 key 的序号）和 `pass_counters`（命名计数器），预置 `instance` 计数… |
| [`sql/003_device_guest.sql`](09-sql.md#f-e04b197218) | sql | 19 | 999 | 11 | 历史 MariaDB 迁移脚本第 3 步：实现「每个浏览器设备只有一份游客存档」——给 `sessions` 加 `device_hash` 列、新建 `guest_devices` 映射表，并登记版本 `003_de… |
| [`sql/README.md`](09-sql.md#f-fca6a46d45) | markdown | 8 | 344 | 1 | `sql/` 目录的简短英文说明（8 行）：声明当前生效的数据库是 SQLite，由 `sqlite-schema.sql` 在 `ARK_DB_PATH`（默认 `data/ark-game.sqlite`）初始化；… |
| [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | sql | 359 | 13,687 | 269 | 线上实际使用的唯一数据库结构定义：SQLite 单文件库里的全部 29 张表（`accounts`、`players`、`sessions`、`guest_devices`、`device_perks`、`avatar… |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | js | 277 | 17,100 | 101 | 账号测试：用临时数据库核对绑定和重开存档不会多出缘元、签到低保不能靠换存档重复领，以及昵称头像的校验、卡池的分档与概率、大隐藏怎么来、款式概率、磨损分布、特殊款式不自动售卖，以及钢印号的分布、不重复、特殊号、旧号迁移和… |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4) | js | 72 | 2,973 | 23 | 代码行数规范的测试：检查整个仓库，并验证检查器能拦住超行数、删空行、并行、超长行和放宽旧账。 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70) | js | 124 | 5,838 | 39 | 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面（含两个新玩法页引用的文件）、图片、图标、接口转发、登录状态和越界路径；`npm test` 运行。 |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e) | js | 273 | 14,108 | 70 | 九宫对弈擂台的测试：挑对手、陪练、积分、守阵胜负、次数、赛季更替和奖励期限、榜单、资料缓存。 |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870) | js | 66 | 3,003 | 24 | 对弈接口测试共用的临时数据库、建玩家和摆残局的工具。 |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f) | js | 271 | 15,039 | 59 | 九宫对弈接口的测试：开局、走棋、事件、重发、暗手不泄漏、守擂和今日对局的奖励、残局过期。 |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da) | js | 164 | 8,720 | 75 | 九宫对弈点数表、守擂人、今日对局、陪练、难度分档和组牌校验的测试。 |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97) | js | 194 | 9,571 | 55 | 九宫对弈规则和电脑的测试：每条规约、组合、连锁先后、张数一样时的胜负。 |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2) | js | 68 | 3,630 | 24 | 九宫对弈前端的测试：前端推演和服务端一致，自动组牌合规。 |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1) | js | 262 | 14,531 | 69 | 远征接口的测试：开局核对、续局、重发、奖励次数、深度解锁、图录、周榜和路由，用临时数据库。 |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a) | js | 41 | 2,166 | 18 |  |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973) | js | 206 | 10,048 | 74 |  |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442) | js | 80 | 5,105 | 52 | 逐张核对小牌面的要点和整句说明，以后加牌漏写会失败。 |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd) | js | 150 | 6,677 | 54 |  |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e) | js | 179 | 10,114 | 80 | 远征内容的测试：每张牌、每件收藏品和加成真打一遍，与说明逐项比对，并检查内容数量。 |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05) | js | 251 | 12,540 | 98 | 远征规则的测试：结算顺序、状态、意图、阶段、路线、整局流程、计分和信息不泄漏。 |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698) | js | 168 | 8,892 | 54 | 远征的公平性测试：意图数字等于实际伤害，同一回合不能无限打下去。 |
| [`test/expedition-field.test.mjs`](10-deploy-meta.md#f-a294dda721) | js | 61 | 3,327 | 17 |  |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37) | js | 80 | 4,038 | 31 | 不开浏览器测远征网页：开局接回进行中的一局、小牌面画全要点。 |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) | js | 133 | 6,690 | 32 | 远征测试共用：摆指定的战斗局面，把说明和事件整理成可比对的样子。 |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71) | js | 219 | 10,915 | 83 |  |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580) | js | 256 | 13,045 | 91 |  |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69) | js | 357 | 15,852 | 143 |  |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) | js | 68 | 3,401 | 24 |  |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8) | js | 304 | 14,462 | 91 |  |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209) | js | 281 | 12,560 | 76 |  |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b) | js | 272 | 11,963 | 85 |  |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6) | js | 142 | 6,867 | 46 |  |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870) | js | 66 | 2,975 | 26 |  |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1) | js | 53 | 3,534 | 30 |  |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c) | js | 114 | 5,148 | 51 |  |
| [`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d) | js | 60 | 3,066 | 30 |  |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b) | js | 107 | 4,638 | 43 |  |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742) | js | 73 | 3,502 | 25 |  |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d) | js | 53 | 2,738 | 18 |  |
| [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3) | js | 53 | 2,609 | 16 |  |
| [`test/expedition-whole1.test.mjs`](10-deploy-meta.md#f-f97ad486ef) | js | 5 | 308 | 4 |  |
| [`test/expedition-whole2.test.mjs`](10-deploy-meta.md#f-4b6269fb0c) | js | 5 | 308 | 4 |  |
| [`test/expedition-whole3.test.mjs`](10-deploy-meta.md#f-d8a9d0a401) | js | 5 | 308 | 4 |  |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11) | js | 403 | 22,533 | 71 | 农庄规则引擎的测试：不经过接口，直接用 `app/farm.js` 载入的引擎检查各项规则，并确认网页端的文件已同步。`npm test` 运行。 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507) | js | 300 | 17,910 | 76 | 农庄接口的测试：存取、好友、串门、旧存档升级、防刷钱和怪参数，用临时数据库。`npm test` 运行。 |
| [`test/fixtures/expedition-1.33.1.json`](10-deploy-meta.md#f-42faae4fd2) | json | 1 | 39,452 | 31 |  |
| [`test/fixtures/farm-v1-saves.json`](10-deploy-meta.md#f-0b96e445b8) | json | 9 | 52,277 | 222 | 旧版农庄的存档样本，由升级前的引擎生成，供 `test/farm.test.mjs` 检查升级；不含真实玩家数据。 |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26) | js | 156 | 6,852 | 35 | 行情引擎的性质测试，不用数据库：单跳上限、涨跌对称、不穿仓、强平价一致、盯盘等级单调、汇率系数有界、散户一边倒时仍无正期望、囤股估值和财报夜日程。 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad) | js | 320 | 16,761 | 59 | 股市流程测试：在系统临时目录建库，跑初始化与当日走势、下单、撤单、容量限制、随机交易守恒、囤股买卖、自动卖出、匿名、注销、拆股、每周结算、签到与低保，结束后删除临时目录。 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89) | js | 145 | 6,926 | 53 | 两个新玩法公共部分的测试：首页摘要、发奖次数上限、旧记录清理和期限、改昵称后两个榜单同步、首页人物图的文件和大小，以及 nginx 对新页面的缓存规则。 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136) | js | 124 | 5,670 | 49 | 认玩家地址的测试：启动真的服务端，前面放一层像 nginx 那样追加地址的代理，伪造 `X-Forwarded-For` 也绕不过登录和游客的限流；`npm test` 运行。 |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4) | js | 95 | 5,809 | 40 | 仓库测试：筛选、归组、哪些重复卡能回收，以及回收接口记账；`npm test` 运行。 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210) | js | 59 | 2,389 | 30 | `app/release.js` 的测试：未发布、缺文件、正常发布、下载、越界路径和损坏的发布信息。 |
| [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) | js | 10 | 305 | 2 | 测试共用的可复现随机源，不用于线上行情。 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7) | js | 84 | 4,864 | 33 | 旧数据库升级、定时清理和停服的测试，用临时数据库和真正的服务端进程。`npm test` 运行。 |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) | js | 79 | 3,387 | 19 | 开发工具共用：无头启动本机的 Edge 或 Chrome 打开网页并在里面执行脚本。导出 `TYPES`、`openPage`、`untilReady`，由 `shader-bench.mjs`、`make-thumb… |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | json | 80 | 4,743 | 7 | 代码行数规范建立之前就超标的文件记录，每个文件只许变好、不许变差；由 `tools/code-style.mjs --tighten` 收紧。 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2) | js | 225 | 10,161 | 46 | 代码行数规范的检查器：单文件不超过 400 行，并拦截靠删空行、并行、超长行凑行数的做法；旧文件按 `tools/code-style-baseline.json` 只减不增。由 `test/code-style.te… |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2) | js | 136 | 6,832 | 54 | 九宫对弈的平衡模拟脚本：水平互打、先手胜率、费用分配、守擂人难度、今日对局和陪练各档的胜率，可按项并行跑。 |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710) | js | 233 | 11,567 | 74 | 模拟和测试用的电脑玩家，正式服务端不引用。 |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c) | js | 172 | 9,520 | 72 | 找同一回合能无限打下去的牌组：薄牌组配上全部能抽牌、回费的收藏品，两种牌以内全查，更多种的随机抽查。 |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9) | js | 278 | 14,919 | 107 | 平衡模拟脚本：低中高三种队伍各跑几百局，统计通关率、每样东西的贡献，也能逐张比较专属牌、逐件比较收藏品。 |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a) | html | 23 | 873 | 20 | 画小图的页面，由 `make-thumbs.mjs` 打开，直接用网页里的 `pass-still.js`，字体声明取自 `theme.css`。 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | js | 78 | 3,592 | 30 | 重画仓库、图鉴和抽卡结果里的小图，和点开的 3D 卡同一套画法。改了卡面画法或加了新卡后运行，再把 `ART_VERSION` 加 1；`--only-new` 只补缺的，`--cards` 只画点名的。 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8) | html | 116 | 4,824 | 29 | 着色器新旧对比的测速页，由 `tools/shader-bench.mjs` 打开，只用于开发。 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | js | 88 | 4,511 | 26 | 着色器新旧对比工具：用 `browser.mjs` 无头启动本机的 Edge 或 Chrome，对样本卡在同一时刻、同一角度量每帧耗时并逐像素比较。只用于开发。 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | js | 40 | 1,958 | 20 | 把农庄的规则引擎和数值表从服务端同步到网页端；加 `--check` 只检查，有没同步的就以 1 退出。 |

## 图片目录

| 目录 | 数量 | 字节 | 说明 |
|---|---|---|---|
| [`android/res/drawable-xxxhdpi`](11-assets.md#g-4ccc009bcf) | 2 | 58,820 | 安卓桌面图标的两张位图，432 像素见方：`icon_front.webp` 是透明底的人像和压在身上的大字，`icon_mono.webp` 是给系统染色的单色剪影。由 `design/icon/make-icon.… |
| [`design/card3d-all`](11-assets.md#g-eddf8d8231) | 4 | 1,319,449 | 4 张图，都不在 `public/` 下、不会被线上提供。`e1-ground.png`（700×1400，带透明通道）是精一卡面共用的底图，由 `make-cutout.py` 推算并在 `--only-new` 时… |
| [`design/card3d/assets`](11-assets.md#g-77aa487ae1) | 10 | 4,631,811 | 3D 检视视觉稿 `design/card3d/index.html` 的素材目录，共 10 张，只有 3 张被该页 `<img>` 引用：`backdrop-desktop.png`（1600×1000）与 `bac… |
| [`design/card3d`](11-assets.md#g-59ef245e54) | 30 | 63,693,098 | 「通行证 3D 检视」视觉提案的 30 张 PNG 效果截图（约 63.7 MB），只在 `design/card3d/README.md` 的「预览文件」一节被列出，没有代码引用、不随线上发布；按 6 个迭代版本各 … |
| [`design/icon`](11-assets.md#g-1cecd61e11) | 1 | 222,164 | `texas.webp`：抠好底的德克萨斯头肩特写，由 `make-face.py` 做成，`make-icon.mjs` 画图标时用。 |
| [`public/_v024/minigames/pass`](11-assets.md#g-e6f970a1ef) | 5 | 729,115 | 应用图标，都由 `design/icon/make-icon.mjs` 生成：`icon-180.png`（苹果设备添加到主屏幕）、`icon-512.png` 和四周留边给系统裁形状的 `icon-mask-512.… |
| [`public/_v024/minigames/pass/farm/assets/art/creatures`](11-assets.md#g-7b46522147) | 7 | 130,018 | 蜂箱、鸡、牛、羊和三种鱼的图，由 `design/farm/` 的脚本画好抠底。养殖页用。 |
| [`public/_v024/minigames/pass/farm/assets/art/dishes`](11-assets.md#g-46cdee277a) | 18 | 207,878 | 客栈菜品和饮品的图，文件名是菜的编号，用在菜单和上菜按钮上；几样饮料和变异菜由已有的图调色而来。 |
| [`public/_v024/minigames/pass/farm/assets/art/ingredients`](11-assets.md#g-ba78f6fb01) | 15 | 280,908 | 农作物、牧产和水产的图，文件名是货品编号，由 `design/farm/` 的脚本画好抠底；种子条、仓库、加工和客栈都用。 |
| [`public/_v024/minigames/pass/farm/assets/art/plots`](11-assets.md#g-971114514d) | 20 | 502,330 | 田里的样子：`soil` 是空土堆，`sprout` 是共用的嫩芽，`作物-young` 是没熟的植株，`作物-ripe` 是熟了的。由 `design/farm/` 的脚本画好抠底。 |
| [`public/_v024/minigames/pass/farm/assets/cast`](11-assets.md#g-3fcd1b8b18) | 6 | 448,446 | 六个页面海报上值守干员的立绘，文件名是页面名，从 `media/card-art` 的原画裁出：黍、调香师、豆苗、梅尔、余、能天使。 |
| [`public/_v024/minigames/pass/farm/assets/customers`](11-assets.md#g-6329da2559) | 3 | 174,724 | 客栈三位客人的立绘，在客位上显示。 |
| [`public/_v024/minigames/pass/media/bust`](11-assets.md#g-5e572446b7) | 784 | 30,904,298 | 全体干员的半身像 WebP，384×512，文件名是「干员id_阶段」；精一透明底，精二铺满深蓝底。给九宫对弈的棋子和残响远征的手牌用，由 `design/bust/make-bust.py` 生成。 |
| [`public/_v024/minigames/pass/media/card-art`](11-assets.md#g-e13e9665c7) | 1062 | 232,903,338 | 没有边框和文字的干员立绘目录，1062 张 WebP，命名 `{干员id}_{stage}.webp`，每张卡一张，全都从头到脚画到卡底。407 张精一是官方的全身立绘，由 `design/card3d-all/mak… |
| [`public/_v024/minigames/pass/media/card-depth`](11-assets.md#g-c3dc03e02e) | 790 | 14,265,554 | 稀有及以上卡面的深度图，灰度无损 WebP，人物轮廓外是有上限的缓坡，196×392，共 790 张（精二 377 张、精一史诗 135 张、大隐藏 278 张；大隐藏的取自精二，绿色通道另存人物蒙版，从头到脚），文件… |
| [`public/_v024/minigames/pass/media/card-faces`](11-assets.md#g-3e819efeb5) | 1062 | 283,891,927 | 成品卡面目录：1062 张 700×1400 JPEG（约 273 MB），每个卡牌 key 一张（56 期 × 14 张，加 278 张大隐藏）。画面是立绘加 `RHODES ISLAND` 与 `PASS ARCH… |
| [`public/_v024/minigames/pass/media/card-hd`](11-assets.md#g-6e2bb24659) | 1062 | 513,769,296 | 「AI 超分」画质用的放大立绘，和 `card-art/` 里的文件同名，每张 1400×2800，由 `design/card3d-all/make-hd.py` 生成。只有选了这一档，点开卡片时才由 `card-l… |
| [`public/_v024/minigames/pass/media/cards`](11-assets.md#g-ed7c37d9c0) | 407 | 15,797,832 | 按干员（不分阶段）存放的原始低清卡面，407 张 JPEG、命名 `{干员id}.jpg`，与 `data/catalog.json` 的 407 个干员一一对应：400 张是 187×375 的源站通行证小图（带 `… |
| [`public/_v024/minigames/pass/media/expedition/bands`](11-assets.md#g-a71430cff9) | 15 | 216,636 |  |
| [`public/_v024/minigames/pass/media/expedition/bosses`](11-assets.md#g-d0d34422b9) | 6 | 725,658 |  |
| [`public/_v024/minigames/pass/media/expedition/cards`](11-assets.md#g-c380c344f3) | 305 | 11,609,460 |  |
| [`public/_v024/minigames/pass/media/expedition/chips`](11-assets.md#g-1baf5c75bf) | 13 | 92,382 |  |
| [`public/_v024/minigames/pass/media/expedition/fields`](11-assets.md#g-76744f1bd3) | 12 | 292,080 |  |
| [`public/_v024/minigames/pass/media/expedition/props`](11-assets.md#g-9005a9519e) | 79 | 1,587,232 |  |
| [`public/_v024/minigames/pass/media/expedition/relics`](11-assets.md#g-bb3a82f406) | 114 | 1,156,210 |  |
| [`public/_v024/minigames/pass/media/expedition/scenes`](11-assets.md#g-0a98f86128) | 34 | 2,564,874 |  |
| [`public/_v024/minigames/pass/media/play`](11-assets.md#g-c4f7722a4b) | 1 | 161,842 | 远征大厅的海报 `expedition.webp`，透明底、高 960；首页用的小图在 `home/`。由 `design/play/make-posters.py` 生成。 |
| [`public/_v024/minigames/pass/media/play/home`](11-assets.md#g-74df87fe0b) | 18 | 950,432 | 首页海报和轮播的人物图，只裁露得出来的部分；手机 2、3、4 倍，电脑 1.5、2、3 倍各一张。由 `design/play/make-posters.py` 生成，`play-art.js` 引用。 |
| [`public/_v024/minigames/pass/media/showcase`](11-assets.md#g-a7128e5d40) | 36 | 7,074,380 | 旧版抽卡页横幅用的高清立绘：36 张 WebP，全部是精二（`{干员id}_2.webp`），透明底全身立绘、长边 900px。抽卡页重做后改用 `media/card-faces` 的成品卡面，当前代码里已经没有任何… |
| [`public/_v024/minigames/pass/media/thumbs`](11-assets.md#g-3b47fcdf48) | 1062 | 61,779,886 | 每个卡牌 key 一张的小图，1062 张 420×840 的 WebP，圆角外和挂绳孔透明，不印钢印号，命名 `{干员id}_{stage}.webp`，由 `tools/make-thumbs.mjs` 用 3D … |
| [`public/_v024/minigames/pass/media/units/face`](11-assets.md#g-920120f31c) | 50 | 800,798 |  |

逐张图片见 [素材清单](12-assets-list.md)。

