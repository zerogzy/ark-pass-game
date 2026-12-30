# 部署与仓库元文件

nginx / systemd / 一键部署脚本，以及仓库根目录的说明、依赖声明与忽略规则。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`.env.example`](#f-d4dae00d11) | 18 | 11 | 环境变量样例文件，对应服务器上的 `/etc/ark-game.env`（root 属主、权限 600，由 systemd 的 `EnvironmentFile` 加载）；共 1… |
| [`.gitignore`](#f-a5cc2925ca) | 19 | 19 | Git 忽略规则，核心目的是不让线上数据和密钥进仓库：忽略 `node_modules/`、`*.log`、系统垃圾文件（`.DS_Store`、`Thumbs.db`）、`.e… |
| [`CLAUDE.md`](#f-2d5d10cfc5) | 34 | 3 | 给 Claude Code 的项目规则，每次会话自动加载。规定两件事：找代码、加功能之前先读 `code-index/` 索引再按位置核实源码，不凭印象；改了 `code-ind… |
| [`NOTICE.md`](#f-392074a183) | 9 | 1 | 权利声明文件，共五条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；农… |
| [`README.md`](#f-8ec9a00bfd) | 353 | 22 | 项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 784 款通行证、卡面和界面用官方星级、四类卡在两个卡池的固定概率、大隐藏（6 星干员和阿… |
| [`TODO.md`](#f-b5b096f958) | 29 | 4 |  |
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
| [`public/_v024/minigames/pass/media/units/char_002_amiya.bin`](#f-1a3699f1f8) | 526 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_003_kalts.bin`](#f-2a3acaea4b) | 500 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_010_chen.bin`](#f-4a0199bd4e) | 1,032 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_1028_texas2.bin`](#f-e3ba3bf268) | 629 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_103_angel.bin`](#f-3adbc4aa91) | 306 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_1046_sbell2.bin`](#f-a3f4141df6) | 1,644 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_113_cqbw.bin`](#f-3a7ab4a4b8) | 501 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_129_bluep.bin`](#f-8059336b7a) | 305 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_136_hsguma.bin`](#f-d20e65959f) | 394 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_180_amgoat.bin`](#f-6bddd2cc0e) | 476 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_222_bpipe.bin`](#f-24afda19ce) | 540 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_249_mlyss.bin`](#f-4b6ca75ca2) | 775 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_250_phatom.bin`](#f-0f3990349e) | 729 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_350_surtr.bin`](#f-b91691f815) | 1,038 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_358_lisa.bin`](#f-6e74149bd2) | 629 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_4027_heyak.bin`](#f-d484e17d90) | 1,339 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_421_crow.bin`](#f-cbc4670ef3) | 569 | 1 |  |
| [`public/_v024/minigames/pass/media/units/char_450_necras.bin`](#f-5cd5891c85) | 1,201 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1000_gopro.bin`](#f-2f111e5523) | 190 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1001_bigbo.bin`](#f-080813f201) | 346 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1002_nsabr.bin`](#f-4c53062eea) | 227 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1003_ncbow.bin`](#f-8d0cd8797e) | 228 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1006_shield.bin`](#f-1e8e39273d) | 223 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1007_slime.bin`](#f-b61ae87d99) | 72 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1010_demon.bin`](#f-d7af3cf6cf) | 805 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1011_wizard.bin`](#f-de41e676ec) | 195 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1012_dcross.bin`](#f-214f4a1d3c) | 334 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1015_litamr.bin`](#f-9d284b3712) | 205 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1016_diaman.bin`](#f-59f2d2c8eb) | 115 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1019_jshoot.bin`](#f-dad487177a) | 247 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1021_bslime.bin`](#f-3dcc2d7b3b) | 110 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1022_dmage.bin`](#f-d637c79b68) | 295 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1025_reveng.bin`](#f-5fa5a5aa26) | 252 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1027_mob.bin`](#f-4405330f78) | 214 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1041_lazerd.bin`](#f-23edf3ade8) | 193 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1043_zomsbr.bin`](#f-cb91be958b) | 230 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1044_zomstr_2.bin`](#f-1f97014a1d) | 282 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1062_rager_2.bin`](#f-2b01cbecdc) | 267 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1063_rageth.bin`](#f-7c8c7072cb) | 314 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1064_snsbr.bin`](#f-3f782f9591) | 274 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1066_snbow.bin`](#f-bfcd91d319) | 277 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1067_snslime.bin`](#f-8ceaf8906c) | 143 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1068_snmage.bin`](#f-7d640f5a90) | 259 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1069_icebrk.bin`](#f-55929f1f7a) | 192 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1072_dlancer.bin`](#f-fb069cab2c) | 339 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1074_dbskar_2.bin`](#f-db6ae51a18) | 303 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1075_dmgswd.bin`](#f-9f731ce215) | 355 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1078_sotisc.bin`](#f-7c6ac3815d) | 220 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1080_sotidp.bin`](#f-86ec62759f) | 281 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1081_sotisd_2.bin`](#f-e9068984e0) | 258 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1090_mdsnpr.bin`](#f-d1f0848e8c) | 326 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1091_mdhmmr.bin`](#f-e54cedafc0) | 347 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1092_mdgint.bin`](#f-18646b8769) | 253 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1111_ucommd.bin`](#f-ed6ae77f11) | 248 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1500_skulsr.bin`](#f-28da115b5f) | 379 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1501_demonk.bin`](#f-96b998ba72) | 473 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1502_crowns.bin`](#f-02c635ceee) | 912 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1503_talula.bin`](#f-a53eb0b4e9) | 622 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1505_frstar.bin`](#f-859de075bb) | 404 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1506_patrt.bin`](#f-071be0c984) | 612 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1507_mephi.bin`](#f-2b8d99fb47) | 381 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1508_faust.bin`](#f-d1c57f4f6c) | 417 | 1 |  |
| [`public/_v024/minigames/pass/media/units/enemy_1515_bsnake.bin`](#f-98fb3bc3e2) | 1,197 | 1 |  |
| [`public/_v024/minigames/pass/media/units/index.json`](#f-746751d881) | 269 | 6 |  |
| [`public/_v024/minigames/pass/media/units/token_10002_kalts_mon3tr.bin`](#f-1f92a8f73f) | 297 | 1 |  |
| [`public/_v024/minigames/pass/media/units/token_10030_mlyss_wtrman.bin`](#f-0194e37bbb) | 666 | 1 |  |
| [`public/_v024/minigames/pass/media/units/token_10043_necras_skeltn.bin`](#f-637785a63a) | 814 | 1 |  |
| [`test/account.test.mjs`](#f-1c8d3be68c) | 277 | 101 | 账号测试：用临时数据库核对绑定和重开存档不会多出缘元、签到低保不能靠换存档重复领，以及昵称头像的校验、卡池的分档与概率、大隐藏怎么来、款式概率、磨损分布、特殊款式不自动售卖，以及… |
| [`test/code-style.test.mjs`](#f-3020246dc4) | 72 | 23 | 代码行数规范的测试：检查整个仓库，并验证检查器能拦住超行数、删空行、并行、超长行和放宽旧账。 |
| [`test/dev.test.mjs`](#f-74e3acff70) | 124 | 39 | 本地预览 `app/dev.js` 的测试：用临时数据库和空闲端口真正启动一次，核对页面（含两个新玩法页引用的文件）、图片、图标、接口转发、登录状态和越界路径；`npm test… |
| [`test/duel-arena.test.mjs`](#f-979e29991e) | 273 | 70 | 九宫对弈擂台的测试：挑对手、陪练、积分、守阵胜负、次数、赛季更替和奖励期限、榜单、资料缓存。 |
| [`test/duel-lab.mjs`](#f-a28a634870) | 66 | 24 | 对弈接口测试共用的临时数据库、建玩家和摆残局的工具。 |
| [`test/duel-play.test.mjs`](#f-5e1b83127f) | 271 | 59 | 九宫对弈接口的测试：开局、走棋、事件、重发、暗手不泄漏、守擂和今日对局的奖励、残局过期。 |
| [`test/duel-points.test.mjs`](#f-7d5a80c6da) | 164 | 75 | 九宫对弈点数表、守擂人、今日对局、陪练、难度分档和组牌校验的测试。 |
| [`test/duel-rules.test.mjs`](#f-a14eb4aa97) | 194 | 55 | 九宫对弈规则和电脑的测试：每条规约、组合、连锁先后、张数一样时的胜负。 |
| [`test/duel-ui.test.mjs`](#f-38cb8475f2) | 68 | 24 | 九宫对弈前端的测试：前端推演和服务端一致，自动组牌合规。 |
| [`test/expedition-api.test.mjs`](#f-01c3c02bc1) | 262 | 69 | 远征接口的测试：开局核对、续局、重发、奖励次数、深度解锁、图录、周榜和路由，用临时数据库。 |
| [`test/expedition-art.test.mjs`](#f-4f6ce0d59a) | 41 | 18 |  |
| [`test/expedition-bands.test.mjs`](#f-2fceee4973) | 206 | 74 |  |
| [`test/expedition-brief.test.mjs`](#f-2f29d8e442) | 80 | 52 | 逐张核对小牌面的要点和整句说明，以后加牌漏写会失败。 |
| [`test/expedition-chips.test.mjs`](#f-889b7935dd) | 150 | 54 |  |
| [`test/expedition-content.test.mjs`](#f-158212eb1e) | 179 | 80 | 远征内容的测试：每张牌、每件收藏品和加成真打一遍，与说明逐项比对，并检查内容数量。 |
| [`test/expedition-engine.test.mjs`](#f-1a3672fe05) | 251 | 98 | 远征规则的测试：结算顺序、状态、意图、阶段、路线、整局流程、计分和信息不泄漏。 |
| [`test/expedition-fair.test.mjs`](#f-9186dd5698) | 168 | 54 | 远征的公平性测试：意图数字等于实际伤害，同一回合不能无限打下去。 |
| [`test/expedition-field.test.mjs`](#f-a294dda721) | 61 | 17 |  |
| [`test/expedition-front.test.mjs`](#f-8a652ccc37) | 80 | 31 | 不开浏览器测远征网页：开局接回进行中的一局、小牌面画全要点。 |
| [`test/expedition-kit.mjs`](#f-9b5e6780b0) | 133 | 32 | 远征测试共用：摆指定的战斗局面，把说明和事件整理成可比对的样子。 |
| [`test/expedition-ops.test.mjs`](#f-b4a50bdc71) | 219 | 83 |  |
| [`test/expedition-ops2.test.mjs`](#f-777a1df580) | 256 | 91 |  |
| [`test/expedition-relics.test.mjs`](#f-fca3152f69) | 357 | 143 |  |
| [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) | 68 | 24 |  |
| [`test/expedition-rooms.test.mjs`](#f-441b978ea8) | 304 | 91 |  |
| [`test/expedition-rooms2.test.mjs`](#f-1f873f3209) | 281 | 76 |  |
| [`test/expedition-rooms3.test.mjs`](#f-b59767a71b) | 272 | 85 |  |
| [`test/expedition-run.test.mjs`](#f-161a20d8f6) | 142 | 46 |  |
| [`test/expedition-save.test.mjs`](#f-e319e47870) | 66 | 26 |  |
| [`test/expedition-scenes.test.mjs`](#f-904f6bb4f1) | 53 | 30 |  |
| [`test/expedition-shop.test.mjs`](#f-e09471292c) | 114 | 51 |  |
| [`test/expedition-stage-plan.test.mjs`](#f-86242ecf7d) | 60 | 30 |  |
| [`test/expedition-triggers.test.mjs`](#f-4c4f43a98b) | 107 | 43 |  |
| [`test/expedition-units.test.mjs`](#f-cf64b8f742) | 73 | 25 |  |
| [`test/expedition-upgrade.test.mjs`](#f-0a2c98c07d) | 53 | 18 |  |
| [`test/expedition-whole-kit.mjs`](#f-55f1633ac3) | 53 | 16 |  |
| [`test/expedition-whole1.test.mjs`](#f-f97ad486ef) | 5 | 4 |  |
| [`test/expedition-whole2.test.mjs`](#f-4b6269fb0c) | 5 | 4 |  |
| [`test/expedition-whole3.test.mjs`](#f-d8a9d0a401) | 5 | 4 |  |
| [`test/farm-engine.test.mjs`](#f-03ffc72a11) | 403 | 71 | 农庄规则引擎的测试：不经过接口，直接用 `app/farm.js` 载入的引擎检查各项规则，并确认网页端的文件已同步。`npm test` 运行。 |
| [`test/farm.test.mjs`](#f-2992658507) | 300 | 76 | 农庄接口的测试：存取、好友、串门、旧存档升级、防刷钱和怪参数，用临时数据库。`npm test` 运行。 |
| [`test/fixtures/expedition-1.33.1.json`](#f-42faae4fd2) | 1 | 31 |  |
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
| [`tools/expedition-bot.mjs`](#f-3e24959710) | 233 | 74 | 模拟和测试用的电脑玩家，正式服务端不引用。 |
| [`tools/expedition-loops.mjs`](#f-859036633c) | 172 | 72 | 找同一回合能无限打下去的牌组：薄牌组配上全部能抽牌、回费的收藏品，两种牌以内全查，更多种的随机抽查。 |
| [`tools/expedition-sim.mjs`](#f-a5cb5674d9) | 278 | 107 | 平衡模拟脚本：低中高三种队伍各跑几百局，统计通关率、每样东西的贡献，也能逐张比较专属牌、逐件比较收藏品。 |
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

> ⚠️（代码已改，这段说明待核对）权利声明文件，共五条：本项目是非商业同人作品，与 Hypergryph / 鹰角网络及《明日方舟》官方无隶属关系；角色名称、形象与素材权利归原权利方，权利方要求时应下架或删除；农庄的作物、食材、动物和鱼用 Z-Image-Turbo 画成，画法在 `design/farm/`；代码不附带商业使用授权，二次分发或部署需遵守原素材与平台条款；仓库不包含真实账号、线上数据库、会话、服务器 IP、域名、备份或任何密钥。纯文档，不被任何代码读取。

- 类型 markdown · 9 行 · 1,871 字节 · blob `f3335dc465` · 解析：Markdown 标题 · 索引单元 1
- 引用：[`design/props/official.json`](07-design-data.md#f-7b9e1f3a8a)

- <a id="u-bd5eb025db"></a>L1–9 `# NOTICE / 权利声明`

### `README.md` <a id="f-8ec9a00bfd"></a>

> ⚠️（代码已改，这段说明待核对）项目总说明（中文）：介绍「缘缘庄通行证」是非商业同人网页游戏及其功能清单（56 期 / 784 款通行证、卡面和界面用官方星级、四类卡在两个卡池的固定概率、大隐藏（6 星干员和阿米娅的精二，红色和白色棱彩各一张）怎么来、仓库、图鉴、3D 卡面检视、默认款式（素面，红色大隐藏叫猩红、棱彩大隐藏叫殿堂）与小概率特殊款式（6 星精二三种，其余三类各四种，大隐藏另有自己的，含按深度图分前后的立体卡与光栅卡，磨损最高 50%）、随机且同款不重复的钢印号、默认款式单抽与连抽的磨损差别、分享图片、逐张翻开的连抽、公开展示、模拟股市（囤股与杠杆）、每日签到与每周低保、农庄、手机五个入口与安卓 APP、设备绑定游客（新手缘元每台设备只发一次）、自定义昵称和头像、正式账号等）、技术栈和仓库目录结构。给出在 Linux 上克隆到 `/opt/ark-game` 后执行 `deploy/bootstrap.sh` 的搭建步骤与首次运行行为（含有 CDN 时怎么设 `ARK_TRUST_PROXY`）、用 `npm run dev` 在本地运行的方法、需要的 Node 版本、`node app/admin.js` 的七个管理子命令（含清空违规昵称头像的 `clear-profile` 和手动发卡的 `give-pass`）。「模拟股市」一节说明两种玩法、财报夜和相关环境变量，并提醒改数值前先看 `app/market-engine.js` 开头的说明，「农庄」一节说明收入没有每日上限、施肥、加工与客栈、每天 04:00 换庄务天气、加好友要对方同意、旧存档自动升级，以及改数值、引擎或样式后要运行 `tools/sync-farm.mjs`，「九宫对弈」「残响远征」两节说明怎么玩、残局和赛季奖励留 30 天、代码在哪、怎么用 Node 20 跑模拟和重裁标题字体，「签到与低保」一节说明发放数额与来源、领取记录同时记在设备上，「安卓 APP」一节说明打包命令、发布方法、两个下载接口、在线更新的规则、签名文件备份、换网址要重新打包和版本号修改。还说明 `design/` 下脚本的用途（含画农庄图的 `design/farm/`、裁半身像的 `design/bust/`、裁海报和字体的 `design/play/`）、用 `make-cards.py` 一条命令做卡（补缺、重做某一张、整套换卡面）和加新干员的步骤、预览包两个分卷的大小与合并校验方法（含 SHA-256）、设计脚本用的 `ARK_PASS_API_BASE` 与 `ARK_PASS_PUBLIC_BASE` 环境变量，以及数据隐私和权利声明；「AI 超分用的立绘」一节说明放大的立绘在 `media/card-hd/`、随仓库一起下载，换立绘或加卡后用 `make-hd.py` 补做；做卡一节说明小图由 `tools/make-thumbs.mjs` 画（要 Node 22 和 Edge 或 Chrome）；仓库目录结构里也列出改着色器时对比耗时和画面的 `tools/shader-bench.mjs`。

- 类型 markdown · 353 行 · 24,888 字节 · blob `6ef0fbf7d5` · 解析：Markdown 标题 · 索引单元 22
- 引用：[`android/build.mjs`](#f-d790f97635)、[`app/admin.js`](02-backend.md#f-fefad14ecf)、[`app/auth.js`](02-backend.md#f-e8a50a699f)、[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/duel/ai.js`](02-backend.md#f-f4f068864b)、[`app/farm.js`](02-backend.md#f-91f4013c4d)、[`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2)、[`app/market-engine.js`](02-backend.md#f-f47d7fe5fa)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`app/release.js`](02-backend.md#f-39429b437c)、[`app/state.js`](02-backend.md#f-607e749407)、[`app/welfare.js`](02-backend.md#f-3d3e3342a2)、[`data/card-assets.json`](08-data.md#f-38644af639)、[`data/catalog.json`](08-data.md#f-1ae6b22425)、[`data/farm-catalog.json`](08-data.md#f-06002241b1)、[`data/seed-state.json`](08-data.md#f-8b7f2f70cc)、[`deploy/ark-game.nginx.conf`](#f-7899303cbe)、[`deploy/ark-game.service`](#f-d0262d13f3)、[`deploy/bootstrap.sh`](#f-f6fa93b13c)、[`design/bust/make-bust.py`](06-design-code.md#f-a962737481)、[`design/card3d-all/README.md`](07-design-data.md#f-f173d66589)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54)、[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37)、[`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e)、[`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378)、[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c)、[`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634)、[`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c)、[`design/play/make-font.py`](06-design-code.md#f-48e7ccd540)、[`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563)、[`test/account.test.mjs`](#f-1c8d3be68c)、[`tools/code-style-baseline.json`](#f-e52031e5cc)、[`tools/code-style.mjs`](#f-3cfa920ff2)、[`tools/duel-sim.mjs`](#f-8daede52f2)、[`tools/expedition-loops.mjs`](#f-859036633c)、[`tools/expedition-sim.mjs`](#f-a5cb5674d9)、[`tools/make-thumbs.mjs`](#f-b48060cc43)、[`tools/shader-bench.mjs`](#f-98f9a24828)、[`tools/sync-farm.mjs`](#f-d3c24d9802)

- <a id="u-175d58d8fa"></a>L1–353 `# 缘缘庄通行证 · Ark Pass Game`
  - <a id="u-046c57aca3"></a>L7–38 `## 功能`
  - <a id="u-627112a69d"></a>L39–46 `## 技术栈`
  - <a id="u-52b395e640"></a>L47–81 `## 仓库结构`
  - <a id="u-a350b9b78d"></a>L82–123 `## 快速搭建`
    - <a id="u-dfca7e5819"></a>L109–123 `### 首次运行行为`
  - <a id="u-1529ef876c"></a>L124–139 `## 本地运行（开发）`
  - <a id="u-15d85e1e23"></a>L140–159 `## 模拟股市`
  - <a id="u-c405046a69"></a>L160–175 `## 农庄`
  - <a id="u-c9e9481086"></a>L176–190 `## 九宫对弈`
  - <a id="u-6a05cbea40"></a>L191–211 `## 残响远征`
  - <a id="u-d32df7e106"></a>L212–218 `## 签到与低保`
  - <a id="u-8e7d9bfdc0"></a>L219–252 `## 安卓 APP`
    - <a id="u-d363eba827"></a>L231–245 `### 发布与在线更新`
    - <a id="u-0f34fc83ff"></a>L246–252 `### 注意`
  - <a id="u-884a33708c"></a>L253–267 `## 管理命令`
  - <a id="u-639fe7e777"></a>L268–343 `## 设计/卡面脚本`
    - <a id="u-e070e93044"></a>L298–318 `### 做卡`
    - <a id="u-bdf88b33d7"></a>L319–328 `### AI 超分用的立绘`
    - <a id="u-6d186b28f9"></a>L329–343 `### 加新干员`
  - <a id="u-8199147e26"></a>L344–350 `## 数据与隐私`
  - <a id="u-fb6f73fbe4"></a>L351–353 `## 权利声明`

### `TODO.md` <a id="f-b5b096f958"></a>

> （小结待补）

- 类型 markdown · 29 行 · 2,127 字节 · blob `c048e48458` · 解析：Markdown 标题 · 索引单元 4

- <a id="u-fcabab9333"></a>L1–29 `# 待办`
  - <a id="u-e22e062e35"></a>L5–21 `## 残响远征`
  - <a id="u-216bd4f380"></a>L22–25 `## 代码索引`
  - <a id="u-90265ff003"></a>L26–29 `## 更早留下的`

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

> ⚠️（代码已改，这段说明待核对）安卓 APP 打包脚本，不依赖 Gradle：传入游戏网址和签名文件，依次编译资源、Java 和 dex，对齐并签名，输出 `android/build/ark-pass-<版本名>.apk` 和发布用的 `release.json`。需要 JDK 17 以上和安卓 SDK 35；签名密码从 `ARK_KEYSTORE_PASSWORD` 读取，签名文件不存在时会新建。在系统临时目录里打包，因为 `aapt2` 不认中文路径。

- 类型 js · 81 行 · 5,554 字节 · blob `7ff8137dff` · 解析：acorn (module) · 索引单元 47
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
| <a id="u-8fdad72fc9"></a>L13 | const | `VERSION_NAME` | ⚠️（代码已改，这段说明待核对）APP 的版本名，写进 APK、浏览器标识（`ArkPassApp/` 后面的部分）、输出文件名和 `release.json`；发新版时手动修改。 |  |
| <a id="u-e6c976da25"></a>L14 | const | `VERSION_CODE` | ⚠️（代码已改，这段说明待核对）APP 的版本号，发新版时要加 1，否则 APP 和系统都不认为是更新。 |  |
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

> ⚠️（代码已改，这段说明待核对）生产环境的 nginx 站点配置，由 `deploy/bootstrap.sh` 安装为 `/etc/nginx/conf.d/ark-game.conf`。只有一个 `server` 块：监听 80 端口，以 `/opt/ark-game/public` 为根提供前端静态文件，把 `/_v024/minigames/pass/api/` 反向代理到 `127.0.0.1:3010/api/`、把 `/healthz` 反向代理到后端健康检查，并按文件类别设置缓存策略（HTML `no-store`，脚本、样式、字体等带 `?v=` 版本戳的缓存一年、不带的不缓存，`vendor/` 缓存 30 天，`media/` 与 `farm/assets/` 素材缓存 7 天）。不含 HTTPS 配置，`server_name _` 是占位符（README 让用 `sed` 换成自己的域名），后端端口 `3010` 写死，改 `ARK_PORT` 时要同步改这里。

- 类型 nginx · 108 行 · 3,588 字节 · blob `3224698821` · 解析：nginx 花括号/分号 · 索引单元 15
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`app/dev.js`](02-backend.md#f-533c6ec596)、[`test/play.test.mjs`](#f-8b8f642c89)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-92484a2b34"></a>L4–7 | 区块 | `map $arg_v $ark_game_cache` <br>`"" "no-store"` `default "public, max-age=31536000, immutable"` | 按网址里的 `v` 参数决定缓存：没带版本戳的 `no-store`，带了的缓存一年（版本戳每次发版都会换），结果放在 `$ark_game_cache`。 |
| <a id="u-eaa6b54344"></a>L9–108 | 区块 | `server` <br>`listen 80` `server_name _` `root /opt/ark-game/public` `index index.html` `charset utf-8` `client_max_body_size 2m` `access_log /var/log/nginx/ark-game.access.log` `error_log /var/log/nginx/ark-game.error.log` `gzip on` `gzip_min_length 512` `gzip_comp_level 5` `gzip_vary on` `gzip_proxied any` `gzip_types text/css application/javascript application/json application/manifest+json ima…` | ⚠️（代码已改，这段说明待核对）整个站点唯一的 `server` 块：`listen 80`（没有 TLS）、`server_name _`（占位，README 让替换成自己的域名）、`root /opt/ark-game/public`、`charset utf-8`、`client_max_body_size 2m`（与后端 `config.bodyLimit` 默认的 2 MiB 一致）、访问/错误日志写到 `/var/log/nginx/ark-game.access.log` 和 `ark-game.error.log`。开启 gzip（响应不小于 512 字节、压缩级别 5，覆盖 CSS、JS、JSON、manifest、SVG），内含 13 个 `location`：API 反代、健康检查、主页、农庄页和两个新玩法页的 HTML 禁缓存、脚本样式按版本戳缓存、`vendor/` 缓存 30 天、`media/` 与 `farm/assets/` 长缓存、其余静态文件、根路径和 `/favicon.ico` 跳转、兜底 404 和隐藏文件拒绝访问。 |
| <a id="u-815db72548"></a>L32–45 | 区块 | ↳ `location /_v024/minigames/pass/api/` <br>`proxy_pass http://127.0.0.1:3010/api/` `proxy_http_version 1.1` `proxy_set_header Host $host` `proxy_set_header X-Real-IP $remote_addr` `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for` `proxy_set_header X-Forwarded-Proto $scheme` `proxy_connect_timeout 5s` `proxy_read_timeout 60s` `proxy_send_timeout 60s` | 把公开路径 `/_v024/minigames/pass/api/*` 去掉页面前缀后反向代理到 `http://127.0.0.1:3010/api/*`；之所以带前缀，是因为前端 `app.js`、`showcase.js` 用相对路径 `./api/...` 发请求。使用 HTTP/1.1，转发 `Host`、`X-Real-IP`、`X-Forwarded-For`、`X-Forwarded-Proto`：`X-Forwarded-For` 是把对方地址接在客户端带来的内容后面，后端按 `ARK_TRUST_PROXY` 的层数从右边数，得到真实 `req.ip`（限流、会话记录用），`app/auth.js` 的 `isSecureRequest` 靠 `X-Forwarded-Proto` 决定 Cookie 是否加 `Secure`。连接超时 5 秒，读、写超时各 60 秒；端口 `3010` 写死，需与 `ARK_PORT` 一致。 |
| <a id="u-48e78d8566"></a>L47–51 | 区块 | ↳ `location = /healthz` <br>`proxy_pass http://127.0.0.1:3010/healthz` `proxy_set_header Host $host` `proxy_set_header X-Forwarded-Proto $scheme` | 精确匹配 `/healthz`，反向代理到后端的 `GET /healthz`（`app/server.js` 返回 `{ ok: true }`），只转发 `Host` 和 `X-Forwarded-Proto`。供外部探活或监控确认 API 进程在线。 |
| <a id="u-99b4fcdbc5"></a>L55–58 | 区块 | ↳ `location = /_v024/minigames/pass/` <br>`add_header Cache-Control "no-store"` `try_files /_v024/minigames/pass/index.html =404` | 精确匹配游戏入口目录 URL `/_v024/minigames/pass/`，用 `try_files` 直接返回同目录的 `index.html`（文件不存在则 404），并加 `Cache-Control: no-store`。UI 壳文件名不带内容哈希，禁止缓存是为了重新部署后浏览器下一次请求就能拿到新版。 |
| <a id="u-cbe041d69b"></a>L63–66 | 区块 | ↳ `location ~ ^/_v024/minigames/pass/((farm\|play\|duel\|expedition)/)?[\w-]+\.html$` <br>`add_header Cache-Control "no-store"` `try_files $uri =404` | 主页、农庄、两个新玩法和共用外壳目录下的 HTML 都用 `no-store`，发新版后马上生效。 |
| <a id="u-d43a5e5fdb"></a>L68–71 | 区块 | ↳ `location ~ ^/_v024/minigames/pass/((farm\|play\|duel\|expedition)/((css\|js)/(units…` <br>`add_header Cache-Control $ark_game_cache` `try_files $uri =404` | （待补） |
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

### `public/_v024/minigames/pass/media/units/char_002_amiya.bin` <a id="f-1a3699f1f8"></a>

> （小结待补）

- 类型 other · 526 行 · 147,833 字节 · blob `85bb4f6431` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-da6db034db"></a>L1–526 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_003_kalts.bin` <a id="f-2a3acaea4b"></a>

> （小结待补）

- 类型 other · 500 行 · 124,128 字节 · blob `7334b2c1b4` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-b4c6077631"></a>L1–500 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_010_chen.bin` <a id="f-4a0199bd4e"></a>

> （小结待补）

- 类型 other · 1,032 行 · 275,331 字节 · blob `d2322ae796` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-343b6fc5e1"></a>L1–1032 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_1028_texas2.bin` <a id="f-e3ba3bf268"></a>

> （小结待补）

- 类型 other · 629 行 · 155,444 字节 · blob `124afc5f74` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-fd1f9da606"></a>L1–629 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_103_angel.bin` <a id="f-3adbc4aa91"></a>

> （小结待补）

- 类型 other · 306 行 · 83,430 字节 · blob `992abaeef3` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-cdd05c017d"></a>L1–306 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_1046_sbell2.bin` <a id="f-a3f4141df6"></a>

> （小结待补）

- 类型 other · 1,644 行 · 421,730 字节 · blob `4f40ab6c57` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-6874c8a8eb"></a>L1–1644 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_113_cqbw.bin` <a id="f-3a7ab4a4b8"></a>

> （小结待补）

- 类型 other · 501 行 · 128,933 字节 · blob `0e69f21d19` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-ed263adc81"></a>L1–501 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_129_bluep.bin` <a id="f-8059336b7a"></a>

> （小结待补）

- 类型 other · 305 行 · 75,379 字节 · blob `9c443e5ecf` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-0ff3b2dfa7"></a>L1–305 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_136_hsguma.bin` <a id="f-d20e65959f"></a>

> （小结待补）

- 类型 other · 394 行 · 94,408 字节 · blob `4df0f5c438` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-49f2e9b61e"></a>L1–394 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_180_amgoat.bin` <a id="f-6bddd2cc0e"></a>

> （小结待补）

- 类型 other · 476 行 · 124,309 字节 · blob `a1b1619fab` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f909b1db6a"></a>L1–476 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_222_bpipe.bin` <a id="f-24afda19ce"></a>

> （小结待补）

- 类型 other · 540 行 · 137,777 字节 · blob `816974dd63` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-90bfe49070"></a>L1–540 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_249_mlyss.bin` <a id="f-4b6ca75ca2"></a>

> （小结待补）

- 类型 other · 775 行 · 213,330 字节 · blob `dbace9c157` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-7a67fc34a9"></a>L1–775 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_250_phatom.bin` <a id="f-0f3990349e"></a>

> （小结待补）

- 类型 other · 729 行 · 189,983 字节 · blob `a0ed92e669` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3fb5fc0d29"></a>L1–729 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_350_surtr.bin` <a id="f-b91691f815"></a>

> （小结待补）

- 类型 other · 1,038 行 · 262,898 字节 · blob `095518eaea` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d6b71a2568"></a>L1–1038 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_358_lisa.bin` <a id="f-6e74149bd2"></a>

> （小结待补）

- 类型 other · 629 行 · 148,693 字节 · blob `c1d4cdc0fe` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-8c31686eb9"></a>L1–629 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_4027_heyak.bin` <a id="f-d484e17d90"></a>

> （小结待补）

- 类型 other · 1,339 行 · 328,638 字节 · blob `0ec47b289d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-ccd5d51d35"></a>L1–1339 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_421_crow.bin` <a id="f-cbc4670ef3"></a>

> （小结待补）

- 类型 other · 569 行 · 135,585 字节 · blob `279ba8347e` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-9851991f03"></a>L1–569 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/char_450_necras.bin` <a id="f-5cd5891c85"></a>

> （小结待补）

- 类型 other · 1,201 行 · 276,750 字节 · blob `bca050ed5d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d06af4ed9e"></a>L1–1201 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1000_gopro.bin` <a id="f-2f111e5523"></a>

> （小结待补）

- 类型 other · 190 行 · 44,690 字节 · blob `480825f08d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-e0a774f871"></a>L1–190 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1001_bigbo.bin` <a id="f-080813f201"></a>

> （小结待补）

- 类型 other · 346 行 · 88,887 字节 · blob `3d9f468bbb` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f0035f6ada"></a>L1–346 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1002_nsabr.bin` <a id="f-4c53062eea"></a>

> （小结待补）

- 类型 other · 227 行 · 55,727 字节 · blob `25071dcfb1` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-07b69ebbb2"></a>L1–227 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1003_ncbow.bin` <a id="f-8d0cd8797e"></a>

> （小结待补）

- 类型 other · 228 行 · 65,863 字节 · blob `32f1163d29` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d195e388eb"></a>L1–228 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1006_shield.bin` <a id="f-1e8e39273d"></a>

> （小结待补）

- 类型 other · 223 行 · 52,049 字节 · blob `4611afac67` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-2fb52f024c"></a>L1–223 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1007_slime.bin` <a id="f-b61ae87d99"></a>

> （小结待补）

- 类型 other · 72 行 · 17,442 字节 · blob `682cdcd629` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-083dc48141"></a>L1–72 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1010_demon.bin` <a id="f-d7af3cf6cf"></a>

> （小结待补）

- 类型 other · 805 行 · 204,652 字节 · blob `23df6d0a51` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-ee7ef4fdf7"></a>L1–805 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1011_wizard.bin` <a id="f-de41e676ec"></a>

> （小结待补）

- 类型 other · 195 行 · 47,686 字节 · blob `329dffe82d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a642f8c0a4"></a>L1–195 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1012_dcross.bin` <a id="f-214f4a1d3c"></a>

> （小结待补）

- 类型 other · 334 行 · 79,864 字节 · blob `e321a120ff` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c8b9770077"></a>L1–334 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1015_litamr.bin` <a id="f-9d284b3712"></a>

> （小结待补）

- 类型 other · 205 行 · 52,404 字节 · blob `7fef416e12` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-4ade71ce7e"></a>L1–205 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1016_diaman.bin` <a id="f-59f2d2c8eb"></a>

> （小结待补）

- 类型 other · 115 行 · 28,543 字节 · blob `8cefc42f6e` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-7931e184a4"></a>L1–115 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1019_jshoot.bin` <a id="f-dad487177a"></a>

> （小结待补）

- 类型 other · 247 行 · 60,784 字节 · blob `8f6c078cdb` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d03667969c"></a>L1–247 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1021_bslime.bin` <a id="f-3dcc2d7b3b"></a>

> （小结待补）

- 类型 other · 110 行 · 26,152 字节 · blob `f2ca181300` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-0283c42b70"></a>L1–110 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1022_dmage.bin` <a id="f-d637c79b68"></a>

> （小结待补）

- 类型 other · 295 行 · 70,481 字节 · blob `7bea9da34c` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-ed714e474d"></a>L1–295 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1025_reveng.bin` <a id="f-5fa5a5aa26"></a>

> （小结待补）

- 类型 other · 252 行 · 68,959 字节 · blob `57c955404d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-9e5a0734e8"></a>L1–252 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1027_mob.bin` <a id="f-4405330f78"></a>

> （小结待补）

- 类型 other · 214 行 · 51,744 字节 · blob `93aa27a18e` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-04264b80cc"></a>L1–214 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1041_lazerd.bin` <a id="f-23edf3ade8"></a>

> （小结待补）

- 类型 other · 193 行 · 52,035 字节 · blob `9884eb2637` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-aa7e621bcf"></a>L1–193 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1043_zomsbr.bin` <a id="f-cb91be958b"></a>

> （小结待补）

- 类型 other · 230 行 · 60,506 字节 · blob `8229add2fd` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-953c9a579a"></a>L1–230 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1044_zomstr_2.bin` <a id="f-1f97014a1d"></a>

> （小结待补）

- 类型 other · 282 行 · 71,314 字节 · blob `11157f5469` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-bbd0469ee4"></a>L1–282 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1062_rager_2.bin` <a id="f-2b01cbecdc"></a>

> （小结待补）

- 类型 other · 267 行 · 61,868 字节 · blob `0bbfbd260b` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-5cfcd55134"></a>L1–267 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1063_rageth.bin` <a id="f-7c8c7072cb"></a>

> （小结待补）

- 类型 other · 314 行 · 72,564 字节 · blob `e4e5933239` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a70beb8752"></a>L1–314 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1064_snsbr.bin` <a id="f-3f782f9591"></a>

> （小结待补）

- 类型 other · 274 行 · 69,411 字节 · blob `769db3f1c8` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-604a85625f"></a>L1–274 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1066_snbow.bin` <a id="f-bfcd91d319"></a>

> （小结待补）

- 类型 other · 277 行 · 75,956 字节 · blob `ef6c89c8c0` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-acece252f0"></a>L1–277 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1067_snslime.bin` <a id="f-8ceaf8906c"></a>

> （小结待补）

- 类型 other · 143 行 · 40,335 字节 · blob `5c048a36d3` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-7e88fd1423"></a>L1–143 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1068_snmage.bin` <a id="f-7d640f5a90"></a>

> （小结待补）

- 类型 other · 259 行 · 61,427 字节 · blob `479b27f6b3` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-9365438591"></a>L1–259 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1069_icebrk.bin` <a id="f-55929f1f7a"></a>

> （小结待补）

- 类型 other · 192 行 · 52,277 字节 · blob `a0c0384d46` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c1e1e9aea3"></a>L1–192 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1072_dlancer.bin` <a id="f-fb069cab2c"></a>

> （小结待补）

- 类型 other · 339 行 · 85,710 字节 · blob `cfcd5e0057` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a2f5e7121a"></a>L1–339 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1074_dbskar_2.bin` <a id="f-db6ae51a18"></a>

> （小结待补）

- 类型 other · 303 行 · 84,704 字节 · blob `ec3362a01d` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-2c25a1edf3"></a>L1–303 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1075_dmgswd.bin` <a id="f-9f731ce215"></a>

> （小结待补）

- 类型 other · 355 行 · 91,012 字节 · blob `8826b94219` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-4d4c83a4d5"></a>L1–355 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1078_sotisc.bin` <a id="f-7c6ac3815d"></a>

> （小结待补）

- 类型 other · 220 行 · 55,816 字节 · blob `e60d093c4a` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-82c083b63b"></a>L1–220 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1080_sotidp.bin` <a id="f-86ec62759f"></a>

> （小结待补）

- 类型 other · 281 行 · 70,529 字节 · blob `f2d1364643` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-acbd319984"></a>L1–281 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1081_sotisd_2.bin` <a id="f-e9068984e0"></a>

> （小结待补）

- 类型 other · 258 行 · 63,022 字节 · blob `d6153f2c46` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d3bb5c8a52"></a>L1–258 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1090_mdsnpr.bin` <a id="f-d1f0848e8c"></a>

> （小结待补）

- 类型 other · 326 行 · 80,189 字节 · blob `faa3f9e8b4` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-7c11e62edc"></a>L1–326 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1091_mdhmmr.bin` <a id="f-e54cedafc0"></a>

> （小结待补）

- 类型 other · 347 行 · 78,581 字节 · blob `e24e1eeaed` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-14723e1700"></a>L1–347 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1092_mdgint.bin` <a id="f-18646b8769"></a>

> （小结待补）

- 类型 other · 253 行 · 64,449 字节 · blob `3597735c14` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-3719912f5e"></a>L1–253 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1111_ucommd.bin` <a id="f-ed6ae77f11"></a>

> （小结待补）

- 类型 other · 248 行 · 64,289 字节 · blob `85e55ce97a` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-eb48802cf2"></a>L1–248 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1500_skulsr.bin` <a id="f-28da115b5f"></a>

> （小结待补）

- 类型 other · 379 行 · 90,013 字节 · blob `cd8452f107` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-428673a976"></a>L1–379 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1501_demonk.bin` <a id="f-96b998ba72"></a>

> （小结待补）

- 类型 other · 473 行 · 124,564 字节 · blob `d7132bf348` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-ef820e65f2"></a>L1–473 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1502_crowns.bin` <a id="f-02c635ceee"></a>

> （小结待补）

- 类型 other · 912 行 · 250,526 字节 · blob `3102c559c9` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-b85edfb396"></a>L1–912 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1503_talula.bin` <a id="f-a53eb0b4e9"></a>

> （小结待补）

- 类型 other · 622 行 · 174,461 字节 · blob `92d2186b79` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-94b5f115a8"></a>L1–622 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1505_frstar.bin` <a id="f-859de075bb"></a>

> （小结待补）

- 类型 other · 404 行 · 101,201 字节 · blob `a7cc10dfff` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-8c19bb2a26"></a>L1–404 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1506_patrt.bin` <a id="f-071be0c984"></a>

> （小结待补）

- 类型 other · 612 行 · 143,320 字节 · blob `554b0b4418` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-656a30d540"></a>L1–612 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1507_mephi.bin` <a id="f-2b8d99fb47"></a>

> （小结待补）

- 类型 other · 381 行 · 107,740 字节 · blob `1a2249b652` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-d0f7b147d8"></a>L1–381 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1508_faust.bin` <a id="f-d1c57f4f6c"></a>

> （小结待补）

- 类型 other · 417 行 · 111,409 字节 · blob `b08000f69e` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-73c535536d"></a>L1–417 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/enemy_1515_bsnake.bin` <a id="f-98fb3bc3e2"></a>

> （小结待补）

- 类型 other · 1,197 行 · 282,727 字节 · blob `ddc46f2ef8` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-fa4306a685"></a>L1–1197 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/index.json` <a id="f-746751d881"></a>

> （小结待补）

- 类型 json · 269 行 · 4,747 字节 · blob `78e305b0b0` · 解析：JSON.parse + 结构推断 · 索引单元 6
- 被引用：[`design/units/bake.mjs`](06-design-code.md#f-56f39c379c)、[`test/expedition-units.test.mjs`](#f-cf64b8f742)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-c5ec31f9f8"></a>L1–269 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-d3fbf26c8f"></a>`$` | object | 1 | 映射表，键例：`char_222_bpipe` `char_010_chen` `char_350_surtr` | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-c8cfe7ee1e"></a>`$.*` | object | 66 | 2–3 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
| <a id="u-34672aa7bc"></a>`$.*.name` | string | 66 | 例：`风笛` `陈` `史尔特尔`（不同值 >40） | （待补） |
| <a id="u-93541d8baf"></a>`$.*.kind` | string | 66 | `op`×18 `token`×3 `enemy`×45 | （待补） |
| <a id="u-311f34a9b8"></a>`$.*.owner` | string | 3 | `char_003_kalts`×1 `char_249_mlyss`×1 `char_450_necras`×1 | （待补） |

### `public/_v024/minigames/pass/media/units/token_10002_kalts_mon3tr.bin` <a id="f-1f92a8f73f"></a>

> （小结待补）

- 类型 other · 297 行 · 85,733 字节 · blob `6dd5c568d6` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-750abf2237"></a>L1–297 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/token_10030_mlyss_wtrman.bin` <a id="f-0194e37bbb"></a>

> （小结待补）

- 类型 other · 666 行 · 172,144 字节 · blob `8a1b6f95a2` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-a9c9d16236"></a>L1–666 | 文件 | `(整个文件)` | （待补） |

### `public/_v024/minigames/pass/media/units/token_10043_necras_skeltn.bin` <a id="f-637785a63a"></a>

> （小结待补）

- 类型 other · 814 行 · 191,085 字节 · blob `faf57dbe25` · 解析：整文件 · 索引单元 1

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-f43332200e"></a>L1–814 | 文件 | `(整个文件)` | （待补） |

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

> ⚠️（代码已改，这段说明待核对）远征接口的测试：开局核对、续局、重发、奖励次数、深度解锁、图录、周榜和路由，用临时数据库。

- 类型 js · 262 行 · 14,531 字节 · blob `b88f4ce35f` · 解析：acorn (module) · 索引单元 69
- 引用：[`app/config.js`](02-backend.md#f-ac5176d362)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144)、[`app/expedition/index.js`](02-backend.md#f-dc8fba2760)、[`app/expedition/store.js`](02-backend.md#f-c3196939e1)、[`app/util.js`](02-backend.md#f-232b5e880d)、[`test/expedition-bands.test.mjs`](#f-2fceee4973)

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
| <a id="u-94fd28ad46"></a>L13 | const | `{ SIZE_HP }` | （待补） |  |
| <a id="u-faa9a3c558"></a>L14 | const | `{ guide }` | 动态导入图鉴函数。 |  |
| <a id="u-6ab8109baa"></a>L15 | const | `{ closeDb, one, query }` | 动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-d80d5245f7"></a>L16 | const | `{ sha256Hex }` | 动态导入哈希函数，用来造会话。 |  |
| <a id="u-2ba66123b9"></a>L17 | const | `{ default: Fastify }` | 动态导入 Fastify，用来测路由。 |  |
| <a id="u-b29d8f1476"></a>L19–22 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-aedc0e4916"></a>L19–22 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-48927fc5d9"></a>L24 | const | `DAY` | 一天的秒数。 |  |
| <a id="u-5f89a5c1ce"></a>L25 | const | `NOW` | 测试用的固定时间，一个周三。 |  |
| <a id="u-50bd1e99f9"></a>L27 | const | `SQUAD` | ⚠️（代码已改，这段说明待核对）测试队伍：三张自己的，一张借用的芙蓉。 |  |
| <a id="u-fabf2b6ca4"></a>L29 | let | `seq` | 测试玩家的序号。 |  |
| <a id="u-78f0294d89"></a>L30–36 | 函数 | `async addPlayer(keys = SQUAD.slice(0, 2), device = '')` | ⚠️（代码已改，这段说明待核对）新建一位拥有指定卡的玩家，可带设备号。 | ← [`test('开局：一到三位，谁都能带；抽到的才有加成，不能重复，不能跳级')`](#u-696e01b722) [`test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打')`](#u-e901b1a806) [`test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')`](#u-579c4f21f9) [`test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')`](#u-12092b9298) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d6e6a64165) [`test('同一台设备换个新存档，也领不了第三次')`](#u-507319aff0) …+5 |
| <a id="u-c687164b9f"></a>L33 | 回调 | ↳ `keys.map(fn) callback(key, index)` | （内联小回调） |  |
| <a id="u-283f8ca9ab"></a>L37 | 函数 | `async balance(me)` | 读玩家的缘元。 | ← [`test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')`](#u-12092b9298) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d6e6a64165) |
| <a id="u-44552ba711"></a>L38–41 | 函数 | `begin(me, more = {}, now = NOW)` | 用新的请求编号开一局。 | ← [`depart`](#u-f903c7b589) [`test('开局：一到三位，谁都能带；抽到的才有加成，不能重复，不能跳级')`](#u-696e01b722) [`bad`](#u-cdf86a5e7b) [`test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打')`](#u-e901b1a806) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d6e6a64165) [`test('图录：见过的才给内容，打完一局还在，没见过的只有代号')`](#u-d14740cad6) …+1 |
| <a id="u-d7e5b9b48b"></a>L44–49 | 函数 | `async patchRun(me, change)` | 直接改数据库里存着的局面。 | ← [`depart`](#u-f903c7b589) [`finish`](#u-0df897a48d) |
| <a id="u-f903c7b589"></a>L52–57 | 函数 | `async depart(me, more = {}, now = NOW)` | （待补） | → [`begin`](#u-44552ba711) [`patchRun`](#u-d7e5b9b48b)<br>← [`finish`](#u-0df897a48d) [`test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')`](#u-579c4f21f9) [`test('图录：见过的才给内容，打完一局还在，没见过的只有代号')`](#u-d14740cad6) |
| <a id="u-18138b6737"></a>L54 | 回调 | ↳ `patchRun(me) callback(save)` | （内联小回调） |  |
| <a id="u-0df897a48d"></a>L60–73 | 函数 | `async finish(me, { win = true, depth = 1, battles = 9, now = NOW } = {})` | ⚠️（代码已改，这段说明待核对）开一局并摆到收尾处，然后打赢或放弃。 | → [`depart`](#u-f903c7b589) [`patchRun`](#u-d7e5b9b48b)<br>← [`test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')`](#u-12092b9298) [`test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')`](#u-d6e6a64165) [`test('同一台设备换个新存档，也领不了第三次')`](#u-507319aff0) [`test('周榜：按本周最高分排，带自己的名次，换周清空')`](#u-f08993f589) |
| <a id="u-45496c653d"></a>L62–65 | 回调 | ↳ `patchRun(me) callback(save)` | 改存着的局面：先补统计并跳到第三层，再把当前战斗改成只差一击的首领战。 |  |
| <a id="u-a55e0f589e"></a>L68–71 | 回调 | ↳ `patchRun(me) callback(save)` | 改存着的局面：先补统计并跳到第三层，再把当前战斗改成只差一击的首领战。 |  |
| <a id="u-6fa3d4f1fa"></a>L70 | 回调 | 　↳ `save.battle.enemies.forEach(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-696e01b722"></a>L75–95 | 语句 | `test('开局：一到三位，谁都能带；抽到的才有加成，不能重复，不能跳级')` | （待补） | → [`addPlayer`](#u-78f0294d89) [`bad`](#u-cdf86a5e7b) [`begin`](#u-44552ba711) |
| <a id="u-2676545f53"></a>L75–95 | 回调 | ↳ `async test('开局：一到三位，谁都能带；抽到的才有加成，不能重复，不能跳级') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cdf86a5e7b"></a>L77 | 函数 | 　↳ `bad(more, message)` | 断言某种开局会被拒绝。 | → [`begin`](#u-44552ba711)<br>← [`test('开局：一到三位，谁都能带；抽到的才有加成，不能重复，不能跳级')`](#u-696e01b722) |
| <a id="u-0f4e39f92f"></a>L92 | 回调 | 　↳ `run.squad.map(fn) callback(member)` | （内联小回调） |  |
| <a id="u-b0d3efdd9d"></a>L93 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-e901b1a806"></a>L97–107 | 语句 | `test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打')` | ⚠️（代码已改，这段说明待核对）重发开局得到同一局；卡没了照样能继续。 | → [`addPlayer`](#u-78f0294d89) [`begin`](#u-44552ba711) |
| <a id="u-6d546af6f9"></a>L97–107 | 回调 | ↳ `async test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-606727ed20"></a>L102 | 回调 | 　↳ `first.run.bands.find(fn) callback(band)` | （内联小回调） |  |
| <a id="u-579c4f21f9"></a>L109–127 | 语句 | `test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')` | ⚠️（代码已改，这段说明待核对）重发不执行两次，步数、局号、参数不对会报错，不合法动作不算一步。 | → [`addPlayer`](#u-78f0294d89) [`depart`](#u-f903c7b589) [`act`](#u-7dfce70dfa) |
| <a id="u-3ab87cdd30"></a>L109–127 | 回调 | ↳ `async test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7dfce70dfa"></a>L112 | 函数 | 　↳ `act(step, action)` | 对这一局执行一步。 | ← [`test('重发同一步返回同样的结果，不会执行两次；步数或局号不对就要刷新')`](#u-579c4f21f9) |
| <a id="u-12092b9298"></a>L129–151 | 语句 | `test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给')` | 检查缘元、每周首通、深度解锁，以及每天两次、换天换周的规则。 | → [`addPlayer`](#u-78f0294d89) [`finish`](#u-0df897a48d) [`balance`](#u-283f8ca9ab) |
| <a id="u-41da03a9b2"></a>L129–151 | 回调 | ↳ `async test('通关：发缘元、每周首通、解锁下一级；每天只有前两次，换天和换周再给') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d6e6a64165"></a>L153–167 | 语句 | `test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发')` | 开局就放弃不给奖励也不占次数，重发结算不多发。 | → [`addPlayer`](#u-78f0294d89) [`begin`](#u-44552ba711) [`balance`](#u-283f8ca9ab) [`finish`](#u-0df897a48d) |
| <a id="u-59af09615e"></a>L153–167 | 回调 | ↳ `async test('放弃刚开始的一局没有缘元，也不占当天的次数；重发结算不会多发') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-507319aff0"></a>L169–175 | 语句 | `test('同一台设备换个新存档，也领不了第三次')` | 同一设备的两个存档共用奖励次数。 | → [`addPlayer`](#u-78f0294d89) [`finish`](#u-0df897a48d) |
| <a id="u-59a2e7a00d"></a>L169–175 | 回调 | ↳ `async test('同一台设备换个新存档，也领不了第三次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f08993f589"></a>L177–190 | 语句 | `test('周榜：按本周最高分排，带自己的名次，换周清空')` | 检查排序、自己的名次、换周清空，且不泄漏玩家编号。 | → [`addPlayer`](#u-78f0294d89) [`finish`](#u-0df897a48d) |
| <a id="u-d7d8ee46f8"></a>L177–190 | 回调 | ↳ `async test('周榜：按本周最高分排，带自己的名次，换周清空') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c1ebc2ac8f"></a>L192–208 | 语句 | `test('选人：每位干员一条，用拥有的最高阶段；预览带生命、联动和牌；图鉴齐全')` | （待补） | → [`addPlayer`](#u-78f0294d89) |
| <a id="u-b57d71e52f"></a>L192–208 | 回调 | ↳ `async test('选人：每位干员一条，用拥有的最高阶段；预览带生命、联动和牌；图鉴齐全') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-79cef0b8db"></a>L196 | 回调 | 　↳ `operators.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-fab0649b5b"></a>L206 | 回调 | 　↳ `[...statuses, ...relics].every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d14740cad6"></a>L210–229 | 语句 | `test('图录：见过的才给内容，打完一局还在，没见过的只有代号')` | ⚠️（代码已改，这段说明待核对）见过的牌、收藏品和敌人才下发内容，一局结束后仍然记得；没见过的只有代号。 | → [`addPlayer`](#u-78f0294d89) [`depart`](#u-f903c7b589) [`count`](#u-7cade8f8e9) [`begin`](#u-44552ba711) |
| <a id="u-be5b6f1a9d"></a>L210–229 | 回调 | ↳ `async test('图录：见过的才给内容，打完一局还在，没见过的只有代号') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7cade8f8e9"></a>L212 | 函数 | 　↳ `count(list)` | 数出见过的有几个。 | ← [`test('图录：见过的才给内容，打完一局还在，没见过的只有代号')`](#u-d14740cad6) |
| <a id="u-454e94e141"></a>L212 | 回调 | 　　↳ `list.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fbdfc10916"></a>L215 | 回调 | 　↳ `empty.enemies.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-c766ada9ec"></a>L215 | 回调 | 　↳ `empty.cards.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-35b679f726"></a>L220 | 回调 | 　↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-51b9ffb208"></a>L222 | 回调 | 　↳ `during.cards.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-491b292394"></a>L222 | 回调 | 　↳ `during.cards.filter((item) => item.seen).every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f6091aaf3b"></a>L231–238 | 语句 | `test('入口上的一句话不超过 11 个字')` | ⚠️（代码已改，这段说明待核对）检查没玩过、进行中和结束后的三种文案。 | → [`addPlayer`](#u-78f0294d89) [`begin`](#u-44552ba711) |
| <a id="u-62b7c43f77"></a>L231–238 | 回调 | ↳ `async test('入口上的一句话不超过 11 个字') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bffa0acb8a"></a>L240–262 | 语句 | `test('路由都要登录，登录后能用')` | ⚠️（代码已改，这段说明待核对）未登录全部 401，登录后各接口可用，包括图录。 | → [`post`](#u-9bd303d78b) [`addPlayer`](#u-78f0294d89) |
| <a id="u-feae22dc6e"></a>L240–262 | 回调 | ↳ `async test('路由都要登录，登录后能用') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9bd303d78b"></a>L243 | 函数 | 　↳ `post(name, payload, headers)` | 向测试实例发一个远征请求。 | ← [`test('路由都要登录，登录后能用')`](#u-bffa0acb8a) |
| <a id="u-30dd5ff08c"></a>L259 | 回调 | 　↳ `run.bands.find(fn) callback(band)` | （内联小回调） |  |

### `test/expedition-art.test.mjs` <a id="f-4f6ce0d59a"></a>

> （小结待补）

- 类型 js · 41 行 · 2,166 字节 · blob `9d73c62f91` · 解析：acorn (module) · 索引单元 18
- 引用：[`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f349c16d56"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-677182559c"></a>L3 | `node:crypto` | `crypto` | 外部模块 |
| <a id="u-ec3576e20b"></a>L4 | `node:fs` | `fs` | 外部模块 |
| <a id="u-77a8b9f8a9"></a>L5 | `node:test` | `test` | 外部模块 |
| <a id="u-4e8c1fec2a"></a>L6 | `../app/expedition/content/bands.js` | `BANDS` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| <a id="u-c5d7defbb9"></a>L7 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-79d79d8868"></a>L8 | `../app/expedition/content/chips.js` | `CHIPS` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| <a id="u-5b29230b14"></a>L9 | `../app/expedition/content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-de979099b7"></a>L10 | `../public/_v024/minigames/pass/expedition/js/card-focus.js` | `FOCUS, focusStyle` | [`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-72fc72afbe"></a>L12 | const | `MEDIA` | （待补） |  |
| <a id="u-c5edf75870"></a>L13 | const | `KINDS` 键：`cards` `relics` `bands` `chips` | （待补） |  |
| <a id="u-927dc21588"></a>L15–31 | 语句 | `for (… of Object.entries(KINDS))` | （待补） |  |
| <a id="u-644063133b"></a>L16–30 | 回调 | ↳ `test('${kind}：一张不缺、没有多余、不超重、没有两张一样') callback()` | （待补） |  |
| <a id="u-b50c94237e"></a>L18 | 回调 | 　↳ `fs.readdirSync(folder).map(fn) callback(file)` | （内联小回调） |  |
| <a id="u-4d5699d6e1"></a>L20 | 回调 | 　↳ `ids.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-a5acbb28fc"></a>L21 | 回调 | 　↳ `files.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-dc69992042"></a>L33–41 | 语句 | `test('牌面焦点：写的都是真牌，横条落在牌面里')` | （待补） | → [`focusStyle`](03-frontend-js.md#u-65f28b7417) |
| <a id="u-240127d811"></a>L33–41 | 回调 | ↳ `test('牌面焦点：写的都是真牌，横条落在牌面里') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-bands.test.mjs` <a id="f-2fceee4973"></a>

> （小结待补）

- 类型 js · 206 行 · 10,048 字节 · blob `0607936e33` · 解析：acorn (module) · 索引单元 74
- 被引用：[`test/expedition-api.test.mjs`](#f-01c3c02bc1)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)
- 引用：[`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7)、[`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144)、[`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bb47fe7a78"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-693e104f93"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-364aca01c1"></a>L4 | `../app/expedition/content/bands.js` | `BAND_LIST, BANDS` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| <a id="u-3d188b6605"></a>L5 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-a411c4f108"></a>L6 | `../app/expedition/content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-430f1ae7dd"></a>L7 | `../app/expedition/engine/bands.js` | `careerOf, lockedBands, openBands` | [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7) |
| <a id="u-99aadc7e2d"></a>L8 | `../app/expedition/engine/notes.js` | `note` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| <a id="u-68ae80b2b1"></a>L9 | `../app/expedition/engine/run.js` | `perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-d7b791ddda"></a>L10 | `../app/expedition/engine/values.js` | `modOf` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| <a id="u-27b47b7133"></a>L11 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-2d23b56aca"></a>L12 | `../app/expedition/guide.js` | `guide` | [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144) |
| <a id="u-f30cdc392a"></a>L13 | `./expedition-rooms-kit.mjs` | `choose, fight, inside, newRun, winFight` | [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c02dd7b254"></a>L15 | const | `tested` | （待补） |  |
| <a id="u-3430f0ee39"></a>L16–19 | 函数 | `bandTest(id, name, run)` | （待补） | ← [`bandTest('command')`](#u-0569f02468) [`bandTest('logistics')`](#u-3df99a4d94) [`bandTest('mind')`](#u-a191cc72fb) [`bandTest('spearhead')`](#u-0f0f9dd694) [`bandTest('assault')`](#u-00de5b2083) [`bandTest('fortress')`](#u-b3c1f3bf78) …+9 |
| <a id="u-9f61e0542a"></a>L18 | 回调 | ↳ `test('${BANDS.get(id).name}：${name}') callback()` | （内联小回调） |  |
| <a id="u-43b009facd"></a>L21–26 | 函数 | `join(id, more)` | （待补） | → [`newRun`](#u-56c0f53052) [`perform`](02-backend.md#u-c7699946a5)<br>← [`bandTest('command')`](#u-0569f02468) [`bandTest('logistics')`](#u-3df99a4d94) [`bandTest('mind')`](#u-a191cc72fb) [`bandTest('spearhead')`](#u-0f0f9dd694) [`bandTest('assault')`](#u-00de5b2083) [`bandTest('fortress')`](#u-b3c1f3bf78) …+9 |
| <a id="u-78015ebb22"></a>L27 | 函数 | `inBattle(id)` | （待补） | → [`fight`](#u-27983c2af8)<br>← [`bandTest('spearhead')`](#u-0f0f9dd694) [`bandTest('fortress')`](#u-b3c1f3bf78) [`bandTest('ranged')`](#u-ae5facbb49) |
| <a id="u-a7748c1f8a"></a>L27 | 函数 | ↳ `setup(run)` | （待补） |  |
| <a id="u-f7ecfe5198"></a>L28–32 | 函数 | `tell(run, what, data = {})` | （待补） | → [`note`](02-backend.md#u-713ab86e51)<br>← [`bandTest('mind')`](#u-a191cc72fb) [`win`](#u-ef090bf31d) [`bandTest('research')`](#u-80eb3dfc27) [`bandTest('swarm')`](#u-058299e17e) [`bandTest('summit')`](#u-4adc0ab793) [`bandTest('people')`](#u-e6fa5ba387) …+1 |
| <a id="u-28dadbb155"></a>L33 | 函数 | `refinedOf(run, code)` | （待补） | ← [`bandTest('assault')`](#u-00de5b2083) [`bandTest('fortress')`](#u-b3c1f3bf78) [`bandTest('ranged')`](#u-ae5facbb49) [`bandTest('ruin')`](#u-658db27401) |
| <a id="u-c2b48ed413"></a>L33 | 回调 | ↳ `run.deck.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0569f02468"></a>L35–39 | 语句 | `bandTest('command')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`newRun`](#u-56c0f53052) [`join`](#u-43b009facd) [`modOf`](02-backend.md#u-6e16886813) |
| <a id="u-a1513d583e"></a>L35–39 | 回调 | ↳ `bandTest('command') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3df99a4d94"></a>L41–44 | 语句 | `bandTest('logistics')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`newRun`](#u-56c0f53052) |
| <a id="u-62a0bd7b46"></a>L41–44 | 回调 | ↳ `bandTest('logistics') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a191cc72fb"></a>L46–56 | 语句 | `bandTest('mind')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`tell`](#u-f7ecfe5198) [`win`](#u-ef090bf31d) |
| <a id="u-94fb7ddb3d"></a>L46–56 | 回调 | ↳ `bandTest('mind') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a6eebfb1a0"></a>L50 | 回调 | 　↳ `events.map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-ef090bf31d"></a>L51 | 函数 | 　↳ `win()` | ⚠️（代码已改，这段说明待核对）造一场一击就赢的战斗并打赢。 | → [`tell`](#u-f7ecfe5198)<br>← [`bandTest('mind')`](#u-a191cc72fb) |
| <a id="u-fc09e7c469"></a>L52 | 回调 | 　↳ `win().map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-0f0f9dd694"></a>L58–64 | 语句 | `bandTest('spearhead')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`newRun`](#u-56c0f53052) [`join`](#u-43b009facd) [`inBattle`](#u-78015ebb22) |
| <a id="u-cc04e90904"></a>L58–64 | 回调 | ↳ `bandTest('spearhead') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-00de5b2083"></a>L66–71 | 语句 | `bandTest('assault')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`refinedOf`](#u-28dadbb155) [`publicRun`](02-backend.md#u-918c3673f7) |
| <a id="u-90d97d3eb1"></a>L66–71 | 回调 | ↳ `bandTest('assault') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b3c1f3bf78"></a>L73–78 | 语句 | `bandTest('fortress')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`refinedOf`](#u-28dadbb155) [`join`](#u-43b009facd) [`inBattle`](#u-78015ebb22) [`modOf`](02-backend.md#u-6e16886813) |
| <a id="u-16a955deca"></a>L73–78 | 回调 | ↳ `bandTest('fortress') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ae5facbb49"></a>L80–84 | 语句 | `bandTest('ranged')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`refinedOf`](#u-28dadbb155) [`join`](#u-43b009facd) [`inBattle`](#u-78015ebb22) |
| <a id="u-5c7d0c197c"></a>L80–84 | 回调 | ↳ `bandTest('ranged') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-658db27401"></a>L86–89 | 语句 | `bandTest('ruin')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`refinedOf`](#u-28dadbb155) [`join`](#u-43b009facd) |
| <a id="u-712c9a18d8"></a>L86–89 | 回调 | ↳ `bandTest('ruin') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5cfa451e7d"></a>L88 | 回调 | 　↳ `BANDS.get(id).triggers.map(fn) callback({ on, limit, fx })` | （内联小回调） |  |
| <a id="u-80eb3dfc27"></a>L91–99 | 语句 | `bandTest('research')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`tell`](#u-f7ecfe5198) |
| <a id="u-ed4993c30c"></a>L91–99 | 回调 | ↳ `bandTest('research') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-058299e17e"></a>L101–112 | 语句 | `bandTest('swarm')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`tell`](#u-f7ecfe5198) [`publicRun`](02-backend.md#u-918c3673f7) |
| <a id="u-671c57ff17"></a>L101–112 | 回调 | ↳ `bandTest('swarm') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4adc0ab793"></a>L114–122 | 语句 | `bandTest('summit')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`tell`](#u-f7ecfe5198) |
| <a id="u-76e28bce72"></a>L114–122 | 回调 | ↳ `bandTest('summit') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0a6b6643ca"></a>L121 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-1479b9dc7b"></a>L124–128 | 语句 | `bandTest('salvage')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`modOf`](02-backend.md#u-6e16886813) [`newRun`](#u-56c0f53052) |
| <a id="u-2c64c43845"></a>L124–128 | 回调 | ↳ `bandTest('salvage') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e6fa5ba387"></a>L130–138 | 语句 | `bandTest('people')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`tell`](#u-f7ecfe5198) |
| <a id="u-92cb6daf6b"></a>L130–138 | 回调 | ↳ `bandTest('people') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-89dab37592"></a>L140–156 | 语句 | `bandTest('whim')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`inside`](#u-8b1b5bfe62) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) [`choose`](#u-d814b4e072) |
| <a id="u-37c200acfe"></a>L140–156 | 回调 | ↳ `bandTest('whim') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d558da053b"></a>L148 | 回调 | 　↳ `lucky.map.nodes.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-332eae0a65"></a>L153 | 回调 | 　↳ `board.offers.map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-8445ce2dbd"></a>L155 | 回调 | 　↳ `lucky.relics.map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-ce66dc0c47"></a>L158–168 | 语句 | `bandTest('hunt')` | （待补） | → [`bandTest`](#u-3430f0ee39) [`join`](#u-43b009facd) [`perform`](02-backend.md#u-c7699946a5) [`winFight`](#u-3bcae52591) [`tell`](#u-f7ecfe5198) |
| <a id="u-e5d58fb4a6"></a>L158–168 | 回调 | ↳ `bandTest('hunt') callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5c65382a04"></a>L160 | 回调 | 　↳ `run.map.nodes.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0f48d76764"></a>L170–174 | 语句 | `test('每一支都测到了，一共 15 支，开局能选 8 支')` | （待补） | → [`openBands`](02-backend.md#u-ebe9bd9367) |
| <a id="u-bf5d495e4d"></a>L170–174 | 回调 | ↳ `test('每一支都测到了，一共 15 支，开局能选 8 支') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7f12866af6"></a>L171 | 回调 | 　↳ `BAND_LIST.map(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-bb41dd9668"></a>L176–188 | 语句 | `test('开局先选分队：没解锁的看得见条件，选不了；选完不能换')` | （待补） | → [`newRun`](#u-56c0f53052) [`openBands`](02-backend.md#u-ebe9bd9367) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) [`guide`](02-backend.md#u-def0ebbdc8) |
| <a id="u-0ae8a4ec48"></a>L176–188 | 回调 | ↳ `test('开局先选分队：没解锁的看得见条件，选不了；选完不能换') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cd5a7a1eba"></a>L181 | 回调 | 　↳ `bands.every(fn) callback(band)` | （内联小回调） |  |
| <a id="u-4bd95b7fee"></a>L182 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-69bccd6105"></a>L183 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-a4ce3e5fd5"></a>L186 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-bbfea4de2a"></a>L190–197 | 语句 | `test('没解锁的写明条件和做到哪了：累计击败强敌 3/5')` | （待补） | → [`newRun`](#u-56c0f53052) [`openBands`](02-backend.md#u-ebe9bd9367) [`lockedBands`](02-backend.md#u-91e040ea49) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-ee49226779"></a>L190–197 | 回调 | ↳ `test('没解锁的写明条件和做到哪了：累计击败强敌 3/5') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3adafd54b8"></a>L193 | 回调 | 　↳ `publicRun(run).bands.find(fn) callback(band)` | （内联小回调） |  |
| <a id="u-4bc2d50638"></a>L199–206 | 语句 | `test('老玩家：记过的累计数照用，没记过的按出发和通关次数折算，不从零开始')` | （待补） | → [`careerOf`](02-backend.md#u-dc0da1cfc5) [`openBands`](02-backend.md#u-ebe9bd9367) |
| <a id="u-40170a17c9"></a>L199–206 | 回调 | ↳ `test('老玩家：记过的累计数照用，没记过的按出发和通关次数折算，不从零开始') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-brief.test.mjs` <a id="f-2f29d8e442"></a>

> ⚠️（代码已改，这段说明待核对）逐张核对小牌面的要点和整句说明，以后加牌漏写会失败。

- 类型 js · 80 行 · 5,105 字节 · blob `5083a6485a` · 解析：acorn (module) · 索引单元 52
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2d7a73da39"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-80e59b1083"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-31a07554db"></a>L4 | `../app/expedition/content/cards.js` | `CARD_IDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-91a2348015"></a>L5 | `../app/expedition/engine/statuses.js` | `STATUSES` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| <a id="u-ffa56e4602"></a>L6 | `../app/expedition/engine/traits.js` | `face` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| <a id="u-8e2d51924f"></a>L7 | `../app/expedition/engine/view.js` | `cardView, publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-d7932470b4"></a>L8 | `./expedition-kit.mjs` | `card, fight` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1c911ac0fc"></a>L10 | const | `EVERY` | ⚠️（代码已改，这段说明待核对）参加核对的全部牌，原版和精修各一份，不含杂音。 |  |
| <a id="u-6aee8cba12"></a>L10 | 回调 | ↳ `[...CARD_IDS, 'bullet'].flatMap(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-18eeb80446"></a>L11 | const | `STATUS_ID` | 状态中文名到代号的表。 |  |
| <a id="u-eea72d0eee"></a>L11 | 回调 | ↳ `Object.entries(STATUSES).map(fn) callback([id, { name }])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ed398844c0"></a>L12 | const | `NAMES` | （待补） |  |
| <a id="u-31bb51923d"></a>L15–29 | const | `RULES` | ⚠️（代码已改，这段说明待核对）说明里的写法和要点里必须有的内容，一一对应。 | → [`has`](#u-66e0c30c09) |
| <a id="u-b14bde3bef"></a>L16 | 回调 | ↳ `(anonymous fn)(has, m)` | （内联小回调） |  |
| <a id="u-1f113383c4"></a>L17 | 回调 | ↳ `(anonymous fn)(has)` | （内联小回调） |  |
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
| <a id="u-0c8af5db0c"></a>L31 | 函数 | `matches(item, want)` | 一条要点是否符合给出的各个字段。 | ← [`has`](#u-66e0c30c09) |
| <a id="u-4d1ebcf691"></a>L31 | 回调 | ↳ `Object.entries(want).every(fn) callback([key, value])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e1240bafbe"></a>L33–41 | 语句 | `test('小牌面：说明里的代价、对象、次数和时机，要点里都有')` | （待补） | → [`cardView`](02-backend.md#u-6b11e8bf46) [`card`](#u-dd3f0889ff) |
| <a id="u-950d27f700"></a>L33–41 | 回调 | ↳ `test('小牌面：说明里的代价、对象、次数和时机，要点里都有') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-66e0c30c09"></a>L36 | 函数 | 　↳ `has(want)` | 这张牌有没有一条符合要求的要点。 | → [`matches`](#u-0c8af5db0c)<br>← [`RULES`](#u-31bb51923d) |
| <a id="u-d40b4f6dc0"></a>L36 | 回调 | 　　↳ `brief.some(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d26d7f9d51"></a>L43–55 | 语句 | `test('小牌面：每条都有名字或对象，代价在最前，条件和持续都有记号，放得下')` | （待补） | → [`card`](#u-dd3f0889ff) [`face`](02-backend.md#u-5485952239) [`cardView`](02-backend.md#u-6b11e8bf46) |
| <a id="u-d349ed9bfa"></a>L43–55 | 回调 | ↳ `test('小牌面：每条都有名字或对象，代价在最前，条件和持续都有记号，放得下') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1e3b2d85f9"></a>L49 | 回调 | 　↳ `brief.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-77b11db0e0"></a>L50 | 回调 | 　↳ `brief.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-eef6fc6ed2"></a>L51 | 回调 | 　↳ `brief.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-c0a4723918"></a>L51 | 回调 | 　↳ `brief.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7dc7a61269"></a>L51 | 回调 | 　↳ `brief.map((item) => item.cost).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-9dff055ed7"></a>L52 | 回调 | 　↳ `def.fx.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-d1517c3c80"></a>L52 | 回调 | 　↳ `brief.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-004f608467"></a>L53 | 回调 | 　↳ `def.fx.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-88d5823f4d"></a>L53 | 回调 | 　↳ `brief.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2d84de3d74"></a>L57–60 | 语句 | `test('小牌面：数值靠护盾、失血比例的，写明是百分比')` | （待补） | → [`percent`](#u-e933ec2f47) |
| <a id="u-95436da656"></a>L57–60 | 回调 | ↳ `test('小牌面：数值靠护盾、失血比例的，写明是百分比') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e933ec2f47"></a>L58 | 函数 | 　↳ `percent(id)` | （待补） | → [`cardView`](02-backend.md#u-6b11e8bf46) [`card`](#u-dd3f0889ff)<br>← [`test('小牌面：数值靠护盾、失血比例的，写明是百分比')`](#u-2d84de3d74) |
| <a id="u-a9d5145cb5"></a>L58 | 回调 | 　　↳ `cardView(card(id)).brief.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c03fb60043"></a>L62–68 | 语句 | `test('小牌面：手牌里的数字跟着局面变，和整句里的一样')` | ⚠️（代码已改，这段说明待核对）手牌要点里的伤害跟着攻势变，和整句说明一致。 | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`publicRun`](02-backend.md#u-918c3673f7) |
| <a id="u-31770f26fd"></a>L62–68 | 回调 | ↳ `test('小牌面：手牌里的数字跟着局面变，和整句里的一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-018c022372"></a>L67 | 回调 | 　↳ `live.some(fn) callback(part)` | （内联小回调） |  |
| <a id="u-eb6955e5d5"></a>L70–80 | 语句 | `test('小牌面：不说「改规则」，不重复牌名；整句的短说明不超过 8 个字')` | （待补） | → [`cardView`](02-backend.md#u-6b11e8bf46) [`card`](#u-dd3f0889ff) |
| <a id="u-f73f86fd29"></a>L70–80 | 回调 | ↳ `test('小牌面：不说「改规则」，不重复牌名；整句的短说明不超过 8 个字') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-chips.test.mjs` <a id="f-889b7935dd"></a>

> （小结待补）

- 类型 js · 150 行 · 6,677 字节 · blob `20453cef05` · 解析：acorn (module) · 索引单元 54
- 引用：[`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7a5ae19a8f"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-33a82714ef"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-5d3e6e85f7"></a>L4 | `../app/expedition/content/chips.js` | `CHIP_IDS` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| <a id="u-e229a14ce3"></a>L5 | `../app/expedition/engine/fork.js` | `forkBattle` | [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) |
| <a id="u-959ee2a805"></a>L6 | `../app/expedition/engine/battle.js` | `playCard` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-64800c93d1"></a>L7 | `../app/expedition/engine/run.js` | `perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-2bc13dff63"></a>L8 | `../app/expedition/engine/traits.js` | `costOf, powerOf` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| <a id="u-ed24b8de13"></a>L9 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-4bd1eaa02c"></a>L10 | `./expedition-rooms-kit.mjs` | `fight, makeCard` | [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-096379598d"></a>L12 | const | `CUT` | （待补） |  |
| <a id="u-d46b9278a4"></a>L13 | const | `tested` | （待补） |  |
| <a id="u-f30739bee7"></a>L14–17 | 函数 | `chipTest(id, name, run)` | （待补） | ← [`chipTest('nimble')`](#u-87f0a9b9bb) [`chipTest('hold')`](#u-60992a4f5a) [`chipTest('circuit')`](#u-d9a291b3af) [`chipTest('echo')`](#u-7caf3e004e) [`chipTest('recall')`](#u-0e367bea57) [`chipTest('light')`](#u-b6bd353dee) …+7 |
| <a id="u-0d8ec8cf7f"></a>L18 | 函数 | `lostBy(foe)` | （待补） | ← [`chipTest('nimble')`](#u-87f0a9b9bb) [`chipTest('echo')`](#u-7caf3e004e) [`chipTest('over')`](#u-1dc6da7bcc) [`test('预计伤害把芯片算在内，算预计不会用掉双响')`](#u-69d19a4c81) |
| <a id="u-504b98eefd"></a>L19 | 函数 | `play(run, card, target = 'e1')` | （待补） | → [`perform`](02-backend.md#u-c7699946a5)<br>← [`chipTest('nimble')`](#u-87f0a9b9bb) [`chipTest('circuit')`](#u-d9a291b3af) [`chipTest('echo')`](#u-7caf3e004e) [`chipTest('recall')`](#u-0e367bea57) [`chipTest('over')`](#u-1dc6da7bcc) [`chipTest('relay')`](#u-d270cc8ab1) …+3 |
| <a id="u-87f0a9b9bb"></a>L21–28 | 语句 | `chipTest('nimble')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-504b98eefd) [`perform`](02-backend.md#u-c7699946a5) [`lostBy`](#u-0d8ec8cf7f) |
| <a id="u-911617ef15"></a>L21–28 | 回调 | ↳ `chipTest('nimble') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-31b30b9340"></a>L26 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-60992a4f5a"></a>L30–35 | 语句 | `chipTest('hold')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-0d585e46e0"></a>L30–35 | 回调 | ↳ `chipTest('hold') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af01434c94"></a>L34 | 回调 | 　↳ `battle.hand.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-9f4637416d"></a>L34 | 回调 | 　↳ `battle.hand.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-d9a291b3af"></a>L37–43 | 语句 | `chipTest('circuit')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-504b98eefd) |
| <a id="u-5262953718"></a>L37–43 | 回调 | ↳ `chipTest('circuit') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-44bd6bf560"></a>L41 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-7caf3e004e"></a>L45–54 | 语句 | `chipTest('echo')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-504b98eefd) [`lostBy`](#u-0d8ec8cf7f) |
| <a id="u-8e51e21576"></a>L45–54 | 回调 | ↳ `chipTest('echo') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4a98e15a38"></a>L50 | 回调 | 　↳ `battle.discard.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0e367bea57"></a>L56–63 | 语句 | `chipTest('recall')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-504b98eefd) |
| <a id="u-79be1aa645"></a>L56–63 | 回调 | ↳ `chipTest('recall') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b6bd353dee"></a>L65–70 | 语句 | `chipTest('light')` | （待补） | → [`chipTest`](#u-f30739bee7) [`fight`](#u-27983c2af8) [`costOf`](02-backend.md#u-ac058e39b6) [`makeCard`](#u-ccfb84741b) |
| <a id="u-9bf9e02af0"></a>L65–70 | 回调 | ↳ `chipTest('light') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1dc6da7bcc"></a>L72–78 | 语句 | `chipTest('over')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`publicRun`](02-backend.md#u-918c3673f7) [`play`](#u-504b98eefd) [`lostBy`](#u-0d8ec8cf7f) |
| <a id="u-f5f2fc48fe"></a>L72–78 | 回调 | ↳ `chipTest('over') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e11de78840"></a>L80–86 | 语句 | `chipTest('prime')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) |
| <a id="u-c51f050bdf"></a>L80–86 | 回调 | ↳ `chipTest('prime') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d8d8b073f3"></a>L83 | 回调 | 　↳ `Array.from({ length: 25 }) callback()` | （内联小回调） |  |
| <a id="u-a1fca61dec"></a>L84 | 回调 | 　↳ `battle.hand.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d270cc8ab1"></a>L88–98 | 语句 | `chipTest('relay')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-504b98eefd) [`costOf`](02-backend.md#u-ac058e39b6) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-94b5fdc928"></a>L88–98 | 回调 | ↳ `chipTest('relay') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-232925caa6"></a>L100–110 | 语句 | `chipTest('reap')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-504b98eefd) |
| <a id="u-2d90652cd3"></a>L100–110 | 回调 | ↳ `chipTest('reap') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d87de58daa"></a>L112–124 | 语句 | `chipTest('notch')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`playCard`](02-backend.md#u-b6ff5a5e45) [`forkBattle`](02-backend.md#u-cdbd890670) [`play`](#u-504b98eefd) …+1 |
| <a id="u-d30df4e13a"></a>L112–124 | 回调 | ↳ `chipTest('notch') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f812690a6d"></a>L126–132 | 语句 | `chipTest('charge')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) |
| <a id="u-46f4e746cc"></a>L126–132 | 回调 | ↳ `chipTest('charge') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-15a3e4499e"></a>L129 | 回调 | 　↳ `battle.hand.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-057628011f"></a>L130 | 回调 | 　↳ `opening.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-9795a0aa6b"></a>L131 | 回调 | 　↳ `opening.findLast(fn) callback(event)` | （内联小回调） |  |
| <a id="u-2213d2faf6"></a>L134–139 | 语句 | `chipTest('resonate')` | （待补） | → [`chipTest`](#u-f30739bee7) [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`powerOf`](02-backend.md#u-181b1d32cc) |
| <a id="u-5d53e80a5a"></a>L134–139 | 回调 | ↳ `chipTest('resonate') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-82fa4e78ee"></a>L141 | 语句 | `test('每一枚芯片都测到了')` | （待补） |  |
| <a id="u-7a3f65d6d5"></a>L141 | 回调 | ↳ `test('每一枚芯片都测到了') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-69d19a4c81"></a>L143–150 | 语句 | `test('预计伤害把芯片算在内，算预计不会用掉双响')` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`publicRun`](02-backend.md#u-918c3673f7) [`play`](#u-504b98eefd) [`lostBy`](#u-0d8ec8cf7f) |
| <a id="u-fd64148a0e"></a>L143–150 | 回调 | ↳ `test('预计伤害把芯片算在内，算预计不会用掉双响') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-content.test.mjs` <a id="f-158212eb1e"></a>

> ⚠️（代码已改，这段说明待核对）远征内容的测试：每张牌、每件收藏品和加成真打一遍，与说明逐项比对，并检查内容数量。

- 类型 js · 179 行 · 10,114 字节 · blob `1b9dab010d` · 解析：acorn (module) · 索引单元 80
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5)、[`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2)、[`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4248795263"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-ac5332c098"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-1801ddf5e5"></a>L4 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-42ec3ce899"></a>L5 | `../app/expedition/content/cards.js` | `ACE, CARD_IDS, CARDS, cardsOf, linksOf, startingCards` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-cc3a34988e"></a>L6 | `../app/expedition/content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| <a id="u-fab6568ef0"></a>L7 | `../app/expedition/content/pairs.js` | `pairNote` | [`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2) |
| <a id="u-0351bd3007"></a>L8 | `../app/expedition/content/roster.js` | `OPERATORS` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| <a id="u-527980f344"></a>L9 | `../app/expedition/engine/loot.js` | `rollCards` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-6ae39077b8"></a>L10 | `../app/expedition/engine/text.js` | `cardParts, plain` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| <a id="u-38a57d1f7b"></a>L11 | `../app/expedition/engine/traits.js` | `face` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| <a id="u-6697d086e3"></a>L12 | `../app/expedition/engine/values.js` | `val` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| <a id="u-e1e5b72472"></a>L13 | `./expedition-kit.mjs` | `card, cast, CODES, happened, newRun, numbers, promised` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-09ec5278b0"></a>L15 | const | `BOTH` | （待补） |  |
| <a id="u-c58f2b4ea0"></a>L15 | 回调 | ↳ `CARD_IDS.flatMap(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3bc116c827"></a>L16 | const | `PLAIN_OPS` | （待补） |  |
| <a id="u-d3eb35a2db"></a>L17 | 函数 | `immediate(text)` | ⚠️（代码已改，这段说明待核对）从说明里去掉条件句和持续效果，只留打出时必然发生的。 | ← [`test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）')`](#u-ede98b8bfd) |
| <a id="u-20838cbaff"></a>L17 | 回调 | ↳ `text.split('。').filter(fn) callback(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ede98b8bfd"></a>L19–32 | 语句 | `test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）')` | （待补） | → [`face`](02-backend.md#u-5485952239) [`card`](#u-dd3f0889ff) [`cast`](#u-80dc9e01d2) [`plain`](02-backend.md#u-2491385dc4) [`cardParts`](02-backend.md#u-b66c8f7ea6) [`happened`](#u-9ce074e256) …+2 |
| <a id="u-fd8df78e41"></a>L19–32 | 回调 | ↳ `test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f332a533e8"></a>L23 | 回调 | 　↳ `def.fx.every(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-edd84b4cc8"></a>L24 | 函数 | 　↳ `prepare({ battle: b, me })` | （待补） |  |
| <a id="u-f8b3938141"></a>L26 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-cafe6c3ea4"></a>L28 | 回调 | 　↳ `battle.exhaust.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ab630ac5df"></a>L34–44 | 语句 | `test('每张牌的说明：没有写坏的数字，精修一定有变化，句子不重复')` | （待补） | → [`plain`](02-backend.md#u-2491385dc4) [`cardParts`](02-backend.md#u-b66c8f7ea6) [`card`](#u-dd3f0889ff) [`cost`](#u-8e978345d0) |
| <a id="u-01e2f71f54"></a>L34–44 | 回调 | ↳ `test('每张牌的说明：没有写坏的数字，精修一定有变化，句子不重复') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f40cf5e114"></a>L36 | 回调 | 　↳ `[false, true].map(fn) callback(up)` | （内联小回调） |  |
| <a id="u-8e978345d0"></a>L41 | 函数 | 　↳ `cost(up)` | ⚠️（代码已改，这段说明待核对）在 `choosePicks` 里给手牌排丢弃顺序，在 `eventAction` 里算选项最多掉多少生命。 | → [`face`](02-backend.md#u-5485952239) [`card`](#u-dd3f0889ff)<br>← [`test('每张牌的说明：没有写坏的数字，精修一定有变化，句子不重复')`](#u-ab630ac5df) |
| <a id="u-d7585bac02"></a>L46–56 | 语句 | `test('没有一张牌自己既造成伤害又给护盾，小牌和联动牌也一样')` | （待补） |  |
| <a id="u-3842cc49f2"></a>L46–56 | 回调 | ↳ `test('没有一张牌自己既造成伤害又给护盾，小牌和联动牌也一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1dc1c7bb2b"></a>L48 | 函数 | 　↳ `flat(list)` | （待补） |  |
| <a id="u-f43d0fbc77"></a>L48 | 回调 | 　　↳ `list.flatMap(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6d59c57dbf"></a>L51 | 回调 | 　↳ `fx.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-936cb51c89"></a>L52 | 回调 | 　↳ `fx.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0eceaac859"></a>L59–70 | 函数 | `worth(def, up)` | （待补） | → [`val`](02-backend.md#u-01b4c0de53)<br>← [`test('数值有上下限：固定数字的牌，同样费用值的点数差不离，没有废牌和离谱的牌')`](#u-a1bb54f0c4) |
| <a id="u-a1bb54f0c4"></a>L72–83 | 语句 | `test('数值有上下限：固定数字的牌，同样费用值的点数差不离，没有废牌和离谱的牌')` | （待补） | → [`face`](02-backend.md#u-5485952239) [`card`](#u-dd3f0889ff) [`val`](02-backend.md#u-01b4c0de53) [`worth`](#u-0eceaac859) |
| <a id="u-6db493a646"></a>L72–83 | 回调 | ↳ `test('数值有上下限：固定数字的牌，同样费用值的点数差不离，没有废牌和离谱的牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d9d4ff5787"></a>L77 | 回调 | 　↳ `def.fx.every(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-2e6a0cf521"></a>L79 | 回调 | 　↳ `LIMITS[val(def.cost, up)].map(fn) callback(n, index)` | （内联小回调） |  |
| <a id="u-bce66f42e9"></a>L85–99 | 语句 | `test('每位干员的牌：起始 3 种、王牌 3 到 4 张、持续牌 4 张以上，常见牌里只加数字的不超过 3 张')` | （待补） | → [`tier`](#u-a82dd5570a) [`cardsOf`](02-backend.md#u-03c61b0b8f) |
| <a id="u-87780ff025"></a>L85–99 | 回调 | ↳ `test('每位干员的牌：起始 3 种、王牌 3 到 4 张、持续牌 4 张以上，常见牌里只加数字的不超过 3 张')…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a82dd5570a"></a>L87 | 函数 | 　↳ `tier(n)` | （待补） | ← [`test('每位干员的牌：起始 3 种、王牌 3 到 4 张、持续牌 4 张以上，常见牌里只加数字的不超过 3 张')`](#u-bce66f42e9) |
| <a id="u-3e41dd8331"></a>L87 | 回调 | 　　↳ `op.cards.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-94359f7fc0"></a>L91 | 回调 | 　↳ `op.cards.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d4fd24f114"></a>L92 | 回调 | 　↳ `tier(1).filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-012b7dc8c3"></a>L92 | 回调 | 　　↳ `item.fx.every(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-659e6d01e6"></a>L93 | 回调 | 　↳ `dull.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-c3ff8d80c1"></a>L94 | 回调 | 　↳ `tier(ACE).map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4fcdd69fc2"></a>L101–105 | 语句 | `test('持续牌都改规则或挂触发，不是单纯加数字')` | （待补） |  |
| <a id="u-9a6779b334"></a>L101–105 | 回调 | ↳ `test('持续牌都改规则或挂触发，不是单纯加数字') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-44028cfcd7"></a>L102 | 回调 | 　↳ `[...CARDS.values()].filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-22308f099e"></a>L103 | 回调 | 　↳ `def.fx.every(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-f706f7aaf3"></a>L107–111 | 语句 | `test('名字、代号不重复，干员和卡面都在目录里')` | （待补） | → [`getCard`](02-backend.md#u-f490bffee4) [`plain`](02-backend.md#u-2491385dc4) [`cardParts`](02-backend.md#u-b66c8f7ea6) [`card`](#u-dd3f0889ff) |
| <a id="u-02018c8790"></a>L107–111 | 回调 | ↳ `test('名字、代号不重复，干员和卡面都在目录里') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2f4680f00d"></a>L108 | 回调 | 　↳ `[...CARDS.values()].map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7a16dd4046"></a>L113–122 | 语句 | `test('起始牌组：单人 10 张，双人每位 5 张，三人每位 4 张，都有攻有防')` | （待补） | → [`startingCards`](02-backend.md#u-39a30358a5) |
| <a id="u-b845e26923"></a>L113–122 | 回调 | ↳ `test('起始牌组：单人 10 张，双人每位 5 张，三人每位 4 张，都有攻有防') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-45a887ad06"></a>L116 | 回调 | 　↳ `startingCards(code, size).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-f90300a615"></a>L116 | 回调 | 　　↳ `CARDS.get(id).fx.map(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-49943a2551"></a>L118 | 回调 | 　↳ `kinds.some(fn) callback(ops)` | （内联小回调） |  |
| <a id="u-3759eb39b6"></a>L119 | 回调 | 　↳ `kinds.some(fn) callback(ops)` | （内联小回调） |  |
| <a id="u-4a391ddb72"></a>L119 | 回调 | 　　↳ `ops.some(fn) callback(op)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fabeae7965"></a>L124–137 | 语句 | `test('联动牌：两位都在队里才会出现；每两位都有一句话')` | （待补） | → [`linksOf`](02-backend.md#u-87d5b7f56e) [`pairNote`](02-backend.md#u-60e6c70315) [`met`](#u-7481056393) [`cast`](#u-80dc9e01d2) |
| <a id="u-da7c137b3e"></a>L124–137 | 回调 | ↳ `test('联动牌：两位都在队里才会出现；每两位都有一句话') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7481056393"></a>L128–131 | 函数 | 　↳ `met(squad)` | （待补） | → [`newRun`](#u-f304b5322b) [`rollCards`](02-backend.md#u-6c0d34958f)<br>← [`test('联动牌：两位都在队里才会出现；每两位都有一句话')`](#u-fabeae7965) |
| <a id="u-f6d2ab5331"></a>L130 | 回调 | 　　↳ `Array.from({ length: 200 }) callback()` | （内联小回调） |  |
| <a id="u-f70537eaf1"></a>L130 | 回调 | 　　↳ `Array.from({ length: 200 }, () => rollCards(run, 'battle', …(item)` | （内联小回调） |  |
| <a id="u-fabe9ccf56"></a>L130 | 回调 | 　　↳ `Array.from({ length: 200 }, () => rollCards(run, 'battle', …(def)` | （内联小回调） |  |
| <a id="u-64a5cc90e8"></a>L130 | 回调 | 　　↳ `Array.from({ length: 200 }, () => rollCards(run, 'battle', …(def)` | （内联小回调） |  |
| <a id="u-6385dc0450"></a>L135 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-b34b60a5b2"></a>L139–153 | 语句 | `test('三选一只给队里的人的牌和中立牌，各不相同；首领只给王牌')` | （待补） | → [`newRun`](#u-f304b5322b) [`rollCards`](02-backend.md#u-6c0d34958f) |
| <a id="u-b5dbef8f51"></a>L139–153 | 回调 | ↳ `test('三选一只给队里的人的牌和中立牌，各不相同；首领只给王牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7da7a7901d"></a>L144 | 回调 | 　↳ `list.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-68ce927dd7"></a>L155–166 | 语句 | `test('敌人：都有官方编号和名字，行动都写全了；每层两位首领、三种强敌、十种一般敌人')` | （待补） | → [`count`](#u-8a9cc58c4a) |
| <a id="u-470ffa5261"></a>L155–166 | 回调 | ↳ `test('敌人：都有官方编号和名字，行动都写全了；每层两位首领、三种强敌、十种一般敌人') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8a9cc58c4a"></a>L162 | 函数 | 　↳ `count(kind)` | ⚠️（代码已改，这段说明待核对）数某种事件出现几次。 | ← [`test('敌人：都有官方编号和名字，行动都写全了；每层两位首领、三种强敌、十种一般敌人')`](#u-68ce927dd7) |
| <a id="u-5b027d87da"></a>L162 | 回调 | 　　↳ `list.filter(fn) callback(enemy)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dfa4e05a3f"></a>L168–179 | 语句 | `test('中立牌里靠局面的：第一张、手牌打空、花光费用')` | （待补） | → [`numbers`](#u-5073e030e1) [`cast`](#u-80dc9e01d2) [`card`](#u-dd3f0889ff) |
| <a id="u-95dd528d55"></a>L168–179 | 回调 | ↳ `test('中立牌里靠局面的：第一张、手牌打空、花光费用') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-532f620cd0"></a>L170 | 函数 | 　↳ `prepare({ battle })` | （待补） |  |
| <a id="u-7473398d40"></a>L173 | 函数 | 　↳ `prepare({ battle })` | （待补） |  |

### `test/expedition-engine.test.mjs` <a id="f-1a3672fe05"></a>

> ⚠️（代码已改，这段说明待核对）远征规则的测试：结算顺序、状态、意图、阶段、路线、整局流程、计分和信息不泄漏。

- 类型 js · 251 行 · 12,540 字节 · blob `4245c03f01` · 解析：acorn (module) · 索引单元 98
- 引用：[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616)、[`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323)、[`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0)、[`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8566ac97f8"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-c0e9b083ca"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-693822e7d1"></a>L4 | `../app/expedition/content/balance.js` | `REWARD` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-52b51d7490"></a>L5 | `../app/expedition/content/depths.js` | `depthMods, MAX_DEPTH` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| <a id="u-79d01d7497"></a>L6 | `../app/expedition/content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| <a id="u-e612b66f49"></a>L7 | `../app/expedition/engine/battle.js` | `endTurn, forecast, pickCards, playCard` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-3b4212f554"></a>L8 | `../app/expedition/engine/intent.js` | `intentOf` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| <a id="u-ecd4fb6049"></a>L9 | `../app/expedition/engine/preview.js` | `previewCard` | [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0) |
| <a id="u-50ca2692cf"></a>L10 | `../app/expedition/engine/score.js` | `coinsOf, scoreOf` | [`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302) |
| <a id="u-37f3d92911"></a>L11 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-e772f8090e"></a>L12 | `./expedition-kit.mjs` | `card, cast, fight, newRun, numbers, use` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b72ced99a6"></a>L14 | 函数 | `hitsIn(events)` | 取出攻击事件。 | ← [`test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命')`](#u-2d88bba09d) [`test('穿透不看护盾；连击逐段结算，每段都挨反击')`](#u-82f4c23053) [`test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用')`](#u-b609ee1827) [`test('预计伤害和真打出去的一样，算预计不改动局面；靠随机的只说随机')`](#u-aefa93652e) |
| <a id="u-cf9688a4b9"></a>L14 | 回调 | ↳ `events.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f2f4c745e2"></a>L15–19 | 函数 | `finish({ run })` | （待补） | → [`endTurn`](02-backend.md#u-e449c6dd3f)<br>← [`test('灼燃：行动前按层数失去生命再减 1 层，不看护盾')`](#u-27653c8faf) [`test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮')`](#u-1ce878d941) [`test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用')`](#u-b609ee1827) [`test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌')`](#u-7ac66ca55f) [`test('每个敌人的意图和实际行动一致，每个阶段都走得到，行动不止一种')`](#u-637a4f9bf9) [`test('遗招：冰爆源石虫倒下时伤人；梅菲斯特会叫来宿主，场上最多五名')`](#u-d7c2043982) …+2 |
| <a id="u-2d88bba09d"></a>L21–32 | 语句 | `test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命')` | ⚠️（代码已改，这段说明待核对）检查攻势、虚弱、易伤、取整和护盾的先后。 | → [`cast`](#u-80dc9e01d2) [`hitsIn`](#u-b72ced99a6) |
| <a id="u-6ec8277a62"></a>L21–32 | 回调 | ↳ `test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0aa118392b"></a>L23–27 | 函数 | 　↳ `prepare({ me, foe })` | （待补） |  |
| <a id="u-c4aaf0951f"></a>L34–39 | 语句 | `test('装甲每段减伤，隐匿减半，闪避抵掉一段')` | （待补） | → [`four`](#u-026e66ee1a) |
| <a id="u-95fe0d1e3b"></a>L34–39 | 回调 | ↳ `test('装甲每段减伤，隐匿减半，闪避抵掉一段') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-026e66ee1a"></a>L35 | 函数 | 　↳ `four(status)` | （待补） | → [`numbers`](#u-5073e030e1) [`cast`](#u-80dc9e01d2)<br>← [`test('装甲每段减伤，隐匿减半，闪避抵掉一段')`](#u-c4aaf0951f) |
| <a id="u-cdc4b00a8d"></a>L35 | 函数 | 　　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-a72a90f1bc"></a>L38 | 回调 | 　↳ `four({ dodge: 1 }).filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-82f4c23053"></a>L41–47 | 语句 | `test('穿透不看护盾；连击逐段结算，每段都挨反击')` | ⚠️（代码已改，这段说明待核对）检查无视护盾、连击分段和逐段反击。 | → [`cast`](#u-80dc9e01d2) [`hitsIn`](#u-b72ced99a6) |
| <a id="u-f857ce2861"></a>L41–47 | 回调 | ↳ `test('穿透不看护盾；连击逐段结算，每段都挨反击') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0af02f6cf4"></a>L42 | 函数 | 　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-b6b8f4b078"></a>L44 | 函数 | 　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-c012c015df"></a>L45 | 回调 | 　↳ `events.map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-ccbe6ae75c"></a>L45 | 回调 | 　↳ `events.map((event) => event.type).filter(fn) callback(type)` | （内联小回调） |  |
| <a id="u-27653c8faf"></a>L49–58 | 语句 | `test('灼燃：行动前按层数失去生命再减 1 层，不看护盾')` | ⚠️（代码已改，这段说明待核对）检查灼燃在行动前结算、不看护盾、每次减 1 层。 | → [`fight`](#u-a2167f228c) [`finish`](#u-f2f4c745e2) |
| <a id="u-eb5c63e3c0"></a>L49–58 | 回调 | ↳ `test('灼燃：行动前按层数失去生命再减 1 层，不看护盾') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9114cb6ed2"></a>L54 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-81d017f75c"></a>L57 | 回调 | 　↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-1ce878d941"></a>L60–72 | 语句 | `test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮')` | ⚠️（代码已改，这段说明待核对）检查再生，以及易伤、虚弱减层的时机。 | → [`fight`](#u-a2167f228c) [`finish`](#u-f2f4c745e2) [`numbers`](#u-5073e030e1) |
| <a id="u-5ff3bb9072"></a>L60–72 | 回调 | ↳ `test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b609ee1827"></a>L74–82 | 语句 | `test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用')` | ⚠️（代码已改，这段说明待核对）检查敌人跳过行动、上限提高和玩家少费用。 | → [`fight`](#u-a2167f228c) [`intentOf`](02-backend.md#u-b3562fb483) [`hitsIn`](#u-b72ced99a6) [`finish`](#u-f2f4c745e2) |
| <a id="u-d6d1087c0a"></a>L74–82 | 回调 | ↳ `test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7ac66ca55f"></a>L84–91 | 语句 | `test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌')` | ⚠️（代码已改，这段说明待核对）检查护盾清空、弃手牌和洗牌。 | → [`fight`](#u-a2167f228c) [`finish`](#u-f2f4c745e2) |
| <a id="u-3ffad0833c"></a>L84–91 | 回调 | ↳ `test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c1d5a80c0a"></a>L90 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-370e37307d"></a>L93–103 | 语句 | `test('不合规矩的出牌会被挡下，局面不变')` | ⚠️（代码已改，这段说明待核对）检查各种不合法出牌的报错。 | → [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`bad`](#u-21940fcefa) |
| <a id="u-686e7b0d08"></a>L93–103 | 回调 | ↳ `test('不合规矩的出牌会被挡下，局面不变') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-21940fcefa"></a>L96 | 函数 | 　↳ `bad(more, message)` | 断言某次出牌会报错。 | → [`playCard`](02-backend.md#u-b6ff5a5e45)<br>← [`test('不合规矩的出牌会被挡下，局面不变')`](#u-370e37307d) |
| <a id="u-eb43a835e7"></a>L96 | 回调 | 　　↳ `assert.throws(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3cfadfa1dc"></a>L105–121 | 语句 | `test('选牌：牌先打出去再问，没选完不能出牌也不能结束回合，选错数量会被挡下，存盘后接得上')` | （待补） | → [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`playCard`](02-backend.md#u-b6ff5a5e45) [`publicRun`](02-backend.md#u-918c3673f7) [`endTurn`](02-backend.md#u-e449c6dd3f) [`pickCards`](02-backend.md#u-13e656e0da) |
| <a id="u-5cf45691cd"></a>L105–121 | 回调 | ↳ `test('选牌：牌先打出去再问，没选完不能出牌也不能结束回合，选错数量会被挡下，存盘后接得上') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4050ea3545"></a>L110 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-f40c3ad127"></a>L113 | 回调 | 　↳ `hand.every(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ead9acb77a"></a>L114 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-3d8422deab"></a>L115 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-bbe7dd257a"></a>L116 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-fb017ea29e"></a>L119 | 回调 | 　↳ `run.battle.discard.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4d9af1158f"></a>L120 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-aefa93652e"></a>L123–141 | 语句 | `test('预计伤害和真打出去的一样，算预计不改动局面；靠随机的只说随机')` | （待补） | → [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`previewCard`](02-backend.md#u-fc2fc3d4d5) [`hitsIn`](#u-b72ced99a6) [`use`](#u-fa6358e937) |
| <a id="u-e349cdc09a"></a>L123–141 | 回调 | ↳ `test('预计伤害和真打出去的一样，算预计不改动局面；靠随机的只说随机') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-656a4ae061"></a>L136 | 回调 | 　↳ `(preview.e1 \|\| preview.all).filter(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-709020a83e"></a>L136 | 回调 | 　↳ `(preview.e1 \|\| preview.all).filter((entry) => entry.to !== …(entry)` | （内联小回调） |  |
| <a id="u-793e86e15c"></a>L136 | 回调 | 　　↳ `entry.hits.map(fn) callback(n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f30dbfd3b4"></a>L137 | 回调 | 　↳ `hitsIn(use(scene, it)).map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-5266f0cef7"></a>L144–158 | 函数 | `checkActs(shown, events, act)` | ⚠️（代码已改，这段说明待核对）比对意图和敌人真正做的事。 | ← [`test('每个敌人的意图和实际行动一致，每个阶段都走得到，行动不止一种')`](#u-637a4f9bf9) |
| <a id="u-5066df0ec3"></a>L146 | 回调 | ↳ `mine.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-30eca49a79"></a>L150 | 回调 | ↳ `own.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-9ec19e70fe"></a>L151 | 回调 | ↳ `shown.parts.filter(fn) callback(part)` | （内联小回调） |  |
| <a id="u-a8bdd75bc1"></a>L151 | 回调 | ↳ `shown.parts.filter((part) => part.type === 'attack').flatMa…(part)` | （内联小回调） |  |
| <a id="u-953897a7f8"></a>L152 | 回调 | ↳ `hits.map(fn) callback(event)` | （内联小回调） |  |
| <a id="u-ab2ccb6816"></a>L153 | 回调 | ↳ `shown.parts.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2aed65f44a"></a>L154 | 回调 | ↳ `own.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-326044f86b"></a>L156 | 回调 | ↳ `shown.parts.filter(fn) callback(part)` | （内联小回调） |  |
| <a id="u-af1d3b64ed"></a>L156 | 回调 | ↳ `shown.parts.filter((part) => part.type === 'noise').reduce(…(sum, part)` | （内联小回调） |  |
| <a id="u-9990a07003"></a>L157 | 回调 | ↳ `own.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-637a4f9bf9"></a>L160–182 | 语句 | `test('每个敌人的意图和实际行动一致，每个阶段都走得到，行动不止一种')` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937) [`forecast`](02-backend.md#u-70ab54d9dc) [`finish`](#u-f2f4c745e2) [`checkActs`](#u-5266f0cef7) |
| <a id="u-df2957ac4f"></a>L160–182 | 回调 | ↳ `test('每个敌人的意图和实际行动一致，每个阶段都走得到，行动不止一种') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bcb903b80e"></a>L175 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-819d74f78a"></a>L184–190 | 语句 | `test('首领换阶段：越过血线立刻换，立刻更新意图')` | ⚠️（代码已改，这段说明待核对）越过血线立刻换阶段并更新意图。 | → [`cast`](#u-80dc9e01d2) |
| <a id="u-441f05a3c2"></a>L184–190 | 回调 | ↳ `test('首领换阶段：越过血线立刻换，立刻更新意图') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1eb43fe6cd"></a>L185 | 函数 | 　↳ `prepare(scene)` | （待补） |  |
| <a id="u-71eedbf31e"></a>L186 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-b13c137b0e"></a>L189 | 回调 | 　↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-d7c2043982"></a>L192–200 | 语句 | `test('遗招：冰爆源石虫倒下时伤人；梅菲斯特会叫来宿主，场上最多五名')` | （待补） | → [`cast`](#u-80dc9e01d2) [`fight`](#u-a2167f228c) [`finish`](#u-f2f4c745e2) |
| <a id="u-23e6c97124"></a>L192–200 | 回调 | ↳ `test('遗招：冰爆源石虫倒下时伤人；梅菲斯特会叫来宿主，场上最多五名') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2f1f6d3adc"></a>L199 | 回调 | 　↳ `scene.battle.enemies.filter(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-36625b59bb"></a>L202–212 | 语句 | `test('拖到后面敌人会越来越强，不能无限拖下去；限回合的作战到点就撤')` | （待补） | → [`fight`](#u-a2167f228c) [`finish`](#u-f2f4c745e2) |
| <a id="u-54c1606713"></a>L202–212 | 回调 | ↳ `test('拖到后面敌人会越来越强，不能无限拖下去；限回合的作战到点就撤') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b8db4b1fc4"></a>L214–220 | 语句 | `test('深度：限制逐级叠加，起始生命和敌人数值跟着变')` | ⚠️（代码已改，这段说明待核对）检查限制叠加和起始生命。 | → [`depthMods`](02-backend.md#u-04aaf0f463) [`start`](#u-7e8d7e1a02) |
| <a id="u-16dd9f1952"></a>L214–220 | 回调 | ↳ `test('深度：限制逐级叠加，起始生命和敌人数值跟着变') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a5b6543cf7"></a>L215 | 回调 | 　↳ `Object.values(depthMods(1)).every(fn) callback(value)` | （内联小回调） |  |
| <a id="u-5479dd7981"></a>L216 | 回调 | 　↳ `Object.values(depthMods(MAX_DEPTH)).every(fn) callback(value)` | （内联小回调） |  |
| <a id="u-7e8d7e1a02"></a>L217 | 函数 | 　↳ `start(depth)` | 按深度新开一局。 | → [`newRun`](#u-f304b5322b)<br>← [`test('深度：限制逐级叠加，起始生命和敌人数值跟着变')`](#u-b8db4b1fc4) |
| <a id="u-5e00ecec23"></a>L222–226 | 语句 | `test('生命总量和人数无关，起始牌组单人 10 张、双人 10 张、三人 12 张')` | （待补） | → [`newRun`](#u-f304b5322b) |
| <a id="u-c96fb102ed"></a>L222–226 | 回调 | ↳ `test('生命总量和人数无关，起始牌组单人 10 张、双人 10 张、三人 12 张') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-110415fe14"></a>L223 | 回调 | 　↳ `[['w'], ['w', 'chen'], ['w', 'chen', 'surtr']].map(fn) call…(squad)` | （内联小回调） |  |
| <a id="u-6372ca83e8"></a>L224 | 回调 | 　↳ `teams.map(fn) callback(run)` | （内联小回调） |  |
| <a id="u-57eaaddaf2"></a>L225 | 回调 | 　↳ `teams.map(fn) callback(run)` | （内联小回调） |  |
| <a id="u-e5f5306995"></a>L228–242 | 语句 | `test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120')` | ⚠️（代码已改，这段说明待核对）检查分数、深度倍率、最低胜场和封顶。 | → [`newRun`](#u-f304b5322b) [`scoreOf`](02-backend.md#u-a4a03b1e5b) [`coinsOf`](02-backend.md#u-e14d3bd63b) |
| <a id="u-c3250eb67b"></a>L228–242 | 回调 | ↳ `test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6803067d89"></a>L244–251 | 语句 | `test('塔露拉：火墙没打破时焚城打两段，打破了只剩一段')` | （待补） | → [`burnt`](#u-95fd2d4631) |
| <a id="u-24246f5631"></a>L244–251 | 回调 | ↳ `test('塔露拉：火墙没打破时焚城打两段，打破了只剩一段') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-95fd2d4631"></a>L245–249 | 函数 | 　↳ `burnt(block)` | （待补） | → [`fight`](#u-a2167f228c) [`finish`](#u-f2f4c745e2)<br>← [`test('塔露拉：火墙没打破时焚城打两段，打破了只剩一段')`](#u-6803067d89) |
| <a id="u-f8b8084b9e"></a>L248 | 回调 | 　　↳ `finish(scene).filter(fn) callback(event)` | （内联小回调） |  |

### `test/expedition-fair.test.mjs` <a id="f-9186dd5698"></a>

> ⚠️（代码已改，这段说明待核对）远征的公平性测试：意图数字等于实际伤害，同一回合不能无限打下去。

- 类型 js · 168 行 · 8,892 字节 · blob `710d356d91` · 解析：acorn (module) · 索引单元 54
- 被引用：[`tools/expedition-loops.mjs`](#f-859036633c)
- 引用：[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892)、[`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)、[`test/seeded.mjs`](#f-c3eaed9d23)、[`tools/expedition-loops.mjs`](#f-859036633c)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-88f3a81326"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-6bf53b426a"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-a38680e364"></a>L4 | `../app/expedition/content/balance.js` | `PLAY_CAP, SHUFFLE_CAP` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-8defed5674"></a>L5 | `../app/expedition/content/cards.js` | `CARD_IDS, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-2b914b6e80"></a>L6 | `../app/expedition/content/enemies-strong.js` | `BOSSES_BY_ACT, ELITES_BY_ACT` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| <a id="u-9ed58da977"></a>L7 | `../app/expedition/content/enemies-normal.js` | `ENCOUNTERS` | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) |
| <a id="u-59cf97a4c7"></a>L8 | `../app/expedition/content/relics.js` | `BOSS_RELICS, NORMAL_RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-f922e2e960"></a>L9 | `../app/expedition/engine/battle.js` | `endTurn, forecast, playCard` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-bc528a0646"></a>L10 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-ea8e5f1576"></a>L11 | `../tools/expedition-loops.mjs` | `findLoops, longestTurn` | [`tools/expedition-loops.mjs`](#f-859036633c) |
| <a id="u-acdae5b222"></a>L12 | `./expedition-kit.mjs` | `card, CODES, fight, use` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |
| <a id="u-4c43c4726c"></a>L13 | `./seeded.mjs` | `seeded` | [`test/seeded.mjs`](#f-c3eaed9d23) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-84474b1738"></a>L15 | const | `GROUPS` | ⚠️（代码已改，这段说明待核对）游戏里会遇到的全部敌人组合，强敌和首领各算一组。 |  |
| <a id="u-bf4d2ff931"></a>L15 | 回调 | ↳ `ENCOUNTERS.flatMap(fn) callback(act)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f71230519a"></a>L15 | 回调 | ↳ `[...ELITES_BY_ACT, ...BOSSES_BY_ACT].flat().map(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5bafa9086e"></a>L16 | const | `RELIC_IDS` | 全部收藏品代号，用来随机搭配。 |  |
| <a id="u-a5629c8f68"></a>L17 | 函数 | `attacksOf(intent)` | 把意图里的攻击摊开成逐段的数字。 | ← [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-7feb8131e9) [`test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发')`](#u-0b277df134) |
| <a id="u-0463c99b4e"></a>L17 | 回调 | ↳ `intent.parts.filter(fn) callback(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-292b692f92"></a>L17 | 回调 | ↳ `intent.parts.filter((part) => part.type === 'attack').flatM…(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dc865582e8"></a>L20–45 | 函数 | `scramble(random)` | ⚠️（代码已改，这段说明待核对）随机摆一个局面：敌人、行动步数、生命、状态、收藏品和持续牌都随机。 | → [`pick`](#u-6372d48332) [`int`](#u-ee132562f9) [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`use`](#u-fa6358e937)<br>← [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-7feb8131e9) [`test('意图：预演不改动局面，也不受随机种子影响')`](#u-3cb98d0d00) |
| <a id="u-ee132562f9"></a>L21 | 函数 | ↳ `int(max)` | 取一个小于上限的随机整数。 | ← [`scramble`](#u-dc865582e8) [`pick`](#u-6372d48332) |
| <a id="u-6372d48332"></a>L22 | 函数 | ↳ `pick(list)` | 从列表里随机取一项。 | → [`int`](#u-ee132562f9)<br>← [`scramble`](#u-dc865582e8) |
| <a id="u-3a8afdb5e9"></a>L24 | 回调 | ↳ `Array.from({ length: 3 }) callback()` | （内联小回调） |  |
| <a id="u-55f5007dbd"></a>L25 | 回调 | ↳ `Array.from({ length: int(5) }) callback()` | （内联小回调） |  |
| <a id="u-c504b9b63b"></a>L26 | 回调 | ↳ `CARD_IDS.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-9138824dca"></a>L27 | 回调 | ↳ `Array.from({ length: int(3) }) callback()` | （内联小回调） |  |
| <a id="u-ef59fc830a"></a>L48–62 | 函数 | `actsIn(events)` | ⚠️（代码已改，这段说明待核对）从事件里收集每名敌人的动作和逐段攻击，只看到我方下一回合开始之前。 | ← [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-7feb8131e9) |
| <a id="u-906772900e"></a>L49 | 回调 | ↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-7feb8131e9"></a>L64–91 | 语句 | `test('意图：直接结束回合，每段攻击都等于意图上的数字')` | ⚠️（代码已改，这段说明待核对）1500 个随机局面直接结束回合，逐段核对意图与实际，公开局面里的意图也要一致。 | → [`seeded`](#u-b145cf7dfa) [`scramble`](#u-dc865582e8) [`forecast`](02-backend.md#u-70ab54d9dc) [`publicRun`](02-backend.md#u-918c3673f7) [`endTurn`](02-backend.md#u-e449c6dd3f) [`actsIn`](#u-ef59fc830a) …+1 |
| <a id="u-e7b2ebb203"></a>L64–91 | 回调 | ↳ `test('意图：直接结束回合，每段攻击都等于意图上的数字') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-afbaf8c7b6"></a>L75 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-b70a243a05"></a>L76 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-43e652f285"></a>L82 | 回调 | 　↳ `battle.enemies.find(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-0b277df134"></a>L93–111 | 语句 | `test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发')` | ⚠️（代码已改，这段说明待核对）检查前排的易伤和攻势算进后排，打倒前排、束缚叠满后重发意图。 | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`attacksOf`](#u-a5629c8f68) [`forecast`](02-backend.md#u-70ab54d9dc) [`use`](#u-fa6358e937) [`publicRun`](02-backend.md#u-918c3673f7) |
| <a id="u-9fbb9a17e1"></a>L93–111 | 回调 | ↳ `test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d307eb8662"></a>L99 | 回调 | 　↳ `use(scene, scene.battle.hand[0]).find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-1193a2c447"></a>L108 | 回调 | 　↳ `bound.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-a7f7bfbf7e"></a>L108 | 回调 | 　↳ `bound.filter((event) => event.type === 'intent').map(fn) ca…(event)` | （内联小回调） |  |
| <a id="u-3cb98d0d00"></a>L113–124 | 语句 | `test('意图：预演不改动局面，也不受随机种子影响')` | 预演前后局面相同，换种子和抽牌顺序后结果不变。 | → [`seeded`](#u-b145cf7dfa) [`scramble`](#u-dc865582e8) [`forecast`](02-backend.md#u-70ab54d9dc) |
| <a id="u-86dd6e4bd4"></a>L113–124 | 回调 | ↳ `test('意图：预演不改动局面，也不受随机种子影响') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ee4ab36b88"></a>L126–137 | 语句 | `test('控场：束缚一直叠满，敌人也不会连续两回合动不了')` | （待补） | → [`fight`](#u-a2167f228c) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-e75564c491"></a>L126–137 | 回调 | ↳ `test('控场：束缚一直叠满，敌人也不会连续两回合动不了') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dde58d97f4"></a>L134 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-e94eebbb6e"></a>L139–143 | 语句 | `test('循环：点名的危险搭配和随机薄牌组，加上所有抽牌、回费的收藏品，同一回合也打得完')` | （待补） | → [`findLoops`](#u-ab0552a668) |
| <a id="u-a9f370d997"></a>L139–143 | 回调 | ↳ `test('循环：点名的危险搭配和随机薄牌组，加上所有抽牌、回费的收藏品，同一回合也打得完') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3d511dcc36"></a>L145–162 | 语句 | `test('保底：一回合最多洗回两次弃牌堆，打满次数也不再抽牌，各提示一次，下回合恢复')` | （待补） | → [`longestTurn`](#u-dad157f7b5) [`stop`](#u-12786a3658) |
| <a id="u-f0d4586cf9"></a>L145–162 | 回调 | ↳ `test('保底：一回合最多洗回两次弃牌堆，打满次数也不再抽牌，各提示一次，下回合恢复') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-12786a3658"></a>L147–158 | 函数 | 　↳ `stop(prepare)` | （待补） | → [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`use`](#u-fa6358e937) [`publicRun`](02-backend.md#u-918c3673f7) [`endTurn`](02-backend.md#u-e449c6dd3f)<br>← [`test('保底：一回合最多洗回两次弃牌堆，打满次数也不再抽牌，各提示一次，下回合恢复')`](#u-3d511dcc36) |
| <a id="u-90d72058e6"></a>L157 | 回调 | 　　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-757906ff63"></a>L159 | 回调 | 　↳ `stop(fn) callback({ battle })` | （内联小回调） |  |
| <a id="u-7933c58fb0"></a>L160 | 回调 | 　↳ `stop(fn) callback({ battle })` | （内联小回调） |  |
| <a id="u-ee6ad8a4cc"></a>L164–168 | 语句 | `test('不合规矩的目标：倒下的敌人不能选')` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`playCard`](02-backend.md#u-b6ff5a5e45) |
| <a id="u-f1646d859e"></a>L164–168 | 回调 | ↳ `test('不合规矩的目标：倒下的敌人不能选') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-daecde262d"></a>L167 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |

### `test/expedition-field.test.mjs` <a id="f-a294dda721"></a>

> （小结待补）

- 类型 js · 61 行 · 3,327 字节 · blob `631e466747` · 解析：acorn (module) · 索引单元 17
- 引用：[`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5a488231aa"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-ca072c3af4"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-1f2aec8ea9"></a>L4 | `../public/_v024/minigames/pass/expedition/js/field.js` | `boxIn, edgesIn, planField, pointIn` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e38cd6511c"></a>L6 | const | `phone` | （待补） | → [`planField`](03-frontend-js.md#u-817d737927) |
| <a id="u-a17956bff6"></a>L9 | 函数 | `toScreen({ x, y }, plan)` | （待补） | ← [`test('点和矩形换到场地里，再画回屏幕还在原处')`](#u-db7553d073) |
| <a id="u-b366bba851"></a>L11–16 | 语句 | `test('竖着拿的触屏才转，长边变成宽')` | （待补） | → [`planField`](03-frontend-js.md#u-817d737927) |
| <a id="u-1ec38b42de"></a>L11–16 | 回调 | ↳ `test('竖着拿的触屏才转，长边变成宽') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5a6e4a05d2"></a>L18–26 | 语句 | `test('真的转过手机以后，场地大小和竖着拿时一样，画面不用重排')` | （待补） | → [`planField`](03-frontend-js.md#u-817d737927) |
| <a id="u-e292e2672c"></a>L18–26 | 回调 | ↳ `test('真的转过手机以后，场地大小和竖着拿时一样，画面不用重排') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-db7553d073"></a>L28–38 | 语句 | `test('点和矩形换到场地里，再画回屏幕还在原处')` | （待补） | → [`planField`](03-frontend-js.md#u-817d737927) [`toScreen`](#u-a17956bff6) [`pointIn`](03-frontend-js.md#u-f6a24d3072) [`boxIn`](03-frontend-js.md#u-4a23dec05a) |
| <a id="u-4076f18e83"></a>L28–38 | 回调 | ↳ `test('点和矩形换到场地里，再画回屏幕还在原处') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2e09bf5b78"></a>L40–46 | 语句 | `test('转过来：手指往屏幕下划是场地里往右，往左划是往下')` | （待补） | → [`pointIn`](03-frontend-js.md#u-f6a24d3072) |
| <a id="u-afcbbef816"></a>L40–46 | 回调 | ↳ `test('转过来：手指往屏幕下划是场地里往右，往左划是往下') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-03559160d4"></a>L48–52 | 语句 | `test('刘海在屏幕顶上，转过来就是场地左边')` | （待补） | → [`edgesIn`](03-frontend-js.md#u-9744af7344) [`planField`](03-frontend-js.md#u-817d737927) |
| <a id="u-889e38f3b1"></a>L48–52 | 回调 | ↳ `test('刘海在屏幕顶上，转过来就是场地左边') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-eb8e8c82cd"></a>L54–61 | 语句 | `test('窗口太窄的电脑按比例缩小、上下留空；大屏放大但不会一路放大')` | （待补） | → [`planField`](03-frontend-js.md#u-817d737927) |
| <a id="u-82336e8551"></a>L54–61 | 回调 | ↳ `test('窗口太窄的电脑按比例缩小、上下留空；大屏放大但不会一路放大') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-front.test.mjs` <a id="f-8a652ccc37"></a>

> ⚠️（代码已改，这段说明待核对）不开浏览器测远征网页：开局接回进行中的一局、小牌面画全要点。

- 类型 js · 80 行 · 4,038 字节 · blob `fd9b78a5fd` · 解析：acorn (module) · 索引单元 31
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
| <a id="u-db0819e252"></a>L64–80 | 语句 | `test('小牌面：服务器给的每条要点都画出来，时机、对象、数字和加号一个不少')` | ⚠️（代码已改，这段说明待核对）要点逐条画出来，时机、对象、数字、加号和代价底色都在。 | → [`cardView`](02-backend.md#u-6b11e8bf46) [`card`](#u-dd3f0889ff) |
| <a id="u-81c81da930"></a>L64–80 | 回调 | ↳ `test('小牌面：服务器给的每条要点都画出来，时机、对象、数字和加号一个不少') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f1f3d96b7b"></a>L70 | 回调 | 　↳ `view.brief.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-2641df1922"></a>L72–78 | 回调 | 　↳ `said.forEach(fn) callback(item, index)` | （待补） |  |

### `test/expedition-kit.mjs` <a id="f-9b5e6780b0"></a>

> ⚠️（代码已改，这段说明待核对）远征测试共用：摆指定的战斗局面，把说明和事件整理成可比对的样子。

- 类型 js · 133 行 · 6,690 字节 · blob `7bdc842699` · 解析：acorn (module) · 索引单元 32
- 被引用：[`test/expedition-brief.test.mjs`](#f-2f29d8e442)、[`test/expedition-content.test.mjs`](#f-158212eb1e)、[`test/expedition-engine.test.mjs`](#f-1a3672fe05)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)、[`test/expedition-front.test.mjs`](#f-8a652ccc37)、[`test/expedition-ops.test.mjs`](#f-b4a50bdc71)、[`test/expedition-run.test.mjs`](#f-161a20d8f6)、[`test/expedition-triggers.test.mjs`](#f-4c4f43a98b)、[`test/expedition-whole-kit.mjs`](#f-55f1633ac3)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)、[`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`test/expedition-bands.test.mjs`](#f-2fceee4973)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-211d10a4b5"></a>L2 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-a5d6080d2c"></a>L3 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-db0a019cfb"></a>L4 | `../app/expedition/content/roster.js` | `OPERATORS` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| <a id="u-9f2f963dbc"></a>L5 | `../app/expedition/engine/battle.js` | `pickCards, playCard, startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-dfddd45f9a"></a>L6 | `../app/expedition/engine/run.js` | `createRun` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-c0ebaccd3d"></a>L7 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| <a id="u-ad028d5d75"></a>L8 | `../app/expedition/engine/statuses.js` | `STATUSES` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| <a id="u-b62981722f"></a>L9 | `../app/expedition/engine/play.js` | `needsTarget` | [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) |
| <a id="u-c45e3dadc6"></a>L10 | `../app/expedition/engine/traits.js` | `face` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |

**导出**：[`PLAIN`](#u-59d9a714ab)、[`CODES`](#u-0684460be1)、[`squadOf`](#u-12ae47d478)、[`newRun`](#u-f304b5322b)、[`card`](#u-dd3f0889ff)、[`fight`](#u-a2167f228c)、[`use`](#u-fa6358e937)、[`cast`](#u-80dc9e01d2)、[`numbers`](#u-5073e030e1)、[`promised`](#u-6a0d32b938)、[`happened`](#u-9ce074e256)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-59d9a714ab"></a>L13 | const | `PLAIN` | ⚠️（代码已改，这段说明待核对）没有任何队伍加成的四人队伍。 |  |
| <a id="u-0684460be1"></a>L14 | const | `CODES` | （待补） |  |
| <a id="u-12ae47d478"></a>L16 | 函数 | `squadOf(codes, owned = false, stage = 1)` | （待补） | → [`memberOf`](02-backend.md#u-74bc9572d4) [`getCard`](02-backend.md#u-f490bffee4)<br>← [`newRun`](#u-f304b5322b) [`play`](#u-34cad15387) |
| <a id="u-11c6380663"></a>L16 | 回调 | ↳ `codes.map(fn) callback(code)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f304b5322b"></a>L19–22 | 函数 | `newRun({ squad = PLAIN, ...more } = {})` | ⚠️（代码已改，这段说明待核对）用固定种子新开一局。 | → [`createRun`](02-backend.md#u-83722b9186) [`squadOf`](#u-12ae47d478)<br>← [`met`](#u-7481056393) [`test('三选一只给队里的人的牌和中立牌，各不相同；首领只给王牌')`](#u-b34b60a5b2) [`start`](#u-7e8d7e1a02) [`test('生命总量和人数无关，起始牌组单人 10 张、双人 10 张、三人 12 张')`](#u-5e00ecec23) [`test('计分：走得越深分越高，深度加倍率；没打几场就放弃不给缘元，封顶 120')`](#u-e5f5306995) [`fight`](#u-a2167f228c) …+6 |
| <a id="u-a4057ea28c"></a>L24 | let | `uid` | 测试牌的编号，从 1000 起。 |  |
| <a id="u-41bd316cfe"></a>L25–29 | 函数 | `ownerKey(id)` | （待补） | ← [`card`](#u-dd3f0889ff) |
| <a id="u-dd3f0889ff"></a>L31–34 | 函数 | `card(id, up = false, more = {})` | ⚠️（代码已改，这段说明待核对）造一张强度为 1 的牌。 | → [`ownerKey`](#u-41bd316cfe)<br>← [`test('小牌面：说明里的代价、对象、次数和时机，要点里都有')`](#u-e1240bafbe) [`test('小牌面：每条都有名字或对象，代价在最前，条件和持续都有记号，放得下')`](#u-d26d7f9d51) [`percent`](#u-e933ec2f47) [`test('小牌面：手牌里的数字跟着局面变，和整句里的一样')`](#u-c03fb60043) [`test('小牌面：不说「改规则」，不重复牌名；整句的短说明不超过 8 个字')`](#u-eb6955e5d5) [`test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）')`](#u-ede98b8bfd) …+32 |
| <a id="u-a2167f228c"></a>L40–56 | 函数 | `fight({ hand = [], enemies = ['soldier', 'soldier'], relics = [], kind = 'battle', hp = 500, squad, seed …)` | ⚠️（代码已改，这段说明待核对）摆一场战斗：指定手牌、敌人和收藏品，抽牌堆垫满杂音。 | → [`newRun`](#u-f304b5322b) [`card`](#u-dd3f0889ff) [`startBattle`](02-backend.md#u-b335d49dee)<br>← [`test('小牌面：手牌里的数字跟着局面变，和整句里的一样')`](#u-c03fb60043) [`test('灼燃：行动前按层数失去生命再减 1 层，不看护盾')`](#u-27653c8faf) [`test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮')`](#u-1ce878d941) [`test('束缚叠满：敌人跳过一次行动，之后更难束缚；我方少 1 点费用')`](#u-b609ee1827) [`test('护盾到自己回合清空；手牌回合末弃掉，抽牌堆空了会洗牌')`](#u-7ac66ca55f) [`test('不合规矩的出牌会被挡下，局面不变')`](#u-370e37307d) …+24 |
| <a id="u-6e58dbaaf1"></a>L42 | 回调 | ↳ `relics.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-2f7a67b173"></a>L45 | 回调 | ↳ `Array.from({ length: 30 }) callback()` | （内联小回调） |  |
| <a id="u-fa6358e937"></a>L59–67 | 函数 | `use({ run, battle }, item, { target = 'e1', uids = null } = {})` | （待补） | → [`playCard`](02-backend.md#u-b6ff5a5e45) [`needsTarget`](02-backend.md#u-9873926038) [`face`](02-backend.md#u-5485952239) [`pickCards`](02-backend.md#u-13e656e0da)<br>← [`test('预计伤害和真打出去的一样，算预计不改动局面；靠随机的只说随机')`](#u-aefa93652e) [`test('每个敌人的意图和实际行动一致，每个阶段都走得到，行动不止一种')`](#u-637a4f9bf9) [`scramble`](#u-dc865582e8) [`test('意图：前排挂的易伤算进后排的数字；打倒前排、束缚叠满后重发')`](#u-0b277df134) [`stop`](#u-12786a3658) [`cast`](#u-80dc9e01d2) …+12 |
| <a id="u-d0c746d458"></a>L64 | 回调 | ↳ `battle.hand.slice(0, Math.min(ask.max, battle.hand.length))…(one)` | （内联小回调） |  |
| <a id="u-80dc9e01d2"></a>L70–75 | 函数 | `cast(id, { up = false, prepare = () => {}, extra = [], ...more } = {})` | （待补） | → [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`use`](#u-fa6358e937)<br>← [`test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）')`](#u-ede98b8bfd) [`test('联动牌：两位都在队里才会出现；每两位都有一句话')`](#u-fabeae7965) [`test('中立牌里靠局面的：第一张、手牌打空、花光费用')`](#u-dfa4e05a3f) [`test('伤害顺序：先加攻势，再算虚弱，再算易伤，最后取整；先扣护盾再扣生命')`](#u-2d88bba09d) [`four`](#u-026e66ee1a) [`test('穿透不看护盾；连击逐段结算，每段都挨反击')`](#u-82f4c23053) …+16 |
| <a id="u-dabb4b2881"></a>L70 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-5073e030e1"></a>L77 | 函数 | `numbers(events, type = 'hit')` | （待补） | ← [`test('中立牌里靠局面的：第一张、手牌打空、花光费用')`](#u-dfa4e05a3f) [`four`](#u-026e66ee1a) [`test('再生在回合结束时回复；易伤和虚弱每回合减 1 层，敌人刚挂上的留到下一轮')`](#u-1ce878d941) [`test('德克萨斯：传统让回合末的灵动牌也打出，独行打两次，叙拉古的雨全放出去')`](#u-1ff7b97daa) [`test('德克萨斯：弃牌数算进了结和剑雨滂沱；天赋每回合只抽一张')`](#u-12590c4b01) [`test('能天使：子弹打出后消耗，没打完的回合末进弃牌堆，每回合开始得两颗')`](#u-65d8d77e01) …+5 |
| <a id="u-d8e4ce2043"></a>L77 | 回调 | ↳ `events.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-62abe6b1f1"></a>L77 | 回调 | ↳ `events.filter((event) => event.type === type).map(fn) callb…(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bac45d944a"></a>L79 | const | `STATUS_ID` | 状态中文名到代号的表。 |  |
| <a id="u-bfe3659b42"></a>L79 | 回调 | ↳ `Object.entries(STATUSES).map(fn) callback([id, { name }])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6a0d32b938"></a>L82–101 | 函数 | `promised(text)` | ⚠️（代码已改，这段说明待核对）从说明文字里读出承诺的效果。 | ← [`test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）')`](#u-ede98b8bfd) |
| <a id="u-9ce074e256"></a>L104–133 | 函数 | `happened(events, foes = 2)` | 把事件整理成和 `promised` 相同的格式。 | → [`add`](#u-8679470ad9)<br>← [`test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）')`](#u-ede98b8bfd) |
| <a id="u-8679470ad9"></a>L106–110 | 函数 | ↳ `add(kind, n, who)` | 记一条效果，对多名敌人的相同效果并在一起。 | ← [`happened`](#u-9ce074e256) |

### `test/expedition-ops.test.mjs` <a id="f-b4a50bdc71"></a>

> （小结待补）

- 类型 js · 219 行 · 10,915 字节 · blob `01f344d641` · 解析：acorn (module) · 索引单元 83
- 引用：[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f)、[`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-87b38998e4"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-62d85c2512"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-616751e411"></a>L4 | `../app/expedition/content/balance.js` | `HAND_MAX` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-6aa0cd03d0"></a>L5 | `../app/expedition/engine/battle.js` | `endTurn` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-487815b2f1"></a>L6 | `../app/expedition/engine/effects.js` | `loseHp` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| <a id="u-390efdea09"></a>L7 | `../app/expedition/engine/intent.js` | `nextMove` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| <a id="u-675cfcad89"></a>L8 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-7fe7b42b7e"></a>L9 | `./expedition-kit.mjs` | `card, cast, fight, numbers, use` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6b0b58f2fa"></a>L11 | 函数 | `plays(events)` | （待补） | ← [`test('德克萨斯：灵动牌被效果弃掉就免费打出，回合末的弃牌不算')`](#u-4b5ca2e5a5) [`test('德克萨斯：传统让回合末的灵动牌也打出，独行打两次，叙拉古的雨全放出去')`](#u-1ff7b97daa) |
| <a id="u-de1819c7dc"></a>L11 | 回调 | ↳ `events.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-353ea10638"></a>L11 | 回调 | ↳ `events.filter((event) => event.type === 'play').map(fn) cal…(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c19f8af287"></a>L12 | 函数 | `count(list, id)` | （待补） | ← [`test('德克萨斯：灵动牌被效果弃掉就免费打出，回合末的弃牌不算')`](#u-4b5ca2e5a5) [`test('德克萨斯：传统让回合末的灵动牌也打出，独行打两次，叙拉古的雨全放出去')`](#u-1ff7b97daa) [`test('能天使：子弹打出后消耗，没打完的回合末进弃牌堆，每回合开始得两颗')`](#u-65d8d77e01) [`test('能天使：扫射打光子弹，过载打两次，公证所把子弹留下并越放越疼')`](#u-7fd6e60eb6) [`test('能天使：手牌满了不再加子弹；X 费按花掉的费用给')`](#u-6be2f8ca84) |
| <a id="u-acfb09bd47"></a>L12 | 回调 | ↳ `list.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-665ac54c56"></a>L13–17 | 函数 | `finish({ run })` | （待补） | → [`endTurn`](02-backend.md#u-e449c6dd3f)<br>← [`test('德克萨斯：灵动牌被效果弃掉就免费打出，回合末的弃牌不算')`](#u-4b5ca2e5a5) [`test('德克萨斯：传统让回合末的灵动牌也打出，独行打两次，叙拉古的雨全放出去')`](#u-1ff7b97daa) [`test('能天使：子弹打出后消耗，没打完的回合末进弃牌堆，每回合开始得两颗')`](#u-65d8d77e01) [`test('能天使：扫射打光子弹，过载打两次，公证所把子弹留下并越放越疼')`](#u-7fd6e60eb6) [`test('W：炸弹倒数到 0 才炸，挂上束缚；提前引爆、延后、转手')`](#u-00c5be0192) [`kept`](#u-799a18d67f) …+4 |
| <a id="u-7354bc6ee9"></a>L18 | 函数 | `gauge({ run }, id)` | （待补） | → [`publicRun`](02-backend.md#u-918c3673f7)<br>← [`test('能天使：子弹打出后消耗，没打完的回合末进弃牌堆，每回合开始得两颗')`](#u-65d8d77e01) [`test('陈：每段攻击攒 1 点剑势，拔刀花光，上限 12')`](#u-51a2ae1733) [`test('陈：剑心不花剑势，云裂打全体，无鞘留底，归鞘换护盾')`](#u-9225c7a616) |
| <a id="u-cb7aa3de0a"></a>L18 | 回调 | ↳ `publicRun(run).battle.gauges.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8f2222c578"></a>L19 | 函数 | `context({ run, battle }, events = [])` | ⚠️（代码已改，这段说明待核对）造一份效果结算的上下文。 | ← [`test('史尔特尔：余烬每场救一次，救过再倒就真的倒下')`](#u-f1baf008a6) |
| <a id="u-4b5ca2e5a5"></a>L21–32 | 语句 | `test('德克萨斯：灵动牌被效果弃掉就免费打出，回合末的弃牌不算')` | （待补） | → [`cast`](#u-80dc9e01d2) [`card`](#u-dd3f0889ff) [`plays`](#u-6b0b58f2fa) [`count`](#u-c19f8af287) [`fight`](#u-a2167f228c) [`finish`](#u-665ac54c56) |
| <a id="u-144fbb96b6"></a>L21–32 | 回调 | ↳ `test('德克萨斯：灵动牌被效果弃掉就免费打出，回合末的弃牌不算') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f4c59e6cd9"></a>L25 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-1ff7b97daa"></a>L34–44 | 语句 | `test('德克萨斯：传统让回合末的灵动牌也打出，独行打两次，叙拉古的雨全放出去')` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937) [`numbers`](#u-5073e030e1) [`finish`](#u-665ac54c56) [`cast`](#u-80dc9e01d2) …+2 |
| <a id="u-a8472f04f5"></a>L34–44 | 回调 | ↳ `test('德克萨斯：传统让回合末的灵动牌也打出，独行打两次，叙拉古的雨全放出去') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4c1c1e561e"></a>L39 | 回调 | 　↳ `numbers(finish(scene)).filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-12590c4b01"></a>L46–53 | 语句 | `test('德克萨斯：弃牌数算进了结和剑雨滂沱；天赋每回合只抽一张')` | （待补） | → [`cast`](#u-80dc9e01d2) [`numbers`](#u-5073e030e1) [`card`](#u-dd3f0889ff) |
| <a id="u-5897c58d14"></a>L46–53 | 回调 | ↳ `test('德克萨斯：弃牌数算进了结和剑雨滂沱；天赋每回合只抽一张') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ef954144e7"></a>L48 | 函数 | 　↳ `prepare({ battle })` | （待补） |  |
| <a id="u-1bf732da31"></a>L52 | 回调 | 　↳ `pour.events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-65d8d77e01"></a>L55–63 | 语句 | `test('能天使：子弹打出后消耗，没打完的回合末进弃牌堆，每回合开始得两颗')` | （待补） | → [`cast`](#u-80dc9e01d2) [`count`](#u-c19f8af287) [`numbers`](#u-5073e030e1) [`use`](#u-fa6358e937) [`gauge`](#u-7354bc6ee9) [`finish`](#u-665ac54c56) |
| <a id="u-42c5bfba8b"></a>L55–63 | 回调 | ↳ `test('能天使：子弹打出后消耗，没打完的回合末进弃牌堆，每回合开始得两颗') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7fd6e60eb6"></a>L65–78 | 语句 | `test('能天使：扫射打光子弹，过载打两次，公证所把子弹留下并越放越疼')` | （待补） | → [`cast`](#u-80dc9e01d2) [`card`](#u-dd3f0889ff) [`numbers`](#u-5073e030e1) [`count`](#u-c19f8af287) [`use`](#u-fa6358e937) [`finish`](#u-665ac54c56) |
| <a id="u-797523b662"></a>L65–78 | 回调 | ↳ `test('能天使：扫射打光子弹，过载打两次，公证所把子弹留下并越放越疼') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-92e3c3f0d7"></a>L76 | 回调 | 　↳ `notary.battle.hand.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-6be2f8ca84"></a>L80–87 | 语句 | `test('能天使：手牌满了不再加子弹；X 费按花掉的费用给')` | （待补） | → [`cast`](#u-80dc9e01d2) [`count`](#u-c19f8af287) |
| <a id="u-103301118f"></a>L80–87 | 回调 | ↳ `test('能天使：手牌满了不再加子弹；X 费按花掉的费用给') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3d475253d4"></a>L82 | 函数 | 　↳ `prepare({ battle })` | （待补） |  |
| <a id="u-0fee2f8fe5"></a>L85 | 函数 | 　↳ `prepare({ battle })` | （待补） |  |
| <a id="u-00c5be0192"></a>L89–104 | 语句 | `test('W：炸弹倒数到 0 才炸，挂上束缚；提前引爆、延后、转手')` | （待补） | → [`cast`](#u-80dc9e01d2) [`publicRun`](02-backend.md#u-918c3673f7) [`finish`](#u-665ac54c56) |
| <a id="u-8b3527c559"></a>L89–104 | 回调 | ↳ `test('W：炸弹倒数到 0 才炸，挂上束缚；提前引爆、延后、转手') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-134fbc9e8e"></a>L91 | 回调 | 　↳ `publicRun(scene.run).battle.enemies[0].bombs.map(fn) callba…({ n, left })` | （内联小回调） |  |
| <a id="u-e894a0003d"></a>L92 | 回调 | 　↳ `finish(scene).some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-42253fcea7"></a>L94 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-6ad78369c3"></a>L98 | 函数 | 　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-5afc37f8b3"></a>L100 | 函数 | 　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-ff1f063560"></a>L102 | 函数 | 　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-b7251dda1e"></a>L106–112 | 语句 | `test('W：带炸弹的敌人倒下，炸弹掉给别人')` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937) |
| <a id="u-ab434b2816"></a>L106–112 | 回调 | ↳ `test('W：带炸弹的敌人倒下，炸弹掉给别人') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-51a2ae1733"></a>L114–123 | 语句 | `test('陈：每段攻击攒 1 点剑势，拔刀花光，上限 12')` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937) [`gauge`](#u-7354bc6ee9) [`numbers`](#u-5073e030e1) [`cast`](#u-80dc9e01d2) |
| <a id="u-304b7f7793"></a>L114–123 | 回调 | ↳ `test('陈：每段攻击攒 1 点剑势，拔刀花光，上限 12') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-11ae866000"></a>L121 | 函数 | 　↳ `prepare({ battle })` | （待补） |  |
| <a id="u-9225c7a616"></a>L125–138 | 语句 | `test('陈：剑心不花剑势，云裂打全体，无鞘留底，归鞘换护盾')` | （待补） | → [`gauge`](#u-7354bc6ee9) [`armed`](#u-d7fa17aa80) [`numbers`](#u-5073e030e1) [`cast`](#u-80dc9e01d2) |
| <a id="u-d3d2ea4e0f"></a>L125–138 | 回调 | ↳ `test('陈：剑心不花剑势，云裂打全体，无鞘留底，归鞘换护盾') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d7fa17aa80"></a>L127–132 | 函数 | 　↳ `armed(id, n = 6)` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937)<br>← [`test('陈：剑心不花剑势，云裂打全体，无鞘留底，归鞘换护盾')`](#u-9225c7a616) |
| <a id="u-23f61edcf7"></a>L136 | 函数 | 　↳ `prepare({ battle })` | （待补） |  |
| <a id="u-b0cc901929"></a>L140–154 | 语句 | `test('星熊：护盾回合开始留一半，般若之面不减；反击整场不掉')` | （待补） | → [`kept`](#u-799a18d67f) [`card`](#u-dd3f0889ff) |
| <a id="u-27b0a2bc46"></a>L140–154 | 回调 | ↳ `test('星熊：护盾回合开始留一半，般若之面不减；反击整场不掉') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-799a18d67f"></a>L142–149 | 函数 | 　↳ `kept(hand)` | （待补） | → [`fight`](#u-a2167f228c) [`use`](#u-fa6358e937) [`finish`](#u-665ac54c56)<br>← [`test('星熊：护盾回合开始留一半，般若之面不减；反击整场不掉')`](#u-b0cc901929) |
| <a id="u-780ccbfd07"></a>L147 | 回调 | 　　↳ `finish(scene).filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-76c5b0b03f"></a>L147 | 回调 | 　　↳ `finish(scene).filter((event) => event.type === 'hit').reduc…(sum, event)` | （内联小回调） |  |
| <a id="u-4a99205840"></a>L156–167 | 语句 | `test('星熊：嘲讽让不打算攻击的敌人改成攻击；投盾花光护盾；以牙还牙按挡下的还')` | （待补） | → [`cast`](#u-80dc9e01d2) [`nextMove`](02-backend.md#u-29904b996f) [`numbers`](#u-5073e030e1) [`finish`](#u-665ac54c56) |
| <a id="u-78b8215cb5"></a>L156–167 | 回调 | ↳ `test('星熊：嘲讽让不打算攻击的敌人改成攻击；投盾花光护盾；以牙还牙按挡下的还') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-61d82c57e5"></a>L158 | 函数 | 　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-1229adb917"></a>L159 | 回调 | 　↳ `nextMove(taunt.foe).fx.some(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-7c52de3720"></a>L160 | 函数 | 　↳ `prepare({ me })` | （待补） |  |
| <a id="u-74d568429d"></a>L163 | 函数 | 　↳ `prepare({ foe })` | （待补） |  |
| <a id="u-acc65f2d85"></a>L169–176 | 语句 | `test('星熊：战意要花 8 点护盾才抽牌，不够就什么也不发生')` | （待补） | → [`drew`](#u-52dfd9225b) |
| <a id="u-be93b5e498"></a>L169–176 | 回调 | ↳ `test('星熊：战意要花 8 点护盾才抽牌，不够就什么也不发生') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-52dfd9225b"></a>L171–174 | 函数 | 　↳ `drew(block)` | （待补） | → [`cast`](#u-80dc9e01d2)<br>← [`test('星熊：战意要花 8 点护盾才抽牌，不够就什么也不发生')`](#u-acc65f2d85) |
| <a id="u-47d98e26a0"></a>L172 | 函数 | 　　↳ `prepare(scene)` | （待补） |  |
| <a id="u-457c1dd51d"></a>L173 | 回调 | 　　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-2ae5d57edf"></a>L178–188 | 语句 | `test('史尔特尔：黄昏里攻击多一半，每回合失血 2、4、6，不灭不再涨')` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937) [`numbers`](#u-5073e030e1) [`bleed`](#u-a1431d3bcb) |
| <a id="u-24a7e576af"></a>L178–188 | 回调 | ↳ `test('史尔特尔：黄昏里攻击多一半，每回合失血 2、4、6，不灭不再涨') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-41333d1201"></a>L182 | 回调 | 　↳ `scene.battle.hand.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a1431d3bcb"></a>L183–186 | 函数 | 　↳ `bleed()` | （待补） | → [`finish`](#u-665ac54c56)<br>← [`test('史尔特尔：黄昏里攻击多一半，每回合失血 2、4、6，不灭不再涨')`](#u-2ae5d57edf) |
| <a id="u-6ec881a3d0"></a>L185 | 回调 | 　　↳ `finish(scene).filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-5cfca24b90"></a>L185 | 回调 | 　　↳ `finish(scene).filter((event) => event.type === 'lose' && ev…(event)` | （内联小回调） |  |
| <a id="u-f1baf008a6"></a>L190–197 | 语句 | `test('史尔特尔：余烬每场救一次，救过再倒就真的倒下')` | （待补） | → [`fight`](#u-a2167f228c) [`loseHp`](02-backend.md#u-e1e893f297) [`context`](#u-8f2222c578) [`finish`](#u-665ac54c56) |
| <a id="u-c8beaa9f62"></a>L190–197 | 回调 | ↳ `test('史尔特尔：余烬每场救一次，救过再倒就真的倒下') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1b611022e3"></a>L199–207 | 语句 | `test('史尔特尔：焚尽拿一半生命换全体伤害，莱万汀溅射一半')` | （待补） | → [`cast`](#u-80dc9e01d2) [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937) |
| <a id="u-d690a675ce"></a>L199–207 | 回调 | ↳ `test('史尔特尔：焚尽拿一半生命换全体伤害，莱万汀溅射一半') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-21f4672bff"></a>L209–219 | 语句 | `test('保留的牌过回合还在手里，守夜越留越厚，打出后从头算')` | （待补） | → [`fight`](#u-a2167f228c) [`card`](#u-dd3f0889ff) [`finish`](#u-665ac54c56) [`use`](#u-fa6358e937) |
| <a id="u-638210b1cd"></a>L209–219 | 回调 | ↳ `test('保留的牌过回合还在手里，守夜越留越厚，打出后从头算') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-32f0686297"></a>L213 | 回调 | 　↳ `scene.battle.hand.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-e56603376c"></a>L218 | 回调 | 　↳ `scene.battle.discard.find(fn) callback(item)` | （内联小回调） |  |

### `test/expedition-ops2.test.mjs` <a id="f-777a1df580"></a>

> （小结待补）

- 类型 js · 256 行 · 13,045 字节 · blob `26a371dcd3` · 解析：acorn (module) · 索引单元 91
- 被引用：[`test/expedition-triggers.test.mjs`](#f-4c4f43a98b)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5)、[`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525)、[`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2)、[`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c)、[`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973)、[`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)、[`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2c5bed02ca"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-5bffb77ef1"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-8fc3ec660a"></a>L4 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-39a37f7d6d"></a>L5 | `../app/expedition/content/cards.js` | `CARDS, linksOf` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-e9d7814558"></a>L6 | `../app/expedition/content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| <a id="u-da7d00b58b"></a>L7 | `../app/expedition/content/ops/index.js` | `OPERATOR_LIST` | [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525) |
| <a id="u-3cde7c7ae5"></a>L8 | `../app/expedition/content/pairs.js` | `pairNote` | [`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2) |
| <a id="u-1e343f5267"></a>L9 | `../app/expedition/engine/ask.js` | `askRange` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| <a id="u-6b6966c80f"></a>L10 | `../app/expedition/engine/battle.js` | `blockedReason, endTurn, pickCards, playCard, startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-53c0a12fe1"></a>L11 | `../app/expedition/engine/brief.js` | `briefOf` | [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c) |
| <a id="u-35479b330e"></a>L12 | `../app/expedition/engine/ops/index.js` | `MECH_LIST` | [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca) |
| <a id="u-a182c0a265"></a>L13 | `../app/expedition/engine/ops/crow.js` | `STEPS` | [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973) |
| <a id="u-2696b8a697"></a>L14 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| <a id="u-93c65ab7b1"></a>L15 | `../app/expedition/engine/text.js` | `cardParts, plain` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3de67b28b6"></a>L17 | const | `MINE` | （待补） |  |
| <a id="u-69e751500c"></a>L18 | 函数 | `member(code)` | （待补） | → [`memberOf`](02-backend.md#u-74bc9572d4) [`getCard`](02-backend.md#u-f490bffee4) |
| <a id="u-db14fde12d"></a>L18 | 回调 | ↳ `OPERATOR_LIST.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e32cc08d9"></a>L21–35 | 函数 | `fight(codes, hand, { foes = ['soldier'], hp = 200, me = 70, up = false } = {})` | （待补） | → [`startBattle`](02-backend.md#u-b335d49dee)<br>← [`test('说明和小牌面都写得出来，没有漏填的字')`](#u-890f5a329b) [`test('蓝毒：一段一层，回合结束发作再退三分之一，不看护盾；毒死最后一名就赢')`](#u-87310d84ce) [`test('羽毛笔：打中几名回几点；击倒记笔，到数了每段更疼，只留到这一局')`](#u-3e675a9527) [`test('死芒：开场一名，烧牌再来，满三名改为升级；悼词不能拿悼词')`](#u-310ce9da66) [`test('圣聆初雪：每回合积一层；冻住的敌人不行动，下一次拦不住')`](#u-59cbff04f4) [`test('控场叠控场：三位轮着控，首领每 3 回合至少出手一次')`](#u-69f2ada64f) …+3 |
| <a id="u-797828f564"></a>L32 | 回调 | ↳ `hand.map(fn) callback(id, index)` | （内联小回调） |  |
| <a id="u-8fc721e94c"></a>L32 | 回调 | 　↳ `squad.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cbf59c4199"></a>L37 | const | `[first, second]` | （待补） |  |
| <a id="u-c7be0360cd"></a>L38 | 函数 | `foeOf(run, index = first)` | （待补） | ← [`play`](#u-11d0d920b5) [`test('蓝毒：一段一层，回合结束发作再退三分之一，不看护盾；毒死最后一名就赢')`](#u-87310d84ce) [`test('羽毛笔：打中几名回几点；击倒记笔，到数了每段更疼，只留到这一局')`](#u-3e675a9527) [`test('圣聆初雪：每回合积一层；冻住的敌人不行动，下一次拦不住')`](#u-59cbff04f4) [`test('控场叠控场：三位轮着控，首领每 3 回合至少出手一次')`](#u-69f2ada64f) [`test('缪尔赛思：流形把每回合第一张演一遍；照着的敌人倒下了也不出错')`](#u-8a0ae2511d) |
| <a id="u-11d0d920b5"></a>L39–43 | 函数 | `play(run, id, index = first)` | （待补） | → [`playCard`](02-backend.md#u-b6ff5a5e45) [`foeOf`](#u-c7be0360cd)<br>← [`test('蓝毒：一段一层，回合结束发作再退三分之一，不看护盾；毒死最后一名就赢')`](#u-87310d84ce) [`test('羽毛笔：打中几名回几点；击倒记笔，到数了每段更疼，只留到这一局')`](#u-3e675a9527) [`test('死芒：开场一名，烧牌再来，满三名改为升级；悼词不能拿悼词')`](#u-310ce9da66) [`test('圣聆初雪：每回合积一层；冻住的敌人不行动，下一次拦不住')`](#u-59cbff04f4) [`test('控场叠控场：三位轮着控，首领每 3 回合至少出手一次')`](#u-69f2ada64f) [`test('霍尔海雅：牌堆空了求索先洗牌；全空也不出错；弃掉的灵动牌自动打出')`](#u-afc320fd44) …+1 |
| <a id="u-730627e17e"></a>L41 | 回调 | ↳ `run.battle.hand.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-8dd9367e38"></a>L44 | 函数 | `pile(ids, from, key)` | （待补） | ← [`test('控场叠控场：三位轮着控，首领每 3 回合至少出手一次')`](#u-69f2ada64f) [`test('霍尔海雅：牌堆空了求索先洗牌；全空也不出错；弃掉的灵动牌自动打出')`](#u-afc320fd44) |
| <a id="u-a4c8703e3d"></a>L44 | 回调 | ↳ `ids.map(fn) callback(id, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-63b4327992"></a>L46–65 | 语句 | `test('六位各 20 张上下，起始牌 10 张，能力牌 4–5 张，王牌 3–4 张，机制不撞名')` | （待补） | → [`count`](#u-3d38f583d7) |
| <a id="u-b7db66d69a"></a>L46–65 | 回调 | ↳ `test('六位各 20 张上下，起始牌 10 张，能力牌 4–5 张，王牌 3–4 张，机制不撞名') callba…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d8471fb20d"></a>L47 | 回调 | 　↳ `OPERATOR_LIST.filter(fn) callback({ code })` | （内联小回调） |  |
| <a id="u-3d38f583d7"></a>L48 | 函数 | 　↳ `count(check)` | （待补） | ← [`test('六位各 20 张上下，起始牌 10 张，能力牌 4–5 张，王牌 3–4 张，机制不撞名')`](#u-63b4327992) |
| <a id="u-fe7ff577ed"></a>L51 | 回调 | 　↳ `op.deck.every(fn) callback(id)` | （内联小回调） |  |
| <a id="u-a51a7e5239"></a>L52 | 回调 | 　↳ `count(fn) callback(card)` | （内联小回调） |  |
| <a id="u-b3ce501a71"></a>L52 | 回调 | 　↳ `count(fn) callback(card)` | （内联小回调） |  |
| <a id="u-f28b69e2f5"></a>L53 | 回调 | 　↳ `count(fn) callback(card)` | （内联小回调） |  |
| <a id="u-9ad073ab1b"></a>L53 | 回调 | 　↳ `count(fn) callback(card)` | （内联小回调） |  |
| <a id="u-1a8adb673f"></a>L67–73 | 语句 | `test('没有一张牌既伤敌又给护盾')` | （待补） |  |
| <a id="u-49b82b6929"></a>L67–73 | 回调 | ↳ `test('没有一张牌既伤敌又给护盾') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-49743c4ead"></a>L68 | 函数 | 　↳ `hurts(fx)` | （待补） |  |
| <a id="u-8df515f496"></a>L70 | 回调 | 　↳ `card.link?.some(fn) callback(code)` | （内联小回调） |  |
| <a id="u-202bf3f641"></a>L71 | 回调 | 　↳ `fx.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-890f5a329b"></a>L75–88 | 语句 | `test('说明和小牌面都写得出来，没有漏填的字')` | （待补） | → [`fight`](#u-3e32cc08d9) [`plain`](02-backend.md#u-2491385dc4) [`cardParts`](02-backend.md#u-b66c8f7ea6) [`briefOf`](02-backend.md#u-8de7423249) |
| <a id="u-900fc2fcb2"></a>L75–88 | 回调 | ↳ `test('说明和小牌面都写得出来，没有漏填的字') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-552d9d859e"></a>L90–95 | 语句 | `test('联动牌两位都在队里才出现，任意两位都有一句话')` | （待补） | → [`linksOf`](02-backend.md#u-87d5b7f56e) [`pairNote`](02-backend.md#u-60e6c70315) |
| <a id="u-635ad4e800"></a>L90–95 | 回调 | ↳ `test('联动牌两位都在队里才出现，任意两位都有一句话') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-964928296a"></a>L93 | 回调 | 　↳ `OPERATOR_LIST.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-87310d84ce"></a>L97–116 | 语句 | `test('蓝毒：一段一层，回合结束发作再退三分之一，不看护盾；毒死最后一名就赢')` | （待补） | → [`fight`](#u-3e32cc08d9) [`play`](#u-11d0d920b5) [`foeOf`](#u-c7be0360cd) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-ac1576980f"></a>L97–116 | 回调 | ↳ `test('蓝毒：一段一层，回合结束发作再退三分之一，不看护盾；毒死最后一名就赢') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e675a9527"></a>L118–131 | 语句 | `test('羽毛笔：打中几名回几点；击倒记笔，到数了每段更疼，只留到这一局')` | （待补） | → [`fight`](#u-3e32cc08d9) [`play`](#u-11d0d920b5) [`foeOf`](#u-c7be0360cd) |
| <a id="u-4504acdab8"></a>L118–131 | 回调 | ↳ `test('羽毛笔：打中几名回几点；击倒记笔，到数了每段更疼，只留到这一局') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-310ce9da66"></a>L133–144 | 语句 | `test('死芒：开场一名，烧牌再来，满三名改为升级；悼词不能拿悼词')` | （待补） | → [`fight`](#u-3e32cc08d9) [`play`](#u-11d0d920b5) |
| <a id="u-b74d152ed3"></a>L133–144 | 回调 | ↳ `test('死芒：开场一名，烧牌再来，满三名改为升级；悼词不能拿悼词') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f6ffca5b3d"></a>L141 | 回调 | 　↳ `run.battle.allies.reduce(fn) callback(sum, ally)` | （内联小回调） |  |
| <a id="u-4db0cbab5a"></a>L143 | 回调 | 　↳ `run.battle.asks[0].cards.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-59cbff04f4"></a>L146–159 | 语句 | `test('圣聆初雪：每回合积一层；冻住的敌人不行动，下一次拦不住')` | （待补） | → [`fight`](#u-3e32cc08d9) [`play`](#u-11d0d920b5) [`foeOf`](#u-c7be0360cd) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-a5f5681e89"></a>L146–159 | 回调 | ↳ `test('圣聆初雪：每回合积一层；冻住的敌人不行动，下一次拦不住') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-639f98609f"></a>L156 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-69f2ada64f"></a>L161–179 | 语句 | `test('控场叠控场：三位轮着控，首领每 3 回合至少出手一次')` | （待补） | → [`fight`](#u-3e32cc08d9) [`foeOf`](#u-c7be0360cd) [`pile`](#u-8dd9367e38) [`play`](#u-11d0d920b5) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-661e00cb7e"></a>L161–179 | 回调 | ↳ `test('控场叠控场：三位轮着控，首领每 3 回合至少出手一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-99dd0df5c0"></a>L162 | 回调 | 　↳ `[...ENEMIES.values()].find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-987fb9bf49"></a>L176 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-afc320fd44"></a>L181–194 | 语句 | `test('霍尔海雅：牌堆空了求索先洗牌；全空也不出错；弃掉的灵动牌自动打出')` | （待补） | → [`fight`](#u-3e32cc08d9) [`play`](#u-11d0d920b5) [`pile`](#u-8dd9367e38) [`pickCards`](02-backend.md#u-13e656e0da) |
| <a id="u-657e06e7a2"></a>L181–194 | 回调 | ↳ `test('霍尔海雅：牌堆空了求索先洗牌；全空也不出错；弃掉的灵动牌自动打出') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0df5d7277f"></a>L185 | 回调 | 　↳ `OPERATOR_LIST.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-faa38dcb2f"></a>L185 | 回调 | 　↳ `OPERATOR_LIST.find((item) => item.code === 'texas').cards.f…(card)` | （内联小回调） |  |
| <a id="u-3dc492235f"></a>L192 | 回调 | 　↳ `ask.cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-d67166bfa5"></a>L192 | 回调 | 　↳ `ask.cards.filter((card) => card.id === nimble).map(fn) call…(card)` | （内联小回调） |  |
| <a id="u-6d4c6cb7d0"></a>L193 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-8a0ae2511d"></a>L196–203 | 语句 | `test('缪尔赛思：流形把每回合第一张演一遍；照着的敌人倒下了也不出错')` | （待补） | → [`fight`](#u-3e32cc08d9) [`play`](#u-11d0d920b5) [`foeOf`](#u-c7be0360cd) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-91913703ba"></a>L196–203 | 回调 | ↳ `test('缪尔赛思：流形把每回合第一张演一遍；照着的敌人倒下了也不出错') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c2230409c5"></a>L206–212 | 函数 | `dice(seed)` | （待补） | ← [`test('乱打 240 场：每张牌都打得出，牌不会多也不会少，数值都是整数')`](#u-8b21adb881) |
| <a id="u-d476be28cc"></a>L208–211 | 回调 | ↳ `(returned fn)(n)` | （待补） |  |
| <a id="u-4724ad5b20"></a>L214–222 | 函数 | `choose(run, roll)` | （待补） | → [`askRange`](02-backend.md#u-359ad6b569) [`pickCards`](02-backend.md#u-13e656e0da)<br>← [`test('乱打 240 场：每张牌都打得出，牌不会多也不会少，数值都是整数')`](#u-8b21adb881) |
| <a id="u-70874770cd"></a>L221 | 回调 | ↳ `some.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ce2b6a6c3d"></a>L221 | 回调 | ↳ `some.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-8b21adb881"></a>L224–256 | 语句 | `test('乱打 240 场：每张牌都打得出，牌不会多也不会少，数值都是整数')` | （待补） | → [`dice`](#u-c2230409c5) [`fight`](#u-3e32cc08d9) [`choose`](#u-4724ad5b20) [`playCard`](02-backend.md#u-b6ff5a5e45) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-98a7f22ecc"></a>L224–256 | 回调 | ↳ `test('乱打 240 场：每张牌都打得出，牌不会多也不会少，数值都是整数') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-530bec85d3"></a>L226 | 回调 | 　↳ `OPERATOR_LIST.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b2e948d8ee"></a>L231 | 回调 | 　↳ `[...CARDS.values()].filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-40cdd812b3"></a>L231 | 回调 | 　　↳ `card.link?.every(fn) callback(code)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fc11ddd6e2"></a>L232 | 回调 | 　↳ `Array.from({ length: 8 }) callback()` | （内联小回调） |  |
| <a id="u-0b5918149d"></a>L233 | 回调 | 　↳ `Array.from({ length: 12 }) callback(_, index)` | （内联小回调） |  |
| <a id="u-8d97818939"></a>L233 | 回调 | 　↳ `Array.from({ length: 12 }, (_, index) => pool[roll(pool.len…(card, index)` | （内联小回调） |  |
| <a id="u-02d027f88c"></a>L233 | 回调 | 　　↳ `run.squad.find(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b89a08a883"></a>L235 | 回调 | 　↳ `run.battle.hand.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-dedc8fe69e"></a>L239 | 回调 | 　↳ `run.battle.enemies.filter(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-e902f74328"></a>L245 | 回调 | 　↳ `[battle.draw, battle.hand, battle.discard, battle.exhaust].…(card)` | （内联小回调） |  |
| <a id="u-1dcfdf8e9f"></a>L247 | 回调 | 　↳ `battle.asks.map(fn) callback(ask)` | （内联小回调） |  |
| <a id="u-5556ea372f"></a>L247 | 回调 | 　↳ `[battle.draw, battle.hand, battle.discard, battle.exhaust, …(card)` | （内联小回调） |  |
| <a id="u-588d8f6397"></a>L248 | 回调 | 　↳ `own.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-913ab58a37"></a>L254 | 回调 | 　↳ `[...CARDS.values()].filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-cc415477b1"></a>L254 | 回调 | 　↳ `[...CARDS.values()].filter((card) => MINE.includes(card.op)…(card)` | （内联小回调） |  |

### `test/expedition-relics.test.mjs` <a id="f-fca3152f69"></a>

> （小结待补）

- 类型 js · 357 行 · 15,852 字节 · blob `06d5d939e8` · 解析：acorn (module) · 索引单元 143
- 被引用：[`test/expedition-triggers.test.mjs`](#f-4c4f43a98b)
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd)、[`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f)、[`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1)、[`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728)、[`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4e1a807b84"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-687f520e15"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-b4ef4b531d"></a>L4 | `../app/expedition/content/cards.js` | `ACE, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-8d53707c65"></a>L5 | `../app/expedition/content/relics.js` | `BOSS_RELICS, NORMAL_RELICS, OP_TAGS, RELIC_TAGS, RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-9fb5b0b4bc"></a>L6 | `../app/expedition/content/roster.js` | `OPERATORS` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| <a id="u-4ec421bfe7"></a>L7 | `../app/expedition/engine/battle.js` | `endTurn, startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-ec4f74e56c"></a>L8 | `../app/expedition/engine/describe.js` | `relicView` | [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd) |
| <a id="u-0ada3c5330"></a>L9 | `../app/expedition/engine/effects.js` | `loseHp` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| <a id="u-d2b7eac073"></a>L10 | `../app/expedition/engine/gauges.js` | `gaugeOf` | [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7) |
| <a id="u-f65d5ec632"></a>L11 | `../app/expedition/engine/loot.js` | `gainRelic, rollRelics` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-1a3b1576b1"></a>L12 | `../app/expedition/engine/notes.js` | `note` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| <a id="u-cb6a71b95f"></a>L13 | `../app/expedition/engine/ops/relics.js` | `RULE_RELICS` | [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728) |
| <a id="u-24ab32d15a"></a>L14 | `../app/expedition/engine/rest.js` | `openRest, restAmount` | [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578) |
| <a id="u-e292c99dc7"></a>L15 | `../app/expedition/engine/run.js` | `perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-cd92ba3b8a"></a>L16 | `../app/expedition/engine/shop.js` | `priceOf` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| <a id="u-33b59d30af"></a>L17 | `../app/expedition/engine/traits.js` | `costOf` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| <a id="u-90ce86688d"></a>L18 | `../app/expedition/engine/triggers.js` | `fire` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| <a id="u-91ee5c61e8"></a>L19 | `../app/expedition/engine/values.js` | `modOf` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| <a id="u-4ea0a290bc"></a>L20 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-9d545d605d"></a>L21 | `./expedition-rooms-kit.mjs` | `fight, makeCard, newRun` | [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-233f4b9397"></a>L23 | const | `CUT` | （待补） |  |
| <a id="u-b042ad3f71"></a>L24–26 | 函数 | `contextOf({ run, battle, foe }, events)` | （待补） | ← [`cause`](#u-4cc733015b) [`MOD_TESTS.burnPlus`](#u-ef8a4e79d5) [`MOD_TESTS.revive`](#u-33597e9c87) [`hurt`](#u-7f0d485061) |
| <a id="u-df904c376c"></a>L27 | 函数 | `play(scene, card, target = 'e1')` | （待补） | → [`perform`](02-backend.md#u-c7699946a5)<br>← [`RULE_TESTS.domino`](#u-fc64f33b7b) [`RULE_TESTS.fifth`](#u-62afcaba80) [`RULE_TESTS.spring`](#u-4b464d0f7b) [`RULE_TESTS.tassel`](#u-12416ad076) [`RULE_TESTS.rain_shard`](#u-cae055dbe1) [`RULE_TESTS.crown`](#u-339fed6f3f) …+2 |
| <a id="u-9e49f98cfb"></a>L28 | 函数 | `flashes(events, id)` | （待补） | ← [`for (… of RELICS)`](#u-69e44445f5) [`RULE_TESTS.domino`](#u-fc64f33b7b) [`hurt`](#u-7f0d485061) |
| <a id="u-4752b07801"></a>L28 | 回调 | ↳ `events.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-18c2f47153"></a>L29 | 函数 | `squadFor({ needs })` | （待补） | ← [`for (… of RELICS)`](#u-69e44445f5) |
| <a id="u-0a611e4cc7"></a>L32–50 | const | `MEET` 键：`emptyHand` `wholeBlock` `unhurt` `block8` `block20` `lowHp` `leanDeck` `foeHeld` `strongFight` `sword5` `inDusk` `hasFlow` … | （待补） |  |
| <a id="u-f06b4fab54"></a>L33 | 函数 | ↳ `MEET.emptyHand({ battle })` | （待补） |  |
| <a id="u-b435870c23"></a>L34 | 函数 | ↳ `MEET.wholeBlock()` | （待补） |  |
| <a id="u-31f7834229"></a>L35 | 函数 | ↳ `MEET.unhurt({ battle })` | （待补） |  |
| <a id="u-e3e54cd34e"></a>L36 | 函数 | ↳ `MEET.block8({ me })` | （待补） |  |
| <a id="u-a2bd2c5f4b"></a>L37 | 函数 | ↳ `MEET.block20({ me })` | （待补） |  |
| <a id="u-a55d8a6b70"></a>L38 | 函数 | ↳ `MEET.lowHp({ me })` | （待补） |  |
| <a id="u-3d380be293"></a>L39 | 函数 | ↳ `MEET.leanDeck({ run })` | （待补） |  |
| <a id="u-29568a18a6"></a>L40 | 函数 | ↳ `MEET.foeHeld({ battle, foe })` | （待补） |  |
| <a id="u-0b0cef8b5e"></a>L41 | 函数 | ↳ `MEET.strongFight({ battle })` | （待补） |  |
| <a id="u-864b00d705"></a>L42 | 函数 | ↳ `MEET.sword5({ battle })` | （待补） |  |
| <a id="u-f64a05d46e"></a>L43 | 函数 | ↳ `MEET.inDusk({ me })` | （待补） |  |
| <a id="u-09cee86304"></a>L44 | 函数 | ↳ `MEET.hasFlow()` | （待补） |  |
| <a id="u-ef3e366ffc"></a>L45 | 函数 | ↳ `MEET.foeAfloat({ foe })` | （待补） |  |
| <a id="u-28a6f2d4e9"></a>L46 | 函数 | ↳ `MEET.quiet({ battle })` | （待补） |  |
| <a id="u-c628a26bfb"></a>L47 | 函数 | ↳ `MEET.foeFrozen({ foe })` | （待补） |  |
| <a id="u-5386313c25"></a>L48 | 函数 | ↳ `MEET.anyLow({ foe })` | （待补） |  |
| <a id="u-60676746dc"></a>L49 | 函数 | ↳ `MEET.foePoisoned({ foe })` | （待补） |  |
| <a id="u-67df00feab"></a>L51–68 | const | `BREAK` 键：`emptyHand` `unhurt` `block8` `block20` `sword5` `quiet` `lowHp` `leanDeck` `foeHeld` `strongFight` `inDusk` `foeAfloat` … | （待补） |  |
| <a id="u-8c1a59abf6"></a>L52 | 函数 | ↳ `BREAK.emptyHand({ battle })` | （待补） | → [`makeCard`](#u-ccfb84741b) |
| <a id="u-846b9a8495"></a>L53 | 函数 | ↳ `BREAK.unhurt({ battle })` | （待补） |  |
| <a id="u-3ad7c8ede0"></a>L54 | 函数 | ↳ `BREAK.block8({ me })` | （待补） |  |
| <a id="u-edc3802071"></a>L55 | 函数 | ↳ `BREAK.block20({ me })` | （待补） |  |
| <a id="u-b498a845cc"></a>L56 | 函数 | ↳ `BREAK.sword5({ battle })` | （待补） |  |
| <a id="u-bf71db36b8"></a>L57 | 函数 | ↳ `BREAK.quiet({ battle })` | （待补） |  |
| <a id="u-2d56c86239"></a>L58 | 函数 | ↳ `BREAK.lowHp({ me })` | （待补） |  |
| <a id="u-8f1a046b89"></a>L59 | 函数 | ↳ `BREAK.leanDeck({ run })` | （待补） |  |
| <a id="u-530b7afae2"></a>L60 | 函数 | ↳ `BREAK.foeHeld()` | （待补） |  |
| <a id="u-6e96531c0a"></a>L61 | 函数 | ↳ `BREAK.strongFight()` | （待补） |  |
| <a id="u-32259361c7"></a>L62 | 函数 | ↳ `BREAK.inDusk()` | （待补） |  |
| <a id="u-079d540ad3"></a>L63 | 函数 | ↳ `BREAK.foeAfloat()` | （待补） |  |
| <a id="u-8472d3d23c"></a>L64 | 函数 | ↳ `BREAK.foeFrozen()` | （待补） |  |
| <a id="u-8fd86bb6a9"></a>L65 | 函数 | ↳ `BREAK.anyLow()` | （待补） |  |
| <a id="u-ee83651b86"></a>L66 | 函数 | ↳ `BREAK.foePoisoned()` | （待补） |  |
| <a id="u-3c6afdaec6"></a>L67 | 函数 | ↳ `BREAK.wholeBlock()` | （待补） |  |
| <a id="u-69e44445f5"></a>L70–111 | 语句 | `for (… of RELICS)` | （待补） | → [`relicView`](02-backend.md#u-86cde76f92) [`fight`](#u-27983c2af8) [`squadFor`](#u-18c2f47153) [`flashes`](#u-9e49f98cfb) [`reset`](#u-f2e4f45993) [`cause`](#u-4cc733015b) |
| <a id="u-cc860d0067"></a>L72–109 | 回调 | ↳ `test('${relic.name}：${relicView(id).text}') callback()` | （待补） |  |
| <a id="u-4cc733015b"></a>L74–78 | 函数 | 　↳ `cause(whole = true)` | （待补） | → [`fire`](02-backend.md#u-84a23ba66c) [`contextOf`](#u-b042ad3f71)<br>← [`for (… of RELICS)`](#u-69e44445f5) |
| <a id="u-f2e4f45993"></a>L80–84 | 函数 | 　↳ `reset()` | （待补） | → [`makeCard`](#u-ccfb84741b)<br>← [`for (… of RELICS)`](#u-69e44445f5) |
| <a id="u-19c994b3ad"></a>L98 | 回调 | 　↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-3aef5549cd"></a>L100 | 回调 | 　↳ `scene.battle.hand.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-5e8babf98b"></a>L114–200 | const | `RULE_TESTS` 键：`domino` `fifth` `spring` `anchor` `tassel` `rain_shard` `wolf_tag` `suitcase` `crown` | （待补） |  |
| <a id="u-fc64f33b7b"></a>L115–126 | 函数 | ↳ `RULE_TESTS.domino()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-df904c376c) [`flashes`](#u-9e49f98cfb) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-62afcaba80"></a>L128–136 | 函数 | ↳ `RULE_TESTS.fifth()` | （待补） | → [`fight`](#u-27983c2af8) [`makeCard`](#u-ccfb84741b) [`play`](#u-df904c376c) |
| <a id="u-b895fc982a"></a>L129 | 回调 | 　↳ `Array.from({ length: 7 }) callback()` | （内联小回调） |  |
| <a id="u-34b5ad2bba"></a>L130–134 | 回调 | 　↳ `[...scene.battle.hand].map(fn) callback(card)` | （待补） |  |
| <a id="u-4b464d0f7b"></a>L138–146 | 函数 | ↳ `RULE_TESTS.spring()` | （待补） | → [`fight`](#u-27983c2af8) [`makeCard`](#u-ccfb84741b) [`publicRun`](02-backend.md#u-918c3673f7) [`play`](#u-df904c376c) |
| <a id="u-360ed02914"></a>L145 | 回调 | 　↳ `scene.opening.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-6273f16be6"></a>L148–156 | 函数 | ↳ `RULE_TESTS.anchor()` | （待补） | → [`fight`](#u-27983c2af8) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-12416ad076"></a>L158–164 | 函数 | ↳ `RULE_TESTS.tassel()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-df904c376c) [`gaugeOf`](02-backend.md#u-34b2c6b178) |
| <a id="u-cae055dbe1"></a>L166–172 | 函数 | ↳ `RULE_TESTS.rain_shard()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-df904c376c) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-938d8d11cb"></a>L174–180 | 函数 | ↳ `RULE_TESTS.wolf_tag()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-1290577c2d"></a>L178 | 回调 | 　↳ `scene.battle.hand.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-34bbea9d2d"></a>L182–188 | 函数 | ↳ `RULE_TESTS.suitcase()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-f77e8367f0"></a>L186 | 回调 | 　↳ `scene.battle.hand.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-75606eac79"></a>L186 | 回调 | 　↳ `hand.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-339fed6f3f"></a>L190–199 | 函数 | ↳ `RULE_TESTS.crown()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`costOf`](02-backend.md#u-ac058e39b6) [`play`](#u-df904c376c) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-d55fec4122"></a>L191 | 回调 | 　↳ `[...CARDS.values()].find(fn) callback(def)` | （内联小回调） |  |
| <a id="u-860dcc8f5a"></a>L194 | 回调 | 　↳ `hand.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-572759ee5f"></a>L201 | 语句 | `for (… of RULE_RELICS)` | （待补） | → [`relicView`](02-backend.md#u-86cde76f92) |
| <a id="u-575064444e"></a>L204 | 函数 | `holding(id)` | （待补） | → [`newRun`](#u-56c0f53052)<br>← [`for (… of RELICS)`](#u-ceff3c287b) [`MOD_TESTS.price`](#u-68bfa6e921) [`MOD_TESTS.restHeal`](#u-d53224fcb6) [`MOD_TESTS.supply`](#u-74ca0ba8fb) [`MOD_TESTS.choices`](#u-8724fd1820) [`test('没有对应机制就不出现：挨个单带每位干员，掉出来的都用得上')`](#u-562d3abd7d) |
| <a id="u-f292dcd70f"></a>L205–209 | 函数 | `tell(run, what, data)` | （待补） | → [`note`](02-backend.md#u-713ab86e51)<br>← [`OUTSIDE_TESTS.coin`](#u-4e185a8ed1) [`OUTSIDE_TESTS.heart`](#u-12dedcfd18) [`OUTSIDE_TESTS.toolbox`](#u-37dc7c2ac4) [`OUTSIDE_TESTS.stamp`](#u-9198403a35) [`OUTSIDE_TESTS.vaultkey`](#u-fcfdfe7b75) |
| <a id="u-5b109025dd"></a>L210–245 | const | `OUTSIDE_TESTS` 键：`coin` `heart` `toolbox` `stamp` `vaultkey` `scissors` | （待补） |  |
| <a id="u-4e185a8ed1"></a>L211–217 | 函数 | ↳ `OUTSIDE_TESTS.coin(run)` | （待补） | → [`tell`](#u-f292dcd70f) |
| <a id="u-12dedcfd18"></a>L218–223 | 函数 | ↳ `OUTSIDE_TESTS.heart(run)` | （待补） | → [`tell`](#u-f292dcd70f) |
| <a id="u-37dc7c2ac4"></a>L224–227 | 函数 | ↳ `OUTSIDE_TESTS.toolbox(run)` | （待补） | → [`tell`](#u-f292dcd70f) |
| <a id="u-775a412015"></a>L226 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-9198403a35"></a>L228–233 | 函数 | ↳ `OUTSIDE_TESTS.stamp(run)` | （待补） | → [`tell`](#u-f292dcd70f) |
| <a id="u-fcfdfe7b75"></a>L234–237 | 函数 | ↳ `OUTSIDE_TESTS.vaultkey(run)` | （待补） | → [`tell`](#u-f292dcd70f) |
| <a id="u-3a662bab75"></a>L238–244 | 函数 | ↳ `OUTSIDE_TESTS.scissors(run)` | （待补） | → [`openRest`](02-backend.md#u-391f0d293a) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-ceff3c287b"></a>L246 | 语句 | `for (… of RELICS)` | （待补） | → [`holding`](#u-575064444e) |
| <a id="u-b9cd17c66e"></a>L246 | 回调 | ↳ `test('行路：${name}') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a44c84c3fc"></a>L248–287 | const | `MOD_TESTS` 键：`burnPlus` `bindPlus` `vulnerable` `revive` `energy` `draw` `price` `restHeal` `supply` `choices` `keepBlock` | （待补） |  |
| <a id="u-ef8a4e79d5"></a>L249–253 | 函数 | ↳ `MOD_TESTS.burnPlus()` | （待补） | → [`fight`](#u-27983c2af8) [`fire`](02-backend.md#u-84a23ba66c) [`contextOf`](#u-b042ad3f71) |
| <a id="u-b77d0f9666"></a>L254–259 | 函数 | ↳ `MOD_TESTS.bindPlus()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-df904c376c) |
| <a id="u-424a676860"></a>L260–266 | 函数 | ↳ `MOD_TESTS.vulnerable()` | （待补） | → [`makeCard`](#u-ccfb84741b) [`fight`](#u-27983c2af8) [`play`](#u-df904c376c) |
| <a id="u-33597e9c87"></a>L267–273 | 函数 | ↳ `MOD_TESTS.revive()` | （待补） | → [`fight`](#u-27983c2af8) [`loseHp`](02-backend.md#u-e1e893f297) [`contextOf`](#u-b042ad3f71) |
| <a id="u-0004c5f790"></a>L274 | 函数 | ↳ `MOD_TESTS.energy()` | （待补） | → [`fight`](#u-27983c2af8) |
| <a id="u-02d32cbe1a"></a>L274 | 回调 | 　↳ `fight({ relics: ['reactor'] }).opening.find(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-92e960ff15"></a>L275 | 函数 | ↳ `MOD_TESTS.draw()` | （待补） | → [`fight`](#u-27983c2af8) |
| <a id="u-5ab0f2f86a"></a>L275 | 回调 | 　↳ `fight({ relics: ['recorder'] }).opening.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-68bfa6e921"></a>L276 | 函数 | ↳ `MOD_TESTS.price()` | （待补） | → [`priceOf`](02-backend.md#u-c4c018a923) [`holding`](#u-575064444e) |
| <a id="u-d53224fcb6"></a>L277 | 函数 | ↳ `MOD_TESTS.restHeal()` | （待补） | → [`restAmount`](02-backend.md#u-5c9990953a) [`holding`](#u-575064444e) [`newRun`](#u-56c0f53052) |
| <a id="u-74ca0ba8fb"></a>L278 | 函数 | ↳ `MOD_TESTS.supply()` | （待补） | → [`modOf`](02-backend.md#u-6e16886813) [`holding`](#u-575064444e) |
| <a id="u-8724fd1820"></a>L279 | 函数 | ↳ `MOD_TESTS.choices()` | （待补） | → [`modOf`](02-backend.md#u-6e16886813) [`holding`](#u-575064444e) |
| <a id="u-c5bc5291ca"></a>L280–286 | 函数 | ↳ `MOD_TESTS.keepBlock()` | （待补） | → [`fight`](#u-27983c2af8) [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-b1abdf7511"></a>L285 | 回调 | 　↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-491ddc8486"></a>L288–292 | 语句 | `test('常驻修正每一种都生效')` | （待补） |  |
| <a id="u-0c6b378f32"></a>L288–292 | 回调 | ↳ `test('常驻修正每一种都生效') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7914f1a7f1"></a>L289 | 回调 | 　↳ `[...RELICS.values()].flatMap(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-562d3abd7d"></a>L294–305 | 语句 | `test('没有对应机制就不出现：挨个单带每位干员，掉出来的都用得上')` | （待补） | → [`newRun`](#u-56c0f53052) [`rollRelics`](02-backend.md#u-cb3839dda9) [`holding`](#u-575064444e) |
| <a id="u-81de1a503b"></a>L294–305 | 回调 | ↳ `test('没有对应机制就不出现：挨个单带每位干员，掉出来的都用得上') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ada3ed3f6b"></a>L298 | 回调 | 　↳ `all.every(fn) callback(id)` | （内联小回调） |  |
| <a id="u-ff74dcba83"></a>L299 | 回调 | 　↳ `all.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-6f61c090a7"></a>L307–317 | 语句 | `test('一共一百多件：每个流派至少 6 件，首领 12 件，名字和说明都不重复')` | （待补） |  |
| <a id="u-7243d0ca1c"></a>L307–317 | 回调 | ↳ `test('一共一百多件：每个流派至少 6 件，首领 12 件，名字和说明都不重复') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2ced3ce4cf"></a>L312 | 回调 | 　↳ `list.filter(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-7632eafd0d"></a>L313 | 回调 | 　↳ `list.map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-eb38a7d2a7"></a>L314 | 回调 | 　↳ `list.every(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-2f7c1ccfa3"></a>L315 | 回调 | 　↳ `NORMAL_RELICS.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-50a3791fc4"></a>L315 | 回调 | 　　↳ `RELICS.get(id).triggers?.some(fn) callback({ on })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-417c3e618a"></a>L319–327 | 语句 | `test('每位干员对应的流派：第一个就是 TA 的专属收藏品最多的那个')` | （待补） |  |
| <a id="u-70b2162032"></a>L319–327 | 回调 | ↳ `test('每位干员对应的流派：第一个就是 TA 的专属收藏品最多的那个') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-06e0731fb1"></a>L322 | 回调 | 　↳ `tags.every(fn) callback(tag)` | （内联小回调） |  |
| <a id="u-cdc7e58151"></a>L323 | 回调 | 　↳ `[...RELICS.values()].filter(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-bbc99b9e58"></a>L324 | 回调 | 　↳ `own.filter(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-18888ec803"></a>L325 | 回调 | 　↳ `own.every(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-e08c4a64fd"></a>L329–339 | 语句 | `test('同一流派已经有几件，更容易再遇到同伴')` | （待补） | → [`count`](#u-23cecb4ea3) |
| <a id="u-9a3a012f89"></a>L329–339 | 回调 | ↳ `test('同一流派已经有几件，更容易再遇到同伴') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-23cecb4ea3"></a>L330–337 | 函数 | 　↳ `count(relics)` | （待补） | → [`newRun`](#u-56c0f53052) [`rollRelics`](02-backend.md#u-cb3839dda9)<br>← [`test('同一流派已经有几件，更容易再遇到同伴')`](#u-e08c4a64fd) |
| <a id="u-c881335f8f"></a>L333 | 回调 | 　　↳ `relics.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-a7e782c1fd"></a>L334 | 回调 | 　　↳ `rollRelics(run, 1).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-71a7fe18a9"></a>L341–357 | 语句 | `test('拿到就生效的；每回合次数换一场重新计')` | （待补） | → [`newRun`](#u-56c0f53052) [`gainRelic`](02-backend.md#u-181f7b0b3d) [`fight`](#u-27983c2af8) [`hurt`](#u-7f0d485061) [`startBattle`](02-backend.md#u-b335d49dee) |
| <a id="u-2528b90916"></a>L341–357 | 回调 | ↳ `test('拿到就生效的；每回合次数换一场重新计') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-49878f2521"></a>L344 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-e4435f5976"></a>L346 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-7f0d485061"></a>L348–352 | 函数 | 　↳ `hurt()` | （待补） | → [`loseHp`](02-backend.md#u-e1e893f297) [`contextOf`](#u-b042ad3f71) [`flashes`](#u-9e49f98cfb)<br>← [`test('拿到就生效的；每回合次数换一场重新计')`](#u-71a7fe18a9) |

### `test/expedition-rooms-kit.mjs` <a id="f-5b8281dbdb"></a>

> （小结待补）

- 类型 js · 68 行 · 3,401 字节 · blob `b584d0b961` · 解析：acorn (module) · 索引单元 24
- 被引用：[`test/expedition-bands.test.mjs`](#f-2fceee4973)、[`test/expedition-chips.test.mjs`](#f-889b7935dd)、[`test/expedition-relics.test.mjs`](#f-fca3152f69)、[`test/expedition-rooms.test.mjs`](#f-441b978ea8)、[`test/expedition-rooms2.test.mjs`](#f-1f873f3209)、[`test/expedition-rooms3.test.mjs`](#f-b59767a71b)、[`test/expedition-shop.test.mjs`](#f-e09471292c)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd)、[`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-c87226f04a"></a>L2 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-4fee2e1240"></a>L3 | `../app/expedition/content/events.js` | `EVENT_BY_ID, EVENTS` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| <a id="u-e294b29d62"></a>L4 | `../app/expedition/content/roster.js` | `OPERATOR_BY_ID, OPERATORS` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| <a id="u-c69585ca95"></a>L5 | `../app/expedition/engine/battle.js` | `startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-52fb1a4a4d"></a>L6 | `../app/expedition/engine/rooms.js` | `openRoom, roomOptions` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| <a id="u-4d4ec23f84"></a>L7 | `../app/expedition/engine/run.js` | `createRun, perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-0d66358b58"></a>L8 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |

**导出**：[`PLAIN`](#u-2e89bf76a4)、[`newRun`](#u-56c0f53052)、[`playable`](#u-f663f9ceb4)、[`ROOMS`](#u-1b08a50e4e)、[`inside`](#u-8b1b5bfe62)、[`choose`](#u-d814b4e072)、[`has`](#u-d3c3806503)、[`winFight`](#u-3bcae52591)、[`makeCard`](#u-ccfb84741b)、[`fight`](#u-27983c2af8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2e89bf76a4"></a>L10 | const | `PLAIN` | （待补） |  |
| <a id="u-56c0f53052"></a>L12–17 | 函数 | `newRun({ seed = 7, squad = PLAIN, depth = 1 } = {})` | （待补） | → [`createRun`](02-backend.md#u-83722b9186) [`memberOf`](02-backend.md#u-74bc9572d4) [`getCard`](02-backend.md#u-f490bffee4)<br>← [`join`](#u-43b009facd) [`bandTest('command')`](#u-0569f02468) [`bandTest('logistics')`](#u-3df99a4d94) [`bandTest('spearhead')`](#u-0f0f9dd694) [`bandTest('salvage')`](#u-1479b9dc7b) [`test('开局先选分队：没解锁的看得见条件，选不了；选完不能换')`](#u-bb41dd9668) …+13 |
| <a id="u-2f03fa528d"></a>L13 | 回调 | ↳ `squad.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-f663f9ceb4"></a>L20–23 | 函数 | `playable(id)` | （待补） | ← [`ROOMS`](#u-1b08a50e4e) [`waiting`](#u-bf9c2ce69a) |
| <a id="u-1b08a50e4e"></a>L24 | const | `ROOMS` | （待补） | → [`playable`](#u-f663f9ceb4) |
| <a id="u-2972dbea4f"></a>L24 | 回调 | ↳ `EVENTS.filter(fn) callback({ id })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8b1b5bfe62"></a>L27–36 | 函数 | `inside(id, { seed = 1, act = 1, supply = 200, relics = [] } = {})` | （待补） | → [`newRun`](#u-56c0f53052) [`openRoom`](02-backend.md#u-43522f0e29)<br>← [`bandTest('whim')`](#u-89dab37592) [`test('每个房间随机走 40 遍：都能走完离开，中途存取不影响，没翻开的不下发')`](#u-ab4fb198a6) [`test('每个房间：文案齐全、选项不重名，乱填的格子、牌和选项都挡得住')`](#u-0878dbf233) [`test('翻牌配对：配上的归自己，翻错的盖回去，次数用完就收走')`](#u-e5d4740ab1) [`test('样品箱：炸了桌上全没，口袋里的还在；收手全拿走')`](#u-f1996cfe4c) [`test('转盘：涂掉的格子不会停，全涂掉就稳赢；价钱一次比一次贵')`](#u-46db079f90) …+37 |
| <a id="u-60e8b4fc42"></a>L31 | 回调 | ↳ `relics.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-d814b4e072"></a>L38 | 函数 | `choose(run, id, more = {})` | （待补） | → [`perform`](02-backend.md#u-c7699946a5)<br>← [`bandTest('whim')`](#u-89dab37592) [`test('翻牌配对：配上的归自己，翻错的盖回去，次数用完就收走')`](#u-e5d4740ab1) [`test('样品箱：炸了桌上全没，口袋里的还在；收手全拿走')`](#u-f1996cfe4c) [`test('转盘：涂掉的格子不会停，全涂掉就稳赢；价钱一次比一次贵')`](#u-46db079f90) [`test('拍卖：别人都不跟才付钱拿货；补给不够不能举牌；快到底价会露样子')`](#u-353287b635) [`test('双生炉：两张同类焊成一张，费用取高，效果都在，精修分别保留；不同类和焊过的不行')`](#u-0c74ad1a15) …+35 |
| <a id="u-d3c3806503"></a>L39 | 函数 | `has(run, id)` | （待补） | → [`roomOptions`](02-backend.md#u-9cd9c7e4cf)<br>← [`test('翻牌配对：配上的归自己，翻错的盖回去，次数用完就收走')`](#u-e5d4740ab1) [`test('样品箱：炸了桌上全没，口袋里的还在；收手全拿走')`](#u-f1996cfe4c) [`test('转盘：涂掉的格子不会停，全涂掉就稳赢；价钱一次比一次贵')`](#u-46db079f90) [`test('拍卖：别人都不跟才付钱拿货；补给不够不能举牌；快到底价会露样子')`](#u-353287b635) [`test('沉船：背包两格，换下来的留在船上；灌满就冲走一件')`](#u-3fe86f768c) [`test('以物易物：从一张牌出发总有三步走得通，付什么得什么都照写的来')`](#u-cb2f27afe4) …+4 |
| <a id="u-abd140b495"></a>L39 | 回调 | ↳ `roomOptions(run).some(fn) callback(option)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3bcae52591"></a>L42–45 | 函数 | `winFight(run)` | （待补） | → [`perform`](02-backend.md#u-c7699946a5)<br>← [`bandTest('hunt')`](#u-ce66dc0c47) [`test('每个房间随机走 40 遍：都能走完离开，中途存取不影响，没翻开的不下发')`](#u-ab4fb198a6) [`test('火力演习：全部 0 费，打赢拿奖励，三回合没打完撤出来不算输')`](#u-fe3b905562) [`test('借钱：到期一定找上门，行商和休整也会先被拦下；能还、能抵、能打、还不上有多少给多少')`](#u-bdbb6a9656) [`test('加速的钟：敌人攻击从一半开始，每回合翻倍')`](#u-c86faf0a53) [`test('角色互换：手里是敌人的招式，对手打的是我牌组里的牌，打完牌组原样还回来')`](#u-e398448e4c) …+2 |
| <a id="u-20a55a95bb"></a>L47 | let | `uid` | （待补） |  |
| <a id="u-ccfb84741b"></a>L48–51 | 函数 | `makeCard(id, more = {})` | （待补） | ← [`chipTest('nimble')`](#u-87f0a9b9bb) [`chipTest('hold')`](#u-60992a4f5a) [`chipTest('circuit')`](#u-d9a291b3af) [`chipTest('echo')`](#u-7caf3e004e) [`chipTest('recall')`](#u-0e367bea57) [`chipTest('light')`](#u-b6bd353dee) …+21 |
| <a id="u-27983c2af8"></a>L57–68 | 函数 | `fight({ hand = [], deck = [], enemies = ['greatsword', 'greatsword'], relics = [], kind = 'battle', hp = …)` | （待补） | → [`newRun`](#u-56c0f53052) [`makeCard`](#u-ccfb84741b) [`startBattle`](02-backend.md#u-b335d49dee)<br>← [`inBattle`](#u-78015ebb22) [`chipTest('nimble')`](#u-87f0a9b9bb) [`chipTest('hold')`](#u-60992a4f5a) [`chipTest('circuit')`](#u-d9a291b3af) [`chipTest('echo')`](#u-7caf3e004e) [`chipTest('recall')`](#u-0e367bea57) …+27 |
| <a id="u-b1a3022268"></a>L59 | 回调 | ↳ `relics.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-eba5a00e14"></a>L60 | 回调 | ↳ `Array.from({ length: 30 }) callback()` | （内联小回调） |  |

### `test/expedition-rooms.test.mjs` <a id="f-441b978ea8"></a>

> （小结待补）

- 类型 js · 304 行 · 14,462 字节 · blob `e181c2cf3a` · 解析：acorn (module) · 索引单元 91
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd)、[`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57)、[`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb)、[`tools/expedition-bot.mjs`](#f-3e24959710)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7bcc1b2081"></a>L5 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-80f0693510"></a>L6 | `node:test` | `test` | 外部模块 |
| <a id="u-afc57ea9bd"></a>L7 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-c855c6bef3"></a>L8 | `../app/expedition/content/events.js` | `EVENT_BY_ID` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| <a id="u-3ea5aed2b8"></a>L9 | `../app/expedition/engine/rooms.js` | `chooseRoom, openRoom, roomOptions, roomView` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| <a id="u-8d15cdc2b5"></a>L10 | `../app/expedition/engine/run.js` | `perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-313fc620fa"></a>L11 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-a97f13a945"></a>L12 | `../app/expedition/engine/visits.js` | `pickRoom, revealUnknown` | [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57) |
| <a id="u-1ac81f2fa6"></a>L13 | `../tools/expedition-bot.mjs` | `nextAction, roomAction` | [`tools/expedition-bot.mjs`](#f-3e24959710) |
| <a id="u-cfe5145ac5"></a>L14 | `./expedition-rooms-kit.mjs` | `choose, has, inside, newRun, ROOMS, winFight` | [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0d08322808"></a>L16–22 | 函数 | `sampler(seed)` | ⚠️（代码已改，这段说明待核对）模拟用的可复现随机源，与局内种子分开。 | ← [`test('每个房间随机走 40 遍：都能走完离开，中途存取不影响，没翻开的不下发')`](#u-ab4fb198a6) [`test('电脑玩家打整局，房间都接得上')`](#u-f9a3c1e02c) |
| <a id="u-6f520a0603"></a>L18–21 | 回调 | ↳ `(returned fn)()` | ⚠️（代码已改，这段说明待核对）推进随机源，返回 0 到 1 的数。 |  |
| <a id="u-ab4fb198a6"></a>L24–51 | 语句 | `test('每个房间随机走 40 遍：都能走完离开，中途存取不影响，没翻开的不下发')` | （待补） | → [`sampler`](#u-0d08322808) [`inside`](#u-8b1b5bfe62) [`winFight`](#u-3bcae52591) [`roomView`](02-backend.md#u-b5b8b39278) [`perform`](02-backend.md#u-c7699946a5) [`roomAction`](#u-29fd181614) |
| <a id="u-65a5a2ff16"></a>L24–51 | 回调 | ↳ `test('每个房间随机走 40 遍：都能走完离开，中途存取不影响，没翻开的不下发') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e09ae2374d"></a>L45 | 回调 | 　↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-ce9c6f7f11"></a>L46 | 回调 | 　↳ `run.deck.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-0878dbf233"></a>L53–69 | 语句 | `test('每个房间：文案齐全、选项不重名，乱填的格子、牌和选项都挡得住')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`roomView`](02-backend.md#u-b5b8b39278) [`bad`](#u-9ba5598f0b) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-25eddba2c5"></a>L53–69 | 回调 | ↳ `test('每个房间：文案齐全、选项不重名，乱填的格子、牌和选项都挡得住') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-58200064ed"></a>L58 | 回调 | 　↳ `view.options.map(fn) callback(option)` | （内联小回调） |  |
| <a id="u-9ba5598f0b"></a>L60 | 函数 | 　↳ `bad(action)` | （待补） | → [`chooseRoom`](02-backend.md#u-db10d316c9)<br>← [`test('每个房间：文案齐全、选项不重名，乱填的格子、牌和选项都挡得住')`](#u-0878dbf233) |
| <a id="u-78bf2acb73"></a>L60 | 回调 | 　　↳ `assert.throws(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ab1c846b07"></a>L64 | 回调 | 　↳ `[-1, 99, 1.5, '0', null].forEach(fn) callback(index)` | （内联小回调） |  |
| <a id="u-24681623ca"></a>L65 | 回调 | 　↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-8d0417dbb2"></a>L65 | 回调 | 　↳ `[[], [999999], '1', run.deck.map((card) => card.uid).concat…(uids)` | （内联小回调） |  |
| <a id="u-65073e6c64"></a>L67 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-e5d4740ab1"></a>L71–94 | 语句 | `test('翻牌配对：配上的归自己，翻错的盖回去，次数用完就收走')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`has`](#u-d3c3806503) [`roomView`](02-backend.md#u-b5b8b39278) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-1a46767d68"></a>L71–94 | 回调 | ↳ `test('翻牌配对：配上的归自己，翻错的盖回去，次数用完就收走') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1344f9e00a"></a>L74 | 回调 | 　↳ `items.findIndex(fn) callback(item, i)` | （内联小回调） |  |
| <a id="u-902c7d0776"></a>L75 | 回调 | 　↳ `items.findIndex(fn) callback(item, i)` | （内联小回调） |  |
| <a id="u-2d2a7a7f68"></a>L78 | 回调 | 　↳ `roomView(run).board.cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-db12e4c39a"></a>L78 | 回调 | 　↳ `items.map(fn) callback(item, i)` | （内联小回调） |  |
| <a id="u-195b47c3ed"></a>L79 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-7dbe9fff97"></a>L81 | 回调 | 　↳ `roomView(run).board.cards.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-1239e15845"></a>L84 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-3c3a1c0a0e"></a>L85 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-e3d0c1a9b3"></a>L86 | 回调 | 　↳ `run.event.d.cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3173dc7564"></a>L88 | 回调 | 　↳ `items.map(fn) callback(item, n)` | （内联小回调） |  |
| <a id="u-20d05c389a"></a>L88 | 回调 | 　↳ `items.map((item, n) => n).filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-ed518d188f"></a>L89 | 回调 | 　↳ `left.find(fn) callback(n)` | （内联小回调） |  |
| <a id="u-f1996cfe4c"></a>L96–110 | 语句 | `test('样品箱：炸了桌上全没，口袋里的还在；收手全拿走')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`has`](#u-d3c3806503) |
| <a id="u-133070b9ba"></a>L96–110 | 回调 | ↳ `test('样品箱：炸了桌上全没，口袋里的还在；收手全拿走') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9971d77298"></a>L99 | 回调 | 　↳ `boxes.map(fn) callback(item, i)` | （内联小回调） |  |
| <a id="u-4671d9cb97"></a>L99 | 回调 | 　↳ `boxes.map((item, i) => [item, i]).filter(fn) callback([item])` | （内联小回调） |  |
| <a id="u-ed6481f265"></a>L99 | 回调 | 　↳ `boxes.map((item, i) => [item, i]).filter(([item]) => item.t…([, i])` | （内联小回调） |  |
| <a id="u-7fa99f6147"></a>L106 | 回调 | 　↳ `boxes.findIndex(fn) callback(item)` | （内联小回调） |  |
| <a id="u-46db079f90"></a>L112–121 | 语句 | `test('转盘：涂掉的格子不会停，全涂掉就稳赢；价钱一次比一次贵')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`has`](#u-d3c3806503) [`choose`](#u-d814b4e072) [`roomOptions`](02-backend.md#u-9cd9c7e4cf) |
| <a id="u-25741b9a2d"></a>L112–121 | 回调 | ↳ `test('转盘：涂掉的格子不会停，全涂掉就稳赢；价钱一次比一次贵') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8bcb241b53"></a>L115 | 回调 | 　↳ `roomOptions(run).find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-353287b635"></a>L123–146 | 语句 | `test('拍卖：别人都不跟才付钱拿货；补给不够不能举牌；快到底价会露样子')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`roomView`](02-backend.md#u-b5b8b39278) [`has`](#u-d3c3806503) [`choose`](#u-d814b4e072) |
| <a id="u-ab71791498"></a>L123–146 | 回调 | ↳ `test('拍卖：别人都不跟才付钱拿货；补给不够不能举牌；快到底价会露样子') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8e23e07e5a"></a>L136 | 回调 | 　↳ `run.event.hidden.bidders.map(fn) callback(bidder)` | （内联小回调） |  |
| <a id="u-5f5e5bbafa"></a>L138 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-0a1d10ea95"></a>L139 | 回调 | 　↳ `limits.every(fn) callback(max)` | （内联小回调） |  |
| <a id="u-c3ed973112"></a>L140 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-0c74ad1a15"></a>L148–170 | 语句 | `test('双生炉：两张同类焊成一张，费用取高，效果都在，精修分别保留；不同类和焊过的不行')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`perform`](02-backend.md#u-c7699946a5) [`choose`](#u-d814b4e072) [`roomView`](02-backend.md#u-b5b8b39278) [`openRoom`](02-backend.md#u-43522f0e29) [`roomOptions`](02-backend.md#u-9cd9c7e4cf) …+1 |
| <a id="u-3f5a5a7717"></a>L148–170 | 回调 | ↳ `test('双生炉：两张同类焊成一张，费用取高，效果都在，精修分别保留；不同类和焊过的不行') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4cdb4f8197"></a>L150 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-31c0b3dac1"></a>L151 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-4f020202de"></a>L154 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-a480760e9b"></a>L167 | 回调 | 　↳ `roomOptions(again).find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-4d1f7a2251"></a>L168 | 回调 | 　↳ `[...CARDS.keys()].some(fn) callback(key)` | （内联小回调） |  |
| <a id="u-f48fd7fd42"></a>L172–187 | 语句 | `test('工作台：二选一，或者两枚盲盒；装芯片在作战之外随时能做，新的顶掉旧的')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`perform`](02-backend.md#u-c7699946a5) [`publicRun`](02-backend.md#u-918c3673f7) |
| <a id="u-0414f1498f"></a>L172–187 | 回调 | ↳ `test('工作台：二选一，或者两枚盲盒；装芯片在作战之外随时能做，新的顶掉旧的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8e206b02d9"></a>L178 | 回调 | 　↳ `blind.chips.map(fn) callback(chip)` | （内联小回调） |  |
| <a id="u-849c6c5d85"></a>L178 | 回调 | 　↳ `blind.event.hidden.blind.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-cdb8ed4b14"></a>L180 | 回调 | 　↳ `blind.chips.map(fn) callback(chip)` | （内联小回调） |  |
| <a id="u-84f3435cec"></a>L186 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-fe3b905562"></a>L189–206 | 语句 | `test('火力演习：全部 0 费，打赢拿奖励，三回合没打完撤出来不算输')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`publicRun`](02-backend.md#u-918c3673f7) [`winFight`](#u-3bcae52591) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-fc808f1ea5"></a>L189–206 | 回调 | ↳ `test('火力演习：全部 0 费，打赢拿奖励，三回合没打完撤出来不算输') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b0b58de225"></a>L195 | 回调 | 　↳ `publicRun(run).battle.hand.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3fe86f768c"></a>L208–228 | 语句 | `test('沉船：背包两格，换下来的留在船上；灌满就冲走一件')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`has`](#u-d3c3806503) [`choose`](#u-d814b4e072) |
| <a id="u-3890e26e50"></a>L208–228 | 回调 | ↳ `test('沉船：背包两格，换下来的留在船上；灌满就冲走一件') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bdbb6a9656"></a>L230–261 | 语句 | `test('借钱：到期一定找上门，行商和休整也会先被拦下；能还、能抵、能打、还不上有多少给多少')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`perform`](02-backend.md#u-c7699946a5) [`stop`](#u-4fb6f9d353) [`winFight`](#u-3bcae52591) |
| <a id="u-fa29bbcd80"></a>L230–261 | 回调 | ↳ `test('借钱：到期一定找上门，行商和休整也会先被拦下；能还、能抵、能打、还不上有多少给多少') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4fb6f9d353"></a>L235–241 | 函数 | 　↳ `stop(kind, more = {})` | （待补） | → [`perform`](02-backend.md#u-c7699946a5)<br>← [`test('借钱：到期一定找上门，行商和休整也会先被拦下；能还、能抵、能打、还不上有多少给多少')`](#u-bdbb6a9656) |
| <a id="u-ab484cfb6d"></a>L237 | 回调 | 　　↳ `next.map.nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-24e81e7c6c"></a>L238 | 回调 | 　　↳ `next.map.nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-8e8ddc7643"></a>L255 | 回调 | 　↳ `pawn.relics.map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-65af94bb29"></a>L263–273 | 语句 | `test('叙拉古的雨：扔几张换几张她的，三张以上多一枚芯片；不能扔摊开以外的牌')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`perform`](02-backend.md#u-c7699946a5) [`choose`](#u-d814b4e072) |
| <a id="u-db71a48196"></a>L263–273 | 回调 | ↳ `test('叙拉古的雨：扔几张换几张她的，三张以上多一枚芯片；不能扔摊开以外的牌') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-86bae09414"></a>L266 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-35f65e3206"></a>L267 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-4f61e68182"></a>L271 | 回调 | 　↳ `run.deck.slice(-3).every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-9007971c60"></a>L275–289 | 语句 | `test('问号：可能是房间、作战、行商、宝箱；没撞上的机会会涨；后续和没本人的剧情不会随机遇到')` | （待补） | → [`newRun`](#u-56c0f53052) [`revealUnknown`](02-backend.md#u-a2011be804) [`pickRoom`](02-backend.md#u-3c271e64db) |
| <a id="u-d8e51e1e9d"></a>L275–289 | 回调 | ↳ `test('问号：可能是房间、作战、行商、宝箱；没撞上的机会会涨；后续和没本人的剧情不会随机遇到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ff79ee7263"></a>L285 | 回调 | 　↳ `Array.from({ length: 6 }) callback()` | （内联小回调） |  |
| <a id="u-915587e519"></a>L286 | 回调 | 　↳ `seen.every(fn) callback(room)` | （内联小回调） |  |
| <a id="u-dc0f94885b"></a>L286 | 回调 | 　　↳ `each.squad.some(fn) callback({ id })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-421af1b245"></a>L287 | 回调 | 　↳ `seen.every(fn) callback(room, i)` | （内联小回调） |  |
| <a id="u-f9a3c1e02c"></a>L291–304 | 语句 | `test('电脑玩家打整局，房间都接得上')` | （待补） | → [`newRun`](#u-56c0f53052) [`sampler`](#u-0d08322808) [`perform`](02-backend.md#u-c7699946a5) [`nextAction`](#u-e2653483d4) |
| <a id="u-ea677fe187"></a>L291–304 | 回调 | ↳ `test('电脑玩家打整局，房间都接得上') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-rooms2.test.mjs` <a id="f-1f873f3209"></a>

> （小结待补）

- 类型 js · 281 行 · 12,560 字节 · blob `2221991c39` · 解析：acorn (module) · 索引单元 76
- 引用：[`app/expedition/content/cards-room.js`](02-backend.md#f-4578f40d38)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4d430c3f3b"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-2ad65ad1cc"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-20b794fa46"></a>L4 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-ac1804b923"></a>L5 | `../app/expedition/content/cards-room.js` | `SWAP_DECK` | [`app/expedition/content/cards-room.js`](02-backend.md#f-4578f40d38) |
| <a id="u-59f6571250"></a>L6 | `../app/expedition/engine/rooms.js` | `roomOptions, roomView` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| <a id="u-24ad4c563b"></a>L7 | `../app/expedition/engine/run.js` | `perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-9c450d43f0"></a>L8 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-0ae076a083"></a>L9 | `./expedition-rooms-kit.mjs` | `choose, has, inside, winFight` | [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4831145e27"></a>L11 | const | `seeds` | （待补） |  |
| <a id="u-61a15dac40"></a>L11 | 回调 | ↳ `Array.from({ length: 30 }) callback(_, i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d6b518fc49"></a>L12 | 函数 | `optionOf(run, id)` | （待补） | → [`roomOptions`](02-backend.md#u-9cd9c7e4cf)<br>← [`test('凑够七点：点数照费用加，正好七点精修并多得一张，超了失去一张翻开的')`](#u-bb88a65023) [`test('金库密码：提示说的是真的，照提示排除五次内多半能开；同一组不能试两次')`](#u-3387e0e12c) [`test('以物易物：从一张牌出发总有三步走得通，付什么得什么都照写的来')`](#u-cb2f27afe4) [`test('拆机佬：攻击牌拆不出技巧牌的件，最多拆两张')`](#u-284d643b31) |
| <a id="u-47e5e29496"></a>L12 | 回调 | ↳ `roomOptions(run).find(fn) callback(option)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-abcc9fc717"></a>L13–15 | 函数 | `toughen(run, hp = 9999)` | （待补） | ← [`test('加速的钟：敌人攻击从一半开始，每回合翻倍')`](#u-c86faf0a53) [`test('静默区：攻击牌打不出去并说明原因，别的牌打一张敌人就掉一次血')`](#u-7d4ee9548e) |
| <a id="u-18d0caf298"></a>L17–38 | 语句 | `test('三只杯子：掀开的一定是空的、不是你指的那只；换不换都按真的位置算')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) |
| <a id="u-2faeac7210"></a>L17–38 | 回调 | ↳ `test('三只杯子：掀开的一定是空的、不是你指的那只；换不换都按真的位置算') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-34cd2a9c76"></a>L28 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-ea72d8b60e"></a>L34 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-00b885b11a"></a>L40–63 | 语句 | `test('从不连着出：对面真的不会连出同一手，输赢和补给对得上，赢满三把有汤喝')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) |
| <a id="u-436a50a7a1"></a>L40–63 | 回调 | ↳ `test('从不连着出：对面真的不会连出同一手，输赢和补给对得上，赢满三把有汤喝') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c0d157cb12"></a>L57 | 回调 | 　↳ `theirs.every(fn) callback(hand, i)` | （内联小回调） |  |
| <a id="u-196ed62988"></a>L58 | 回调 | 　↳ `result.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-bb88a65023"></a>L65–89 | 语句 | `test('凑够七点：点数照费用加，正好七点精修并多得一张，超了失去一张翻开的')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`roomView`](02-backend.md#u-b5b8b39278) [`choose`](#u-d814b4e072) [`optionOf`](#u-d6b518fc49) |
| <a id="u-0283b37d23"></a>L65–89 | 回调 | ↳ `test('凑够七点：点数照费用加，正好七点精修并多得一张，超了失去一张翻开的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c578d187e3"></a>L81 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-09937367b1"></a>L82 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-33dfc56787"></a>L85 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-577358e95a"></a>L88 | 回调 | 　↳ `Object.values(seen).every(fn) callback(n)` | （内联小回调） |  |
| <a id="u-3387e0e12c"></a>L91–116 | 语句 | `test('金库密码：提示说的是真的，照提示排除五次内多半能开；同一组不能试两次')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`optionOf`](#u-d6b518fc49) [`compare`](#u-6eeffba9ca) [`codeOf`](#u-b1294ef01d) [`choose`](#u-d814b4e072) |
| <a id="u-e4b23096e9"></a>L91–116 | 回调 | ↳ `test('金库密码：提示说的是真的，照提示排除五次内多半能开；同一组不能试两次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b1294ef01d"></a>L92 | 函数 | 　↳ `codeOf(index)` | （待补） | ← [`test('金库密码：提示说的是真的，照提示排除五次内多半能开；同一组不能试两次')`](#u-3387e0e12c) |
| <a id="u-6eeffba9ca"></a>L93–96 | 函数 | 　↳ `compare(a, b)` | （待补） | ← [`test('金库密码：提示说的是真的，照提示排除五次内多半能开；同一组不能试两次')`](#u-3387e0e12c) |
| <a id="u-63309b389a"></a>L94 | 回调 | 　　↳ `a.filter(fn) callback(n, i)` | （内联小回调） |  |
| <a id="u-1aceea47e2"></a>L95 | 回调 | 　　↳ `a.filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-92c021314f"></a>L103–104 | 回调 | 　↳ `optionOf(run, 'guess').slots.find(fn) callback(slot)` | （内联小回调） |  |
| <a id="u-b970afb395"></a>L104 | 回调 | 　　↳ `guesses .every(fn) callback(guess)` | （内联小回调） |  |
| <a id="u-feb819974b"></a>L108 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-80523281d5"></a>L119–126 | 函数 | `route(traders, wants, steps)` | （待补） | ← [`test('以物易物：从一张牌出发总有三步走得通，付什么得什么都照写的来')`](#u-cb2f27afe4) |
| <a id="u-bc17452391"></a>L121 | 回调 | ↳ `traders.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3ffc311f3c"></a>L122 | 回调 | ↳ `traders.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-cb2f27afe4"></a>L128–147 | 语句 | `test('以物易物：从一张牌出发总有三步走得通，付什么得什么都照写的来')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`route`](#u-80523281d5) [`optionOf`](#u-d6b518fc49) [`choose`](#u-d814b4e072) [`has`](#u-d3c3806503) |
| <a id="u-2df733a753"></a>L128–147 | 回调 | ↳ `test('以物易物：从一张牌出发总有三步走得通，付什么得什么都照写的来') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e339ed0faa"></a>L149–159 | 语句 | `test('会还礼的湖：先多一张，再从摊开的三张里失去一张')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`has`](#u-d3c3806503) |
| <a id="u-893466fa80"></a>L149–159 | 回调 | ↳ `test('会还礼的湖：先多一张，再从摊开的三张里失去一张') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a5a09e44a8"></a>L158 | 回调 | 　↳ `run.deck.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-0f695bfb68"></a>L161–177 | 语句 | `test('改到满意为止：换成同一位干员的另一张，精修和芯片还在，一稿比一稿疼')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) |
| <a id="u-8899bb3a4c"></a>L161–177 | 回调 | ↳ `test('改到满意为止：换成同一位干员的另一张，精修和芯片还在，一稿比一稿疼') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5a33d36e79"></a>L163 | 回调 | 　↳ `run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9ab5d09add"></a>L171 | 回调 | 　↳ `run.deck.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-284d643b31"></a>L179–188 | 语句 | `test('拆机佬：攻击牌拆不出技巧牌的件，最多拆两张')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`optionOf`](#u-d6b518fc49) |
| <a id="u-05b8a1ba55"></a>L179–188 | 回调 | ↳ `test('拆机佬：攻击牌拆不出技巧牌的件，最多拆两张') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c5167d6af0"></a>L181 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-65303a7f58"></a>L182 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-44a63f57f5"></a>L190–205 | 语句 | `test('三种声音：同一种声音一趟里结果不变，开过的会标出来')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`roomView`](02-backend.md#u-b5b8b39278) [`choose`](#u-d814b4e072) |
| <a id="u-d627cf8f05"></a>L190–205 | 回调 | ↳ `test('三种声音：同一种声音一趟里结果不变，开过的会标出来') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-68223088b9"></a>L207–214 | 语句 | `test('跟着脚印：全走缓坡会倒在半路，一路陡坡能走到头拿包')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) |
| <a id="u-7e2747c91c"></a>L207–214 | 回调 | ↳ `test('跟着脚印：全走缓坡会倒在半路，一路陡坡能走到头拿包') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c86faf0a53"></a>L216–225 | 语句 | `test('加速的钟：敌人攻击从一半开始，每回合翻倍')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`toughen`](#u-abcc9fc717) [`perform`](02-backend.md#u-c7699946a5) [`winFight`](#u-3bcae52591) |
| <a id="u-439b10a2aa"></a>L216–225 | 回调 | ↳ `test('加速的钟：敌人攻击从一半开始，每回合翻倍') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-017bcdfc68"></a>L220 | 回调 | 　↳ `run.battle.enemies.map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-52ffb4f07a"></a>L222 | 回调 | 　↳ `run.battle.enemies.map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-d68657479c"></a>L222 | 回调 | 　↳ `first.map(fn) callback(n)` | （内联小回调） |  |
| <a id="u-7d4ee9548e"></a>L227–239 | 语句 | `test('静默区：攻击牌打不出去并说明原因，别的牌打一张敌人就掉一次血')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`toughen`](#u-abcc9fc717) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-2d278af4f2"></a>L227–239 | 回调 | ↳ `test('静默区：攻击牌打不出去并说明原因，别的牌打一张敌人就掉一次血') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3945af3555"></a>L232 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-41f698b9a8"></a>L233 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-dcaeaeac8c"></a>L233 | 回调 | 　　↳ `CARDS.get(card.id).fx.every(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e3428eba87"></a>L236 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-f86f7a30ff"></a>L238 | 回调 | 　↳ `run.battle.enemies.every(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-e398448e4c"></a>L241–259 | 语句 | `test('角色互换：手里是敌人的招式，对手打的是我牌组里的牌，打完牌组原样还回来')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) [`winFight`](#u-3bcae52591) |
| <a id="u-a950ebd528"></a>L241–259 | 回调 | ↳ `test('角色互换：手里是敌人的招式，对手打的是我牌组里的牌，打完牌组原样还回来') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5ef285b237"></a>L246 | 回调 | 　↳ `[...battle.hand, ...battle.draw].every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-e20c58bb6b"></a>L249 | 回调 | 　↳ `shown.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-efc54fdf78"></a>L249 | 回调 | 　　↳ `run.deck.some(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7e1c0f140f"></a>L261–281 | 语句 | `test('会呼吸的箱子：线索大约四分之三是真的；是活的先咬一口再开打，打赢照拿')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`roomView`](02-backend.md#u-b5b8b39278) [`choose`](#u-d814b4e072) [`winFight`](#u-3bcae52591) |
| <a id="u-87950e86cd"></a>L261–281 | 回调 | ↳ `test('会呼吸的箱子：线索大约四分之三是真的；是活的先咬一口再开打，打赢照拿') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c673154888"></a>L270 | 回调 | 　↳ `real.some(fn) callback(part)` | （内联小回调） |  |

### `test/expedition-rooms3.test.mjs` <a id="f-b59767a71b"></a>

> （小结待补）

- 类型 js · 272 行 · 11,963 字节 · blob `e1df545d34` · 解析：acorn (module) · 索引单元 85
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/relics-room.js`](02-backend.md#f-37711bc8dc)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e)、[`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57)、[`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1c6860b354"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-f6aa6a5e51"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-43b91dc786"></a>L4 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-912dbdfa03"></a>L5 | `../app/expedition/content/relics-room.js` | `ROOM_RELICS` | [`app/expedition/content/relics-room.js`](02-backend.md#f-37711bc8dc) |
| <a id="u-02771acccb"></a>L6 | `../app/expedition/content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-c3fa79bb16"></a>L7 | `../app/expedition/engine/battle.js` | `startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-8ce3fc4191"></a>L8 | `../app/expedition/engine/loot.js` | `rollRelics` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-f0278ad3c3"></a>L9 | `../app/expedition/engine/pool.js` | `isRare, isStarter` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| <a id="u-5861a19b8b"></a>L10 | `../app/expedition/engine/rooms.js` | `openRoom, roomOptions, roomView` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| <a id="u-8583202309"></a>L11 | `../app/expedition/engine/run.js` | `perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-cfdec02d6d"></a>L12 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-743b9194f6"></a>L13 | `../app/expedition/engine/visits.js` | `dueVisit` | [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57) |
| <a id="u-7313855663"></a>L14 | `./expedition-rooms-kit.mjs` | `choose, has, inside, newRun, playable, winFight` | [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-749645d7b8"></a>L16 | const | `seeds` | （待补） |  |
| <a id="u-3bd9c04988"></a>L16 | 回调 | ↳ `Array.from({ length: 30 }) callback(_, i)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aaae511ac7"></a>L17 | 函数 | `optionOf(run, id)` | （待补） | → [`roomOptions`](02-backend.md#u-9cd9c7e4cf)<br>← [`test('派对打瓶子：子弹照瓶子厚薄花，六发打不完全部')`](#u-b9f1617334) [`test('一镰一排：一刀割一整排，交叉的格子不会拿两次')`](#u-55057e99d3) |
| <a id="u-0645cf2175"></a>L17 | 回调 | ↳ `roomOptions(run).find(fn) callback(option)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bf9c2ce69a"></a>L20 | 函数 | `waiting(id)` | （待补） | → [`playable`](#u-f663f9ceb4)<br>← [`test('九个缪缪：提示的步数是真的，照提示找最多四次一定找得到')`](#u-2eca955e89) [`test('只许带走两页：撕满两页就结束，翻过去的拿不回来')`](#u-9377f96369) [`test('三声铃：第二声响两遍，一声只能敲一次')`](#u-df0ecb58f9) [`test('一镰一排：一刀割一整排，交叉的格子不会拿两次')`](#u-55057e99d3) [`test('点名册：献几张给几张的份')`](#u-c853ec4697) [`test('没人碰的点心：没有毒，信她的人得到最多')`](#u-8b1806c397) |
| <a id="u-30b4f63b03"></a>L23–28 | 函数 | `wait(run, id)` | （待补） | → [`dueVisit`](02-backend.md#u-31f1bfd4db) [`openRoom`](02-backend.md#u-43522f0e29)<br>← [`test('甩不掉的源石虫：开战时要么咬敌人要么偷吃，长大后留下壳或者继续跟着')`](#u-5ba6d949bb) [`test('窗台上的花盆：埋牌收三张，埋钱收回更多，收完就没有了')`](#u-2658bb180e) [`test('替人送信：没拆有收藏品，拆了会被看出来')`](#u-9408769074) |
| <a id="u-5ba6d949bb"></a>L30–48 | 语句 | `test('甩不掉的源石虫：开战时要么咬敌人要么偷吃，长大后留下壳或者继续跟着')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`startBattle`](02-backend.md#u-b335d49dee) [`wait`](#u-30b4f63b03) |
| <a id="u-6caef881c9"></a>L30–48 | 回调 | ↳ `test('甩不掉的源石虫：开战时要么咬敌人要么偷吃，长大后留下壳或者继续跟着') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9f09cf3a69"></a>L39 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-78554a3717"></a>L40 | 回调 | 　↳ `copy.battle.enemies.reduce(fn) callback(sum, enemy)` | （内联小回调） |  |
| <a id="u-99179f8c92"></a>L47 | 回调 | 　↳ `run.relics.map(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-2658bb180e"></a>L50–70 | 语句 | `test('窗台上的花盆：埋牌收三张，埋钱收回更多，收完就没有了')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`wait`](#u-30b4f63b03) [`roomView`](02-backend.md#u-b5b8b39278) |
| <a id="u-282d7c275c"></a>L50–70 | 回调 | ↳ `test('窗台上的花盆：埋牌收三张，埋钱收回更多，收完就没有了') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-de19daec48"></a>L53 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-b1ecea1629"></a>L60 | 回调 | 　↳ `run.deck.slice(-3).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-ea74c7eeda"></a>L61 | 回调 | 　↳ `same.every(fn) callback(card)` | （内联小回调） |  |
| <a id="u-6e6eed69f3"></a>L61 | 回调 | 　↳ `same.some(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3b8958e9f8"></a>L62 | 回调 | 　↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-5be80b1c42"></a>L72–96 | 语句 | `test('悬赏令：目标都在前面走得到的地方，更难缠；打赢才有赏金，换层作废')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`roomView`](02-backend.md#u-b5b8b39278) [`choose`](#u-d814b4e072) [`publicRun`](02-backend.md#u-918c3673f7) [`dueVisit`](02-backend.md#u-31f1bfd4db) [`startBattle`](02-backend.md#u-b335d49dee) …+2 |
| <a id="u-625291ff4e"></a>L72–96 | 回调 | ↳ `test('悬赏令：目标都在前面走得到的地方，更难缠；打赢才有赏金，换层作废') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2434cc193c"></a>L75 | 回调 | 　↳ `targets.every(fn) callback({ node })` | （内联小回调） |  |
| <a id="u-fc6ec281d8"></a>L75 | 回调 | 　　↳ `run.map.nodes.find(fn) callback({ id })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9408769074"></a>L98–112 | 语句 | `test('替人送信：没拆有收藏品，拆了会被看出来')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`wait`](#u-30b4f63b03) [`has`](#u-d3c3806503) |
| <a id="u-7eb93c4a02"></a>L98–112 | 回调 | ↳ `test('替人送信：没拆有收藏品，拆了会被看出来') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2d05787a06"></a>L114–135 | 语句 | `test('预支明天：下一个首领更强，只强一个；还回去换别的')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`bossHp`](#u-a4fdc25d04) [`openRoom`](02-backend.md#u-43522f0e29) |
| <a id="u-75186f2b69"></a>L114–135 | 回调 | ↳ `test('预支明天：下一个首领更强，只强一个；还回去换别的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a4fdc25d04"></a>L121–126 | 函数 | 　↳ `bossHp(from)` | （待补） | → [`startBattle`](02-backend.md#u-b335d49dee)<br>← [`test('预支明天：下一个首领更强，只强一个；还回去换别的')`](#u-2d05787a06) |
| <a id="u-4eadfa1b6b"></a>L137–141 | 语句 | `test('房间专属的收藏品不会随机出现')` | （待补） | → [`newRun`](#u-56c0f53052) [`rollRelics`](02-backend.md#u-cb3839dda9) |
| <a id="u-41d79604d9"></a>L137–141 | 回调 | ↳ `test('房间专属的收藏品不会随机出现') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b2fe759ab2"></a>L139 | 回调 | 　↳ `ROOM_RELICS.map(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-3fba02d4fb"></a>L140 | 回调 | 　↳ `rollRelics(run, 3, i % 2 === 0).some(fn) callback(id)` | （内联小回调） |  |
| <a id="u-b9f1617334"></a>L143–156 | 语句 | `test('派对打瓶子：子弹照瓶子厚薄花，六发打不完全部')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`optionOf`](#u-aaae511ac7) [`choose`](#u-d814b4e072) |
| <a id="u-f22cfb4802"></a>L143–156 | 回调 | ↳ `test('派对打瓶子：子弹照瓶子厚薄花，六发打不完全部') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e8e6d6c892"></a>L146 | 回调 | 　↳ `run.event.d.bottles.reduce(fn) callback(sum, bottle)` | （内联小回调） |  |
| <a id="u-c5339f53a8"></a>L154 | 回调 | 　↳ `run.event.d.bottles.some(fn) callback(bottle)` | （内联小回调） |  |
| <a id="u-69d851a6f9"></a>L158–174 | 语句 | `test('剪哪根线：三句话里恰好一句是真的，而且只有一根线说得通')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`holds`](#u-cc23b3d1a2) [`choose`](#u-d814b4e072) [`isRare`](02-backend.md#u-a1954fd0ec) |
| <a id="u-73e24c1bc7"></a>L158–174 | 回调 | ↳ `test('剪哪根线：三句话里恰好一句是真的，而且只有一根线说得通') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cc23b3d1a2"></a>L160 | 函数 | 　↳ `holds(line, at)` | （待补） | ← [`test('剪哪根线：三句话里恰好一句是真的，而且只有一根线说得通')`](#u-69d851a6f9) |
| <a id="u-188258c07d"></a>L164 | 回调 | 　↳ `[0, 1, 2, 3].filter(fn) callback(at)` | （内联小回调） |  |
| <a id="u-8100b54082"></a>L164 | 回调 | 　　↳ `lines.filter(fn) callback(line)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-de6ff6a9c7"></a>L176–185 | 语句 | `test('交出去的警徽：只能放下起始的牌，三张换来的已经精修')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`isStarter`](02-backend.md#u-95942986e5) [`choose`](#u-d814b4e072) [`isRare`](02-backend.md#u-a1954fd0ec) |
| <a id="u-a4e0b9b3be"></a>L176–185 | 回调 | ↳ `test('交出去的警徽：只能放下起始的牌，三张换来的已经精修') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e93da84e23"></a>L178 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-fa806a01f0"></a>L180 | 回调 | 　↳ `starters.slice(0, 3).map(fn) callback({ uid })` | （内联小回调） |  |
| <a id="u-24cfbe2ec9"></a>L187–194 | 语句 | `test('再来一拳：生命不够就不能挨，三拳拿全部')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`has`](#u-d3c3806503) [`choose`](#u-d814b4e072) |
| <a id="u-734bf60901"></a>L187–194 | 回调 | ↳ `test('再来一拳：生命不够就不能挨，三拳拿全部') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5a31f86f7f"></a>L193 | 回调 | 　↳ `run.relics.map(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-9f2f667247"></a>L196–205 | 语句 | `test('不属于我的记忆：来自没上场的三位，认领后算她的')` | （待补） | → [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) |
| <a id="u-f387ffaa25"></a>L196–205 | 回调 | ↳ `test('不属于我的记忆：来自没上场的三位，认领后算她的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f2db18b173"></a>L198 | 回调 | 　↳ `run.squad.map(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-3566cb9f6d"></a>L203 | 回调 | 　↳ `run.squad.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-2eca955e89"></a>L207–218 | 语句 | `test('九个缪缪：提示的步数是真的，照提示找最多四次一定找得到')` | （待补） | → [`waiting`](#u-bf9c2ce69a) [`inside`](#u-8b1b5bfe62) [`far`](#u-9a216842b6) [`choose`](#u-d814b4e072) |
| <a id="u-ef8a227f53"></a>L207–218 | 回调 | ↳ `test('九个缪缪：提示的步数是真的，照提示找最多四次一定找得到') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9a216842b6"></a>L208 | 函数 | 　↳ `far(a, b)` | （待补） | ← [`test('九个缪缪：提示的步数是真的，照提示找最多四次一定找得到')`](#u-2eca955e89) |
| <a id="u-a30911d6ab"></a>L213 | 回调 | 　↳ `[0, 1, 2, 3, 4, 5, 6, 7, 8].find(fn) callback(spot)` | （内联小回调） |  |
| <a id="u-4c3f4cbefc"></a>L213 | 回调 | 　　↳ `asked.every(fn) callback({ at, near })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-18db6f44ad"></a>L213 | 回调 | 　　↳ `asked.some(fn) callback({ at })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9377f96369"></a>L220–231 | 语句 | `test('只许带走两页：撕满两页就结束，翻过去的拿不回来')` | （待补） | → [`waiting`](#u-bf9c2ce69a) [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) |
| <a id="u-f2c7f34b20"></a>L220–231 | 回调 | ↳ `test('只许带走两页：撕满两页就结束，翻过去的拿不回来') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-df0ecb58f9"></a>L233–244 | 语句 | `test('三声铃：第二声响两遍，一声只能敲一次')` | （待补） | → [`waiting`](#u-bf9c2ce69a) [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`has`](#u-d3c3806503) |
| <a id="u-58ea9c3c55"></a>L233–244 | 回调 | ↳ `test('三声铃：第二声响两遍，一声只能敲一次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-310e693bed"></a>L236 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-55057e99d3"></a>L246–254 | 语句 | `test('一镰一排：一刀割一整排，交叉的格子不会拿两次')` | （待补） | → [`waiting`](#u-bf9c2ce69a) [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`optionOf`](#u-aaae511ac7) |
| <a id="u-6d50098a1e"></a>L246–254 | 回调 | ↳ `test('一镰一排：一刀割一整排，交叉的格子不会拿两次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bd7d32179b"></a>L249 | 回调 | 　↳ `run.event.d.cells.map(fn) callback({ cut })` | （内联小回调） |  |
| <a id="u-4588d19c98"></a>L252 | 回调 | 　↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-c853ec4697"></a>L256–265 | 语句 | `test('点名册：献几张给几张的份')` | （待补） | → [`waiting`](#u-bf9c2ce69a) [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) |
| <a id="u-204b596a0f"></a>L256–265 | 回调 | ↳ `test('点名册：献几张给几张的份') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-01baf3ed73"></a>L258 | 回调 | 　↳ `run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3337822306"></a>L258 | 回调 | 　↳ `run.deck.filter((card) => !CARDS.get(card.id).unplayable).m…({ uid })` | （内联小回调） |  |
| <a id="u-8b1806c397"></a>L267–272 | 语句 | `test('没人碰的点心：没有毒，信她的人得到最多')` | （待补） | → [`waiting`](#u-bf9c2ce69a) [`inside`](#u-8b1b5bfe62) [`choose`](#u-d814b4e072) [`isRare`](02-backend.md#u-a1954fd0ec) |
| <a id="u-190e95c3e2"></a>L267–272 | 回调 | ↳ `test('没人碰的点心：没有毒，信她的人得到最多') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-run.test.mjs` <a id="f-161a20d8f6"></a>

> （小结待补）

- 类型 js · 142 行 · 6,867 字节 · blob `b49b6e3dc1` · 解析：acorn (module) · 索引单元 46
- 引用：[`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4e6e973e30"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-e327f1678c"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-3b4da319c2"></a>L4 | `../app/expedition/content/enemies-strong.js` | `BOSSES_BY_ACT` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| <a id="u-f347ef618e"></a>L5 | `../app/expedition/engine/map.js` | `CHEST_ROW, createMap, nextNodes, ROWS` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| <a id="u-dc31e4cc5c"></a>L6 | `../app/expedition/engine/loot.js` | `fitsSquad, rollRelics` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-b79ebefc82"></a>L7 | `../app/expedition/engine/run.js` | `perform, step` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-6a812dc073"></a>L8 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-0515caf720"></a>L9 | `./expedition-kit.mjs` | `card, fight, newRun` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b5403f0724"></a>L11–36 | 语句 | `test('路线：11 排加首领，第一排作战、正中宝箱、首领前休整，没有交叉、断头和连着的重复')` | （待补） | → [`createMap`](02-backend.md#u-4d7ce3b4f2) [`parents`](#u-166c10c2ac) [`count`](#u-96f8b1c6e5) |
| <a id="u-9c452b768b"></a>L11–36 | 回调 | ↳ `test('路线：11 排加首领，第一排作战、正中宝箱、首领前休整，没有交叉、断头和连着的重复') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-839323c314"></a>L15 | 回调 | 　↳ `nodes.map(fn) callback(node)` | （内联小回调） |  |
| <a id="u-166c10c2ac"></a>L16 | 函数 | 　↳ `parents(id)` | 取连到某节点的上一排节点。 | ← [`test('路线：11 排加首领，第一排作战、正中宝箱、首领前休整，没有交叉、断头和连着的重复')`](#u-b5403f0724) |
| <a id="u-17d2446011"></a>L16 | 回调 | 　　↳ `nodes.filter(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-edb3533dfe"></a>L19 | 回调 | 　↳ `node.next.every(fn) callback(id)` | （内联小回调） |  |
| <a id="u-4015243c5c"></a>L25 | 回调 | 　↳ `node.next.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-c112b56768"></a>L27 | 回调 | 　↳ `next.next.every(fn) callback(id)` | （内联小回调） |  |
| <a id="u-9d553ceba8"></a>L29 | 回调 | 　↳ `nodes.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-96f8b1c6e5"></a>L33 | 函数 | 　↳ `count(kind)` | 数某种类型的节点。 | ← [`test('路线：11 排加首领，第一排作战、正中宝箱、首领前休整，没有交叉、断头和连着的重复')`](#u-b5403f0724) |
| <a id="u-7c1ab3befe"></a>L33 | 回调 | 　　↳ `nodes.filter(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ab5e5e0046"></a>L38–51 | 语句 | `test('首领每层两位随机一位，进这一层就看得到，打的就是这一位')` | （待补） | → [`newRun`](#u-f304b5322b) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-6aa93aaa12"></a>L38–51 | 回调 | ↳ `test('首领每层两位随机一位，进这一层就看得到，打的就是这一位') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0137b53aee"></a>L45 | 回调 | 　↳ `run.map.nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-c269674f1f"></a>L53–62 | 语句 | `test('只能走相邻的节点；画面不对的动作会被挡下')` | 检查走错路和画面不对的动作会报错，`step` 不改原局面。 | → [`newRun`](#u-f304b5322b) [`step`](02-backend.md#u-c9ed58cb80) [`nextNodes`](02-backend.md#u-8deae00fe0) |
| <a id="u-a141cbbf16"></a>L53–62 | 回调 | ↳ `test('只能走相邻的节点；画面不对的动作会被挡下') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-40c601ffd7"></a>L55 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-4be098490a"></a>L56 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-d1050c2183"></a>L57 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-b961982ab8"></a>L65 | 函数 | `at(screen, more = {})` | （待补） | → [`newRun`](#u-f304b5322b)<br>← [`test('休整三选一：回复、精修、移除')`](#u-94cb96de1e) |
| <a id="u-9b07783f61"></a>L68–74 | 函数 | `enter(kind)` | （待补） | → [`newRun`](#u-f304b5322b) [`perform`](02-backend.md#u-c7699946a5)<br>← [`test('行商买牌、买收藏品、删牌，补给不够就买不了')`](#u-0bcc483a9c) |
| <a id="u-aa18421581"></a>L70 | 回调 | ↳ `run.map.nodes.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-40dfc3e0c2"></a>L71 | 回调 | ↳ `run.map.nodes.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-94cb96de1e"></a>L76–88 | 语句 | `test('休整三选一：回复、精修、移除')` | （待补） | → [`at`](#u-b961982ab8) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-c48b1746c0"></a>L76–88 | 回调 | ↳ `test('休整三选一：回复、精修、移除') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2e04570f05"></a>L84 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-0bcc483a9c"></a>L90–106 | 语句 | `test('行商买牌、买收藏品、删牌，补给不够就买不了')` | （待补） | → [`enter`](#u-9b07783f61) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-e855a84b9c"></a>L90–106 | 回调 | ↳ `test('行商买牌、买收藏品、删牌，补给不够就买不了') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d83fbb6cf3"></a>L96 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-9a8545df59"></a>L101 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-438562adb7"></a>L103 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-c2e2bdb3e8"></a>L108–131 | 语句 | `test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层')` | ⚠️（代码已改，这段说明待核对）检查各类战斗的奖励、影响奖励的收藏品和进入下一层。 | → [`win`](#u-bebbd32e60) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-cabdebcd10"></a>L108–131 | 回调 | ↳ `test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bebbd32e60"></a>L109–118 | 函数 | 　↳ `win(kind, relics = [])` | （待补） | → [`newRun`](#u-f304b5322b) [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`perform`](02-backend.md#u-c7699946a5)<br>← [`test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层')`](#u-c2e2bdb3e8) |
| <a id="u-2a0828b324"></a>L111 | 回调 | 　　↳ `relics.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-8f794abd46"></a>L133–142 | 语句 | `test('收藏品偏向本队：三选一至少一件和本队有关，其余仍会给别的流派')` | （待补） | → [`newRun`](#u-f304b5322b) [`rollRelics`](02-backend.md#u-cb3839dda9) [`fitsSquad`](02-backend.md#u-ccb0564ee1) |
| <a id="u-01ecdea100"></a>L133–142 | 回调 | ↳ `test('收藏品偏向本队：三选一至少一件和本队有关，其余仍会给别的流派') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0743eedcb7"></a>L137 | 回调 | 　↳ `rollRelics(run, 3).filter(fn) callback(id)` | （内联小回调） |  |

### `test/expedition-save.test.mjs` <a id="f-e319e47870"></a>

> （小结待补）

- 类型 js · 66 行 · 2,975 字节 · blob `83bc80879a` · 解析：acorn (module) · 索引单元 26
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/store.js`](02-backend.md#f-c3196939e1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-942862fcc3"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-bbd977eee8"></a>L3 | `node:fs` | `fs` | 外部模块 |
| <a id="u-1b67da1055"></a>L4 | `node:os` | `os` | 外部模块 |
| <a id="u-641e8400f1"></a>L5 | `node:path` | `path` | 外部模块 |
| <a id="u-3cc1226f2f"></a>L6 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-af703d0adf"></a>L8 | const | `dir` | （待补） |  |
| <a id="u-a92036a459"></a>L9 | 语句 | `process.env.ARK_DB_PATH =` | ⚠️（代码已改，这段说明待核对）在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-94fbb31382"></a>L11 | const | `store` | ⚠️（代码已改，这段说明待核对）动态导入远征的存取模块。 |  |
| <a id="u-d02bab45ec"></a>L12 | const | `{ RUN_VERSION }` | （待补） |  |
| <a id="u-b3bb6758c2"></a>L13 | const | `{ openRoom }` | （待补） |  |
| <a id="u-90f0b19378"></a>L14 | const | `{ closeDb, one, query }` | ⚠️（代码已改，这段说明待核对）动态导入数据库的 `closeDb`、`one`、`query`。 |  |
| <a id="u-1d6328b88d"></a>L16–19 | 语句 | `after(fn)` | 全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-76399c739a"></a>L16–19 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-76dd9bcc34"></a>L21 | const | `NOW` | （待补） |  |
| <a id="u-fcb98d8526"></a>L22 | const | `me` 键：`player_id` `device` | （待补） |  |
| <a id="u-23cbf0bec9"></a>L24–29 | 函数 | `async patchRun(change)` | （待补） | ← [`test('开局 → 存盘 → 读回 → 接着打：每一步读回来的都和刚才返回的一样')`](#u-7032f9cf40) [`test('版本对不上的旧局当作没有，可以直接开新的')`](#u-f63bd499a0) |
| <a id="u-7032f9cf40"></a>L31–58 | 语句 | `test('开局 → 存盘 → 读回 → 接着打：每一步读回来的都和刚才返回的一样')` | （待补） | → [`reload`](#u-024ad6d12c) [`patchRun`](#u-23cbf0bec9) [`act`](#u-a885e8b544) |
| <a id="u-74be0bd916"></a>L31–58 | 回调 | ↳ `async test('开局 → 存盘 → 读回 → 接着打：每一步读回来的都和刚才返回的一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-024ad6d12c"></a>L34–38 | 函数 | 　↳ `async reload()` | （待补） | ← [`test('开局 → 存盘 → 读回 → 接着打：每一步读回来的都和刚才返回的一样')`](#u-7032f9cf40) [`act`](#u-a885e8b544) |
| <a id="u-a885e8b544"></a>L39–42 | 函数 | 　↳ `async act(action)` | （待补） | → [`reload`](#u-024ad6d12c)<br>← [`test('开局 → 存盘 → 读回 → 接着打：每一步读回来的都和刚才返回的一样')`](#u-7032f9cf40) |
| <a id="u-7f5933217a"></a>L44 | 回调 | 　↳ `patchRun(fn) callback()` | （内联小回调） |  |
| <a id="u-d52d3c6fcb"></a>L45 | 回调 | 　↳ `run.bands.find(fn) callback(band)` | （内联小回调） |  |
| <a id="u-302b67be1e"></a>L48–51 | 回调 | 　↳ `patchRun(fn) callback(save)` | （待补） |  |
| <a id="u-f63bd499a0"></a>L60–66 | 语句 | `test('版本对不上的旧局当作没有，可以直接开新的')` | （待补） | → [`patchRun`](#u-23cbf0bec9) |
| <a id="u-88e46bfb60"></a>L60–66 | 回调 | ↳ `async test('版本对不上的旧局当作没有，可以直接开新的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d432e8f94f"></a>L61–63 | 回调 | 　↳ `patchRun(fn) callback(save)` | （待补） |  |

### `test/expedition-scenes.test.mjs` <a id="f-904f6bb4f1"></a>

> （小结待补）

- 类型 js · 53 行 · 3,534 字节 · blob `fcf7e4d769` · 解析：acorn (module) · 索引单元 30
- 引用：[`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5)、[`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd)、[`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385)、[`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f982060fd5"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-ee0611d35d"></a>L3 | `node:fs` | `fs` | 外部模块 |
| <a id="u-82ede607a7"></a>L4 | `node:test` | `test` | 外部模块 |
| <a id="u-3be9ce639d"></a>L5 | `../app/expedition/content/enemies.js` | `ENEMIES` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| <a id="u-91bbb5a728"></a>L6 | `../app/expedition/content/events.js` | `EVENTS` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| <a id="u-472d30f0ce"></a>L7 | `../public/_v024/minigames/pass/expedition/js/field-art.js` | `fieldOf` | [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385) |
| <a id="u-6ec917a129"></a>L8 | `../public/_v024/minigames/pass/expedition/js/scene-art.js` | `PLACE_SCENES, ROOM_SCENES, sceneOf` | [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0f4a6d7fc9"></a>L10 | const | `MEDIA` | （待补） |  |
| <a id="u-3cd6553f26"></a>L11 | 函数 | `inside(folder)` | （待补） | ← [`test('每个房间都有场景，用到的图都在，没有多余的')`](#u-1e71c7fd78) [`test('每位首领都有大图，不超过 150 KB')`](#u-9f3b68cb9a) [`test('房间物件一张不缺，没有多余的，每张不超过 80 KB')`](#u-8971d8de07) [`test('作战背景：每层两张轮换，每位首领一张，不超过 120 KB')`](#u-4810b5c3e5) |
| <a id="u-2269ff3de9"></a>L11 | 回调 | ↳ `` fs.readdirSync(new URL(`${folder}/`, MEDIA)).map(fn) callba…(file) `` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dd2c67b1ac"></a>L12 | 函数 | `weight(folder, name)` | （待补） | ← [`test('每个房间都有场景，用到的图都在，没有多余的')`](#u-1e71c7fd78) [`test('每位首领都有大图，不超过 150 KB')`](#u-9f3b68cb9a) [`test('房间物件一张不缺，没有多余的，每张不超过 80 KB')`](#u-8971d8de07) [`test('作战背景：每层两张轮换，每位首领一张，不超过 120 KB')`](#u-4810b5c3e5) |
| <a id="u-1e71c7fd78"></a>L14–19 | 语句 | `test('每个房间都有场景，用到的图都在，没有多余的')` | （待补） | → [`inside`](#u-3cd6553f26) [`weight`](#u-dd2c67b1ac) |
| <a id="u-4011c4c1da"></a>L14–19 | 回调 | ↳ `test('每个房间都有场景，用到的图都在，没有多余的') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fcfd58775d"></a>L15 | 回调 | 　↳ `EVENTS.map(fn) callback(room)` | （内联小回调） |  |
| <a id="u-bcca844238"></a>L15 | 回调 | 　↳ `EVENTS.map((room) => room.id).filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-3d196d2da1"></a>L21–26 | 语句 | `test('刚看过的场景不会连着出现，剧情房间除外')` | （待补） | → [`sceneOf`](03-frontend-js.md#u-e77fbcef80) |
| <a id="u-cf05eab876"></a>L21–26 | 回调 | ↳ `test('刚看过的场景不会连着出现，剧情房间除外') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9f3b68cb9a"></a>L28–32 | 语句 | `test('每位首领都有大图，不超过 150 KB')` | （待补） | → [`inside`](#u-3cd6553f26) [`weight`](#u-dd2c67b1ac) |
| <a id="u-d9e8f56e41"></a>L28–32 | 回调 | ↳ `test('每位首领都有大图，不超过 150 KB') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c51e2d7a48"></a>L29 | 回调 | 　↳ `[...ENEMIES.values()].filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-5bb8d1b6cf"></a>L29 | 回调 | 　↳ `[...ENEMIES.values()].filter((one) => one.kind === 'boss').…(one)` | （内联小回调） |  |
| <a id="u-0d11469e51"></a>L35–41 | const | `PROPS` | （待补） |  |
| <a id="u-8971d8de07"></a>L43–46 | 语句 | `test('房间物件一张不缺，没有多余的，每张不超过 80 KB')` | （待补） | → [`inside`](#u-3cd6553f26) [`weight`](#u-dd2c67b1ac) |
| <a id="u-243d32d265"></a>L43–46 | 回调 | ↳ `test('房间物件一张不缺，没有多余的，每张不超过 80 KB') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4810b5c3e5"></a>L48–53 | 语句 | `test('作战背景：每层两张轮换，每位首领一张，不超过 120 KB')` | （待补） | → [`fieldOf`](03-frontend-js.md#u-ba97255444) [`inside`](#u-3cd6553f26) [`weight`](#u-dd2c67b1ac) |
| <a id="u-fbec4a98d5"></a>L48–53 | 回调 | ↳ `test('作战背景：每层两张轮换，每位首领一张，不超过 120 KB') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8674e7dddd"></a>L49 | 回调 | 　↳ `[...ENEMIES.values()].filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-9d7c363201"></a>L49 | 回调 | 　↳ `[...ENEMIES.values()].filter((one) => one.kind === 'boss').…(one)` | （内联小回调） |  |
| <a id="u-12053d05bf"></a>L50 | 回调 | 　↳ `[1, 2, 3].flatMap(fn) callback(act)` | （内联小回调） |  |
| <a id="u-708167dbe4"></a>L50 | 回调 | 　　↳ `[0, 1].map(fn) callback(floor)` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-shop.test.mjs` <a id="f-e09471292c"></a>

> （小结待补）

- 类型 js · 114 行 · 5,148 字节 · blob `698d14d3db` · 解析：acorn (module) · 索引单元 51
- 引用：[`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d)、[`app/expedition/content/talks.js`](02-backend.md#f-2b40f2bd24)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4db9892e81"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-8a6e5feb9d"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-1bd477205e"></a>L4 | `../app/expedition/content/roster.js` | `OPERATORS` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| <a id="u-d43ba44c8e"></a>L5 | `../app/expedition/content/talks.js` | `TALKS` | [`app/expedition/content/talks.js`](02-backend.md#f-2b40f2bd24) |
| <a id="u-f078385a66"></a>L6 | `../app/expedition/engine/battle.js` | `startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-1339359865"></a>L7 | `../app/expedition/engine/rest.js` | `openRest` | [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578) |
| <a id="u-4cc5f85b8b"></a>L8 | `../app/expedition/engine/run.js` | `perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-983304bbde"></a>L9 | `../app/expedition/engine/shop.js` | `openShop` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| <a id="u-7c8af7396b"></a>L10 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-2989707666"></a>L11 | `./expedition-rooms-kit.mjs` | `newRun` | [`test/expedition-rooms-kit.mjs`](#f-5b8281dbdb) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8429cb55fd"></a>L13–18 | 函数 | `shop({ band = '', supply = 1000, seed = 7 } = {})` | （待补） | → [`newRun`](#u-56c0f53052) [`openShop`](02-backend.md#u-cc67c01c0e)<br>← [`test('行商卖芯片，买到就进行囊，同一件不能买两次')`](#u-898b7acce1) [`test('每层第一次遇到行商有一件半价，同一层第二次没有，下一层又有')`](#u-548b3605d3) [`test('没有对应分队时不收牌、不换货')`](#u-fc1f4fe226) [`test('物尽其用：一次最多卖 3 张，按标价给钱，货只换一轮，特价不重复给')`](#u-df4371475d) [`test('卖不出杂音，牌太少也不收')`](#u-6e8c55289a) [`test('以人为本：删牌便宜一半')`](#u-81fc7c0027) |
| <a id="u-d1c75b6ea8"></a>L19–24 | 函数 | `rest(more)` | （待补） | → [`newRun`](#u-56c0f53052) [`openRest`](02-backend.md#u-391f0d293a)<br>← [`test('休整五选一：做完就离开')`](#u-baeae56763) [`for (… of OPERATORS.keys())`](#u-b9161f49b4) |
| <a id="u-51cbb53c2f"></a>L25–28 | 函数 | `goodsOf(run)` | （待补） | → [`publicRun`](02-backend.md#u-918c3673f7)<br>← [`test('每层第一次遇到行商有一件半价，同一层第二次没有，下一层又有')`](#u-548b3605d3) [`test('物尽其用：一次最多卖 3 张，按标价给钱，货只换一轮，特价不重复给')`](#u-df4371475d) |
| <a id="u-898b7acce1"></a>L30–37 | 语句 | `test('行商卖芯片，买到就进行囊，同一件不能买两次')` | （待补） | → [`shop`](#u-8429cb55fd) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-3847fc6b07"></a>L30–37 | 回调 | ↳ `test('行商卖芯片，买到就进行囊，同一件不能买两次') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a3bbf08449"></a>L35 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-4b941ab8c1"></a>L36 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-548b3605d3"></a>L39–49 | 语句 | `test('每层第一次遇到行商有一件半价，同一层第二次没有，下一层又有')` | （待补） | → [`shop`](#u-8429cb55fd) [`goodsOf`](#u-51cbb53c2f) [`openShop`](02-backend.md#u-cc67c01c0e) |
| <a id="u-92577be065"></a>L39–49 | 回调 | ↳ `test('每层第一次遇到行商有一件半价，同一层第二次没有，下一层又有') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4d78ec57b1"></a>L41 | 回调 | 　↳ `goodsOf(run).filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a91ce1bbf3"></a>L45 | 回调 | 　↳ `goodsOf(run).filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d137c4e84f"></a>L48 | 回调 | 　↳ `goodsOf(run).filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-fc1f4fe226"></a>L51–56 | 语句 | `test('没有对应分队时不收牌、不换货')` | （待补） | → [`shop`](#u-8429cb55fd) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-4e75cef830"></a>L51–56 | 回调 | ↳ `test('没有对应分队时不收牌、不换货') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a846dbf46b"></a>L54 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-af57946883"></a>L55 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-df4371475d"></a>L58–74 | 语句 | `test('物尽其用：一次最多卖 3 张，按标价给钱，货只换一轮，特价不重复给')` | （待补） | → [`shop`](#u-8429cb55fd) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) [`goodsOf`](#u-51cbb53c2f) |
| <a id="u-ee49daf485"></a>L58–74 | 回调 | ↳ `test('物尽其用：一次最多卖 3 张，按标价给钱，货只换一轮，特价不重复给') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-96345b78c0"></a>L68 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-3e141b73bf"></a>L69 | 回调 | 　↳ `goodsOf(run).map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0ee266eeee"></a>L71 | 回调 | 　↳ `goodsOf(run).map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f3bc275316"></a>L72 | 回调 | 　↳ `goodsOf(run).filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9b39393c19"></a>L73 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-6e8c55289a"></a>L76–81 | 语句 | `test('卖不出杂音，牌太少也不收')` | （待补） | → [`shop`](#u-8429cb55fd) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) |
| <a id="u-20f44d2fb5"></a>L76–81 | 回调 | ↳ `test('卖不出杂音，牌太少也不收') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c29905c804"></a>L80 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-81fc7c0027"></a>L83–85 | 语句 | `test('以人为本：删牌便宜一半')` | （待补） | → [`publicRun`](02-backend.md#u-918c3673f7) [`shop`](#u-8429cb55fd) |
| <a id="u-9d9a378397"></a>L83–85 | 回调 | ↳ `test('以人为本：删牌便宜一半') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-baeae56763"></a>L87–100 | 语句 | `test('休整五选一：做完就离开')` | （待补） | → [`uid`](#u-f5837a3d00) [`rest`](#u-d1c75b6ea8) [`perform`](02-backend.md#u-c7699946a5) [`publicRun`](02-backend.md#u-918c3673f7) |
| <a id="u-58cfcf8bad"></a>L87–100 | 回调 | ↳ `test('休整五选一：做完就离开') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f5837a3d00"></a>L88 | 函数 | 　↳ `uid(run)` | （待补） | ← [`test('休整五选一：做完就离开')`](#u-baeae56763) |
| <a id="u-71f4110656"></a>L89 | 回调 | 　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-bc647f1585"></a>L89 | 回调 | 　↳ `(anonymous fn)(run)` | （内联小回调） |  |
| <a id="u-66d39fbd1b"></a>L89 | 回调 | 　↳ `(anonymous fn)(run)` | （内联小回调） |  |
| <a id="u-f3112c3d68"></a>L89 | 回调 | 　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-fc72aa48e5"></a>L89 | 回调 | 　↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-6f41d16a24"></a>L98 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-78a3eb3996"></a>L99 | 回调 | 　↳ `assert.throws(fn) callback()` | （内联小回调） |  |
| <a id="u-b9161f49b4"></a>L102–114 | 语句 | `for (… of OPERATORS.keys())` | （待补） | → [`rest`](#u-d1c75b6ea8) [`publicRun`](02-backend.md#u-918c3673f7) [`perform`](02-backend.md#u-c7699946a5) [`startBattle`](02-backend.md#u-b335d49dee) |
| <a id="u-8b3771731b"></a>L103–113 | 回调 | ↳ `test('谈话：${OPERATORS.get(code).name}帮忙准备下一场，只管一场') callback()` | （待补） |  |
| <a id="u-ecd58def7e"></a>L110 | 回调 | 　↳ `events.findIndex(fn) callback(event)` | （内联小回调） |  |

### `test/expedition-stage-plan.test.mjs` <a id="f-86242ecf7d"></a>

> （小结待补）

- 类型 js · 60 行 · 3,066 字节 · blob `990d79c046` · 解析：acorn (module) · 索引单元 30
- 引用：[`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3a0479f116"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-8f85dd6868"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-b620528968"></a>L4 | `../public/_v024/minigames/pass/expedition/js/field.js` | `planField` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| <a id="u-00919ed4f1"></a>L5 | `../public/_v024/minigames/pass/expedition/js/stage-plan.js` | `byFront, planStage, UNIT` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9513963485"></a>L7 | const | `SCREENS` | （待补） |  |
| <a id="u-1c68c0d994"></a>L8–14 | const | `plans` | （待补） | → [`planField`](03-frontend-js.md#u-817d737927) [`planStage`](03-frontend-js.md#u-bf048b5a7f) |
| <a id="u-2aad5109a7"></a>L8–14 | 回调 | ↳ `SCREENS.flatMap(fn) callback([width, height, touch])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9c80fa2ad0"></a>L10–13 | 回调 | 　↳ `[1, 2, 3, 4].flatMap(fn) callback(ops)` | （待补） |  |
| <a id="u-25cceeab4a"></a>L10–13 | 回调 | 　　↳ `[1, 2, 3, 4, 5].flatMap(fn) callback(foes)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e32de9a2d1"></a>L10–13 | 回调 | 　　　↳ `[-1, 0].map(fn) callback(boss)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3221f0aaf7"></a>L16–21 | 语句 | `test('所有人都站在画面里，敌人在我方右边')` | （待补） |  |
| <a id="u-02f567efef"></a>L16–21 | 回调 | ↳ `test('所有人都站在画面里，敌人在我方右边') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-952022348c"></a>L19 | 回调 | 　↳ `plan.foes.map(fn) callback(spot)` | （内联小回调） |  |
| <a id="u-4f2505d4a2"></a>L19 | 回调 | 　↳ `plan.ops.map(fn) callback(spot)` | （内联小回调） |  |
| <a id="u-fbaeb3575c"></a>L23–30 | 语句 | `test('敌人都在中线右边，血条互不重叠')` | （待补） |  |
| <a id="u-9dd8b18b70"></a>L23–30 | 回调 | ↳ `test('敌人都在中线右边，血条互不重叠') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-be52f26dad"></a>L25 | 回调 | 　↳ `[...plan.foes].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-82e8bbc915"></a>L28 | 回调 | 　↳ `row.slice(1).forEach(fn) callback(spot, index)` | （内联小回调） |  |
| <a id="u-5a27e93f5e"></a>L32–42 | 语句 | `test('首领站在最里面，比干员高三成上下；敌人多了一起缩小')` | （待补） |  |
| <a id="u-ebbeefbb09"></a>L32–42 | 回调 | ↳ `test('首领站在最里面，比干员高三成上下；敌人多了一起缩小') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e91f9841eb"></a>L38 | 回调 | 　↳ `plan.foes.map(fn) callback({ x })` | （内联小回调） |  |
| <a id="u-81d2611cbf"></a>L44–49 | 语句 | `test('脚底在手牌上面，给血条留了位置；头顶放得下意图')` | （待补） |  |
| <a id="u-d5e049a371"></a>L44–49 | 回调 | ↳ `test('脚底在手牌上面，给血条留了位置；头顶放得下意图') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1990d5a661"></a>L51–55 | 语句 | `test('手机横屏上小人占到屏高四成左右')` | （待补） |  |
| <a id="u-e7bf45a51f"></a>L51–55 | 回调 | ↳ `test('手机横屏上小人占到屏高四成左右') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a48fa44506"></a>L52 | 回调 | 　↳ `plans.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-b793171c87"></a>L57–60 | 语句 | `test('重装和近卫站在前面')` | （待补） | → [`byFront`](03-frontend-js.md#u-6d627ab25f) |
| <a id="u-2f9f7051ef"></a>L57–60 | 回调 | ↳ `test('重装和近卫站在前面') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c2cdba289c"></a>L58 | 回调 | 　↳ `['sniper', 'medic', 'tank', 'warrior'].map(fn) callback(profession)` | （内联小回调） |  |
| <a id="u-d543ef2ea6"></a>L59 | 回调 | 　↳ `byFront(squad).map(fn) callback(member)` | （内联小回调） |  |

### `test/expedition-triggers.test.mjs` <a id="f-4c4f43a98b"></a>

> （小结待补）

- 类型 js · 107 行 · 4,638 字节 · blob `78043acbd4` · 解析：acorn (module) · 索引单元 43
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f)、[`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)、[`test/expedition-ops2.test.mjs`](#f-777a1df580)、[`test/expedition-relics.test.mjs`](#f-fca3152f69)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-fb40e37d7c"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-b4003fc517"></a>L3 | `node:test` | `test` | 外部模块 |
| <a id="u-4b8494a13c"></a>L4 | `../app/expedition/content/cards.js` | `CARD_IDS, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-34e547b16e"></a>L5 | `../app/expedition/engine/battle.js` | `endTurn` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-b81ec388bd"></a>L6 | `../app/expedition/engine/effects.js` | `drawCards, exhaustCard, gainBlock, healUnit, loseHp` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| <a id="u-f9ff78a6aa"></a>L7 | `../app/expedition/engine/text.js` | `triggerText` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| <a id="u-d81f580037"></a>L8 | `../app/expedition/engine/values.js` | `val` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| <a id="u-0dc7d38a08"></a>L9 | `./expedition-kit.mjs` | `card, cast, fight, use` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e94d44679f"></a>L11 | 函数 | `context({ run, battle }, events)` | （待补） | ← [`CAUSES.exhaust`](#u-1b719a5366) [`CAUSES.heal`](#u-2e21528a64) [`CAUSES.hurt`](#u-1a3f6a1e02) [`CAUSES.guard`](#u-2eadce1d2b) [`CAUSES.kill`](#u-d80d8a9437) [`CAUSES.shuffle`](#u-ac7644db3d) |
| <a id="u-a035a8dde9"></a>L13–18 | 函数 | `play(scene, id, events, extra = [])` | （待补） | → [`card`](#u-dd3f0889ff) [`use`](#u-fa6358e937)<br>← [`CAUSES.discard`](#u-a8df14597d) [`CAUSES.play`](#u-580c9f6f11) [`CAUSES.playAttack`](#u-5d51ae05be) [`CAUSES.playSkill`](#u-ccabe3e396) [`CAUSES.sword`](#u-d7e2b2e4be) [`CAUSES.shots`](#u-00ce2bd88d) …+4 |
| <a id="u-a38ca526cf"></a>L21–52 | const | `CAUSES` 键：`turnStart` `turnEnd` `discard` `play` `playAttack` `playSkill` `exhaust` `heal` `hurt` `guard` `kill` `sword` … | ⚠️（代码已改，这段说明待核对）让每种触发时机发生一次的办法。 |  |
| <a id="u-0cc243624b"></a>L22 | 函数 | ↳ `CAUSES.turnStart(scene, events)` | 结束回合，进入下一回合。 | → [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-cd1f02e017"></a>L23 | 函数 | ↳ `CAUSES.turnEnd(scene, events)` | 结束回合，引发回合结束的触发。 | → [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-a8df14597d"></a>L24 | 函数 | ↳ `CAUSES.discard(scene, events)` | ⚠️（代码已改，这段说明待核对）打一张会弃牌的牌。 | → [`play`](#u-a035a8dde9) [`card`](#u-dd3f0889ff) |
| <a id="u-580c9f6f11"></a>L25 | 函数 | ↳ `CAUSES.play(scene, events)` | ⚠️（代码已改，这段说明待核对）打出一张闪身，引发出牌的触发。 | → [`play`](#u-a035a8dde9) |
| <a id="u-5d51ae05be"></a>L26 | 函数 | ↳ `CAUSES.playAttack(scene, events)` | ⚠️（代码已改，这段说明待核对）打一张攻击牌。 | → [`play`](#u-a035a8dde9) |
| <a id="u-ccabe3e396"></a>L27 | 函数 | ↳ `CAUSES.playSkill(scene, events)` | ⚠️（代码已改，这段说明待核对）打一张技巧牌。 | → [`play`](#u-a035a8dde9) |
| <a id="u-1b719a5366"></a>L28 | 函数 | ↳ `CAUSES.exhaust(scene, events)` | 消耗一张牌。 | → [`context`](#u-e94d44679f) [`card`](#u-dd3f0889ff) |
| <a id="u-2e21528a64"></a>L29 | 函数 | ↳ `CAUSES.heal(scene, events)` | 回复一次生命。 | → [`healUnit`](02-backend.md#u-4930c6965b) [`context`](#u-e94d44679f) |
| <a id="u-1a3f6a1e02"></a>L30 | 函数 | ↳ `CAUSES.hurt(scene, events)` | 失去一次生命。 | → [`loseHp`](02-backend.md#u-e1e893f297) [`context`](#u-e94d44679f) |
| <a id="u-2eadce1d2b"></a>L31 | 函数 | ↳ `CAUSES.guard(scene, events)` | （待补） | → [`gainBlock`](02-backend.md#u-52b21472df) [`context`](#u-e94d44679f) |
| <a id="u-d80d8a9437"></a>L32 | 函数 | ↳ `CAUSES.kill(scene, events)` | 击倒第二名敌人。 | → [`loseHp`](02-backend.md#u-e1e893f297) [`context`](#u-e94d44679f) |
| <a id="u-d7e2b2e4be"></a>L33 | 函数 | ↳ `CAUSES.sword(scene, events)` | （待补） | → [`play`](#u-a035a8dde9) |
| <a id="u-00ce2bd88d"></a>L34 | 函数 | ↳ `CAUSES.shots(scene, events)` | （待补） | → [`play`](#u-a035a8dde9) |
| <a id="u-16fa6051cf"></a>L35–38 | 函数 | ↳ `CAUSES.boom(scene, events)` | （待补） | → [`play`](#u-a035a8dde9) |
| <a id="u-b5c30b768c"></a>L39–42 | 函数 | ↳ `CAUSES.blocked(scene, events)` | （待补） | → [`endTurn`](02-backend.md#u-e449c6dd3f) |
| <a id="u-ac7644db3d"></a>L43–46 | 函数 | ↳ `CAUSES.shuffle(scene, events)` | 清空抽牌堆再抽牌，引发洗牌。 | → [`context`](#u-e94d44679f) |
| <a id="u-b73981711d"></a>L47–51 | 函数 | ↳ `CAUSES.battleEnd(scene, events)` | ⚠️（代码已改，这段说明待核对）用群攻一次打倒全部敌人。 | → [`play`](#u-a035a8dde9) |
| <a id="u-d653925df9"></a>L55 | const | `FIRST` | （待补） |  |
| <a id="u-d0d9d5ff03"></a>L56–59 | const | `POWERS` | （待补） |  |
| <a id="u-667fbdd7aa"></a>L56–59 | 回调 | ↳ `CARD_IDS.filter(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-da06327b49"></a>L58 | 回调 | 　↳ `(link \|\| (op ? [op] : [])).every(fn) callback(code)` | （内联小回调） |  |
| <a id="u-0d17b95221"></a>L61–85 | 语句 | `test('持续牌：到了时机就触发，不早也不晚')` | （待补） | → [`card`](#u-dd3f0889ff) [`fight`](#u-a2167f228c) [`use`](#u-fa6358e937) [`play`](#u-a035a8dde9) [`val`](02-backend.md#u-01b4c0de53) [`triggerText`](02-backend.md#u-55b28dc41e) |
| <a id="u-4b94cf6be5"></a>L61–85 | 回调 | ↳ `test('持续牌：到了时机就触发，不早也不晚') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-14bf01edfa"></a>L64 | 回调 | 　↳ `CARDS.get(id).fx.filter(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-f1c5af3235"></a>L76 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-d9186a588f"></a>L79 | 回调 | 　↳ `events.some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-489c8f9544"></a>L87–95 | 语句 | `test('改规则的持续牌：打出后规则记下来，列在生效的持续牌里')` | （待补） | → [`cast`](#u-80dc9e01d2) |
| <a id="u-46632ce4ea"></a>L87–95 | 回调 | ↳ `test('改规则的持续牌：打出后规则记下来，列在生效的持续牌里') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8350ca6d8b"></a>L89 | 回调 | 　↳ `CARDS.get(id).fx.filter(fn) callback(fx)` | （内联小回调） |  |
| <a id="u-838cdc4790"></a>L97–107 | 语句 | `test('只管这回合的效果到回合末就没了')` | （待补） | → [`cast`](#u-80dc9e01d2) [`endTurn`](02-backend.md#u-e449c6dd3f) [`play`](#u-a035a8dde9) |
| <a id="u-7afad2b7e3"></a>L97–107 | 回调 | ↳ `test('只管这回合的效果到回合末就没了') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9b647de225"></a>L104 | 回调 | 　↳ `game.battle.enemies.flatMap(fn) callback(enemy)` | （内联小回调） |  |

### `test/expedition-units.test.mjs` <a id="f-cf64b8f742"></a>

> （小结待补）

- 类型 js · 73 行 · 3,502 字节 · blob `b0f5b0477b` · 解析：acorn (module) · 索引单元 25
- 引用：[`design/units/roster.mjs`](06-design-code.md#f-e81525df9f)、[`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa)、[`public/_v024/minigames/pass/expedition/js/units/inflate.js`](03-frontend-js.md#f-d05409bde8)、[`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f)、[`public/_v024/minigames/pass/media/units/index.json`](#f-746751d881)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b2496d90ec"></a>L4 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-4cd38cc50a"></a>L5 | `node:fs` | `fs` | 外部模块 |
| <a id="u-ee14dcd998"></a>L6 | `node:test` | `test` | 外部模块 |
| <a id="u-bb92ca0d8a"></a>L7 | `node:zlib` | `zlib` | 外部模块 |
| <a id="u-bc32ca8299"></a>L8 | `../design/units/roster.mjs` | `roster` | [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f) |
| <a id="u-9252138ce7"></a>L9 | `../design/units/seen.mjs` | `gaps, open as inView` | [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa) |
| <a id="u-ee392cebd5"></a>L10 | `../public/_v024/minigames/pass/expedition/js/units/inflate.js` | `inflateHere` | [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](03-frontend-js.md#f-d05409bde8) |
| <a id="u-50f29c903f"></a>L11 | `../public/_v024/minigames/pass/expedition/js/units/model.js` | `decode` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-092db5fabc"></a>L13 | const | `MEDIA` | （待补） |  |
| <a id="u-38d67d5613"></a>L14 | const | `NEEDS` 键：`op` `token` `enemy` | （待补） |  |
| <a id="u-06b3413442"></a>L16–21 | 函数 | `open(id)` | （待补） | → [`decode`](03-frontend-js.md#u-68a5abcb48)<br>← [`test('名单里每个小人都有素材，动作齐全，单个不超过 420 KB')`](#u-c1d0b902e5) [`test('自带的解压和系统的结果一样')`](#u-8994492160) |
| <a id="u-c1d0b902e5"></a>L23–40 | 语句 | `test('名单里每个小人都有素材，动作齐全，单个不超过 420 KB')` | （待补） | → [`roster`](06-design-code.md#u-ba3474f3f2) [`open`](#u-06b3413442) |
| <a id="u-f1b1be3b78"></a>L23–40 | 回调 | ↳ `test('名单里每个小人都有素材，动作齐全，单个不超过 420 KB') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-998d7e178c"></a>L34 | 回调 | 　↳ `clip.hits.every(fn) callback(at)` | （内联小回调） |  |
| <a id="u-7b0dddf00f"></a>L42–47 | 语句 | `test('对照表和素材一一对应，没有多余的文件')` | （待补） | → [`roster`](06-design-code.md#u-ba3474f3f2) |
| <a id="u-792ce953f1"></a>L42–47 | 回调 | ↳ `test('对照表和素材一一对应，没有多余的文件') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-60def3254a"></a>L44 | 回调 | 　↳ `fs.readdirSync(MEDIA).filter(fn) callback(file)` | （内联小回调） |  |
| <a id="u-7f11b37acf"></a>L44 | 回调 | 　↳ `fs.readdirSync(MEDIA).filter((file) => file.endsWith('.bin'…(file)` | （内联小回调） |  |
| <a id="u-88cebd8ce2"></a>L46 | 回调 | 　↳ `roster().map(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-e9459b182e"></a>L49–54 | 语句 | `test('敌人和召唤物都有静态半身图')` | （待补） | → [`roster`](06-design-code.md#u-ba3474f3f2) |
| <a id="u-99aaf0b6fb"></a>L49–54 | 回调 | ↳ `test('敌人和召唤物都有静态半身图') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8994492160"></a>L56–63 | 语句 | `test('自带的解压和系统的结果一样')` | （待补） | → [`open`](#u-06b3413442) [`inflateHere`](03-frontend-js.md#u-259d78de7d) |
| <a id="u-72b9ef74de"></a>L56–63 | 回调 | ↳ `test('自带的解压和系统的结果一样') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0571ce64fb"></a>L65–73 | 语句 | `test('干员打人、放技能时人一直在画面里')` | （待补） | → [`roster`](06-design-code.md#u-ba3474f3f2) [`open`](06-design-code.md#u-c6d53a038e) [`gaps`](06-design-code.md#u-3b67148cc6) |
| <a id="u-dc21851acd"></a>L65–73 | 回调 | ↳ `test('干员打人、放技能时人一直在画面里') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-upgrade.test.mjs` <a id="f-0a2c98c07d"></a>

> （小结待补）

- 类型 js · 53 行 · 2,738 字节 · blob `e3b6e69230` · 解析：acorn (module) · 索引单元 18
- 引用：[`app/db.js`](02-backend.md#f-c18ecdc614)、[`app/expedition/store.js`](02-backend.md#f-c3196939e1)、[`test/fixtures/expedition-1.33.1.json`](#f-42faae4fd2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-88867790c3"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-9cd46f6358"></a>L3 | `node:fs` | `fs` | 外部模块 |
| <a id="u-98294dfb54"></a>L4 | `node:os` | `os` | 外部模块 |
| <a id="u-e7f4f0c750"></a>L5 | `node:path` | `path` | 外部模块 |
| <a id="u-ab8a86ae87"></a>L6 | `node:test` | `after, test` | 外部模块 |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a8c395a042"></a>L8 | const | `dir` | （待补） |  |
| <a id="u-4ff9b90ab3"></a>L9 | 语句 | `process.env.ARK_DB_PATH =` | ⚠️（代码已改，这段说明待核对）在导入后端模块前把数据库指向临时目录，避免碰到真实存档。 |  |
| <a id="u-96cf5e4ff6"></a>L11 | const | `store` | ⚠️（代码已改，这段说明待核对）动态导入远征的存取模块。 |  |
| <a id="u-3d4cbefe83"></a>L12 | const | `{ closeDb, query }` | ⚠️（代码已改，这段说明待核对）导入数据库模块，导入时就会执行升级。 |  |
| <a id="u-6a1a1f43a4"></a>L13 | const | `old` | （待补） |  |
| <a id="u-b81eb94545"></a>L15–18 | 语句 | `after(fn)` | ⚠️（代码已改，这段说明待核对）全部测试结束后关闭数据库并删除临时目录。 |  |
| <a id="u-eb75f1da8f"></a>L15–18 | 回调 | ↳ `async after(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-29b11e593b"></a>L20 | const | `NOW` | （待补） |  |
| <a id="u-d0b7d920eb"></a>L21 | const | `me` 键：`player_id` `device` | （待补） |  |
| <a id="u-6b2ca7c41a"></a>L23–26 | 函数 | `insert(table, row)` | （待补） | ← [`test('1.33.1 的存档：旧局作废并说明，深度、成绩、累计和领奖次数都在，能开新局')`](#u-163ffb5b5e) |
| <a id="u-5f459fafe1"></a>L24 | 回调 | ↳ `Object.keys(row).map(fn) callback()` | （内联小回调） |  |
| <a id="u-163ffb5b5e"></a>L28–53 | 语句 | `test('1.33.1 的存档：旧局作废并说明，深度、成绩、累计和领奖次数都在，能开新局')` | （待补） | → [`insert`](#u-6b2ca7c41a) |
| <a id="u-c5dd6ff0ef"></a>L28–53 | 回调 | ↳ `async test('1.33.1 的存档：旧局作废并说明，深度、成绩、累计和领奖次数都在，能开新局') callback()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-whole-kit.mjs` <a id="f-55f1633ac3"></a>

> （小结待补）

- 类型 js · 53 行 · 2,609 字节 · blob `c5dfe86091` · 解析：acorn (module) · 索引单元 16
- 被引用：[`test/expedition-whole1.test.mjs`](#f-f97ad486ef)、[`test/expedition-whole2.test.mjs`](#f-4b6269fb0c)、[`test/expedition-whole3.test.mjs`](#f-d8a9d0a401)
- 引用：[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/view.js`](02-backend.md#f-f7631add98)、[`test/expedition-kit.mjs`](#f-9b5e6780b0)、[`test/seeded.mjs`](#f-c3eaed9d23)、[`tools/expedition-bot.mjs`](#f-3e24959710)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4aa74c0966"></a>L2 | `node:assert/strict` | `assert` | 外部模块 |
| <a id="u-df20c7d98f"></a>L3 | `../app/expedition/engine/run.js` | `createRun, perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-c1198086a3"></a>L4 | `../app/expedition/engine/view.js` | `publicRun` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| <a id="u-4eb229e260"></a>L5 | `../tools/expedition-bot.mjs` | `nextAction` | [`tools/expedition-bot.mjs`](#f-3e24959710) |
| <a id="u-14b8d2864d"></a>L6 | `./expedition-kit.mjs` | `CODES, squadOf` | [`test/expedition-kit.mjs`](#f-9b5e6780b0) |
| <a id="u-fed8c3eb75"></a>L7 | `./seeded.mjs` | `seeded` | [`test/seeded.mjs`](#f-c3eaed9d23) |

**导出**：[`playWhole`](#u-48464c47f1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-761c8d3de7"></a>L10–23 | 函数 | `checkHidden(run)` | ⚠️（代码已改，这段说明待核对）检查公开局面没有内部字段，且换抽牌顺序后内容不变。 | → [`publicRun`](02-backend.md#u-918c3673f7)<br>← [`play`](#u-34cad15387) |
| <a id="u-790a188740"></a>L16 | 回调 | ↳ `publicRun(run).battle.draw.cards.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-405f5f935d"></a>L17 | 回调 | ↳ `[...shown].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-0bd1fd867d"></a>L17 | 回调 | ↳ `run.battle.draw.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0c75c0ff5d"></a>L17 | 回调 | ↳ `run.battle.draw.map((item) => item.uid).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-48464c47f1"></a>L26–53 | 函数 | `playWhole(seeds)` | （待补） | → [`play`](#u-34cad15387)<br>← [`test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（1, 2, 3）')`](#u-3cfadbf788) [`test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（4, 5, 6）')`](#u-573f7a4ae1) [`test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（7, 8, 9）')`](#u-e11a2dfd04) |
| <a id="u-f2a5601423"></a>L28 | 回调 | ↳ `Array.from({ length: 1 + (seed % 3) }) callback(_, index)` | （内联小回调） |  |
| <a id="u-34cad15387"></a>L29–50 | 函数 | ↳ `play(reload)` | （待补） | → [`seeded`](#u-b145cf7dfa) [`createRun`](02-backend.md#u-83722b9186) [`squadOf`](#u-12ae47d478) [`checkHidden`](#u-761c8d3de7) [`perform`](02-backend.md#u-c7699946a5) [`nextAction`](#u-e2653483d4) …+1<br>← [`playWhole`](#u-48464c47f1) |
| <a id="u-0ee418ebef"></a>L43 | 回调 | 　↳ `run.deck.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-74f166a65d"></a>L48 | 回调 | 　↳ `trail.slice(0, -1).every(fn) callback(kinds)` | （内联小回调） |  |

### `test/expedition-whole1.test.mjs` <a id="f-f97ad486ef"></a>

> （小结待补）

- 类型 js · 5 行 · 308 字节 · blob `2fabb541d3` · 解析：acorn (module) · 索引单元 4
- 引用：[`test/expedition-whole-kit.mjs`](#f-55f1633ac3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-afe14987b1"></a>L2 | `node:test` | `test` | 外部模块 |
| <a id="u-d54f5e7fb0"></a>L3 | `./expedition-whole-kit.mjs` | `playWhole` | [`test/expedition-whole-kit.mjs`](#f-55f1633ac3) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3cfadbf788"></a>L5 | 语句 | `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（1, 2, 3）')` | （待补） | → [`playWhole`](#u-48464c47f1) |
| <a id="u-b0a7113d45"></a>L5 | 回调 | ↳ `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（1, 2, 3）') cal…()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-whole2.test.mjs` <a id="f-4b6269fb0c"></a>

> （小结待补）

- 类型 js · 5 行 · 308 字节 · blob `d723e539ed` · 解析：acorn (module) · 索引单元 4
- 引用：[`test/expedition-whole-kit.mjs`](#f-55f1633ac3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-65ebb7dffc"></a>L2 | `node:test` | `test` | 外部模块 |
| <a id="u-a18e2a28d3"></a>L3 | `./expedition-whole-kit.mjs` | `playWhole` | [`test/expedition-whole-kit.mjs`](#f-55f1633ac3) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-573f7a4ae1"></a>L5 | 语句 | `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（4, 5, 6）')` | （待补） | → [`playWhole`](#u-48464c47f1) |
| <a id="u-05efe140d4"></a>L5 | 回调 | ↳ `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（4, 5, 6）') cal…()` | （与所在语句同范围，说明见其上级） |  |

### `test/expedition-whole3.test.mjs` <a id="f-d8a9d0a401"></a>

> （小结待补）

- 类型 js · 5 行 · 308 字节 · blob `60bde4dfc9` · 解析：acorn (module) · 索引单元 4
- 引用：[`test/expedition-whole-kit.mjs`](#f-55f1633ac3)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-be29c13107"></a>L2 | `node:test` | `test` | 外部模块 |
| <a id="u-67d0f981d5"></a>L3 | `./expedition-whole-kit.mjs` | `playWhole` | [`test/expedition-whole-kit.mjs`](#f-55f1633ac3) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e11a2dfd04"></a>L5 | 语句 | `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（7, 8, 9）')` | （待补） | → [`playWhole`](#u-48464c47f1) |
| <a id="u-ffffabc9e9"></a>L5 | 回调 | ↳ `test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（7, 8, 9）') cal…()` | （与所在语句同范围，说明见其上级） |  |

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

### `test/fixtures/expedition-1.33.1.json` <a id="f-42faae4fd2"></a>

> （小结待补）

- 类型 json · 1 行 · 39,452 字节 · blob `ca0b74ac68` · 解析：JSON.parse + 结构推断 · 索引单元 31
- 被引用：[`test/expedition-upgrade.test.mjs`](#f-0a2c98c07d)

| 位置 | 类型 | 名称 | 说明 |
|---|---|---|---|
| <a id="u-e1dc30ea9c"></a>L1 | 文件 | `(整个文件)` |  |

| 路径 | 类型 | 出现次数 | 取值 | 说明 |
|---|---|---|---|---|
| <a id="u-0381215bbd"></a>`$` | object | 1 | 3 个键 | ⚠️（代码已改，这段说明待核对）农庄数值表的根对象：包含货品、作物、动物、鱼种、菜品、顾客、开张订单、客栈评级、等级门槛、每日庄务、通用配置和好友规则十二个键。 |
| <a id="u-929dac55f0"></a>`$.runs` | object | 1 | 9 个键 | （待补） |
| <a id="u-29edabf4fb"></a>`$.runs.player_id` | string | 1 | `RI-OLD000001`×1 | （待补） |
| <a id="u-96d07617f2"></a>`$.runs.run_id` | string | 1 | `0cfad61a-9061-4659-ac93-13f58f118e39`×1 | （待补） |
| <a id="u-0a43b52b93"></a>`$.runs.request_id` | string | 1 | `old-2`×1 | （待补） |
| <a id="u-df1269ea20"></a>`$.runs.step` | number | 1 | `25`×1 | （待补） |
| <a id="u-7975ab51d0"></a>`$.runs.over` | number | 1 | `0`×1 | （待补） |
| <a id="u-fa1c220c00"></a>`$.runs.state_json` | string | 1 | `{"v":1,"id":"0cfad61a-9061-4659-ac93-13f58f118e39","rng":10…`×1 | （待补） |
| <a id="u-a973f52519"></a>`$.runs.request_hash` | string | 1 | `c552a697f28d898591690fbb6100da9d2f70d10e2c09a83d01c51cac7f8…`×1 | （待补） |
| <a id="u-d64a91a11f"></a>`$.runs.response_json` | string | 1 | `{"step":25,"events":[{"type":"play","uid":3,"target":null,"…`×1 | （待补） |
| <a id="u-2e4f4b195b"></a>`$.runs.updated_at` | number | 1 | `1799208000`×1 | （待补） |
| <a id="u-055e9e765f"></a>`$.progress` | object | 1 | 10 个键 | （待补） |
| <a id="u-a37171eb6c"></a>`$.progress.player_id` | string | 1 | `RI-OLD000001`×1 | （待补） |
| <a id="u-36fde1ad5f"></a>`$.progress.depth` | number | 1 | `5`×1 | （待补） |
| <a id="u-385f6096f8"></a>`$.progress.runs` | number | 1 | `2`×1 | （待补） |
| <a id="u-60c92687b7"></a>`$.progress.wins` | number | 1 | `4`×1 | （待补） |
| <a id="u-058b14a7a6"></a>`$.progress.best_score` | number | 1 | `212`×1 | （待补） |
| <a id="u-0892cf3df3"></a>`$.progress.stats_json` | string | 1 | `{"squad":["char_002_amiya:1","char_113_cqbw:1","char_400_we…`×1 | （待补） |
| <a id="u-bcedbfe5b0"></a>`$.progress.week` | string | 1 | `2027-01-04`×1 | （待补） |
| <a id="u-175345d846"></a>`$.progress.week_score` | number | 1 | `212`×1 | （待补） |
| <a id="u-2175ccd75d"></a>`$.progress.week_depth` | number | 1 | `1`×1 | （待补） |
| <a id="u-2ec8a4ade2"></a>`$.progress.week_at` | number | 1 | `1799208000`×1 | （待补） |
| <a id="u-eab99874ca"></a>`$.rewards` | array | 1 | 长度 1 | （待补） |
| <a id="u-924b7642b4"></a>`$.rewards[]` | object | 1 | 6 个键 | （待补） |
| <a id="u-708ff97114"></a>`$.rewards[].owner` | string | 1 | `p:RI-OLD000001`×1 | （待补） |
| <a id="u-9530d7b0c2"></a>`$.rewards[].mode` | string | 1 | `expedition`×1 | （待补） |
| <a id="u-08519aeee0"></a>`$.rewards[].period` | string | 1 | `2027-01-06`×1 | （待补） |
| <a id="u-a2a8fb63e5"></a>`$.rewards[].count` | number | 1 | `1`×1 | （待补） |
| <a id="u-d2bed13bfb"></a>`$.rewards[].coins` | number | 1 | `67`×1 | （待补） |
| <a id="u-21c7edcc4c"></a>`$.rewards[].updated_at` | number | 1 | `1799208000`×1 | （待补） |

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
- 被引用：[`test/account.test.mjs`](#f-1c8d3be68c)、[`test/duel-ui.test.mjs`](#f-38cb8475f2)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)、[`test/expedition-whole-kit.mjs`](#f-55f1633ac3)、[`test/farm.test.mjs`](#f-2992658507)、[`test/market-engine.test.mjs`](#f-ee7c61ab26)、[`test/market.test.mjs`](#f-0e40c5d9ad)、[`tools/code-style-baseline.json`](#f-e52031e5cc)

**导出**：[`seeded`](#u-b145cf7dfa)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b145cf7dfa"></a>L2–10 | 函数 | `seeded(seed)` | 按整数种子创建 mulberry32 伪随机数函数，结果可复现。 | ← [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](#u-d1db0c62cb) [`test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')`](#u-6309b80eb8) [`test('意图：直接结束回合，每段攻击都等于意图上的数字')`](#u-7feb8131e9) [`test('意图：预演不改动局面，也不受随机种子影响')`](#u-3cb98d0d00) [`play`](#u-34cad15387) [`test('单跳不超过上限，加最高手续费仍小于维持保证金率')`](#u-0612311aff) …+4 |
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
| <a id="u-b632148e03"></a>`$.*` | object | 78 | 1–4 个键 | ⚠️（代码已改，这段说明待核对）一个旧文件的记录，只含它超标的项目：`lines`、`long`、`crowded`、`blankPct`。 |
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

> ⚠️（代码已改，这段说明待核对）模拟和测试用的电脑玩家，正式服务端不引用。

- 类型 js · 233 行 · 11,567 字节 · blob `1862623eaa` · 解析：acorn (module) · 索引单元 74
- 被引用：[`test/expedition-rooms.test.mjs`](#f-441b978ea8)、[`test/expedition-whole-kit.mjs`](#f-55f1633ac3)、[`tools/expedition-loops.mjs`](#f-859036633c)、[`tools/expedition-sim.mjs`](#f-a5cb5674d9)
- 引用：[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866)、[`app/expedition/engine/install.js`](02-backend.md#f-be435228e3)、[`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1)、[`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102)、[`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d)、[`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`tools/expedition-sim.mjs`](#f-a5cb5674d9)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-702b284452"></a>L5 | `../app/expedition/content/cards.js` | `ACE, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-5b0423f863"></a>L6 | `../app/expedition/engine/ask.js` | `askRange` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| <a id="u-aa05afc58f"></a>L7 | `../app/expedition/engine/battle.js` | `blockedReason, forecast, needsTarget, pickCards, playCard` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-f76ff4f7eb"></a>L8 | `../app/expedition/engine/install.js` | `chipFits` | [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3) |
| <a id="u-eb5e8071dc"></a>L9 | `../app/expedition/engine/map.js` | `nextNodes` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| <a id="u-d5a9dba0d5"></a>L10 | `../app/expedition/engine/mechs.js` | `mechsOf` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| <a id="u-d8f2a31d83"></a>L11 | `../app/expedition/engine/fork.js` | `forkBattle` | [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) |
| <a id="u-afe32daa2e"></a>L12 | `../app/expedition/engine/rooms.js` | `roomOptions` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| <a id="u-c0e0caea3c"></a>L13 | `../app/expedition/engine/shop.js` | `priceOf, refreshes, removePrice, sellable` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| <a id="u-aa230f3500"></a>L14 | `../app/expedition/engine/traits.js` | `face, isNimble, refinable` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| <a id="u-a688f47cfd"></a>L15 | `../app/expedition/engine/values.js` | `alive, stacks` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |

**导出**：[`quickPick`](#u-0bf8d58328)、[`roomAction`](#u-29fd181614)、[`nextAction`](#u-e2653483d4)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-58cb1aa202"></a>L17–19 | 函数 | `threat(intent)` | 一份意图总共会造成多少伤害。 | ← [`rate`](#u-7e417c6967) |
| <a id="u-6db952f7c0"></a>L18 | 回调 | ↳ `intent.parts.reduce(fn) callback(sum, part)` | （内联小回调） |  |
| <a id="u-ede1616e19"></a>L22–25 | 函数 | `bombWorth(enemy)` | （待补） | ← [`rate`](#u-7e417c6967) |
| <a id="u-d66e3313d4"></a>L23 | 回调 | ↳ `(enemy.bombs \|\| []).reduce(fn) callback(sum, bomb)` | （内联小回调） |  |
| <a id="u-fd0fc0f3ba"></a>L28 | const | `PHASE_WORTH` | （待补） |  |
| <a id="u-ecced312c0"></a>L31–34 | 函数 | `aurasWorth(battle)` | （待补） | ← [`rate`](#u-7e417c6967) |
| <a id="u-48c1063133"></a>L32 | 回调 | ↳ `battle.auras.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-422795eef4"></a>L32 | 回调 | ↳ `battle.auras.filter((item) => !item.fx).map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-00facc4583"></a>L33 | 回调 | ↳ `battle.auras.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7e417c6967"></a>L37–67 | 函数 | `rate(run)` | ⚠️（代码已改，这段说明待核对）给战斗局面打分：敌人剩余生命、按 `forecast` 将受的伤害、状态和持续效果。 | → [`forecast`](02-backend.md#u-70ab54d9dc) [`alive`](02-backend.md#u-e5bf216704) [`stacks`](02-backend.md#u-264233ce65) [`threat`](#u-58cb1aa202) [`aurasWorth`](#u-ecced312c0) [`mechsOf`](02-backend.md#u-61917ae409) …+1<br>← [`settled`](#u-c300184260) [`fightAction`](#u-3a37eccd78) |
| <a id="u-493bdb2a6f"></a>L62 | 回调 | ↳ `mechsOf(run).reduce(fn) callback(sum, mech)` | （内联小回调） |  |
| <a id="u-240bb1dfc2"></a>L64 | 回调 | ↳ `alive(battle).reduce(fn) callback(sum, enemy)` | （内联小回调） |  |
| <a id="u-32d4aed35a"></a>L65 | 回调 | ↳ `battle.hand.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-e770086dff"></a>L70–74 | 函数 | `handWorth(run, card)` | （待补） | → [`face`](02-backend.md#u-5485952239)<br>← [`worth`](#u-a8f42bb052) [`askAction`](#u-30cf465e9a) |
| <a id="u-0bf8d58328"></a>L77–92 | 函数 | `quickPick(run)` | （待补） | → [`mechsOf`](02-backend.md#u-61917ae409) [`askRange`](02-backend.md#u-359ad6b569) [`isNimble`](02-backend.md#u-6e860cac0a) [`worth`](#u-a8f42bb052)<br>← [`settled`](#u-c300184260) [`askAction`](#u-30cf465e9a) [`playTurn`](#u-d547b08e09) |
| <a id="u-2c8e776f1d"></a>L80 | 回调 | ↳ `mechsOf(run).find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a8f42bb052"></a>L83 | 函数 | ↳ `worth(card)` | （待补） | → [`handWorth`](#u-e770086dff)<br>← [`quickPick`](#u-0bf8d58328) |
| <a id="u-ee2200da24"></a>L86 | 回调 | ↳ `list.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-cf482d792d"></a>L87 | 回调 | ↳ `list.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-86ea320f53"></a>L88 | 回调 | ↳ `list.slice(0, Math.max(min, Math.min(max, want))).map(fn) c…(card)` | （内联小回调） |  |
| <a id="u-9f583fee85"></a>L90 | 回调 | ↳ `list.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-ef2c665540"></a>L91 | 回调 | ↳ `list.slice(0, max).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-c300184260"></a>L95–98 | 函数 | `settled(run)` | （待补） | → [`pickCards`](02-backend.md#u-13e656e0da) [`quickPick`](#u-0bf8d58328) [`rate`](#u-7e417c6967)<br>← [`askAction`](#u-30cf465e9a) [`fightAction`](#u-3a37eccd78) |
| <a id="u-30cf465e9a"></a>L101–111 | 函数 | `askAction(run)` | （待补） | → [`quickPick`](#u-0bf8d58328) [`askRange`](02-backend.md#u-359ad6b569) [`forkBattle`](02-backend.md#u-cdbd890670) [`pickCards`](02-backend.md#u-13e656e0da) [`settled`](#u-c300184260) [`handWorth`](#u-e770086dff)<br>← [`fightAction`](#u-3a37eccd78) |
| <a id="u-9babaad8b1"></a>L105–109 | 回调 | ↳ `run.battle.hand.map(fn) callback(card)` | （待补） |  |
| <a id="u-86962c6441"></a>L110 | 回调 | ↳ `options.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-3a37eccd78"></a>L113–133 | 函数 | `fightAction(run)` | ⚠️（代码已改，这段说明待核对）把每张能打的牌和目标都试一遍，选得分最高的，没有更好的就结束回合。 | → [`askAction`](#u-30cf465e9a) [`rate`](#u-7e417c6967) [`face`](02-backend.md#u-5485952239) [`alive`](02-backend.md#u-e5bf216704) [`forkBattle`](02-backend.md#u-cdbd890670) [`playCard`](02-backend.md#u-b6ff5a5e45) …+1<br>← [`nextAction`](#u-e2653483d4) |
| <a id="u-25e3eefd84"></a>L122 | 回调 | ↳ `alive(run.battle).map(fn) callback(enemy)` | （内联小回调） |  |
| <a id="u-71137a9915"></a>L135–149 | 函数 | `moveAction(run, random)` | ⚠️（代码已改，这段说明待核对）按生命和补给选下一个节点。 | → [`nextNodes`](02-backend.md#u-8deae00fe0) [`score`](#u-c8396fea1c)<br>← [`nextAction`](#u-e2653483d4) |
| <a id="u-9793608242"></a>L146 | 回调 | ↳ `nextNodes(run.map).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-b553877bc3"></a>L146 | 回调 | 　↳ `run.map.nodes.find(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c8396fea1c"></a>L147 | 函数 | ↳ `score(node)` | 节点的偏好分，带一点随机。 | ← [`moveAction`](#u-71137a9915) |
| <a id="u-0e97d69a45"></a>L148 | 回调 | ↳ `options.map(fn) callback(node)` | （内联小回调） |  |
| <a id="u-7d23934de7"></a>L148 | 回调 | ↳ `options.map((node) => [score(node), node.id]).sort(fn) call…(a, b)` | （内联小回调） |  |
| <a id="u-c109aa0e90"></a>L151 | 函数 | `tierOf(id)` | （待补） | ← [`rare`](#u-2c7f9b56b4) [`cardWorth`](#u-7d4b389cd4) [`shopAction`](#u-8bade3c1b4) [`worth`](#u-7b46d216fc) |
| <a id="u-2c7f9b56b4"></a>L152 | 函数 | `rare(id)` | ⚠️（代码已改，这段说明待核对）是否稀有牌或专属牌。 | → [`tierOf`](#u-c109aa0e90)<br>← [`shopAction`](#u-8bade3c1b4) [`installAction`](#u-17a8e2844f) |
| <a id="u-299f9a9303"></a>L153 | 函数 | `defends(id)` | 牌是否给护盾。 | ← [`cardWorth`](#u-7d4b389cd4) |
| <a id="u-704eaa93e7"></a>L153 | 回调 | ↳ `CARDS.get(id).fx.some(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7d4b389cd4"></a>L156–159 | 函数 | `cardWorth(run, card)` | ⚠️（代码已改，这段说明待核对）牌值不值得拿：稀有、精修、防守比例和牌组大小。 | → [`defends`](#u-299f9a9303) [`tierOf`](#u-c109aa0e90)<br>← [`rewardAction`](#u-5be53ba12d) |
| <a id="u-1cb4db2bac"></a>L157 | 回调 | ↳ `run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-5be53ba12d"></a>L161–165 | 函数 | `rewardAction(run, random)` | 处理战斗奖励：随机拿首领收藏品，选最值得的牌。 | → [`cardWorth`](#u-7d4b389cd4)<br>← [`nextAction`](#u-e2653483d4) |
| <a id="u-1181375892"></a>L163 | 回调 | ↳ `run.reward.cards.map(fn) callback(card, index)` | （内联小回调） |  |
| <a id="u-27dea7eb42"></a>L163 | 回调 | ↳ `run.reward.cards.map((card, index) => ({ index, worth: card…(a, b)` | （内联小回调） |  |
| <a id="u-8bade3c1b4"></a>L167–182 | 函数 | `shopAction(run)` | ⚠️（代码已改，这段说明待核对）先买收藏品，再买稀有牌，最后删杂音。 | → [`sellable`](02-backend.md#u-f789c7ab24) [`tierOf`](#u-c109aa0e90) [`priceOf`](02-backend.md#u-c4c018a923) [`rare`](#u-2c7f9b56b4) [`refreshes`](02-backend.md#u-f4904860a5) [`removePrice`](02-backend.md#u-b7a9071cac)<br>← [`nextAction`](#u-e2653483d4) |
| <a id="u-fe3b860483"></a>L170 | 回调 | ↳ `run.deck.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0fa86fe35a"></a>L172 | 回调 | ↳ `relics.findIndex(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9600a5d34d"></a>L174 | 回调 | ↳ `cards.findIndex(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d66ef38b51"></a>L176 | 回调 | ↳ `chips.findIndex(fn) callback(item)` | （内联小回调） |  |
| <a id="u-a91470a2e5"></a>L179 | 回调 | ↳ `run.deck.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-294d052ce1"></a>L185–188 | 函数 | `bestToRefine(run)` | ⚠️（代码已改，这段说明待核对）挑最值得精修的牌。 | → [`worth`](#u-7b46d216fc)<br>← [`restAction`](#u-43521b2243) |
| <a id="u-7b46d216fc"></a>L186 | 函数 | ↳ `worth(card)` | （待补） | → [`tierOf`](#u-c109aa0e90)<br>← [`bestToRefine`](#u-294d052ce1) |
| <a id="u-bb40a9b281"></a>L187 | 回调 | ↳ `run.deck.filter(refinable).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-b88a6e0b20"></a>L190 | 函数 | `some(list, count, random)` | （待补） | ← [`roomAction`](#u-29fd181614) |
| <a id="u-c679133a5f"></a>L190 | 回调 | ↳ `[...list].sort(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-29fd181614"></a>L193–204 | 函数 | `roomAction(run, random)` | （待补） | → [`roomOptions`](02-backend.md#u-9cd9c7e4cf) [`some`](#u-b88a6e0b20)<br>← [`test('每个房间随机走 40 遍：都能走完离开，中途存取不影响，没翻开的不下发')`](#u-ab4fb198a6) [`nextAction`](#u-e2653483d4) |
| <a id="u-f841414b88"></a>L195 | 回调 | ↳ `roomOptions(run).filter(fn) callback(option)` | （内联小回调） |  |
| <a id="u-3e7fff7a6f"></a>L200 | 回调 | ↳ `(uids \|\| []).map(fn) callback(uid)` | （内联小回调） |  |
| <a id="u-914b66cf34"></a>L200 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-17a8e2844f"></a>L207–211 | 函数 | `installAction(run)` | （待补） | → [`chipFits`](02-backend.md#u-4f0b143d1f) [`rare`](#u-2c7f9b56b4)<br>← [`nextAction`](#u-e2653483d4) |
| <a id="u-72b37e4a55"></a>L209 | 回调 | ↳ `run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f921254e39"></a>L209 | 回调 | ↳ `run.deck.filter((item) => chipFits(item) && !item.chip).sor…(a, b)` | （内联小回调） |  |
| <a id="u-43521b2243"></a>L214–221 | 函数 | `restAction(run, random)` | （待补） | → [`bestToRefine`](#u-294d052ce1)<br>← [`nextAction`](#u-e2653483d4) |
| <a id="u-e2653483d4"></a>L223–233 | 函数 | `nextAction(run, random)` | ⚠️（代码已改，这段说明待核对）按当前画面决定下一步动作。 | → [`installAction`](#u-17a8e2844f) [`moveAction`](#u-71137a9915) [`fightAction`](#u-3a37eccd78) [`rewardAction`](#u-5be53ba12d) [`shopAction`](#u-8bade3c1b4) [`roomAction`](#u-29fd181614) …+1<br>← [`test('电脑玩家打整局，房间都接得上')`](#u-f9a3c1e02c) [`play`](#u-34cad15387) [`playRun`](#u-84b2cdc930) |

### `tools/expedition-loops.mjs` <a id="f-859036633c"></a>

> ⚠️（代码已改，这段说明待核对）找同一回合能无限打下去的牌组：薄牌组配上全部能抽牌、回费的收藏品，两种牌以内全查，更多种的随机抽查。

- 类型 js · 172 行 · 9,520 字节 · blob `f48e630d2d` · 解析：acorn (module) · 索引单元 72
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d)、[`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc)、[`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`app/expedition/engine/values.js`](02-backend.md#f-962c38c450)、[`test/expedition-fair.test.mjs`](#f-9186dd5698)、[`tools/expedition-bot.mjs`](#f-3e24959710)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ac35d048cb"></a>L7 | `node:child_process` | `fork` | 外部模块 |
| <a id="u-6d573ca82f"></a>L8 | `node:os` | `os` | 外部模块 |
| <a id="u-0f817abf8f"></a>L9 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-40ea5a8d4c"></a>L10 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-f3f562796e"></a>L11 | `../app/expedition/content/balance.js` | `PLAY_CAP` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-b4acbd510f"></a>L12 | `../app/expedition/content/cards.js` | `CARD_IDS, CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-f0bf0c39ce"></a>L13 | `../app/expedition/content/chips.js` | `CHIPS` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| <a id="u-55251e7113"></a>L14 | `../app/expedition/content/relics.js` | `RELICS` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-6415c6838b"></a>L15 | `../app/expedition/content/roster.js` | `OPERATORS` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| <a id="u-8e44fb5732"></a>L16 | `../app/expedition/engine/battle.js` | `blockedReason, needsTarget, pickCards, playCard, startBattle` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| <a id="u-28ee17f780"></a>L17 | `../app/expedition/engine/rng.js` | `random as nextRandom` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| <a id="u-30570c0441"></a>L18 | `../app/expedition/engine/run.js` | `createRun` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-54d2a69ca8"></a>L19 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| <a id="u-46632802c8"></a>L20 | `../app/expedition/engine/traits.js` | `costOf, face` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| <a id="u-85611fbf47"></a>L21 | `../app/expedition/engine/values.js` | `val` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| <a id="u-c53879bf84"></a>L22 | `./expedition-bot.mjs` | `quickPick` | [`tools/expedition-bot.mjs`](#f-3e24959710) |

**导出**：[`LOOP_RELICS`](#u-5ec7393023)、[`longestTurn`](#u-dad157f7b5)、[`SUSPECTS`](#u-44a6467eda)、[`findLoops`](#u-ab0552a668)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f83dd3e1ff"></a>L24 | const | `FUEL` | （待补） |  |
| <a id="u-aa9a60b6ee"></a>L25 | 函数 | `inner(fx)` | ⚠️（代码已改，这段说明待核对）取出持续效果里面的效果，其他效果原样返回。 |  |
| <a id="u-72898d67b6"></a>L26 | 函数 | `givesMore(list)` | ⚠️（代码已改，这段说明待核对）一串效果里有没有抽牌或回费。 | ← [`isFuel`](#u-1aec161b4f) [`LOOP_RELICS`](#u-5ec7393023) [`order`](#u-c911d54e24) |
| <a id="u-f067b5c1b2"></a>L26 | 回调 | ↳ `(list \|\| []).flatMap(inner).some(fn) callback(fx)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1aec161b4f"></a>L29 | 函数 | `isFuel(def)` | （待补） | → [`givesMore`](#u-72898d67b6) [`val`](02-backend.md#u-01b4c0de53)<br>← [`randomDeck`](#u-0045feddd4) |
| <a id="u-5ec7393023"></a>L32–34 | const | `LOOP_RELICS` | ⚠️（代码已改，这段说明待核对）能抽牌、回费的收藏品，试打时一次全带上。 | → [`givesMore`](#u-72898d67b6) |
| <a id="u-15135a5d86"></a>L33 | 回调 | ↳ `[...RELICS.values()] .filter(fn) callback({ mods = {}, triggers = [], needs })` | （内联小回调） |  |
| <a id="u-f759014b32"></a>L33 | 回调 | 　↳ `triggers.some(fn) callback({ fx })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2a725df112"></a>L34 | 回调 | ↳ `[...RELICS.values()] .filter(({ mods = {}, triggers = [], n…({ id })` | （内联小回调） |  |
| <a id="u-bb984de7c4"></a>L37 | const | `LOOP_CHIPS` | （待补） |  |
| <a id="u-c0bb939ae4"></a>L39 | const | `squads` | （待补） |  |
| <a id="u-1cf410413d"></a>L40–47 | 函数 | `blankRun(codes)` | （待补） | → [`memberOf`](02-backend.md#u-74bc9572d4) [`getCard`](02-backend.md#u-f490bffee4) [`createRun`](02-backend.md#u-83722b9186)<br>← [`longestTurn`](#u-dad157f7b5) |
| <a id="u-207c6b3f80"></a>L43 | 回调 | ↳ `codes.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-c911d54e24"></a>L50–53 | 函数 | `order(run, card)` | ⚠️（代码已改，这段说明待核对）出牌先后：先持续牌，再便宜的和能抽牌的。 | → [`face`](02-backend.md#u-5485952239) [`costOf`](02-backend.md#u-ac058e39b6) [`givesMore`](#u-72898d67b6)<br>← [`playTurn`](#u-d547b08e09) |
| <a id="u-dad157f7b5"></a>L56–78 | 函数 | `longestTurn(codes, deck, { limit = PLAY_CAP, before = 1 } = {})` | ⚠️（代码已改，这段说明待核对）用一副牌打一个回合，直到没牌可打或到达上限，返回打了几张、算不算循环。 | → [`blankRun`](#u-1cf410413d) [`keyOf`](#u-fbe4e0c9e5) [`startBattle`](02-backend.md#u-b335d49dee) [`playTurn`](#u-d547b08e09)<br>← [`test('保底：一回合最多洗回两次弃牌堆，打满次数也不再抽牌，各提示一次，下回合恢复')`](#u-3d511dcc36) [`check`](#u-87d9e8a9b4) |
| <a id="u-fbe4e0c9e5"></a>L58 | 函数 | ↳ `keyOf(id)` | （待补） | ← [`longestTurn`](#u-dad157f7b5) |
| <a id="u-b1c64fd909"></a>L58 | 回调 | 　↳ `run.squad.find(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e40ea462a2"></a>L59 | 回调 | ↳ `LOOP_RELICS.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-3ebcb6c7f7"></a>L60 | 回调 | ↳ `deck.map(fn) callback([id, up, chip], index)` | （内联小回调） |  |
| <a id="u-d547b08e09"></a>L80–92 | 函数 | `playTurn(run, limit)` | （待补） | → [`pickCards`](02-backend.md#u-13e656e0da) [`quickPick`](#u-0bf8d58328) [`order`](#u-c911d54e24) [`playCard`](02-backend.md#u-b6ff5a5e45) [`face`](02-backend.md#u-5485952239)<br>← [`longestTurn`](#u-dad157f7b5) |
| <a id="u-cb39faefe9"></a>L87 | 回调 | ↳ `battle.hand.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-92c94c2db5"></a>L87 | 回调 | ↳ `battle.hand.filter((item) => !blockedReason(run, item)).sor…(a, b)` | （内联小回调） |  |
| <a id="u-47e77d0165"></a>L94–97 | 函数 | `poolOf(codes)` | （待补） | ← [`randomDeck`](#u-0045feddd4) |
| <a id="u-ac91876409"></a>L94–97 | 回调 | ↳ `CARD_IDS.filter(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6b195d5061"></a>L96 | 回调 | 　↳ `def.link.every(fn) callback(code)` | （内联小回调） |  |
| <a id="u-0045feddd4"></a>L100–108 | 函数 | `randomDeck(random)` | （待补） | → [`int`](#u-590d17ee9e) [`poolOf`](#u-47e77d0165) [`isFuel`](#u-1aec161b4f) [`pick`](#u-653338b034)<br>← [`findLoops`](#u-ab0552a668) |
| <a id="u-590d17ee9e"></a>L101 | 函数 | ↳ `int(max)` | 取一个小于上限的随机整数。 | ← [`randomDeck`](#u-0045feddd4) [`pick`](#u-653338b034) |
| <a id="u-653338b034"></a>L102 | 函数 | ↳ `pick(list)` | ⚠️（代码已改，这段说明待核对）从列表里随机取一项。 | → [`int`](#u-590d17ee9e)<br>← [`randomDeck`](#u-0045feddd4) |
| <a id="u-0b5a0b3080"></a>L103 | 回调 | ↳ `[...OPERATORS.keys()].sort(fn) callback()` | （内联小回调） |  |
| <a id="u-8b26a0ef47"></a>L105 | 回调 | ↳ `pool.filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-be43e1ea7c"></a>L106 | 回调 | ↳ `Array.from({ length: 3 + int(4) }) callback()` | （内联小回调） |  |
| <a id="u-d50ba30121"></a>L107 | 回调 | ↳ `Array.from({ length: 5 + int(5) }) callback()` | （内联小回调） |  |
| <a id="u-44a6467eda"></a>L111–121 | const | `SUSPECTS` | （待补） |  |
| <a id="u-854185a594"></a>L123–130 | 函数 | `nameOf(codes, deck)` | ⚠️（代码已改，这段说明待核对）把一副牌写成“牌名×张数”。 | ← [`check`](#u-87d9e8a9b4) |
| <a id="u-86ff3ec718"></a>L129 | 回调 | ↳ `[...counts].map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-ab0552a668"></a>L133–149 | 函数 | `findLoops({ seed = 1, extra = 1000 } = {})` | ⚠️（代码已改，这段说明待核对）查一遍搭配，返回查了多少副、打不完的和最长的一回合；可以只查其中一份。 | → [`check`](#u-87d9e8a9b4) [`randomDeck`](#u-0045feddd4) [`random`](02-backend.md#u-ef65407275)<br>← [`test('循环：点名的危险搭配和随机薄牌组，加上所有抽牌、回费的收藏品，同一回合也打得完')`](#u-e94eebbb6e) [`if (process.argv[2] === '--child')`](#u-9fe3f44c29) |
| <a id="u-87d9e8a9b4"></a>L135–140 | 函数 | ↳ `check(codes, deck)` | ⚠️（代码已改，这段说明待核对）试打一副牌并记进结果。 | → [`longestTurn`](#u-dad157f7b5) [`nameOf`](#u-854185a594)<br>← [`findLoops`](#u-ab0552a668) |
| <a id="u-e9501241ca"></a>L141 | 回调 | ↳ `ids.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-b0ddc20438"></a>L142 | 回调 | ↳ `Array.from({ length: 5 }) callback()` | （内联小回调） |  |
| <a id="u-6b5e431f7c"></a>L145 | 回调 | ↳ `randomDeck(fn) callback()` | （内联小回调） |  |
| <a id="u-673acd148a"></a>L151–168 | 函数 | `async main()` | ⚠️（代码已改，这段说明待核对）分给几个子进程查，再汇总输出。 | ← [`if (process.argv[2] === '--child')`](#u-9fe3f44c29) |
| <a id="u-87460213e2"></a>L154–159 | 回调 | ↳ `Array.from({ length: parts }) callback(_, part)` | ⚠️（代码已改，这段说明待核对）启动一个子进程查其中一份，出错就拒绝。 |  |
| <a id="u-6bed12418e"></a>L154–159 | 回调 | 　↳ `Promise(fn) callback(resolve, reject)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dcfc7c1148"></a>L157 | 回调 | 　　↳ `child.once('exit') callback(code)` | （内联小回调） |  |
| <a id="u-64c88c7697"></a>L160 | 回调 | ↳ `results.flatMap(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3da97b2040"></a>L161 | 回调 | ↳ `results.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-6266857cfc"></a>L162 | 回调 | ↳ `LOOP_RELICS.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-5015031974"></a>L163 | 回调 | ↳ `results.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-a795763dee"></a>L165 | 回调 | ↳ `loops.flatMap(fn) callback(deck)` | （内联小回调） |  |
| <a id="u-219863fc43"></a>L165 | 回调 | 　↳ `deck.split(' ').slice(1).map(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2a61ccb3d7"></a>L166 | 回调 | ↳ `[...involved].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-3a78f70d0c"></a>L166 | 回调 | ↳ `[...involved].sort((a, b) => b[1] - a[1]).map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-57f5f025fe"></a>L167 | 回调 | ↳ `loops.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-9fe3f44c29"></a>L170–172 | 语句 | `if (process.argv[2] === '--child')` | 子进程模式只查分到的一份；直接运行时进入 `main`。 | → [`findLoops`](#u-ab0552a668) [`main`](#u-673acd148a) |
| <a id="u-882deb0350"></a>L171 | 回调 | ↳ `process.once('message') callback(job)` | （内联小回调） |  |
| <a id="u-6b9059fc18"></a>L171 | 回调 | 　↳ `process.send(findLoops(job)) callback()` | （与所在语句同范围，说明见其上级） |  |

### `tools/expedition-sim.mjs` <a id="f-a5cb5674d9"></a>

> ⚠️（代码已改，这段说明待核对）平衡模拟脚本：低中高三种队伍各跑几百局，统计通关率、每样东西的贡献，也能逐张比较专属牌、逐件比较收藏品。

- 类型 js · 278 行 · 14,919 字节 · blob `9a2019fcbf` · 解析：acorn (module) · 索引单元 107
- 被引用：[`README.md`](#f-8ec9a00bfd)、[`tools/expedition-bot.mjs`](#f-3e24959710)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef)、[`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102)、[`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc)、[`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21)、[`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19)、[`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d)、[`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962)、[`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037)、[`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3)、[`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600)、[`tools/expedition-bot.mjs`](#f-3e24959710)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bcf167b425"></a>L12 | `node:child_process` | `fork` | 外部模块 |
| <a id="u-23b6436dc4"></a>L13 | `node:os` | `os` | 外部模块 |
| <a id="u-8c312fb065"></a>L14 | `node:url` | `fileURLToPath` | 外部模块 |
| <a id="u-5ddeb90a47"></a>L15 | `../app/catalog.js` | `getCard` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| <a id="u-b2e9b15899"></a>L16 | `../app/expedition/content/balance.js` | `ACT_ATTACK, ACT_HP` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| <a id="u-01a1498453"></a>L17 | `../app/expedition/content/bands.js` | `BANDS` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| <a id="u-8bc60eaba9"></a>L18 | `../app/expedition/content/chips.js` | `CHIPS` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| <a id="u-e53afc613f"></a>L19 | `../app/expedition/content/cards.js` | `CARDS` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| <a id="u-718e3311e2"></a>L20 | `../app/expedition/content/relics.js` | `BOSS_RELICS, NORMAL_RELICS, RELICS, suitsSquad` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| <a id="u-22c70c432d"></a>L21 | `../app/expedition/content/roster.js` | `OPERATORS` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| <a id="u-1a608c34cf"></a>L22 | `../app/expedition/engine/loot.js` | `gainRelic` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| <a id="u-a17a8f2b2e"></a>L23 | `../app/expedition/engine/run.js` | `createRun, perform` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| <a id="u-465e18e57c"></a>L24 | `../app/expedition/engine/squad.js` | `memberOf` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| <a id="u-db5092a197"></a>L25 | `../app/expedition/engine/traits.js` | `costOf, face` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| <a id="u-f1fe460ccf"></a>L26 | `./expedition-bot.mjs` | `nextAction` | [`tools/expedition-bot.mjs`](#f-3e24959710) |

**导出**：[`squadOf`](#u-72d9f8f3c8)、[`playRun`](#u-84b2cdc930)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-15ac19ae78"></a>L28 | const | `TIERS` 键：`new` `mid` `high` | ⚠️（代码已改，这段说明待核对）三种队伍的选人条件和队外干员数量。 |  |
| <a id="u-3a11427da3"></a>L31 | const | `STEP_LIMIT` | ⚠️（代码已改，这段说明待核对）一局最多多少步，超过视为死循环。 |  |
| <a id="u-9d0ba5ed21"></a>L33–39 | 函数 | `sampler(seed)` | 模拟用的可复现随机源，与局内种子分开。 | ← [`playRun`](#u-84b2cdc930) |
| <a id="u-600005dd22"></a>L35–38 | 回调 | ↳ `(returned fn)()` | 推进随机源，返回 0 到 1 的数。 |  |
| <a id="u-09d654618e"></a>L41 | const | `BASE` | （待补） |  |
| <a id="u-118b08b086"></a>L43–45 | 函数 | `scaleFoes(times)` | （待补） | ← [`playRun`](#u-84b2cdc930) |
| <a id="u-afc04f41d1"></a>L44 | 回调 | ↳ `[ACT_HP, ACT_ATTACK].forEach(fn) callback(list, i)` | （内联小回调） |  |
| <a id="u-bdd8e8a981"></a>L44 | 回调 | 　↳ `BASE[i].forEach(fn) callback(n, act)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-72d9f8f3c8"></a>L47–50 | 函数 | `squadOf(codes, tier = 'mid')` | （待补） | → [`memberOf`](02-backend.md#u-74bc9572d4) [`getCard`](02-backend.md#u-f490bffee4)<br>← [`playRun`](#u-84b2cdc930) |
| <a id="u-538a9ec2a8"></a>L49 | 回调 | ↳ `codes.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-a659217fbe"></a>L52–56 | 函数 | `count(table, id, field)` | （待补） | ← [`offers`](#u-804ab6055a) [`track`](#u-cf68492e02) |
| <a id="u-c44bae9113"></a>L59–63 | 函数 | `idOf(run, uid)` | （待补） | ← [`track`](#u-cf68492e02) |
| <a id="u-6e4348289a"></a>L62 | 回调 | ↳ `[...piles, run.deck].flat().find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-decd474a3e"></a>L66–75 | 函数 | `sprinkled(run, count, random)` | （待补） | → [`suitsSquad`](02-backend.md#u-507a4ba1c9) [`gainRelic`](02-backend.md#u-181f7b0b3d)<br>← [`playRun`](#u-84b2cdc930) |
| <a id="u-40135b1797"></a>L67 | 回调 | ↳ `[...NORMAL_RELICS, ...BOSS_RELICS].filter(fn) callback(id)` | （内联小回调） |  |
| <a id="u-804ab6055a"></a>L78–84 | 函数 | `offers(run, action, tally)` | （待补） | → [`count`](#u-a659217fbe)<br>← [`playRun`](#u-84b2cdc930) |
| <a id="u-272eda0d2e"></a>L80–83 | 回调 | ↳ `run.reward.cards.forEach(fn) callback(card, index)` | （待补） |  |
| <a id="u-cf68492e02"></a>L87–98 | 函数 | `track(run, action, events, tally)` | （待补） | → [`count`](#u-a659217fbe) [`idOf`](#u-c44bae9113)<br>← [`playRun`](#u-84b2cdc930) |
| <a id="u-84b2cdc930"></a>L100–139 | 函数 | `playRun(codes, tier, depth, seed, band = '', { bare = false, give = [], foes = 1, sprinkle = 0 } = {})` | ⚠️（代码已改，这段说明待核对）让电脑玩家打完一局，可指定必带的干员或开局就有的收藏品；返回结果和进第二层时的牌与收藏品。 | → [`scaleFoes`](#u-118b08b086) [`sampler`](#u-9d0ba5ed21) [`createRun`](02-backend.md#u-83722b9186) [`squadOf`](#u-72d9f8f3c8) [`gainRelic`](02-backend.md#u-181f7b0b3d) [`sprinkled`](#u-decd474a3e) …+6<br>← [`if (process.argv[2] === '--child')`](#u-688dea32b6) |
| <a id="u-6e2b3c1021"></a>L124 | 回调 | ↳ `battle.hand.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-d336e1a0d9"></a>L131 | 回调 | ↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-31b4769edb"></a>L138 | 回调 | ↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3281f23106"></a>L138 | 回调 | ↳ `run.relics.map(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-2f7b4ec51d"></a>L141 | 函数 | `percent(part, all)` | ⚠️（代码已改，这段说明待核对）格式化百分比。 | ← [`lineOf`](#u-d682d9a786) [`reportUse`](#u-c96635148d) [`main`](#u-89ddee9a43) |
| <a id="u-1c2a031320"></a>L142 | 函数 | `won(item)` | （待补） | ← [`lineOf`](#u-d682d9a786) [`reportItems`](#u-cca48b4819) |
| <a id="u-1971854139"></a>L143 | 函数 | `sum(list, pick)` | （待补） | ← [`lineOf`](#u-d682d9a786) [`tally`](#u-f63729605b) [`mean`](#u-e08b88dffc) [`reportSources`](#u-50f48d0d0a) [`main`](#u-89ddee9a43) |
| <a id="u-9e0a1f1f49"></a>L143 | 回调 | ↳ `list.reduce(fn) callback(total, item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d682d9a786"></a>L145–158 | 函数 | `lineOf(name, list)` | （待补） | → [`percent`](#u-2f7b4ec51d) [`won`](#u-1c2a031320) [`tally`](#u-f63729605b) [`sum`](#u-1971854139) [`mean`](#u-e08b88dffc)<br>← [`main`](#u-89ddee9a43) |
| <a id="u-b421dddb61"></a>L146 | 回调 | ↳ `[1, 2, 3].map(fn) callback(act)` | （内联小回调） |  |
| <a id="u-2c24b4db78"></a>L146 | 回调 | 　↳ `list.filter(fn) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f63729605b"></a>L147 | 函数 | ↳ `tally(field)` | （待补） | → [`sum`](#u-1971854139)<br>← [`lineOf`](#u-d682d9a786) |
| <a id="u-62a610d3a9"></a>L147 | 回调 | 　↳ `sum(list) callback(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e08b88dffc"></a>L149–152 | 函数 | ↳ `mean(kind)` | ⚠️（代码已改，这段说明待核对）某个字段的平均值。 | → [`sum`](#u-1971854139)<br>← [`lineOf`](#u-d682d9a786) |
| <a id="u-85ec2a7c5d"></a>L150 | 回调 | 　↳ `list.flatMap(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f493aacaa9"></a>L150 | 回调 | 　↳ `list.flatMap((item) => item.fights).filter(fn) callback(fight)` | （内联小回调） |  |
| <a id="u-71991aeff8"></a>L151 | 回调 | 　↳ `sum(all) callback(fight)` | （内联小回调） |  |
| <a id="u-8315c186e5"></a>L154 | 回调 | ↳ `list.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7b2e30e1a2"></a>L156 | 回调 | ↳ `sum(winners) callback(item)` | （内联小回调） |  |
| <a id="u-5a4cd9fa84"></a>L157 | 回调 | ↳ `sum(list) callback(item)` | （内联小回调） |  |
| <a id="u-cca48b4819"></a>L161–177 | 函数 | `reportItems(results, field, names)` | ⚠️（代码已改，这段说明待核对）输出每件收藏品和每张牌相对平均通关率的差。 | → [`won`](#u-1c2a031320)<br>← [`main`](#u-89ddee9a43) |
| <a id="u-726d687d52"></a>L162 | 回调 | ↳ `results.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-631b1a5c69"></a>L162 | 回调 | ↳ `Map.groupBy(results.filter((item) => field === 'ext…) callb…(item)` | （内联小回调） |  |
| <a id="u-2170313451"></a>L175 | 回调 | ↳ `[...stats].map(fn) callback([id, { n, lift }])` | （内联小回调） |  |
| <a id="u-23c5da7128"></a>L175 | 回调 | ↳ `[...stats].map(([id, { n, lift }]) => ({ id, n, lift: (100 …(row)` | （内联小回调） |  |
| <a id="u-af0f7abe63"></a>L175 | 回调 | ↳ `[...stats].map(([id, { n, lift }]) => ({ id, n, lift: (100 …(a, b)` | （内联小回调） |  |
| <a id="u-e7cae90a77"></a>L176 | 回调 | ↳ `rows.map(fn) callback({ id, n, lift })` | （内联小回调） |  |
| <a id="u-c96635148d"></a>L180–194 | 函数 | `reportUse(results)` | （待补） | → [`percent`](#u-2f7b4ec51d)<br>← [`main`](#u-89ddee9a43) |
| <a id="u-28d07161b1"></a>L188 | 回调 | ↳ `Object.entries(total).filter(fn) callback([id])` | （内联小回调） |  |
| <a id="u-74795de5d1"></a>L189 | 回调 | ↳ `Map.groupBy(rows) callback([id])` | （内联小回调） |  |
| <a id="u-6a507ae80e"></a>L190 | 回调 | ↳ `list.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-84ed360767"></a>L191 | 回调 | ↳ `lines.map(fn) callback([id, use])` | （内联小回调） |  |
| <a id="u-50f48d0d0a"></a>L197–203 | 函数 | `reportSources(results)` | （待补） | → [`sum`](#u-1971854139)<br>← [`main`](#u-89ddee9a43) |
| <a id="u-1ffe830413"></a>L200 | 回调 | ↳ `Object.entries(total).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-7c9497b466"></a>L200 | 回调 | ↳ `Object.entries(total).sort((a, b) => b[1] - a[1]).map(fn) c…([from, n])` | （内联小回调） |  |
| <a id="u-bcd1d34246"></a>L201 | 回调 | ↳ `results.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-196e9591c6"></a>L202 | 回调 | ↳ `sum(bags) callback(item)` | （内联小回调） |  |
| <a id="u-bad2cbd688"></a>L206–215 | 函数 | `async runAll(jobs, procs)` | ⚠️（代码已改，这段说明待核对）把任务分给几个子进程跑。 | ← [`main`](#u-89ddee9a43) |
| <a id="u-050ad063ad"></a>L207 | 回调 | ↳ `Array.from({ length: procs }) callback(_, i)` | （内联小回调） |  |
| <a id="u-2412f0375c"></a>L207 | 回调 | 　↳ `jobs.filter(fn) callback(job, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-005b7a528f"></a>L208–213 | 回调 | ↳ `parts.map(fn) callback(part)` | 启动一个子进程跑一份任务，出错就拒绝。 |  |
| <a id="u-65186a9927"></a>L208–213 | 回调 | 　↳ `Promise(fn) callback(resolve, reject)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d17b952a5d"></a>L211 | 回调 | 　　↳ `child.once('exit') callback(code)` | （内联小回调） |  |
| <a id="u-ca19eeee4c"></a>L217–220 | 函数 | `combos(list, size, from = 0)` | （待补） | ← [`main`](#u-89ddee9a43) |
| <a id="u-986bdfce7a"></a>L219 | 回调 | ↳ `list.slice(from).flatMap(fn) callback(item, index)` | （内联小回调） |  |
| <a id="u-23f865c367"></a>L219 | 回调 | 　↳ `combos(list, size - 1, from + index + 1).map(fn) callback(rest)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-89ddee9a43"></a>L222–272 | 函数 | `async main()` | ⚠️（代码已改，这段说明待核对）解析参数、分配任务并输出报告；可以只跑指定的队伍、干员或收藏品，比较收藏品时也能换队伍档次。 | → [`option`](#u-d08ebe2b0f) [`combos`](#u-ca19eeee4c) [`runAll`](#u-bad2cbd688) [`lineOf`](#u-d682d9a786) [`reportSources`](#u-50f48d0d0a) [`percent`](#u-2f7b4ec51d) …+3<br>← [`if (process.argv[2] === '--child')`](#u-688dea32b6) |
| <a id="u-d08ebe2b0f"></a>L224 | 函数 | ↳ `option(name, fallback)` | （待补） | ← [`main`](#u-89ddee9a43) |
| <a id="u-687665f89c"></a>L224 | 回调 | 　↳ `args.find(fn) callback(arg)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f1401c01a6"></a>L225 | 回调 | ↳ `args.find(fn) callback(arg)` | （内联小回调） |  |
| <a id="u-e764bf31f9"></a>L228 | 回调 | ↳ `named.split('/').map(fn) callback(team)` | （内联小回调） |  |
| <a id="u-6e54d7676a"></a>L228 | 回调 | ↳ `sizes.flatMap(fn) callback(size)` | （内联小回调） |  |
| <a id="u-5246fd62d1"></a>L236–238 | 回调 | ↳ `depths.flatMap(fn) callback(depth)` | （待补） |  |
| <a id="u-ee3e244c52"></a>L236–238 | 回调 | 　↳ `teams.flatMap(fn) callback(team)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1c706fdbfa"></a>L236–238 | 回调 | 　　↳ `bands.flatMap(fn) callback(band)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1400b66222"></a>L237 | 回调 | 　　　↳ `Array.from({ length: count }) callback(_, i)` | （内联小回调） |  |
| <a id="u-b0f29eccac"></a>L239 | 回调 | ↳ `jobs.map(fn) callback(job)` | （内联小回调） |  |
| <a id="u-0829ecb6bf"></a>L241 | 回调 | ↳ `all.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9668336596"></a>L242 | 回调 | ↳ `all.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3b3422c46f"></a>L244 | 回调 | ↳ `endless.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d0c8a9455f"></a>L248 | 回调 | ↳ `results.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-bf967e759b"></a>L250 | 回调 | ↳ `Map.groupBy(here) callback(item)` | （内联小回调） |  |
| <a id="u-cc35920d9e"></a>L251 | 回调 | ↳ `Map.groupBy(here) callback(item)` | （内联小回调） |  |
| <a id="u-f81c9830b3"></a>L255 | 回调 | ↳ `all.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-94f634ca92"></a>L255 | 回调 | ↳ `Map.groupBy(all.filter((item) => item.bare)) callback(item)` | （内联小回调） |  |
| <a id="u-04bc1d555a"></a>L256 | 回调 | ↳ `all.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-47e4a5445d"></a>L260 | 回调 | ↳ `Map.groupBy(results) callback(item)` | （内联小回调） |  |
| <a id="u-ad33b2b7fc"></a>L261 | 回调 | ↳ `list.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ad83489a21"></a>L261 | 回调 | ↳ `sum(list) callback(item)` | （内联小回调） |  |
| <a id="u-688dea32b6"></a>L274–278 | 语句 | `if (process.argv[2] === '--child')` | 子进程模式只跑分到的局；直接运行时进入 `main`。 | → [`playRun`](#u-84b2cdc930) [`main`](#u-89ddee9a43) |
| <a id="u-11cc858c5b"></a>L275–277 | 回调 | ↳ `process.once('message') callback(jobs)` | 收到任务后逐局跑完，把结果发回再退出。 |  |
| <a id="u-6a99d31c46"></a>L276 | 回调 | 　↳ `jobs.map(fn) callback(job)` | （内联小回调） |  |
| <a id="u-652a5d92ac"></a>L276 | 回调 | 　↳ `process.send(jobs.map((job) => playRun(...job))) callback()` | （内联小回调） |  |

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

