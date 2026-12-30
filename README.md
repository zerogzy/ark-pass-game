# 缘缘庄通行证 · Ark Pass Game

非商业同人网页游戏：通行证抽盒、持有仓库、按源文件分类的图鉴、双形态 3D 卡面检视、个人展示与公开分享。

本仓库是**可自行搭建的完整源码包**：服务端代码、前端 UI、SQLite schema、初始数据、全部运行时素材（卡面、卡面原图、缩略图等）都在仓库里。

## 功能

- 56 期 / 784 款通行证的抽卡与图鉴，另有 270 款大隐藏
- 卡面和界面上的星星是干员的官方星级（1–6 星），精一和精二星级相同，另外标明阶段
- 每次抽取独立按固定绝对概率结算：分四类：5 星及以下的精一、精二，6 星的精一、精二（阿米娅算在 6 星里），混盒池 73.3/21/4.5/1.2，每日池 70/27/2.75/0.25；同一类内等概率，卡池里没有的类不参与，其余按比例补足
- 大隐藏：6 星干员和阿米娅的精二，各有红色背景和白色棱彩两种。抽到这些精二并且出了特殊款式时，有 5% 的机会变成大隐藏（`app/catalog.js` 的 `HIDDEN_SHARE`），算下来混盒池约 0.006%，每日池约 0.00125%
- 无 8 盒托盘、无换盘机制；单抽/十连/百连直接按抽数结算
- 通行证仓库、抽卡页仓库入口
- 同一角色 E1/E2 两形态并排打包，逐个打开 3D 检视
- 抽卡页立绘按原图比例自适应（桌面 6 张自适应方格、手机 2 张）
- 3D 检视与开盒共用同一套通行证模型：拖动旋转、点一下翻面、双指缩放、对光、看磨损近景；磨损会变成卡面上的磨边、掉漆和划痕
- 卡面款式：多数是默认款式（素面；红色大隐藏叫猩红，棱彩大隐藏叫殿堂），每抽有 10% 的概率出特殊款式，6 星精二三种，其余三类各四种（最低一类是简单的光效），红色大隐藏没有特殊款式，棱彩大隐藏另有幻晶；特殊款式和大隐藏磨损最高 50%，不会被自动售卖。特效垫在人物后面，不挡画面；立体卡按每张立绘的深度图整幅分出前后，光栅卡倾斜时会翻到同一位干员的另一张立绘
- 可以把通行证生成图片，分享、保存或复制文字
- 十连、百连一张张翻开，点跳过直接看全部
- 图鉴顶部“我的展示”：默认展示仓库中成色最佳的通行证，支持自定义展示与公开展示链接
- 公开展示页无需登录
- 设备绑定游客：同设备一个游客存档，游客会话仅限原设备；新手缘元每台设备只发一次
- 自定义昵称和头像，显示在好友、榜单和公开展示页
- 每张通行证有钢印号：同一款从 0001 到 9999 随机，不重复，号码越小越难出，0520、1314 这类有特殊含义的号也更难出，小于 0100 的只出现在特殊款式和大隐藏上；0000 抽不到，只能手动发
- 默认款式单抽容易出磨损高的旧卡，十连以上成色更好
- 正式账号支持多页面、多设备同时在线
- 登录闸门、注册、恢复码找回密码、游客账号自助注销
- 抽卡页每日卡池轮换倒计时，默认北京时间 04:00 刷新
- 手机端适配：底部五个入口（首页、抽卡、农庄、股市、我的），深色与浅色两套配色
- 首页黄历、开卡动画
- 安卓 APP，支持在线更新（见「安卓 APP」一节）
- 农庄：种田、牧场、鱼塘、客栈和好友串门（见「农庄」一节）
- 九宫对弈：用抽到的通行证在 3×3 的棋盘上对决（见「九宫对弈」一节）
- 残响远征：带一到三位干员横屏爬层闯关，每位一套自己的牌（见「残响远征」一节）
- 模拟股市：15 个标的、囤股与 2–50 倍杠杆、分时与 K 线、常用技术指标、诱多诱空、财报夜、NPC 大户和周榜（见「模拟股市」一节）
- 每日签到与每周低保

## 技术栈

- Node.js 20、22 或 23（ESM）+ Fastify 5
- SQLite（better-sqlite3，WAL 模式），启动时自动建表
- 原生 JavaScript / CSS / HTML，无前端打包步骤
- systemd + nginx
- Playwright 仅用于设计稿/卡面生成脚本，不影响运行

