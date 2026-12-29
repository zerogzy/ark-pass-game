# 后端（app/）

Fastify 服务端的全部源码。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`app/admin.js`](#f-fefad14ecf) | 100 | 10 | 运维用的命令行脚本（`node app/admin.js <子命令> [参数]`，也可用 `npm run admin --`），直接读写与服务端同一个 SQLite 库。七个子… |
| [`app/auth.js`](#f-e8a50a699f) | 414 | 30 | 服务端的账号与会话层：负责会话 Cookie 的写入/清除、按 Cookie 令牌查会话、游客存档与设备（`X-RI-Device` 头）的绑定校验，以及游客入场、登录、绑定邮箱… |
| [`app/catalog.js`](#f-46d4d69acf) | 136 | 33 | 卡池目录模块：模块加载时把 `data/catalog.json`（期 → 干员）展开成以 `<干员id>:<stage>` 为 key 的卡片元数据并推算分档，同时合并可选的 … |
| [`app/config.js`](#f-ac5176d362) | 36 | 6 | 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、… |
| [`app/db.js`](#f-c18ecdc614) | 91 | 28 | SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 … |
| [`app/dev.js`](#f-533c6ec596) | 94 | 28 | 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.ngin… |
| [`app/draw.js`](#f-4d730287a9) | 363 | 37 | 抽卡与自动回收的服务端逻辑。导出 `draw`（`POST /api/draw`）和 `setAutoSell`（`POST /api/set_auto_sell`），以及管理命… |
| [`app/duel/ai.js`](#f-f4f068864b) | 135 | 24 | 九宫对弈的电脑：四档水平的搜索和打分，每次思考有步数和时间上限；看不见的牌只当成一张中等牌。 |
| [`app/duel/arena.js`](#f-1c919fc4be) | 167 | 30 | 九宫对弈的擂台：挑对手和陪练、算双方积分、记守阵胜负、榜单、上赛季奖励。 |
| [`app/duel/builder.js`](#f-0b847ac357) | 31 | 13 | 按费用上限随机凑牌组，给今日对局的对手和擂台陪练用。 |
| [`app/duel/decks.js`](#f-f0cabccdfd) | 56 | 17 | 九宫对弈的组牌：检查五张牌能不能用，改三套牌组和守阵。 |
| [`app/duel/index.js`](#f-12e541d2b8) | 53 | 25 | 九宫对弈的对外入口：`registerDuel` 注册全部路由，`duelSummary` 给玩法列表提供一行状态。 |
| [`app/duel/keepers.js`](#f-76e8e363b9) | 143 | 29 | 九宫对弈的对手数据：12 位守擂人、按日期生成的今日对局、按赛季生成的擂台规约和陪练。 |
| [`app/duel/match.js`](#f-722e6539c4) | 154 | 34 | 一局对弈的开局、走步和给前端看的局面；对手盖着的牌只在这里过滤。 |
| [`app/duel/play.js`](#f-104ee3933e) | 251 | 54 | 九宫对弈各接口的实现：大厅、组牌、开局、走棋、认输、结算发奖、重发处理和玩法列表的一行字。 |
| [`app/duel/points.js`](#f-5132f7d3b1) | 81 | 28 | 九宫对弈的点数表和费用：由干员编号、星级、阶段、职业推出，启动时算好。 |
| [`app/duel/rules.js`](#f-85c4c7e626) | 163 | 35 | 九宫对弈的棋盘规则，纯函数：落子、七条规约的翻面先后、撤回、计分和判胜负（张数一样看最后翻子）。 |
| [`app/duel/seed.js`](#f-8755817912) | 31 | 6 | 由字符串推出的固定随机数，以及随机取一个和打乱数组。 |
| [`app/duel/store.js`](#f-0b95c1e1bc) | 80 | 9 | 九宫对弈的存取：每人一行的存档、最近一局、每周一换赛季。 |
| [`app/duel/values.js`](#f-04ba689abb) | 73 | 13 | 九宫对弈的全部数值：费用、点数、借用牌、奖励、擂台积分。 |
| [`app/errors.js`](#f-e9332ddcda) | 7 | 2 | 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`dra… |
| [`app/farm-engine/engine-farm.js`](#f-47338bda5b) | 379 | 30 | 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools… |
| [`app/farm-engine/engine-inn.js`](#f-84177ca8d6) | 245 | 12 | 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-pond.js`](#f-08cf591515) | 156 | 18 | 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-ranch.js`](#f-17c9d52cc8) | 139 | 14 | 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`app/farm-engine/engine-state.js`](#f-8630b70415) | 818 | 82 | 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件… |
| [`app/farm.js`](#f-91f4013c4d) | 524 | 135 | 农庄的存取、好友和串门：在事务里读写 `players.state_json` 的 `farm` 字段以及 `friends`、`friend_requests` 表，载入 `f… |
| [`app/idempotent.js`](#f-3d5222ed76) | 51 | 6 | 改存档的请求共用的幂等流程：同一个请求编号只执行一次。导出 `runIdempotent`，由 `draw.js` 和 `recycle.js` 使用。 |
| [`app/limits.js`](#f-5a5c51a8c6) | 30 | 3 | 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。只被 `server.js… |
| [`app/maintenance.js`](#f-c4bfdd8fc2) | 31 | 10 | 定期清理：过期的会话、用过或过期的找回码、七天前的抽卡去重记录、45 天前的玩法发奖次数。由 `app/server.js` 启动和停止。 |
| [`app/market-engine.js`](#f-f47d7fe5fa) | 250 | 33 | 模拟股市的纯计算模块，不碰数据库和网络：标的与剧本定义、每跳行情生成、K 线聚合、拆股换算、杠杆与囤股估值、强平价和量化盯盘等级。文件开头列出三条防印钞前提（涨跌期望为 0、单跳… |
| [`app/market-macro.js`](#f-eb4b31f808) | 49 | 11 | 每天从 Frankfurter 取美元兑日元、人民币、欧元的公开汇率，换算成全市场波动系数和一句宏观文案。汇率只影响波动大小，不影响方向。由 `app/market.js` 的 … |
| [`app/market-story.js`](#f-d7244098bc) | 159 | 32 | 模拟股市的氛围层：NPC 大户、快讯文案、剧本复盘、散户多空比和财报夜日程。只能依据已经发生的价格，不能读取未收场的剧本，否则会泄露方向。由 `app/market.js` 在行… |
| [`app/market.js`](#f-e2b32bc91f) | 983 | 122 | 模拟股市的运行时：首次启动补历史 K 线，每 2 秒推进行情并在一个事务里完成成交、强平、结算和落库，提供杠杆下单、平仓、止盈止损、囤股买卖、快照、周榜和账目查询。资金池先锁定最… |
| [`app/password.js`](#f-f02d9e2d0f) | 69 | 14 | 密码与恢复码的密码学工具，只依赖 Node 内置模块 `node:crypto` 和 `node:util`（仅用其 `promisify` 包装 `crypto.scrypt`… |
| [`app/play/rewards.js`](#f-64c2f9da22) | 58 | 8 | 两个新玩法共用的发奖记账：每个玩法每个周期最多发几次，次数按玩家和设备各记一份，注销游客重开也不能重复领。读写 `play_rewards` 表，由各玩法在自己的事务里调用。 |
| [`app/play/routes.js`](#f-d25a189084) | 44 | 10 | 两个新玩法共用的接口，目前只有首页「玩法」区的一行状态 `POST /api/play_summary`。对弈的摘要已接到 `SOURCES`，远征的做好后再接。 |
| [`app/profile.js`](#f-cac0d9f37d) | 87 | 16 | 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clea… |
| [`app/recycle.js`](#f-1979374fe1) | 43 | 13 | 手动回收仓库里的重复卡：检查能不能收、按抽到时定下的单价入账。导出 `recycle`（`POST /api/recycle`）和纯计算的 `recycleFrom`；由 `se… |
| [`app/release.js`](#f-39429b437c) | 38 | 7 | 安卓安装包的发布信息与下载。读取 `releaseDir` 里的 `release.json` 和安装包，每次请求现读，换文件就算发布，不用重启。由 `server.js` 的两… |
| [`app/server.js`](#f-75230ab44c) | 385 | 132 | 后端进程入口（`npm start`、systemd 的 `ark-game.service` 都执行 `node app/server.js`）：创建 Fastify 实例，装… |
| [`app/showcase.js`](#f-0bc54b6e4c) | 116 | 16 | 「展示通行证」功能：从玩家存档里选出要展示的一张实例（手动指定的 `state.showcase.instance_id`，否则自动取磨损最低的一张）并拼出对外展示数据。导出 `… |
| [`app/state.js`](#f-607e749407) | 46 | 9 | 玩家存档（`players.state_json`）的辅助模块：加载 `data/seed-state.json` 作为新存档模板，导出 `newGuestState`、`app… |
| [`app/stubs.js`](#f-1b08db705e) | 72 | 7 | 为旧版客户端启动时会请求、但本服务尚未实现的只读功能（广播、系统库存、持仓脉冲、编号查询）提供结构完整的空响应，让界面能渲染空状态而不是因缺字段报错。导出 `emptyOverv… |
| [`app/util.js`](#f-232b5e880d) | 92 | 16 | 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shangha… |
| [`app/welfare.js`](#f-3d3e3342a2) | 95 | 17 | 福利模块：每日签到（50 缘元，加返还基金最多 20 的加成）和每周破产低保（100 缘元）。领取标记 `checkin_day`、`relief_week` 与入账在同一条语句… |

## 逐文件索引

### `app/admin.js` <a id="f-fefad14ecf"></a>

> 运维用的命令行脚本（`node app/admin.js <子命令> [参数]`，也可用 `npm run admin --`），直接读写与服务端同一个 SQLite 库。七个子命令：`clear-profile` 清空玩家的昵称和头像、`give-pass` 手动发一张指定钢印号的卡（0000 只能这样发）、`issue-recovery-code` 签发一次性密码恢复码、`revoke-sessions` 踢掉账号的所有会话、`revoke-recovery-codes` 作废未使用的恢复码、`list-accounts` 列出最近 100 个账号、`market-status` 打印股市资金池账目。没有 HTTP 入口，是「找回密码」流程中发放恢复码的唯一途径；它通过 `db.js` 按 `config.sqlitePath`（环境变量 `ARK_DB_PATH`）定位数据库，所以 README 要求运行前先加载 `/etc/ark-game.env`，以保证操作的是线上那份库。

- 类型 js · 100 行 · 3,978 字节 · blob `fede3ffbb3` · 解析：acorn (module) · 索引单元 10
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/catalog.js`](#f-46d4d69acf)、[`package.json`](10-deploy-meta.md#f-7030d0b2f7)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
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
| <a id="u-64e9367b24"></a>L28–100 | 语句 | `try` | 脚本主体，按 `command` 分支：`clear-profile` 调 `clearProfile` 清空一位玩家的昵称和头像；`give-pass` 校验参数后调 `givePass` 给玩家发一张指定钢印号和款式（不写就由 `givePass` 取这款卡的第一种特殊款式）的卡；`market-status` 打印 `marketStatus()` 返回的股市资金池账目；`issue-recovery-code` 调 `issueRecoveryCode`（作废该账号旧的未用码并向 `recovery_codes` 插入新码）后打印账号、恢复码和上海时区的过期时间；`revoke-sessions` 删除该账号绑定玩家在 `sessions` 表的所有行；`revoke-recovery-codes` 把 `recovery_codes` 中未使用的码的 `used_at` 置为当前时间；`list-accounts` 按 `id` 倒序取最近 100 个账号并 `LEFT JOIN players`，逐行打印制表符分隔的 账号 id / 邮箱 / `player_id`（无则 `-`）/ 创建时间。需要邮箱的子命令缺参数时打印用法并置 `process.exitCode = 1`；未知命令同样置 1，完全不带命令则打印用法并以 0 退出；任何异常（如 `account not found`、`issueRecoveryCode` 抛的 `HttpError`）只打印 `message` 并置退出码 1，`finally` 中总会 `closeDb()`。打印里的 `(one-time, 2 hours)` 是写死的文案，实际有效期取 `config.recoveryCodeTtlSec`。 | → [`marketStatus`](#u-875c363df1) [`usage`](#u-55410adf9b) [`clearProfile`](#u-63e3433cb2) [`givePass`](#u-1cdbeeb278) [`issueRecoveryCode`](#u-c4b14c6ac0) [`formatShanghai`](#u-86882bbdee) …+4 |

### `app/auth.js` <a id="f-e8a50a699f"></a>

> 服务端的账号与会话层：负责会话 Cookie 的写入/清除、按 Cookie 令牌查会话、游客存档与设备（`X-RI-Device` 头）的绑定校验，以及游客入场、登录、绑定邮箱注册、游客注销、登出、恢复码重置密码、签发恢复码等业务。读写 `sessions`、`players`、`accounts`、`guest_devices`、`recovery_codes`、`idempotency`、`device_perks` 七张表，注销游客时还会调 `app/market.js` 的 `forfeitPositions` 处理未了结持仓。失败统一抛 `HttpError`（400/401/404/409/412/500）。主要导出 `requireSession`、`getSessionDetailed`、`createGuest`、`login`、`registerAccount` 等，被 `app/server.js` 的各 `/api/*` 路由调用；`issueRecoveryCode` 只被命令行工具 `app/admin.js` 调用。

- 类型 js · 414 行 · 15,481 字节 · blob `2ec01ba1ac` · 解析：acorn (module) · 索引单元 30
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/play/routes.js`](#f-d25a189084)、[`app/server.js`](#f-75230ab44c)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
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
| <a id="u-2212628467"></a>L29–39 | 函数 | `setSessionCookie(reply, req, token)` | 给响应写 `Set-Cookie` 头下发会话令牌：Cookie 名取 `config.cookieName`（默认 `ark_sid`），值经 `encodeURIComponent`，属性为 `Path=/; HttpOnly; SameSite=Lax; Max-Age=config.sessionTtlSec`（默认 30 天），`isSecureRequest` 判定为 HTTPS 时追加 `Secure`。被 `app/server.js` 的 `/api/guest` 和 `/api/login` 在拿到新令牌后调用。写入方式是 `reply.header('Set-Cookie', …)`，Fastify 对这个头是追加而非覆盖（同一响应若已有 `Set-Cookie` 会并存多条），目前每个路由只写一次所以只有一条。 | → [`isSecureRequest`](#u-34bb63d4f5)<br>← [`app.post('/api/guest')`](#u-990e2b2fa5) [`app.post('/api/login')`](#u-55d46b65c1) |
| <a id="u-74a0ec9646"></a>L41–52 | 函数 | `clearSessionCookie(reply, req)` | 写一个同名、空值、`Max-Age=0` 且 `Expires` 为 1970 年的 `Set-Cookie` 头让浏览器删除会话 Cookie（`Path`/`HttpOnly`/`SameSite=Lax`/`Secure` 与下发时一致）。被 `/api/session`（原因是 `guest_device` 或 `expired` 时）、`/api/delete_guest`、`/api/logout` 调用；本身不删 `sessions` 表的行。 | → [`isSecureRequest`](#u-34bb63d4f5)<br>← [`app.post('/api/session')`](#u-40f5d7dc4b) [`app.post('/api/delete_guest')`](#u-35bdc641af) [`app.post('/api/logout')`](#u-42f8c67c97) |
| <a id="u-16cbbbcbb3"></a>L54–59 | 函数 | `checkPlayerHeader(req, session)` | 防止前端页面拿着旧存档操作新会话：若请求带了 `x-ri-player` 头且与 `session.player_id` 不一致，抛 `HttpError(412, '当前存档已切换。')`；没带该头则放行。由 `requireSession` 和 `/api/session` 路由调用，前端 `public/_v024/minigames/pass/app.js` 在请求里以 `X-RI-Player` 发送当前 `S.state.player`。 | → [`HttpError`](#u-3d8d4af116)<br>← [`requireSession`](#u-c8483a0a2f) [`app.post('/api/session')`](#u-40f5d7dc4b) |
| <a id="u-f29d5d2c54"></a>L62–68 | 函数 | `requestDeviceHash(req)` | 从请求头 `x-ri-device` 取设备标识（数组取第一个，去空白并转小写），必须匹配 `/^[0-9a-f]{32,128}$/`，否则返回 `null`；合法时返回其 `sha256Hex` 结果（库里只存散列，不存原始设备 id）。被 `getSessionDetailed` 和 `createGuest` 用来做游客存档的设备绑定。 | → [`sha256Hex`](#u-34351acb76)<br>← [`getSessionDetailed`](#u-3f4e269678) [`requireSession`](#u-c8483a0a2f) [`createGuest`](#u-ac08392931) |
| <a id="u-f9bdcb70cb"></a>L70–85 | 函数 | `async sessionByToken(token)` | 按明文令牌查有效会话：用 `sha256Hex(token)` 匹配 `sessions.token_hash` 且 `expires_at > nowSec()`，JOIN `players`、LEFT JOIN `accounts`，返回含 `token_hash`、`player_id`、`expires_at`、`device_hash`、`state_json`、`version`、`account_id`、`email` 的行并附加别名 `tokenHash`。令牌为空或查不到/已过期返回 `null`；只读，不刷新 `last_seen` 也不续期。模块内部函数，仅被 `getSessionDetailed` 调用。 | → [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76) [`nowSec`](#u-7ef54d3d0b)<br>← [`getSessionDetailed`](#u-3f4e269678) |
| <a id="u-3f4e269678"></a>L87–133 | 函数 | `async getSessionDetailed(req)` | 解析请求的会话并给出失败原因，返回 `{ session, reason }`：无 Cookie 为 `'none'`，令牌无效/过期为 `'expired'`，游客请求缺少合法 `X-RI-Device` 为 `'device_missing'`，设备与存档不符为 `'guest_device'`，成功时 `reason` 为 `null`。已绑定账号（`account_id` 非空）的会话不做设备检查；游客会话必须与 `sessions.device_hash` 一致，若该列为空（旧会话）则查 `guest_devices`，没有映射就 `INSERT` 一条（撞 `ER_DUP_ENTRY` 时重查确认归属）并 `UPDATE sessions SET device_hash` 把会话钉到当前设备。被 `requireSession`、`getSession` 和 `/api/session` 路由使用。 | → [`getCookie`](#u-8384069343) [`sessionByToken`](#u-f9bdcb70cb) [`requestDeviceHash`](#u-f29d5d2c54) [`query`](#u-6b241a7273)<br>← [`getSession`](#u-94b3d3c584) [`requireSession`](#u-c8483a0a2f) [`app.post('/api/session')`](#u-40f5d7dc4b) |
| <a id="u-94b3d3c584"></a>L135–137 | 函数 | `async getSession(req)` | `getSessionDetailed` 的简化包装：只返回会话对象，失败时返回 `null` 而不抛错、也不给原因。已导出，但目前仓库内没有其它模块调用它。 | → [`getSessionDetailed`](#u-3f4e269678) |
| <a id="u-c8483a0a2f"></a>L139–149 | 函数 | `async requireSession(req)` | 需要登录的路由的统一入口：调用 `getSessionDetailed`，拿不到会话就抛 `HttpError(401)`——原因是 `guest_device` 时文案为「游客存档仅限原设备使用，请使用账号登录。」，其余为「登录已过期，请重新登录。」；随后执行 `checkPlayerHeader`（可能抛 412）并返回会话行（含 `player_id`、`account_id`、`email`、`state_json` 等），另附当前设备的哈希 `device`，供签到和低保记到设备上。被 `app/server.js` 中 `/api/state`、`/api/draw`、`/api/register`、`/api/delete_guest`、`/api/quotes` 等几乎所有业务路由调用。 | → [`getSessionDetailed`](#u-3f4e269678) [`HttpError`](#u-3d8d4af116) [`checkPlayerHeader`](#u-16cbbbcbb3) [`requestDeviceHash`](#u-f29d5d2c54)<br>← [`duelCall`](#u-97ef956395) [`registerPlay`](#u-f42aee4679) [`app.post('/api/state')`](#u-df06fffc04) [`app.post('/api/profile')`](#u-4ce7af40ae) [`app.post('/api/quotes')`](#u-fa36aa397d) [`app.post('/api/draw')`](#u-9d66bf3318) …+20 |
| <a id="u-c28c16e364"></a>L151–169 | 函数 | `async createSession(conn, playerId, accountId, req, deviceHash = null)` | 在给定事务连接 `conn` 上新建一条会话：生成 `randomToken(32)`，向 `sessions` 插入 `token_hash`（令牌的 SHA-256）、`player_id`、`account_id`、`device_hash`、`expires_at = nowSec() + config.sessionTtlSec`、`last_seen`、`ip`（`req.ip`）和截断到 500 字符的 `user_agent`，返回明文令牌（只在此处出现，库里不存明文）。模块内部函数，被 `createGuest`（带设备散列）和 `login`（`deviceHash` 为 `null`）的事务回调调用。 | → [`randomToken`](#u-809d558bb3) [`nowSec`](#u-7ef54d3d0b) [`sha256Hex`](#u-34351acb76)<br>← [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) |
| <a id="u-ac08392931"></a>L179–237 | 函数 | `async createGuest(req)` | 游客入场（`POST /api/guest`）：要求请求带合法设备头（`requestDeviceHash` 非空），否则抛 `HttpError(400, '无法识别当前设备，请刷新页面后重试。')`；一台设备只对应一个游客存档，已有未绑定存档则复用，否则新建；新手缘元每台设备只发一次。事务遇到 `ER_DUP_ENTRY`（玩家编号或设备映射撞唯一约束）就整体重跑，含首次在内总共最多尝试 5 次，仍失败抛普通 `Error('无法生成唯一的玩家编号')`（不是 `HttpError`），其它错误直接上抛。返回 `{ playerId, token, stateJson, expiresAt, resumed }`，新建时另有 `starter` 表示有没有发新手缘元，由调用方 `setSessionCookie` 下发令牌。 | → [`requestDeviceHash`](#u-f29d5d2c54) [`HttpError`](#u-3d8d4af116) [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`createSession`](#u-c28c16e364) [`randomPlayerId`](#u-19dec1fc63) …+2<br>← [`app.post('/api/guest')`](#u-990e2b2fa5) |
| <a id="u-b20e942f47"></a>L186–230 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `createGuest` 的事务体：按 `device_hash` 查 `guest_devices` JOIN `players`；若映射到的存档仍是游客（`account_id` 为空），直接 `createSession` 并更新 `guest_devices.last_seen_at`，返回 `resumed: true` 和原 `state_json`；若该存档已绑定账号则删除这条设备映射继续走新建。新建流程：`randomPlayerId()` 生成编号；`device_perks` 里有这台设备时余额从 0 开始并沿用已领过的签到日和低保周，没有则补一条记录；再用 `serializeState(newGuestState(playerId, now))` 写入 `players`（`version` 为 1），插入 `guest_devices` 映射，创建带设备散列的会话，返回 `resumed: false`。 |  |
| <a id="u-f53ca726ec"></a>L239–274 | 函数 | `async login(req, emailRaw, password)` | 邮箱密码登录（`POST /api/login`）：邮箱经 `normalizeEmail` 后格式不合法或密码为空抛 `HttpError(400, '请填写邮箱和密码。')`；账号不存在时仍执行一次 `hashPassword` 以拉平耗时（防止用时间差探测邮箱是否注册），与密码错误一样抛 `HttpError(401, '邮箱或密码错误。')`；账号没有绑定 `players` 行抛 `HttpError(500, '账号没有绑定存档。')`。成功后在事务里替换会话，返回 `{ token, playerId, accountId, email }`。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`hashPassword`](#u-c3789c9373) [`verifyPassword`](#u-7de5a0e5c8) …+4<br>← [`app.post('/api/login')`](#u-55d46b65c1) |
| <a id="u-862d836b5e"></a>L266–271 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `login` 的事务体：若请求原本带会话 Cookie，先按其 SHA-256 删除 `sessions` 中对应的旧会话（例如登录前的游客会话），再用 `createSession` 为账号的存档创建新会话（`device_hash` 为空，正式账号不限设备），返回新令牌。 |  |
| <a id="u-effdcde5fb"></a>L276–326 | 函数 | `async registerAccount(req, session, data)` | 把当前游客存档绑定为正式账号（`POST /api/register`）：入参 `data.email`、`data.password`、可选 `data.player`（缺省取 `session.player_id`）。校验失败依次抛 `HttpError(400, '请填写有效的邮箱地址。')`、`HttpError(400, '密码需要 8 至 128 个字符。')`、`HttpError(412, '当前存档已切换。')`（`data.player` 与会话存档不一致）、`HttpError(409, '当前存档已经绑定账号。')`；密码散列在事务外先算好，再进事务落库，成功返回 `{ accountId }`。参数 `req` 目前未被使用。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`hashPassword`](#u-c3789c9373) [`withTransaction`](#u-a1db5820a4)<br>← [`app.post('/api/register')`](#u-d9efa5a522) |
| <a id="u-d7f6a0ba1a"></a>L288–325 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `registerAccount` 的事务体：重新读取 `players` 行，不存在抛 `HttpError(401, '存档不存在。')`，已绑定抛 409；邮箱已存在于 `accounts`（预查或插入时撞 `ER_DUP_ENTRY`）抛 `HttpError(409, '该邮箱已注册。')`。随后插入 `accounts(email, password_hash)`，把 `players.account_id` 和该存档所有 `sessions.account_id` 更新为新账号 id，并删除该存档的 `guest_devices` 映射（绑定后不再受设备限制，同一设备可再开新游客档）。 |  |
| <a id="u-e75bc83637"></a>L328–350 | 函数 | `async deleteGuestAccount(session)` | 游客自助注销存档（`POST /api/delete_guest`）：会话已绑定账号时直接抛 `HttpError(409, '正式账号不支持自助注销。')`，否则在事务里先没收未了结的股市保证金，再删除该游客存档及其所有关联数据，成功返回 `{ ok: true }`。调用方随后 `clearSessionCookie`。 | → [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`forfeitPositions`](#u-9fd9d277f7)<br>← [`app.post('/api/delete_guest')`](#u-35bdc641af) |
| <a id="u-d835be6f7b"></a>L330–349 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `deleteGuestAccount` 的事务体：再次查 `players.account_id`，存档不存在抛 `HttpError(404, '游客存档不存在或已注销。')`，已绑定账号抛 409；然后调 `forfeitPositions` 把未了结的股市保证金归入资金池，再按 `player_id` 依次删除 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的行（设备映射一并删除，所以同一设备之后可重新走游客入场）。 |  |
| <a id="u-431889965b"></a>L352–357 | 函数 | `async logout(req)` | 登出（`POST /api/logout`）：读取会话 Cookie，存在则按其 SHA-256 从 `sessions` 删除这一条会话；没有 Cookie 时静默返回，不抛错。只注销当前这一个会话，清 Cookie 由路由里的 `clearSessionCookie` 完成。 | → [`getCookie`](#u-8384069343) [`query`](#u-6b241a7273) [`sha256Hex`](#u-34351acb76)<br>← [`app.post('/api/logout')`](#u-42f8c67c97) |
| <a id="u-a4d1f9b498"></a>L359–388 | 函数 | `async resetPassword(req, data)` | 用恢复码重置密码（`POST /api/reset_password`）：入参 `data.email`、`data.code`、`data.password`；恢复码经 `normalizeRecoveryCode` 后必须匹配 `/^RIPR[A-Z0-9]{28}$/`。邮箱格式、恢复码格式、密码规则不合格以及账号不存在（「邮箱或恢复码无效。」）、恢复码不匹配/已用/过期（「恢复码无效或已过期。」）全部抛 `HttpError(400)`；恢复码按 `recovery_codes` 中 `account_id + code_hash + used_at IS NULL + expires_at > now` 查找。通过后计算新密码散列并进事务落库，无返回值；参数 `req` 未使用。 | → [`normalizeEmail`](#u-2d52560640) [`normalizeRecoveryCode`](#u-c8285dbf44) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`isValidPassword`](#u-e5b8065756) [`one`](#u-7bdae5ba16) …+4<br>← [`app.post('/api/reset_password')`](#u-a12cc13a84) |
| <a id="u-59be6fc09d"></a>L380–387 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `resetPassword` 的事务体：更新 `accounts.password_hash`，把用掉的那条 `recovery_codes.used_at` 置为当前秒数（一次性），并删除该账号名下所有存档的 `sessions` 行，使账号在全部设备上强制下线。 |  |
| <a id="u-c4b14c6ac0"></a>L391–414 | 函数 | `async issueRecoveryCode(emailRaw)` | 管理员签发一次性密码恢复码：邮箱格式不对抛 `HttpError(400)`，账号不存在抛 `HttpError(404, '账号不存在。')`；有效期为 `config.recoveryCodeTtlSec`（默认 2 小时，环境变量 `ARK_RECOVERY_TTL_HOURS`）。返回 `{ email, code, expiresAt }`，其中 `code` 是带连字符的明文（库里只存散列，明文只在这里出现一次）。仅被 `app/admin.js` 的 `issue-recovery-code` 命令调用，没有对应 HTTP 接口。 | → [`normalizeEmail`](#u-2d52560640) [`isValidEmail`](#u-2f19e4653c) [`HttpError`](#u-3d8d4af116) [`one`](#u-7bdae5ba16) [`nowSec`](#u-7ef54d3d0b) [`makeRecoveryCode`](#u-e739e5c145) …+2<br>← [`try`](#u-64e9367b24) |
| <a id="u-d428d20b53"></a>L401–411 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `issueRecoveryCode` 的事务体：先把该账号所有未使用的 `recovery_codes` 置 `used_at = now` 作废，再插入一条新记录（`code_hash` 为紧凑形式恢复码的 SHA-256、`expires_at`、`used_at` 为 NULL、`created_by` 固定为 `'admin-cli'`），保证每个账号同时只有一个有效恢复码。 |  |

### `app/catalog.js` <a id="f-46d4d69acf"></a>

> 卡池目录模块：模块加载时把 `data/catalog.json`（期 → 干员）展开成以 `<干员id>:<stage>` 为 key 的卡片元数据并推算分档，同时合并可选的 `data/card-assets.json` 卡面路径，图片地址统一带版本号 `ART_VERSION`。大隐藏单独标记、不进卡池。特殊款式的概率和种数、变成大隐藏的机会、钢印号的范围、小号界线、分布曲线和有特殊含义的号也定在这里。导出 `TIERS` 以及 `getCard`、`getPoolKeys`、`hiddenCardsOf`、`quoteKeysForSeries`、`getCatalogPayload` 等只读查询，供 `draw.js`、`showcase.js`、`stubs.js` 和 `server.js` 的 `/api/catalog`、`/api/quotes` 使用；`allIssueNumbers` 目前没有调用方。

- 类型 js · 136 行 · 5,829 字节 · blob `c5c35e9840` · 解析：acorn (module) · 索引单元 33
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/stubs.js`](#f-1b08db705e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)、[`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828)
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
| <a id="u-5a298ca57c"></a>L101–105 | 函数 | `quoteKeysForSeries(series)` | 返回某卡池需要报价的卡片 key 列表：`series` 不是非负整数返回 `null`；`0`（混池）返回所有期的 key 拼接；其余返回该期的 key 数组，期号不存在返回 `null`。被 `server.js` 的 `POST /api/quotes` 使用，返回 `null` 时该接口回 400「期数不存在。」。 | ← [`app.post('/api/quotes')`](#u-fa36aa397d) |
| <a id="u-bfa78b6dd4"></a>L107–109 | 函数 | `allIssueNumbers()` | 返回 `issueCards` 中全部期号组成的新数组（按目录顺序）。已导出，但目前 `app/` 内没有任何调用方。 |  |
| <a id="u-01615c8a4c"></a>L112–115 | 函数 | `getPoolKeys(series)` | 返回一个卡池里能直接抽到的卡片 key：`series === 0` 为全部各期合起来（混池），否则为该期的 key 数组，期号不存在时返回空数组 `[]`（与 `quoteKeysForSeries` 返回 `null` 不同，也不校验入参类型）。都不含大隐藏。被 `draw.js` 的 `buildPool` 调用，空数组会触发 400「这个卡池不存在。」；`stubs.js` 用它数总款数。 | ← [`buildPool`](#u-33b528eac4) [`emptyOverview`](#u-42d48c848b) |
| <a id="u-f490bffee4"></a>L117–119 | 函数 | `getCard(key)` | 按卡片 key 从 `cards` 取元数据对象，找不到返回 `null`。返回的是 Map 中的同一对象引用，调用方不应修改；被 `draw.js`（建池）和 `showcase.js`（排序比较、拼展示卡信息）使用。 | ← [`buildPool`](#u-33b528eac4) [`givePass`](#u-1cdbeeb278) [`keeper`](#u-c90fb54f98) [`todayMatch`](#u-438fe6214e) [`sparringPartner`](#u-b9fa904df7) [`nameOf`](#u-6783d92f4f) …+4 |
| <a id="u-de48fb7bdd"></a>L122–125 | 函数 | `hiddenCardsOf(card)` | 返回一张卡能变成的大隐藏：`core` 干员的精二返回 stage 3（红色）和 stage 4（棱彩）两张，其余返回空数组。被 `draw.js` 的 `rollHidden` 使用。 | ← [`rollHidden`](#u-c456c69b5e) |
| <a id="u-323ee5e930"></a>L124 | 回调 | ↳ `[3, 4].map(fn) callback(stage)` | （内联小回调） |  |
| <a id="u-07c75f3369"></a>L127–136 | 函数 | `getCatalogPayload()` | 组装 `GET /api/catalog` 的响应 `{ tiers, finish_odds, serial, hidden_share, issues, cards }`：`tiers` 即 `TIERS`，`finish_odds` 是每抽出特殊款式的概率，`serial` 是钢印号的范围、小号界线和小号概率 `{ range, low, low_odds }`，`hidden_share` 是变成大隐藏的机会，`issues` 是每期 `{ number, tint, cards }` 的浅拷贝（`cards` 不含大隐藏），`cards` 是全部卡片元数据数组（含大隐藏）。该接口不需要登录；前端 `public/_v024/minigames/pass/app.js` 和脚本 `design/card3d-all/build-cards.mjs` 通过它获取卡池目录。 | → [`lowSerialOdds`](#u-1c21c314bd)<br>← [`table`](#u-c76935eb6c) [`app.get('/api/catalog')`](#u-a68697693a) [`queue`](10-deploy-meta.md#u-7d7943db5e) |
| <a id="u-ef973d04a4"></a>L133 | 回调 | ↳ `issues.map(fn) callback(issue)` | （内联小回调） |  |

### `app/config.js` <a id="f-ac5176d362"></a>

> 集中读取环境变量并导出唯一的 `config` 对象（监听地址、Cookie 名、会话时长、数据目录与各数据文件路径、请求体上限、日志级别、限流参数、恢复码有效期、每日刷新小时、安装包发布目录、模拟股市与汇率开关）。模块加载时一次性求值，之后不会再读环境变量；`server.js`、`auth.js`、`db.js`、`catalog.js`、`state.js`、`market.js`、`market-macro.js`、`release.js` 都从这里取配置。所有 `ARK_*` 变量都有默认值，不设任何环境变量也能在 `127.0.0.1:3010` 启动。

- 类型 js · 36 行 · 1,685 字节 · blob `ec0db8b9ee` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/db.js`](#f-c18ecdc614)、[`app/dev.js`](#f-533c6ec596)、[`app/market-macro.js`](#f-eb4b31f808)、[`app/market.js`](#f-e2b32bc91f)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)
- 引用：[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-76933b9b10"></a>L1 | `node:path` | `path` | 外部模块 |
| <a id="u-d39562e01c"></a>L2 | `node:url` | `fileURLToPath` | 外部模块 |

**导出**：[`config`](#u-73e0953f4d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0a6b080463"></a>L4 | const | `rootDir` | 仓库根目录的绝对路径（`app/` 的上一级），由 `import.meta.url` 推算。未导出，只用来拼出默认的 `dataDir`。 |  |
| <a id="u-c778997391"></a>L5 | const | `dataDir` | 数据目录：优先取环境变量 `ARK_DATA_DIR`，否则为 `<rootDir>/data`。`config.seedPath`、`config.catalogPath` 和默认的 `config.sqlitePath` 都由它拼出，并以 `config.dataDir` 导出（`catalog.js` 用它查找可选的 `card-assets.json`）。 |  |
| <a id="u-5be7e22f94"></a>L7–10 | 函数 | `intEnv(name, fallback)` | 读取名为 `name` 的环境变量并用 `Number.parseInt(…, 10)` 转成整数；未设置、为空或解析不出数字时返回 `fallback`。不做范围校验：`0` 和负数会被原样采用，`12abc` 这类值会被解析成 `12`。 | ← [`config`](#u-73e0953f4d) |
| <a id="u-73e0953f4d"></a>L12–36 | const | `config` 键：`nodeEnv` `host` `port` `cookieName` `sessionDays` `sessionTtlSec` `dataDir` `seedPath` `catalogPath` `sqlitePath` `releaseDir` `trustProxy` … | 全局配置对象，模块加载时由环境变量一次性求值，括号内为默认值：`host`←`ARK_HOST`（`127.0.0.1`）、`port`←`ARK_PORT`（3010）、`cookieName`←`ARK_COOKIE_NAME`（`ark_sid`）、`sessionDays`←`ARK_SESSION_DAYS`（30）及其换算的 `sessionTtlSec`（天数×86400）、`dataDir`←`ARK_DATA_DIR`（`<仓库根>/data`）、`sqlitePath`←`ARK_DB_PATH`（`<dataDir>/ark-game.sqlite`）、`releaseDir`←`ARK_RELEASE_DIR`（`<dataDir>/app`）、`trustProxy`←`ARK_TRUST_PROXY`（仅当值为字符串 `false` 时关闭）、`bodyLimit`←`ARK_BODY_LIMIT`（2 MiB）、`logLevel`←`ARK_LOG_LEVEL`（`info`）、`loginRateLimit`/`loginRateWindowSec`←`ARK_LOGIN_RATE_LIMIT`/`ARK_LOGIN_RATE_WINDOW_SEC`（300 秒内 60 次）、`guestRateLimit`←`ARK_GUEST_RATE_LIMIT`（30，每 10 分钟）、`recoveryCodeTtlSec`←`ARK_RECOVERY_TTL_HOURS`（2 小时，换算成秒）、`dailyResetHour`←`ARK_DAILY_RESET_HOUR`（4）、`marketEnabled`←`ARK_MARKET_ENABLED`（仅 `false` 关闭）、`marketPool`←`ARK_MARKET_POOL`（50000，最低 1000）、`fxEnabled`←`ARK_FX_ENABLED`（仅 `false` 关闭）、`fxBaseUrl`←`ARK_FX_BASE_URL`（`https://api.frankfurter.dev`）、`nodeEnv`←`NODE_ENV`（`production`）。`seedPath` 和 `catalogPath` 没有独立的环境变量，固定为 `<dataDir>/seed-state.json` 和 `<dataDir>/catalog.json`，因此只随 `ARK_DATA_DIR` 变动。`nodeEnv` 和 `sessionDays` 目前在 `app/` 内没有任何读取方；其余字段分别被 `server.js`、`auth.js`、`db.js`、`catalog.js`、`state.js`、`release.js`、`market.js`、`market-macro.js` 使用。 | → [`intEnv`](#u-5be7e22f94) |

### `app/db.js` <a id="f-c18ecdc614"></a>

> SQLite 数据访问层：模块加载时用 `better-sqlite3` 打开 `config.sqlitePath`，设置 WAL、外键、`busy_timeout`，并执行 `sql/sqlite-schema.sql` 建表。导出 `query`、`one`、`withTransaction`、`closeDb`；所有访问都经一个 Promise 串行队列排队，并把 MySQL 风格的 SQL、绑定参数和约束错误码（统一成 `ER_DUP_ENTRY`）适配到 SQLite。被 `auth.js`、`draw.js`、`showcase.js`、`server.js`、`admin.js` 使用。

- 类型 js · 91 行 · 2,815 字节 · blob `a032f34827` · 解析：acorn (module) · 索引单元 28
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/play.js`](#f-104ee3933e)、[`app/farm.js`](#f-91f4013c4d)、[`app/idempotent.js`](#f-3d5222ed76)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870)、[`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11)、[`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)、[`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7)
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
| <a id="u-a1db5820a4"></a>L72–87 | 函数 | `withTransaction(fn)` | 导出的事务入口：把整个事务作为一个任务入队，`BEGIN IMMEDIATE` 后以只含 `execute(sql, params)` 的 `conn` 调用 `fn(conn)`，成功则 `COMMIT` 并返回 `fn` 的结果，抛错则 `ROLLBACK` 后原样重抛。事务会占住队列直到结束，回调内必须用 `conn.execute` 而不是 `query`/`one`；被 `auth.js`、`draw.js`、`showcase.js` 使用。 | → [`enqueue`](#u-d460032595)<br>← [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`deleteGuestAccount`](#u-e75bc83637) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) …+30 |
| <a id="u-bcd7e7a9d6"></a>L73–86 | 回调 | ↳ `async enqueue(fn) callback()` | 实际在队列里执行的事务体：`db.exec('BEGIN IMMEDIATE')` 立即获取写锁，构造 `conn = { execute }`，`await fn(conn)` 后 `COMMIT` 并返回结果；出错时尝试 `ROLLBACK`（回滚自身的异常被忽略）再重抛原错误。 |  |
| <a id="u-3dbfd5248a"></a>L76 | 函数 | 　↳ `async conn.execute(sql, params = [])` | 事务内的语句执行器：直接调用 `executeNow`（不再入队），并把结果包成单元素数组返回，以模仿 mysql2 的 `[rows, fields]`，所以调用方写 `const [rows] = await conn.execute(...)`。写语句时数组首元素是 `{ affectedRows, insertId }`。 | → [`executeNow`](#u-e5459c38d3) |
| <a id="u-a340257321"></a>L89–91 | 函数 | `async closeDb()` | 把 `db.close()` 排到队列末尾并等待，即等所有已入队的语句和事务跑完后再关闭连接。`server.js` 的 `shutdown`（收到 `SIGINT`/`SIGTERM`）和 `admin.js` 命令行结束时调用。 | → [`enqueue`](#u-d460032595)<br>← [`try`](#u-64e9367b24) [`shutdown`](#u-8d18963c0c) |
| <a id="u-c100b796b2"></a>L90 | 回调 | ↳ `enqueue(fn) callback()` | （内联小回调） |  |

### `app/dev.js` <a id="f-533c6ec596"></a>

> 本地预览：`npm run dev` 运行，在一个进程里启动服务端，再起一个网页服务器提供 `public/` 并转发接口，路径规则和 `deploy/ark-game.nginx.conf` 一致，不用装 nginx。只用于开发，默认只限本机访问，数据库用 `data/dev.sqlite`。

- 类型 js · 94 行 · 3,893 字节 · blob `f6fbfd1225` · 解析：acorn (module) · 索引单元 28
- 被引用：[`package.json`](10-deploy-meta.md#f-7030d0b2f7)、[`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70)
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
| <a id="u-02e1f83430"></a>L82–87 | const | `web` | 网页服务器：`api/` 开头的转给服务端，根路径跳到游戏页面，其余按文件处理。 | → [`forward`](#u-f3cca31b82) [`sendFile`](#u-7418935bca) |
| <a id="u-8bc52cb17d"></a>L82–87 | 回调 | ↳ `http.createServer(fn) callback(req, res)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-14028c1f2f"></a>L88–91 | 语句 | `web.on('error')` | 端口被占用时提示用 `ARK_DEV_PORT` 换一个；出错都退出。 |  |
| <a id="u-85fd28e404"></a>L88–91 | 回调 | ↳ `web.on('error') callback(error)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4bac03b420"></a>L92–94 | 语句 | `web.listen(Number(process.env.ARK_DEV_PORT \|\| 8080))` | 按 `ARK_DEV_PORT`（默认 8080）和 `ARK_DEV_HOST`（默认只限本机）监听，就绪后打印网址。 |  |
| <a id="u-97e3fa670d"></a>L92–94 | 回调 | ↳ `web.listen(Number(process.env.ARK_DEV_PORT \|\| 8080)) callba…()` | （与所在语句同范围，说明见其上级） |  |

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
| <a id="u-8ef6488261"></a>L317–319 | 函数 | `async draw(session, body)` | 导出的抽卡入口，供 `server.js` 的 `POST /api/draw` 调用：以动作名 `'draw'` 走 `runIdempotent`，在其中执行 `drawCore`。请求体为 `{ request_id, series, mode?, count? }`，响应为 `{ results, new_unlocked, first_reward, cost, state }`。 | → [`runIdempotent`](#u-6032346e3c) [`drawCore`](#u-7307c07bd6)<br>← [`app.post('/api/draw')`](#u-9d66bf3318) |
| <a id="u-66612a93ef"></a>L318 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | （内联小回调） |  |
| <a id="u-1cdbeeb278"></a>L322–352 | 函数 | `async givePass(playerId, cardKey, serial, finish = finishKindsOf(getCard(cardKey) \|\| {})?.[0] ?? 0)` | 手动发一张卡：指定玩家、卡号、钢印号（0–999999，可以是 0）和款式（只能是 `finishKindsOf` 给出的几种，大隐藏还可以是 0 即默认款式；不写就取第一种特殊款式，没有特殊款式的取 0）。参数不对抛 400，玩家不存在抛 404，这个号已经发过抛 409；成功返回发出的实例。不扣缘元、不计抽数。只由 `admin.js` 的 `give-pass` 调用。 | → [`finishKindsOf`](#u-525f837a64) [`getCard`](#u-f490bffee4) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`claimSerial`](#u-8240f70eaa) [`rollWear`](#u-fd2ea5775b) …+2<br>← [`try`](#u-64e9367b24) |
| <a id="u-b9826160f6"></a>L328–351 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在事务里读玩家存档、登记钢印号、分配实例号，生成一张全新（磨损 0）的卡放进 `instances`，更新 `counts` 和 `unlocked` 后写回；中途出错整体回滚，号不会被占。 |  |
| <a id="u-a99a05d5aa"></a>L354–363 | 函数 | `async setAutoSell(session, body)` | 导出的自动回收设置入口，供 `POST /api/set_auto_sell` 调用：以动作名 `'set_auto_sell'` 走 `runIdempotent`（同样必须带 `request_id`），把规范化后的配置写入存档的 `state.auto_sell_cfg`，响应为 `{ state }`。 | → [`runIdempotent`](#u-6032346e3c) [`normalizeAutoSellConfig`](#u-f006bd7ea3) [`HttpError`](#u-3d8d4af116)<br>← [`app.post('/api/set_auto_sell')`](#u-b2a2a5c144) |
| <a id="u-7d9408fd51"></a>L355–362 | 回调 | ↳ `runIdempotent(session) callback(conn, state)` | 取 `body.config`（没有则用整个 `body`）与现有 `state.auto_sell_cfg` 合并规范化；若总开关开启但各档都未启用，抛 `HttpError(400, '至少要选一类自动回收。')`；否则赋给 `state.auto_sell_cfg` 并返回空对象（响应里没有额外字段）。 |  |
| <a id="u-59124ea7be"></a>L357 | 回调 | 　↳ `TIERS.some(fn) callback(tier)` | （内联小回调） |  |

### `app/duel/ai.js` <a id="f-f4f068864b"></a>

> 九宫对弈的电脑：四档水平的搜索和打分，每次思考有步数和时间上限；看不见的牌只当成一张中等牌。

- 类型 js · 135 行 · 5,167 字节 · blob `746bb29068` · 解析：acorn (module) · 索引单元 24
- 被引用：[`app/duel/index.js`](#f-12e541d2b8)、[`app/duel/match.js`](#f-722e6539c4)、[`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)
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
| <a id="u-5c10ba3a98"></a>L111–135 | 函数 | `chooseMove(table, level, rand = Math.random)` | 电脑选一步：先粗排，再逐层加深直到目标深度或预算用完，最后按水平加随机起伏挑最高分。 | → [`sideToMove`](#u-69fee9ca9a) [`ordered`](#u-507a1b7986) [`tryMove`](#u-b8fe123946) [`evaluate`](#u-b070f5bdee) [`scoreMoves`](#u-6da16d79e3)<br>← [`warmUp`](#u-a2d4eb83fd) [`foeTurn`](#u-545e6e6f39) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) [`test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖')`](10-deploy-meta.md#u-bb75c91ed4) [`test('电脑：能一步定胜负时不会放过')`](10-deploy-meta.md#u-4f089ca31a) [`test('最后一手追成平分：翻子的一方赢')`](10-deploy-meta.md#u-fbc10c3e78) …+1 |
| <a id="u-91f4f9a849"></a>L118 | 回调 | ↳ `tryMove(table) callback()` | （内联小回调） |  |
| <a id="u-f48e11403e"></a>L123 | 回调 | ↳ `scoreMoves(table, side, moves, step, noise, budget).sort(fn…(a, b)` | （内联小回调） |  |

### `app/duel/arena.js` <a id="f-1c919fc4be"></a>

> 九宫对弈的擂台：挑对手和陪练、算双方积分、记守阵胜负、榜单、上赛季奖励。

- 类型 js · 167 行 · 7,531 字节 · blob `c489171f09` · 解析：acorn (module) · 索引单元 30
- 被引用：[`app/duel/play.js`](#f-104ee3933e)、[`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e)
- 引用：[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/seed.js`](#f-8755817912)、[`app/duel/values.js`](#f-04ba689abb)、[`app/errors.js`](#f-e9332ddcda)、[`app/play/rewards.js`](#f-64c2f9da22)、[`app/profile.js`](#f-cac0d9f37d)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f92cf14f85"></a>L2 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-9c118aeaed"></a>L3 | `../play/rewards.js` | `payReward` | [`app/play/rewards.js`](#f-64c2f9da22) |
| <a id="u-30ddee37ec"></a>L4 | `../profile.js` | `ownerLabel, profileColumns` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-c971e88849"></a>L5 | `../util.js` | `dayStringShanghai, randomToken` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-123a078df8"></a>L6 | `./keepers.js` | `SPARRING_IDS, seasonRules, sparringPartner` | [`app/duel/keepers.js`](#f-76e8e363b9) |
| <a id="u-3da9628169"></a>L7 | `./points.js` | `costOf` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-d6abf4b162"></a>L8 | `./seed.js` | `shuffled` | [`app/duel/seed.js`](#f-8755817912) |
| <a id="u-42184e76cb"></a>L9 | `./values.js` | `ARENA, defenseLevel, seasonCoins` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`arenaOffers`](#u-e04bd705fe)、[`pickRival`](#u-dda4314f3a)、[`pointsChange`](#u-61ab36c567)、[`settleArena`](#u-5d8b621dfe)、[`seasonPrize`](#u-75db02575d)、[`claimSeason`](#u-227f0f611c)、[`arenaRank`](#u-967aa255a8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e0f49cc450"></a>L12 | const | `NEARBY` | 挑对手时从积分最接近的 8 人里随机，避免每次都是同三位。 |  |
| <a id="u-3c0b5b60b8"></a>L14 | 函数 | `triesOf(row, ref)` | 这位对手今天已经打过几次。 | ← [`drawOffers`](#u-2eeff66d7b) [`arenaOffers`](#u-e04bd705fe) [`stale`](#u-292842bfd5) [`pickRival`](#u-dda4314f3a) |
| <a id="u-59818139e9"></a>L17–22 | 函数 | `freshDay(row, now)` | 到了新的一天就清掉各对手的次数，返回是不是刚换天。 | → [`dayStringShanghai`](#u-c34320818e)<br>← [`arenaOffers`](#u-e04bd705fe) [`pickRival`](#u-dda4314f3a) |
| <a id="u-3a92161179"></a>L24–25 | const | `defenderSql` | 查有守阵的玩家的 SQL：编号、积分、守阵那套牌、昵称和头像，供 `drawOffers` 和 `rivalOf` 接着加条件。 | → [`profileColumns`](#u-da4d0cddf4) |
| <a id="u-2eeff66d7b"></a>L27–41 | 函数 | `async drawOffers(conn, row, rand)` | 重新挑三位对手写进 row：先从积分接近、今天没打满次数的玩家里随机，不够用陪练补齐，每位配一个随机编号。 | → [`triesOf`](#u-3c0b5b60b8) [`shuffled`](#u-c3c94d6637) [`randomToken`](#u-809d558bb3)<br>← [`arenaOffers`](#u-e04bd705fe) |
| <a id="u-c1c4c80de3"></a>L32 | 回调 | ↳ `nearby.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-313bce7389"></a>L33 | 回调 | ↳ `shuffled(open, rand).slice(0, ARENA.offers).map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-5c8b657440"></a>L35 | 回调 | ↳ `SPARRING_IDS.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-1c25de5d64"></a>L44–60 | 函数 | `async rivalOf(conn, row, offer)` | 把一条对手记录换成现在的名字、积分和牌组；陪练名字前加「陪练·」，玩家不在了或撤了守阵返回 null。 | → [`sparringPartner`](#u-b9fa904df7) [`ownerLabel`](#u-3b320a2c77)<br>← [`readRivals`](#u-c58c4f5b86) [`pickRival`](#u-dda4314f3a) |
| <a id="u-c58c4f5b86"></a>L62–66 | 函数 | `async readRivals(conn, row)` | 依次用 `rivalOf` 读出 row 里存着的三位对手。 | → [`rivalOf`](#u-1c25de5d64)<br>← [`arenaOffers`](#u-e04bd705fe) |
| <a id="u-e04bd705fe"></a>L69–89 | 函数 | `async arenaOffers(conn, row, now, { refresh = false, rand = Math.random } = {})` | 返回给前端看的三位对手；要求刷新、换了天、有人失效或打满次数时先重新挑。只给门面卡、费用和输赢各变多少分，不给牌组。 | → [`freshDay`](#u-59818139e9) [`readRivals`](#u-c58c4f5b86) [`drawOffers`](#u-2eeff66d7b) [`costOf`](#u-ac106d019d) [`triesOf`](#u-3c0b5b60b8) [`pointsChange`](#u-61ab36c567)<br>← [`duelArena`](#u-4ad8392637) |
| <a id="u-292842bfd5"></a>L72 | 函数 | ↳ `stale({ offer, rival })` | 这位对手已经不能打了：找不到人，或今天次数用完。 | → [`triesOf`](#u-3c0b5b60b8) |
| <a id="u-2b6b091749"></a>L77–88 | 回调 | ↳ `rivals.map(fn) callback({ offer, rival: { deck, key, name, avatar, bot, points } })` | 把一位对手整理成前端要的字段，附带剩余次数和输赢时的积分变化。 |  |
| <a id="u-dda4314f3a"></a>L92–103 | 函数 | `async pickRival(conn, row, offerId, now)` | 按前端给的随机编号挑定对手，检查还在不在、次数够不够，记一次次数，返回开局要的对手、水平和赛季规约。 | → [`freshDay`](#u-59818139e9) [`HttpError`](#u-3d8d4af116) [`triesOf`](#u-3c0b5b60b8) [`rivalOf`](#u-1c25de5d64) [`defenseLevel`](#u-d1ef760905) [`seasonRules`](#u-1047717078)<br>← [`findFoe`](#u-c3b39e1289) |
| <a id="u-af441a885a"></a>L94 | 回调 | ↳ `row.arena.offers.find(fn) callback(one)` | （内联小回调） |  |
| <a id="u-f70fab9fdb"></a>L105 | 函数 | `clamp(value, [low, high])` | 把数值限制在给定的上下限之间。 | ← [`pointsChange`](#u-61ab36c567) |
| <a id="u-61ab36c567"></a>L108–113 | 函数 | `pointsChange(mine, theirs, outcome, bot)` | 进攻方的积分变化：按双方积分差算预期胜率，赢加输扣，打赢陪练只给一半。 | → [`clamp`](#u-f70fab9fdb)<br>← [`arenaOffers`](#u-e04bd705fe) [`settleArena`](#u-5d8b621dfe) |
| <a id="u-5d8b621dfe"></a>L116–132 | 函数 | `async settleArena(conn, row, match, outcome)` | 一局擂台下完后改双方积分和赛季战绩，清掉旧对手；守方是真人时，被打赢小扣并记一次失守，守住小加并记一次守住，陪练不动。返回进攻方的前后积分。 | → [`pointsChange`](#u-61ab36c567)<br>← [`finish`](#u-546f966a23) |
| <a id="u-75db02575d"></a>L135–137 | 函数 | `seasonPrize(row)` | 上赛季待领的奖励：赛季、积分和缘元，没有是 null。 | → [`seasonCoins`](#u-7724294c5e)<br>← [`claimSeason`](#u-227f0f611c) [`duelHome`](#u-d84ff2caee) [`claimPrize`](#u-af4a5b6b76) |
| <a id="u-227f0f611c"></a>L140–146 | 函数 | `async claimSeason(conn, session, row, now)` | 领上赛季奖励并清掉待领标记，走 `payReward`，同一台设备领过时到账 0。 | → [`seasonPrize`](#u-75db02575d) [`payReward`](#u-1fc9ed95b5)<br>← [`claimPrize`](#u-af4a5b6b76) [`startMatch`](#u-d893a156fb) |
| <a id="u-967aa255a8"></a>L149–167 | 函数 | `async arenaRank(conn, row)` | 本赛季榜单前 50 名和自己的名次；只算主动打过的人，不返回玩家编号。 | → [`profileColumns`](#u-da4d0cddf4) [`ownerLabel`](#u-3b320a2c77)<br>← [`duelHome`](#u-d84ff2caee) [`duelRank`](#u-7c83ee1563) |
| <a id="u-df7990b5ee"></a>L162–164 | 回调 | ↳ `rows.map(fn) callback({ player_id: id, nickname, avatar, points, wins, games }, index)` | 把一行榜单数据整理成名次、显示名、头像、积分、胜场，并标出是不是自己。 |  |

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
| <a id="u-98bd2a17d4"></a>L12–31 | 函数 | `buildDeck(rand, { lead, budget = BUDGET, like = () => false } = {})` | 从指定的主角开始随机补满五张，干员不重复、不超费用，多试几次取剩余费用最少的一套。like 指定优先选的牌。 | → [`duelCard`](#u-dbbfe98bc1) [`shuffled`](#u-c3c94d6637)<br>← [`deckAround`](#u-bbef744951) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-6fe28e62fc) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) [`test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖')`](10-deploy-meta.md#u-bb75c91ed4) [`levels`](10-deploy-meta.md#u-c11b7c51ce) [`first`](10-deploy-meta.md#u-9c50ece11a) …+1 |
| <a id="u-7343b1290c"></a>L12 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-7cdbeb4631"></a>L16 | 回调 | ↳ `deck.reduce(fn) callback(sum, card)` | （内联小回调） |  |
| <a id="u-1c50c86054"></a>L17 | 回调 | ↳ `shuffled(pool, rand).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-d8881ab239"></a>L21 | 回调 | ↳ `deck.some(fn) callback(one)` | （内联小回调） |  |
| <a id="u-ee1d199257"></a>L30 | 回调 | ↳ `best.deck.map(fn) callback(card)` | （内联小回调） |  |

### `app/duel/decks.js` <a id="f-f0cabccdfd"></a>

> 九宫对弈的组牌：检查五张牌能不能用，改三套牌组和守阵。

- 类型 js · 56 行 · 2,516 字节 · blob `244ee570ab` · 解析：acorn (module) · 索引单元 17
- 被引用：[`app/duel/play.js`](#f-104ee3933e)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)
- 引用：[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/values.js`](#f-04ba689abb)、[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-319d9630ef"></a>L2 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-ceeee5b2e8"></a>L3 | `./points.js` | `costOf, duelCard` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-4afbdaae40"></a>L4 | `./values.js` | `BUDGET, DECK_SLOTS, HAND_SIZE, LOAN_KEYS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`ownedKeys`](#u-527e1a804c)、[`checkDeck`](#u-cbb0d4bb45)、[`readSlot`](#u-115f61b916)、[`decksView`](#u-3d3eac1cf9)、[`editDeck`](#u-3cf9ba0b59)、[`setDefense`](#u-945f67869d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-527e1a804c"></a>L7–15 | 函数 | `async ownedKeys(conn, playerId)` | 读玩家手里有哪些卡，每款一次，返回 Set；直接用 SQL 从存档里取，不解析整份存档。 | ← [`duelHome`](#u-d84ff2caee) [`saveDeck`](#u-ab7f0379b6) [`startMatch`](#u-d893a156fb) |
| <a id="u-19958a3cab"></a>L14 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-cbb0d4bb45"></a>L18–28 | 函数 | `checkDeck(cards, owned)` | 检查五张牌：张数、认不认识、干员重复、费用上限、有没有；不合规报错，合规返回其中借来的牌。 | → [`HttpError`](#u-3d8d4af116) [`duelCard`](#u-dbbfe98bc1) [`costOf`](#u-ac106d019d)<br>← [`editDeck`](#u-3cf9ba0b59) [`startMatch`](#u-d893a156fb) [`test('借用牌：8–10 张低星，干员不重复，随便挑五张都合规')`](10-deploy-meta.md#u-b0879a6eeb) [`test('组牌校验：张数、认不认识、重复干员、费用、没有的牌')`](10-deploy-meta.md#u-3457ef120c) [`test('守擂人：四章各三位，牌组合规，规约不超过两条，奖励递增')`](10-deploy-meta.md#u-d6e8042cdc) [`test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')`](10-deploy-meta.md#u-3bd925f737) …+1 |
| <a id="u-e056f2d4d0"></a>L20 | 回调 | ↳ `cards.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-9c82fa7430"></a>L21 | 回调 | ↳ `picked.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-9bd6425d82"></a>L22 | 回调 | ↳ `picked.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-db0e221666"></a>L25 | 回调 | ↳ `cards.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-e83cb7c1db"></a>L26 | 回调 | ↳ `loans.some(fn) callback(key)` | （内联小回调） |  |
| <a id="u-115f61b916"></a>L30–33 | 函数 | `readSlot(value)` | 检查牌组序号是不是 0–2 的整数。 | → [`HttpError`](#u-3d8d4af116)<br>← [`editDeck`](#u-3cf9ba0b59) [`setDefense`](#u-945f67869d) |
| <a id="u-3d3eac1cf9"></a>L36–40 | 函数 | `decksView(decks, owned)` | 把三套牌组整理成前端要的样子：费用，以及每张牌是不是借来的；空的是 null。 | → [`costOf`](#u-ac106d019d)<br>← [`duelHome`](#u-d84ff2caee) [`saveDeck`](#u-ab7f0379b6) [`test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵')`](10-deploy-meta.md#u-fb1dce15d0) |
| <a id="u-89c20a19ee"></a>L36–40 | 回调 | ↳ `decks.map(fn) callback(cards, slot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-93b266d90c"></a>L39 | 回调 | 　↳ `cards.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-3cf9ba0b59"></a>L43–50 | 函数 | `editDeck(row, body, owned)` | 改或清空一套牌组，可顺便设为守阵；清空的正好是守阵时一起撤掉。 | → [`readSlot`](#u-115f61b916) [`checkDeck`](#u-cbb0d4bb45)<br>← [`saveDeck`](#u-ab7f0379b6) [`test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵')`](10-deploy-meta.md#u-fb1dce15d0) |
| <a id="u-945f67869d"></a>L52–56 | 函数 | `setDefense(row, body)` | 把一套不为空的牌组设为守阵。 | → [`readSlot`](#u-115f61b916) [`HttpError`](#u-3d8d4af116)<br>← [`saveDefense`](#u-f8c5c45b29) [`test('存牌组：清空守阵那套会一起撤掉守阵，空牌组不能守阵')`](10-deploy-meta.md#u-fb1dce15d0) |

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
| <a id="u-3f2eff0036"></a>L13 | 函数 | `duelSummary(session)` | 玩法列表上的一行状态，只收 session，交给 `play.js` 的同名函数按当前时间算。 | → [`duelSummary`](#u-ef8eff253d) |
| <a id="u-aee4b65433"></a>L16–26 | const | `cardsPayload` 键：`budget` `hand_size` `deck_slots` `loans` `rules` `tie` `rewards` `arena` `cards` | `GET /api/duel/cards` 的固定内容：费用上限、借用牌、规约和比分相等时的说明、奖励数值、每张牌的点数与费用。 | → [`allDuelCards`](#u-56af3282e0) |
| <a id="u-e780c022d4"></a>L25 | 回调 | ↳ `allDuelCards().map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-97ef956395"></a>L28–32 | 函数 | `async duelCall(req, handler)` | 每条对弈路由共用的处理：检查登录、按 `duel` 限流（每分钟 240 次），再交给对应的处理函数。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0)<br>← [`registerDuel`](#u-f1b02bfcb7) |
| <a id="u-a2d4eb83fd"></a>L35–38 | 函数 | `warmUp()` | 开服时先空搜几局，让搜索代码提前编译好，头几局不会想得格外久。 | → [`chooseMove`](#u-5c10ba3a98) [`createTable`](#u-c2cc4c3d91)<br>← [`registerDuel`](#u-f1b02bfcb7) |
| <a id="u-0f32ca7f60"></a>L36 | 回调 | ↳ `[0, 1].map(fn) callback()` | （内联小回调） |  |
| <a id="u-f1b02bfcb7"></a>L40–53 | 函数 | `registerDuel(app)` | 对弈的注册入口：先跑 `warmUp`，再挂上不用登录的牌表接口和十条 POST 路由。 | → [`warmUp`](#u-a2d4eb83fd) [`duelCall`](#u-97ef956395)<br>← [`registerDuel(app)`](#u-37e5e4cb57) |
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

> 九宫对弈的对手数据：12 位守擂人、按日期生成的今日对局、按赛季生成的擂台规约和陪练。

- 类型 js · 143 行 · 7,501 字节 · blob `c9906db6d7` · 解析：acorn (module) · 索引单元 29
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/play.js`](#f-104ee3933e)、[`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)
- 引用：[`app/catalog.js`](#f-46d4d69acf)、[`app/duel/builder.js`](#f-0b847ac357)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/rules.js`](#f-85c4c7e626)、[`app/duel/seed.js`](#f-8755817912)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3da8a3552f"></a>L2 | `../catalog.js` | `getCard` | [`app/catalog.js`](#f-46d4d69acf) |
| <a id="u-bee35f8d85"></a>L3 | `./builder.js` | `buildDeck` | [`app/duel/builder.js`](#f-0b847ac357) |
| <a id="u-9b1c0ab312"></a>L4 | `./points.js` | `allDuelCards, duelCard` | [`app/duel/points.js`](#f-5132f7d3b1) |
| <a id="u-a088d57cde"></a>L5 | `./rules.js` | `RULE_CODES` | [`app/duel/rules.js`](#f-85c4c7e626) |
| <a id="u-726b70474a"></a>L6 | `./seed.js` | `pick, seededRandom` | [`app/duel/seed.js`](#f-8755817912) |

**导出**：[`CHAPTERS`](#u-8dd58893a4)、[`KEEPERS`](#u-5f67774bb4)、[`keeperById`](#u-ea0cf9353f)、[`todayMatch`](#u-438fe6214e)、[`seasonRules`](#u-1047717078)、[`SPARRING_IDS`](#u-cf3b5438d8)、[`sparringPartner`](#u-b9fa904df7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8dd58893a4"></a>L8–13 | const | `CHAPTERS` | 守擂人四章的编号和名字。 |  |
| <a id="u-ce5729363b"></a>L16 | 函数 | `field(marks = {})` | 把 { 格子: 职业 } 的写法铺成九格的地形数组，没有标记的是空串。 | ← [`keeper`](#u-c90fb54f98) [`drawRules`](#u-7aba18af9e) |
| <a id="u-87737df6a4"></a>L16 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c90fb54f98"></a>L19–29 | 函数 | `keeper(id, chapter, level, lead, rest, lines, rules = [], marks = {})` | 组装一位守擂人：主角卡排牌组第一张，名字取自卡目录，附上三句台词、规约和地形。 | → [`getCard`](#u-f490bffee4) [`field`](#u-ce5729363b)<br>← [`KEEPERS`](#u-5f67774bb4) |
| <a id="u-5f67774bb4"></a>L31–69 | const | `KEEPERS` | 12 位守擂人，按出场顺序排，每章三位，依次解锁；奖励按这个顺序对应 `REWARDS.keepers`。 | → [`keeper`](#u-c90fb54f98) |
| <a id="u-ea0cf9353f"></a>L71 | 函数 | `keeperById(id)` | 按编号找守擂人，没有返回 null。 | ← [`findFoe`](#u-c3b39e1289) |
| <a id="u-f7566f8725"></a>L71 | 回调 | ↳ `KEEPERS.find(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6105b28436"></a>L74 | const | `CLASH` | 抽规约时不放在一起的组合：逆位和破王。 |  |
| <a id="u-ada26adcdc"></a>L75 | const | `PROFESSIONS` | 地形标记可能出现的八种职业。 |  |
| <a id="u-7aba18af9e"></a>L77–91 | 函数 | `drawRules(rand, count)` | 随机抽指定条数的规约，避开重复和 `CLASH` 里的组合；抽到地形时再放 1–3 个职业标记。 | → [`pick`](#u-828034bebf) [`field`](#u-ce5729363b)<br>← [`todayMatch`](#u-438fe6214e) [`seasonRules`](#u-1047717078) |
| <a id="u-8e2cd12f2e"></a>L82 | 回调 | ↳ `CLASH.some(fn) callback(pair)` | （内联小回调） |  |
| <a id="u-dbe2bd2188"></a>L82 | 回调 | 　↳ `rules.some(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f4ecfdd95f"></a>L94 | const | `LEADS` | 今日对局能当主角的卡：5 星以上干员的精二。 | → [`allDuelCards`](#u-56af3282e0) |
| <a id="u-0cac994145"></a>L94 | 回调 | ↳ `allDuelCards().filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-99afb5a550"></a>L94 | 回调 | ↳ `allDuelCards().filter((card) => card.stage === 2 && card.st…(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bbef744951"></a>L95–99 | 函数 | `deckAround(rand, lead)` | 围着主角随机凑一套满费牌，偏向同阵营；罗德岛人太多，不偏向。 | → [`duelCard`](#u-dbbfe98bc1) [`buildDeck`](#u-98bd2a17d4)<br>← [`todayMatch`](#u-438fe6214e) [`sparringPartner`](#u-b9fa904df7) |
| <a id="u-f340894bd8"></a>L98 | 函数 | ↳ `like(card)` | 同阵营的牌有一半机会被优先选中，罗德岛不算。 |  |
| <a id="u-cbcc8588c6"></a>L101–107 | const | `TODAY_LINES` | 今日对局的几组通用台词，每组依次是开场、对手赢、对手输。 |  |
| <a id="u-438fe6214e"></a>L110–123 | 函数 | `todayMatch(day)` | 由日期算出当天的对手、牌组、台词和 1–2 条规约，全服一样。 | → [`seededRandom`](#u-a207a44440) [`pick`](#u-828034bebf) [`getCard`](#u-f490bffee4) [`deckAround`](#u-bbef744951) [`drawRules`](#u-7aba18af9e)<br>← [`duelHome`](#u-d84ff2caee) [`findFoe`](#u-c3b39e1289) [`test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')`](10-deploy-meta.md#u-3bd925f737) |
| <a id="u-1047717078"></a>L126–129 | 函数 | `seasonRules(week)` | 由赛季的周一日期算出这一赛季擂台的 1–2 条规约和地形。 | → [`seededRandom`](#u-a207a44440) [`drawRules`](#u-7aba18af9e)<br>← [`pickRival`](#u-dda4314f3a) [`duelHome`](#u-d84ff2caee) [`duelArena`](#u-4ad8392637) [`test('今日对局和赛季规约：同一天一样，规约 1–2 条，牌组合规')`](10-deploy-meta.md#u-3bd925f737) |
| <a id="u-f7adf735d2"></a>L131–136 | const | `SPARRING` | 24 位陪练的门面卡。 |  |
| <a id="u-cf3b5438d8"></a>L137 | const | `SPARRING_IDS` | 陪练的干员编号，也当作对手编号记次数。 | → [`duelCard`](#u-dbbfe98bc1) |
| <a id="u-7ccc734576"></a>L137 | 回调 | ↳ `SPARRING.map(fn) callback(key)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b9fa904df7"></a>L140–143 | 函数 | `sparringPartner(id, week)` | 按干员编号取陪练，牌组由赛季和编号算出，同一赛季内不变。 | → [`getCard`](#u-f490bffee4) [`deckAround`](#u-bbef744951) [`seededRandom`](#u-a207a44440)<br>← [`rivalOf`](#u-1c25de5d64) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-6fe28e62fc) |

### `app/duel/match.js` <a id="f-722e6539c4"></a>

> 一局对弈的开局、走步和给前端看的局面；对手盖着的牌只在这里过滤。

- 类型 js · 154 行 · 5,917 字节 · blob `e072fafab2` · 解析：acorn (module) · 索引单元 34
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

**导出**：[`openMatch`](#u-1fa4be4925)、[`takeTurn`](#u-0e319f86dd)、[`isFull`](#u-86643b38fa)、[`outcomeOf`](#u-5d1eb2ba40)、[`matchScore`](#u-ebee07a8de)、[`viewOf`](#u-08ae0e58fc)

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
| <a id="u-1fa4be4925"></a>L35–51 | 函数 | `openMatch({ id, mode, ref, deck, loans, foe, rules, terrain, now }, rand = Math.random)` | 建一局：把牌的点数写进局面、打乱对手手牌、随机先手、选盖牌；对手先手时顺便走第一步。 | → [`shuffled`](#u-c3c94d6637) [`coverSlots`](#u-16525b65db) [`createTable`](#u-c2cc4c3d91) [`foeTurn`](#u-545e6e6f39)<br>← [`startMatch`](#u-d893a156fb) [`randomMatch`](10-deploy-meta.md#u-e7f814e67a) |
| <a id="u-cd41c0af41"></a>L37 | 回调 | ↳ `[deck, shuffled(foeDeck, rand)].map(fn) callback(keys)` | （内联小回调） |  |
| <a id="u-4a21f79e12"></a>L54–76 | 函数 | `place(match, side, slot, cell)` | 落一枚子并返回按先后排好的事件：放下、共鸣让其他棋子变了点数、每一批翻面。 | → [`boostsOf`](#u-732a256bc4) [`playCard`](#u-23c6a52e94) [`edgesAt`](#u-b84c276956)<br>← [`foeTurn`](#u-545e6e6f39) [`takeTurn`](#u-0e319f86dd) |
| <a id="u-d640146a13"></a>L70 | 回调 | ↳ `[...after.keys()].filter(fn) callback(at)` | （内联小回调） |  |
| <a id="u-e8cd747c6e"></a>L72 | 回调 | ↳ `changed.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-b2490cb724"></a>L79–82 | 函数 | `foeSight({ table, covered })` | 电脑能看到的局面副本：玩家还盖着的牌换成 `UNKNOWN`，真牌不传给搜索。 | ← [`foeTurn`](#u-545e6e6f39) |
| <a id="u-3bcbe5b5c0"></a>L80 | 回调 | ↳ `table.hands[ME].map(fn) callback(card, slot)` | （内联小回调） |  |
| <a id="u-4fccb9484f"></a>L81 | 回调 | ↳ `table.cells.map(fn) callback(piece)` | （内联小回调） |  |
| <a id="u-545e6e6f39"></a>L84–88 | 函数 | `foeTurn(match, rand)` | 轮到对手时让电脑选一步并落子，返回事件；没轮到返回空数组。 | → [`sideToMove`](#u-69fee9ca9a) [`chooseMove`](#u-5c10ba3a98) [`foeSight`](#u-b2490cb724) [`place`](#u-4a21f79e12)<br>← [`openMatch`](#u-1fa4be4925) [`takeTurn`](#u-0e319f86dd) |
| <a id="u-3db2eb88a6"></a>L90 | 函数 | `inRange(value, end)` | 是不是 0 到上限之间的整数，用来检查前端传来的手牌和格子。 | ← [`takeTurn`](#u-0e319f86dd) |
| <a id="u-0e319f86dd"></a>L93–100 | 函数 | `takeTurn(match, slot, cell, rand = Math.random)` | 玩家走一步再由电脑接着走，返回这一回合的事件；牌打过了或格子不空时报错，不动局面。 | → [`inRange`](#u-3db2eb88a6) [`HttpError`](#u-3d8d4af116) [`place`](#u-4a21f79e12) [`foeTurn`](#u-545e6e6f39)<br>← [`moveMatch`](#u-4ff8847a1a) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) |
| <a id="u-86643b38fa"></a>L102 | 函数 | `isFull(match)` | 九格是不是下满了。 | → [`sideToMove`](#u-69fee9ca9a)<br>← [`moveMatch`](#u-4ff8847a1a) |
| <a id="u-5d1eb2ba40"></a>L105–108 | 函数 | `outcomeOf({ table })` | 下满后从玩家角度看是赢还是输，并说明是张数分出的，还是张数一样、靠最后翻子分出的。 | → [`scoreOf`](#u-1c1e4f1053) [`winnerOf`](#u-6f80a88aba)<br>← [`moveMatch`](#u-4ff8847a1a) |
| <a id="u-39fd3cedf4"></a>L110–113 | 函数 | `scoreView(table)` | 把双方张数换成 { me, foe }。 | → [`scoreOf`](#u-1c1e4f1053)<br>← [`matchScore`](#u-ebee07a8de) [`viewOf`](#u-08ae0e58fc) |
| <a id="u-ebee07a8de"></a>L114 | 函数 | `matchScore(match)` | 一局当前的双方张数。 | → [`scoreView`](#u-39fd3cedf4)<br>← [`finish`](#u-546f966a23) |
| <a id="u-08ae0e58fc"></a>L117–154 | 函数 | `viewOf(match)` | 把一局整理成能发给前端的完整局面，包括现在比分相等的话算谁赢（tie）；对手盖着的牌只给位置，擂台不给对手编号。 | → [`boostsOf`](#u-732a256bc4) [`sideToMove`](#u-69fee9ca9a) [`edgesAt`](#u-b84c276956) [`handOf`](#u-ed8ae0c300) [`scoreView`](#u-39fd3cedf4)<br>← [`startMatch`](#u-d893a156fb) [`currentMatch`](#u-b6635977b9) [`respond`](#u-f21745237f) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) |
| <a id="u-ed8ae0c300"></a>L121 | 函数 | ↳ `handOf(side, more)` | 列出一方还没打掉的手牌，按传入的函数整理每张。 | ← [`viewOf`](#u-08ae0e58fc) |
| <a id="u-30efcee100"></a>L121 | 回调 | 　↳ `table.hands[side].flatMap(fn) callback(card, slot)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f1ca8d7fbd"></a>L134–139 | 回调 | ↳ `table.cells.map(fn) callback(piece, cell)` | 把一格棋子整理成方位、键、加成后的四边和加成，空格是 null。 |  |
| <a id="u-fcee40dd43"></a>L140–146 | 回调 | ↳ `handOf(ME) callback(card, slot)` | 整理玩家的一张手牌，标出是不是借来的、是不是盖着的。 |  |
| <a id="u-bf22f1ded8"></a>L147–149 | 回调 | ↳ `handOf(FOE) callback(card, slot)` | 整理对手的一张手牌：盖着的只给位置，其他给键和点数。 |  |

### `app/duel/play.js` <a id="f-104ee3933e"></a>

> 九宫对弈各接口的实现：大厅、组牌、开局、走棋、认输、结算发奖、重发处理和玩法列表的一行字。

- 类型 js · 251 行 · 12,255 字节 · blob `fed1c7f0ad` · 解析：acorn (module) · 索引单元 54
- 被引用：[`app/duel/index.js`](#f-12e541d2b8)、[`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/decks.js`](#f-f0cabccdfd)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/match.js`](#f-722e6539c4)、[`app/duel/store.js`](#f-0b95c1e1bc)、[`app/duel/values.js`](#f-04ba689abb)、[`app/errors.js`](#f-e9332ddcda)、[`app/market.js`](#f-e2b32bc91f)、[`app/play/rewards.js`](#f-64c2f9da22)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-67288a95fc"></a>L2 | `../db.js` | `withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-13e12ba64d"></a>L3 | `../errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-241379af54"></a>L4 | `../market.js` | `weekKey` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-bb75652754"></a>L5 | `../play/rewards.js` | `balanceOf, payReward, rewardUsed` | [`app/play/rewards.js`](#f-64c2f9da22) |
| <a id="u-8aeae2adf2"></a>L6 | `../util.js` | `dayStringShanghai, nowSec, randomToken, sha256Hex` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-4a756841e7"></a>L7 | `./arena.js` | `arenaOffers, arenaRank, claimSeason, pickRival, seasonPrize, settleArena` | [`app/duel/arena.js`](#f-1c919fc4be) |
| <a id="u-c7ab421814"></a>L8 | `./decks.js` | `checkDeck, decksView, editDeck, ownedKeys, setDefense` | [`app/duel/decks.js`](#f-f0cabccdfd) |
| <a id="u-aaec8d48cb"></a>L9 | `./keepers.js` | `CHAPTERS, KEEPERS, keeperById, seasonRules, todayMatch` | [`app/duel/keepers.js`](#f-76e8e363b9) |
| <a id="u-6368c49728"></a>L10 | `./match.js` | `isFull, matchScore, openMatch, outcomeOf, takeTurn, viewOf` | [`app/duel/match.js`](#f-722e6539c4) |
| <a id="u-ec13c47c3d"></a>L11 | `./store.js` | `loadMatch, loadPlayer, saveMatch, savePlayer` | [`app/duel/store.js`](#f-0b95c1e1bc) |
| <a id="u-33ab3e3ecb"></a>L12 | `./values.js` | `REWARDS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`duelHome`](#u-d84ff2caee)、[`saveDeck`](#u-ab7f0379b6)、[`saveDefense`](#u-f8c5c45b29)、[`duelArena`](#u-4ad8392637)、[`duelRank`](#u-7c83ee1563)、[`claimPrize`](#u-af4a5b6b76)、[`startMatch`](#u-d893a156fb)、[`currentMatch`](#u-b6635977b9)、[`moveMatch`](#u-4ff8847a1a)、[`forfeitMatch`](#u-fcdc1b9a9a)、[`duelSummary`](#u-ef8eff253d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fd1a39b367"></a>L15 | 函数 | `isOpen(row, index)` | 这位守擂人解锁了没有：第一位总是开着，后面的要赢过前一位。 | ← [`chaptersView`](#u-ff32ef28f8) [`findFoe`](#u-c3b39e1289) |
| <a id="u-fa8153f5e6"></a>L16 | 函数 | `beatenThisWeek(row, week)` | 数这一周击败了几位守擂人。 | ← [`duelHome`](#u-d84ff2caee) [`duelSummary`](#u-ef8eff253d) |
| <a id="u-2ad67f3b59"></a>L16 | 回调 | ↳ `KEEPERS.filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b3c06de21a"></a>L18 | 函数 | `faceOf({ id, key, name, level, lines, rules, terrain })` | 对手给大厅看的部分，不含牌组。 | ← [`chaptersView`](#u-ff32ef28f8) [`duelHome`](#u-d84ff2caee) |
| <a id="u-ff32ef28f8"></a>L20–29 | 函数 | `chaptersView(row, week)` | 把四章守擂人连同解锁、通过、本周击败和奖励整理给前端。 | → [`faceOf`](#u-b3c06de21a) [`isOpen`](#u-fd1a39b367)<br>← [`duelHome`](#u-d84ff2caee) |
| <a id="u-0695ca909d"></a>L20–29 | 回调 | ↳ `CHAPTERS.map(fn) callback(chapter)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-edaee55c8e"></a>L22–28 | 回调 | 　↳ `KEEPERS.flatMap(fn) callback(one, index)` | 只留属于当前这一章的守擂人，并附上玩家的进度。 |  |
| <a id="u-81371e34b8"></a>L31–35 | 函数 | `activeView(saved)` | 没下完的那一局的简要信息，没有返回 null。 | ← [`duelHome`](#u-d84ff2caee) |
| <a id="u-d84ff2caee"></a>L38–71 | 函数 | `async duelHome(session, _body, now = nowSec())` | `/api/duel/home`：一次给齐残局、拥有的牌、牌组、守擂进度、今日对局、擂台概况（含守阵守住和失守次数）、战绩和缘元。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`loadPlayer`](#u-6d474d3766) [`dayStringShanghai`](#u-c34320818e) [`weekKey`](#u-28d27eeb57) [`ownedKeys`](#u-527e1a804c) …+12 |
| <a id="u-39e86f78ec"></a>L39–70 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 在一个事务里读齐大厅要的数据并拼成响应。 |  |
| <a id="u-bb99e43821"></a>L74–79 | 函数 | `withPlayer(session, now, edit)` | 读出玩家这一行、执行修改、再存回去的共用事务。 | → [`withTransaction`](#u-a1db5820a4) [`loadPlayer`](#u-6d474d3766) [`savePlayer`](#u-fb37a97010)<br>← [`saveDeck`](#u-ab7f0379b6) [`saveDefense`](#u-f8c5c45b29) [`duelArena`](#u-4ad8392637) [`duelRank`](#u-7c83ee1563) [`claimPrize`](#u-af4a5b6b76) |
| <a id="u-9c28e5a4ff"></a>L74–79 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ab7f0379b6"></a>L81–85 | 函数 | `saveDeck(session, body, now = nowSec())` | `/api/duel/deck`：存或清空一套牌组，返回全部牌组和守阵。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`ownedKeys`](#u-527e1a804c) [`editDeck`](#u-3cf9ba0b59) [`decksView`](#u-3d3eac1cf9) |
| <a id="u-4206623e0c"></a>L81–85 | 回调 | ↳ `async withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f8c5c45b29"></a>L87–90 | 函数 | `saveDefense(session, body, now = nowSec())` | `/api/duel/defense`：换守阵用哪一套。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`setDefense`](#u-945f67869d) |
| <a id="u-8437ca2cc3"></a>L87–90 | 回调 | ↳ `async withPlayer(session) callback(_conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4ad8392637"></a>L92–97 | 函数 | `duelArena(session, body, now = nowSec())` | `/api/duel/arena`：返回赛季规约、积分和三位对手，refresh 为真时换一批。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`seasonRules`](#u-1047717078) [`arenaOffers`](#u-e04bd705fe) |
| <a id="u-8c81875014"></a>L92–97 | 回调 | ↳ `async withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7c83ee1563"></a>L99 | 函数 | `duelRank(session, _body, now = nowSec())` | `/api/duel/rank`：擂台榜单。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`arenaRank`](#u-967aa255a8) |
| <a id="u-1a184f1823"></a>L99 | 回调 | ↳ `withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af4a5b6b76"></a>L101–105 | 函数 | `claimPrize(session, _body, now = nowSec())` | `/api/duel/claim`：领上赛季奖励，返回到账数和余额。 | → [`nowSec`](#u-7ef54d3d0b) [`withPlayer`](#u-bb99e43821) [`seasonPrize`](#u-75db02575d) [`HttpError`](#u-3d8d4af116) [`claimSeason`](#u-227f0f611c) [`balanceOf`](#u-bfa149142b) |
| <a id="u-bb482ce655"></a>L101–105 | 回调 | ↳ `async withPlayer(session) callback(conn, row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c3b39e1289"></a>L108–117 | 函数 | `async findFoe(conn, row, { mode, target }, now)` | 按玩法找出对手、规约和地形：擂台按编号挑人，守擂人要先解锁，今日对局按日期算。 | → [`pickRival`](#u-dda4314f3a) [`HttpError`](#u-3d8d4af116) [`todayMatch`](#u-438fe6214e) [`dayStringShanghai`](#u-c34320818e) [`keeperById`](#u-ea0cf9353f) [`isOpen`](#u-fd1a39b367)<br>← [`startMatch`](#u-d893a156fb) |
| <a id="u-e0843dc140"></a>L119–123 | 函数 | `readRequestId(body)` | 读开局请求的编号，缺少或超过 64 字符报错。 | → [`HttpError`](#u-3d8d4af116)<br>← [`startMatch`](#u-d893a156fb) |
| <a id="u-d893a156fb"></a>L126–149 | 函数 | `async startMatch(session, body, now = nowSec())` | `/api/duel/start`：检查牌组和对手后开局并存档；同一编号重发给回同一局，还有残局时拒绝。 | → [`nowSec`](#u-7ef54d3d0b) [`readRequestId`](#u-e0843dc140) [`sha256Hex`](#u-34351acb76) [`withTransaction`](#u-a1db5820a4) [`loadPlayer`](#u-6d474d3766) [`loadMatch`](#u-2ce8ebef7f) …+11 |
| <a id="u-4775bbd871"></a>L129–148 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 开局的事务：先处理重发和残局，再核对牌、自动发掉没领的赛季奖励、找对手、建局、存档。 |  |
| <a id="u-b6635977b9"></a>L152–157 | 函数 | `async currentMatch(session)` | `/api/duel/match`：返回最近一局的完整局面，断线回来用。 | → [`withTransaction`](#u-a1db5820a4) [`loadMatch`](#u-2ce8ebef7f) [`viewOf`](#u-08ae0e58fc) |
| <a id="u-83a5615535"></a>L153–156 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 读出最近一局并整理成前端局面，没有时 match 是 null。 |  |
| <a id="u-80bfc6efa0"></a>L160–167 | 函数 | `rewardOf(match, now)` | 赢了该按哪个名目、哪个周期发多少：守擂人按周，今日对局按开局那天，擂台按当天前五胜。 | → [`weekKey`](#u-28d27eeb57) [`dayStringShanghai`](#u-c34320818e)<br>← [`finish`](#u-546f966a23) |
| <a id="u-1afe59dd5d"></a>L162 | 回调 | ↳ `KEEPERS.findIndex(fn) callback(one)` | （内联小回调） |  |
| <a id="u-4bab8ea418"></a>L169 | const | `COUNTERS` 键：`win` `lose` | 赢和输各记到哪个战绩字段。 |  |
| <a id="u-546f966a23"></a>L172–193 | 函数 | `async finish(conn, session, match, { outcome, reason }, now)` | 结算一局：按传入的结果和原因记战绩、改擂台积分、记守擂进度、发奖，把结果写进 match 并返回结束事件。 | → [`loadPlayer`](#u-6d474d3766) [`settleArena`](#u-5d8b621dfe) [`weekKey`](#u-28d27eeb57) [`payReward`](#u-1fc9ed95b5) [`rewardOf`](#u-80bfc6efa0) [`savePlayer`](#u-fb37a97010) …+1<br>← [`moveMatch`](#u-4ff8847a1a) [`forfeitMatch`](#u-fcdc1b9a9a) |
| <a id="u-3b93c9c6c9"></a>L181 | 回调 | ↳ `KEEPERS.findIndex(fn) callback(one)` | （内联小回调） |  |
| <a id="u-5fc2841c96"></a>L196–202 | 函数 | `async openSaved(conn, session, body, same)` | 取出请求指的那一局：重发就给回上次的响应，局不在了或已经下完报错。 | → [`loadMatch`](#u-2ce8ebef7f) [`HttpError`](#u-3d8d4af116) [`same`](#u-88064d2db5)<br>← [`moveMatch`](#u-4ff8847a1a) [`forfeitMatch`](#u-fcdc1b9a9a) |
| <a id="u-f21745237f"></a>L204–208 | 函数 | `async respond(conn, session, saved, events, last, now)` | 拼好这一步的响应，连同它一起把局面存回去，供重发时原样返回。 | → [`viewOf`](#u-08ae0e58fc) [`balanceOf`](#u-bfa149142b) [`saveMatch`](#u-47c36c3f08)<br>← [`moveMatch`](#u-4ff8847a1a) [`forfeitMatch`](#u-fcdc1b9a9a) |
| <a id="u-4ff8847a1a"></a>L211–224 | 函数 | `async moveMatch(session, body, now = nowSec())` | `/api/duel/move`：走一步，turn 对不上报错；下满时结算。同一步重发返回同样的结果。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`openSaved`](#u-5fc2841c96) [`HttpError`](#u-3d8d4af116) [`takeTurn`](#u-0e319f86dd) [`isFull`](#u-86643b38fa) …+3 |
| <a id="u-821264ed8d"></a>L213–223 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 走一步的事务：认重发、核对步数、落子、下满时结算、存档。 |  |
| <a id="u-88064d2db5"></a>L214 | 函数 | 　↳ `same(last)` | 这次请求和上次走的那一步完全一样，说明是重发。 | ← [`openSaved`](#u-5fc2841c96) |
| <a id="u-fcdc1b9a9a"></a>L227–234 | 函数 | `async forfeitMatch(session, body, now = nowSec())` | `/api/duel/forfeit`：认输，按输一局结算；重发返回同样的结果。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`openSaved`](#u-5fc2841c96) [`finish`](#u-546f966a23) [`respond`](#u-f21745237f) |
| <a id="u-1013162ca0"></a>L228–233 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 认输的事务：认重发、按输结算、存档。 |  |
| <a id="u-2ecbf6d05f"></a>L229 | 回调 | 　↳ `openSaved(conn) callback(last)` | （内联小回调） |  |
| <a id="u-ef8eff253d"></a>L237–251 | 函数 | `async duelSummary(session, now = nowSec())` | 玩法列表上的一行字和要不要提醒：先提残局，再提上赛季奖励，否则是本周击败几位。不建存档。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`weekKey`](#u-28d27eeb57) [`beatenThisWeek`](#u-fa8153f5e6)<br>← [`duelSummary`](#u-3f2eff0036) |
| <a id="u-d143fb8b8e"></a>L238–250 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 一次查出对弈存档和残局标记，算出那一行字。 |  |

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
| <a id="u-dbbfe98bc1"></a>L78 | 函数 | `duelCard(key)` | 按键取对弈牌，没有返回 null。 | ← [`buildDeck`](#u-98bd2a17d4) [`checkDeck`](#u-cbb0d4bb45) [`deckAround`](#u-bbef744951) [`SPARRING_IDS`](#u-cf3b5438d8) [`handCard`](#u-0049afc4a0) [`costOf`](#u-ac106d019d) …+4 |
| <a id="u-56af3282e0"></a>L79 | 函数 | `allDuelCards()` | 全部对弈牌的数组。 | ← [`pool`](#u-7c74e246cd) [`cardsPayload`](#u-aee4b65433) [`LEADS`](#u-f4ecfdd95f) [`cards`](10-deploy-meta.md#u-efc0b304c2) [`randomMatch`](10-deploy-meta.md#u-e7f814e67a) [`test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')`](10-deploy-meta.md#u-6309b80eb8) …+1 |
| <a id="u-ac106d019d"></a>L80 | 函数 | `costOf(keys)` | 几张牌的费用之和。 | → [`duelCard`](#u-dbbfe98bc1)<br>← [`arenaOffers`](#u-e04bd705fe) [`checkDeck`](#u-cbb0d4bb45) [`decksView`](#u-3d3eac1cf9) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-6fe28e62fc) [`test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')`](10-deploy-meta.md#u-6309b80eb8) [`keepers`](10-deploy-meta.md#u-5423721072) |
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
| <a id="u-69fee9ca9a"></a>L51 | 函数 | `sideToMove(table)` | 现在轮到哪一方，下满返回 -1。 | ← [`chooseMove`](#u-5c10ba3a98) [`foeTurn`](#u-545e6e6f39) [`isFull`](#u-86643b38fa) [`viewOf`](#u-08ae0e58fc) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) …+2 |
| <a id="u-b5344cd656"></a>L53 | const | `NO_BOOST` | 没有共鸣和地形时共用的全零加成，省掉重复计算。 |  |
| <a id="u-732a256bc4"></a>L55–66 | 函数 | `boostsOf(table)` | 算每枚棋子四边的加成：地形对上职业 +1、对不上 -1，共鸣按盘上其他同阵营棋子数加。 | ← [`shapeScore`](#u-75ebe85713) [`place`](#u-4a21f79e12) [`viewOf`](#u-08ae0e58fc) [`edgesAt`](#u-b84c276956) [`settle`](#u-dde1881174) [`test('共鸣：双方的同阵营都算，自己不算，落子后马上生效，最高到 10')`](10-deploy-meta.md#u-e01e430b94) |
| <a id="u-8b4cb19e40"></a>L57–65 | 回调 | ↳ `table.cells.map(fn) callback(piece, cell)` | 算一枚棋子的加成，空格是 0。 |  |
| <a id="u-9ae4b59566"></a>L68 | 函数 | `clamp(value)` | 把点数限制在 1–10。 | ← [`edgesAt`](#u-b84c276956) [`contactsOf`](#u-1ca3dafcd9) |
| <a id="u-b84c276956"></a>L69–71 | 函数 | `edgesAt(table, cell, boosts = boostsOf(table))` | 一格棋子加成后的四边点数。 | → [`boostsOf`](#u-732a256bc4) [`clamp`](#u-9ae4b59566)<br>← [`place`](#u-4a21f79e12) [`viewOf`](#u-08ae0e58fc) [`test('共鸣：双方的同阵营都算，自己不算，落子后马上生效，最高到 10')`](10-deploy-meta.md#u-e01e430b94) [`test('地形：对应职业 +1，其他职业 -1，最低到 1；没有这条规约时标记不起作用')`](10-deploy-meta.md#u-d98c69cf1c) |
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
| <a id="u-23c6a52e94"></a>L132–139 | 函数 | `playCard(table, side, slot, cell)` | 把一张手牌放到格子上，手数加一；翻到了子就记下这一方最后翻子，返回翻面批次。 | → [`settle`](#u-dde1881174)<br>← [`tryMove`](#u-b8fe123946) [`place`](#u-4a21f79e12) [`drop`](10-deploy-meta.md#u-0069a87e81) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) [`test('电脑：每档都走得合法，盖着的牌只当中等牌想，单步不拖')`](10-deploy-meta.md#u-bb75c91ed4) …+2 |
| <a id="u-dd13356da7"></a>L142–150 | 函数 | `undoCard(table, side, slot, cell, waves, lastFlip)` | 撤回刚才那一步：翻过的还回去，牌回到手里，手数和最后翻子的记录都还原。 | ← [`tryMove`](#u-b8fe123946) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) |
| <a id="u-1c1e4f1053"></a>L153–157 | 函数 | `scoreOf(table)` | 双方各有几张：盘面加手里剩下的。 | ← [`evaluate`](#u-b070f5bdee) [`outcomeOf`](#u-5d1eb2ba40) [`scoreView`](#u-39fd3cedf4) [`winnerOf`](#u-6f80a88aba) [`test('连锁：同数翻来的棋子接着按普通规则翻旁边的，一轮一轮往外')`](10-deploy-meta.md#u-ecb2dd997a) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) …+3 |
| <a id="u-4feb1c0464"></a>L154 | 回调 | ↳ `table.hands.map(fn) callback(hand)` | （内联小回调） |  |
| <a id="u-6f80a88aba"></a>L160–163 | 函数 | `winnerOf(table)` | 下满后哪一方赢：张数多的赢，一样多时是最后翻子的一方。 | → [`scoreOf`](#u-1c1e4f1053)<br>← [`outcomeOf`](#u-5d1eb2ba40) [`test('胜负：张数多的赢；一样多时最后翻子的一方赢')`](10-deploy-meta.md#u-edb21b5a14) [`test('最后翻子：开局算先手的，翻到子才换手，没翻到不变')`](10-deploy-meta.md#u-c4d2a6e2cc) [`test('最后一手追成平分：翻子的一方赢')`](10-deploy-meta.md#u-fbc10c3e78) [`duel`](10-deploy-meta.md#u-97370efab4) |

### `app/duel/seed.js` <a id="f-8755817912"></a>

> 由字符串推出的固定随机数，以及随机取一个和打乱数组。

- 类型 js · 31 行 · 907 字节 · blob `0482e492d4` · 解析：acorn (module) · 索引单元 6
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/builder.js`](#f-0b847ac357)、[`app/duel/keepers.js`](#f-76e8e363b9)、[`app/duel/match.js`](#f-722e6539c4)、[`app/duel/points.js`](#f-5132f7d3b1)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)

**导出**：[`seededRandom`](#u-a207a44440)、[`pick`](#u-828034bebf)、[`shuffled`](#u-c3c94d6637)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b2ce3d5c94"></a>L1 | 注释 | `* 由字符串推出的固定随机数：点数表、今日对局和赛季规约每次算出来都一样。` |  |  |
| <a id="u-5fd619143e"></a>L3–9 | 函数 | `hash(text)` | 把字符串换成 32 位整数，当随机数种子。 | ← [`seededRandom`](#u-a207a44440) |
| <a id="u-a207a44440"></a>L12–20 | 函数 | `seededRandom(text)` | 由字符串得到固定的随机数函数，用法同 `Math.random`。 | → [`hash`](#u-5fd619143e)<br>← [`todayMatch`](#u-438fe6214e) [`seasonRules`](#u-1047717078) [`sparringPartner`](#u-b9fa904df7) [`edgesOf`](#u-2b410256fc) [`test('陪练和随机牌组都合规，费用基本用满')`](10-deploy-meta.md#u-6fe28e62fc) [`test('撤回一步后局面和原来一模一样')`](10-deploy-meta.md#u-bb808ddcd6) …+2 |
| <a id="u-dbf12a4062"></a>L14–19 | 回调 | ↳ `(returned fn)()` | 生成下一个伪随机数并推进内部状态。 |  |
| <a id="u-828034bebf"></a>L22 | 函数 | `pick(list, rand)` | 从数组里随机取一个。 | ← [`drawRules`](#u-7aba18af9e) [`todayMatch`](#u-438fe6214e) [`weightsOf`](#u-cc652214eb) [`costs`](10-deploy-meta.md#u-dff3598ef6) [`make`](10-deploy-meta.md#u-d3c36e4d4a) |
| <a id="u-c3c94d6637"></a>L24–31 | 函数 | `shuffled(list, rand)` | 返回打乱顺序的新数组，不改原数组。 | ← [`drawOffers`](#u-2eeff66d7b) [`buildDeck`](#u-98bd2a17d4) [`coverSlots`](#u-16525b65db) [`openMatch`](#u-1fa4be4925) [`randomMatch`](10-deploy-meta.md#u-e7f814e67a) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) …+3 |

### `app/duel/store.js` <a id="f-0b95c1e1bc"></a>

> 九宫对弈的存取：每人一行的存档、最近一局、每周一换赛季。

- 类型 js · 80 行 · 3,705 字节 · blob `e4ab46ed2c` · 解析：acorn (module) · 索引单元 9
- 被引用：[`app/duel/play.js`](#f-104ee3933e)
- 引用：[`app/duel/values.js`](#f-04ba689abb)、[`app/market.js`](#f-e2b32bc91f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-28c90b9ba8"></a>L5 | `../market.js` | `weekKey` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-5a92cdd88f"></a>L6 | `./values.js` | `ARENA, DECK_SLOTS` | [`app/duel/values.js`](#f-04ba689abb) |

**导出**：[`loadPlayer`](#u-6d474d3766)、[`savePlayer`](#u-fb37a97010)、[`loadMatch`](#u-2ce8ebef7f)、[`saveMatch`](#u-47c36c3f08)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a34936cc4b"></a>L9–19 | 函数 | `async rollSeason(conn, week)` | 把还停在旧赛季的人一起换到新赛季：积分向 1000 收一半，清掉战绩、守阵胜负和对手，打过的人记下待领奖励。 | ← [`loadPlayer`](#u-6d474d3766) |
| <a id="u-0628e8ebea"></a>L21–30 | 函数 | `readPlayer(row)` | 把数据库里的一行还原成对象：三套牌组补齐、守擂进度和擂台数据解析好。 | ← [`loadPlayer`](#u-6d474d3766) |
| <a id="u-df033c72a6"></a>L26 | 回调 | ↳ `Array.from({ length: DECK_SLOTS }) callback(_, slot)` | （内联小回调） |  |
| <a id="u-6d474d3766"></a>L33–42 | 函数 | `async loadPlayer(conn, playerId, now)` | 先换赛季，没有存档就建一行，再读出玩家的对弈存档。 | → [`weekKey`](#u-28d27eeb57) [`rollSeason`](#u-a34936cc4b) [`readPlayer`](#u-0628e8ebea)<br>← [`duelHome`](#u-d84ff2caee) [`withPlayer`](#u-bb99e43821) [`startMatch`](#u-d893a156fb) [`finish`](#u-546f966a23) |
| <a id="u-fb37a97010"></a>L44–56 | 函数 | `async savePlayer(conn, row)` | 把玩家的对弈存档写回去，不含赛季字段。 | ← [`withPlayer`](#u-bb99e43821) [`startMatch`](#u-d893a156fb) [`finish`](#u-546f966a23) |
| <a id="u-2ce8ebef7f"></a>L59–68 | 函数 | `async loadMatch(conn, playerId)` | 读最近一局：局面、上次请求和响应、开局编号，没有返回 null。 | ← [`duelHome`](#u-d84ff2caee) [`startMatch`](#u-d893a156fb) [`currentMatch`](#u-b6635977b9) [`openSaved`](#u-5fc2841c96) |
| <a id="u-47c36c3f08"></a>L71–80 | 函数 | `async saveMatch(conn, playerId, { match, last, requestId, requestHash }, now)` | 存最近一局，每人只有一行，新开的局会盖掉旧的。 | ← [`startMatch`](#u-d893a156fb) [`respond`](#u-f21745237f) |

### `app/duel/values.js` <a id="f-04ba689abb"></a>

> 九宫对弈的全部数值：费用、点数、借用牌、奖励、擂台积分。

- 类型 js · 73 行 · 2,112 字节 · blob `a3451f8698` · 解析：acorn (module) · 索引单元 13
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/builder.js`](#f-0b847ac357)、[`app/duel/decks.js`](#f-f0cabccdfd)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/duel/play.js`](#f-104ee3933e)、[`app/duel/points.js`](#f-5132f7d3b1)、[`app/duel/store.js`](#f-0b95c1e1bc)、[`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870)、[`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)

**导出**：[`HAND_SIZE`](#u-60462d2dc7)、[`DECK_SLOTS`](#u-b855b1b6f2)、[`BUDGET`](#u-15e1279cb8)、[`COSTS`](#u-bcc20d541c)、[`TOTALS`](#u-fbd8c9e92e)、[`STAGE_BONUS`](#u-8322a13cff)、[`LOAN_KEYS`](#u-2acb7c8f4f)、[`REWARDS`](#u-cd67266cb8)、[`ARENA`](#u-61c404e3c6)、[`defenseLevel`](#u-d1ef760905)、[`seasonCoins`](#u-7724294c5e)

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
| <a id="u-d1ef760905"></a>L71 | 函数 | `defenseLevel(points)` | 守阵由电脑代打的水平，由守方积分决定。 | ← [`pickRival`](#u-dda4314f3a) |
| <a id="u-7724294c5e"></a>L73 | 函数 | `seasonCoins(points)` | 按积分查上赛季结算发多少缘元。 | ← [`seasonPrize`](#u-75db02575d) |
| <a id="u-f5db0948d1"></a>L73 | 回调 | ↳ `REWARDS.season.find(fn) callback(tier)` | （与所在语句同范围，说明见其上级） |  |

### `app/errors.js` <a id="f-e9332ddcda"></a>

> 只定义并导出 `HttpError`：一个带 HTTP 状态码 `status` 的 `Error` 子类，是后端表达「可预期的业务错误」的唯一方式。`auth.js`、`draw.js`、`showcase.js`、`limits.js`、`server.js` 抛出它，`server.js` 的 `setErrorHandler` 把它转成对应状态码和 `{ error: message }` 的 JSON 响应。

- 类型 js · 7 行 · 153 字节 · blob `dc5fd63b2d` · 解析：acorn (module) · 索引单元 2
- 被引用：[`app/auth.js`](#f-e8a50a699f)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/decks.js`](#f-f0cabccdfd)、[`app/duel/match.js`](#f-722e6539c4)、[`app/duel/play.js`](#f-104ee3933e)、[`app/farm.js`](#f-91f4013c4d)、[`app/idempotent.js`](#f-3d5222ed76)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/recycle.js`](#f-1979374fe1)、[`app/release.js`](#f-39429b437c)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/welfare.js`](#f-3d3e3342a2)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

**导出**：[`HttpError`](#u-3d8d4af116)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3d8d4af116"></a>L1–7 | 类 | `class HttpError extends Error` | 带 HTTP 状态码的业务错误类，继承 `Error`，实例上有 `name = 'HttpError'`、`status` 和面向玩家的中文 `message`。业务模块用它表达 400/401/404/409/412/429/500/501 等可预期错误，`server.js` 的 `setErrorHandler` 靠 `instanceof HttpError` 识别并回 `{ error: message }`；`limits.js` 还会在实例上额外挂一个 `retryAfter` 属性。 | ← [`checkPlayerHeader`](#u-16cbbbcbb3) [`requireSession`](#u-c8483a0a2f) [`createGuest`](#u-ac08392931) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`deleteGuestAccount`](#u-e75bc83637) …+52 |
| <a id="u-0e18a6425c"></a>L2–6 | 方法 | ↳ `HttpError.constructor(status, message)` | 构造函数：`message` 交给 `Error`，把 `name` 设为 `'HttpError'`，把 `status` 存到 `this.status`。不校验 `status` 的取值范围，传什么就作为响应状态码使用。 |  |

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
| <a id="u-f55bd1dad9"></a>L191–202 | 函数 | `async load(conn, playerId, now)` | 读出玩家存档（不存在抛 404），整理农庄、把 `balance` 临时放进 `farm.yuan`，用 `E.tick` 推进到 `now`；返回带显示名、头像、事件和是否有变化的对象，本身不写库。 | → [`HttpError`](#u-3d8d4af116) [`profileOf`](#u-68fed1d0e2) [`normalizeFarm`](#u-be26110e8c) [`ownerLabel`](#u-3b320a2c77)<br>← [`getFarmState`](#u-26af5c88f9) [`farmAction`](#u-0c3eaa7253) [`getFarmSocial`](#u-425f2238e6) [`sendFriendRequest`](#u-f0d1ce2e66) [`respondFriendRequest`](#u-e9ad8e93d9) [`removeFriend`](#u-7554ef5ee7) …+3 |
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
| <a id="u-b19b2652f7"></a>L389–392 | 函数 | ↳ `async people(sql, params)` | 按给出的 `FROM` 语句查一批玩家，转成编号、显示名和头像。 | → [`profileColumns`](#u-da4d0cddf4) [`ownerLabel`](#u-3b320a2c77)<br>← [`socialOf`](#u-9f03314dd9) |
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
| <a id="u-253fec0ca5"></a>L459–476 | 函数 | `visitView(game, viewer)` | 给来访好友看的农庄：主人的名字和头像、各项等级、每块地的作物和访客名字；不带库存、缘元和收件箱，也不透露其他访客的编号。 | → [`productName`](#u-73c203dfd6) [`ownerLabel`](#u-3b320a2c77) [`sum`](#u-46f9118e56)<br>← [`visitFarm`](#u-50cf7c1192) [`stealFarm`](#u-5317242903) |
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

> 进程内的固定窗口限流器，导出 `checkRate`，按「桶名 + 客户端 IP」在内存 `Map` 里计数，超限抛 `HttpError(429)`。只被 `server.js` 的 `/api/login`、`/api/register`、`/api/reset_password` 三个路由调用；计数不落库、重启即清零，且假定只有一个 API 进程（源码注释说明扩容时应改用 Redis）。

- 类型 js · 30 行 · 992 字节 · blob `302924776c` · 解析：acorn (module) · 索引单元 3
- 被引用：[`app/duel/index.js`](#f-12e541d2b8)、[`app/play/routes.js`](#f-d25a189084)、[`app/server.js`](#f-75230ab44c)
- 引用：[`app/errors.js`](#f-e9332ddcda)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-874461ab15"></a>L1 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |

**导出**：[`checkRate`](#u-53478323f0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-80e9a3265e"></a>L3 | const | `buckets` | 限流计数表：键为 `<桶名>:<客户端 IP>`，值为 `{ count, resetAt }`（`resetAt` 是窗口结束的 Unix 秒）。纯内存、模块私有，进程重启即清空，只被 `checkRate` 读写。 |  |
| <a id="u-53478323f0"></a>L10–30 | 函数 | `checkRate(req, bucketName, limit, windowSec)` | 固定窗口限流：客户端标识取 `req.ip`（开启 `trustProxy` 时来自代理头），其次 `x-real-ip` 头，否则为 `unknown`；每次调用给桶 `<bucketName>:<客户端>` 的计数加 1，窗口过期（`resetAt <= now`）则重开一个 `windowSec` 秒的新窗口。计数超过 `limit` 时抛 `HttpError(429, '操作太频繁，请稍后重试。')` 并附带 `retryAfter`（距窗口结束的秒数，由错误处理器写成 `Retry-After` 响应头）；超限后的请求仍会累加计数但不会延长窗口。当 `buckets` 超过 5000 项时顺带清理所有已过期的桶。被 `/api/login`、`/api/register`、`/api/reset_password` 分别以桶名 `login`、`register`、`reset` 调用。 | → [`HttpError`](#u-3d8d4af116)<br>← [`duelCall`](#u-97ef956395) [`registerPlay`](#u-f42aee4679) [`app.post('/api/guest')`](#u-990e2b2fa5) [`app.post('/api/profile')`](#u-4ce7af40ae) [`app.post('/api/market_open')`](#u-a223e311b3) [`app.post('/api/market_spot')`](#u-662defd899) …+5 |

### `app/maintenance.js` <a id="f-c4bfdd8fc2"></a>

> 定期清理：过期的会话、用过或过期的找回码、七天前的抽卡去重记录、45 天前的玩法发奖次数。由 `app/server.js` 启动和停止。

- 类型 js · 31 行 · 1,390 字节 · blob `1254e70d52` · 解析：acorn (module) · 索引单元 10
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/server.js`](#f-75230ab44c)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8d7c2c3dea"></a>L1 | `./db.js` | `query` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-d31b638b96"></a>L2 | `./util.js` | `nowSec` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`runMaintenance`](#u-28387ee79e)、[`startMaintenance`](#u-deaef2903a)、[`stopMaintenance`](#u-14287062e9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-30f219211d"></a>L4 | const | `EVERY_MS` | 清理间隔，半小时。 |  |
| <a id="u-637ddf9db5"></a>L5 | const | `REWARDS_KEEP` | 玩法发奖次数保留 45 天，更早的按天、按周记录会被清掉。 |  |
| <a id="u-6060b718b4"></a>L6 | let | `timer` | 定时清理的计时器，停服时清掉。 |  |
| <a id="u-28387ee79e"></a>L13–18 | 函数 | `async runMaintenance(now = nowSec())` | 清掉过期的会话、用过或过期的找回码、七天前的抽卡去重记录，以及 45 天前的玩法发奖次数（`period` 是 `once` 的一直留着）；不碰玩家存档。 | → [`nowSec`](#u-7ef54d3d0b) [`query`](#u-6b241a7273)<br>← [`run`](#u-4ea8994265) |
| <a id="u-deaef2903a"></a>L21–26 | 函数 | `async startMaintenance(log)` | 启动时先清一次，再每半小时清一次；计时器不会拦着进程退出。 | → [`run`](#u-4ea8994265)<br>← [`try`](#u-b66c0b0cd5) |
| <a id="u-4ea8994265"></a>L22 | 函数 | ↳ `run()` | 执行一次清理，失败只记警告，不影响服务。 | → [`runMaintenance`](#u-28387ee79e)<br>← [`startMaintenance`](#u-deaef2903a) |
| <a id="u-f8c8e5aacc"></a>L22 | 回调 | 　↳ `runMaintenance().catch(fn) callback(error)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-14287062e9"></a>L28–31 | 函数 | `stopMaintenance()` | 停掉定时清理，由 `app/server.js` 的 `shutdown` 调用。 | ← [`shutdown`](#u-8d18963c0c) |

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
- 被引用：[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/duel/play.js`](#f-104ee3933e)、[`app/duel/store.js`](#f-0b95c1e1bc)、[`app/server.js`](#f-75230ab44c)、[`app/welfare.js`](#f-3d3e3342a2)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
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
| <a id="u-28d27eeb57"></a>L179–182 | 函数 | `weekKey(time)` | 返回所在周的周一日期（北京时间），作为周榜的键。 | → [`dayStringShanghai`](#u-c34320818e)<br>← [`duelHome`](#u-d84ff2caee) [`rewardOf`](#u-80bfc6efa0) [`finish`](#u-546f966a23) [`duelSummary`](#u-ef8eff253d) [`loadPlayer`](#u-6d474d3766) [`initMarket`](#u-e8400d3fae) …+5 |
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
| <a id="u-c2a22caf3c"></a>L258–270 | 函数 | `async startMarket(log)` | 服务启动时调用：初始化后开始行情循环。`config.marketEnabled` 为假时不启动，股市接口会返回 503。 | → [`initMarket`](#u-e8400d3fae)<br>← [`try`](#u-b66c0b0cd5) |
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
| <a id="u-4a6c293a87"></a>L392–395 | 函数 | `async nameOf(conn, playerId)` | 在当前事务里查玩家的昵称，返回对外显示名（没有昵称时是 `PASS-XXXX`），供爆仓快讯使用。 | → [`profileColumns`](#u-da4d0cddf4) [`ownerLabel`](#u-3b320a2c77)<br>← [`processPositions`](#u-f0e7e42518) |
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
| <a id="u-d351da34b9"></a>L583–640 | 函数 | `async openPosition(session, body = {})` | 处理杠杆下单：校验参数，扣保证金，按最高赔付锁定资金池，写入 `pending` 持仓等下一跳成交。以玩家和 `request_id` 去重，手续费率与抽成按下单时的盯盘等级固定。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) …+10<br>← [`app.post('/api/market_open')`](#u-a223e311b3) |
| <a id="u-cf7a102b65"></a>L597–639 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `openPosition` 的事务体：先按请求编号去重，再检查持仓数、余额和资金池容量，扣款、锁定赔付并写入挂单。 |  |
| <a id="u-222f671abb"></a>L642–646 | 函数 | `async ownActivePosition(conn, playerId, id)` | 按编号取属于该玩家的持仓，不存在或不属于本人时抛 404。 | → [`HttpError`](#u-3d8d4af116)<br>← [`closePosition`](#u-f2f544da16) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-f2f544da16"></a>L649–658 | 函数 | `async closePosition(session, body = {})` | 登记平仓申请，由下一跳成交；已了结的持仓重复提交无副作用。 | → [`requireMarket`](#u-0d7d1a6f53) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb)<br>← [`app.post('/api/market_close')`](#u-45261f4700) |
| <a id="u-75818426f6"></a>L651–657 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `closePosition` 的事务体：确认归属后把未了结持仓标记为待平仓。 |  |
| <a id="u-96cafb58a8"></a>L661–672 | 函数 | `async protectPosition(session, body = {})` | 修改或取消未了结持仓的止盈止损价。 | → [`requireMarket`](#u-0d7d1a6f53) [`optionalPrice`](#u-13ca09dc65) [`withTransaction`](#u-a1db5820a4) [`ownActivePosition`](#u-222f671abb) [`HttpError`](#u-3d8d4af116) [`checkProtection`](#u-aade3d4dfc)<br>← [`app.post('/api/market_protect')`](#u-523bebf58a) |
| <a id="u-222002b26c"></a>L665–671 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `protectPosition` 的事务体：确认归属且未了结，校验价格方向后更新止盈止损。 |  |
| <a id="u-fcb62c32c2"></a>L678–732 | 函数 | `async tradeSpot(session, body = {})` | 囤股买卖入口：买入按缘元金额立即扣款并锁定赔付，卖出按持股百分比登记，都等下一跳成交。以玩家和 `request_id` 去重，同一标的同时只允许一笔未成交订单。 | → [`requireMarket`](#u-0d7d1a6f53) [`requireRequestId`](#u-2f35ab6fd5) [`defOf`](#u-0b379ad887) [`HttpError`](#u-3d8d4af116) [`withTransaction`](#u-a1db5820a4) [`readBalance`](#u-8e3ec56312) …+8<br>← [`app.post('/api/market_spot')`](#u-662defd899) |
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
| <a id="u-ec307bbbea"></a>L866–943 | 函数 | `async marketSnapshot(session, body = {})` | 行情页主接口：`trends` 为真时附带全部标的的当日走势；一次返回报价、K 线、复盘标记、杠杆持仓、囤股、待成交订单、合并历史、战绩与当前费率、快讯、NPC、财报夜、宏观和下单规则。不返回剧本内容、盯盘等级和资金池账目。 | → [`requireMarket`](#u-0d7d1a6f53) [`defOf`](#u-0b379ad887) [`marketBars`](#u-0a050d4552) [`marketTrends`](#u-e1e2c18d3a) [`query`](#u-6b241a7273) [`crowdReader`](#u-4333dfeb37) …+10<br>← [`app.post('/api/market_snapshot')`](#u-d9656ade3d) |
| <a id="u-7e7f0b4ff2"></a>L889 | 函数 | ↳ `async execute(sql, params)` | 只读的连接替身，把 `query` 包装成事务连接的形状，让 `reserveRoom` 能在事务外复用。 | → [`query`](#u-6b241a7273) |
| <a id="u-2ff473368d"></a>L902–917 | 回调 | ↳ `SYMBOLS.map(fn) callback(def)` | `marketSnapshot` 对单个标的的报价转换：现价、当日涨跌、开盘价、成交量、当日高低价和散户做多占比（百分数）。 |  |
| <a id="u-eca5c1d18f"></a>L919 | 回调 | ↳ `held.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-3f45110cd2"></a>L921 | 回调 | ↳ `[...closed.map(positionView), ...sold.map(soldView)].sort(f…(a, b)` | （内联小回调） |  |
| <a id="u-cf9d24ef23"></a>L927 | 回调 | ↳ `M.earnings.leads.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-68c256220a"></a>L946–963 | 函数 | `async marketRank(session)` | 返回本周盈利榜和亏损榜各 10 人及自己的战绩，连同 `players` 表取昵称和头像编号，没取昵称的用 `ownerLabel` 匿名；只排名，不发奖励。 | → [`requireMarket`](#u-0d7d1a6f53) [`weekKey`](#u-28d27eeb57) [`nowSec`](#u-7ef54d3d0b) [`profileColumns`](#u-da4d0cddf4) [`query`](#u-6b241a7273) [`view`](#u-e0c23dbf06)<br>← [`app.post('/api/market_rank')`](#u-e8bc7163da) |
| <a id="u-e0c23dbf06"></a>L955–961 | 函数 | ↳ `view(row)` | `marketRank` 里把战绩行转换成榜单项：显示名、头像编号、盈亏、笔数和是否本人。 | → [`ownerLabel`](#u-3b320a2c77) [`toYuan`](#u-9bcac4d3ad)<br>← [`marketRank`](#u-68c256220a) |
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

> 两个新玩法共用的发奖记账：每个玩法每个周期最多发几次，次数按玩家和设备各记一份，注销游客重开也不能重复领。读写 `play_rewards` 表，由各玩法在自己的事务里调用。

- 类型 js · 58 行 · 2,361 字节 · blob `bc94cf55f4` · 解析：acorn (module) · 索引单元 8
- 被引用：[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/play.js`](#f-104ee3933e)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)

**导出**：[`rewardUsed`](#u-7437e8cd5c)、[`payReward`](#u-1fc9ed95b5)、[`balanceOf`](#u-bfa149142b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-33db8469d0"></a>L1–4 | 注释 | `* * 新玩法共用的发奖记账：每个玩法、每个周期最多发几次。 * 次数按玩家和设备各记一份，取大的…` |  |  |
| <a id="u-675168fb9c"></a>L6 | 函数 | `ownersOf(session)` | 一次登录对应的记账对象：`p:玩家编号`，有设备哈希时再加 `d:设备哈希`。 | ← [`rewardUsed`](#u-7437e8cd5c) [`payReward`](#u-1fc9ed95b5) |
| <a id="u-7437e8cd5c"></a>L9–20 | 函数 | `async rewardUsed(conn, session, mode, period)` | 查某个玩法在某个周期已经领了几次、多少缘元，玩家和设备两份里取大的。 | → [`ownersOf`](#u-675168fb9c)<br>← [`duelHome`](#u-d84ff2caee) [`payReward`](#u-1fc9ed95b5) |
| <a id="u-0e33ab6e10"></a>L13 | 回调 | ↳ `owners.map(fn) callback()` | （内联小回调） |  |
| <a id="u-87be962d53"></a>L17 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-9f148668ac"></a>L18 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-1fc9ed95b5"></a>L26–49 | 函数 | `async payReward(conn, session, { mode, period, coins, limit, now })` | 发一次奖：没超过 `limit` 次就给玩家和设备各记一次，并把缘元加进存档，返回到账数；次数用完或金额不是正数时返回 0。要在 `withTransaction` 里调用。 | → [`rewardUsed`](#u-7437e8cd5c) [`ownersOf`](#u-675168fb9c)<br>← [`claimSeason`](#u-227f0f611c) [`finish`](#u-546f966a23) |
| <a id="u-bfa149142b"></a>L52–58 | 函数 | `async balanceOf(conn, playerId)` | 从玩家存档里读当前缘元，发奖后一起返回给前端。 | ← [`duelHome`](#u-d84ff2caee) [`claimPrize`](#u-af4a5b6b76) [`startMatch`](#u-d893a156fb) [`respond`](#u-f21745237f) |

### `app/play/routes.js` <a id="f-d25a189084"></a>

> 两个新玩法共用的接口，目前只有首页「玩法」区的一行状态 `POST /api/play_summary`。对弈的摘要已接到 `SOURCES`，远征的做好后再接。

- 类型 js · 44 行 · 1,564 字节 · blob `569375b5d8` · 解析：acorn (module) · 索引单元 10
- 被引用：[`app/server.js`](#f-75230ab44c)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/limits.js`](#f-5a5c51a8c6)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9192d1297d"></a>L4 | `../auth.js` | `requireSession` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-7f695ce2c0"></a>L5 | `../duel/index.js` | `duelSummary` | [`app/duel/index.js`](#f-12e541d2b8) |
| <a id="u-b2f53eae63"></a>L6 | `../limits.js` | `checkRate` | [`app/limits.js`](#f-5a5c51a8c6) |

**导出**：[`playSummary`](#u-33c4db22be)、[`registerPlay`](#u-f42aee4679)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ab3de8b316"></a>L9–12 | const | `DEFAULTS` 键：`duel` `expedition` | 两个玩法的摘要还没有或者取不到时显示的话，都不带红点。 |  |
| <a id="u-941bf07097"></a>L18–21 | const | `SOURCES` 键：`duel` `expedition` | 每个玩法的摘要函数，收 `session`，返回 `{ line, hot }`；对弈已接上 `duelSummary`，远征还返回默认的话。 |  |
| <a id="u-40d0d4c890"></a>L20 | 函数 | ↳ `async SOURCES.expedition()` | 残响远征的摘要，暂时返回默认的话。 |  |
| <a id="u-33c4db22be"></a>L24–36 | 函数 | `async playSummary(session, { sources = SOURCES, log } = {})` | 同时取两个玩法的摘要，只留 `line` 和 `hot` 两个字段；一个出错只影响它自己，记一条警告并换成默认的话。 | → [`read`](#u-7f51a1b739)<br>← [`registerPlay`](#u-f42aee4679) |
| <a id="u-7f51a1b739"></a>L25–33 | 函数 | ↳ `async read(mode)` | 取一个玩法的摘要，没有文字时补默认的话，抛错时记日志并返回默认值。 | ← [`playSummary`](#u-33c4db22be) |
| <a id="u-f42aee4679"></a>L38–44 | 函数 | `registerPlay(app)` | 在 Fastify 实例上注册 `POST /api/play_summary`，由 `app/server.js` 调用。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`playSummary`](#u-33c4db22be)<br>← [`registerPlay(app)`](#u-01a14d9cf4) |
| <a id="u-72472f6dc9"></a>L39–43 | 回调 | ↳ `async app.post('/api/play_summary') callback(req)` | 要求已登录，每分钟限 240 次，返回两个玩法的摘要。 |  |

### `app/profile.js` <a id="f-cac0d9f37d"></a>

> 玩家资料：昵称和头像。昵称、头像编号存在存档的 `profile` 字段，图片存在 `avatars` 表。导出 `saveProfile`、`sendAvatar`、`clearProfile`，以及全站统一的显示名 `ownerLabel`、`profileOf` 和取资料的 SQL 片段 `profileColumns`，被 `server.js`、`showcase.js`、`market.js`、`farm.js`、`admin.js` 使用。

- 类型 js · 87 行 · 4,710 字节 · blob `57ec80f846` · 解析：acorn (module) · 索引单元 16
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/admin.js`](#f-fefad14ecf)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/farm.js`](#f-91f4013c4d)、[`app/market.js`](#f-e2b32bc91f)、[`app/server.js`](#f-75230ab44c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/db.js`](#f-c18ecdc614)、[`app/errors.js`](#f-e9332ddcda)、[`app/util.js`](#f-232b5e880d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8b75cc9fd3"></a>L7 | `./db.js` | `query, withTransaction` | [`app/db.js`](#f-c18ecdc614) |
| <a id="u-3e6d021d67"></a>L8 | `./errors.js` | `HttpError` | [`app/errors.js`](#f-e9332ddcda) |
| <a id="u-4565288721"></a>L9 | `./util.js` | `randomToken` | [`app/util.js`](#f-232b5e880d) |

**导出**：[`ownerLabel`](#u-3b320a2c77)、[`profileOf`](#u-68fed1d0e2)、[`profileColumns`](#u-da4d0cddf4)、[`saveProfile`](#u-065404bd39)、[`clearProfile`](#u-63e3433cb2)、[`sendAvatar`](#u-9b393dffc5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-83abaaf442"></a>L11 | const | `NICKNAME_MAX` | 昵称的字数上限（按字符算）；前端 `profile-edit.js` 里有同样的限制。 |  |
| <a id="u-044beaaef0"></a>L12 | const | `AVATAR_BYTES` | 头像图片的大小上限 200 KB，用来限制 Base64 文本的长度。 |  |
| <a id="u-105d1111c2"></a>L13 | const | `AVATAR_SIDE` | 头像边长允许的范围：64 到 512 像素。 |  |
| <a id="u-3b320a2c77"></a>L16–20 | 函数 | `ownerLabel(playerId, nickname = '')` | 生成对外显示的玩家名：有昵称就用昵称，否则取玩家编号的字母数字最后 4 位大写拼成 `PASS-XXXX`；编号为空时返回 `PASS-OWNER`。展示页、周榜、爆仓快讯和农庄好友共用。 | ← [`rivalOf`](#u-1c25de5d64) [`arenaRank`](#u-967aa255a8) [`load`](#u-f55bd1dad9) [`people`](#u-b19b2652f7) [`visitView`](#u-253fec0ca5) [`nameOf`](#u-4a6c293a87) …+3 |
| <a id="u-68fed1d0e2"></a>L22 | 函数 | `profileOf(state)` | 从存档取出 `{ nickname, avatar }`，缺的补空字符串；`avatar` 是图片的随机编号。 | ← [`load`](#u-f55bd1dad9) [`saveProfile`](#u-065404bd39) [`showcasePayload`](#u-04acfd3ac6) |
| <a id="u-da4d0cddf4"></a>L25 | 函数 | `profileColumns(alias)` | 返回一段 SQL 列表达式，从指定别名的 `players.state_json` 里取昵称和头像编号；别名只由代码写死，不接受外部输入。 | ← [`defenderSql`](#u-3a92161179) [`arenaRank`](#u-967aa255a8) [`people`](#u-b19b2652f7) [`nameOf`](#u-4a6c293a87) [`marketRank`](#u-68c256220a) |
| <a id="u-9eac466d46"></a>L28–35 | 函数 | `cleanNickname(raw)` | 整理昵称：非字符串报错；空白统一成单个空格，去掉控制、零宽、改变文字方向的字符和看不见的填充字符，再检查字数、是否只有空白、组合符号是否过多。返回空字符串表示不用昵称。 | → [`HttpError`](#u-3d8d4af116)<br>← [`saveProfile`](#u-065404bd39) |
| <a id="u-10987d38d7"></a>L38–47 | 函数 | `jpegSize(data)` | 从 JPEG 数据的分段里读出宽高；文件头不对或找不到尺寸段时返回 `null`。 | ← [`readAvatar`](#u-8a3c5b047d) |
| <a id="u-8a3c5b047d"></a>L50–56 | 函数 | `readAvatar(raw)` | 把上传的 Base64 解成图片数据；过大、不是 JPEG、不是正方形或边长超出 `AVATAR_SIDE` 都抛 400。 | → [`HttpError`](#u-3d8d4af116) [`jpegSize`](#u-10987d38d7)<br>← [`saveProfile`](#u-065404bd39) |
| <a id="u-065404bd39"></a>L59–78 | 函数 | `async saveProfile(session, body)` | `POST /api/profile` 的处理：改昵称和头像，没传的项不动，`avatar` 传 `null` 表示恢复默认。先校验输入，再在事务里写库，返回新的资料和显示名。 | → [`cleanNickname`](#u-9eac466d46) [`readAvatar`](#u-8a3c5b047d) [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`profileOf`](#u-68fed1d0e2) [`randomToken`](#u-809d558bb3) …+1<br>← [`clearProfile`](#u-63e3433cb2) [`app.post('/api/profile')`](#u-4ce7af40ae) |
| <a id="u-35dd47f767"></a>L62–77 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `saveProfile` 的事务体：读出现有资料，换头像时先删旧图再用新的随机编号插入 `avatars`，然后只更新存档的 `profile` 字段并把版本号加 1，不动余额等其他内容。 |  |
| <a id="u-63e3433cb2"></a>L81 | 函数 | `clearProfile(playerId)` | 清空一位玩家的昵称和头像，由命令行 `clear-profile` 调用。 | → [`saveProfile`](#u-065404bd39)<br>← [`try`](#u-64e9367b24) |
| <a id="u-9b393dffc5"></a>L83–87 | 函数 | `async sendAvatar(token, reply)` | 按随机编号取头像图片并以 JPEG 返回，允许浏览器长期缓存（换头像编号会变）；找不到抛 404。 | → [`query`](#u-6b241a7273) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/avatar/:token')`](#u-77cabbbc79) |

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
| <a id="u-18f97aa3fd"></a>L41–43 | 函数 | `async recycle(session, body)` | `POST /api/recycle` 的处理：用 `runIdempotent` 包住 `recycleFrom`，动作名 `recycle`，重发同一个编号不会多得缘元。 | → [`runIdempotent`](#u-6032346e3c) [`recycleFrom`](#u-a16d3ef3de)<br>← [`app.post('/api/recycle')`](#u-d7c5da9d43) |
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
| <a id="u-7ba1f01cee"></a>L24–29 | 函数 | `async releaseInfo()` | 返回给客户端的版本信息 `{ release }`，去掉了服务器上的路径；没发布时 `release` 为 `null`。 | → [`currentRelease`](#u-f1879ddc2a)<br>← [`app.get('/api/app_release')`](#u-9fe6983041) |
| <a id="u-94f33186a7"></a>L31–38 | 函数 | `async sendApk(reply)` | 把安装包作为附件发给浏览器或 APP；没发布时抛 404。 | → [`currentRelease`](#u-f1879ddc2a) [`HttpError`](#u-3d8d4af116)<br>← [`app.get('/api/app_download')`](#u-76ad92358b) |

### `app/server.js` <a id="f-75230ab44c"></a>

> 后端进程入口（`npm start`、systemd 的 `ark-game.service` 都执行 `node app/server.js`）：创建 Fastify 实例，装上自定义 JSON 解析器和统一响应头，声明全部 HTTP 路由（`GET /healthz`、`GET /api/catalog`、`GET /api/app_release`、`GET /api/app_download`、`GET /api/public_showcase/:player`、`GET /api/avatar/:token` 以及一组 `POST /api/*`），再注册 404/错误处理、`SIGINT`/`SIGTERM` 优雅退出，并用顶层 `await` 探测数据库后开始监听。路由处理器本身很薄：鉴权与账号委托 `auth.js`，抽卡委托 `draw.js`，回收重复卡委托 `recycle.js`，两个新玩法的首页摘要委托 `play/routes.js`，九宫对弈由 `duel/index.js` 的 `registerDuel` 自己注册，展示委托 `showcase.js`，模拟股市委托 `market.js`，农庄委托 `farm.js`，签到与低保委托 `welfare.js`，昵称与头像委托 `profile.js`，安装包委托 `release.js`，卡池目录委托 `catalog.js`，尚未实现的功能由 `stubs.js` 返回空数据或落到兜底的 501。线上由 nginx 把 `/_v024/minigames/pass/api/` 反向代理到本进程的 `/api/`，前端 `public/_v024/minigames/pass/app.js` 的 `api()` 是主要调用方。

- 类型 js · 385 行 · 12,610 字节 · blob `0c63fb5a80` · 解析：acorn (module) · 索引单元 132
- 被引用：[`app/dev.js`](#f-533c6ec596)、[`package.json`](10-deploy-meta.md#f-7030d0b2f7)、[`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7)
- 引用：[`app/auth.js`](#f-e8a50a699f)、[`app/catalog.js`](#f-46d4d69acf)、[`app/config.js`](#f-ac5176d362)、[`app/db.js`](#f-c18ecdc614)、[`app/draw.js`](#f-4d730287a9)、[`app/duel/index.js`](#f-12e541d2b8)、[`app/errors.js`](#f-e9332ddcda)、[`app/farm.js`](#f-91f4013c4d)、[`app/limits.js`](#f-5a5c51a8c6)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/play/routes.js`](#f-d25a189084)、[`app/profile.js`](#f-cac0d9f37d)、[`app/recycle.js`](#f-1979374fe1)、[`app/release.js`](#f-39429b437c)、[`app/showcase.js`](#f-0bc54b6e4c)、[`app/state.js`](#f-607e749407)、[`app/stubs.js`](#f-1b08db705e)、[`app/util.js`](#f-232b5e880d)、[`app/welfare.js`](#f-3d3e3342a2)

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
| <a id="u-8b8dab2c49"></a>L20 | `./maintenance.js` | `startMaintenance, stopMaintenance` | [`app/maintenance.js`](#f-c4bfdd8fc2) |
| <a id="u-0e38bb37bc"></a>L21–30 | `./market.js` | `closePosition, marketRank, marketSnapshot, openPosition, protectPosition, startMarket, stopMarket, tradeSpot` | [`app/market.js`](#f-e2b32bc91f) |
| <a id="u-9269c72b3c"></a>L31 | `./play/routes.js` | `registerPlay` | [`app/play/routes.js`](#f-d25a189084) |
| <a id="u-1c5bd165f5"></a>L32 | `./profile.js` | `saveProfile, sendAvatar` | [`app/profile.js`](#f-cac0d9f37d) |
| <a id="u-43962f53af"></a>L33 | `./recycle.js` | `recycle` | [`app/recycle.js`](#f-1979374fe1) |
| <a id="u-ee41af4e62"></a>L34 | `./release.js` | `releaseInfo, sendApk` | [`app/release.js`](#f-39429b437c) |
| <a id="u-637b790777"></a>L35 | `./showcase.js` | `getPublicShowcase, setShowcase` | [`app/showcase.js`](#f-0bc54b6e4c) |
| <a id="u-c399a9b1cd"></a>L36–48 | `./auth.js` | `checkPlayerHeader, clearSessionCookie, createGuest, deleteGuestAccount, getSessionDetailed, login, logout, registerAccount, requireSession, resetPassword, setSessionCookie` | [`app/auth.js`](#f-e8a50a699f) |
| <a id="u-d782feed2e"></a>L49 | `./state.js` | `applyDynamicState, parseState, publicState` | [`app/state.js`](#f-607e749407) |
| <a id="u-5c3a31b841"></a>L50–55 | `./stubs.js` | `broadcastsResponse, portfolioPulseResponse, serialLookupResponse, systemStockResponse` | [`app/stubs.js`](#f-1b08db705e) |
| <a id="u-e9c22e685c"></a>L56 | `./util.js` | `nowSec` | [`app/util.js`](#f-232b5e880d) |
| <a id="u-40dca4d522"></a>L57 | `./welfare.js` | `claimCheckin, claimRelief, welfareStatus` | [`app/welfare.js`](#f-3d3e3342a2) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6820a733cd"></a>L59–64 | const | `app` | 全局唯一的 Fastify 实例：日志级别取 `config.logLevel`，`trustProxy` 取 `config.trustProxy`（决定 `req.ip`/`req.protocol` 是否信任 nginx 转发头），请求体上限取 `config.bodyLimit`（默认 2 MiB，超出走 413）。`disableRequestLogging: true` 关掉了每个请求的自动访问日志，只保留代码里显式写的日志。 |  |
| <a id="u-44227da914"></a>L66 | 语句 | `app.removeAllContentTypeParsers()` | 移除 Fastify 内置的 `application/json` 和 `text/plain` 解析器，为下一句注册自定义 JSON 解析器让路。副作用是带请求体但 `Content-Type` 不是 JSON 的请求会得到 415，被错误处理器转成 `{ error: '请求格式错误。' }`。 |  |
| <a id="u-350759a0c3"></a>L67–78 | 语句 | `app.addContentTypeParser('application/json')` | 自定义 `application/json` 解析器（按字符串读入请求体）：空请求体或全是空白时解析为 `{}`，否则 `JSON.parse`；解析失败时把 `error.statusCode` 设为 400，最终由错误处理器返回 `{ error: '请求格式错误。' }`。它不保证结果是对象（合法的 `null`、数组也会通过），所以各路由都用 `req.body \|\| {}` 或 `req.body?.x` 取值。 |  |
| <a id="u-d51668f5dc"></a>L67–78 | 回调 | ↳ `app.addContentTypeParser('application/json') callback(req, body, done)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5ff93fcec0"></a>L80–84 | 语句 | `app.addHook('onSend')` | `onSend` 钩子：给每一个响应（包括错误和 404）加上 `Cache-Control: no-store`（头像这类已自己设了缓存头的除外） 和 `X-Content-Type-Options: nosniff`，响应体原样返回。 |  |
| <a id="u-eda73060b9"></a>L80–84 | 回调 | ↳ `async app.addHook('onSend') callback(req, reply, payload)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d439388d92"></a>L86–93 | 函数 | `stateForSession(session)` | 把会话行里的 `state_json` 解析成存档对象，再用 `applyDynamicState` 补上动态字段（`player`、`account.registered`、`account.email_hint`、`server_time`、`day`、`reset_at` 等，并删掉旧版托盘相关字段），经 `publicState` 去掉农庄存档后返回，入参是 `requireSession` 返回的会话行。只在内存里加工、不写库；仅被 `POST /api/state` 使用。 | → [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) [`nowSec`](#u-7ef54d3d0b)<br>← [`app.post('/api/state')`](#u-df06fffc04) |
| <a id="u-4adeb2821b"></a>L95 | 语句 | `app.get('/healthz')` | `GET /healthz`：存活探针，固定返回 `{ ok: true }`，不鉴权也不访问数据库。nginx 把站点根下的 `/healthz` 原样转发到这里。 |  |
| <a id="u-3538876d26"></a>L95 | 回调 | ↳ `async app.get('/healthz') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-df06fffc04"></a>L100–103 | 语句 | `app.post('/api/state')` | `POST /api/state`：要求有效会话（否则 `requireSession` 抛 401；`X-RI-Player` 头与会话玩家不一致时抛 412），返回 `stateForSession` 加工后的完整存档 JSON。它不会再为匿名访客自动创建游客存档。前端 `loadSession()`、`refreshState()` 以及绑定账号后的刷新都调用它。 | → [`requireSession`](#u-c8483a0a2f) [`stateForSession`](#u-d439388d92) |
| <a id="u-463cd6f4cf"></a>L100–103 | 回调 | ↳ `async app.post('/api/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-990e2b2fa5"></a>L105–115 | 语句 | `app.post('/api/guest')` | `POST /api/guest`：显式的游客入口，按 IP 限流后调用 `createGuest(req)`——缺少合法的 `X-RI-Device` 头时抛 400；同一设备已有未绑定账号的游客存档则复用，否则新建 `players`、`guest_devices` 记录——并总是新建一条 `sessions` 记录。随后用 `setSessionCookie` 写入会话 Cookie，返回经 `applyDynamicState` 加工、`publicState` 去掉农庄的存档（`email` 为 `null`），另带 `resumed` 和 `starter` 供前端提示。前端「游客进入」和入口页注册流程（先建游客再调 `/api/register`）都会调用。 | → [`checkRate`](#u-53478323f0) [`createGuest`](#u-ac08392931) [`setSessionCookie`](#u-2212628467) [`parseState`](#u-dd31a95096) [`publicState`](#u-081bed2479) [`applyDynamicState`](#u-7b55c6c3a8) …+1 |
| <a id="u-b3595d3d47"></a>L105–115 | 回调 | ↳ `async app.post('/api/guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4ce7af40ae"></a>L118–122 | 语句 | `app.post('/api/profile')` | `POST /api/profile`：登录后修改昵称和头像，10 分钟最多 30 次，交给 `saveProfile`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`saveProfile`](#u-065404bd39) |
| <a id="u-07d797942a"></a>L118–122 | 回调 | ↳ `async app.post('/api/profile') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-77cabbbc79"></a>L123 | 语句 | `app.get('/api/avatar/:token')` | `GET /api/avatar/:token`：按随机编号返回头像图片，不需要登录。 | → [`sendAvatar`](#u-9b393dffc5) |
| <a id="u-aad25c0b9d"></a>L123 | 回调 | ↳ `app.get('/api/avatar/:token') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fa36aa397d"></a>L128–139 | 语句 | `app.post('/api/quotes')` | `POST /api/quotes`：要求有效会话；请求体 `series` 必须是非负整数，否则 400「参数错误。」，期数不存在则 400「期数不存在。」（`0` 表示全部期）。由于市场功能未实现，对该期每个卡牌 key 都返回空报价 `{ trend: [], count: 0, low: null }`，整体为 `{ series, server_time, quotes }`。这是为旧版落地页会话探测和行情页保留的接口，当前仓库里的前端 `app.js` 没有调用它。 | → [`requireSession`](#u-c8483a0a2f) [`HttpError`](#u-3d8d4af116) [`quoteKeysForSeries`](#u-5a298ca57c) [`nowSec`](#u-7ef54d3d0b) |
| <a id="u-d9ae849c12"></a>L128–139 | 回调 | ↳ `async app.post('/api/quotes') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a68697693a"></a>L141 | 语句 | `app.get('/api/catalog')` | `GET /api/catalog`：无需登录，返回 `getCatalogPayload()` 的 `{ tiers, issues, cards }`（四档品质、各期卡牌 key 列表、全部卡牌元数据）。前端 `loadCatalog()` 和设计脚本 `design/card3d-all/build-cards.mjs` 都从这里取卡池资料。 | → [`getCatalogPayload`](#u-07c75f3369) |
| <a id="u-06ae4658f1"></a>L141 | 回调 | ↳ `async app.get('/api/catalog') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9fe6983041"></a>L144 | 语句 | `app.get('/api/app_release')` | `GET /api/app_release`：查当前发布的安卓版本，不需要登录。由前端 `update.js` 调用。 | → [`releaseInfo`](#u-7ba1f01cee) |
| <a id="u-d78e41c81c"></a>L144 | 回调 | ↳ `async app.get('/api/app_release') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-76ad92358b"></a>L145 | 语句 | `app.get('/api/app_download')` | `GET /api/app_download`：下载安卓安装包，不需要登录。网页上的下载入口和 APP 的 `Updater` 都用它。 | → [`sendApk`](#u-94f33186a7) |
| <a id="u-fa7b99b363"></a>L145 | 回调 | ↳ `async app.get('/api/app_download') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9d66bf3318"></a>L147–150 | 语句 | `app.post('/api/draw')` | `POST /api/draw`：要求有效会话，把请求体交给 `draw.js` 的 `draw(session, body)`；该函数靠 `request_id` 做幂等，在事务内扣费、生成通行证实例并更新 `players.state_json`。成功返回 `{ results, new_unlocked, first_reward, cost, state }`；缺 `request_id`、卡池未开放、余额不足等返回 400，同一 `request_id` 内容不一致返回 409。由前端 `performDraw()` 调用。 | → [`requireSession`](#u-c8483a0a2f) [`draw`](#u-8ef6488261) |
| <a id="u-bfbcf5e6e5"></a>L147–150 | 回调 | ↳ `async app.post('/api/draw') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2a2a5c144"></a>L152–155 | 语句 | `app.post('/api/set_auto_sell')` | `POST /api/set_auto_sell`：要求有效会话，调用 `setAutoSell(session, body)`，把规范化后的自动回收配置写入存档的 `auto_sell_cfg`（同样需要 `request_id` 做幂等），返回 `{ state }`。启用自动回收却没有勾选任何品质时返回 400「至少要启用一个自动回收品质。」。 | → [`requireSession`](#u-c8483a0a2f) [`setAutoSell`](#u-a99a05d5aa) |
| <a id="u-ea77312bc5"></a>L152–155 | 回调 | ↳ `async app.post('/api/set_auto_sell') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d7c5da9d43"></a>L157–160 | 语句 | `app.post('/api/recycle')` | `POST /api/recycle`：要求登录，把请求体交给 `recycle`，返回回收张数、得到的缘元和新存档。 | → [`requireSession`](#u-c8483a0a2f) [`recycle`](#u-18f97aa3fd) |
| <a id="u-9020d59536"></a>L157–160 | 回调 | ↳ `async app.post('/api/recycle') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-83e8bdb3df"></a>L162–165 | 语句 | `app.post('/api/showcase')` | `POST /api/showcase`：要求有效会话，调用 `setShowcase(session, body)` 设置或清除「我的展示」。`instance_id` 为空（`null`、空串或缺省）时删除 `state.showcase`，否则必须是玩家持有的实例（不存在返回 404，非数字返回 400）；写回 `players.state_json` 并把 `version` 加 1，返回 `{ showcase }`。 | → [`requireSession`](#u-c8483a0a2f) [`setShowcase`](#u-0889fff0a8) |
| <a id="u-6018b6bc2c"></a>L162–165 | 回调 | ↳ `async app.post('/api/showcase') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6ba4b2c575"></a>L167 | 语句 | `app.get('/api/public_showcase/:player')` | `GET /api/public_showcase/:player`：无需登录的公开展示接口，返回 `getPublicShowcase(req.params.player)` 的展示数据（`owner`、`custom`、`empty`、`item`、`card`）。玩家编号不符合 `/^[a-zA-Z0-9_-]{6,80}$/` 或查无此人时返回 404「没有找到这个展示。」；供公开分享页 `public/_v024/minigames/pass/showcase.js` 使用。 | → [`getPublicShowcase`](#u-5e4480a370) |
| <a id="u-bb5ed59435"></a>L167 | 回调 | ↳ `async app.get('/api/public_showcase/:player') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d9656ade3d"></a>L170–173 | 语句 | `app.post('/api/market_snapshot')` | `POST /api/market_snapshot`：要求有效会话，返回 `marketSnapshot` 的行情页数据，供前端每 2 秒轮询。 | → [`requireSession`](#u-c8483a0a2f) [`marketSnapshot`](#u-ec307bbbea) |
| <a id="u-8940939dfe"></a>L170–173 | 回调 | ↳ `async app.post('/api/market_snapshot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a223e311b3"></a>L175–179 | 语句 | `app.post('/api/market_open')` | `POST /api/market_open`：下单，要求有效会话，与止盈止损共用每分钟 120 次的限流，交给 `openPosition`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`openPosition`](#u-d351da34b9) |
| <a id="u-c4ad25ca82"></a>L175–179 | 回调 | ↳ `async app.post('/api/market_open') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-662defd899"></a>L182–186 | 语句 | `app.post('/api/market_spot')` | `POST /api/market_spot`：校验会话和频率后交给 `tradeSpot`，买入和卖出由 `body.action` 区分。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`tradeSpot`](#u-fcb62c32c2) |
| <a id="u-93678a813f"></a>L182–186 | 回调 | ↳ `async app.post('/api/market_spot') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-45261f4700"></a>L188–191 | 语句 | `app.post('/api/market_close')` | `POST /api/market_close`：申请平仓或撤单，交给 `closePosition`；不限流，保证玩家随时能离场。 | → [`requireSession`](#u-c8483a0a2f) [`closePosition`](#u-f2f544da16) |
| <a id="u-eccbf2bca9"></a>L188–191 | 回调 | ↳ `async app.post('/api/market_close') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-523bebf58a"></a>L193–197 | 语句 | `app.post('/api/market_protect')` | `POST /api/market_protect`：修改止盈止损，要求有效会话并限流，交给 `protectPosition`。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0) [`protectPosition`](#u-96cafb58a8) |
| <a id="u-fe86dbc50c"></a>L193–197 | 回调 | ↳ `async app.post('/api/market_protect') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e8bc7163da"></a>L199–202 | 语句 | `app.post('/api/market_rank')` | `POST /api/market_rank`：要求有效会话，返回 `marketRank` 的本周盈亏榜。 | → [`requireSession`](#u-c8483a0a2f) [`marketRank`](#u-68c256220a) |
| <a id="u-ddc46b5cf5"></a>L199–202 | 回调 | ↳ `async app.post('/api/market_rank') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4c48354f15"></a>L205–209 | 函数 | `async farmCall(req, handler)` | 农庄接口的统一入口：要求登录、每分钟限 240 次，再把会话和请求体交给对应处理函数。 | → [`requireSession`](#u-c8483a0a2f) [`checkRate`](#u-53478323f0)<br>← [`app.post('/api/farm/state')`](#u-01bd15e802) [`app.post('/api/farm/action')`](#u-9af3e133ff) [`app.post('/api/farm/social')`](#u-9a1a8e7706) [`app.post('/api/farm/friend/request')`](#u-0ac5d7bb8f) [`app.post('/api/farm/friend/respond')`](#u-7e81becb9d) [`app.post('/api/farm/friend/remove')`](#u-f67e5795ee) …+3 |
| <a id="u-01bd15e802"></a>L210 | 语句 | `app.post('/api/farm/state')` | `POST /api/farm/state`：读取农庄并推进到当前时间，由 `getFarmState` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-2e6012e8d8"></a>L210 | 回调 | ↳ `app.post('/api/farm/state') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9af3e133ff"></a>L211 | 语句 | `app.post('/api/farm/action')` | `POST /api/farm/action`：执行一个农庄动作（`body.action` 指定），由 `farmAction` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-222aee636c"></a>L211 | 回调 | ↳ `app.post('/api/farm/action') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9a1a8e7706"></a>L212 | 语句 | `app.post('/api/farm/social')` | `POST /api/farm/social`：读取好友、申请和收件箱，由 `getFarmSocial` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-25c934b193"></a>L212 | 回调 | ↳ `app.post('/api/farm/social') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0ac5d7bb8f"></a>L213 | 语句 | `app.post('/api/farm/friend/request')` | `POST /api/farm/friend/request`：发好友申请，由 `sendFriendRequest` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-64727fca1e"></a>L213 | 回调 | ↳ `app.post('/api/farm/friend/request') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7e81becb9d"></a>L214 | 语句 | `app.post('/api/farm/friend/respond')` | `POST /api/farm/friend/respond`：同意或拒绝申请，由 `respondFriendRequest` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-14324113db"></a>L214 | 回调 | ↳ `app.post('/api/farm/friend/respond') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f67e5795ee"></a>L215 | 语句 | `app.post('/api/farm/friend/remove')` | `POST /api/farm/friend/remove`：删除好友或撤回申请，由 `removeFriend` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-180fd8345b"></a>L215 | 回调 | ↳ `app.post('/api/farm/friend/remove') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d198755ec4"></a>L216 | 语句 | `app.post('/api/farm/visit')` | `POST /api/farm/visit`：查看互关好友的田地，由 `visitFarm` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-1514fb6023"></a>L216 | 回调 | ↳ `app.post('/api/farm/visit') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cbaabd69af"></a>L217 | 语句 | `app.post('/api/farm/steal')` | `POST /api/farm/steal`：摘走好友一点成熟作物，由 `stealFarm` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-b66ba1bb02"></a>L217 | 回调 | ↳ `app.post('/api/farm/steal') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e606fd644"></a>L218 | 语句 | `app.post('/api/farm/inbox/read')` | `POST /api/farm/inbox/read`：把收件箱标为已读，由 `readInbox` 处理。 | → [`farmCall`](#u-4c48354f15) |
| <a id="u-6c89968e54"></a>L218 | 回调 | ↳ `app.post('/api/farm/inbox/read') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-01a14d9cf4"></a>L221 | 语句 | `registerPlay(app)` | 注册两个新玩法共用的接口。 | → [`registerPlay`](#u-f42aee4679) |
| <a id="u-37e5e4cb57"></a>L222 | 语句 | `registerDuel(app)` | 挂上九宫对弈的全部接口。 | → [`registerDuel`](#u-f1b02bfcb7) |
| <a id="u-4fe9fb63c5"></a>L225–228 | 语句 | `app.post('/api/welfare')` | `POST /api/welfare`：返回当前玩家的签到与低保状态。 | → [`requireSession`](#u-c8483a0a2f) [`welfareStatus`](#u-1a04e2d46b) |
| <a id="u-66916e037e"></a>L225–228 | 回调 | ↳ `async app.post('/api/welfare') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1ea3fdbb23"></a>L230–233 | 语句 | `app.post('/api/welfare_checkin')` | `POST /api/welfare_checkin`：领取当天签到，已领过时返回 409。 | → [`requireSession`](#u-c8483a0a2f) [`claimCheckin`](#u-57bf8f416d) |
| <a id="u-da5dfa3664"></a>L230–233 | 回调 | ↳ `async app.post('/api/welfare_checkin') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-da17cdba51"></a>L235–238 | 语句 | `app.post('/api/welfare_relief')` | `POST /api/welfare_relief`：领取每周低保，不满足条件返回 400，已领过返回 409。 | → [`requireSession`](#u-c8483a0a2f) [`claimRelief`](#u-4ee4f4afe7) |
| <a id="u-a6612b474e"></a>L235–238 | 回调 | ↳ `async app.post('/api/welfare_relief') callback(req)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-40f5d7dc4b"></a>L243–259 | 语句 | `app.post('/api/session')` | `POST /api/session`：前端 `boot()` 启动时用的轻量会话探针，匿名访客也返回 200 而不是 401。无有效会话时返回 `{ authenticated: false, reason }`，`reason` 取 `none`、`expired`、`device_missing`、`guest_device` 之一，其中 `guest_device`（游客 Cookie 被拿到别的设备）和 `expired` 两种情况会顺手清掉会话 Cookie。有会话时先 `checkPlayerHeader`（`X-RI-Player` 不一致抛 412），再返回 `{ authenticated: true, player, registered }`，`registered` 表示存档是否已绑定账号。 | → [`getSessionDetailed`](#u-3f4e269678) [`clearSessionCookie`](#u-74a0ec9646) [`checkPlayerHeader`](#u-16cbbbcbb3) |
| <a id="u-bfb453f18b"></a>L243–259 | 回调 | ↳ `async app.post('/api/session') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-55d46b65c1"></a>L261–267 | 语句 | `app.post('/api/login')` | `POST /api/login`：先按 IP 走 `login` 桶限流（默认 300 秒 60 次，超限 429），再用请求体的 `email`、`password` 调 `login()`，成功后把新会话令牌写入 Cookie 并返回 `{ ok: true }`。`login()` 会删除旧 Cookie 对应的 `sessions` 行并新建会话；缺邮箱或密码返回 400，邮箱或密码错误返回 401，账号没有绑定存档返回 500。响应里不带存档，前端随后再调 `/api/state`。 | → [`checkRate`](#u-53478323f0) [`login`](#u-f53ca726ec) [`setSessionCookie`](#u-2212628467) |
| <a id="u-c228a571fe"></a>L261–267 | 回调 | ↳ `async app.post('/api/login') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d9efa5a522"></a>L269–274 | 语句 | `app.post('/api/register')` | `POST /api/register`：先走 `register` 桶限流，再要求已有会话（必须先以游客身份进入），调用 `registerAccount()` 把请求体的 `email`、`password` 绑定到当前游客存档，返回 `{ ok: true }`。成功时新建 `accounts` 行、给 `players` 和该玩家所有 `sessions` 行填上 `account_id`，并删除 `guest_devices` 映射；Cookie 不变。邮箱或密码不合规返回 400，请求体的 `player` 与会话不一致返回 412，存档已绑定或邮箱已注册返回 409。 | → [`checkRate`](#u-53478323f0) [`requireSession`](#u-c8483a0a2f) [`registerAccount`](#u-effdcde5fb) |
| <a id="u-5284ee9c4a"></a>L269–274 | 回调 | ↳ `async app.post('/api/register') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-35bdc641af"></a>L276–281 | 语句 | `app.post('/api/delete_guest')` | `POST /api/delete_guest`：游客自助注销。要求有效会话，调用 `deleteGuestAccount()` 在事务里删除该玩家在 `idempotency`、`guest_devices`、`sessions`、`players` 四张表的记录，然后清除会话 Cookie 并返回 `{ ok: true }`。已绑定正式账号的存档返回 409「正式账号不支持自助注销。」，存档不存在返回 404。 | → [`requireSession`](#u-c8483a0a2f) [`deleteGuestAccount`](#u-e75bc83637) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-6e842c6233"></a>L276–281 | 回调 | ↳ `async app.post('/api/delete_guest') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-42f8c67c97"></a>L283–287 | 语句 | `app.post('/api/logout')` | `POST /api/logout`：不要求有效会话。调用 `logout(req)` 按 Cookie 里的令牌删除对应的 `sessions` 行（没有 Cookie 就什么都不做），然后清除会话 Cookie，返回 `{ ok: true }`。 | → [`logout`](#u-431889965b) [`clearSessionCookie`](#u-74a0ec9646) |
| <a id="u-8427e5b605"></a>L283–287 | 回调 | ↳ `async app.post('/api/logout') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a12cc13a84"></a>L289–293 | 语句 | `app.post('/api/reset_password')` | `POST /api/reset_password`：无需登录，先走 `reset` 桶限流，再把请求体 `{ email, code, password }` 交给 `resetPassword()`，成功返回 `{ ok: true }`。恢复码须匹配 `RIPR` 加 28 位字母数字且未使用、未过期；成功后更新 `accounts.password_hash`、把该码标记为已用，并删除该账号的全部会话。任一项校验失败都返回 400；成功后不会自动登录。 | → [`checkRate`](#u-53478323f0) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-4094e087c0"></a>L289–293 | 回调 | ↳ `async app.post('/api/reset_password') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b05319448c"></a>L297–300 | 语句 | `app.post('/api/broadcasts')` | `POST /api/broadcasts`：占位的只读接口，要求有效会话，固定返回 `broadcastsResponse()` 的 `{ broadcasts: [], profiles: {} }`。 | → [`requireSession`](#u-c8483a0a2f) [`broadcastsResponse`](#u-b79418cefd) |
| <a id="u-ee37957b15"></a>L297–300 | 回调 | ↳ `async app.post('/api/broadcasts') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d564a16035"></a>L302–305 | 语句 | `app.post('/api/system_stock')` | `POST /api/system_stock`：占位的只读接口，要求有效会话，固定返回 `systemStockResponse()` 的 `{ items: [], total: 0 }`。 | → [`requireSession`](#u-c8483a0a2f) [`systemStockResponse`](#u-343a7e7631) |
| <a id="u-63ed4cda13"></a>L302–305 | 回调 | ↳ `async app.post('/api/system_stock') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d52a43d269"></a>L307–310 | 语句 | `app.post('/api/app_portfolio_pulse')` | `POST /api/app_portfolio_pulse`：占位的只读接口，要求有效会话，固定返回 `portfolioPulseResponse()` 的空对象 `{}`。 | → [`requireSession`](#u-c8483a0a2f) [`portfolioPulseResponse`](#u-323449d142) |
| <a id="u-886d9c73d2"></a>L307–310 | 回调 | ↳ `async app.post('/api/app_portfolio_pulse') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9cd6aaa65c"></a>L312–315 | 语句 | `app.post('/api/serial_lookup')` | `POST /api/serial_lookup`：占位的编号查询接口，要求有效会话，返回 `serialLookupResponse(req.body \|\| {})`——结构完整但命中数恒为 0 的查询结果。 | → [`requireSession`](#u-c8483a0a2f) [`serialLookupResponse`](#u-15c6cc2fa5) |
| <a id="u-60b936de87"></a>L312–315 | 回调 | ↳ `async app.post('/api/serial_lookup') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8882a51c8f"></a>L319–325 | 语句 | `app.post('/api/lungmen')` | `POST /api/lungmen`：街市（城市模块）的占位接口，要求有效会话。请求体 `action` 缺省或为 `state` 时返回 `{ me: { player } }`，其他动作一律抛 `HttpError(501, '街市功能尚未开放。')`。 | → [`requireSession`](#u-c8483a0a2f) [`HttpError`](#u-3d8d4af116) |
| <a id="u-ef33d67b4b"></a>L319–325 | 回调 | ↳ `async app.post('/api/lungmen') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-77536efbbb"></a>L329–332 | 语句 | `app.post('/api/:action')` | `POST /api/:action` 兜底路由：所有没有单独注册的 POST 动作都落到这里，不检查会话。以 `warn` 级别记录 `unimplemented action`（带动作名和 `x-ri-player` 头），然后抛 `HttpError(501, '该功能尚未开放。')`，保证客户端拿到的是 JSON 错误而不是 404。 | → [`HttpError`](#u-3d8d4af116) |
| <a id="u-e904e2befc"></a>L329–332 | 回调 | ↳ `async app.post('/api/:action') callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3d5d9668f0"></a>L334–336 | 语句 | `app.setNotFoundHandler(fn)` | 未匹配任何路由时（例如未注册的 GET 路径）返回 404 和 `{ error: '接口不存在。' }`。未知的 `POST /api/<动作>` 不会到这里，而是被兜底路由处理成 501。 |  |
| <a id="u-f8a056bcce"></a>L334–336 | 回调 | ↳ `app.setNotFoundHandler(fn) callback(req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-112b901031"></a>L338–354 | 语句 | `app.setErrorHandler(fn)` | 统一错误处理器：`HttpError` 按其 `status` 返回 `{ error: message }`，带 `retryAfter` 时加 `Retry-After` 响应头；Fastify 自身的 `statusCode` 400 和 415 返回「请求格式错误。」，413 返回「请求过大。」。其余异常用 `req.log.error` 记录后统一返回 500「服务器暂时出错，请稍后再试。」，不向客户端泄露内部错误信息。 |  |
| <a id="u-f414ae7880"></a>L338–354 | 回调 | ↳ `app.setErrorHandler(fn) callback(error, req, reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-33ed4894a8"></a>L356 | let | `closing` | 退出重入标志：`shutdown` 第一次执行时置为 `true`，之后重复收到的信号直接忽略。 |  |
| <a id="u-8d18963c0c"></a>L357–371 | 函数 | `async shutdown(signal)` | 优雅退出：先停定时清理，再 `app.close()` 停止接收请求，不论成败都接着 `stopMarket()` 停行情，最后 `closeDb()` 关闭 SQLite 并 `process.exit(0)`。由 `closing` 标志防止重入。 | → [`stopMaintenance`](#u-14287062e9) [`closeDb`](#u-a340257321)<br>← [`process.on('SIGINT')`](#u-c5d220ce0b) [`process.on('SIGTERM')`](#u-c261784301) |
| <a id="u-c5d220ce0b"></a>L373 | 语句 | `process.on('SIGINT')` | 收到 `SIGINT`（如 Ctrl+C）时调用 `shutdown('SIGINT')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-8d18963c0c) |
| <a id="u-70b243d1ce"></a>L373 | 回调 | ↳ `process.on('SIGINT') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cfb796cf8d"></a>L373 | 回调 | 　↳ `shutdown('SIGINT').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c261784301"></a>L374 | 语句 | `process.on('SIGTERM')` | 收到 `SIGTERM`（如 systemd 停止或重启服务）时调用 `shutdown('SIGTERM')`；若它被拒绝则以退出码 1 结束进程。 | → [`shutdown`](#u-8d18963c0c) |
| <a id="u-b6bf60acf1"></a>L374 | 回调 | ↳ `process.on('SIGTERM') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7c84f0f81c"></a>L374 | 回调 | 　↳ `shutdown('SIGTERM').catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b66c0b0cd5"></a>L376–385 | 语句 | `try` | 启动序列（顶层 `await`）：先执行 `query('SELECT 1')` 确认数据库可用，`startMaintenance(app.log)` 清一次过期数据并开始定时清理，再 `startMarket(app.log)` 初始化模拟股市并启动行情循环，然后在 `config.host`:`config.port`（默认 `127.0.0.1:3010`）上监听，并记录 `ark-game API listening`。任一步失败则记录 `failed to start` 并以退出码 1 结束进程。 | → [`query`](#u-6b241a7273) [`startMaintenance`](#u-deaef2903a) [`startMarket`](#u-c2a22caf3c) |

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
| <a id="u-04acfd3ac6"></a>L39–78 | 函数 | `showcasePayload(state)` | 由存档生成展示数据 `{ owner: { id, label, avatar }, custom, empty, item, card }`。没有可展示实例时 `custom: false`、`empty: true` 且 `item`/`card` 为 `null`；否则 `item` 为 `{ instance_id, key, rarity, serial_number, wear_float, finish }`（`rarity` 依次回退到目录稀有度、`common`，编号和磨损缺省为 0，早先的卡没有 `finish` 就不带），`card` 取目录元数据里的 `{ key, id, name, title, number, stage, stars, prism, rarity, face, thumb, art, artKind, pair }` 并另加一个与 `number` 同值的 `issue`（目录里查不到则为 `null`）。导出，被 `setShowcase` 和 `getPublicShowcase` 使用；注意 `owner.id` 是完整的 `player_id`，会随公开接口返回。 | → [`profileOf`](#u-68fed1d0e2) [`ownerLabel`](#u-3b320a2c77) [`selectedInstance`](#u-8bcdab0aec) [`getCard`](#u-f490bffee4)<br>← [`setShowcase`](#u-0889fff0a8) [`getPublicShowcase`](#u-5e4480a370) |
| <a id="u-0889fff0a8"></a>L80–105 | 函数 | `async setShowcase(session, body = {})` | `POST /api/showcase` 的处理函数：在事务中设置或清除当前会话玩家的展示通行证，返回 `{ showcase }`（即 `showcasePayload` 的结果）。`body.instance_id` 为 `null`、空串或缺省时删除 `state.showcase`（恢复自动选最佳），否则必须是该玩家持有的实例。它不走幂等表，不需要 `request_id`。 | → [`withTransaction`](#u-a1db5820a4) [`HttpError`](#u-3d8d4af116) [`parseState`](#u-dd31a95096) [`ownedInstances`](#u-2bf3ac4bf4) [`showcasePayload`](#u-04acfd3ac6)<br>← [`app.post('/api/showcase')`](#u-83e8bdb3df) |
| <a id="u-03093de4eb"></a>L81–104 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | 事务体：读 `players.state_json`（无行抛 404「玩家存档不存在。」）；`instance_id` 不是有限数字抛 400「展示通行证参数错误。」，不在持有实例中抛 404「没有找到这张通行证，请刷新仓库后重试。」；写入 `state.showcase = { instance_id }` 或删除该字段后执行 `UPDATE players SET state_json = ?, version = version + 1`，返回 `{ showcase: showcasePayload(state) }`。 |  |
| <a id="u-548f22073f"></a>L95 | 回调 | 　↳ `ownedInstances(state).find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-5e4480a370"></a>L107–116 | 函数 | `async getPublicShowcase(playerId)` | 公开（免登录）的展示查询，供 `GET /api/public_showcase/:player` 使用：`playerId` 不匹配 `/^[a-zA-Z0-9_-]{6,80}$/` 或在 `players` 表里查不到都抛 404「没有找到这个展示。」，否则只读地解析存档并返回 `showcasePayload`。前端 `public/_v024/minigames/pass/showcase.js` 调用该接口。 | → [`HttpError`](#u-3d8d4af116) [`query`](#u-6b241a7273) [`parseState`](#u-dd31a95096) [`showcasePayload`](#u-04acfd3ac6)<br>← [`app.get('/api/public_showcase/:player')`](#u-6ba4b2c575) |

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
| <a id="u-7b55c6c3a8"></a>L7–28 | 函数 | `applyDynamicState(state, { player, email, now })` | 就地给存档补上每次返回前都要重算的字段并返回它：`player`、`account.registered`、`account.email_hint`（`maskEmail` 打码后的邮箱）、缺省的 `account.guest_buy_draws = 15`、`server_time`、`day`（上海时区日期）、`reset_at`（下一次 `config.dailyResetHour` 点的每日刷新，默认 4 点）以及 `battlegrounds.now`。同时删除已废弃的 `trays`、`odds`、`free_refresh_left`、`free_refresh_max`、`refresh_cost`。被 `server.js`（`/api/state`、`/api/guest`）、`draw.js` 的 `runIdempotent` 和 `newGuestState` 调用。 | → [`maskEmail`](#u-ff61cbfb8b) [`dayStringShanghai`](#u-c34320818e) [`nextDailyResetShanghai`](#u-67071e5f51)<br>← [`runIdempotent`](#u-6032346e3c) [`stateForSession`](#u-d439388d92) [`app.post('/api/guest')`](#u-990e2b2fa5) [`newGuestState`](#u-1d08d458e6) |
| <a id="u-1d08d458e6"></a>L30–33 | 函数 | `newGuestState(playerId, now)` | 生成新游客存档：`structuredClone(seedState)` 后以 `email: null` 调用 `applyDynamicState`，填入 `playerId` 和时间相关字段。被 `auth.js` 的 `createGuest` 在插入 `players` 行时使用。 | → [`applyDynamicState`](#u-7b55c6c3a8)<br>← [`createGuest`](#u-ac08392931) |
| <a id="u-081bed2479"></a>L36–38 | 函数 | `publicState({ farm, ...state })` | 去掉存档里的 `farm` 后返回其余字段。农庄数据较大，由 `/api/farm/*` 单独下发，其他接口的响应都经过它。 | ← [`runIdempotent`](#u-6032346e3c) [`stateForSession`](#u-d439388d92) [`app.post('/api/guest')`](#u-990e2b2fa5) |
| <a id="u-dd31a95096"></a>L40–42 | 函数 | `parseState(json)` | `JSON.parse` 的薄封装，把 `players.state_json` 文本解析成存档对象（非法 JSON 会抛 `SyntaxError`）。被 `server.js` 和 `showcase.js` 使用；`draw.js` 则直接调用 `JSON.parse`。 | ← [`stateForSession`](#u-d439388d92) [`app.post('/api/guest')`](#u-990e2b2fa5) [`setShowcase`](#u-0889fff0a8) [`getPublicShowcase`](#u-5e4480a370) |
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
| <a id="u-15c6cc2fa5"></a>L34–60 | 函数 | `serialLookupResponse(body)` | 按请求体生成结构完整的「空」编号查询结果：`family` 只有等于 `apple` 时取 `apple`，否则归为 `pass`；`serial` 为整数时原样回显，否则为 `null`；命中数、`items`、`cleanest`、`profiles` 均为空，并附带 `emptyOverview()`。`apple` 分支额外返回 `search_by`（`body.card === 'seed'` 时为 `seed`，否则 `id`）；`pass` 分支额外返回 `mode: 'serial'`、回显的 `card` 和 `default_legendary_only: false`。供 `POST /api/serial_lookup` 使用。 | → [`emptyOverview`](#u-42d48c848b)<br>← [`app.post('/api/serial_lookup')`](#u-9cd6aaa65c) |
| <a id="u-b79418cefd"></a>L62–64 | 函数 | `broadcastsResponse()` | 返回空的广播列表 `{ broadcasts: [], profiles: {} }`，供 `POST /api/broadcasts` 使用。 | ← [`app.post('/api/broadcasts')`](#u-b05319448c) |
| <a id="u-343a7e7631"></a>L66–68 | 函数 | `systemStockResponse()` | 返回空的系统库存 `{ items: [], total: 0 }`，供 `POST /api/system_stock` 使用。 | ← [`app.post('/api/system_stock')`](#u-d564a16035) |
| <a id="u-323449d142"></a>L70–72 | 函数 | `portfolioPulseResponse()` | 返回空对象 `{}` 作为持仓脉冲数据，供 `POST /api/app_portfolio_pulse` 使用。 | ← [`app.post('/api/app_portfolio_pulse')`](#u-d52a43d269) |

### `app/util.js` <a id="f-232b5e880d"></a>

> 后端通用小工具集合，无状态、无数据库依赖：Unix 秒时间、随机玩家编号/令牌、SHA-256、Cookie 解析、邮箱与密码格式校验、邮箱打码，以及按 Asia/Shanghai（固定 UTC+8）计算日期串和下一次每日重置时间。被 `app/auth.js`、`app/state.js`、`app/draw.js`、`app/server.js`、`app/admin.js` 引用；其中 `sleep` 目前在 `app/` 内没有调用方。

- 类型 js · 92 行 · 2,816 字节 · blob `fb7acee8ab` · 解析：acorn (module) · 索引单元 16
- 被引用：[`app/admin.js`](#f-fefad14ecf)、[`app/auth.js`](#f-e8a50a699f)、[`app/duel/arena.js`](#f-1c919fc4be)、[`app/duel/play.js`](#f-104ee3933e)、[`app/farm.js`](#f-91f4013c4d)、[`app/idempotent.js`](#f-3d5222ed76)、[`app/maintenance.js`](#f-c4bfdd8fc2)、[`app/market.js`](#f-e2b32bc91f)、[`app/profile.js`](#f-cac0d9f37d)、[`app/server.js`](#f-75230ab44c)、[`app/state.js`](#f-607e749407)、[`app/welfare.js`](#f-3d3e3342a2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f17ae1d111"></a>L1 | `node:crypto` | `crypto` | 外部模块 |

**导出**：[`nowSec`](#u-7ef54d3d0b)、[`randomPlayerId`](#u-19dec1fc63)、[`randomToken`](#u-809d558bb3)、[`sha256Hex`](#u-34351acb76)、[`parseCookies`](#u-fb531b29ce)、[`getCookie`](#u-8384069343)、[`normalizeEmail`](#u-2d52560640)、[`isValidEmail`](#u-2f19e4653c)、[`isValidPassword`](#u-e5b8065756)、[`maskEmail`](#u-ff61cbfb8b)、[`dayStringShanghai`](#u-c34320818e)、[`nextDailyResetShanghai`](#u-67071e5f51)、[`sleep`](#u-54b052b8bb)、[`formatShanghai`](#u-86882bbdee)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7ef54d3d0b"></a>L3–5 | 函数 | `nowSec()` | 返回当前 Unix 时间（秒，向下取整）。会话与恢复码的 `expires_at`、`sessions.last_seen`、`recovery_codes.used_at`、响应里的 `server_time` 以及传给 `applyDynamicState` 的 `now` 都取自它（单位秒）；但各表的 `created_at`/`updated_at` 和 `guest_devices.last_seen_at` 是 SQL `CURRENT_TIMESTAMP` 文本，不经过它。被 `auth.js`、`draw.js`、`server.js`、`admin.js` 使用。 | ← [`try`](#u-64e9367b24) [`sessionByToken`](#u-f9bdcb70cb) [`createSession`](#u-c28c16e364) [`createGuest`](#u-ac08392931) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) …+26 |
| <a id="u-19dec1fc63"></a>L7–9 | 函数 | `randomPlayerId()` | 生成随机玩家编号：`'RI-'` 加 5 个随机字节的大写十六进制（共 10 位，如 `RI-3FA91C07B2`）。仅 `createGuest` 新建游客存档时使用，撞主键靠事务重试解决。 | ← [`createGuest`](#u-ac08392931) |
| <a id="u-809d558bb3"></a>L11–13 | 函数 | `randomToken(bytes = 32)` | 生成密码学安全的随机令牌，返回 `bytes`（默认 32）个随机字节的 `base64url` 字符串（32 字节约 43 字符）。目前只被 `createSession` 用作会话 Cookie 的明文值。 | ← [`createSession`](#u-c28c16e364) [`drawOffers`](#u-2eeff66d7b) [`startMatch`](#u-d893a156fb) [`processSpot`](#u-b1a13bb030) [`saveProfile`](#u-065404bd39) |
| <a id="u-34351acb76"></a>L15–17 | 函数 | `sha256Hex(value)` | 把入参转成字符串后求 SHA-256，返回 64 位小写十六进制。用于会话令牌散列（`sessions.token_hash`）、设备 id 散列（`device_hash`），以及 `app/draw.js` 中对请求体 JSON 求 `requestHash` 做幂等比对。 | ← [`requestDeviceHash`](#u-f29d5d2c54) [`sessionByToken`](#u-f9bdcb70cb) [`createSession`](#u-c28c16e364) [`login`](#u-f53ca726ec) [`logout`](#u-431889965b) [`startMatch`](#u-d893a156fb) …+1 |
| <a id="u-fb531b29ce"></a>L19–36 | 函数 | `parseCookies(header)` | 把 `Cookie` 请求头解析成无原型对象（`Object.create(null)`）：按 `;` 切分，以第一个 `=` 分名和值并去空白，值尝试 `decodeURIComponent`，解码失败保留原值；没有 `=` 或名字为空的片段被跳过，同名取后者。头为空时返回空对象；仅被 `getCookie` 调用。 | ← [`getCookie`](#u-8384069343) |
| <a id="u-8384069343"></a>L38–40 | 函数 | `getCookie(req, name)` | 从 `req.headers.cookie` 取指定名字的 Cookie 值，不存在或为空串时返回 `null`。`auth.js` 用它读取 `config.cookieName` 对应的会话令牌（`getSessionDetailed`、`login`、`logout`）。 | → [`parseCookies`](#u-fb531b29ce)<br>← [`getSessionDetailed`](#u-3f4e269678) [`login`](#u-f53ca726ec) [`logout`](#u-431889965b) |
| <a id="u-2d52560640"></a>L42–44 | 函数 | `normalizeEmail(value)` | 邮箱规范化：字符串则去首尾空白并转小写，非字符串返回空串 `''`。所有按邮箱查 `accounts` 的入口（登录、注册、重置密码、签发恢复码以及 `app/admin.js` 的 `findAccount`）都先经过它，所以库里的邮箱一律是小写。 | ← [`findAccount`](#u-89fcf03381) [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-2f19e4653c"></a>L47–52 | 函数 | `isValidEmail(value)` | 邮箱格式校验：必须是字符串、长度不超过 254、匹配 `/^[\x21-\x7e]+@[a-zA-Z0-9.-]+$/`（本地部分为可见 ASCII，域名只含字母数字点和连字符，不要求含点）且恰好只有一个 `@`。返回布尔值，被 `login`、`registerAccount`、`resetPassword`、`issueRecoveryCode` 使用。源码注释称与客户端规则一致，但当前前端 `public/_v024/minigames/pass/app.js` 的表单都是 `novalidate`、提交时只判邮箱非空（输入框仅有 `maxlength="254"`），邮箱格式实际只由这里把关。 | ← [`login`](#u-f53ca726ec) [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) [`issueRecoveryCode`](#u-c4b14c6ac0) |
| <a id="u-e5b8065756"></a>L54–60 | 函数 | `isValidPassword(value)` | 密码规则校验：必须是字符串，按 Unicode 码点计数（`[...value].length`）在 8 至 128 之间，且不能全是空白。返回布尔值，被 `registerAccount` 和 `resetPassword` 使用，不合格时它们抛 400「密码需要 8 至 128 个字符。」。 | ← [`registerAccount`](#u-effdcde5fb) [`resetPassword`](#u-a4d1f9b498) |
| <a id="u-ff61cbfb8b"></a>L62–69 | 函数 | `maskEmail(email)` | 邮箱打码用于展示：保留本地部分的第一个字符，其余替换成 `***`，域名原样保留（如 `a***@example.com`）；入参为空、非字符串或 `@` 不在有效位置时返回空串。被 `app/state.js` 的 `applyDynamicState` 用来填充 `state.account.email_hint`。 | ← [`applyDynamicState`](#u-7b55c6c3a8) |
| <a id="u-c34320818e"></a>L71–74 | 函数 | `dayStringShanghai(epochSeconds)` | 把 Unix 秒转换成 Asia/Shanghai 的日期串 `YYYY-MM-DD`（实现是固定加 8 小时后取 ISO 日期，按自然日零点切换，与每日重置小时无关）。被 `app/state.js` 用来写 `state.day`。 | ← [`freshDay`](#u-59818139e9) [`duelHome`](#u-d84ff2caee) [`findFoe`](#u-c3b39e1289) [`rewardOf`](#u-80bfc6efa0) [`engine.dayKey`](#u-91cbe9bfb9) [`upgradeOldFarm`](#u-aa44bd1c23) …+5 |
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
| <a id="u-1a04e2d46b"></a>L66–68 | 函数 | `async welfareStatus(session, now = nowSec())` | 查询签到与低保状态，不改数据；`now` 参数供测试指定时间。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5)<br>← [`app.post('/api/welfare')`](#u-4fe9fb63c5) |
| <a id="u-0fa78168c2"></a>L67 | 回调 | ↳ `withTransaction(fn) callback(conn)` | （内联小回调） |  |
| <a id="u-57bf8f416d"></a>L71–84 | 函数 | `async claimCheckin(session, now = nowSec())` | 领取每日签到：按北京时间零点换日，基础金额加返还基金加成一次入账，重复领取抛出 409。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`dayStringShanghai`](#u-c34320818e)<br>← [`app.post('/api/welfare_checkin')`](#u-1ea3fdbb23) |
| <a id="u-1d10eadd36"></a>L72–83 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimCheckin` 的事务体：检查当天是否已领，入账并写标记，有加成时同步扣减返还基金。 |  |
| <a id="u-4ee4f4afe7"></a>L87–95 | 函数 | `async claimRelief(session, now = nowSec())` | 领取破产低保：余额低于破产线且没有任何持仓时，每周可领一次。 | → [`nowSec`](#u-7ef54d3d0b) [`withTransaction`](#u-a1db5820a4) [`readStatus`](#u-5c1d544ef5) [`HttpError`](#u-3d8d4af116) [`grant`](#u-1c82b5e86b) [`weekKey`](#u-28d27eeb57)<br>← [`app.post('/api/welfare_relief')`](#u-da17cdba51) |
| <a id="u-f1051b530f"></a>L88–94 | 回调 | ↳ `async withTransaction(fn) callback(conn)` | `claimRelief` 的事务体：核对本周标记与领取条件，满足后入账并写入本周标记。 |  |

