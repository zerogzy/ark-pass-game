# 后端（app/）

Fastify 服务端的全部源码。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`app/admin.js`](#f-fefad14ecf) | 100 | 10 | 运维用的命令行脚本（`node app/admin.js <子命令> [参数]`，也可用 `npm run admin --`），直接读写与服务端同一个 SQLite 库。七个子… |
| [`app/auth.js`](#f-e8a50a699f) | 414 | 30 | 服务端的账号与会话层：负责会话 Cookie 的写入/清除、按 Cookie 令牌查会话、游客存档与设备（`X-RI-Device` 头）的绑定校验，以及游客入场、登录、绑定邮箱… |
| [`app/catalog.js`](#f-46d4d69acf) | 136 | 33 | 卡池目录模块：模块加载时把 `data/catalog.json`（期 → 干员）展开成以 `<干员id>:<stage>` 为 key 的卡片元数据并推算分档，同时合并可选的 … |
| [`app/config.js`](#f-ac5176d362) | 52 | 9 | 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、… |
| [`app/db.js`](#f-c18ecdc614) | 91 | 28 | SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 … |
| [`app/dev.js`](#f-533c6ec596) | 95 | 28 | 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.ngin… |
| [`app/draw.js`](#f-4d730287a9) | 363 | 37 | 抽卡与自动回收的服务端逻辑。导出 `draw`（`POST /api/draw`）和 `setAutoSell`（`POST /api/set_auto_sell`），以及管理命… |
| [`app/duel/ai.js`](#f-f4f068864b) | 135 | 24 | 九宫对弈的电脑：四档水平的搜索和打分，每次思考有步数和时间上限；看不见的牌只当成一张中等牌。 |
| [`app/duel/arena.js`](#f-1c919fc4be) | 181 | 32 | 九宫对弈的擂台：挑对手和陪练、算双方积分、记守阵胜负、榜单、上赛季奖励。 |
| [`app/duel/builder.js`](#f-0b847ac357) | 31 | 13 | 按费用上限随机凑牌组，给今日对局的对手和擂台陪练用。 |
| [`app/duel/decks.js`](#f-f0cabccdfd) | 54 | 18 | 九宫对弈的组牌：检查五张牌能不能用，改三套牌组和守阵。 |
| [`app/duel/index.js`](#f-12e541d2b8) | 53 | 25 | 九宫对弈的对外入口：`registerDuel` 注册全部路由，`duelSummary` 给玩法列表提供一行状态。 |
| [`app/duel/keepers.js`](#f-76e8e363b9) | 146 | 30 | 九宫对弈的对手数据：12 位守擂人、按日期生成的今日对局、按赛季生成的擂台规约和陪练；后两种的水平和牌组按进度、积分分档。 |
| [`app/duel/match.js`](#f-722e6539c4) | 156 | 34 | 一局对弈的开局、走步和给前端看的局面；对手盖着的牌只在这里过滤。 |
| [`app/duel/play.js`](#f-104ee3933e) | 254 | 55 | 九宫对弈各接口的实现：大厅、组牌、开局、走棋、认输、结算发奖、重发处理和玩法列表的一行字。 |
| [`app/duel/points.js`](#f-5132f7d3b1) | 81 | 28 | 九宫对弈的点数表和费用：由干员编号、星级、阶段、职业推出，启动时算好。 |
| [`app/duel/rules.js`](#f-85c4c7e626) | 163 | 35 | 九宫对弈的棋盘规则，纯函数：落子、七条规约的翻面先后、撤回、计分和判胜负（张数一样看最后翻子）。 |
| [`app/duel/seed.js`](#f-8755817912) | 31 | 6 | 由字符串推出的固定随机数，以及随机取一个和打乱数组。 |
| [`app/duel/store.js`](#f-0b95c1e1bc) | 86 | 11 | 九宫对弈的存取：每人一行的存档、最近一局（没下完的 30 天作废）、每周一换赛季。 |
| [`app/duel/values.js`](#f-04ba689abb) | 93 | 17 | 九宫对弈的全部数值：费用、点数、借用牌、奖励、擂台积分、对手难度分档。 |
| [`app/errors.js`](#f-e9332ddcda) | 7 | 2 | 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`dra… |
| [`app/expedition/codex.js`](#f-752f4ee66a) | 49 | 27 | 图录：记下一局里见过的牌、收藏品和敌人，拼出整本图录，没见过的不给内容。 |
| [`app/expedition/content/balance.js`](#f-d1490a89ef) | 45 | 19 | 远征的数值表：手牌和费用、每回合抽牌保底、干员强度倍率与生命、三层敌人倍率、束缚上限、休整回复、补给与价格、拿牌概率、计分和缘元。调平衡主要改这里。 |
| [`app/expedition/content/cards-back.js`](#f-5c6e712602) | 70 | 1 | 术师、医疗、辅助、特种的牌，外加敌人和际遇塞进来的杂音。 |
| [`app/expedition/content/cards-front.js`](#f-2c584a0b7d) | 68 | 1 | 先锋、近卫、重装、狙击的牌，并在开头说明牌数据的写法。 |
| [`app/expedition/content/cards-signature.js`](#f-23b525b6d7) | 48 | 1 | 24 位 6 星干员的专属牌。 |
| [`app/expedition/content/cards.js`](#f-605a9c88bc) | 36 | 20 | 汇总全部牌，决定每位干员固定带哪三张、途中能掉哪些牌。 |
| [`app/expedition/content/depths.js`](#f-1b49fec616) | 22 | 3 | 深度 1–8 的限制，逐级叠加。 |
| [`app/expedition/content/enemies-normal.js`](#f-28cb458892) | 65 | 7 | 三层共 16 种一般残响的动作与行动顺序，以及每层的遭遇组合。 |
| [`app/expedition/content/enemies-strong.js`](#f-299e3d7e64) | 121 | 9 | 6 种强敌和 3 位首领，带阶段变化和独特机制。 |
| [`app/expedition/content/enemies.js`](#f-ed556a16a5) | 12 | 6 | 把一般残响、强敌和首领整理成同一种结构并按代号索引。 |
| [`app/expedition/content/events.js`](#f-8a80339ccd) | 73 | 3 | 14 个际遇的情境、选项、得失和选后的一句话。 |
| [`app/expedition/content/keywords.js`](#f-f02e1cb421) | 72 | 6 | 状态、职业、阵营、节点和牌种类的代号与中文名。 |
| [`app/expedition/content/relics.js`](#f-6473fb1d19) | 55 | 11 | 收藏品数据：普通 32 件，首领三选一的 7 件。 |
| [`app/expedition/content/squads.js`](#f-3777fedaa6) | 33 | 5 | 同职业、同阵营的队伍加成表，以及补位用的借用干员名单。 |
| [`app/expedition/engine/battle.js`](#f-5e647e68cc) | 295 | 42 | 一场战斗的流程：开战、玩家回合、出牌、敌人行动、换阶段和胜负判定。 |
| [`app/expedition/engine/effects.js`](#f-91219afc6f) | 199 | 39 | 效果结算：牌、敌人动作、收藏品共用的 `{ op, ... }` 在这里逐条执行并记录事件。 |
| [`app/expedition/engine/event.js`](#f-8f74f87df4) | 40 | 11 | 际遇的规则：选项能不能选、执行选中的一项。 |
| [`app/expedition/engine/fork.js`](#f-b202a58866) | 20 | 5 | 复制一场战斗，给预计伤害、预演敌人回合和模拟用的电脑玩家试着打。 |
| [`app/expedition/engine/intent.js`](#f-27a8e20323) | 29 | 8 | 按传进来的局面算敌人下一步的动作和数字，和真正行动用同一套公式；给玩家看的由 `forecast` 预演得出。 |
| [`app/expedition/engine/loot.js`](#f-b70a5bb962) | 70 | 26 | 途中的收获：随机牌（同一位干员最多两张）、收藏品、行商进货和价格。 |
| [`app/expedition/engine/map.js`](#f-1023a5afa1) | 90 | 29 | 生成一层的分叉路线并给节点定类型。 |
| [`app/expedition/engine/preview.js`](#f-bfe9a9e0b0) | 38 | 12 | 出牌前的预计伤害：复制战斗真打一遍，只取结果。 |
| [`app/expedition/engine/rng.js`](#f-dc88c14d12) | 33 | 8 | 种子存在局里的随机数工具，同样的局面和动作结果一定相同。 |
| [`app/expedition/engine/run-effects.js`](#f-71544aec75) | 87 | 41 | 战斗之外的效果（际遇选项、收藏品拿到时）及其得失说明。 |
| [`app/expedition/engine/run.js`](#f-6cbced2037) | 267 | 62 | 整局流程：开局、走节点、战斗奖励、行商、休整、际遇和结束；引擎对外的入口。 |
| [`app/expedition/engine/score.js`](#f-d5bbcdb302) | 28 | 5 | 一局结束时按进度和深度计分，并把分数换算成缘元。 |
| [`app/expedition/engine/squad.js`](#f-6050f11ec3) | 50 | 21 | 组队：队员数据、队伍加成、生命、补给和初始牌组。 |
| [`app/expedition/engine/text.js`](#f-278ebd6f9b) | 195 | 60 | 由效果数据生成的文字：整句说明，以及小牌面上带代价、条件、持续和对象的要点。 |
| [`app/expedition/engine/triggers.js`](#f-e5794311ec) | 64 | 12 | 触发机制：收藏品、队伍加成、持续牌和敌人机制都挂在同一批时机上。 |
| [`app/expedition/engine/values.js`](#f-962c38c450) | 62 | 25 | 数值公式：精修、强度、修正、条件和伤害，结算、预计和说明共用。 |
| [`app/expedition/engine/view.js`](#f-f7631add98) | 233 | 64 | 发给前端的公开局面；不含随机种子、抽牌顺序和没翻开的内容。 |
| [`app/expedition/guide.js`](#f-b0a4bf4144) | 84 | 33 | 不随局面变化的内容：图鉴、可带的干员、队伍核对和组队预览。 |
| [`app/expedition/index.js`](#f-dc8fba2760) | 27 | 15 | 注册全部 `POST /api/expedition/*` 路由（含图录），并提供入口上那句话的 `expeditionSummary`。 |
| [`app/expedition/store.js`](#f-c3196939e1) | 236 | 50 | 远征的存取：开局、执行动作、去重、结算发奖、进度、图录和周榜。 |
| [`app/farm-engine/engine-farm.js`](#f-47338bda5b) | 379 | 30 | 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools… |
| [`app/farm-engine/engine-inn.js`](#f-84177ca8d6) | 245 | 12 | 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-pond.js`](#f-08cf591515) | 156 | 18 | 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-ranch.js`](#f-17c9d52cc8) | 139 | 14 | 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-state.js`](#f-8630b70415) | 818 | 82 | 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件… |
| [`app/farm.js`](#f-91f4013c4d) | 524 | 135 | 农庄的存取、好友和串门：在事务里读写 `players.state_json` 的 `farm` 字段以及 `friends`、`friend_requests` 表，载入 `f… |
| [`app/idempotent.js`](#f-3d5222ed76) | 51 | 6 | 改存档的请求共用的幂等流程：同一个请求编号只执行一次。导出 `runIdempotent`，由 `draw.js` 和 `recycle.js` 使用。 |
| [`app/limits.js`](#f-5a5c51a8c6) | 32 | 3 | 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。`server.js`、`… |
| [`app/maintenance.js`](#f-c4bfdd8fc2) | 31 | 10 | 定期清理：过期的会话、用过或过期的找回码、七天前的抽卡去重记录、45 天前的玩法发奖次数。由 `app/server.js` 启动和停止。 |
| [`app/market-engine.js`](#f-f47d7fe5fa) | 250 | 33 | 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳… |
| [`app/market-macro.js`](#f-eb4b31f808) | 49 | 11 | 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 … |
| [`app/market-story.js`](#f-d7244098bc) | 159 | 32 | 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行… |
| [`app/market.js`](#f-e2b32bc91f) | 983 | 122 | 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最… |
| [`app/password.js`](#f-f02d9e2d0f) | 69 | 14 | 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`… |
| [`app/play/rewards.js`](#f-64c2f9da22) | 65 | 10 | 两个新玩法共用的发奖记账：每个玩法每个周期最多发几次，次数按玩家和设备各记一份，注销游客重开也不能重复领；也写着记账和待领奖励的两个期限。读写 `play_rewards` 表，… |
| [`app/play/routes.js`](#f-d25a189084) | 44 | 10 | 两个新玩法共用的接口，目前只有首页「玩法」区的一行状态 `POST /api/play_summary`；各玩法的摘要函数接在 `SOURCES`，对弈和远征都已接上。 |
| [`app/profile.js`](#f-cac0d9f37d) | 124 | 24 | 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clea… |
| [`app/recycle.js`](#f-1979374fe1) | 43 | 13 | 手动回收仓库里的重复卡：检查能不能收、按抽到时定下的单价入账。导出 `recycle`（`POST /api/recycle`）和纯计算的 `recycleFrom`；由 `se… |
| [`app/release.js`](#f-39429b437c) | 38 | 7 | 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两… |
| [`app/server.js`](#f-75230ab44c) | 387 | 134 | 后端进程入口（`npm start`、systemd 的 `ark-game.service` 都执行 `node app/server.js`）：创建 Fastify 实例，装… |
| [`app/showcase.js`](#f-0bc54b6e4c) | 116 | 16 | 「展示通行证」功能：从玩家存档里选出要展示的一张实例（手动指定的 `state.showcase.instance_id`，否则自动取磨损最低的一张）并拼出对外展示数据。导出 `… |
| [`app/state.js`](#f-607e749407) | 46 | 9 | 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`app… |
| [`app/stubs.js`](#f-1b08db705e) | 72 | 7 | 为旧版客户端启动时会请求、但本服务尚未实现的只读功能（广播、系统库存、持仓脉冲、编号查询）提供结构完整的空响应，让界面能渲染空状态而不是因缺字段报错。导出 `emptyOverv… |
| [`app/util.js`](#f-232b5e880d) | 92 | 16 | 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shangha… |
| [`app/welfare.js`](#f-3d3e3342a2) | 95 | 17 | 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句… |

## 逐文件索引

### `app/admin.js` <a id="f-fefad14ecf"></a>

> 运维用的命令行脚本（`node app/admin.js <子命令> [参数]`，也可用 `npm run admin --`），直接读写与服务端同一个 SQLite 库。七个子命令：`clear-profile` 清空玩家的昵称和头像、`give-pass` 手动发一张指定钢印号的卡（0000 只能这样发）、`issue-recovery-code` 签发一次性密码恢复码、`revoke-sessions` 踢掉账号的所有会话、`revoke-recovery-codes` 作废未使用的恢复码、`list-accounts` 列出最近 100 个账号、`market-status` 打印股市资金池账目。没有 HTTP 入口，是「找回密码」流程中发放恢复码的唯一途径；它通过 `db.js` 按 `config.sqlitePath`（环境变量 `ARK_DB_PATH`）定位数据库，所以 README 要求运行前先加载 `/etc/ark-game.env`，以保证操作的是线上那份库。

- 类型 js · 100 行 · 3,978 字节 · blob `fede3ffbb3` · 解析：acorn (module) · 索引单元 10
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/catalog.js`](#f-46d4d69acf)、[`package.json`](10-deploy-meta.md#f-7030d0b2f7)、[`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/db.js`](#f-c18ecdc614)、[`app/draw.js`](#f-4d730287a9)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bc0fc342a5"></a>L2 | `./db.js` | `closeDb, one, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-4dc3377a56"></a>L3 | `./auth.js` | `issueRecoveryCode` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-f22738d2f4"></a>L4 | `./draw.js` | `givePass` | [`app/draw.js`](#f-4d730287a9) |
| <a id="u-94f9ae03bd"></a>L5 | `./market.js` | `marketStatus` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-5b3958c7b3"></a>L6 | `./profile.js` | `clearProfile` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-07552728a3"></a>L7 | `./util.js` | `formatShanghai, normalizeEmail, nowSec` | [`app/util.js`](#f-232b5e880d) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-55410adf9b"></a>L9–19 | 函数 | `usage()` | 向 `console.error` 打印命令行用法，列出七个子命令 `issue-recovery-code <email>`、`revoke-sessions <email>`、`revoke-recovery-codes <email>`、`list-accounts`、`clear-profile <player>`、`give-pass <player> <card> <serial> [finish]`、`market-status`。它自己不设置退出码，由调用处在缺少参数或命令未知时另行设置 `process.exitCode`。 | ← [`try`](#u-64e9367b24) |
| <a id="u-89fcf03381"></a>L21–24 | 函数 | `async findAccount(emailRaw)` | 用 `normalizeEmail`（去首尾空白并转小写）规范化邮箱后查 `accounts` 表，返回 `{ id, email }`，查不到返回 `null`。供 `revoke-sessions` 和 `revoke-recovery-codes` 两个子命令定位账号。 | → [`normalizeEmail`](#u-2d52560640) [`one`](#u-7bdae5ba16)<br>← [`try`](#u-64e9367b24) |
| <a id="u-7f9ccf5b2c"></a>L26 | const | `[command, argument, ...rest]` | 命令行参数：子命令、它的第一个参数（邮箱或玩家号），以及其余参数（`give-pass` 的卡号、钢印号和款式）。 |  |
| <a id="u-64e9367b24"></a>L28–100 | 语句 | `try` | 脚本主体，按 `command` 分支：`clear-profile` 调 `clearProfile` 清空一位玩家的昵称和头像；`give-pass` 校验参数后调 `givePass` 给玩家发一张指定钢印号和款式（不写就由 `givePass` 取这款卡的第一种特殊款式）的卡；`market-status` 打印 `marketStatus()` 返回的股市资金池账目；`issue-recovery-code` 调 `issueRecoveryCode`（作废该账号旧的未用码并向 `recovery_codes` 插入新码）后打印账号、恢复码和上海时区的过期时间；`revoke-sessions` 删除该账号绑定玩家在 `sessions` 表的所有行；`revoke-recovery-codes` 把 `recovery_codes` 中未使用的码的 `used_at` 置为当前时间；`list-accounts` 按 `id` 倒序取最近 100 个账号并 `LEFT JOIN players`，逐行打印制表符分隔的 账号 id / 邮箱 / `player_id`（无则 `-`）/ 创建时间。需要邮箱的子命令缺参数时打印用法并置 `process.exitCode = 1`；未知命令同样置 1，完全不带命令则打印用法并以 0 退出；任何异常（如 `account not found`、`issueRecoveryCode` 抛的 `HttpError`）只打印 `message` 并置退出码 1，`finally` 中总会 `closeDb()`。打印里的 `(one-time, 2 hours)` 是写死的文案，实际有效期取 `config.recoveryCodeTtlSec`。 | → [`marketStatus`](#u-875c363df1) [`usage`](#u-55410adf9b) [`clearProfile`](#u-afcff89f95) [`givePass`](#u-1cdbeeb278) [`issueRecoveryCode`](#u-c4b14c6ac0) [`formatShanghai`](#u-86882bbdee) …+4 |

### `app/auth.js` <a id="f-e8a50a699f"></a>

> 服务端的账号与会话层：负责会话 Cookie 的写入/清除、按 Cookie 令牌查会话、游客存档与设备（`X-RI-Device` 头）的绑定校验，以及游客入场、登录、绑定邮箱注册、游客注销、登出、恢复码重置密码、签发恢复码等业务。读写 `sessions`、`players`、`accounts`、`guest_devices`、`recovery_codes`、`idempotency`、`device_perks` 七张表，注销游客时还会调 `app/market.js` 的 `forfeitPositions` 处理未了结持仓。失败统一抛 `HttpError`（400/401/404/409/412/500）。主要导出 `requireSession`、`getSessionDetailed`、`createGuest`、`login`、`registerAccount` 等，被 `app/server.js` 的各 `/api/*` 路由调用；`issueRecoveryCode` 只被命令行工具 `app/admin.js` 调用。

- 类型 js · 414 行 · 15,481 字节 · blob `2ec01ba1ac` · 解析：acorn (module) · 索引单元 30
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/expedition/index.js`](#f-dc8fba2760)、[`app/play/routes.js`](#f-d25a189084)、[`app/server.js`](#f-75230ab44c)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/market.js`](#f-e2b32bc91f)、[`app/password.js`](#f-f02d9e2d0f)、[`app/state.js`](#f-607e749407)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8639b647f8"></a>L1 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-55e9ccc023"></a>L2 | `./db.js` | `query, one, withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-5641d629a7"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-4bd69e582c"></a>L4–13 | `./util.js` | `getCookie, isValidEmail, isValidPassword, normalizeEmail, nowSec, randomPlayerId, randomToken, sha256Hex` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-7be4d14ae3"></a>L14–20 | `./password.js` | `hashPassword, makeRecoveryCode, normalizeRecoveryCode, recoveryCodeHash, verifyPassword` | [`app/password.js`](#f-f02d9e2d0f) |
| <a id="u-2603a993b3"></a>L21 | `./market.js` | `forfeitPositions` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-dfba34cea6"></a>L22 | `./state.js` | `newGuestState, serializeState` | [`app/state.js`](#f-607e749407) |

**导出**：[`setSessionCookie`](#u-2212628467)、[`clearSessionCookie`](#u-74a0ec9646)、[`checkPlayerHeader`](#u-16cbbbcbb3)、[`requestDeviceHash`](#u-f29d5d2c54)、[`getSessionDetailed`](#u-3f4e269678)、[`getSession`](#u-94b3d3c584)、[`requireSession`](#u-c8483a0a2f)、[`createGuest`](#u-ac08392931)、[`login`](#u-f53ca726ec)、[`registerAccount`](#u-effdcde5fb)、[`deleteGuestAccount`](#u-e75bc83637)、[`logout`](#u-431889965b)、[`resetPassword`](#u-a4d1f9b498)、[`issueRecoveryCode`](#u-c4b14c6ac0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-34bb63d4f5"></a>L24–27 | 函数 | `isSecureRequest(req)` | 判断请求是否走 HTTPS：`req.protocol === 'https'`，或 `X-Forwarded-Proto` 头的第一个逗号分隔值为 `https`（兼容反向代理）。只供 `setSessionCookie`/`clearSessionCookie` 决定是否给 Cookie 加 `Secure` 属性。 | ← [`setSessionCookie`](#u-2212628467) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-2212628467"></a>L29–39 | 函数 | `setSessionCookie(reply, req, token)` | 给响应写 `Set-Cookie` 头下发会话令牌：Cookie 名取 `config.cookieName`（默认 `ark_sid`），值经 `encodeURIComponent`，属性为 `Path=/; HttpOnly; SameSite=Lax; Max-Age=config.sessionTtlSec`（默认 30 天），`isSecureRequest` 判定为 HTTPS 时追加 `Secure`。被 `app/server.js` 的 `/api/guest` 和 `/api/login` 在拿到新令牌后调用。写入方式是 `reply.header('Set-Cookie', …)`，Fastify 对这个头是追加而非覆盖（同一响应若已有 `Set-Cookie` 会并存多条），目前每个路由只写一次所以只有一条。 | → [`isSecureRequest`](#u-34bb63d4f5)<br>← [`app.post('/api/guest')`](#u-73d668277f) [`app.post('/api/login')`](#u-e68931452e) |
| <a id="u-74a0ec9646"></a>L41–52 | 函数 | `clearSessionCookie(reply, req)` | 写一个同名、空值、`Max-Age=0` 且 `Expires` 为 1970 年的 `Set-Cookie` 头让浏览器删除会话 Cookie（`Path`/`HttpOnly`/`SameSite=Lax`/`Secure` 与下发时一致）。被 `/api/session`（原因是 `guest_device` 或 `expired` 时）、`/api/delete_guest`、`/api/logout` 调用；本身不删 `sessions` 表的行。 | → [`isSecureRequest`](#u-34bb63d4f5)<br>← [`app.post('/api/session')`](#u-54d64d5001) [`app.post('/api/delete_guest')`](#u-2e9d0c2e1d) [`app.post('/api/logout')`](#u-24327ee434) |
| <a id="u-16cbbbcbb3"></a>L54–59 | 函数 | `checkPlayerHeader(req, session)` | 防止前端页面拿着旧存档操作新会话：若请求带了 `x-ri-player` 头且与 `session.player_id` 不一致，抛 `HttpError(412, '当前存档已切换。')`；没带该头则放行。由 `requireSession` 和 `/api/session` 路由调用，前端 `public/_v024/minigames/pass/app.js` 在请求里以 `X-RI-Player` 发送当前 `S.state.player`。 | → [`HttpError`](#u-3d8d4af116)<br>← [`requireSession`](#u-c8483a0a2f) [`app.post('/api/session')`](#u-54d64d5001) |
| <a id="u-f29d5d2c54"></a>L62–68 | 函数 | `requestDeviceHash(req)` | 从请求头 `x-ri-device` 取设备标识（数组取第一个，去空白并转小写），必须匹配 `/^[0-9a-f]{32,128}$/`，否则返回 `null`；合法时返回其 `sha256Hex` 结果（库里只存散列，不存原始设备 id）。被 `getSessionDetailed` 和 `createGuest` 用来做游客存档的设备绑定。 | → [`sha256Hex`](#u-34351acb76)<br>← [`getSessionDetailed`](#u-3f4e269678) [`requireSession`](#u-c8483a0a2f) [`createGuest`](#u-ac08392931) |
| <a id="u-f9bdcb70cb"></a>L70–85 | 函数 | `async sessionByToken(token)` | 按明文令牌查有效会话：用 `sha256Hex(token)` 匹配 `sessions.token_hash` 且 `expires_at > nowSec()`，JOIN `players`、LEFT JOIN `accounts`，返回含 `token_hash`、`player_id`、`expires_at`、`device_hash`、`state_json`、`version`、`account_id`、`email` 的行并附加别名 `tokenHash`。令牌为空或查不到/已过期返回 `null`；只读，不刷新 `last_seen` 也不续期。模块内部函数，仅被 `getSessionDetailed` 调用。 | → [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76) [`nowSec`](#u-7ef54d3d0b)<br>← [`getSessionDetailed`](#u-3f4e269678) |
| <a id="u-3f4e269678"></a>L87–133 | 函数 | `async getSessionDetailed(req)` | 解析请求的会话并给出失败原因，返回 `{ session, reason }`：无 Cookie 为 `'none'`，令牌无效/过期为 `'expired'`，游客请求缺少合法 `X-RI-Device` 为 `'device_missing'`，设备与存档不符为 `'guest_device'`，成功时 `reason` 为 `null`。已绑定账号（`account_id` 非空）的会话不做设备检查；游客会话必须与 `sessions.device_hash` 一致，若该列为空（旧会话）则查 `guest_devices`，没有映射就 `INSERT` 一条（撞 `ER_DUP_ENTRY` 时重查确认归属）并 `UPDATE sessions SET device_hash` 把会话钉到当前设备。被 `requireSession`、`getSession` 和 `/api/session` 路由使用。 | → [`getCookie`](#u-8384069343) [`sessionByToken`](#u-f9bdcb70cb) [`requestDeviceHash`](#u-f29d5d2c54) [`query`](#u-6b241a7273)<br>← [`getSession`](#u-94b3d3c584) [`requireSession`](#u-c8483a0a2f) [`app.post('/api/session')`](#u-54d64d5001) |
| <a id="u-94b3d3c584"></a>L135–137 | 函数 | `async getSession(req)` | `getSessionDetailed` 的简化包装：只返回会话对象，失败时返回 `null` 而不抛错、也不给原因。已导出，但目前仓库内没有其它模块调用它。 | → [`getSessionDetailed`](#u-3f4e269678) |
| <a id="u-c8483a0a2f"></a>L139–149 | 函数 | `async requireSession(req)` | 需要登录的路由的统一入口：调用 `getSessionDetailed`，拿不到会话就抛 `HttpError(401)`——原因是 `guest_device` 时文案为「游客存档仅限原设备使用，请使用账号登录。」，其余为「登录已过期，请重新登录。」；随后执行 `checkPlayerHeader`（可能抛 412）并返回会话行（含 `player_id`、`account_id`、`email`、`state_json` 等），另附当前设备的哈希 `device`，供签到和低保记到设备上。被 `app/server.js` 中 `/api/state`、`/api/draw`、`/api/register`、`/api/delete_guest`、`/api/quotes` 等几乎所有业务路由调用。 | → [`getSessionDetailed`](#u-3f4e269678) [`HttpError`](#u-3d8d4af116) [`checkPlayerHeader`](#u-16cbbbcbb3) [`requestDeviceHash`](#u-f29d5d2c54)<br>← [`duelCall`](#u-97ef956395) [`call`](#u-601ee18652) [`registerPlay`](#u-f42aee4679) [`app.post('/api/state')`](#u-4560554372) [`app.post('/api/profile')`](#u-1767cdfe59) [`app.post('/api/quotes')`](#u-0d6ec19451) …+21 |
| <a id="u-c28c16e364"></a>L151–169 | 函数 | `async createSession(conn, playerId, accountId, req, deviceHash = null)` | 在给定事务连接 `conn` 上新建一条会话：生成 `randomToken(32)`，向 `sessions` 插入 `token_hash`（令牌的 SHA-256）、`player_id`、`account_id`、`device_hash`、`expires_at = nowSec() + config.sessionTtlSec`、`last_seen`、`ip`（`req.ip`）和截断到 500 字符的 `user_agent`，返回明文令牌（只在此处出现，库里不存明文）。模块内部函数，被 `createGuest`（带设备散列）和 `login`（`deviceHash` 为 `null`）的事务回调调用。 | → [`randomToken`](#u-809d558bb3) [`nowSec`](#u-7ef54d3d0b) [`sha256Hex`](#u-34351acb76)<br>← [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) |
| <a id="u-ac08392931"></a>L179–237 | 函数 | `async createGuest(req)` | 游客入场（`POST /api/guest`）：要求请求带合法设备头（`requestDeviceHash` 非空），否则抛 `HttpError(400, '无法识别当前设备，请刷新页面后重试。')`；一台设备只对应一个游客存档，已有未绑定存档则复用，否则新建；新手缘元每台设备只发一次。事务遇到 `ER_DUP_ENTRY`（玩家编号或设备映射撞唯一约束）就整体重跑，含首次在内总共最多尝试 5 次，仍失败抛普通 `Error('无法生成唯一的玩家编号')`（不是 `HttpError`），其它错误直接上抛。返回 `{ playerId, token, stateJson, expiresAt, resumed }`，新建时另有 `starter` 表示有没有发新手缘元，由调用方 `setSessionCookie` 下发令牌。 | → [`requestDeviceHash`](#u-f29d5d2c54) [`HttpError`](#u-3d8d4af116) [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`createSession`](#u-c28c16e364) [`randomPlayerId`](#u-19dec1fc63) …+2<br>← [`app.post('/api/guest')`](#u-73d668277f) |
| <a id="u-b20e942f47"></a>L186–230 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `createGuest` 的事务体：按 `device_hash` 查 `guest_devices` JOIN `players`；若映射到的存档仍是游客（`account_id` 为空），直接 `createSession` 并更新 `guest_devices.last_seen_at`，返回 `resumed: true` 和原 `state_json`；若该存档已绑定账号则删除这条设备映射继续走新建。新建流程：`randomPlayerId()` 生成编号；`device_perks` 里有这台设备时余额从 0 开始并沿用已领过的签到日和低保周，没有则补一条记录；再用 `serializeState(newGuestState(playerId, now))` 写入 `players`（`version` 为 1），插入 `guest_devices` 映射，创建带设备散列的会话，返回 `resumed: false`。 |  |
| <a id="u-f53ca726ec"></a>L239–274 | 函数 | `async login(req, emailRaw, password)` | 邮箱密码登录（`POST /api/login`）：邮箱经 `normalizeEmail` 后格式不合法或密码为空抛 `HttpError(400, '请填写邮箱和密码。')`；账号不存在时仍执行一次 `hashPassword` 以拉平耗时（防止用时间差探测邮箱是否注册），与密码错误一样抛 `HttpError(401, '邮箱或密码错误。')`；账号没有绑定 `players` 行抛 `HttpError(500, '账号没有绑定存档。')`。成功后在事务里替换会话，返回 `{ token, playerId, accountId, email }`。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`hashPassword`](#u-c3789c9373) [`verifyPassword`](#u-7de5a0e5c8) …+4<br>← [`app.post('/api/login')`](#u-e68931452e) |
| <a id="u-862d836b5e"></a>L266–271 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `login` 的事务体：若请求原本带会话 Cookie，先按其 SHA-256 删除 `sessions` 中对应的旧会话（例如登录前的游客会话），再用 `createSession` 为账号的存档创建新会话（`device_hash` 为空，正式账号不限设备），返回新令牌。 |  |
| <a id="u-effdcde5fb"></a>L276–326 | 函数 | `async registerAccount(req, session, data)` | 把当前游客存档绑定为正式账号（`POST /api/register`）：入参 `data.email`、`data.password`、可选 `data.player`（缺省取 `session.player_id`）。校验失败依次抛 `HttpError(400, '请填写有效的邮箱地址。')`、`HttpError(400, '密码需要 8 至 128 个字符。')`、`HttpError(412, '当前存档已切换。')`（`data.player` 与会话存档不一致）、`HttpError(409, '当前存档已经绑定账号。')`；密码散列在事务外先算好，再进事务落库，成功返回 `{ accountId }`。参数 `req` 目前未被使用。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`hashPassword`](#u-c3789c9373) [`withTransaction`](#u-a1db5820a4)<br>← [`app.post('/api/register')`](#u-b910a6727c) |
| <a id="u-d7f6a0ba1a"></a>L288–325 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `registerAccount` 的事务体：重新读取 `players` 行，不存在抛 `HttpError(401, '存档不存在。')`，已绑定抛 409；邮箱已存在于 `accounts`（预查或插入时撞 `ER_DUP_ENTRY`）抛 `HttpError(409, '该邮箱已注册。')`。随后插入 `accounts(email, password_hash)`，把 `players.account_id` 和该存档所有 `sessions.account_id` 更新为新账号 id，并删除该存档的 `guest_devices` 映射（绑定后不再受设备限制，同一设备可再开新游客档）。 |  |
| <a id="u-e75bc83637"></a>L328–350 | 函数 | `async deleteGuestAccount(session)` | 游客自助注销存档（`POST /api/delete_guest`）：会话已绑定账号时直接抛 `HttpError(409, '正式账号不支持自助注销。')`，否则在事务里先没收未了结的股市保证金，再删除该游客存档及其所有关联数据，成功返回 `{ ok: true }`。调用方随后 `clearSessionCookie`。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`forfeitPositions`](#u-9fd9d277f7)<br>← [`app.post('/api/delete_guest')`](#u-2e9d0c2e1d) |
| <a id="u-d835be6f7b"></a>L330–349 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `deleteGuestAccount` 的事务体：再次查 `players.account_id`，存档不存在抛 `HttpError(404, '游客存档不存在或已注销。')`，已绑定账号抛 409；然后调 `forfeitPositions` 把未了结的股市保证金归入资金池，再按 `player_id` 依次删除 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的行（设备映射一并删除，所以同一设备之后可重新走游客入场）。 |  |
| <a id="u-431889965b"></a>L352–357 | 函数 | `async logout(req)` | 登出（`POST /api/logout`）：读取会话 Cookie，存在则按其 SHA-256 从 `sessions` 删除这一条会话；没有 Cookie 时静默返回，不抛错。只注销当前这一个会话，清 Cookie 由路由里的 `clearSessionCookie` 完成。 | → [`getCookie`](#u-8384069343) [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76)<br>← [`app.post('/api/logout')`](#u-24327ee434) |
| <a id="u-a4d1f9b498"></a>L359–388 | 函数 | `async resetPassword(req, data)` | 用恢复码重置密码（`POST /api/reset_password`）：入参 `data.email`、`data.code`、`data.password`；恢复码经 `normalizeRecoveryCode` 后必须匹配 `/^RIPR[A-Z0-9]{28}$/`。邮箱格式、恢复码格式、密码规则不合格以及账号不存在（「邮箱或恢复码无效。」）、恢复码不匹配/已用/过期（「恢复码无效或已过期。」）全部抛 `HttpError(400)`；恢复码按 `recovery_codes` 中 `account_id + code_hash + used_at IS NULL + expires_at > now` 查找。通过后计算新密码散列并进事务落库，无返回值；参数 `req` 未使用。 | → [`normalizeEmail`](#u-2d52560640) [`normalizeRecoveryCode`](#u-c8285dbf44) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`one`](#u-7bdae5ba16) …+4<br>← [`app.post('/api/reset_password')`](#u-daa3b564f9) |
| <a id="u-59be6fc09d"></a>L380–387 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `resetPassword` 的事务体：更新 `accounts.password_hash`，把用掉的那条 `recovery_codes.used_at` 置为当前秒数（一次性），并删除该账号名下所有存档的 `sessions` 行，使账号在全部设备上强制下线。 |  |
| <a id="u-c4b14c6ac0"></a>L391–414 | 函数 | `async issueRecoveryCode(emailRaw)` | 管理员签发一次性密码恢复码：邮箱格式不对抛 `HttpError(400)`，账号不存在抛 `HttpError(404, '账号不存在。')`；有效期为 `config.recoveryCodeTtlSec`（默认 2 小时，环境变量 `ARK_RECOVERY_TTL_HOURS`）。返回 `{ email, code, expiresAt }`，其中 `code` 是带连字符的明文（库里只存散列，明文只在这里出现一次）。仅被 `app/admin.js` 的 `issue-recovery-code` 命令调用，没有对应 HTTP 接口。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`nowSec`](#u-7ef54d3d0b) [`makeRecoveryCode`](#u-e739e5c145) …+2<br>← [`try`](#u-64e9367b24) |
| <a id="u-d428d20b53"></a>L401–411 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `issueRecoveryCode` 的事务体：先把该账号所有未使用的 `recovery_codes` 置 `used_at = now` 作废，再插入一条新记录（`code_hash` 为紧凑形式恢复码的 SHA-256、`expires_at`、`used_at` 为 NULL、`created_by` 固定为 `'admin-cli'`），保证每个账号同时只有一个有效恢复码。 |  |

### `app/catalog.js` <a id="f-46d4d69acf"></a>

> 卡池目录模块：模块加载时把 `data/catalog.json`（期 → 干员）展开成以 `<干员id>:<stage>` 为 key 的卡片元数据并推算分档，同时合并可选的 `data/card-assets.json` 卡面路径，图片地址统一带版本号 `ART_VERSION`。大隐藏单独标记、不进卡池。特殊款式的概率和种数、变成大隐藏的机会、钢印号的范围、小号界线、分布曲线和有特殊含义的号也定在这里。导出 `TIERS` 以及 `getCard`、`getPoolKeys`、`hiddenCardsOf`、`quoteKeysForSeries`、`getCatalogPayload` 等只读查询，供 `draw.js`、`showcase.js`、`stubs.js` 和 `server.js` 的 `/api/catalog`、`/api/quotes` 使用；`allIssueNumbers` 目前没有调用方。

- 类型 js · 136 行 · 5,829 字节 · blob `c5c35e9840` · 解析：acorn (module) · 索引单元 33
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/expedition/codex.js`](#f-752f4ee66a)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/stubs.js`](#f-1b08db705e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)、[`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)、[`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828)
- 引用：[`app/admin.js`](#f-fefad14ecf)、[`app/config.js`](#f-ac5176d362)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1e1474e054"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-1b6f17863a"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-a840534952"></a>L3 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |

**导出**：[`TIERS`](#u-64bef6ff0b)、[`FINISH_ODDS`](#u-ba24e616cb)、[`finishKindsOf`](#u-525f837a64)、[`HIDDEN_SHARE`](#u-299893c54c)、[`SERIAL_RANGE`](#u-c71b05741a)、[`SERIAL_LOW`](#u-10aa67e8cf)、[`SERIAL_CURVE`](#u-0d04d24681)、[`SERIAL_LUCKY`](#u-a254668640)、[`SERIAL_LUCKY_ODDS`](#u-cbfd1f4f12)、[`lowSerialOdds`](#u-1c21c314bd)、[`quoteKeysForSeries`](#u-5a298ca57c)、[`allIssueNumbers`](#u-bfa78b6dd4)、[`getPoolKeys`](#u-01615c8a4c)、[`getCard`](#u-f490bffee4)、[`hiddenCardsOf`](#u-de48fb7bdd)、[`getCatalogPayload`](#u-07c75f3369)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-820163e937"></a>L5 | const | `catalog` | 模块加载时同步读取并解析 `config.catalogPath`（默认 `data/catalog.json`）得到的原始目录：期的数组（当前 56 期、407 名干员），每项为 `{ number, tint, operators[] }`，干员含 `id`/`name`/`title`/`profession`/`team`/`editions`/`stars`/`core` 等字段。文件缺失或 JSON 非法会直接抛错使进程无法启动；只被下方的 `for` 循环展开成 `cards`/`issueCards`/`issues`。 |  |
| <a id="u-61d104ca65"></a>L6 | let | `cardAssets` 键： | 卡面资源映射，键为卡片 key（如 `char_002_amiya:1`），值为 `{ face, art, artKind, previewSerial }`（`face`/`art` 是 `./media/card-faces/…jpg`、`./media/card-art/…webp` 这样的相对路径，`artKind` 取 `print`/`print-e2-fallback`/`full`）。初值 `{}`，由紧随其后的 `try` 从 `card-assets.json` 填充（当前 784 条），构建 `cards` 时被展开合并进每张卡的元数据。 |  |
| <a id="u-1d1368f541"></a>L7–11 | 语句 | `try` | 尝试同步读取 `path.join(config.dataDir, 'card-assets.json')` 并赋给 `cardAssets`；读取或解析失败时静默吞掉异常、保持 `{}`。卡面包是可选的，旧数据目录没有它也能启动，只是卡片元数据里不会有 `face`/`art`/`artKind`/`previewSerial`。 |  |
| <a id="u-64bef6ff0b"></a>L17 | const | `TIERS` | 导出的五档顺序 `['common', 'rare', 'epic', 'legendary', 'ultimate']`（由低到高），下标即档位。它是抽取时的分档，不是星级：前两档是 5 星及以下干员的精一、精二，第三、四档是 `core` 干员（6 星和阿米娅）的精一、精二，`ultimate` 是大隐藏。`catalog.js` 用它推算每张卡的档位，`draw.js` 用它对应各档概率并遍历自动回收配置，`showcase.js` 用它比较高低，同时作为 `/api/catalog` 响应里的 `tiers`。 |  |
| <a id="u-ba24e616cb"></a>L20 | const | `FINISH_ODDS` | 每抽出特殊款式的概率（0.1），和星级无关，其余是素面。`draw.js` 的 `rollFinish` 用它，并由 `getCatalogPayload` 下发给前端概率说明。 |  |
| <a id="u-35d9c938dd"></a>L22 | const | `FINISH_KINDS` 键：`common` `rare` `epic` `legendary` `ultimate` `prism` | 每档现有的特殊款式编号，机会均等：前三档各四种，6 星精二（`legendary`）没有第 2 种，棱彩大隐藏（`prism`）只有第 4 种幻晶，红色大隐藏（`ultimate`）没有特殊款式，是空数组。编号对应前端 `pass-traits.js` 的 `FINISHES`，两边要一致。 |  |
| <a id="u-525f837a64"></a>L23 | 函数 | `finishKindsOf(card)` | 导出：返回一款卡现有的特殊款式编号数组，棱彩大隐藏按 `prism` 取，其余按分档取。`draw.js` 的 `rollFinish`、`rollHidden`、`givePass` 都用它。 | ← [`rollFinish`](#u-6e0408cf07) [`rollHidden`](#u-c456c69b5e) [`givePass`](#u-1cdbeeb278) |
| <a id="u-299893c54c"></a>L25 | const | `HIDDEN_SHARE` | 抽中特殊款式的 6 星（或阿米娅）精二变成大隐藏的机会（0.05）。`draw.js` 的 `rollHidden` 用它，并由 `getCatalogPayload` 以 `hidden_share` 下发给前端概率说明。 |  |
| <a id="u-c71b05741a"></a>L32 | const | `SERIAL_RANGE` | 钢印号的初始范围（10000，即 0000–9999，其中 0000 抽不到）。`draw.js` 的 `takeSerial` 从它开始发号，快发完时扩大十倍；`getCatalogPayload` 下发给前端概率说明。 |  |
| <a id="u-10aa67e8cf"></a>L33 | const | `SERIAL_LOW` | 小号的界线（100）：小于它的钢印号只发给特殊款式。 |  |
| <a id="u-0d04d24681"></a>L34 | const | `SERIAL_CURVE` | 钢印号分布曲线的指数（1.25）：抽到小于 n 的概率是 n 除以范围再取这个次方，大于 1 所以号码越小越难出；0000 不参与抽取，见 `draw.js` 的 `keepSerial`。 |  |
| <a id="u-a254668640"></a>L36–41 | const | `SERIAL_LUCKY` | 有特殊含义的钢印号集合：520、1314 一类的谐音号，1024、2333 等常见梗，三位和四位的叠号与顺子。抽中后还要过 `SERIAL_LUCKY_ODDS` 一关，所以比旁边的号难出得多。 |  |
| <a id="u-cbfd1f4f12"></a>L42 | const | `SERIAL_LUCKY_ODDS` | 抽中有特殊含义的号时真正留下的机会（0.1），没留下就重抽。 |  |
| <a id="u-1c21c314bd"></a>L43 | 函数 | `lowSerialOdds(range = SERIAL_RANGE)` | 算出每抽得到小号（小于 `SERIAL_LOW`）的概率，默认范围下约 0.316%，范围扩大后更低。`rollSerial` 和 `getCatalogPayload` 使用。 | ← [`getCatalogPayload`](#u-07c75f3369) [`rollSerial`](#u-e5a22e6382) |
| <a id="u-1ef79f611f"></a>L46 | const | `ART_VERSION` | 卡面、立绘、小图（`tools/make-thumbs.mjs` 画的）和深度图共用的版本号，拼在图片地址后面；换过图之后加 1，否则浏览器接着用旧缓存。 |  |
| <a id="u-87bbcaa2dd"></a>L47 | 函数 | `versioned(url)` | 给图片地址加上 `?v=<ART_VERSION>`；地址为空时原样返回。 | ← [`add`](#u-51380433e0) |
| <a id="u-0240b725ad"></a>L50 | const | `cards` | `Map`：卡片 key（`<干员id>:<stage>`，如 `char_002_amiya:1`）→ 卡片元数据 `{ key, id, name, title, number, stage, rarity, prism, core, stars, profession, team, tint }`，大隐藏另有 `hidden` 和 `retired`，外加可选的 `face`/`art`/`artKind`/`previewSerial`。模块加载时由内部的 `add` 填充（784 张能直接抽到的，加 278 张大隐藏），是 `getCard`、`hiddenCardsOf`、`getCatalogPayload` 的数据源。 |  |
| <a id="u-5a6b2ac9d2"></a>L51 | const | `issueCards` | `Map`：期号 `number`（数字）→ 该期全部卡片 key 的数组（按目录中干员顺序，每名干员 stage 1 在前）。供 `quoteKeysForSeries`、`allIssueNumbers`、`getPoolKeys` 按期查询。 |  |
| <a id="u-2c44a3e5b9"></a>L52 | const | `issues` | 按 `catalog.json` 顺序排列的期列表，每项 `{ number, tint, cards }`，其中 `cards` 与 `issueCards` 里存的是同一个 key 数组引用。只被 `getCatalogPayload` 用来输出响应的 `issues`。 |  |
| <a id="u-40924dac9f"></a>L54–93 | 语句 | `for (… of catalog)` | 模块加载时把原始目录展开为卡片：每名干员按 `editions`（钳制到 1~2）生成 stage 1/2 的卡，档位按 `TIERS[(core ? 2 : 0) + stage - 1]` 计算（非核心 1 阶 `common`、2 阶 `rare`；核心 1 阶 `epic`、2 阶 `legendary`），key 收进 `issueCards` 和 `issues`。资源表里有 stage 3、4 图片的再各加一张大隐藏，档位 `ultimate`、带 `hidden: true`，只进 `cards`、不进卡池；干员不是 `core` 的标 `retired: true`，表示不再产出、只供早先抽到的人查看和回收。 | → [`add`](#u-51380433e0) |
| <a id="u-51380433e0"></a>L57–81 | 函数 | ↳ `add(operator, stage, rarity, more)` | 拼好一张卡的元数据存进 `cards` 并返回 key：`name` 缺省回退为 `id`、`tint` 回退 `#888888`、`stars` 回退 0，stage 4 的 `prism` 为 `true`；`more` 是大隐藏额外的字段。再把 `cardAssets[key]` 的卡面字段合并进去，其中 `face`、`art` 和另外拼出的缩略图 `thumb` 都经 `versioned` 加上版本号。 | → [`versioned`](#u-87bbcaa2dd)<br>← [`for (… of catalog)`](#u-40924dac9f) |
| <a id="u-1209c88427"></a>L96–99 | 语句 | `for (… of cards.values())` | 给同一位干员的两张卡互相挂上 `pair`（对方的 `face` 地址），光栅卡倾斜时翻到它；没有另一阶段或对方没有卡面的不挂。 |  |
| <a id="u-5a298ca57c"></a>L101–105 | 函数 | `quoteKeysForSeries(series)` | 返回某卡池需要报价的卡片 key 列表：`series` 不是非负整数返回 `null`；`0`（混池）返回所有期的 key 拼接；其余返回该期的 key 数组，期号不存在返回 `null`。被 `server.js` 的 `POST /api/quotes` 使用，返回 `null` 时该接口回 400「期数不存在。」。 | ← [`app.post('/api/quotes')`](#u-0d6ec19451) |
| <a id="u-bfa78b6dd4"></a>L107–109 | 函数 | `allIssueNumbers()` | 返回 `issueCards` 中全部期号组成的新数组（按目录顺序）。已导出，但目前 `app/` 内没有任何调用方。 |  |
| <a id="u-01615c8a4c"></a>L112–115 | 函数 | `getPoolKeys(series)` | 返回一个卡池里能直接抽到的卡片 key：`series === 0` 为全部各期合起来（混池），否则为该期的 key 数组，期号不存在时返回空数组 `[]`（与 `quoteKeysForSeries` 返回 `null` 不同，也不校验入参类型）。都不含大隐藏。被 `draw.js` 的 `buildPool` 调用，空数组会触发 400「这个卡池不存在。」；`stubs.js` 用它数总款数。 | ← [`buildPool`](#u-33b528eac4) [`emptyOverview`](#u-42d48c848b) |
| <a id="u-f490bffee4"></a>L117–119 | 函数 | `getCard(key)` | 按卡片 key 从 `cards` 取元数据对象，找不到返回 `null`。返回的是 Map 中的同一对象引用，调用方不应修改；被 `draw.js`（建池）和 `showcase.js`（排序比较、拼展示卡信息）使用。 | ← [`buildPool`](#u-33b528eac4) [`givePass`](#u-1cdbeeb278) [`keeper`](#u-d8d0a83d5e) [`todayMatch`](#u-6cd9c652e5) [`sparringPartner`](#u-8325928129) [`nameOf`](#u-6783d92f4f) …+13 |
| <a id="u-de48fb7bdd"></a>L122–125 | 函数 | `hiddenCardsOf(card)` | 返回一张卡能变成的大隐藏：`core` 干员的精二返回 stage 3（红色）和 stage 4（棱彩）两张，其余返回空数组。被 `draw.js` 的 `rollHidden` 使用。 | ← [`rollHidden`](#u-c456c69b5e) |
| <a id="u-323ee5e930"></a>L124 | 回调 | ↳ `[3, 4].map(fn) callback(stage)` | （内联小回调） |  |
| <a id="u-07c75f3369"></a>L127–136 | 函数 | `getCatalogPayload()` | 组装 `GET /api/catalog` 的响应 `{ tiers, finish_odds, serial, hidden_share, issues, cards }`：`tiers` 即 `TIERS`，`finish_odds` 是每抽出特殊款式的概率，`serial` 是钢印号的范围、小号界线和小号概率 `{ range, low, low_odds }`，`hidden_share` 是变成大隐藏的机会，`issues` 是每期 `{ number, tint, cards }` 的浅拷贝（`cards` 不含大隐藏），`cards` 是全部卡片元数据数组（含大隐藏）。该接口不需要登录；前端 `public/_v024/minigames/pass/app.js` 和脚本 `design/card3d-all/build-cards.mjs` 通过它获取卡池目录。 | → [`lowSerialOdds`](#u-1c21c314bd)<br>← [`table`](#u-c76935eb6c) [`app.get('/api/catalog')`](#u-6474390472) [`test('队伍加成：每个职业的两档都触发，效果和说明一样')`](10-deploy-meta.md#u-91265fc8ab) [`test('敌人、专属牌和借用干员都是目录里真有的干员，首领是 6 星精二')`](10-deploy-meta.md#u-0e575882f8) [`test('每位干员固定带三张牌，有攻有防；同职业的带法不止一种')`](10-deploy-meta.md#u-accb471273) [`visible`](10-deploy-meta.md#u-be4ed0498d) …+1 |
| <a id="u-ef973d04a4"></a>L133 | 回调 | ↳ `issues.map(fn) callback(issue)` | （内联小回调） |  |

### `app/config.js` <a id="f-ac5176d362"></a>

> 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、安装包发布目录、模拟股市与汇率开关）。模块加载时一次性求值，之后不会再读环境变量；`server.js`、`auth.js`、`db.js`、`catalog.js`、`state.js`、`market.js`、`market-macro.js`、`release.js` 都从这里取配置。`ARK_TRUST_PROXY` 由 `proxyHops` 检查，写错会直接报错。所有 `ARK_*` 变量都有默认值，不设任何环境变量也能在 `127.0.0.1:3010` 启动。

- 类型 js · 52 行 · 2,518 字节 · blob `5b6c3d55bd` · 解析：acorn (module) · 索引单元 9
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/dev.js`](#f-533c6ec596)、[`app/market-macro.js`](#f-eb4b31f808)、[`app/market.js`](#f-e2b32bc91f)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)、[`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)、[`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136)
- 引用：[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-76933b9b10"></a>L1 | `node:path` | `path` | 外部模块 |
| <a id="u-d39562e01c"></a>L2 | `node:url` | `fileURLToPath` | 外部模块 |

**导出**：[`proxyHops`](#u-7c07976af6)、[`config`](#u-7a3611c5eb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0a6b080463"></a>L4 | const | `rootDir` | 仓库根目录的绝对路径（`app/` 的上一级），由 `import.meta.url` 推算。未导出，只用来拼出默认的 `dataDir`。 |  |
| <a id="u-c778997391"></a>L5 | const | `dataDir` | 数据目录：优先取环境变量 `ARK_DATA_DIR`，否则为 `<rootDir>/data`。`config.seedPath`、`config.catalogPath` 和默认的 `config.sqlitePath` 都由它拼出，并以 `config.dataDir` 导出（`catalog.js` 用它查找可选的 `card-assets.json`）。 |  |
| <a id="u-5be7e22f94"></a>L7–10 | 函数 | `intEnv(name, fallback)` | 读取名为 `name` 的环境变量并用 `Number.parseInt(…, 10)` 转成整数；未设置、为空或解析不出数字时返回 `fallback`。不做范围校验：`0` 和负数会被原样采用，`12abc` 这类值会被解析成 `12`。 | ← [`config`](#u-7a3611c5eb) |
| <a id="u-7c07976af6"></a>L17–23 | 函数 | `proxyHops(value = '')` | 把 `ARK_TRUST_PROXY` 的文字换成信任的代理层数：不写或 `true` 是 1，`false` 是 0，一位数字按原样，其他写法直接抛错，服务起不来。 | ← [`hops`](#u-2f08d68ca8) [`test('ARK_TRUST_PROXY 的写法：层数、true、false，其他写法直接报错')`](10-deploy-meta.md#u-ef76697aa9) |
| <a id="u-2f08d68ca8"></a>L25 | const | `hops` | 信任的代理层数，模块加载时算一次，供 `config.trustProxy` 用。 | → [`proxyHops`](#u-7c07976af6) |
| <a id="u-7a3611c5eb"></a>L27–52 | const | `config` 键：`nodeEnv` `host` `port` `cookieName` `sessionDays` `sessionTtlSec` `dataDir` `seedPath` `catalogPath` `sqlitePath` `releaseDir` `trustProxy` … | 全局配置对象，模块加载时由环境变量一次性求值，括号内为默认值：`host`←`ARK_HOST`（`127.0.0.1`）、`port`←`ARK_PORT`（3010）、`cookieName`←`ARK_COOKIE_NAME`（`ark_sid`）、`sessionDays`←`ARK_SESSION_DAYS`（30）及其换算的 `sessionTtlSec`（天数×86400）、`dataDir`←`ARK_DATA_DIR`（`<仓库根>/data`）、`sqlitePath`←`ARK_DB_PATH`（`<dataDir>/ark-game.sqlite`）、`releaseDir`←`ARK_RELEASE_DIR`（`<dataDir>/app`）、`trustProxy`←`ARK_TRUST_PROXY`（默认信一层，由 `proxyHops` 换算；是按层数判断的函数，不能直接给 Fastify 数字，否则它谁都不信；0 层时为 `false`）、`bodyLimit`←`ARK_BODY_LIMIT`（2 MiB）、`logLevel`←`ARK_LOG_LEVEL`（`info`）、`loginRateLimit`/`loginRateWindowSec`←`ARK_LOGIN_RATE_LIMIT`/`ARK_LOGIN_RATE_WINDOW_SEC`（300 秒内 60 次）、`guestRateLimit`←`ARK_GUEST_RATE_LIMIT`（30，每 10 分钟）、`recoveryCodeTtlSec`←`ARK_RECOVERY_TTL_HOURS`（2 小时，换算成秒）、`dailyResetHour`←`ARK_DAILY_RESET_HOUR`（4）、`marketEnabled`←`ARK_MARKET_ENABLED`（仅 `false` 关闭）、`marketPool`←`ARK_MARKET_POOL`（50000，最低 1000）、`fxEnabled`←`ARK_FX_ENABLED`（仅 `false` 关闭）、`fxBaseUrl`←`ARK_FX_BASE_URL`（`https://api.frankfurter.dev`）、`nodeEnv`←`NODE_ENV`（`production`）。`seedPath` 和 `catalogPath` 没有独立的环境变量，固定为 `<dataDir>/seed-state.json` 和 `<dataDir>/catalog.json`，因此只随 `ARK_DATA_DIR` 变动。`nodeEnv` 和 `sessionDays` 目前在 `app/` 内没有任何读取方；其余字段分别被 `server.js`、`auth.js`、`db.js`、`catalog.js`、`state.js`、`release.js`、`market.js`、`market-macro.js` 使用。 | → [`intEnv`](#u-5be7e22f94) |
| <a id="u-dd9eb8961f"></a>L40 | 回调 | ↳ `(anonymous fn)(address, hop)` | （内联小回调） |  |

### `app/db.js` <a id="f-c18ecdc614"></a>

> SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 `sql/sqlite-schema.sql` 建表。导出 `query`、`one`、`withTransaction`、`closeDb`；所有访问都经一个 Promise 串行队列排队，并把 MySQL 风格的 SQL、绑定参数和约束错误码（统一成 `ER_DUP_ENTRY`）适配到 SQLite。被 `auth.js`、`draw.js`、`showcase.js`、`server.js`、`admin.js` 使用。

- 类型 js · 91 行 · 2,815 字节 · blob `a032f34827` · 解析：acorn (module) · 索引单元 28
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/play.js`](#f-104ee3933e)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/farm.js`](#f-91f4013c4d)、[`app/idempotent.js`](#f-3d5222ed76)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870)、[`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)、[`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)、[`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7)
- 引用：[`app/config.js`](#f-ac5176d362)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-18041c6ac9"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-59aa5dc1c6"></a>L2 | `node:path` | `path` | 外部模块 |
| <a id="u-791b41fab6"></a>L3 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-87eeed9004"></a>L4 | `better-sqlite3` | `Database` | 外部模块 |
| <a id="u-61ee735d19"></a>L5 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |

**导出**：[`query`](#u-6b241a7273)、[`one`](#u-7bdae5ba16)、[`withTransaction`](#u-a1db5820a4)、[`closeDb`](#u-a340257321)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-64c62e6076"></a>L7 | const | `rootDir` | 仓库根目录的绝对路径（`app/` 的上一级），由 `import.meta.url` 推出。本文件只用它来定位 `sql/sqlite-schema.sql`。 |  |
| <a id="u-7650fc0806"></a>L8 | const | `schemaPath` | `sql/sqlite-schema.sql` 的绝对路径；模块加载时该文件被读取并整体执行，用于建表。 |  |
| <a id="u-5bf17d010f"></a>L9 | 语句 | `fs.mkdirSync(path.dirname(config.sqlitePath))` | 模块加载时递归创建 SQLite 文件所在目录（`config.sqlitePath` 的父目录，默认 `data/`，可由 `ARK_DB_PATH` 改到别处），保证随后打开数据库不会因目录不存在而失败。 |  |
| <a id="u-1ce2d9ac66"></a>L10 | const | `db` | 全进程唯一的 `better-sqlite3` 连接，打开 `config.sqlitePath`（默认 `data/ark-game.sqlite`，不存在则新建）。模块私有、不导出，所有读写都经 `executeNow` 走它，`closeDb` 负责关闭。 |  |
| <a id="u-514025859e"></a>L11 | 语句 | `db.pragma('journal_mode = WAL')` | 把数据库日志模式设为 WAL（库文件旁会出现 `-wal`/`-shm` 文件），减少读写互相阻塞并提高写入性能。 |  |
| <a id="u-496f40b901"></a>L12 | 语句 | `db.pragma('foreign_keys = ON')` | 打开 SQLite 的外键约束（默认关闭），使 schema 中 `sessions`/`guest_devices`/`recovery_codes` 的 `ON DELETE CASCADE` 以及 `players.account_id`、`sessions.account_id` 的 `ON DELETE SET NULL` 真正生效。 |  |
| <a id="u-7f4dbb7f93"></a>L13 | 语句 | `db.pragma('busy_timeout = 5000')` | 设置 `busy_timeout = 5000`：数据库被其他连接或进程（例如同时运行的 `admin.js` 命令行）锁住时，最多等待 5 秒再报 `SQLITE_BUSY`。 |  |
| <a id="u-635920d5da"></a>L14 | 语句 | `db.exec(fs.readFileSync(schemaPath, 'utf8'))` | 每次启动同步读取并执行 `sql/sqlite-schema.sql` 全文：用 `CREATE TABLE/INDEX IF NOT EXISTS` 建好 `accounts`、`players`、`sessions`、`guest_devices`、`recovery_codes`、`idempotency`、`pass_serials`、`pass_counters`、`schema_migrations`，并 `INSERT OR IGNORE` 写入 `instance` 计数器和迁移版本记录。语句全部幂等，可重复执行。 |  |
| <a id="u-8f881f403d"></a>L18 | let | `tail` | 串行队列的队尾 Promise（初值为已 resolve）。`enqueue` 把每个任务接在它后面，并把它更新为「该任务结束（无论成败）」的 Promise，因此所有数据库访问严格按入队顺序逐个执行，事务进行期间其他请求的语句不会插进来。 |  |
| <a id="u-d460032595"></a>L20–24 | 函数 | `enqueue(task)` | 把 `task` 排到队列末尾：等前一个任务结束后执行它，返回带有 `task` 返回值或异常的 Promise；同时把 `tail` 换成吞掉成败的版本，保证一个任务失败不会卡死后面的任务。`query`、`withTransaction`、`closeDb` 都通过它入队。 | ← [`query`](#u-6b241a7273) [`withTransaction`](#u-a1db5820a4) [`closeDb`](#u-a340257321) |
| <a id="u-9d7e2795fe"></a>L22 | 回调 | ↳ `result.then(fn) callback #0()` | （内联小回调） |  |
| <a id="u-021255be54"></a>L22 | 回调 | ↳ `result.then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-44828f47b2"></a>L26–31 | 函数 | `normalizeParam(value)` | 把绑定参数转成 `better-sqlite3` 能接受的值：`undefined` → `null`，布尔 → `1`/`0`，`Date` → ISO 字符串，其余原样返回。由 `executeNow` 对每个参数调用。 |  |
| <a id="u-452ee5ee12"></a>L33–38 | 函数 | `adaptSql(sql)` | 把沿用 MySQL 写法的 SQL 改写成 SQLite 方言（正则、不区分大小写）：删除 `FOR UPDATE`，`NOW()` → `CURRENT_TIMESTAMP`，`INSERT IGNORE INTO` → `INSERT OR IGNORE INTO`。业务代码因此可以继续写 MySQL 风格语句，行锁语义由串行队列加 `BEGIN IMMEDIATE` 代替。 | ← [`executeNow`](#u-e5459c38d3) |
| <a id="u-e5459c38d3"></a>L40–61 | 函数 | `executeNow(sql, params = [])` | 同步执行一条语句：SQL 经 `adaptSql` 后 `db.prepare`（每次重新 prepare、无缓存），参数经 `normalizeParam`；读语句（`statement.reader`）返回行数组，写语句返回仿 mysql2 的 `{ affectedRows, insertId }`。`code` 以 `SQLITE_CONSTRAINT` 开头的错误会被改抛为 `code = 'ER_DUP_ENTRY'` 的新 Error（原码保存在 `sqliteCode`）——所有约束冲突（含外键、NOT NULL）都映射成它，`auth.js` 靠这个码识别重复邮箱、重复设备映射和玩家编号撞号。 | → [`adaptSql`](#u-452ee5ee12)<br>← [`query`](#u-6b241a7273) [`conn.execute`](#u-3dbfd5248a) |
| <a id="u-6b241a7273"></a>L63–65 | 函数 | `query(sql, params = [])` | 导出的单语句入口：把 `executeNow(sql, params)` 放进串行队列并返回 Promise，`SELECT` 得到行数组，写语句得到 `{ affectedRows, insertId }`。在事务之外使用（`auth.js`、`admin.js`、`server.js`、`showcase.js`）；不要在 `withTransaction` 的回调里 await 它，否则它排在当前事务之后，双方互相等待而卡死。 | → [`enqueue`](#u-d460032595) [`executeNow`](#u-e5459c38d3)<br>← [`try`](#u-64e9367b24) [`sessionByToken`](#u-f9bdcb70cb) [`getSessionDetailed`](#u-3f4e269678) [`logout`](#u-431889965b) [`one`](#u-7bdae5ba16) [`runMaintenance`](#u-28387ee79e) …+9 |
| <a id="u-45b79d56d3"></a>L64 | 回调 | ↳ `enqueue(fn) callback()` | （内联小回调） |  |
| <a id="u-7bdae5ba16"></a>L67–70 | 函数 | `async one(sql, params = [])` | 执行 `query` 并返回第一行，没有行时返回 `null`；若执行的是写语句（结果不是数组）同样返回 `null`。被 `auth.js`、`admin.js` 用来查询单条记录。 | → [`query`](#u-6b241a7273)<br>← [`findAccount`](#u-89fcf03381) [`login`](#u-f53ca726ec) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-a1db5820a4"></a>L72–87 | 函数 | `withTransaction(fn)` | 导出的事务入口：把整个事务作为一个任务入队，`BEGIN IMMEDIATE` 后以只含 `execute(sql, params)` 的 `conn` 调用 `fn(conn)`，成功则 `COMMIT` 并返回 `fn` 的结果，抛错则 `ROLLBACK` 后原样重抛。事务会占住队列直到结束，回调内必须用 `conn.execute` 而不是 `query`/`one`；被 `auth.js`、`draw.js`、`showcase.js` 使用。 | → [`enqueue`](#u-d460032595)<br>← [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`deleteGuestAccount`](#u-e75bc83637) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) …+38 |
| <a id="u-bcd7e7a9d6"></a>L73–86 | 回调 | ↳ `async enqueue(fn) callback()` | 实际在队列里执行的事务体：`db.exec('BEGIN IMMEDIATE')` 立即获取写锁，构造 `conn = { execute }`，`await fn(conn)` 后 `COMMIT` 并返回结果；出错时尝试 `ROLLBACK`（回滚自身的异常被忽略）再重抛原错误。 |  |
| <a id="u-3dbfd5248a"></a>L76 | 函数 | 　↳ `async conn.execute(sql, params = [])` | 事务内的语句执行器：直接调用 `executeNow`（不再入队），并把结果包成单元素数组返回，以模仿 mysql2 的 `[rows, fields]`，所以调用方写 `const [rows] = await conn.execute(...)`。写语句时数组首元素是 `{ affectedRows, insertId }`。 | → [`executeNow`](#u-e5459c38d3) |
| <a id="u-a340257321"></a>L89–91 | 函数 | `async closeDb()` | 把 `db.close()` 排到队列末尾并等待，即等所有已入队的语句和事务跑完后再关闭连接。`server.js` 的 `shutdown`（收到 `SIGINT`/`SIGTERM`）和 `admin.js` 命令行结束时调用。 | → [`enqueue`](#u-d460032595)<br>← [`try`](#u-64e9367b24) [`shutdown`](#u-5d5c668ec4) |
| <a id="u-c100b796b2"></a>L90 | 回调 | ↳ `enqueue(fn) callback()` | （内联小回调） |  |

### `app/dev.js` <a id="f-533c6ec596"></a>

> 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.nginx.conf` 一致，不用装 nginx。只用于开发，默认只限本机访问，数据库用 `data/dev.sqlite`。

- 类型 js · 95 行 · 3,995 字节 · blob `be5188cb07` · 解析：acorn (module) · 索引单元 28
- 被引用：[`package.json`](10-deploy-meta.md#f-7030d0b2f7)、[`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70)、[`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/server.js`](#f-75230ab44c)、[`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-548adb48be"></a>L9 | `node:fs` | `fs` | 外部模块 |
| <a id="u-c026a249ff"></a>L10 | `node:http` | `http` | 外部模块 |
| <a id="u-6b829f5ba7"></a>L11 | `node:path` | `path` | 外部模块 |
| <a id="u-07309298cb"></a>L12 | `node:url` | `fileURLToPath` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-99e1ab6edc"></a>L14 | const | `root` | 仓库根目录，由本文件的位置推出。 |  |
| <a id="u-c2efc108a7"></a>L15 | const | `publicDir` | 网页文件的根目录 `public/`，`sendFile` 不会给出它外面的文件。 |  |
| <a id="u-97bf4026a6"></a>L16 | const | `HOME` | 游戏页面的路径，和 nginx 配置里的一致；接口在它下面的 `api/`。 |  |
| <a id="u-55da1b707a"></a>L17–28 | const | `TYPES` 键：`.html` `.js` `.css` `.webmanifest` `.json` `.svg` `.png` `.jpg` `.webp` `.woff2` | 扩展名到 `Content-Type` 的对照表，没列出的按二进制文件发送。 |  |
| <a id="u-c6edcacc04"></a>L30 | 语句 | `process.env.ARK_DB_PATH \|\|=` | 没设 `ARK_DB_PATH` 时用 `data/dev.sqlite`，不碰正式库；要在加载 `config.js` 之前设好。 |  |
| <a id="u-5e672ddfa9"></a>L31 | 语句 | `process.env.ARK_LOG_LEVEL \|\|=` | 没设日志级别时只显示警告以上，终端里才看得清网址。 |  |
| <a id="u-690d888d79"></a>L32 | 语句 | `process.env.ARK_HOST =` | 服务端固定只在本机监听，对外由网页端口转发。 |  |
| <a id="u-f3cca31b82"></a>L34–45 | 函数 | `forward(req, res, port)` | 把接口请求转给服务端：去掉页面路径前缀，补上 `X-Forwarded-For` 和 `X-Forwarded-Proto`，响应原样返回；服务端连不上时回 502。 | ← [`web`](#u-02e1f83430) |
| <a id="u-e3d8058f30"></a>L36–39 | 回调 | ↳ `http.request({ host: '127.0.0.1', port, method: req.…) call…(reply)` | 收到服务端的响应后，把状态码、响应头和内容原样转回浏览器。 |  |
| <a id="u-355403c165"></a>L40–43 | 回调 | ↳ `upstream.on('error') callback()` | 服务端连不上时回 502；响应已经开始就直接断开。 |  |
| <a id="u-7418935bca"></a>L47–70 | 函数 | `sendFile(res, pathname)` | 发送 `public/` 里的文件，以 `/` 结尾时给 `index.html`。路径解码失败回 400；走出 `public/`、经过点开头的名字或文件不存在回 404；目录没带末尾的 `/` 时 301 到带 `/` 的地址。一律不缓存，改了网页刷新就能看到。 | ← [`web`](#u-02e1f83430) |
| <a id="u-499b891da8"></a>L57 | 回调 | ↳ `inside.split(path.sep).some(fn) callback(part)` | （内联小回调） |  |
| <a id="u-5e85048650"></a>L61–64 | 回调 | ↳ `stream.on('open') callback()` | 文件打开成功后才写响应头并开始发送。 |  |
| <a id="u-2d834efd9f"></a>L65–68 | 回调 | ↳ `stream.on('error') callback()` | 文件不存在或读不了时回 404；已经开始发送就直接断开。 |  |
| <a id="u-3b96a36006"></a>L69 | 回调 | ↳ `res.on('close') callback()` | （内联小回调） |  |
| <a id="u-df56fbf699"></a>L72 | 语句 | `console.log(fs.existsSync(process.env.ARK_DB_PATH) …)` | 提示正在启动；数据库还不存在时说明第一次要先生成一周的行情。 |  |
| <a id="u-af331ef1ef"></a>L73 | const | `{ config }` | 环境变量设好以后再加载配置，用其中的 `port` 转发接口。 |  |
| <a id="u-773019e32b"></a>L74–80 | 语句 | `try` | 在同一个进程里启动服务端。`fastify` 或 `better-sqlite3` 没装好、或装的时候用的 Node 版本不同，就提示该用的 Node 版本并退出；其他错误照常抛出。 |  |
| <a id="u-02e1f83430"></a>L82–88 | const | `web` | 网页服务器：`api/` 开头的转给服务端，根路径跳到游戏页面，`/favicon.ico` 跳到 `favicon.png`，其余按文件处理。 | → [`forward`](#u-f3cca31b82) [`sendFile`](#u-7418935bca) |
| <a id="u-8bc52cb17d"></a>L82–88 | 回调 | ↳ `http.createServer(fn) callback(req, res)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-944460e00a"></a>L89–92 | 语句 | `web.on('error')` | 端口被占用时提示用 `ARK_DEV_PORT` 换一个；出错都退出。 |  |
| <a id="u-dcb03ff2ae"></a>L89–92 | 回调 | ↳ `web.on('error') callback(error)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2e251bae1f"></a>L93–95 | 语句 | `web.listen(Number(process.env.ARK_DEV_PORT \|\| 8080))` | 按 `ARK_DEV_PORT`（默认 8080）和 `ARK_DEV_HOST`（默认只限本机）监听，就绪后打印网址。 |  |
| <a id="u-c0980ec927"></a>L93–95 | 回调 | ↳ `web.listen(Number(process.env.ARK_DEV_PORT \|\| 8080)) callba…()` | （与所在语句同范围，说明见其上级） |  |

### `app/draw.js` <a id="f-4d730287a9"></a>

> 抽卡与自动回收的服务端逻辑。导出 `draw`（`POST /api/draw`）和 `setAutoSell`（`POST /api/set_auto_sell`），以及管理命令用的 `givePass`（手动发卡）；前两者都经 `idempotent.js` 的 `runIdempotent` 在单个事务里读改写 `players.state_json`，并用 `idempotency` 表按 `request_id` 去重重放。文件内还包含概率归一化与建池、随机取卡、款式（`rollFinish`）、大隐藏（`rollHidden`）、钢印号（`rollSerial`）与磨损（`rollWear`）的随机、回收估价、自动回收判定，以及同款不重复的钢印号（`takeSerial`，记在 `pass_stamps`）和实例号（`pass_counters`）的分配。

- 类型 js · 363 行 · 15,726 字节 · blob `c11c55408b` · 解析：acorn (module) · 索引单元 37
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/server.js`](#f-75230ab44c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/idempotent.js`](#f-3d5222ed76)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-21b2fb70f7"></a>L1 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-fa53d1a86f"></a>L2 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-64fa103957"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-c8cac16391"></a>L4–7 | `./catalog.js` | `FINISH_ODDS, HIDDEN_SHARE, SERIAL_CURVE, SERIAL_LOW, SERIAL_LUCKY, SERIAL_LUCKY_ODDS, SERIAL_RANGE, TIERS, finishKindsOf, getCard, getPoolKeys, hiddenCardsOf, lowSerialOdds` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-7c706a1a43"></a>L8 | `./idempotent.js` | `runIdempotent` | [`app/idempotent.js`](#f-3d5222ed76) |

**导出**：[`rollFinish`](#u-6e0408cf07)、[`rollHidden`](#u-c456c69b5e)、[`rollWear`](#u-fd2ea5775b)、[`rollSerial`](#u-e5a22e6382)、[`keepSerial`](#u-9728b37e4c)、[`buildPool`](#u-33b528eac4)、[`draw`](#u-8ef6488261)、[`givePass`](#u-1cdbeeb278)、[`setAutoSell`](#u-a99a05d5aa)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c0039fa0f1"></a>L10 | const | `RARITY_BASE` 键：`common` `rare` `epic` `legendary` `ultimate` | 各稀有度的基础回收价（缘元）：`common` 1、`rare` 10、`epic` 30、`legendary` 100、`ultimate` 500。`valuation` 以它为基数计算成色加成、低编号加成和中度磨损折价；未知稀有度按 1 处理。 |  |
| <a id="u-e165ae2fe2"></a>L11–23 | const | `DEFAULT_AUTO_SELL` 键：`enabled` `tiers` `protect_serial_lte` `protect_heavy` `keep_last` | 自动回收配置的默认值：总开关 `enabled: false`；`tiers` 里 `common`/`rare`/`epic` 默认参与回收、`legendary` 和 `ultimate` 不参与，`keep_wear_lt` 分别为 0 / 0.9 / 0.9 / 0.7 / 0.7（磨损低于该值的保留）；`protect_serial_lte: 10`、`protect_heavy: false`、`keep_last: false`。作为 `normalizeAutoSellConfig` 的兜底值，比 `data/seed-state.json` 里的 `auto_sell_cfg` 多 `ultimate` 一档，旧存档缺这一档时用它补。 |  |
| <a id="u-eb41f452cb"></a>L25–27 | 函数 | `randomUnit()` | 用 `crypto.randomInt(0, 1_000_000) / 1_000_000` 生成 `[0, 1)` 内的密码学安全随机数，粒度为百万分之一。用于抽卡掷点（`pickFromPool`）和生成实例磨损值 `wear_float`（`drawCore`）。 | ← [`rollFinish`](#u-6e0408cf07) [`rollHidden`](#u-c456c69b5e) [`rollWear`](#u-fd2ea5775b) [`rollSerial`](#u-e5a22e6382) [`keepSerial`](#u-9728b37e4c) [`pickFromPool`](#u-1af42d16d4) |
| <a id="u-6e0408cf07"></a>L30–33 | 函数 | `rollFinish(card, unit = randomUnit())` | 抽一次款式：`unit` 小于 `FINISH_ODDS` 且这种卡有特殊款式时，从 `finishKindsOf(card)` 给出的几种里等概率取一种，否则返回 0，即素面；没有特殊款式的卡（红色大隐藏）总是 0。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-eb41f452cb) [`finishKindsOf`](#u-525f837a64)<br>← [`drawCore`](#u-7307c07bd6) |
| <a id="u-c456c69b5e"></a>L36–42 | 函数 | `rollHidden(card, unit = randomUnit(), unit2 = randomUnit())` | 判定抽中特殊款式的卡要不要换成大隐藏：`hiddenCardsOf` 有结果且 `unit` 小于 `HIDDEN_SHARE` 时返回 `{ card, finish }`，红色和棱彩各一半，款式从默认款式和 `finishKindsOf` 给出的特殊款式里等概率取（红色的只有默认款式，棱彩的是殿堂和幻晶各半）；否则返回 `null`。两个随机数测试时可以传入。 | → [`randomUnit`](#u-eb41f452cb) [`hiddenCardsOf`](#u-de48fb7bdd) [`finishKindsOf`](#u-525f837a64)<br>← [`drawCore`](#u-7307c07bd6) |
| <a id="u-fd2ea5775b"></a>L48–51 | 函数 | `rollWear(count, special = false, unit = randomUnit())` | 生成一张卡的磨损值（0 最新、1 最旧，保留 6 位小数）。素面：单次请求不足 10 张按 `u^0.55`，平均约 0.65，偏旧；10 张以上用 `u^1.3`，平均约 0.43，偏新，两种都能取到整个范围。特殊款式和大隐藏（`special` 为真）不分张数，用 `0.5 × u^1.5`，平均约 0.2，最高 0.5。 | → [`randomUnit`](#u-eb41f452cb)<br>← [`drawCore`](#u-7307c07bd6) [`givePass`](#u-1cdbeeb278) |
| <a id="u-e5a22e6382"></a>L57–63 | 函数 | `rollSerial(special, range = SERIAL_RANGE, unit = randomUnit())` | 抽一个钢印号（0 到 `range - 1`），不查是否重复。素面只会得到 `SERIAL_LOW` 以上的号；特殊款式和大隐藏（`special`）里有 `lowSerialOdds / FINISH_ODDS` 的份额落在小号，这样两类合起来符合 `SERIAL_CURVE` 那条曲线，它们的总概率不受影响。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-eb41f452cb) [`lowSerialOdds`](#u-1c21c314bd)<br>← [`takeSerial`](#u-e31c0c0ad9) |
| <a id="u-9728b37e4c"></a>L66 | 函数 | `keepSerial(serial, unit = randomUnit())` | 判断抽到的钢印号要不要：0 一律不要（只能手动发），`SERIAL_LUCKY` 里的号按 `SERIAL_LUCKY_ODDS` 留下，其余都要。`unit` 是 0–1 的随机数，测试时可以传入。 | → [`randomUnit`](#u-eb41f452cb)<br>← [`takeSerial`](#u-e31c0c0ad9) |
| <a id="u-bf728911b7"></a>L68–77 | 函数 | `absoluteOdds(state, series)` | 返回四档稀有度的归一化概率数组（和为 1，顺序同 `TIERS`）：`series === 0` 读 `state.base_odds.mixed`，否则读 `state.base_odds.series`；不是长度为 4 的数组时用默认 `[73.3, 21, 4.5, 1.2]`（混池）或 `[70, 27, 2.75, 0.25]`（单期池）。非有限或非正的权重按 0 处理，总和不大于 0 时退回内置的默认概率。 | ← [`buildPool`](#u-33b528eac4) |
| <a id="u-d2aede3800"></a>L73 | 回调 | ↳ `source.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-36c35b54dc"></a>L74 | 回调 | ↳ `cleaned.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-fdfd4d96d7"></a>L76 | 回调 | ↳ `cleaned.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-33b528eac4"></a>L80–95 | 函数 | `buildPool(state, series)` | 为一次抽卡请求构建卡池：用 `getPoolKeys(series)` 取 key（为空抛 `HttpError(400, '这个卡池不存在。')`），按档位把卡片分到 `byTier` 的五个数组（大隐藏那一档总是空的）；没有卡的档位权重置 0，`pickFromPool` 按总权重抽，相当于其余各档按比例补足；总权重不大于 0 抛 `HttpError(500, '卡池概率数据不完整。')`。返回 `{ byTier, weights, totalWeight }` 供 `pickFromPool` 使用；导出给测试核对概率。 | → [`getPoolKeys`](#u-01615c8a4c) [`HttpError`](#u-3d8d4af116) [`getCard`](#u-f490bffee4) [`absoluteOdds`](#u-bf728911b7)<br>← [`drawCore`](#u-7307c07bd6) |
| <a id="u-c28600dbd4"></a>L83 | 回调 | ↳ `TIERS.map(fn) callback()` | （内联小回调） |  |
| <a id="u-f3576f2954"></a>L91 | 回调 | ↳ `byTier.map(fn) callback(list, index)` | （内联小回调） |  |
| <a id="u-e4432bf3af"></a>L92 | 回调 | ↳ `weights.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-1af42d16d4"></a>L97–115 | 函数 | `pickFromPool(pool)` | 从卡池抽出一张卡：先用 `randomUnit() * totalWeight` 在累计权重上确定稀有度档位（循环未命中时默认最高档），再用 `crypto.randomInt` 在该档位内等概率取一张。命中档位为空时改用第一个非空档位，全部为空抛 `HttpError(500, '卡池没有可用通行证。')`。 | → [`randomUnit`](#u-eb41f452cb) [`HttpError`](#u-3d8d4af116)<br>← [`drawCore`](#u-7307c07bd6) |
| <a id="u-5cbd76ebc2"></a>L110 | 回调 | ↳ `pool.byTier.find(fn) callback(list)` | （内联小回调） |  |
| <a id="u-345db3140d"></a>L117–137 | 函数 | `valuation(card, item)` | 计算一张实例的回收价和是否「受保护」，返回 `{ resale, protected }`。`wear_float` 落在 `[0.65, 0.85]` 时按基础价的 30%（向下取整、至少 1）折价；否则为基础价 + 成色加成（磨损 `< 0.07` 或 `> 0.85` 加 `max(2, floor(base / 5))`，`< 0.15` 加 `max(1, floor(base / 10))`）+ 低编号加成（`serial_number <= 10` 再加 `max(1, floor(base / 10))`）。满足任一条件即 `protected: true`：`card.stage >= 2`、`card.core`、磨损 `< 0.15`、磨损 `> 0.85`、特殊款式（`finish` 不为 0）、大隐藏、编号 `<= 10`。款式不影响回收价。 | ← [`drawCore`](#u-7307c07bd6) [`givePass`](#u-1cdbeeb278) |
| <a id="u-f006bd7ea3"></a>L139–169 | 函数 | `normalizeAutoSellConfig(input, previous)` | 把客户端提交或存档里的自动回收配置清洗成完整结构 `{ enabled, tiers, protect_serial_lte, protect_heavy, keep_last }`，缺失或类型不对的字段回退到 `previous`（没有则用 `DEFAULT_AUTO_SELL`）。`keep_wear_lt` 钳制到 0~1；`protect_serial_lte` 必须是正整数且上限 99999，否则为 0（关闭编号保护）；`enabled` 还兼容从 `input.config.enabled` 读取。被 `drawCore` 和 `setAutoSell` 调用。 | ← [`drawCore`](#u-7307c07bd6) [`setAutoSell`](#u-a99a05d5aa) |
| <a id="u-ca30036f48"></a>L171–182 | 函数 | `shouldAutoSell(cfg, card, item, ownedBefore)` | 判断刚抽到的实例是否立即自动回收。以下任一成立返回 `false`：总开关关闭、特殊款式（`finish` 不为 0）、大隐藏、编号 `<= protect_serial_lte`（大于 0 时生效）、开启 `protect_heavy` 且磨损 `> 0.85`、开启 `keep_last` 且抽到前该卡持有数为 0、该稀有度档位未启用、磨损低于该档 `keep_wear_lt`（大于 0 时生效）；否则返回 `true`。 | ← [`drawCore`](#u-7307c07bd6) |
| <a id="u-cd217ae452"></a>L184–190 | 函数 | `async allocateInstanceIds(conn, count)` | 在事务内从 `pass_counters` 表 `name = 'instance'` 的行一次性预留 `count` 个全局实例号：必要时先插入初值 0，读出当前值后执行 `value = value + count`，返回本批第一个 id（旧值 + 1）。随后被自动回收的卡同样会占用号码。 | ← [`drawCore`](#u-7307c07bd6) [`givePass`](#u-1cdbeeb278) |
| <a id="u-8240f70eaa"></a>L193–196 | 函数 | `async claimSerial(conn, cardKey, serial)` | 往 `pass_stamps` 登记某款卡的一个钢印号，已经发过就返回 `false`。`takeSerial` 和 `givePass` 使用。 | ← [`takeSerial`](#u-e31c0c0ad9) [`givePass`](#u-1cdbeeb278) |
| <a id="u-e31c0c0ad9"></a>L199–206 | 函数 | `async takeSerial(conn, cardKey, special)` | 在事务内给某款卡发一个没用过的钢印号：用 `rollSerial` 抽号（`special` 表示特殊款式或大隐藏），先过 `keepSerial`（不要 0，特殊含义的号多数不要），再由 `claimSerial` 登记，没成就重抽；同一范围连着 20 次没成就把范围扩大十倍。被自动回收的卡同样占号。`drawCore` 每抽一张调用一次，结果写入实例的 `serial_number`。 | → [`rollSerial`](#u-e5a22e6382) [`keepSerial`](#u-9728b37e4c) [`claimSerial`](#u-8240f70eaa)<br>← [`drawCore`](#u-7307c07bd6) |
| <a id="u-7307c07bd6"></a>L208–315 | 函数 | `async drawCore(conn, state, body)` | 抽卡核心逻辑，在 `runIdempotent` 的事务里就地修改 `state`，并经 `conn` 写库：`allocateInstanceIds` 在 `pass_counters` 预留 `count` 个实例号，每张卡由 `takeSerial` 随机发一个同款不重复的钢印号并记进 `pass_stamps`。校验失败抛 400：`series` 须为非负整数（「卡池参数错误。」）且非 0 时须在 `state.featured` 中（「这个卡池暂未开放。」），`mode`（缺省 `single`）只能是 `single`/`many`，`many` 的 `count` 为 1~1000，余额不足（「缘元不足…」），混池累计超过 `state.mixed_max_draws`（大于 0 才限制）；单价取 `state.costs.mixed`（默认 10）或 `state.costs.series`（默认 25），总价非法抛 500，`buildPool` 也可能抛 400/500。通过后扣 `balance`、把规范化后的 `state.auto_sell_cfg` 写回，逐张 `pickFromPool` 取卡、用 `rollFinish` 定款式，抽中特殊款式时再由 `rollHidden` 决定是否换成大隐藏，然后按是不是特殊款式或大隐藏发钢印号、由 `rollWear` 生成磨损，并生成实例 `{ instance_id, key, rarity, serial_number, wear_float, finish, resale, protected, locked, pinned, auto_sold }`：命中自动回收则把 `resale` 加回余额且不放进 `state.instances`，否则写入 `state.instances` 和 `state.counts`；同时更新 `unlocked`、`draws`、`mixed_draws`，返回 `{ results, new_unlocked, first_reward: 0, cost }`，`results` 每项为 `{ draw_number, key, new, auto_sold, drawn }`。 | → [`HttpError`](#u-3d8d4af116) [`buildPool`](#u-33b528eac4) [`allocateInstanceIds`](#u-cd217ae452) [`normalizeAutoSellConfig`](#u-f006bd7ea3) [`pickFromPool`](#u-1af42d16d4) [`rollFinish`](#u-6e0408cf07) …+5<br>← [`draw`](#u-8ef6488261) |
| <a id="u-8ef6488261"></a>L317–319 | 函数 | `async draw(session, body)` | 导出的抽卡入口，供 `server.js` 的 `POST /api/draw` 调用：以动作名 `'draw'` 走 `runIdempotent`，在其中执行 `drawCore`。请求体为 `{ request_id, series, mode?, count? }`，响应为 `{ results, new_unlocked, first_reward, cost, state }`。 | → [`runIdempotent`](#u-6032346e3c) [`drawCore`](#u-7307c07bd6)<br>← [`app.post('/api/draw')`](#u-cfb89a0406) |
| <a id="u-66612a93ef"></a>L318 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | （内联小回调） |  |
| <a id="u-1cdbeeb278"></a>L322–352 | 函数 | `async givePass(playerId, cardKey, serial, finish = finishKindsOf(getCard(cardKey) \|\| {})?.[0] ?? 0)` | 手动发一张卡：指定玩家、卡号、钢印号（0–999999，可以是 0）和款式（只能是 `finishKindsOf` 给出的几种，大隐藏还可以是 0 即默认款式；不写就取第一种特殊款式，没有特殊款式的取 0）。参数不对抛 400，玩家不存在抛 404，这个号已经发过抛 409；成功返回发出的实例。不扣缘元、不计抽数。只由 `admin.js` 的 `give-pass` 调用。 | → [`finishKindsOf`](#u-525f837a64) [`getCard`](#u-f490bffee4) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`claimSerial`](#u-8240f70eaa) [`rollWear`](#u-fd2ea5775b) …+2<br>← [`try`](#u-64e9367b24) |
| <a id="u-b9826160f6"></a>L328–351 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里读玩家存档、登记钢印号、分配实例号，生成一张全新（磨损 0）的卡放进 `instances`，更新 `counts` 和 `unlocked` 后写回；中途出错整体回滚，号不会被占。 |  |
| <a id="u-a99a05d5aa"></a>L354–363 | 函数 | `async setAutoSell(session, body)` | 导出的自动回收设置入口，供 `POST /api/set_auto_sell` 调用：以动作名 `'set_auto_sell'` 走 `runIdempotent`（同样必须带 `request_id`），把规范化后的配置写入存档的 `state.auto_sell_cfg`，响应为 `{ state }`。 | → [`runIdempotent`](#u-6032346e3c) [`normalizeAutoSellConfig`](#u-f006bd7ea3) [`HttpError`](#u-3d8d4af116)<br>← [`app.post('/api/set_auto_sell')`](#u-7b5e976c9e) |
| <a id="u-7d9408fd51"></a>L355–362 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | 取 `body.config`（没有则用整个 `body`）与现有 `state.auto_sell_cfg` 合并规范化；若总开关开启但各档都未启用，抛 `HttpError(400, '至少要选一类自动回收。')`；否则赋给 `state.auto_sell_cfg` 并返回空对象（响应里没有额外字段）。 |  |
| <a id="u-59124ea7be"></a>L357 | 回调 | 　↳ `TIERS.some(fn) callback(tier)` | （内联小回调） |  |

### `app/duel/ai.js` <a id="f-f4f068864b"></a>

> 九宫对弈的电脑：四档水平的搜索和打分，每次思考有步数和时间上限；看不见的牌只当成一张中等牌。

- 类型 js · 135 行 · 5,167 字节 · blob `746bb29068` · 解析：acorn (module) · 索引单元 24
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/duel/match.js`](#f-722e6539c4)、[`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)
- 引用：[`app/duel/rules.js`](#f-85c4c7e626)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-52df36bf9e"></a>L7 | `./rules.js` | `NEIGHBORS, boostsOf, playCard, scoreOf, sideToMove, undoCard` | [`app/duel/rules.js`](#f-85c4c7e626) |

**导出**：[`UNKNOWN`](#u-4f924a109c)、[`chooseMove`](#u-5c10ba3a98)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4f924a109c"></a>L10 | const | `UNKNOWN` | 看不见的牌的替身：四边都是 6、没有阵营和职业的中等牌，冻结后全局共用，电脑靠它的引用认出「不知道」。 |  |
| <a id="u-1929c2ba63"></a>L13–18 | const | `LEVELS` 键：`1` `2` `3` `4` | 四档水平的参数：depth 往后想几步，solve 剩几格时算到底，noise 打分的起伏（1 相当于一枚棋子），shape 是否看棋形。 |  |
| <a id="u-830dc37432"></a>L20 | const | `MAX_NODES` | 一次思考最多搜多少个局面，和 `MAX_MS` 哪个先到就停。 |  |
| <a id="u-7c9e276404"></a>L21 | const | `MAX_MS` | 一次思考的时间上限（毫秒），留出余量，避免连同停顿一起拖住单进程的服务端。 |  |
| <a id="u-794a582fe9"></a>L23 | const | `TIE_WORTH` | 没下满时，握着「最后翻子」值多少枚棋子，给 `evaluate` 用。 |  |
| <a id="u-dffcd82a69"></a>L24 | const | `STOP` | 搜索超出预算时抛出的标记，由 `chooseMove` 接住并沿用上一层算完的结果。 |  |
| <a id="u-75ebe85713"></a>L27–41 | 函数 | `shapeScore(table, side)` | 棋形分：每枚棋子朝空格露出的边越硬分越高，对方的反过来算；逆位时正负颠倒。 | → [`boostsOf`](#u-732a256bc4)<br>← [`evaluate`](#u-b070f5bdee) |
| <a id="u-b070f5bdee"></a>L43–49 | 函数 | `evaluate(table, side, shape)` | 给局面打分：双方张数差，需要时加上棋形和握着最后翻子的分；下满后张数一样就看谁最后翻子。 | → [`scoreOf`](#u-1c1e4f1053) [`shapeScore`](#u-75ebe85713)<br>← [`search`](#u-84fd897c63) [`chooseMove`](#u-5c10ba3a98) |
| <a id="u-eb7d94666b"></a>L51–60 | 函数 | `movesOf(table, side)` | 列出一方所有能走的手牌和空格组合；看不见的牌都一样，只列一张。 | ← [`ordered`](#u-507a1b7986) [`search`](#u-84fd897c63) |
| <a id="u-ab66da79ae"></a>L54–58 | 回调 | ↳ `table.hands[side].forEach(fn) callback(card, slot)` | 跳过打掉的手牌和重复的看不见的牌，把剩下的牌和每个空格配成一步。 |  |
| <a id="u-b8fe123946"></a>L63–71 | 函数 | `tryMove(table, side, move, score)` | 试走一步，执行传入的打分函数，再用 `undoCard` 连同最后翻子的记录一起撤回，抛错也会撤回。 | → [`playCard`](#u-23c6a52e94) [`undoCard`](#u-dd13356da7)<br>← [`ordered`](#u-507a1b7986) [`search`](#u-84fd897c63) [`scoreMoves`](#u-6da16d79e3) [`chooseMove`](#u-5c10ba3a98) |
| <a id="u-507a1b7986"></a>L74–80 | 函数 | `ordered(table, side)` | 按当场能翻几枚把候选步从多到少排好，让剪枝更早生效。 | → [`movesOf`](#u-eb7d94666b) [`tryMove`](#u-b8fe123946)<br>← [`search`](#u-84fd897c63) [`chooseMove`](#u-5c10ba3a98) |
| <a id="u-9fd992c1d9"></a>L77 | 回调 | ↳ `tryMove(table) callback(waves)` | （内联小回调） |  |
| <a id="u-2c36fa2572"></a>L77 | 回调 | 　↳ `waves.reduce(fn) callback(sum, wave)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b1c22e6a52"></a>L79 | 回调 | ↳ `moves.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-84fd897c63"></a>L82–97 | 函数 | `search(table, depth, alpha, beta, budget)` | 负极大值搜索加剪枝：到深度或下满就打分，步数或时间用完抛 `STOP`。 | → [`evaluate`](#u-b070f5bdee) [`ordered`](#u-507a1b7986) [`movesOf`](#u-eb7d94666b) [`tryMove`](#u-b8fe123946)<br>← [`scoreMoves`](#u-6da16d79e3) |
| <a id="u-df9c5502a8"></a>L92 | 回调 | ↳ `tryMove(table) callback()` | （内联小回调） |  |
| <a id="u-6da16d79e3"></a>L100–108 | 函数 | `scoreMoves(table, side, moves, depth, noise, budget)` | 给每个候选步往后搜 depth 步打分；明显追不上最好那步的只算个上限，省时间。 | → [`tryMove`](#u-b8fe123946) [`search`](#u-84fd897c63)<br>← [`chooseMove`](#u-5c10ba3a98) |
| <a id="u-55bba5f405"></a>L102–107 | 回调 | ↳ `moves.map(fn) callback(move)` | 算一步的分，剪枝下限留出 noise 的四倍余量，保证随机起伏能选到的步都算准。 |  |
| <a id="u-65aecc0711"></a>L104 | 回调 | 　↳ `tryMove(table) callback()` | （内联小回调） |  |
| <a id="u-5c10ba3a98"></a>L111–135 | 函数 | `chooseMove(table, level, rand = Math.random)` | 电脑选一步：先粗排，再逐层加深直到目标深度或预算用完，最后按水平加随机起伏挑最高分。 | → [`sideToMove`](#u-69fee9ca9a) [`ordered`](#u-507a1b7986) [`tryMove`](#u-b8fe123946) [`evaluate`](#u-b070f5bdee) [`scoreMoves`](#u-6da16d79e3)<br>← [`warmUp`](#u-a2d4eb83fd) [`foeTurn`](#u-de2f104a71) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) [`test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖')`](10-deploy-meta.md#u-bb75c91ed4) [`test('电脑：能一步定胜负时不会放过')`](10-deploy-meta.md#u-4f089ca31a) [`test('最后一手追成平分：翻子的一方赢')`](10-deploy-meta.md#u-fbc10c3e78) …+1 |
| <a id="u-91f4f9a849"></a>L118 | 回调 | ↳ `tryMove(table) callback()` | （内联小回调） |  |
| <a id="u-f48e11403e"></a>L123 | 回调 | ↳ `scoreMoves(table, side, moves, step, noise, budget).sort(fn…(a, b)` | （内联小回调） |  |

### `app/duel/arena.js` <a id="f-1c919fc4be"></a>

> 九宫对弈的擂台：挑对手和陪练、算双方积分、记守阵胜负、榜单、上赛季奖励。

- 类型 js · 181 行 · 8,115 字节 · blob `3b1fc3f034` · 解析：acorn (module) · 索引单元 32
- 被引用：[`app/duel/play.js`](#f-104ee3933e)、[`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e)
- 引用：[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/seed.js`](#f-8755817912)、[`app/duel/values.js`](#f-04ba689abb)、[`app/errors.js`](#f-e9332ddcda)、[`app/play/rewards.js`](#f-64c2f9da22)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f92cf14f85"></a>L2 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-9c118aeaed"></a>L3 | `../play/rewards.js` | `CLAIM_KEEP, payReward` | [`app/play/rewards.js`](#f-64c2f9da22) |
| <a id="u-30ddee37ec"></a>L4 | `../profile.js` | `ownerLabel, profilesOf` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-c971e88849"></a>L5 | `../util.js` | `dayStringShanghai, randomToken` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-123a078df8"></a>L6 | `./keepers.js` | `SPARRING_IDS, seasonRules, sparringPartner` | [`app/duel/keepers.js`](#f-76e8e363b9) |
| <a id="u-3da9628169"></a>L7 | `./points.js` | `costOf` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-d6abf4b162"></a>L8 | `./seed.js` | `shuffled` | [`app/duel/seed.js`](#f-8755817912) |
| <a id="u-42184e76cb"></a>L9 | `./values.js` | `ARENA, defenseLevel, seasonCoins` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`arenaOffers`](#u-4dca4009e9)、[`pickRival`](#u-d7c4c8510d)、[`pointsChange`](#u-960e8e08fa)、[`settleArena`](#u-91b25b25e8)、[`seasonOpen`](#u-162efdb604)、[`seasonPrize`](#u-354d6b7792)、[`claimSeason`](#u-8e9b838897)、[`arenaStanding`](#u-9298ade2d5)、[`arenaRank`](#u-a6fbf61e0b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e0f49cc450"></a>L12 | const | `NEARBY` | 挑对手时从积分最接近的 8 人里随机，避免每次都是同三位。 |  |
| <a id="u-3c0b5b60b8"></a>L14 | 函数 | `triesOf(row, ref)` | 这位对手今天已经打过几次。 | ← [`drawOffers`](#u-a27f9a514c) [`arenaOffers`](#u-4dca4009e9) [`stale`](#u-b30b165784) [`pickRival`](#u-d7c4c8510d) |
| <a id="u-59818139e9"></a>L17–22 | 函数 | `freshDay(row, now)` | 到了新的一天就清掉各对手的次数，返回是不是刚换天。 | → [`dayStringShanghai`](#u-c34320818e)<br>← [`arenaOffers`](#u-4dca4009e9) [`pickRival`](#u-d7c4c8510d) |
| <a id="u-a27f9a514c"></a>L25–39 | 函数 | `async drawOffers(conn, row, rand)` | 重新挑三位对手写进 row：只按积分从 `duel_players` 选编号，今天没打满次数的里面随机，不够用陪练补齐，每位配一个随机编号；不读任何人的存档。 | → [`triesOf`](#u-3c0b5b60b8) [`shuffled`](#u-c3c94d6637) [`randomToken`](#u-809d558bb3)<br>← [`arenaOffers`](#u-4dca4009e9) |
| <a id="u-b4eaccabb8"></a>L30 | 回调 | ↳ `nearby.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-74db582f4a"></a>L31 | 回调 | ↳ `shuffled(open, rand).slice(0, ARENA.offers).map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-5ee79e5caa"></a>L33 | 回调 | ↳ `SPARRING_IDS.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-673d6dbadd"></a>L42–63 | 函数 | `async rivalOf(conn, row, offer)` | 把一条对手记录换成现在的名字、积分、水平和牌组；玩家的昵称头像用 `profilesOf` 取，陪练按对手积分分档，玩家不在了或撤了守阵返回 null。 | → [`sparringPartner`](#u-8325928129) [`profilesOf`](#u-2f851023d3) [`ownerLabel`](#u-626a99a410) [`defenseLevel`](#u-6b9daf8a51)<br>← [`readRivals`](#u-3e2b898f2f) [`pickRival`](#u-d7c4c8510d) |
| <a id="u-3e2b898f2f"></a>L65–69 | 函数 | `async readRivals(conn, row)` | 依次用 `rivalOf` 读出 row 里存着的三位对手。 | → [`rivalOf`](#u-673d6dbadd)<br>← [`arenaOffers`](#u-4dca4009e9) |
| <a id="u-4dca4009e9"></a>L72–92 | 函数 | `async arenaOffers(conn, row, now, { refresh = false, rand = Math.random } = {})` | 返回给前端看的三位对手；要求刷新、换了天、有人失效或打满次数时先重新挑。只给门面卡、费用和输赢各变多少分，不给牌组。 | → [`freshDay`](#u-59818139e9) [`readRivals`](#u-3e2b898f2f) [`drawOffers`](#u-a27f9a514c) [`costOf`](#u-ac106d019d) [`triesOf`](#u-3c0b5b60b8) [`pointsChange`](#u-960e8e08fa)<br>← [`duelArena`](#u-4ad8392637) |
| <a id="u-b30b165784"></a>L75 | 函数 | ↳ `stale({ offer, rival })` | 这位对手已经不能打了：找不到人，或今天次数用完。 | → [`triesOf`](#u-3c0b5b60b8) |
| <a id="u-8aaeea940f"></a>L80–91 | 回调 | ↳ `rivals.map(fn) callback({ offer, rival: { deck, key, name, avatar, bot, points } })` | 把一位对手整理成前端要的字段，附带剩余次数和输赢时的积分变化。 |  |
| <a id="u-d7c4c8510d"></a>L95–106 | 函数 | `async pickRival(conn, row, offerId, now)` | 按前端给的随机编号挑定对手，检查还在不在、次数够不够，记一次次数，返回开局要的对手、水平和赛季规约。 | → [`freshDay`](#u-59818139e9) [`HttpError`](#u-3d8d4af116) [`triesOf`](#u-3c0b5b60b8) [`rivalOf`](#u-673d6dbadd) [`seasonRules`](#u-6131215917)<br>← [`findFoe`](#u-c3b39e1289) |
| <a id="u-d408ad4891"></a>L97 | 回调 | ↳ `row.arena.offers.find(fn) callback(one)` | （内联小回调） |  |
| <a id="u-aa38337a2a"></a>L108 | 函数 | `clamp(value, [low, high])` | 把数值限制在给定的上下限之间。 | ← [`pointsChange`](#u-960e8e08fa) |
| <a id="u-960e8e08fa"></a>L111–116 | 函数 | `pointsChange(mine, theirs, outcome, bot)` | 进攻方的积分变化：按双方积分差算预期胜率，赢加输扣，打赢陪练只给一半。 | → [`clamp`](#u-aa38337a2a)<br>← [`arenaOffers`](#u-4dca4009e9) [`settleArena`](#u-91b25b25e8) |
| <a id="u-91b25b25e8"></a>L119–135 | 函数 | `async settleArena(conn, row, match, outcome)` | 一局擂台下完后改双方积分和赛季战绩，清掉旧对手；守方是真人时，被打赢小扣并记一次失守，守住小加并记一次守住，陪练不动。返回进攻方的前后积分。 | → [`pointsChange`](#u-960e8e08fa)<br>← [`finish`](#u-546f966a23) |
| <a id="u-162efdb604"></a>L138–140 | 函数 | `seasonOpen(season, now)` | 某个赛季的奖励现在还能不能领：赛季结束后 `CLAIM_KEEP` 之内。 | ← [`seasonPrize`](#u-354d6b7792) [`duelSummary`](#u-5633c14da2) |
| <a id="u-354d6b7792"></a>L143–145 | 函数 | `seasonPrize(row, now)` | 上赛季待领的奖励：赛季、积分和缘元，没有或过期了是 null。 | → [`seasonOpen`](#u-162efdb604) [`seasonCoins`](#u-21797de10e)<br>← [`claimSeason`](#u-8e9b838897) [`duelHome`](#u-bf61e36a2c) [`claimPrize`](#u-af4a5b6b76) |
| <a id="u-8e9b838897"></a>L148–154 | 函数 | `async claimSeason(conn, session, row, now)` | 领上赛季奖励并清掉待领标记，走 `payReward`；没有、过期或同一台设备领过时到账 0。开新擂台局和擂台局结算时也会调用。 | → [`seasonPrize`](#u-354d6b7792) [`payReward`](#u-b80d19140c)<br>← [`claimPrize`](#u-af4a5b6b76) [`startMatch`](#u-d893a156fb) [`finish`](#u-546f966a23) |
| <a id="u-9298ade2d5"></a>L157–164 | 函数 | `async arenaStanding(conn, row)` | 自己本赛季的名次、积分和战绩，只数排在前面的有几人；大厅和榜单共用，没主动打过时名次是 null。 | ← [`arenaRank`](#u-a6fbf61e0b) [`duelHome`](#u-bf61e36a2c) |
| <a id="u-a6fbf61e0b"></a>L167–181 | 函数 | `async arenaRank(conn, row)` | 本赛季榜单前 50 名，另附 `arenaStanding`；昵称头像用 `profilesOf` 取，不返回玩家编号。 | → [`profilesOf`](#u-2f851023d3) [`ownerLabel`](#u-626a99a410) [`arenaStanding`](#u-9298ade2d5)<br>← [`duelRank`](#u-7c83ee1563) |
| <a id="u-9625c426c9"></a>L173 | 回调 | ↳ `rows.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-70156b0fed"></a>L175–178 | 回调 | ↳ `rows.map(fn) callback({ player_id: id, points, wins, games }, index)` | 把一行榜单数据整理成名次、显示名、头像、积分、胜场，并标出是不是自己。 |  |

### `app/duel/builder.js` <a id="f-0b847ac357"></a>

> 按费用上限随机凑牌组，给今日对局的对手和擂台陪练用。

- 类型 js · 31 行 · 1,442 字节 · blob `441085f74e` · 解析：acorn (module) · 索引单元 13
- 被引用：[`app/duel/keepers.js`](#f-76e8e363b9)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)
- 引用：[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/seed.js`](#f-8755817912)、[`app/duel/values.js`](#f-04ba689abb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-87ca1ed714"></a>L2 | `./points.js` | `allDuelCards, duelCard` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-115a67727c"></a>L3 | `./seed.js` | `shuffled` | [`app/duel/seed.js`](#f-8755817912) |
| <a id="u-f047b16492"></a>L4 | `./values.js` | `BUDGET, HAND_SIZE` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`buildDeck`](#u-98bd2a17d4)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-961fbd4026"></a>L6 | const | `TRIES` | 凑牌组最多随机试几次。 |  |
| <a id="u-6613589016"></a>L7 | const | `CHEAPEST` | 最便宜的一张牌的费用，用来给后面的空位留够费用。 |  |
| <a id="u-7c74e246cd"></a>L9 | const | `pool` | 电脑能用的牌：全部精一、精二，不含大隐藏。 | → [`allDuelCards`](#u-56af3282e0) |
| <a id="u-a7819dc2bc"></a>L9 | 回调 | ↳ `allDuelCards().filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-98bd2a17d4"></a>L12–31 | 函数 | `buildDeck(rand, { lead, budget = BUDGET, like = () => false } = {})` | 从指定的主角开始随机补满五张，干员不重复、不超费用，多试几次取剩余费用最少的一套。like 指定优先选的牌。 | → [`duelCard`](#u-dbbfe98bc1) [`shuffled`](#u-c3c94d6637)<br>← [`deckAround`](#u-fa507713e1) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-de4c53e9ed) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) [`test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖')`](10-deploy-meta.md#u-bb75c91ed4) [`levels`](10-deploy-meta.md#u-1274e60e9d) [`first`](10-deploy-meta.md#u-e648143142) …+2 |
| <a id="u-7343b1290c"></a>L12 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7cdbeb4631"></a>L16 | 回调 | ↳ `deck.reduce(fn) callback(sum, card)` | （内联小回调） |  |
| <a id="u-1c50c86054"></a>L17 | 回调 | ↳ `shuffled(pool, rand).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-d8881ab239"></a>L21 | 回调 | ↳ `deck.some(fn) callback(one)` | （内联小回调） |  |
| <a id="u-ee1d199257"></a>L30 | 回调 | ↳ `best.deck.map(fn) callback(card)` | （内联小回调） |  |

### `app/duel/decks.js` <a id="f-f0cabccdfd"></a>

> 九宫对弈的组牌：检查五张牌能不能用，改三套牌组和守阵。

- 类型 js · 54 行 · 2,841 字节 · blob `9ca768711c` · 解析：acorn (module) · 索引单元 18
- 被引用：[`app/duel/play.js`](#f-104ee3933e)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)
- 引用：[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/values.js`](#f-04ba689abb)、[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-319d9630ef"></a>L2 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-ceeee5b2e8"></a>L3 | `./points.js` | `costOf, duelCard` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-4afbdaae40"></a>L4 | `./values.js` | `BUDGET, DECK_SLOTS, HAND_SIZE, LOAN_KEYS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`holdings`](#u-c1b3a66f62)、[`ownedKeys`](#u-da15bf6492)、[`checkDeck`](#u-0c2529c22e)、[`readSlot`](#u-8e56814392)、[`decksView`](#u-37ad49e745)、[`editDeck`](#u-3d159f76a1)、[`setDefense`](#u-8dec0ff8c0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c1b3a66f62"></a>L7–11 | 函数 | `async holdings(conn, playerId)` | 读出整份存档解析一次，返回拥有的卡（每款一次的 Set）和缘元，大厅一次用两样。 | ← [`ownedKeys`](#u-da15bf6492) [`duelHome`](#u-bf61e36a2c) |
| <a id="u-ddc9b3b236"></a>L10 | 回调 | ↳ `(instances \|\| []).flatMap(fn) callback({ key })` | （内联小回调） |  |
| <a id="u-da15bf6492"></a>L13 | 函数 | `async ownedKeys(conn, playerId)` | 玩家手里有哪些卡，每款一次，取自 `holdings`。 | → [`holdings`](#u-c1b3a66f62)<br>← [`saveDeck`](#u-ab7f0379b6) [`startMatch`](#u-d893a156fb) |
| <a id="u-0c2529c22e"></a>L16–26 | 函数 | `checkDeck(cards, owned)` | 检查五张牌：张数、认不认识、干员重复、费用上限、有没有；不合规报错，合规返回其中借来的牌。 | → [`HttpError`](#u-3d8d4af116) [`duelCard`](#u-dbbfe98bc1) [`costOf`](#u-ac106d019d)<br>← [`editDeck`](#u-3d159f76a1) [`startMatch`](#u-d893a156fb) [`test('借用牌：8–10 张低星，干员不重复，随便挑五张都合规')`](10-deploy-meta.md#u-b0879a6eeb) [`test('组牌校验：张数、认不认识、重复干员、费用、没有的牌')`](10-deploy-meta.md#u-3457ef120c) [`test('守擂人：四章各三位，牌组合规，规约不超过两条，奖励递增')`](10-deploy-meta.md#u-d6e8042cdc) [`test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')`](10-deploy-meta.md#u-3bd925f737) …+1 |
| <a id="u-4466b128de"></a>L18 | 回调 | ↳ `cards.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-08c8ccdf2b"></a>L19 | 回调 | ↳ `picked.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-e53d4608ba"></a>L20 | 回调 | ↳ `picked.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-ed62f5d7e6"></a>L23 | 回调 | ↳ `cards.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-c026052e4c"></a>L24 | 回调 | ↳ `loans.some(fn) callback(key)` | （内联小回调） |  |
| <a id="u-8e56814392"></a>L28–31 | 函数 | `readSlot(value)` | 检查牌组序号是不是 0–2 的整数。 | → [`HttpError`](#u-3d8d4af116)<br>← [`editDeck`](#u-3d159f76a1) [`setDefense`](#u-8dec0ff8c0) |
| <a id="u-37ad49e745"></a>L34–38 | 函数 | `decksView(decks, owned)` | 把三套牌组整理成前端要的样子：费用，以及每张牌是不是借用牌；既没有也不能借的不标借用，空的是 null。 | → [`costOf`](#u-ac106d019d)<br>← [`duelHome`](#u-bf61e36a2c) [`saveDeck`](#u-ab7f0379b6) [`test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵')`](10-deploy-meta.md#u-fb1dce15d0) |
| <a id="u-f9add4c16a"></a>L34–38 | 回调 | ↳ `decks.map(fn) callback(cards, slot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af212e1565"></a>L37 | 回调 | 　↳ `cards.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-3d159f76a1"></a>L41–48 | 函数 | `editDeck(row, body, owned)` | 改或清空一套牌组，可顺便设为守阵；清空的正好是守阵时一起撤掉。 | → [`readSlot`](#u-8e56814392) [`checkDeck`](#u-0c2529c22e)<br>← [`saveDeck`](#u-ab7f0379b6) [`test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵')`](10-deploy-meta.md#u-fb1dce15d0) |
| <a id="u-8dec0ff8c0"></a>L50–54 | 函数 | `setDefense(row, body)` | 把一套不为空的牌组设为守阵。 | → [`readSlot`](#u-8e56814392) [`HttpError`](#u-3d8d4af116)<br>← [`saveDefense`](#u-f8c5c45b29) [`test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵')`](10-deploy-meta.md#u-fb1dce15d0) |

### `app/duel/index.js` <a id="f-12e541d2b8"></a>

> 九宫对弈的对外入口：`registerDuel` 注册全部路由，`duelSummary` 给玩法列表提供一行状态。

- 类型 js · 53 行 · 2,481 字节 · blob `d94eb33fc5` · 解析：acorn (module) · 索引单元 25
- 被引用：[`app/play/routes.js`](#f-d25a189084)、[`app/server.js`](#f-75230ab44c)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/duel/ai.js`](#f-f4f068864b)、[`app/duel/play.js`](#f-104ee3933e)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/rules.js`](#f-85c4c7e626)、[`app/duel/values.js`](#f-04ba689abb)、[`app/limits.js`](#f-5a5c51a8c6)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9b6fcceed3"></a>L2 | `../auth.js` | `requireSession` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-ebd00fdd11"></a>L3 | `../limits.js` | `checkRate` | [`app/limits.js`](#f-5a5c51a8c6) |
| <a id="u-bb6f54512f"></a>L4 | `./ai.js` | `UNKNOWN, chooseMove` | [`app/duel/ai.js`](#f-f4f068864b) |
| <a id="u-682c6ca785"></a>L5–7 | `./play.js` | `claimPrize, currentMatch, duelArena, duelHome, duelRank, duelSummary as readSummary, forfeitMatch, moveMatch, saveDeck, saveDefense, startMatch` | [`app/duel/play.js`](#f-104ee3933e) |
| <a id="u-99c2bcaf44"></a>L8 | `./points.js` | `allDuelCards` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-19168392f1"></a>L9 | `./rules.js` | `RULES, TIE_TEXT, createTable` | [`app/duel/rules.js`](#f-85c4c7e626) |
| <a id="u-dab35099cd"></a>L10 | `./values.js` | `ARENA, BUDGET, DECK_SLOTS, HAND_SIZE, LOAN_KEYS, REWARDS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`duelSummary`](#u-3f2eff0036)、[`registerDuel`](#u-f1b02bfcb7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3f2eff0036"></a>L13 | 函数 | `duelSummary(session)` | 玩法列表上的一行状态，只收 session，交给 `play.js` 的同名函数按当前时间算。 | → [`duelSummary`](#u-5633c14da2) |
| <a id="u-aee4b65433"></a>L16–26 | const | `cardsPayload` 键：`budget` `hand_size` `deck_slots` `loans` `rules` `tie` `rewards` `arena` `cards` | `GET /api/duel/cards` 的固定内容：费用上限、借用牌、规约和比分相等时的说明、奖励数值、每张牌的点数与费用。 | → [`allDuelCards`](#u-56af3282e0) |
| <a id="u-e780c022d4"></a>L25 | 回调 | ↳ `allDuelCards().map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-97ef956395"></a>L28–32 | 函数 | `async duelCall(req, handler)` | 每条对弈路由共用的处理：检查登录、按 `duel` 限流（每分钟 240 次），再交给对应的处理函数。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8)<br>← [`registerDuel`](#u-f1b02bfcb7) |
| <a id="u-a2d4eb83fd"></a>L35–38 | 函数 | `warmUp()` | 开服时先空搜几局，让搜索代码提前编译好，头几局不会想得格外久。 | → [`chooseMove`](#u-5c10ba3a98) [`createTable`](#u-c2cc4c3d91)<br>← [`registerDuel`](#u-f1b02bfcb7) |
| <a id="u-0f32ca7f60"></a>L36 | 回调 | ↳ `[0, 1].map(fn) callback()` | （内联小回调） |  |
| <a id="u-f1b02bfcb7"></a>L40–53 | 函数 | `registerDuel(app)` | 对弈的注册入口：先跑 `warmUp`，再挂上不用登录的牌表接口和十条 POST 路由。 | → [`warmUp`](#u-a2d4eb83fd) [`duelCall`](#u-97ef956395)<br>← [`registerDuel(app)`](#u-5c91ede45e) |
| <a id="u-9dcc396314"></a>L42 | 回调 | ↳ `async app.get('/api/duel/cards') callback()` | （内联小回调） |  |
| <a id="u-21d95304b4"></a>L43 | 回调 | ↳ `app.post('/api/duel/home') callback(req)` | （内联小回调） |  |
| <a id="u-6bc041739f"></a>L44 | 回调 | ↳ `app.post('/api/duel/deck') callback(req)` | （内联小回调） |  |
| <a id="u-afd3611984"></a>L45 | 回调 | ↳ `app.post('/api/duel/defense') callback(req)` | （内联小回调） |  |
| <a id="u-3fa57bf776"></a>L46 | 回调 | ↳ `app.post('/api/duel/arena') callback(req)` | （内联小回调） |  |
| <a id="u-e988875bc9"></a>L47 | 回调 | ↳ `app.post('/api/duel/rank') callback(req)` | （内联小回调） |  |
| <a id="u-3327deecba"></a>L48 | 回调 | ↳ `app.post('/api/duel/claim') callback(req)` | （内联小回调） |  |
| <a id="u-cdedb54171"></a>L49 | 回调 | ↳ `app.post('/api/duel/start') callback(req)` | （内联小回调） |  |
| <a id="u-d5bfea244e"></a>L50 | 回调 | ↳ `app.post('/api/duel/match') callback(req)` | （内联小回调） |  |
| <a id="u-8747a46db2"></a>L51 | 回调 | ↳ `app.post('/api/duel/move') callback(req)` | （内联小回调） |  |
| <a id="u-e6101a33ae"></a>L52 | 回调 | ↳ `app.post('/api/duel/forfeit') callback(req)` | （内联小回调） |  |

### `app/duel/keepers.js` <a id="f-76e8e363b9"></a>

> 九宫对弈的对手数据：12 位守擂人、按日期生成的今日对局、按赛季生成的擂台规约和陪练；后两种的水平和牌组按进度、积分分档。

- 类型 js · 146 行 · 7,933 字节 · blob `0c84e4bdd6` · 解析：acorn (module) · 索引单元 30
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/play.js`](#f-104ee3933e)、[`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/duel/builder.js`](#f-0b847ac357)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/rules.js`](#f-85c4c7e626)、[`app/duel/seed.js`](#f-8755817912)、[`app/duel/values.js`](#f-04ba689abb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3da8a3552f"></a>L2 | `../catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-bee35f8d85"></a>L3 | `./builder.js` | `buildDeck` | [`app/duel/builder.js`](#f-0b847ac357) |
| <a id="u-9b1c0ab312"></a>L4 | `./points.js` | `allDuelCards, duelCard` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-a088d57cde"></a>L5 | `./rules.js` | `RULE_CODES` | [`app/duel/rules.js`](#f-85c4c7e626) |
| <a id="u-726b70474a"></a>L6 | `./seed.js` | `pick, seededRandom` | [`app/duel/seed.js`](#f-8755817912) |
| <a id="u-ab3ffada26"></a>L7 | `./values.js` | `SPARRING_TIERS, TODAY_TIERS, tierOf` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`CHAPTERS`](#u-a0355b02a1)、[`KEEPERS`](#u-662e99a859)、[`keeperById`](#u-84ab8db352)、[`todayMatch`](#u-6cd9c652e5)、[`seasonRules`](#u-6131215917)、[`SPARRING_IDS`](#u-278ba5467b)、[`sparringPartner`](#u-8325928129)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a0355b02a1"></a>L9–14 | const | `CHAPTERS` | 守擂人四章的编号和名字。 |  |
| <a id="u-1d5a0fcce4"></a>L17 | 函数 | `field(marks = {})` | 把 { 格子: 职业 } 的写法铺成九格的地形数组，没有标记的是空串。 | ← [`keeper`](#u-d8d0a83d5e) [`drawRules`](#u-3c8dd7d381) |
| <a id="u-edaa1cde58"></a>L17 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d8d0a83d5e"></a>L20–30 | 函数 | `keeper(id, chapter, level, lead, rest, lines, rules = [], marks = {})` | 组装一位守擂人：主角卡排牌组第一张，名字取自卡目录，附上三句台词、规约和地形。 | → [`getCard`](#u-f490bffee4) [`field`](#u-1d5a0fcce4)<br>← [`KEEPERS`](#u-662e99a859) |
| <a id="u-662e99a859"></a>L32–70 | const | `KEEPERS` | 12 位守擂人，按出场顺序排，每章三位，依次解锁；奖励按这个顺序对应 `REWARDS.keepers`。 | → [`keeper`](#u-d8d0a83d5e) |
| <a id="u-84ab8db352"></a>L72 | 函数 | `keeperById(id)` | 按编号找守擂人，没有返回 null。 | ← [`findFoe`](#u-c3b39e1289) |
| <a id="u-30035ad677"></a>L72 | 回调 | ↳ `KEEPERS.find(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7bce030f89"></a>L75 | const | `CLASH` | 抽规约时不放在一起的组合：逆位和破王。 |  |
| <a id="u-3dab37df42"></a>L76 | const | `PROFESSIONS` | 地形标记可能出现的八种职业。 |  |
| <a id="u-3c8dd7d381"></a>L78–92 | 函数 | `drawRules(rand, count)` | 随机抽指定条数的规约，避开重复和 `CLASH` 里的组合；抽到地形时再放 1–3 个职业标记。 | → [`pick`](#u-828034bebf) [`field`](#u-1d5a0fcce4)<br>← [`todayMatch`](#u-6cd9c652e5) [`seasonRules`](#u-6131215917) |
| <a id="u-f059574b02"></a>L83 | 回调 | ↳ `CLASH.some(fn) callback(pair)` | （内联小回调） |  |
| <a id="u-a70fc2e862"></a>L83 | 回调 | 　↳ `rules.some(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2c0ed74333"></a>L95 | const | `LEADS` | 今日对局能当主角的卡：5 星以上干员的精二。 | → [`allDuelCards`](#u-56af3282e0) |
| <a id="u-4e850d76ad"></a>L95 | 回调 | ↳ `allDuelCards().filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c9378309f7"></a>L95 | 回调 | ↳ `allDuelCards().filter((card) => card.stage === 2 && card.st…(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fa507713e1"></a>L96–100 | 函数 | `deckAround(rand, lead, budget)` | 围着主角按给定费用随机凑一套牌，偏向同阵营；罗德岛人太多，不偏向。 | → [`duelCard`](#u-dbbfe98bc1) [`buildDeck`](#u-98bd2a17d4)<br>← [`todayMatch`](#u-6cd9c652e5) [`sparringPartner`](#u-8325928129) |
| <a id="u-6609d62946"></a>L99 | 函数 | ↳ `like(card)` | 同阵营的牌有一半机会被优先选中，罗德岛不算。 |  |
| <a id="u-a6675936c2"></a>L102–108 | const | `TODAY_LINES` | 今日对局的几组通用台词，每组依次是开场、对手赢、对手输。 |  |
| <a id="u-6cd9c652e5"></a>L111–125 | 函数 | `todayMatch(day, beaten)` | 由日期算出当天的对手、台词和 1–2 条规约，全服一样；水平和牌组费用按赢过几位守擂人分档。 | → [`seededRandom`](#u-a207a44440) [`pick`](#u-828034bebf) [`tierOf`](#u-471dd4329a) [`getCard`](#u-f490bffee4) [`deckAround`](#u-fa507713e1) [`drawRules`](#u-3c8dd7d381)<br>← [`duelHome`](#u-bf61e36a2c) [`findFoe`](#u-c3b39e1289) [`test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')`](10-deploy-meta.md#u-3bd925f737) |
| <a id="u-6131215917"></a>L128–131 | 函数 | `seasonRules(week)` | 由赛季的周一日期算出这一赛季擂台的 1–2 条规约和地形。 | → [`seededRandom`](#u-a207a44440) [`drawRules`](#u-3c8dd7d381)<br>← [`pickRival`](#u-d7c4c8510d) [`duelHome`](#u-bf61e36a2c) [`duelArena`](#u-4ad8392637) [`test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')`](10-deploy-meta.md#u-3bd925f737) |
| <a id="u-8d9a01dd45"></a>L133–138 | const | `SPARRING` | 24 位陪练的门面卡。 |  |
| <a id="u-278ba5467b"></a>L139 | const | `SPARRING_IDS` | 陪练的干员编号，也当作对手编号记次数。 | → [`duelCard`](#u-dbbfe98bc1) |
| <a id="u-e4a26e0daa"></a>L139 | 回调 | ↳ `SPARRING.map(fn) callback(key)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8325928129"></a>L142–146 | 函数 | `sparringPartner(id, week, points)` | 按干员编号取陪练，水平和牌组费用按积分分档，同一赛季同一档内牌组不变。 | → [`tierOf`](#u-471dd4329a) [`getCard`](#u-f490bffee4) [`deckAround`](#u-fa507713e1) [`seededRandom`](#u-a207a44440)<br>← [`rivalOf`](#u-673d6dbadd) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-de4c53e9ed) |

### `app/duel/match.js` <a id="f-722e6539c4"></a>

> 一局对弈的开局、走步和给前端看的局面；对手盖着的牌只在这里过滤。

- 类型 js · 156 行 · 5,957 字节 · blob `863b2e1cfa` · 解析：acorn (module) · 索引单元 34
- 被引用：[`app/duel/play.js`](#f-104ee3933e)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)
- 引用：[`app/duel/ai.js`](#f-f4f068864b)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/rules.js`](#f-85c4c7e626)、[`app/duel/seed.js`](#f-8755817912)、[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-dddc817dad"></a>L7 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-6750bf3c3b"></a>L8 | `./ai.js` | `UNKNOWN, chooseMove` | [`app/duel/ai.js`](#f-f4f068864b) |
| <a id="u-199ca33370"></a>L9 | `./points.js` | `duelCard` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-9642600b30"></a>L10 | `./rules.js` | `boostsOf, createTable, edgesAt, playCard, scoreOf, sideToMove, winnerOf` | [`app/duel/rules.js`](#f-85c4c7e626) |
| <a id="u-bfa4b96993"></a>L11 | `./seed.js` | `shuffled` | [`app/duel/seed.js`](#f-8755817912) |

**导出**：[`openMatch`](#u-1fa4be4925)、[`takeTurn`](#u-0c23c20ea4)、[`isFull`](#u-c8a9584d37)、[`outcomeOf`](#u-3a406c95d8)、[`matchScore`](#u-4963cae761)、[`viewOf`](#u-010cddc9cd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-06740116d2"></a>L13 | const | `ME` | 玩家在局面里的方位编号。 |  |
| <a id="u-916fc4a91a"></a>L14 | const | `FOE` | 对手在局面里的方位编号。 |  |
| <a id="u-ff90e5118f"></a>L15 | const | `SIDES` | 方位编号对应发给前端的名字：me 和 foe。 |  |
| <a id="u-9ab7c7c8f2"></a>L16 | const | `COVERED` | 暗手规约下每方盖几张牌。 |  |
| <a id="u-0049afc4a0"></a>L18–21 | 函数 | `handCard(key)` | 把卡的键换成局面里存的手牌：键、四边、阵营、职业。 | → [`duelCard`](#u-dbbfe98bc1) |
| <a id="u-16525b65db"></a>L24–29 | 函数 | `coverSlots(hands, cover, rand)` | 暗手局里给双方各随机选两张盖住；对手的门面卡已经给玩家看过，不拿来盖。 | → [`shuffled`](#u-c3c94d6637)<br>← [`openMatch`](#u-1fa4be4925) |
| <a id="u-297e20818b"></a>L25–28 | 回调 | ↳ `hands.map(fn) callback(hand, side)` | 给一方选盖哪两张：对手一方先排除门面卡，再随机取两张。 |  |
| <a id="u-5b130de433"></a>L26 | 回调 | 　↳ `[0, 1, 2, 3, 4].filter(fn) callback(slot)` | （内联小回调） |  |
| <a id="u-1fa4be4925"></a>L35–52 | 函数 | `openMatch({ id, mode, ref, deck, loans, foe, rules, terrain, now }, rand = Math.random)` | 建一局：记下玩家带的五张牌，把点数写进局面、打乱对手手牌、随机先手、选盖牌；对手先手时顺便走第一步。 | → [`shuffled`](#u-c3c94d6637) [`coverSlots`](#u-16525b65db) [`createTable`](#u-c2cc4c3d91) [`foeTurn`](#u-de2f104a71)<br>← [`startMatch`](#u-d893a156fb) [`randomMatch`](10-deploy-meta.md#u-e7f814e67a) |
| <a id="u-cd41c0af41"></a>L37 | 回调 | ↳ `[deck, shuffled(foeDeck, rand)].map(fn) callback(keys)` | （内联小回调） |  |
| <a id="u-b28b8a6b5c"></a>L55–77 | 函数 | `place(match, side, slot, cell)` | 落一枚子并返回按先后排好的事件：放下、共鸣让其他棋子变了点数、每一批翻面。 | → [`boostsOf`](#u-732a256bc4) [`playCard`](#u-23c6a52e94) [`edgesAt`](#u-b84c276956)<br>← [`foeTurn`](#u-de2f104a71) [`takeTurn`](#u-0c23c20ea4) |
| <a id="u-b1e134665a"></a>L71 | 回调 | ↳ `[...after.keys()].filter(fn) callback(at)` | （内联小回调） |  |
| <a id="u-f030521bfe"></a>L73 | 回调 | ↳ `changed.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-be06f5d057"></a>L80–83 | 函数 | `foeSight({ table, covered })` | 电脑能看到的局面副本：玩家还盖着的牌换成 `UNKNOWN`，真牌不传给搜索。 | ← [`foeTurn`](#u-de2f104a71) |
| <a id="u-7aab540702"></a>L81 | 回调 | ↳ `table.hands[ME].map(fn) callback(card, slot)` | （内联小回调） |  |
| <a id="u-40b9b96eb4"></a>L82 | 回调 | ↳ `table.cells.map(fn) callback(piece)` | （内联小回调） |  |
| <a id="u-de2f104a71"></a>L85–89 | 函数 | `foeTurn(match, rand)` | 轮到对手时让电脑选一步并落子，返回事件；没轮到返回空数组。 | → [`sideToMove`](#u-69fee9ca9a) [`chooseMove`](#u-5c10ba3a98) [`foeSight`](#u-be06f5d057) [`place`](#u-b28b8a6b5c)<br>← [`openMatch`](#u-1fa4be4925) [`takeTurn`](#u-0c23c20ea4) |
| <a id="u-15944b30a4"></a>L91 | 函数 | `inRange(value, end)` | 是不是 0 到上限之间的整数，用来检查前端传来的手牌和格子。 | ← [`takeTurn`](#u-0c23c20ea4) |
| <a id="u-0c23c20ea4"></a>L94–101 | 函数 | `takeTurn(match, slot, cell, rand = Math.random)` | 玩家走一步再由电脑接着走，返回这一回合的事件；牌打过了或格子不空时报错，不动局面。 | → [`inRange`](#u-15944b30a4) [`HttpError`](#u-3d8d4af116) [`place`](#u-b28b8a6b5c) [`foeTurn`](#u-de2f104a71)<br>← [`moveMatch`](#u-9cb872e4af) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) |
| <a id="u-c8a9584d37"></a>L103 | 函数 | `isFull(match)` | 九格是不是下满了。 | → [`sideToMove`](#u-69fee9ca9a)<br>← [`moveMatch`](#u-9cb872e4af) |
| <a id="u-3a406c95d8"></a>L106–109 | 函数 | `outcomeOf({ table })` | 下满后从玩家角度看是赢还是输，并说明是张数分出的，还是张数一样、靠最后翻子分出的。 | → [`scoreOf`](#u-1c1e4f1053) [`winnerOf`](#u-6f80a88aba)<br>← [`moveMatch`](#u-9cb872e4af) |
| <a id="u-d77a5a0d6d"></a>L111–114 | 函数 | `scoreView(table)` | 把双方张数换成 { me, foe }。 | → [`scoreOf`](#u-1c1e4f1053)<br>← [`matchScore`](#u-4963cae761) [`viewOf`](#u-010cddc9cd) |
| <a id="u-4963cae761"></a>L115 | 函数 | `matchScore(match)` | 一局当前的双方张数。 | → [`scoreView`](#u-d77a5a0d6d)<br>← [`finish`](#u-546f966a23) |
| <a id="u-010cddc9cd"></a>L118–156 | 函数 | `viewOf(match)` | 把一局整理成能发给前端的完整局面，包括玩家开局带的牌（deck，旧局没有是 null）和比分相等的话算谁赢（tie）；对手盖着的牌只给位置，擂台不给对手编号。 | → [`boostsOf`](#u-732a256bc4) [`sideToMove`](#u-69fee9ca9a) [`edgesAt`](#u-b84c276956) [`handOf`](#u-5a68dfeb3b) [`scoreView`](#u-d77a5a0d6d)<br>← [`startMatch`](#u-d893a156fb) [`currentMatch`](#u-b6635977b9) [`respond`](#u-5ec325e034) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) |
| <a id="u-5a68dfeb3b"></a>L122 | 函数 | ↳ `handOf(side, more)` | 列出一方还没打掉的手牌，按传入的函数整理每张。 | ← [`viewOf`](#u-010cddc9cd) |
| <a id="u-30b96f5f3e"></a>L122 | 回调 | 　↳ `table.hands[side].flatMap(fn) callback(card, slot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4d453a6c52"></a>L136–141 | 回调 | ↳ `table.cells.map(fn) callback(piece, cell)` | 把一格棋子整理成方位、键、加成后的四边和加成，空格是 null。 |  |
| <a id="u-85fa282d2e"></a>L142–148 | 回调 | ↳ `handOf(ME) callback(card, slot)` | 整理玩家的一张手牌，标出是不是借来的、是不是盖着的。 |  |
| <a id="u-235c57b687"></a>L149–151 | 回调 | ↳ `handOf(FOE) callback(card, slot)` | 整理对手的一张手牌：盖着的只给位置，其他给键和点数。 |  |

### `app/duel/play.js` <a id="f-104ee3933e"></a>

> 九宫对弈各接口的实现：大厅、组牌、开局、走棋、认输、结算发奖、重发处理和玩法列表的一行字。

- 类型 js · 254 行 · 12,756 字节 · blob `a2fc1a34ff` · 解析：acorn (module) · 索引单元 55
- 被引用：[`app/duel/index.js`](#f-12e541d2b8)、[`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/decks.js`](#f-f0cabccdfd)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/match.js`](#f-722e6539c4)、[`app/duel/store.js`](#f-0b95c1e1bc)、[`app/duel/values.js`](#f-04ba689abb)、[`app/errors.js`](#f-e9332ddcda)、[`app/market.js`](#f-e2b32bc91f)、[`app/play/rewards.js`](#f-64c2f9da22)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-67288a95fc"></a>L2 | `../db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-13e12ba64d"></a>L3 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-241379af54"></a>L4 | `../market.js` | `weekKey` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-bb75652754"></a>L5 | `../play/rewards.js` | `balanceOf, payReward, rewardUsed` | [`app/play/rewards.js`](#f-64c2f9da22) |
| <a id="u-8aeae2adf2"></a>L6 | `../util.js` | `dayStringShanghai, nowSec, randomToken, sha256Hex` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-4a756841e7"></a>L7 | `./arena.js` | `arenaOffers, arenaRank, arenaStanding, claimSeason, pickRival, seasonOpen, seasonPrize, settleArena` | [`app/duel/arena.js`](#f-1c919fc4be) |
| <a id="u-c7ab421814"></a>L8 | `./decks.js` | `checkDeck, decksView, editDeck, holdings, ownedKeys, setDefense` | [`app/duel/decks.js`](#f-f0cabccdfd) |
| <a id="u-aaec8d48cb"></a>L9 | `./keepers.js` | `CHAPTERS, KEEPERS, keeperById, seasonRules, todayMatch` | [`app/duel/keepers.js`](#f-76e8e363b9) |
| <a id="u-6368c49728"></a>L10 | `./match.js` | `isFull, matchScore, openMatch, outcomeOf, takeTurn, viewOf` | [`app/duel/match.js`](#f-722e6539c4) |
| <a id="u-ec13c47c3d"></a>L11 | `./store.js` | `loadMatch, loadPlayer, matchOpen, saveMatch, savePlayer` | [`app/duel/store.js`](#f-0b95c1e1bc) |
| <a id="u-33ab3e3ecb"></a>L12 | `./values.js` | `REWARDS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`duelHome`](#u-bf61e36a2c)、[`saveDeck`](#u-ab7f0379b6)、[`saveDefense`](#u-f8c5c45b29)、[`duelArena`](#u-4ad8392637)、[`duelRank`](#u-7c83ee1563)、[`claimPrize`](#u-af4a5b6b76)、[`startMatch`](#u-d893a156fb)、[`currentMatch`](#u-b6635977b9)、[`moveMatch`](#u-9cb872e4af)、[`forfeitMatch`](#u-0c66e2592e)、[`duelSummary`](#u-5633c14da2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fd1a39b367"></a>L15 | 函数 | `isOpen(row, index)` | 这位守擂人解锁了没有：第一位总是开着，后面的要赢过前一位。 | ← [`chaptersView`](#u-2f3d71116e) [`findFoe`](#u-c3b39e1289) |
| <a id="u-aa62a2c886"></a>L16 | 函数 | `beatenEver(row)` | 一共赢过几位守擂人，今日对局按它分难度。 | ← [`duelHome`](#u-bf61e36a2c) [`findFoe`](#u-c3b39e1289) |
| <a id="u-9de4265d1a"></a>L17 | 函数 | `beatenThisWeek(row, week)` | 数这一周击败了几位守擂人。 | ← [`duelHome`](#u-bf61e36a2c) [`duelSummary`](#u-5633c14da2) |
| <a id="u-a964a1c56f"></a>L17 | 回调 | ↳ `KEEPERS.filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-89d398cdfb"></a>L19 | 函数 | `faceOf({ id, key, name, level, lines, rules, terrain })` | 对手给大厅看的部分，不含牌组。 | ← [`chaptersView`](#u-2f3d71116e) [`duelHome`](#u-bf61e36a2c) |
| <a id="u-2f3d71116e"></a>L21–30 | 函数 | `chaptersView(row, week)` | 把四章守擂人连同解锁、通过、本周击败和奖励整理给前端。 | → [`faceOf`](#u-89d398cdfb) [`isOpen`](#u-fd1a39b367)<br>← [`duelHome`](#u-bf61e36a2c) |
| <a id="u-9cb5cfd8ed"></a>L21–30 | 回调 | ↳ `CHAPTERS.map(fn) callback(chapter)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-62c4712a9b"></a>L23–29 | 回调 | 　↳ `KEEPERS.flatMap(fn) callback(one, index)` | 只留属于当前这一章的守擂人，并附上玩家的进度。 |  |
| <a id="u-86421bc1c8"></a>L32–36 | 函数 | `activeView(saved)` | 没下完的那一局的简要信息，没有返回 null。 | ← [`duelHome`](#u-bf61e36a2c) |
| <a id="u-bf61e36a2c"></a>L39–71 | 函数 | `async duelHome(session, _body, now = nowSec())` | `/api/duel/home`：一次给齐残局、拥有的牌、牌组、守擂进度、今日对局、擂台概况（含守阵守住和失守次数）、战绩和缘元。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`loadPlayer`](#u-dbad5bb69a) [`dayStringShanghai`](#u-c34320818e) [`weekKey`](#u-28d27eeb57) [`holdings`](#u-c1b3a66f62) …+12 |
| <a id="u-3ae6ac2fb4"></a>L40–70 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在一个事务里读齐大厅要的数据并拼成响应。 |  |
| <a id="u-bb99e43821"></a>L74–79 | 函数 | `withPlayer(session, now, edit)` | 读出玩家这一行、执行修改、再存回去的共用事务。 | → [`withTransaction`](#u-a1db5820a4) [`loadPlayer`](#u-dbad5bb69a) [`savePlayer`](#u-c25ec00482)<br>← [`saveDeck`](#u-ab7f0379b6) [`saveDefense`](#u-f8c5c45b29) [`duelArena`](#u-4ad8392637) [`duelRank`](#u-7c83ee1563) [`claimPrize`](#u-af4a5b6b76) |
| <a id="u-9c28e5a4ff"></a>L74–79 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ab7f0379b6"></a>L81–85 | 函数 | `saveDeck(session, body, now = nowSec())` | `/api/duel/deck`：存或清空一套牌组，返回全部牌组和守阵。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`ownedKeys`](#u-da15bf6492) [`editDeck`](#u-3d159f76a1) [`decksView`](#u-37ad49e745) |
| <a id="u-4206623e0c"></a>L81–85 | 回调 | ↳ `async withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f8c5c45b29"></a>L87–90 | 函数 | `saveDefense(session, body, now = nowSec())` | `/api/duel/defense`：换守阵用哪一套。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`setDefense`](#u-8dec0ff8c0) |
| <a id="u-8437ca2cc3"></a>L87–90 | 回调 | ↳ `async withPlayer(session) callback(_conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4ad8392637"></a>L92–97 | 函数 | `duelArena(session, body, now = nowSec())` | `/api/duel/arena`：返回赛季规约、积分和三位对手，refresh 为真时换一批。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`seasonRules`](#u-6131215917) [`arenaOffers`](#u-4dca4009e9) |
| <a id="u-8c81875014"></a>L92–97 | 回调 | ↳ `async withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7c83ee1563"></a>L99 | 函数 | `duelRank(session, _body, now = nowSec())` | `/api/duel/rank`：擂台榜单。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`arenaRank`](#u-a6fbf61e0b) |
| <a id="u-1a184f1823"></a>L99 | 回调 | ↳ `withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af4a5b6b76"></a>L101–105 | 函数 | `claimPrize(session, _body, now = nowSec())` | `/api/duel/claim`：领上赛季奖励，返回到账数和余额。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`seasonPrize`](#u-354d6b7792) [`HttpError`](#u-3d8d4af116) [`claimSeason`](#u-8e9b838897) [`balanceOf`](#u-5189604ee6) |
| <a id="u-bb482ce655"></a>L101–105 | 回调 | ↳ `async withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c3b39e1289"></a>L108–117 | 函数 | `async findFoe(conn, row, { mode, target }, now)` | 按玩法找出对手、规约和地形：擂台按编号挑人，守擂人要先解锁，今日对局按日期和守擂进度算。 | → [`pickRival`](#u-d7c4c8510d) [`HttpError`](#u-3d8d4af116) [`todayMatch`](#u-6cd9c652e5) [`dayStringShanghai`](#u-c34320818e) [`beatenEver`](#u-aa62a2c886) [`keeperById`](#u-84ab8db352) …+1<br>← [`startMatch`](#u-d893a156fb) |
| <a id="u-e0843dc140"></a>L119–123 | 函数 | `readRequestId(body)` | 读开局请求的编号，缺少或超过 64 字符报错。 | → [`HttpError`](#u-3d8d4af116)<br>← [`startMatch`](#u-d893a156fb) |
| <a id="u-d893a156fb"></a>L126–149 | 函数 | `async startMatch(session, body, now = nowSec())` | `/api/duel/start`：检查牌组和对手后开局并存档；同一编号重发给回同一局，还有残局时拒绝。 | → [`nowSec`](#u-7ef54d3d0b) [`readRequestId`](#u-e0843dc140) [`sha256Hex`](#u-34351acb76) [`withTransaction`](#u-a1db5820a4) [`loadPlayer`](#u-dbad5bb69a) [`loadMatch`](#u-297d066c85) …+11 |
| <a id="u-4775bbd871"></a>L129–148 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 开局的事务：先处理重发和残局，再核对牌、自动发掉没领的赛季奖励、找对手、建局、存档。 |  |
| <a id="u-b6635977b9"></a>L152–157 | 函数 | `async currentMatch(session, _body, now = nowSec())` | `/api/duel/match`：返回最近一局的完整局面，断线回来用。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`loadMatch`](#u-297d066c85) [`viewOf`](#u-010cddc9cd) |
| <a id="u-83a5615535"></a>L153–156 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 读出最近一局并整理成前端局面，没有时 match 是 null。 |  |
| <a id="u-80bfc6efa0"></a>L160–167 | 函数 | `rewardOf(match, now)` | 赢了该按哪个名目、哪个周期发多少：守擂人按周，今日对局按开局那天，擂台按当天前五胜。 | → [`weekKey`](#u-28d27eeb57) [`dayStringShanghai`](#u-c34320818e)<br>← [`finish`](#u-546f966a23) |
| <a id="u-1afe59dd5d"></a>L162 | 回调 | ↳ `KEEPERS.findIndex(fn) callback(one)` | （内联小回调） |  |
| <a id="u-4bab8ea418"></a>L169 | const | `COUNTERS` 键：`win` `lose` | 赢和输各记到哪个战绩字段。 |  |
| <a id="u-546f966a23"></a>L172–195 | 函数 | `async finish(conn, session, match, { outcome, reason }, now)` | 结算一局：擂台局先发掉没领的上赛季奖励，再记战绩、改擂台积分、记守擂进度、发奖，把结果写进 match 并返回结束事件。 | → [`loadPlayer`](#u-dbad5bb69a) [`claimSeason`](#u-8e9b838897) [`settleArena`](#u-91b25b25e8) [`weekKey`](#u-28d27eeb57) [`payReward`](#u-b80d19140c) [`rewardOf`](#u-80bfc6efa0) …+2<br>← [`moveMatch`](#u-9cb872e4af) [`forfeitMatch`](#u-0c66e2592e) |
| <a id="u-19a36e430d"></a>L183 | 回调 | ↳ `KEEPERS.findIndex(fn) callback(one)` | （内联小回调） |  |
| <a id="u-3869a9bcc0"></a>L198–204 | 函数 | `async openSaved(conn, session, body, same, now)` | 取出请求指的那一局：重发就给回上次的响应，局不在了、过期了或已经下完报错。 | → [`loadMatch`](#u-297d066c85) [`HttpError`](#u-3d8d4af116) [`same`](#u-98122ee540)<br>← [`moveMatch`](#u-9cb872e4af) [`forfeitMatch`](#u-0c66e2592e) |
| <a id="u-5ec325e034"></a>L206–210 | 函数 | `async respond(conn, session, saved, events, last, now)` | 拼好这一步的响应，连同它一起把局面存回去，供重发时原样返回。 | → [`viewOf`](#u-010cddc9cd) [`balanceOf`](#u-5189604ee6) [`saveMatch`](#u-7e409ef72f)<br>← [`moveMatch`](#u-9cb872e4af) [`forfeitMatch`](#u-0c66e2592e) |
| <a id="u-9cb872e4af"></a>L213–226 | 函数 | `async moveMatch(session, body, now = nowSec())` | `/api/duel/move`：走一步，turn 对不上报错；下满时结算。同一步重发返回同样的结果。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`openSaved`](#u-3869a9bcc0) [`HttpError`](#u-3d8d4af116) [`takeTurn`](#u-0c23c20ea4) [`isFull`](#u-c8a9584d37) …+3 |
| <a id="u-9ced63d7aa"></a>L215–225 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 走一步的事务：认重发、核对步数、落子、下满时结算、存档。 |  |
| <a id="u-98122ee540"></a>L216 | 函数 | 　↳ `same(last)` | 这次请求和上次走的那一步完全一样，说明是重发。 | ← [`openSaved`](#u-3869a9bcc0) |
| <a id="u-0c66e2592e"></a>L229–236 | 函数 | `async forfeitMatch(session, body, now = nowSec())` | `/api/duel/forfeit`：认输，按输一局结算；重发返回同样的结果。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`openSaved`](#u-3869a9bcc0) [`finish`](#u-546f966a23) [`respond`](#u-5ec325e034) |
| <a id="u-4bda6a244b"></a>L230–235 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 认输的事务：认重发、按输结算、存档。 |  |
| <a id="u-ecb1d55ba3"></a>L231 | 回调 | 　↳ `openSaved(conn) callback(last)` | （内联小回调） |  |
| <a id="u-5633c14da2"></a>L239–254 | 函数 | `async duelSummary(session, now = nowSec())` | 玩法列表上的一行字和要不要提醒：先提没过期的残局，再提没过期的上赛季奖励，否则是本周击败几位。不建存档。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`weekKey`](#u-28d27eeb57) [`matchOpen`](#u-9f17498dc4) [`seasonOpen`](#u-162efdb604) [`beatenThisWeek`](#u-9de4265d1a)<br>← [`duelSummary`](#u-3f2eff0036) |
| <a id="u-d7f5295e71"></a>L240–253 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 一次查出对弈存档和残局标记，算出那一行字。 |  |

### `app/duel/points.js` <a id="f-5132f7d3b1"></a>

> 九宫对弈的点数表和费用：由干员编号、星级、阶段、职业推出，启动时算好。

- 类型 js · 81 行 · 2,954 字节 · blob `6e7f9e0b32` · 解析：acorn (module) · 索引单元 28
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/builder.js`](#f-0b847ac357)、[`app/duel/decks.js`](#f-f0cabccdfd)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/match.js`](#f-722e6539c4)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/duel/seed.js`](#f-8755817912)、[`app/duel/values.js`](#f-04ba689abb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-67d1ceda59"></a>L5 | `../catalog.js` | `getCard, getCatalogPayload` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-bd523ca98f"></a>L6 | `./seed.js` | `pick, seededRandom` | [`app/duel/seed.js`](#f-8755817912) |
| <a id="u-09f643ac1d"></a>L7 | `./values.js` | `COSTS, STAGE_BONUS, TOTALS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`duelCard`](#u-dbbfe98bc1)、[`allDuelCards`](#u-56af3282e0)、[`costOf`](#u-ac106d019d)、[`nameOf`](#u-6783d92f4f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fe13f8db26"></a>L9 | const | `EDGE_MAX` | 一条边的点数上限。 |  |
| <a id="u-16af85b498"></a>L11 | const | `LOW_STARS` | 三星及以下算低星，保证有一条硬边。 |  |
| <a id="u-8fa7aaa091"></a>L14–23 | const | `SHAPES` 键：`tank` `pioneer` `warrior` `sniper` `caster` `special` `medic` `support` | 每个职业四条边的比重，顺序上、右、下、左；大多会按干员随机转向。 |  |
| <a id="u-b2760fa5fa"></a>L15 | 函数 | ↳ `SHAPES.tank()` | 重装：四边均匀，没有短板。 |  |
| <a id="u-8613b58c9d"></a>L16 | 函数 | ↳ `SHAPES.pioneer()` | 先锋：偏上和左。 |  |
| <a id="u-5e64160af1"></a>L17 | 函数 | ↳ `SHAPES.warrior()` | 近卫：上下强，左右弱。 |  |
| <a id="u-3b2ab7ba40"></a>L18 | 函数 | ↳ `SHAPES.sniper(rand)` | 狙击：一条边极高，其余偏低，朝向随机。 | → [`turned`](#u-aa3cb9edba) |
| <a id="u-5f5cc04b69"></a>L19 | 函数 | ↳ `SHAPES.caster(rand)` | 术师：相邻两条边都很高，另外两条低，朝向随机。 | → [`turned`](#u-aa3cb9edba) |
| <a id="u-b7d244f865"></a>L20 | 函数 | ↳ `SHAPES.special(rand)` | 特种：一条边极高，对边极低，朝向随机。 | → [`turned`](#u-aa3cb9edba) |
| <a id="u-7ce993e228"></a>L21 | 函数 | ↳ `SHAPES.medic(rand)` | 医疗：基本均匀，一条边略高，朝向随机。 | → [`turned`](#u-aa3cb9edba) |
| <a id="u-adadbcb6fc"></a>L22 | 函数 | ↳ `SHAPES.support(rand)` | 辅助：相邻两条边略高，朝向随机。 | → [`turned`](#u-aa3cb9edba) |
| <a id="u-44c9ed7592"></a>L24 | const | `JITTER` 键：`tank` | 比重随机起伏的幅度，重装更小，其他职业用默认值。 |  |
| <a id="u-aa3cb9edba"></a>L26–29 | 函数 | `turned(shape, rand)` | 把四边比重随机转 0–3 格。 | ← [`SHAPES.sniper`](#u-3b2ab7ba40) [`SHAPES.caster`](#u-5f5cc04b69) [`SHAPES.special`](#u-b7d244f865) [`SHAPES.medic`](#u-7ce993e228) [`SHAPES.support`](#u-adadbcb6fc) |
| <a id="u-e61ed78e07"></a>L28 | 回调 | ↳ `shape.map(fn) callback(_, i)` | （内联小回调） |  |
| <a id="u-cc652214eb"></a>L31–39 | 函数 | `weightsOf(card, rand)` | 算一位干员四边的比重：职业形状加随机起伏，低星再把一条边抬高。 | → [`pick`](#u-828034bebf)<br>← [`edgesOf`](#u-2b410256fc) |
| <a id="u-b85c31a8e4"></a>L33 | 回调 | ↳ `SHAPES[card.profession](rand).map(fn) callback(weight)` | （内联小回调） |  |
| <a id="u-fa1ca2781b"></a>L42–57 | 函数 | `spread(weights, total)` | 从每边 1 点开始，把总点数按比重一点点分下去，每边不超过 10；总数变大时每条边只增不减。 | ← [`edgesOf`](#u-2b410256fc) |
| <a id="u-2b410256fc"></a>L59–64 | 函数 | `edgesOf(card)` | 用干员编号做种子算出一张卡的四边点数，总点数由星级、阶段和 0–1 的随机数决定。 | → [`seededRandom`](#u-a207a44440) [`weightsOf`](#u-cc652214eb) [`spread`](#u-fa1ca2781b)<br>← [`table`](#u-c76935eb6c) |
| <a id="u-c76935eb6c"></a>L66–75 | const | `table` | 启动时算好的全部对弈牌：键、干员、点数、费用、星级、阶段、阵营、职业。 | → [`getCatalogPayload`](#u-07c75f3369) [`edgesOf`](#u-2b410256fc) |
| <a id="u-24280eabb1"></a>L66–75 | 回调 | ↳ `getCatalogPayload().cards.map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dbbfe98bc1"></a>L78 | 函数 | `duelCard(key)` | 按键取对弈牌，没有返回 null。 | ← [`buildDeck`](#u-98bd2a17d4) [`checkDeck`](#u-0c2529c22e) [`deckAround`](#u-fa507713e1) [`SPARRING_IDS`](#u-278ba5467b) [`handCard`](#u-0049afc4a0) [`costOf`](#u-ac106d019d) …+4 |
| <a id="u-56af3282e0"></a>L79 | 函数 | `allDuelCards()` | 全部对弈牌的数组。 | ← [`pool`](#u-7c74e246cd) [`cardsPayload`](#u-aee4b65433) [`LEADS`](#u-2c0ed74333) [`cards`](10-deploy-meta.md#u-efc0b304c2) [`randomMatch`](10-deploy-meta.md#u-e7f814e67a) [`test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')`](10-deploy-meta.md#u-6309b80eb8) …+2 |
| <a id="u-ac106d019d"></a>L80 | 函数 | `costOf(keys)` | 几张牌的费用之和。 | → [`duelCard`](#u-dbbfe98bc1)<br>← [`arenaOffers`](#u-4dca4009e9) [`checkDeck`](#u-0c2529c22e) [`decksView`](#u-37ad49e745) [`test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')`](10-deploy-meta.md#u-3bd925f737) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-de4c53e9ed) [`test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')`](10-deploy-meta.md#u-6309b80eb8) …+1 |
| <a id="u-98d7e65e2f"></a>L80 | 回调 | ↳ `keys.reduce(fn) callback(sum, key)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6783d92f4f"></a>L81 | 函数 | `nameOf(key)` | 卡对应的干员中文名。 | → [`getCard`](#u-f490bffee4) |

### `app/duel/rules.js` <a id="f-85c4c7e626"></a>

> 九宫对弈的棋盘规则，纯函数：落子、七条规约的翻面先后、撤回、计分和判胜负（张数一样看最后翻子）。

- 类型 js · 163 行 · 6,675 字节 · blob `dd7d1bfc4d` · 解析：acorn (module) · 索引单元 35
- 被引用：[`app/duel/ai.js`](#f-f4f068864b)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/match.js`](#f-722e6539c4)、[`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)

**导出**：[`RULES`](#u-db76464d4c)、[`RULE_CODES`](#u-facf2d5545)、[`TIE_TEXT`](#u-c36c7a95c4)、[`NEIGHBORS`](#u-406af4e724)、[`createTable`](#u-c2cc4c3d91)、[`sideToMove`](#u-69fee9ca9a)、[`boostsOf`](#u-732a256bc4)、[`edgesAt`](#u-b84c276956)、[`beats`](#u-00725183b4)、[`playCard`](#u-23c6a52e94)、[`undoCard`](#u-dd13356da7)、[`scoreOf`](#u-1c1e4f1053)、[`winnerOf`](#u-6f80a88aba)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-db76464d4c"></a>L10–18 | const | `RULES` 键：`same` `plus` `reverse` `ace` `echo` `terrain` `hidden` | 七条规约的代号、名字和给玩家看的一句话说明。 |  |
| <a id="u-facf2d5545"></a>L19 | const | `RULE_CODES` | 全部规约代号。 |  |
| <a id="u-663e5bc105"></a>L21 | const | `EDGE_MAX` | 加成后点数的上限。 |  |
| <a id="u-c36c7a95c4"></a>L22 | const | `TIE_TEXT` | 给玩家看的比分相等时的判法。 |  |
| <a id="u-406af4e724"></a>L24–33 | const | `NEIGHBORS` | 九格各自的相邻格和朝向，朝向 0 上 1 右 2 下 3 左。 |  |
| <a id="u-e3ab768f27"></a>L24–33 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-94730387ba"></a>L34 | 函数 | `facing(dir)` | 相对的那条边的朝向。 | ← [`contactsOf`](#u-1ca3dafcd9) |
| <a id="u-c2cc4c3d91"></a>L37–48 | 函数 | `createTable({ hands, rules = [], terrain = [], first = 0 })` | 建一张空棋盘：双方手牌、规约开关、地形、先手、已下手数和最后翻子的一方（开局算先手）；没有地形规约时标记不生效。 | ← [`warmUp`](#u-a2d4eb83fd) [`openMatch`](#u-1fa4be4925) [`drop`](10-deploy-meta.md#u-0069a87e81) [`finished`](10-deploy-meta.md#u-8a74d4d599) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) …+4 |
| <a id="u-d3ec766e6f"></a>L38 | 回调 | ↳ `RULE_CODES.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-3dae861b6e"></a>L41 | 回调 | ↳ `hands.map(fn) callback(hand)` | （内联小回调） |  |
| <a id="u-12cbc5c227"></a>L43 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | （内联小回调） |  |
| <a id="u-69fee9ca9a"></a>L51 | 函数 | `sideToMove(table)` | 现在轮到哪一方，下满返回 -1。 | ← [`chooseMove`](#u-5c10ba3a98) [`foeTurn`](#u-de2f104a71) [`isFull`](#u-c8a9584d37) [`viewOf`](#u-010cddc9cd) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) …+2 |
| <a id="u-b5344cd656"></a>L53 | const | `NO_BOOST` | 没有共鸣和地形时共用的全零加成，省掉重复计算。 |  |
| <a id="u-732a256bc4"></a>L55–66 | 函数 | `boostsOf(table)` | 算每枚棋子四边的加成：地形对上职业 +1、对不上 -1，共鸣按盘上其他同阵营棋子数加。 | ← [`shapeScore`](#u-75ebe85713) [`place`](#u-b28b8a6b5c) [`viewOf`](#u-010cddc9cd) [`edgesAt`](#u-b84c276956) [`settle`](#u-dde1881174) [`test('共鸣：双方的同阵营都算，自己不算，落子后马上生效，最高到 10')`](10-deploy-meta.md#u-e01e430b94) |
| <a id="u-8b4cb19e40"></a>L57–65 | 回调 | ↳ `table.cells.map(fn) callback(piece, cell)` | 算一枚棋子的加成，空格是 0。 |  |
| <a id="u-9ae4b59566"></a>L68 | 函数 | `clamp(value)` | 把点数限制在 1–10。 | ← [`edgesAt`](#u-b84c276956) [`contactsOf`](#u-1ca3dafcd9) |
| <a id="u-b84c276956"></a>L69–71 | 函数 | `edgesAt(table, cell, boosts = boostsOf(table))` | 一格棋子加成后的四边点数。 | → [`boostsOf`](#u-732a256bc4) [`clamp`](#u-9ae4b59566)<br>← [`place`](#u-b28b8a6b5c) [`viewOf`](#u-010cddc9cd) [`test('共鸣：双方的同阵营都算，自己不算，落子后马上生效，最高到 10')`](10-deploy-meta.md#u-e01e430b94) [`test('地形：对应职业 +1，其他职业 -1，最低到 1；没有这条规约时标记不起作用')`](10-deploy-meta.md#u-d98c69cf1c) |
| <a id="u-e7a6c8aa4d"></a>L70 | 回调 | ↳ `table.cells[cell].card.edges.map(fn) callback(edge)` | （内联小回调） |  |
| <a id="u-00725183b4"></a>L74–77 | 函数 | `beats(rules, a, b)` | 点数 a 能不能翻掉点数 b，处理逆位和破王以及两者一起的情况。 | ← [`wins`](#u-cc40aa97d0) [`test('逆位和破王：小翻大；1 翻 A；一起用时 A 翻 1')`](10-deploy-meta.md#u-2cdada40ca) |
| <a id="u-1ca3dafcd9"></a>L80–93 | 函数 | `contactsOf(table, cell, boosts)` | 列出一枚棋子四周有棋子的地方，以及相接两条边加成后的点数。 | → [`clamp`](#u-9ae4b59566) [`facing`](#u-94730387ba)<br>← [`settle`](#u-dde1881174) |
| <a id="u-62bf252f60"></a>L95–98 | 函数 | `sameContacts(contacts)` | 点数相等的接触，不足两处返回空数组。 | ← [`settle`](#u-dde1881174) |
| <a id="u-7b7425e04b"></a>L96 | 回调 | ↳ `contacts.filter(fn) callback({ a, b })` | （内联小回调） |  |
| <a id="u-7e1c951231"></a>L99–101 | 函数 | `plusContacts(contacts)` | 和至少另一处的和相等的接触。 | ← [`settle`](#u-dde1881174) |
| <a id="u-bc1144848d"></a>L100 | 回调 | ↳ `contacts.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-8840d02dfb"></a>L100 | 回调 | 　↳ `contacts.some(fn) callback(other)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dde1881174"></a>L104–129 | 函数 | `settle(table, cell)` | 落子后按同数、加算、普通、连锁的先后翻面，返回每一批的原因、来源和格子。 | → [`boostsOf`](#u-732a256bc4) [`contactsOf`](#u-1ca3dafcd9) [`flip`](#u-3346174150) [`sameContacts`](#u-62bf252f60) [`plusContacts`](#u-7e1c951231)<br>← [`playCard`](#u-23c6a52e94) |
| <a id="u-3346174150"></a>L109–114 | 函数 | ↳ `flip(reason, from, contacts)` | 把接触里的对方棋子翻过来，有翻到就记一批，返回翻了哪几格。 | ← [`settle`](#u-dde1881174) |
| <a id="u-9e0322e6fa"></a>L110 | 回调 | 　↳ `contacts.filter(fn) callback({ at })` | （内联小回调） |  |
| <a id="u-9f06a0c617"></a>L110 | 回调 | 　↳ `contacts.filter(({ at }) => cells[at].side !== side).map(fn…({ at })` | （内联小回调） |  |
| <a id="u-cc40aa97d0"></a>L115 | 函数 | ↳ `wins({ a, b })` | 这处接触按普通规则能不能翻。 | → [`beats`](#u-00725183b4) |
| <a id="u-23c6a52e94"></a>L132–139 | 函数 | `playCard(table, side, slot, cell)` | 把一张手牌放到格子上，手数加一；翻到了子就记下这一方最后翻子，返回翻面批次。 | → [`settle`](#u-dde1881174)<br>← [`tryMove`](#u-b8fe123946) [`place`](#u-b28b8a6b5c) [`drop`](10-deploy-meta.md#u-0069a87e81) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) [`test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖')`](10-deploy-meta.md#u-bb75c91ed4) …+2 |
| <a id="u-dd13356da7"></a>L142–150 | 函数 | `undoCard(table, side, slot, cell, waves, lastFlip)` | 撤回刚才那一步：翻过的还回去，牌回到手里，手数和最后翻子的记录都还原。 | ← [`tryMove`](#u-b8fe123946) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) |
| <a id="u-1c1e4f1053"></a>L153–157 | 函数 | `scoreOf(table)` | 双方各有几张：盘面加手里剩下的。 | ← [`evaluate`](#u-b070f5bdee) [`outcomeOf`](#u-3a406c95d8) [`scoreView`](#u-d77a5a0d6d) [`winnerOf`](#u-6f80a88aba) [`test('连锁：同数翻来的棋子接着按普通规则翻旁边的，一轮一轮往外')`](10-deploy-meta.md#u-ecb2dd997a) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) …+3 |
| <a id="u-4feb1c0464"></a>L154 | 回调 | ↳ `table.hands.map(fn) callback(hand)` | （内联小回调） |  |
| <a id="u-6f80a88aba"></a>L160–163 | 函数 | `winnerOf(table)` | 下满后哪一方赢：张数多的赢，一样多时是最后翻子的一方。 | → [`scoreOf`](#u-1c1e4f1053)<br>← [`outcomeOf`](#u-3a406c95d8) [`test('胜负：张数多的赢；一样多时最后翻子的一方赢')`](10-deploy-meta.md#u-edb21b5a14) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) [`test('最后一手追成平分：翻子的一方赢')`](10-deploy-meta.md#u-fbc10c3e78) [`duel`](10-deploy-meta.md#u-8132168420) |

### `app/duel/seed.js` <a id="f-8755817912"></a>

> 由字符串推出的固定随机数，以及随机取一个和打乱数组。

- 类型 js · 31 行 · 907 字节 · blob `0482e492d4` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/builder.js`](#f-0b847ac357)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/match.js`](#f-722e6539c4)、[`app/duel/points.js`](#f-5132f7d3b1)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)

**导出**：[`seededRandom`](#u-a207a44440)、[`pick`](#u-828034bebf)、[`shuffled`](#u-c3c94d6637)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b2ce3d5c94"></a>L1 | 注释 | `* 由字符串推出的固定随机数：点数表、今日对局和赛季规约每次算出来都一样。` |  |  |
| <a id="u-5fd619143e"></a>L3–9 | 函数 | `hash(text)` | 把字符串换成 32 位整数，当随机数种子。 | ← [`seededRandom`](#u-a207a44440) |
| <a id="u-a207a44440"></a>L12–20 | 函数 | `seededRandom(text)` | 由字符串得到固定的随机数函数，用法同 `Math.random`。 | → [`hash`](#u-5fd619143e)<br>← [`todayMatch`](#u-6cd9c652e5) [`seasonRules`](#u-6131215917) [`sparringPartner`](#u-8325928129) [`edgesOf`](#u-2b410256fc) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-de4c53e9ed) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) …+2 |
| <a id="u-dbf12a4062"></a>L14–19 | 回调 | ↳ `(returned fn)()` | 生成下一个伪随机数并推进内部状态。 |  |
| <a id="u-828034bebf"></a>L22 | 函数 | `pick(list, rand)` | 从数组里随机取一个。 | ← [`drawRules`](#u-3c8dd7d381) [`todayMatch`](#u-6cd9c652e5) [`weightsOf`](#u-cc652214eb) [`costs`](10-deploy-meta.md#u-34cc7d38ff) [`make`](10-deploy-meta.md#u-2f559978e6) |
| <a id="u-c3c94d6637"></a>L24–31 | 函数 | `shuffled(list, rand)` | 返回打乱顺序的新数组，不改原数组。 | ← [`drawOffers`](#u-a27f9a514c) [`buildDeck`](#u-98bd2a17d4) [`coverSlots`](#u-16525b65db) [`openMatch`](#u-1fa4be4925) [`randomMatch`](10-deploy-meta.md#u-e7f814e67a) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) …+4 |

### `app/duel/store.js` <a id="f-0b95c1e1bc"></a>

> 九宫对弈的存取：每人一行的存档、最近一局（没下完的 30 天作废）、每周一换赛季。

- 类型 js · 86 行 · 4,065 字节 · blob `d08c8b9e48` · 解析：acorn (module) · 索引单元 11
- 被引用：[`app/duel/play.js`](#f-104ee3933e)
- 引用：[`app/duel/values.js`](#f-04ba689abb)、[`app/market.js`](#f-e2b32bc91f)、[`app/play/rewards.js`](#f-64c2f9da22)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-28c90b9ba8"></a>L5 | `../market.js` | `weekKey` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-acb96bb57c"></a>L6 | `../play/rewards.js` | `CLAIM_KEEP` | [`app/play/rewards.js`](#f-64c2f9da22) |
| <a id="u-e7f096c31a"></a>L7 | `./values.js` | `ARENA, DECK_SLOTS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`loadPlayer`](#u-dbad5bb69a)、[`savePlayer`](#u-c25ec00482)、[`matchOpen`](#u-9f17498dc4)、[`loadMatch`](#u-297d066c85)、[`saveMatch`](#u-7e409ef72f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4428b4ec28"></a>L10–20 | 函数 | `async rollSeason(conn, week)` | 把还停在旧赛季的人一起换到新赛季：积分向 1000 收一半，清掉战绩、守阵胜负和对手，打过的人记下待领奖励。 | ← [`loadPlayer`](#u-dbad5bb69a) |
| <a id="u-68e8c6148f"></a>L22–31 | 函数 | `readPlayer(row)` | 把数据库里的一行还原成对象：三套牌组补齐、守擂进度和擂台数据解析好。 | ← [`loadPlayer`](#u-dbad5bb69a) |
| <a id="u-f27d2543ec"></a>L27 | 回调 | ↳ `Array.from({ length: DECK_SLOTS }) callback(_, slot)` | （内联小回调） |  |
| <a id="u-dbad5bb69a"></a>L34–43 | 函数 | `async loadPlayer(conn, playerId, now)` | 先换赛季，没有存档就建一行，再读出玩家的对弈存档。 | → [`weekKey`](#u-28d27eeb57) [`rollSeason`](#u-4428b4ec28) [`readPlayer`](#u-68e8c6148f)<br>← [`duelHome`](#u-bf61e36a2c) [`withPlayer`](#u-bb99e43821) [`startMatch`](#u-d893a156fb) [`finish`](#u-546f966a23) |
| <a id="u-c25ec00482"></a>L45–57 | 函数 | `async savePlayer(conn, row)` | 把玩家的对弈存档写回去，不含赛季字段。 | ← [`withPlayer`](#u-bb99e43821) [`startMatch`](#u-d893a156fb) [`finish`](#u-546f966a23) |
| <a id="u-9f17498dc4"></a>L60 | 函数 | `matchOpen(createdAt, now)` | 没下完的局还算不算数：从开局起 `CLAIM_KEEP` 之内。 | ← [`duelSummary`](#u-5633c14da2) [`loadMatch`](#u-297d066c85) |
| <a id="u-297d066c85"></a>L63–74 | 函数 | `async loadMatch(conn, playerId, now)` | 读最近一局：局面、上次请求和响应、开局编号；没有，或没下完但已过期，返回 null。 | → [`matchOpen`](#u-9f17498dc4)<br>← [`duelHome`](#u-bf61e36a2c) [`startMatch`](#u-d893a156fb) [`currentMatch`](#u-b6635977b9) [`openSaved`](#u-3869a9bcc0) |
| <a id="u-7e409ef72f"></a>L77–86 | 函数 | `async saveMatch(conn, playerId, { match, last, requestId, requestHash }, now)` | 存最近一局，每人只有一行，新开的局会盖掉旧的。 | ← [`startMatch`](#u-d893a156fb) [`respond`](#u-5ec325e034) |

### `app/duel/values.js` <a id="f-04ba689abb"></a>

> 九宫对弈的全部数值：费用、点数、借用牌、奖励、擂台积分、对手难度分档。

- 类型 js · 93 行 · 3,061 字节 · blob `6c84b817c0` · 解析：acorn (module) · 索引单元 17
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/builder.js`](#f-0b847ac357)、[`app/duel/decks.js`](#f-f0cabccdfd)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/play.js`](#f-104ee3933e)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/store.js`](#f-0b95c1e1bc)、[`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870)、[`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)

**导出**：[`HAND_SIZE`](#u-60462d2dc7)、[`DECK_SLOTS`](#u-b855b1b6f2)、[`BUDGET`](#u-15e1279cb8)、[`COSTS`](#u-bcc20d541c)、[`TOTALS`](#u-fbd8c9e92e)、[`STAGE_BONUS`](#u-8322a13cff)、[`LOAN_KEYS`](#u-2acb7c8f4f)、[`REWARDS`](#u-cd67266cb8)、[`ARENA`](#u-61c404e3c6)、[`TODAY_TIERS`](#u-46b4b10be5)、[`SPARRING_TIERS`](#u-08a30838d8)、[`tierOf`](#u-471dd4329a)、[`defenseLevel`](#u-6b9daf8a51)、[`seasonCoins`](#u-21797de10e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2ef405d0dd"></a>L1 | 注释 | `* 九宫对弈的所有数值：牌组费用、奖励、擂台积分。改平衡只改这里。` |  |  |
| <a id="u-60462d2dc7"></a>L3 | const | `HAND_SIZE` | 每人几张手牌。 |  |
| <a id="u-b855b1b6f2"></a>L4 | const | `DECK_SLOTS` | 每人能存几套牌组。 |  |
| <a id="u-15e1279cb8"></a>L7 | const | `BUDGET` | 一套牌的费用上限。 |  |
| <a id="u-bcc20d541c"></a>L9–16 | const | `COSTS` 键：`1` `2` `3` `4` `5` `6` | 每个星级精一、精二、大隐藏的费用。 |  |
| <a id="u-fbd8c9e92e"></a>L19 | const | `TOTALS` 键：`1` `2` `3` `4` `5` `6` | 每个星级精一的总点数。 |  |
| <a id="u-8322a13cff"></a>L21 | const | `STAGE_BONUS` | 各阶段在精一的基础上加几点，下标是阶段。 |  |
| <a id="u-2acb7c8f4f"></a>L24–35 | const | `LOAN_KEYS` | 十张谁都能用的低星借用牌。 |  |
| <a id="u-cd67266cb8"></a>L37–51 | const | `REWARDS` 键：`keepers` `today` `arena` `season` | 全部奖励数值：守擂人、今日对局、擂台、上赛季结算。 |  |
| <a id="u-61c404e3c6"></a>L53–68 | const | `ARENA` 键：`start` `offers` `tries` `spread` `factor` `win` `lose` `sparring` `defenseWin` `defenseLose` `rankSize` | 擂台的全部数值：起始积分、每次几位对手、每天次数、积分增减幅度、陪练折扣、守方增减、榜单人数。 |  |
| <a id="u-46b4b10be5"></a>L76–81 | const | `TODAY_TIERS` | 今日对局的难度分档：赢过几位守擂人对应的电脑水平和牌组费用，从高到低排。 |  |
| <a id="u-08a30838d8"></a>L82–87 | const | `SPARRING_TIERS` | 擂台陪练的难度分档：积分对应的电脑水平和牌组费用，从高到低排。 |  |
| <a id="u-471dd4329a"></a>L88 | 函数 | `tierOf(tiers, value)` | 取第一个够得着的难度档。 | ← [`todayMatch`](#u-6cd9c652e5) [`sparringPartner`](#u-8325928129) [`test('难度分档：最后一档兜底，进度越高越难；起步分上下的陪练在同一档')`](10-deploy-meta.md#u-52764a6619) |
| <a id="u-a9ecca00ee"></a>L88 | 回调 | ↳ `tiers.find(fn) callback(tier)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6b9daf8a51"></a>L91 | 函数 | `defenseLevel(points)` | 守阵由电脑代打的水平，由守方积分决定。 | ← [`rivalOf`](#u-673d6dbadd) |
| <a id="u-21797de10e"></a>L93 | 函数 | `seasonCoins(points)` | 按积分查上赛季结算发多少缘元。 | ← [`seasonPrize`](#u-354d6b7792) |
| <a id="u-545e229884"></a>L93 | 回调 | ↳ `REWARDS.season.find(fn) callback(tier)` | （与所在语句同范围，说明见其上级） |  |

### `app/errors.js` <a id="f-e9332ddcda"></a>

> 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`draw.js`、`showcase.js`、`limits.js`、`server.js` 抛出它，`server.js` 的 `setErrorHandler` 把它转成对应状态码和 `{ error: message }` 的 JSON 响应。

- 类型 js · 7 行 · 153 字节 · blob `dc5fd63b2d` · 解析：acorn (module) · 索引单元 2
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/decks.js`](#f-f0cabccdfd)、[`app/duel/match.js`](#f-722e6539c4)、[`app/duel/play.js`](#f-104ee3933e)、[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/event.js`](#f-8f74f87df4)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/farm.js`](#f-91f4013c4d)、[`app/idempotent.js`](#f-3d5222ed76)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/recycle.js`](#f-1979374fe1)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

**导出**：[`HttpError`](#u-3d8d4af116)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3d8d4af116"></a>L1–7 | 类 | `class HttpError extends Error` | 带 HTTP 状态码的业务错误类，继承 `Error`，实例上有 `name = 'HttpError'`、`status` 和面向玩家的中文 `message`。业务模块用它表达 400/401/404/409/412/429/500/501 等可预期错误，`server.js` 的 `setErrorHandler` 靠 `instanceof HttpError` 识别并回 `{ error: message }`；`limits.js` 还会在实例上额外挂一个 `retryAfter` 属性。 | ← [`checkPlayerHeader`](#u-16cbbbcbb3) [`requireSession`](#u-c8483a0a2f) [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`deleteGuestAccount`](#u-e75bc83637) …+67 |
| <a id="u-0e18a6425c"></a>L2–6 | 方法 | ↳ `HttpError.constructor(status, message)` | 构造函数：`message` 交给 `Error`，把 `name` 设为 `'HttpError'`，把 `status` 存到 `this.status`。不校验 `status` 的取值范围，传什么就作为响应状态码使用。 |  |

### `app/expedition/codex.js` <a id="f-752f4ee66a"></a>

> 图录：记下一局里见过的牌、收藏品和敌人，拼出整本图录，没见过的不给内容。

- 类型 js · 49 行 · 2,366 字节 · blob `15733b462f` · 解析：acorn (module) · 索引单元 27
- 被引用：[`app/expedition/store.js`](#f-c3196939e1)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/enemies.js`](#f-ed556a16a5)、[`app/expedition/content/relics.js`](#f-6473fb1d19)、[`app/expedition/content/squads.js`](#f-3777fedaa6)、[`app/expedition/engine/view.js`](#f-f7631add98)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-6bb3378740"></a>L2 | `../catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-0656d694a3"></a>L3 | `./content/cards.js` | `CARD_IDS, CARDS` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-064e568ca8"></a>L4 | `./content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](#f-ed556a16a5) |
| <a id="u-858773726e"></a>L5 | `./content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](#f-6473fb1d19) |
| <a id="u-f5528b7dc7"></a>L6 | `./content/squads.js` | `BORROWED` | [`app/expedition/content/squads.js`](#f-3777fedaa6) |
| <a id="u-37e94aadb8"></a>L7 | `./engine/view.js` | `cardView, relicView` | [`app/expedition/engine/view.js`](#f-f7631add98) |

**导出**：[`mergeSeen`](#u-a39a07c274)、[`noteSeen`](#u-053100942a)、[`codexView`](#u-e206befa44)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8742e674ff"></a>L9 | const | `KINDS` | 图录的三类：牌、收藏品、敌人。 |  |
| <a id="u-a39a07c274"></a>L12–14 | 函数 | `mergeSeen(...books)` | 把几份“见过的”合成一份，按类去重；缺的类补成空数组。 | ← [`noteSeen`](#u-053100942a) [`codexView`](#u-e206befa44) [`settleRun`](#u-c34af1ade6) [`getCodex`](#u-2d5675276b) |
| <a id="u-f13e9fcac7"></a>L13 | 回调 | ↳ `KINDS.map(fn) callback(kind)` | （内联小回调） |  |
| <a id="u-e5b68b9dd3"></a>L13 | 回调 | 　↳ `books.flatMap(fn) callback(book)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-053100942a"></a>L17–25 | 函数 | `noteSeen(run)` | 把这一局眼前露过面的牌、收藏品和敌人记到 `run.codex`：牌组、三选一、货架和场上的敌人都算，杂音牌不算。 | → [`mergeSeen`](#u-a39a07c274)<br>← [`startRun`](#u-6c4c3dde81) [`act`](#u-a156ac379c) |
| <a id="u-9736441a05"></a>L19 | 回调 | ↳ `[deck, reward?.cards, shop?.cards].flatMap(fn) callback(list)` | （内联小回调） |  |
| <a id="u-ba5e0d15ff"></a>L19 | 回调 | ↳ `[deck, reward?.cards, shop?.cards].flatMap((list) => list \|…(card)` | （内联小回调） |  |
| <a id="u-9a2d4bf09e"></a>L21 | 回调 | ↳ `cards.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-c6873238e2"></a>L22 | 回调 | ↳ `[...relics, ...(shop?.relics \|\| [])].map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-bcb0fccfc4"></a>L23 | 回调 | ↳ `(battle?.enemies \|\| []).map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-678fe48e44"></a>L28–31 | 函数 | `faceOf(def)` | 图录牌面上印哪位干员：专属牌印本人（有精二用精二），其余印借用名单里同职业的那位。 | → [`getCard`](#u-f490bffee4)<br>← [`codexView`](#u-e206befa44) |
| <a id="u-382e63e354"></a>L30 | 回调 | ↳ `BORROWED.find(fn) callback(key)` | （内联小回调） |  |
| <a id="u-423dd6bd69"></a>L33–36 | 函数 | `enemyBrief(id)` | 一名见过的敌人在图录里的内容：立绘 key、名字、种类和招式名。 | → [`getCard`](#u-f490bffee4) |
| <a id="u-a600a4f62f"></a>L35 | 回调 | ↳ `Object.values(moves).map(fn) callback(move)` | （内联小回调） |  |
| <a id="u-e206befa44"></a>L39–49 | 函数 | `codexView(book)` | 拼出整本图录：见过的带内容和 `seen: true`，没见过的只有代号、种类或是不是首领收藏品。 | → [`mergeSeen`](#u-a39a07c274) [`fill`](#u-c5381919e5) [`cardView`](#u-932762c90a) [`faceOf`](#u-678fe48e44)<br>← [`getCodex`](#u-2d5675276b) |
| <a id="u-c5381919e5"></a>L41–43 | 函数 | ↳ `fill(kind, ids, view, hint)` | 按编号顺序填一类图录，见过的用 `view` 展开，没见过的只给 `hint` 里的线索。 | ← [`codexView`](#u-e206befa44) |
| <a id="u-ebe9b4c12f"></a>L41–43 | 回调 | 　↳ `ids.map(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cde23a3bef"></a>L45 | 回调 | ↳ `fill('cards') callback #2(id)` | （内联小回调） |  |
| <a id="u-85c3377a5e"></a>L45 | 回调 | ↳ `fill('cards') callback #3(id)` | （内联小回调） |  |
| <a id="u-817bd5f39a"></a>L46 | 回调 | ↳ `fill('relics') callback(id)` | （内联小回调） |  |
| <a id="u-e4816c8493"></a>L47 | 回调 | ↳ `fill('enemies') callback(id)` | （内联小回调） |  |

### `app/expedition/content/balance.js` <a id="f-d1490a89ef"></a>

> 远征的数值表：手牌和费用、每回合抽牌保底、干员强度倍率与生命、三层敌人倍率、束缚上限、休整回复、补给与价格、拿牌概率、计分和缘元。调平衡主要改这里。

- 类型 js · 45 行 · 2,006 字节 · blob `81d276c14c` · 解析：acorn (module) · 索引单元 19
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/effects.js`](#f-91219afc6f)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/score.js`](#f-d5bbcdb302)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`app/expedition/store.js`](#f-c3196939e1)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)

**导出**：[`HAND_SIZE`](#u-b0b898745d)、[`HAND_MAX`](#u-5d96d9e333)、[`ENERGY`](#u-7fbbba0b63)、[`PLAY_CAP`](#u-f92d5b4aac)、[`powerOf`](#u-d62e98c822)、[`hpOf`](#u-68c3f760e7)、[`ACT_HP`](#u-80b80436f2)、[`ACT_ATTACK`](#u-7a52a59cf8)、[`RAGE`](#u-bf9d2e0bc7)、[`BIND_CAP`](#u-d1e1ae2102)、[`REST_HEAL`](#u-52c1b2c718)、[`ACT_HEAL`](#u-d5c56ae993)、[`SUPPLY`](#u-2c5694e829)、[`PRICES`](#u-891d4ee053)、[`LOOT`](#u-92444631fd)、[`SCORE`](#u-952fde9f8a)、[`REWARD`](#u-b50246ad16)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-92125cf041"></a>L1 | 注释 | `* 远征的数值集中在这里：队伍强度、敌人倍率、补给、计分和缘元。` |  |  |
| <a id="u-b0b898745d"></a>L3 | const | `HAND_SIZE` | 每回合抽几张牌（5）。 |  |
| <a id="u-5d96d9e333"></a>L4 | const | `HAND_MAX` | 手牌上限（10），满了不再抽。 |  |
| <a id="u-7fbbba0b63"></a>L5 | const | `ENERGY` | 每回合基础费用（3）。 |  |
| <a id="u-f92d5b4aac"></a>L8 | const | `PLAY_CAP` | 一回合打出多少张后不再抽牌（60），防没料到的循环，正常打不到。 |  |
| <a id="u-f571791c2c"></a>L11 | const | `STAR_POWER` 键：`1` `2` `3` `4` `5` `6` | 各星级的牌面数值倍率，3 星是 1，6 星是 1.17。 |  |
| <a id="u-d62e98c822"></a>L12 | 函数 | `powerOf({ stars, stage })` | 干员强度倍率：星级倍率，精二以上再加 0.08。 | ← [`memberOf`](#u-74bc9572d4) |
| <a id="u-68c3f760e7"></a>L15 | 函数 | `hpOf({ stars, stage, profession })` | 一位干员给队伍加的生命：14 加星级，精二加 2，重装加 3。 | ← [`memberOf`](#u-74bc9572d4) |
| <a id="u-80b80436f2"></a>L18 | const | `ACT_HP` | 三层敌人的生命倍率。 |  |
| <a id="u-7a52a59cf8"></a>L19 | const | `ACT_ATTACK` | 三层敌人的攻击倍率。 |  |
| <a id="u-bf9d2e0bc7"></a>L22 | const | `RAGE` 键：`from` `strength` | 从第 13 回合起敌人每回合加 2 层攻势，防止无限拖延。 |  |
| <a id="u-d1e1ae2102"></a>L25 | const | `BIND_CAP` 键：`me` `normal` `elite` `boss` | 束缚叠几层生效：玩家和一般敌人 3，强敌 4，首领 6。 |  |
| <a id="u-52c1b2c718"></a>L27 | const | `REST_HEAL` | 休整回复生命上限的比例（30%）。 |  |
| <a id="u-d5c56ae993"></a>L29 | const | `ACT_HEAL` | 打完首领进下一层时回复的比例（40%）。 |  |
| <a id="u-2c5694e829"></a>L31 | const | `SUPPLY` 键：`start` `battle` `elite` `boss` | 开局补给，以及作战、强敌、首领给补给的范围。 |  |
| <a id="u-891d4ee053"></a>L32 | const | `PRICES` 键：`card` `rareCard` `relic` `remove` `removeStep` | 行商基础价：普通牌、难得的牌、收藏品、删牌和每删一次的加价。 |  |
| <a id="u-92444631fd"></a>L35–39 | const | `LOOT` 键：`rare` `refined` `guest` | 拿牌时出稀有牌、已精修的牌、队外干员的牌的概率。 |  |
| <a id="u-952fde9f8a"></a>L42 | const | `SCORE` 键：`node` `battle` `elite` `boss` `clear` `hp` `depth` | 计分权重：节点、作战、强敌、首领、通关、剩余生命，以及每级深度的加成。 |  |
| <a id="u-b50246ad16"></a>L45 | const | `REWARD` 键：`rate` `max` `daily` `minWins` `weeklyClear` | 分数换缘元的比例、单局上限 120、每天 2 次、至少 3 场胜利，以及每周首通的 150。 |  |

### `app/expedition/content/cards-back.js` <a id="f-5c6e712602"></a>

> 术师、医疗、辅助、特种的牌，外加敌人和际遇塞进来的杂音。

- 类型 js · 70 行 · 6,079 字节 · blob `539392d3d6` · 解析：acorn (module) · 索引单元 1
- 被引用：[`app/expedition/content/cards.js`](#f-605a9c88bc)
- 引用：[`app/expedition/content/cards-front.js`](#f-2c584a0b7d)

**导出**：[`BACK_CARDS`](#u-b55857746c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b55857746c"></a>L2–70 | const | `BACK_CARDS` | 四个职业各 8 张牌（攻击、防守、特长各 2，稀有 2）的效果数据，末尾是打不出去的 `noise`。 |  |

### `app/expedition/content/cards-front.js` <a id="f-2c584a0b7d"></a>

> 先锋、近卫、重装、狙击的牌，并在开头说明牌数据的写法。

- 类型 js · 68 行 · 5,660 字节 · blob `1eaf8b93b6` · 解析：acorn (module) · 索引单元 1
- 被引用：[`app/expedition/content/cards-back.js`](#f-5c6e712602)、[`app/expedition/content/cards-signature.js`](#f-23b525b6d7)、[`app/expedition/content/cards.js`](#f-605a9c88bc)

**导出**：[`FRONT_CARDS`](#u-b90f773c1d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b90f773c1d"></a>L5–68 | const | `FRONT_CARDS` | 四个职业各 8 张牌的效果数据；数值写成 `[原版, 精修后]`，`slot` 区分攻击、防守、特长和稀有。 |  |

### `app/expedition/content/cards-signature.js` <a id="f-23b525b6d7"></a>

> 24 位 6 星干员的专属牌。

- 类型 js · 48 行 · 4,653 字节 · blob `901526b01c` · 解析：acorn (module) · 索引单元 1
- 被引用：[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9)
- 引用：[`app/expedition/content/cards-front.js`](#f-2c584a0b7d)

**导出**：[`SIGNATURE_CARDS`](#u-3f6492cb46)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3f6492cb46"></a>L2–48 | const | `SIGNATURE_CARDS` | 专属牌数据，`op` 是干员 id；开局代替该干员的特长牌，途中算作稀有牌。 |  |

### `app/expedition/content/cards.js` <a id="f-605a9c88bc"></a>

> 汇总全部牌，决定每位干员固定带哪三张、途中能掉哪些牌。

- 类型 js · 36 行 · 1,700 字节 · blob `2d599cc9af` · 解析：acorn (module) · 索引单元 20
- 被引用：[`app/expedition/codex.js`](#f-752f4ee66a)、[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/preview.js`](#f-bfe9a9e0b0)、[`app/expedition/engine/run-effects.js`](#f-71544aec75)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/text.js`](#f-278ebd6f9b)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698)、[`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)、[`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9)
- 引用：[`app/expedition/content/cards-back.js`](#f-5c6e712602)、[`app/expedition/content/cards-front.js`](#f-2c584a0b7d)、[`app/expedition/content/cards-signature.js`](#f-23b525b6d7)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f30d29f0ea"></a>L2 | `./cards-back.js` | `BACK_CARDS` | [`app/expedition/content/cards-back.js`](#f-5c6e712602) |
| <a id="u-8fe2bcb89e"></a>L3 | `./cards-front.js` | `FRONT_CARDS` | [`app/expedition/content/cards-front.js`](#f-2c584a0b7d) |
| <a id="u-11e6de74fa"></a>L4 | `./cards-signature.js` | `SIGNATURE_CARDS` | [`app/expedition/content/cards-signature.js`](#f-23b525b6d7) |

**导出**：[`CARDS`](#u-c34e28d329)、[`CARD_IDS`](#u-dfaab48ca2)、[`signatureOf`](#u-7c2e83842c)、[`startingCards`](#u-3b3afc1ec4)、[`lootCards`](#u-c1261892c3)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ae77b5bca2"></a>L6 | const | `all` | 三个文件的牌合在一起。 |  |
| <a id="u-c34e28d329"></a>L7 | const | `CARDS` | 牌代号到牌数据的表。 |  |
| <a id="u-f2f143cd06"></a>L7 | 回调 | ↳ `all.map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dfaab48ca2"></a>L8 | const | `CARD_IDS` | 全部可用的牌代号，不含杂音。 |  |
| <a id="u-0c5a832539"></a>L8 | 回调 | ↳ `all.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a9673ef892"></a>L8 | 回调 | ↳ `all.filter((card) => card.kind !== 'junk').map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dab1a630bc"></a>L10 | const | `signatures` | 干员 id 到专属牌代号的表。 |  |
| <a id="u-0b8e3eb852"></a>L10 | 回调 | ↳ `SIGNATURE_CARDS.map(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7c2e83842c"></a>L11 | 函数 | `signatureOf(operatorId)` | 取某位干员的专属牌代号，没有返回 null。 |  |
| <a id="u-618c04ecdc"></a>L13 | 函数 | `slots(profession, slot)` | 某职业某一类（攻击、防守等）的全部牌代号。 | ← [`startingCards`](#u-3b3afc1ec4) [`lootCards`](#u-c1261892c3) |
| <a id="u-200be185ff"></a>L13 | 回调 | ↳ `all.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c0bbfaabc0"></a>L13 | 回调 | ↳ `all.filter((card) => card.prof === profession && card.slot …(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-41b4c4d8e9"></a>L16–20 | 函数 | `hash(text)` | 把干员 id 换成固定的整数，用来稳定分配牌。 | ← [`startingCards`](#u-3b3afc1ec4) |
| <a id="u-3b3afc1ec4"></a>L23–30 | 函数 | `startingCards({ id, profession })` | 干员开局带的三张：攻击、防守、特长各一，有专属牌的用它代替特长。 | → [`hash`](#u-41b4c4d8e9) [`slots`](#u-618c04ecdc)<br>← [`squadCards`](#u-4d0df47137) [`brief`](#u-e79cde94c7) [`test('每位干员固定带三张牌，有攻有防；同职业的带法不止一种')`](10-deploy-meta.md#u-accb471273) |
| <a id="u-832be073f7"></a>L25–29 | 回调 | ↳ `['a', 'd', 't'].map(fn) callback(slot, index)` | 按干员 id 的哈希从该职业这一类牌里固定取一张，特长位优先给专属牌。 |  |
| <a id="u-c1261892c3"></a>L33–36 | 函数 | `lootCards({ id, profession }, rare)` | 途中能拿到的这位干员的牌：普通三类，或稀有牌加专属牌。 | → [`slots`](#u-618c04ecdc)<br>← [`rollCard`](#u-8cff7928bc) [`openShop`](#u-e74572ec28) |
| <a id="u-da98dc23c6"></a>L34 | 回调 | ↳ `['a', 'd', 't'].flatMap(fn) callback(slot)` | （内联小回调） |  |

### `app/expedition/content/depths.js` <a id="f-1b49fec616"></a>

> 深度 1–8 的限制，逐级叠加。

- 类型 js · 22 行 · 1,122 字节 · blob `6154bb11ec` · 解析：acorn (module) · 索引单元 3
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`app/expedition/store.js`](#f-c3196939e1)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)

**导出**：[`DEPTHS`](#u-8f537e010a)、[`MAX_DEPTH`](#u-a12effd3c3)、[`depthMods`](#u-04aaf0f463)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8f537e010a"></a>L2–11 | const | `DEPTHS` | 每级深度的一句说明和数值修正。 |  |
| <a id="u-a12effd3c3"></a>L13 | const | `MAX_DEPTH` | 最高深度（8）。 |  |
| <a id="u-04aaf0f463"></a>L16–22 | 函数 | `depthMods(depth)` | 把 1 到该级的所有修正加总成一份。 | ← [`spawn`](#u-516b02af81) [`createRun`](#u-f4a8ecb483) [`closeReward`](#u-a77bf83ae1) [`restAmount`](#u-dc90518d6a) [`test('深度：限制逐级叠加，起始生命和敌人数值跟着变')`](10-deploy-meta.md#u-be1fb256fe) |

### `app/expedition/content/enemies-normal.js` <a id="f-28cb458892"></a>

> 三层共 16 种一般残响的动作与行动顺序，以及每层的遭遇组合。

- 类型 js · 65 行 · 4,809 字节 · blob `a86ee8c572` · 解析：acorn (module) · 索引单元 7
- 被引用：[`app/expedition/content/enemies-strong.js`](#f-299e3d7e64)、[`app/expedition/content/enemies.js`](#f-ed556a16a5)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698)

**导出**：[`NORMAL_ENEMIES`](#u-2be34108b9)、[`ENCOUNTERS`](#u-16ef63685d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1145cfedf7"></a>L5 | 函数 | `hit(n, times = 1)` | 简写：一条攻击效果，数值和段数。 | ← [`NORMAL_ENEMIES`](#u-2be34108b9) |
| <a id="u-6f1fbd91f9"></a>L6 | 函数 | `block(n, to = 'self')` | 简写：一条护盾效果，默认给自己。 | ← [`NORMAL_ENEMIES`](#u-2be34108b9) |
| <a id="u-fb85f9b855"></a>L7 | 函数 | `gain(id, n, to = 'self')` | 简写：给自己或全体敌人加状态。 | ← [`NORMAL_ENEMIES`](#u-2be34108b9) |
| <a id="u-f7391914d5"></a>L8 | 函数 | `inflict(id, n)` | 简写：给玩家挂减益。 | ← [`NORMAL_ENEMIES`](#u-2be34108b9) |
| <a id="u-b5257e7b96"></a>L9 | 函数 | `noise(n)` | 简写：往玩家弃牌堆塞杂音。 | ← [`NORMAL_ENEMIES`](#u-2be34108b9) |
| <a id="u-2be34108b9"></a>L11–49 | const | `NORMAL_ENEMIES` | 一般残响：立绘取自哪位干员、生命范围、动作、固定循环和可能的起手位置。 | → [`hit`](#u-1145cfedf7) [`block`](#u-6f1fbd91f9) [`inflict`](#u-f7391914d5) [`gain`](#u-fb85f9b855) [`noise`](#u-b5257e7b96) |
| <a id="u-16ef63685d"></a>L52–65 | const | `ENCOUNTERS` | 每层会遇到的组合，`easy` 用在该层第一场作战，`hard` 用在之后。 |  |

### `app/expedition/content/enemies-strong.js` <a id="f-299e3d7e64"></a>

> 6 种强敌和 3 位首领，带阶段变化和独特机制。

- 类型 js · 121 行 · 5,728 字节 · blob `fc3004c2ac` · 解析：acorn (module) · 索引单元 9
- 被引用：[`app/expedition/content/enemies.js`](#f-ed556a16a5)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698)
- 引用：[`app/expedition/content/enemies-normal.js`](#f-28cb458892)

**导出**：[`STRONG_ENEMIES`](#u-b337f1ecbe)、[`BOSSES`](#u-44f006d40a)、[`ELITES_BY_ACT`](#u-413694d374)、[`BOSS_BY_ACT`](#u-6ff2e96351)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5e46215166"></a>L5 | 函数 | `hit(n, times = 1)` | 简写：一条攻击效果，数值和段数。 | ← [`STRONG_ENEMIES`](#u-b337f1ecbe) [`BOSSES`](#u-44f006d40a) |
| <a id="u-1c2fb2d7a3"></a>L6 | 函数 | `block(n, to = 'self')` | 简写：一条护盾效果，默认给自己。 | ← [`STRONG_ENEMIES`](#u-b337f1ecbe) [`BOSSES`](#u-44f006d40a) |
| <a id="u-980d14286d"></a>L7 | 函数 | `gain(id, n, to = 'self')` | 简写：给自己或全体敌人加状态。 | ← [`STRONG_ENEMIES`](#u-b337f1ecbe) [`BOSSES`](#u-44f006d40a) |
| <a id="u-0c0704a99b"></a>L8 | 函数 | `inflict(id, n)` | 简写：给玩家挂减益。 | ← [`STRONG_ENEMIES`](#u-b337f1ecbe) [`BOSSES`](#u-44f006d40a) |
| <a id="u-1f1eef43b4"></a>L9 | 函数 | `noise(n)` | 简写：往玩家弃牌堆塞杂音。 | ← [`STRONG_ENEMIES`](#u-b337f1ecbe) [`BOSSES`](#u-44f006d40a) |
| <a id="u-b337f1ecbe"></a>L11–72 | const | `STRONG_ENEMIES` | 6 种强敌的动作和阶段，每层两种。 | → [`hit`](#u-5e46215166) [`block`](#u-1c2fb2d7a3) [`gain`](#u-980d14286d) [`inflict`](#u-0c0704a99b) [`noise`](#u-1f1eef43b4) |
| <a id="u-44f006d40a"></a>L74–117 | const | `BOSSES` | 3 位首领：史尔特尔（换阶段后越打越强也自损）、浊心斯卡蒂（留着护盾就回血、加重攻击）、魔王（玩家每打几张牌就变强，三个阶段）。 | → [`hit`](#u-5e46215166) [`inflict`](#u-0c0704a99b) [`block`](#u-1c2fb2d7a3) [`gain`](#u-980d14286d) [`noise`](#u-1f1eef43b4) |
| <a id="u-413694d374"></a>L120 | const | `ELITES_BY_ACT` | 每层会出现的强敌代号。 |  |
| <a id="u-6ff2e96351"></a>L121 | const | `BOSS_BY_ACT` | 每层的首领代号。 |  |

### `app/expedition/content/enemies.js` <a id="f-ed556a16a5"></a>

> 把一般残响、强敌和首领整理成同一种结构并按代号索引。

- 类型 js · 12 行 · 651 字节 · blob `69563a3780` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/expedition/codex.js`](#f-752f4ee66a)、[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/intent.js`](#f-27a8e20323)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)
- 引用：[`app/expedition/content/enemies-normal.js`](#f-28cb458892)、[`app/expedition/content/enemies-strong.js`](#f-299e3d7e64)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-72d61f2277"></a>L2 | `./enemies-normal.js` | `NORMAL_ENEMIES` | [`app/expedition/content/enemies-normal.js`](#f-28cb458892) |
| <a id="u-bba288151f"></a>L3 | `./enemies-strong.js` | `BOSSES, STRONG_ENEMIES` | [`app/expedition/content/enemies-strong.js`](#f-299e3d7e64) |

**导出**：[`ENEMIES`](#u-e8a48d4183)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-353a370388"></a>L6–10 | 函数 | `tidy(def)` | 拆开 `[名字, ...效果]` 的动作写法，没写阶段的补成单阶段。 | ← [`ENEMIES`](#u-e8a48d4183) |
| <a id="u-a29146050c"></a>L7 | 回调 | ↳ `Object.entries(def.moves).map(fn) callback([key, [name, ...fx]])` | （内联小回调） |  |
| <a id="u-e8a48d4183"></a>L12 | const | `ENEMIES` | 敌人代号到完整定义的表。 | → [`tidy`](#u-353a370388) |
| <a id="u-ce205f451a"></a>L12 | 回调 | ↳ `[...NORMAL_ENEMIES, ...STRONG_ENEMIES, ...BOSSES].map(fn) c…(def)` | （与所在语句同范围，说明见其上级） |  |

### `app/expedition/content/events.js` <a id="f-8a80339ccd"></a>

> 14 个际遇的情境、选项、得失和选后的一句话。

- 类型 js · 73 行 · 6,666 字节 · blob `4a30329fda` · 解析：acorn (module) · 索引单元 3
- 被引用：[`app/expedition/engine/event.js`](#f-8f74f87df4)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)

**导出**：[`EVENTS`](#u-339cfb940a)、[`EVENT_BY_ID`](#u-46572079ce)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-339cfb940a"></a>L6–71 | const | `EVENTS` | 际遇列表；选项可带 `need` 条件、`pick` 选牌、`odds` 赌一把。 |  |
| <a id="u-46572079ce"></a>L73 | const | `EVENT_BY_ID` | 际遇代号到内容的表。 |  |
| <a id="u-5b1d297c16"></a>L73 | 回调 | ↳ `EVENTS.map(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |

### `app/expedition/content/keywords.js` <a id="f-f02e1cb421"></a>

> 状态、职业、阵营、节点和牌种类的代号与中文名。

- 类型 js · 72 行 · 2,596 字节 · blob `be6b0a7b76` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/expedition/engine/effects.js`](#f-91219afc6f)、[`app/expedition/engine/intent.js`](#f-27a8e20323)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/text.js`](#f-278ebd6f9b)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0)

**导出**：[`STATUSES`](#u-05a0988a6b)、[`PROFESSIONS`](#u-0177eae541)、[`TEAMS`](#u-acc5f25da5)、[`NODES`](#u-1a63133065)、[`CARD_KINDS`](#u-2eb5775e88)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-27324e9571"></a>L1 | 注释 | `* 状态、职业、阵营、节点的代号和中文名，引擎、说明文字和接口都从这里取。` |  |  |
| <a id="u-05a0988a6b"></a>L4–13 | const | `STATUSES` 键：`block` `vulnerable` `weak` `burn` `bind` `strength` `regen` `thorns` | 8 种状态的名字和一句说明，`debuff` 标出减益。 |  |
| <a id="u-0177eae541"></a>L15–24 | const | `PROFESSIONS` 键：`pioneer` `warrior` `tank` `sniper` `caster` `medic` `support` `special` | 8 个职业的名字和牌的特点。 |  |
| <a id="u-acc5f25da5"></a>L26–61 | const | `TEAMS` 键：`rhodes` `babel` `siracusa` `minos` `blacksteel` `laterano` `victoria` `ursus` `kazimierz` `leithanien` `sargon` `siesta` … | 阵营代号到中文名。 |  |
| <a id="u-1a63133065"></a>L63–70 | const | `NODES` 键：`battle` `elite` `event` `shop` `rest` `boss` | 路线节点代号到中文名。 |  |
| <a id="u-2eb5775e88"></a>L72 | const | `CARD_KINDS` 键：`attack` `skill` `power` `junk` | 牌的种类：攻击、技巧、持续、杂音。 |  |

### `app/expedition/content/relics.js` <a id="f-6473fb1d19"></a>

> 收藏品数据：普通 32 件，首领三选一的 7 件。

- 类型 js · 55 行 · 4,404 字节 · blob `68bf723c4a` · 解析：acorn (module) · 索引单元 11
- 被引用：[`app/expedition/codex.js`](#f-752f4ee66a)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/values.js`](#f-962c38c450)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)、[`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9)

**导出**：[`RELICS`](#u-d35f7f1233)、[`NORMAL_RELICS`](#u-f8b4558671)、[`BOSS_RELICS`](#u-ab092e6103)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2d73ff34fc"></a>L5 | 函数 | `status(id, n, to = 'self')` | 简写：一条加状态的效果，默认给自己。 | ← [`NORMAL`](#u-387bc4ed15) [`BOSS`](#u-8843bda433) |
| <a id="u-01159dffc0"></a>L6 | 函数 | `atStart(...fx)` | 简写：开战时触发一次的效果。 | ← [`NORMAL`](#u-387bc4ed15) [`BOSS`](#u-8843bda433) |
| <a id="u-387bc4ed15"></a>L8–41 | const | `NORMAL` | 强敌、行商和际遇给的收藏品。 | → [`atStart`](#u-01159dffc0) [`status`](#u-2d73ff34fc) |
| <a id="u-8843bda433"></a>L43–51 | const | `BOSS` | 只在击败首领后三选一出现的收藏品。 | → [`atStart`](#u-01159dffc0) [`status`](#u-2d73ff34fc) |
| <a id="u-d35f7f1233"></a>L53 | const | `RELICS` | 收藏品代号到数据的表，首领的带 `boss` 标记。 |  |
| <a id="u-36ee92ead7"></a>L53 | 回调 | ↳ `BOSS.map(fn) callback(relic)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d8258b4c71"></a>L53 | 回调 | ↳ `[...NORMAL, ...BOSS.map((relic) => ({ ...relic, boss: true …(relic)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f8b4558671"></a>L54 | const | `NORMAL_RELICS` | 普通收藏品的代号列表。 |  |
| <a id="u-ffef918d3e"></a>L54 | 回调 | ↳ `NORMAL.map(fn) callback(relic)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ab092e6103"></a>L55 | const | `BOSS_RELICS` | 首领收藏品的代号列表。 |  |
| <a id="u-89260f5296"></a>L55 | 回调 | ↳ `BOSS.map(fn) callback(relic)` | （与所在语句同范围，说明见其上级） |  |

### `app/expedition/content/squads.js` <a id="f-3777fedaa6"></a>

> 同职业、同阵营的队伍加成表，以及补位用的借用干员名单。

- 类型 js · 33 行 · 1,481 字节 · blob `03d8fd8905` · 解析：acorn (module) · 索引单元 5
- 被引用：[`app/expedition/codex.js`](#f-752f4ee66a)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)

**导出**：[`PROFESSION_BONUS`](#u-5335b0f060)、[`TEAM_BONUS`](#u-1ebc4b7fa2)、[`BORROWED`](#u-46caddbde2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6936c7de25"></a>L2 | 函数 | `start(...fx)` | 简写：开战时触发的一组效果。 | ← [`PROFESSION_BONUS`](#u-5335b0f060) |
| <a id="u-cdb6e5dd00"></a>L3 | 函数 | `status(id, n, to = 'self')` | 简写：一条加状态的效果，默认给自己。 | ← [`PROFESSION_BONUS`](#u-5335b0f060) |
| <a id="u-5335b0f060"></a>L6–18 | const | `PROFESSION_BONUS` 键：`pioneer` `warrior` `tank` `sniper` `caster` `medic` `support` `special` | 同职业 2 位和 3 位以上的加成，第二档代替第一档。 | → [`start`](#u-6936c7de25) [`status`](#u-cdb6e5dd00) |
| <a id="u-1ebc4b7fa2"></a>L21 | const | `TEAM_BONUS` | 同阵营两档加成：生命上限和开局补给。 |  |
| <a id="u-46caddbde2"></a>L24–33 | const | `BORROWED` | 不够 4 位时可借用的干员卡，每个职业一位。 |  |

### `app/expedition/engine/battle.js` <a id="f-5e647e68cc"></a>

> 一场战斗的流程：开战、玩家回合、出牌、敌人行动、换阶段和胜负判定。

- 类型 js · 295 行 · 11,512 字节 · blob `9d8356ce65` · 解析：acorn (module) · 索引单元 42
- 被引用：[`app/expedition/engine/intent.js`](#f-27a8e20323)、[`app/expedition/engine/preview.js`](#f-bfe9a9e0b0)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698)、[`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)
- 引用：[`app/errors.js`](#f-e9332ddcda)、[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/depths.js`](#f-1b49fec616)、[`app/expedition/content/enemies.js`](#f-ed556a16a5)、[`app/expedition/engine/effects.js`](#f-91219afc6f)、[`app/expedition/engine/fork.js`](#f-b202a58866)、[`app/expedition/engine/intent.js`](#f-27a8e20323)、[`app/expedition/engine/rng.js`](#f-dc88c14d12)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bc671efba0"></a>L2 | `../content/balance.js` | `ACT_ATTACK, ACT_HP, BIND_CAP, ENERGY, HAND_SIZE, RAGE` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-f61c5e17f0"></a>L3 | `../content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-6bee6ade3e"></a>L4 | `../content/depths.js` | `depthMods` | [`app/expedition/content/depths.js`](#f-1b49fec616) |
| <a id="u-2ac108ee82"></a>L5 | `../content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](#f-ed556a16a5) |
| <a id="u-4b1d35b1da"></a>L6 | `../../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-d6f0ae683e"></a>L7 | `./effects.js` | `addStatus, drawCards, exhaustCard, healUnit, loseHp, runEffects` | [`app/expedition/engine/effects.js`](#f-91219afc6f) |
| <a id="u-77af8ff1ba"></a>L8 | `./fork.js` | `forkBattle` | [`app/expedition/engine/fork.js`](#f-b202a58866) |
| <a id="u-cb7526017b"></a>L9 | `./intent.js` | `intentOf` | [`app/expedition/engine/intent.js`](#f-27a8e20323) |
| <a id="u-f2c130c9d2"></a>L10 | `./rng.js` | `pickOne, randomInt, shuffle` | [`app/expedition/engine/rng.js`](#f-dc88c14d12) |
| <a id="u-67c0976473"></a>L11 | `./triggers.js` | `fire` | [`app/expedition/engine/triggers.js`](#f-e5794311ec) |
| <a id="u-796a86bf5f"></a>L12 | `./values.js` | `alive, modOf, stacks, val` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`startBattle`](#u-e75b1f989b)、[`forecast`](#u-81862a4bff)、[`blockedReason`](#u-40b054ca40)、[`needsTarget`](#u-5758ab7665)、[`pickCount`](#u-9187843b4f)、[`playCard`](#u-fa76fc1641)、[`endTurn`](#u-512bb486fe)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-992a3dfb1c"></a>L14 | 函数 | `unitOf(uid, hp, maxHp)` | 新建一个战斗单位（玩家或敌人）的公共字段。 | ← [`spawn`](#u-516b02af81) [`startBattle`](#u-e75b1f989b) |
| <a id="u-516b02af81"></a>L16–32 | 函数 | `spawn(run, id, index)` | 按敌人定义、层数和深度生成一名敌人，生命在范围内随机。 | → [`depthMods`](#u-04aaf0f463) [`randomInt`](#u-89bfce2431) [`unitOf`](#u-992a3dfb1c) [`pickOne`](#u-cb85258a6e)<br>← [`startBattle`](#u-e75b1f989b) |
| <a id="u-7348dd1685"></a>L34–36 | 函数 | `contextOf(run, events, more = {})` | 组出效果结算用的上下文，默认由玩家出手。 | ← [`startTurn`](#u-4ac701f1c1) [`settle`](#u-9e1a5dc7f1) [`playCard`](#u-fa76fc1641) [`enemyPhase`](#u-a048d52e94) [`endTurn`](#u-512bb486fe) |
| <a id="u-e75b1f989b"></a>L39–61 | 函数 | `startBattle(run, kind, ids, events)` | 开战：清掉收藏品记着的上次生效回合，洗好牌组、生成敌人，然后进入第一回合。 | → [`unitOf`](#u-992a3dfb1c) [`spawn`](#u-516b02af81) [`shuffle`](#u-bb66c87746) [`startTurn`](#u-4ac701f1c1)<br>← [`ENTER.battle`](#u-0b75e66588) [`ENTER.elite`](#u-d00d54b5f0) [`ENTER.boss`](#u-8e064eda0d) [`test('荆棘手套：每回合第一次受伤让全体敌人各失去 1 点生命，挡住的不算，换一场重新计')`](10-deploy-meta.md#u-7332cdbed2) [`fight`](10-deploy-meta.md#u-44c1cb3308) [`longestTurn`](10-deploy-meta.md#u-1ed74485ba) |
| <a id="u-fca5b49fb8"></a>L51 | 回调 | ↳ `ids.map(fn) callback(id, index)` | （内联小回调） |  |
| <a id="u-33f7f02f85"></a>L52 | 回调 | ↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-92ec568827"></a>L59 | 回调 | ↳ `run.battle.enemies.map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-81862a4bff"></a>L68–74 | 函数 | `forecast(run)` | 每名敌人的意图：在副本里把敌人回合真走一遍，轮到谁就记下谁的动作和数字，所以和直接结束回合的结果一致。副本里玩家倒不下；没轮到行动就倒下的敌人按现在的局面算。 | → [`forkBattle`](#u-d2a85db8a0) [`enemyPhase`](#u-a048d52e94) [`alive`](#u-b1fc58fd0c) [`intentOf`](#u-1018e40baa)<br>← [`refreshIntents`](#u-0de9706387) [`battleView`](#u-21d47808a9) [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](10-deploy-meta.md#u-56c49610c9) [`test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发')`](10-deploy-meta.md#u-6caf5b5e07) [`test('意图：预演不改动局面，也不受随机种子影响')`](10-deploy-meta.md#u-b170bf37bc) [`rate`](10-deploy-meta.md#u-6b5b0a3047) |
| <a id="u-a2cbbed1df"></a>L73 | 回调 | ↳ `alive(run.battle).map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-0de9706387"></a>L77–88 | 函数 | `refreshIntents(run, events)` | 用 `forecast` 算出意图，和上次不同的敌人补一条 `intent` 事件；副本里不做。 | → [`forecast`](#u-81862a4bff) [`alive`](#u-b1fc58fd0c)<br>← [`startTurn`](#u-4ac701f1c1) [`playCard`](#u-fa76fc1641) |
| <a id="u-929f72310d"></a>L91–97 | 函数 | `burnTick(ctx, unit)` | 行动前结算灼燃：失去等同层数的生命再减 1 层，返回还能否行动。 | → [`stacks`](#u-50384b402e) [`loseHp`](#u-082b8724f3) [`addStatus`](#u-73daeb0bb5)<br>← [`startTurn`](#u-4ac701f1c1) [`enemyAct`](#u-e38ed7eb8a) |
| <a id="u-e1b0e7c0b7"></a>L99–104 | 函数 | `regenTick(ctx, unit)` | 行动后结算再生：回复等同层数的生命再减 1 层。 | → [`stacks`](#u-50384b402e) [`healUnit`](#u-0f5fb0846d) [`addStatus`](#u-73daeb0bb5)<br>← [`enemyAct`](#u-e38ed7eb8a) [`enemyPhase`](#u-a048d52e94) |
| <a id="u-4ac701f1c1"></a>L106–138 | 函数 | `startTurn(run, events)` | 玩家回合开始：清护盾、灼燃、发费用、束缚扣费、抽牌，再触发开场和回合开始的效果；出牌计数和停止抽牌的标记一起归零。 | → [`contextOf`](#u-7348dd1685) [`modOf`](#u-f946ff237f) [`burnTick`](#u-929f72310d) [`changePhases`](#u-46b377651d) [`settle`](#u-9e1a5dc7f1) [`stacks`](#u-50384b402e) …+4<br>← [`startBattle`](#u-e75b1f989b) [`endTurn`](#u-512bb486fe) |
| <a id="u-46b377651d"></a>L141–154 | 函数 | `changePhases(ctx)` | 敌人生命低于血线时换阶段，重置行动顺序并立刻执行进场效果，可连换。 | → [`runEffects`](#u-f76544d6d5)<br>← [`startTurn`](#u-4ac701f1c1) [`playCard`](#u-fa76fc1641) [`enemyAct`](#u-e38ed7eb8a) [`enemyPhase`](#u-a048d52e94) [`endTurn`](#u-512bb486fe) |
| <a id="u-9e1a5dc7f1"></a>L157–167 | 函数 | `settle(run, events)` | 判断胜负并同步生命；获胜时触发战斗结束的效果。 | → [`alive`](#u-b1fc58fd0c) [`fire`](#u-f9e4ca518e) [`contextOf`](#u-7348dd1685)<br>← [`startTurn`](#u-4ac701f1c1) [`playCard`](#u-fa76fc1641) [`enemyPhase`](#u-a048d52e94) [`endTurn`](#u-512bb486fe) |
| <a id="u-40b054ca40"></a>L170–174 | 函数 | `blockedReason(run, card)` | 这张牌打不出去的原因（杂音或费用不够），能打返回空串。 | → [`val`](#u-0ab373c010)<br>← [`playCard`](#u-fa76fc1641) [`previewCard`](#u-b58dcbefc7) [`handView`](#u-85943045ab) [`rate`](10-deploy-meta.md#u-6b5b0a3047) [`fightAction`](10-deploy-meta.md#u-3bb3961795) [`longestTurn`](10-deploy-meta.md#u-1ed74485ba) |
| <a id="u-5758ab7665"></a>L177 | 函数 | `needsTarget(def)` | 牌里是否有打向单个目标的效果。 | ← [`playCard`](#u-fa76fc1641) [`previewCard`](#u-b58dcbefc7) [`cardView`](#u-932762c90a) [`fightAction`](10-deploy-meta.md#u-3bb3961795) [`longestTurn`](10-deploy-meta.md#u-1ed74485ba) |
| <a id="u-1601549fc9"></a>L177 | 回调 | ↳ `def.fx.some(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9187843b4f"></a>L180 | 函数 | `pickCount(battle, def)` | 出牌时要选几张手牌，手里不够就少选。 | ← [`pickedCards`](#u-5ab3da1d74) [`hitsOf`](#u-00030a70a7) [`handView`](#u-85943045ab) [`fightAction`](10-deploy-meta.md#u-3bb3961795) [`longestTurn`](10-deploy-meta.md#u-1ed74485ba) |
| <a id="u-5ab3da1d74"></a>L182–187 | 函数 | `pickedCards(battle, card, def, picks)` | 核对玩家选的手牌：张数对、都在手里、不含正在打的这张。 | → [`pickCount`](#u-9187843b4f) [`HttpError`](#u-3d8d4af116)<br>← [`playCard`](#u-fa76fc1641) |
| <a id="u-7a0c641344"></a>L184 | 回调 | ↳ `uids.map(fn) callback(uid)` | （内联小回调） |  |
| <a id="u-75484d4e19"></a>L184 | 回调 | 　↳ `battle.hand.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a8ddce8be3"></a>L185 | 回调 | ↳ `chosen.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-fa76fc1641"></a>L189–220 | 函数 | `playCard(run, { uid, target, picks }, events)` | 出一张牌：核对、扣费、结算效果、决定牌的去向，再触发出牌类效果和换阶段。 | → [`HttpError`](#u-3d8d4af116) [`blockedReason`](#u-40b054ca40) [`alive`](#u-b1fc58fd0c) [`needsTarget`](#u-5758ab7665) [`pickedCards`](#u-5ab3da1d74) [`val`](#u-0ab373c010) …+7<br>← [`hitsOf`](#u-00030a70a7) [`ACTIONS.battle.play`](#u-fab6256744) [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](10-deploy-meta.md#u-ddd1f8a026) [`total`](10-deploy-meta.md#u-4a9fa102fd) [`run`](10-deploy-meta.md#u-e658be404e) [`play`](10-deploy-meta.md#u-2baf0c9333) …+8 |
| <a id="u-8ad0d26eb5"></a>L191 | 回调 | ↳ `battle.hand.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-90a50503ea"></a>L198 | 回调 | ↳ `foes.find(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-943a462956"></a>L204 | 回调 | ↳ `battle.hand.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-e38ed7eb8a"></a>L223–243 | 函数 | `enemyAct(ctx, enemy)` | 一名敌人行动：灼燃、束缚跳过、执行动作、再生；预演时先把这一刻的意图记进 `plan`。 | → [`burnTick`](#u-929f72310d) [`changePhases`](#u-46b377651d) [`intentOf`](#u-1018e40baa) [`stacks`](#u-50384b402e) [`addStatus`](#u-73daeb0bb5) [`runEffects`](#u-f76544d6d5) …+1<br>← [`enemyPhase`](#u-a048d52e94) |
| <a id="u-49280a3f03"></a>L246–253 | 函数 | `fadeStatuses(ctx)` | 一轮结束时易伤和虚弱各减 1 层，敌人刚给玩家挂上的不减。 | → [`alive`](#u-b1fc58fd0c) [`stacks`](#u-50384b402e) [`addStatus`](#u-73daeb0bb5)<br>← [`endTurn`](#u-512bb486fe) |
| <a id="u-a048d52e94"></a>L256–281 | 函数 | `enemyPhase(run, events, plan = null)` | 从玩家结束回合到敌人全部行动完：回合末触发、再生、弃手牌、敌人依次行动；分出胜负返回 true。真打和 `forecast` 预演共用。 | → [`contextOf`](#u-7348dd1685) [`fire`](#u-f9e4ca518e) [`regenTick`](#u-e1b0e7c0b7) [`changePhases`](#u-46b377651d) [`settle`](#u-9e1a5dc7f1) [`alive`](#u-b1fc58fd0c) …+1<br>← [`forecast`](#u-81862a4bff) [`endTurn`](#u-512bb486fe) |
| <a id="u-512bb486fe"></a>L283–295 | 函数 | `endTurn(run, events)` | 结束回合：先走 `enemyPhase`，没分出胜负再触发轮末效果、给拖太久的敌人加攻势、减易伤虚弱，然后进入下一回合。 | → [`enemyPhase`](#u-a048d52e94) [`contextOf`](#u-7348dd1685) [`fire`](#u-f9e4ca518e) [`alive`](#u-b1fc58fd0c) [`addStatus`](#u-73daeb0bb5) [`fadeStatuses`](#u-49280a3f03) …+3<br>← [`ACTIONS.battle.end_turn`](#u-55ada0f102) [`CAUSES.turnStart`](10-deploy-meta.md#u-c298f38661) [`CAUSES.turnEnd`](10-deploy-meta.md#u-0c2ab6d539) [`test('荆棘手套：每回合第一次受伤让全体敌人各失去 1 点生命，挡住的不算，换一场重新计')`](10-deploy-meta.md#u-7332cdbed2) [`test('荆棘手套：改之前开的局接着打不出错，已经拿到的反击留着')`](10-deploy-meta.md#u-93d143ac0b) [`checked.bulwark`](10-deploy-meta.md#u-16f5aa2cd2) …+8 |

### `app/expedition/engine/effects.js` <a id="f-91219afc6f"></a>

> 效果结算：牌、敌人动作、收藏品共用的 `{ op, ... }` 在这里逐条执行并记录事件。

- 类型 js · 199 行 · 8,146 字节 · blob `5aad15074c` · 解析：acorn (module) · 索引单元 39
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)
- 引用：[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/keywords.js`](#f-f02e1cb421)、[`app/expedition/engine/rng.js`](#f-dc88c14d12)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-287e9b276b"></a>L8 | `../content/keywords.js` | `STATUSES` | [`app/expedition/content/keywords.js`](#f-f02e1cb421) |
| <a id="u-509f6c1e88"></a>L9 | `../content/balance.js` | `HAND_MAX, PLAY_CAP` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-437b0126e5"></a>L10 | `./rng.js` | `shuffle, pickOne` | [`app/expedition/engine/rng.js`](#f-dc88c14d12) |
| <a id="u-0604be494c"></a>L11 | `./triggers.js` | `fire` | [`app/expedition/engine/triggers.js`](#f-e5794311ec) |
| <a id="u-8d1985fab1"></a>L12 | `./values.js` | `alive, baseHit, CONDITIONS, finalHit, modOf, perBonus, scaled, stacks, val` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`loseHp`](#u-082b8724f3)、[`addStatus`](#u-73daeb0bb5)、[`gainBlock`](#u-0ab13cca7e)、[`healUnit`](#u-0f5fb0846d)、[`drawCards`](#u-6d7f390d28)、[`exhaustCard`](#u-9605bc21b8)、[`runEffects`](#u-f76544d6d5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bdb654a1cf"></a>L14–23 | 函数 | `targetsOf(ctx, to = 'foe')` | 按 `to` 找出目标单位；敌人出手时对手就是玩家。 | → [`alive`](#u-b1fc58fd0c) [`pickOne`](#u-cb85258a6e)<br>← [`OPS.hit`](#u-f96a5525f0) [`OPS.block`](#u-a05cde7122) [`OPS.heal`](#u-90d2217264) [`OPS.lose`](#u-dbd0d179a6) [`OPS.status`](#u-0643e39487) [`OPS.burst`](#u-4915da690e) |
| <a id="u-102099d94c"></a>L26–44 | 函数 | `fall(ctx, unit)` | 生命归零的处理：敌人倒下触发 `kill`；玩家先看有没有最后一支针剂，没有就判负。 | → [`fire`](#u-f9e4ca518e) [`modOf`](#u-f946ff237f)<br>← [`loseHp`](#u-082b8724f3) [`strike`](#u-d01b3a8311) |
| <a id="u-4667d55717"></a>L35 | 回调 | ↳ `run.relics.find(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-082b8724f3"></a>L47–53 | 函数 | `loseHp(ctx, unit, n, why)` | 直接失去生命，不看护盾，并触发受伤或倒下。 | → [`fall`](#u-102099d94c) [`fire`](#u-f9e4ca518e)<br>← [`burnTick`](#u-929f72310d) [`strike`](#u-d01b3a8311) [`OPS.lose`](#u-dbd0d179a6) [`OPS.burst`](#u-4915da690e) [`CAUSES.hurt`](10-deploy-meta.md#u-935cb0a5e6) [`CAUSES.kill`](10-deploy-meta.md#u-f9f6a8b401) …+2 |
| <a id="u-d01b3a8311"></a>L56–69 | 函数 | `strike(ctx, unit, fx, index, count)` | 打出一段攻击：算伤害、扣护盾、扣生命、结算反击。 | → [`finalHit`](#u-19aff19d30) [`baseHit`](#u-dab2cb877c) [`fall`](#u-102099d94c) [`fire`](#u-f9e4ca518e) [`stacks`](#u-50384b402e) [`loseHp`](#u-082b8724f3)<br>← [`OPS.hit`](#u-f96a5525f0) |
| <a id="u-73daeb0bb5"></a>L72–80 | 函数 | `addStatus(ctx, unit, id, n)` | 增减一种状态的层数，归零就删掉，并标记敌人回合里刚挂上的。 | → [`stacks`](#u-50384b402e)<br>← [`burnTick`](#u-929f72310d) [`regenTick`](#u-e1b0e7c0b7) [`startTurn`](#u-4ac701f1c1) [`enemyAct`](#u-e38ed7eb8a) [`fadeStatuses`](#u-49280a3f03) [`endTurn`](#u-512bb486fe) …+2 |
| <a id="u-0ab13cca7e"></a>L82–86 | 函数 | `gainBlock(ctx, unit, n)` | 给单位加护盾。 | ← [`OPS.block`](#u-a05cde7122) |
| <a id="u-0f5fb0846d"></a>L88–94 | 函数 | `healUnit(ctx, unit, n)` | 回复生命，不超过上限；玩家回复会触发 `heal`。 | → [`fire`](#u-f9e4ca518e)<br>← [`regenTick`](#u-e1b0e7c0b7) [`OPS.heal`](#u-90d2217264) [`CAUSES.heal`](10-deploy-meta.md#u-98bd2d7be0) |
| <a id="u-6d7f390d28"></a>L97–116 | 函数 | `drawCards(ctx, count)` | 抽若干张牌，抽牌堆空了洗弃牌堆，手牌满了停下；这回合出牌到 `PLAY_CAP` 后不再抽，并提示一次 `draw_stop`。 | → [`shuffle`](#u-bb66c87746) [`fire`](#u-f9e4ca518e)<br>← [`startTurn`](#u-4ac701f1c1) [`OPS.draw`](#u-16df642661) [`CAUSES.shuffle`](10-deploy-meta.md#u-e730cad38b) |
| <a id="u-9605bc21b8"></a>L118–122 | 函数 | `exhaustCard(ctx, card)` | 消耗一张牌并触发 `exhaust`。 | → [`fire`](#u-f9e4ca518e)<br>← [`playCard`](#u-fa76fc1641) [`OPS.toss`](#u-026490cf60) [`CAUSES.exhaust`](10-deploy-meta.md#u-f763a8aad9) |
| <a id="u-eb9d965671"></a>L124–128 | 函数 | `discardCard(ctx, card)` | 因效果弃掉一张牌并触发 `discard`。 | → [`fire`](#u-f9e4ca518e)<br>← [`OPS.toss`](#u-026490cf60) |
| <a id="u-aa11af3e2e"></a>L131–135 | 函数 | `statusAmount(ctx, fx)` | 要施加的层数，算上增加灼燃、束缚的收藏品。 | → [`modOf`](#u-f946ff237f) [`val`](#u-0ab373c010)<br>← [`OPS.status`](#u-0643e39487) |
| <a id="u-c57c2dfac0"></a>L137 | 函数 | `amountOf(ctx, fx)` | 护盾和回复的数值：随干员强度浮动，再加随局面增加的部分。 | → [`scaled`](#u-b2efc63187) [`perBonus`](#u-f78352a71b)<br>← [`OPS.block`](#u-a05cde7122) [`OPS.heal`](#u-90d2217264) |
| <a id="u-5cb3f29a2a"></a>L139–189 | const | `OPS` 键：`hit` `block` `heal` `lose` `status` `draw` `energy` `cleanse` `burst` `toss` `add` `aura` | 效果代号到处理函数的表。 |  |
| <a id="u-f96a5525f0"></a>L140–148 | 函数 | ↳ `OPS.hit(ctx, fx)` | 攻击：按段数和目标逐段调用 `strike`。 | → [`val`](#u-0ab373c010) [`targetsOf`](#u-bdb654a1cf) [`strike`](#u-d01b3a8311) |
| <a id="u-a05cde7122"></a>L149 | 函数 | ↳ `OPS.block(ctx, fx)` | 给目标（默认自己）加护盾。 | → [`targetsOf`](#u-bdb654a1cf) [`gainBlock`](#u-0ab13cca7e) [`amountOf`](#u-c57c2dfac0) |
| <a id="u-fb2b8f05f1"></a>L149 | 回调 | 　↳ `targetsOf(ctx, fx.to \|\| 'self').forEach(fn) callback(unit)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-90d2217264"></a>L150 | 函数 | ↳ `OPS.heal(ctx, fx)` | 给目标（默认自己）回复生命。 | → [`targetsOf`](#u-bdb654a1cf) [`healUnit`](#u-0f5fb0846d) [`amountOf`](#u-c57c2dfac0) |
| <a id="u-574359902c"></a>L150 | 回调 | 　↳ `targetsOf(ctx, fx.to \|\| 'self').forEach(fn) callback(unit)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dbd0d179a6"></a>L151 | 函数 | ↳ `OPS.lose(ctx, fx)` | 让目标直接失去生命。 | → [`targetsOf`](#u-bdb654a1cf) [`loseHp`](#u-082b8724f3) [`val`](#u-0ab373c010) |
| <a id="u-c3439dcebe"></a>L151 | 回调 | 　↳ `targetsOf(ctx, fx.to).forEach(fn) callback(unit)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0643e39487"></a>L152 | 函数 | ↳ `OPS.status(ctx, fx)` | 给目标施加状态。 | → [`targetsOf`](#u-bdb654a1cf) [`addStatus`](#u-73daeb0bb5) [`statusAmount`](#u-aa11af3e2e) |
| <a id="u-883925106f"></a>L152 | 回调 | 　↳ `targetsOf(ctx, fx.to).forEach(fn) callback(unit)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-16df642661"></a>L153 | 函数 | ↳ `OPS.draw(ctx, fx)` | 让玩家抽指定张数的牌。 | → [`drawCards`](#u-6d7f390d28) [`val`](#u-0ab373c010) |
| <a id="u-66bace2268"></a>L154–158 | 函数 | ↳ `OPS.energy(ctx, fx)` | 增加本回合费用。 | → [`val`](#u-0ab373c010) |
| <a id="u-fa61cb3d74"></a>L161–165 | 函数 | ↳ `OPS.cleanse(ctx)` | 清掉自己的全部减益。 | → [`addStatus`](#u-73daeb0bb5) |
| <a id="u-4915da690e"></a>L168 | 函数 | ↳ `OPS.burst(ctx, fx)` | 立刻按灼燃层数扣一次生命，层数不减。 | → [`targetsOf`](#u-bdb654a1cf) [`loseHp`](#u-082b8724f3) [`stacks`](#u-50384b402e) |
| <a id="u-478959f47d"></a>L168 | 回调 | 　↳ `targetsOf(ctx, fx.to).forEach(fn) callback(unit)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-026490cf60"></a>L171 | 函数 | ↳ `OPS.toss(ctx)` | 弃掉或消耗出牌时选中的手牌。 | → [`exhaustCard`](#u-9605bc21b8) [`discardCard`](#u-eb9d965671) |
| <a id="u-4dfe97e191"></a>L171 | 回调 | 　↳ `ctx.picked.forEach(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-02aeb10211"></a>L174–181 | 函数 | ↳ `OPS.add(ctx, fx)` | 往弃牌堆塞入新牌（杂音），只在这场战斗里存在。 |  |
| <a id="u-d2855d8057"></a>L183–188 | 函数 | ↳ `OPS.aura(ctx, fx)` | 登记一个持续效果，战斗中一直有效。 |  |
| <a id="u-f76544d6d5"></a>L192–199 | 函数 | `runEffects(ctx, list)` | 按顺序执行一串效果，条件不满足的跳过，有一方倒下就停。 | ← [`changePhases`](#u-46b377651d) [`playCard`](#u-fa76fc1641) [`enemyAct`](#u-e38ed7eb8a) [`attempt`](#u-7704b47667) |
| <a id="u-103d150e23"></a>L193–198 | 回调 | ↳ `list.forEach(fn) callback(fx, index)` | 执行一条效果：先看胜负和 `when` 条件，再调用对应处理函数。 |  |

### `app/expedition/engine/event.js` <a id="f-8f74f87df4"></a>

> 际遇的规则：选项能不能选、执行选中的一项。

- 类型 js · 40 行 · 1,815 字节 · blob `352f8982a6` · 解析：acorn (module) · 索引单元 11
- 被引用：[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)
- 引用：[`app/errors.js`](#f-e9332ddcda)、[`app/expedition/content/events.js`](#f-8a80339ccd)、[`app/expedition/engine/rng.js`](#f-dc88c14d12)、[`app/expedition/engine/run-effects.js`](#f-71544aec75)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-665f6f645d"></a>L2 | `../../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-cbf84a364a"></a>L3 | `../content/events.js` | `EVENT_BY_ID` | [`app/expedition/content/events.js`](#f-8a80339ccd) |
| <a id="u-c2293cde04"></a>L4 | `./rng.js` | `random` | [`app/expedition/engine/rng.js`](#f-dc88c14d12) |
| <a id="u-112e00ec50"></a>L5 | `./run-effects.js` | `refinable, runOp` | [`app/expedition/engine/run-effects.js`](#f-71544aec75) |

**导出**：[`PICKS`](#u-3951ee52c0)、[`optionLocked`](#u-009445278d)、[`chooseOption`](#u-015f5151c3)、[`leaveEvent`](#u-b55b8fdc9e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3951ee52c0"></a>L8–13 | const | `PICKS` 键：`remove` `refine` `swap` `copy` | 要指定牌的几种选项：提示文字和哪些牌可选。 |  |
| <a id="u-d65d4d1c43"></a>L9 | 函数 | ↳ `PICKS.remove.test()` | 移除：任何牌都行。 |  |
| <a id="u-b2ac3cecb9"></a>L11 | 函数 | ↳ `PICKS.swap.test()` | 换牌：任何牌都行。 |  |
| <a id="u-868a1e6116"></a>L12 | 函数 | ↳ `PICKS.copy.test(card)` | 复制：杂音以外的牌。 |  |
| <a id="u-009445278d"></a>L16–20 | 函数 | `optionLocked(run, option)` | 选项不可选的原因：补给不够或没有合适的牌。 | ← [`chooseOption`](#u-015f5151c3) [`optionView`](#u-7cf66236eb) [`eventAction`](10-deploy-meta.md#u-102b408be5) |
| <a id="u-015f5151c3"></a>L22–35 | 函数 | `chooseOption(run, { index, uid }, deckCard, events)` | 执行选项：核对、赌运气、逐条生效，并记下结果文字。 | → [`HttpError`](#u-3d8d4af116) [`optionLocked`](#u-009445278d) [`random`](#u-ef65407275) [`runOp`](#u-8b66b3aca3)<br>← [`ACTIONS.event.choose`](#u-c78fe36c49) |
| <a id="u-b55b8fdc9e"></a>L37–40 | 函数 | `leaveEvent(run)` | 选完之后离开际遇。 | → [`HttpError`](#u-3d8d4af116)<br>← [`ACTIONS.event.leave`](#u-f7253a1960) |

### `app/expedition/engine/fork.js` <a id="f-b202a58866"></a>

> 复制一场战斗，给预计伤害、预演敌人回合和模拟用的电脑玩家试着打。

- 类型 js · 20 行 · 916 字节 · blob `d4f20f76f7` · 解析：acorn (module) · 索引单元 5
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/preview.js`](#f-bfe9a9e0b0)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)

**导出**：[`forkBattle`](#u-d2a85db8a0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ef072dc26d"></a>L2 | 函数 | `copyUnit(unit)` | 复制一个战斗单位。 | ← [`forkBattle`](#u-d2a85db8a0) |
| <a id="u-d2a85db8a0"></a>L5–20 | 函数 | `forkBattle(run)` | 只复制战斗会改动的部分，并标上 `copied`，副本里不用报意图。 | → [`copyUnit`](#u-ef072dc26d)<br>← [`forecast`](#u-81862a4bff) [`hitsOf`](#u-00030a70a7) [`fightAction`](10-deploy-meta.md#u-3bb3961795) |
| <a id="u-5b8f7a4ff1"></a>L10 | 回调 | ↳ `battle.enemies.map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-8cd227f5b0"></a>L15 | 回调 | ↳ `battle.auras.map(fn) callback(aura)` | （内联小回调） |  |
| <a id="u-f62124a071"></a>L19 | 回调 | ↳ `run.relics.map(fn) callback(relic)` | （内联小回调） |  |

### `app/expedition/engine/intent.js` <a id="f-27a8e20323"></a>

> 按传进来的局面算敌人下一步的动作和数字，和真正行动用同一套公式；给玩家看的由 `forecast` 预演得出。

- 类型 js · 29 行 · 1,728 字节 · blob `ae0dfcf5b5` · 解析：acorn (module) · 索引单元 8
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)
- 引用：[`app/expedition/content/enemies.js`](#f-ed556a16a5)、[`app/expedition/content/keywords.js`](#f-f02e1cb421)、[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7b9fce6789"></a>L2 | `../content/keywords.js` | `STATUSES` | [`app/expedition/content/keywords.js`](#f-f02e1cb421) |
| <a id="u-a0803749a9"></a>L3 | `../content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](#f-ed556a16a5) |
| <a id="u-701c418858"></a>L4 | `./values.js` | `baseHit, CONDITIONS, finalHit, scaled, stacks, val` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`nextMove`](#u-d831fc824c)、[`intentOf`](#u-1018e40baa)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d831fc824c"></a>L6–10 | 函数 | `nextMove(enemy)` | 按当前阶段的循环取出下一个动作。 | ← [`intentOf`](#u-1018e40baa) |
| <a id="u-ecc67b2ca1"></a>L12–20 | 函数 | `partOf(run, ctx, fx)` | 把动作里的一条效果变成意图的一项（攻击、护盾、增益、减益、杂音等）。 | → [`finalHit`](#u-19aff19d30) [`baseHit`](#u-dab2cb877c) [`val`](#u-0ab373c010) [`scaled`](#u-b2efc63187)<br>← [`intentOf`](#u-1018e40baa) |
| <a id="u-1018e40baa"></a>L23–29 | 函数 | `intentOf(run, enemy)` | 敌人的意图；束缚已叠满时只有 `bound`，表示这次不行动。 | → [`stacks`](#u-50384b402e) [`nextMove`](#u-d831fc824c) [`partOf`](#u-ecc67b2ca1)<br>← [`forecast`](#u-81862a4bff) [`enemyAct`](#u-e38ed7eb8a) [`test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用')`](10-deploy-meta.md#u-8b7b4abf2b) [`test('每个敌人的意图和实际行动一致，行动顺序有规律')`](10-deploy-meta.md#u-4dcfcfcd89) |
| <a id="u-434f704f6b"></a>L27 | 回调 | ↳ `move.fx.filter(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-969ad44cba"></a>L27 | 回调 | ↳ `move.fx.filter((fx) => !fx.when \|\| CONDITIONS[fx.when].test…(fx)` | （内联小回调） |  |

### `app/expedition/engine/loot.js` <a id="f-b70a5bb962"></a>

> 途中的收获：随机牌（同一位干员最多两张）、收藏品、行商进货和价格。

- 类型 js · 70 行 · 3,219 字节 · blob `8ae1759981` · 解析：acorn (module) · 索引单元 26
- 被引用：[`app/expedition/engine/run-effects.js`](#f-71544aec75)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)、[`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/relics.js`](#f-6473fb1d19)、[`app/expedition/engine/rng.js`](#f-dc88c14d12)、[`app/expedition/engine/run-effects.js`](#f-71544aec75)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b66cbbc3b1"></a>L2 | `../../catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-f7fded79ef"></a>L3 | `../content/balance.js` | `LOOT, PRICES` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-1bf52839db"></a>L4 | `../content/cards.js` | `lootCards` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-f8b6e2c5e0"></a>L5 | `../content/relics.js` | `BOSS_RELICS, NORMAL_RELICS, RELICS` | [`app/expedition/content/relics.js`](#f-6473fb1d19) |
| <a id="u-1cf44c8159"></a>L6 | `./run-effects.js` | `runOp` | [`app/expedition/engine/run-effects.js`](#f-71544aec75) |
| <a id="u-aa1ec2540b"></a>L7 | `./rng.js` | `pickOne, pickSome, random` | [`app/expedition/engine/rng.js`](#f-dc88c14d12) |
| <a id="u-6cd3a311fa"></a>L8 | `./squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](#f-6050f11ec3) |
| <a id="u-c88c48f46c"></a>L9 | `./values.js` | `modOf` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`rollCards`](#u-9226a87d8b)、[`rollRelics`](#u-bc3059de7f)、[`gainRelic`](#u-d545e46a4b)、[`gainCard`](#u-12811fe3b8)、[`priceOf`](#u-7fa21abc59)、[`removePrice`](#u-afdaf4e12c)、[`openShop`](#u-e74572ec28)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5d1e666f21"></a>L12 | const | `SAME_OWNER` | 一次摆出来的牌里同一位干员最多两张。 |  |
| <a id="u-8cff7928bc"></a>L15–25 | 函数 | `rollCard(run, kind, used, crowded)` | 随机一张牌：先定是否稀有、是谁的牌，这位已满两张就作废重抽，再从其牌里挑没出现过的。 | → [`random`](#u-ef65407275) [`memberOf`](#u-74bc9572d4) [`getCard`](#u-f490bffee4) [`pickOne`](#u-cb85258a6e) [`crowded`](#u-ac1ffbaa7f) [`lootCards`](#u-c1261892c3)<br>← [`rollCards`](#u-9226a87d8b) |
| <a id="u-e8364d2031"></a>L20 | 回调 | ↳ `lootCards(owner, rare).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-9226a87d8b"></a>L28–37 | 函数 | `rollCards(run, kind, count)` | 取几张互不相同的牌，同一位干员最多两张。 | → [`rollCard`](#u-8cff7928bc)<br>← [`openShop`](#u-e74572ec28) [`OPS.card`](#u-ac07ba6c3a) [`afterBattle`](#u-9c0a4c4b85) [`test('一次摆出来的牌里，同一位干员最多两张：行商五张、强敌四张都一样，没有客串也摆得满')`](10-deploy-meta.md#u-6a0f1afbce) [`test('三选一里会出现没带来的干员的牌')`](10-deploy-meta.md#u-d6c69be919) |
| <a id="u-ac1ffbaa7f"></a>L31 | 函数 | ↳ `crowded(key)` | 这位干员是不是已经摆满两张。 | ← [`rollCard`](#u-8cff7928bc) |
| <a id="u-3464f36bb1"></a>L31 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bc3059de7f"></a>L39–42 | 函数 | `rollRelics(run, count, boss = false)` | 随机几件还没拥有、行商也没在卖的收藏品。 | → [`pickSome`](#u-6bf266e18e)<br>← [`openShop`](#u-e74572ec28) [`OPS.relic`](#u-2cbb138787) [`afterBattle`](#u-9c0a4c4b85) |
| <a id="u-41f3feb860"></a>L40 | 回调 | ↳ `run.relics.map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-5b792e7a49"></a>L40 | 回调 | ↳ `(run.shop?.relics \|\| []).map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-502f3f707b"></a>L41 | 回调 | ↳ `(boss ? BOSS_RELICS : NORMAL_RELICS).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-d545e46a4b"></a>L44–48 | 函数 | `gainRelic(run, id, events)` | 获得收藏品并执行拿到时的效果。 | → [`runOp`](#u-8b66b3aca3)<br>← [`OPS.relic`](#u-2cbb138787) [`afterBattle`](#u-9c0a4c4b85) [`buy`](#u-932492f40b) [`ACTIONS.reward.take_relic`](#u-48f5ac281e) [`test('拿到就生效的收藏品')`](10-deploy-meta.md#u-5ab80d377f) [`playRun`](10-deploy-meta.md#u-c717315a36) |
| <a id="u-12811fe3b8"></a>L50–56 | 函数 | `gainCard(run, card, events)` | 往牌组加一张牌并分配编号。 | ← [`OPS.card`](#u-ac07ba6c3a) [`OPS.noise`](#u-2bae9fd371) [`OPS.copy`](#u-21e9b211fd) [`createRun`](#u-f4a8ecb483) [`buy`](#u-932492f40b) [`ACTIONS.reward.take_card`](#u-ad3f747dee) |
| <a id="u-7fa21abc59"></a>L58 | 函数 | `priceOf(run, base)` | 按收藏品的折扣算实际价格。 | → [`modOf`](#u-f946ff237f)<br>← [`removePrice`](#u-afdaf4e12c) [`buy`](#u-932492f40b) [`goods`](#u-6a4f5bb708) [`checked.card`](10-deploy-meta.md#u-65cbf0c9ec) [`shopAction`](10-deploy-meta.md#u-5bbc429ab7) |
| <a id="u-afdaf4e12c"></a>L59 | 函数 | `removePrice(run)` | 当前删一张牌的价格，删得越多越贵。 | → [`priceOf`](#u-7fa21abc59)<br>← [`ACTIONS.shop.buy_remove`](#u-b0b4b1be55) [`shopView`](#u-a0f48f7c63) [`shopAction`](10-deploy-meta.md#u-5bbc429ab7) |
| <a id="u-e74572ec28"></a>L62–70 | 函数 | `openShop(run)` | 行商进货：五张牌、三件收藏品。 | → [`rollCards`](#u-9226a87d8b) [`lootCards`](#u-c1261892c3) [`memberOf`](#u-74bc9572d4) [`getCard`](#u-f490bffee4) [`wobble`](#u-4205574a9d) [`rollRelics`](#u-bc3059de7f)<br>← [`ENTER.shop`](#u-8f566af232) |
| <a id="u-4205574a9d"></a>L63 | 函数 | ↳ `wobble()` | 价格上下浮动一成的随机倍率。 | → [`random`](#u-ef65407275)<br>← [`openShop`](#u-e74572ec28) |
| <a id="u-9b0e41cd4f"></a>L64–67 | 回调 | ↳ `rollCards(run, 'shop', 5).map(fn) callback(card)` | 给一张货定价，稀有牌和专属牌用较高的基础价。 |  |
| <a id="u-6d0ade21c4"></a>L68 | 回调 | ↳ `rollRelics(run, 3).map(fn) callback(id)` | （内联小回调） |  |

### `app/expedition/engine/map.js` <a id="f-1023a5afa1"></a>

> 生成一层的分叉路线并给节点定类型。

- 类型 js · 90 行 · 3,959 字节 · blob `451806e572` · 解析：acorn (module) · 索引单元 29
- 被引用：[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)
- 引用：[`app/expedition/engine/rng.js`](#f-dc88c14d12)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-46e3fb29a1"></a>L5 | `./rng.js` | `pickWeighted, random, randomInt, shuffle` | [`app/expedition/engine/rng.js`](#f-dc88c14d12) |

**导出**：[`ROWS`](#u-2aa5c47e66)、[`createMap`](#u-4393881025)、[`nextNodes`](#u-c2ff3bb974)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2aa5c47e66"></a>L7 | const | `ROWS` | 首领之前的排数（7）。 |  |
| <a id="u-5831446120"></a>L8 | const | `COLS` | 每排最多几列（5）。 |  |
| <a id="u-fb11481f44"></a>L9 | const | `PATHS` | 生成几条路（4）。 |  |
| <a id="u-9ce2eda90b"></a>L10 | const | `WEIGHTS` 键：`battle` `event` `elite` `shop` `rest` | 中间各排节点类型的权重。 |  |
| <a id="u-f34d96a465"></a>L13–30 | 函数 | `walk(run)` | 从第一排走出几条不交叉的路，得到节点和连线。 | → [`shuffle`](#u-bb66c87746) [`randomInt`](#u-89bfce2431) [`crosses`](#u-9d34014e4b) [`random`](#u-ef65407275)<br>← [`layout`](#u-f91ec3ab77) |
| <a id="u-dca55181b9"></a>L23 | 回调 | ↳ `[col - 1, col, col + 1].filter(fn) callback(next)` | （内联小回调） |  |
| <a id="u-9d34014e4b"></a>L33 | 函数 | `crosses(edges, row, col, next)` | 判断这一步会不会和隔壁反方向的斜线交叉。 | ← [`walk`](#u-f34d96a465) |
| <a id="u-8acbdf6d79"></a>L35–45 | 函数 | `allowed(node, parents, eliteFrom)` | 按排数和上一排的类型，得出节点还能是什么。 | ← [`assign`](#u-0e0c316201) |
| <a id="u-4603c9b9ab"></a>L38 | 回调 | ↳ `['shop', 'rest'].forEach(fn) callback(kind)` | （内联小回调） |  |
| <a id="u-0e0c316201"></a>L48–67 | 函数 | `assign(run, nodes, eliteEarly)` | 给所有节点定类型，排不下去或缺行商、强敌、际遇就返回 null。 | → [`allowed`](#u-8acbdf6d79) [`pickWeighted`](#u-e775505cf1) [`count`](#u-fc33da0c89)<br>← [`createMap`](#u-4393881025) |
| <a id="u-d148c7ab5a"></a>L51 | 回调 | ↳ `nodes.filter(fn) callback(other)` | （内联小回调） |  |
| <a id="u-9f59a00d77"></a>L57 | 回调 | ↳ `parents.flatMap(fn) callback(parent)` | （内联小回调） |  |
| <a id="u-5afec0f1f0"></a>L57 | 回调 | ↳ `parents.flatMap((parent) => parent.next).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-9dd98c9d67"></a>L57 | 回调 | 　↳ `nodes.find(fn) callback(other)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-962dda3d06"></a>L58 | 回调 | ↳ `[...kinds].filter(fn) callback(kind)` | （内联小回调） |  |
| <a id="u-82f90eaed2"></a>L61 | 回调 | ↳ `list.map(fn) callback(kind)` | （内联小回调） |  |
| <a id="u-5b05bc7cab"></a>L63 | 回调 | ↳ `parents.some(fn) callback(parent)` | （内联小回调） |  |
| <a id="u-fc33da0c89"></a>L65 | 函数 | ↳ `count(kind)` | 数某种类型的节点有几个。 | ← [`assign`](#u-0e0c316201) |
| <a id="u-86b82ecac5"></a>L65 | 回调 | 　↳ `nodes.filter(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f91ec3ab77"></a>L69–77 | 函数 | `layout(run)` | 把走出来的路变成按行列排好的节点列表。 | → [`walk`](#u-f34d96a465)<br>← [`createMap`](#u-4393881025) |
| <a id="u-5bb1dd3b00"></a>L71–75 | 回调 | ↳ `[...edges].map(fn) callback([id, next])` | 把一个“行-列”和它的连线变成节点对象，最后一排连向首领。 |  |
| <a id="u-4216507394"></a>L73 | 回调 | 　↳ `[...next].sort().map(fn) callback(other)` | （内联小回调） |  |
| <a id="u-ad07dd0fa9"></a>L76 | 回调 | ↳ `nodes.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-4393881025"></a>L79–84 | 函数 | `createMap(run, { eliteEarly = 0 } = {})` | 生成一层路线，不合要求就重来，最后加上首领节点。 | → [`assign`](#u-0e0c316201) [`layout`](#u-f91ec3ab77)<br>← [`createRun`](#u-f4a8ecb483) [`closeReward`](#u-a77bf83ae1) [`test('路线：第一排作战、首领前休整，没有交叉、断头和连着的重复，每层都有行商、强敌和际遇')`](10-deploy-meta.md#u-77162b3255) |
| <a id="u-c2ff3bb974"></a>L87–90 | 函数 | `nextNodes(map)` | 当前能走的节点：还没出发时是第一排，否则是相邻的下一排。 | ← [`move`](#u-786d0236e3) [`mapView`](#u-2684d30e3f) [`test('只能走相邻的节点；画面不对的动作会被挡下')`](10-deploy-meta.md#u-2468ddb39a) [`moveAction`](10-deploy-meta.md#u-873697651c) |
| <a id="u-9aa8f4569c"></a>L88 | 回调 | ↳ `map.nodes.filter(fn) callback(node)` | （内联小回调） |  |
| <a id="u-fa200383d5"></a>L88 | 回调 | ↳ `map.nodes.filter((node) => node.row === 0).map(fn) callback(node)` | （内联小回调） |  |
| <a id="u-f917d9c51d"></a>L89 | 回调 | ↳ `map.nodes.find(fn) callback(node)` | （内联小回调） |  |

### `app/expedition/engine/preview.js` <a id="f-bfe9a9e0b0"></a>

> 出牌前的预计伤害：复制战斗真打一遍，只取结果。

- 类型 js · 38 行 · 1,801 字节 · blob `2b02a71a8c` · 解析：acorn (module) · 索引单元 12
- 被引用：[`app/expedition/engine/view.js`](#f-f7631add98)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)
- 引用：[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/fork.js`](#f-b202a58866)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ef0930ff51"></a>L2 | `../content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-82164ef15a"></a>L3 | `./battle.js` | `blockedReason, needsTarget, pickCount, playCard` | [`app/expedition/engine/battle.js`](#f-5e647e68cc) |
| <a id="u-4dfb0bab1b"></a>L4 | `./fork.js` | `forkBattle` | [`app/expedition/engine/fork.js`](#f-b202a58866) |
| <a id="u-7b954f1ace"></a>L5 | `./values.js` | `alive` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`previewCard`](#u-b58dcbefc7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1cc2a51ba1"></a>L8 | 函数 | `isRandom(def)` | 牌里有没有随机目标的攻击。 | ← [`previewCard`](#u-b58dcbefc7) |
| <a id="u-9f32b60166"></a>L8 | 回调 | ↳ `def.fx.some(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-00030a70a7"></a>L10–26 | 函数 | `hitsOf(run, card, def, target)` | 在副本上打出这张牌，汇总自己对每个目标造成的伤害。 | → [`pickCount`](#u-9187843b4f) [`playCard`](#u-fa76fc1641) [`forkBattle`](#u-d2a85db8a0)<br>← [`previewCard`](#u-b58dcbefc7) |
| <a id="u-a58646035a"></a>L12 | 回调 | ↳ `battle.hand.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a795ef68b3"></a>L12 | 回调 | ↳ `battle.hand.filter((item) => item !== card).slice(0, pickCo…(item)` | （内联小回调） |  |
| <a id="u-b58dcbefc7"></a>L32–38 | 函数 | `previewCard(run, card)` | 这张牌对每个可选目标的预计伤害；随机目标的只标 `random`，不能打或不造成伤害返回 null。 | → [`blockedReason`](#u-40b054ca40) [`isRandom`](#u-1cc2a51ba1) [`needsTarget`](#u-5758ab7665) [`hitsOf`](#u-00030a70a7) [`alive`](#u-b1fc58fd0c)<br>← [`handView`](#u-85943045ab) [`test('预计伤害和真打出去的一样，算预计不改动局面')`](10-deploy-meta.md#u-030d6dfc1d) |
| <a id="u-c449a5af16"></a>L34 | 回调 | ↳ `def.fx.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-3de64c300b"></a>L37 | 回调 | ↳ `alive(run.battle).map(fn) callback(enemy)` | （内联小回调） |  |

### `app/expedition/engine/rng.js` <a id="f-dc88c14d12"></a>

> 种子存在局里的随机数工具，同样的局面和动作结果一定相同。

- 类型 js · 33 行 · 1,221 字节 · blob `4751671f4e` · 解析：acorn (module) · 索引单元 8
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/effects.js`](#f-91219afc6f)、[`app/expedition/engine/event.js`](#f-8f74f87df4)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/map.js`](#f-1023a5afa1)、[`app/expedition/engine/run-effects.js`](#f-71544aec75)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)

**导出**：[`random`](#u-ef65407275)、[`randomInt`](#u-89bfce2431)、[`pickOne`](#u-cb85258a6e)、[`shuffle`](#u-bb66c87746)、[`pickSome`](#u-6bf266e18e)、[`pickWeighted`](#u-e775505cf1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bd00f99295"></a>L1 | 注释 | `* 随机数：种子存在这一局里，每取一次就往前走一步，所以同样的局面加同样的动作结果一定相同。` |  |  |
| <a id="u-ef65407275"></a>L4–9 | 函数 | `random(run)` | 推进局里的种子，返回 0 到 1 之间的数。 | ← [`chooseOption`](#u-015f5151c3) [`rollCard`](#u-8cff7928bc) [`wobble`](#u-4205574a9d) [`walk`](#u-f34d96a465) [`randomInt`](#u-89bfce2431) [`pickOne`](#u-cb85258a6e) …+3 |
| <a id="u-89bfce2431"></a>L11 | 函数 | `randomInt(run, min, max)` | 闭区间内的随机整数。 | → [`random`](#u-ef65407275)<br>← [`spawn`](#u-516b02af81) [`walk`](#u-f34d96a465) [`afterBattle`](#u-9c0a4c4b85) |
| <a id="u-cb85258a6e"></a>L12 | 函数 | `pickOne(run, list)` | 随机取一项。 | → [`random`](#u-ef65407275)<br>← [`spawn`](#u-516b02af81) [`targetsOf`](#u-bdb654a1cf) [`rollCard`](#u-8cff7928bc) [`unseen`](#u-e6896e5c63) |
| <a id="u-bb66c87746"></a>L14–21 | 函数 | `shuffle(run, list)` | 洗牌，返回新数组。 | → [`random`](#u-ef65407275)<br>← [`startBattle`](#u-e75b1f989b) [`drawCards`](#u-6d7f390d28) [`walk`](#u-f34d96a465) [`pickSome`](#u-6bf266e18e) |
| <a id="u-6bf266e18e"></a>L23 | 函数 | `pickSome(run, list, count)` | 随机取几项，不重复。 | → [`shuffle`](#u-bb66c87746)<br>← [`rollRelics`](#u-bc3059de7f) [`OPS.refineRandom`](#u-dfe553afbc) |
| <a id="u-e775505cf1"></a>L26–33 | 函数 | `pickWeighted(run, entries)` | 按权重取一项。 | → [`random`](#u-ef65407275)<br>← [`assign`](#u-0e0c316201) |
| <a id="u-ae419b3c20"></a>L27 | 回调 | ↳ `entries.reduce(fn) callback(sum, [, weight])` | （内联小回调） |  |

### `app/expedition/engine/run-effects.js` <a id="f-71544aec75"></a>

> 战斗之外的效果（际遇选项、收藏品拿到时）及其得失说明。

- 类型 js · 87 行 · 3,707 字节 · blob `e5167ff924` · 解析：acorn (module) · 索引单元 41
- 被引用：[`app/expedition/engine/event.js`](#f-8f74f87df4)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)
- 引用：[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/rng.js`](#f-dc88c14d12)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a590b49603"></a>L6 | `../content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-aaf8176bd8"></a>L7 | `./loot.js` | `gainCard, gainRelic, rollCards, rollRelics` | [`app/expedition/engine/loot.js`](#f-b70a5bb962) |
| <a id="u-2d3ebd993d"></a>L8 | `./rng.js` | `pickSome` | [`app/expedition/engine/rng.js`](#f-dc88c14d12) |

**导出**：[`refinable`](#u-7665a1d587)、[`changeHp`](#u-75ef80a654)、[`changeSupply`](#u-030afb4d57)、[`removeCard`](#u-f233f50f66)、[`refineCard`](#u-4ded307d1b)、[`runOp`](#u-8b66b3aca3)、[`effectTexts`](#u-aba4ec6375)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7665a1d587"></a>L10 | 函数 | `refinable(card)` | 牌能不能精修：不是杂音且还没精修。 | ← [`deckView`](#u-1377d6a39f) |
| <a id="u-75ef80a654"></a>L12–16 | 函数 | `changeHp(run, n, events)` | 增减生命，限制在 0 到上限之间，变了才记事件。 | ← [`OPS.hp`](#u-368bdec274) [`OPS.hpPct`](#u-45c91b063a) [`closeReward`](#u-a77bf83ae1) [`ACTIONS.rest.rest`](#u-19c040d4c5) |
| <a id="u-030afb4d57"></a>L18–22 | 函数 | `changeSupply(run, n, events)` | 增减补给，不低于 0。 | ← [`OPS.supply`](#u-643b9f0091) [`afterBattle`](#u-9c0a4c4b85) [`pay`](#u-5395898ba5) |
| <a id="u-f233f50f66"></a>L24–27 | 函数 | `removeCard(run, card, events)` | 从牌组移除一张牌。 | ← [`OPS.removeNoise`](#u-6c6faccedb) [`OPS.remove`](#u-c72545cbae) [`ACTIONS.shop.buy_remove`](#u-b0b4b1be55) |
| <a id="u-eb84611e26"></a>L25 | 回调 | ↳ `run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4ded307d1b"></a>L29–32 | 函数 | `refineCard(card, events)` | 精修一张牌。 | ← [`OPS.refineRandom`](#u-dfe553afbc) [`OPS.refine`](#u-e646b29245) [`ACTIONS.rest.refine`](#u-fa243cb8c1) |
| <a id="u-b27634f8cf"></a>L34 | 函数 | `percent(run, n)` | 生命上限的百分之几，至少 1。 | ← [`OPS.hpPct`](#u-45c91b063a) [`TEXTS.hpPct`](#u-d7050b4938) |
| <a id="u-55051d149e"></a>L36–65 | const | `OPS` 键：`hp` `hpPct` `supply` `maxHp` `relic` `card` `noise` `removeNoise` `refineRandom` `remove` `refine` `copy` | 效果代号到处理函数的表。 |  |
| <a id="u-368bdec274"></a>L37 | 函数 | ↳ `OPS.hp(run, fx, card, events)` | 按固定数增减生命。 | → [`changeHp`](#u-75ef80a654) |
| <a id="u-45c91b063a"></a>L38 | 函数 | ↳ `OPS.hpPct(run, fx, card, events)` | 按生命上限的百分比增减生命。 | → [`changeHp`](#u-75ef80a654) [`percent`](#u-b27634f8cf) |
| <a id="u-643b9f0091"></a>L39 | 函数 | ↳ `OPS.supply(run, fx, card, events)` | 按固定数增减补给。 | → [`changeSupply`](#u-030afb4d57) |
| <a id="u-d7725cd7a7"></a>L40–44 | 函数 | ↳ `OPS.maxHp(run, fx, card, events)` | 增减生命上限；增加时当前生命一起加。 |  |
| <a id="u-2cbb138787"></a>L45–48 | 函数 | ↳ `OPS.relic(run, fx, card, events)` | 得到一件随机收藏品。 | → [`rollRelics`](#u-bc3059de7f) [`gainRelic`](#u-d545e46a4b) |
| <a id="u-ac07ba6c3a"></a>L49–52 | 函数 | ↳ `OPS.card(run, fx, card, events)` | 得到一张随机牌，`rare` 时只给稀有的。 | → [`rollCards`](#u-9226a87d8b) [`gainCard`](#u-12811fe3b8) |
| <a id="u-2bae9fd371"></a>L53–55 | 函数 | ↳ `OPS.noise(run, fx, card, events)` | 往牌组混入几张杂音。 | → [`gainCard`](#u-12811fe3b8) |
| <a id="u-6c6faccedb"></a>L56–58 | 函数 | ↳ `OPS.removeNoise(run, fx, card, events)` | 清除牌组里的全部杂音。 | → [`removeCard`](#u-f233f50f66) |
| <a id="u-fe3ec96a2c"></a>L57 | 回调 | 　↳ `run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-dfe553afbc"></a>L59–61 | 函数 | ↳ `OPS.refineRandom(run, fx, card, events)` | 随机精修几张牌。 | → [`pickSome`](#u-6bf266e18e) [`refineCard`](#u-4ded307d1b) |
| <a id="u-c72545cbae"></a>L62 | 函数 | ↳ `OPS.remove(run, fx, card, events)` | 移除选中的牌。 | → [`removeCard`](#u-f233f50f66) |
| <a id="u-e646b29245"></a>L63 | 函数 | ↳ `OPS.refine(run, fx, card, events)` | 精修选中的牌。 | → [`refineCard`](#u-4ded307d1b) |
| <a id="u-21e9b211fd"></a>L64 | 函数 | ↳ `OPS.copy(run, fx, card, events)` | 复制选中的牌。 | → [`gainCard`](#u-12811fe3b8) |
| <a id="u-8b66b3aca3"></a>L67 | 函数 | `runOp(run, fx, card, events)` | 执行一条战斗之外的效果。 | ← [`chooseOption`](#u-015f5151c3) [`gainRelic`](#u-d545e46a4b) |
| <a id="u-68b1cbbd97"></a>L69 | 函数 | `signed(label, n)` | 拼出“名称 +n”或“名称 −n”。 | ← [`TEXTS.hp`](#u-a20a588f55) [`TEXTS.hpPct`](#u-d7050b4938) [`TEXTS.supply`](#u-7b9a68d7a1) [`TEXTS.maxHp`](#u-36435078b0) |
| <a id="u-28e89afd6e"></a>L71–84 | const | `TEXTS` 键：`hp` `hpPct` `supply` `maxHp` `relic` `card` `noise` `removeNoise` `refineRandom` `remove` `refine` `copy` | 每种效果的得失说明。 |  |
| <a id="u-a20a588f55"></a>L72 | 函数 | ↳ `TEXTS.hp(fx)` | 生命增减的说明。 | → [`signed`](#u-68b1cbbd97) |
| <a id="u-d7050b4938"></a>L73 | 函数 | ↳ `TEXTS.hpPct(fx, run)` | 按比例增减生命的说明，有局面时换算成实际点数。 | → [`signed`](#u-68b1cbbd97) [`percent`](#u-b27634f8cf) |
| <a id="u-7b9a68d7a1"></a>L74 | 函数 | ↳ `TEXTS.supply(fx)` | 补给增减的说明。 | → [`signed`](#u-68b1cbbd97) |
| <a id="u-36435078b0"></a>L75 | 函数 | ↳ `TEXTS.maxHp(fx)` | 生命上限增减的说明。 | → [`signed`](#u-68b1cbbd97) |
| <a id="u-30185d8a83"></a>L76 | 函数 | ↳ `TEXTS.relic()` | 得到收藏品的说明。 |  |
| <a id="u-4a0727b8bf"></a>L77 | 函数 | ↳ `TEXTS.card(fx)` | 得到牌的说明，区分是否难得。 |  |
| <a id="u-cd9d78c99f"></a>L78 | 函数 | ↳ `TEXTS.noise(fx)` | 混入杂音的说明。 |  |
| <a id="u-344657e481"></a>L79 | 函数 | ↳ `TEXTS.removeNoise()` | 清除杂音的说明。 |  |
| <a id="u-a29b11abc0"></a>L80 | 函数 | ↳ `TEXTS.refineRandom(fx)` | 随机精修的说明。 |  |
| <a id="u-11b2159129"></a>L81 | 函数 | ↳ `TEXTS.remove()` | 移除牌的说明。 |  |
| <a id="u-d9c4dcfa3d"></a>L82 | 函数 | ↳ `TEXTS.refine()` | 精修牌的说明。 |  |
| <a id="u-be560f7743"></a>L83 | 函数 | ↳ `TEXTS.copy()` | 复制牌的说明。 |  |
| <a id="u-aba4ec6375"></a>L87 | 函数 | `effectTexts(list, run = null)` | 把一组效果变成得失说明列表。 | ← [`relicView`](#u-1853d08b4f) [`optionView`](#u-7cf66236eb) |
| <a id="u-d36e36ac53"></a>L87 | 回调 | ↳ `list.map(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |

### `app/expedition/engine/run.js` <a id="f-6cbced2037"></a>

> 整局流程：开局、走节点、战斗奖励、行商、休整、际遇和结束；引擎对外的入口。

- 类型 js · 267 行 · 9,144 字节 · blob `5404388c6c` · 解析：acorn (module) · 索引单元 62
- 被引用：[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/store.js`](#f-c3196939e1)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)、[`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9)
- 引用：[`app/errors.js`](#f-e9332ddcda)、[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/depths.js`](#f-1b49fec616)、[`app/expedition/content/enemies-normal.js`](#f-28cb458892)、[`app/expedition/content/enemies-strong.js`](#f-299e3d7e64)、[`app/expedition/content/events.js`](#f-8a80339ccd)、[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/event.js`](#f-8f74f87df4)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/map.js`](#f-1023a5afa1)、[`app/expedition/engine/rng.js`](#f-dc88c14d12)、[`app/expedition/engine/run-effects.js`](#f-71544aec75)、[`app/expedition/engine/score.js`](#f-d5bbcdb302)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-c35aac2fba"></a>L5 | `../../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-f018e1f2d4"></a>L6 | `../content/balance.js` | `ACT_HEAL, REST_HEAL, SUPPLY` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-c2c34c21db"></a>L7 | `../content/depths.js` | `depthMods` | [`app/expedition/content/depths.js`](#f-1b49fec616) |
| <a id="u-c73bdd9207"></a>L8 | `../content/enemies-normal.js` | `ENCOUNTERS` | [`app/expedition/content/enemies-normal.js`](#f-28cb458892) |
| <a id="u-9deb122c39"></a>L9 | `../content/enemies-strong.js` | `BOSS_BY_ACT, ELITES_BY_ACT` | [`app/expedition/content/enemies-strong.js`](#f-299e3d7e64) |
| <a id="u-e851f5ce0a"></a>L10 | `../content/events.js` | `EVENTS` | [`app/expedition/content/events.js`](#f-8a80339ccd) |
| <a id="u-308bc6258a"></a>L11 | `./battle.js` | `endTurn, playCard, startBattle` | [`app/expedition/engine/battle.js`](#f-5e647e68cc) |
| <a id="u-07fb92c3c8"></a>L12 | `./event.js` | `chooseOption, leaveEvent` | [`app/expedition/engine/event.js`](#f-8f74f87df4) |
| <a id="u-023cb66159"></a>L13 | `./loot.js` | `gainCard, gainRelic, openShop, priceOf, removePrice, rollCards, rollRelics` | [`app/expedition/engine/loot.js`](#f-b70a5bb962) |
| <a id="u-02d92eebb3"></a>L14 | `./map.js` | `createMap, nextNodes` | [`app/expedition/engine/map.js`](#f-1023a5afa1) |
| <a id="u-9f04535df3"></a>L15 | `./run-effects.js` | `changeHp, changeSupply, refinable, refineCard, removeCard` | [`app/expedition/engine/run-effects.js`](#f-71544aec75) |
| <a id="u-8767581876"></a>L16 | `./rng.js` | `pickOne, randomInt` | [`app/expedition/engine/rng.js`](#f-dc88c14d12) |
| <a id="u-f105924eb0"></a>L17 | `./score.js` | `scoreOf` | [`app/expedition/engine/score.js`](#f-d5bbcdb302) |
| <a id="u-4e3f6a664f"></a>L18 | `./squad.js` | `bonusesOf, squadCards, squadHp, squadSupply` | [`app/expedition/engine/squad.js`](#f-6050f11ec3) |
| <a id="u-87475618ee"></a>L19 | `./values.js` | `modOf` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`ACTS`](#u-d6f49c6849)、[`createRun`](#u-f4a8ecb483)、[`finishRun`](#u-b594709117)、[`restAmount`](#u-dc90518d6a)、[`perform`](#u-9f6bfb6fa9)、[`step`](#u-e12a502d6f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d6f49c6849"></a>L21 | const | `ACTS` | 一局有几层（3）。 |  |
| <a id="u-f4a8ecb483"></a>L24–54 | 函数 | `createRun({ runId, seed, depth, squad, guests })` | 按队伍、深度和种子建一局：算生命和补给、发初始牌组、生成第一层路线。 | → [`bonusesOf`](#u-606d30f3c0) [`squadHp`](#u-780631d0e6) [`squadSupply`](#u-bb9b1b1a92) [`depthMods`](#u-04aaf0f463) [`squadCards`](#u-4d0df47137) [`gainCard`](#u-12811fe3b8) …+1<br>← [`startRun`](#u-6c4c3dde81) [`play`](10-deploy-meta.md#u-9da5334090) [`newRun`](10-deploy-meta.md#u-0cb7f86f25) [`BLANK`](10-deploy-meta.md#u-4e7a36f64c) [`playRun`](10-deploy-meta.md#u-c717315a36) |
| <a id="u-14f66c62f6"></a>L35 | 回调 | ↳ `bonusesOf(squad).map(fn) callback(bonus)` | （内联小回调） |  |
| <a id="u-b594709117"></a>L56–64 | 函数 | `finishRun(run, outcome, events)` | 结束一局：清掉当前画面的数据，算好分数。 | → [`scoreOf`](#u-a4a03b1e5b)<br>← [`afterBattle`](#u-9c0a4c4b85) [`ACTIONS.event.choose`](#u-c78fe36c49) [`perform`](#u-9f6bfb6fa9) |
| <a id="u-501f0dd7ca"></a>L66–68 | 函数 | `toMap(run)` | 回到选路线的画面。 | ← [`closeReward`](#u-a77bf83ae1) [`ACTIONS.shop.leave`](#u-95b3c9643c) [`ACTIONS.rest.rest`](#u-19c040d4c5) [`ACTIONS.rest.refine`](#u-fa243cb8c1) [`ACTIONS.event.leave`](#u-f7253a1960) |
| <a id="u-e6896e5c63"></a>L71–76 | 函数 | `unseen(run, kind, list, idOf)` | 从候选里挑一个这局没见过的，都见过了就不限。 | → [`pickOne`](#u-cb85258a6e)<br>← [`ENTER.battle`](#u-0b75e66588) [`ENTER.elite`](#u-d00d54b5f0) [`ENTER.event`](#u-69de8adcd6) |
| <a id="u-3690801655"></a>L72 | 回调 | ↳ `list.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-18582afb7d"></a>L78–91 | const | `ENTER` 键：`battle` `elite` `boss` `shop` `rest` `event` | 走进每种节点时要做的事。 |  |
| <a id="u-0b75e66588"></a>L79–83 | 函数 | ↳ `ENTER.battle(run, events)` | 作战：该层第一场用简单组合，之后用较难的。 | → [`startBattle`](#u-e75b1f989b) [`unseen`](#u-e6896e5c63) |
| <a id="u-5ff5415f79"></a>L81 | 回调 | 　↳ `run.map.path.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-a6bf60d430"></a>L81 | 回调 | 　　↳ `run.map.nodes.find(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fad4f43568"></a>L82 | 回调 | 　↳ `unseen(run) callback(ids)` | （内联小回调） |  |
| <a id="u-d00d54b5f0"></a>L84 | 函数 | ↳ `ENTER.elite(run, events)` | 强敌：从该层两种里挑没见过的开战。 | → [`startBattle`](#u-e75b1f989b) [`unseen`](#u-e6896e5c63) |
| <a id="u-641bd2fa0d"></a>L84 | 回调 | 　↳ `unseen(run) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8e064eda0d"></a>L85 | 函数 | ↳ `ENTER.boss(run, events)` | 开始该层的首领战。 | → [`startBattle`](#u-e75b1f989b) |
| <a id="u-8f566af232"></a>L86 | 函数 | ↳ `ENTER.shop(run)` | 走进行商时生成这一家的货。 | → [`openShop`](#u-e74572ec28) |
| <a id="u-d2a8fd700c"></a>L87 | 函数 | ↳ `ENTER.rest()` | 休整不用准备。 |  |
| <a id="u-69de8adcd6"></a>L88–90 | 函数 | ↳ `ENTER.event(run)` | 挑一个没见过的际遇。 | → [`unseen`](#u-e6896e5c63) |
| <a id="u-70838a0f8a"></a>L89 | 回调 | 　↳ `unseen(run) callback(event)` | （内联小回调） |  |
| <a id="u-786d0236e3"></a>L93–103 | 函数 | `move(run, { node: id }, events)` | 走到相邻节点，记下路径并进入对应画面。 | → [`nextNodes`](#u-c2ff3bb974) [`HttpError`](#u-3d8d4af116) |
| <a id="u-9a4a29d74b"></a>L94 | 回调 | ↳ `run.map.nodes.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9c0a4c4b85"></a>L106–132 | 函数 | `afterBattle(run, events)` | 战斗分出胜负后：输了或打穿第三层就结束，否则发补给、收藏品并摆出选牌。 | → [`finishRun`](#u-b594709117) [`randomInt`](#u-89bfce2431) [`modOf`](#u-f946ff237f) [`changeSupply`](#u-030afb4d57) [`rollRelics`](#u-bc3059de7f) [`gainRelic`](#u-d545e46a4b) …+1<br>← [`ACTIONS.battle.play`](#u-fab6256744) [`ACTIONS.battle.end_turn`](#u-55ada0f102) |
| <a id="u-a77bf83ae1"></a>L135–145 | 函数 | `closeReward(run, events)` | 奖励处理完回到地图；击败首领则进入下一层并回复生命。 | → [`toMap`](#u-501f0dd7ca) [`createMap`](#u-4393881025) [`depthMods`](#u-04aaf0f463) [`changeHp`](#u-75ef80a654)<br>← [`ACTIONS.reward.take_card`](#u-ad3f747dee) [`ACTIONS.reward.skip_card`](#u-1f7e6589dc) [`ACTIONS.reward.take_relic`](#u-48f5ac281e) [`ACTIONS.reward.skip_relic`](#u-e34dd648c7) |
| <a id="u-79c9d71569"></a>L147–151 | 函数 | `choice(list, index, message)` | 按下标取一项，下标不对就报错。 | → [`HttpError`](#u-3d8d4af116)<br>← [`buy`](#u-932492f40b) [`ACTIONS.reward.take_card`](#u-ad3f747dee) [`ACTIONS.reward.take_relic`](#u-48f5ac281e) |
| <a id="u-1c60fbbc83"></a>L153–157 | 函数 | `deckCard(run, uid, test = () => true)` | 按编号从牌组取一张牌，不存在或不符合条件就报错。 | → [`HttpError`](#u-3d8d4af116)<br>← [`ACTIONS.shop.buy_remove`](#u-b0b4b1be55) [`ACTIONS.rest.refine`](#u-fa243cb8c1) |
| <a id="u-3261559e06"></a>L153 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-8e892eb479"></a>L154 | 回调 | ↳ `run.deck.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-5395898ba5"></a>L159–162 | 函数 | `pay(run, price, events)` | 扣补给，不够就报错。 | → [`HttpError`](#u-3d8d4af116) [`changeSupply`](#u-030afb4d57)<br>← [`buy`](#u-932492f40b) [`ACTIONS.shop.buy_remove`](#u-b0b4b1be55) |
| <a id="u-932492f40b"></a>L164–171 | 函数 | `buy(run, kind, index, events)` | 在行商买牌或收藏品。 | → [`choice`](#u-79c9d71569) [`HttpError`](#u-3d8d4af116) [`pay`](#u-5395898ba5) [`priceOf`](#u-7fa21abc59) [`gainCard`](#u-12811fe3b8) [`gainRelic`](#u-d545e46a4b)<br>← [`ACTIONS.shop.buy_card`](#u-195fd73a91) [`ACTIONS.shop.buy_relic`](#u-f4ec7c5d49) |
| <a id="u-c32f5b7f8e"></a>L174–243 | const | `ACTIONS` 键：`map` `battle` `reward` `shop` `rest` `event` `over` | 每个画面允许的动作和处理函数。 |  |
| <a id="u-fab6256744"></a>L177–180 | 函数 | ↳ `ACTIONS.battle.play(run, action, events)` | 出牌，然后检查战斗是否结束。 | → [`playCard`](#u-fa76fc1641) [`afterBattle`](#u-9c0a4c4b85) |
| <a id="u-55ada0f102"></a>L181–184 | 函数 | ↳ `ACTIONS.battle.end_turn(run, action, events)` | 结束回合，然后检查战斗是否结束。 | → [`endTurn`](#u-512bb486fe) [`afterBattle`](#u-9c0a4c4b85) |
| <a id="u-ad3f747dee"></a>L187–191 | 函数 | ↳ `ACTIONS.reward.take_card(run, { index }, events)` | 从奖励里拿一张牌。 | → [`gainCard`](#u-12811fe3b8) [`choice`](#u-79c9d71569) [`closeReward`](#u-a77bf83ae1) |
| <a id="u-1f7e6589dc"></a>L192–195 | 函数 | ↳ `ACTIONS.reward.skip_card(run, action, events)` | 放弃这次的选牌，牌组不变。 | → [`closeReward`](#u-a77bf83ae1) |
| <a id="u-48f5ac281e"></a>L196–200 | 函数 | ↳ `ACTIONS.reward.take_relic(run, { index }, events)` | 从首领奖励里拿一件收藏品。 | → [`gainRelic`](#u-d545e46a4b) [`choice`](#u-79c9d71569) [`closeReward`](#u-a77bf83ae1) |
| <a id="u-e34dd648c7"></a>L201–204 | 函数 | ↳ `ACTIONS.reward.skip_relic(run, action, events)` | 不拿收藏品。 | → [`closeReward`](#u-a77bf83ae1) |
| <a id="u-195fd73a91"></a>L207 | 函数 | ↳ `ACTIONS.shop.buy_card(run, { index }, events)` | 花补给买下一张牌加入牌组。 | → [`buy`](#u-932492f40b) |
| <a id="u-f4ec7c5d49"></a>L208 | 函数 | ↳ `ACTIONS.shop.buy_relic(run, { index }, events)` | 买一件收藏品。 | → [`buy`](#u-932492f40b) |
| <a id="u-b0b4b1be55"></a>L209–216 | 函数 | ↳ `ACTIONS.shop.buy_remove(run, { uid }, events)` | 花补给删一张牌，每个行商限一次。 | → [`HttpError`](#u-3d8d4af116) [`deckCard`](#u-1c60fbbc83) [`pay`](#u-5395898ba5) [`removePrice`](#u-afdaf4e12c) [`removeCard`](#u-f233f50f66) |
| <a id="u-95b3c9643c"></a>L217–220 | 函数 | ↳ `ACTIONS.shop.leave(run)` | 离开行商，清掉货架并回到地图。 | → [`toMap`](#u-501f0dd7ca) |
| <a id="u-19c040d4c5"></a>L223–226 | 函数 | ↳ `ACTIONS.rest.rest(run, action, events)` | 休整回复生命。 | → [`changeHp`](#u-75ef80a654) [`restAmount`](#u-dc90518d6a) [`toMap`](#u-501f0dd7ca) |
| <a id="u-fa243cb8c1"></a>L227–230 | 函数 | ↳ `ACTIONS.rest.refine(run, { uid }, events)` | 休整精修一张牌。 | → [`refineCard`](#u-4ded307d1b) [`deckCard`](#u-1c60fbbc83) [`toMap`](#u-501f0dd7ca) |
| <a id="u-c78fe36c49"></a>L233–236 | 函数 | ↳ `ACTIONS.event.choose(run, action, events)` | 选择际遇选项，生命归零则这一局结束。 | → [`chooseOption`](#u-015f5151c3) [`finishRun`](#u-b594709117) |
| <a id="u-f7253a1960"></a>L237–240 | 函数 | ↳ `ACTIONS.event.leave(run)` | 选完之后离开际遇，回到地图。 | → [`leaveEvent`](#u-b55b8fdc9e) [`toMap`](#u-501f0dd7ca) |
| <a id="u-dc90518d6a"></a>L245 | 函数 | `restAmount(run)` | 休整能回复多少生命，算上深度和收藏品，至少 5%。 | → [`depthMods`](#u-04aaf0f463) [`modOf`](#u-f946ff237f)<br>← [`ACTIONS.rest.rest`](#u-19c040d4c5) [`publicRun`](#u-23c76df20d) [`checked.backpack`](10-deploy-meta.md#u-32e35c4e61) [`checked.lunchbox`](10-deploy-meta.md#u-b4f677a5ab) |
| <a id="u-9f6bfb6fa9"></a>L248–259 | 函数 | `perform(run, action)` | 执行一个动作，直接改局面并返回事件；`abandon` 在任何画面都行。 | → [`HttpError`](#u-3d8d4af116) [`finishRun`](#u-b594709117)<br>← [`step`](#u-e12a502d6f) [`act`](#u-a156ac379c) [`test('休整二选一；行商买牌、买收藏品、删牌，补给不够就买不了')`](10-deploy-meta.md#u-ab2a820843) [`test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层')`](10-deploy-meta.md#u-0036a52844) [`win`](10-deploy-meta.md#u-f8110fc46b) [`test('际遇：每个选项都能选，补给和牌的条件挡得住，选完才能走')`](10-deploy-meta.md#u-174f8fed79) …+2 |
| <a id="u-e12a502d6f"></a>L262–266 | 函数 | `step(run, action)` | `perform` 的安全版本：先复制再执行，不动原局面。 | → [`perform`](#u-9f6bfb6fa9)<br>← [`test('只能走相邻的节点；画面不对的动作会被挡下')`](10-deploy-meta.md#u-2468ddb39a) |

### `app/expedition/engine/score.js` <a id="f-d5bbcdb302"></a>

> 一局结束时按进度和深度计分，并把分数换算成缘元。

- 类型 js · 28 行 · 1,564 字节 · blob `c2f94b8db0` · 解析：acorn (module) · 索引单元 5
- 被引用：[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/store.js`](#f-c3196939e1)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)
- 引用：[`app/expedition/content/balance.js`](#f-d1490a89ef)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4a350aee68"></a>L2 | `../content/balance.js` | `REWARD, SCORE` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |

**导出**：[`scoreOf`](#u-a4a03b1e5b)、[`coinsOf`](#u-e14d3bd63b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a4a03b1e5b"></a>L5–22 | 函数 | `scoreOf(run, outcome)` | 按节点、胜场、通关和剩余生命算分，再乘深度倍率，附逐条明细。 | ← [`finishRun`](#u-b594709117) [`test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120')`](10-deploy-meta.md#u-7902c6acf0) |
| <a id="u-ec6a8fc85d"></a>L20 | 回调 | ↳ `lines.reduce(fn) callback(sum, line)` | （内联小回调） |  |
| <a id="u-b3c0e20a1f"></a>L21 | 回调 | ↳ `lines.filter(fn) callback(line)` | （内联小回调） |  |
| <a id="u-e14d3bd63b"></a>L25–28 | 函数 | `coinsOf(run, score)` | 分数换成缘元，封顶；胜场不够返回 0。 | ← [`settleRun`](#u-c34af1ade6) [`test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120')`](10-deploy-meta.md#u-7902c6acf0) |

### `app/expedition/engine/squad.js` <a id="f-6050f11ec3"></a>

> 组队：队员数据、队伍加成、生命、补给和初始牌组。

- 类型 js · 50 行 · 2,310 字节 · blob `7d84b52912` · 解析：acorn (module) · 索引单元 21
- 被引用：[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)、[`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9)
- 引用：[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/keywords.js`](#f-f02e1cb421)、[`app/expedition/content/squads.js`](#f-3777fedaa6)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-db933c17eb"></a>L2 | `../content/balance.js` | `hpOf, powerOf` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-57c0dbd730"></a>L3 | `../content/cards.js` | `startingCards` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-bb904cfea2"></a>L4 | `../content/keywords.js` | `PROFESSIONS, TEAMS` | [`app/expedition/content/keywords.js`](#f-f02e1cb421) |
| <a id="u-7267a41a44"></a>L5 | `../content/squads.js` | `PROFESSION_BONUS, TEAM_BONUS` | [`app/expedition/content/squads.js`](#f-3777fedaa6) |

**导出**：[`SQUAD_SIZE`](#u-0615a674c1)、[`memberOf`](#u-74bc9572d4)、[`bonusesOf`](#u-606d30f3c0)、[`bonusTriggers`](#u-5f470503c6)、[`squadHp`](#u-780631d0e6)、[`squadSupply`](#u-bb9b1b1a92)、[`squadCards`](#u-4d0df47137)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0615a674c1"></a>L7 | const | `SQUAD_SIZE` | 一队几位干员（4）。 |  |
| <a id="u-74bc9572d4"></a>L10–15 | 函数 | `memberOf(card, borrowed = false)` | 把目录里的卡变成队员，大隐藏按精二算强度。 | → [`hpOf`](#u-68c3f760e7) [`powerOf`](#u-d62e98c822)<br>← [`rollCard`](#u-8cff7928bc) [`openShop`](#u-e74572ec28) [`brief`](#u-e79cde94c7) [`checkSquad`](#u-552fda97c5) [`newRun`](10-deploy-meta.md#u-0cb7f86f25) [`SQUAD`](10-deploy-meta.md#u-c9cef93984) …+1 |
| <a id="u-dee5011907"></a>L17–21 | 函数 | `countBy(squad, field)` | 按某个字段数人数，只留 2 位以上的。 | ← [`bonusesOf`](#u-606d30f3c0) |
| <a id="u-57f0d34a22"></a>L20 | 回调 | ↳ `[...counts].filter(fn) callback([value, count])` | （内联小回调） |  |
| <a id="u-606d30f3c0"></a>L24–34 | 函数 | `bonusesOf(squad)` | 这支队伍生效的职业和阵营加成。 | → [`countBy`](#u-dee5011907)<br>← [`createRun`](#u-f4a8ecb483) [`squadHp`](#u-780631d0e6) [`squadSupply`](#u-bb9b1b1a92) [`publicRun`](#u-23c76df20d) [`previewSquad`](#u-d73ac65604) |
| <a id="u-aa895e378c"></a>L25–28 | 回调 | ↳ `countBy(squad, 'profession').map(fn) callback([job, count])` | 生成一条职业加成，3 位以上用第二档。 |  |
| <a id="u-2300e99b86"></a>L29–32 | 回调 | ↳ `countBy(squad, 'team').map(fn) callback([team, count])` | 生成一条阵营加成，3 位以上用第二档。 |  |
| <a id="u-5f470503c6"></a>L37–42 | 函数 | `bonusTriggers(run)` | 取出战斗里会触发的职业加成，阵营加成不在战斗里触发。 | ← [`fire`](#u-f9e4ca518e) |
| <a id="u-36ef3978f3"></a>L38–41 | 回调 | ↳ `run.bonuses.flatMap(fn) callback(id)` | 按加成代号取触发效果，阵营加成跳过。 |  |
| <a id="u-780631d0e6"></a>L44–45 | 函数 | `squadHp(squad)` | 队伍生命：四位干员之和加阵营加成。 | → [`bonusesOf`](#u-606d30f3c0)<br>← [`createRun`](#u-f4a8ecb483) [`previewSquad`](#u-d73ac65604) |
| <a id="u-b76a1e363e"></a>L44 | 回调 | ↳ `squad.reduce(fn) callback(sum, member)` | （内联小回调） |  |
| <a id="u-050d6e7b3c"></a>L45 | 回调 | ↳ `bonusesOf(squad).reduce(fn) callback(sum, bonus)` | （内联小回调） |  |
| <a id="u-bb9b1b1a92"></a>L47 | 函数 | `squadSupply(squad)` | 阵营加成给的开局补给。 | → [`bonusesOf`](#u-606d30f3c0)<br>← [`createRun`](#u-f4a8ecb483) [`previewSquad`](#u-d73ac65604) |
| <a id="u-3ea4d26bcd"></a>L47 | 回调 | ↳ `bonusesOf(squad).reduce(fn) callback(sum, bonus)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4d0df47137"></a>L50 | 函数 | `squadCards(squad)` | 初始牌组：每位干员三张，带上干员强度。 | → [`startingCards`](#u-3b3afc1ec4)<br>← [`createRun`](#u-f4a8ecb483) [`previewSquad`](#u-d73ac65604) |
| <a id="u-724b14b968"></a>L50 | 回调 | ↳ `squad.flatMap(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9140c01af5"></a>L50 | 回调 | 　↳ `startingCards(member).map(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |

### `app/expedition/engine/text.js` <a id="f-278ebd6f9b"></a>

> 由效果数据生成的文字：整句说明，以及小牌面上带代价、条件、持续和对象的要点。

- 类型 js · 195 行 · 8,616 字节 · blob `030e48fdbe` · 解析：acorn (module) · 索引单元 60
- 被引用：[`app/expedition/engine/view.js`](#f-f7631add98)、[`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)
- 引用：[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/keywords.js`](#f-f02e1cb421)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3a062e2c77"></a>L5 | `../content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-4e67ff6d9e"></a>L6 | `../content/keywords.js` | `STATUSES` | [`app/expedition/content/keywords.js`](#f-f02e1cb421) |
| <a id="u-d526ccf41a"></a>L7 | `./values.js` | `CONDITIONS, COUNTS, finalHit, scaled, val` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`triggerParts`](#u-26f3adfd47)、[`finish`](#u-4835c1cbc4)、[`plain`](#u-aef6ab1f32)、[`cardParts`](#u-6e66dbc676)、[`triggerText`](#u-dd91040eda)、[`briefOf`](#u-e99a5a37b5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9c84533075"></a>L9 | 函数 | `number(n, base = n)` | 文字里的一个数字片段，带基础值供前端变色。 | ← [`perText`](#u-c91f976217) [`WRITERS.hit`](#u-835f133e23) [`WRITERS.block`](#u-1a6dbf5bc1) [`WRITERS.heal`](#u-e01a5c1f03) [`WRITERS.lose`](#u-82bf162c44) [`WRITERS.status`](#u-acf0821e1f) …+5 |
| <a id="u-4e3202c1ee"></a>L12–17 | 函数 | `whom(env, to = 'foe')` | 目标的称呼；敌人的机制里对手写成“我方”。 | ← [`WRITERS.lose`](#u-82bf162c44) [`WRITERS.status`](#u-acf0821e1f) [`WRITERS.burst`](#u-80e8dc61e2) |
| <a id="u-c91f976217"></a>L19–25 | 函数 | `perText(env, per, unit)` | 随局面增加的那部分说明。 | → [`val`](#u-0ab373c010) [`number`](#u-9c84533075)<br>← [`WRITERS.hit`](#u-835f133e23) [`WRITERS.block`](#u-1a6dbf5bc1) |
| <a id="u-80bb2e3d80"></a>L27–57 | const | `WRITERS` 键：`hit` `block` `heal` `lose` `status` `draw` `energy` `cleanse` `burst` `toss` `add` `aura` | 每种战斗效果怎么写成文字。 |  |
| <a id="u-835f133e23"></a>L28–39 | 函数 | ↳ `WRITERS.hit(env, fx)` | 攻击的说明；给了当前局面时伤害按攻势和虚弱算好。 | → [`scaled`](#u-b2efc63187) [`finalHit`](#u-19aff19d30) [`val`](#u-0ab373c010) [`number`](#u-9c84533075) [`perText`](#u-c91f976217) |
| <a id="u-1a6dbf5bc1"></a>L40 | 函数 | ↳ `WRITERS.block(env, fx)` | 护盾的说明。 | → [`number`](#u-9c84533075) [`scaled`](#u-b2efc63187) [`perText`](#u-c91f976217) |
| <a id="u-e01a5c1f03"></a>L41 | 函数 | ↳ `WRITERS.heal(env, fx)` | 回复的说明。 | → [`number`](#u-9c84533075) [`scaled`](#u-b2efc63187) |
| <a id="u-82bf162c44"></a>L42 | 函数 | ↳ `WRITERS.lose(env, fx)` | 失去生命的说明。 | → [`whom`](#u-4e3202c1ee) [`number`](#u-9c84533075) [`val`](#u-0ab373c010) |
| <a id="u-acf0821e1f"></a>L43–49 | 函数 | ↳ `WRITERS.status(env, fx)` | 获得或施加状态的说明。 | → [`whom`](#u-4e3202c1ee) [`number`](#u-9c84533075) [`val`](#u-0ab373c010) |
| <a id="u-a6395dcd51"></a>L50 | 函数 | ↳ `WRITERS.draw(env, fx)` | 抽牌的说明。 | → [`number`](#u-9c84533075) [`val`](#u-0ab373c010) |
| <a id="u-80a77d6d7a"></a>L51 | 函数 | ↳ `WRITERS.energy(env, fx)` | 获得费用的说明。 | → [`number`](#u-9c84533075) [`val`](#u-0ab373c010) |
| <a id="u-2a2df80288"></a>L52 | 函数 | ↳ `WRITERS.cleanse()` | 清除减益的说明。 |  |
| <a id="u-80e8dc61e2"></a>L53 | 函数 | ↳ `WRITERS.burst(env, fx)` | 立刻结算灼燃的说明。 | → [`whom`](#u-4e3202c1ee) |
| <a id="u-226a93e7de"></a>L54 | 函数 | ↳ `WRITERS.toss(env)` | 弃掉或消耗手牌的说明。 | → [`number`](#u-9c84533075) |
| <a id="u-20e14feb61"></a>L55 | 函数 | ↳ `WRITERS.add(env, fx)` | 塞入杂音的说明。 | → [`number`](#u-9c84533075) |
| <a id="u-d8bd4196c1"></a>L56 | 函数 | ↳ `WRITERS.aura(env, fx)` | 持续效果的说明，写法同触发。 | → [`triggerParts`](#u-26f3adfd47) |
| <a id="u-4659f112d0"></a>L59–74 | const | `TIMES` 键：`battleStart` `turnStart` `turnEnd` `roundEnd` `battleEnd` `play` `playAttack` `playSkill` `discard` `exhaust` `shuffle` `kill` … | 每个触发时机的文字。 |  |
| <a id="u-30c7eaaf28"></a>L75–81 | const | `EVERY` 键：`turnStart` `roundEnd` `play` `playAttack` `playSkill` | 每几次触发一次的时机文字。 |  |
| <a id="u-1a92d72b98"></a>L76 | 函数 | ↳ `EVERY.turnStart(n)` | “每 n 回合”。 |  |
| <a id="u-3ad49847fb"></a>L77 | 函数 | ↳ `EVERY.roundEnd(n)` | “每 n 回合”。 |  |
| <a id="u-5d7c74501a"></a>L78 | 函数 | ↳ `EVERY.play(n)` | “每打出 n 张牌”。 |  |
| <a id="u-378b4f6789"></a>L79 | 函数 | ↳ `EVERY.playAttack(n)` | “每打出 n 张攻击牌”。 |  |
| <a id="u-c46d0b261e"></a>L80 | 函数 | ↳ `EVERY.playSkill(n)` | “每打出 n 张技巧牌”。 |  |
| <a id="u-e1de26d60b"></a>L84–95 | 函数 | `joined(env, list)` | 把几条效果连成句子，持续效果和带条件的单独成句。 | ← [`triggerParts`](#u-26f3adfd47) [`cardParts`](#u-6e66dbc676) |
| <a id="u-4d7f61e362"></a>L85–94 | 回调 | ↳ `list.flatMap(fn) callback(fx, index)` | 写一条效果，并决定和上一条之间用逗号还是句号、条件要不要重说。 |  |
| <a id="u-26f3adfd47"></a>L98–107 | 函数 | `triggerParts(env, trigger)` | 触发类效果的说明：时机、条件、效果和每回合次数。 | → [`val`](#u-0ab373c010) [`number`](#u-9c84533075) [`joined`](#u-e1de26d60b)<br>← [`WRITERS.aura`](#u-d8bd4196c1) [`triggerText`](#u-dd91040eda) |
| <a id="u-4835c1cbc4"></a>L110–117 | 函数 | `finish(parts)` | 合并相邻文字并补上句号。 | ← [`cardParts`](#u-6e66dbc676) [`triggerText`](#u-dd91040eda) |
| <a id="u-aef6ab1f32"></a>L119 | 函数 | `plain(parts)` | 把片段拼成纯文字。 | ← [`triggerText`](#u-dd91040eda) [`cardView`](#u-932762c90a) [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](10-deploy-meta.md#u-ddd1f8a026) |
| <a id="u-e7b3eda0f1"></a>L119 | 回调 | ↳ `parts.map(fn) callback(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6e66dbc676"></a>L122–127 | 函数 | `cardParts(card, live = null)` | 一张牌的说明片段；传入当前局面时数字按攻势和虚弱算好。 | → [`finish`](#u-4835c1cbc4) [`joined`](#u-e1de26d60b)<br>← [`cardView`](#u-932762c90a) [`handView`](#u-85943045ab) [`test('每张牌打出后发生的，和说明写的一样（原版和精修）')`](10-deploy-meta.md#u-ddd1f8a026) |
| <a id="u-dd91040eda"></a>L129 | 函数 | `triggerText(trigger, env = {})` | 触发类效果的纯文字说明。 | → [`plain`](#u-aef6ab1f32) [`finish`](#u-4835c1cbc4) [`triggerParts`](#u-26f3adfd47)<br>← [`relicView`](#u-1853d08b4f) [`bonusView`](#u-9e3761e790) [`enemyView`](#u-53505360d5) [`battleView`](#u-21d47808a9) [`effectsAfter`](10-deploy-meta.md#u-baa944f65e) [`test('持续牌：到了时机就触发，效果和说明一样')`](10-deploy-meta.md#u-f643d6b737) …+1 |
| <a id="u-8d9cc617ee"></a>L131 | 注释 | `---------- 小牌面的要点 ----------` |  |  |
| <a id="u-427b5f8d6a"></a>L138 | const | `SCOPE` 键：`foes` `random` | 对全体、对随机一名时写在数字旁的两个字。 |  |
| <a id="u-a63edf7bf2"></a>L139 | 函数 | `scopeOf(fx)` | 一条效果对谁：全体、随机，无视护盾的写穿透，普通单体不写。 | ← [`hitLabel`](#u-7ce8816856) [`BRIEFS.hit`](#u-dad577efce) [`BRIEFS.lose`](#u-c34a73a126) [`BRIEFS.status`](#u-f08b25892c) |
| <a id="u-7ce8816856"></a>L141 | 函数 | `hitLabel(fx)` | 伤害的名称，已经写了对谁时省掉。 | → [`scopeOf`](#u-a63edf7bf2)<br>← [`BRIEFS.hit`](#u-dad577efce) [`BRIEFS.lose`](#u-c34a73a126) |
| <a id="u-61f48b3c04"></a>L143–160 | const | `BRIEFS` 键：`hit` `block` `heal` `lose` `status` `draw` `energy` `cleanse` `burst` `toss` | 每种效果怎么变成一条要点：图标、名称、数值、是不是代价。 |  |
| <a id="u-dad577efce"></a>L144–148 | 函数 | ↳ `BRIEFS.hit(env, fx)` | 伤害要点；传了局面时按攻势和虚弱算好，同时留下牌面原值。 | → [`scaled`](#u-b2efc63187) [`finalHit`](#u-19aff19d30) [`hitLabel`](#u-7ce8816856) [`scopeOf`](#u-a63edf7bf2) [`val`](#u-0ab373c010) |
| <a id="u-3438d78365"></a>L149 | 函数 | ↳ `BRIEFS.block(env, fx)` | 护盾要点，数值跟着干员练度走。 | → [`scaled`](#u-b2efc63187) |
| <a id="u-5218336dbd"></a>L150 | 函数 | ↳ `BRIEFS.heal(env, fx)` | 回复要点，数值跟着干员练度走。 | → [`scaled`](#u-b2efc63187) |
| <a id="u-c34a73a126"></a>L151–153 | 函数 | ↳ `BRIEFS.lose(env, fx)` | 失去生命的要点：自己失去算代价，敌人失去按伤害写。 | → [`val`](#u-0ab373c010) [`hitLabel`](#u-7ce8816856) [`scopeOf`](#u-a63edf7bf2) |
| <a id="u-f08b25892c"></a>L154 | 函数 | ↳ `BRIEFS.status(env, fx)` | 挂状态的要点，对全体或随机时带上对象。 | → [`scopeOf`](#u-a63edf7bf2) [`val`](#u-0ab373c010) |
| <a id="u-716a486676"></a>L155 | 函数 | ↳ `BRIEFS.draw(env, fx)` | 抽牌的要点：图标、名称和张数。 | → [`val`](#u-0ab373c010) |
| <a id="u-1ed428f8cb"></a>L156 | 函数 | ↳ `BRIEFS.energy(env, fx)` | 获得费用的要点：图标、名称和点数。 | → [`val`](#u-0ab373c010) |
| <a id="u-6a942113f9"></a>L157 | 函数 | ↳ `BRIEFS.cleanse()` | 清除减益的要点，没有数字。 |  |
| <a id="u-44b7322c29"></a>L158 | 函数 | ↳ `BRIEFS.burst()` | 立刻结算灼燃的要点，没有数字。 |  |
| <a id="u-242ba97cb3"></a>L159 | 函数 | ↳ `BRIEFS.toss({ pick })` | 弃牌或耗牌的要点，算代价。 |  |
| <a id="u-6baeda9ec0"></a>L163–169 | const | `LEADS` 键：`turnStart` `turnEnd` `playAttack` `heal` `discard` | 持续效果的时机怎么写在要点前面，如每回合、回复时。 |  |
| <a id="u-83e6ed6b39"></a>L164 | 函数 | ↳ `LEADS.turnStart()` | 回合开始触发的，写每回合。 |  |
| <a id="u-48041c21f0"></a>L165 | 函数 | ↳ `LEADS.turnEnd()` | 回合结束触发的，写每回合。 |  |
| <a id="u-6e90a7a0b6"></a>L166 | 函数 | ↳ `LEADS.playAttack(every)` | 每打出几张攻击牌触发的，写出张数。 |  |
| <a id="u-943a1586b8"></a>L167 | 函数 | ↳ `LEADS.heal()` | 回复生命时触发的写法。 |  |
| <a id="u-52eebc3af8"></a>L168 | 函数 | ↳ `LEADS.discard()` | 因效果弃牌时触发的写法。 |  |
| <a id="u-9d2802fc98"></a>L171–174 | 函数 | `item(env, fx, more = {})` | 把一条效果写成完整的要点，补上默认字段；随局面增加的带加号标记。 | ← [`briefOf`](#u-e99a5a37b5) |
| <a id="u-e99a5a37b5"></a>L177–195 | 函数 | `briefOf(card, live = null)` | 一张牌的全部要点，代价排最前；持续效果带时机，条件加成并进前面的数字或单独写若。 | → [`val`](#u-0ab373c010) [`item`](#u-9d2802fc98)<br>← [`cardView`](#u-932762c90a) [`handView`](#u-85943045ab) [`test('小牌面：效果数据里的每一条都有着落，代价排在最前，没有条件的不乱加记号')`](10-deploy-meta.md#u-eb27439bf8) |
| <a id="u-44efca62d4"></a>L185 | 回调 | ↳ `fx.fx.map(fn) callback(inner)` | （内联小回调） |  |
| <a id="u-929f121ea0"></a>L194 | 回调 | ↳ `out.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-7adb7be166"></a>L194 | 回调 | ↳ `out.filter(fn) callback(one)` | （内联小回调） |  |

### `app/expedition/engine/triggers.js` <a id="f-e5794311ec"></a>

> 触发机制：收藏品、队伍加成、持续牌和敌人机制都挂在同一批时机上。

- 类型 js · 64 行 · 2,866 字节 · blob `1dce041333` · 解析：acorn (module) · 索引单元 12
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/effects.js`](#f-91219afc6f)、[`app/expedition/engine/view.js`](#f-f7631add98)
- 引用：[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/enemies.js`](#f-ed556a16a5)、[`app/expedition/content/relics.js`](#f-6473fb1d19)、[`app/expedition/engine/effects.js`](#f-91219afc6f)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-21be02b6ab"></a>L8 | `../content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-9aa5f96cb1"></a>L9 | `../content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](#f-ed556a16a5) |
| <a id="u-2bce2d8249"></a>L10 | `../content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](#f-6473fb1d19) |
| <a id="u-2574a08fec"></a>L11 | `./effects.js` | `runEffects` | [`app/expedition/engine/effects.js`](#f-91219afc6f) |
| <a id="u-bd7c9d2608"></a>L12 | `./squad.js` | `bonusTriggers` | [`app/expedition/engine/squad.js`](#f-6050f11ec3) |
| <a id="u-ea361a072c"></a>L13 | `./values.js` | `alive, CONDITIONS, val` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`passiveOf`](#u-27246283a3)、[`auraDef`](#u-0522a75fa6)、[`fire`](#u-f9e4ca518e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6c7cbc976c"></a>L16 | const | `MAX_DEPTH` | 触发套触发最多几层，防止停不下来。 |  |
| <a id="u-e6f998dc75"></a>L19–35 | 函数 | `ready(ctx, holder, trigger)` | 计数并判断这次是否生效：条件、每几次、每回合上限。 | → [`val`](#u-0ab373c010)<br>← [`attempt`](#u-7704b47667) |
| <a id="u-27246283a3"></a>L37 | 函数 | `passiveOf(enemy)` | 敌人当前阶段的机制，没有返回 null。 | ← [`fire`](#u-f9e4ca518e) [`enemyView`](#u-53505360d5) |
| <a id="u-0522a75fa6"></a>L38 | 函数 | `auraDef(aura)` | 持续牌对应的触发数据。 | ← [`fire`](#u-f9e4ca518e) |
| <a id="u-f9e4ca518e"></a>L40–64 | 函数 | `fire(parent, on)` | 某个时机发生：依次尝试收藏品、队伍加成、持续牌和敌人机制。 | → [`attempt`](#u-7704b47667) [`bonusTriggers`](#u-5f470503c6) [`auraDef`](#u-0522a75fa6) [`alive`](#u-b1fc58fd0c) [`passiveOf`](#u-27246283a3)<br>← [`startTurn`](#u-4ac701f1c1) [`settle`](#u-9e1a5dc7f1) [`playCard`](#u-fa76fc1641) [`enemyPhase`](#u-a048d52e94) [`endTurn`](#u-512bb486fe) [`fall`](#u-102099d94c) …+6 |
| <a id="u-7704b47667"></a>L46–50 | 函数 | ↳ `attempt(holder, trigger, ctx, event)` | 时机和次数都符合时记一条事件并执行效果。 | → [`ready`](#u-e6f998dc75) [`runEffects`](#u-f76544d6d5)<br>← [`fire`](#u-f9e4ca518e) |

### `app/expedition/engine/values.js` <a id="f-962c38c450"></a>

> 数值公式：精修、强度、修正、条件和伤害，结算、预计和说明共用。

- 类型 js · 62 行 · 3,497 字节 · blob `77e5c2ff9f` · 解析：acorn (module) · 索引单元 25
- 被引用：[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/effects.js`](#f-91219afc6f)、[`app/expedition/engine/intent.js`](#f-27a8e20323)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/preview.js`](#f-bfe9a9e0b0)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/text.js`](#f-278ebd6f9b)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710)、[`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c)
- 引用：[`app/expedition/content/relics.js`](#f-6473fb1d19)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-927476a995"></a>L2 | `../content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](#f-6473fb1d19) |

**导出**：[`val`](#u-0ab373c010)、[`scaled`](#u-b2efc63187)、[`modOf`](#u-f946ff237f)、[`stacks`](#u-50384b402e)、[`alive`](#u-b1fc58fd0c)、[`CONDITIONS`](#u-98b3bce1c5)、[`COUNTS`](#u-22622b3258)、[`perBonus`](#u-f78352a71b)、[`baseHit`](#u-dab2cb877c)、[`finalHit`](#u-19aff19d30)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0ab373c010"></a>L5 | 函数 | `val(value, up)` | 按是否精修取数值，单个数表示不变。 | ← [`blockedReason`](#u-40b054ca40) [`playCard`](#u-fa76fc1641) [`statusAmount`](#u-aa11af3e2e) [`OPS.hit`](#u-f96a5525f0) [`OPS.lose`](#u-dbd0d179a6) [`OPS.draw`](#u-16df642661) …+23 |
| <a id="u-b2efc63187"></a>L8 | 函数 | `scaled(value, { up = false, power = 1 })` | 随干员强度浮动后的数值，至少 1。 | → [`val`](#u-0ab373c010)<br>← [`amountOf`](#u-c57c2dfac0) [`partOf`](#u-ecc67b2ca1) [`WRITERS.hit`](#u-835f133e23) [`WRITERS.block`](#u-1a6dbf5bc1) [`WRITERS.heal`](#u-e01a5c1f03) [`BRIEFS.hit`](#u-dad577efce) …+3 |
| <a id="u-f946ff237f"></a>L11–15 | 函数 | `modOf(run, key)` | 所有收藏品某一项常驻修正之和。 | ← [`startTurn`](#u-4ac701f1c1) [`fall`](#u-102099d94c) [`statusAmount`](#u-aa11af3e2e) [`priceOf`](#u-7fa21abc59) [`afterBattle`](#u-9c0a4c4b85) [`restAmount`](#u-dc90518d6a) …+1 |
| <a id="u-50384b402e"></a>L17 | 函数 | `stacks(unit, id)` | 单位身上某种状态的层数，护盾也算。 | ← [`burnTick`](#u-929f72310d) [`regenTick`](#u-e1b0e7c0b7) [`startTurn`](#u-4ac701f1c1) [`enemyAct`](#u-e38ed7eb8a) [`fadeStatuses`](#u-49280a3f03) [`strike`](#u-d01b3a8311) …+7 |
| <a id="u-b1fc58fd0c"></a>L18 | 函数 | `alive(battle)` | 还活着的敌人。 | ← [`forecast`](#u-81862a4bff) [`refreshIntents`](#u-0de9706387) [`settle`](#u-9e1a5dc7f1) [`playCard`](#u-fa76fc1641) [`fadeStatuses`](#u-49280a3f03) [`enemyPhase`](#u-a048d52e94) …+7 |
| <a id="u-cff77feea7"></a>L18 | 回调 | ↳ `battle.enemies.filter(fn) callback(enemy)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2e693aa7ac"></a>L21 | 函数 | `hasBlock(battle, unit)` | 单位有没有护盾；敌人行动中看的是清空之前。 | ← [`CONDITIONS.hasBlock.test`](#u-80c7ec4257) [`CONDITIONS.noBlock.test`](#u-1e3f8d8ce8) |
| <a id="u-98b3bce1c5"></a>L24–32 | const | `CONDITIONS` 键：`firstCard` `foeVulnerable` `foeHalf` `lowHp` `hasBlock` `noBlock` `strongFight` | 条件代号对应的说明和判断。 |  |
| <a id="u-c395541727"></a>L25 | 函数 | ↳ `CONDITIONS.firstCard.test({ battle })` | 本回合还没打过牌。 |  |
| <a id="u-bd26782e7f"></a>L26 | 函数 | ↳ `CONDITIONS.foeVulnerable.test({ target })` | 目标有易伤。 | → [`stacks`](#u-50384b402e) |
| <a id="u-05a9d865b3"></a>L27 | 函数 | ↳ `CONDITIONS.foeHalf.test({ target })` | 目标活着且生命不足一半。 |  |
| <a id="u-9d9b921067"></a>L28 | 函数 | ↳ `CONDITIONS.lowHp.test({ src })` | 出手的单位生命不足一半。 |  |
| <a id="u-80c7ec4257"></a>L29 | 函数 | ↳ `CONDITIONS.hasBlock.test({ battle, src })` | 出手的单位有护盾。 | → [`hasBlock`](#u-2e693aa7ac) |
| <a id="u-1e3f8d8ce8"></a>L30 | 函数 | ↳ `CONDITIONS.noBlock.test({ battle, src })` | 出手的单位没有护盾。 | → [`hasBlock`](#u-2e693aa7ac) |
| <a id="u-fb7d5cc9b1"></a>L31 | 函数 | ↳ `CONDITIONS.strongFight.test({ battle })` | 对手是强敌或首领。 |  |
| <a id="u-22622b3258"></a>L35–41 | const | `COUNTS` 键：`attacks` `foes` `thorns` `turn` `block` | 随局面增加的数值按什么计数。 |  |
| <a id="u-76f0517012"></a>L36 | 函数 | ↳ `COUNTS.attacks.count({ battle })` | 本回合已打出的攻击牌数。 |  |
| <a id="u-3d8b16c681"></a>L37 | 函数 | ↳ `COUNTS.foes.count({ battle })` | 活着的敌人数。 | → [`alive`](#u-b1fc58fd0c) |
| <a id="u-7e2e1f4ae0"></a>L38 | 函数 | ↳ `COUNTS.thorns.count({ src })` | 自己的反击层数。 | → [`stacks`](#u-50384b402e) |
| <a id="u-518c549a1b"></a>L39 | 函数 | ↳ `COUNTS.turn.count({ battle })` | 已经过去的回合数。 |  |
| <a id="u-1d46107517"></a>L40 | 函数 | ↳ `COUNTS.block.count({ src })` | 自己的护盾，按百分比折算。 |  |
| <a id="u-f78352a71b"></a>L43–48 | 函数 | `perBonus(ctx, per)` | 随局面增加的那部分数值。 | → [`val`](#u-0ab373c010)<br>← [`amountOf`](#u-c57c2dfac0) [`baseHit`](#u-dab2cb877c) |
| <a id="u-dab2cb877c"></a>L51–54 | 函数 | `baseHit(ctx, fx)` | 一段攻击的基础伤害；敌人乘层数和深度倍率，玩家乘干员强度。 | → [`val`](#u-0ab373c010) [`scaled`](#u-b2efc63187) [`perBonus`](#u-f78352a71b)<br>← [`strike`](#u-d01b3a8311) [`partOf`](#u-ecc67b2ca1) |
| <a id="u-19aff19d30"></a>L57–62 | 函数 | `finalHit(run, src, target, base)` | 最终伤害：加攻势、算虚弱、算易伤，再去掉小数。 | → [`stacks`](#u-50384b402e) [`modOf`](#u-f946ff237f)<br>← [`strike`](#u-d01b3a8311) [`partOf`](#u-ecc67b2ca1) [`WRITERS.hit`](#u-835f133e23) [`BRIEFS.hit`](#u-dad577efce) |

### `app/expedition/engine/view.js` <a id="f-f7631add98"></a>

> 发给前端的公开局面；不含随机种子、抽牌顺序和没翻开的内容。

- 类型 js · 233 行 · 8,665 字节 · blob `a95b3a0775` · 解析：acorn (module) · 索引单元 64
- 被引用：[`app/expedition/codex.js`](#f-752f4ee66a)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`app/expedition/store.js`](#f-c3196939e1)、[`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442)、[`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)、[`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698)、[`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/enemies.js`](#f-ed556a16a5)、[`app/expedition/content/events.js`](#f-8a80339ccd)、[`app/expedition/content/relics.js`](#f-6473fb1d19)、[`app/expedition/engine/battle.js`](#f-5e647e68cc)、[`app/expedition/engine/event.js`](#f-8f74f87df4)、[`app/expedition/engine/loot.js`](#f-b70a5bb962)、[`app/expedition/engine/map.js`](#f-1023a5afa1)、[`app/expedition/engine/preview.js`](#f-bfe9a9e0b0)、[`app/expedition/engine/run-effects.js`](#f-71544aec75)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/text.js`](#f-278ebd6f9b)、[`app/expedition/engine/triggers.js`](#f-e5794311ec)、[`app/expedition/engine/values.js`](#f-962c38c450)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5049e08a38"></a>L5 | `../../catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-4cf12c07d3"></a>L6 | `../content/balance.js` | `BIND_CAP` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-d8ea5d6df3"></a>L7 | `../content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-3343c67c99"></a>L8 | `../content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](#f-ed556a16a5) |
| <a id="u-027bf38ff7"></a>L9 | `../content/events.js` | `EVENT_BY_ID` | [`app/expedition/content/events.js`](#f-8a80339ccd) |
| <a id="u-42a0f2fe08"></a>L10 | `../content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](#f-6473fb1d19) |
| <a id="u-a320d4c1d6"></a>L11 | `./battle.js` | `blockedReason, forecast, needsTarget, pickCount` | [`app/expedition/engine/battle.js`](#f-5e647e68cc) |
| <a id="u-090484c35e"></a>L12 | `./event.js` | `optionLocked, PICKS` | [`app/expedition/engine/event.js`](#f-8f74f87df4) |
| <a id="u-e56a0f879a"></a>L13 | `./loot.js` | `priceOf, removePrice` | [`app/expedition/engine/loot.js`](#f-b70a5bb962) |
| <a id="u-cbcb99fb35"></a>L14 | `./map.js` | `nextNodes` | [`app/expedition/engine/map.js`](#f-1023a5afa1) |
| <a id="u-54193059cf"></a>L15 | `./preview.js` | `previewCard` | [`app/expedition/engine/preview.js`](#f-bfe9a9e0b0) |
| <a id="u-45cb03e9ed"></a>L16 | `./run-effects.js` | `effectTexts, refinable` | [`app/expedition/engine/run-effects.js`](#f-71544aec75) |
| <a id="u-05df5e8d2b"></a>L17 | `./run.js` | `restAmount` | [`app/expedition/engine/run.js`](#f-6cbced2037) |
| <a id="u-484584958f"></a>L18 | `./squad.js` | `bonusesOf` | [`app/expedition/engine/squad.js`](#f-6050f11ec3) |
| <a id="u-e494ab5288"></a>L19 | `./text.js` | `briefOf, cardParts, plain, triggerText` | [`app/expedition/engine/text.js`](#f-278ebd6f9b) |
| <a id="u-71ea202771"></a>L20 | `./triggers.js` | `passiveOf` | [`app/expedition/engine/triggers.js`](#f-e5794311ec) |
| <a id="u-6ac0784b03"></a>L21 | `./values.js` | `val` | [`app/expedition/engine/values.js`](#f-962c38c450) |

**导出**：[`relicView`](#u-1853d08b4f)、[`bonusView`](#u-9e3761e790)、[`cardView`](#u-932762c90a)、[`memberView`](#u-fb61c2ac54)、[`publicRun`](#u-23c76df20d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0f93abe18a"></a>L24 | 函数 | `signed(n)` | 带正负号的数。 | ← [`percent`](#u-9bb5aedcc4) [`MOD_TEXT.energy`](#u-9078713312) [`MOD_TEXT.draw`](#u-08af88d2a4) |
| <a id="u-9bb5aedcc4"></a>L25 | 函数 | `percent(n)` | 带正负号的百分比。 | → [`signed`](#u-0f93abe18a)<br>← [`MOD_TEXT.supply`](#u-99cd173ec4) [`MOD_TEXT.price`](#u-6027f60c22) [`MOD_TEXT.restHeal`](#u-71938813d5) |
| <a id="u-ff0c9a80d7"></a>L26–38 | const | `MOD_TEXT` 键：`energy` `draw` `burnPlus` `bindPlus` `vulnerable` `supply` `price` `choices` `restHeal` `revive` `keepBlock` | 收藏品常驻修正的说明。 |  |
| <a id="u-9078713312"></a>L27 | 函数 | ↳ `MOD_TEXT.energy(n)` | 每回合费用增减。 | → [`signed`](#u-0f93abe18a) |
| <a id="u-08af88d2a4"></a>L28 | 函数 | ↳ `MOD_TEXT.draw(n)` | 每回合抽牌增减。 | → [`signed`](#u-0f93abe18a) |
| <a id="u-288c4ee763"></a>L29 | 函数 | ↳ `MOD_TEXT.burnPlus(n)` | 施加灼燃多几层。 |  |
| <a id="u-407b9dbb13"></a>L30 | 函数 | ↳ `MOD_TEXT.bindPlus(n)` | 施加束缚多几层。 |  |
| <a id="u-0ee7263021"></a>L31 | 函数 | ↳ `MOD_TEXT.vulnerable(n)` | 易伤额外增加的伤害。 |  |
| <a id="u-99cd173ec4"></a>L32 | 函数 | ↳ `MOD_TEXT.supply(n)` | 作战补给增减。 | → [`percent`](#u-9bb5aedcc4) |
| <a id="u-6027f60c22"></a>L33 | 函数 | ↳ `MOD_TEXT.price(n)` | 行商价格增减。 | → [`percent`](#u-9bb5aedcc4) |
| <a id="u-2e181525dc"></a>L34 | 函数 | ↳ `MOD_TEXT.choices(n)` | 战斗后多几张牌可选。 |  |
| <a id="u-71938813d5"></a>L35 | 函数 | ↳ `MOD_TEXT.restHeal(n)` | 休整回复增减。 | → [`percent`](#u-9bb5aedcc4) |
| <a id="u-3a0fc53a6b"></a>L36 | 函数 | ↳ `MOD_TEXT.revive(n)` | 倒下时回复，只生效一次。 |  |
| <a id="u-98d8db6a60"></a>L37 | 函数 | ↳ `MOD_TEXT.keepBlock(n)` | 回合开始保留多少护盾。 |  |
| <a id="u-1853d08b4f"></a>L40–48 | 函数 | `relicView(id)` | 收藏品的公开信息和由数据生成的说明。 | → [`triggerText`](#u-dd91040eda) [`effectTexts`](#u-aba4ec6375)<br>← [`rewardView`](#u-54b5388645) [`shopView`](#u-a0f48f7c63) [`publicRun`](#u-23c76df20d) [`test('收藏品的触发：时机、次数和效果都和说明一样')`](10-deploy-meta.md#u-2fdd9e572d) [`test('荆棘手套：每回合第一次受伤让全体敌人各失去 1 点生命，挡住的不算，换一场重新计')`](10-deploy-meta.md#u-7332cdbed2) [`checked.map`](10-deploy-meta.md#u-cc999ac6e0) …+2 |
| <a id="u-076cfc760b"></a>L43 | 回调 | ↳ `Object.entries(mods).map(fn) callback([key, n])` | （内联小回调） |  |
| <a id="u-011271a470"></a>L44 | 回调 | ↳ `triggers.map(fn) callback(trigger)` | （内联小回调） |  |
| <a id="u-9e3761e790"></a>L50–53 | 函数 | `bonusView({ id, name, count, triggers = [], maxHp, supply })` | 队伍加成的公开信息和说明。 | → [`triggerText`](#u-dd91040eda)<br>← [`guide`](#u-3d6623e133) |
| <a id="u-27f846586a"></a>L52 | 回调 | ↳ `triggers.map(fn) callback(trigger)` | （内联小回调） |  |
| <a id="u-2bffe80a01"></a>L55–58 | 函数 | `ownerOf(key)` | 牌所属干员的公开信息，杂音没有。 | → [`getCard`](#u-f490bffee4)<br>← [`cardView`](#u-932762c90a) |
| <a id="u-932762c90a"></a>L60–79 | 函数 | `cardView(card)` | 一张牌的公开信息：费用、说明、小牌面要点、是否要选目标或手牌。 | → [`cardParts`](#u-6e66dbc676) [`val`](#u-0ab373c010) [`plain`](#u-aef6ab1f32) [`briefOf`](#u-e99a5a37b5) [`needsTarget`](#u-5758ab7665) [`ownerOf`](#u-2bffe80a01)<br>← [`codexView`](#u-e206befa44) [`deckView`](#u-1377d6a39f) [`handView`](#u-85943045ab) [`battleView`](#u-21d47808a9) [`rewardView`](#u-54b5388645) [`shopView`](#u-a0f48f7c63) …+2 |
| <a id="u-1377d6a39f"></a>L82–85 | 函数 | `deckView(card)` | 牌组里的牌，多带精修后的费用、说明和要点。 | → [`refinable`](#u-7665a1d587) [`cardView`](#u-932762c90a) |
| <a id="u-85943045ab"></a>L87–99 | 函数 | `handView(run, card)` | 手牌，多带能不能打、按当前状态算好的说明、要点和预计伤害。 | → [`blockedReason`](#u-40b054ca40) [`cardView`](#u-932762c90a) [`cardParts`](#u-6e66dbc676) [`briefOf`](#u-e99a5a37b5) [`pickCount`](#u-9187843b4f) [`previewCard`](#u-b58dcbefc7)<br>← [`battleView`](#u-21d47808a9) |
| <a id="u-0308e625ec"></a>L101 | 函数 | `statusList(unit)` | 单位身上的状态列表。 | ← [`enemyView`](#u-53505360d5) [`battleView`](#u-21d47808a9) |
| <a id="u-ae3bf7231c"></a>L101 | 回调 | ↳ `Object.entries(unit.status).map(fn) callback([id, n])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-53505360d5"></a>L103–129 | 函数 | `enemyView(run, enemy, plan)` | 敌人的公开信息：立绘、生命、状态、阶段、机制，以及预演得出的意图。 | → [`passiveOf`](#u-27246283a3) [`getCard`](#u-f490bffee4) [`statusList`](#u-0308e625ec) [`triggerText`](#u-dd91040eda)<br>← [`battleView`](#u-21d47808a9) |
| <a id="u-260fdf4bf3"></a>L131–134 | 函数 | `pile(cards, sorted = false)` | 一堆牌的张数和内容；抽牌堆按代号排序，不透露顺序。 | ← [`battleView`](#u-21d47808a9) |
| <a id="u-6b8974371a"></a>L132 | 回调 | ↳ `[...cards].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-21d47808a9"></a>L136–157 | 函数 | `battleView(run)` | 战斗的公开局面，意图由 `forecast` 一次算好，`draw_stopped` 表示这回合不再抽牌。 | → [`forecast`](#u-81862a4bff) [`statusList`](#u-0308e625ec) [`enemyView`](#u-53505360d5) [`handView`](#u-85943045ab) [`pile`](#u-260fdf4bf3) [`cardView`](#u-932762c90a) …+1<br>← [`publicRun`](#u-23c76df20d) |
| <a id="u-f8ea969f08"></a>L146 | 回调 | ↳ `battle.enemies.map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-ac08c1b1aa"></a>L147 | 回调 | ↳ `battle.hand.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-399ceb854f"></a>L151–155 | 回调 | ↳ `battle.auras.map(fn) callback(aura)` | 一个持续效果的公开信息和说明。 |  |
| <a id="u-54b5388645"></a>L159–167 | 函数 | `rewardView({ reward })` | 战斗奖励的公开信息。 | → [`relicView`](#u-1853d08b4f) [`cardView`](#u-932762c90a)<br>← [`publicRun`](#u-23c76df20d) |
| <a id="u-13e6caffbd"></a>L165 | 回调 | ↳ `reward.cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-a0f48f7c63"></a>L169–181 | 函数 | `shopView(run)` | 行商的货、价格和删牌价。 | → [`removePrice`](#u-afdaf4e12c) [`cardView`](#u-932762c90a) [`goods`](#u-6a4f5bb708) [`relicView`](#u-1853d08b4f)<br>← [`publicRun`](#u-23c76df20d) |
| <a id="u-6a4f5bb708"></a>L171–174 | 函数 | ↳ `goods(item)` | 一件货的价格、是否卖出、买不买得起。 | → [`priceOf`](#u-7fa21abc59)<br>← [`shopView`](#u-a0f48f7c63) |
| <a id="u-8d09eb7045"></a>L177 | 回调 | ↳ `shop.cards.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a7fc197f7e"></a>L178 | 回调 | ↳ `shop.relics.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7cf66236eb"></a>L183–193 | 函数 | `optionView(run, option, index)` | 际遇的一个选项：得失、概率、能否选和可选的牌。 | → [`effectTexts`](#u-aba4ec6375) [`optionLocked`](#u-009445278d)<br>← [`eventView`](#u-a966dc20a7) |
| <a id="u-12a699d8ac"></a>L191 | 回调 | ↳ `run.deck.filter(PICKS[pick].test).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-a966dc20a7"></a>L195–198 | 函数 | `eventView(run)` | 际遇的公开信息。 | → [`optionView`](#u-7cf66236eb)<br>← [`publicRun`](#u-23c76df20d) |
| <a id="u-261cdbb95e"></a>L197 | 回调 | ↳ `options.map(fn) callback(option, index)` | （内联小回调） |  |
| <a id="u-2684d30e3f"></a>L200–203 | 函数 | `mapView(run)` | 本层路线、走过的路和现在能走的节点。 | → [`nextNodes`](#u-c2ff3bb974)<br>← [`publicRun`](#u-23c76df20d) |
| <a id="u-fb61c2ac54"></a>L205–207 | 函数 | `memberView({ key, id, name, stars, stage, profession, team, borrowed, hp })` | 队员的公开信息。 | ← [`brief`](#u-e79cde94c7) |
| <a id="u-23c76df20d"></a>L210–233 | 函数 | `publicRun(run)` | 整局的公开局面，所有接口都返回它。 | → [`bonusesOf`](#u-606d30f3c0) [`relicView`](#u-1853d08b4f) [`mapView`](#u-2684d30e3f) [`battleView`](#u-21d47808a9) [`rewardView`](#u-54b5388645) [`shopView`](#u-a0f48f7c63) …+2<br>← [`getState`](#u-6d8ec2ec76) [`startRun`](#u-6c4c3dde81) [`act`](#u-a156ac379c) [`test('小牌面：手牌里的数字跟着局面变，和整句里的一样')`](10-deploy-meta.md#u-204095a350) [`checkHidden`](10-deploy-meta.md#u-c9e7118c82) [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](10-deploy-meta.md#u-56c49610c9) …+2 |
| <a id="u-bfc6dc8c83"></a>L222 | 回调 | ↳ `run.relics.map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-9d64db0218"></a>L228 | 回调 | ↳ `run.deck.filter(refinable).map(fn) callback(card)` | （内联小回调） |  |

### `app/expedition/guide.js` <a id="f-b0a4bf4144"></a>

> 不随局面变化的内容：图鉴、可带的干员、队伍核对和组队预览。

- 类型 js · 84 行 · 4,458 字节 · blob `3b075f22f8` · 解析：acorn (module) · 索引单元 33
- 被引用：[`app/expedition/index.js`](#f-dc8fba2760)、[`app/expedition/store.js`](#f-c3196939e1)、[`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/errors.js`](#f-e9332ddcda)、[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/cards.js`](#f-605a9c88bc)、[`app/expedition/content/depths.js`](#f-1b49fec616)、[`app/expedition/content/keywords.js`](#f-f02e1cb421)、[`app/expedition/content/relics.js`](#f-6473fb1d19)、[`app/expedition/content/squads.js`](#f-3777fedaa6)、[`app/expedition/engine/squad.js`](#f-6050f11ec3)、[`app/expedition/engine/values.js`](#f-962c38c450)、[`app/expedition/engine/view.js`](#f-f7631add98)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a25cb8410c"></a>L2 | `../catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-68b37b3440"></a>L3 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-eed80c626f"></a>L4 | `./content/balance.js` | `BIND_CAP, ENERGY, HAND_MAX, HAND_SIZE, PLAY_CAP, REWARD, SUPPLY` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-775b6eff94"></a>L5 | `./content/cards.js` | `CARDS, startingCards` | [`app/expedition/content/cards.js`](#f-605a9c88bc) |
| <a id="u-4163ee1a68"></a>L6 | `./content/depths.js` | `DEPTHS` | [`app/expedition/content/depths.js`](#f-1b49fec616) |
| <a id="u-4c4574df20"></a>L7 | `./content/keywords.js` | `CARD_KINDS, NODES, PROFESSIONS, STATUSES, TEAMS` | [`app/expedition/content/keywords.js`](#f-f02e1cb421) |
| <a id="u-3f7cb990f7"></a>L8 | `./content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](#f-6473fb1d19) |
| <a id="u-7a878f6c26"></a>L9 | `./content/squads.js` | `BORROWED, PROFESSION_BONUS, TEAM_BONUS` | [`app/expedition/content/squads.js`](#f-3777fedaa6) |
| <a id="u-46b37fa611"></a>L10 | `./engine/squad.js` | `bonusesOf, memberOf, SQUAD_SIZE, squadCards, squadHp, squadSupply` | [`app/expedition/engine/squad.js`](#f-6050f11ec3) |
| <a id="u-435feabac3"></a>L11 | `./engine/values.js` | `val` | [`app/expedition/engine/values.js`](#f-962c38c450) |
| <a id="u-e2fceb14ef"></a>L12 | `./engine/view.js` | `bonusView, cardView, memberView, relicView` | [`app/expedition/engine/view.js`](#f-f7631add98) |

**导出**：[`guide`](#u-3d6623e133)、[`ownedKeys`](#u-e803a019e9)、[`roster`](#u-71311c9c27)、[`checkSquad`](#u-552fda97c5)、[`previewSquad`](#u-d73ac65604)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fe93ae7c8f"></a>L14 | 函数 | `named(table)` | 把“代号: 内容”的表变成带 `id` 的列表。 | ← [`guide`](#u-3d6623e133) |
| <a id="u-fb7554c54f"></a>L14 | 回调 | ↳ `Object.entries(table).map(fn) callback([id, entry])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3d6623e133"></a>L17–34 | 函数 | `guide()` | 图鉴接口的返回：状态、职业、收藏品、加成、深度、规则数值和奖励。 | → [`bonusView`](#u-9e3761e790) [`named`](#u-fe93ae7c8f) |
| <a id="u-e85804964e"></a>L18–20 | 回调 | ↳ `Object.entries(PROFESSION_BONUS).flatMap(fn) callback([job, levels])` | 生成某个职业两档加成的说明。 |  |
| <a id="u-e1271d5e7c"></a>L18–20 | 回调 | 　↳ `levels.map(fn) callback(triggers, level)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-34cf04096c"></a>L21 | 回调 | ↳ `TEAM_BONUS.map(fn) callback(bonus, level)` | （内联小回调） |  |
| <a id="u-025ff508a1"></a>L23 | 回调 | ↳ `named(STATUSES).map(fn) callback({ id, name, text, debuff = false })` | （内联小回调） |  |
| <a id="u-b5242b16f6"></a>L30 | 回调 | ↳ `DEPTHS.map(fn) callback({ text }, index)` | （内联小回调） |  |
| <a id="u-e803a019e9"></a>L37 | 函数 | `ownedKeys(state)` | 存档里拥有的卡代号，去重并只留目录里有的。 | ← [`roster`](#u-71311c9c27) [`checkSquad`](#u-552fda97c5) [`pickGuests`](#u-22760b6cc7) |
| <a id="u-6618741bf4"></a>L37 | 回调 | ↳ `(state.instances \|\| []).map(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e79cde94c7"></a>L39–46 | 函数 | `brief(card, borrowed)` | 一位干员的简要信息和开局会带的三张牌。 | → [`memberOf`](#u-74bc9572d4) [`startingCards`](#u-3b3afc1ec4) [`val`](#u-0ab373c010) [`memberView`](#u-fb61c2ac54)<br>← [`roster`](#u-71311c9c27) |
| <a id="u-16ba60fc77"></a>L41–44 | 回调 | ↳ `startingCards(member).map(fn) callback(id)` | 一张开局牌的名字、种类、费用和是否专属。 |  |
| <a id="u-71311c9c27"></a>L49–59 | 函数 | `roster(state)` | 能带的干员：拥有的每位一条（用最高阶段），加上可借用的。 | → [`ownedKeys`](#u-e803a019e9) [`brief`](#u-e79cde94c7)<br>← [`getRoster`](#u-6bf8906d30) |
| <a id="u-d61865f9b2"></a>L51 | 回调 | ↳ `ownedKeys(state).map(getCard).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-e2ece89b90"></a>L55 | 回调 | ↳ `[...best.values()].map(fn) callback({ card, keys })` | （内联小回调） |  |
| <a id="u-50d740a6d2"></a>L56 | 回调 | ↳ `owned.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-e8a43a3425"></a>L57 | 回调 | ↳ `BORROWED.map(getCard).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-9218c744a8"></a>L57 | 回调 | ↳ `BORROWED.map(getCard).filter((card) => !best.has(card.id)).…(card)` | （内联小回调） |  |
| <a id="u-552fda97c5"></a>L62–72 | 函数 | `checkSquad(state, keys, { full = true } = {})` | 核对队伍：人数、是否拥有或可借用、有没有重复。 | → [`HttpError`](#u-3d8d4af116) [`ownedKeys`](#u-e803a019e9) [`memberOf`](#u-74bc9572d4) [`getCard`](#u-f490bffee4)<br>← [`previewSquad`](#u-d73ac65604) [`startRun`](#u-6c4c3dde81) |
| <a id="u-c713aadc13"></a>L66–69 | 回调 | ↳ `list.map(fn) callback(key)` | 核对一张卡并变成队员，不是自己的标为借用。 |  |
| <a id="u-294b110650"></a>L70 | 回调 | ↳ `squad.map(fn) callback(member)` | （内联小回调） |  |
| <a id="u-d73ac65604"></a>L75–84 | 函数 | `previewSquad(state, keys)` | 组队预览：生命、补给、加成和开局牌组。 | → [`checkSquad`](#u-552fda97c5) [`squadHp`](#u-780631d0e6) [`squadSupply`](#u-bb9b1b1a92) [`bonusesOf`](#u-606d30f3c0) [`squadCards`](#u-4d0df47137)<br>← [`getPreview`](#u-f9f52cee18) |

### `app/expedition/index.js` <a id="f-dc8fba2760"></a>

> 注册全部 `POST /api/expedition/*` 路由（含图录），并提供入口上那句话的 `expeditionSummary`。

- 类型 js · 27 行 · 1,191 字节 · blob `462a677dd7` · 解析：acorn (module) · 索引单元 15
- 被引用：[`app/play/routes.js`](#f-d25a189084)、[`app/server.js`](#f-75230ab44c)、[`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/limits.js`](#f-5a5c51a8c6)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-da83117760"></a>L2 | `../auth.js` | `requireSession` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-1fff00caaa"></a>L3 | `../limits.js` | `checkRate` | [`app/limits.js`](#f-5a5c51a8c6) |
| <a id="u-1f00f7f734"></a>L4 | `./guide.js` | `guide` | [`app/expedition/guide.js`](#f-b0a4bf4144) |
| <a id="u-3428dc9edb"></a>L5 | `./store.js` | `act, getCodex, getPreview, getRank, getRoster, getState, getSummary, startRun` | [`app/expedition/store.js`](#f-c3196939e1) |

**导出**：[`expeditionSummary`](#u-57009b118e)、[`registerExpedition`](#u-ae8352fb51)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-601ee18652"></a>L7–11 | 函数 | `async call(req, handler)` | 所有路由共用：要求登录、限流（每分钟 300 次），再调用处理函数。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8)<br>← [`registerExpedition`](#u-ae8352fb51) |
| <a id="u-57009b118e"></a>L14–16 | 函数 | `expeditionSummary(session)` | 玩法入口上的一句话和是否高亮，内容来自 `getSummary`。 | → [`getSummary`](#u-cd6f07ef55) |
| <a id="u-ae8352fb51"></a>L18–27 | 函数 | `registerExpedition(app)` | 在 Fastify 实例上注册远征的全部路由，包括图录 `codex`。 | → [`call`](#u-601ee18652)<br>← [`registerExpedition(app)`](#u-bd72e5e9c3) |
| <a id="u-6ce5e9bcc9"></a>L19 | 回调 | ↳ `app.post('/api/expedition/state') callback(req)` | （内联小回调） |  |
| <a id="u-b0889ed1e7"></a>L20 | 回调 | ↳ `app.post('/api/expedition/guide') callback(req)` | （内联小回调） |  |
| <a id="u-a5e27bd225"></a>L21 | 回调 | ↳ `app.post('/api/expedition/roster') callback(req)` | （内联小回调） |  |
| <a id="u-dc874c23ee"></a>L22 | 回调 | ↳ `app.post('/api/expedition/preview') callback(req)` | （内联小回调） |  |
| <a id="u-c2c1f5b440"></a>L23 | 回调 | ↳ `app.post('/api/expedition/start') callback(req)` | （内联小回调） |  |
| <a id="u-b01a5c8727"></a>L24 | 回调 | ↳ `app.post('/api/expedition/action') callback(req)` | （内联小回调） |  |
| <a id="u-d7a10e8c41"></a>L25 | 回调 | ↳ `app.post('/api/expedition/rank') callback(req)` | （内联小回调） |  |
| <a id="u-803c2ed953"></a>L26 | 回调 | ↳ `app.post('/api/expedition/codex') callback(req)` | （内联小回调） |  |

### `app/expedition/store.js` <a id="f-c3196939e1"></a>

> 远征的存取：开局、执行动作、去重、结算发奖、进度、图录和周榜。

- 类型 js · 236 行 · 12,029 字节 · blob `cc1a5995ee` · 解析：acorn (module) · 索引单元 50
- 被引用：[`app/expedition/index.js`](#f-dc8fba2760)、[`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/expedition/codex.js`](#f-752f4ee66a)、[`app/expedition/content/balance.js`](#f-d1490a89ef)、[`app/expedition/content/depths.js`](#f-1b49fec616)、[`app/expedition/engine/run.js`](#f-6cbced2037)、[`app/expedition/engine/score.js`](#f-d5bbcdb302)、[`app/expedition/engine/view.js`](#f-f7631add98)、[`app/expedition/guide.js`](#f-b0a4bf4144)、[`app/market.js`](#f-e2b32bc91f)、[`app/play/rewards.js`](#f-64c2f9da22)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-556504ae42"></a>L6 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-ba9830e520"></a>L7 | `../catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-4dcdaf135a"></a>L8 | `../db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-a1a5124723"></a>L9 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-6461de2799"></a>L10 | `../market.js` | `weekKey` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-357fad0067"></a>L11 | `../play/rewards.js` | `balanceOf, payReward, rewardUsed` | [`app/play/rewards.js`](#f-64c2f9da22) |
| <a id="u-fc4a5ca6ab"></a>L12 | `../profile.js` | `ownerLabel, profilesOf` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-830fdc17fc"></a>L13 | `../util.js` | `dayStringShanghai, nowSec, sha256Hex` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-09be37ac0e"></a>L14 | `./codex.js` | `codexView, mergeSeen, noteSeen` | [`app/expedition/codex.js`](#f-752f4ee66a) |
| <a id="u-9ab3bf9ccc"></a>L15 | `./content/balance.js` | `REWARD` | [`app/expedition/content/balance.js`](#f-d1490a89ef) |
| <a id="u-13534fe304"></a>L16 | `./content/depths.js` | `MAX_DEPTH` | [`app/expedition/content/depths.js`](#f-1b49fec616) |
| <a id="u-b093ae615e"></a>L17 | `./engine/run.js` | `createRun, perform` | [`app/expedition/engine/run.js`](#f-6cbced2037) |
| <a id="u-3fbaed8adc"></a>L18 | `./engine/score.js` | `coinsOf` | [`app/expedition/engine/score.js`](#f-d5bbcdb302) |
| <a id="u-000ec78ed2"></a>L19 | `./engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](#f-f7631add98) |
| <a id="u-429256921a"></a>L20 | `./guide.js` | `checkSquad, ownedKeys, previewSquad, roster` | [`app/expedition/guide.js`](#f-b0a4bf4144) |

**导出**：[`getState`](#u-6d8ec2ec76)、[`getRoster`](#u-6bf8906d30)、[`getPreview`](#u-f9f52cee18)、[`startRun`](#u-6c4c3dde81)、[`act`](#u-a156ac379c)、[`getRank`](#u-cf2f81d8f4)、[`getCodex`](#u-2d5675276b)、[`getSummary`](#u-cd6f07ef55)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-402fdfe478"></a>L23 | const | `RUN_VERSION` | 局面版本，改得旧局接不上时加 1，旧局作废。 |  |
| <a id="u-d5bec987f5"></a>L25 | const | `GUEST_MAX` | 最多记住多少位队外干员。 |  |
| <a id="u-a0a35e3f40"></a>L26 | const | `RANK_SIZE` | 周榜显示多少名（50）。 |  |
| <a id="u-52f3aaa114"></a>L27 | const | `MODE` | 发奖记账用的玩法代号。 |  |
| <a id="u-48c0e18437"></a>L28 | 函数 | `clearMode(depth)` | 某个深度每周首通的记账代号。 | ← [`rewardState`](#u-8b84e79c59) [`settleRun`](#u-c34af1ade6) |
| <a id="u-1c6b6cef17"></a>L30–34 | 函数 | `async loadState(conn, playerId)` | 读玩家存档，不存在就报错。 | → [`HttpError`](#u-3d8d4af116)<br>← [`getRoster`](#u-6bf8906d30) [`getPreview`](#u-f9f52cee18) [`startRun`](#u-6c4c3dde81) |
| <a id="u-dbd2eeaede"></a>L36–41 | 函数 | `async loadRow(conn, playerId)` | 读玩家存着的一局，版本不符当作没有。 | ← [`getState`](#u-6d8ec2ec76) [`startRun`](#u-6c4c3dde81) [`act`](#u-a156ac379c) [`getCodex`](#u-2d5675276b) [`getSummary`](#u-cd6f07ef55) |
| <a id="u-cc630fd437"></a>L43–48 | 函数 | `async loadProgress(conn, playerId, now)` | 读进度，没有就给默认值；换周后本周成绩归零。 | → [`weekKey`](#u-28d27eeb57)<br>← [`getState`](#u-6d8ec2ec76) [`startRun`](#u-6c4c3dde81) [`settleRun`](#u-c34af1ade6) [`getCodex`](#u-2d5675276b) [`getSummary`](#u-cd6f07ef55) |
| <a id="u-8b84e79c59"></a>L51–58 | 函数 | `async rewardState(conn, session, now)` | 今天领了几次，以及本周哪些深度领过首通。 | → [`rewardUsed`](#u-e41f0b8cfb) [`dayStringShanghai`](#u-c34320818e) [`clearMode`](#u-48c0e18437) [`weekKey`](#u-28d27eeb57)<br>← [`getState`](#u-6d8ec2ec76) [`settleRun`](#u-c34af1ade6) |
| <a id="u-532cca435d"></a>L60–62 | 函数 | `progressView({ depth, runs, wins, best_score, week_score, week_depth, stats })` | 进度的公开字段。 | ← [`getState`](#u-6d8ec2ec76) |
| <a id="u-6d8ec2ec76"></a>L65–77 | 函数 | `async getState(session, body, now = nowSec())` | 总览接口：进度、奖励次数、本周领过首通的深度、进行中的一局和上一局的结算；统计数据不下发。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`loadRow`](#u-dbd2eeaede) [`progressView`](#u-532cca435d) [`loadProgress`](#u-cc630fd437) [`rewardState`](#u-8b84e79c59) …+1 |
| <a id="u-bb013c8dc2"></a>L66–76 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里读出这一局、进度和奖励次数，去掉统计后拼成总览。 |  |
| <a id="u-6bf8906d30"></a>L79 | 函数 | `getRoster(session)` | 可带干员接口。 | → [`withTransaction`](#u-a1db5820a4) [`roster`](#u-71311c9c27) [`loadState`](#u-1c6b6cef17) |
| <a id="u-b63633db59"></a>L79 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f9f52cee18"></a>L81 | 函数 | `getPreview(session, body)` | 组队预览接口。 | → [`withTransaction`](#u-a1db5820a4) [`previewSquad`](#u-d73ac65604) [`loadState`](#u-1c6b6cef17) |
| <a id="u-5122de5d79"></a>L81 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-52fbc49667"></a>L83–92 | 函数 | `async saveRow(conn, playerId, { run, step, requestId, requestHash, response, now })` | 写入或覆盖玩家的一局，连同这次的返回。 | ← [`startRun`](#u-6c4c3dde81) [`act`](#u-a156ac379c) |
| <a id="u-22760b6cc7"></a>L94–103 | 函数 | `pickGuests(state, squad)` | 开局时记下没带来的干员，太多就随机留一部分。 | → [`ownedKeys`](#u-e803a019e9)<br>← [`startRun`](#u-6c4c3dde81) |
| <a id="u-19c4acb263"></a>L95 | 回调 | ↳ `squad.map(fn) callback(member)` | （内联小回调） |  |
| <a id="u-fcc8c07f73"></a>L97 | 回调 | ↳ `ownedKeys(state).map(getCard).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-6c4c3dde81"></a>L106–134 | 函数 | `async startRun(session, body, now = nowSec())` | 开局接口：同一请求编号返回同一局；核对深度和队伍后建局，记下开局见到的牌、开局次数和这次的队伍。 | → [`nowSec`](#u-7ef54d3d0b) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`loadRow`](#u-dbd2eeaede) [`publicRun`](#u-23c76df20d) [`loadProgress`](#u-cc630fd437) …+6 |
| <a id="u-258e8d263d"></a>L109–133 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里核对请求编号、深度和队伍，建局、记图录并存好，再记一次开局和上次的队伍。 |  |
| <a id="u-a24cda97d7"></a>L126 | 回调 | 　↳ `squad.map(fn) callback(member)` | （内联小回调） |  |
| <a id="u-c34af1ade6"></a>L137–173 | 函数 | `async settleRun(conn, session, run, now)` | 结算：发缘元和每周首通、解锁深度、更新统计和本周最高分，并把这一局见过的并进玩家图录。 | → [`weekKey`](#u-28d27eeb57) [`loadProgress`](#u-cc630fd437) [`payReward`](#u-b80d19140c) [`dayStringShanghai`](#u-c34320818e) [`coinsOf`](#u-e14d3bd63b) [`clearMode`](#u-48c0e18437) …+3<br>← [`act`](#u-a156ac379c) |
| <a id="u-a156ac379c"></a>L176–194 | 函数 | `async act(session, body, now = nowSec())` | 动作接口：核对局号和步数，重发返回上次结果，否则执行一步、记下见到的东西并保存。 | → [`nowSec`](#u-7ef54d3d0b) [`HttpError`](#u-3d8d4af116) [`sha256Hex`](#u-34351acb76) [`withTransaction`](#u-a1db5820a4) [`loadRow`](#u-dbd2eeaede) [`perform`](#u-9f6bfb6fa9) …+4 |
| <a id="u-33c27c5291"></a>L180–193 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里核对局号和步数，执行一步并记图录，结束的话先结算，然后存好。 |  |
| <a id="u-cf2f81d8f4"></a>L197–217 | 函数 | `getRank(session, body, now = nowSec())` | 周榜接口：前 50 名和自己的名次，在一个事务里先查分数再用 `profilesOf` 取昵称头像。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`weekKey`](#u-28d27eeb57) [`profilesOf`](#u-2f851023d3) [`view`](#u-62ee378951) |
| <a id="u-12d6013333"></a>L197–217 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-67a633da98"></a>L211 | 回调 | 　↳ `[...rows, ...(mine ? [mine] : [])].map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-62ee378951"></a>L212–215 | 函数 | 　↳ `view(row, rank)` | 周榜一行的公开信息，不含玩家编号。 | → [`ownerLabel`](#u-626a99a410)<br>← [`getRank`](#u-cf2f81d8f4) |
| <a id="u-f6dc355872"></a>L216 | 回调 | 　↳ `rows.map(fn) callback(row, index)` | （内联小回调） |  |
| <a id="u-2d5675276b"></a>L220–226 | 函数 | `async getCodex(session, body, now = nowSec())` | 图录接口：以前几局见过的加上当前这一局见过的，交给 `codexView` 展开。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`loadRow`](#u-dbd2eeaede) [`loadProgress`](#u-cc630fd437) [`codexView`](#u-e206befa44) [`mergeSeen`](#u-a39a07c274) |
| <a id="u-391c7dd925"></a>L221–225 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里读出这一局和玩家统计，合并两边见过的，返回整本图录。 |  |
| <a id="u-cd6f07ef55"></a>L229–236 | 函数 | `async getSummary(session)` | 玩法入口上的一句话和是否高亮。 | → [`withTransaction`](#u-a1db5820a4) [`loadRow`](#u-dbd2eeaede) [`loadProgress`](#u-cc630fd437) [`nowSec`](#u-7ef54d3d0b)<br>← [`expeditionSummary`](#u-57009b118e) |
| <a id="u-64a1695c48"></a>L230–235 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里读这一局和进度，拼出入口上的一句话。 |  |

### `app/farm-engine/engine-farm.js` <a id="f-47338bda5b"></a>

> 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools/sync-farm.mjs` 同步的相同文件。

- 类型 js · 379 行 · 16,673 字节 · blob `82376f941a` · 解析：acorn (module) · 索引单元 30
- 被引用：[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-22bfb0181c"></a>L5–379 | 语句 | `(IIFE)()` | 把农场和加工台的规则挂到 `window.YYZ_ENGINE` 上；依赖 `engine-state.js` 先加载。 |  |
| <a id="u-ab153538df"></a>L5–379 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-df07a6059a"></a>L12–14 | 函数 | 　↳ `farmLevel(state)` | 返回当前农场等级。 | ← [`E.plant`](#u-e49da5349f) |
| <a id="u-9a7b31a9eb"></a>L16–26 | 函数 | 　↳ `scheduleIssue(p, crop, now)` | 播种时按 `CONFIG.issueChance` 决定这一茬会不会出问题：在生长 35%–75% 处预排杂草、害虫或缺水，离成熟不到一秒的不排。 | ← [`E.plant`](#u-e49da5349f) |
| <a id="u-e49da5349f"></a>L28–46 | 函数 | 　↳ `E.plant(state, index, seedId, now)` | 播种：地要空着，种子存在、农场等级和缘元够；扣种子钱、加 2 农场经验、排好可能的问题并记庄务「播种」。 | → [`farmLevel`](#u-df07a6059a) [`scheduleIssue`](#u-9a7b31a9eb) |
| <a id="u-28a1cc3563"></a>L48–60 | 函数 | 　↳ `finishIssue(state, p, now)` | 处理完问题后的收尾：成熟时间按停下时剩余的时长重算，清掉问题字段，加 2 农场经验和 1 缘元，记庄务「照料」。 | ← [`E.fixPlot`](#u-e007f6221a) [`E.careAll`](#u-497b8ce4f1) |
| <a id="u-e007f6221a"></a>L62–68 | 函数 | 　↳ `E.fixPlot(state, index, now)` | 处理一块地的问题，没有问题时返回失败提示。 | → [`finishIssue`](#u-28a1cc3563) |
| <a id="u-37cdf8579f"></a>L71–86 | 函数 | 　↳ `E.fertilize(state, index, now)` | 施肥：扣 `CONFIG.fertilizerCost`，剩余时间减半并取消预排的问题；每茬只能一次，有问题、已成熟或缘元不够都会被拒。 |  |
| <a id="u-c58a6d92eb"></a>L88–105 | 函数 | 　↳ `harvestPlot(state, index, now)` | 真正收一块地：产量按田地升级和天气季节修正，经 `E.addGain` 分品质入仓，加经验、记庄务并清空这块地；不可收时返回 `null`。 | ← [`E.harvest`](#u-58b6657e0a) [`E.harvestAll`](#u-04ea4973ee) |
| <a id="u-f54ebd765e"></a>L107–115 | 函数 | 　↳ `gainText(r)` | 把收获结果拼成提示文字，带上精良、优质和变异的份数。 | ← [`E.harvest`](#u-58b6657e0a) |
| <a id="u-58b6657e0a"></a>L117–132 | 函数 | 　↳ `E.harvest(state, index, now)` | 收获一块地，未成熟或有问题时返回提示；成功时带上各品质份数。服务端另外叠加好友祈福的增产。 | → [`harvestPlot`](#u-c58a6d92eb) [`gainText`](#u-f54ebd765e) |
| <a id="u-497b8ce4f1"></a>L134–144 | 函数 | 　↳ `E.careAll(state, now)` | 一键照料：处理所有有问题的地，返回块数。 | → [`finishIssue`](#u-28a1cc3563) |
| <a id="u-17e1121723"></a>L136–141 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | 对有作物又有问题的地调用 `finishIssue` 并计数。 |  |
| <a id="u-04ea4973ee"></a>L146–155 | 函数 | 　↳ `E.harvestAll(state, now)` | 一键收获所有成熟且没问题的地，提示里列出每块的产量。 | → [`harvestPlot`](#u-c58a6d92eb) |
| <a id="u-5b62c78cf5"></a>L148–152 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | 跳过不可收的地，其余调用 `harvestPlot` 并记下名称与份数。 |  |
| <a id="u-92edeeb217"></a>L158–161 | 函数 | 　↳ `E.processQueueList(state)` | 取加工队列，存档里没有时补一个空数组。 | ← [`rescheduleEstimates`](#u-e5d35679b0) [`E.processItem`](#u-f301657ea0) [`E.tickProcessQueue`](#u-a425a43c61) |
| <a id="u-e5d35679b0"></a>L163–169 | 函数 | 　↳ `rescheduleEstimates(state)` | 从正在生产的第一单起，依次重算后面各单的开始和完成时间。 | → [`E.processQueueList`](#u-92edeeb217)<br>← [`E.processItem`](#u-f301657ea0) |
| <a id="u-f301657ea0"></a>L172–225 | 函数 | 　↳ `E.processItem(state, productId, count, now)` | 把原料排进加工台：队列最多 `PROCESSING.maxJobs` 单，份数不超过库存；原料立刻扣掉，优质、精良标签优先投入并随单 1:1 传给半成品。每份 4 秒，一单在 1 秒到 30 分钟之间；高级占比高的排前面，但不打断正在生产的第一单。 | → [`E.processQueueList`](#u-92edeeb217) [`rescheduleEstimates`](#u-e5d35679b0)<br>← [`E.processAllQueued`](#u-026f845060) |
| <a id="u-026f845060"></a>L228–248 | 函数 | 　↳ `E.processAllQueued(state, now)` | 一键排产：把仓库里所有能加工的原料按高级占比从高到低逐个排进队列，满了就停在已排的批数。 | → [`rank`](#u-a61f677879) [`E.processItem`](#u-f301657ea0) |
| <a id="u-178ad788d2"></a>L230–233 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | 挑出有加工去向且仓库里有货的原料。 |  |
| <a id="u-a61f677879"></a>L235–239 | 函数 | 　　↳ `rank(id)` | 一种原料的高级占比，优质算两分、精良算一分，除以库存。 | ← [`E.processAllQueued`](#u-026f845060) |
| <a id="u-d54dd22db0"></a>L240 | 回调 | 　　↳ `ids.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-a425a43c61"></a>L251–276 | 函数 | 　↳ `E.tickProcessQueue(state, now, events)` | 按完成时间逐单结算到当前时刻，离线期间能连续完成多单；半成品和品质标签入库，按份数记庄务「加工」。 | → [`E.processQueueList`](#u-92edeeb217) |
| <a id="u-2c8f60e7cf"></a>L278–295 | 函数 | 　↳ `E.clearPlot(state, index)` | 清空一块地，连同访客和祈福一起清掉，不退任何钱。 |  |
| <a id="u-4f8ccab32f"></a>L297–306 | 函数 | 　↳ `E.clearPen(state, index)` | 清空一个畜栏，不退幼崽的钱。 |  |
| <a id="u-4766abe5a1"></a>L308–320 | 函数 | 　↳ `E.clearPond(state, index)` | 清空一口鱼塘并恢复默认水质，不退鱼苗的钱。 |  |
| <a id="u-99f2d62d7f"></a>L323–334 | 函数 | 　↳ `startBuild(state, kind, index, now)` | 按 `EXPAND` 的价格和等级要求开工扩建：扣钱并往 `state.builds` 加一条带完工时间的记录。 | ← [`E.expand`](#u-70ae70660a) |
| <a id="u-70ae70660a"></a>L336–345 | 函数 | 　↳ `E.expand(state, kind, now)` | 扩建田地、畜栏或鱼塘，只认 `plot`、`pen`、`pond`；已有数加施工中的数到上限就拒绝，价格按已扩建次数取。 | → [`startBuild`](#u-99f2d62d7f) |
| <a id="u-5a511925fc"></a>L341 | 回调 | 　　↳ `state.builds.filter(fn) callback(b)` | （内联小回调） |  |
| <a id="u-f6287b822f"></a>L348–376 | 函数 | 　↳ `E.startUpgrade(state, kind, now)` | 开始一项升级：检查没在施工、没到顶、等级（客栈看评级）和缘元够，然后扣钱并设完工时间。 |  |

### `app/farm-engine/engine-inn.js` <a id="f-84177ca8d6"></a>

> 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。

- 类型 js · 245 行 · 11,159 字节 · blob `f06a202ee6` · 解析：acorn (module) · 索引单元 12
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cd0e6fea98"></a>L6–245 | 语句 | `(IIFE)()` | 把客栈、庄务奖励、出售和游商的规则挂到 `window.YYZ_ENGINE` 上。 |  |
| <a id="u-1f4cd58c3b"></a>L6–245 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e58291a8a3"></a>L15–108 | 函数 | 　↳ `E.serveOrder(state, index, now, dishId)` | 给一位等待中的客人上一道菜或配饮。先校验口味范围、食材和本轮同一道菜的次数上限，再扣食材；收入为菜价加小费，按食材品质、客栈评级、老饕和「精细」事件加成，上得越快小费越高。菜和饮料都齐了就进入用餐。 |  |
| <a id="u-2f3c2d58f3"></a>L110–116 | 函数 | 　↳ `E.claimDaily(state)` | 全部庄务完成后领一次额外奖励 `E.TASK_BONUS`。 |  |
| <a id="u-e014c6b597"></a>L119–128 | 函数 | 　↳ `E.claimTask(state, taskKey)` | 领取单项庄务的奖励，必须已完成且没领过。 |  |
| <a id="u-f983ba89bd"></a>L121 | 回调 | 　　↳ `tasks.find(fn) callback(x)` | （内联小回调） |  |
| <a id="u-cf08c49067"></a>L130–153 | 函数 | 　↳ `E.sellProduct(state, productId, count)` | 按常价卖出半成品、牧产和水产，原料不收；优质、精良标签先算，按占比加价。 |  |
| <a id="u-e79711d91f"></a>L156–178 | 函数 | 　↳ `E.rollMerchantOffers(state)` | 生成游商这次的报价：从原料、牧产、水产里不重复地抽 `minOffers`–`maxOffers` 种，价格是常价的 140%–230% 再加 1，每种限量 `stockPerOffer`。 | ← [`E.ensureMerchant`](#u-f543fda96e) |
| <a id="u-33ff25e3b8"></a>L158–161 | 回调 | 　　↳ `Object.keys(D.PRODUCTS).filter(fn) callback(id)` | 挑出原料、牧产和水产里有售价的货品。 |  |
| <a id="u-f543fda96e"></a>L180–209 | 函数 | 　↳ `E.ensureMerchant(state, now)` | 推进游商的到访和离开：到点就来并生成报价，待满 `durationMs` 就走，隔 `intervalMs` 再来；状态有变返回 `true`。 | → [`E.rollMerchantOffers`](#u-e79711d91f)<br>← [`E.sellToMerchant`](#u-f19b5e5e9d) |
| <a id="u-3934b602ed"></a>L211–213 | 函数 | 　↳ `E.merchantActive(state, now)` | 游商此刻是否在庄里。 | ← [`E.sellToMerchant`](#u-f19b5e5e9d) |
| <a id="u-f19b5e5e9d"></a>L215–242 | 函数 | 　↳ `E.sellToMerchant(state, productId, count, now)` | 把货卖给游商：份数受库存和剩余额度限制，品质标签按剩余库存裁剪，不另外加价。 | → [`E.ensureMerchant`](#u-f543fda96e) [`E.merchantActive`](#u-3934b602ed) |

### `app/farm-engine/engine-pond.js` <a id="f-08cf591515"></a>

> 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。

- 类型 js · 156 行 · 6,720 字节 · blob `33d1f606df` · 解析：acorn (module) · 索引单元 18
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-37f8246240"></a>L6–156 | 语句 | `(IIFE)()` | 把鱼塘和合并养殖页的一键操作挂到 `window.YYZ_ENGINE` 上。 |  |
| <a id="u-bc16bf0f01"></a>L6–156 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-29306fcd93"></a>L13–15 | 函数 | 　↳ `getPond(state, index)` | 按序号取鱼塘，没有时返回 `null`。 | ← [`E.stockPond`](#u-1981e6a7f2) [`E.feedPond`](#u-67884d0f75) [`E.oxygenatePond`](#u-61e99048fc) [`harvestPond`](#u-2b4bfefc3b) [`E.harvestPond`](#u-6a07422c1a) |
| <a id="u-8e1e27542e"></a>L17–19 | 函数 | 　↳ `pondLevel(state)` | 返回当前鱼塘等级。 | ← [`E.stockPond`](#u-1981e6a7f2) |
| <a id="u-1981e6a7f2"></a>L21–41 | 函数 | 　↳ `E.stockPond(state, index, speciesId, now)` | 往空塘投鱼苗：检查鱼塘等级和缘元，扣钱并设成熟时间，水质从 90 开始。 | → [`getPond`](#u-29306fcd93) [`pondLevel`](#u-8e1e27542e) |
| <a id="u-67884d0f75"></a>L43–56 | 函数 | 　↳ `E.feedPond(state, index, now)` | 撒食：扣 `CONFIG.feedPondCost`，剩余生长时间缩到 72%，水质加 12；每轮一次。 | → [`getPond`](#u-29306fcd93)<br>← [`E.livestockCareAll`](#u-b4f2e5583c) |
| <a id="u-61e99048fc"></a>L58–67 | 函数 | 　↳ `E.oxygenatePond(state, index)` | 增氧：扣 `CONFIG.oxygenCost`，水质加 25；已到 96 就不用。记庄务「撒食增氧」。 | → [`getPond`](#u-29306fcd93) |
| <a id="u-2b4bfefc3b"></a>L69–98 | 函数 | 　↳ `harvestPond(state, index, now)` | 真正起一口塘：按鱼种的各项产出逐个入仓，加鱼塘经验、记庄务并清空鱼塘；没长成返回 `null`。 | → [`getPond`](#u-29306fcd93)<br>← [`E.harvestPond`](#u-6a07422c1a) [`E.harvestAllPonds`](#u-d394312834) |
| <a id="u-25a889b999"></a>L77–93 | 回调 | 　　↳ `Object.keys(species.yield).forEach(fn) callback(id)` | 算一种产出的份数：按鱼塘升级和天气季节修正，鳞肉在水质低于 60 时少一份、不低于 90 时多一份，入仓后拼提示文字。 |  |
| <a id="u-6a07422c1a"></a>L100–106 | 函数 | 　↳ `E.harvestPond(state, index, now)` | 起一口塘，没鱼或没长成时返回提示。 | → [`getPond`](#u-29306fcd93) [`harvestPond`](#u-2b4bfefc3b)<br>← [`E.livestockHarvestAll`](#u-8ad756869b) |
| <a id="u-d394312834"></a>L108–118 | 函数 | 　↳ `E.harvestAllPonds(state, now)` | 起所有长成的鱼塘，提示里列出每塘的产出。 | → [`harvestPond`](#u-2b4bfefc3b) |
| <a id="u-3c8c97e3dc"></a>L110–115 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, index)` | 对长成的塘调用 `harvestPond` 并收集文字。 |  |
| <a id="u-b4f2e5583c"></a>L121–133 | 函数 | 　↳ `E.livestockCareAll(state, now)` | 一键照料：给饿着的栏喂食、清扫洁净度低于 70 的栏、给没撒过食的塘撒食；玉米或缘元不够的自动跳过。 | → [`E.feedPond`](#u-67884d0f75) |
| <a id="u-bd6076af11"></a>L123–126 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | 对一个畜栏依次尝试喂食和清扫，成功才计数。 |  |
| <a id="u-f0392c00d5"></a>L127–129 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | 给正在生长且没撒过食的塘撒食，成功才计数。 |  |
| <a id="u-8ad756869b"></a>L135–153 | 函数 | 　↳ `E.livestockHarvestAll(state, now)` | 一键收取所有可收的畜栏和鱼塘，返回各收了几处。 | → [`E.harvestPond`](#u-6a07422c1a) |
| <a id="u-5e5f47be6a"></a>L137–142 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, i)` | 对可收取的畜栏调用 `E.collectPen`。 |  |
| <a id="u-66c1e8d2f0"></a>L144–149 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(pond, i)` | 对可起网的鱼塘调用 `E.harvestPond`。 |  |

### `app/farm-engine/engine-ranch.js` <a id="f-17c9d52cc8"></a>

> 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。

- 类型 js · 139 行 · 5,885 字节 · blob `267d1bf5d5` · 解析：acorn (module) · 索引单元 14
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7af8c3bf24"></a>L5–139 | 语句 | `(IIFE)()` | 把牧场的规则挂到 `window.YYZ_ENGINE` 上。 |  |
| <a id="u-18337db7f6"></a>L5–139 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c187e1d3af"></a>L11–13 | 函数 | 　↳ `getPen(state, index)` | 按序号取畜栏，没有时返回 `null`。 | ← [`collectPen`](#u-1df89bb888) [`E.feedPen`](#u-6b6fe0913f) [`E.collectPen`](#u-21452e1043) [`E.cleanPen`](#u-a8f5d2c956) |
| <a id="u-1df89bb888"></a>L15–35 | 函数 | 　↳ `collectPen(state, index)` | 真正收一栏：产量按牧场升级和天气季节修正，洁净度低于 60 少收一份，分品质入仓、加牧场经验，之后回到待喂食、洁净度减 8；不可收时返回 `null`。 | → [`getPen`](#u-c187e1d3af)<br>← [`E.collectPen`](#u-21452e1043) [`E.collectAllPens`](#u-b2e90f0dea) |
| <a id="u-cbc12cb5b1"></a>L37–46 | 函数 | 　↳ `gainText(r)` | 把收取结果拼成提示文字，栏舍脏时说明少收了一份。 | ← [`E.collectPen`](#u-21452e1043) |
| <a id="u-6b6fe0913f"></a>L48–75 | 函数 | 　↳ `E.feedPen(state, index, now)` | 喂一栏：扣玉米（先用无标签的，再用精良、优质）、设出产时间、洁净度加 25，记庄务「喂食」。 | → [`getPen`](#u-c187e1d3af) |
| <a id="u-21452e1043"></a>L77–83 | 函数 | 　↳ `E.collectPen(state, index)` | 收取一栏，空着或还没出产时返回提示。 | → [`getPen`](#u-c187e1d3af) [`collectPen`](#u-1df89bb888) [`gainText`](#u-cbc12cb5b1) |
| <a id="u-a8f5d2c956"></a>L85–92 | 函数 | 　↳ `E.cleanPen(state, index)` | 把一栏的洁净度恢复到 100，记庄务「清扫」。 | → [`getPen`](#u-c187e1d3af) |
| <a id="u-b2e90f0dea"></a>L94–104 | 函数 | 　↳ `E.collectAllPens(state)` | 收取所有可收的畜栏，提示里列出产出。 | → [`collectPen`](#u-1df89bb888) |
| <a id="u-9c6d5d4565"></a>L96–101 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen, index)` | 对可收取的栏调用 `collectPen` 并记下名称与份数。 |  |
| <a id="u-fcd503877e"></a>L106–117 | 函数 | 　↳ `E.cleanAllPens(state)` | 把所有不干净的栏恢复到 100，按栏数记庄务。 |  |
| <a id="u-4a62427a85"></a>L108–113 | 回调 | 　　↳ `state.pens.forEach(fn) callback(pen)` | 洁净度不满的栏设为 100 并计数。 |  |
| <a id="u-38875ecd96"></a>L119–136 | 函数 | 　↳ `E.buyAnimal(state, animalId)` | 买幼崽放进第一个空栏：检查牧场等级、空位和缘元，入栏后是待喂食状态。 |  |
| <a id="u-61bf40de1c"></a>L124 | 回调 | 　　↳ `state.pens.findIndex(fn) callback(pen)` | （内联小回调） |  |

### `app/farm-engine/engine-state.js` <a id="f-8630b70415"></a>

> 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件，只用来算倒计时和加成。

- 类型 js · 818 行 · 32,947 字节 · blob `fd44939c6d` · 解析：acorn (module) · 索引单元 82
- 被引用：[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 内容完全相同的副本：[`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-55af8e15de"></a>L6–818 | 语句 | `(IIFE)()` | 农庄引擎的基础部分：建立 `window.YYZ_ENGINE`，挂上存档、庄务、天气、客人点单和时间推进的函数。 |  |
| <a id="u-92c329328b"></a>L6–818 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4a0974d8ad"></a>L17–20 | 函数 | 　↳ `E.dayKey(ts)` | 返回庄务日期的键，按本地时间每天 04:00 换日；服务端的 `loadEngine` 会换成北京时间的算法。 | ← [`E.ensureDaily`](#u-333dfd6b98) |
| <a id="u-df84a5028a"></a>L23–30 | 函数 | 　↳ `seedOf(str)` | 把字符串散列成 32 位种子（FNV-1a）。 | ← [`E.dayRandom`](#u-8e52e6d1e2) [`E.rollDailyClimate`](#u-dfe42b9519) |
| <a id="u-dd99010821"></a>L31–39 | 函数 | 　↳ `mulberry(seed)` | 用种子建一个确定性随机数生成器（mulberry32）。 | ← [`E.dayRandom`](#u-8e52e6d1e2) |
| <a id="u-12e2d7a074"></a>L33–38 | 回调 | 　　↳ `(returned fn)()` | 返回下一个 0–1 的伪随机数。 |  |
| <a id="u-8e52e6d1e2"></a>L40–42 | 函数 | 　↳ `E.dayRandom(key, salt)` | 按日期键和用途取一个确定性随机数生成器，同一天所有人抽到一样的结果。 | → [`mulberry`](#u-dd99010821) [`seedOf`](#u-df84a5028a)<br>← [`E.rollDailyTasks`](#u-54524f9608) [`E.rollDailyClimate`](#u-dfe42b9519) |
| <a id="u-1b366d83fb"></a>L45–47 | 函数 | 　↳ `E.product(id)` | 按编号取货品，只认 `PRODUCTS` 自己的键，否则返回 `null`，防止传入 `__proto__` 之类。 |  |
| <a id="u-e283bea5af"></a>L50–53 | 函数 | 　↳ `E.toCount(value)` | 把玩家传来的份数变成正整数，不合格的一律按 1。 |  |
| <a id="u-c4cb984461"></a>L55–57 | 函数 | 　↳ `E.addItem(state, id, count)` | 给仓库里的一种货加份数。 | ← [`E.addGain`](#u-33e95bfff2) |
| <a id="u-4b563c410d"></a>L59–64 | 函数 | 　↳ `E.hasItems(state, need)` | 仓库是否够一份需求表。 | ← [`E.hasNeed`](#u-fbc307392d) |
| <a id="u-ffcdcd864b"></a>L67–69 | 函数 | 　↳ `E.mutantCount(state, id)` | 某种变异材料的数量。 | ← [`E.hasNeed`](#u-fbc307392d) |
| <a id="u-fbc307392d"></a>L71–79 | 函数 | 　↳ `E.hasNeed(state, dish)` | 能不能做这道菜：普通食材和变异材料都要够。 | → [`E.hasItems`](#u-4b563c410d) [`E.mutantCount`](#u-ffcdcd864b)<br>← [`E.makeableDishes`](#u-d85a26cc69) [`E.makeableFoods`](#u-5756a94077) [`E.makeableDrinks`](#u-685c19202d) |
| <a id="u-881306469b"></a>L81–102 | 函数 | 　↳ `E.takeNeed(state, dish)` | 做菜时扣食材，优质、精良先用；返回用掉的份数和按占比算出的品质加成百分比。 |  |
| <a id="u-de2283c800"></a>L105–115 | 函数 | 　↳ `E.qualitySplit(total, rand)` | 把一批收成逐份掷成普通、精良、优质，大约是 70%、22%、8%。 | ← [`E.addGain`](#u-33e95bfff2) |
| <a id="u-33e95bfff2"></a>L118–136 | 函数 | 　↳ `E.addGain(state, id, total, rareBonusPct)` | 收成入仓：加库存、记品质标签，再按 `CONFIG.mutationChance` 加稀有加成独立判一次变异，成功时多给一些变异材料。 | → [`E.qualitySplit`](#u-de2283c800) [`E.addItem`](#u-c4cb984461) |
| <a id="u-c1f1984af9"></a>L139–147 | 函数 | 　↳ `E.climate(state)` | 把当天天气和季节的作物、畜产、稀有修正相加。 |  |
| <a id="u-be118b81e7"></a>L150–160 | 函数 | 　↳ `E.upgradeBonus(state, kind)` | 累加某项升级到当前等级为止的产量和稀有加成。 |  |
| <a id="u-3bfc995569"></a>L162–164 | 函数 | 　↳ `E.emptyPlot()` | 一块空地的初始字段。 | ← [`E.createInitialState`](#u-c4295fbdc2) [`E.tick`](#u-800add696b) |
| <a id="u-1e34c072ad"></a>L166–168 | 函数 | 　↳ `E.emptyPen(id)` | 一个空畜栏的初始字段。 | ← [`E.createInitialState`](#u-c4295fbdc2) [`E.tick`](#u-800add696b) |
| <a id="u-660a7ea5a6"></a>L170–172 | 函数 | 　↳ `E.emptyPond(id)` | 一口空鱼塘的初始字段，水质 90。 | ← [`E.tick`](#u-800add696b) |
| <a id="u-54524f9608"></a>L178–199 | 函数 | 　↳ `E.rollDailyTasks(key)` | 抽当天的庄务：四件容易、两件中等，一成概率把最后一件换成困难的；按日期确定，所有人一样。 | → [`E.dayRandom`](#u-8e52e6d1e2) [`pick`](#u-a8f5fce30b)<br>← [`E.ensureDaily`](#u-333dfd6b98) |
| <a id="u-045a8d272a"></a>L181 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-26abea7e68"></a>L182 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-dc7dae9361"></a>L183 | 回调 | 　　↳ `pool.filter(fn) callback(t)` | （内联小回调） |  |
| <a id="u-a8f5fce30b"></a>L184–191 | 函数 | 　　↳ `pick(arr, n)` | 从列表里不重复地抽 `n` 件。 | ← [`E.rollDailyTasks`](#u-54524f9608) |
| <a id="u-004dce12be"></a>L196–198 | 回调 | 　　↳ `chosen.map(fn) callback(t)` | 把庄务定义转成存档里的记录，进度从 0 开始，奖励按难度取 `E.TASK_REWARD`。 |  |
| <a id="u-dfe42b9519"></a>L201–217 | 函数 | 　↳ `E.rollDailyClimate(key)` | 算当天的季节和天气：季节每 `CONFIG.seasonDays` 天轮换，天气按日期确定性抽取。 | → [`E.dayRandom`](#u-8e52e6d1e2) [`seedOf`](#u-df84a5028a)<br>← [`E.ensureDaily`](#u-333dfd6b98) |
| <a id="u-7b451078fb"></a>L219–229 | 函数 | 　↳ `E.tasks(state)` | 把当天庄务转成界面用的列表，带进度、是否完成和是否已领。 | ← [`E.allTasksDone`](#u-d60b352e80) |
| <a id="u-c96ac2a9cc"></a>L221–228 | 回调 | 　　↳ `(daily.tasks \|\| []).map(fn) callback(t)` | 单件庄务的显示数据，进度不超过目标。 |  |
| <a id="u-d60b352e80"></a>L231–234 | 函数 | 　↳ `E.allTasksDone(state)` | 当天庄务是否全部完成。 | → [`E.tasks`](#u-7b451078fb) |
| <a id="u-b8e9965576"></a>L233 | 回调 | 　　↳ `list.every(fn) callback(t)` | （内联小回调） |  |
| <a id="u-e4ef33e957"></a>L236–247 | 函数 | 　↳ `E.progressTask(state, key, n)` | 给某件庄务加进度，不超过目标；没有这件或已满时返回 0。 | ← [`E.tick`](#u-800add696b) |
| <a id="u-0c58a84e5c"></a>L249–254 | 函数 | 　↳ `E.plotStatus(p, now)` | 一块地的状态：`empty`、`issue`、`ready` 或 `growing`。 |  |
| <a id="u-2911d393cd"></a>L256–260 | 函数 | 　↳ `E.plotRemaining(p, now)` | 一块地离成熟还有多少毫秒；出了问题时按停下那一刻算，不再减少。 | ← [`E.plotProgress`](#u-801eb2ec35) |
| <a id="u-d011153ada"></a>L263–295 | 函数 | 　↳ `E.settlePlotIssueState(p, now, events, index)` | 推进一块地的问题：到点就让问题出现并停止生长，成熟之后不再触发；存档里停在 0 秒的异常问题直接解除，最后标记是否已成熟。有变化返回 `true`。 | ← [`E.hydrate`](#u-07f6005007) [`E.tick`](#u-800add696b) |
| <a id="u-801eb2ec35"></a>L297–302 | 函数 | 　↳ `E.plotProgress(p, now)` | 一块地的生长进度，0 到 1。 | → [`E.plotRemaining`](#u-2911d393cd) |
| <a id="u-a5432895dc"></a>L304–308 | 函数 | 　↳ `E.orderRemaining(order, now)` | 客人当前阶段的剩余时间：等待时是耐心，用餐时是吃完的时间。 | ← [`E.orderProgress`](#u-36becf0bdf) |
| <a id="u-36becf0bdf"></a>L310–314 | 函数 | 　↳ `E.orderProgress(order, now)` | 客人当前阶段剩余时间的占比，用来画进度条。 | → [`E.orderRemaining`](#u-a5432895dc) |
| <a id="u-fd173fbb7d"></a>L316–329 | 函数 | 　↳ `E.feedBatch(state, now)` | 按经过的时间降低鱼塘水质，有变化返回 `true`。 | ← [`E.hydrate`](#u-07f6005007) [`E.tick`](#u-800add696b) |
| <a id="u-b7cf961e16"></a>L318–327 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | 每过一个 `CONFIG.waterTickMs` 水质减 1，最低 35。 |  |
| <a id="u-21a92f343f"></a>L332–351 | 函数 | 　↳ `E.makeOrder(slot, spec, now)` | 由点单要求生成一位在座客人的记录，耐心从现在开始计。 | ← [`E.fillSlot`](#u-891c518248) |
| <a id="u-6ec1db8539"></a>L354–356 | 函数 | 　↳ `E.isDrink(dish)` | 是否是饮料：带 `drink` 标记或分类为「饮品」。 | ← [`E.makeableFoods`](#u-5756a94077) [`E.makeableDrinks`](#u-685c19202d) |
| <a id="u-d85a26cc69"></a>L359–361 | 函数 | 　↳ `E.makeableDishes(state)` | 当前食材能做的所有菜和饮料。 | → [`E.hasNeed`](#u-fbc307392d)<br>← [`E.rollOrderSpec`](#u-8ed1a11ae7) |
| <a id="u-d777cf2dc0"></a>L360 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-5756a94077"></a>L363–365 | 函数 | 　↳ `E.makeableFoods(state)` | 当前食材能做的菜，不含饮料。 | → [`E.isDrink`](#u-6ec1db8539) [`E.hasNeed`](#u-fbc307392d)<br>← [`E.rollOrderSpec`](#u-8ed1a11ae7) [`E.startBatch`](#u-03c64dc15c) |
| <a id="u-8df119e34d"></a>L364 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-685c19202d"></a>L367–369 | 函数 | 　↳ `E.makeableDrinks(state)` | 当前食材能做的饮料。 | → [`E.isDrink`](#u-6ec1db8539) [`E.hasNeed`](#u-fbc307392d)<br>← [`E.rollOrderSpec`](#u-8ed1a11ae7) |
| <a id="u-659be2dbd5"></a>L368 | 回调 | 　　↳ `D.DISHES.filter(fn) callback(d)` | （内联小回调） |  |
| <a id="u-2d8edd98ec"></a>L372–387 | 函数 | 　↳ `E.pickWeightedDish(list, r, counts)` | 按菜品 `weight` 加权抽一道，本轮已经抽到过的降权。 | → [`w`](#u-02113103d0)<br>← [`E.rollOrderSpec`](#u-8ed1a11ae7) |
| <a id="u-02113103d0"></a>L373–378 | 函数 | 　　↳ `w(d)` | 一道菜的抽取权重：基础权重除以（1 加出现次数的两倍）。 | ← [`E.pickWeightedDish`](#u-2d8edd98ec) |
| <a id="u-8ed1a11ae7"></a>L389–444 | 函数 | 　↳ `E.rollOrderSpec(state, rand, counts)` | 生成一位客人的要求，只围绕现在做得出来的菜：可能指定品类或某种食材，小概率是老饕（要多道、要精细或没耐心），并有 `INN.drinkChance` 的概率配一杯饮料；一道都做不出时返回 `null`。 | → [`E.makeableFoods`](#u-5756a94077) [`E.makeableDishes`](#u-d85a26cc69) [`E.pickWeightedDish`](#u-2d8edd98ec) [`E.innBonus`](#u-3cd0463dba) [`E.makeableDrinks`](#u-685c19202d)<br>← [`E.startBatch`](#u-03c64dc15c) |
| <a id="u-05ff0bbb46"></a>L447–451 | 函数 | 　↳ `E.dishMatchesPref(dish, pref)` | 一道菜是否合客人的口味：没有要求、品类相同或含指定食材。 |  |
| <a id="u-b4396135d9"></a>L453–455 | 函数 | 　↳ `E.initialOrders(now)` | 初始客人列表，固定为空，要点「开始营业」才来人。 |  |
| <a id="u-e9e91cc7a6"></a>L457–459 | 函数 | 　↳ `E.minDishesToOpen()` | 开张至少需要几道能做的菜，默认 5。 | ← [`E.startBatch`](#u-03c64dc15c) |
| <a id="u-771a64e213"></a>L461–467 | 函数 | 　↳ `E.batchDishCap(state)` | 一轮营业里同一道菜最多能上几次，按客人数的 35% 向上取整，至少 3 次。 |  |
| <a id="u-03c64dc15c"></a>L469–493 | 函数 | 　↳ `E.startBatch(state, now)` | 开始一轮营业：上一轮要已结束，能做的菜要够数；随机定 10–15 位客人，全部要求先排好，再把客位坐满。 | → [`E.makeableFoods`](#u-5756a94077) [`E.minDishesToOpen`](#u-e9e91cc7a6) [`E.rollOrderSpec`](#u-8ed1a11ae7) [`E.innSlots`](#u-dc17a8a508) [`E.fillSlot`](#u-891c518248) |
| <a id="u-dc17a8a508"></a>L495–500 | 函数 | 　↳ `E.innSlots(state)` | 当前客位数，客栈升级后变多。 | ← [`E.startBatch`](#u-03c64dc15c) |
| <a id="u-3cd0463dba"></a>L502–513 | 函数 | 　↳ `E.innBonus(state)` | 累加客栈升级带来的耐心、小费和老饕概率加成。 | ← [`E.rollOrderSpec`](#u-8ed1a11ae7) [`E.fillSlot`](#u-891c518248) |
| <a id="u-891c518248"></a>L515–532 | 函数 | 　↳ `E.fillSlot(state, slot, now)` | 从队伍里叫下一位客人坐到指定客位，尽量不和在座的人重复，耐心按客栈升级延长；没人排队就空出客位。 | → [`E.innBonus`](#u-3cd0463dba) [`E.makeOrder`](#u-21a92f343f)<br>← [`E.startBatch`](#u-03c64dc15c) [`E.tick`](#u-800add696b) |
| <a id="u-3c6062bf80"></a>L522–524 | 回调 | 　　↳ `state.orders.forEach(fn) callback(o, i)` | 记下其他客位上还没离开的客人编号。 |  |
| <a id="u-b980ad593d"></a>L525 | 回调 | 　　↳ `D.CUSTOMERS.filter(fn) callback(c)` | （内联小回调） |  |
| <a id="u-52471d26ee"></a>L534–537 | 函数 | 　↳ `E.batchFinished(state)` | 本轮是否已接待完但仍标着营业中。 |  |
| <a id="u-01adb5d592"></a>L540–543 | 函数 | 　↳ `E.upgradeDef(kind, level)` | 取某项升级指定等级的定义，没有时返回 `null`。 |  |
| <a id="u-f90ad5e953"></a>L542 | 回调 | 　　↳ `list.find(fn) callback(u)` | （内联小回调） |  |
| <a id="u-c4295fbdc2"></a>L545–590 | 函数 | 　↳ `E.createInitialState(now)` | 生成一座新农庄：带几块种着东西的地、几样存货和养着的牲口鱼群，缘元为 `CONFIG.startYuan`（服务端会换成玩家自己的余额）。 | → [`E.emptyPlot`](#u-3bfc995569) [`E.emptyPen`](#u-1e34c072ad) [`E.ensureDaily`](#u-333dfd6b98)<br>← [`E.hydrate`](#u-07f6005007) |
| <a id="u-333dfd6b98"></a>L592–625 | 函数 | 　↳ `E.ensureDaily(state, now)` | 换日时重抽庄务、天气和季节并重置营业批次；同时补齐存档里缺少的字段。 | → [`E.dayKey`](#u-4a0974d8ad) [`E.rollDailyClimate`](#u-dfe42b9519) [`E.rollDailyTasks`](#u-54524f9608)<br>← [`E.createInitialState`](#u-c4295fbdc2) [`E.hydrate`](#u-07f6005007) |
| <a id="u-9b35bce536"></a>L627–646 | 函数 | 　↳ `E.levels(state)` | 算出农场、牧场、鱼塘的等级与经验进度，以及客栈评级。 |  |
| <a id="u-08f2b56fd6"></a>L630–643 | 回调 | 　　↳ `['farm', 'ranch', 'pond'].forEach(fn) callback(key)` | 按一条线的经验和门槛算等级、本级起点、下一级和进度。 |  |
| <a id="u-07f6005007"></a>L648–674 | 函数 | 　↳ `E.hydrate(raw, now)` | 网页端拿到存档后的整理：不合格就新建一座，否则补字段并把田地、栏、塘和加工推进到现在。 | → [`E.createInitialState`](#u-c4295fbdc2) [`E.ensureDaily`](#u-333dfd6b98) [`E.settlePlotIssueState`](#u-d011153ada) [`E.feedBatch`](#u-fd173fbb7d) |
| <a id="u-5881b87d6c"></a>L655–657 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p)` | 推进一块地的问题和成熟标记，不记事件。 |  |
| <a id="u-81c816eaeb"></a>L659–661 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p)` | 到点的畜栏改为可收取。 |  |
| <a id="u-6f33d81953"></a>L663–665 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p)` | 到点的鱼塘改为可起网。 |  |
| <a id="u-fb22b55cc5"></a>L677–699 | 函数 | 　↳ `E.settleBatchPenalty(state, b)` | 一轮营业结束时按流失客人的比例扣掉部分收入并降低客栈口碑，缘元不会扣到负数，每轮只结算一次。 | ← [`E.tick`](#u-800add696b) |
| <a id="u-800add696b"></a>L701–815 | 函数 | 　↳ `E.tick(state, now)` | 把整座农庄推进到 `now`：田地、畜栏、鱼塘、扩建、升级、水质、加工、游商和客人依次结算，返回是否有变化和给玩家看的事件。 | → [`E.settlePlotIssueState`](#u-d011153ada) [`E.emptyPlot`](#u-3bfc995569) [`E.emptyPen`](#u-1e34c072ad) [`E.emptyPond`](#u-660a7ea5a6) [`E.feedBatch`](#u-fd173fbb7d) [`E.fillSlot`](#u-891c518248) …+2 |
| <a id="u-d46a2bf65e"></a>L705–712 | 回调 | 　　↳ `state.plots.forEach(fn) callback(p, index)` | 推进一块地，刚成熟时记一条事件。 |  |
| <a id="u-54be45c8a4"></a>L714–720 | 回调 | 　　↳ `state.pens.forEach(fn) callback(p, index)` | 畜栏到点改为可收取并记事件。 |  |
| <a id="u-f48daeb885"></a>L722–728 | 回调 | 　　↳ `state.ponds.forEach(fn) callback(p, index)` | 鱼塘到点改为可起网并记事件。 |  |
| <a id="u-d05c63841b"></a>L749–761 | 回调 | 　　↳ `['field', 'ranch', 'pond', 'inn'].forEach(fn) callback(kind)` | 升级到点就加一级并记事件，计时器异常时清零。 |  |
| <a id="u-df6b931dc6"></a>L773–811 | 回调 | 　　↳ `state.orders.forEach(fn) callback(order, slot)` | 推进一位客人：耐心耗尽或吃完就离席，隔 `CONFIG.nextGuestMs` 叫下一位；全部走完时结束本轮并结算流失。 |  |
| <a id="u-086c63a94e"></a>L793 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |
| <a id="u-a332fc5823"></a>L794 | 回调 | 　　　↳ `state.orders.some(fn) callback(o)` | （内联小回调） |  |

### `app/farm.js` <a id="f-91f4013c4d"></a>

> 农庄的存取、好友和串门：在事务里读写 `players.state_json` 的 `farm` 字段以及 `friends`、`friend_requests` 表，载入 `farm-engine/` 的规则并把旧版存档换新。缘元只以 `balance` 为准。导出 `getFarmState`、`farmAction`、`getFarmSocial`、`sendFriendRequest`、`respondFriendRequest`、`removeFriend`、`visitFarm`、`stealFarm`、`readInbox`，由 `app/server.js` 挂到 `/api/farm/*`。

- 类型 js · 524 行 · 25,334 字节 · blob `83e9bce0e5` · 解析：acorn (module) · 索引单元 135
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/server.js`](#f-75230ab44c)、[`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-96ad5450dc"></a>L8 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-88d4e5fb8a"></a>L9 | `node:fs` | `fs` | 外部模块 |
| <a id="u-64e559a562"></a>L10 | `node:vm` | `vm` | 外部模块 |
| <a id="u-0a39898414"></a>L11 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-7ca2ae1500"></a>L12 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-ed1883cabf"></a>L13 | `./profile.js` | `ownerLabel, profileColumns, profileOf` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-de66dd0f18"></a>L14 | `./util.js` | `dayStringShanghai` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`catalog`](#u-1d51a5031f)、[`farmEngine`](#u-9dbc0df6db)、[`createInitialFarmState`](#u-03eff968f2)、[`stealAmountForPct`](#u-a0cc337465)、[`normalizeFarm`](#u-be26110e8c)、[`FARM_ACTIONS`](#u-40293f3379)、[`getFarmState`](#u-26af5c88f9)、[`farmAction`](#u-0c3eaa7253)、[`FRIEND_MAX`](#u-59a482e513)、[`getFarmSocial`](#u-425f2238e6)、[`sendFriendRequest`](#u-f0d1ce2e66)、[`respondFriendRequest`](#u-e9ad8e93d9)、[`removeFriend`](#u-7554ef5ee7)、[`visitFarm`](#u-50cf7c1192)、[`stealFarm`](#u-5317242903)、[`readInbox`](#u-5ff07fc4a1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1d51a5031f"></a>L16 | const | `catalog` | 导出的农庄数值表：模块加载时同步读取并解析 `data/farm-catalog.json`，规则引擎和本文件都用它；网页端用的是 `farm/js/data.js` 里同步过去的一份。 |  |
| <a id="u-0fb656f915"></a>L17 | const | `{ CONFIG: C, FRIEND_RULES: FRIENDS, PRODUCTS, CROPS, ANIMALS, SPECIES, RATINGS }` | 从数值表里取出常用的几部分，`C` 是通用配置，`FRIENDS` 是好友与祈福规则。 |  |
| <a id="u-ec843c780a"></a>L19 | 函数 | `byId(list, id)` | 按 `id` 在列表里找一项，没有时返回 `null`。 | ← [`upgradeOldFarm`](#u-aa44bd1c23) [`normalizePlot`](#u-ccd24abc94) [`normalizeFarm`](#u-be26110e8c) [`stealFarm`](#u-5317242903) |
| <a id="u-a4d7978442"></a>L19 | 回调 | ↳ `list.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-73c203dfd6"></a>L20 | 函数 | `productName(id)` | 按编号取货品中文名，只认 `PRODUCTS` 自己的键，否则原样返回编号。 | ← [`harvestOne`](#u-1cb30db5b1) [`visitView`](#u-253fec0ca5) [`stealFarm`](#u-5317242903) |
| <a id="u-83cbf7067b"></a>L22–28 | 函数 | `getLevel(xp, thresholds)` | 按累计经验和门槛表算等级，从 1 开始；经引擎沙盒供 `E.levels` 使用。 | ← [`getRating`](#u-efc936f108) |
| <a id="u-9b69475d82"></a>L24–26 | 回调 | ↳ `thresholds.forEach(fn) callback(need, index)` | 每达到一个门槛就把等级提到对应级。 |  |
| <a id="u-efc936f108"></a>L30–42 | 函数 | `getRating(rep)` | 按客栈口碑算评级：名称、下一级和进度；口碑为负时 `signedProgress` 也是负的。 | → [`getLevel`](#u-83cbf7067b) |
| <a id="u-a7311e92f6"></a>L31 | 回调 | ↳ `RATINGS.map(fn) callback(rating)` | （内联小回调） |  |
| <a id="u-06b36b9381"></a>L45–56 | 函数 | `loadEngine()` | 用 `node:vm` 依次运行 `farm-engine/` 的五个脚本，给它们一个只带数值表的 `window`，返回 `YYZ_ENGINE`；再把 `dayKey` 换成北京时间 04:00 换日的版本。 | ← [`farmEngine`](#u-9dbc0df6db) |
| <a id="u-91cbe9bfb9"></a>L54 | 函数 | ↳ `engine.dayKey(ms)` | 按北京时间、每天 `CONFIG.taskResetHour` 点换日，返回日期键。 | → [`dayStringShanghai`](#u-c34320818e) |
| <a id="u-9dbc0df6db"></a>L58 | const | `farmEngine` | 导出的规则引擎，测试也直接用它。 | → [`loadEngine`](#u-06b36b9381) |
| <a id="u-c410e333b2"></a>L59 | const | `E` | `farmEngine` 的简写。 |  |
| <a id="u-d8a0586c4b"></a>L61 | 注释 | `---------- 存档 ----------` |  |  |
| <a id="u-30d5c3dd2f"></a>L64 | const | `UNIT_SCALE_VERSION` | 存档的份数单位版本，低于 2 的旧存档要先经 `upgradeOldFarm` 换算。 |  |
| <a id="u-01473cafe3"></a>L65 | const | `OLD_YIELD` 键：`rice` | 旧版里一茬产量不是 2 份的作物，换算库存时用。 |  |
| <a id="u-17a29c00c4"></a>L66 | const | `PROGRESS` | 存档里几项累计数值的字段名：三种经验、客栈口碑和接待人数。 |  |
| <a id="u-f6fbd2af34"></a>L67 | const | `UPGRADES` | 四种升级的键。 |  |
| <a id="u-a09576d658"></a>L69 | 函数 | `isObject(value)` | 是否是普通对象，数组和空值不算。 | ← [`upgradeOldFarm`](#u-aa44bd1c23) [`normalizeFarm`](#u-be26110e8c) |
| <a id="u-f33933e7ab"></a>L70 | 函数 | `whole(value)` | 取整并保证不小于 0，不是数字时为 0。 | ← [`stealAmountForPct`](#u-a0cc337465) [`normalizeFarm`](#u-be26110e8c) |
| <a id="u-8a452f9887"></a>L71 | 函数 | `clamp(value, min, max)` | 取整并限制在区间内。 | ← [`blessingLayers`](#u-7d31a422f3) [`stealAmountForPct`](#u-a0cc337465) [`normalizePlot`](#u-ccd24abc94) |
| <a id="u-03eff968f2"></a>L73–98 | 函数 | `createInitialFarmState(now)` | 新开一座空农庄：六块空地、四个空栏、三口空塘和 `CONFIG.initialInventory` 的存货，经验都从 0 开始；不含缘元。 | ← [`normalizeFarm`](#u-be26110e8c) |
| <a id="u-f01d2a0853"></a>L82 | 回调 | ↳ `Array.from({ length: C.initialPlots }) callback()` | （内联小回调） |  |
| <a id="u-1c12c549a4"></a>L86 | 回调 | ↳ `Array.from({ length: C.penCount }) callback(_, i)` | （内联小回调） |  |
| <a id="u-df364a6666"></a>L87 | 回调 | ↳ `Array.from({ length: C.pondCount }) callback(_, i)` | （内联小回调） |  |
| <a id="u-4c84e9f92a"></a>L88 | 回调 | ↳ `UPGRADES.map(fn) callback(kind)` | （内联小回调） |  |
| <a id="u-aa44bd1c23"></a>L101–114 | 函数 | `upgradeOldFarm(farm, now)` | 旧版存档换成新的，只做一次：作物库存按「能收几茬」等值换算，清掉桌上的客人，庄务重抽；当天已领过庄务奖励的仍算已领。 | → [`isObject`](#u-a09576d658) [`byId`](#u-ec843c780a) [`dayStringShanghai`](#u-c34320818e)<br>← [`normalizeFarm`](#u-be26110e8c) |
| <a id="u-7d31a422f3"></a>L117–123 | 函数 | `blessingLayers(plot)` | 整理一块地的祈福层：每层限制在上限内；旧数据只有总数时按每层上限拆开。 | → [`clamp`](#u-8a452f9887)<br>← [`normalizePlot`](#u-ccd24abc94) |
| <a id="u-3f19dc7b33"></a>L119 | 回调 | ↳ `plot.blessingLayers.slice(0, max).map(fn) callback(pct)` | （内联小回调） |  |
| <a id="u-46f9118e56"></a>L125 | 函数 | `sum(list)` | 把一组数加起来，用来求各层祈福的合计百分比。 | ← [`setBlessing`](#u-5cfb0f3df1) [`harvestOne`](#u-1cb30db5b1) [`visitView`](#u-253fec0ca5) |
| <a id="u-dcd666fdec"></a>L125 | 回调 | ↳ `list.reduce(fn) callback(total, n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5cfb0f3df1"></a>L127–130 | 函数 | `setBlessing(plot, layers)` | 写入祈福层并同步更新总百分比。 | → [`sum`](#u-46f9118e56)<br>← [`normalizePlot`](#u-ccd24abc94) [`harvestOne`](#u-1cb30db5b1) [`plant`](#u-6768fc3380) |
| <a id="u-a0cc337465"></a>L133–138 | 函数 | `stealAmountForPct(cropYield, pct)` | 按产量和百分比算摘走几份：整数、至少 1 份，正常落在产量的 5%–10%。 | → [`whole`](#u-f33933e7ab) [`clamp`](#u-8a452f9887)<br>← [`normalizePlot`](#u-ccd24abc94) [`stealFarm`](#u-5317242903) |
| <a id="u-ccd24abc94"></a>L140–150 | 函数 | `normalizePlot(plot)` | 整理一块地：不认识的作物清掉，访客的比例和份数补成合法值，再整理祈福。 | → [`byId`](#u-ec843c780a) [`clamp`](#u-8a452f9887) [`stealAmountForPct`](#u-a0cc337465) [`setBlessing`](#u-5cfb0f3df1) [`blessingLayers`](#u-7d31a422f3) |
| <a id="u-be26110e8c"></a>L153–188 | 函数 | `normalizeFarm(raw, now)` | 读档时整理农庄：没有 `version: 1` 就新开一座，旧版份数的先换算；删掉存档里的 `yuan`，库存、变异、品质只留合法的非负整数且品质不超过库存，田地、栏、塘补足并截断，补齐其余字段并按日重置庄务。 | → [`createInitialFarmState`](#u-03eff968f2) [`upgradeOldFarm`](#u-aa44bd1c23) [`isObject`](#u-a09576d658) [`whole`](#u-f33933e7ab) [`byId`](#u-ec843c780a)<br>← [`load`](#u-f55bd1dad9) |
| <a id="u-f21564fd3a"></a>L162 | 回调 | ↳ `Object.entries(goods).filter(fn) callback([id])` | （内联小回调） |  |
| <a id="u-a6407b4c48"></a>L162 | 回调 | ↳ `Object.entries(goods).filter(([id]) => Object.hasOwn(PRODUC…([id, n])` | （内联小回调） |  |
| <a id="u-1843aaf33e"></a>L163 | 回调 | ↳ `Object.entries(isObject(farm.mutant) ? farm.mutant : {}).ma…([id, n])` | （内联小回调） |  |
| <a id="u-419ad081ce"></a>L165–168 | 回调 | ↳ `Object.entries(isObject(farm.quality) ? farm.quality : {}).…([id, q])` | 带品质的份数裁到不超过库存。 |  |
| <a id="u-48c1d2348d"></a>L172 | 回调 | ↳ `[...list, ...fresh[key].slice(list.length)].map(fn) callback(item, i)` | （内联小回调） |  |
| <a id="u-85ac3aca80"></a>L175–177 | 回调 | ↳ `farm.pens.forEach(fn) callback(pen, i)` | 不认识的动物换成空栏。 |  |
| <a id="u-1ba8708ad3"></a>L178–180 | 回调 | ↳ `farm.ponds.forEach(fn) callback(pond, i)` | 不认识的鱼种换成空塘。 |  |
| <a id="u-f55bd1dad9"></a>L191–202 | 函数 | `async load(conn, playerId, now)` | 读出玩家存档（不存在抛 404），整理农庄、把 `balance` 临时放进 `farm.yuan`，用 `E.tick` 推进到 `now`；返回带显示名、头像、事件和是否有变化的对象，本身不写库。 | → [`HttpError`](#u-3d8d4af116) [`profileOf`](#u-9bc17f5090) [`normalizeFarm`](#u-be26110e8c) [`ownerLabel`](#u-626a99a410)<br>← [`getFarmState`](#u-26af5c88f9) [`farmAction`](#u-0c3eaa7253) [`getFarmSocial`](#u-425f2238e6) [`sendFriendRequest`](#u-f0d1ce2e66) [`respondFriendRequest`](#u-e9ad8e93d9) [`removeFriend`](#u-7554ef5ee7) …+3 |
| <a id="u-9c4b7a4684"></a>L204–213 | 函数 | `async save(conn, game)` | 把农庄写回 `state_json`：`farm.yuan` 写回 `balance`，不留在农庄里；同时递增 `version`。缘元不是有限数字时抛错，不写坏存档。 | ← [`getFarmState`](#u-26af5c88f9) [`farmAction`](#u-0c3eaa7253) [`visitFarm`](#u-50cf7c1192) [`stealFarm`](#u-5317242903) [`readInbox`](#u-5ff07fc4a1) |
| <a id="u-a9c2afa823"></a>L215 | 函数 | `unreadOf(farm)` | 统计收件箱里未读来信数。 | ← [`payload`](#u-61cfc2710b) [`socialOf`](#u-9f03314dd9) [`readInbox`](#u-5ff07fc4a1) |
| <a id="u-07ce60121b"></a>L215 | 回调 | ↳ `farm.inbox.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-61cfc2710b"></a>L217–227 | 函数 | `payload(game)` | 拼农庄接口的响应：编号、显示名、头像、余额、整座农庄、服务器时间、未读来信数和事件。 | → [`unreadOf`](#u-a9c2afa823)<br>← [`getFarmState`](#u-26af5c88f9) [`farmAction`](#u-0c3eaa7253) [`stealFarm`](#u-5317242903) |
| <a id="u-c46b61d9d2"></a>L229 | 注释 | `---------- 动作 ----------` |  |  |
| <a id="u-a9f7d9cebb"></a>L232 | 函数 | `indexOf(body)` | 取请求里的格子序号，不是整数时返回 -1，使其对应不到任何格子。 | ← [`plant`](#u-6768fc3380) [`ACTIONS.fix`](#u-f23e78a5f7) [`ACTIONS.fertilize`](#u-285f9d6105) [`ACTIONS.harvest`](#u-521f587379) [`ACTIONS.clear_plot`](#u-ff3ae23f56) [`ACTIONS.feed_pen`](#u-9618aef501) …+10 |
| <a id="u-93dcd008f8"></a>L233 | 函数 | `textOf(value)` | 只接受字符串参数，其他类型一律当空串。 | ← [`plant`](#u-6768fc3380) [`ACTIONS.expand`](#u-bbe0893737) [`ACTIONS.upgrade`](#u-313b55ad48) [`ACTIONS.process`](#u-9ff2a6b60a) [`ACTIONS.buy_animal`](#u-8e98bc30a0) [`ACTIONS.stock_pond`](#u-467d5df611) …+5 |
| <a id="u-1cb30db5b1"></a>L236–270 | 函数 | `harvestOne(farm, index, now)` | 收一块地：先由引擎按产量入仓，再扣掉好友摘走的份数、加上各层祈福，品质标签相应扣减；访客的比例转成下一茬的祈福。 | → [`sum`](#u-46f9118e56) [`setBlessing`](#u-5cfb0f3df1) [`productName`](#u-73c203dfd6)<br>← [`harvestAll`](#u-f2278a058b) [`ACTIONS.harvest`](#u-521f587379) |
| <a id="u-f2a340a32c"></a>L243 | 回调 | ↳ `plot.visitors.map(fn) callback(visitor)` | （内联小回调） |  |
| <a id="u-6ece42b093"></a>L245 | 回调 | ↳ `plot.blessingLayers.map(fn) callback(pct)` | （内联小回调） |  |
| <a id="u-bb9d5ca0e5"></a>L254 | 回调 | ↳ `plot.visitors.slice(0, FRIENDS.maxBlessingLayers).map(fn) c…(visitor)` | （内联小回调） |  |
| <a id="u-f2278a058b"></a>L272–276 | 函数 | `harvestAll(farm, now)` | 动作 `harvest_all`：逐块尝试收获，一块都不能收时返回提示。 | → [`harvestOne`](#u-1cb30db5b1)<br>← [`ACTIONS.harvest_all`](#u-2bfda9abb3) |
| <a id="u-0f3bc592dc"></a>L273 | 回调 | ↳ `farm.plots.map(fn) callback(_, index)` | （内联小回调） |  |
| <a id="u-65d8e8d0e5"></a>L273 | 回调 | ↳ `farm.plots.map((_, index) => harvestOne(farm, index, now)).…(result)` | （内联小回调） |  |
| <a id="u-fb86505e56"></a>L275 | 回调 | ↳ `done.map(fn) callback(result)` | （内联小回调） |  |
| <a id="u-6768fc3380"></a>L278–287 | 函数 | `plant(farm, body, now)` | 动作 `plant`：由引擎播种，再把这块地上一茬留下的祈福放回去。 | → [`indexOf`](#u-a9f7d9cebb) [`textOf`](#u-93dcd008f8) [`setBlessing`](#u-5cfb0f3df1) |
| <a id="u-fbf4d57745"></a>L289–322 | const | `ACTIONS` 键：`plant` `fix` `fertilize` `harvest` `care_all` `harvest_all` `clear_plot` `expand` `upgrade` `process` `process_all` `buy_animal` … | 动作名到处理函数的对照表，处理函数返回 `{ ok, message }`；`farmAction` 按请求里的 `action` 查它。 |  |
| <a id="u-f23e78a5f7"></a>L291 | 函数 | ↳ `ACTIONS.fix(farm, body, now)` | 动作 `fix`：处理一块地的问题。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-285f9d6105"></a>L292 | 函数 | ↳ `ACTIONS.fertilize(farm, body, now)` | 动作 `fertilize`：给一块地施肥。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-521f587379"></a>L293 | 函数 | ↳ `ACTIONS.harvest(farm, body, now)` | 动作 `harvest`：收一块地，走 `harvestOne` 以算上摘走和祈福。 | → [`harvestOne`](#u-1cb30db5b1) [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-f4912065e5"></a>L294 | 函数 | ↳ `ACTIONS.care_all(farm, body, now)` | 动作 `care_all`：处理所有有问题的地。 |  |
| <a id="u-2bfda9abb3"></a>L295 | 函数 | ↳ `ACTIONS.harvest_all(farm, body, now)` | 动作 `harvest_all`：收所有成熟的地。 | → [`harvestAll`](#u-f2278a058b) |
| <a id="u-ff3ae23f56"></a>L296 | 函数 | ↳ `ACTIONS.clear_plot(farm, body)` | 动作 `clear_plot`：清空一块地，不退钱。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-bbe0893737"></a>L297 | 函数 | ↳ `ACTIONS.expand(farm, body, now)` | 动作 `expand`：扩建田地、畜栏或鱼塘。 | → [`textOf`](#u-93dcd008f8) |
| <a id="u-313b55ad48"></a>L298 | 函数 | ↳ `ACTIONS.upgrade(farm, body, now)` | 动作 `upgrade`：开始田地、牧场、鱼塘或客栈的升级。 | → [`textOf`](#u-93dcd008f8) |
| <a id="u-9ff2a6b60a"></a>L299 | 函数 | ↳ `ACTIONS.process(farm, body, now)` | 动作 `process`：把一种原料排进加工台。 | → [`textOf`](#u-93dcd008f8) |
| <a id="u-11a9c4439f"></a>L300 | 函数 | ↳ `ACTIONS.process_all(farm, body, now)` | 动作 `process_all`：把所有能加工的原料排进加工台。 |  |
| <a id="u-8e98bc30a0"></a>L301 | 函数 | ↳ `ACTIONS.buy_animal(farm, body)` | 动作 `buy_animal`：买幼崽放进空栏。 | → [`textOf`](#u-93dcd008f8) |
| <a id="u-9618aef501"></a>L302 | 函数 | ↳ `ACTIONS.feed_pen(farm, body, now)` | 动作 `feed_pen`：喂一个畜栏。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-0a2d3769e9"></a>L303 | 函数 | ↳ `ACTIONS.collect_pen(farm, body)` | 动作 `collect_pen`：收取一个畜栏。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-5f4a68af40"></a>L304 | 函数 | ↳ `ACTIONS.clean_pen(farm, body)` | 动作 `clean_pen`：清扫一个畜栏。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-27b0edc157"></a>L305 | 函数 | ↳ `ACTIONS.collect_all_pens(farm)` | 动作 `collect_all_pens`：收取所有可收的畜栏。 |  |
| <a id="u-185a5273f5"></a>L306 | 函数 | ↳ `ACTIONS.clean_all_pens(farm)` | 动作 `clean_all_pens`：清扫所有畜栏。 |  |
| <a id="u-a9eed82986"></a>L307 | 函数 | ↳ `ACTIONS.clear_pen(farm, body)` | 动作 `clear_pen`：清空一个畜栏，不退钱。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-467d5df611"></a>L308 | 函数 | ↳ `ACTIONS.stock_pond(farm, body, now)` | 动作 `stock_pond`：往空塘投鱼苗。 | → [`indexOf`](#u-a9f7d9cebb) [`textOf`](#u-93dcd008f8) |
| <a id="u-023a5df144"></a>L309 | 函数 | ↳ `ACTIONS.feed_pond(farm, body, now)` | 动作 `feed_pond`：给一口塘撒食。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-be6f1f508a"></a>L310 | 函数 | ↳ `ACTIONS.oxygenate_pond(farm, body)` | 动作 `oxygenate_pond`：给一口塘增氧。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-4ef28c0ebe"></a>L311 | 函数 | ↳ `ACTIONS.harvest_pond(farm, body, now)` | 动作 `harvest_pond`：起一口塘。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-772a954ab8"></a>L312 | 函数 | ↳ `ACTIONS.harvest_all_ponds(farm, body, now)` | 动作 `harvest_all_ponds`：起所有长成的塘。 |  |
| <a id="u-21dbb11f4a"></a>L313 | 函数 | ↳ `ACTIONS.clear_pond(farm, body)` | 动作 `clear_pond`：清空一口塘，不退钱。 | → [`indexOf`](#u-a9f7d9cebb) |
| <a id="u-e9ae0568b4"></a>L314 | 函数 | ↳ `ACTIONS.livestock_care_all(farm, body, now)` | 动作 `livestock_care_all`：畜栏和鱼塘一键照料。 |  |
| <a id="u-30f669cc36"></a>L315 | 函数 | ↳ `ACTIONS.livestock_harvest_all(farm, body, now)` | 动作 `livestock_harvest_all`：畜栏和鱼塘一键收取。 |  |
| <a id="u-21e7fb0179"></a>L316 | 函数 | ↳ `ACTIONS.start_batch(farm, body, now)` | 动作 `start_batch`：客栈开始一轮营业。 |  |
| <a id="u-6ef0462780"></a>L317 | 函数 | ↳ `ACTIONS.serve_order(farm, body, now)` | 动作 `serve_order`：给指定客位上一道菜或配饮。 | → [`indexOf`](#u-a9f7d9cebb) [`textOf`](#u-93dcd008f8) |
| <a id="u-33faaef9dd"></a>L318 | 函数 | ↳ `ACTIONS.claim_task(farm, body)` | 动作 `claim_task`：领取单项庄务奖励。 | → [`textOf`](#u-93dcd008f8) |
| <a id="u-fb1caf6603"></a>L319 | 函数 | ↳ `ACTIONS.claim_daily(farm)` | 动作 `claim_daily`：领取全部庄务完成的额外奖励。 |  |
| <a id="u-394c831c35"></a>L320 | 函数 | ↳ `ACTIONS.sell_product(farm, body)` | 动作 `sell_product`：按常价卖货，`all` 为真时卖掉全部库存。 | → [`textOf`](#u-93dcd008f8) |
| <a id="u-296720224f"></a>L321 | 函数 | ↳ `ACTIONS.merchant_sell(farm, body, now)` | 动作 `merchant_sell`：把货卖给游商。 | → [`textOf`](#u-93dcd008f8) |
| <a id="u-40293f3379"></a>L323 | const | `FARM_ACTIONS` | 导出全部动作名，测试用它逐个检查。 |  |
| <a id="u-26af5c88f9"></a>L325–331 | 函数 | `async getFarmState(session, body, now = Date.now())` | 接口 `/api/farm/state`：读取农庄并推进到现在。 | → [`withTransaction`](#u-a1db5820a4) [`load`](#u-f55bd1dad9) [`save`](#u-9c4b7a4684) [`payload`](#u-61cfc2710b) |
| <a id="u-c84402ea1b"></a>L326–330 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内载入农庄，有变化才保存，返回响应。 |  |
| <a id="u-0c3eaa7253"></a>L333–342 | 函数 | `async farmAction(session, body, now = Date.now())` | 接口 `/api/farm/action`：动作名不是 `ACTIONS` 自有键时抛 400，否则在事务里执行并保存，返回提示和最新农庄。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`load`](#u-f55bd1dad9) [`save`](#u-9c4b7a4684) [`payload`](#u-61cfc2710b) |
| <a id="u-a9e699214e"></a>L335–341 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内载入农庄、执行动作；动作没成功就抛 400 且不保存。 |  |
| <a id="u-966a633871"></a>L344 | 注释 | `---------- 好友 ----------` |  |  |
| <a id="u-59a482e513"></a>L347 | const | `FRIEND_MAX` | 好友加发出的申请的上限，也是收到的申请最多列出的条数。 |  |
| <a id="u-be0c45d1c3"></a>L349–354 | 函数 | `targetOf(session, body)` | 从 `body.player` 取目标农庄号，去空格并转大写；为空或是自己时抛 400。 | → [`textOf`](#u-93dcd008f8) [`HttpError`](#u-3d8d4af116)<br>← [`sendFriendRequest`](#u-f0d1ce2e66) [`respondFriendRequest`](#u-e9ad8e93d9) [`removeFriend`](#u-7554ef5ee7) [`visitFarm`](#u-50cf7c1192) [`stealFarm`](#u-5317242903) |
| <a id="u-d3c4645f07"></a>L357 | 函数 | `pairOf(a, b)` | 把两个编号按大小排好，对应 `friends` 表一对好友只存一行的写法。 | ← [`areFriends`](#u-bb06dc9e60) [`befriend`](#u-e88df8a52b) [`removeFriend`](#u-7554ef5ee7) |
| <a id="u-bb06dc9e60"></a>L359–362 | 函数 | `async areFriends(conn, a, b)` | 两人是否是好友。 | → [`pairOf`](#u-d3c4645f07)<br>← [`requireFriend`](#u-e7de9ae5d5) [`sendFriendRequest`](#u-f0d1ce2e66) [`removeFriend`](#u-7554ef5ee7) |
| <a id="u-e7de9ae5d5"></a>L364–366 | 函数 | `async requireFriend(conn, a, b)` | 不是好友时抛 403。 | → [`areFriends`](#u-bb06dc9e60) [`HttpError`](#u-3d8d4af116)<br>← [`visitFarm`](#u-50cf7c1192) [`stealFarm`](#u-5317242903) |
| <a id="u-947aa31b16"></a>L368–371 | 函数 | `async requestStatus(conn, from, to)` | 查一方发给另一方的申请状态，没有时为 `undefined`。 | ← [`sendFriendRequest`](#u-f0d1ce2e66) [`respondFriendRequest`](#u-e9ad8e93d9) |
| <a id="u-ba65bca6cc"></a>L373–380 | 函数 | `async requireRoom(conn, playerId, message)` | 好友数加自己待处理的申请数到上限时抛 400。 | → [`HttpError`](#u-3d8d4af116)<br>← [`sendFriendRequest`](#u-f0d1ce2e66) [`respondFriendRequest`](#u-e9ad8e93d9) |
| <a id="u-e88df8a52b"></a>L383–386 | 函数 | `async befriend(conn, a, b)` | 写入好友关系，并删掉两人之间的所有申请。 | → [`pairOf`](#u-d3c4645f07)<br>← [`sendFriendRequest`](#u-f0d1ce2e66) [`respondFriendRequest`](#u-e9ad8e93d9) |
| <a id="u-9f03314dd9"></a>L388–403 | 函数 | `async socialOf(conn, game)` | 组装好友页数据：自己的农庄号和名字、好友、收到的申请、发出的申请、收件箱和未读数。 | → [`people`](#u-b19b2652f7) [`unreadOf`](#u-a9c2afa823)<br>← [`getFarmSocial`](#u-425f2238e6) [`sendFriendRequest`](#u-f0d1ce2e66) [`respondFriendRequest`](#u-e9ad8e93d9) [`removeFriend`](#u-7554ef5ee7) |
| <a id="u-b19b2652f7"></a>L389–392 | 函数 | ↳ `async people(sql, params)` | 按给出的 `FROM` 语句查一批玩家，转成编号、显示名和头像。 | → [`profileColumns`](#u-cbf8ba0805) [`ownerLabel`](#u-626a99a410)<br>← [`socialOf`](#u-9f03314dd9) |
| <a id="u-90d187dcd9"></a>L391 | 回调 | 　↳ `rows.map(fn) callback({ id, nickname, avatar })` | （内联小回调） |  |
| <a id="u-425f2238e6"></a>L405–407 | 函数 | `async getFarmSocial(session, body, now = Date.now())` | 接口 `/api/farm/social`：读取好友、申请和收件箱，不写库。 | → [`withTransaction`](#u-a1db5820a4) [`socialOf`](#u-9f03314dd9) [`load`](#u-f55bd1dad9) |
| <a id="u-46734fd5ac"></a>L406 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-f0d1ce2e66"></a>L409–425 | 函数 | `async sendFriendRequest(session, body, now = Date.now())` | 接口 `/api/farm/friend/request`：发好友申请。对方也申请过就直接成为好友；已是好友、已申请过、人数到上限时拒绝，被对方拒绝过的要等对方来加。 | → [`targetOf`](#u-be0c45d1c3) [`withTransaction`](#u-a1db5820a4) [`load`](#u-f55bd1dad9) [`areFriends`](#u-bb06dc9e60) [`HttpError`](#u-3d8d4af116) [`requestStatus`](#u-947aa31b16) …+3 |
| <a id="u-ae7c89193b"></a>L412–424 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内完成申请的各项检查和写入，返回最新的好友数据。 |  |
| <a id="u-e9ad8e93d9"></a>L427–442 | 函数 | `async respondFriendRequest(session, body, now = Date.now())` | 接口 `/api/farm/friend/respond`：同意或拒绝别人的申请，只能处理发给自己且还在等待的。 | → [`targetOf`](#u-be0c45d1c3) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`requestStatus`](#u-947aa31b16) [`requireRoom`](#u-ba65bca6cc) [`befriend`](#u-e88df8a52b) …+2 |
| <a id="u-c0c3163222"></a>L432–441 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内同意（结为好友）或拒绝（标记 `rejected`），返回最新的好友数据。 |  |
| <a id="u-7554ef5ee7"></a>L445–454 | 函数 | `async removeFriend(session, body, now = Date.now())` | 接口 `/api/farm/friend/remove`：删除好友；还不是好友时撤回自己待处理的申请。 | → [`targetOf`](#u-be0c45d1c3) [`withTransaction`](#u-a1db5820a4) [`areFriends`](#u-bb06dc9e60) [`pairOf`](#u-d3c4645f07) [`socialOf`](#u-9f03314dd9) [`load`](#u-f55bd1dad9) |
| <a id="u-5a3209c3cd"></a>L448–453 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内删除好友或申请，返回最新的好友数据。 |  |
| <a id="u-fba666cb22"></a>L456 | 注释 | `---------- 串门 ----------` |  |  |
| <a id="u-253fec0ca5"></a>L459–476 | 函数 | `visitView(game, viewer)` | 给来访好友看的农庄：主人的名字和头像、各项等级、每块地的作物和访客名字；不带库存、缘元和收件箱，也不透露其他访客的编号。 | → [`productName`](#u-73c203dfd6) [`ownerLabel`](#u-626a99a410) [`sum`](#u-46f9118e56)<br>← [`visitFarm`](#u-50cf7c1192) [`stealFarm`](#u-5317242903) |
| <a id="u-9ef5e3cae1"></a>L466–474 | 回调 | ↳ `farm.plots.map(fn) callback(plot, index)` | 一块地的公开信息：作物、问题、成熟时间、访客和下一茬的祈福合计，`mine` 标出自己摘过的。 |  |
| <a id="u-7ab95d8fd4"></a>L472 | 回调 | 　↳ `plot.visitors.map(fn) callback(visitor)` | （内联小回调） |  |
| <a id="u-96f2ae9a7b"></a>L473 | 回调 | 　↳ `plot.visitors.map(fn) callback(visitor)` | （内联小回调） |  |
| <a id="u-50cf7c1192"></a>L478–486 | 函数 | `async visitFarm(session, body, now = Date.now())` | 接口 `/api/farm/visit`：好友才能看，返回 `visitView`。 | → [`targetOf`](#u-be0c45d1c3) [`withTransaction`](#u-a1db5820a4) [`requireFriend`](#u-e7de9ae5d5) [`load`](#u-f55bd1dad9) [`save`](#u-9c4b7a4684) [`visitView`](#u-253fec0ca5) |
| <a id="u-4b014c318d"></a>L480–485 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内确认是好友，把对方农庄推进到现在，有变化就保存。 |  |
| <a id="u-5317242903"></a>L489–514 | 函数 | `async stealFarm(session, body, now = Date.now())` | 接口 `/api/farm/steal`：摘走好友一块成熟作物的 5%–10%，至少 1 份；每人每茬一次，每块地最多三人。 | → [`targetOf`](#u-be0c45d1c3) [`indexOf`](#u-a9f7d9cebb) [`withTransaction`](#u-a1db5820a4) [`requireFriend`](#u-e7de9ae5d5) [`load`](#u-f55bd1dad9) [`HttpError`](#u-3d8d4af116) …+6 |
| <a id="u-d88ab56952"></a>L492–513 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内校验好友关系和地块状态，给来访者入仓、在对方地上留下访客并写一封来信，同时保存两份存档。 |  |
| <a id="u-e7970bdc04"></a>L500 | 回调 | 　↳ `plot.visitors.some(fn) callback(visitor)` | （内联小回调） |  |
| <a id="u-5ff07fc4a1"></a>L516–524 | 函数 | `async readInbox(session, body, now = Date.now())` | 接口 `/api/farm/inbox/read`：把收件箱全部标为已读。 | → [`withTransaction`](#u-a1db5820a4) [`load`](#u-f55bd1dad9) [`unreadOf`](#u-a9c2afa823) [`save`](#u-9c4b7a4684) |
| <a id="u-876ed12801"></a>L517–523 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务内逐条置 `read`，有未读或农庄有变化才保存。 |  |

### `app/idempotent.js` <a id="f-3d5222ed76"></a>

> 改存档的请求共用的幂等流程：同一个请求编号只执行一次。导出 `runIdempotent`，由 `draw.js` 和 `recycle.js` 使用。

- 类型 js · 51 行 · 2,273 字节 · blob `54fb0e8c3a` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/draw.js`](#f-4d730287a9)、[`app/recycle.js`](#f-1979374fe1)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/state.js`](#f-607e749407)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5957477108"></a>L2 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-852dc9e5f3"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-7ca2f17f8e"></a>L4 | `./state.js` | `applyDynamicState, publicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-ae27a025b7"></a>L5 | `./util.js` | `nowSec, sha256Hex` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`runIdempotent`](#u-6032346e3c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6032346e3c"></a>L8–51 | 函数 | `async runIdempotent(session, body, action, mutate)` | 带幂等保护的存档修改通用流程。要求 `body.request_id`（去首尾空白并截到 64 字符，缺失抛 400「缺少请求编号。」），以 `sha256Hex(JSON.stringify(body))` 作为请求指纹，在一个事务里读出玩家存档、查 `idempotency` 表做重放或冲突判断。未命中时执行 `mutate(conn, state)`、`applyDynamicState`，把 `{ ...extras, state: publicState(state) }`（去掉农庄存档）作为响应，同时更新 `players.state_json`（`version + 1`）并写入幂等记录。`mutate` 抛错时整个事务回滚。`draw`、`setAutoSell` 和 `recycle` 都基于它。 | → [`HttpError`](#u-3d8d4af116) [`sha256Hex`](#u-34351acb76) [`withTransaction`](#u-a1db5820a4) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b) [`publicState`](#u-081bed2479)<br>← [`draw`](#u-8ef6488261) [`setAutoSell`](#u-a99a05d5aa) [`recycle`](#u-18f97aa3fd) |
| <a id="u-e707af26b2"></a>L13–50 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务回调本体：`SELECT state_json FROM players ... FOR UPDATE` 读存档（无行抛 404「玩家不存在。」）；按 `(player_id, request_id)` 查 `idempotency`，`request_hash` 不一致抛 409「请求编号与内容不一致，请刷新后重试。」，`response_json` 为空抛 409「请求正在处理，请稍后重试。」，否则直接返回已存的响应。未命中则调用 `mutate`、刷新动态字段并去掉响应里的农庄存档，`UPDATE players SET state_json = ?, version = version + 1`，再 `INSERT INTO idempotency`（`status = 'done'`，`response_json` 含完整 `state`）；`mutate` 抛错会使整个事务回滚、不留幂等记录。 |  |

### `app/limits.js` <a id="f-5a5c51a8c6"></a>

> 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。`server.js`、`play/routes.js`、`duel/index.js` 和 `expedition/index.js` 的接口都用它，玩家地址只认 `req.ip`；计数不落库、重启即清零，且假定只有一个 API 进程（源码注释说明扩容时应改用 Redis）。

- 类型 js · 32 行 · 1,093 字节 · blob `d6a6ae3964` · 解析：acorn (module) · 索引单元 3
- 被引用：[`app/duel/index.js`](#f-12e541d2b8)、[`app/expedition/index.js`](#f-dc8fba2760)、[`app/play/routes.js`](#f-d25a189084)、[`app/server.js`](#f-75230ab44c)
- 引用：[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-874461ab15"></a>L1 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |

**导出**：[`checkRate`](#u-db0b8d9eb8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-80e9a3265e"></a>L3 | const | `buckets` | 限流计数表：键为 `<桶名>:<客户端 IP>`，值为 `{ count, resetAt }`（`resetAt` 是窗口结束的 Unix 秒）。纯内存、模块私有，进程重启即清空，只被 `checkRate` 读写。 |  |
| <a id="u-db0b8d9eb8"></a>L12–32 | 函数 | `checkRate(req, bucketName, limit, windowSec)` | 固定窗口限流：客户端标识只取 `req.ip`（信几层代理由 `config.trustProxy` 定，不自己读请求头），取不到时为 `unknown`；每次调用给桶 `<bucketName>:<客户端>` 的计数加 1，窗口过期（`resetAt <= now`）则重开一个 `windowSec` 秒的新窗口。计数超过 `limit` 时抛 `HttpError(429, '操作太频繁，请稍后重试。')` 并附带 `retryAfter`（距窗口结束的秒数，由错误处理器写成 `Retry-After` 响应头）；超限后的请求仍会累加计数但不会延长窗口。当 `buckets` 超过 5000 项时顺带清理所有已过期的桶。登录、注册、找回密码、游客、改资料、股市、农庄、首页摘要和两个新玩法的接口都用它，各有自己的桶名。 | → [`HttpError`](#u-3d8d4af116)<br>← [`duelCall`](#u-97ef956395) [`call`](#u-601ee18652) [`registerPlay`](#u-f42aee4679) [`app.post('/api/guest')`](#u-73d668277f) [`app.post('/api/profile')`](#u-1767cdfe59) [`app.post('/api/market_open')`](#u-cc06996184) …+6 |

### `app/maintenance.js` <a id="f-c4bfdd8fc2"></a>

> 定期清理：过期的会话、用过或过期的找回码、七天前的抽卡去重记录、45 天前的玩法发奖次数。由 `app/server.js` 启动和停止。

- 类型 js · 31 行 · 1,405 字节 · blob `821e4cd598` · 解析：acorn (module) · 索引单元 10
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/play/rewards.js`](#f-64c2f9da22)、[`app/server.js`](#f-75230ab44c)、[`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/play/rewards.js`](#f-64c2f9da22)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8d7c2c3dea"></a>L1 | `./db.js` | `query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-06895bbf28"></a>L2 | `./play/rewards.js` | `LEDGER_KEEP` | [`app/play/rewards.js`](#f-64c2f9da22) |
| <a id="u-142fad346e"></a>L3 | `./util.js` | `nowSec` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`runMaintenance`](#u-28387ee79e)、[`startMaintenance`](#u-deaef2903a)、[`stopMaintenance`](#u-14287062e9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-738c02fbd0"></a>L5 | const | `EVERY_MS` | 清理间隔，半小时。 |  |
| <a id="u-6060b718b4"></a>L6 | let | `timer` | 定时清理的计时器，停服时清掉。 |  |
| <a id="u-28387ee79e"></a>L13–18 | 函数 | `async runMaintenance(now = nowSec())` | 清掉过期的会话、用过或过期的找回码、七天前的抽卡去重记录，以及超过 `LEDGER_KEEP` 的玩法发奖次数（`period` 是 `once` 的一直留着）；不碰玩家存档。 | → [`nowSec`](#u-7ef54d3d0b) [`query`](#u-6b241a7273)<br>← [`run`](#u-4ea8994265) |
| <a id="u-deaef2903a"></a>L21–26 | 函数 | `async startMaintenance(log)` | 启动时先清一次，再每半小时清一次；计时器不会拦着进程退出。 | → [`run`](#u-4ea8994265)<br>← [`try`](#u-67edfbbb55) |
| <a id="u-4ea8994265"></a>L22 | 函数 | ↳ `run()` | 执行一次清理，失败只记警告，不影响服务。 | → [`runMaintenance`](#u-28387ee79e)<br>← [`startMaintenance`](#u-deaef2903a) |
| <a id="u-f8c8e5aacc"></a>L22 | 回调 | 　↳ `runMaintenance().catch(fn) callback(error)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-14287062e9"></a>L28–31 | 函数 | `stopMaintenance()` | 停掉定时清理，由 `app/server.js` 的 `shutdown` 调用。 | ← [`shutdown`](#u-5d5c668ec4) |

### `app/market-engine.js` <a id="f-f47d7fe5fa"></a>

> 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳上限小于维持保证金率、盈利封顶并锁定赔付）。被 `app/market.js`、`app/market-story.js` 和 `test/` 下的测试使用。

- 类型 js · 250 行 · 10,731 字节 · blob `62a7741ef8` · 解析：acorn (module) · 索引单元 33
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/market-story.js`](#f-d7244098bc)、[`app/market.js`](#f-e2b32bc91f)、[`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-72fa2456f5"></a>L10 | `node:crypto` | `crypto` | 外部模块 |

**导出**：[`TICK_SEC`](#u-5d7587cae0)、[`TICK_CAP`](#u-6bec989176)、[`MAINTENANCE`](#u-79943c67fc)、[`MAX_PROFIT_MULT`](#u-5813d7e7a3)、[`LEVERAGES`](#u-4efeb667da)、[`BASE_FEE`](#u-d96cd8f71c)、[`SPOT_FEE`](#u-7286fed150)、[`SPOT_CAP_MULT`](#u-b221467e78)、[`FUNDING_PER_TICK`](#u-3f0ad968c4)、[`TIMEFRAMES`](#u-209790c14f)、[`INDEX_CODE`](#u-cec668a5b7)、[`SYMBOLS`](#u-8da872ab4a)、[`WATCH_LEVELS`](#u-9f55dd7756)、[`watchLevel`](#u-7fb8ea8b48)、[`secureRandom`](#u-7c8d9fbc5a)、[`pickScript`](#u-f2e045525b)、[`newSymbolState`](#u-f6de683474)、[`stepSymbol`](#u-92388d6c05)、[`stepMarket`](#u-284e591b84)、[`barStart`](#u-3a9c4c1a1a)、[`pushTick`](#u-958022a535)、[`rescaleState`](#u-41f4d90f7d)、[`reserveMult`](#u-10b291b1c4)、[`valuePosition`](#u-83161da340)、[`liquidationPrice`](#u-563cb429c4)、[`valueHolding`](#u-05dbdefda5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5d7587cae0"></a>L12 | const | `TICK_SEC` | 一跳的秒数，2。行情循环间隔、持仓费换算和补历史 K 线都按它计算。 |  |
| <a id="u-6bec989176"></a>L13 | const | `TICK_CAP` | 单跳涨跌幅上限，0.5%。由 `clampMove` 执行，是不穿仓的前提之一。 |  |
| <a id="u-79943c67fc"></a>L14 | const | `MAINTENANCE` | 维持保证金率，0.7%。权益不高于「当前仓位价值 × 该比例」就强平；必须大于 `TICK_CAP` 加最高档平仓手续费。 |  |
| <a id="u-5813d7e7a3"></a>L15 | const | `MAX_PROFIT_MULT` | 单笔盈利封顶倍数，5 倍保证金，也是开仓锁定赔付的上限。 |  |
| <a id="u-4efeb667da"></a>L16 | const | `LEVERAGES` | 可选杠杆倍数：2、3、5、10、20、50。 |  |
| <a id="u-d96cd8f71c"></a>L17 | const | `BASE_FEE` | 单边基础手续费率，仓位价值的 0.04%，再乘以盯盘等级的 `fee` 倍数。 |  |
| <a id="u-7286fed150"></a>L18 | const | `SPOT_FEE` | 囤股单边基础手续费率 0.15%，实际按盯盘等级的手续费倍数放大。 |  |
| <a id="u-b221467e78"></a>L19 | const | `SPOT_CAP_MULT` | 囤股封顶倍数：市值涨到成本的 3 倍自动卖出，锁定赔付也按它计算。 |  |
| <a id="u-3f0ad968c4"></a>L20 | const | `FUNDING_PER_TICK` | 每跳持仓费率，由每小时 0.02% 换算而来，按跳数累计，停服期间不收。 |  |
| <a id="u-209790c14f"></a>L21 | const | `TIMEFRAMES` | K 线周期（秒）：1 分、5 分、15 分、1 小时、1 天。 |  |
| <a id="u-cec668a5b7"></a>L22 | const | `INDEX_CODE` | 泰拉指数的代码 `TERRA-ETF`，它没有剧本，涨跌取成分股平均。 |  |
| <a id="u-8da872ab4a"></a>L24–40 | const | `SYMBOLS` | 15 个标的的定义：代码、中文名、分类（期货 / 股票 / 指数）、基准价 `base` 和波动倍数 `vol`。基准价用于初始化和判断是否拆合股。 |  |
| <a id="u-bd46b69512"></a>L46–51 | const | `SCRIPTS` | 四种庄家剧本：诱多、诱空、震荡、变盘，含抽取权重、上下收场边界、引爆线和两档波动率。引爆线外波动从 `calm` 切到 `wild`，只影响快慢，不影响涨跌期望。 |  |
| <a id="u-9f55dd7756"></a>L54–61 | const | `WATCH_LEVELS` | 量化盯盘的 6 个等级：累计净赚门槛（缘元）、手续费倍数（1–4 倍）和盈利抽成比例（0–20%），逐级升高。属于平衡设计，只在服务端使用，不下发给玩家。 |  |
| <a id="u-7fb8ea8b48"></a>L63–67 | 函数 | `watchLevel(realized)` | 按累计净赚（缘元）返回对应的盯盘等级对象。 | ← [`sellHolding`](#u-795068ec94) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-7c8d9fbc5a"></a>L70–82 | 函数 | `secureRandom()` | 创建密码学随机源，返回取 [0, 1) 随机数的函数；成批取 16 KB 随机字节复用，避免频繁系统调用。 | ← [`rand`](#u-c86a36a2eb) |
| <a id="u-8c47e868ae"></a>L73–81 | 回调 | ↳ `(returned fn)()` | `secureRandom` 返回的取数函数：缓冲用尽时重新取随机字节，每次读 4 字节换算成 [0, 1)。 |  |
| <a id="u-f2e045525b"></a>L88–105 | 函数 | `pickScript(state, def, rand, crowd = 0.5)` | 按权重抽一个剧本写入 `state.script`，以当前价为参考价，边界和波动率按标的 `vol` 与随机系数缩放。`crowd` 是散户做多占比：越偏多诱多权重越高，越偏空诱空权重越高，一边倒时边界也更宽。 | ← [`newSymbolState`](#u-f6de683474) [`stepSymbol`](#u-92388d6c05) |
| <a id="u-893c79ff41"></a>L90 | 回调 | ↳ `SCRIPTS.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f6de683474"></a>L107–111 | 函数 | `newSymbolState(def, rand)` | 创建标的的初始行情状态：价格取基准价，`shock` 为 0，K 线为空；非指数标的立即抽一个剧本。 | → [`pickScript`](#u-f2e045525b)<br>← [`initMarket`](#u-e8400d3fae) |
| <a id="u-1261237e5f"></a>L114–116 | 函数 | `symmetricMove(rand, sigma)` | 两个均匀随机数相加得到对称三角分布的涨跌，标准差约为 `sigma`，期望为 0。 | ← [`stepSymbol`](#u-92388d6c05) [`stepMarket`](#u-284e591b84) |
| <a id="u-9c26e16afc"></a>L118 | 函数 | `clampMove(move)` | 把单跳涨跌截断到正负 `TICK_CAP` 之内；截断对称，不改变期望。 | ← [`stepSymbol`](#u-92388d6c05) |
| <a id="u-92388d6c05"></a>L124–143 | 函数 | `stepSymbol(state, def, rand, { market = 0, volIndex = 1, crowd = 0.5 } = {})` | 推进单个标的一跳：先按已发生的价格和 `shock` 决定波动率，再抽方向并加上全市场共同涨跌。碰到剧本边界时返回收场信息，并按传入的 `crowd` 抽下一个剧本。 | → [`clampMove`](#u-9c26e16afc) [`symmetricMove`](#u-1261237e5f) [`pickScript`](#u-f2e045525b)<br>← [`stepMarket`](#u-284e591b84) |
| <a id="u-284e591b84"></a>L149–168 | 函数 | `stepMarket(states, rand, { volIndex = 1, marketMult = 1, boost = [], crowdOf = () => 0.5 } = {})` | 推进全市场一跳：抽一个共同涨跌，逐个调用 `stepSymbol`，指数按成分股平均涨跌更新，返回本跳收场的剧本。选项 `volIndex`、`marketMult`、`boost`、`crowdOf` 分别控制整体波动、共同涨跌幅度、额外放大的标的和散户多空占比。 | → [`symmetricMove`](#u-1261237e5f) [`stepSymbol`](#u-92388d6c05)<br>← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-b7b416f65b"></a>L149 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-3a9c4c1a1a"></a>L171–174 | 函数 | `barStart(time, tf)` | 计算某时刻所在 K 线的起始时间；日线按北京时间零点切分。 | ← [`pushTick`](#u-958022a535) |
| <a id="u-958022a535"></a>L177–195 | 函数 | `pushTick(state, time, volume)` | 把当前价和成交量并入各周期正在形成的 K 线，跨周期时新开一根（开盘价接上一根收盘价），返回刚走完的 K 线。 | → [`barStart`](#u-3a9c4c1a1a)<br>← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-41f4d90f7d"></a>L198–204 | 函数 | `rescaleState(state, factor)` | 拆股或合股时把价格、剧本参考价和未完成 K 线统一乘以系数。 | ← [`backfill`](#u-abd23c776d) [`splitIfNeeded`](#u-628de5f66d) |
| <a id="u-10b291b1c4"></a>L207–209 | 函数 | `reserveMult(side, leverage)` | 返回开仓要锁定的最高赔付倍数：做多为 5 倍，做空取 5 倍与杠杆倍数中较小者。 | ← [`openPosition`](#u-d351da34b9) |
| <a id="u-83161da340"></a>L212–232 | 函数 | `valuePosition(position, price, tick)` | 按给定价格和跳数计算持仓的盈亏、费用、盈利抽成、应付金额，以及是否触发强平或封顶。强平判定用现价计算仓位价值，不用开仓价。 | ← [`processPositions`](#u-f0e7e42518) [`positionView`](#u-4546ba81b4) |
| <a id="u-563cb429c4"></a>L235–242 | 函数 | `liquidationPrice(position, tick)` | 由 `valuePosition` 的强平条件反解出当前费用水平下的强平价。 | ← [`positionView`](#u-4546ba81b4) |
| <a id="u-05dbdefda5"></a>L245–250 | 函数 | `valueHolding({ shares, cost }, price, level)` | 按现价和盯盘等级估算卖出囤股的所得：市值封顶后扣手续费，再对盈利抽成，并返回是否触发自动卖出。 | ← [`sellHolding`](#u-795068ec94) [`holdingView`](#u-a25c84dd77) |

### `app/market-macro.js` <a id="f-eb4b31f808"></a>

> 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 `refreshMacro` 调用。

- 类型 js · 49 行 · 2,401 字节 · blob `3a885019aa` · 解析：acorn (module) · 索引单元 11
- 被引用：[`app/market.js`](#f-e2b32bc91f)、[`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)
- 引用：[`app/config.js`](#f-ac5176d362)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-da12fc496f"></a>L6 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |

**导出**：[`summarizeRates`](#u-0fa7eac8e3)、[`fetchMacro`](#u-68c5fdf878)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-821b4beaf6"></a>L8–12 | const | `PAIRS` | 参与计算的三个货币对及中文名：JPY、CNY、EUR。 |  |
| <a id="u-d2d9621575"></a>L14–24 | 函数 | `dailyChange(rows, quote)` | 从汇率行里取出某币种按日期排序，返回最近一日涨跌和它相对典型日波动的倍数；少于 10 个数据返回 `null`。 | ← [`summarizeRates`](#u-0fa7eac8e3) |
| <a id="u-ec426c1d59"></a>L16 | 回调 | ↳ `rows .filter(fn) callback(row)` | （内联小回调） |  |
| <a id="u-3cd3bdedcf"></a>L17 | 回调 | ↳ `rows .filter((row) => row.quote === quote && Number(row.rat…(a, b)` | （内联小回调） |  |
| <a id="u-38ad581728"></a>L18 | 回调 | ↳ `rows .filter((row) => row.quote === quote && Number(row.rat…(row)` | （内联小回调） |  |
| <a id="u-39f24f8837"></a>L20 | 回调 | ↳ `rates.slice(1).map(fn) callback(rate, index)` | （内联小回调） |  |
| <a id="u-81a18ef19f"></a>L22 | 回调 | ↳ `moves.reduce(fn) callback(sum, move)` | （内联小回调） |  |
| <a id="u-0fa7eac8e3"></a>L27–39 | 函数 | `summarizeRates(rows)` | 选出相对波动最大的货币对，换算成 0.85–1.35 之间的 `volIndex` 和中文说明；数据不是数组或不足时返回 `null`。 | → [`dailyChange`](#u-d2d9621575)<br>← [`fetchMacro`](#u-68c5fdf878) [`test('汇率只换算成有界的波动系数')`](10-deploy-meta.md#u-a37131c20b) |
| <a id="u-68c5fdf878"></a>L42–49 | 函数 | `async fetchMacro(now)` | 请求 `config.fxBaseUrl` 的 `/v2/rates`，取近 45 天数据，10 秒超时；非 2xx 时抛错，成功则返回 `summarizeRates` 的结果。 | → [`summarizeRates`](#u-0fa7eac8e3)<br>← [`refreshMacro`](#u-05e7f09526) |
| <a id="u-df30705ad7"></a>L44 | 回调 | ↳ `PAIRS.map(fn) callback(pair)` | （内联小回调） |  |

### `app/market-story.js` <a id="f-d7244098bc"></a>

> 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行情循环和快照接口里调用。

- 类型 js · 159 行 · 7,016 字节 · blob `3009aeee4f` · 解析：acorn (module) · 索引单元 32
- 被引用：[`app/market.js`](#f-e2b32bc91f)、[`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)
- 引用：[`app/market-engine.js`](#f-f47d7fe5fa)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0bdb829c6d"></a>L7 | `./market-engine.js` | `INDEX_CODE, SYMBOLS` | [`app/market-engine.js`](#f-f47d7fe5fa) |

**导出**：[`newNpcState`](#u-ca33ddd72b)、[`reviewItem`](#u-5abad1ad79)、[`moveItem`](#u-2b4470b59d)、[`stepNpc`](#u-8c37add9f9)、[`npcView`](#u-b656aea57f)、[`crowdShare`](#u-8b99acf835)、[`earningsAt`](#u-1361580a8f)、[`earningsLeads`](#u-ecc17717bd)、[`earningsItem`](#u-895321eb99)、[`rumorItem`](#u-8d528a654e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d4f71282c1"></a>L9 | const | `CROWD_BASE` | 推算跟风盘的虚拟体量（500 缘元），玩家真实持仓按它加权并入多空比。 |  |
| <a id="u-ca09cc6d77"></a>L10 | const | `EARNINGS_SEC` | 每场财报夜的时长，1200 秒（20 分钟）。 |  |
| <a id="u-c278b1712d"></a>L11 | const | `EARNINGS_STARTS` | 每天两场财报夜的开始时刻，以北京时间零点起的秒数表示（12:30 和 20:30）。 |  |
| <a id="u-f5c388288f"></a>L13–18 | const | `NPCS` | 四个 NPC 大户的编号、名称、性格（`trend` 追涨杀跌 / `fade` 反向）和简介。 |  |
| <a id="u-2ed304e805"></a>L20–24 | const | `UP_TEXT` | 急涨快讯的文案模板，`{n}` 为标的名，`{p}` 为涨幅。 |  |
| <a id="u-4b7138378a"></a>L25–29 | const | `DOWN_TEXT` | 急跌快讯的文案模板，占位符同 `UP_TEXT`。 |  |
| <a id="u-023ed18c29"></a>L30–35 | const | `REVIEW_TEXT` 键：`bull_trap:-1` `bull_trap:1` `bear_trap:1` `bear_trap:-1` | 诱多、诱空剧本收场后的复盘文案，键为「剧本:方向」；震荡和变盘没有文案，因此不播报。 |  |
| <a id="u-90837a2b16"></a>L37 | 函数 | `pick(list, rand)` | 用给定随机源从数组里等概率取一项。 | ← [`moveItem`](#u-2b4470b59d) [`stepNpc`](#u-8c37add9f9) [`rumorItem`](#u-8d528a654e) |
| <a id="u-f98033a048"></a>L38 | 函数 | `percent(value)` | 把比例的绝对值格式化成一位小数的百分数。 | ← [`moveItem`](#u-2b4470b59d) |
| <a id="u-ca33ddd72b"></a>L40–42 | 函数 | `newNpcState()` | 生成 NPC 的初始状态数组：编号、累计盈亏 0、无持仓。 | ← [`initMarket`](#u-e8400d3fae) |
| <a id="u-cc7bd5f39a"></a>L41 | 回调 | ↳ `NPCS.map(fn) callback(npc)` | （内联小回调） |  |
| <a id="u-5abad1ad79"></a>L45–49 | 函数 | `reviewItem(event)` | 把刚收场的剧本转换成 `review` 类快讯；没有对应文案时返回 `null`。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-2b4470b59d"></a>L52–64 | 函数 | `moveItem(def, state, time, rand)` | 当前 5 分钟 K 线涨跌超过阈值时生成快讯，并在 `state.newsAt` 记录时间，同一标的 10 分钟内只播一次。 | → [`pick`](#u-90837a2b16) [`percent`](#u-f98033a048)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-8c37add9f9"></a>L67–107 | 函数 | `stepNpc(npcs, states, time, rand)` | 随机推进一个 NPC：到期则按现价平仓并累计盈亏，空仓则按性格依据近一小时涨跌开仓，返回 `whale` 类快讯。NPC 盈亏只用于展示，不经过资金池。 | → [`pick`](#u-90837a2b16)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-f4b76d98d0"></a>L69 | 回调 | ↳ `NPCS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-07c85dd38b"></a>L78 | 回调 | ↳ `SYMBOLS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d31008870d"></a>L86 | 回调 | ↳ `SYMBOLS.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b656aea57f"></a>L110–122 | 函数 | `npcView(npcs, states)` | 生成前端展示用的 NPC 席位：名称、简介、累计盈亏和当前持仓的浮动盈亏。 | ← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-22527c19df"></a>L111–121 | 回调 | ↳ `npcs.map(fn) callback(npc)` | `npcView` 对单个 NPC 的转换：补上名称与简介，有持仓时按现价算浮动盈亏，限制在亏 1 倍到赚 5 倍本金之间。 |  |
| <a id="u-0a51665a13"></a>L112 | 回调 | 　↳ `NPCS.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8b99acf835"></a>L125–130 | 函数 | `crowdShare(state, long = 0, short = 0)` | 计算散户做多占比（0–1）：由近一小时涨跌推算跟风盘，再并入玩家真实多空金额。既用于展示，也用于抽下一个剧本。 | ← [`crowdReader`](#u-4333dfeb37) |
| <a id="u-1361580a8f"></a>L133–138 | 函数 | `earningsAt(time)` | 按北京时间日程返回正在进行或下一场财报夜的起止时间和 `active` 标志，纯函数。 | ← [`marketMood`](#u-82da60e3e4) [`tickMarket`](#u-73d5ec90aa) [`marketSnapshot`](#u-ec307bbbea) [`at`](10-deploy-meta.md#u-5e5e3bdce3) |
| <a id="u-a5b3514205"></a>L135 | 回调 | ↳ `EARNINGS_STARTS.map(fn) callback(offset)` | （内联小回调） |  |
| <a id="u-2a7098f07d"></a>L136 | 回调 | ↳ `starts.find(fn) callback(at)` | （内联小回调） |  |
| <a id="u-ecc17717bd"></a>L141–144 | 函数 | `earningsLeads(rand)` | 从非指数标的里不重复地随机抽 3 个作为财报夜主角，返回代码列表。 | ← [`tickMarket`](#u-73d5ec90aa) [`test('财报夜每天两场，按北京时间 12:30 和 20:30 开始')`](10-deploy-meta.md#u-0a0ea21423) |
| <a id="u-99ae53de08"></a>L142 | 回调 | ↳ `SYMBOLS.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9e77443cc8"></a>L143 | 回调 | ↳ `Array.from({ length: 3 }) callback()` | （内联小回调） |  |
| <a id="u-895321eb99"></a>L146–149 | 函数 | `earningsItem(leads)` | 生成财报夜开场的快讯，列出主角名称，不提示方向。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-5fce70d496"></a>L147 | 回调 | ↳ `leads.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-129faa3f44"></a>L147 | 回调 | 　↳ `SYMBOLS.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8d528a654e"></a>L152–159 | 函数 | `rumorItem(def, rand)` | 生成只提示波动、不提示方向的突发传闻快讯。 | → [`pick`](#u-90837a2b16)<br>← [`tickMarket`](#u-73d5ec90aa) |

### `app/market.js` <a id="f-e2b32bc91f"></a>

> 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最高赔付再接单，每周结算收割款，账目恒等式写在文件开头。路由在 `app/server.js`，注销游客时由 `app/auth.js` 调 `forfeitPositions`。

- 类型 js · 983 行 · 42,778 字节 · blob `884fd3dc3d` · 解析：acorn (module) · 索引单元 122
- 被引用：[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/duel/play.js`](#f-104ee3933e)、[`app/duel/store.js`](#f-0b95c1e1bc)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/server.js`](#f-75230ab44c)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/market-engine.js`](#f-f47d7fe5fa)、[`app/market-macro.js`](#f-eb4b31f808)、[`app/market-story.js`](#f-d7244098bc)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-955590956c"></a>L10 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-53cf7fc83e"></a>L11 | `./db.js` | `query, withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-e20e5ad187"></a>L12 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-14e656a37b"></a>L13–34 | `./market-engine.js` | `BASE_FEE, INDEX_CODE, LEVERAGES, MAINTENANCE, MAX_PROFIT_MULT, SPOT_CAP_MULT, SPOT_FEE, SYMBOLS, TICK_SEC, TIMEFRAMES, liquidationPrice, newSymbolState, pushTick, rescaleState, reserveMult, secureRandom, stepMarket, valueHolding, valuePosition, watchLevel` | [`app/market-engine.js`](#f-f47d7fe5fa) |
| <a id="u-c52d66c1a9"></a>L35 | `./market-macro.js` | `fetchMacro` | [`app/market-macro.js`](#f-eb4b31f808) |
| <a id="u-67f1db616c"></a>L36–47 | `./market-story.js` | `crowdShare, earningsAt, earningsItem, earningsLeads, moveItem, newNpcState, npcView, reviewItem, rumorItem, stepNpc` | [`app/market-story.js`](#f-d7244098bc) |
| <a id="u-1d2349b47c"></a>L48 | `./profile.js` | `ownerLabel, profileColumns` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-bdd7b55ff0"></a>L49 | `./util.js` | `dayStringShanghai, nowSec, randomToken` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`weekKey`](#u-28d27eeb57)、[`initMarket`](#u-e8400d3fae)、[`startMarket`](#u-c2a22caf3c)、[`stopMarket`](#u-8d21b29e0a)、[`tickMarket`](#u-73d5ec90aa)、[`openPosition`](#u-d351da34b9)、[`closePosition`](#u-f2f544da16)、[`protectPosition`](#u-96cafb58a8)、[`tradeSpot`](#u-fcb62c32c2)、[`forfeitPositions`](#u-9fd9d277f7)、[`marketSnapshot`](#u-ec307bbbea)、[`marketRank`](#u-68c256220a)、[`marketStatus`](#u-875c363df1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-91b257209f"></a>L51 | const | `MILLI` | 1 缘元等于 1000 厘；资金池、赔付和战绩都以厘为整数单位。 |  |
| <a id="u-f3f7bf3c2a"></a>L52 | const | `MIN_MARGIN` | 单笔最低保证金，20 缘元。 |  |
| <a id="u-b82617cb5e"></a>L53 | const | `MAX_POSITIONS` | 每个玩家同时持有的挂单与持仓上限，5 笔。 |  |
| <a id="u-a3ac38246c"></a>L54 | const | `PLAYER_POOL_SHARE` | 单个玩家锁定的赔付额最多占资金池余额的 20%。 |  |
| <a id="u-1714e18962"></a>L55 | const | `SPOT_POOL_SHARE` | 全服囤股锁定赔付最多占资金池余额的比例（50%）。 |  |
| <a id="u-fb917b6b24"></a>L56 | const | `SELL_PERCENTS` | 囤股允许的卖出比例：25%、50%、100%。 |  |
| <a id="u-680acbfc63"></a>L57 | const | `BURN_SHARE` | 每周结算时超额收割款里直接销毁的比例（80%），其余进返还基金。 |  |
| <a id="u-4e7d3c56dc"></a>L58 | const | `EARNINGS_VOL` | 财报夜期间全场波动系数的放大倍数（1.8）。 |  |
| <a id="u-bc8541d490"></a>L59 | const | `EARNINGS_MARKET` | 财报夜期间全市场共同涨跌的额外放大倍数（2.5）。 |  |
| <a id="u-c3069abd59"></a>L60 | const | `BACKFILL_DAYS` | 首次启动补历史行情的天数，7 天。 |  |
| <a id="u-0d29968102"></a>L61 | const | `SPLIT_FACTOR` | 拆股合股倍数，5：价格涨到基准价 5 倍就 1 拆 5，跌到五分之一就 5 合 1。 |  |
| <a id="u-b84b7e0b38"></a>L63 | const | `BARS_PER_REQUEST` 键：`60` `default` | 快照接口一次最多返回的已完成 K 线数量：1 分钟线 1440 根，够画一整天的分时图，其余周期 400 根。 |  |
| <a id="u-19063c6ceb"></a>L64 | const | `TREND_POINTS` | 当日走势抽稀后的目标点数。 |  |
| <a id="u-513f04d3fe"></a>L65 | const | `RETAIN_BARS` 键：`60` `300` `900` `3600` `86400` | 各周期 K 线在数据库中保留的根数，`backfill` 和 `prune` 共用。 |  |
| <a id="u-0b4f083263"></a>L67–81 | const | `M` 键：`ready` `states` `npcs` `earnings` `tick` `week` `volIndex` `macroText` `macroDay` `macroTriedAt` `timer` `running` … | 模块内存状态：就绪标志、各标的行情、NPC、本场财报夜主角、跳数、当前结算周、当日波动系数与宏观文案、循环定时器和正在执行的一跳。 |  |
| <a id="u-c86a36a2eb"></a>L82 | const | `rand` | 行情循环使用的密码学随机源，由 `secureRandom()` 创建。 | → [`secureRandom`](#u-7c8d9fbc5a) |
| <a id="u-0b379ad887"></a>L83 | 函数 | `defOf(code)` | 按代码查找标的定义，找不到返回 `undefined`。 | ← [`processPositions`](#u-f0e7e42518) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`holdingView`](#u-a25c84dd77) [`spotOrderView`](#u-53e2ff673d) [`soldView`](#u-36f3bd123a) …+2 |
| <a id="u-03abdc3bee"></a>L83 | 回调 | ↳ `SYMBOLS.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0e95144670"></a>L85 | 注释 | `---------- 数据读写 ----------` |  |  |
| <a id="u-3d0b3a6019"></a>L87–90 | 函数 | `async loadPool(conn)` | 在事务内读取 `market_pool` 唯一一行。 | ← [`tickMarket`](#u-73d5ec90aa) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-538f1777b4"></a>L92–97 | 函数 | `async savePool(conn, pool)` | 把余额、押金、锁定、已销毁和返还基金写回资金池那一行。 | ← [`tickMarket`](#u-73d5ec90aa) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-b332bb277e"></a>L100–107 | 函数 | `sweepPool(pool)` | 每周一结算收割款：把超出初始资金且没被锁定的部分移出余额，按 `BURN_SHARE` 销毁，其余转入返还基金。直接修改传入的资金池，没有返回值，也不发快讯。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-aa4dcd4aa2"></a>L110 | 函数 | `spotReserve(cost)` | 按囤股成本计算需要锁定的最高赔付（成本的 2 倍）。 | ← [`lockedReserve`](#u-b12cf41790) [`sellHolding`](#u-795068ec94) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-b12cf41790"></a>L113–122 | 函数 | `async lockedReserve(conn, playerId = null)` | 汇总已锁定的赔付（厘）：杠杆持仓的 `reserve`，加上囤股与待成交买单折算的锁定额。不传玩家时统计全服，返回囤股部分和合计。 | → [`read`](#u-c21cd171fe) [`spotReserve`](#u-aa4dcd4aa2)<br>← [`reserveRoom`](#u-02c28be46f) [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-c21cd171fe"></a>L116 | 函数 | ↳ `async read(sql)` | `lockedReserve` 内的查询助手：执行汇总语句并取出 `total`。 | ← [`lockedReserve`](#u-b12cf41790) |
| <a id="u-1686b14def"></a>L124–134 | 函数 | `async addBalance(conn, playerId, amount)` | 用 SQLite `json_set` 直接增减存档 JSON 里的 `$.balance` 并递增 `version`，不解析整份存档；金额为 0 时跳过。 | ← [`payOut`](#u-e899dd5b05) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-8e3ec56312"></a>L136–143 | 函数 | `async readBalance(conn, playerId)` | 在事务内读取玩家存档里的缘元余额，玩家不存在时抛 404。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-55f5523c34"></a>L145–149 | 函数 | `async loadTrader(conn, playerId)` | 读取玩家战绩行，没有则先插入默认行。 | ← [`payOut`](#u-e899dd5b05) [`sellHolding`](#u-795068ec94) [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-0dffee392a"></a>L151–153 | 函数 | `async saveMeta(conn, name, value)` | 把一项元数据以 JSON 写入 `market_meta`，同名覆盖。 | ← [`initMarket`](#u-e8400d3fae) [`refreshMacro`](#u-05e7f09526) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-5d33b688c0"></a>L155–160 | 函数 | `async saveCandle(conn, code, bar)` | 写入一根走完的 K 线到 `market_candles`，同键覆盖。 | ← [`initMarket`](#u-e8400d3fae) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-a7cdb13f08"></a>L162–167 | 函数 | `async saveSymbol(conn, state, time)` | 把标的的当前价和完整行情状态写入 `market_symbols`。 | ← [`initMarket`](#u-e8400d3fae) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-9994312a85"></a>L169–176 | 函数 | `async addFeed(conn, time, item)` | 写入一条快讯；未给出价格时取该标的的内存现价，空项直接跳过。 | ← [`refreshMacro`](#u-05e7f09526) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-28d27eeb57"></a>L179–182 | 函数 | `weekKey(time)` | 返回所在周的周一日期（北京时间），作为周榜的键。 | → [`dayStringShanghai`](#u-c34320818e)<br>← [`duelHome`](#u-bf61e36a2c) [`rewardOf`](#u-80bfc6efa0) [`finish`](#u-546f966a23) [`duelSummary`](#u-5633c14da2) [`loadPlayer`](#u-dbad5bb69a) [`loadProgress`](#u-cc630fd437) …+9 |
| <a id="u-82da60e3e4"></a>L185–193 | 函数 | `marketMood(time, volIndex = 1, leads = [], crowdOf = crowdShare)` | 给出本跳传给 `stepMarket` 的选项；财报夜期间放大整体波动和共同涨跌，并点名主角标的。 | → [`earningsAt`](#u-1361580a8f)<br>← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-aaee40ca20"></a>L195 | 注释 | `---------- 启动 ----------` |  |  |
| <a id="u-b358691da0"></a>L198 | 函数 | `tickVolume(state, before)` | 生成展示用的成交量：随机基数乘以随本跳波幅增大的系数。 | ← [`backfill`](#u-abd23c776d) [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-abd23c776d"></a>L201–222 | 函数 | `backfill(states, now)` | 在内存里模拟 7 天行情（含财报夜和散户多空比的影响）并收集各周期 K 线，最后整体缩放，使末价等于基准价。 | → [`stepMarket`](#u-284e591b84) [`marketMood`](#u-82da60e3e4) [`pushTick`](#u-958022a535) [`tickVolume`](#u-b358691da0) [`rescaleState`](#u-41f4d90f7d)<br>← [`initMarket`](#u-e8400d3fae) |
| <a id="u-5a25692c19"></a>L202 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-3ea6f3bdcd"></a>L206 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-3ae7ddd5e2"></a>L208–213 | 回调 | ↳ `SYMBOLS.forEach(fn) callback(def, at)` | `backfill` 中对单个标的的处理：把本跳并入 K 线，并收集仍在保留期内的已完成 K 线。 |  |
| <a id="u-e8400d3fae"></a>L224–255 | 函数 | `async initMarket(now = nowSec())` | 初始化股市：建资金池，载入行情状态与元数据（含财报夜主角和结算周）；标的不齐全时重新生成并补历史 K 线。重复调用不会重置已有行情。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`newSymbolState`](#u-f6de683474) [`backfill`](#u-abd23c776d) [`saveCandle`](#u-5d33b688c0) [`saveSymbol`](#u-a7cdb13f08) …+3<br>← [`startMarket`](#u-c2a22caf3c) |
| <a id="u-a83e1d3fea"></a>L225–253 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `initMarket` 的事务体：确保资金池和结算周存在，载入或重新生成行情，再把行情、跳数、NPC、财报夜主角和波动系数放进内存状态。 |  |
| <a id="u-2dacc4879c"></a>L232 | 回调 | 　↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-a50b9a9ed8"></a>L233 | 回调 | 　↳ `SYMBOLS.some(fn) callback(def)` | （内联小回调） |  |
| <a id="u-2907b07ba0"></a>L243 | 回调 | 　↳ `metaRows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-c2a22caf3c"></a>L258–270 | 函数 | `async startMarket(log)` | 服务启动时调用：初始化后开始行情循环。`config.marketEnabled` 为假时不启动，股市接口会返回 503。 | → [`initMarket`](#u-e8400d3fae)<br>← [`try`](#u-67edfbbb55) |
| <a id="u-80354e39d9"></a>L262–268 | 函数 | ↳ `async loop()` | 行情循环的一轮：执行 `tickMarket`、顺带检查当日汇率，再按耗时安排下一轮；单轮失败只记日志。 | → [`tickMarket`](#u-73d5ec90aa) [`refreshMacro`](#u-05e7f09526) |
| <a id="u-5b87f4c100"></a>L264 | 回调 | 　↳ `tickMarket().catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-f6ed6d4971"></a>L266 | 回调 | 　↳ `refreshMacro().catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-8d21b29e0a"></a>L272–276 | 函数 | `async stopMarket()` | 停止行情循环并等待正在执行的一跳结束，服务退出时在关闭数据库前调用。 |  |
| <a id="u-05e7f09526"></a>L279–292 | 函数 | `async refreshMacro(now = nowSec())` | 每个北京时间自然日取一次汇率，更新波动系数并播报；失败后至少一小时才重试，期间沿用旧值。 | → [`nowSec`](#u-7ef54d3d0b) [`dayStringShanghai`](#u-c34320818e) [`fetchMacro`](#u-68c5fdf878) [`withTransaction`](#u-a1db5820a4) [`saveMeta`](#u-0dffee392a) [`addFeed`](#u-9994312a85)<br>← [`loop`](#u-80354e39d9) |
| <a id="u-a099d7c85e"></a>L285–288 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `refreshMacro` 的事务体：保存当日波动系数并写入一条宏观快讯。 |  |
| <a id="u-cd119e697b"></a>L294 | 注释 | `---------- 行情循环 ----------` |  |  |
| <a id="u-e899dd5b05"></a>L297–329 | 函数 | `async payOut(conn, pool, playerId, { cost, reserve, payout, reason, time })` | 了结一笔本金的公共流程，杠杆和囤股共用：释放押金和锁定，盈亏计入资金池，应付金额连同零头折成整数缘元入账，更新累计与本周战绩。撤单不计入交易数。 | → [`loadTrader`](#u-55f5523c34) [`addBalance`](#u-1686b14def) [`weekKey`](#u-28d27eeb57)<br>← [`settle`](#u-756b2647ac) [`sellHolding`](#u-795068ec94) |
| <a id="u-756b2647ac"></a>L332–345 | 函数 | `async settle(conn, pool, position, { price, payout, reason, time })` | 结算一笔杠杆持仓：调用 `payOut` 入账，再把持仓标记为已了结并记录出场价、原因和应付金额。 | → [`payOut`](#u-e899dd5b05)<br>← [`processPositions`](#u-f0e7e42518) |
| <a id="u-c9688bcdaf"></a>L347–353 | 函数 | `exitReason(position, value, price)` | 按优先级判断持仓是否该了结：强平、封顶、止盈、止损、玩家申请平仓，都不满足返回 `null`。 | ← [`processPositions`](#u-f0e7e42518) |
| <a id="u-f0e7e42518"></a>L356–390 | 函数 | `async processPositions(conn, pool, states, tick, time)` | 用本跳新价处理全部挂单与持仓：挂单成交或撤单退款，持仓估值后按 `exitReason` 结算。爆仓会短暂放大该标的波动并返回快讯，快讯里的玩家名由 `nameOf` 取。 | → [`settle`](#u-756b2647ac) [`valuePosition`](#u-83161da340) [`exitReason`](#u-c9688bcdaf) [`nameOf`](#u-4a6c293a87) [`defOf`](#u-0b379ad887)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-4a6c293a87"></a>L392–395 | 函数 | `async nameOf(conn, playerId)` | 在当前事务里查玩家的昵称，返回对外显示名（没有昵称时是 `PASS-XXXX`），供爆仓快讯使用。 | → [`profileColumns`](#u-cbf8ba0805) [`ownerLabel`](#u-626a99a410)<br>← [`processPositions`](#u-f0e7e42518) |
| <a id="u-795068ec94"></a>L398–414 | 函数 | `async sellHolding(conn, pool, holding, percent, { price, reason, time })` | 按现价卖出一部分或全部囤股：以卖出时的盯盘等级计费和抽成，经 `payOut` 入账，更新或删除持股，返回本次成本与到手金额（厘）。 | → [`loadTrader`](#u-55f5523c34) [`valueHolding`](#u-05dbdefda5) [`watchLevel`](#u-7fb8ea8b48) [`payOut`](#u-e899dd5b05) [`spotReserve`](#u-aa4dcd4aa2)<br>← [`processSpot`](#u-b1a13bb030) |
| <a id="u-b1a13bb030"></a>L417–451 | 函数 | `async processSpot(conn, pool, states, time)` | 每跳处理囤股：成交待处理的买单（并入持股）和卖单，再把市值达到封顶倍数的持股自动卖出并补一条卖出记录。 | → [`finish`](#u-6aa00386bd) [`sellHolding`](#u-795068ec94) [`randomToken`](#u-809d558bb3)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-6aa00386bd"></a>L419–422 | 函数 | ↳ `finish(order, { price, cost, payout, reason })` | `processSpot` 内的助手：把订单标记为完成，写入成交价、成本、到手金额和原因。 | ← [`processSpot`](#u-b1a13bb030) |
| <a id="u-57d684e2db"></a>L454–460 | const | `CROWD_SQL` | 按标的汇总玩家多空金额的语句：杠杆按保证金计入对应方向，囤股按成本计入做多。 |  |
| <a id="u-4333dfeb37"></a>L462–465 | 函数 | `crowdReader(rows)` | 把 `CROWD_SQL` 的结果包装成函数，传入行情状态即可得到该标的的散户做多占比。 | → [`crowdShare`](#u-8b99acf835)<br>← [`tickMarket`](#u-73d5ec90aa) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-a2789a55f3"></a>L463 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-b911455759"></a>L464 | 回调 | ↳ `(returned fn)(state)` | （内联小回调） |  |
| <a id="u-628de5f66d"></a>L468–483 | 函数 | `async splitIfNeeded(conn, def, state, npcs)` | 价格偏离基准价达到 5 倍时拆股或合股，同步调整 K 线、快讯价格、未了结杠杆持仓、囤股股数和 NPC 的开仓价。 | → [`rescaleState`](#u-41f4d90f7d)<br>← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-01ccb23d2b"></a>L485–492 | 函数 | `async prune(conn, time)` | 删除超出保留期的 K 线、较早的快讯，以及 60 天前了结的杠杆持仓和囤股订单。 | ← [`tickMarket`](#u-73d5ec90aa) |
| <a id="u-73d5ec90aa"></a>L495–548 | 函数 | `async tickMarket(time = nowSec())` | 推进一跳：在内存副本上计算行情，在一个事务里写 K 线、快讯、两种玩法的成交与结算，跨周时结算收割款；提交成功后才替换内存状态。 | → [`nowSec`](#u-7ef54d3d0b) [`weekKey`](#u-28d27eeb57) [`earningsAt`](#u-1361580a8f) [`withTransaction`](#u-a1db5820a4) [`earningsLeads`](#u-ecc17717bd) [`saveMeta`](#u-0dffee392a) …+20<br>← [`loop`](#u-80354e39d9) |
| <a id="u-a5e2c5a4e3"></a>L502–542 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `tickMarket` 的事务体：财报夜开场时抽主角，读取散户多空比后推进价格，处理拆合股、写 K 线、生成各类快讯，处理杠杆与囤股，跨周时清算资金池（不发快讯），最后保存资金池、行情和跳数；每 1800 跳清理一次旧数据。 |  |
| <a id="u-011a0f54bc"></a>L511 | 回调 | 　↳ `[...states].map(fn) callback([code, state])` | （内联小回调） |  |
| <a id="u-061540b675"></a>L550 | 注释 | `---------- 玩家操作 ----------` |  |  |
| <a id="u-0d7d1a6f53"></a>L552–554 | 函数 | `requireMarket()` | 股市未启动或正在停止时抛 503。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`closePosition`](#u-f2f544da16) [`protectPosition`](#u-96cafb58a8) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) [`marketRank`](#u-68c256220a) |
| <a id="u-13ca09dc65"></a>L556–561 | 函数 | `optionalPrice(value)` | 解析可选的止盈止损价：空值返回 `null`，非正数或非数字抛 400。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-aade3d4dfc"></a>L563–566 | 函数 | `checkProtection(side, reference, tp, sl)` | 校验止盈止损价相对现价的方向，做多与做空相反，不合理时抛 400。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-2f35ab6fd5"></a>L568–572 | 函数 | `requireRequestId(body)` | 取出并截断请求编号，缺少时抛出 400；杠杆和囤股下单共用。 | → [`HttpError`](#u-3d8d4af116)<br>← [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-02c28be46f"></a>L575–580 | 函数 | `async reserveRoom(conn, pool, playerId)` | 计算玩家还能锁定多少赔付（厘）：受资金池空余和单人 20% 占比限制，囤股另受全服占比上限，分别返回 `lever` 和 `spot`。 | → [`lockedReserve`](#u-b12cf41790)<br>← [`openPosition`](#u-d351da34b9) [`tradeSpot`](#u-fcb62c32c2) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-d351da34b9"></a>L583–640 | 函数 | `async openPosition(session, body = {})` | 处理杠杆下单：校验参数，扣保证金，按最高赔付锁定资金池，写入 `pending` 持仓等下一跳成交。以玩家和 `request_id` 去重，手续费率与抽成按下单时的盯盘等级固定。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) …+10<br>← [`app.post('/api/market_open')`](#u-cc06996184) |
| <a id="u-cf7a102b65"></a>L597–639 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `openPosition` 的事务体：先按请求编号去重，再检查持仓数、余额和资金池容量，扣款、锁定赔付并写入挂单。 |  |
| <a id="u-222f671abb"></a>L642–646 | 函数 | `async ownActivePosition(conn, playerId, id)` | 按编号取属于该玩家的持仓，不存在或不属于本人时抛 404。 | → [`HttpError`](#u-3d8d4af116)<br>← [`closePosition`](#u-f2f544da16) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-f2f544da16"></a>L649–658 | 函数 | `async closePosition(session, body = {})` | 登记平仓申请，由下一跳成交；已了结的持仓重复提交无副作用。 | → [`requireMarket`](#u-0d7d1a6f53) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb)<br>← [`app.post('/api/market_close')`](#u-cd740497f9) |
| <a id="u-75818426f6"></a>L651–657 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `closePosition` 的事务体：确认归属后把未了结持仓标记为待平仓。 |  |
| <a id="u-96cafb58a8"></a>L661–672 | 函数 | `async protectPosition(session, body = {})` | 修改或取消未了结持仓的止盈止损价。 | → [`requireMarket`](#u-0d7d1a6f53) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb) [`HttpError`](#u-3d8d4af116) [`checkProtection`](#u-aade3d4dfc)<br>← [`app.post('/api/market_protect')`](#u-396926f80c) |
| <a id="u-222002b26c"></a>L665–671 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `protectPosition` 的事务体：确认归属且未了结，校验价格方向后更新止盈止损。 |  |
| <a id="u-fcb62c32c2"></a>L678–732 | 函数 | `async tradeSpot(session, body = {})` | 囤股买卖入口：买入按缘元金额立即扣款并锁定赔付，卖出按持股百分比登记，都等下一跳成交。以玩家和 `request_id` 去重，同一标的同时只允许一笔未成交订单。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readBalance`](#u-8e3ec56312) …+8<br>← [`app.post('/api/market_spot')`](#u-ce76eb53ab) |
| <a id="u-6ee54e5c72"></a>L690–731 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `tradeSpot` 的事务体：先按请求编号去重并检查有无未成交订单；买入检查余额与容量后扣款、锁定赔付，卖出确认有持股，最后写入待成交订单。 |  |
| <a id="u-9fd9d277f7"></a>L735–747 | 函数 | `async forfeitPositions(conn, playerId)` | 注销游客前把其未了结保证金、囤股成本和待成交买单转入资金池并释放锁定，避免级联删除后账目不平。 | → [`read`](#u-ae417fc129) [`loadPool`](#u-3d0b3a6019) [`lockedReserve`](#u-b12cf41790) [`savePool`](#u-538f1777b4)<br>← [`deleteGuestAccount`](#u-e75bc83637) |
| <a id="u-ae417fc129"></a>L736 | 函数 | ↳ `async read(sql)` | `forfeitPositions` 内的查询助手：按玩家执行汇总语句并取出 `total`。 | ← [`forfeitPositions`](#u-9fd9d277f7) |
| <a id="u-020940dbe7"></a>L749 | 注释 | `---------- 查询 ----------` |  |  |
| <a id="u-5d2e83f60f"></a>L751 | 函数 | `round(value, digits = 2)` | 按指定小数位四舍五入，默认两位。 | ← [`px`](#u-65fc39370a) [`toYuan`](#u-9bcac4d3ad) [`holdingView`](#u-a25c84dd77) [`positionView`](#u-4546ba81b4) |
| <a id="u-65fc39370a"></a>L752 | 函数 | `px(value)` | 价格输出格式化为三位小数，空值返回 `null`。 | → [`round`](#u-5d2e83f60f)<br>← [`holdingView`](#u-a25c84dd77) [`soldView`](#u-36f3bd123a) [`positionView`](#u-4546ba81b4) [`barView`](#u-fef2d895cb) [`marketTrends`](#u-e1e2c18d3a) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-9bcac4d3ad"></a>L753 | 函数 | `toYuan(milli)` | 把厘换算成保留两位小数的缘元。 | → [`round`](#u-5d2e83f60f)<br>← [`harvestedYuan`](#u-078e104191) [`soldView`](#u-36f3bd123a) [`positionView`](#u-4546ba81b4) [`traderView`](#u-2186660276) [`marketSnapshot`](#u-ec307bbbea) [`view`](#u-e0c23dbf06) …+1 |
| <a id="u-078e104191"></a>L755 | 函数 | `harvestedYuan(pool)` | 计算股市累计从玩家手里收走的缘元：资金池余额、已销毁、返还基金和已发放返还之和减去初始资金。只有运维用的 `marketStatus` 使用。 | → [`toYuan`](#u-9bcac4d3ad)<br>← [`marketStatus`](#u-875c363df1) |
| <a id="u-a25c84dd77"></a>L757–771 | 函数 | `holdingView(row, level)` | 把持股行转换成接口字段：股数、成本、均价、现在全部卖出的到手金额、净盈亏和自动卖出价。 | → [`valueHolding`](#u-05dbdefda5) [`defOf`](#u-0b379ad887) [`round`](#u-5d2e83f60f) [`px`](#u-65fc39370a)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-53e2ff673d"></a>L773 | 函数 | `spotOrderView(row)` | 把待成交的囤股订单转换成接口字段：标的、买卖动作和金额或百分比。 | → [`defOf`](#u-0b379ad887) |
| <a id="u-36f3bd123a"></a>L776–786 | 函数 | `soldView(row)` | 把已成交的囤股卖出记录转换成历史条目，`key` 以 `s` 开头，与杠杆记录区分。 | → [`defOf`](#u-0b379ad887) [`toYuan`](#u-9bcac4d3ad) [`px`](#u-65fc39370a) |
| <a id="u-4546ba81b4"></a>L788–817 | 函数 | `positionView(row)` | 把杠杆持仓行转换成接口字段（`key` 以 `p` 开头）：已了结的给出场价、原因和净盈亏，持仓中的按现价给出预估净盈亏、费用和强平价。 | → [`defOf`](#u-0b379ad887) [`px`](#u-65fc39370a) [`toYuan`](#u-9bcac4d3ad) [`valuePosition`](#u-83161da340) [`round`](#u-5d2e83f60f) [`liquidationPrice`](#u-563cb429c4) |
| <a id="u-2186660276"></a>L820–831 | 函数 | `traderView(row, level)` | 把战绩行转换成接口字段：累计盈亏、最高盈利、笔数，以及按传入等级算出的杠杆费率、囤股费率和抽成。等级和升级门槛不下发；没有战绩时按零处理。 | → [`toYuan`](#u-9bcac4d3ad)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-fef2d895cb"></a>L833 | 函数 | `barView(bar)` | 把一根 K 线转换成 `[t, o, h, l, c, v]` 数组。 | → [`px`](#u-65fc39370a)<br>← [`marketBars`](#u-0a050d4552) |
| <a id="u-0a050d4552"></a>L835–844 | 函数 | `async marketBars(code, tf, after)` | 读取某标的某周期从 `after` 起的已完成 K 线，并接上内存里正在形成的一根。 | → [`query`](#u-6b241a7273) [`barView`](#u-fef2d895cb)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-e1e2c18d3a"></a>L847–863 | 函数 | `async marketTrends()` | 取全部标的的当日走势，给行情列表画迷你图：读当天 5 分钟收盘价，按 `TREND_POINTS` 抽稀，首点固定为开盘价，末点为现价。返回以代码为键的数组。 | → [`nowSec`](#u-7ef54d3d0b) [`query`](#u-6b241a7273) [`px`](#u-65fc39370a)<br>← [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-e91dd2c1d2"></a>L848 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | （内联小回调） |  |
| <a id="u-85c7a6e626"></a>L851 | 回调 | ↳ `codes.map(fn) callback()` | （内联小回调） |  |
| <a id="u-fc9d998df4"></a>L854 | 回调 | ↳ `codes.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-3a68382cd2"></a>L856–862 | 回调 | ↳ `codes.map(fn) callback(code)` | 把单个标的的收盘价序列抽稀，并补上开盘价和现价。 |  |
| <a id="u-2705deae5c"></a>L860 | 回调 | 　↳ `list.filter(fn) callback(close, index)` | （内联小回调） |  |
| <a id="u-ec307bbbea"></a>L866–943 | 函数 | `async marketSnapshot(session, body = {})` | 行情页主接口：`trends` 为真时附带全部标的的当日走势；一次返回报价、K 线、复盘标记、杠杆持仓、囤股、待成交订单、合并历史、战绩与当前费率、快讯、NPC、财报夜、宏观和下单规则。不返回剧本内容、盯盘等级和资金池账目。 | → [`requireMarket`](#u-0d7d1a6f53) [`defOf`](#u-0b379ad887) [`marketBars`](#u-0a050d4552) [`marketTrends`](#u-e1e2c18d3a) [`query`](#u-6b241a7273) [`crowdReader`](#u-4333dfeb37) …+10<br>← [`app.post('/api/market_snapshot')`](#u-9e5acbd4af) |
| <a id="u-7e7f0b4ff2"></a>L889 | 函数 | ↳ `async execute(sql, params)` | 只读的连接替身，把 `query` 包装成事务连接的形状，让 `reserveRoom` 能在事务外复用。 | → [`query`](#u-6b241a7273) |
| <a id="u-2ff473368d"></a>L902–917 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | `marketSnapshot` 对单个标的的报价转换：现价、当日涨跌、开盘价、成交量、当日高低价和散户做多占比（百分数）。 |  |
| <a id="u-eca5c1d18f"></a>L919 | 回调 | ↳ `held.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-3f45110cd2"></a>L921 | 回调 | ↳ `[...closed.map(positionView), ...sold.map(soldView)].sort(f…(a, b)` | （内联小回调） |  |
| <a id="u-cf9d24ef23"></a>L927 | 回调 | ↳ `M.earnings.leads.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-68c256220a"></a>L946–963 | 函数 | `async marketRank(session)` | 返回本周盈利榜和亏损榜各 10 人及自己的战绩，连同 `players` 表取昵称和头像编号，没取昵称的用 `ownerLabel` 匿名；只排名，不发奖励。 | → [`requireMarket`](#u-0d7d1a6f53) [`weekKey`](#u-28d27eeb57) [`nowSec`](#u-7ef54d3d0b) [`profileColumns`](#u-cbf8ba0805) [`query`](#u-6b241a7273) [`view`](#u-e0c23dbf06)<br>← [`app.post('/api/market_rank')`](#u-e679f35aad) |
| <a id="u-e0c23dbf06"></a>L955–961 | 函数 | ↳ `view(row)` | `marketRank` 里把战绩行转换成榜单项：显示名、头像编号、盈亏、笔数和是否本人。 | → [`ownerLabel`](#u-626a99a410) [`toYuan`](#u-9bcac4d3ad)<br>← [`marketRank`](#u-68c256220a) |
| <a id="u-875c363df1"></a>L966–983 | 函数 | `async marketStatus()` | 运维用的资金池账目汇总，含返还基金、杠杆持仓数和囤股数，供 `app/admin.js market-status` 打印；未初始化时返回 `null`。 | → [`query`](#u-6b241a7273) [`toYuan`](#u-9bcac4d3ad) [`harvestedYuan`](#u-078e104191)<br>← [`try`](#u-64e9367b24) |

### `app/password.js` <a id="f-f02d9e2d0f"></a>

> 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`），不碰数据库。导出 `hashPassword`/`verifyPassword`（scrypt，存储格式 `scrypt$N$r$p$salt$hash`，盐和散列为 base64）以及恢复码的生成、规范化和 SHA-256 散列（`makeRecoveryCode`、`normalizeRecoveryCode`、`recoveryCodeHash`）。全部导出仅被 `app/auth.js` 使用（登录、注册、重置密码、签发恢复码）。

- 类型 js · 69 行 · 1,986 字节 · blob `8350bbdfb6` · 解析：acorn (module) · 索引单元 14
- 被引用：[`app/auth.js`](#f-e8a50a699f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f8a2bc7712"></a>L1 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-1e4ffb38bd"></a>L2 | `node:util` | `promisify` | 外部模块 |

**导出**：[`hashPassword`](#u-c3789c9373)、[`verifyPassword`](#u-7de5a0e5c8)、[`makeRecoveryCode`](#u-e739e5c145)、[`normalizeRecoveryCode`](#u-c8285dbf44)、[`recoveryCodeHash`](#u-c470ae61c1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-01da2aa88b"></a>L4 | const | `scryptAsync` | `crypto.scrypt` 的 Promise 化版本（`promisify`），供 `hashPassword` 和 `verifyPassword` 以 `await` 方式做密钥派生，避免同步 scrypt 阻塞事件循环。 |  |
| <a id="u-a463d19ee9"></a>L6 | const | `SCRYPT_N` | scrypt 的 CPU/内存成本参数 N = 16384（2^14）。生成新散列时使用并写进存储串的第 2 段；校验时读取存储串里的值而非此常量，所以调整它不会让旧密码失效。 |  |
| <a id="u-16b5d7385e"></a>L7 | const | `SCRYPT_R` | scrypt 的块大小参数 r = 8，生成新散列时使用并写进存储串第 3 段（与 N=16384 搭配约占 16 MiB 内存）。 |  |
| <a id="u-51cebf36f7"></a>L8 | const | `SCRYPT_P` | scrypt 的并行度参数 p = 1，生成新散列时使用并写进存储串第 4 段。 |  |
| <a id="u-915f49a66f"></a>L9 | const | `KEY_LENGTH` | 新生成的密码散列的派生密钥长度：64 字节。仅 `hashPassword` 使用；`verifyPassword` 以存储串里解出的散列长度为准。 |  |
| <a id="u-d0a516e7e0"></a>L10 | const | `MAX_MEM` | 传给 scrypt 的 `maxmem` 上限：64 MiB（Node 默认 32 MiB）。`hashPassword` 和 `verifyPassword` 都使用；校验时若存储串里的参数所需内存超过它，scrypt 抛错并被当作校验失败。 |  |
| <a id="u-c3789c9373"></a>L12–21 | 函数 | `async hashPassword(password)` | 用 scrypt 生成密码散列：16 字节随机盐、参数 `SCRYPT_N`/`SCRYPT_R`/`SCRYPT_P`、输出 64 字节，返回形如 `scrypt$16384$8$1$<salt base64>$<hash base64>` 的自描述字符串，存入 `accounts.password_hash`。被 `registerAccount`、`resetPassword` 使用，`login` 在账号不存在时也调用一次来拉平响应耗时。 | ← [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-7de5a0e5c8"></a>L23–49 | 函数 | `async verifyPassword(password, stored)` | 校验明文密码与存储串是否匹配，返回布尔值且从不抛错：入参非字符串、存储串不是 6 段 `$` 分隔或前缀不是 `scrypt`、scrypt 派生出错都返回 `false`。按存储串里的 N/r/p 和盐重新派生同等长度的密钥，用 `crypto.timingSafeEqual` 做常数时间比较。仅被 `login` 调用。 | ← [`login`](#u-f53ca726ec) |
| <a id="u-551f54f77f"></a>L51 | const | `RECOVERY_ALPHABET` | 恢复码随机部分的字符表：32 个字符（大写字母去掉 `I`、`O`，数字去掉 `0`、`1`），避免人工抄写时混淆，每个字符正好 5 比特。仅 `makeRecoveryCode` 使用。 |  |
| <a id="u-e739e5c145"></a>L53–60 | 函数 | `makeRecoveryCode()` | 生成一个恢复码：固定前缀 `RIPR` 加 28 个用 `crypto.randomInt` 从 `RECOVERY_ALPHABET` 抽取的字符（约 140 比特熵），返回 `{ compact, formatted }`——`compact` 是 32 字符无分隔形式（用于算散列），`formatted` 是 `RIPR-XXXX-XXXX-…`（7 组、每组 4 字符）的展示形式。被 `issueRecoveryCode` 调用。 | ← [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-c8285dbf44"></a>L62–65 | 函数 | `normalizeRecoveryCode(value)` | 把用户输入的恢复码规范化：去掉所有空白和连字符 `-` 并转大写；非字符串返回空串 `''`。`resetPassword` 用它把展示形式还原成紧凑形式后再做格式校验和散列比对。 | ← [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-c470ae61c1"></a>L67–69 | 函数 | `recoveryCodeHash(value)` | 对恢复码（应传入紧凑形式）计算 SHA-256 十六进制散列，对应 `recovery_codes.code_hash` 列；签发（`issueRecoveryCode`）和核销（`resetPassword`）两端都用它，实现与 `util.js` 的 `sha256Hex` 相同。 | ← [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |

### `app/play/rewards.js` <a id="f-64c2f9da22"></a>

> 两个新玩法共用的发奖记账：每个玩法每个周期最多发几次，次数按玩家和设备各记一份，注销游客重开也不能重复领；也写着记账和待领奖励的两个期限。读写 `play_rewards` 表，由各玩法在自己的事务里调用。

- 类型 js · 65 行 · 2,674 字节 · blob `9203c19e1b` · 解析：acorn (module) · 索引单元 10
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/play.js`](#f-104ee3933e)、[`app/duel/store.js`](#f-0b95c1e1bc)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`app/maintenance.js`](#f-c4bfdd8fc2)

**导出**：[`LEDGER_KEEP`](#u-c278529c5d)、[`CLAIM_KEEP`](#u-30cdc068f1)、[`rewardUsed`](#u-e41f0b8cfb)、[`payReward`](#u-b80d19140c)、[`balanceOf`](#u-5189604ee6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-33db8469d0"></a>L1–4 | 注释 | `* * 新玩法共用的发奖记账：每个玩法、每个周期最多发几次。 * 次数按玩家和设备各记一份，取大的…` |  |  |
| <a id="u-c278529c5d"></a>L10 | const | `LEDGER_KEEP` | 发奖记账保留 45 天，`maintenance.js` 按它清理。 |  |
| <a id="u-30cdc068f1"></a>L11 | const | `CLAIM_KEEP` | 待领的赛季奖励和没下完的局 30 天有效，必须比 `LEDGER_KEEP` 短，不然同一台设备能重复领。 |  |
| <a id="u-15fb36334e"></a>L13 | 函数 | `ownersOf(session)` | 一次登录对应的记账对象：`p:玩家编号`，有设备哈希时再加 `d:设备哈希`。 | ← [`rewardUsed`](#u-e41f0b8cfb) [`payReward`](#u-b80d19140c) |
| <a id="u-e41f0b8cfb"></a>L16–27 | 函数 | `async rewardUsed(conn, session, mode, period)` | 查某个玩法在某个周期已经领了几次、多少缘元，玩家和设备两份里取大的。 | → [`ownersOf`](#u-15fb36334e)<br>← [`duelHome`](#u-bf61e36a2c) [`rewardState`](#u-8b84e79c59) [`payReward`](#u-b80d19140c) |
| <a id="u-06ae627c54"></a>L20 | 回调 | ↳ `owners.map(fn) callback()` | （内联小回调） |  |
| <a id="u-bed04fab93"></a>L24 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-8232efcbd8"></a>L25 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-b80d19140c"></a>L33–56 | 函数 | `async payReward(conn, session, { mode, period, coins, limit, now })` | 没超次数就入账并记一次，返回实际到账；要在事务里和玩法存档一起提交。 | → [`rewardUsed`](#u-e41f0b8cfb) [`ownersOf`](#u-15fb36334e)<br>← [`claimSeason`](#u-8e9b838897) [`finish`](#u-546f966a23) [`settleRun`](#u-c34af1ade6) |
| <a id="u-5189604ee6"></a>L59–65 | 函数 | `async balanceOf(conn, playerId)` | 玩家当前的缘元。 | ← [`claimPrize`](#u-af4a5b6b76) [`startMatch`](#u-d893a156fb) [`respond`](#u-5ec325e034) [`settleRun`](#u-c34af1ade6) |

### `app/play/routes.js` <a id="f-d25a189084"></a>

> 两个新玩法共用的接口，目前只有首页「玩法」区的一行状态 `POST /api/play_summary`；各玩法的摘要函数接在 `SOURCES`，对弈和远征都已接上。

- 类型 js · 44 行 · 1,510 字节 · blob `f9b9565bcc` · 解析：acorn (module) · 索引单元 10
- 被引用：[`app/server.js`](#f-75230ab44c)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/expedition/index.js`](#f-dc8fba2760)、[`app/limits.js`](#f-5a5c51a8c6)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9192d1297d"></a>L4 | `../auth.js` | `requireSession` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-7f695ce2c0"></a>L5 | `../duel/index.js` | `duelSummary` | [`app/duel/index.js`](#f-12e541d2b8) |
| <a id="u-509b0412a0"></a>L6 | `../expedition/index.js` | `expeditionSummary` | [`app/expedition/index.js`](#f-dc8fba2760) |
| <a id="u-20c3022a1e"></a>L7 | `../limits.js` | `checkRate` | [`app/limits.js`](#f-5a5c51a8c6) |

**导出**：[`playSummary`](#u-33c4db22be)、[`registerPlay`](#u-f42aee4679)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9541532fbb"></a>L10–13 | const | `DEFAULTS` 键：`duel` `expedition` | 两个玩法的摘要还没有或者取不到时显示的话，都不带红点。 |  |
| <a id="u-941bf07097"></a>L18–21 | const | `SOURCES` 键：`duel` `expedition` | 每个玩法的摘要函数，收 `session`，返回 `{ line, hot }`：对弈是 `duelSummary`，远征是 `expeditionSummary`。 |  |
| <a id="u-33c4db22be"></a>L24–36 | 函数 | `async playSummary(session, { sources = SOURCES, log } = {})` | 同时取两个玩法的摘要，只留 `line` 和 `hot` 两个字段；一个出错只影响它自己，记一条警告并换成默认的话。 | → [`read`](#u-7f51a1b739)<br>← [`registerPlay`](#u-f42aee4679) |
| <a id="u-7f51a1b739"></a>L25–33 | 函数 | ↳ `async read(mode)` | 取一个玩法的摘要，没有文字时补默认的话，抛错时记日志并返回默认值。 | ← [`playSummary`](#u-33c4db22be) |
| <a id="u-f42aee4679"></a>L38–44 | 函数 | `registerPlay(app)` | 在 Fastify 实例上注册 `POST /api/play_summary`，由 `app/server.js` 调用。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8) [`playSummary`](#u-33c4db22be)<br>← [`registerPlay(app)`](#u-9b3d2a0b4c) |
| <a id="u-72472f6dc9"></a>L39–43 | 回调 | ↳ `async app.post('/api/play_summary') callback(req)` | 要求已登录，每分钟限 240 次，返回两个玩法的摘要。 |  |

### `app/profile.js` <a id="f-cac0d9f37d"></a>

> 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clearProfile`、带内存缓存的批量取资料 `profilesOf`，以及全站统一的显示名 `ownerLabel`、`profileOf` 和 SQL 片段 `profileColumns`。

- 类型 js · 124 行 · 6,491 字节 · blob `0abb94b2c3` · 解析：acorn (module) · 索引单元 24
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/farm.js`](#f-91f4013c4d)、[`app/market.js`](#f-e2b32bc91f)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e)、[`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8b75cc9fd3"></a>L7 | `./db.js` | `query, withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-3e6d021d67"></a>L8 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-4565288721"></a>L9 | `./util.js` | `randomToken` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`ownerLabel`](#u-626a99a410)、[`profileOf`](#u-9bc17f5090)、[`profileColumns`](#u-cbf8ba0805)、[`profilesOf`](#u-2f851023d3)、[`saveProfile`](#u-e7cb676cc6)、[`clearProfile`](#u-afcff89f95)、[`sendAvatar`](#u-c178273780)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-83abaaf442"></a>L11 | const | `NICKNAME_MAX` | 昵称的字数上限（按字符算）；前端 `profile-edit.js` 里有同样的限制。 |  |
| <a id="u-044beaaef0"></a>L12 | const | `AVATAR_BYTES` | 头像图片的大小上限 200 KB，用来限制 Base64 文本的长度。 |  |
| <a id="u-105d1111c2"></a>L13 | const | `AVATAR_SIDE` | 头像边长允许的范围：64 到 512 像素。 |  |
| <a id="u-f2f146b286"></a>L15 | const | `CACHE_MAX` | 内存里最多记 5000 人的昵称和头像编号。 |  |
| <a id="u-626a99a410"></a>L18–22 | 函数 | `ownerLabel(playerId, nickname = '')` | 生成对外显示的玩家名：有昵称就用昵称，否则取玩家编号的字母数字最后 4 位大写拼成 `PASS-XXXX`；编号为空时返回 `PASS-OWNER`。展示页、周榜、爆仓快讯和农庄好友共用。 | ← [`rivalOf`](#u-673d6dbadd) [`arenaRank`](#u-a6fbf61e0b) [`view`](#u-62ee378951) [`load`](#u-f55bd1dad9) [`people`](#u-b19b2652f7) [`visitView`](#u-253fec0ca5) …+4 |
| <a id="u-9bc17f5090"></a>L24 | 函数 | `profileOf(state)` | 从存档取出 `{ nickname, avatar }`，缺的补空字符串；`avatar` 是图片的随机编号。 | ← [`load`](#u-f55bd1dad9) [`saveProfile`](#u-e7cb676cc6) [`showcasePayload`](#u-04acfd3ac6) |
| <a id="u-cbf8ba0805"></a>L27 | 函数 | `profileColumns(alias)` | 返回一段 SQL 列表达式，从指定别名的 `players.state_json` 里取昵称和头像编号；别名只由代码写死，不接受外部输入。 | ← [`people`](#u-b19b2652f7) [`nameOf`](#u-4a6c293a87) [`marketRank`](#u-68c256220a) [`profilesOf`](#u-2f851023d3) |
| <a id="u-7cb36875c0"></a>L29 | const | `cache` | 已合成音效的缓存，撕封条和摇盒子除外。 |  |
| <a id="u-dda6ba8f15"></a>L30 | let | `cacheVersion` | 上次看到的数据库 `data_version`，变了说明别的进程写过库。 |  |
| <a id="u-2f851023d3"></a>L39–60 | 函数 | `async profilesOf(conn, playerIds)` | 按编号取一批人的昵称和头像编号，返回 Map；内存里没有的才查库，别的进程写过库就整个重取。要在事务里调用。 | → [`profileColumns`](#u-cbf8ba0805)<br>← [`rivalOf`](#u-673d6dbadd) [`arenaRank`](#u-a6fbf61e0b) [`getRank`](#u-cf2f81d8f4) |
| <a id="u-28c8cf8d8f"></a>L45 | 回调 | ↳ `ids.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-5c5e994ea0"></a>L45 | 回调 | ↳ `ids.filter((id) => cache.has(id)).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-9845a6792c"></a>L46 | 回调 | ↳ `ids.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-b02f77d1fa"></a>L50 | 回调 | ↳ `missing.map(fn) callback()` | （内联小回调） |  |
| <a id="u-e22fe21204"></a>L63–70 | 函数 | `cleanNickname(raw)` | 整理昵称：非字符串报错；空白统一成单个空格，去掉控制、零宽、改变文字方向的字符和看不见的填充字符，再检查字数、是否只有空白、组合符号是否过多。返回空字符串表示不用昵称。 | → [`HttpError`](#u-3d8d4af116)<br>← [`saveProfile`](#u-e7cb676cc6) |
| <a id="u-2b3e01042a"></a>L73–82 | 函数 | `jpegSize(data)` | 从 JPEG 数据的分段里读出宽高；文件头不对或找不到尺寸段时返回 `null`。 | ← [`readAvatar`](#u-ad20806b3e) |
| <a id="u-ad20806b3e"></a>L85–91 | 函数 | `readAvatar(raw)` | 把上传的 Base64 解成图片数据；过大、不是 JPEG、不是正方形或边长超出 `AVATAR_SIDE` 都抛 400。 | → [`HttpError`](#u-3d8d4af116) [`jpegSize`](#u-2b3e01042a)<br>← [`saveProfile`](#u-e7cb676cc6) |
| <a id="u-e7cb676cc6"></a>L94–115 | 函数 | `async saveProfile(session, body)` | `POST /api/profile` 的处理：改昵称和头像，没传的项不动，`avatar` 传 `null` 表示恢复默认。先校验输入，再在事务里写库，返回新的资料和显示名。 | → [`cleanNickname`](#u-e22fe21204) [`readAvatar`](#u-ad20806b3e) [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`profileOf`](#u-9bc17f5090) [`randomToken`](#u-809d558bb3) …+1<br>← [`clearProfile`](#u-afcff89f95) [`app.post('/api/profile')`](#u-1767cdfe59) |
| <a id="u-216434777c"></a>L97–114 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `saveProfile` 的事务体：读出现有资料，换头像时先删旧图再用新的随机编号插入 `avatars`，然后只更新存档的 `profile` 字段并把版本号加 1，最后清掉内存里记的旧资料。 |  |
| <a id="u-afcff89f95"></a>L118 | 函数 | `clearProfile(playerId)` | 清空一位玩家的昵称和头像，由命令行 `clear-profile` 调用。 | → [`saveProfile`](#u-e7cb676cc6)<br>← [`try`](#u-64e9367b24) |
| <a id="u-c178273780"></a>L120–124 | 函数 | `async sendAvatar(token, reply)` | 按随机编号取头像图片并以 JPEG 返回，允许浏览器长期缓存（换头像编号会变）；找不到抛 404。 | → [`query`](#u-6b241a7273) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/avatar/:token')`](#u-05cbc01c7a) |

### `app/recycle.js` <a id="f-1979374fe1"></a>

> 手动回收仓库里的重复卡：检查能不能收、按抽到时定下的单价入账。导出 `recycle`（`POST /api/recycle`）和纯计算的 `recycleFrom`；由 `server.js` 挂到路由上。

- 类型 js · 43 行 · 2,133 字节 · blob `c4f8f3791a` · 解析：acorn (module) · 索引单元 13
- 被引用：[`app/server.js`](#f-75230ab44c)、[`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)
- 引用：[`app/errors.js`](#f-e9332ddcda)、[`app/idempotent.js`](#f-3d5222ed76)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e8ed36577f"></a>L2 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-49bb1dd1b7"></a>L3 | `./idempotent.js` | `runIdempotent` | [`app/idempotent.js`](#f-3d5222ed76) |

**导出**：[`recycleFrom`](#u-a16d3ef3de)、[`recycle`](#u-18f97aa3fd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f4c5e30019"></a>L6 | const | `LIMIT` | 一次请求最多回收 5000 张。 |  |
| <a id="u-8f6fb122c4"></a>L8–12 | 函数 | `wantedIds(body)` | 取出 `body.instance_ids` 并转成数字集合；不是数组、为空、超过 `LIMIT` 或有不是整数的，抛 400「要回收的通行证参数错误。」。 | → [`HttpError`](#u-3d8d4af116)<br>← [`recycleFrom`](#u-a16d3ef3de) |
| <a id="u-a16d3ef3de"></a>L18–39 | 函数 | `recycleFrom(state, body)` | 从存档里取走指定的几张，把各自的 `resale`（向下取整、不小于 0）加到余额，`counts` 按款减少，图鉴点亮记录 `unlocked` 不动，返回 `{ recycled, gain }`。编号有对不上的抛 409；含锁定、置顶或正在展示的，或会让某一款一张不剩的，抛 400。先检查完再改存档，有一张不行就整批不动。 | → [`wantedIds`](#u-8f6fb122c4) [`HttpError`](#u-3d8d4af116)<br>← [`recycle`](#u-18f97aa3fd) |
| <a id="u-9b3c937f8f"></a>L21 | 回调 | ↳ `owned.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a25b17222a"></a>L25 | 回调 | ↳ `sold.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-22902c68dc"></a>L29 | 回调 | ↳ `owned.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1fd1cbacfb"></a>L30 | 回调 | ↳ `kept.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9cb7a23248"></a>L31 | 回调 | ↳ `sold.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2d5295b735"></a>L33 | 回调 | ↳ `sold.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-18f97aa3fd"></a>L41–43 | 函数 | `async recycle(session, body)` | `POST /api/recycle` 的处理：用 `runIdempotent` 包住 `recycleFrom`，动作名 `recycle`，重发同一个编号不会多得缘元。 | → [`runIdempotent`](#u-6032346e3c) [`recycleFrom`](#u-a16d3ef3de)<br>← [`app.post('/api/recycle')`](#u-4f9b1884ab) |
| <a id="u-967cfb5107"></a>L42 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | （内联小回调） |  |

### `app/release.js` <a id="f-39429b437c"></a>

> 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两条 GET 路由使用。

- 类型 js · 38 行 · 1,547 字节 · blob `0d3b18303e` · 解析：acorn (module) · 索引单元 7
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/server.js`](#f-75230ab44c)、[`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210)
- 引用：[`android/build.mjs`](10-deploy-meta.md#f-d790f97635)、[`app/config.js`](#f-ac5176d362)、[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-54ba63280f"></a>L5 | `node:fs/promises` | `fs` | 外部模块 |
| <a id="u-9da6b6261e"></a>L6 | `node:path` | `path` | 外部模块 |
| <a id="u-a2da73029d"></a>L7 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-f304700c8e"></a>L8 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |

**导出**：[`currentRelease`](#u-f1879ddc2a)、[`releaseInfo`](#u-7ba1f01cee)、[`sendApk`](#u-94f33186a7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f1879ddc2a"></a>L11–21 | 函数 | `async currentRelease()` | 读取 `releaseDir` 里的 `release.json`，返回安装包路径、版本号、版本名、更新说明和实际文件大小。没发布过或安装包不存在时返回 `null`，内容损坏则抛错。文件名只取最后一段，不能指向目录以外。 | ← [`releaseInfo`](#u-7ba1f01cee) [`sendApk`](#u-94f33186a7) |
| <a id="u-7ba1f01cee"></a>L24–29 | 函数 | `async releaseInfo()` | 返回给客户端的版本信息 `{ release }`，去掉了服务器上的路径；没发布时 `release` 为 `null`。 | → [`currentRelease`](#u-f1879ddc2a)<br>← [`app.get('/api/app_release')`](#u-b1a28cc105) |
| <a id="u-94f33186a7"></a>L31–38 | 函数 | `async sendApk(reply)` | 把安装包作为附件发给浏览器或 APP；没发布时抛 404。 | → [`currentRelease`](#u-f1879ddc2a) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/app_download')`](#u-c8aeb765e9) |

### `app/server.js` <a id="f-75230ab44c"></a>

> 后端进程入口（`npm start`、systemd 的 `ark-game.service` 都执行 `node app/server.js`）：创建 Fastify 实例，装上自定义 JSON 解析器和统一响应头，声明全部 HTTP 路由（`GET /healthz`、`GET /api/catalog`、`GET /api/app_release`、`GET /api/app_download`、`GET /api/public_showcase/:player`、`GET /api/avatar/:token` 以及一组 `POST /api/*`），再注册 404/错误处理、`SIGINT`/`SIGTERM` 优雅退出，并用顶层 `await` 探测数据库后开始监听。路由处理器本身很薄：鉴权与账号委托 `auth.js`，抽卡委托 `draw.js`，回收重复卡委托 `recycle.js`，两个新玩法的首页摘要委托 `play/routes.js`，九宫对弈由 `duel/index.js` 的 `registerDuel` 注册，残响远征由 `expedition/index.js` 的 `registerExpedition` 注册，展示委托 `showcase.js`，模拟股市委托 `market.js`，农庄委托 `farm.js`，签到与低保委托 `welfare.js`，昵称与头像委托 `profile.js`，安装包委托 `release.js`，卡池目录委托 `catalog.js`，尚未实现的功能由 `stubs.js` 返回空数据或落到兜底的 501。线上由 nginx 把 `/_v024/minigames/pass/api/` 反向代理到本进程的 `/api/`，前端 `public/_v024/minigames/pass/app.js` 的 `api()` 是主要调用方。

- 类型 js · 387 行 · 12,710 字节 · blob `e0b70f0dd6` · 解析：acorn (module) · 索引单元 134
- 被引用：[`app/dev.js`](#f-533c6ec596)、[`package.json`](10-deploy-meta.md#f-7030d0b2f7)、[`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136)、[`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/errors.js`](#f-e9332ddcda)、[`app/expedition/index.js`](#f-dc8fba2760)、[`app/farm.js`](#f-91f4013c4d)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/play/routes.js`](#f-d25a189084)、[`app/profile.js`](#f-cac0d9f37d)、[`app/recycle.js`](#f-1979374fe1)、[`app/release.js`](#f-39429b437c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/state.js`](#f-607e749407)、[`app/stubs.js`](#f-1b08db705e)、[`app/util.js`](#f-232b5e880d)、[`app/welfare.js`](#f-3d3e3342a2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b1c6d2f689"></a>L1 | `fastify` | `Fastify` | 外部模块 |
| <a id="u-72e2ced8a0"></a>L2 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-a1ef27e4aa"></a>L3 | `./db.js` | `closeDb, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-1436e058b3"></a>L4 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-613e9f219c"></a>L5 | `./limits.js` | `checkRate` | [`app/limits.js`](#f-5a5c51a8c6) |
| <a id="u-cd0b5bdcd6"></a>L6 | `./catalog.js` | `getCatalogPayload, quoteKeysForSeries` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-cec2e4a0b1"></a>L7 | `./draw.js` | `draw, setAutoSell` | [`app/draw.js`](#f-4d730287a9) |
| <a id="u-7925244dc7"></a>L8 | `./duel/index.js` | `registerDuel` | [`app/duel/index.js`](#f-12e541d2b8) |
| <a id="u-963aeb36c4"></a>L9–19 | `./farm.js` | `farmAction, getFarmSocial, getFarmState, readInbox, removeFriend, respondFriendRequest, sendFriendRequest, stealFarm, visitFarm` | [`app/farm.js`](#f-91f4013c4d) |
| <a id="u-c1e1864e9a"></a>L20 | `./expedition/index.js` | `registerExpedition` | [`app/expedition/index.js`](#f-dc8fba2760) |
| <a id="u-8e37ee0e9b"></a>L21 | `./maintenance.js` | `startMaintenance, stopMaintenance` | [`app/maintenance.js`](#f-c4bfdd8fc2) |
| <a id="u-0e97792b73"></a>L22–31 | `./market.js` | `closePosition, marketRank, marketSnapshot, openPosition, protectPosition, startMarket, stopMarket, tradeSpot` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-3ff5f7df9d"></a>L32 | `./play/routes.js` | `registerPlay` | [`app/play/routes.js`](#f-d25a189084) |
| <a id="u-9a705318f0"></a>L33 | `./profile.js` | `saveProfile, sendAvatar` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-324ff2ddec"></a>L34 | `./recycle.js` | `recycle` | [`app/recycle.js`](#f-1979374fe1) |
| <a id="u-024ee3760e"></a>L35 | `./release.js` | `releaseInfo, sendApk` | [`app/release.js`](#f-39429b437c) |
| <a id="u-6697338506"></a>L36 | `./showcase.js` | `getPublicShowcase, setShowcase` | [`app/showcase.js`](#f-0bc54b6e4c) |
| <a id="u-b8a0384145"></a>L37–49 | `./auth.js` | `checkPlayerHeader, clearSessionCookie, createGuest, deleteGuestAccount, getSessionDetailed, login, logout, registerAccount, requireSession, resetPassword, setSessionCookie` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-30758842ce"></a>L50 | `./state.js` | `applyDynamicState, parseState, publicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-007e795cf6"></a>L51–56 | `./stubs.js` | `broadcastsResponse, portfolioPulseResponse, serialLookupResponse, systemStockResponse` | [`app/stubs.js`](#f-1b08db705e) |
| <a id="u-b07b02c3c6"></a>L57 | `./util.js` | `nowSec` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-0e6824df5b"></a>L58 | `./welfare.js` | `claimCheckin, claimRelief, welfareStatus` | [`app/welfare.js`](#f-3d3e3342a2) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0f7f131675"></a>L60–65 | const | `app` | 全局唯一的 Fastify 实例：日志级别取 `config.logLevel`，`trustProxy` 取 `config.trustProxy`（决定 `req.ip`/`req.protocol` 是否信任 nginx 转发头），请求体上限取 `config.bodyLimit`（默认 2 MiB，超出走 413）。`disableRequestLogging: true` 关掉了每个请求的自动访问日志，只保留代码里显式写的日志。 |  |
| <a id="u-87f070366a"></a>L67 | 语句 | `app.removeAllContentTypeParsers()` | 移除 Fastify 内置的 `application/json` 和 `text/plain` 解析器，为下一句注册自定义 JSON 解析器让路。副作用是带请求体但 `Content-Type` 不是 JSON 的请求会得到 415，被错误处理器转成 `{ error: '请求格式错误。' }`。 |  |
| <a id="u-65deffcc26"></a>L68–79 | 语句 | `app.addContentTypeParser('application/json')` | 自定义 `application/json` 解析器（按字符串读入请求体）：空请求体或全是空白时解析为 `{}`，否则 `JSON.parse`；解析失败时把 `error.statusCode` 设为 400，最终由错误处理器返回 `{ error: '请求格式错误。' }`。它不保证结果是对象（合法的 `null`、数组也会通过），所以各路由都用 `req.body \|\| {}` 或 `req.body?.x` 取值。 |  |
| <a id="u-0893df7b23"></a>L68–79 | 回调 | ↳ `app.addContentTypeParser('application/json') callback(req, body, done)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b93d1f324b"></a>L81–85 | 语句 | `app.addHook('onSend')` | `onSend` 钩子：给每一个响应（包括错误和 404）加上 `Cache-Control: no-store`（头像这类已自己设了缓存头的除外） 和 `X-Content-Type-Options: nosniff`，响应体原样返回。 |  |
| <a id="u-ee8ec923af"></a>L81–85 | 回调 | ↳ `async app.addHook('onSend') callback(req, reply, payload)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-22b89fac6a"></a>L87–94 | 函数 | `stateForSession(session)` | 把会话行里的 `state_json` 解析成存档对象，再用 `applyDynamicState` 补上动态字段（`player`、`account.registered`、`account.email_hint`、`server_time`、`day`、`reset_at` 等，并删掉旧版托盘相关字段），经 `publicState` 去掉农庄存档后返回，入参是 `requireSession` 返回的会话行。只在内存里加工、不写库；仅被 `POST /api/state` 使用。 | → [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b)<br>← [`app.post('/api/state')`](#u-4560554372) |
| <a id="u-b383166d47"></a>L96 | 语句 | `app.get('/healthz')` | `GET /healthz`：存活探针，固定返回 `{ ok: true }`，不鉴权也不访问数据库。nginx 把站点根下的 `/healthz` 原样转发到这里。 |  |
| <a id="u-475c0234c5"></a>L96 | 回调 | ↳ `async app.get('/healthz') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4560554372"></a>L101–104 | 语句 | `app.post('/api/state')` | `POST /api/state`：要求有效会话（否则 `requireSession` 抛 401；`X-RI-Player` 头与会话玩家不一致时抛 412），返回 `stateForSession` 加工后的完整存档 JSON。它不会再为匿名访客自动创建游客存档。前端 `loadSession()`、`refreshState()` 以及绑定账号后的刷新都调用它。 | → [`requireSession`](#u-c8483a0a2f) [`stateForSession`](#u-22b89fac6a) |
| <a id="u-fc002d9e58"></a>L101–104 | 回调 | ↳ `async app.post('/api/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-73d668277f"></a>L106–116 | 语句 | `app.post('/api/guest')` | `POST /api/guest`：显式的游客入口，按 IP 限流后调用 `createGuest(req)`——缺少合法的 `X-RI-Device` 头时抛 400；同一设备已有未绑定账号的游客存档则复用，否则新建 `players`、`guest_devices` 记录——并总是新建一条 `sessions` 记录。随后用 `setSessionCookie` 写入会话 Cookie，返回经 `applyDynamicState` 加工、`publicState` 去掉农庄的存档（`email` 为 `null`），另带 `resumed` 和 `starter` 供前端提示。前端「游客进入」和入口页注册流程（先建游客再调 `/api/register`）都会调用。 | → [`checkRate`](#u-db0b8d9eb8) [`createGuest`](#u-ac08392931) [`setSessionCookie`](#u-2212628467) [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) …+1 |
| <a id="u-b5ff70583e"></a>L106–116 | 回调 | ↳ `async app.post('/api/guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1767cdfe59"></a>L119–123 | 语句 | `app.post('/api/profile')` | `POST /api/profile`：登录后修改昵称和头像，10 分钟最多 30 次，交给 `saveProfile`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8) [`saveProfile`](#u-e7cb676cc6) |
| <a id="u-588e4b0067"></a>L119–123 | 回调 | ↳ `async app.post('/api/profile') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-05cbc01c7a"></a>L124 | 语句 | `app.get('/api/avatar/:token')` | `GET /api/avatar/:token`：按随机编号返回头像图片，不需要登录。 | → [`sendAvatar`](#u-c178273780) |
| <a id="u-df10bc8bcb"></a>L124 | 回调 | ↳ `app.get('/api/avatar/:token') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0d6ec19451"></a>L129–140 | 语句 | `app.post('/api/quotes')` | `POST /api/quotes`：要求有效会话；请求体 `series` 必须是非负整数，否则 400「参数错误。」，期数不存在则 400「期数不存在。」（`0` 表示全部期）。由于市场功能未实现，对该期每个卡牌 key 都返回空报价 `{ trend: [], count: 0, low: null }`，整体为 `{ series, server_time, quotes }`。这是为旧版落地页会话探测和行情页保留的接口，当前仓库里的前端 `app.js` 没有调用它。 | → [`requireSession`](#u-c8483a0a2f) [`HttpError`](#u-3d8d4af116) [`quoteKeysForSeries`](#u-5a298ca57c) [`nowSec`](#u-7ef54d3d0b) |
| <a id="u-ab9ff3c9f4"></a>L129–140 | 回调 | ↳ `async app.post('/api/quotes') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6474390472"></a>L142 | 语句 | `app.get('/api/catalog')` | `GET /api/catalog`：无需登录，返回 `getCatalogPayload()` 的 `{ tiers, issues, cards }`（四档品质、各期卡牌 key 列表、全部卡牌元数据）。前端 `loadCatalog()` 和设计脚本 `design/card3d-all/build-cards.mjs` 都从这里取卡池资料。 | → [`getCatalogPayload`](#u-07c75f3369) |
| <a id="u-f1c4df9947"></a>L142 | 回调 | ↳ `async app.get('/api/catalog') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b1a28cc105"></a>L145 | 语句 | `app.get('/api/app_release')` | `GET /api/app_release`：查当前发布的安卓版本，不需要登录。由前端 `update.js` 调用。 | → [`releaseInfo`](#u-7ba1f01cee) |
| <a id="u-1b8b36351d"></a>L145 | 回调 | ↳ `async app.get('/api/app_release') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c8aeb765e9"></a>L146 | 语句 | `app.get('/api/app_download')` | `GET /api/app_download`：下载安卓安装包，不需要登录。网页上的下载入口和 APP 的 `Updater` 都用它。 | → [`sendApk`](#u-94f33186a7) |
| <a id="u-476e5e1534"></a>L146 | 回调 | ↳ `async app.get('/api/app_download') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cfb89a0406"></a>L148–151 | 语句 | `app.post('/api/draw')` | `POST /api/draw`：要求有效会话，把请求体交给 `draw.js` 的 `draw(session, body)`；该函数靠 `request_id` 做幂等，在事务内扣费、生成通行证实例并更新 `players.state_json`。成功返回 `{ results, new_unlocked, first_reward, cost, state }`；缺 `request_id`、卡池未开放、余额不足等返回 400，同一 `request_id` 内容不一致返回 409。由前端 `performDraw()` 调用。 | → [`requireSession`](#u-c8483a0a2f) [`draw`](#u-8ef6488261) |
| <a id="u-77e8399ea1"></a>L148–151 | 回调 | ↳ `async app.post('/api/draw') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7b5e976c9e"></a>L153–156 | 语句 | `app.post('/api/set_auto_sell')` | `POST /api/set_auto_sell`：要求有效会话，调用 `setAutoSell(session, body)`，把规范化后的自动回收配置写入存档的 `auto_sell_cfg`（同样需要 `request_id` 做幂等），返回 `{ state }`。启用自动回收却没有勾选任何品质时返回 400「至少要启用一个自动回收品质。」。 | → [`requireSession`](#u-c8483a0a2f) [`setAutoSell`](#u-a99a05d5aa) |
| <a id="u-623026bd99"></a>L153–156 | 回调 | ↳ `async app.post('/api/set_auto_sell') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4f9b1884ab"></a>L158–161 | 语句 | `app.post('/api/recycle')` | `POST /api/recycle`：要求登录，把请求体交给 `recycle`，返回回收张数、得到的缘元和新存档。 | → [`requireSession`](#u-c8483a0a2f) [`recycle`](#u-18f97aa3fd) |
| <a id="u-2e0fd79871"></a>L158–161 | 回调 | ↳ `async app.post('/api/recycle') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8f3bf5c234"></a>L163–166 | 语句 | `app.post('/api/showcase')` | `POST /api/showcase`：要求有效会话，调用 `setShowcase(session, body)` 设置或清除「我的展示」。`instance_id` 为空（`null`、空串或缺省）时删除 `state.showcase`，否则必须是玩家持有的实例（不存在返回 404，非数字返回 400）；写回 `players.state_json` 并把 `version` 加 1，返回 `{ showcase }`。 | → [`requireSession`](#u-c8483a0a2f) [`setShowcase`](#u-0889fff0a8) |
| <a id="u-3e7d903f84"></a>L163–166 | 回调 | ↳ `async app.post('/api/showcase') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-11ae1feaff"></a>L168 | 语句 | `app.get('/api/public_showcase/:player')` | `GET /api/public_showcase/:player`：无需登录的公开展示接口，返回 `getPublicShowcase(req.params.player)` 的展示数据（`owner`、`custom`、`empty`、`item`、`card`）。玩家编号不符合 `/^[a-zA-Z0-9_-]{6,80}$/` 或查无此人时返回 404「没有找到这个展示。」；供公开分享页 `public/_v024/minigames/pass/showcase.js` 使用。 | → [`getPublicShowcase`](#u-5e4480a370) |
| <a id="u-33c6564ce2"></a>L168 | 回调 | ↳ `async app.get('/api/public_showcase/:player') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9e5acbd4af"></a>L171–174 | 语句 | `app.post('/api/market_snapshot')` | `POST /api/market_snapshot`：要求有效会话，返回 `marketSnapshot` 的行情页数据，供前端每 2 秒轮询。 | → [`requireSession`](#u-c8483a0a2f) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-98bc8e441e"></a>L171–174 | 回调 | ↳ `async app.post('/api/market_snapshot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cc06996184"></a>L176–180 | 语句 | `app.post('/api/market_open')` | `POST /api/market_open`：下单，要求有效会话，与止盈止损共用每分钟 120 次的限流，交给 `openPosition`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8) [`openPosition`](#u-d351da34b9) |
| <a id="u-8e1bb668c1"></a>L176–180 | 回调 | ↳ `async app.post('/api/market_open') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ce76eb53ab"></a>L183–187 | 语句 | `app.post('/api/market_spot')` | `POST /api/market_spot`：校验会话和频率后交给 `tradeSpot`，买入和卖出由 `body.action` 区分。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-eae276f55b"></a>L183–187 | 回调 | ↳ `async app.post('/api/market_spot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cd740497f9"></a>L189–192 | 语句 | `app.post('/api/market_close')` | `POST /api/market_close`：申请平仓或撤单，交给 `closePosition`；不限流，保证玩家随时能离场。 | → [`requireSession`](#u-c8483a0a2f) [`closePosition`](#u-f2f544da16) |
| <a id="u-d978829d77"></a>L189–192 | 回调 | ↳ `async app.post('/api/market_close') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-396926f80c"></a>L194–198 | 语句 | `app.post('/api/market_protect')` | `POST /api/market_protect`：修改止盈止损，要求有效会话并限流，交给 `protectPosition`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-2ab266bb2b"></a>L194–198 | 回调 | ↳ `async app.post('/api/market_protect') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e679f35aad"></a>L200–203 | 语句 | `app.post('/api/market_rank')` | `POST /api/market_rank`：要求有效会话，返回 `marketRank` 的本周盈亏榜。 | → [`requireSession`](#u-c8483a0a2f) [`marketRank`](#u-68c256220a) |
| <a id="u-37696e1dd3"></a>L200–203 | 回调 | ↳ `async app.post('/api/market_rank') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b96db7125f"></a>L206–210 | 函数 | `async farmCall(req, handler)` | 农庄接口的统一入口：要求登录、每分钟限 240 次，再把会话和请求体交给对应处理函数。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-db0b8d9eb8)<br>← [`app.post('/api/farm/state')`](#u-8c5e6343eb) [`app.post('/api/farm/action')`](#u-b4ed40f12c) [`app.post('/api/farm/social')`](#u-f6f1daf4fe) [`app.post('/api/farm/friend/request')`](#u-ef8ad1ed29) [`app.post('/api/farm/friend/respond')`](#u-de152210dd) [`app.post('/api/farm/friend/remove')`](#u-e2788ccf4b) …+3 |
| <a id="u-8c5e6343eb"></a>L211 | 语句 | `app.post('/api/farm/state')` | `POST /api/farm/state`：读取农庄并推进到当前时间，由 `getFarmState` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-e3d1b044b6"></a>L211 | 回调 | ↳ `app.post('/api/farm/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b4ed40f12c"></a>L212 | 语句 | `app.post('/api/farm/action')` | `POST /api/farm/action`：执行一个农庄动作（`body.action` 指定），由 `farmAction` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-73224ff1c5"></a>L212 | 回调 | ↳ `app.post('/api/farm/action') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f6f1daf4fe"></a>L213 | 语句 | `app.post('/api/farm/social')` | `POST /api/farm/social`：读取好友、申请和收件箱，由 `getFarmSocial` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-e33a426d1a"></a>L213 | 回调 | ↳ `app.post('/api/farm/social') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ef8ad1ed29"></a>L214 | 语句 | `app.post('/api/farm/friend/request')` | `POST /api/farm/friend/request`：发好友申请，由 `sendFriendRequest` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-d9bacda15f"></a>L214 | 回调 | ↳ `app.post('/api/farm/friend/request') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-de152210dd"></a>L215 | 语句 | `app.post('/api/farm/friend/respond')` | `POST /api/farm/friend/respond`：同意或拒绝申请，由 `respondFriendRequest` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-b357af3a5d"></a>L215 | 回调 | ↳ `app.post('/api/farm/friend/respond') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e2788ccf4b"></a>L216 | 语句 | `app.post('/api/farm/friend/remove')` | `POST /api/farm/friend/remove`：删除好友或撤回申请，由 `removeFriend` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-f4e85a2971"></a>L216 | 回调 | ↳ `app.post('/api/farm/friend/remove') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-08c483164c"></a>L217 | 语句 | `app.post('/api/farm/visit')` | `POST /api/farm/visit`：查看互关好友的田地，由 `visitFarm` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-4d20038719"></a>L217 | 回调 | ↳ `app.post('/api/farm/visit') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2ccf36b7d0"></a>L218 | 语句 | `app.post('/api/farm/steal')` | `POST /api/farm/steal`：摘走好友一点成熟作物，由 `stealFarm` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-a8ddefda5d"></a>L218 | 回调 | ↳ `app.post('/api/farm/steal') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-67c16854e1"></a>L219 | 语句 | `app.post('/api/farm/inbox/read')` | `POST /api/farm/inbox/read`：把收件箱标为已读，由 `readInbox` 处理。 | → [`farmCall`](#u-b96db7125f) |
| <a id="u-c8a60dbd99"></a>L219 | 回调 | ↳ `app.post('/api/farm/inbox/read') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9b3d2a0b4c"></a>L222 | 语句 | `registerPlay(app)` | 注册两个新玩法共用的接口。 | → [`registerPlay`](#u-f42aee4679) |
| <a id="u-5c91ede45e"></a>L223 | 语句 | `registerDuel(app)` | 挂上九宫对弈的全部接口。 | → [`registerDuel`](#u-f1b02bfcb7) |
| <a id="u-bd72e5e9c3"></a>L224 | 语句 | `registerExpedition(app)` | 注册残响远征的全部接口。 | → [`registerExpedition`](#u-ae8352fb51) |
| <a id="u-99b82c5209"></a>L227–230 | 语句 | `app.post('/api/welfare')` | `POST /api/welfare`：返回当前玩家的签到与低保状态。 | → [`requireSession`](#u-c8483a0a2f) [`welfareStatus`](#u-1a04e2d46b) |
| <a id="u-314ca8dcc5"></a>L227–230 | 回调 | ↳ `async app.post('/api/welfare') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-53ef7cf8cd"></a>L232–235 | 语句 | `app.post('/api/welfare_checkin')` | `POST /api/welfare_checkin`：领取当天签到，已领过时返回 409。 | → [`requireSession`](#u-c8483a0a2f) [`claimCheckin`](#u-57bf8f416d) |
| <a id="u-88566a3ab3"></a>L232–235 | 回调 | ↳ `async app.post('/api/welfare_checkin') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-eeb632776f"></a>L237–240 | 语句 | `app.post('/api/welfare_relief')` | `POST /api/welfare_relief`：领取每周低保，不满足条件返回 400，已领过返回 409。 | → [`requireSession`](#u-c8483a0a2f) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-39e717b3f2"></a>L237–240 | 回调 | ↳ `async app.post('/api/welfare_relief') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-54d64d5001"></a>L245–261 | 语句 | `app.post('/api/session')` | `POST /api/session`：前端 `boot()` 启动时用的轻量会话探针，匿名访客也返回 200 而不是 401。无有效会话时返回 `{ authenticated: false, reason }`，`reason` 取 `none`、`expired`、`device_missing`、`guest_device` 之一，其中 `guest_device`（游客 Cookie 被拿到别的设备）和 `expired` 两种情况会顺手清掉会话 Cookie。有会话时先 `checkPlayerHeader`（`X-RI-Player` 不一致抛 412），再返回 `{ authenticated: true, player, registered }`，`registered` 表示存档是否已绑定账号。 | → [`getSessionDetailed`](#u-3f4e269678) [`clearSessionCookie`](#u-74a0ec9646) [`checkPlayerHeader`](#u-16cbbbcbb3) |
| <a id="u-7e57009644"></a>L245–261 | 回调 | ↳ `async app.post('/api/session') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e68931452e"></a>L263–269 | 语句 | `app.post('/api/login')` | `POST /api/login`：先按 IP 走 `login` 桶限流（默认 300 秒 60 次，超限 429），再用请求体的 `email`、`password` 调 `login()`，成功后把新会话令牌写入 Cookie 并返回 `{ ok: true }`。`login()` 会删除旧 Cookie 对应的 `sessions` 行并新建会话；缺邮箱或密码返回 400，邮箱或密码错误返回 401，账号没有绑定存档返回 500。响应里不带存档，前端随后再调 `/api/state`。 | → [`checkRate`](#u-db0b8d9eb8) [`login`](#u-f53ca726ec) [`setSessionCookie`](#u-2212628467) |
| <a id="u-d0843ec565"></a>L263–269 | 回调 | ↳ `async app.post('/api/login') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b910a6727c"></a>L271–276 | 语句 | `app.post('/api/register')` | `POST /api/register`：先走 `register` 桶限流，再要求已有会话（必须先以游客身份进入），调用 `registerAccount()` 把请求体的 `email`、`password` 绑定到当前游客存档，返回 `{ ok: true }`。成功时新建 `accounts` 行、给 `players` 和该玩家所有 `sessions` 行填上 `account_id`，并删除 `guest_devices` 映射；Cookie 不变。邮箱或密码不合规返回 400，请求体的 `player` 与会话不一致返回 412，存档已绑定或邮箱已注册返回 409。 | → [`checkRate`](#u-db0b8d9eb8) [`requireSession`](#u-c8483a0a2f) [`registerAccount`](#u-effdcde5fb) |
| <a id="u-cb34d92153"></a>L271–276 | 回调 | ↳ `async app.post('/api/register') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2e9d0c2e1d"></a>L278–283 | 语句 | `app.post('/api/delete_guest')` | `POST /api/delete_guest`：游客自助注销。要求有效会话，调用 `deleteGuestAccount()` 在事务里删除该玩家在 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的记录，然后清除会话 Cookie 并返回 `{ ok: true }`。已绑定正式账号的存档返回 409「正式账号不支持自助注销。」，存档不存在返回 404。 | → [`requireSession`](#u-c8483a0a2f) [`deleteGuestAccount`](#u-e75bc83637) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-e206907113"></a>L278–283 | 回调 | ↳ `async app.post('/api/delete_guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-24327ee434"></a>L285–289 | 语句 | `app.post('/api/logout')` | `POST /api/logout`：不要求有效会话。调用 `logout(req)` 按 Cookie 里的令牌删除对应的 `sessions` 行（没有 Cookie 就什么都不做），然后清除会话 Cookie，返回 `{ ok: true }`。 | → [`logout`](#u-431889965b) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-98fe5fec9b"></a>L285–289 | 回调 | ↳ `async app.post('/api/logout') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-daa3b564f9"></a>L291–295 | 语句 | `app.post('/api/reset_password')` | `POST /api/reset_password`：无需登录，先走 `reset` 桶限流，再把请求体 `{ email, code, password }` 交给 `resetPassword()`，成功返回 `{ ok: true }`。恢复码须匹配 `RIPR` 加 28 位字母数字且未使用、未过期；成功后更新 `accounts.password_hash`、把该码标记为已用，并删除该账号的全部会话。任一项校验失败都返回 400；成功后不会自动登录。 | → [`checkRate`](#u-db0b8d9eb8) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-6ee005bfda"></a>L291–295 | 回调 | ↳ `async app.post('/api/reset_password') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a2f1e049b1"></a>L299–302 | 语句 | `app.post('/api/broadcasts')` | `POST /api/broadcasts`：占位的只读接口，要求有效会话，固定返回 `broadcastsResponse()` 的 `{ broadcasts: [], profiles: {} }`。 | → [`requireSession`](#u-c8483a0a2f) [`broadcastsResponse`](#u-b79418cefd) |
| <a id="u-a6793d6534"></a>L299–302 | 回调 | ↳ `async app.post('/api/broadcasts') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-37f4247aaf"></a>L304–307 | 语句 | `app.post('/api/system_stock')` | `POST /api/system_stock`：占位的只读接口，要求有效会话，固定返回 `systemStockResponse()` 的 `{ items: [], total: 0 }`。 | → [`requireSession`](#u-c8483a0a2f) [`systemStockResponse`](#u-343a7e7631) |
| <a id="u-3b54ac6246"></a>L304–307 | 回调 | ↳ `async app.post('/api/system_stock') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7fe374344f"></a>L309–312 | 语句 | `app.post('/api/app_portfolio_pulse')` | `POST /api/app_portfolio_pulse`：占位的只读接口，要求有效会话，固定返回 `portfolioPulseResponse()` 的空对象 `{}`。 | → [`requireSession`](#u-c8483a0a2f) [`portfolioPulseResponse`](#u-323449d142) |
| <a id="u-57b6503b0b"></a>L309–312 | 回调 | ↳ `async app.post('/api/app_portfolio_pulse') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-afdf32884d"></a>L314–317 | 语句 | `app.post('/api/serial_lookup')` | `POST /api/serial_lookup`：占位的编号查询接口，要求有效会话，返回 `serialLookupResponse(req.body \|\| {})`——结构完整但命中数恒为 0 的查询结果。 | → [`requireSession`](#u-c8483a0a2f) [`serialLookupResponse`](#u-15c6cc2fa5) |
| <a id="u-bcbb6dd89e"></a>L314–317 | 回调 | ↳ `async app.post('/api/serial_lookup') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-327e25dfc4"></a>L321–327 | 语句 | `app.post('/api/lungmen')` | `POST /api/lungmen`：街市（城市模块）的占位接口，要求有效会话。请求体 `action` 缺省或为 `state` 时返回 `{ me: { player } }`，其他动作一律抛 `HttpError(501, '街市功能尚未开放。')`。 | → [`requireSession`](#u-c8483a0a2f) [`HttpError`](#u-3d8d4af116) |
| <a id="u-a987baf5c6"></a>L321–327 | 回调 | ↳ `async app.post('/api/lungmen') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dc2f8a872a"></a>L331–334 | 语句 | `app.post('/api/:action')` | `POST /api/:action` 兜底路由：所有没有单独注册的 POST 动作都落到这里，不检查会话。以 `warn` 级别记录 `unimplemented action`（带动作名和 `x-ri-player` 头），然后抛 `HttpError(501, '该功能尚未开放。')`，保证客户端拿到的是 JSON 错误而不是 404。 | → [`HttpError`](#u-3d8d4af116) |
| <a id="u-f4ec11e508"></a>L331–334 | 回调 | ↳ `async app.post('/api/:action') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-153eb8940d"></a>L336–338 | 语句 | `app.setNotFoundHandler(fn)` | 未匹配任何路由时（例如未注册的 GET 路径）返回 404 和 `{ error: '接口不存在。' }`。未知的 `POST /api/<动作>` 不会到这里，而是被兜底路由处理成 501。 |  |
| <a id="u-5017f2abf3"></a>L336–338 | 回调 | ↳ `app.setNotFoundHandler(fn) callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-750515cd08"></a>L340–356 | 语句 | `app.setErrorHandler(fn)` | 统一错误处理器：`HttpError` 按其 `status` 返回 `{ error: message }`，带 `retryAfter` 时加 `Retry-After` 响应头；Fastify 自身的 `statusCode` 400 和 415 返回「请求格式错误。」，413 返回「请求过大。」。其余异常用 `req.log.error` 记录后统一返回 500「服务器暂时出错，请稍后再试。」，不向客户端泄露内部错误信息。 |  |
| <a id="u-c97c658114"></a>L340–356 | 回调 | ↳ `app.setErrorHandler(fn) callback(error, req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-96665cd34d"></a>L358 | let | `closing` | 退出重入标志：`shutdown` 第一次执行时置为 `true`，之后重复收到的信号直接忽略。 |  |
| <a id="u-5d5c668ec4"></a>L359–373 | 函数 | `async shutdown(signal)` | 优雅退出：先停定时清理，再 `app.close()` 停止接收请求，不论成败都接着 `stopMarket()` 停行情，最后 `closeDb()` 关闭 SQLite 并 `process.exit(0)`。由 `closing` 标志防止重入。 | → [`stopMaintenance`](#u-14287062e9) [`closeDb`](#u-a340257321)<br>← [`process.on('SIGINT')`](#u-eab1449375) [`process.on('SIGTERM')`](#u-9af8aa5bf5) |
| <a id="u-eab1449375"></a>L375 | 语句 | `process.on('SIGINT')` | 收到 `SIGINT`（如 Ctrl+C）时调用 `shutdown('SIGINT')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-5d5c668ec4) |
| <a id="u-21644e4174"></a>L375 | 回调 | ↳ `process.on('SIGINT') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c045162c98"></a>L375 | 回调 | 　↳ `shutdown('SIGINT').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9af8aa5bf5"></a>L376 | 语句 | `process.on('SIGTERM')` | 收到 `SIGTERM`（如 systemd 停止或重启服务）时调用 `shutdown('SIGTERM')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-5d5c668ec4) |
| <a id="u-425f4331dd"></a>L376 | 回调 | ↳ `process.on('SIGTERM') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c12e5e28ea"></a>L376 | 回调 | 　↳ `shutdown('SIGTERM').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-67edfbbb55"></a>L378–387 | 语句 | `try` | 启动序列（顶层 `await`）：先执行 `query('SELECT 1')` 确认数据库可用，`startMaintenance(app.log)` 清一次过期数据并开始定时清理，再 `startMarket(app.log)` 初始化模拟股市并启动行情循环，然后在 `config.host`:`config.port`（默认 `127.0.0.1:3010`）上监听，并记录 `ark-game API listening`。任一步失败则记录 `failed to start` 并以退出码 1 结束进程。 | → [`query`](#u-6b241a7273) [`startMaintenance`](#u-deaef2903a) [`startMarket`](#u-c2a22caf3c) |

### `app/showcase.js` <a id="f-0bc54b6e4c"></a>

> 「展示通行证」功能：从玩家存档里选出要展示的一张实例（手动指定的 `state.showcase.instance_id`，否则自动取磨损最低的一张）并拼出对外展示数据。导出 `showcasePayload`、`setShowcase`（`POST /api/showcase`，事务内改写存档）和 `getPublicShowcase`（`GET /api/public_showcase/:player`，免登录只读），由 `server.js` 挂到路由上；显示名和头像来自 `profile.js`。

- 类型 js · 116 行 · 4,170 字节 · blob `cf0341ebb0` · 解析：acorn (module) · 索引单元 16
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/profile.js`](#f-cac0d9f37d)、[`app/state.js`](#f-607e749407)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e1cad7882e"></a>L1 | `./db.js` | `withTransaction, query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-64897d7ea9"></a>L2 | `./catalog.js` | `TIERS, getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-e994a07a7b"></a>L3 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-9684c7b3e1"></a>L4 | `./profile.js` | `ownerLabel, profileOf` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-6b742fea7a"></a>L5 | `./state.js` | `parseState` | [`app/state.js`](#f-607e749407) |

**导出**：[`showcasePayload`](#u-04acfd3ac6)、[`setShowcase`](#u-0889fff0a8)、[`getPublicShowcase`](#u-5e4480a370)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2bf3ac4bf4"></a>L7–11 | 函数 | `ownedInstances(state)` | 从存档取出有效的持有实例：`state.instances` 不是数组时返回 `[]`，否则过滤出「是对象、有 `key`、`instance_id` 能转成有限数字」的项。被 `bestInstance`、`selectedInstance`、`setShowcase` 共用。 | ← [`bestInstance`](#u-06ceb5dd7d) [`selectedInstance`](#u-8bcdab0aec) [`setShowcase`](#u-0889fff0a8) |
| <a id="u-dc406aa25c"></a>L9 | 回调 | ↳ `state.instances.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-06ceb5dd7d"></a>L13–27 | 函数 | `bestInstance(state)` | 玩家没有手动指定展示卡时的默认选择：在持有实例里取 `wear_float` 最小的一张；磨损相同取稀有度更高的；仍相同取 `instance_id` 更大（更新获得）的。没有任何实例时返回 `null`。 | → [`ownedInstances`](#u-2bf3ac4bf4) [`getCard`](#u-f490bffee4)<br>← [`selectedInstance`](#u-8bcdab0aec) |
| <a id="u-d567f74a72"></a>L16–26 | 回调 | ↳ `[...items].sort(fn) callback(a, b)` | 排序比较函数：先按 `wear_float` 升序，再按卡在 `TIERS` 里的档位降序（目录里查不到的卡记为 -1），最后按 `instance_id` 降序。 |  |
| <a id="u-8bcdab0aec"></a>L29–37 | 函数 | `selectedInstance(state)` | 决定展示哪一张实例：`state.showcase.instance_id` 是有限数字且该实例仍在仓库中时返回 `{ item, custom: true }`；否则（未设置或已不再持有）回退为 `{ item: bestInstance(state), custom: false }`，此时 `item` 可能是 `null`。 | → [`ownedInstances`](#u-2bf3ac4bf4) [`bestInstance`](#u-06ceb5dd7d)<br>← [`showcasePayload`](#u-04acfd3ac6) |
| <a id="u-293ecb06a3"></a>L33 | 回调 | ↳ `items.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-04acfd3ac6"></a>L39–78 | 函数 | `showcasePayload(state)` | 由存档生成展示数据 `{ owner: { id, label, avatar }, custom, empty, item, card }`。没有可展示实例时 `custom: false`、`empty: true` 且 `item`/`card` 为 `null`；否则 `item` 为 `{ instance_id, key, rarity, serial_number, wear_float, finish }`（`rarity` 依次回退到目录稀有度、`common`，编号和磨损缺省为 0，早先的卡没有 `finish` 就不带），`card` 取目录元数据里的 `{ key, id, name, title, number, stage, stars, prism, rarity, face, thumb, art, artKind, pair }` 并另加一个与 `number` 同值的 `issue`（目录里查不到则为 `null`）。导出，被 `setShowcase` 和 `getPublicShowcase` 使用；注意 `owner.id` 是完整的 `player_id`，会随公开接口返回。 | → [`profileOf`](#u-9bc17f5090) [`ownerLabel`](#u-626a99a410) [`selectedInstance`](#u-8bcdab0aec) [`getCard`](#u-f490bffee4)<br>← [`setShowcase`](#u-0889fff0a8) [`getPublicShowcase`](#u-5e4480a370) |
| <a id="u-0889fff0a8"></a>L80–105 | 函数 | `async setShowcase(session, body = {})` | `POST /api/showcase` 的处理函数：在事务中设置或清除当前会话玩家的展示通行证，返回 `{ showcase }`（即 `showcasePayload` 的结果）。`body.instance_id` 为 `null`、空串或缺省时删除 `state.showcase`（恢复自动选最佳），否则必须是该玩家持有的实例。它不走幂等表，不需要 `request_id`。 | → [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`parseState`](#u-dd31a95096) [`ownedInstances`](#u-2bf3ac4bf4) [`showcasePayload`](#u-04acfd3ac6)<br>← [`app.post('/api/showcase')`](#u-8f3bf5c234) |
| <a id="u-03093de4eb"></a>L81–104 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务体：读 `players.state_json`（无行抛 404「玩家存档不存在。」）；`instance_id` 不是有限数字抛 400「展示通行证参数错误。」，不在持有实例中抛 404「没有找到这张通行证，请刷新仓库后重试。」；写入 `state.showcase = { instance_id }` 或删除该字段后执行 `UPDATE players SET state_json = ?, version = version + 1`，返回 `{ showcase: showcasePayload(state) }`。 |  |
| <a id="u-548f22073f"></a>L95 | 回调 | 　↳ `ownedInstances(state).find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-5e4480a370"></a>L107–116 | 函数 | `async getPublicShowcase(playerId)` | 公开（免登录）的展示查询，供 `GET /api/public_showcase/:player` 使用：`playerId` 不匹配 `/^[a-zA-Z0-9_-]{6,80}$/` 或在 `players` 表里查不到都抛 404「没有找到这个展示。」，否则只读地解析存档并返回 `showcasePayload`。前端 `public/_v024/minigames/pass/showcase.js` 调用该接口。 | → [`HttpError`](#u-3d8d4af116) [`query`](#u-6b241a7273) [`parseState`](#u-dd31a95096) [`showcasePayload`](#u-04acfd3ac6)<br>← [`app.get('/api/public_showcase/:player')`](#u-11ae1feaff) |

### `app/state.js` <a id="f-607e749407"></a>

> 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`applyDynamicState`（补上服务器时间、每日重置时间、账号提示等动态字段并清理废弃字段）`publicState`（下发前去掉农庄存档）以及 `parseState`/`serializeState` 两个 JSON 薄封装。被 `auth.js`（创建游客存档）、`server.js`（返回存档）、`draw.js`、`showcase.js` 使用。

- 类型 js · 46 行 · 1,550 字节 · blob `3086d3201c` · 解析：acorn (module) · 索引单元 9
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/auth.js`](#f-e8a50a699f)、[`app/idempotent.js`](#f-3d5222ed76)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)
- 引用：[`app/config.js`](#f-ac5176d362)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-320c6b3c6f"></a>L1 | `node:fs` | `fs` | 外部模块 |
| <a id="u-feb3595ab1"></a>L2 | `./config.js` | `config` | [`app/config.js`](#f-ac5176d362) |
| <a id="u-098d26450a"></a>L3 | `./util.js` | `dayStringShanghai, maskEmail, nextDailyResetShanghai` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`applyDynamicState`](#u-7b55c6c3a8)、[`newGuestState`](#u-1d08d458e6)、[`publicState`](#u-081bed2479)、[`parseState`](#u-dd31a95096)、[`serializeState`](#u-e8f2555f9d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7b902193d9"></a>L5 | const | `seedState` | 模块加载时同步读取 `config.seedPath`（`data/seed-state.json`）得到的新存档模板，含 `balance: 100`、`costs`、`base_odds`、`featured`、`mixed_max_draws: 180`、`auto_sell_cfg` 等初始值以及大量旧玩法的占位字段。只被 `newGuestState` 深拷贝使用；文件缺失或 JSON 非法会让服务启动失败。 |  |
| <a id="u-7b55c6c3a8"></a>L7–28 | 函数 | `applyDynamicState(state, { player, email, now })` | 就地给存档补上每次返回前都要重算的字段并返回它：`player`、`account.registered`、`account.email_hint`（`maskEmail` 打码后的邮箱）、缺省的 `account.guest_buy_draws = 15`、`server_time`、`day`（上海时区日期）、`reset_at`（下一次 `config.dailyResetHour` 点的每日刷新，默认 4 点）以及 `battlegrounds.now`。同时删除已废弃的 `trays`、`odds`、`free_refresh_left`、`free_refresh_max`、`refresh_cost`。被 `server.js`（`/api/state`、`/api/guest`）、`draw.js` 的 `runIdempotent` 和 `newGuestState` 调用。 | → [`maskEmail`](#u-ff61cbfb8b) [`dayStringShanghai`](#u-c34320818e) [`nextDailyResetShanghai`](#u-67071e5f51)<br>← [`runIdempotent`](#u-6032346e3c) [`stateForSession`](#u-22b89fac6a) [`app.post('/api/guest')`](#u-73d668277f) [`newGuestState`](#u-1d08d458e6) |
| <a id="u-1d08d458e6"></a>L30–33 | 函数 | `newGuestState(playerId, now)` | 生成新游客存档：`structuredClone(seedState)` 后以 `email: null` 调用 `applyDynamicState`，填入 `playerId` 和时间相关字段。被 `auth.js` 的 `createGuest` 在插入 `players` 行时使用。 | → [`applyDynamicState`](#u-7b55c6c3a8)<br>← [`createGuest`](#u-ac08392931) |
| <a id="u-081bed2479"></a>L36–38 | 函数 | `publicState({ farm, ...state })` | 去掉存档里的 `farm` 后返回其余字段。农庄数据较大，由 `/api/farm/*` 单独下发，其他接口的响应都经过它。 | ← [`runIdempotent`](#u-6032346e3c) [`stateForSession`](#u-22b89fac6a) [`app.post('/api/guest')`](#u-73d668277f) |
| <a id="u-dd31a95096"></a>L40–42 | 函数 | `parseState(json)` | `JSON.parse` 的薄封装，把 `players.state_json` 文本解析成存档对象（非法 JSON 会抛 `SyntaxError`）。被 `server.js` 和 `showcase.js` 使用；`draw.js` 则直接调用 `JSON.parse`。 | ← [`stateForSession`](#u-22b89fac6a) [`app.post('/api/guest')`](#u-73d668277f) [`setShowcase`](#u-0889fff0a8) [`getPublicShowcase`](#u-5e4480a370) |
| <a id="u-e8f2555f9d"></a>L44–46 | 函数 | `serializeState(state)` | `JSON.stringify` 的薄封装，把存档对象序列化成写入 `players.state_json` 的文本。目前只有 `auth.js` 的 `createGuest` 使用，`draw.js` 和 `showcase.js` 写库时直接调用 `JSON.stringify`。 | ← [`createGuest`](#u-ac08392931) |

### `app/stubs.js` <a id="f-1b08db705e"></a>

> 为旧版客户端启动时会请求、但本服务尚未实现的只读功能（广播、系统库存、持仓脉冲、编号查询）提供结构完整的空响应，让界面能渲染空状态而不是因缺字段报错。导出 `emptyOverview`、`serialLookupResponse`、`broadcastsResponse`、`systemStockResponse`、`portfolioPulseResponse`，除 `emptyOverview` 外都由 `server.js` 的对应 `POST /api/*` 路由直接返回。都不访问数据库，只从 `catalog.js` 取总款数；当前仓库里的前端 `public/_v024/minigames/pass/app.js` 并不调用这些接口。

- 类型 js · 72 行 · 1,604 字节 · blob `b6b85145d5` · 解析：acorn (module) · 索引单元 7
- 被引用：[`app/server.js`](#f-75230ab44c)
- 引用：[`app/catalog.js`](#f-46d4d69acf)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-04773aa778"></a>L7 | `./catalog.js` | `getPoolKeys` | [`app/catalog.js`](#f-46d4d69acf) |

**导出**：[`emptyOverview`](#u-42d48c848b)、[`serialLookupResponse`](#u-15c6cc2fa5)、[`broadcastsResponse`](#u-b79418cefd)、[`systemStockResponse`](#u-343a7e7631)、[`portfolioPulseResponse`](#u-323449d142)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7fab1e5e38"></a>L1–5 | 注释 | `* * Read-only endpoints that the untouched client…` |  |  |
| <a id="u-42d48c848b"></a>L9–32 | 函数 | `emptyOverview()` | 返回全为 0 的全服统计概览：`pass_stats`（各项计数为 0，只有 `total_styles` 取能直接抽到的总款数）、`apple_stats`（`total` 为 0、`by_kind` 为空对象）和空数组 `top_collectors`。虽然被导出，但只在本文件的 `serialLookupResponse` 里用作 `overview` 字段。 | → [`getPoolKeys`](#u-01615c8a4c)<br>← [`serialLookupResponse`](#u-15c6cc2fa5) |
| <a id="u-15c6cc2fa5"></a>L34–60 | 函数 | `serialLookupResponse(body)` | 按请求体生成结构完整的「空」编号查询结果：`family` 只有等于 `apple` 时取 `apple`，否则归为 `pass`；`serial` 为整数时原样回显，否则为 `null`；命中数、`items`、`cleanest`、`profiles` 均为空，并附带 `emptyOverview()`。`apple` 分支额外返回 `search_by`（`body.card === 'seed'` 时为 `seed`，否则 `id`）；`pass` 分支额外返回 `mode: 'serial'`、回显的 `card` 和 `default_legendary_only: false`。供 `POST /api/serial_lookup` 使用。 | → [`emptyOverview`](#u-42d48c848b)<br>← [`app.post('/api/serial_lookup')`](#u-afdf32884d) |
| <a id="u-b79418cefd"></a>L62–64 | 函数 | `broadcastsResponse()` | 返回空的广播列表 `{ broadcasts: [], profiles: {} }`，供 `POST /api/broadcasts` 使用。 | ← [`app.post('/api/broadcasts')`](#u-a2f1e049b1) |
| <a id="u-343a7e7631"></a>L66–68 | 函数 | `systemStockResponse()` | 返回空的系统库存 `{ items: [], total: 0 }`，供 `POST /api/system_stock` 使用。 | ← [`app.post('/api/system_stock')`](#u-37f4247aaf) |
| <a id="u-323449d142"></a>L70–72 | 函数 | `portfolioPulseResponse()` | 返回空对象 `{}` 作为持仓脉冲数据，供 `POST /api/app_portfolio_pulse` 使用。 | ← [`app.post('/api/app_portfolio_pulse')`](#u-7fe374344f) |

### `app/util.js` <a id="f-232b5e880d"></a>

> 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shanghai（固定 UTC+8）计算日期串和下一次每日重置时间。被 `app/auth.js`、`app/state.js`、`app/draw.js`、`app/server.js`、`app/admin.js` 引用；其中 `sleep` 目前在 `app/` 内没有调用方。

- 类型 js · 92 行 · 2,816 字节 · blob `fb7acee8ab` · 解析：acorn (module) · 索引单元 16
- 被引用：[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/play.js`](#f-104ee3933e)、[`app/expedition/store.js`](#f-c3196939e1)、[`app/farm.js`](#f-91f4013c4d)、[`app/idempotent.js`](#f-3d5222ed76)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f17ae1d111"></a>L1 | `node:crypto` | `crypto` | 外部模块 |

**导出**：[`nowSec`](#u-7ef54d3d0b)、[`randomPlayerId`](#u-19dec1fc63)、[`randomToken`](#u-809d558bb3)、[`sha256Hex`](#u-34351acb76)、[`parseCookies`](#u-fb531b29ce)、[`getCookie`](#u-8384069343)、[`normalizeEmail`](#u-2d52560640)、[`isValidEmail`](#u-2f19e4653c)、[`isValidPassword`](#u-e5b8065756)、[`maskEmail`](#u-ff61cbfb8b)、[`dayStringShanghai`](#u-c34320818e)、[`nextDailyResetShanghai`](#u-67071e5f51)、[`sleep`](#u-54b052b8bb)、[`formatShanghai`](#u-86882bbdee)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7ef54d3d0b"></a>L3–5 | 函数 | `nowSec()` | 返回当前 Unix 时间（秒，向下取整）。会话与恢复码的 `expires_at`、`sessions.last_seen`、`recovery_codes.used_at`、响应里的 `server_time` 以及传给 `applyDynamicState` 的 `now` 都取自它（单位秒）；但各表的 `created_at`/`updated_at` 和 `guest_devices.last_seen_at` 是 SQL `CURRENT_TIMESTAMP` 文本，不经过它。被 `auth.js`、`draw.js`、`server.js`、`admin.js` 使用。 | ← [`try`](#u-64e9367b24) [`sessionByToken`](#u-f9bdcb70cb) [`createSession`](#u-c28c16e364) [`createGuest`](#u-ac08392931) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) …+33 |
| <a id="u-19dec1fc63"></a>L7–9 | 函数 | `randomPlayerId()` | 生成随机玩家编号：`'RI-'` 加 5 个随机字节的大写十六进制（共 10 位，如 `RI-3FA91C07B2`）。仅 `createGuest` 新建游客存档时使用，撞主键靠事务重试解决。 | ← [`createGuest`](#u-ac08392931) |
| <a id="u-809d558bb3"></a>L11–13 | 函数 | `randomToken(bytes = 32)` | 生成密码学安全的随机令牌，返回 `bytes`（默认 32）个随机字节的 `base64url` 字符串（32 字节约 43 字符）。目前只被 `createSession` 用作会话 Cookie 的明文值。 | ← [`createSession`](#u-c28c16e364) [`drawOffers`](#u-a27f9a514c) [`startMatch`](#u-d893a156fb) [`processSpot`](#u-b1a13bb030) [`saveProfile`](#u-e7cb676cc6) |
| <a id="u-34351acb76"></a>L15–17 | 函数 | `sha256Hex(value)` | 把入参转成字符串后求 SHA-256，返回 64 位小写十六进制。用于会话令牌散列（`sessions.token_hash`）、设备 id 散列（`device_hash`），以及 `app/draw.js` 中对请求体 JSON 求 `requestHash` 做幂等比对。 | ← [`requestDeviceHash`](#u-f29d5d2c54) [`sessionByToken`](#u-f9bdcb70cb) [`createSession`](#u-c28c16e364) [`login`](#u-f53ca726ec) [`logout`](#u-431889965b) [`startMatch`](#u-d893a156fb) …+2 |
| <a id="u-fb531b29ce"></a>L19–36 | 函数 | `parseCookies(header)` | 把 `Cookie` 请求头解析成无原型对象（`Object.create(null)`）：按 `;` 切分，以第一个 `=` 分名和值并去空白，值尝试 `decodeURIComponent`，解码失败保留原值；没有 `=` 或名字为空的片段被跳过，同名取后者。头为空时返回空对象；仅被 `getCookie` 调用。 | ← [`getCookie`](#u-8384069343) |
| <a id="u-8384069343"></a>L38–40 | 函数 | `getCookie(req, name)` | 从 `req.headers.cookie` 取指定名字的 Cookie 值，不存在或为空串时返回 `null`。`auth.js` 用它读取 `config.cookieName` 对应的会话令牌（`getSessionDetailed`、`login`、`logout`）。 | → [`parseCookies`](#u-fb531b29ce)<br>← [`getSessionDetailed`](#u-3f4e269678) [`login`](#u-f53ca726ec) [`logout`](#u-431889965b) |
| <a id="u-2d52560640"></a>L42–44 | 函数 | `normalizeEmail(value)` | 邮箱规范化：字符串则去首尾空白并转小写，非字符串返回空串 `''`。所有按邮箱查 `accounts` 的入口（登录、注册、重置密码、签发恢复码以及 `app/admin.js` 的 `findAccount`）都先经过它，所以库里的邮箱一律是小写。 | ← [`findAccount`](#u-89fcf03381) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-2f19e4653c"></a>L47–52 | 函数 | `isValidEmail(value)` | 邮箱格式校验：必须是字符串、长度不超过 254、匹配 `/^[\x21-\x7e]+@[a-zA-Z0-9.-]+$/`（本地部分为可见 ASCII，域名只含字母数字点和连字符，不要求含点）且恰好只有一个 `@`。返回布尔值，被 `login`、`registerAccount`、`resetPassword`、`issueRecoveryCode` 使用。源码注释称与客户端规则一致，但当前前端 `public/_v024/minigames/pass/app.js` 的表单都是 `novalidate`、提交时只判邮箱非空（输入框仅有 `maxlength="254"`），邮箱格式实际只由这里把关。 | ← [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-e5b8065756"></a>L54–60 | 函数 | `isValidPassword(value)` | 密码规则校验：必须是字符串，按 Unicode 码点计数（`[...value].length`）在 8 至 128 之间，且不能全是空白。返回布尔值，被 `registerAccount` 和 `resetPassword` 使用，不合格时它们抛 400「密码需要 8 至 128 个字符。」。 | ← [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-ff61cbfb8b"></a>L62–69 | 函数 | `maskEmail(email)` | 邮箱打码用于展示：保留本地部分的第一个字符，其余替换成 `***`，域名原样保留（如 `a***@example.com`）；入参为空、非字符串或 `@` 不在有效位置时返回空串。被 `app/state.js` 的 `applyDynamicState` 用来填充 `state.account.email_hint`。 | ← [`applyDynamicState`](#u-7b55c6c3a8) |
| <a id="u-c34320818e"></a>L71–74 | 函数 | `dayStringShanghai(epochSeconds)` | 把 Unix 秒转换成 Asia/Shanghai 的日期串 `YYYY-MM-DD`（实现是固定加 8 小时后取 ISO 日期，按自然日零点切换，与每日重置小时无关）。被 `app/state.js` 用来写 `state.day`。 | ← [`freshDay`](#u-59818139e9) [`duelHome`](#u-bf61e36a2c) [`findFoe`](#u-c3b39e1289) [`rewardOf`](#u-80bfc6efa0) [`rewardState`](#u-8b84e79c59) [`settleRun`](#u-c34af1ade6) …+7 |
| <a id="u-67071e5f51"></a>L77–84 | 函数 | `nextDailyResetShanghai(epochSeconds, resetHour = 4)` | 计算给定时刻之后下一次每日重置的 Unix 秒：重置点为上海时间 `resetHour` 点整（默认 4，非法值回退 4，并取整后夹到 0~23）；若当前时刻正好等于或已过当天重置点则返回次日的。被 `app/state.js` 以 `config.dailyResetHour` 调用，写入 `state.reset_at`。 | ← [`applyDynamicState`](#u-7b55c6c3a8) |
| <a id="u-54b052b8bb"></a>L86–88 | 函数 | `sleep(ms)` | 返回一个在 `ms` 毫秒后通过 `setTimeout` 兑现的 Promise，供 `await sleep(ms)` 延时用。已导出，但当前 `app/` 目录内没有任何调用方。 |  |
| <a id="u-3470a69b08"></a>L87 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-86882bbdee"></a>L90–92 | 函数 | `formatShanghai(epochSeconds)` | 把 Unix 秒格式化为上海时区的中文本地时间字符串（`toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })`）。目前只被 `app/admin.js` 在打印恢复码过期时间时使用。 | ← [`try`](#u-64e9367b24) |

### `app/welfare.js` <a id="f-3d3e3342a2"></a>

> 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句写进玩家存档，同时记到设备表 `device_perks`。路由在 `app/server.js`，周的划分复用 `market.js` 的 `weekKey`。

- 类型 js · 95 行 · 4,336 字节 · blob `6c677a080f` · 解析：acorn (module) · 索引单元 17
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/server.js`](#f-75230ab44c)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/market.js`](#f-e2b32bc91f)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-279ca52012"></a>L7 | `./db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-b6de9f0318"></a>L8 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-353ea5e60f"></a>L9 | `./market.js` | `weekKey` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-f1b011277c"></a>L10 | `./util.js` | `dayStringShanghai, nowSec` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`welfareStatus`](#u-1a04e2d46b)、[`claimCheckin`](#u-57bf8f416d)、[`claimRelief`](#u-4ee4f4afe7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4346d4750c"></a>L12 | const | `CHECKIN_BASE` | 每日签到的基础金额，50 缘元，属于新发的缘元。 |  |
| <a id="u-0b2f83bc76"></a>L13 | const | `CHECKIN_BONUS_MAX` | 签到加成上限，20 缘元，从股市返还基金里支付。 |  |
| <a id="u-f69ac6e5c6"></a>L14 | const | `RELIEF_AMOUNT` | 每周低保金额，100 缘元，属于新发的缘元。 |  |
| <a id="u-b3c0724ebb"></a>L15 | const | `RELIEF_LINE` | 破产线：余额低于 20 缘元才可能领取低保。 |  |
| <a id="u-223513a468"></a>L18–21 | 函数 | `async readBonus(conn)` | 计算当前签到加成：返还基金的 1%，最多 `CHECKIN_BONUS_MAX`；资金池未建立时为 0。 | ← [`readStatus`](#u-5c1d544ef5) |
| <a id="u-5c1d544ef5"></a>L23–46 | 函数 | `async readStatus(conn, playerId, now)` | 读取玩家余额、签到日、低保周以及是否还有持仓、囤股或挂单，换算成前端需要的签到与低保状态。 | → [`HttpError`](#u-3d8d4af116) [`weekKey`](#u-28d27eeb57) [`dayStringShanghai`](#u-c34320818e) [`readBonus`](#u-223513a468)<br>← [`welfareStatus`](#u-1a04e2d46b) [`claimCheckin`](#u-57bf8f416d) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-1c82b5e86b"></a>L49–64 | 函数 | `async grant(conn, session, amount, field, mark)` | 入账并写领取标记：用一条 `json_set` 语句同时改余额和 `field`（`checkin_day` 或 `relief_week`）；请求带了设备号时把标记也写进 `device_perks`，同一台设备换新存档也算领过。 | ← [`claimCheckin`](#u-57bf8f416d) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-1a04e2d46b"></a>L66–68 | 函数 | `async welfareStatus(session, now = nowSec())` | 查询签到与低保状态，不改数据；`now` 参数供测试指定时间。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5)<br>← [`app.post('/api/welfare')`](#u-99b82c5209) |
| <a id="u-0fa78168c2"></a>L67 | 回调 | ↳ `withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-57bf8f416d"></a>L71–84 | 函数 | `async claimCheckin(session, now = nowSec())` | 领取每日签到：按北京时间零点换日，基础金额加返还基金加成一次入账，重复领取抛出 409。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`dayStringShanghai`](#u-c34320818e)<br>← [`app.post('/api/welfare_checkin')`](#u-53ef7cf8cd) |
| <a id="u-1d10eadd36"></a>L72–83 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimCheckin` 的事务体：检查当天是否已领，入账并写标记，有加成时同步扣减返还基金。 |  |
| <a id="u-4ee4f4afe7"></a>L87–95 | 函数 | `async claimRelief(session, now = nowSec())` | 领取破产低保：余额低于破产线且没有任何持仓时，每周可领一次。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`weekKey`](#u-28d27eeb57)<br>← [`app.post('/api/welfare_relief')`](#u-eeb632776f) |
| <a id="u-f1051b530f"></a>L88–94 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimRelief` 的事务体：核对本周标记与领取条件，满足后入账并写入本周标记。 |  |