## 仓库结构

```text
app/                         Fastify 服务端
  db.js / auth.js / draw.js  SQLite 数据层、账号与游客设备、抽盒
  state.js / showcase.js     存档、展示
  profile.js                 昵称与头像
  market*.js                 模拟股市：引擎、运行时、NPC 与快讯、每日汇率
  farm.js / farm-engine/     农庄：接口与规则引擎
  play/                      两个新玩法共用：首页摘要、发奖记账
  duel/                      九宫对弈
  expedition/                残响远征：engine/ 是规则，content/ 是牌、敌人和收藏品
  maintenance.js             定期清理过期的登录、找回码、去重记录和发奖次数
  welfare.js                 每日签到与每周低保
  release.js                 安卓安装包的版本信息与下载
data/                        初始种子、卡池、卡面资源映射；不包含线上 SQLite 数据库
sql/                         SQLite schema；MySQL 文件仅作历史参考
public/
  _v024/minigames/pass/      前端 UI + 全部运行时素材
    media/                   卡面、卡面原图、深度图、小图（thumbs）、展示图等
    farm/                    农庄页面，自己的 HTML、CSS、JS 和图片
    play/                    两个新玩法共用的外壳：顶栏、弹层、音效、返回键
    duel/ expedition/        九宫对弈、残响远征的页面
    fonts/                   标题用的字体子集，附 OFL 许可
android/                     安卓 APP 外壳与打包脚本
deploy/                      systemd、nginx、一键 bootstrap
test/                        账号、模拟股市、农庄、两个新玩法、安装包发布与代码行数规范的测试，npm test 运行
tools/sync-farm.mjs          把农庄的规则引擎和数值表同步到网页端
tools/shader-bench.mjs       改着色器前后对比每帧耗时和画面，node tools/shader-bench.mjs 运行
tools/code-style.mjs         代码行数规范的检查器，旧文件的超标记录在 code-style-baseline.json
design/                      3D 卡面视觉原型、卡面生成/渲染脚本与数据
  card3d/                    3D 检视原型
  card3d-all/                卡面生成脚本与卡面数据
```

## 快速搭建

要求：Linux（Debian/Ubuntu 为例）、Node.js 20、22 或 23、nginx、npm、git、systemd。更新的 Node 版本装不上数据库组件 better-sqlite3，或者要自己编译。

```bash
# 1. 取仓库到 /opt/ark-game（bootstrap 默认使用此路径）
sudo git clone https://github.com/zerogzy/ark-pass-game.git /opt/ark-game
cd /opt/ark-game

# 2. 如有已有网站的默认 nginx 站点，可先关闭；否则会与你自己的域名绑定冲突
[ -e /etc/nginx/sites-enabled/default ] && sudo rm -f /etc/nginx/sites-enabled/default

# 3. 可选：换成自己的域名；不设则按 Host/默认站点匹配
sudo sed -i 's/server_name _;/server_name your-domain.example;/' deploy/ark-game.nginx.conf

# 4. 安装依赖、创建 /etc/ark-game.env、建 systemd 服务、安装 nginx 配置并启动
sudo bash deploy/bootstrap.sh
```

启动后访问：

```text
http://your-domain.example/_v024/minigames/pass/
```

本地访问可将 `your-domain.example` 换成你设置的域名；若保留 `server_name _;`，则确保没有其他 nginx 默认站点抢占 80 端口。

### 首次运行行为

- `deploy/bootstrap.sh` 会：
  - 创建 `arkgame` 系统用户
  - 创建权限为 600 的 `/etc/ark-game.env`（由 root 管理）
  - 在 `/opt/ark-game` 执行 `npm ci --omit=dev`
  - 安装 `/etc/systemd/system/ark-game.service`
  - 安装 `/etc/nginx/conf.d/ark-game.conf`
  - 启动 `ark-game.service`
- SQLite 数据库位于 `/opt/ark-game/data/ark-game.sqlite`，首次启动时按 `sql/sqlite-schema.sql` 自动初始化，不预置任何正式账号。
- 种子存档来自 `data/seed-state.json`；卡池和卡面资源映射来自 `data/catalog.json`、`data/card-assets.json`。
- 每日卡池轮换倒计时默认按北京时间每天 04:00 刷新；如需改时间，在 `/etc/ark-game.env` 设置 `ARK_DAILY_RESET_HOUR`（0–23）。
- 登录、游客和各玩法按玩家地址限流。服务默认只信一层代理，也就是本仓库的 nginx；nginx 前面还有 CDN 时，在 `/etc/ark-game.env` 把 `ARK_TRUST_PROXY` 设成代理的总层数（一层 CDN 加 nginx 是 2），不经过代理直接对外时设为 `false`。填别的内容服务不会启动。
- 线上 SQLite 数据库、真实账号、会话、设备映射、备份、服务器密钥、GitHub 凭据均**不在仓库中**。

## 本地运行（开发）

Windows、macOS、Linux 都可以，不用装 nginx。需要 Node.js 20、22 或 23，更新的版本装不上数据库组件。

```bash
npm ci
npm run dev
```

等终端显示网址后打开 `http://127.0.0.1:8080/`，点游客进入就能玩。第一次启动要先生成一周的行情，约十几秒。存档在 `data/dev.sqlite`，停掉后删除它就从头开始。改了网页刷新就行，改了 `app/` 要重新启动。

- 换网页端口：环境变量 `ARK_DEV_PORT`；服务端另占 3010，用 `ARK_PORT` 换。
- 用手机在同一个局域网里看：环境变量 `ARK_DEV_HOST` 设为 `0.0.0.0`，手机打开电脑的局域网地址。

`npm run dev` 只用于开发。正式部署时由 nginx 提供 `public/_v024/minigames/pass/`，并把 `/_v024/minigames/pass/api/` 转发到 `127.0.0.1:3010/api/`；只启动服务端用 `npm start`。

## 模拟股市

服务启动后每 2 秒推进一次行情，首次启动会补 7 天历史 K 线（约 5 秒）。玩法说明在页面的「规则」里。

两种玩法：

- **囤股**：低买高卖，没有杠杆，不会爆仓；涨到成本 3 倍自动卖出。
- **杠杆**：2–50 倍做多或做空，可设止盈止损，会爆仓。

财报夜每天北京时间 12:30 和 20:30 各 20 分钟，全场波动放大。

改数值前先看 `app/market-engine.js` 开头的说明，改完运行 `npm test`。

| 环境变量 | 默认值 | 说明 |
|---|---|---|
| `ARK_MARKET_ENABLED` | `true` | 设为 `false` 关闭股市；已有持仓会冻结到重新开启 |
| `ARK_MARKET_POOL` | `50000` | 资金池初始缘元，只在首次建库时生效 |
| `ARK_FX_ENABLED` | `true` | 每天从 [Frankfurter](https://frankfurter.dev/) 取一次汇率，换算成当天的波动系数；取不到就沿用旧值 |
| `ARK_FX_BASE_URL` | `https://api.frankfurter.dev` | 自建 Frankfurter 时改成自己的地址 |

## 农庄

种地、养殖、加工、开客栈都用缘元，与抽卡、股市共用一个钱包。农庄是单独的页面（`pass/farm/`），嵌在主站里提前载好，从主站导航进入，深浅色跟随主站。作物不会枯死，进度在离线时照常推进。

- 收入没有每日上限，只受生长、产出、加工和用餐的时间限制；施肥让剩下的时间减半，每茬一次；放走动物和鱼不退钱。
- 田里和圈里的收成先在加工台做成半成品，才能给客栈做菜。客人有耐心限制，没等到菜会走。
- 每天北京时间 04:00 换天气和庄务。每件庄务做完可领缘元，全部做完另领 80 缘元。
- 加好友要对方同意。好友之间可以串门，摘走对方少量成熟作物，对方下一茬按同样比例增产。
- 旧版农庄的存档和互相关注会自动换成新的，不用手动处理。

作物、动物、鱼、菜谱和各项数值在 `data/farm-catalog.json`，规则在 `app/farm-engine/`。网页端 `pass/farm/js/` 里有一份同样的引擎和数值，不要手改。改了数值或引擎后运行：

```bash
node tools/sync-farm.mjs && npm test
```

## 九宫对弈

从首页进入。双方各带五张牌，在 3×3 的棋盘上轮流落子。每张牌四条边各有点数，比相邻对手的棋子大就把它翻成自己的；下满九格后数棋子，多的赢，一样多时最后翻子的一方赢。

- 牌用自己的通行证，有费用上限，同一位干员只能带一张；另有十位干员可以借用，新玩家也能直接开打。
- 四章共 12 位守擂人依次解锁，各有自己的规约，每周首胜有奖励。每天另有一位今日对局，人人相同，但对手牌组的强弱跟着守擂进度走。
- 擂台打的是其他玩家留下的守阵，由电脑代打；没有真人守阵时由电脑陪练补上，强弱看积分；积分每周换一次赛季，上赛季的奖励回来领。
- 走一步存一步，中途离开可以接着下；没下完的局和待领的赛季奖励留 30 天。

服务端在 `app/duel/`：规则 `rules.js`，电脑 `ai.js`，全部数值 `values.js`。网页在 `pass/duel/`，其中 `js/rules.js` 用来提前演出落子，改规则时两边一起改，测试会比对。改数值后用 Node 20 跑模拟：

```bash
node tools/duel-sim.mjs levels 200    # 各档电脑互打；还可以写 first、costs、keepers
```

## 残响远征

从首页进入。选一到三位干员组队（首批十二位，没抽到的也能上场），每位有自己的一套牌和机制，共三层，每层最后是首领。出发后全程横屏，竖拿手机时画面自动转过来。

- 每回合三点费用，敌人头顶写着它下一步做什么。
- 出发先选分队，部分分队带任务；路上有作战、强敌、问号房间、宝箱、行商和休整，能拿新牌、收藏品和芯片，精修或删掉牌。
- 两位干员都在队里才会出现他们的联动牌；人数越多敌人略强，编队页写明。
- 打通一级深度解锁下一级，共八级，限制逐级叠加。每天前几局结算给缘元，每级深度每周首次打通另有奖励；周榜按最高分排。
- 每一步都存在服务器，中途离开可以继续。规则换版时没打完的局作废，深度和成绩保留。

服务端在 `app/expedition/`：规则在 `engine/`，每位干员的机制在 `engine/ops/`；牌、敌人、收藏品、分队和房间在 `content/`，每位干员的牌在 `content/ops/`，数值集中在 `content/balance.js`。加一位干员：写 `content/ops/<代号>.js` 和 `engine/ops/<代号>.js` 并登记到两边的 `index.js`，不用改引擎。牌面说明由效果数据生成，不用另写。

网页在 `pass/expedition/`，小人播放在 `js/units/`。小人动画由 `design/units/` 离线烘焙成 `media/units/`，牌面、收藏品、场景等图在 `media/expedition/`。改数值或加牌后用 Node 20 跑：

```bash
node tools/expedition-sim.mjs 60 --size=1 --depth=1   # 电脑玩家跑整局，全部参数见文件开头
node tools/expedition-loops.mjs       # 找一回合里打不完的牌组
```

改了牌名、敌人名或大标题，再运行 `python design/play/make-font.py` 重裁标题字体。

## 签到与低保

- 每日签到 50 缘元，另有最多 20 的加成，从股市返还基金里出，基金空了就没有加成。
- 余额低于 20 且没有持仓、囤股时，每周可领一次 100 缘元低保。
- 领取记录同时记在设备上，同一台设备换新存档不能重复领。
- 基础签到和低保是新发的缘元，数额在 `app/welfare.js` 开头调整。

## 安卓 APP

`android/` 是一个网页外壳：打开游戏网址，另外处理返回键、状态栏和断网页。网页更新后 APP 里直接生效，不用重新安装。支持安卓 8.0 及以上。

打包需要 JDK 17 以上，以及安卓 SDK 的 `platforms/android-35` 和 `build-tools/35.0.0`，不需要 Gradle：

```bash
ARK_KEYSTORE_PASSWORD=至少六位 node android/build.mjs https://your-domain.example/_v024/minigames/pass/ /path/to/ark-pass.keystore "这一版更新了什么"
```

`android/build/` 里会生成安装包和 `release.json`，更新说明会显示给玩家。

### 发布与在线更新

把这两个文件放进服务器的 `data/app/` 就算发布，不用重启服务；先放安装包，再放 `release.json`。目录可用环境变量 `ARK_RELEASE_DIR` 改到别处。

| 接口 | 说明 |
|---|---|
| `GET /api/app_release` | 当前版本：`version_code`、`version_name`、`notes`、`size`；还没发布时 `release` 为 `null` |
| `GET /api/app_download` | 下载安装包，浏览器打开即可下载；还没发布时返回 404 |

两个接口都不用登录，外网地址是 `/_v024/minigames/pass/api/app_release` 和 `/_v024/minigames/pass/api/app_download`。发布后，登录页和「我的」页会出现下载入口（苹果设备不显示）。

APP 在启动和回到前台时检查更新，最多每 30 分钟一次；点「稍后」后 24 小时内不再弹出，在「我的」页可以手动检查。玩家确认后，APP 自己下载并调起系统安装；第一次更新时，系统会要求允许「安装未知应用」。签名不同或版本更低的包，系统会拒绝安装。

页面自身也会检查更新：`index.html` 里 `app.js` 的版本戳变了，还开着旧页面的玩家会收到刷新提示。所以改前端时要更新版本戳；农庄页用同一个戳，在 `farm/index.html` 里，一起替换。

### 注意

- 签名文件不存在时会自动新建。之后每次更新都要用同一个签名文件和密码，请放在仓库外并备份；丢了的话，玩家只能卸载重装。
- 网址在打包时写进 APP。换网址要重新打包，玩家也要重新安装，所以正式分发前先定好域名。
- 正式分发请用 `https://`；`http://` 会明文传输密码，只适合测试。
- 发新版前，把 `android/build.mjs` 里的 `VERSION_CODE` 加 1，并修改 `VERSION_NAME`，否则 APP 不会认为有更新。

## 管理命令

```bash
cd /opt/ark-game
set -a; . /etc/ark-game.env; set +a

node app/admin.js issue-recovery-code user@example.com
node app/admin.js revoke-sessions user@example.com
node app/admin.js revoke-recovery-codes user@example.com
node app/admin.js list-accounts
node app/admin.js clear-profile RI-XXXXXXXXXX   # 清空违规的昵称和头像
node app/admin.js give-pass RI-XXXXXXXXXX char_002_amiya:3 0 4   # 发一张卡：卡号、钢印号、款式编号（不写就是第一种）
node app/admin.js market-status
```

## 设计/卡面脚本

- `design/card3d/`：3D 检视原型（HTML/CSS、样例素材、截图）。
- `design/card3d-all/make-cards.py`：一条命令做卡，用法见下面的「做卡」。
- `design/farm/`：画农庄的作物、动物和鱼，再抠底存成页面用的图。
- `design/bust/make-bust.py`：从放大立绘裁出干员半身像（`media/bust/`），默认只补缺的。
- `design/play/`：裁两个新玩法的海报人物和远征的标题字体。
- `design/card3d-all/` 里的 `build-cards.mjs`、`resolve-*.mjs`、`render-*` 是早先版式的卡面脚本，需要另装 Playwright；现在的 2–5 星卡面是外部成套换入的，仓库里没有从头画它们的脚本。
- 全部卡面素材已经随 `public/.../media/` 提供，只玩或改游戏不需要重新生成。
- 预览合集 `ark-pass-card-v6.1-previews.zip` 超过 GitHub 单文件限制，已拆成两个均小于 100 MB 的分卷，放在 `design/card3d-all/`：
  - `ark-pass-card-v6.1-previews.zip.part-00`（94,371,840 bytes）
  - `ark-pass-card-v6.1-previews.zip.part-01`（81,275,265 bytes）
  - 合并后原 ZIP 的 SHA-256：`205413556660495ffbc3ab6ca1cf33ec3095a4b29979fbcc2c4721239120975b`
  - Linux/macOS 合并：
    ```bash
    cd design/card3d-all
    cat ark-pass-card-v6.1-previews.zip.part-00 ark-pass-card-v6.1-previews.zip.part-01 > ark-pass-card-v6.1-previews.zip
    ```
  - Windows 命令提示符合并：
    ```bat
    cd design\card3d-all
    copy /b ark-pass-card-v6.1-previews.zip.part-00+ark-pass-card-v6.1-previews.zip.part-01 ark-pass-card-v6.1-previews.zip
    ```
    合并后校验：
    ```powershell
    Get-FileHash .\ark-pass-card-v6.1-previews.zip -Algorithm SHA256
    ```
  - 解压前必须先合并；`design/card3d-all/README.md` 也保留了生成脚本。
- 设计脚本通过环境变量指定地址：`ARK_PASS_API_BASE`（默认 `http://127.0.0.1:3010`）和 `ARK_PASS_PUBLIC_BASE`（默认 `http://127.0.0.1/_v024/minigames/pass`），不要在脚本中写死服务器地址或 IP。

### 做卡

从精一和精二的成品卡面做出其余素材：精一立绘、深度图、两种大隐藏和仓库、图鉴里用的小图。需要 Python 3.9 以上，不用显卡；画小图还要 Node 22 以上和本机的 Edge 或 Chrome，只改了卡面画法时单独跑 `node tools/make-thumbs.mjs`。

```bash
pip install -r design/card3d-all/requirements.txt
python design/card3d-all/make-cards.py
```

它会看缺什么就补什么，已有的不动。模型自动下载到 `.tools/card-models/`，只下用得到的，全部约 1.2 GB，断了再运行会接着下。连不上 huggingface.co 时，把环境变量 `HF_ENDPOINT` 设成镜像的网址。

| 想做的事 | 做法 |
|---|---|
| 重做某一张 | 删掉它的图再运行。大隐藏删 `media/card-faces/` 里的卡面，深度图删 `media/card-depth/` 里的，精一立绘删 `media/card-art/` 里的 |
| 大隐藏的人物认错了 | 在 `make-people.py` 的 `SPOTS` 里给这位干员标几个点（人物上的、背景上的），删掉 `.tools/card-work/` 和这位干员的两张大隐藏卡面再运行 |
| 精一和精二的卡面整套换过 | `python design/card3d-all/make-cards.py --all`，全部重做，会覆盖现有的图。`SPOTS` 是照现在的画面标的，换了画面要重新标 |

重做过已有的图，要把 `app/catalog.js` 的 `ART_VERSION` 加 1，不然玩家会看到浏览器里的旧图。

它依次调用 `make-cutout.py`（抠精一立绘）、`make-figure.py`（下载官方全身立绘，按卡面上的位置摆好，换掉抠出来的精一立绘；连不上时把环境变量 `ARK_ART_HOST` 设成镜像的网址）、`make-depth.py`（深度图）、`make-people.py`（重抠自动认不准的人物）和 `make-stars.py`（画星星、做大隐藏），单独的用法写在各自开头。

### AI 超分用的立绘

「我的 → 卡片画质 → AI 超分」会换上放大两倍的立绘。这些图在 `media/card-hd/`，共 1062 张、约 493 MB，已经随仓库一起下载，不用自己做；缺了哪张，那张卡就和「高清」显示的一样。换过立绘或加了新卡，才需要用有 NVIDIA 显卡的电脑补做（全部重做约一小时，中断了可以接着跑）：

```bash
python design/card3d-all/make-hd.py RealESRGAN_x4plus_anime_6B.pth
```

需要的包和模型的下载地址写在脚本开头。已经有的图会跳过，换过立绘就先删掉 `media/card-hd/` 里对应的几张再运行。

### 加新干员

1. 在 `data/catalog.json` 对应期数的 `operators` 里加一项，字段照旁边的写。`id` 不能和别人重复；`title` 是印在文件名里的英文名；`editions` 是卡的张数（1 只有精一，2 有精一和精二）；`stars` 是官方星级，会印在卡面上；`core` 决定概率，6 星干员写 `true`，其余写 `false`。
2. 把素材放进同一个文件夹：
   - `<id>_1.jpg`、`<id>_2.jpg`：精一、精二的成品卡面，700×1400，版式要和现有卡面完全一样，精一的背景也要是那张共用的深蓝底图。`editions` 为 1 时只要精一。
   - `<id>_2.webp`：精二立绘，没有边框和文字，宽高 1:2，取景和精二卡面一致。
3. 运行下面的命令。编号、星星和星标的外框会自动印上去，两份 `card-assets.json` 也会自动更新；`core` 且 `editions` 为 2 的会一并做出两张大隐藏。

   ```bash
   python design/card3d-all/make-cards.py --add 素材文件夹
   ```
4. 用 `npm run dev` 看效果。`test/account.test.mjs` 里卡的张数要跟着改，再运行 `npm test`；本文开头和页面公告里的张数也按需要更新。

每一期原来都是 14 张。多放几张也能运行，只是这一期里每张的概率会变低。

## 数据与隐私

- 本仓库不包含线上 SQLite 数据库、会话 Cookie、账号密码、服务器 IP、服务器域名、运维备份或第三方 API 密钥。
- 生产环境请自行生成 `/etc/ark-game.env`，不要把生成的 env、数据库或密钥提交到 Git。
- 账号密码使用 scrypt 哈希；会话 Cookie 为 HttpOnly + SameSite；游客设备映射存服务端数据库。
- 部署配置中的 `your-domain.example` 是占位符，请按自己的服务器/域名修改后再执行 bootstrap。

## 权利声明

本项目是非商业同人游戏，与《明日方舟》/鹰角网络无隶属关系；相关角色、名称与素材权利归原权利方所有。若权利方要求，请下架或删除相关内容。代码与素材仅用于非商业同人交流。
