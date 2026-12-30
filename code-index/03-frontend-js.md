# 前端脚本

`public/_v024/minigames/pass/` 下的 JavaScript。表格说明：「位置」是源文件中的行范围；名称前的 `↳` 表示嵌套在上一级条目内部；「调用 → / 被调用 ←」按名字解析，仅供导航。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](#f-c21d574608) | 1,927 | 262 | 「缘缘庄通行证」抽卡小游戏的前端主脚本（ES module），由 `public/_v024/minigames/pass/index.html` 末尾的 `<script ty… |
| [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) | 25 | 4 | 头像组件：有上传就用图片，否则显示一个字，没有名字时显示徽记。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit… |
| [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) | 602 | 70 | 包装盒的印刷面，全部用 canvas 现画。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒墙图和 `raysUrl`，以及给 `car… |
| [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) | 83 | 15 | 卡面右上角的品质标：`badgeArt` 按官方星级画几颗星、圆角框和底板，大小和位置照印在卡面上的来、颜色更亮，单独一层，由 `pass-letters.js` 的着色器做成立… |
| [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) | 59 | 15 | 卡面图：把图铺成 700×1400 的画布（`spread`、`readFace`、`readBitmap`，`fetchEarly` 提前取图），读卡的正面（`passFron… |
| [`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1) | 221 | 25 | 把成品卡面拆开：去掉文字栏，抹掉印的字、星星和卡顶左侧的小字，画面铺到卡底。`passLayers` 给所有的卡用，要前后错开的再分成立绘、底、边框和深度图几层；`wholeFa… |
| [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) | 327 | 60 | 通行证检视器：仓库、图鉴、抽卡结果和公开展示页共用。先弹出一张带扫光的垫图，检视舞台 `pass-inspect.js` 和备贴图的 `pass-press.js` 在后台备好后… |
| [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) | 200 | 20 | 卡面上的字：`splitBar` 从成品卡面上拆出原字，`typeset` 用字体在 `FINE` 倍大的画布上重新排一遍（卡底的放大，卡顶和左侧的照原样），按 `GROUPS`… |
| [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) | 28 | 1 | 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showca… |
| [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) | 57 | 6 | 抽卡页待机盒子的脚本（ES module），导出 `createDrawStage`，由 `app.js` 在 `boot()` 中用 `#drawBox` 创建。先垫一张 `b… |
| [`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409) | 90 | 33 | 九宫对弈的入口：四个页面的切换和点击分发，取大厅数据，第一次来先走引导。 |
| [`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea) | 115 | 29 | 擂台页：积分海报、上赛季奖励、三位对手和自己的守阵。 |
| [`public/_v024/minigames/pass/duel/js/auto-deck.js`](#f-713ad0bbfb) | 59 | 22 | 自动组牌：在费用内挑五位不同干员，总点数高且四个方向都有大数。纯计算，测试直接引用。 |
| [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) | 80 | 23 | 对弈前端的数据：牌表、干员资料、大厅内容、拥有的卡，以及记在本机的小事。 |
| [`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6) | 270 | 70 | 牌组页：三套牌切换、五个位置、费用条、筛选排序、自动组牌、守阵；凑满五张自动保存。 |
| [`public/_v024/minigames/pass/duel/js/home.js`](#f-c0bf814b64) | 89 | 27 | 对局首页：没下完的一局、主位海报（新玩家是下一位守擂人，之后是今日对局）和四章守擂人。 |
| [`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30) | 95 | 20 | 第一次进来的引导：一盘摆好的残局，三步下完，不连服务器。 |
| [`public/_v024/minigames/pass/duel/js/manual.js`](#f-bcf8614c43) | 155 | 29 | 规则弹层：每条规约配一块小棋盘，循环演示；电脑上多一段键盘说明。 |
| [`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f) | 335 | 65 | 一局对弈的流程：选牌预览、本地先演、发请求、演对手、校准、重试、认输和收尾。 |
| [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) | 52 | 14 | 一张牌的 HTML 和就地更新，手牌、棋子、牌组、头像和地形小棋盘共用。 |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](#f-56e8f587ec) | 154 | 19 | 对局的操作：点选、拖动、悬停预览和键盘，只判断意图，由 `match.js` 决定能不能做。 |
| [`public/_v024/minigames/pass/duel/js/rank.js`](#f-4c0cbca9ca) | 61 | 12 | 榜单页：本周前 50 名，自己那一行贴在底部。 |
| [`public/_v024/minigames/pass/duel/js/result.js`](#f-9e889e49ae) | 81 | 14 | 结算画面：胜负大字、比分、怎么赢的、台词、到账和去向按钮。 |
| [`public/_v024/minigames/pass/duel/js/rules.js`](#f-19d99fa81a) | 97 | 28 | 棋盘规则的前端版：预览和先演自己那一步用，结果和 `app/duel/rules.js` 一致。 |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](#f-9bea383265) | 141 | 23 | 对局里的动画：发牌、落子、翻面、大字、比分拉锯和点数跳动，只动 transform、scale 和 opacity。 |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f) | 104 | 23 | 对局画面的静态部分：骨架、手牌、棋盘、比分、提示条和按局面校准。 |
| [`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923) | 174 | 46 | 开打前的弹层，以及开局、接着下、下完以后的去处和给新玩家的指引。 |
| [`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c) | 201 | 56 | 远征页面的入口：管大厅、编队、局内之间的切换、返回键、发动作，以及进来和回来时的刷新。 |
| [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) | 38 | 12 | 干员图片的地址、三层首领名单和图片加载缓存。 |
| [`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653) | 102 | 30 |  |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e) | 389 | 76 | 战斗画面：搭起各部分，处理点击、键盘和选牌，发动作并按服务器局面校准。 |
| [`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5) | 130 | 35 | 战斗里我方血条、费用、牌堆和结束回合按钮的画法和小动画。 |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379) | 90 | 37 |  |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1) | 130 | 50 |  |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f) | 119 | 47 |  |
| [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](#f-88f7668cdd) | 63 | 30 |  |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f) | 23 | 11 |  |
| [`public/_v024/minigames/pass/expedition/js/card-focus.js`](#f-8a59327135) | 70 | 4 |  |
| [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) | 51 | 15 | 牌面的 HTML，手牌、奖励、货架和图录共用。 |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868) | 255 | 60 |  |
| [`public/_v024/minigames/pass/expedition/js/chest.js`](#f-24c8738661) | 10 | 4 |  |
| [`public/_v024/minigames/pass/expedition/js/coach.js`](#f-30b7069384) | 47 | 8 | 第一场战斗的四步引导，每台设备只出现一次。 |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e) | 221 | 76 |  |
| [`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e) | 187 | 54 |  |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](#f-06758d865a) | 43 | 13 |  |
| [`public/_v024/minigames/pass/expedition/js/field-art.js`](#f-bcac4ff385) | 16 | 5 |  |
| [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) | 115 | 32 |  |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca) | 148 | 39 | 一名敌人：立绘、血条、意图、状态和它的全部动画。 |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) | 147 | 27 | 战斗特效的零件：动画封装、位置缓存、跳数字、爆点、晃动、飞牌和横幅。 |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](#f-9456bd96ab) | 99 | 39 |  |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](#f-6d7bdca0c9) | 306 | 41 | 手牌区：扇形排列、放大、滑动、拖拽瞄准和选牌的手势。 |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7) | 128 | 31 | 局内顶部常驻条（生命、补给、收藏品、牌组）和菜单，菜单里能放弃这一局。 |
| [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) | 83 | 3 | 远征自己的线条图标，没有的名字转用外壳的图标。 |
| [`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc) | 114 | 47 | 图录和榜单两个分页：画格子、点开详情、列出本周名次。 |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c) | 120 | 31 | 大厅分页：海报、深度、队伍和出发。 |
| [`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc) | 124 | 45 | 路线图：节点位置、连线和走一步。 |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4) | 63 | 14 |  |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](#f-6a69296bef) | 87 | 33 |  |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2) | 91 | 32 | 战斗后的奖励页：拿牌或拿收藏品。 |
| [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) | 30 | 10 |  |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](#f-2ad9c8565d) | 100 | 27 |  |
| [`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7) | 360 | 67 | 战斗事件播放器：把服务器返回的事件一件件演出来。 |
| [`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1) | 73 | 24 | 结算页：得分明细、奖励和再来一次。 |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1) | 155 | 54 | 行商、休整和际遇三种房间的页面和操作。 |
| [`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56) | 30 | 12 | 能带的干员名单、上次的队伍和自动编队。 |
| [`public/_v024/minigames/pass/expedition/js/rules.js`](#f-c8b1615f5c) | 22 | 5 | 规则弹层：几条图标加一句话的说明，电脑上另有键盘操作。 |
| [`public/_v024/minigames/pass/expedition/js/scene-art.js`](#f-7b322578e9) | 38 | 6 |  |
| [`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55) | 22 | 8 | 房间顶部的场景图：谁在场、什么颜色、什么姿势。 |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1) | 171 | 55 | 编队页：台上四位、可选干员、筛选和开局。 |
| [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e) | 81 | 21 |  |
| [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) | 91 | 13 | 页面共用的状态和远征接口：取总览、开局、执行动作、错误提示和快速战斗开关。 |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8) | 253 | 76 |  |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f) | 97 | 22 |  |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53) | 195 | 58 |  |
| [`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff) | 18 | 7 |  |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) | 61 | 22 |  |
| [`public/_v024/minigames/pass/expedition/js/tip.js`](#f-70e8b73f99) | 37 | 8 | 点状态、加成时弹出的说明气泡，再点或点别处收起。 |
| [`public/_v024/minigames/pass/expedition/js/units/actor.js`](#f-7378c32a25) | 145 | 26 |  |
| [`public/_v024/minigames/pass/expedition/js/units/cut.js`](#f-d773941a3d) | 54 | 11 |  |
| [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](#f-0757b42886) | 60 | 9 |  |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f) | 311 | 59 |  |
| [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](#f-d05409bde8) | 121 | 14 |  |
| [`public/_v024/minigames/pass/expedition/js/units/model.js`](#f-32eef15d5f) | 184 | 29 |  |
| [`public/_v024/minigames/pass/expedition/js/units/paint.js`](#f-8201409994) | 201 | 25 |  |
| [`public/_v024/minigames/pass/expedition/js/units/plain.js`](#f-07990e1ada) | 27 | 4 |  |
| [`public/_v024/minigames/pass/expedition/js/units/pose.js`](#f-75aaed32ce) | 158 | 17 |  |
| [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) | 172 | 47 | 看牌、挑牌、确认买牌和收藏品列表这些弹层。 |
| [`public/_v024/minigames/pass/expedition/js/words.js`](#f-18ee88e9f8) | 26 | 8 | 牌面上的字怎么写：整句说明、要点里的数字，以及变过的数字的颜色。 |
| [`public/_v024/minigames/pass/farm/js/app.js`](#f-265954f7fd) | 734 | 99 | 农庄页的主程序：登录与接口、换页、弹窗、按钮操作、好友串门、定时同步、全屏和返回键，以及嵌在主页里时的显示与收起。 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](#f-940375dd4f) | 63 | 13 | 食材、菜品、动物、鱼和田里的植株各用哪张图；没有图的半成品画成印着字的小包装。 |
| [`public/_v024/minigames/pass/farm/js/art-icons.js`](#f-1b5b007c90) | 39 | 3 | 农庄各页用的线条图标，按名字取一段 SVG；导出 `YYZ_ART.icon`，图片另在 `art-assets.js`。 |
| [`public/_v024/minigames/pass/farm/js/data.js`](#f-3e5e698b92) | 1,288 | 6 | 网页端数值表和查询函数，由 tools/sync-farm.mjs 从 data/farm-catalog.json 生成，不要手改。 |
| [`public/_v024/minigames/pass/farm/js/engine-farm.js`](#f-1f5f7807f9) | 379 | 30 | 农场与加工台规则：播种、照料、施肥、收获、加工队列、清空、扩建和升级。由 `app/farm.js` 在服务端执行，网页端 `pass/farm/js/` 有一份由 `tools… |
| [`public/_v024/minigames/pass/farm/js/engine-inn.js`](#f-81ee7900c4) | 245 | 12 | 客栈与仓库规则：上菜和小费、庄务奖励、出售、游商报价与收购。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-pond.js`](#f-8c94478873) | 156 | 18 | 鱼塘规则：投苗、撒食、增氧、起网，以及畜栏鱼塘合并的一键照料和一键收取。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](#f-ebb9d9d8fd) | 139 | 14 | 牧场规则：买幼崽、喂玉米、收取和清扫。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件。 |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](#f-ecb0ed234b) | 818 | 82 | 农庄引擎的基础：初始存档、每日庄务与天气季节、品质与变异、客人点单、营业批次和时间推进 `E.tick`。由 `app/farm.js` 在服务端执行，网页端有一份同步的相同文件… |
| [`public/_v024/minigames/pass/farm/js/ui-farm.js`](#f-bdf962131f) | 86 | 12 | 农场页：选种、田块、施肥照料、收获、扩建和田地升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-friends.js`](#f-3c971efc14) | 92 | 18 | 画好友页、串门摘菜页和收件箱，头像和名字都经过转义。 |
| [`public/_v024/minigames/pass/farm/js/ui-inn.js`](#f-a36b20c172) | 99 | 18 | 客栈页：营业、客人点单和上菜、菜单、客栈升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-live.js`](#f-763b79dd68) | 89 | 16 | 农庄每一跳的实时更新：倒计时、进度条、田里植株的样子，有客人或加工到点就告诉 `app.js` 去同步。 |
| [`public/_v024/minigames/pass/farm/js/ui-modals.js`](#f-e86196e316) | 80 | 16 | 抽屉外壳、仓库（含游商收购）和玩法手册。 |
| [`public/_v024/minigames/pass/farm/js/ui-overview.js`](#f-f1fca7abfe) | 119 | 29 | 总览页：季节天气的加成、四处产业各到哪一步和现在能做什么、今日庄务。 |
| [`public/_v024/minigames/pass/farm/js/ui-process.js`](#f-e39a12c103) | 64 | 11 | 加工台页：正在做的一单、排队和原料排产。 |
| [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](#f-c6698cbf1d) | 84 | 19 | 养殖页：买幼崽、投鱼苗、畜栏和鱼塘的照料收获、扩建和两项升级。 |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](#f-3de28b8e31) | 136 | 26 | 各页共用的零件：转义、时间和钱的写法、海报、面板、按钮、格子卡、扩建卡和升级面板。 |
| [`public/_v024/minigames/pass/foley-synth.js`](#f-1dfce29d65) | 158 | 23 | 音效合成器（ES module）：用 WebAudio 现场合成短音，没有音频文件。导出 `createFoley` 和 `jitter`，开盒音效 `foley.js` 和两个… |
| [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) | 132 | 9 | 开盒音效（ES module）：每个音怎么写在这里，合成和播放用 `foley-synth.js`，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓… |
| [`public/_v024/minigames/pass/fullscreen.js`](#f-6ad2326b61) | 75 | 11 | 全屏按钮：浏览器自带全屏，不行就用沉浸模式。从 `app.js` 拆出来。 |
| [`public/_v024/minigames/pass/guide-content.js`](#f-68361be4dd) | 219 | 5 | 首页的固定内容：轮播 `GUIDE_SLIDES`、系统公告 `GUIDE_NOTICES` 和活动 `GUIDE_EVENTS`，只有文字和点开后的动作；由 `guide.js… |
| [`public/_v024/minigames/pass/guide.js`](#f-13bbf6bcfa) | 191 | 32 | 首页的轮播、系统公告和活动（ES module），导出 `createGuide`。内容取自 `guide-content.js`，这里负责画出来、自动翻页、拖动翻页和点开详情。 |
| [`public/_v024/minigames/pass/home-play.js`](#f-e0c1e64a67) | 46 | 5 | 首页「玩法」区（ES module）：画出九宫对弈和残响远征两张海报，并从 `play_summary` 接口取一行状态和红点。由 `home.js` 创建。 |
| [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) | 181 | 36 | 首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新… |
| [`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707) | 152 | 21 | 入场画面的 WebGL2 画布：一块铺满的平面，人物位置和各种进度平滑地朝目标过去。导出 `createIntroScene`、上场干员 `CAST` 和取图地址的 `artOf… |
| [`public/_v024/minigames/pass/intro-shader.js`](#f-283414aedd) | 130 | 2 | 入场画面的着色器文本：底纹、色块、碎片和人物都在一张整屏里画。由 `intro-scene.js` 使用。 |
| [`public/_v024/minigames/pass/intro-title.js`](#f-918bd933d6) | 7 | 3 | 入场画面大标题的矢量轮廓，由 `design/icon/make-title.py` 从思源黑体生成，不用另外加载字体。由 `intro.js` 使用。 |
| [`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658) | 232 | 40 | 入场画面：载入（剪影随进度灌满）、停在标题画面等人点、账号面板，以及化开进主页的过场。被导入时就把内容放进 `#entry`；导出 `createIntro`，由 `app.js… |
| [`public/_v024/minigames/pass/legacy.js`](#f-c443eb6210) | 23 | 5 | 清掉早先版本留在浏览器里的 Service Worker 和缓存，免得一直拿到旧页面。导出 `cleanupLegacyWorkers`，由 `app.js` 启动时调用。 |
| [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) | 700 | 84 | 看盘图表模块（ES module），由 `market.js` 导入 `createChart` 和几个格式化函数。用一张 canvas 画分时或 K 线主图、均线或布林带、成交… |
| [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) | 914 | 162 | 模拟股市页面脚本（ES module），由 `app.js` 导入 `createMarketView` 并注入 `api`、提示和弹窗等能力。负责每 2 秒轮询行情、行情列表（… |
| [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) | 82 | 16 | 页面切换过渡 `glide`、导航滑块 `createTabGlide`，以及系统栏颜色 `setSystemBars`、`coverSystemBars`。 |
| [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) | 86 | 13 | 做一张通行证两面的贴图：`composeArt` 决定画面要不要前后错开、字怎么排，卡面交给 `card-face.js`、`card-layers.js`，星星交给 `card… |
| [`public/_v024/minigames/pass/pass-back.js`](#f-0591177489) | 96 | 14 | 通行证的背面、挂带和布标，全部用 canvas 现画，印着字的都画成两倍大。卡背分成底 `rearGround` 和字 `rearInk` 两张，字单独盖上去才一直清楚；`rea… |
| [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) | 212 | 3 | 画面着色器里各种款式的光效（GLSL 文本），导出 `EFFECTS`（由 `pass-shader.js` 拼接）、两份着色器公用的 `BASICS`（`pass-print.… |
| [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) | 147 | 10 | 通行证背后的光晕和飘动的光点，以及亮相时的一闪；默认款式和前两档只有柔光，第三档的特殊款式有四种、第四档有三种，红色大隐藏是深红色的，背后有往下淌的光和慢慢落下的火星，棱彩版是掺… |
| [`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c) | 255 | 32 | 检视用的 3D 舞台：`Inspect` 在 `Stage` 上实现借常驻的画布、准备好才露面、拖动旋转、翻面、缩放平移、对光、按画质档位定清晰度和帧数、「自动」时卡顿只降画面清… |
| [`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc) | 124 | 11 | 印刷着色器里立体的字和星星的画法（GLSL 文本），导出 `CARVE`（函数）和 `WORDS`（`main` 里的一段），只由 `pass-print.js` 拼接使用。 |
| [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) | 324 | 48 | 通行证立体模型与公共 3D 工具：外形、挂带、资源释放（磨损图和画面贴图连同渲染目标一起释放）和画布舞台基类 `Stage`（画布始终按屏幕的原生分辨率，含后台编译 `compi… |
| [`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70) | 84 | 20 | 检视用的常驻画布：趁页面空闲开好并编译三种着色器，关掉检视也不收走，之后每次打开直接借用。导出 `warmPool` 和 `borrow`，由 `card-viewer.js` … |
| [`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56) | 56 | 11 | 备卡的调度：把 `composeArt` 和 `composeFine` 交给后台线程 `pass-worker.js` 做，线程用不了就在页面里做。导出 `passArt`、`… |
| [`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f) | 245 | 22 | 通行证正反两面的印刷，分两遍画：画面（`pass-shader.js`）先由 `shoot` 画进一张可以降清晰度的贴图，再铺到卡面上，盖上边框线、字、星级和磨损，这一遍始终按屏… |
| [`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7) | 201 | 3 | 卡面上那幅画的着色器：导出顶点着色器 `PRINT_VERTEX`（印刷那一遍也用）和片元着色器 `PICTURE_FRAGMENT`，后者拼入 `pass-effects.js… |
| [`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418) | 62 | 10 | 一张卡正对着的静止画面，和点开的 3D 卡同一套画法：`stillOf` 画一张，`sharpen` 把显示得比小图大的图换成按屏幕分辨率现画的。由 `reveal.js`、`s… |
| [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) | 169 | 36 | 通行证星级、分档与磨损的纯数据和绘制，不依赖 three.js：官方星级的文字和颜色（`starsOf`、`colorOf`）、阶段（`stageOf`）、抽取分档的名称和序号、… |
| [`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d) | 39 | 7 | 磨损的底子（磨边、掉漆、积灰的分布）：头一次画之前用显卡算好存成图，之后每帧直接取，不再逐像素反复算噪声。导出 `bakeWear`，由 `pass-print.js` 的 `p… |
| [`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a) | 53 | 11 | 后台线程：装好字体，用 `composeArt` 拆卡面、排字、画划痕，或用 `composeFine` 取 AI 放大的立绘，把结果换成像素数组交回页面，点开卡时界面不会卡住。… |
| [`public/_v024/minigames/pass/play-art.js`](#f-ff979e0fa5) | 8 | 3 | 首页海报和轮播共用的人物图（ES module），导出 `castPicture`；图在 `media/play/home/`，由 `design/play/make-poste… |
| [`public/_v024/minigames/pass/play-frame.js`](#f-cb834bdf79) | 192 | 32 | 把农庄和两个新玩法的网页用 iframe 嵌在主页里（ES module），导出 `createFrames`。农庄提前整个载好；新玩法只预取文件，点开时先放外框，两个共用一个位… |
| [`public/_v024/minigames/pass/play/host.js`](#f-d538705158) | 109 | 24 | 两个新玩法和主站的对接（ES module）：显示和隐藏、按级返回、刘海边距。平时嵌在主站里，由 `play-frame.js` 挂的 `arkPlayHost` 对接；单独打开… |
| [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) | 40 | 4 | 两个新玩法共用的线条图标（ES module）：`icon(名字)` 返回内联 SVG；八个职业的图标也在这里，另导出职业名 `JOBS` 和单独出现时带读屏名字的 `jobIc… |
| [`public/_v024/minigames/pass/play/net.js`](#f-b4d7c39c26) | 88 | 19 | 两个新玩法请求接口用的模块（ES module），导出 `api`、`requestId`、`setPlayer`。带上设备号和玩家编号，把断网、超时和服务器错误换成能看懂的话，… |
| [`public/_v024/minigames/pass/play/sheet.js`](#f-f0ff7ba4a0) | 141 | 24 | 两个新玩法共用的弹层、确认框和提示条（ES module），导出 `openSheet`、`closeSheets`、`ask`、`toast`、`esc`。手机上从底下升起，电… |
| [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) | 138 | 34 | 两个新玩法共用外壳的入口（ES module），玩法页面只引用它。汇总导出接口、弹层、返回、音效等功能，另有余额、防连点和导航；加载后自动接好顶栏按钮、声音、明暗和主站。 |
| [`public/_v024/minigames/pass/play/sound.js`](#f-a0cf01c595) | 68 | 6 | 两个新玩法共用的界面音效（ES module），导出 `sound`：点按、落子、翻面、抽牌、命中、格挡、到账、获胜、失败。用 `foley-synth.js` 合成，开关两个玩… |
| [`public/_v024/minigames/pass/play/theme.js`](#f-b3cab07ddb) | 23 | 7 | 放在 `<head>` 里直接执行的小脚本：样式出来之前定好明暗，免得闪一下；主站或系统换明暗时跟着换。规则和主站一致。 |
| [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) | 162 | 23 | 「编辑资料」弹窗：在本机把图片裁成 256 像素的正方形再上传，并修改昵称。导出 `openProfileEditor`，由 `app.js` 在「我的」页调用；头像显示用 `a… |
| [`public/_v024/minigames/pass/quality.js`](#f-de0470bd28) | 65 | 11 | 卡片画质的档位和选择弹窗：自动、流畅、标准、精致、高清、AI 超分。只管画面，不管字和边框。 |
| [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) | 441 | 81 | 开盒演出：撕一次封条后自动播放，单抽亮出一张，连抽一张张翻开，翻完或点跳过后在卡墙摊开全部结果；3D 部分按需加载 `unbox.js`，不可用时用平面版。只做展示。导出 `pl… |
| [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) | 112 | 17 | 分享通行证：把当前这张画成 1800×2700 的图片，再走系统分享、保存或复制文字。只由 `card-viewer.js` 使用。 |
| [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) | 19 | 6 | 开画布和等印刷字体的两个小函数，画卡面的代码靠它们在页面和后台线程里都能跑。导出 `sheet` 和 `artFonts`。 |
| [`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84) | 107 | 19 | 展示页入口脚本：按地址参数 `u` 请求 `./api/public_showcase/<u>`，渲染展示卡片，支持复制链接，并调用 `card-viewer.js` 的 `op… |
| [`public/_v024/minigames/pass/tile-window.js`](#f-ec87152afd) | 76 | 9 | 让几千张卡的仓库也滑得动：只保留屏幕附近几行的网格列表。 |
| [`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd) | 773 | 83 | 3D 盒子：单盒撕易撕条、自动开盖出卡，整盒撕开后逐张发卡翻面，以及抽卡页的待机盒子（`Showcase`）；舞台基类和通行证模型来自 `pass-model.js`，贴图由 `… |
| [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) | 172 | 25 | 在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`windo… |
| [`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e) | 88 | 37 | 仓库的纯计算部分：分类、筛选、归组、排序、哪些重复卡可以回收和总价，不碰页面；由 `warehouse.js` 使用，`test/recycle.test.mjs` 直接测试。 |
| [`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a) | 202 | 47 | 仓库界面：按星级分类、筛选、排序，同款叠成一摞，一键回收重复的、只留磨损最低的；卡再多也只画屏幕附近的几行。导出 `createWarehouse`，由 `app.js` 的 `… |

## 逐文件索引

### `public/_v024/minigames/pass/app.js` <a id="f-c21d574608"></a>

> ⚠️（代码已改，这段说明待核对）「缘缘庄通行证」抽卡小游戏的前端主脚本（ES module），由 `public/_v024/minigames/pass/index.html` 末尾的 `<script type="module" src="./app.js?v=…">` 加载，import `./card-viewer.js` 的 `openCardViewer`、`closeCardViewer` 与 `isCardViewerOpen`、`./home.js` 的 `createHomeView`、`./market.js` 的 `createMarketView`、`./box-art.js` 的 `coatOf`、`./draw-stage.js` 的 `createDrawStage`、`./reveal.js` 的 `playReveal` 与 `preloadReveal`、`./update.js` 的 `createUpdater`、`./copy.js` 的 `copyText`、`./intro.js` 的 `createIntro`、`./warehouse.js` 的 `createWarehouse`、`./legacy.js` 的 `cleanupLegacyWorkers`、`./fullscreen.js` 的 `createFullscreen`、`./play-frame.js` 的 `createFrames`、`./quality.js` 的 `openQuality` 与 `paintQualityRow`、`./guide.js` 的 `createGuide`、`./motion.js` 的 `glide`、`createTabGlide` 与 `setSystemBars`、`./avatar.js` 的 `avatarElement`、`./profile-edit.js` 的 `openProfileEditor`，以及 `./pass-traits.js` 的星级、款式和磨损等级，自身没有导出。模块加载时把 DOM 节点缓存进 `refs`、建立全局状态 `S`，文件末尾调用 `boot()`：读取主题、生成设备 ID、绑定事件，再探测 `./api/session` 决定进入登录页还是游戏。它负责登录/注册/游客入口、首页（轮播、公告、活动交给 `guide.js`，卡片交给 `home.js`）、「我的」页、签到与低保弹窗、抽卡（单抽/十连/百连）、仓库、图鉴与展示位、自动售卖和概率表弹窗、主题与全屏，以及安卓 APP 的返回键（`window.arkBack`）；所有后端交互经 `api()` 以 POST 发往 `./api/<action>`，卡池资料经 `loadCatalog()` 取自 `./api/catalog`。

- 类型 js · 1,927 行 · 77,635 字节 · blob `dcaf7a4387` · 解析：acorn (module) · 带 BOM · 索引单元 262
- 被引用：[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)、[`public/_v024/minigames/pass/quality.js`](#f-de0470bd28)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)、[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`app/draw.js`](02-backend.md#f-4d730287a9)、[`app/profile.js`](02-backend.md#f-cac0d9f37d)、[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/fullscreen.js`](#f-6ad2326b61)、[`public/_v024/minigames/pass/guide.js`](#f-13bbf6bcfa)、[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)、[`public/_v024/minigames/pass/legacy.js`](#f-c443eb6210)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/play-frame.js`](#f-cb834bdf79)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)、[`public/_v024/minigames/pass/quality.js`](#f-de0470bd28)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)、[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4f89b6a37d"></a>L1 | `./card-viewer.js?v=20261230-89` | `closeCardViewer, isCardViewerOpen, openCardViewer, passSeed, readyOnPress, warmViewer` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-dac8214c00"></a>L2 | `./market.js?v=20261230-89` | `createMarketView` | [`public/_v024/minigames/pass/market.js`](#f-010ff28e7d) |
| <a id="u-6ff23235d8"></a>L3 | `./home.js?v=20261230-89` | `createHomeView` | [`public/_v024/minigames/pass/home.js`](#f-bb7b01695a) |
| <a id="u-f3fb9d8b4c"></a>L4 | `./intro.js?v=20261230-89` | `createIntro` | [`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658) |
| <a id="u-f1d8e7e1d4"></a>L5 | `./legacy.js?v=20261230-89` | `cleanupLegacyWorkers` | [`public/_v024/minigames/pass/legacy.js`](#f-c443eb6210) |
| <a id="u-2ccf6e79dd"></a>L6 | `./guide.js?v=20261230-89` | `createGuide` | [`public/_v024/minigames/pass/guide.js`](#f-13bbf6bcfa) |
| <a id="u-92df369cd3"></a>L7 | `./warehouse.js?v=20261230-89` | `createWarehouse` | [`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a) |
| <a id="u-780e24567e"></a>L8 | `./box-art.js?v=20261230-89` | `coatOf` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-8295c78c27"></a>L9 | `./draw-stage.js?v=20261230-89` | `createDrawStage` | [`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558) |
| <a id="u-cf7f6ff46a"></a>L10 | `./reveal.js?v=20261230-89` | `playReveal, preloadReveal` | [`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7) |
| <a id="u-9f7ac7502a"></a>L11 | `./update.js?v=20261230-89` | `createUpdater` | [`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c) |
| <a id="u-7d9c2bd36d"></a>L12 | `./avatar.js?v=20261230-89` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-6a33c994a9"></a>L13 | `./profile-edit.js?v=20261230-89` | `openProfileEditor` | [`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91) |
| <a id="u-3df95e9214"></a>L14 | `./copy.js?v=20261230-89` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |
| <a id="u-6dee6e753f"></a>L15 | `./play-frame.js?v=20261230-89` | `createFrames` | [`public/_v024/minigames/pass/play-frame.js`](#f-cb834bdf79) |
| <a id="u-f40627152e"></a>L16 | `./fullscreen.js?v=20261230-89` | `createFullscreen` | [`public/_v024/minigames/pass/fullscreen.js`](#f-6ad2326b61) |
| <a id="u-46c6fe2f03"></a>L17 | `./motion.js?v=20261230-89` | `createTabGlide, glide, setSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-1901d6a1e1"></a>L18 | `./quality.js?v=20261230-89` | `openQuality, paintQualityRow` | [`public/_v024/minigames/pass/quality.js`](#f-de0470bd28) |
| <a id="u-562a8f95ee"></a>L19 | `./pass-traits.js?v=20261230-89` | `FINISHES, TIERS, TIER_NAME, finishOf, rankOf, stageOf, starCount, starsOf, tierClass, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0bd928ca56"></a>L21 | 函数 | `$(selector, root = document)` | `querySelector` 的简写：返回 `root`（默认 `document`）下第一个匹配 `selector` 的元素，找不到为 `null`。主要用于构建 `refs` DOM 缓存。 | ← [`refs`](#u-f85c8afd78) |
| <a id="u-9f8e084901"></a>L23–35 | const | `DEFAULT_AUTO_SELL` 键：`enabled` `tiers` `protect_serial_lte` `protect_heavy` `keep_last` | 自动售卖规则的前端默认配置，仅在 `S.state.auto_sell_cfg` 缺失或其中某档 `tiers[tier]` 缺失时被 `openAutoSellModal` 用来回填表单。`keep_wear_lt` 是 0–1 的归一化磨损阈值（界面乘 5 显示）：2 星 0、3 星和 4 星 0.9、5 星和 6 星 0.7 且5 星、6 星两档默认不勾选；另含 `protect_serial_lte: 10`、`protect_heavy: false`、`keep_last: false`，总开关 `enabled` 默认 `false`。 |  |
| <a id="u-edf7446c12"></a>L37–44 | const | `SHOWCASE_CARD_IDS` | 抽卡页大图展示位的 6 个兜底干员 ID（`char_002_amiya`、`char_113_cqbw`、`char_400_weedy`、`char_010_chen`、`char_003_kalts`、`char_4247_oxi`）。`showcaseCards()` 先取当前精选期的卡，不足 6 张时按此列表补位（每个 ID 取 `stage` 最高的那张），仍不足再用图鉴中其余卡补齐。 |  |
| <a id="u-42e7a028c5"></a>L47 | const | `SUB_VIEWS` | 仓库和图鉴两个二级页：导航栏高亮「我的」，带返回按钮，`setView` 和 `handleBack` 据此判断返回到哪。 |  |
| <a id="u-f85c8afd78"></a>L49–126 | const | `refs` 键：`game` `content` `authLoginTab` `authRegisterTab` `authForm` `authEmail` `authPassword` `authConfirmWrap` `authConfirm` `authError` `authSubmit` `guestButton` … | 模块加载时一次性查询并缓存的 DOM 节点表，全文件的渲染和事件绑定都通过它访问页面元素。覆盖账号面板的 `#auth*` 与登录页主题按钮 `#entryTheme`（这些由 `intro.js` 在被导入时放进页面）、顶栏余额、抽卡页（卡池标签 `#poolList`、标题与说明、待机盒子 `#drawBox`、本池卡面与点亮数、单抽/十连/百连按钮、概率/自动售卖/仓库入口、结果面板）、股市、仓库、图鉴和「我的」（`#meAvatar`、`#meName`、`#meStats`、`#meQuality`、`#bindButton`、`#themeToggle` 等）、抽卡确认框 `#drawConfirm*`、通用弹窗 `#modal*` 和 `#toast`。多数按 id 查找。首页轮播、公告和活动的节点由 `guide.js` 自己找；`navLinks` 是导航栏全部 `.tab-link` 的数组，`content` 按类名查找。 | → [`$`](#u-0bd928ca56) |
| <a id="u-9ad6e2a8bf"></a>L128–147 | const | `S` 键：`state` `catalog` `cardMap` `issueMap` `selectedSeries` `lastResults` `lastCost` `resultsOpen` `pendingDraw` `subReturnView` `busy` `view` … | 前端唯一的全局可变状态对象。`state` 是服务端下发的玩家状态快照（经 `applyServerState` 写入，`null` 表示未登录），`catalog`/`cardMap`/`issueMap` 是 `loadCatalog` 载入的卡池资料及其索引。其余为界面状态：`selectedSeries`（0 为混盒池）、`lastResults`/`lastCost`/`resultsOpen`（上次抽卡结果面板）、`pendingDraw`（待确认的 `{mode, count}`）、`busy`（请求进行中的锁）、`view`（`guide`/`draw`/`farm`/`market`/`me`/`inventory`/`collection`）、`subReturnView`（离开仓库或图鉴后回到的视图，默认 `me`）、`theme`（`dark`/`light`）、`authMode`（`login`/`register`）、`collectionIssue` 与 `collectionSelectBuilt`（图鉴来源筛选），以及 `serverClockOffset`（服务器与本地时钟差，秒）和 `rotationRefreshFor`（已触发过刷新的 `reset_at`）。 |  |
| <a id="u-f87fd7b9ac"></a>L149 | let | `toastTimer` | `showToast` 自动隐藏定时器（3800ms）的句柄。再次弹提示时先 `clearTimeout` 它以重新计时，定时器触发后置回 `null`。 |  |
| <a id="u-7ec464492a"></a>L150 | let | `drawStage` | 抽卡页待机盒子的控制器（`show` / `hide`），由 `boot()` 用 `createDrawStage(refs.drawBox)` 创建；`renderDrawShowcase` 让它显示当前卡池的盒子，`setView` 离开抽卡页和 `performDraw` 播开盒动画前让它停下。 |  |
| <a id="u-acd3f5836f"></a>L151 | let | `themeWashTimer` | `animateThemeWash` 中主题切换扫光动画的定时器句柄：980ms 后移除 `#themeWash` 的 `active` 类；连续切换主题时先清掉旧定时器。 |  |
| <a id="u-c6783b6747"></a>L152 | let | `fullscreen` | 全屏按钮的控制，`boot()` 里由 `createFullscreen` 建。 |  |
| <a id="u-6b05f5bbf3"></a>L153 | let | `frames` | 嵌在主页里的农庄和两个新玩法，由 `createFrames` 创建。 |  |
| <a id="u-cc0735e7d8"></a>L154 | let | `guide` | 首页的轮播、公告和活动，由 `createGuide` 创建。 |  |
| <a id="u-ba6526b3f8"></a>L156 | let | `marketView` | 股市页面控制器，`boot()` 里由 `createMarketView` 创建，`setView`、`showEntry`、`applyTheme` 等通过它启停、重置或重画。 |  |
| <a id="u-f9c7b0eff0"></a>L157 | let | `homeView` | 首页卡片控制器，`boot` 里用 `createHomeView` 创建。 |  |
| <a id="u-5b55b8719d"></a>L158 | let | `warehouse` | 仓库界面，`boot()` 里由 `createWarehouse(warehouseDeps)` 创建。 |  |
| <a id="u-471a63491f"></a>L159 | let | `intro` | 入场画面，`boot()` 里由 `createIntro()` 创建；载入、标题、账号面板和进游戏的过场都由它放。 |  |
| <a id="u-89a3b7aaf4"></a>L160 | let | `updater` | 在线更新控制器，`boot` 里用 `createUpdater` 创建。 |  |
| <a id="u-0593cb7612"></a>L161 | let | `moveTab` | 底部导航的滑块控制函数，`boot` 里由 `createTabGlide` 创建，`setView` 每次切换时把当前页的按钮传给它。 |  |
| <a id="u-61d3a3764a"></a>L163–167 | 函数 | `esc(value)` | HTML 转义工具：把值转成字符串（`null`/`undefined` 变空串）并转义 `&`、`<`、`>`、`"`、`'` 五个字符。拼进 `innerHTML` 模板的文本和属性值（卡名、公告、`cardFaceHtml` 的图片地址等）大多先经过它，但并非全部：`renderDrawShowcase` 里由 `card.id`、`card.stage` 拼出的展示图地址及其 `onerror` 兜底地址，以及期号 `issue.number`、下标等数值是不转义直接插入的。 | ← [`cardFaceHtml`](#u-76462b5f7b) [`renderPoolBar`](#u-6bc8a7e599) [`renderDrawShowcase`](#u-cbfaaa5810) [`passTile`](#u-9d2fe7d93f) [`renderCodexShowcase`](#u-3cd29cd67b) [`showcaseOptionMarkup`](#u-60f83017ab) …+3 |
| <a id="u-535ea778f7"></a>L164–166 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 里 `replace` 的替换回调：用对象字面量查表，把匹配到的单个字符 `ch` 换成对应实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-edf213a8b0"></a>L169–175 | 函数 | `applyServerState(next)` | 把服务端返回的玩家状态写入 `S.state`（空值写成 `null`），并在 `next.server_time`（Unix 秒）为正有限数时更新 `S.serverClockOffset = server_time - Date.now() / 1000`，供轮换倒计时校正本地时钟。`loadSession`、`refreshState`、`performDraw`、保存自动售卖规则、绑定账号、`maybeReloadAfterError` 等每次拿到新状态后都调用它；它本身不触发渲染。 | ← [`warehouseDeps.recycle`](#u-0b0a159791) [`loadSession`](#u-9cd6608e1b) [`submitAuth`](#u-bbbd3ed538) [`refreshState`](#u-4aa4daa378) [`performDraw`](#u-bce94988f7) [`openAutoSellModal`](#u-164ed7a1df) …+2 |
| <a id="u-375ee7847b"></a>L177–182 | 函数 | `nextDailyResetFallback()` | 状态里没有有效 `reset_at` 时的兜底：用本地时钟按 UTC+8 计算下一个每日 04:00 的卡池轮换时刻，返回 Unix 秒。只被 `updateRotationCountdown` 调用。 | ← [`updateRotationCountdown`](#u-9b2f9571b6) |
| <a id="u-9b2f9571b6"></a>L184–203 | 函数 | `updateRotationCountdown()` | 把 `#drawPoolNote`（`refs.drawPoolNote`）更新为距卡池轮换的剩余时间 `HH:MM:SS`，未登录时清空文本。目标时刻取 `S.state.reset_at`，无效则用 `nextDailyResetFallback()`，当前时间用 `S.serverClockOffset` 校正；倒计时归零且 `reset_at` 有效时调用一次 `refreshState()` 拉取新状态，并用 `S.rotationRefreshFor` 防止对同一 `reset_at` 重复刷新。由 `initEvents` 里每 1000ms 的 `setInterval` 以及 `renderPoolBar`、`renderDrawView` 调用。 | → [`nextDailyResetFallback`](#u-375ee7847b) [`refreshState`](#u-4aa4daa378)<br>← [`renderPoolBar`](#u-6bc8a7e599) |
| <a id="u-ce235753e7"></a>L201 | 回调 | ↳ `refreshState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-57af040b61"></a>L205–207 | 函数 | `pad(value, width)` | 把 `value` 转成字符串后在左侧补 `0` 到 `width` 位。用于显示钢印编号（4 位，如 `#0001`）和图鉴里的源文件编号（2 位）。 | ← [`passTile`](#u-9d2fe7d93f) [`buildCollectionSelect`](#u-db825570e5) [`renderCodexShowcase`](#u-3cd29cd67b) [`showcaseOptionMarkup`](#u-60f83017ab) [`renderCollectionView`](#u-6714b84c03) [`performDraw`](#u-bce94988f7) …+1 |
| <a id="u-161d4a70db"></a>L209–224 | 函数 | `requestId()` | 生成写操作用的幂等 `request_id`：优先 `crypto.randomUUID()`，不可用或抛错时取 16 个随机字节拼成 32 位十六进制串（没有 `getRandomValues` 则退回 `Math.random`）。目前随 `api('draw', …)` 和 `api('set_auto_sell', …)` 的请求体发送。 | ← [`warehouseDeps.recycle`](#u-0b0a159791) [`performDraw`](#u-bce94988f7) [`openAutoSellModal`](#u-164ed7a1df) |
| <a id="u-808eae0301"></a>L223 | 回调 | ↳ `[...bytes].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-aa6baeb75c"></a>L226 | const | `DEVICE_STORAGE_KEY` | 设备 ID 在 `localStorage` 中的键名 `ark-device-id`，由 `ensureDeviceId` 读写。 |  |
| <a id="u-2eeec0bd3a"></a>L227 | const | `DEVICE_COOKIE_NAME` | 设备 ID 的第一方 Cookie 名 `ark_device_id`，在 `localStorage` 不可用或被清空时作为备份来源，由 `ensureDeviceId` 读写。 |  |
| <a id="u-4ac2776498"></a>L228 | let | `deviceIdCache` | 设备 ID 的模块内存缓存，初始为空串。`ensureDeviceId` 首次算出后写入，之后直接返回它，避免每次请求都读 storage 和 cookie。 |  |
| <a id="u-e1bf4a8028"></a>L230–238 | 函数 | `randomHex(bytes = 32)` | 生成 `bytes` 个随机字节（默认 32）并返回小写十六进制串（默认 64 个字符）；优先 `crypto.getRandomValues`，否则退回 `Math.random`。仅被 `ensureDeviceId` 用来新建设备 ID。 | ← [`ensureDeviceId`](#u-29a4e6ae48) |
| <a id="u-b2246ff4bd"></a>L237 | 回调 | ↳ `[...data].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-968e0af7e8"></a>L240–251 | 函数 | `readCookieValue(name)` | 从 `document.cookie` 中解析名为 `name` 的 Cookie，返回 `decodeURIComponent` 后的值；找不到或读取、解码抛错时返回空串。仅被 `ensureDeviceId` 用来读取 `ark_device_id`。 | ← [`ensureDeviceId`](#u-29a4e6ae48) |
| <a id="u-29a4e6ae48"></a>L253–271 | 函数 | `ensureDeviceId()` | 返回本浏览器的设备 ID（32–128 位小写十六进制）：依次取 `localStorage['ark-device-id']`、Cookie `ark_device_id` 中格式合法的值，都没有则用 `randomHex(32)` 新建。副作用是把结果同步回 `localStorage` 和 Cookie（`Path=/; Max-Age=31536000; SameSite=Lax`，https 下加 `Secure`）并缓存到 `deviceIdCache`，storage/cookie 异常一律忽略。`boot()` 启动时调用一次，`api()` 每次请求用它填 `X-RI-Device` 头；后端 `app/auth.js` 的 `requestDeviceHash` 以同一正则校验后取 SHA-256，用于识别设备（例如游客存档仅限原设备）。 | → [`readCookieValue`](#u-968e0af7e8) [`valid`](#u-2a4c724e0b) [`randomHex`](#u-e1bf4a8028)<br>← [`api`](#u-aed439d6f5) [`boot`](#u-fd743ea647) |
| <a id="u-2a4c724e0b"></a>L258 | 函数 | ↳ `valid(value)` | `ensureDeviceId` 内的局部校验函数：判断字符串是否匹配 `/^[0-9a-f]{32,128}$/`，用来筛掉 `localStorage` 和 Cookie 里格式不合法的旧设备 ID。 | ← [`ensureDeviceId`](#u-29a4e6ae48) |
| <a id="u-739c39877b"></a>L273–281 | 函数 | `showToast(message, tone = '')` | 在 `#toast` 显示一条提示：写入 `message`，把 `className` 重置为 `toast` 加可选的 `tone`（代码中用到 `success`、`error` 或留空），这一步同时去掉了 `hidden`；并重置 2600ms 后自动隐藏的定时器 `toastTimer`。全局性的成功/失败提示（余额不足、规则已保存、全屏降级、启动时连不上服务器、`handleApiError` 的通用报错等）走它。 | ← [`onSaved`](#u-d0a6d8c912) [`openShowcasePicker`](#u-a0a54b8e31) [`saveShowcase`](#u-77bd610dea) [`copyShowcaseLink`](#u-754a8a6857) [`render`](#u-c5d2d555eb) [`openRecoverModal`](#u-e0e4146180) …+10 |
| <a id="u-4e77ceb50d"></a>L277–280 | 回调 | ↳ `setTimeout(fn) callback()` | `showToast` 的定时回调：2600ms 后给 `#toast` 加上 `hidden` 类，并把 `toastTimer` 置回 `null`。 |  |
| <a id="u-aed439d6f5"></a>L283–316 | 函数 | `async api(path, body = {})` | 统一的后端调用封装：以 POST、JSON 请求体、`credentials: 'same-origin'` 请求 `./api/${path}`，附带 `X-RI-Device`（`ensureDeviceId()`）和已登录时的 `X-RI-Player`（`S.state.player`；后端 `checkPlayerHeader` 发现与会话不符会返回 412）。成功时返回解析后的 JSON（空响应为 `{}`）；单次请求最多等 25 秒，网络异常或超时抛 `Error('网络连接失败，请稍后再试。')` 且 `error.status = 0`；非 2xx 抛带 `error.status` 的 `Error`，消息取响应体的 `error` 字段或「请求失败（状态码）」，响应体不是合法 JSON 时消息为「服务器返回了异常数据。」。`session`、`state`、`draw`、`set_auto_sell`、`register` 等所有动作都经它发出。 | → [`ensureDeviceId`](#u-29a4e6ae48)<br>← [`warehouseDeps.recycle`](#u-0b0a159791) [`saveShowcase`](#u-77bd610dea) [`openWelfare`](#u-4b2d87cfee) [`render`](#u-c5d2d555eb) [`loadSession`](#u-9cd6608e1b) [`openRecoverModal`](#u-e0e4146180) …+10 |
| <a id="u-63c3d5b2f4"></a>L318–330 | 函数 | `async loadCatalog()` | 以 GET（`credentials: 'same-origin'`、`cache: 'no-store'`）拉取 `./api/catalog`，把结果存入 `S.catalog`，并建立 `S.cardMap`（`card.key` → 卡）和 `S.issueMap`（`Number(issue.number)` → 期）两个索引。网络失败或非 2xx 抛 `Error('卡池资料加载失败。')`；仅在 `loadSession` 中 `S.catalog` 为空时调用一次。 | ← [`loadSession`](#u-9cd6608e1b) [`boot`](#u-fd743ea647) |
| <a id="u-82219095fc"></a>L328 | 回调 | ↳ `(payload.cards \|\| []).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-a58082d414"></a>L329 | 回调 | ↳ `(payload.issues \|\| []).map(fn) callback(issue)` | （内联小回调） |  |
| <a id="u-6e60ff2f40"></a>L332–335 | 函数 | `costFor(series = S.selectedSeries)` | 返回指定卡池的单抽价格（缘元）：`series === 0`（混盒池）取 `S.state.costs.mixed`，缺省 10；其它期取 `S.state.costs.series`，缺省 25；`series` 默认 `S.selectedSeries`。`renderActions`、`openDrawConfirm`、`openOddsModal` 用它计算按钮文案、总价和余额校验。 | ← [`renderActions`](#u-1e207385cb) [`openOddsModal`](#u-2071bc9c1d) [`openDrawConfirm`](#u-21dfcca76f) |
| <a id="u-f1fae0fa8e"></a>L337–342 | 函数 | `mixedLeft()` | 返回混盒池剩余可抽次数：`S.state.mixed_max_draws - S.state.mixed_draws`（不小于 0）；`mixed_max_draws` 为 0 或缺失表示不限次，返回 `Infinity`；未登录返回 0。`renderActions` 据此禁用单抽/十连/百连按钮，`openDrawConfirm` 据此拦截次数不足的抽卡。 | ← [`renderActions`](#u-1e207385cb) [`openDrawConfirm`](#u-21dfcca76f) |
| <a id="u-72c06abdc8"></a>L344–346 | 函数 | `poolName(series = S.selectedSeries)` | 卡池显示名：`series` 为 0 返回「混盒池」，否则返回「第 N 期」；默认取 `S.selectedSeries`。用于 `poolInfo`（进而是抽卡页标题 `#drawTitle` 和开盒界面标题）、卡池按钮的 `aria-label`、确认框 `#drawConfirmPool` 和概率表弹窗。 | ← [`poolInfo`](#u-478f23bed9) [`renderPoolBar`](#u-6bc8a7e599) [`openOddsModal`](#u-2071bc9c1d) [`openDrawConfirm`](#u-21dfcca76f) |
| <a id="u-478f23bed9"></a>L349–362 | 函数 | `poolInfo(series = S.selectedSeries)` | 汇总一个卡池的资料，给盒面和开盒动画用：`name`、`number`（0 为混盒池）、`tint`（该期 `issueMap` 里的期色，混盒池为空串）、`issues`（总期数）、`cards`（本池款数）、`operators`（本期干员名及其款数 `editions`，混盒池为空数组）。默认取 `S.selectedSeries`；由 `renderPoolBar`、`renderDrawShowcase`、`performDraw` 调用。 | → [`getPoolCards`](#u-6223e70256) [`poolName`](#u-72c06abdc8)<br>← [`renderPoolBar`](#u-6bc8a7e599) [`renderDrawShowcase`](#u-cbfaaa5810) [`performDraw`](#u-bce94988f7) |
| <a id="u-43a700dd13"></a>L360 | 回调 | ↳ `[...editions].map(fn) callback([name, count])` | （内联小回调） |  |
| <a id="u-1dba9314e0"></a>L365–367 | 函数 | `cardFaceSrc(card)` | 返回列表和格子里用的小图地址：优先 `card.thumb`（`tools/make-thumbs.mjs` 画的，和点开的 3D 卡同一套画法），没有才用卡面图 `card.face`；`card` 为空返回空串。供 `cardFaceHtml` 使用，`performDraw` 也用它给开盒动画传小图。 | ← [`cardFaceHtml`](#u-76462b5f7b) [`performDraw`](#u-bce94988f7) |
| <a id="u-625ae05283"></a>L369–371 | 函数 | `cardImageFallback(card)` | 图片加载失败时的兜底地址 `./media/cards/${card.id}.jpg`（不区分 `stage`），`card` 为空返回空串。被 `cardFaceHtml` 写进 `<img>` 的 `onerror`，`performDraw` 也把它作为备用图传给开盒动画。 | ← [`cardFaceHtml`](#u-76462b5f7b) [`performDraw`](#u-bce94988f7) |
| <a id="u-76462b5f7b"></a>L373–376 | 函数 | `cardFaceHtml(card, lazy = true)` | 生成卡面图的 `<img>` HTML 字符串：`src` 取 `cardFaceSrc`，加载失败换 `cardImageFallback`，`lazy` 决定是否懒加载，`alt` 用 `displayName` 的中文名；`card` 为空返回空串。用于小卡片 `passTile`、图鉴的 `.dex-face`、展示位面板的 `.showcase-card` 和自定义展示选择列表 `.showcase-option-art`。 | → [`esc`](#u-61d3a3764a) [`cardFaceSrc`](#u-1dba9314e0) [`displayName`](#u-eb664b74cb) [`cardImageFallback`](#u-625ae05283)<br>← [`recentCards`](#u-0a4dbdc158) [`renderDrawShowcase`](#u-cbfaaa5810) [`passTile`](#u-9d2fe7d93f) [`renderCodexShowcase`](#u-3cd29cd67b) [`showcaseOptionMarkup`](#u-60f83017ab) [`renderCollectionView`](#u-6714b84c03) |
| <a id="u-848d6d3d42"></a>L378–382 | 函数 | `wearParts(wearFloat)` | 把服务端 0–1 的 `wear_float` 换算成界面用的 0–5 磨损值：先夹到 [0, 1]，乘 5 后再夹到 [0.000001, 5]。返回 `{ raw, percent, rawNumber }`：`raw` 是 6 位小数的字符串，`percent` 是占满磨损 5 的百分比（两位小数加 `%`），`rawNumber` 是数值；`performDraw`、`renderCodexShowcase`、`showcaseOptionMarkup` 使用。 | ← [`renderCodexShowcase`](#u-3cd29cd67b) [`showcaseOptionMarkup`](#u-60f83017ab) [`performDraw`](#u-bce94988f7) |
| <a id="u-eb664b74cb"></a>L385–387 | 函数 | `displayName(card, fallback = '')` | 取卡片显示名：干员的中文名 `card.name`，没有或 `card` 为空时返回 `fallback`（调用方通常传卡的 `key` 或干员 ID）。抽卡结果、仓库、图鉴、展示位和首页的名称文案都用它；英文名 `card.title` 只印在卡面和卡背上。 | ← [`cardFaceHtml`](#u-76462b5f7b) [`recentCards`](#u-0a4dbdc158) [`passTile`](#u-9d2fe7d93f) [`renderCodexShowcase`](#u-3cd29cd67b) [`showcaseOptionMarkup`](#u-60f83017ab) [`renderCollectionView`](#u-6714b84c03) …+1 |
| <a id="u-5bb0731e60"></a>L389–391 | 函数 | `ownedInstances()` | 返回 `S.state.instances`（玩家当前持有的通行证实例数组）；`S.state` 为空或该字段不是数组时返回 `[]`。是 `bestInstanceFor`、`latestShowcaseSlot`、`openShowcasePicker`、`openInventoryViewer` 取仓库数据的统一入口。 | ← [`bestInstanceFor`](#u-5158988477) [`latestShowcaseSlot`](#u-991a6c7b68) [`openInventoryViewer`](#u-7a97fecec5) [`renderMeView`](#u-b3a34a1f43) [`recentCards`](#u-0a4dbdc158) [`warehouseDeps.read`](#u-18f492be78) …+2 |
| <a id="u-5158988477"></a>L393–408 | 函数 | `bestInstanceFor(cards = null)` | 在持有实例中挑出「成色最好」的一张：可选入参 `cards`（卡片 key 的数组）用来限定范围，按 `wear_float` 升序 → 星级（`rankOf`）降序 → `instance_id` 降序排序后取第一项，没有匹配实例返回 `null`。`selectedShowcase` 用它做默认展示，`openCodexFormViewer` 传 `[card.key]` 找该形态的最佳持有实例。 | → [`ownedInstances`](#u-5bb0731e60) [`rankOf`](#u-7d2501a64b)<br>← [`selectedShowcase`](#u-fd094c4b44) [`openCodexFormViewer`](#u-3866684a38) |
| <a id="u-225d25d49a"></a>L395 | 回调 | ↳ `ownedInstances().filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7f1e449e82"></a>L397–407 | 回调 | ↳ `[...items].sort(fn) callback(a, b)` | `bestInstanceFor` 的比较器：先比 `wear_float`（磨损小者在前），相同再用 `S.cardMap` 查卡片稀有度按 `rankOf` 高者在前（查不到按最低档算），最后 `instance_id` 大（较新获得）者在前。 |  |
| <a id="u-991a6c7b68"></a>L410–416 | 函数 | `latestShowcaseSlot()` | 读取 `S.state.showcase.instance_id`（玩家自定义的公开展示实例），在 `ownedInstances()` 中找到对应实例并返回。未设置、不是有限数、或该实例已不在仓库（例如被售出）时返回 `null`，调用方据此回退到自动展示。 | → [`ownedInstances`](#u-5bb0731e60)<br>← [`warehouseDeps.read`](#u-18f492be78) [`selectedShowcase`](#u-fd094c4b44) |
| <a id="u-d2c9b7e06b"></a>L415 | 回调 | ↳ `ownedInstances().find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1aa3f99bb4"></a>L418–421 | 函数 | `openItemViewer(card, item, context = {})` | 对 `card-viewer.js` 导出的 `openCardViewer` 的薄封装：`card` 为空直接返回，否则以 `{ card, item, context, onClose }` 打开 3D 通行证查看器，`onClose` 仅在 `context.onClose` 是函数时传入。被展示位、图鉴形态、抽卡结果、仓库几处查看入口共用。 | → [`openCardViewer`](#u-43fba33f63)<br>← [`openInventoryViewer`](#u-7a97fecec5) [`openShowcaseViewer`](#u-d2c51fd7fa) [`openCodexFormViewer`](#u-3866684a38) [`openResultViewer`](#u-7c06122b9f) |
| <a id="u-7a97fecec5"></a>L423–428 | 函数 | `openInventoryViewer(instanceId, onClose)` | ⚠️（代码已改，这段说明待核对）`openCard` 的实现：在 `ownedInstances()` 中按 `instance_id` 数值相等查找持有的那张，再用 `item.key` 从 `S.cardMap` 取卡牌，调用 `openItemViewer` 打开检视器，标明「仓库持有」，关上时执行 `onClose`（仓库的一摞明细用它回到明细）；找不到则不动作。 | → [`ownedInstances`](#u-5bb0731e60) [`openItemViewer`](#u-1aa3f99bb4) |
| <a id="u-83cb6e0d22"></a>L424 | 回调 | ↳ `ownedInstances().find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-51d3da678c"></a>L430–440 | 函数 | `absoluteOdds(series)` | 返回指定卡池四档稀有度（顺序同 `TIERS`）的归一化概率数组（和为 1）。优先取服务端下发的 `S.state.base_odds.mixed`（`series === 0`）或 `.series` 的 4 元权重，缺失时用内置默认 `[73.3, 21, 4.5, 1.2]`（混盒池）/ `[70, 27, 2.75, 0.25]`（期数池）；非数或非正权重按 0 处理，总和不大于 0 时返回硬编码小数。仅被 `openOddsModal` 使用。 | ← [`poolOdds`](#u-1c76e63e21) |
| <a id="u-216f5e758b"></a>L436 | 回调 | ↳ `source.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-453a90789f"></a>L437 | 回调 | ↳ `cleaned.reduce(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-2d8edfb4ac"></a>L439 | 回调 | ↳ `cleaned.map(fn) callback(w)` | （内联小回调） |  |
| <a id="u-1c76e63e21"></a>L443–450 | 函数 | `poolOdds(series, cards)` | 一个卡池前四档的款数和概率，返回 `[{ tier, count, odds }]`：取 `absoluteOdds` 的四档，卡池里没有的档记 0，其余按比例补足到 1。和服务端 `buildPool` 的规则一致，给概率表用。 | → [`absoluteOdds`](#u-51d3da678c)<br>← [`openOddsModal`](#u-2071bc9c1d) |
| <a id="u-3a25ab3e82"></a>L444–447 | 回调 | ↳ `absoluteOdds(series).map(fn) callback(weight, index)` | 数出这一档在卡池里有几款，没有就把概率记 0。 |  |
| <a id="u-d19578076d"></a>L445 | 回调 | 　↳ `cards.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-3073819bd6"></a>L448 | 回调 | ↳ `rows.reduce(fn) callback(total, row)` | （内联小回调） |  |
| <a id="u-4a52fb9fb6"></a>L449 | 回调 | ↳ `rows.map(fn) callback(row)` | （内联小回调） |  |
| <a id="u-6223e70256"></a>L453–459 | 函数 | `getPoolCards(series)` | 返回某卡池里能直接抽到的卡片对象数组：`series === 0`（混盒池）返回 `S.catalog.cards` 里除大隐藏以外的全部，否则从 `S.issueMap` 取该期的 `issue.cards`（key 列表）经 `S.cardMap` 解析并滤掉查不到的项；目录未加载或期号不存在返回 `[]`。被 `poolInfo`、`codexProgress`、`showcaseCards`、`renderDrawShowcase`、`renderCollectionView`、`openOddsModal` 使用。 | ← [`poolInfo`](#u-478f23bed9) [`codexProgress`](#u-a191cf0a6f) [`showcaseCards`](#u-861b4e9861) [`renderDrawShowcase`](#u-cbfaaa5810) [`renderCollectionView`](#u-6714b84c03) [`openOddsModal`](#u-2071bc9c1d) |
| <a id="u-89d59b53bf"></a>L455 | 回调 | ↳ `(S.catalog.cards \|\| []).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-1a11130a4a"></a>L458 | 回调 | ↳ `(issue.cards \|\| []).map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-ef384554f7"></a>L461–465 | 函数 | `formatPercent(value)` | 把 0~1 的概率格式化为百分比字符串：不小于 1% 时保留 2 位小数，小于 1% 时保留 4 位，小于 0.001% 时保留 6 位。概率表里用来显示每一类和单款的概率。 | ← [`openOddsModal`](#u-2071bc9c1d) |
| <a id="u-2506b0cc86"></a>L468–475 | 函数 | `chosenTheme()` | 玩家自己选过的主题：读 `localStorage` 的 `ark-theme`，只认 `light` 和 `dark`，没选过或读取抛错返回 `null`。 | ← [`readStoredTheme`](#u-30a2782824) [`initEvents`](#u-3c178aa249) |
| <a id="u-57d84d4044"></a>L477 | const | `systemDark` | 系统深色模式的媒体查询，没选过主题时用它，系统切换时也监听它。 |  |
| <a id="u-30a2782824"></a>L478–481 | 函数 | `readStoredTheme()` | 启动时该用的主题：玩家选过（`chosenTheme`）就用选的，否则跟随系统；安卓 APP 里的网页读不到系统明暗，改问外壳的 `ArkApp.isNight`。 | → [`chosenTheme`](#u-2506b0cc86)<br>← [`initEvents`](#u-3c178aa249) [`boot`](#u-fd743ea647) |
| <a id="u-438a62bf6e"></a>L483–495 | 函数 | `applyTheme(theme, persist = true)` | 应用主题：把 `S.theme` 规整为 `light`/`dark`，切换 `document.body` 的 `theme-dark` / `theme-light` 类，同步 `#themeToggle` 的 `aria-checked`（深色为 `true`），并用 `setSystemBars` 同步系统栏颜色，用 `intro.setDark` 让入场画面换色。股市视图已创建时调 `marketView.redraw()` 让 K 线换色。`persist` 为真（默认）时写入 `localStorage` 的 `ark-theme`，写失败被忽略；`showGame` 以 `persist=false` 调用。 | → [`setSystemBars`](#u-ec9fb715c5)<br>← [`toggleTheme`](#u-2ea6087a7f) [`showGame`](#u-e2d8fc4460) [`initEvents`](#u-3c178aa249) [`boot`](#u-fd743ea647) |
| <a id="u-0bcd9502b6"></a>L497–508 | 函数 | `animateThemeWash(targetTheme)` | 主题切换时的全屏过渡遮罩动画：给 `#themeWash` 设置目标主题对应的 135° 渐变背景，移除再加回 `active` 类（中间读 `offsetWidth` 强制重排以重启 CSS 动画），并用模块级 `themeWashTimer` 在 980ms 后移除 `active`。`refs.themeWash` 不存在时直接返回。 | ← [`toggleTheme`](#u-2ea6087a7f) |
| <a id="u-85ca70ca73"></a>L507 | 回调 | ↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-2ea6087a7f"></a>L510–514 | 函数 | `toggleTheme()` | `#themeToggle` 的点击处理函数：把 `S.theme` 在 `dark` 与 `light` 之间取反，先 `animateThemeWash(next)` 播过渡动画，再 `applyTheme(next)`（会持久化到 `ark-theme`）。 | → [`animateThemeWash`](#u-0bcd9502b6) [`applyTheme`](#u-438a62bf6e) |
| <a id="u-5176cd2e9e"></a>L516–523 | 函数 | `formatCompactAmount(value)` | 余额的紧凑显示：绝对值不小于 1 亿显示为 `x亿`，不小于 1 万显示为 `x万`（最多 2 位小数并去掉尾零），其余用 `Math.trunc` 截断成整数字符串；非有限数返回 `'0'`。`renderHeader` 用它写顶栏的 `#balance`。 | → [`trim`](#u-a2f6bf1f3b)<br>← [`renderHeader`](#u-9640ba2535) [`renderMeView`](#u-b3a34a1f43) |
| <a id="u-a2f6bf1f3b"></a>L519 | 函数 | ↳ `trim(n)` | `formatCompactAmount` 的内部小工具：`n.toFixed(2)` 后用正则 `/\.?0+$/` 去掉末尾的零及多余的小数点（如 `1.50` → `1.5`，`10.00` → `10`）。 | ← [`formatCompactAmount`](#u-5176cd2e9e) |
| <a id="u-d4d4446761"></a>L525–528 | 函数 | `formatExactAmount(value)` | 余额的精确显示：有限数则 `Math.trunc` 后转字符串，否则返回 `'0'`。`renderHeader` 用它写余额浮层里的 `#balanceExact`。 | ← [`renderHeader`](#u-9640ba2535) |
| <a id="u-a73b6273ba"></a>L530–538 | 函数 | `toggleBalancePopover(forceOpen)` | 打开或关闭余额详情浮层 `#balancePopover`：`forceOpen` 为布尔值时按其值，否则按浮层当前是否带 `hidden` 类取反；同时切换 `#balanceButton` 的 `open` 类和 `aria-expanded`。`#balanceButton` 的点击监听不带参数调用它。 | ← [`closeBalancePopover`](#u-06480a7e0b) [`initEvents`](#u-3c178aa249) |
| <a id="u-06480a7e0b"></a>L540–542 | 函数 | `closeBalancePopover()` | 等价于 `toggleBalancePopover(false)`。在点击 `#balanceWrap` 之外、按 Esc、`showGame`、`showEntry`、`openDrawConfirm` 时被调用以收起余额浮层。 | → [`toggleBalancePopover`](#u-a73b6273ba)<br>← [`showGame`](#u-e2d8fc4460) [`showEntry`](#u-00d42cb845) [`openDrawConfirm`](#u-21dfcca76f) [`initEvents`](#u-3c178aa249) [`closeTopLayer`](#u-609d1e18d8) |
| <a id="u-9640ba2535"></a>L544–555 | 函数 | `renderHeader()` | 用 `S.state` 刷新余额和「我的」页的账户信息：`#balance`（紧凑）与 `#balanceExact`（精确）余额，`#meName` 显示名，`#meAvatar` 头像，`#playerLine` 写玩家编号和绑定状态。已注册时隐藏 `#bindButton` 和 `#deleteGuestButton`。`S.state` 为空时不做事；各处状态更新后都会调用。 | → [`formatCompactAmount`](#u-5176cd2e9e) [`formatExactAmount`](#u-d4d4446761) [`ownerLabel`](#u-bc32acc0e3) [`avatarElement`](#u-03d8ab0c66) [`avatarGlyph`](#u-123515b71c)<br>← [`onSaved`](#u-d0a6d8c912) [`setBalance`](#u-a4a078cc27) [`warehouseDeps.recycle`](#u-0b0a159791) [`render`](#u-c5d2d555eb) [`showGame`](#u-e2d8fc4460) [`refreshState`](#u-4aa4daa378) …+4 |
| <a id="u-bc32acc0e3"></a>L558–561 | 函数 | `ownerLabel()` | 自己对外显示的名字：昵称，没有则是 `PASS-` 加编号末 4 位，与服务器的 `ownerLabel` 一致。 | ← [`renderHeader`](#u-9640ba2535) [`renderCodexShowcase`](#u-3cd29cd67b) |
| <a id="u-123515b71c"></a>L562 | 函数 | `avatarGlyph()` | 没上传头像时显示的字：昵称的第一个字，没有昵称返回空串，头像组件会改用徽记。 | ← [`renderHeader`](#u-9640ba2535) [`openProfileModal`](#u-2e7bea8095) |
| <a id="u-2e7bea8095"></a>L564–575 | 函数 | `openProfileModal()` | 打开「编辑资料」弹窗（`openProfileEditor`），由「我的」页的头像一行触发；没有存档时不做事。 | → [`openProfileEditor`](#u-1b1f7e4b0e) [`avatarGlyph`](#u-123515b71c)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-d0a6d8c912"></a>L568–573 | 函数 | ↳ `onSaved(profile)` | 资料保存成功后把新资料写回 `S.state.profile`，重绘头部和当前视图并提示。 | → [`renderHeader`](#u-9640ba2535) [`renderActiveView`](#u-371f8fe1f0) [`showToast`](#u-739c39877b) |
| <a id="u-a4a078cc27"></a>L577–581 | 函数 | `setBalance(balance)` | 只更新余额的入口：写入 `S.state.balance` 并重绘头部；股市、首页卡片和从农庄回来时余额变了就调用，未登录时忽略。 | → [`renderHeader`](#u-9640ba2535)<br>← [`onLeave`](#u-2860a82219) |
| <a id="u-a191cf0a6f"></a>L584–588 | 函数 | `codexProgress()` | 返回图鉴进度 `{ unlocked, hidden, total }`：已点亮款数和总款数都不含大隐藏，抽到过的大隐藏单独记在 `hidden`；资料没加载时总数按 784 算。首页、「我的」、仓库和图鉴共用。 | → [`getPoolCards`](#u-6223e70256)<br>← [`renderMeView`](#u-b3a34a1f43) [`warehouseDeps.read`](#u-18f492be78) [`renderCollectionView`](#u-6714b84c03) |
| <a id="u-fa8246592c"></a>L586 | 回调 | ↳ `keys.filter(fn) callback(key)` | （内联小回调） |  |
| <a id="u-b3a34a1f43"></a>L590–603 | 函数 | `renderMeView()` | 渲染「我的」页的数字：缘元、累计抽取、图鉴进度百分比，以及仓库张数、图鉴点亮数、自动售卖开关状态和卡片画质那一行。未登录时不渲染；账号信息由 `renderHeader` 负责。 | → [`codexProgress`](#u-a191cf0a6f) [`formatCompactAmount`](#u-5176cd2e9e) [`ownedInstances`](#u-5bb0731e60) [`paintQualityRow`](#u-db89a10931)<br>← [`render`](#u-c5d2d555eb) [`renderActiveView`](#u-371f8fe1f0) |
| <a id="u-0b6f0299b2"></a>L598 | 回调 | ↳ `[ ['缘元', formatCompactAmount(S.state.balance)], ['累计抽取', Nu…([label, value])` | （内联小回调） |  |
| <a id="u-0a4dbdc158"></a>L606–614 | 函数 | `recentCards(limit)` | 取仓库里最近得到的若干张通行证（按 `instance_id` 倒序），返回编号、名称、品质类名 `tier`（`tierClass`）和卡面 HTML，供首页「最近抽到」使用。 | → [`ownedInstances`](#u-5bb0731e60) [`displayName`](#u-eb664b74cb) [`tierClass`](#u-19c7ad1fe8) [`cardFaceHtml`](#u-76462b5f7b) |
| <a id="u-e4984d166a"></a>L608 | 回调 | ↳ `[...ownedInstances()] .sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-b957bd2f7a"></a>L610–613 | 回调 | ↳ `[...ownedInstances()] .sort((a, b) => Number(b.instance_id …(item)` | 把一件藏品转成首页卡片数据：编号、名称、品质类名（品质优先用藏品自身的，棱彩版另加 `prism`）和卡面 HTML。 |  |
| <a id="u-6bc8a7e599"></a>L616–628 | 函数 | `renderPoolBar()` | 渲染卡池切换按钮到 `#poolList`：固定的混盒池（`data-series="0"`，文字 `MIX`，带 `mix` 类）加 `S.state.featured` 中每期一个 `button.draw-pool`（文字 `#N`，底色 `--coat` 取自 `coatOf`），当前 `S.selectedSeries` 的按钮带 `aria-selected="true"` 并滚动到可见处。若已选的期号不再出现在 `featured`（每日轮换后）则先把 `S.selectedSeries` 重置为 0；末尾调用 `updateRotationCountdown()`。 | → [`esc`](#u-61d3a3764a) [`coatOf`](#u-6f701bb39d) [`poolInfo`](#u-478f23bed9) [`poolName`](#u-72c06abdc8) [`updateRotationCountdown`](#u-9b2f9571b6)<br>← [`renderDrawView`](#u-b8f7a70b92) |
| <a id="u-6e8d36d6d3"></a>L621–625 | 回调 | ↳ `[0, ...featured].map(fn) callback(number)` | 生成一个卡池按钮 `button.draw-pool`：混盒池加 `mix` 类、显示 `MIX`，期数池显示 `#N` 并把盒子颜色写进 `--coat`；用 `aria-selected` 标出当前池，`aria-label` 用 `poolName`，点击由 `#poolList` 的委托按 `data-series` 处理。 |  |
| <a id="u-73fecace0a"></a>L630–635 | 函数 | `poolNumbers()` | 返回当前可选的卡池编号数组 `[0, ...featured]`：0 代表混盒池，其后是 `S.state.featured` 里转成整数的期号。`selectPool` 用它校验入参是否合法。 | ← [`selectPool`](#u-d3be36d412) |
| <a id="u-c9b76275cc"></a>L632 | 回调 | ↳ `S.state.featured.map(Number).filter(fn) callback(n)` | （内联小回调） |  |
| <a id="u-d3be36d412"></a>L637–646 | 函数 | `selectPool(series)` | 切换当前卡池：`S.busy` 为真、`S.state` 为空或编号不在 `poolNumbers()` 中时忽略；否则写 `S.selectedSeries`，清空 `S.lastResults`、`S.lastCost` 并把 `S.resultsOpen` 置假（收起上一次结果），然后 `renderDrawView()`。由 `#poolList` 上对 `button[data-series]` 的点击委托调用。 | → [`poolNumbers`](#u-73fecace0a) [`renderDrawView`](#u-b8f7a70b92)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-861b4e9861"></a>L648–683 | 函数 | `showcaseCards()` | 挑出抽卡页主视觉要展示的最多 6 张卡：先把 `S.catalog.cards`（去掉不再产出的 `retired`）按 `card.id` 去重并保留 `stage` 最高的形态；当前选的是期数池时优先放该池的卡（`getPoolCards`），再按常量 `SHOWCASE_CARD_IDS` 的顺序补齐，仍不足 6 张则用目录里剩余的卡补满。 | → [`getPoolCards`](#u-6223e70256)<br>← [`renderDrawShowcase`](#u-cbfaaa5810) |
| <a id="u-ef73e64186"></a>L649 | 回调 | ↳ `(S.catalog?.cards \|\| []).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-cbfaaa5810"></a>L685–699 | 函数 | `renderDrawShowcase()` | 渲染抽卡页主视觉区：`#drawTitle` 写卡池名，`#drawLede` 写本期干员名单（混盒池写总期数与「每盒随机 1 款」），`#drawRoster` / `#drawRosterLit` 写本池款数和已点亮数（按 `S.state.unlocked` 统计），并同步 `#drawCodexBtn` 的 `aria-label`；把 `showcaseCards()` 的最多 6 张卡面（外层类名来自 `tierClass`）写入 `#drawShowcase`。当前视图是抽卡页时再调 `drawStage.show(pool)` 切换待机盒子。 | → [`poolInfo`](#u-478f23bed9) [`getPoolCards`](#u-6223e70256) [`showcaseCards`](#u-861b4e9861) [`esc`](#u-61d3a3764a) [`tierClass`](#u-19c7ad1fe8) [`cardFaceHtml`](#u-76462b5f7b)<br>← [`renderDrawView`](#u-b8f7a70b92) |
| <a id="u-7186cec9cd"></a>L689 | 回调 | ↳ `getPoolCards(S.selectedSeries).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-56cf2d8c04"></a>L692 | 回调 | ↳ `pool.operators.map(fn) callback(operator)` | （内联小回调） |  |
| <a id="u-30f0d6db07"></a>L697 | 回调 | ↳ `showcaseCards().map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-1e207385cb"></a>L701–719 | 函数 | `renderActions()` | 按余额 `S.state.balance`、单价 `costFor()`、混盒池剩余次数 `mixedLeft()`（期数池视为无限）和 `S.busy` 刷新抽卡操作区：`#singleBtn` / `#tenBtn` / `#manyBtn`（1 / 10 / 100 抽）里 `b` 的总价，钱或次数不够时加 `lack` 类把价格标红，但按钮仍可点（点了由 `openDrawConfirm` 说明差多少），只有 `S.busy` 时禁用；另外更新 `#autoSellBtn` 的文案「自动售卖 开/关」、`aria-pressed`（取 `S.state.auto_sell_cfg.enabled`）和禁用态，以及 `#oddsBtn` 的禁用态。除 `renderDrawView` 外，`performDraw` 在置忙和结束时也单独调用它。 | → [`costFor`](#u-6e60ff2f40) [`mixedLeft`](#u-f1fae0fa8e)<br>← [`renderDrawView`](#u-b8f7a70b92) [`performDraw`](#u-bce94988f7) |
| <a id="u-9d2fe7d93f"></a>L722–733 | 函数 | `passTile(card, item, { key, attrs, fresh = false, sold = 0, lazy = true, count = 1 })` | 一张通行证格子的模板 `article.pass-tile`，抽卡结果和仓库共用：带 `tierClass` 给出的类名（分档 `r-*`、星级 `s-*`，棱彩版另有 `prism`）、可聚焦的按钮语义和调用方给的 `attrs`（如 `data-result-index`、`data-instance-id`）。内容是完整卡面、`fresh` 时的「新」标、特殊款式和大隐藏的款式名角标 `.tile-finish`、`sold` 大于 0 时的「已回收 +金额」、名称、官方星级与阶段、磨损等级与四位钢印号；`lazy` 决定卡图是否懒加载；`count` 大于 1 时加 `stacked` 类，画成一摞并显示「×张数」，只有一张时才写上 `data-instance-id`，手指按下去就能认出是哪张、提前备卡。 | → [`displayName`](#u-eb664b74cb) [`toneOf`](#u-c794813f47) [`finishOf`](#u-d9779b911c) [`passSeed`](#u-f63050f9f6) [`esc`](#u-61d3a3764a) [`tierClass`](#u-19c7ad1fe8) …+5<br>← [`renderResults`](#u-ff903a3c82) |
| <a id="u-ff903a3c82"></a>L735–760 | 函数 | `renderResults()` | 渲染抽卡结果面板 `#drawResultsPanel`：`S.lastResults` 为空或 `S.resultsOpen` 为假时加 `hidden`（结果为空时还清空 `#resultSummary` 和 `#results`）并返回；否则显示面板，在 `#resultSummary` 写汇总（`抽取 N 次 · 消耗 {S.lastCost} 缘元`，有则追加 `新点亮 X 款`、`自动售卖 Y 张 +金额`），并把每条结果用 `passTile` 画成格子写入 `#results`（前 12 张立即加载图片，其余懒加载）。 | → [`passTile`](#u-9d2fe7d93f)<br>← [`renderDrawView`](#u-b8f7a70b92) |
| <a id="u-03d1db309f"></a>L746 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-867c623c24"></a>L747 | 回调 | ↳ `sold.reduce(fn) callback(sum, r)` | （内联小回调） |  |
| <a id="u-147c4bfe68"></a>L748 | 回调 | ↳ `results.filter(fn) callback(r)` | （内联小回调） |  |
| <a id="u-3fbdae1578"></a>L757–759 | 回调 | ↳ `results.map(fn) callback(result, index)` | 把单条抽卡结果交给 `passTile` 画成格子，带 `data-result-index` 供点击委托用；新点亮的有「新」标，自动卖掉的显示回收金额，前 12 张立即加载图片，其余懒加载。 |  |
| <a id="u-b8f7a70b92"></a>L762–767 | 函数 | `renderDrawView()` | 抽卡视图的总渲染入口：依次调用 `renderPoolBar`（末尾会更新轮换倒计时）、`renderDrawShowcase`、`renderActions`、`renderResults`。被 `renderActiveView`（默认分支）、`selectPool` 和 `performDraw` 的失败分支调用。 | → [`renderPoolBar`](#u-6bc8a7e599) [`renderDrawShowcase`](#u-cbfaaa5810) [`renderActions`](#u-1e207385cb) [`renderResults`](#u-ff903a3c82)<br>← [`selectPool`](#u-d3be36d412) [`renderActiveView`](#u-371f8fe1f0) [`performDraw`](#u-bce94988f7) |
| <a id="u-8c537ef3be"></a>L770–785 | const | `warehouseDeps` 键：`read` `esc` `passTile` `openModal` `closeModal` `showToast` `finishOf` `openCard` `onError` `recycle` | 交给仓库界面的数据和能力：读存档、图鉴进度和正在展示的那张，格子模板、弹窗、提示、款式、打开检视器和回收接口。 |  |
| <a id="u-18f492be78"></a>L771–773 | 函数 | ↳ `warehouseDeps.read()` | 返回仓库渲染要用的数据：持有的卡、卡牌表、正在展示的实例号，以及图鉴点亮数和总数。 | → [`ownedInstances`](#u-5bb0731e60) [`latestShowcaseSlot`](#u-991a6c7b68) [`codexProgress`](#u-a191cf0a6f) |
| <a id="u-9873dc905f"></a>L775 | 函数 | ↳ `warehouseDeps.finishOf(card, item)` | 算出一张持有的卡是哪种款式，和检视器用同一套规则。 | → [`finishOf`](#u-d9779b911c) [`toneOf`](#u-c794813f47) [`passSeed`](#u-f63050f9f6) |
| <a id="u-aebe51f7d0"></a>L777 | 函数 | ↳ `warehouseDeps.onError(error)` | 出错时交给 `handleApiError`，登录过期会回到登录页。 | → [`handleApiError`](#u-9fd2781a06) |
| <a id="u-0b0a159791"></a>L778–784 | 函数 | ↳ `async warehouseDeps.recycle(ids)` | 请求 `./api/recycle` 回收指定的几张，换上新存档，重绘头部和当前视图，返回回收了几张和得到多少缘元。 | → [`api`](#u-aed439d6f5) [`requestId`](#u-161d4a70db) [`applyServerState`](#u-edf213a8b0) [`renderHeader`](#u-9640ba2535) [`renderActiveView`](#u-371f8fe1f0) |
| <a id="u-db825570e5"></a>L787–796 | 函数 | `buildCollectionSelect()` | 一次性构建图鉴的来源下拉框 `#collectionIssue`：`全部来源`（值 `0`）加按期号升序排列的各期选项；若 `S.collectionIssue` 不在选项中则重置为 `'0'`，并把下拉框的值同步为它。完成后置 `S.collectionSelectBuilt = true`，之后再调用直接返回；目录未加载时也返回。由 `renderCollectionView` 调用。 | → [`pad`](#u-57af040b61)<br>← [`renderCollectionView`](#u-6714b84c03) |
| <a id="u-6bba89e971"></a>L789 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-040eaca280"></a>L790–792 | 回调 | ↳ `issues.map(fn) callback(issue)` | 为每一期生成一个 `<option value="{issue.number}">`，文案为 `源文件 {两位补零期号} · 第 N 期`。 |  |
| <a id="u-665ae3227e"></a>L793 | 回调 | ↳ `[...refs.collectionIssue.options].some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-fd094c4b44"></a>L798–802 | 函数 | `selectedShowcase()` | 返回当前生效的展示位 `{ item, custom }`：有自定义展示实例（`latestShowcaseSlot()`）时 `custom: true`；否则 `item` 取 `bestInstanceFor()`（仓库为空时为 `null`），`custom: false`。被 `renderCodexShowcase`、`openShowcasePicker`、`openShowcaseViewer` 使用。 | → [`latestShowcaseSlot`](#u-991a6c7b68) [`bestInstanceFor`](#u-5158988477)<br>← [`renderCodexShowcase`](#u-3cd29cd67b) [`openShowcasePicker`](#u-a0a54b8e31) [`openShowcaseViewer`](#u-d2c51fd7fa) |
| <a id="u-e4ee1c0a00"></a>L804–806 | 函数 | `showcaseCardFor(item)` | 用实例的 `item.key` 在 `S.cardMap` 查出对应的卡片定义；`item` 为空或目录里没有这张卡时返回 `null`。 | ← [`renderCodexShowcase`](#u-3cd29cd67b) [`openShowcaseViewer`](#u-d2c51fd7fa) |
| <a id="u-3cd29cd67b"></a>L808–842 | 函数 | `renderCodexShowcase()` | 渲染图鉴页顶部的「我的展示」面板到 `#collectionShowcase`：没有可展示的实例或卡片时输出空态和 `去抽通行证` 按钮（`data-showcase-action="draw"`）；否则左边是卡面缩略图（点开 3D），右边是来源（自选或成色最好）、卡名、官方星级、阶段与款式、磨损等级与百分比、钢印号，按钮有「换一张」「复制链接」和自选时的「恢复自动」，最下面是展示名（`ownerLabel()`）。款式和颜色按实例记下的分档查；面板带 `tierClass` 给出的类名，决定光晕颜色。 | → [`selectedShowcase`](#u-fd094c4b44) [`showcaseCardFor`](#u-e4ee1c0a00) [`displayName`](#u-eb664b74cb) [`toneOf`](#u-c794813f47) [`finishOf`](#u-d9779b911c) [`passSeed`](#u-f63050f9f6) …+9<br>← [`renderCollectionView`](#u-6714b84c03) |
| <a id="u-60f83017ab"></a>L844–857 | 函数 | `showcaseOptionMarkup(item, currentId)` | 生成展示选择器中的一行 `button.showcase-option`（`data-showcase-instance` 为实例 id）：卡面图、名称、`星级 阶段 · #序列号 · 磨损 raw / percent`，与 `currentId` 相同的一项加 `active` 并标 `当前展示`，其余标 `选择`。卡片定义查不到时返回空串。 | → [`wearParts`](#u-848d6d3d42) [`esc`](#u-61d3a3764a) [`cardFaceHtml`](#u-76462b5f7b) [`displayName`](#u-eb664b74cb) [`starsOf`](#u-2e13de2598) [`stageOf`](#u-201b2b797a) …+1<br>← [`openShowcasePicker`](#u-a0a54b8e31) |
| <a id="u-a0a54b8e31"></a>L859–884 | 函数 | `openShowcasePicker()` | 打开「自定义展示」模态框（`openModal`）：把持有实例按磨损升序、稀有度降序排好，用 `showcaseOptionMarkup` 列出；仓库为空时只弹 `showToast('仓库里还没有可以展示的通行证。', 'error')`。渲染后给 `#showcaseAutoBtn`（恢复自动）绑定 `saveShowcase(null)`，给每个 `[data-showcase-instance]` 按钮绑定 `saveShowcase(实例id)`。由展示面板的 `pick` 按钮触发。 | → [`ownedInstances`](#u-5bb0731e60) [`rankOf`](#u-7d2501a64b) [`showToast`](#u-739c39877b) [`selectedShowcase`](#u-fd094c4b44) [`openModal`](#u-9405a2d482) [`showcaseOptionMarkup`](#u-60f83017ab) …+1<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-b96fe143a7"></a>L860–867 | 回调 | ↳ `[...ownedInstances()].sort(fn) callback(a, b)` | 展示选择器的排序比较器：`wear_float` 小者在前，相同再按卡片星级（`rankOf`）降序（`S.cardMap` 查不到的卡按最低档算）。比 `bestInstanceFor` 的比较器少了 `instance_id` 这一级，磨损与稀有度都相同时保持 `ownedInstances()` 的原有顺序，所以并列时列表首项不一定是 `bestInstanceFor()` 选出的那一张。 |  |
| <a id="u-5ed4594192"></a>L878 | 回调 | ↳ `items.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-49912180f8"></a>L880 | 回调 | ↳ `refs.modalBody.querySelector('#showcaseAutoBtn')?.addEventL…()` | （内联小回调） |  |
| <a id="u-70462f37af"></a>L881–883 | 回调 | ↳ `refs.modalBody.querySelectorAll('[data-showcase-instance]')…(button)` | 给模态框里每个选项按钮绑定点击：把 `button.dataset.showcaseInstance` 转成数字后调用 `saveShowcase`。 |  |
| <a id="u-e500b9ec39"></a>L882 | 回调 | 　↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-77bd610dea"></a>L886–895 | 函数 | `async saveShowcase(instanceId)` | 保存展示位：通过 `api('showcase', { instance_id })` 调 `POST ./api/showcase`，`instanceId` 为 `null` 表示恢复自动（成色最佳）。成功后 `closeModal()`、`await refreshState()` 重拉状态并重绘，再 toast `展示已自定义。` 或 `已恢复自动展示成色最好的通行证。`；失败交给 `handleApiError`（401 回到登录入口，服务端另有 400 参数错误、404 实例不存在等，以错误 toast 显示）。 | → [`api`](#u-aed439d6f5) [`closeModal`](#u-e83dc24a90) [`refreshState`](#u-4aa4daa378) [`showToast`](#u-739c39877b) [`handleApiError`](#u-9fd2781a06)<br>← [`openShowcasePicker`](#u-a0a54b8e31) [`initEvents`](#u-3c178aa249) |
| <a id="u-754a8a6857"></a>L897–904 | 函数 | `async copyShowcaseLink()` | 复制公开展示链接：以当前页面地址为基准解析 `./showcase.html`，清空原有查询串后加 `u={S.state.player}`，用 `copyText` 复制，成功或失败都用 toast 告知；没有 `S.state.player` 时直接返回。 | → [`copyText`](#u-7a8eabff69) [`showToast`](#u-739c39877b)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-d2c51fd7fa"></a>L906–915 | 函数 | `openShowcaseViewer()` | 打开「我的公开展示」那张通行证的 3D 查看器：用 `selectedShowcase()` 取当前展示实例（自定义展示位，否则仓库里成色最好的一张），`showcaseCardFor` 取卡牌后调用 `openItemViewer(card, item, { owned: true, boxLabel: '公开展示位', … })`；没有实例或卡牌时直接返回。由图鉴页 `#collectionShowcase` 上 `data-showcase-action` 为 `view` 的点击委托触发。 | → [`selectedShowcase`](#u-fd094c4b44) [`showcaseCardFor`](#u-e4ee1c0a00) [`openItemViewer`](#u-1aa3f99bb4)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-3866684a38"></a>L917–925 | 函数 | `openCodexFormViewer(cardKey)` | 图鉴里点某个形态时打开 3D 查看器：按 `cardKey` 从 `S.cardMap` 取卡，用 `bestInstanceFor([card.key])` 找仓库中该款磨损最低的实例；有实例则以 `owned: true`、`boxLabel: '仓库持有'` 打开，没有则 `item` 为 `null`、以 `'图鉴预览'` 预览。由 `#collectionGrid` 上 `.dex-form` 的点击委托（`initEvents`）调用。 | → [`bestInstanceFor`](#u-5158988477) [`openItemViewer`](#u-1aa3f99bb4)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-6714b84c03"></a>L927–981 | 函数 | `renderCollectionView()` | 渲染图鉴视图：先 `buildCollectionSelect()`、`renderCodexShowcase()`，再按 `S.collectionIssue`（`0` 表示全部期数并按 `number` 升序，否则只取 `S.issueMap` 中那一期）生成各期的 `<details class="dex-source">`，写入 `refs.collectionGrid.innerHTML`，并把「已点亮 x / total · 共 n 组 / m 张」写入 `refs.collectionSummary`（数字来自 `codexProgress`，抽到过大隐藏时另写「大隐藏 n」）。`S.state` 或 `S.catalog` 为空时不渲染，期数不存在时显示「没有找到这个源文件。」；被 `renderActiveView` 和 `#collectionIssue` 的 `change` 事件调用。 | → [`buildCollectionSelect`](#u-db825570e5) [`renderCodexShowcase`](#u-3cd29cd67b) [`codexProgress`](#u-a191cf0a6f) [`getPoolCards`](#u-6223e70256) [`displayName`](#u-eb664b74cb) [`esc`](#u-61d3a3764a) …+5<br>← [`renderActiveView`](#u-371f8fe1f0) [`initEvents`](#u-3c178aa249) |
| <a id="u-b897851a6b"></a>L935 | 回调 | ↳ `[...(S.catalog.issues \|\| [])].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-347969b727"></a>L939–978 | 回调 | ↳ `issueList.map(fn) callback(issue)` | 处理单期：`getPoolCards(Number(issue.number))` 取该期卡牌，按 `card.id`（同一干员）分组并保持出现顺序，同时累加外层的 `groupCount`/`cardCount`。返回一个默认展开的 `<details class="dex-source" open data-source>`，摘要为「源文件 NN · 第 N 期」和「x 位干员 · y 张」；该期没有卡时返回空串。 |  |
| <a id="u-6500154798"></a>L955–970 | 回调 | 　↳ `groups.map(fn) callback(group)` | 把一个干员分组渲染成 `<article class="dex-pair">`：头部是干员名 `group.title` 和「单/双/三/四形态」（按张数），下方 `.dex-forms` 放各形态按钮，每行两个，抽到过的大隐藏（阶段 3、4）排在后面，没抽到过的不显示，也不算进形态数。 |  |
| <a id="u-a7034aa544"></a>L957 | 回调 | 　　↳ `[3, 4].map(fn) callback(stage)` | （内联小回调） |  |
| <a id="u-1d1781f423"></a>L957 | 回调 | 　　↳ `` [3, 4].map((stage) => S.cardMap.get(`${group.id}:${stage}`)…(card) `` | （内联小回调） |  |
| <a id="u-56a3d598cf"></a>L958–965 | 回调 | 　　↳ `[...group.cards, ...found].map(fn) callback(card)` | 图鉴里的一个形态按钮 `.dex-form`（`data-card-key`）：卡面、官方星级加阶段（大隐藏写「大隐藏」）、已点亮或未点亮；未点亮的加 `locked`。 |  |
| <a id="u-4b2d87cfee"></a>L984–1025 | 函数 | `async openWelfare()` | 打开签到与低保弹窗：先请求 `welfare` 取状态，再渲染两行领取按钮，领取成功后刷新首页的签到按钮，在「我的」页时一并更新数字；请求失败交给 `handleApiError`。 | → [`render`](#u-c5d2d555eb) [`api`](#u-aed439d6f5) [`handleApiError`](#u-9fd2781a06)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-c5d2d555eb"></a>L985–1019 | 函数 | ↳ `render(status)` | `openWelfare` 内的渲染函数：按服务器状态生成弹窗内容和按钮可用性，有签到加成时显示「额外加送」的数额，并绑定领取点击；领取成功后用新状态重新渲染。 | → [`openModal`](#u-9405a2d482) [`api`](#u-aed439d6f5) [`renderHeader`](#u-9640ba2535) [`showToast`](#u-739c39877b) [`renderMeView`](#u-b3a34a1f43) [`handleApiError`](#u-9fd2781a06)<br>← [`openWelfare`](#u-4b2d87cfee) |
| <a id="u-9c46d9c30c"></a>L1000–1017 | 回调 | 　↳ `async button.addEventListener('click') callback()` | 领取按钮的点击回调：请求 `welfare_checkin` 或 `welfare_relief`，成功后更新余额、提示并重绘弹窗，再同步首页签到按钮和「我的」页数字；401 交给 `handleApiError`，其他错误提示后恢复按钮。 |  |
| <a id="u-371f8fe1f0"></a>L1027–1037 | 函数 | `renderActiveView()` | 按 `S.view` 分派到对应视图的渲染函数：`'market'` → `marketView.show()`，`'guide'` → `guide.render()` 加 `homeView.show()`，`'me'` → `renderMeView`，`'inventory'` → `warehouse.render()`，`'collection'` → `renderCollectionView`，其余（即 `'draw'`）→ `renderDrawView`；`S.state` 为空不渲染。在 `setView`、`refreshState` 以及抽卡、保存自动售卖、绑定账号成功后被调用。 | → [`renderMeView`](#u-b3a34a1f43) [`renderCollectionView`](#u-6714b84c03) [`renderDrawView`](#u-b8f7a70b92)<br>← [`onSaved`](#u-d0a6d8c912) [`warehouseDeps.recycle`](#u-0b0a159791) [`paintView`](#u-bbfb01a777) [`refreshState`](#u-4aa4daa378) [`performDraw`](#u-bce94988f7) [`openAutoSellModal`](#u-164ed7a1df) …+2 |
| <a id="u-779fe9ed42"></a>L1040–1061 | 函数 | `setView(view, { after, quiet = false } = {})` | 切换主视图（`guide`/`draw`/`market`/`me`/`inventory`/`collection`）：写 `S.view`，更新 `.tab-link` 的 `active` 与 `aria-current`（仓库和图鉴算在「我的」下）并移动导航滑块，再交给 `glide` 带过渡地执行 `paintView`；往右、往左、进二级页、回上级的方向由导航顺序决定。`farm`、`duel`、`expedition` 不是这里的视图，先交给 `frames.open()`，由它盖在主页上显示。从普通视图进入仓库或图鉴时，把来源记入 `S.subReturnView` 供返回。`after` 在新页面画好后执行；`quiet` 为真或还在同一页时不做过渡。 | → [`tabOf`](#u-604e18bad6) [`swap`](#u-da3baa417e) [`glide`](#u-e6cf71f419) [`orderOf`](#u-af472cc0f0)<br>← [`showGame`](#u-e2d8fc4460) [`initEvents`](#u-3c178aa249) [`handleBack`](#u-8963a16686) [`openMarket`](#u-d829edd79a) [`openView`](#u-f3cc3f6950) [`openView`](#u-908c62b06b) |
| <a id="u-604e18bad6"></a>L1043 | 函数 | ↳ `tabOf(name)` | 页面属于导航栏的哪一项：仓库和图鉴归「我的」，其余就是自己。 | ← [`setView`](#u-779fe9ed42) [`orderOf`](#u-af472cc0f0) |
| <a id="u-af472cc0f0"></a>L1044 | 函数 | ↳ `orderOf(name)` | 页面在导航栏里的次序，用来判断过渡往哪边滑。 | → [`tabOf`](#u-604e18bad6)<br>← [`setView`](#u-779fe9ed42) |
| <a id="u-092aa3acf0"></a>L1044 | 回调 | 　↳ `refs.navLinks.findIndex(fn) callback(link)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-da3baa417e"></a>L1053–1058 | 函数 | ↳ `swap()` | 过渡里真正换内容的一步：画出新页面并执行 `after`。过渡会晚一帧，所以先确认目标页没再变、也没退出登录。 | → [`paintView`](#u-bbfb01a777) [`after`](#u-c2b0934336)<br>← [`setView`](#u-779fe9ed42) |
| <a id="u-bbfb01a777"></a>L1063–1077 | 函数 | `paintView(view)` | 真正换页面内容：离开抽卡页时关掉抽卡确认框、停下待机盒子并收起结果面板；切换各 `#view-*` 容器的 `hidden`，停掉离开的股市和首页的轮询，切换 `body` 的 `view-draw` 类，然后 `renderActiveView()` 并把 `.content` 滚回顶部。 | → [`closeDrawConfirm`](#u-ffc151f8de) [`renderActiveView`](#u-371f8fe1f0)<br>← [`swap`](#u-da3baa417e) |
| <a id="u-e2d8fc4460"></a>L1080–1092 | 函数 | `showGame(hold)` | 进入游戏主界面：先放开 `S.busy`，再交给 `intro.leave` 在入场画面底下换好主页（显示 `#game`、加外壳的类、定主题、关浮层和弹窗、画头部和当前视图），然后化开露出来；`hold` 为真时停在标题画面，等人点一下。返回的 Promise 在完全进入主页后完成。只被 `loadSession` 调用。 | → [`applyTheme`](#u-438a62bf6e) [`closeBalancePopover`](#u-06480a7e0b) [`closeModal`](#u-e83dc24a90) [`renderHeader`](#u-9640ba2535) [`setView`](#u-779fe9ed42)<br>← [`loadSession`](#u-9cd6608e1b) |
| <a id="u-e7aa96c457"></a>L1082–1091 | 回调 | ↳ `intro.leave(fn) callback()` | 在入场画面底下执行：显示游戏界面、加上外壳用的类、定主题、关掉浮层和弹窗，再画头部和当前视图。 |  |
| <a id="u-00d42cb845"></a>L1095–1122 | 函数 | `showEntry(error = '', direct = true)` | 回到入场画面并清空会话态：`S.state = null`、调 `marketView.reset()` 停止轮询并清空股市数据、调 `homeView.hide()` 停止首页轮询、调 `drawStage.hide()` 停下抽卡页的待机盒子、`S.busy = false`，清 `S.lastResults`/`S.lastCost`/`S.resultsOpen`/`S.pendingDraw`，`S.subReturnView` 复位为 `'me'`，关闭抽卡确认框、退出全屏（`fullscreen.leave()`）、扔掉嵌着的农庄和新玩法（`frames.drop()`），关闭余额浮层与弹窗，隐藏 `#game`，移除 `game-open`/`view-draw`/`game-locked` 类；明暗沿用当前主题。`direct` 为真（默认）或有 `error` 时 `intro.show` 直接打开账号面板，否则先放标题画面。认证模式重置为登录、清空密码与确认密码框并恢复提交/游客按钮，`error` 显示在 `#authError`。被 `handleApiError` 的 401 分支、`performDraw` 的 401 分支、`logout`、注销游客成功后和 `boot` 调用。 | → [`closeDrawConfirm`](#u-ffc151f8de) [`closeBalancePopover`](#u-06480a7e0b) [`closeModal`](#u-e83dc24a90) [`setAuthMode`](#u-60b245b388)<br>← [`openDeleteGuestModal`](#u-0ff9ccd64e) [`logout`](#u-808e0bce51) [`handleApiError`](#u-9fd2781a06) [`performDraw`](#u-bce94988f7) [`boot`](#u-fd743ea647) [`onExpired`](#u-01a1a617fd) |
| <a id="u-60b245b388"></a>L1124–1135 | 函数 | `setAuthMode(mode)` | 切换登录/注册页签：只有传入 `'register'` 才进入注册态，其余一律归为 `'login'` 并写入 `S.authMode`。同步两个 tab 的 `active`/`aria-selected`、确认密码行 `#authConfirmWrap` 的显隐、提交按钮文字（「注册」/「登录」）、密码框的 `autocomplete`（`new-password`/`current-password`），并清空 `#authError`。 | ← [`showEntry`](#u-00d42cb845) [`initEvents`](#u-3c178aa249) |
| <a id="u-9cd6608e1b"></a>L1138–1158 | 函数 | `async loadSession(loading = false)` | ⚠️（代码已改，这段说明待核对）取回存档并进游戏：`api('state', {})` 拉取存档并 `applyServerState`，`S.catalog` 为空时再 `loadCatalog()`；随后复位卡池选择、上次抽卡结果、待确认抽卡、图鉴筛选（`S.collectionIssue = '0'`、`S.collectionSelectBuilt = false`）等 UI 状态，把 `S.view` 设为 `'guide'`、轮播用 `guide.reset()` 回到第一张；`loading` 为真（打开页面时已登录）先等载入画面的进度条走满，再停在标题画面等人点；`showGame()` 进了主页之后才检查更新，并用 `warmViewer()` 提前备好看卡要用的东西；1.2 秒后还登录着就用 `frames.prepare()` 先载好农庄、预取新玩法的文件。接口或卡表加载失败会把异常抛给调用方（`submitAuth`、`enterGuest`、`boot`）。 | → [`api`](#u-aed439d6f5) [`applyServerState`](#u-edf213a8b0) [`loadCatalog`](#u-63c3d5b2f4) [`showGame`](#u-e2d8fc4460) [`warmViewer`](#u-9806a33e74)<br>← [`submitAuth`](#u-bbbd3ed538) [`enterGuest`](#u-d68a8e914d) [`boot`](#u-fd743ea647) |
| <a id="u-91d7f3cc76"></a>L1157 | 回调 | ↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-e0e4146180"></a>L1160–1216 | 函数 | `openRecoverModal()` | 打开「找回密码」弹窗：表单 `#recoverForm` 含原注册邮箱、一次性恢复码（`RIPR` 开头，文案说明由站主核实后私发、2 小时内有效、重设后所有设备退出登录）、新密码与确认密码；取消按钮绑 `closeModal`，并注册 `submit` 回调。绑定在登录页 `#recoverLink` 的点击上。 | → [`openModal`](#u-9405a2d482) [`api`](#u-aed439d6f5) [`closeModal`](#u-e83dc24a90) [`showToast`](#u-739c39877b) |
| <a id="u-a8ca01e62e"></a>L1182–1215 | 回调 | ↳ `async form.addEventListener('submit') callback(event)` | 找回密码表单提交：恢复码去掉空白和 `-` 后转大写，必须匹配 `/^RIPR[A-Z0-9]{28}$/`；新密码按码点计至少 8 个字符且两次一致，否则在 `#recoverError` 提示并返回。通过后调用 `api('reset_password', { email, code, password })`，成功则关弹窗、把邮箱回填到 `#authEmail`、toast「密码已重置，请使用新密码登录。」并聚焦密码框；失败显示 `error.message` 并重新启用提交按钮。 |  |
| <a id="u-bbbd3ed538"></a>L1218–1260 | 函数 | `async submitAuth(event)` | 登录/注册表单 `#authForm` 的 `submit` 处理：校验邮箱和密码非空，注册态还要求两次密码一致且不少于 8 个字符。登录走 `api('login', { email, password })` 后 `loadSession()`；注册则先 `api('guest', {})` 取得本机游客存档（服务端对该设备已有的未绑定游客存档直接复用，没有才新建）并 `applyServerState`，再 `api('register', { email, password, player: guest.player })` 把这份存档绑定为账号，然后 `loadSession()`，并提示绑定的是本机已有的游客存档，或这台设备已领过新手缘元。期间 `S.busy = true` 并禁用提交按钮，失败信息写入 `#authError`（登录失败还会把 `S.state` 清空，注册失败则 `S.state` 仍是已取得的游客状态），`finally` 复位 `S.busy` 与按钮。 | → [`api`](#u-aed439d6f5) [`loadSession`](#u-9cd6608e1b) [`applyServerState`](#u-edf213a8b0) [`showToast`](#u-739c39877b) |
| <a id="u-b2f122a01e"></a>L1262 | const | `NO_STARTER` | 同一台设备再开新存档时的提示文案：新手缘元只发一次，新存档从 0 开始。 |  |
| <a id="u-d68a8e914d"></a>L1264–1277 | 函数 | `async enterGuest()` | 「游客进入」按钮 `#guestButton` 的处理：用 `S.busy` 防重入并禁用按钮，`api('guest', {})` 取得本机游客存档后 `loadSession()`；这台设备已领过新手缘元时提示 `NO_STARTER`。失败时复位 `S.busy`、恢复按钮，把 `error.message`（缺省「游客进入失败。」）写入 `#authError`；成功路径的 `S.busy` 由 `loadSession`/`showGame` 复位。 | → [`api`](#u-aed439d6f5) [`loadSession`](#u-9cd6608e1b) [`showToast`](#u-739c39877b) |
| <a id="u-0ff9ccd64e"></a>L1279–1328 | 函数 | `openDeleteGuestModal()` | 打开「注销游客账号」二次确认弹窗，展示将被永久删除的 `玩家 ${S.state.player}` 及存档不可恢复、新存档从 0 缘元开始的说明，并绑定取消与确认按钮。若 `S.state.account.registered` 为真则只 toast「正式账号不支持自助注销。」不弹窗；由菜单里的 `#deleteGuestButton` 触发。 | → [`showToast`](#u-739c39877b) [`openModal`](#u-9405a2d482) [`esc`](#u-61d3a3764a) [`api`](#u-aed439d6f5) [`closeModal`](#u-e83dc24a90) [`showEntry`](#u-00d42cb845) …+1<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-6fb8c02f18"></a>L1304–1327 | 回调 | ↳ `async confirm.addEventListener('click') callback()` | 确认注销游客：`S.busy` 防重入并禁用两个按钮，调用 `api('delete_guest', {})`；成功后关弹窗、`showEntry()` 回登录页并 toast「游客账号已注销…」。失败时恢复按钮，`error.status === 401` 则关弹窗交给 `handleApiError`（回登录页），其他错误显示在 `#deleteGuestError`。 |  |
| <a id="u-808e0bce51"></a>L1330–1341 | 函数 | `async logout()` | 退出登录（菜单 `#logoutButton`）：`S.busy` 防重入，`api('logout')` 的失败被 `.catch` 吞掉；`finally` 中无论结果都清空 `S.state`、`showEntry()` 回登录页并 toast「已退出账号。」。 | → [`api`](#u-aed439d6f5) [`showEntry`](#u-00d42cb845) [`showToast`](#u-739c39877b) |
| <a id="u-56f404741f"></a>L1334 | 回调 | ↳ `api('logout').catch(fn) callback()` | （内联小回调） |  |
| <a id="u-9405a2d482"></a>L1343–1347 | 函数 | `openModal(title, html)` | 通用弹窗打开：`title` 以 `textContent` 写入 `#modalTitle`，`html` 原样写入 `#modalBody` 的 `innerHTML`（调用方负责转义），再移除 `#modal` 的 `hidden`。概率表、自动售卖、绑定、找回密码、注销游客、展示选择、引导说明等弹窗共用这一个容器，后打开的会覆盖前一个。 | ← [`openShowcasePicker`](#u-a0a54b8e31) [`render`](#u-c5d2d555eb) [`openRecoverModal`](#u-e0e4146180) [`openDeleteGuestModal`](#u-0ff9ccd64e) [`openAutoSellModal`](#u-164ed7a1df) [`openOddsModal`](#u-2071bc9c1d) …+1 |
| <a id="u-e83dc24a90"></a>L1349–1353 | 函数 | `closeModal()` | 隐藏 `#modal` 并清空 `#modalBody` 的 `innerHTML`（其中临时绑定的监听随节点一并丢弃）；`refs.modal` 不存在时安全返回。被弹窗关闭按钮、遮罩点击、Esc、各弹窗的取消/完成路径以及 `showGame`/`showEntry` 调用。 | ← [`saveShowcase`](#u-77bd610dea) [`showGame`](#u-e2d8fc4460) [`showEntry`](#u-00d42cb845) [`openRecoverModal`](#u-e0e4146180) [`openDeleteGuestModal`](#u-0ff9ccd64e) [`openAutoSellModal`](#u-164ed7a1df) …+3 |
| <a id="u-9fd2781a06"></a>L1355–1361 | 函数 | `handleApiError(error, { showEntryOn401 = true } = {})` | 统一的接口错误出口：`error.status === 401` 且 `showEntryOn401` 为真（默认）时调用 `showEntry(error.message \|\| '登录已过期，请重新登录。')` 回登录页；否则用 `showToast(…, 'error')` 显示 `error.message`，缺省文案「操作失败，请稍后再试。」。`performDraw` 以 `showEntryOn401: false` 调用，因为它已自行处理 401。 | → [`showEntry`](#u-00d42cb845) [`showToast`](#u-739c39877b)<br>← [`warehouseDeps.onError`](#u-aebe51f7d0) [`saveShowcase`](#u-77bd610dea) [`openWelfare`](#u-4b2d87cfee) [`render`](#u-c5d2d555eb) [`openDeleteGuestModal`](#u-0ff9ccd64e) [`refreshState`](#u-4aa4daa378) …+3 |
| <a id="u-4aa4daa378"></a>L1363–1372 | 函数 | `async refreshState()` | 重新调用 `api('state', {})` 拉取存档，`applyServerState` 后 `renderHeader()` 并 `renderActiveView()`；失败交给 `handleApiError`（401 会回登录页）。`S.state` 为空时不执行；被每日卡池轮换倒计时归零（`updateRotationCountdown`）、`saveShowcase` 成功后以及抽卡遇到 409 时调用。 | → [`applyServerState`](#u-edf213a8b0) [`api`](#u-aed439d6f5) [`renderHeader`](#u-9640ba2535) [`renderActiveView`](#u-371f8fe1f0) [`handleApiError`](#u-9fd2781a06)<br>← [`updateRotationCountdown`](#u-9b2f9571b6) [`saveShowcase`](#u-77bd610dea) [`performDraw`](#u-bce94988f7) [`boot`](#u-fd743ea647) |
| <a id="u-bce94988f7"></a>L1374–1435 | 函数 | `async performDraw(mode, extra = {})` | 执行一次抽卡请求：`S.busy` 防重入，向 `api('draw', …)` 发送期数 `series`、`mode`、`request_id` 和第二个参数里的字段，`mode === 'many'` 时 `count` 取第二个参数给的张数，缺省 100。成功后用 `response.state` 更新存档，把 `response.results`/`response.cost` 存入 `S.lastResults`/`S.lastCost`，有结果就置 `S.resultsOpen`、重绘头部，用 `drawStage.hide()` 停下待机盒子，再把结果和卡池信息（名称、期数、期色、总期数、款数和本期干员及其形态数，发请求前就取好，用来印盒面）交给 `playReveal`，等开盒动画结束后再重绘当前视图；动画开始前已放开 `S.busy`。出错时 401 直接 `showEntry('登录已过期，请重新登录。')`，其他错误 toast，409 再 `refreshState()`，否则重绘抽卡视图；`finally` 复位 `S.busy` 并 `renderActions()`。由 `confirmPendingDraw` 调用。 | → [`renderActions`](#u-1e207385cb) [`poolInfo`](#u-478f23bed9) [`requestId`](#u-161d4a70db) [`api`](#u-aed439d6f5) [`applyServerState`](#u-edf213a8b0) [`renderHeader`](#u-9640ba2535) …+16<br>← [`confirmPendingDraw`](#u-57aedb4ecc) |
| <a id="u-6969479f3b"></a>L1395–1420 | 回调 | ↳ `S.lastResults.map(fn) callback(result)` | 把一条抽卡结果转成开盒动画需要的数据：分档、官方星级 `stars`、是否棱彩版（`prism`）、款式（`finishOf`）、中文名 `name`、印在卡背上的英文名 `title`、说明文字（阶段或「大隐藏」、特殊款式和大隐藏的款式名、编号与磨损百分比）、卡面原画（3D 画法用）、小图、备用图、透明底立绘和另一阶段卡面、是否新点亮，以及钢印号（可以是 0，原样传，不补默认值）、磨损值和磨损花纹种子。 |  |
| <a id="u-164ed7a1df"></a>L1437–1520 | 函数 | `openAutoSellModal()` | 打开「自动售卖规则」弹窗：从 `S.state.auto_sell_cfg`（不是对象时用 `DEFAULT_AUTO_SELL`）读出总开关、四类（5 星及以下、6 星各分精一和精二，大隐藏不会被自动售卖所以不列）的启用与保留阈值、`protect_serial_lte`（钢印号 N 以内不回收）、`protect_heavy`（保护磨损 > 4.25）、`keep_last`（每款至少留一张）并填入表单。阈值在界面上按 0–5 的磨损刻度显示（`keep_wear_lt * 5`，为 0 时留空）；由抽卡页 `#autoSellBtn` 和「我的」页的自动售卖一行打开，并注册 `#asCancel`、`#asSave` 的回调。 | → [`openModal`](#u-9405a2d482) [`api`](#u-aed439d6f5) [`requestId`](#u-161d4a70db) [`applyServerState`](#u-edf213a8b0) [`closeModal`](#u-e83dc24a90) [`renderHeader`](#u-9640ba2535) …+2<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-3e281439f0"></a>L1450–1456 | 回调 | ↳ `kinds.map(fn) callback(tier)` | 生成一类的设置行：启用勾选框、类别名（`TIER_NAME`）和保留磨损输入框。 |  |
| <a id="u-8c44b9f40f"></a>L1480–1519 | 回调 | ↳ `async body.querySelector('#asSave').addEventListener('click') cal…()` | 保存自动售卖规则：从表单组装 `config`（`enabled`、`tiers[tier] = { enabled, keep_wear_lt }`、`protect_serial_lte`、`protect_heavy`、`keep_last`），界面上的 0–5 磨损值除以 5 并钳制到 0–1，非有限数记 0。总开关开启却一类都没勾选时在 `#autoSellError` 报「至少勾选一类」且不提交；否则调用 `api('set_auto_sell', { config, request_id: requestId() })`，成功后用 `response.state` 更新存档、关弹窗、重绘并 toast，失败把 `error.message` 显示在弹窗内，`finally` 恢复保存按钮。 |  |
| <a id="u-7a51c799f5"></a>L1498 | 回调 | 　↳ `kinds.some(fn) callback(tier)` | （内联小回调） |  |
| <a id="u-2071bc9c1d"></a>L1522–1549 | 函数 | `openOddsModal()` | 打开当前卡池（`S.selectedSeries`）的概率表弹窗：用 `poolOdds` 给出的四类款数和概率，再加一行大隐藏（6 星精二的概率 × 特殊款式概率 × `hidden_share`）生成 `.odds-table`，标题为「概率表 · `poolName(series)`」，说明里带每抽价格 `costFor(series)` 和单款概率的算法。下方说明：星级是官方星级、阿米娅的概率按 6 星算，特殊款式的概率（取自目录的 `finish_odds`），大隐藏怎么来、有哪些款式，素面单抽和十连以上的平均磨损、特殊款式和大隐藏的平均和最高磨损，以及钢印号的范围、特殊含义的号更难出、小号只给特殊款式和大隐藏、小号概率（取自目录的 `serial`）和 0000 不会抽到。纯前端计算不请求接口；由抽卡页 `#oddsBtn` 和「我的」页的概率一行打开。 | → [`getPoolCards`](#u-6223e70256) [`poolOdds`](#u-1c76e63e21) [`formatPercent`](#u-ef384554f7) [`openModal`](#u-9405a2d482) [`poolName`](#u-72c06abdc8) [`esc`](#u-61d3a3764a) …+2<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-ec7703175c"></a>L1529–1534 | 回调 | ↳ `odds.map(fn) callback({ tier, count, odds: chance })` | 概率表的一行：类别名、款数、这一类的概率、单款概率；卡池里没有的类概率写「—」。 |  |
| <a id="u-7cee25f7fe"></a>L1551–1605 | 函数 | `openBindModal()` | 打开「绑定账号」弹窗：表单 `#bindForm` 含邮箱、密码、确认密码，用于把当前游客存档绑定为可用邮箱密码登录的账号；`S.state` 为空时不弹。由「我的」页 `#bindButton` 触发，该按钮只对未注册的游客显示。 | → [`openModal`](#u-9405a2d482) [`api`](#u-aed439d6f5) [`applyServerState`](#u-edf213a8b0) [`closeModal`](#u-e83dc24a90) [`renderHeader`](#u-9640ba2535) [`renderActiveView`](#u-371f8fe1f0) …+1<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-62837579eb"></a>L1571–1604 | 回调 | ↳ `async body.querySelector('#bindForm').addEventListener('submit') …(event)` | 绑定表单提交：校验邮箱和密码非空、两次密码一致、密码不少于 8 个字符，错误显示在 `#bindError`。通过后调用 `api('register', { email, password, player: S.state.player })`，再 `api('state', {})` 刷新存档，关弹窗、重绘头部与当前视图并 toast「账号已绑定。」；失败显示 `error.message`，`finally` 重新启用 `#bindSubmit`。 |  |
| <a id="u-5eb8ef97b1"></a>L1607–1616 | 函数 | `async maybeReloadAfterError()` | 重新拉一次状态：`S.state` 为空直接返回，否则 POST `./api/state`，用 `applyServerState` 更新后调用 `renderHeader()` 和 `renderActiveView()`；请求失败不提示。从农庄回到主页时调用，把在那边花掉和赚到的同步过来。 | → [`applyServerState`](#u-edf213a8b0) [`api`](#u-aed439d6f5) [`renderHeader`](#u-9640ba2535) [`renderActiveView`](#u-371f8fe1f0)<br>← [`onLeave`](#u-2860a82219) |
| <a id="u-21dfcca76f"></a>L1618–1639 | 函数 | `openDrawConfirm(mode, count = 1)` | 打开抽卡二次确认弹层 `#drawConfirm`：`S.state` 为空或 `S.busy` 时不动作；`mode === 'single'` 固定 1 抽，否则取 `count`（至少 1）。余额不足总价（`costFor()` × 抽数）时 toast「缘元不足，还差 N」，混盒池且 `mixedLeft()` 小于抽数时 toast「混盒池剩余次数不足。」并返回。校验通过后把 `{ mode, count }` 写入 `S.pendingDraw`，填写标题「抽 N 盒」、卡池名、消耗和抽完剩余，关闭余额气泡，显示弹层并聚焦 `#drawConfirmOk`，同时调 `preloadReveal()` 预取 3D 开盒的代码；由 `#singleBtn`、`#tenBtn`、`#manyBtn` 点击触发。 | → [`costFor`](#u-6e60ff2f40) [`showToast`](#u-739c39877b) [`mixedLeft`](#u-f1fae0fa8e) [`poolName`](#u-72c06abdc8) [`closeBalancePopover`](#u-06480a7e0b) [`preloadReveal`](#u-a23015e296)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-ffc151f8de"></a>L1641–1644 | 函数 | `closeDrawConfirm()` | 关闭抽卡确认弹层：把 `S.pendingDraw` 置为 `null` 并给 `#drawConfirm` 加 `hidden` 类。被关闭/取消按钮、点击遮罩、Esc、`confirmPendingDraw`、`setView`（切到非 `draw` 视图时）和 `showEntry` 调用。 | ← [`paintView`](#u-bbfb01a777) [`showEntry`](#u-00d42cb845) [`confirmPendingDraw`](#u-57aedb4ecc) [`initEvents`](#u-3c178aa249) [`closeTopLayer`](#u-609d1e18d8) |
| <a id="u-57aedb4ecc"></a>L1646–1652 | 函数 | `confirmPendingDraw()` | `#drawConfirmOk` 的点击处理：取出 `S.pendingDraw`，为空或 `S.busy` 时返回；先 `closeDrawConfirm()`，再调用 `performDraw`——`mode === 'many'` 时传 `{ count: pending.count }`（十连/百连），否则 `performDraw(pending.mode)`（单抽），由后者 POST `./api/draw`。 | → [`closeDrawConfirm`](#u-ffc151f8de) [`performDraw`](#u-bce94988f7) |
| <a id="u-3c178aa249"></a>L1654–1781 | 函数 | `initEvents()` | 一次性绑定整个页面的事件，只在 `boot()` 中调用一次。覆盖：登录/注册页签与表单提交、游客进入、找回密码；抽卡结果 `#results`、图鉴 `#collectionGrid`、展示位 `#collectionShowcase` 的事件委托；抽卡确认弹层；余额气泡、主题切换（「我的」页与登录页各一个，没自己选过时还跟随系统明暗变化）、导航栏、「我的」页各行与二级页返回按钮；卡池按钮、单抽/十连/百连、自动售卖、概率、本池图鉴入口 `#drawCodexBtn`（把图鉴切到当前卡池再打开）、绑定账号、删除游客、退出登录；通用模态框与全局 Esc。同时启动一个永不清除的 `setInterval`（每 1000ms 调 `updateRotationCountdown` 刷新卡池轮换倒计时）；函数体内还定义了局部函数 `openResultViewer`（打开某条抽卡结果的 3D 检视器）。首页轮播、公告和活动的事件在 `guide.js`。 | → [`setAuthMode`](#u-60b245b388) [`readyOnPress`](#u-7e3a6431ce) [`ownedInstances`](#u-5bb0731e60) [`setView`](#u-779fe9ed42) [`openResultViewer`](#u-7c06122b9f) [`openCodexFormViewer`](#u-3866684a38) …+22<br>← [`boot`](#u-fd743ea647) |
| <a id="u-d07fca1f22"></a>L1655 | 回调 | ↳ `refs.authLoginTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-8a2a7c6dcd"></a>L1656 | 回调 | ↳ `refs.authRegisterTab.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-ecb17368cb"></a>L1662–1666 | 回调 | ↳ `readyOnPress(fn) callback(target)` | 交给 `readyOnPress` 的认卡函数：由按住的元素上的 `data-instance-id` 或 `data-copy` 找到仓库里那一张，返回卡和藏品；叠成一摞的没有编号，返回空就不备。 |  |
| <a id="u-45148889d1"></a>L1664 | 回调 | 　↳ `ownedInstances().find(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-7c06122b9f"></a>L1667–1679 | 函数 | ↳ `openResultViewer(index)` | `initEvents` 内的局部函数：按下标取 `S.lastResults[index]`，用 `result.key` 在 `S.cardMap` 查卡牌，然后 `openItemViewer(card, result.drawn, …)` 打开 3D 通行证查看器。`result.auto_sold > 0` 时传 `owned: false` 且备注「本张开出后已自动售卖」，否则不带备注；`boxLabel` 为「第 N 抽」（取 `draw_number`，缺省 1）。结果或卡牌不存在时静默返回。 | → [`openItemViewer`](#u-1aa3f99bb4)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-ff1b14d08d"></a>L1681 | 回调 | ↳ `refs.drawWarehouseBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-ed2940916f"></a>L1682–1685 | 回调 | ↳ `refs.results.addEventListener('click') callback(event)` | `#results`（抽卡结果列表）的点击委托：点中 `.pass-tile` 时用其 `data-result-index` 调 `openResultViewer` 打开该结果的 3D 查看器。 |  |
| <a id="u-413a6124cf"></a>L1686–1692 | 回调 | ↳ `refs.results.addEventListener('keydown') callback(event)` | `#results` 的 `keydown` 委托（键盘可达性）：焦点在 `.pass-tile` 上按 `Enter` 或空格时 `preventDefault()` 并调用 `openResultViewer(Number(card.dataset.resultIndex))`，其他按键忽略。 |  |
| <a id="u-9eb211ae45"></a>L1693–1696 | 回调 | ↳ `refs.collectionGrid.addEventListener('click') callback(event)` | `#collectionGrid`（图鉴网格）的点击委托：点中形态按钮 `.dex-form` 时以其 `data-card-key` 调 `openCodexFormViewer`（有持有实例则展示成色最好的一张，否则以「图鉴预览」方式打开）。 |  |
| <a id="u-7ed62cd3f5"></a>L1697–1706 | 回调 | ↳ `refs.collectionShowcase.addEventListener('click') callback(event)` | `#collectionShowcase`（图鉴页展示位面板）的点击委托，按最近的 `[data-showcase-action]` 分发：`view`→`openShowcaseViewer()`，`pick`→`openShowcasePicker()`，`share`→`copyShowcaseLink()`，`reset`→`saveShowcase(null)`（POST `./api/showcase` 恢复自动展示），`draw`→`setView('draw')`。 |  |
| <a id="u-309b4fb8d3"></a>L1708 | 回调 | ↳ `button.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-4806aa2a8c"></a>L1712–1714 | 回调 | ↳ `refs.drawConfirm.addEventListener('click') callback(event)` | `#drawConfirm` 的点击回调：仅当 `event.target` 就是遮罩层本身时调用 `closeDrawConfirm()`，点击弹层内部内容不会关闭。 |  |
| <a id="u-0c3e526ae8"></a>L1716 | 回调 | ↳ `refs.balanceButton.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-269d8bf20c"></a>L1719–1721 | 回调 | ↳ `systemDark.addEventListener('change') callback()` | 系统明暗变了：玩家没自己选过主题就跟着换，不写进存储。 |  |
| <a id="u-48030be5f3"></a>L1722–1724 | 回调 | ↳ `document.addEventListener('click') callback(event)` | `document` 级点击回调：点击位置不在 `#balanceWrap` 内时调用 `closeBalancePopover()`，实现余额气泡「点外部即关闭」。 |  |
| <a id="u-b6f6218f93"></a>L1726–1728 | 回调 | ↳ `refs.navLinks.forEach(fn) callback(link)` | 遍历导航栏的 `.tab-link`，点击时切换到对应视图。 |  |
| <a id="u-010318fe15"></a>L1727 | 回调 | 　↳ `link.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-a712c487fd"></a>L1729–1738 | 回调 | ↳ `refs.viewMe.addEventListener('click') callback(event)` | 「我的」页点击委托：带 `data-view` 的行切换视图，带 `data-action` 的行分别打开编辑资料、签到与低保、自动售卖、概率表、卡片画质弹窗，`app` 一行交给 `updater.open()` 下载安装包或检查更新。 |  |
| <a id="u-bc14d97f89"></a>L1742–1746 | 回调 | ↳ `refs.poolList.addEventListener('click') callback(event)` | `#poolList` 的点击委托：点中 `button[data-series]` 卡池页签时调用 `selectPool(Number(button.dataset.series))`（`0` 为混盒池，其余为每日精选的期号）。 |  |
| <a id="u-d44fa9c0c5"></a>L1748 | 回调 | ↳ `refs.singleBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-38efe521dc"></a>L1749 | 回调 | ↳ `refs.tenBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-6a5d25d684"></a>L1750 | 回调 | ↳ `refs.manyBtn.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-9dba01004e"></a>L1754–1758 | 回调 | ↳ `refs.drawCodexBtn.addEventListener('click') callback()` | `#drawCodexBtn`（抽卡页的图鉴入口）点击回调：把 `S.collectionIssue` 设为当前卡池期号 `String(S.selectedSeries)`，置 `S.collectionSelectBuilt = false` 让期号下拉重建并选中该期，然后 `setView('collection')`。 |  |
| <a id="u-fa0f8ce039"></a>L1760–1762 | 回调 | ↳ `refs.bindButton.addEventListener('click') callback()` | `#bindButton` 点击回调：用 `openBindModal()` 打开游客绑定邮箱账号的弹窗。 |  |
| <a id="u-6993d8a4b2"></a>L1763–1765 | 回调 | ↳ `refs.deleteGuestButton.addEventListener('click') callback()` | `#deleteGuestButton` 点击回调：用 `openDeleteGuestModal()` 打开删除游客存档的确认弹窗。 |  |
| <a id="u-5a9193af8a"></a>L1768–1771 | 回调 | ↳ `refs.collectionIssue.addEventListener('change') callback()` | `#collectionIssue` 下拉框的 `change` 回调：把选中值写入 `S.collectionIssue`（`'0'` 表示全部来源）并调用 `renderCollectionView()` 按期号重新渲染图鉴。 |  |
| <a id="u-54758016f5"></a>L1774–1776 | 回调 | ↳ `refs.modal.addEventListener('click') callback(event)` | `#modal` 的点击回调：仅当 `event.target` 是遮罩层本身时调用 `closeModal()`（隐藏并清空 `#modalBody`），点击弹窗内容不关闭。 |  |
| <a id="u-827454288f"></a>L1777–1780 | 回调 | ↳ `document.addEventListener('keydown') callback(event)` | `document` 级 `keydown` 回调，只处理 `Escape`：先用 `closeTopLayer` 关掉最上面的一层；没有可关的就用 `fullscreen.quit()` 退出沉浸模式，退了才 `preventDefault()`。 |  |
| <a id="u-609d1e18d8"></a>L1784–1792 | 函数 | `closeTopLayer()` | 关掉最上面的一层并返回是否关了：依次检查抽卡确认框、通用弹窗、余额浮层、股市（下单抽屉、全屏图表、手机上的个股详情）、抽卡结果面板。Esc 和返回键共用。 | → [`closeDrawConfirm`](#u-ffc151f8de) [`closeModal`](#u-e83dc24a90) [`closeBalancePopover`](#u-06480a7e0b) [`closeDrawResults`](#u-52828b03a6)<br>← [`initEvents`](#u-3c178aa249) [`handleBack`](#u-8963a16686) |
| <a id="u-8963a16686"></a>L1795–1806 | 函数 | `handleBack()` | 返回的统一处理，安卓 APP 的返回键（挂在 `window.arkBack` 上）和浏览器后退（`catchBrowserBack`）都走这里：农庄或新玩法显示着就交给它处理（`frames.back()`），否则依次关闭 3D 检视器、点开盒动画的 `.rv-skip`（第一次跳过，第二次关闭）、关掉最上面的一层，再从二级页回到来源页、从其他页回到首页。返回 `false` 表示已在首页或未登录，由 APP 或浏览器自己处理。 | → [`closeCardViewer`](#u-ad1837c075) [`closeTopLayer`](#u-609d1e18d8) [`setView`](#u-779fe9ed42)<br>← [`catchBrowserBack`](#u-f2522545ee) |
| <a id="u-f2522545ee"></a>L1812–1825 | 函数 | `catchBrowserBack()` | 让手机浏览器的后退手势先走 `handleBack`：登录后第一次点击时往历史里压一条记录，后退时拦下来处理，处理了就再压一条，没处理就让下一次后退真正离开。APP 里由外壳处理返回，不启用。 | → [`handleBack`](#u-8963a16686) [`arm`](#u-cbd9319ccb)<br>← [`boot`](#u-fd743ea647) |
| <a id="u-cbd9319ccb"></a>L1814–1818 | 函数 | ↳ `arm()` | 往浏览器历史里压一条记录，已经压过就跳过。 | ← [`catchBrowserBack`](#u-f2522545ee) |
| <a id="u-20d72237a0"></a>L1819–1822 | 回调 | ↳ `window.addEventListener('popstate') callback()` | 浏览器后退时触发：交给 `handleBack`，处理了就重新压一条记录。 |  |
| <a id="u-6909103b9d"></a>L1824 | 回调 | ↳ `document.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-52828b03a6"></a>L1827–1830 | 函数 | `closeDrawResults()` | 关闭抽卡结果面板：置 `S.resultsOpen = false` 并给 `#drawResultsPanel` 加 `hidden` 类，不清空 `S.lastResults`。由 `#drawResultsClose` 点击和全局 Esc 调用。 | ← [`closeTopLayer`](#u-609d1e18d8) |
| <a id="u-fd743ea647"></a>L1832–1925 | 函数 | `async boot()` | 页面启动入口（async）：把 `handleBack` 挂到 `window.arkBack`，在安卓 APP 里给 `<html>` 加 `in-app` 类；创建入场画面 `intro`，用 `applyTheme(readStoredTheme(), false)` 定主题（玩家选过的优先，否则跟随系统）后马上放载入画面；用 `createTabGlide` 建导航滑块 `moveTab`，`ensureDeviceId()` 生成/同步设备 ID（localStorage `ark-device-id` 与 cookie `ark_device_id`），再依次创建股市 `marketView`、抽卡页待机盒子 `drawStage`、仓库 `warehouse`、首页 `homeView`、更新 `updater`、全屏 `fullscreen` 、嵌入网页 `frames`（农庄和两个新玩法）和首页轮播 `guide`，然后 `initEvents()`、浏览器里 `catchBrowserBack()`、`cleanupLegacyWorkers()`。随后 POST `./api/session` 探测会话，把进度推到 0.65：`probe.authenticated` 为真则 `loadSession(true)`，进度条走满后停在标题画面，点一下进入游戏；否则按 `probe.reason`（`guest_device`、`device_missing`、`expired`）选提示文案，等立绘和进度条都好了再 `showEntry(message, false)` 放标题画面（有提示就直接打开账号面板），并提前取回图鉴。请求抛错时打开账号面板，且状态码不是 401 时再 toast 错误信息（缺省「无法连接服务器。」）。最后调用 `updater.check()` 检查更新。 | → [`createIntro`](#u-4ad5baf737) [`createFullscreen`](#u-4e075bbf0f) [`createFrames`](#u-2278f4dcc8) [`applyTheme`](#u-438a62bf6e) [`readStoredTheme`](#u-30a2782824) [`createTabGlide`](#u-b23458d59f) …+16<br>← [`boot()`](#u-11a99aaa87) |
| <a id="u-f04e29a8f1"></a>L1838 | 函数 | ↳ `player()` | 告诉新玩法现在是哪个玩家，没登录时是空。 |  |
| <a id="u-018b0aa236"></a>L1839 | 函数 | ↳ `balance()` | 告诉新玩法主页上现在的缘元。 |  |
| <a id="u-05a5839a63"></a>L1840 | 函数 | ↳ `onFail(message)` | 新玩法没打开时弹出错误提示。 | → [`showToast`](#u-739c39877b) |
| <a id="u-2860a82219"></a>L1841–1844 | 函数 | ↳ `onLeave(balance)` | 从农庄回到主页：带回了缘元就更新余额，再重新拉一次状态。 | → [`setBalance`](#u-a4a078cc27) [`maybeReloadAfterError`](#u-5eb8ef97b1) |
| <a id="u-01a1a617fd"></a>L1845 | 函数 | ↳ `onExpired()` | 农庄里发现登录过期：回到入场画面并提示重新登录。 | → [`showEntry`](#u-00d42cb845) |
| <a id="u-7d43844582"></a>L1859 | 函数 | ↳ `onAuthError(error)` | `createMarketView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-9fd2781a06) |
| <a id="u-6f86085bce"></a>L1868 | 函数 | ↳ `onAuthError(error)` | `createHomeView` 的回调：把 401 等错误交给 `handleApiError`，回到登录页。 | → [`handleApiError`](#u-9fd2781a06) |
| <a id="u-d829edd79a"></a>L1869–1871 | 函数 | ↳ `openMarket(symbol)` | `createHomeView` 的回调：切到股市视图，传了标的代码时等页面画好再选中它。 | → [`setView`](#u-779fe9ed42) |
| <a id="u-c2b0934336"></a>L1870 | 函数 | 　↳ `after()` | 切到股市页之后选中传入的标的，没传就不动。 | ← [`swap`](#u-da3baa417e) |
| <a id="u-f3cc3f6950"></a>L1872 | 函数 | ↳ `openView(view)` | `createHomeView` 的回调：按名字切换视图。 | → [`setView`](#u-779fe9ed42) |
| <a id="u-908c62b06b"></a>L1882 | 函数 | ↳ `openView(view)` | 给首页各卡片和轮播用的跳转：按名字切换视图。 | → [`setView`](#u-779fe9ed42) |
| <a id="u-7d92d29443"></a>L1883 | 函数 | ↳ `active()` | 告诉轮播现在是不是登录着并停在首页，不是就不自动翻页、不接受拖动。 |  |
| <a id="u-d29bc0921c"></a>L1891 | 函数 | ↳ `canPrompt()` | 给 `createUpdater` 的判断：还在入场画面，请求进行中，或有弹窗、抽卡确认框、开卡动画、3D 检视器打开时，不弹更新提示。 | → [`isCardViewerOpen`](#u-db06b18bc7) |
| <a id="u-36135f54ce"></a>L1896–1900 | 回调 | ↳ `window.addEventListener('pageshow') callback(event)` | 浏览器从缓存里恢复主站页面时（多半是从单独打开的农庄退回来），重新套用明暗主题并刷新余额和状态。 |  |
| <a id="u-8436f61e8e"></a>L1915 | 回调 | ↳ `loadCatalog().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-11a99aaa87"></a>L1927 | 语句 | `boot()` | 模块顶层语句：脚本加载后立即调用 `boot()` 启动整个前端，未 `await` 也没有 `.catch`。`boot` 内只有会话探测 `api('session')` / `loadSession()` 包在 try/catch 里；`readStoredTheme()`、`ensureDeviceId()`、`initEvents()`、`cleanupLegacyWorkers()` 在 try 之外，其中 `initEvents()` 若同步抛错（例如某个 `refs` 元素缺失）会成为未处理的 Promise 拒绝，页面停在启动画面。 | → [`boot`](#u-fd743ea647) |

### `public/_v024/minigames/pass/avatar.js` <a id="f-b0f5c85047"></a>

> 头像组件：有上传就用图片，否则显示一个字，没有名字时显示徽记。导出 `avatarElement` 和 `avatarHtml`，被 `app.js`、`profile-edit.js`、`market.js`、`showcase.js` 使用。

- 类型 js · 25 行 · 931 字节 · blob `6c22e27f86` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/market.js`](#f-010ff28e7d)、[`public/_v024/minigames/pass/profile-edit.js`](#f-8dabb4dc91)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)

**导出**：[`avatarElement`](#u-03d8ab0c66)、[`avatarHtml`](#u-a09ab1c6cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-00c901fb9d"></a>L2 | const | `TOKEN` | 头像编号的合法格式，不符合就不拼图片地址。 |  |
| <a id="u-1f9703d756"></a>L4–7 | 函数 | `glyphOf(label)` | 没有头像图片时显示的字：显示名去掉 `PASS-` 后的第一个字符，空的返回空串。 | ← [`avatarElement`](#u-03d8ab0c66) |
| <a id="u-03d8ab0c66"></a>L9–23 | 函数 | `avatarElement({ label, avatar } = {}, glyph = glyphOf(label))` | 创建头像元素 `.avatar`：底下是一个字，没有字时加 `avatar-emblem` 类显示徽记；有合法编号时上面盖 `./api/avatar/<编号>` 的图片，图片加载失败会自己移除，露出下面的。`glyph` 可以指定显示的字。 | → [`glyphOf`](#u-1f9703d756)<br>← [`renderHeader`](#u-9640ba2535) [`avatarHtml`](#u-a09ab1c6cc) [`showFace`](#u-cc8ebc5e38) |
| <a id="u-a09ab1c6cc"></a>L25 | 函数 | `avatarHtml(owner, glyph)` | `avatarElement` 的 HTML 字符串版，供拼接模板的地方使用；文字已由 DOM 转义。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`rankRow`](#u-c8e589dc14) [`list`](#u-a07f05bc5e) [`load`](#u-3649b6879f) |

### `public/_v024/minigames/pass/box-art.js` <a id="f-d0ed9ca401"></a>

> ⚠️（代码已改，这段说明待核对）包装盒的印刷面，全部用 canvas 现画。导出盒子尺寸 `PACK`/`CASE`/`TEAR`、盒色 `coatOf`、各盒面与盒墙图和 `raysUrl`，以及给 `card-face.js`、`card-words.js`、`card-layers.js`、`card-badge.js`、`pass-art.js`、`pass-back.js` 用的画布 `surface`、写字 `type`、斜纹 `hatch`、塔徽 `tower`、油墨色和两种字体名；另被 `unbox.js`、`reveal.js`、`draw-stage.js`、`app.js` 导入。卡背、挂带和布标在 `pass-back.js`。

- 类型 js · 602 行 · 25,228 字节 · blob `7b4abd69c9` · 解析：acorn (module) · 索引单元 70
- 被引用：[`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34)、[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7bcc7f0579"></a>L4 | `./sheet.js?v=20261230-89` | `sheet` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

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
| <a id="u-6f701bb39d"></a>L49–64 | 函数 | `coatOf(pool, slot = 1)` | 决定一盒的镭射纸色和横条色，返回 `{ base, stripe }`。混盒池（`pool.number` 为 0）按 `slot`（从 1 起）在 `MIX` 八色里轮换；`KNOWN` 有的期数直接用实物色；其余按 `pool.tint` 的色相推算，黄色和灰白期色另有固定盒色。本文件各盒面函数和 `unbox.js` 用它上色，`app.js`、`draw-stage.js` 取 `base` 写进 CSS 变量 `--coat`。 | → [`pick`](#u-eca7ce0bf7) [`hueOf`](#u-2a89767e62) [`fromHsl`](#u-c6cb31f89c)<br>← [`renderPoolBar`](#u-6bc8a7e599) [`packFront`](#u-a4dbc330f2) [`packRear`](#u-4fb1584c83) [`packSide`](#u-59e45986e0) [`packTop`](#u-efa4523b55) [`caseTop`](#u-2c0c239c82) …+7 |
| <a id="u-eca7ce0bf7"></a>L50–57 | 函数 | ↳ `pick(base, seed)` | `coatOf` 的内部函数：给定盒色 `base`，从 `STRIPES` 里筛出色相拉得开的颜色，按 `seed` 取模选一种，返回 `{ base, stripe }`。 | → [`hueOf`](#u-2a89767e62)<br>← [`coatOf`](#u-6f701bb39d) |
| <a id="u-f33229839d"></a>L52–55 | 回调 | 　↳ `STRIPES.filter(fn) callback(color)` | `pick` 的筛选条件：横条色与盒色在色环上相差超过 60 度才保留；盒色是灰色（色相 -1）时全部保留。 |  |
| <a id="u-97df810bfa"></a>L66 | 注释 | `---------- 画笔 ----------` |  |  |
| <a id="u-8cea797c85"></a>L68–77 | 函数 | `surface(width, height, color)` | 用 `sheet.js` 的 `sheet` 新建指定尺寸的画布并返回 2D 上下文；给了 `color` 就先铺满底色，否则保持透明（透明处代表没有油墨的镭射纸）。填充和描边默认设为 `INK`。本文件所有贴图都从它开始。 | → [`sheet`](#u-0a53596d85)<br>← [`packFront`](#u-a4dbc330f2) [`packRear`](#u-4fb1584c83) [`packSide`](#u-59e45986e0) [`packTop`](#u-efa4523b55) [`innerFlap`](#u-b549b637ef) [`caseTop`](#u-2c0c239c82) …+25 |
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

> ⚠️（代码已改，这段说明待核对）卡面右上角的品质标：`badgeArt` 按官方星级画几颗星、圆角框和底板，大小和位置照印在卡面上的来、颜色更亮，单独一层，由 `pass-letters.js` 的着色器做成立体的；另外记下旧品质标要抹掉的地方（`PRINTED`）和新的一块在哪里（`PATCH`）。

- 类型 js · 83 行 · 3,965 字节 · blob `a8783785a7` · 解析：acorn (module) · 索引单元 15
- 被引用：[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)
- 引用：[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9768d378e4"></a>L2 | `./box-art.js?v=20261230-89` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |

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

> ⚠️（代码已改，这段说明待核对）卡面图：把图铺成 700×1400 的画布（`spread`、`readFace`、`readBitmap`，`fetchEarly` 提前取图），读卡的正面（`passFront`），并记下成品卡面上文字栏的位置 `BAR_DARK`、`BAR_LIGHT`，供 `card-words.js`、`card-layers.js` 拆字和擦掉文字栏用。

- 类型 js · 59 行 · 2,477 字节 · blob `63b8d2d9b2` · 解析：acorn (module) · 索引单元 15
- 被引用：[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b836f58a9e"></a>L2 | `./box-art.js?v=20261230-89` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-0d6fdecc33"></a>L3 | `./sheet.js?v=20261230-89` | `artFonts` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

**导出**：[`BAR_DARK`](#u-65ede59fa7)、[`BAR_LIGHT`](#u-ac251c7ac3)、[`spread`](#u-4b83004da5)、[`fetchEarly`](#u-2a37126e82)、[`readBitmap`](#u-3a93197f25)、[`readFace`](#u-f00ae4018c)、[`passFront`](#u-10eb2dcae2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-65ede59fa7"></a>L9 | const | `BAR_DARK` | 成品卡面上画面渐渐换成深色文字栏的那一段，从哪一行到哪一行（卡面高 1400）：1064 到 1120。`splitBar` 从第二个数起拆字，`card-layers.js` 从第一个数往上一点起把文字栏擦掉。 |  |
| <a id="u-ac251c7ac3"></a>L10 | const | `BAR_LIGHT` | 棱彩版（白色文字栏）的同一段：988 到 1096，比深色的长。用处同 `BAR_DARK`。 |  |
| <a id="u-4b83004da5"></a>L13–21 | 函数 | `spread(image)` | 把位图或画布按铺满方式画到 700×1400 画布，返回绘图上下文。 | → [`surface`](#u-8cea797c85)<br>← [`readFace`](#u-f00ae4018c) [`readFigure`](#u-8533de112d) [`rubbedFace`](#u-028860ee8d) |
| <a id="u-3ff00fbbd2"></a>L24 | const | `coming` | 已经在取、还没用上的图：地址到 `Promise` 的对照表，由 `fetchEarly` 放入、`readBitmap` 取走。 |  |
| <a id="u-204edeb9ee"></a>L25 | 函数 | `fetchBlob(url)` | 取一张图的原始数据，状态码不是 2xx 算失败。 | ← [`fetchEarly`](#u-2a37126e82) [`readBitmap`](#u-3a93197f25) |
| <a id="u-e146fb0575"></a>L25 | 回调 | ↳ `fetch(url).then(fn) callback(reply)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2a37126e82"></a>L28–33 | 函数 | `fetchEarly(url)` | 导出：先开始取一张图，等 `readBitmap` 要的时候接着用，省得几张图挨个等；同一地址只取一次。`composeArt` 用它提前取立绘和深度图。 | → [`fetchBlob`](#u-204edeb9ee)<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-760ec413e2"></a>L31 | 回调 | ↳ `blob.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-3a93197f25"></a>L36–40 | 函数 | `readBitmap(url)` | 导出：取图并用 `createImageBitmap` 在后台解码，避免大图卡住动画；`fetchEarly` 已经在取的直接接着用，读不到时返回 `null`。 | → [`fetchBlob`](#u-204edeb9ee)<br>← [`readFace`](#u-f00ae4018c) [`readFine`](#u-9a5b9dc6cf) [`readFigure`](#u-8533de112d) [`passLayers`](#u-a563a8f4d7) |
| <a id="u-e477478c5d"></a>L39 | 回调 | ↳ `blob.then(fn) callback(data)` | （内联小回调） |  |
| <a id="u-22a4a5fe2b"></a>L39 | 回调 | ↳ `blob.then((data) => createImageBitmap(data)).catch(fn) call…()` | （内联小回调） |  |
| <a id="u-f00ae4018c"></a>L43–49 | 函数 | `async readFace(url)` | 导出：读一张成品卡面，铺满到 700×1400 的画布并返回，用完就释放位图；读不到返回 `null`。`passFront` 和 `passPair` 用。 | → [`readBitmap`](#u-3a93197f25) [`spread`](#u-4b83004da5)<br>← [`passFront`](#u-10eb2dcae2) [`passPair`](#u-63a449b743) |
| <a id="u-10eb2dcae2"></a>L55–59 | 函数 | `async passFront(card)` | ⚠️（代码已改，这段说明待核对）导出：等印刷字体就绪后读卡的正面，返回 `{ face, printed }`。`card.image` 读得到时 `printed` 为真，表示是成品卡面、字和星星在固定的位置，可以拆下来换掉；读不到就用 `card.fallback` 原样铺上，`printed` 为假；都读不到时 `face` 是 `null`。 | → [`artFonts`](#u-d4d7c46dab) [`readFace`](#u-f00ae4018c)<br>← [`composeArt`](#u-9d89b3512d) |

### `public/_v024/minigames/pass/card-layers.js` <a id="f-352a7c0ce1"></a>

> ⚠️（代码已改，这段说明待核对）把成品卡面拆开：去掉文字栏，抹掉印的字、星星和卡顶左侧的小字，画面铺到卡底。`passLayers` 给所有的卡用，要前后错开的再分成立绘、底、边框和深度图几层；`wholeFace` 合成不错开的一整张；`passPair` 备好光栅卡翻出来的另一张。由 `pass-art.js` 的 `composeArt` 调用；`depthUrl` 给出深度图的地址，`readFine` 取 AI 放大的立绘。

- 类型 js · 221 行 · 10,330 字节 · blob `02f3a5a858` · 解析：acorn (module) · 索引单元 25
- 被引用：[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)
- 引用：[`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634)、[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5882d1f3ab"></a>L3 | `./box-art.js?v=20261230-89` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-1954a4c400"></a>L4 | `./card-badge.js?v=20261230-89` | `PRINTED` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-3f8bd402cb"></a>L5 | `./card-face.js?v=20261230-89` | `BAR_DARK, BAR_LIGHT, readBitmap, readFace, spread` | [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) |
| <a id="u-f56b5bc892"></a>L6 | `./card-words.js?v=20261230-89` | `rubbed, splitBar, typeset` | [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) |

**导出**：[`depthUrl`](#u-4481f5fbe9)、[`readFine`](#u-9a5b9dc6cf)、[`wholeFace`](#u-2a6d5a7428)、[`passLayers`](#u-a563a8f4d7)、[`passPair`](#u-63a449b743)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4481f5fbe9"></a>L9 | 函数 | `depthUrl(cutout)` | 导出：由立绘地址得到深度图地址，把 `/card-art/` 换成 `/card-depth/`。 | ← [`passLayers`](#u-a563a8f4d7) [`composeArt`](#u-9d89b3512d) |
| <a id="u-9a5b9dc6cf"></a>L12–19 | 函数 | `async readFine(cutout)` | 取一张立绘的 AI 放大版：把地址里的 `card-art` 换成 `card-hd`，铺满 1400×2800 的画布；服务器上没有这张时返回 `null`。 | → [`readBitmap`](#u-3a93197f25) [`surface`](#u-8cea797c85)<br>← [`composeFine`](#u-6d0b43f900) |
| <a id="u-8533de112d"></a>L22–28 | 函数 | `async readFigure(url)` | 读取立绘并铺满到 700×1400 的画布，返回绘图环境；没给地址、读不到或不是 1:2 的返回 `null`。 | → [`readBitmap`](#u-3a93197f25) [`spread`](#u-4b83004da5)<br>← [`passLayers`](#u-a563a8f4d7) [`passPair`](#u-63a449b743) |
| <a id="u-4179a0f826"></a>L31 | const | `SMALL` | 卡顶一行小字和左侧竖字印在卡面上的两块地方 `[左, 上, 宽, 高]`。这些字由 `typeset` 重新排，原来印的由 `backOf`、`wholeFace`、`rubbedFace` 抹掉。 |  |
| <a id="u-102c77cc49"></a>L34–42 | 函数 | `wipe(ctx, from, to)` | 把画布从 `from` 行到 `to` 行渐渐擦成透明，`to` 以下全部擦掉。用来去掉成品卡面的文字栏和渐渐变黑的底。 | ← [`backOf`](#u-f7f8654aa6) [`wholeFace`](#u-2a6d5a7428) |
| <a id="u-0c7f1cd9a3"></a>L45–52 | 函数 | `isAiry(figure)` | 判断立绘透明的地方多不多（缩小后超过 6% 的点是透明的）：精一都是，背后露出卡面共用的底色；精二大多整幅画满。 | → [`surface`](#u-8cea797c85)<br>← [`backOf`](#u-f7f8654aa6) [`wholeFace`](#u-2a6d5a7428) |
| <a id="u-f1fa812524"></a>L55–72 | 函数 | `liftGround(ctx)` | 把共用底色的下半截提亮：从中段往下按上面画面的平均颜色铺一层取亮的渐变，只略暗一点，卡底不发黑。`backOf` 在立绘透明处多时用。 | → [`surface`](#u-8cea797c85) [`tone`](#u-bada44d6c1)<br>← [`backOf`](#u-f7f8654aa6) |
| <a id="u-bada44d6c1"></a>L59–63 | 函数 | ↳ `tone(power)` | `liftGround` 里的小函数：取到的平均颜色乘上 `power`，返回 `rgb(...)`。 | ← [`liftGround`](#u-f1fa812524) |
| <a id="u-fecc83d138"></a>L59–63 | 回调 | 　↳ `[0, 1, 2].map(fn) callback(c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-071be08169"></a>L75–90 | 函数 | `fillHoles(ctx)` | 把画布上透明的洞用周围的颜色补上：一级级缩小，再从最小的开始一级级放大垫回来，越大的洞用的颜色越远。`backOf` 和 `rubbedFace` 用。 | → [`surface`](#u-8cea797c85)<br>← [`backOf`](#u-f7f8654aa6) [`rubbedFace`](#u-028860ee8d) |
| <a id="u-f7f8654aa6"></a>L93–110 | 函数 | `backOf(face, figure, open)` | 画面后面的底，返回画布的绘图环境。棱彩版（`open`）是一张白纸；其余从卡面上挖掉人物（往外多挖两个像素，免得留一圈影子）、印的星星、卡顶和左侧的小字（`SMALL`）以及文字栏，用 `fillHoles` 补上，立绘透明处多的再用 `liftGround` 提亮下半截。`wholeFace` 和 `passLayers` 用。 | → [`surface`](#u-8cea797c85) [`wipe`](#u-102c77cc49) [`fillHoles`](#u-071be08169) [`isAiry`](#u-0c7f1cd9a3) [`liftGround`](#u-f1fa812524)<br>← [`wholeFace`](#u-2a6d5a7428) [`passLayers`](#u-a563a8f4d7) |
| <a id="u-ca12035744"></a>L113–121 | 函数 | `frameOf(face)` | 从卡面上取最外面一圈边框，其余透明，返回画布。`passLayers` 用它做盖在最前面不动的 `cover`，`wholeFace` 用它把边框盖回最上面。 | → [`surface`](#u-8cea797c85)<br>← [`wholeFace`](#u-2a6d5a7428) [`passLayers`](#u-a563a8f4d7) |
| <a id="u-c7f74809b3"></a>L127–155 | 函数 | `mend(top, whole, [left, up, wide, high], upright)` | 把卡面 `top` 上一块印着字或星星的地方换成底下的画面 `whole`。卡面比立绘多一道反光，差多少按这一块两头的边量出来、中间按距离过渡着补上，看不出一个方框。`upright` 为真时量上下两头，用于横着的一行字；否则量左右两头。只由 `wholeFace` 使用。 | → [`gap`](#u-c5c3894194) [`seat`](#u-6e7e248ccb)<br>← [`wholeFace`](#u-2a6d5a7428) |
| <a id="u-6e7e248ccb"></a>L131 | 函数 | ↳ `seat(line, step)` | `mend` 里的小函数：第几行、第几步换算成像素数据里的下标，`upright` 为真时行和列对调。 | ← [`mend`](#u-c7f74809b3) [`gap`](#u-c5c3894194) |
| <a id="u-c5c3894194"></a>L132–143 | 函数 | ↳ `gap(line, from, c)` | `mend` 里的小函数：某一行某一头，卡面比底下的画面亮多少，取周围一小块的平均。 | → [`seat`](#u-6e7e248ccb)<br>← [`mend`](#u-c7f74809b3) |
| <a id="u-d1abfb6d67"></a>L144 | 回调 | ↳ `Array.from({ length: lines }) callback(_, line)` | （内联小回调） |  |
| <a id="u-14fcfc63fe"></a>L144 | 回调 | 　↳ `[0, 1, 2].map(fn) callback(c)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2a6d5a7428"></a>L158–173 | 函数 | `wholeFace(face, figure, open)` | 导出：合成一整张没有字、没有星星、画面铺到卡底的卡面，返回画布。先铺 `backOf` 的底和立绘，再盖上抹掉星星和小字（`mend`）、擦掉文字栏的成品卡面（卡面上的反光还在），最后盖回边框；立绘透明处多的从左侧竖字下面就换成新的底，中间不会留一截发黑的。素面卡、光栅卡的两面和平面版用。 | → [`backOf`](#u-f7f8654aa6) [`surface`](#u-8cea797c85) [`mend`](#u-c7f74809b3) [`isAiry`](#u-0c7f1cd9a3) [`wipe`](#u-102c77cc49) [`frameOf`](#u-ca12035744)<br>← [`passLayers`](#u-a563a8f4d7) [`passPair`](#u-63a449b743) [`flatFaces`](#u-d521dbc067) |
| <a id="u-028860ee8d"></a>L176–192 | 函数 | `rubbedFace(face, plain, printed, to)` | 立绘用不了时的退路：留着文字栏，把上面的字换成抹过的底 `plain`（只换字和它周围几个像素），再把印的星星、卡顶和左侧的小字挖掉补平，返回画布。 | → [`surface`](#u-8cea797c85) [`spread`](#u-4b83004da5) [`fillHoles`](#u-071be08169)<br>← [`passLayers`](#u-a563a8f4d7) |
| <a id="u-a563a8f4d7"></a>L200–215 | 函数 | `async passLayers(face, cutout, { deep, raised, open = false, text = {} })` | 导出：拆一张成品卡面，返回 `{ front, words }`，要前后错开的（`deep`）另有 `layers`。所有的卡都用 `splitBar` 和 `typeset` 把字换成重新排的；不错开的 `front` 是 `wholeFace` 合好的一整张；错开的 `layers` 是 `{ figure, back, cover, relief }`：没印字的立绘、补好洞的底、边框、深度图（`raised` 为假时不读，整幅在同一层），`front` 是原来的卡面。立绘用不了时用 `rubbedFace`。`open` 为真是棱彩版。由 `composeArt` 调用。 | → [`readFigure`](#u-8533de112d) [`readBitmap`](#u-3a93197f25) [`depthUrl`](#u-4481f5fbe9) [`splitBar`](#u-1113f02a78) [`typeset`](#u-796b1a7f3f) [`rubbedFace`](#u-028860ee8d) …+4<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-63a449b743"></a>L218–221 | 函数 | `async passPair(url, cutout)` | 导出：读取光栅卡倾斜时翻出来的另一张卡面，用它的立绘 `cutout` 合成铺到卡底、没有字和星星的一整张；立绘读不到就原样返回卡面，卡面读不到返回 `null`。 | → [`readFace`](#u-f00ae4018c) [`readFigure`](#u-8533de112d) [`wholeFace`](#u-2a6d5a7428)<br>← [`composeArt`](#u-9d89b3512d) |

### `public/_v024/minigames/pass/card-viewer.js` <a id="f-c95f212e72"></a>

> ⚠️（代码已改，这段说明待核对）通行证检视器：仓库、图鉴、抽卡结果和公开展示页共用。先弹出一张带扫光的垫图，检视舞台 `pass-inspect.js` 和备贴图的 `pass-press.js` 在后台备好后淡入接上，画面丢失时重摆一次，失败时用平面版；`warmViewer` 提前备好代码、线程和着色器，`readyOnPress` 在手指按下时就开始备卡；分享面板在 `share-card.js`。导出 `openCardViewer`、`closeCardViewer`、`isCardViewerOpen`、`passSeed`、`warmViewer`、`readyOnPress`；被 `app.js` 和 `showcase.js` 导入。

- 类型 js · 327 行 · 15,123 字节 · blob `b26c8bfed2` · 解析：acorn (module) · 索引单元 60
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/quality.js`](#f-de0470bd28)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-45fc73025e"></a>L7 | `./pass-traits.js?v=20261230-89` | `FINISHES, PRISM_TINTS, WEAR_GRADES, colorOf, finishOf, flatMarks, seatOf, seedOf, stageOf, starsOf, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-1f96e04f06"></a>L8 | `./motion.js?v=20261230-89` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-67f681ae1a"></a>L9 | `./share-card.js?v=20261230-89` | `openShare` | [`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b) |
| <a id="u-69f53918d9"></a>L10 | `./quality.js?v=20261230-89` | `quality` | [`public/_v024/minigames/pass/quality.js`](#f-de0470bd28) |

**导出**：[`warmViewer`](#u-9806a33e74)、[`passSeed`](#u-f63050f9f6)、[`readyOnPress`](#u-7e3a6431ce)、[`openCardViewer`](#u-43fba33f63)、[`isCardViewerOpen`](#u-db06b18bc7)、[`closeCardViewer`](#u-ad1837c075)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f2b7e5d09a"></a>L12 | 函数 | `loadStage()` | ⚠️（代码已改，这段说明待核对）按需并行导入 `pass-inspect.js`（连带 `pass-model.js` 和 three.js）和 `pass-press.js`，返回两个模块。 | ← [`warmViewer`](#u-9806a33e74) [`artFor`](#u-a55aadd93c) [`readyOnPress`](#u-7e3a6431ce) [`mount`](#u-d288566522) |
| <a id="u-9806a33e74"></a>L15–20 | 函数 | `warmViewer()` | ⚠️（代码已改，这段说明待核对）导出：进了页面、画面稳下来以后调用，先取回模型代码、启动备卡的后台线程，再用 `warmPool` 编译着色器，点开第一张卡就不用等；失败不影响使用。由 `app.js` 和 `showcase.js` 调用。 | → [`loadStage`](#u-f2b7e5d09a)<br>← [`loadSession`](#u-9cd6608e1b) [`warmViewer()`](#u-187f56c348) |
| <a id="u-379569adca"></a>L16–19 | 回调 | ↳ `loadStage().then(fn) callback([, { openPress }])` | ⚠️（代码已改，这段说明待核对）模型代码取回来后启动后台线程，再取备画布的 `pass-pool.js`。 |  |
| <a id="u-32b42c6d3d"></a>L19 | 回调 | ↳ `loadStage().then(([, { openPress }]) => { openPress(); retu…({ warmPool })` | （内联小回调） |  |
| <a id="u-6d150b1428"></a>L19 | 回调 | ↳ `loadStage().then(([, { openPress }]) => { openPress(); retu…()` | （内联小回调） |  |
| <a id="u-ed47187640"></a>L21 | 函数 | `esc(value)` | HTML 转义：`null`/`undefined` 视为空串，把 `& < > " '` 换成实体。`openCardViewer` 拼模板时用于卡图地址、卡名、信息项和备注。 | ← [`openCardViewer`](#u-43fba33f63) |
| <a id="u-4784c05513"></a>L21 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-11a715cd99"></a>L22 | 函数 | `svg(path)` | 用一段路径生成 24×24 的线条图标。 | ← [`ICON`](#u-f48f8a28a3) |
| <a id="u-f48f8a28a3"></a>L23–29 | const | `ICON` 键：`back` `share` `flip` `light` `close` | 检视器用到的图标：返回、分享、翻面、对光、看磨损。 | → [`svg`](#u-11a715cd99) |
| <a id="u-cf4d4803a1"></a>L30 | 函数 | `pad(value, width)` | 把值转成字符串并用 `0` 左补到 `width` 位（无默认值），`null`/`undefined` 按空串处理；用于钢印号（4 位）和期号（2 位）。 | ← [`looksOf`](#u-bdf3854c8f) [`factsOf`](#u-5c70eb7ccd) [`openCardViewer`](#u-43fba33f63) [`share`](#u-3b5054e6d3) |
| <a id="u-f63050f9f6"></a>L32 | 函数 | `passSeed(key, serial)` | 导出：用「卡片 `key`#钢印号」经 `seedOf` 算磨损伤痕的种子，使开盒、仓库和展示页看到的划痕一致。 | → [`seedOf`](#u-c5d9a70313)<br>← [`passTile`](#u-9d2fe7d93f) [`warehouseDeps.finishOf`](#u-9873dc905f) [`renderCodexShowcase`](#u-3cd29cd67b) [`performDraw`](#u-bce94988f7) [`looksOf`](#u-bdf3854c8f) [`load`](#u-3649b6879f) |
| <a id="u-7858ebe3cf"></a>L34 | let | `active` | 当前打开的检视器句柄 `{ close }`，没开时为 `null`；保证同时只有一个。 |  |
| <a id="u-bdf3854c8f"></a>L37–61 | 函数 | `looksOf(card, item)` | 算出一张卡在检视里的样子：是不是真实藏品、分档（按抽到时的）、磨损、款式，以及交给 `passArt` 的说明 `spec`。提前备卡和正式打开都用它，结果才对得上。 | → [`passSeed`](#u-f63050f9f6) [`toneOf`](#u-c794813f47) [`finishOf`](#u-d9779b911c) [`pad`](#u-cf4d4803a1)<br>← [`readyOnPress`](#u-7e3a6431ce) [`openCardViewer`](#u-43fba33f63) |
| <a id="u-e89fc912cd"></a>L64 | let | `early` | 按下去就先备着的那张卡：`spec` 的文字和正在备的贴图，只留最近一张。 |  |
| <a id="u-a55aadd93c"></a>L67–74 | 函数 | `async artFor(spec)` | 取一张卡的贴图：和刚才按下时备的是同一张就接着用，否则现在交给 `passArt` 备。 | → [`loadStage`](#u-f2b7e5d09a)<br>← [`mount`](#u-d288566522) |
| <a id="u-7e3a6431ce"></a>L80–96 | 函数 | `readyOnPress(find)` | 导出：手指按在卡上、还没松开就开始备那张卡，点开时已经做了一截。`find` 由调用方给，从按到的元素认出是哪张卡；按下就滑走的不备。由 `app.js` 调用。 | → [`cancel`](#u-1cb5fb5be9) [`find`](#u-e4a5ae2def) [`loadStage`](#u-f2b7e5d09a) [`looksOf`](#u-bdf3854c8f)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-1cb5fb5be9"></a>L82 | 函数 | ↳ `cancel()` | 取消还没开始的提前备卡，用在滑动、滚动或又按下另一处时。 | ← [`readyOnPress`](#u-7e3a6431ce) |
| <a id="u-38631c4208"></a>L83–94 | 回调 | ↳ `document.addEventListener('pointerdown') callback(event)` | 按下时认出是哪张卡，30 毫秒后还没滑走就开始备；已经开着检视器时不管。 |  |
| <a id="u-f03e82c958"></a>L87–93 | 回调 | 　↳ `async setTimeout(fn) callback()` | 开始备卡并记进 `early`；同一张已经在备就不重复。 |  |
| <a id="u-3be5ff831d"></a>L99–122 | 函数 | `flatStage(stage, art, [front, rear])` | 没有 WebGL2 时的平面版：正反两张画布（`flatFaces` 做的，字已经印上去）叠在一起，各叠一层 `flatMarks` 划痕（背面种子 +977），按磨损给每一面加褐化和降饱和滤镜，点击翻面。返回 `{ flip, snapshot, dispose }`，`snapshot` 把正面摆在给定大小的画布中间，给分享图用。 | → [`flatMarks`](#u-7737df74f8)<br>← [`flat`](#u-24c0f502a5) |
| <a id="u-18123a0988"></a>L110 | 函数 | ↳ `flip()` | 切换平面版的 `back` 类实现翻面。 |  |
| <a id="u-93f1b3d8f2"></a>L114–119 | 函数 | ↳ `snapshot(width, height)` | 平面版的分享用画面：把卡面正面画到指定大小的透明画布中间。 |  |
| <a id="u-0c316a0483"></a>L120 | 函数 | ↳ `dispose()` | 清空舞台内容，释放平面版。 |  |
| <a id="u-5d93040678"></a>L125 | 函数 | `spanOf(text)` | 估算文字宽度：一个英文字母算 1，汉字等宽字符算 1.6；检视器用它给背后的大字和标题定字号。 | ← [`openCardViewer`](#u-43fba33f63) |
| <a id="u-f7dd732f44"></a>L125 | 回调 | ↳ `[...text].reduce(fn) callback(sum, char)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5c70eb7ccd"></a>L127–134 | 函数 | `factsOf({ card, context, owned })` | 组装信息面板的三项 [标签, 值]：期数（无期号记为「混盒」）、阶段（精一、精二或「精二大隐藏」）、来自（`context.boxLabel`，否则按是否拥有写「仓库」或「图鉴」）。 | → [`pad`](#u-cf4d4803a1) [`stageOf`](#u-201b2b797a)<br>← [`openCardViewer`](#u-43fba33f63) |
| <a id="u-88d13a2604"></a>L136–145 | 函数 | `wearBlock(item)` | 生成磨损区 HTML：等级名、磨损值（0–5 制，六位小数）、百分比，以及按 `WEAR_GRADES` 分段的刻度条和指针。没有藏品时只返回「看到的是全新的样子」提示。 | → [`wearGrade`](#u-417da3340b)<br>← [`openCardViewer`](#u-43fba33f63) |
| <a id="u-450eb5372e"></a>L140 | 回调 | ↳ `WEAR_GRADES.slice(1).map(fn) callback({ low })` | （内联小回调） |  |
| <a id="u-43fba33f63"></a>L148–318 | 函数 | `openCardViewer({ card, item = null, context = {}, onClose = null } = {})` | ⚠️（代码已改，这段说明待核对）导出的检视器入口：`card` 为空返回 `null`，否则静默关掉旧检视器，用 `looksOf` 算出样子，在 `body` 上建全屏对话框（先按 `seatOf` 的位置垫一张小图 `card.thumb`，播放弹出和扫光，系统栏变深），再由 `mount` 在后台备好并摆出通行证，失败改平面版。`item` 带 `instance_id` 或 `serial_number` 才算真实藏品并显示钢印与磨损；款式名按 `toneOf` 查，大隐藏另加 `cv-crimson` 或 `cv-prism` 类换展台底色，`--tier` 颜色由 `colorOf` 按官方星级取，棱彩版用 `PRISM_TINTS` 写入星级标签的渐变底色 `--badge`。标题和背后的大字用中文名。返回 `{ close, back }`。 | → [`looksOf`](#u-bdf3854c8f) [`colorOf`](#u-ccae5ee913) [`starsOf`](#u-2e13de2598) [`spanOf`](#u-5d93040678) [`esc`](#u-ed47187640) [`stageOf`](#u-201b2b797a) …+9<br>← [`openItemViewer`](#u-1aa3f99bb4) [`openShowcase`](#u-83635c53b2) |
| <a id="u-a27a507bca"></a>L187 | 回调 | ↳ `factsOf({ card, context, owned }).map(fn) callback([label, value])` | （内联小回调） |  |
| <a id="u-e4a5ae2def"></a>L194 | 函数 | ↳ `find(selector)` | 在外壳内按选择器取节点。 | ← [`readyOnPress`](#u-7e3a6431ce) [`openCardViewer`](#u-43fba33f63) [`toast`](#u-296e91ae41) [`press`](#u-36c6603599) [`onClose`](#u-befe7174ef) [`flat`](#u-24c0f502a5) |
| <a id="u-3a24b74d53"></a>L201–203 | 回调 | ↳ `cover.addEventListener('error') callback()` | 小图读不到时换成备用的低清卡面，只换一次。 |  |
| <a id="u-296e91ae41"></a>L208–214 | 函数 | ↳ `toast(text)` | 在 `.cv-toast` 显示提示文字，1.8 秒后清空；重复调用会重新计时。 | → [`find`](#u-e4a5ae2def) |
| <a id="u-bd2e5c7e7d"></a>L211–213 | 回调 | 　↳ `setTimeout(fn) callback()` | 1.8 秒到点后清空 `.cv-toast`，靠 `:empty` 样式隐藏。 |  |
| <a id="u-36c6603599"></a>L215 | 函数 | ↳ `press(tool, on)` | 设置某个工具按钮（`data-tool`）的 `aria-pressed` 状态。 | → [`find`](#u-e4a5ae2def)<br>← [`tools.light`](#u-87d56f1fc8) [`tools.close`](#u-67ffda432c) [`lost`](#u-f67ba73bef) [`onZoom`](#u-6b0a534021) |
| <a id="u-c716e75dd7"></a>L217–228 | 函数 | ↳ `close(notify = true)` | 关闭本检视器：只在自己仍是 `active` 时生效；清定时器、移除键盘监听、释放舞台和节点，还原系统栏颜色，把焦点还给打开前的元素。`notify` 为真时回调 `onClose`，被新检视器顶替时传 `false`。 | → [`coverSystemBars`](#u-77334cd7ea) [`onClose`](#u-befe7174ef)<br>← [`openCardViewer`](#u-43fba33f63) [`handle.back`](#u-fe1a50a55a) |
| <a id="u-3b5054e6d3"></a>L231–243 | 函数 | ↳ `share()` | 打开分享面板：把卡名、官方星级与款式及其颜色（棱彩版另给 `tints`）、钢印和磨损交给 `openShare`，画面用舞台的 `snapshot` 现拍。面板已打开或舞台还没建好时不动作。 | → [`pad`](#u-cf4d4803a1) [`wearGrade`](#u-417da3340b) [`openShare`](#u-39432ea512) [`stageOf`](#u-201b2b797a)<br>← [`openCardViewer`](#u-43fba33f63) |
| <a id="u-242f9516df"></a>L236 | 回调 | 　↳ `openShare(root) callback(width, height)` | （内联小回调） |  |
| <a id="u-befe7174ef"></a>L238–241 | 函数 | 　↳ `onClose()` | 分享面板关掉后清掉记录，焦点还给分享按钮。 | → [`find`](#u-e4a5ae2def)<br>← [`close`](#u-c716e75dd7) |
| <a id="u-b7481ac2b4"></a>L246 | 函数 | ↳ `tools.flip()` | 「翻面」：调用当前舞台的 `flip`，模型未就绪时无动作。 | ← [`onKey`](#u-860e28bf91) |
| <a id="u-87d56f1fc8"></a>L247 | 函数 | ↳ `tools.light()` | 「对光」：舞台支持 `light` 时开关左右摆动，并同步按钮按下状态；平面版没有。 | → [`press`](#u-36c6603599) |
| <a id="u-67ffda432c"></a>L248 | 函数 | ↳ `tools.close()` | 「看磨损」：舞台支持 `closeUp` 时放大或还原，并同步按钮按下状态。 | → [`press`](#u-36c6603599) |
| <a id="u-860e28bf91"></a>L250–262 | 函数 | ↳ `onKey(event)` | 捕获阶段的键盘处理：`Escape` 走 `handle.back`，`F` 翻面，`Tab` 在首尾可用按钮间循环（分享面板打开时只在面板内）；面板打开时其他按键不处理，处理过的按键会阻止默认行为和继续传播。 | → [`handle.back`](#u-fe1a50a55a) [`tools.flip`](#u-b7481ac2b4) |
| <a id="u-9a3f6bd7ef"></a>L264–270 | 回调 | ↳ `root.addEventListener('click') callback(event)` | 检视器里的按钮点击分发：返回、分享，其余按 `data-tool` 调用 `tools` 里的翻面、对光、看磨损；分享面板里的按钮由面板自己处理。 |  |
| <a id="u-fe1a50a55a"></a>L275 | 函数 | ↳ `handle.back()` | 返回一步：分享面板开着就先收起面板，否则关掉检视器。 | → [`close`](#u-c716e75dd7)<br>← [`onKey`](#u-860e28bf91) |
| <a id="u-d288566522"></a>L281–311 | 函数 | ↳ `async mount(again = false)` | ⚠️（代码已改，这段说明待核对）摆上立体的通行证：模型代码和贴图同时备，备好时已经关掉就停下；建不了 3D 舞台改平面版；画质选了 AI 超分的另外去取放大过的立绘。`again` 为真表示画面丢过一次，这是重摆。 | → [`loadStage`](#u-f2b7e5d09a) [`artFor`](#u-a55aadd93c) [`quality`](#u-845e21ec1e) [`flat`](#u-24c0f502a5)<br>← [`openCardViewer`](#u-43fba33f63) [`lost`](#u-f67ba73bef) |
| <a id="u-24c0f502a5"></a>L285–291 | 函数 | 　↳ `async flat()` | ⚠️（代码已改，这段说明待核对）切到平面版：在页面里另做一份画布（后台线程交回来的是给显卡用的像素，用不了），交给 `flatStage`，并禁用「对光」「看磨损」按钮。 | → [`flatStage`](#u-3be5ff831d) [`find`](#u-e4a5ae2def)<br>← [`mount`](#u-d288566522) [`lost`](#u-f67ba73bef) |
| <a id="u-abaa0d8ca9"></a>L293–298 | 函数 | 　↳ `async onReady()` | 3D 画面准备好后先等垫图弹到位、停稳，再给舞台加 `live` 让画布在同一个位置淡入，200ms 后撤掉垫图；`createInspect` 等它做完才让卡摆动，两层不会错开成重影。 |  |
| <a id="u-f75c8187f9"></a>L294 | 回调 | 　　↳ `poster.getAnimations().map(fn) callback({ finished })` | （内联小回调） |  |
| <a id="u-db61e95ced"></a>L296 | 回调 | 　　↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-f67ba73bef"></a>L300–304 | 函数 | 　↳ `lost()` | 画面被浏览器收走时调用：半秒后重摆一次，已经重摆过的就换平面版。 | → [`press`](#u-36c6603599) [`flat`](#u-24c0f502a5) [`mount`](#u-d288566522) |
| <a id="u-7f81c4ffff"></a>L303 | 回调 | 　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-6b0a534021"></a>L306 | 函数 | 　↳ `onZoom(on)` | 3D 舞台放大或还原时同步「看磨损」按钮的按下状态（作为 `onZoom` 传给 `createInspect`）。 | → [`press`](#u-36c6603599) |
| <a id="u-ffef5c48c8"></a>L312–316 | 回调 | ↳ `mount().catch(fn) callback(error)` | 模型代码没取回来：留着垫图，把翻面这些按钮停用。 |  |
| <a id="u-db06b18bc7"></a>L320 | 函数 | `isCardViewerOpen()` | 导出：当前是否有检视器打开；`app.js` 据此决定此时能否弹更新提示。 | ← [`canPrompt`](#u-d29bc0921c) |
| <a id="u-ad1837c075"></a>L323–327 | 函数 | `closeCardViewer()` | 导出的返回入口：检视器打开时走它的 `back`（先收分享面板，再关检视器）并返回 `true`，否则返回 `false`。`app.js` 的 `handleBack` 用它让返回键先处理检视器。 | ← [`handleBack`](#u-8963a16686) |

### `public/_v024/minigames/pass/card-words.js` <a id="f-0b8303225a"></a>

> ⚠️（代码已改，这段说明待核对）卡面上的字：`splitBar` 从成品卡面上拆出原字，`typeset` 用字体在 `FINE` 倍大的画布上重新排一遍（卡底的放大，卡顶和左侧的照原样），按 `GROUPS` 分成七块，`rubbed` 抹掉原字，`stampWords`、`stampBadge` 给没有 3D 的平面版直接印字和星星。由 `card-layers.js`、`pass-art.js` 和 `pass-letters.js` 导入。

- 类型 js · 200 行 · 10,617 字节 · blob `9403070f9c` · 解析：acorn (module) · 索引单元 20
- 被引用：[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0853bc460e"></a>L2 | `./box-art.js?v=20261230-89` | `NARROW, PRINT, surface, type` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-e02dae4c16"></a>L3 | `./card-badge.js?v=20261230-89` | `PATCH` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-2c8555f4fe"></a>L4 | `./card-face.js?v=20261230-89` | `BAR_DARK, BAR_LIGHT` | [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) |

**导出**：[`rubbed`](#u-b98e142c6d)、[`splitBar`](#u-1113f02a78)、[`GROUPS`](#u-c0bb9abf36)、[`SHEET_HIGH`](#u-83df320ec5)、[`FINE`](#u-755f24ec0d)、[`typeset`](#u-796b1a7f3f)、[`stampWords`](#u-e7b4aac8e5)、[`stampBadge`](#u-f3af60c9f9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b98e142c6d"></a>L7–16 | 函数 | `rubbed(bar, open)` | 把一条文字栏上的字抹掉，返回抹好的画布的绘图环境：深色文字栏上的字是亮的，每一点取周围最暗的颜色（往八个方向各偏两个距离叠上去取暗）；`open` 为真的棱彩版反过来取最亮。`bar` 是只有文字栏那么高的画布。`splitBar` 用。 | → [`surface`](#u-8cea797c85)<br>← [`splitBar`](#u-1113f02a78) |
| <a id="u-1113f02a78"></a>L22–53 | 函数 | `splitBar(face, open)` | 把成品卡面的文字栏拆成底和字，返回 `{ plain, words }`。用 `rubbed` 把字抹掉得到 `plain`；再和原来的比，差出来的就是字，浓淡取刚好够的那么多，放进只有文字栏那么高的 `words`（贴着卡边的一圈是边框，不算字；最上面十几行只有画面变暗剩下的渐变，用 `riseOf` 渐渐才算）。由 `passLayers` 调用。 | → [`surface`](#u-8cea797c85) [`rubbed`](#u-b98e142c6d) [`riseOf`](#u-4e50fc59b7)<br>← [`passLayers`](#u-a563a8f4d7) |
| <a id="u-c0bb9abf36"></a>L60–68 | const | `GROUPS` 键：`small` `serial` `name` `bars` `crest` `issue` `spine` | 导出：重新排的字分成七组，在画布上各占一块，四周留空，着色器给每组不同的厚度也互不影响，中间没有分界线。卡底四组：小字 `small`、钢印号 `serial`、名字 `name`、条码 `bars`；卡顶左右两行小字 `crest`、`issue`；左侧竖字 `spine`。`spot` 是这一组在卡面上的地方（连同侧壁和影子），`at` 是画在画布上的位置。`typeset`、`stampWords` 和 `pass-letters.js` 的 `seatOf` 使用。 |  |
| <a id="u-83df320ec5"></a>L70 | const | `SHEET_HIGH` | 导出：排字的画布有多高（按卡面像素算，实际是两倍大），由 `typeset` 和 `pass-letters.js` 的 `seatOf` 使用。 |  |
| <a id="u-755f24ec0d"></a>L72 | const | `FINE` | 导出：字的画布是卡面坐标的几倍（3 倍，画布宽 2100）。凑到最近看时低于三倍字就会发虚；`pass-letters.js` 按它推算取图的层级。 |  |
| <a id="u-796b1a7f3f"></a>L80–169 | 函数 | `typeset(printed, to, text, open)` | 把卡面上的字用字体重新排一遍，画在 `FINE` 倍大的画布上（按 `GROUPS` 分成七块，用 `onto` 切换，其余透明），放大了看也清楚。文字栏上的比印在卡面上的大一圈，卡顶和左侧的小字照原来的大小和位置。`printed` 是 `splitBar` 从卡面上拆出来的原字（从 `to` 那一行起），用来取条码的粗细（`column`；条码的颜色和名字一样）和各处字的颜色（`hue`；棱彩版印的是深色字，压在画面上看不清，一律换成白的）；`text` 是 `{ title, elite, issue, serial, accent }`，`accent` 是小字的颜色，不给就照卡面上的，猩红卡另给浅金色，免得红字压在红底上。先排卡顶的 RHODES ISLAND、`PASS ARCHIVE / 期数` 和左侧半透明的竖字（`spaced`），再排卡底：阶段（精英一/二阶段）和圆角框里的 E1/E2、大写的英文名（太长时缩到放得下）、RHODES ISLAND、NO.、钢印号（`serial` 为空就不印）、条码、「非卖品 · FAN PASS」。条码照原卡面的粗细重画：一列比左右几列里最实的一半还实就算在一条里，整条画成实心的，浓淡照原样；有钢印号时从钢印号右边开始；原卡面上找不到条码就不画。由 `passLayers` 调用。 | → [`hue`](#u-f341edb95d) [`surface`](#u-8cea797c85) [`onto`](#u-c4788224e9) [`spaced`](#u-b9166f07b6) [`type`](#u-32a41c65be) [`column`](#u-1fb9aa302c)<br>← [`passLayers`](#u-a563a8f4d7) |
| <a id="u-f341edb95d"></a>L83–95 | 函数 | ↳ `hue(left, top, right, bottom, fallback)` | `typeset` 里的小函数，棱彩版（`open`）直接返回 `fallback`；其余看卡面上一块地方（卡面坐标的左、上、右、下）的字是什么颜色，只算够实的点取平均，返回 `rgb(...)`；够实的点太少时返回 `fallback`。 | ← [`typeset`](#u-796b1a7f3f) |
| <a id="u-3dbbb654fd"></a>L94 | 回调 | 　↳ `sum.slice(0, 3).map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-c4788224e9"></a>L101 | 函数 | ↳ `onto({ spot, at })` | 把画布切换到 `GROUPS` 里某一组字的那一块，按 `FINE` 放大，之后坐标照样按卡面像素写。 | ← [`typeset`](#u-796b1a7f3f) |
| <a id="u-b9166f07b6"></a>L103–107 | 函数 | ↳ `spaced(value, x, y, size, wide, color)` | `typeset` 里的小函数：排一行小字，按给定的宽度算出字距，正好从 `x` 排到 `x + wide`。卡顶两行和左侧竖字用。 | → [`type`](#u-32a41c65be)<br>← [`typeset`](#u-796b1a7f3f) |
| <a id="u-1fb9aa302c"></a>L140–144 | 函数 | ↳ `column(x)` | `typeset` 里的小函数：原卡面条码那几行里，第 `x` 列有多实（0–1）。 | ← [`typeset`](#u-796b1a7f3f) |
| <a id="u-4e50fc59b7"></a>L172–177 | 函数 | `riseOf(ctx)` | 文字栏最上面十几行从透明到不透明的竖向渐变，给 `ctx` 当填充用；`splitBar` 拆字时用它让字从上沿起渐渐才算。 | ← [`splitBar`](#u-1113f02a78) |
| <a id="u-fd65d767ab"></a>L180–191 | 函数 | `stamp(front, sheet, spots)` | 没有 3D 的平面版：把一层字连同一道偏右下的影子印在卡面 `front` 上，`spots` 是一块块的位置，每块先是在 `sheet` 上的、后是在卡面上的；影子不跟着坐标缩放，按画布现在的倍数另外放大。只由 `stampWords` 使用。 | ← [`stampWords`](#u-e7b4aac8e5) |
| <a id="u-e7b4aac8e5"></a>L194 | 函数 | `stampWords(front, words)` | 导出：平面版印字，把 `typeset` 画布上按 `GROUPS` 分开的七块字各自缩回卡面大小，印到卡面上原来的位置。由 `passArt` 返回的 `flat` 调用。 | → [`stamp`](#u-fd65d767ab)<br>← [`flatFaces`](#u-d521dbc067) |
| <a id="u-177fd2990d"></a>L194 | 回调 | ↳ `Object.values(GROUPS).map(fn) callback({ spot, at })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dd84816462"></a>L194 | 回调 | 　↳ `[...at, spot[2], spot[3]].map(fn) callback(n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f3af60c9f9"></a>L196–200 | 函数 | `stampBadge(front, badge)` | 导出：平面版印右上角的星星，把 `badgeArt` 的画布分两次贴到 `PATCH` 的位置：先贴下半的底板，再贴上半的星星和框，不加影子。由 `passArt` 返回的 `flat` 调用。 | ← [`flatFaces`](#u-d521dbc067) |

### `public/_v024/minigames/pass/copy.js` <a id="f-38d015bce4"></a>

> 复制文字的公用函数 `copyText`，http 网页和安卓外壳里没有剪贴板接口时用老办法。`app.js`、`farm.js`、`share-card.js`、`showcase.js` 都用它。

- 类型 js · 28 行 · 912 字节 · blob `98709dbe77` · 解析：acorn (module) · 索引单元 1
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/share-card.js`](#f-584053fb2b)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

**导出**：[`copyText`](#u-7a8eabff69)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7a8eabff69"></a>L2–28 | 函数 | `async copyText(text)` | 复制文字，返回是否成功：安全上下文里用剪贴板接口，不可用或没权限时临时放一个看不见的文本框，选中后用 `execCommand` 复制，再把焦点还回去。 | ← [`copyShowcaseLink`](#u-754a8a6857) [`openShare`](#u-39432ea512) [`load`](#u-3649b6879f) |

### `public/_v024/minigames/pass/draw-stage.js` <a id="f-ee77c81558"></a>

> ⚠️（代码已改，这段说明待核对）抽卡页待机盒子的脚本（ES module），导出 `createDrawStage`，由 `app.js` 在 `boot()` 中用 `#drawBox` 创建。先垫一张 `box-art.js` 画的平面盒面，再按需加载 `unbox.js` 换成能拖着转的 3D 盒子；不支持 WebGL、加载失败或系统要求减少动态效果时一直用平面盒面。样式在 `draw.css` 的 `.draw-box`。

- 类型 js · 57 行 · 1,864 字节 · blob `eb363b5d0d` · 解析：acorn (module) · 索引单元 6
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e07f105e56"></a>L3 | `./box-art.js?v=20261230-89` | `coatOf, packUrl` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-af7acf7f80"></a>L4 | `./sheet.js?v=20261230-89` | `artFonts` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

**导出**：[`createDrawStage`](#u-a6dc7296a0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a6dc7296a0"></a>L6–57 | 函数 | `createDrawStage(host)` | ⚠️（代码已改，这段说明待核对）创建抽卡页待机盒子的控制器，`host` 是 `#drawBox`，返回 `{ show, hide }`。先用 `packUrl` 垫平面盒面，再按需加载 `unbox.js` 换成可转动的 3D 盒子；系统要求减少动态效果、加载失败或 WebGL 画面丢失时一直用平面盒面。内部用 `ticket` 丢弃切换卡池时过期的加载。由 `app.js` 的 `boot()` 创建。 | ← [`boot`](#u-fd743ea647) |
| <a id="u-643af47e0f"></a>L13–17 | 函数 | ↳ `drop()` | 放弃 3D、退回平面盒面：标记 `failed`（之后不再尝试 3D），清掉 `viewer`，去掉宿主的 `live` 类。画面丢失时由 `createShowcase` 回调，`show` 出错时也会调用。 | ← [`show`](#u-465d7e105a) |
| <a id="u-465d7e105a"></a>L20–48 | 函数 | ↳ `async show(pool)` | ⚠️（代码已改，这段说明待核对）切到 `pool` 这一期的盒子；与当前同一期时只恢复播放。写入光晕颜色 `--coat` 和 `aria-label`，等 `artFonts()` 后把平面盒面写进 `--pack`，再加载 `unbox.js`，用 `createShowcase` 建舞台（只建一次）、加 `live` 类并 `setPool(pool)`；期间已离开抽卡页则马上暂停，出错就释放舞台并 `drop()`。由 `renderDrawShowcase` 调用。 | → [`coatOf`](#u-6f701bb39d) [`artFonts`](#u-d4d7c46dab) [`packUrl`](#u-207d354a20) [`drop`](#u-643af47e0f) |
| <a id="u-df9a6310c2"></a>L51–54 | 函数 | ↳ `hide()` | 标记盒子不可见并暂停 3D 绘制，不占显卡。`setView` 离开抽卡页时和 `performDraw` 播放开盒动画前调用，下次 `show` 时恢复。 |  |

### `public/_v024/minigames/pass/duel/js/app.js` <a id="f-f2d5e29409"></a>

> ⚠️（代码已改，这段说明待核对）九宫对弈的入口：四个页面的切换和点击分发，取大厅数据，第一次来先走引导。

- 类型 js · 90 行 · 3,536 字节 · blob `2cac265cdf` · 解析：acorn (module) · 索引单元 33
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea)、[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6)、[`public/_v024/minigames/pass/duel/js/home.js`](#f-c0bf814b64)、[`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30)、[`public/_v024/minigames/pass/duel/js/manual.js`](#f-bcf8614c43)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/rank.js`](#f-4c0cbca9ca)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-90d9109131"></a>L2 | `../../play/shell.js?v=20261230-89` | `createTabs, esc, icon, onShow, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-eec1991040"></a>L3 | `./arena.js?v=20261230-89` | `arenaPage` | [`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea) |
| <a id="u-2b7c5b730b"></a>L4 | `./data.js?v=20261230-89` | `loadHome, recall, store` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-141d18ac4f"></a>L5 | `./deck.js?v=20261230-89` | `deckPage` | [`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6) |
| <a id="u-bbc4682988"></a>L6 | `./home.js?v=20261230-89` | `homePage` | [`public/_v024/minigames/pass/duel/js/home.js`](#f-c0bf814b64) |
| <a id="u-e65ee65436"></a>L7 | `./lesson.js?v=20261230-89` | `openLesson` | [`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30) |
| <a id="u-78679cb537"></a>L8 | `./manual.js?v=20261230-89` | `openManual` | [`public/_v024/minigames/pass/duel/js/manual.js`](#f-bcf8614c43) |
| <a id="u-0657e1373c"></a>L9 | `./match.js?v=20261230-89` | `inMatch` | [`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f) |
| <a id="u-bec2e54a85"></a>L10 | `./rank.js?v=20261230-89` | `rankPage` | [`public/_v024/minigames/pass/duel/js/rank.js`](#f-4c0cbca9ca) |
| <a id="u-72e50eeb28"></a>L11 | `./versus.js?v=20261230-89` | `keeperFoe, nav, openVersus` | [`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-55e72d6c01"></a>L13 | const | `PAGES` 键：`home` `arena` `deck` `rank` | 页名到页面对象的对应，每页都有 `html`、可选的 `mount` 和 `actions`。 |  |
| <a id="u-312933f492"></a>L14 | const | `TABS` | 四个页签的页名、图标和文字。 |  |
| <a id="u-0ec5332ef6"></a>L16 | const | `stage` | 放页面内容的主区域。 |  |
| <a id="u-e90c996d80"></a>L17 | const | `tabs` | 底部导航元素。 |  |
| <a id="u-44d7d325c9"></a>L18–19 | 语句 | `tabs.insertAdjacentHTML('beforeend')` | 按 `TABS` 把页签按钮填进导航。 |  |
| <a id="u-354394c2f5"></a>L18–19 | 回调 | ↳ `TABS.map(fn) callback([name, glyph, label])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-886fcba468"></a>L20 | let | `current` | 现在显示的页名。 |  |
| <a id="u-e902a655ac"></a>L23–36 | 函数 | `paint(fresh)` | 画当前页；换页时回到顶上并播入场，只是刷新时保留滚动位置。 | ← [`go`](#u-fd864ab358) [`refresh`](#u-b347b3c1dd) |
| <a id="u-fd864ab358"></a>L38–43 | 函数 | `go(name)` | 切到某一页，同时更新页签。 | → [`paint`](#u-e902a655ac) |
| <a id="u-aaac7101ad"></a>L44 | const | `setTab` | 由外壳的 `createTabs` 接好页签点击，返回设置选中页签的函数。 | → [`createTabs`](#u-ca95e995af) |
| <a id="u-680e11eeee"></a>L45 | 语句 | `setTab(current)` | 启动时选中「对局」。 |  |
| <a id="u-ea03bfcff4"></a>L47–50 | 函数 | `showProblem(error)` | 大厅取不到时显示原因和重试按钮。 | ← [`refresh`](#u-b347b3c1dd) |
| <a id="u-b347b3c1dd"></a>L53–65 | 函数 | `async refresh()` | 重取大厅，内容没变或正在对局时不重画；失败时有旧数据就弹提示，没有就显示重试页。 | → [`loadHome`](#u-ec1fe7f0cc) [`showProblem`](#u-ea03bfcff4) [`inMatch`](#u-af1d0feb22) [`paint`](#u-e902a655ac)<br>← [`stage.addEventListener('click')`](#u-71b0b8f640) [`onShow(fn)`](#u-b24a043a46) |
| <a id="u-cd7ab84f86"></a>L67–72 | 函数 | `lesson()` | 开引导，学完且第一位守擂人还没赢过时直接打开他的开打弹层。 | → [`openLesson`](#u-17199d56d7) [`openVersus`](#u-1b5318ae46) [`keeperFoe`](#u-0c433cd517)<br>← [`onShow(fn)`](#u-b24a043a46) |
| <a id="u-c7ef0b97bb"></a>L68–71 | 回调 | ↳ `openLesson(fn) callback(learned)` | 引导收起后执行：学完了就接着打开第一位守擂人。 |  |
| <a id="u-73c85728d9"></a>L74 | 语句 | `nav.go =` | 把换页函数交给 `versus.js` 用。 |  |
| <a id="u-08d51c6fb0"></a>L75 | 语句 | `nav.refresh =` | 把刷新函数交给 `versus.js` 用。 |  |
| <a id="u-71b0b8f640"></a>L77–82 | 语句 | `stage.addEventListener('click')` | 主区域的点击分发：按 `data-do` 调当前页的 `actions`，`reload` 重取大厅。 | → [`refresh`](#u-b347b3c1dd) |
| <a id="u-186bc7cdb5"></a>L77–82 | 回调 | ↳ `stage.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-439e5d1544"></a>L83 | 语句 | `document.querySelector('[data-manual]').addEventListener('click')` | 顶栏规则按钮，牌表取到后才打开规则。 | → [`openManual`](#u-3f4ca83e69) |
| <a id="u-dea64735e2"></a>L83 | 回调 | ↳ `document.querySelector('[data-manual]').addEventListener('c…()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b24a043a46"></a>L85–90 | 语句 | `onShow(fn)` | 每次显示时刷新大厅；从没下过也没看过引导的新玩家自动开引导。 | → [`refresh`](#u-b347b3c1dd) [`recall`](#u-f1ce0a5e82) [`inMatch`](#u-af1d0feb22) [`lesson`](#u-cd7ab84f86) |
| <a id="u-c6005540dc"></a>L85–90 | 回调 | ↳ `async onShow(fn) callback()` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/duel/js/arena.js` <a id="f-a80c8cd6ea"></a>

> ⚠️（代码已改，这段说明待核对）擂台页：积分海报、上赛季奖励、三位对手和自己的守阵。

- 类型 js · 115 行 · 5,379 字节 · blob `a1d0102605` · 解析：acorn (module) · 索引单元 29
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8de57bb91f"></a>L2 | `../../play/shell.js?v=20261230-89` | `api, esc, icon, run, setBalance, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-6e184887c0"></a>L3 | `./data.js?v=20261230-89` | `bust, info, store` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-04ba494f37"></a>L4 | `./piece.js?v=20261230-89` | `backHtml, pieceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |
| <a id="u-d43175c42c"></a>L5 | `./table-view.js?v=20261230-89` | `foeFace` | [`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f) |
| <a id="u-e4d213aeba"></a>L6 | `./versus.js?v=20261230-89` | `openVersus` | [`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923) |

**导出**：[`arenaPage`](#u-0b00f1e3b8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b2a12dc12f"></a>L8 | let | `offers` | 这一批对手，没取到前是 null。 |  |
| <a id="u-3a16f0efd6"></a>L9 | let | `stage` | 页面挂载的主区域。 |  |
| <a id="u-794f846b83"></a>L11 | 函数 | `guardDeck()` | 设为守阵的那套牌，没有是 null。 | ← [`posterHtml`](#u-974e1ae749) [`guardHtml`](#u-0406361bfe) |
| <a id="u-52503e5522"></a>L12 | 函数 | `signed(value)` | 带正负号的数字，负号用全角减号。 | ← [`rivalHtml`](#u-316bb33a4f) [`arenaPage.actions.fight`](#u-820ccf68e4) |
| <a id="u-fabd24e687"></a>L14–17 | 函数 | `prizeHtml({ points, coins })` | 上赛季奖励待领的横条。 | ← [`arenaPage.html`](#u-d33eab80ab) |
| <a id="u-974e1ae749"></a>L19–27 | 函数 | `posterHtml({ points, rank, wins, games, paid, paid_max: most, rules })` | 本周擂台的海报：标明积分和规约，以及名次、战绩和今日奖励次数，人物取守阵第一张。 | → [`guardDeck`](#u-794f846b83) [`bust`](#u-70964a42a8)<br>← [`arenaPage.html`](#u-d33eab80ab) |
| <a id="u-cf06a20e86"></a>L23 | 回调 | ↳ `rules.map(fn) callback(code)` | （内联小回调） |  |
| <a id="u-0406361bfe"></a>L29–38 | 函数 | `guardHtml({ guard })` | 守阵面板：五张牌和守住、失守次数，没摆时提示去摆。 | → [`guardDeck`](#u-794f846b83) [`pieceHtml`](#u-87afe2c51c)<br>← [`arenaPage.html`](#u-d33eab80ab) |
| <a id="u-235031aecf"></a>L37 | 回调 | ↳ `deck.cards.map(fn) callback({ key })` | （内联小回调） |  |
| <a id="u-316bb33a4f"></a>L40–50 | 函数 | `rivalHtml(offer)` | 一位对手的卡：名字、积分、一张明牌四张牌背、胜负加减分；陪练去掉名字前缀并标明。 | → [`foeFace`](#u-b6b01604a7) [`pieceHtml`](#u-87afe2c51c) [`backHtml`](#u-d9c16657b6) [`signed`](#u-52503e5522) |
| <a id="u-920688b7ff"></a>L52–56 | 函数 | `paintOffers()` | 画对手列表，还没取到时画骨架。 | ← [`loadOffers`](#u-29922b769d) [`arenaPage.mount`](#u-3c511f9fbb) [`arenaPage.actions.retry`](#u-3973380cc8) |
| <a id="u-29922b769d"></a>L59–72 | 函数 | `async loadOffers(refresh = false)` | 取三位对手，`refresh` 为真时换一批；第一次就失败时留重试按钮，已有对手时把错误抛给调用方。 | → [`info`](#u-dd15c3f8f7) [`paintOffers`](#u-920688b7ff)<br>← [`arenaPage.mount`](#u-3c511f9fbb) [`arenaPage.actions.refresh`](#u-0721dc1668) [`arenaPage.actions.retry`](#u-3973380cc8) |
| <a id="u-df2b73eabe"></a>L62 | 回调 | ↳ `next.offers.filter(fn) callback({ key })` | （内联小回调） |  |
| <a id="u-0b00f1e3b8"></a>L74–115 | const | `arenaPage` 键：`html` `mount` `actions` | 擂台页对象，供 `app.js` 使用。 |  |
| <a id="u-d33eab80ab"></a>L75–80 | 函数 | ↳ `arenaPage.html()` | 拼出擂台页：待领奖励、海报、对手区和守阵。 | → [`prizeHtml`](#u-fabd24e687) [`posterHtml`](#u-974e1ae749) [`guardHtml`](#u-0406361bfe) |
| <a id="u-3c511f9fbb"></a>L82–86 | 函数 | ↳ `arenaPage.mount(node)` | 记下主区域，先画已有对手再重新取。 | → [`paintOffers`](#u-920688b7ff) [`loadOffers`](#u-29922b769d) |
| <a id="u-0721dc1668"></a>L89 | 函数 | ↳ `arenaPage.actions.refresh(button)` | 点「换一批」。 | → [`run`](#u-2bce4433bc) [`loadOffers`](#u-29922b769d) |
| <a id="u-ebbcd63519"></a>L89 | 回调 | 　↳ `run(button) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3973380cc8"></a>L90–93 | 函数 | ↳ `arenaPage.actions.retry()` | 取对手失败后重试。 | → [`paintOffers`](#u-920688b7ff) [`loadOffers`](#u-29922b769d) |
| <a id="u-ea238fd8b4"></a>L94 | 函数 | ↳ `arenaPage.actions.guard(button, go)` | 去牌组页改守阵。 |  |
| <a id="u-c440fb3ee4"></a>L96–103 | 函数 | ↳ `async arenaPage.actions.claim(button, go)` | 领上赛季奖励，更新缘元并去掉横条；设备领过时提示。 | → [`run`](#u-2bce4433bc) [`setBalance`](#u-ed0fb42357) |
| <a id="u-211d29100b"></a>L97 | 回调 | 　↳ `run(button) callback()` | （内联小回调） |  |
| <a id="u-820ccf68e4"></a>L105–113 | 函数 | ↳ `arenaPage.actions.fight(button)` | 带着对手、本周规约和奖励打开开打弹层，当天奖励领满就不显示缘元。 | → [`openVersus`](#u-1b5318ae46) [`signed`](#u-52503e5522) |
| <a id="u-e6fb3399c0"></a>L106 | 回调 | 　↳ `offers.find(fn) callback({ id })` | （内联小回调） |  |

### `public/_v024/minigames/pass/duel/js/auto-deck.js` <a id="f-713ad0bbfb"></a>

> 自动组牌：在费用内挑五位不同干员，总点数高且四个方向都有大数。纯计算，测试直接引用。

- 类型 js · 59 行 · 2,973 字节 · blob `1ee146a8bf` · 解析：acorn (module) · 索引单元 22
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)、[`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2)

**导出**：[`autoDeck`](#u-f7f39e897c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-55b6083fca"></a>L2 | const | `SIZE` | 一套牌的张数。 |  |
| <a id="u-5ade3721b8"></a>L4–7 | const | `LEANS` | 十一种方向偏重，各挑一套再比较。 |  |
| <a id="u-b0af17cf47"></a>L10 | 函数 | `worth(edges, lean = LEANS[0])` | 一张牌的价值：四边点数按 1.35 次方加权相加，大数更值钱。 | ← [`pack`](#u-aae170d061) [`autoDeck`](#u-f7f39e897c) [`score`](#u-d7dabecc39) |
| <a id="u-580a90051b"></a>L10 | 回调 | ↳ `edges.reduce(fn) callback(sum, edge, at)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aae170d061"></a>L13–32 | 函数 | `pack(people, budget, lean)` | 按张数和费用做背包，每位干员最多一张，返回总价值最高的五张，凑不出是 null。 | → [`worth`](#u-b0af17cf47)<br>← [`autoDeck`](#u-f7f39e897c) |
| <a id="u-7584dff5d8"></a>L15 | 回调 | ↳ `Array.from({ length: SIZE + 1 }) callback()` | （内联小回调） |  |
| <a id="u-13695532fa"></a>L31 | 回调 | ↳ `best[SIZE].filter(Boolean).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-b0841b9e34"></a>L35 | const | `SHORTLIST` | 每种费用只保留价值最高的多少张参与挑选。 |  |
| <a id="u-f7f39e897c"></a>L38–59 | 函数 | `autoDeck(cards, budget)` | 自动组牌的入口：先按费用筛出候选，各种偏重挑一套，取评分最高的，按费用从高到低排好。 | → [`worth`](#u-b0af17cf47) [`pack`](#u-aae170d061) [`score`](#u-d7dabecc39)<br>← [`deckPage.actions.auto`](#u-6972dac4cd) [`deckChoices`](#u-72f3a8bd18) [`test('自动组牌：五位不同的干员，不超费用，四个方向都有硬边；只有借用牌也能组')`](10-deploy-meta.md#u-6309b80eb8) [`tiers`](10-deploy-meta.md#u-a754235c2a) |
| <a id="u-de09c0799a"></a>L39 | 回调 | ↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-09f492faa3"></a>L41 | 回调 | ↳ `[...cards].sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-d7dabecc39"></a>L49–55 | 函数 | ↳ `score(keys)` | 给一套牌打分：总价值，加上各方向最大边里最小的那条、第二大边里最小的那条，权重更高。 | → [`worth`](#u-b0af17cf47) [`weakest`](#u-4a669f4ca0)<br>← [`autoDeck`](#u-f7f39e897c) |
| <a id="u-c62728275b"></a>L50 | 回调 | 　↳ `keys.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-28b653acce"></a>L52 | 回调 | 　↳ `[0, 1, 2, 3].map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-97dbb72c3b"></a>L52 | 回调 | 　　↳ `deck.map(fn) callback(edges)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d46fe20401"></a>L52 | 回调 | 　　↳ `deck.map((edges) => edges[at]).sort(fn) callback(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4a669f4ca0"></a>L53 | 函数 | 　↳ `weakest(nth)` | 四个方向里第几大的边，取其中最小的那个数。 | ← [`score`](#u-d7dabecc39) |
| <a id="u-500af751c3"></a>L53 | 回调 | 　　↳ `sides.map(fn) callback(side)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4925a41108"></a>L54 | 回调 | 　↳ `deck.reduce(fn) callback(sum, edges)` | （内联小回调） |  |
| <a id="u-ea4d04ee0c"></a>L56 | 回调 | ↳ `LEANS.map(fn) callback(lean)` | （内联小回调） |  |
| <a id="u-b90352bdc5"></a>L57 | 回调 | ↳ `decks.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-46f30f6c67"></a>L58 | 回调 | ↳ `winner.sort(fn) callback(a, b)` | （内联小回调） |  |

### `public/_v024/minigames/pass/duel/js/data.js` <a id="f-5e1f724e57"></a>

> ⚠️（代码已改，这段说明待核对）对弈前端的数据：牌表、干员资料、大厅内容、拥有的卡，以及记在本机的小事。

- 类型 js · 80 行 · 3,396 字节 · blob `6ca5fb8a59` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)、[`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea)、[`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6)、[`public/_v024/minigames/pass/duel/js/home.js`](#f-c0bf814b64)、[`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30)、[`public/_v024/minigames/pass/duel/js/manual.js`](#f-bcf8614c43)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/result.js`](#f-9e889e49ae)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)
- 引用：[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-46daf59824"></a>L2 | `../../play/shell.js?v=20261230-89` | `api, setBalance` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |

**导出**：[`STAGES`](#u-0a5e86909f)、[`store`](#u-832481d5f1)、[`info`](#u-dd15c3f8f7)、[`nameOf`](#u-d012830d22)、[`bust`](#u-70964a42a8)、[`usable`](#u-504cb43e4f)、[`isLoan`](#u-1f47e23a81)、[`canBring`](#u-84e7a68125)、[`costOf`](#u-a33d2eeb52)、[`loadHome`](#u-ec1fe7f0cc)、[`starterKeeper`](#u-4af73c93cd)、[`keepDecks`](#u-1b875d0fea)、[`recall`](#u-f1ce0a5e82)、[`remember`](#u-c05f98c69c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d1f1585c95"></a>L4 | const | `V` | ⚠️（代码已改，这段说明待核对）图片网址带的版本参数。 |  |
| <a id="u-0a5e86909f"></a>L5 | const | `STAGES` | 各阶段的中文名。 |  |
| <a id="u-832481d5f1"></a>L8 | const | `store` 键：`table` `home` `owned` | 各页共用的数据：牌表、大厅和拥有的卡。 |  |
| <a id="u-9580474289"></a>L9 | const | `cards` | 牌键到资料的对应，由 `loadTables` 填。 |  |
| <a id="u-dd15c3f8f7"></a>L12 | 函数 | `info(key)` | 按键取一张牌的资料，不认识返回 null。 | ← [`loadOffers`](#u-29922b769d) [`nameOf`](#u-d012830d22) [`costOf`](#u-a33d2eeb52) [`draftOf`](#u-843e2b2f50) [`whyNot`](#u-a384b0d9c2) [`slotsHtml`](#u-9cd36429e9) …+7 |
| <a id="u-d012830d22"></a>L13 | 函数 | `nameOf(key)` | 按键取干员名，没有是空串。 | → [`info`](#u-dd15c3f8f7)<br>← [`keeperHtml`](#u-056d150642) [`paintTurn`](#u-17cdb9efdd) [`rowsHtml`](#u-438a14e1ff) [`offerResume`](#u-f8f61947b9) |
| <a id="u-70964a42a8"></a>L16–19 | 函数 | `bust(key, stage)` | 半身像网址，大隐藏用精二的图，可以指定阶段。 | ← [`posterHtml`](#u-974e1ae749) [`posterHtml`](#u-541d064aae) [`keeperHtml`](#u-056d150642) [`pieceHtml`](#u-87afe2c51c) [`faceHtml`](#u-078a9cbff0) [`showResult`](#u-d94621b7e6) …+3 |
| <a id="u-504cb43e4f"></a>L22 | 函数 | `usable()` | 自己有的加上借用的全部牌键，去重并去掉不认识的。 | ← [`listCards`](#u-1e01e82e5a) [`deckPage.actions.auto`](#u-6972dac4cd) [`deckChoices`](#u-72f3a8bd18) |
| <a id="u-1f47e23a81"></a>L23 | 函数 | `isLoan(key)` | 是不是借来的牌：自己没有，且在借用名单里。 | ← [`tileHtml`](#u-934915ba58) |
| <a id="u-84e7a68125"></a>L24 | 函数 | `canBring(key)` | 这张牌现在能不能带。 | ← [`draftOf`](#u-843e2b2f50) [`deckHtml`](#u-63922d1072) |
| <a id="u-a33d2eeb52"></a>L25 | 函数 | `costOf(keys)` | 一组牌的费用合计。 | → [`info`](#u-dd15c3f8f7)<br>← [`whyNot`](#u-a384b0d9c2) [`paintDeck`](#u-bae61bed37) |
| <a id="u-d1549c278f"></a>L25 | 回调 | ↳ `keys.reduce(fn) callback(sum, key)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3d8b29e59f"></a>L27–31 | 函数 | `async read(path)` | 取一个不用登录的只读接口，失败时抛出带状态码的错误。 | ← [`loadTables`](#u-f535c94b27) |
| <a id="u-f535c94b27"></a>L34–48 | 函数 | `async loadTables()` | 取牌表和图鉴并合成每张牌的资料，只取一次。 | → [`read`](#u-3d8b29e59f) [`offline`](#u-c1d1143744)<br>← [`loadHome`](#u-ec1fe7f0cc) |
| <a id="u-c1d1143744"></a>L36–38 | 函数 | ↳ `offline()` | 抛出断网的错误，状态码是 0。 | ← [`loadTables`](#u-f535c94b27) |
| <a id="u-ffd4c19626"></a>L39–42 | 回调 | ↳ `Promise.all([read('duel/cards'), read('catalog')]).catch(fn…(error)` | 有状态码的错误原样抛出，没有的当作断网。 |  |
| <a id="u-ec1fe7f0cc"></a>L50–56 | 函数 | `async loadHome()` | 取大厅和牌表，更新 `store` 和顶栏缘元。 | → [`loadTables`](#u-f535c94b27) [`setBalance`](#u-ed0fb42357)<br>← [`refresh`](#u-b347b3c1dd) [`begin`](#u-afacf5e466) [`nextFoe`](#u-e5ec073d93) |
| <a id="u-4af73c93cd"></a>L59 | 函数 | `starterKeeper()` | 第一章没打完时接下来该打的守擂人，打完了是 undefined；首页主位和输局指引用它。 | ← [`homePage.html`](#u-d08cbcfea3) [`needsStarter`](#u-09d49c5b5c) |
| <a id="u-c1693d1c95"></a>L59 | 回调 | ↳ `store.home.chapters[0].keepers.find(fn) callback({ open, cleared })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1b875d0fea"></a>L62–65 | 函数 | `keepDecks({ decks, defense })` | 存牌组或换守阵后，只更新大厅里的这两项。 | ← [`save`](#u-763c7fee70) [`deckPage.actions.guard`](#u-66ed47436d) |
| <a id="u-f1ce0a5e82"></a>L68–74 | 函数 | `recall(name, fallback)` | 读本机记的一项，读不到用默认值。 | ← [`onShow(fn)`](#u-b24a043a46) [`draftOf`](#u-843e2b2f50) [`keepDraft`](#u-829ee37a65) [`openVersus`](#u-1b5318ae46) |
| <a id="u-c05f98c69c"></a>L76–80 | 函数 | `remember(name, value)` | 在本机记一项，存不了就忽略。 | ← [`keepDraft`](#u-829ee37a65) [`onClose`](#u-a83410c8cd) [`actions.deck`](#u-4d38b5b13d) |

### `public/_v024/minigames/pass/duel/js/deck.js` <a id="f-ce791b6bd6"></a>

> ⚠️（代码已改，这段说明待核对）牌组页：三套牌切换、五个位置、费用条、筛选排序、自动组牌、守阵；凑满五张自动保存。

- 类型 js · 270 行 · 10,427 字节 · blob `f3f05e9262` · 解析：acorn (module) · 索引单元 70
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)
- 引用：[`public/_v024/minigames/pass/duel/js/auto-deck.js`](#f-713ad0bbfb)、[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)、[`public/_v024/minigames/pass/tile-window.js`](#f-ec87152afd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-848e42d3d1"></a>L2 | `../../play/icons.js?v=20261230-89` | `JOBS, jobIcon` | [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) |
| <a id="u-bfff9b3402"></a>L3 | `../../play/shell.js?v=20261230-89` | `api, esc, icon, openSheet, sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-a81b1696e7"></a>L4 | `../../tile-window.js?v=20261230-89` | `createTileWindow` | [`public/_v024/minigames/pass/tile-window.js`](#f-ec87152afd) |
| <a id="u-d27ac23e84"></a>L5 | `./auto-deck.js?v=20261230-89` | `autoDeck` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](#f-713ad0bbfb) |
| <a id="u-fc2f71027d"></a>L6 | `./data.js?v=20261230-89` | `canBring, costOf, info, isLoan, keepDecks, recall, remember, store, usable` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-8243f5c6b7"></a>L7 | `./piece.js?v=20261230-89` | `pieceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |

**导出**：[`deckPage`](#u-f0ba3abcdf)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8f436d9a25"></a>L9 | const | `SIZE` | 一套牌的张数。 |  |
| <a id="u-69b1d08d91"></a>L11 | const | `HARD` | 按方向筛选时那条边至少要有的点数。 |  |
| <a id="u-782ec5229c"></a>L12 | const | `SIDES` | 四个方向的字。 |  |
| <a id="u-cbf0525dda"></a>L13 | 函数 | `total({ edges })` | 一张牌四边点数之和。 | ← [`byRank`](#u-27e87fef5b) |
| <a id="u-826a124761"></a>L13 | 回调 | ↳ `edges.reduce(fn) callback(sum, edge)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-27e87fef5b"></a>L14 | 函数 | `byRank(a, b)` | 默认排序：星级、阶段、点数和都从高到低。 | → [`total`](#u-cbf0525dda)<br>← [`listCards`](#u-1e01e82e5a) |
| <a id="u-b437c21dc3"></a>L16–21 | const | `FILTERS` 键：`star` `job` `side` `sort` | 星级、职业、方向三个筛选和一个排序的名字、选项和判断。 |  |
| <a id="u-d3d1d7062e"></a>L17 | 回调 | ↳ `[6, 5, 4, 3, 2, 1].map(fn) callback(star)` | （内联小回调） |  |
| <a id="u-82922ee19b"></a>L17 | 函数 | ↳ `FILTERS.star.fits(card, star)` | 星级对不对得上。 |  |
| <a id="u-35c84833fc"></a>L18 | 函数 | ↳ `FILTERS.job.fits(card, job)` | 职业对不对得上。 |  |
| <a id="u-f1094fc1b1"></a>L19 | 回调 | ↳ `SIDES.map(fn) callback(word, at)` | （内联小回调） |  |
| <a id="u-de62255048"></a>L19 | 函数 | ↳ `FILTERS.side.fits(card, at)` | 选的那个方向点数够不够大。 |  |
| <a id="u-a9502efe13"></a>L20 | 回调 | ↳ `SIDES.map(fn) callback(word, at)` | （内联小回调） |  |
| <a id="u-846b6a30fe"></a>L22 | const | `picked` 键：`star` `job` `side` `sort` | 现在选了哪些筛选和排序，空串表示不限。 |  |
| <a id="u-8fd47b0694"></a>L24 | let | `slot` | 现在编辑第几套。 |  |
| <a id="u-64f3d9bf86"></a>L25 | let | `draft` | 正在编辑的牌键列表。 |  |
| <a id="u-791f2422c9"></a>L26 | let | `pool` | 筛选排序后的牌。 |  |
| <a id="u-9ecfb7b243"></a>L27 | let | `grid` | 虚拟滚动的网格，只放屏幕附近的几行。 |  |
| <a id="u-52227a0b55"></a>L28 | let | `page` | 页面挂载的主区域。 |  |
| <a id="u-e62acb972c"></a>L29 | let | `saving` | 正在保存的任务，没有是 null。 |  |
| <a id="u-d476280c7b"></a>L31 | 函数 | `savedKeys(at)` | 某一套存在服务器上的牌键。 | ← [`draftOf`](#u-843e2b2f50) [`changed`](#u-8929f3427b) |
| <a id="u-c193cb54f8"></a>L31 | 回调 | ↳ `(store.home.decks[at]?.cards \|\| []).map(fn) callback({ key })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-843e2b2f50"></a>L33 | 函数 | `draftOf(at)` | 打开某一套时的内容：先用本机没组完的，再用存好的，去掉带不了的。 | → [`recall`](#u-f1ce0a5e82) [`savedKeys`](#u-d476280c7b) [`info`](#u-dd15c3f8f7) [`canBring`](#u-84e7a68125)<br>← [`deckPage.mount`](#u-fd5ef36fef) [`deckPage.actions.slot`](#u-3a4bc114dc) |
| <a id="u-2efab8406c"></a>L33 | 回调 | ↳ `(recall('drafts', {})[at] \|\| savedKeys(at)).filter(fn) call…(key)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-829ee37a65"></a>L35–40 | 函数 | `keepDraft()` | 没凑满时把草稿记在本机，凑满就删掉草稿。 | → [`recall`](#u-f1ce0a5e82) [`remember`](#u-c05f98c69c)<br>← [`changed`](#u-8929f3427b) |
| <a id="u-a384b0d9c2"></a>L43–47 | 函数 | `whyNot(card)` | 这张牌不能加的原因：同一位干员或费用不够；能加返回空串。 | → [`info`](#u-dd15c3f8f7) [`costOf`](#u-a33d2eeb52)<br>← [`tileHtml`](#u-934915ba58) [`paintTiles`](#u-e451795d31) [`toggle`](#u-6ae4f246c0) |
| <a id="u-471cd79a57"></a>L45 | 回调 | ↳ `draft.some(fn) callback(key)` | （内联小回调） |  |
| <a id="u-1e01e82e5a"></a>L49–55 | 函数 | `listCards()` | 按筛选和排序列出能带的牌。 | → [`usable`](#u-504cb43e4f) [`byRank`](#u-27e87fef5b)<br>← [`paintPool`](#u-f3624c87c5) |
| <a id="u-79f5e589ff"></a>L50–51 | 回调 | ↳ `usable().map(info).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-7b44ab51ac"></a>L51 | 回调 | 　↳ `['star', 'job', 'side'].every(fn) callback(name)` | （内联小回调） |  |
| <a id="u-b15665fcfc"></a>L53 | 回调 | ↳ `cards.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-9ab4eb2c69"></a>L54 | 回调 | ↳ `cards.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-0b9dc1c5ee"></a>L57 | 注释 | `---------- 画 ----------` |  |  |
| <a id="u-3e53b6605a"></a>L59 | 函数 | `costTag(cost)` | 牌角上的费用。 | ← [`tileHtml`](#u-934915ba58) [`slotsHtml`](#u-9cd36429e9) |
| <a id="u-934915ba58"></a>L61–70 | 函数 | `tileHtml(at)` | 网格里一格的 HTML：牌面、费用、借用角标、选中勾或不能带的原因、名字。 | → [`whyNot`](#u-a384b0d9c2) [`pieceHtml`](#u-87afe2c51c) [`costTag`](#u-3e53b6605a) [`isLoan`](#u-1f47e23a81) |
| <a id="u-9cd36429e9"></a>L72–76 | 函数 | `slotsHtml()` | 五个位置的 HTML，空位画加号。 | → [`pieceHtml`](#u-87afe2c51c) [`costTag`](#u-3e53b6605a) [`info`](#u-dd15c3f8f7)<br>← [`paintDeck`](#u-bae61bed37) |
| <a id="u-9632879609"></a>L72–76 | 回调 | ↳ `Array.from({ length: SIZE }) callback(_, at)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-de8ad0c31e"></a>L78–81 | 函数 | `statusText()` | 费用条右边的字：还差几张、保存中、已保存。 | ← [`paintStatus`](#u-f230e1fea4) |
| <a id="u-f230e1fea4"></a>L83–88 | 函数 | `paintStatus()` | 把费用那一行右边的字恢复成保存状态。 | → [`statusText`](#u-de8ad0c31e)<br>← [`paintDeck`](#u-bae61bed37) |
| <a id="u-bae61bed37"></a>L90–104 | 函数 | `paintDeck()` | 重画五个位置、费用条、保存状态、牌组页签和守阵按钮。 | → [`costOf`](#u-a33d2eeb52) [`slotsHtml`](#u-9cd36429e9) [`paintStatus`](#u-f230e1fea4)<br>← [`save`](#u-763c7fee70) [`changed`](#u-8929f3427b) [`deckPage.mount`](#u-fd5ef36fef) [`deckPage.actions.slot`](#u-3a4bc114dc) [`deckPage.actions.guard`](#u-66ed47436d) |
| <a id="u-e451795d31"></a>L107–116 | 函数 | `paintTiles()` | 只更新已画出的格子的选中和不能带状态，不重画图片。 | → [`info`](#u-dd15c3f8f7) [`whyNot`](#u-a384b0d9c2)<br>← [`changed`](#u-8929f3427b) [`deckPage.actions.slot`](#u-3a4bc114dc) |
| <a id="u-63405d716f"></a>L118–125 | 函数 | `paintFilters()` | 筛选按钮显示选中的值。 | ← [`actions.pick`](#u-bf63704660) [`deckPage.mount`](#u-fd5ef36fef) |
| <a id="u-2d48c2e722"></a>L122 | 回调 | ↳ `options.find(fn) callback([id])` | （内联小回调） |  |
| <a id="u-f3624c87c5"></a>L127–132 | 函数 | `paintPool()` | 重新筛选排序，更新张数并重置网格。 | → [`listCards`](#u-1e01e82e5a)<br>← [`actions.pick`](#u-bf63704660) [`deckPage.mount`](#u-fd5ef36fef) |
| <a id="u-abc0b2a508"></a>L134 | 注释 | `---------- 存 ----------` |  |  |
| <a id="u-763c7fee70"></a>L137–154 | 函数 | `async save()` | 把五张牌存到服务器，保存中又改了就存完再存一遍；失败弹提示。 | → [`paintDeck`](#u-bae61bed37) [`keepDecks`](#u-1b875d0fea)<br>← [`changed`](#u-8929f3427b) |
| <a id="u-8929f3427b"></a>L156–161 | 函数 | `changed()` | 牌组改动后的统一处理：记草稿、重画，凑满且和存的不同就保存。 | → [`keepDraft`](#u-829ee37a65) [`paintDeck`](#u-bae61bed37) [`paintTiles`](#u-e451795d31) [`savedKeys`](#u-d476280c7b) [`save`](#u-763c7fee70)<br>← [`toggle`](#u-6ae4f246c0) [`deckPage.actions.auto`](#u-6972dac4cd) |
| <a id="u-416cc2997d"></a>L164–170 | 函数 | `refuse(why)` | 加不进去的原因在费用那一行显示一会儿，再恢复。 | ← [`toggle`](#u-6ae4f246c0) |
| <a id="u-6ae4f246c0"></a>L172–189 | 函数 | `toggle(key)` | 加入或拿下一张牌，不能加时用 `refuse` 写明原因。 | → [`refuse`](#u-416cc2997d) [`whyNot`](#u-a384b0d9c2) [`info`](#u-dd15c3f8f7) [`changed`](#u-8929f3427b)<br>← [`deckPage.actions.toggle`](#u-9f2e944186) |
| <a id="u-9af1d85ed8"></a>L174 | 回调 | ↳ `draft.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-28d4e67eb0"></a>L191–208 | 函数 | `openFilter(name)` | 打开某个筛选的选项弹层。 | → [`row`](#u-ca678b7fdb)<br>← [`deckPage.actions.filter`](#u-70b40c728b) |
| <a id="u-ca678b7fdb"></a>L193–195 | 函数 | ↳ `row(value, label)` | 筛选弹层里的一个选项按钮。 | → [`jobIcon`](#u-30185c2484)<br>← [`openFilter`](#u-28d4e67eb0) |
| <a id="u-0d0d589b5e"></a>L198 | 回调 | ↳ `options.map(fn) callback([value, label])` | （内联小回调） |  |
| <a id="u-bf63704660"></a>L200–205 | 函数 | ↳ `actions.pick(button, sheet)` | 选中一个筛选值，关掉弹层并重画。 | → [`paintFilters`](#u-63405d716f) [`paintPool`](#u-f3624c87c5) |
| <a id="u-f0ba3abcdf"></a>L210–270 | const | `deckPage` 键：`html` `mount` `actions` | 牌组页对象，供 `app.js` 使用。 |  |
| <a id="u-93232ae4e8"></a>L211–234 | 函数 | ↳ `deckPage.html()` | 拼出牌组页的骨架。 |  |
| <a id="u-acf41f52cb"></a>L212–213 | 回调 | 　↳ `store.home.decks.map(fn) callback(_, at)` | （内联小回调） |  |
| <a id="u-199d473636"></a>L214–215 | 回调 | 　↳ `Object.entries(FILTERS).map(fn) callback([name, { name: label }])` | （内联小回调） |  |
| <a id="u-fd5ef36fef"></a>L236–243 | 函数 | ↳ `deckPage.mount(stage)` | 载入当前这套的草稿，建好网格并画出内容。 | → [`draftOf`](#u-843e2b2f50) [`createTileWindow`](#u-4ac1b27487) [`paintDeck`](#u-bae61bed37) [`paintFilters`](#u-63405d716f) [`paintPool`](#u-f3624c87c5) |
| <a id="u-3a4bc114dc"></a>L246–251 | 函数 | ↳ `deckPage.actions.slot(button)` | 换一套牌来编辑。 | → [`draftOf`](#u-843e2b2f50) [`paintDeck`](#u-bae61bed37) [`paintTiles`](#u-e451795d31) |
| <a id="u-9f2e944186"></a>L252 | 函数 | ↳ `deckPage.actions.toggle(button)` | 点一张牌加入或拿下。 | → [`toggle`](#u-6ae4f246c0) |
| <a id="u-70b40c728b"></a>L253 | 函数 | ↳ `deckPage.actions.filter(button)` | 打开一个筛选。 | → [`openFilter`](#u-28d4e67eb0) |
| <a id="u-6972dac4cd"></a>L254–258 | 函数 | ↳ `deckPage.actions.auto()` | 用自动组牌的结果替换当前这套。 | → [`autoDeck`](#u-f7f39e897c) [`usable`](#u-504cb43e4f) [`changed`](#u-8929f3427b) |
| <a id="u-66ed47436d"></a>L259–268 | 函数 | ↳ `async deckPage.actions.guard(button)` | 把当前这套设为守阵。 | → [`keepDecks`](#u-1b875d0fea) [`paintDeck`](#u-bae61bed37) |

### `public/_v024/minigames/pass/duel/js/home.js` <a id="f-c0bf814b64"></a>

> ⚠️（代码已改，这段说明待核对）对局首页：没下完的一局、主位海报（新玩家是下一位守擂人，之后是今日对局）和四章守擂人。

- 类型 js · 89 行 · 4,731 字节 · blob `ebf6b9d567` · 解析：acorn (module) · 索引单元 27
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d2f9d16dd3"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, icon` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-d4120f16bb"></a>L3 | `./data.js?v=20261230-89` | `bust, nameOf, starterKeeper, store` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-6aeefdf014"></a>L4 | `./piece.js?v=20261230-89` | `faceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |
| <a id="u-283129b2d2"></a>L5 | `./versus.js?v=20261230-89` | `keeperFoe, lineHtml, openVersus, resume` | [`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923) |

**导出**：[`homePage`](#u-f002a66612)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b74d1de627"></a>L7 | 函数 | `coin(amount)` | 带缘元图标的数字。 | ← [`starterHtml`](#u-69c540ee15) [`keeperHtml`](#u-056d150642) [`homePage.actions.today`](#u-3fc9080bb9) |
| <a id="u-34a1811e4d"></a>L8 | 函数 | `ruleNames(rules)` | 规约的中文名连成一行，没有写「无」。 | ← [`posterHtml`](#u-541d064aae) |
| <a id="u-39098e3f93"></a>L8 | 回调 | ↳ `rules.map(fn) callback(code)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-149b78db0f"></a>L10–12 | 函数 | `resumeHtml({ key, name, turn })` | 「接着下」的横条，写明对手和下到第几手。 | → [`faceHtml`](#u-078a9cbff0)<br>← [`homePage.html`](#u-d08cbcfea3) |
| <a id="u-541d064aae"></a>L15–26 | 函数 | `posterHtml({ key, name, line, rules }, { stamp, action, attrs, gain: [label, value] })` | 首页主位的海报：标签、名字、台词、按钮、规约和首胜奖励。 | → [`bust`](#u-70964a42a8) [`lineHtml`](#u-fc03d4149d) [`ruleNames`](#u-34a1811e4d)<br>← [`todayPoster`](#u-54412aabb3) [`starterHtml`](#u-69c540ee15) |
| <a id="u-f004397598"></a>L28 | const | `DONE` | 首胜奖励领过时显示的「已领」。 |  |
| <a id="u-54412aabb3"></a>L29–34 | 函数 | `todayPoster(today)` | 今日对局放在主位时的海报。 | → [`posterHtml`](#u-541d064aae)<br>← [`homePage.html`](#u-d08cbcfea3) |
| <a id="u-69c540ee15"></a>L37–44 | 函数 | `starterHtml(keeper, { key, name, done, reward })` | 第一章没打完时：主位是下一位守擂人，今日对局收成下面一行。 | → [`posterHtml`](#u-541d064aae) [`faceHtml`](#u-078a9cbff0) [`coin`](#u-b74d1de627)<br>← [`homePage.html`](#u-d08cbcfea3) |
| <a id="u-056d150642"></a>L46–57 | 函数 | `keeperHtml(keeper, isNext)` | 一位守擂人的卡，分未解锁、已胜、下一位和可挑战。 | → [`coin`](#u-b74d1de627) [`nameOf`](#u-d012830d22) [`bust`](#u-70964a42a8)<br>← [`chaptersHtml`](#u-bfb49ac9ab) |
| <a id="u-bfb49ac9ab"></a>L59–65 | 函数 | `chaptersHtml(chapters)` | 四章守擂人，标出第一位能打而本周没赢过的。 | → [`keeperHtml`](#u-056d150642)<br>← [`homePage.html`](#u-d08cbcfea3) |
| <a id="u-6f3b428d85"></a>L60 | 回调 | ↳ `chapters.flatMap(fn) callback({ keepers })` | （内联小回调） |  |
| <a id="u-30f16896dc"></a>L60 | 回调 | ↳ `chapters.flatMap(({ keepers }) => keepers).find(fn) callback({ open, beaten })` | （内联小回调） |  |
| <a id="u-3c8521cd5a"></a>L61–64 | 回调 | ↳ `chapters.map(fn) callback({ name, keepers })` | 一章的面板：章名、本周已胜几位和三张卡。 |  |
| <a id="u-8de582ffd3"></a>L62 | 回调 | 　↳ `keepers.filter(fn) callback({ beaten })` | （内联小回调） |  |
| <a id="u-10bbc73bbe"></a>L63 | 回调 | 　↳ `keepers.map(fn) callback(keeper)` | （内联小回调） |  |
| <a id="u-f002a66612"></a>L67–89 | const | `homePage` 键：`html` `actions` | 首页对象，供 `app.js` 使用。 |  |
| <a id="u-d08cbcfea3"></a>L68–72 | 函数 | ↳ `homePage.html()` | 拼出首页：没下完的一局、主位海报（下一位守擂人或今日对局）和四章守擂人。 | → [`starterKeeper`](#u-4af73c93cd) [`resumeHtml`](#u-149b78db0f) [`starterHtml`](#u-69c540ee15) [`todayPoster`](#u-54412aabb3) [`chaptersHtml`](#u-bfb49ac9ab) |
| <a id="u-a4e7c43749"></a>L75 | 函数 | ↳ `homePage.actions.resume(button)` | 接着下没下完的一局。 | → [`resume`](#u-a94d9fa425) |
| <a id="u-3fc9080bb9"></a>L77–82 | 函数 | ↳ `homePage.actions.today()` | 打开今日对局的开打弹层。 | → [`coin`](#u-b74d1de627) [`openVersus`](#u-1b5318ae46) |
| <a id="u-8a5ca0388b"></a>L84–87 | 函数 | ↳ `homePage.actions.keeper(button)` | 打开点中的守擂人的开打弹层。 | → [`openVersus`](#u-1b5318ae46) [`keeperFoe`](#u-0c433cd517) |
| <a id="u-d88d55121d"></a>L85 | 回调 | 　↳ `store.home.chapters.find(fn) callback({ keepers })` | （内联小回调） |  |
| <a id="u-6eb0b838f1"></a>L85 | 回调 | 　　↳ `keepers.some(fn) callback({ id })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3b6689b859"></a>L86 | 回调 | 　↳ `chapter.keepers.find(fn) callback({ id })` | （内联小回调） |  |

### `public/_v024/minigames/pass/duel/js/lesson.js` <a id="f-98c0c5aa30"></a>

> ⚠️（代码已改，这段说明待核对）第一次进来的引导：一盘摆好的残局，三步下完，不连服务器。

- 类型 js · 95 行 · 3,517 字节 · blob `d78837840f` · 解析：acorn (module) · 索引单元 20
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/rules.js`](#f-19d99fa81a)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ad62c64061"></a>L2 | `../../play/shell.js?v=20261230-89` | `openSheet, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-ce38c95316"></a>L3 | `./data.js?v=20261230-89` | `info, remember` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-a6e570d64d"></a>L4 | `./match.js?v=20261230-89` | `openMatch` | [`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f) |
| <a id="u-a413bb2cbc"></a>L5 | `./rules.js?v=20261230-89` | `applyEvent, playOut, winnerOf` | [`public/_v024/minigames/pass/duel/js/rules.js`](#f-19d99fa81a) |

**导出**：[`lessonDriver`](#u-3ae25784f8)、[`openLesson`](#u-17199d56d7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2b10283445"></a>L7 | const | `MINE` | 引导里自己的三张牌。 |  |
| <a id="u-ea7d98f1df"></a>L8 | const | `FOES` | 引导里对手的三张牌。 |  |
| <a id="u-c4ef426fca"></a>L9 | const | `BOARD` 键：`1` `2` `3` `4` | 引导开始时盘上的四枚棋子。 |  |
| <a id="u-d868703640"></a>L12–16 | const | `STEPS` | 三步各放哪张、放哪格、提示什么，以及对手接着走的一步。 |  |
| <a id="u-d334f6bbeb"></a>L18 | 函数 | `card(key, slot)` | 按键拼出一张明着的手牌。 | → [`info`](#u-dd15c3f8f7) |
| <a id="u-d06b6c3e81"></a>L20–40 | 函数 | `firstView()` | 引导的开局局面，格式和接口里的 `match` 一样。 | → [`info`](#u-dd15c3f8f7)<br>← [`lessonDriver`](#u-3ae25784f8) |
| <a id="u-bc9e328009"></a>L30–33 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | 按 `BOARD` 摆出一格的棋子，没有是 null。 |  |
| <a id="u-3ae25784f8"></a>L43–68 | 函数 | `lessonDriver()` | 和 `serverDriver` 用法一样的本地对手，多一个 `hint` 告诉界面该走哪一步。 | → [`firstView`](#u-d06b6c3e81)<br>← [`openLesson`](#u-17199d56d7) |
| <a id="u-fde113d678"></a>L45 | 函数 | ↳ `stepAt({ turn })` | 按手数取现在是第几步。 | ← [`move`](#u-ceb77f2aea) |
| <a id="u-e31f618e98"></a>L46–52 | 函数 | ↳ `act(side, slot, cell)` | 让一方走一步，返回事件并记进局面。 | → [`playOut`](#u-5b0aa255f3) [`applyEvent`](#u-6441f822cc)<br>← [`move`](#u-ceb77f2aea) |
| <a id="u-b4d9826348"></a>L48 | 回调 | 　↳ `hand.find(fn) callback(one)` | （内联小回调） |  |
| <a id="u-ceb77f2aea"></a>L57–66 | 函数 | ↳ `async move({ hand, cell })` | 走自己这一步和写好的对手一步，最后一步给出结果。 | → [`stepAt`](#u-fde113d678) [`act`](#u-e31f618e98) [`winnerOf`](#u-68722e7c72) |
| <a id="u-17199d56d7"></a>L71–95 | 函数 | `openLesson(onDone)` | 开始引导，收起后记下看过并告诉调用方学完没有。 | → [`lessonDriver`](#u-3ae25784f8) [`openMatch`](#u-9be60b708a)<br>← [`lesson`](#u-cd7ab84f86) |
| <a id="u-a83410c8cd"></a>L77–80 | 函数 | ↳ `onClose()` | 引导收起：记下看过，再回调。 | → [`remember`](#u-c05f98c69c) |
| <a id="u-62eeb4a22d"></a>L81–93 | 函数 | ↳ `done(view, close)` | 下完三步后的「学会了」弹层。 |  |
| <a id="u-ac73b9f4db"></a>L88–91 | 函数 | 　↳ `onClose()` | 引导收起：记下看过，再回调。 |  |

### `public/_v024/minigames/pass/duel/js/manual.js` <a id="f-bcf8614c43"></a>

> ⚠️（代码已改，这段说明待核对）规则弹层：每条规约配一块小棋盘，循环演示；电脑上多一段键盘说明。

- 类型 js · 155 行 · 6,184 字节 · blob `fb53932d25` · 解析：acorn (module) · 索引单元 29
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b57c0a4380"></a>L2 | `../../play/icons.js?v=20261230-89` | `jobIcon` | [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) |
| <a id="u-c5423b91e0"></a>L3 | `../../play/shell.js?v=20261230-89` | `esc, isStill, openSheet` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-4636f67231"></a>L4 | `./data.js?v=20261230-89` | `store` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-eafd8437f0"></a>L5 | `./piece.js?v=20261230-89` | `backHtml, dressPiece, pieceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |

**导出**：[`openManual`](#u-3f4ca83e69)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b1eca28e4c"></a>L7 | const | `AMIYA` | 演示用的阿米娅牌键。 |  |
| <a id="u-742e85ab1f"></a>L8 | const | `CHEN` | 演示用的陈牌键。 |  |
| <a id="u-40a47ac308"></a>L9 | const | `TEXAS` | 演示用的德克萨斯牌键。 |  |
| <a id="u-225b283a7b"></a>L10 | const | `ANGEL` | 演示用的能天使牌键。 |  |
| <a id="u-81aaacd047"></a>L11 | const | `W` | 演示用的 W 牌键。 |  |
| <a id="u-d7df0fd8c2"></a>L17–42 | const | `DEMOS` 键：`base` `same` `plus` `reverse` `ace` `echo` `terrain` `hidden` | 每条规约的演示：摆好的棋子、放下哪枚、一批批翻哪几格、点数怎么变。 |  |
| <a id="u-d40a85d3f1"></a>L44–52 | 函数 | `demoHtml(code)` | 一块小棋盘的 HTML。 | → [`jobIcon`](#u-30185c2484) [`pieceHtml`](#u-87afe2c51c)<br>← [`rowHtml`](#u-f979744e62) |
| <a id="u-4ffaf6576a"></a>L46–50 | 回调 | ↳ `Array.from({ length: rows * 3 }) callback(_, at)` | 小棋盘的一格：地形标记和摆好的棋子。 |  |
| <a id="u-be1dd8ad24"></a>L55–61 | 函数 | `tint(node, edges, base)` | 按给定的基准点数上绿、红色。 | ← [`playDemo`](#u-aaa74b8487) [`openManual`](#u-3f4ca83e69) |
| <a id="u-fbd1b45e22"></a>L63–73 | 函数 | `turn(node, change)` | 把一枚棋子翻过去，半途执行改动；减少动态效果时直接改。 | → [`isStill`](#u-80e9b8f3e6)<br>← [`playDemo`](#u-aaa74b8487) |
| <a id="u-bfe0eaef1b"></a>L69–72 | 回调 | ↳ `node.animate([{ transform: 'perspective(300px) none' }, { t…()` | 翻到侧面时改内容，再翻回正面。 |  |
| <a id="u-e3a395adb0"></a>L72 | 回调 | ↳ `node.animate([{ transform: 'perspective(300px) none' }, { t…()` | （内联小回调） |  |
| <a id="u-aaa74b8487"></a>L76–108 | 函数 | `async playDemo(box, wait)` | 把一块棋盘演一遍：放下、变点数、一批批翻面，暗手则翻开盖着的牌。 | → [`backHtml`](#u-d9c16657b6) [`wait`](#u-7077090757) [`turn`](#u-fbd1b45e22) [`pieceHtml`](#u-87afe2c51c) [`tint`](#u-be1dd8ad24) [`isStill`](#u-80e9b8f3e6) …+1<br>← [`loop`](#u-7b7ebe0d0b) |
| <a id="u-4fc8f09227"></a>L83–86 | 回调 | ↳ `turn(spot.lastElementChild) callback()` | 暗手演示里把牌背换成翻开的牌。 |  |
| <a id="u-cf80518503"></a>L105 | 回调 | ↳ `turn(node) callback()` | （内联小回调） |  |
| <a id="u-f979744e62"></a>L110 | 函数 | `rowHtml(code, name, text)` | 一条规则：小棋盘、名字和说明。 | → [`demoHtml`](#u-d40a85d3f1)<br>← [`openManual`](#u-3f4ca83e69) |
| <a id="u-d620cddd3c"></a>L112–113 | const | `KEYS` | 规则弹层末尾的键盘操作说明，样式是共用的 `.pl-keys`，只在有鼠标的电脑上显示。 |  |
| <a id="u-3f4ca83e69"></a>L116–155 | 函数 | `openManual(onLesson)` | 打开规则弹层并让每块棋盘循环演示，关掉后停下。 | → [`rowHtml`](#u-f979744e62) [`tint`](#u-be1dd8ad24) [`loop`](#u-7b7ebe0d0b)<br>← [`document.querySelector('[data-manual]').addEventListener('click')`](#u-439e5d1544) |
| <a id="u-0b0a3a0dfc"></a>L124 | 回调 | ↳ `Object.entries(rules).map(fn) callback([code, { name, text }])` | （内联小回调） |  |
| <a id="u-e9f66aa886"></a>L127–130 | 函数 | ↳ `actions.lesson(button, self)` | 「练一局」：关掉规则并开引导。 |  |
| <a id="u-cc310f76d9"></a>L132–134 | 函数 | ↳ `onClose()` | 弹层关掉时记下，演示不再往下走。 |  |
| <a id="u-7077090757"></a>L137–141 | 函数 | ↳ `wait(ms)` | 等一段时间，弹层关了就一直不返回，让演示停住。 | ← [`playDemo`](#u-aaa74b8487) [`loop`](#u-7b7ebe0d0b) |
| <a id="u-b394e343e6"></a>L137–141 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a2a7250891"></a>L138–140 | 回调 | 　　↳ `setTimeout(fn) callback()` | 时间到且弹层还开着才继续。 |  |
| <a id="u-7b7ebe0d0b"></a>L144–152 | 函数 | ↳ `async loop()` | 一块棋盘的循环：演完停一会儿再复原重来，减少动态效果时只演一遍。 | → [`playDemo`](#u-aaa74b8487) [`isStill`](#u-80e9b8f3e6) [`wait`](#u-7077090757)<br>← [`openManual`](#u-3f4ca83e69) |

### `public/_v024/minigames/pass/duel/js/match.js` <a id="f-28c1d46c8f"></a>

> ⚠️（代码已改，这段说明待核对）一局对弈的流程：选牌预览、本地先演、发请求、演对手、校准、重试、认输和收尾。

- 类型 js · 335 行 · 12,109 字节 · blob `bde3d6daff` · 解析：acorn (module) · 索引单元 65
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)、[`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30)、[`public/_v024/minigames/pass/duel/js/pointer.js`](#f-56e8f587ec)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/pointer.js`](#f-56e8f587ec)、[`public/_v024/minigames/pass/duel/js/rules.js`](#f-19d99fa81a)、[`public/_v024/minigames/pass/duel/js/table-motion.js`](#f-9bea383265)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f9d7c2d650"></a>L3 | `../../play/icons.js?v=20261230-89` | `JOBS, jobIcon` | [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) |
| <a id="u-b6cc965b1c"></a>L4 | `../../play/shell.js?v=20261230-89` | `api, ask, esc, onShow, openSheet, pushBack, setBalance, sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-c2df02e8f1"></a>L5 | `./data.js?v=20261230-89` | `info, nameOf, store` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-7256c52297"></a>L6 | `./piece.js?v=20261230-89` | `pieceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |
| <a id="u-90e8c10507"></a>L7 | `./pointer.js?v=20261230-89` | `bindPointer` | [`public/_v024/minigames/pass/duel/js/pointer.js`](#f-56e8f587ec) |
| <a id="u-e4036de8e3"></a>L8 | `./rules.js?v=20261230-89` | `applyEvent, playOut` | [`public/_v024/minigames/pass/duel/js/rules.js`](#f-19d99fa81a) |
| <a id="u-3ff3ffe5ca"></a>L9 | `./table-motion.js?v=20261230-89` | `boostPieces, deal, dropPiece, flipWave, shout, sleep` | [`public/_v024/minigames/pass/duel/js/table-motion.js`](#f-9bea383265) |
| <a id="u-c2988260d0"></a>L10 | `./table-view.js?v=20261230-89` | `paintPrompt, syncTable, tableHtml, warmArt` | [`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f) |

**导出**：[`inMatch`](#u-af1d0feb22)、[`serverDriver`](#u-b63939c34e)、[`showRules`](#u-15eb2afbd0)、[`closeMatch`](#u-48b7c774bf)、[`openMatch`](#u-9be60b708a)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ac8c6e2444"></a>L13 | const | `THINK_MS` | 对手落子前至少等的毫秒数。 |  |
| <a id="u-37de5a5a38"></a>L14 | let | `game` | 正在进行的对局，没有是 null。 |  |
| <a id="u-af1d0feb22"></a>L16 | 函数 | `inMatch()` | 现在是不是在对局里。 | ← [`refresh`](#u-b347b3c1dd) [`onShow(fn)`](#u-b24a043a46) |
| <a id="u-b63939c34e"></a>L18–22 | const | `serverDriver` 键：`move` `current` `forfeit` | 正式对局用的接口：走棋、取当前局面、认输，都可以安全重发。 |  |
| <a id="u-672c57e901"></a>L19 | 函数 | ↳ `serverDriver.move(body)` | 发出自己这一步。 |  |
| <a id="u-5268a9599b"></a>L20 | 函数 | ↳ `async serverDriver.current()` | 取服务器上现在的局面。 | ← [`onShow(fn)`](#u-25cdaabe26) |
| <a id="u-f2d124b761"></a>L21 | 函数 | ↳ `serverDriver.forfeit(id)` | 向服务器认输并取回结果。 |  |
| <a id="u-e9787a8a30"></a>L24 | 函数 | `el(selector)` | 在对局画面里找一个元素。 | ← [`clearAim`](#u-8d39e636f7) [`aim`](#u-92498a622a) |
| <a id="u-05ef235776"></a>L26 | 注释 | `---------- 选牌和预览 ----------` |  |  |
| <a id="u-8d39e636f7"></a>L28–34 | 函数 | `clearAim()` | 去掉预览的淡牌和将翻的标记。 | → [`el`](#u-e9787a8a30)<br>← [`aim`](#u-92498a622a) [`pick`](#u-27e87c731e) [`unpick`](#u-0ab1273e82) [`resync`](#u-e24580e72f) [`place`](#u-f22106c95c) |
| <a id="u-92498a622a"></a>L37–50 | 函数 | `aim(cell)` | 预览把选中的牌放到某格：摆一张淡的，并标出会翻的棋子。 | → [`clearAim`](#u-8d39e636f7) [`playOut`](#u-5b0aa255f3) [`keyOf`](#u-12dfb30ac6) [`el`](#u-e9787a8a30) [`pieceHtml`](#u-87afe2c51c) |
| <a id="u-444d00c842"></a>L48 | 回调 | ↳ `rest.filter(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-6ee7baeb2a"></a>L48 | 回调 | ↳ `rest.filter(({ type }) => type === 'flip').flatMap(fn) call…({ cells })` | （内联小回调） |  |
| <a id="u-12dfb30ac6"></a>L52 | 函数 | `keyOf(slot)` | 手牌位置对应的牌键。 | ← [`aim`](#u-92498a622a) [`paintTurn`](#u-17cdb9efdd) [`place`](#u-f22106c95c) |
| <a id="u-81be55218f"></a>L52 | 回调 | ↳ `game.view.hand.find(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e7dbd2d1d6"></a>L53 | 函数 | `hint()` | 引导里现在该走的一步，正式对局没有。 | ← [`paintTurn`](#u-17cdb9efdd) [`pick`](#u-27e87c731e) [`isFree`](#u-d93f8baca0) |
| <a id="u-17cdb9efdd"></a>L55–70 | 函数 | `paintTurn()` | 轮到自己时画出选中、可放的格子、引导提示和提示条。 | → [`hint`](#u-e7dbd2d1d6) [`paintPrompt`](#u-1f79943244) [`nameOf`](#u-d012830d22) [`keyOf`](#u-12dfb30ac6)<br>← [`pick`](#u-27e87c731e) [`unpick`](#u-0ab1273e82) [`resync`](#u-e24580e72f) [`place`](#u-f22106c95c) [`openMatch`](#u-9be60b708a) |
| <a id="u-27e87c731e"></a>L72–79 | 函数 | `pick(slot)` | 选中一张手牌，引导里只能选指定那张。 | → [`hint`](#u-e7dbd2d1d6) [`clearAim`](#u-8d39e636f7) [`paintTurn`](#u-17cdb9efdd) |
| <a id="u-0ab1273e82"></a>L81–85 | 函数 | `unpick()` | 取消选中的手牌并收起预览。 | → [`clearAim`](#u-8d39e636f7) [`paintTurn`](#u-17cdb9efdd) |
| <a id="u-d93f8baca0"></a>L87–90 | 函数 | `isFree(cell)` | 这一格能不能放。 | → [`hint`](#u-e7dbd2d1d6) |
| <a id="u-d85497f851"></a>L92 | 注释 | `---------- 演出 ----------` |  |  |
| <a id="u-2530e72b5f"></a>L95–106 | 函数 | `async perform(events, origin)` | 把一串事件挨个记进局面并演出来，中途退出返回 false。 | → [`applyEvent`](#u-6441f822cc) [`dropPiece`](#u-6e24383deb) [`boostPieces`](#u-524582bb6d) [`flipWave`](#u-504d29d89a)<br>← [`place`](#u-f22106c95c) [`openMatch`](#u-9be60b708a) |
| <a id="u-8ce527dd12"></a>L109–126 | 函数 | `async reach(send)` | 发请求，断网、限流或服务器出错时显示重试按钮并等玩家点，其他错误抛出。 | → [`paintPrompt`](#u-1f79943244)<br>← [`resync`](#u-e24580e72f) [`place`](#u-f22106c95c) [`forfeit`](#u-2e78262512) |
| <a id="u-02a539c8cf"></a>L119–121 | 回调 | ↳ `Promise(fn) callback(resolve)` | 把继续的函数交给重试按钮。 |  |
| <a id="u-e24580e72f"></a>L129–145 | 函数 | `async resync(message)` | 整个重取局面并重画，对局已经不在就退出。 | → [`reach`](#u-8ce527dd12) [`closeMatch`](#u-48b7c774bf) [`clearAim`](#u-8d39e636f7) [`syncTable`](#u-6e889fa899) [`finish`](#u-a9c3c44ccf) [`paintTurn`](#u-17cdb9efdd)<br>← [`place`](#u-f22106c95c) [`forfeit`](#u-2e78262512) [`onShow(fn)`](#u-25cdaabe26) |
| <a id="u-67c85a89cb"></a>L132 | 回调 | ↳ `reach(fn) callback()` | （内联小回调） |  |
| <a id="u-ba9def72e6"></a>L132 | 回调 | ↳ `reach(() => mine.driver.current()).catch(fn) callback()` | （内联小回调） |  |
| <a id="u-f22106c95c"></a>L147–194 | 函数 | `async place(cell, origin)` | 落子：本地先演并同时发请求，再演对手那一步，最后按服务器的局面校准或结算。 | → [`keyOf`](#u-12dfb30ac6) [`clearAim`](#u-8d39e636f7) [`paintPrompt`](#u-1f79943244) [`playOut`](#u-5b0aa255f3) [`perform`](#u-2530e72b5f) [`reach`](#u-8ce527dd12) …+5 |
| <a id="u-7ca152d701"></a>L162 | 回调 | ↳ `sent.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-7a79a16af2"></a>L169–173 | 回调 | ↳ `reach(fn) callback()` | 第一次用已经发出的请求，重试时用同样内容重发。 |  |
| <a id="u-066b25422f"></a>L178 | 回调 | ↳ `answer.events.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-3110e91d35"></a>L196 | 注释 | `---------- 开始和结束 ----------` |  |  |
| <a id="u-a9c3c44ccf"></a>L198–204 | 函数 | `finish(result)` | 更新缘元，写出输赢，把结果交给调用方。 | → [`setBalance`](#u-ed0fb42357) [`paintPrompt`](#u-1f79943244)<br>← [`resync`](#u-e24580e72f) [`place`](#u-f22106c95c) [`forfeit`](#u-2e78262512) [`openMatch`](#u-9be60b708a) |
| <a id="u-15eb2afbd0"></a>L207–217 | 函数 | `showRules(rules, terrain)` | 打开本局规约的说明，有地形时列出用到的职业。 | → [`jobIcon`](#u-30185c2484)<br>← [`ACTIONS.rules`](#u-5efaf71086) |
| <a id="u-4f50c0e8ac"></a>L208–211 | 回调 | ↳ `rules.map(fn) callback(code)` | 一条规约的名字和说明。 |  |
| <a id="u-36260c0b60"></a>L212 | 回调 | ↳ `[...new Set(terrain.filter(Boolean))].map(fn) callback(job)` | （内联小回调） |  |
| <a id="u-2e78262512"></a>L219–234 | 函数 | `async forfeit()` | 确认后认输并结算。 | → [`reach`](#u-8ce527dd12) [`finish`](#u-a9c3c44ccf) [`resync`](#u-e24580e72f) |
| <a id="u-b18c94aed4"></a>L226 | 回调 | ↳ `reach(fn) callback()` | （内联小回调） |  |
| <a id="u-a4a1505597"></a>L236–245 | const | `ACTIONS` 键：`leave` `skip` `rules` `forfeit` `retry` | 对局画面里按钮的处理，按 `data-do` 取。 |  |
| <a id="u-6fdafb15df"></a>L237 | 函数 | ↳ `ACTIONS.leave()` | 退出对局画面，局面留在服务器。 | → [`closeMatch`](#u-48b7c774bf) |
| <a id="u-657531e2b7"></a>L238 | 函数 | ↳ `ACTIONS.skip()` | 跳过引导，直接收起练习局。 | → [`closeMatch`](#u-48b7c774bf) |
| <a id="u-5efaf71086"></a>L239 | 函数 | ↳ `ACTIONS.rules()` | 看本局规约。 | → [`showRules`](#u-15eb2afbd0) |
| <a id="u-9d4c9eedaf"></a>L241–244 | 函数 | ↳ `ACTIONS.retry()` | 点重试，继续卡住的请求。 |  |
| <a id="u-48b7c774bf"></a>L247–257 | 函数 | `closeMatch()` | 收起对局：解除操作和返回键，删掉画面并回调。 | ← [`resync`](#u-e24580e72f) [`ACTIONS.leave`](#u-6fdafb15df) [`ACTIONS.skip`](#u-657531e2b7) [`openMatch`](#u-9be60b708a) |
| <a id="u-9be60b708a"></a>L263–325 | 函数 | `async openMatch(opening, { driver = serverDriver, practice = false, done, onClose, resumed = false })` | 进入对局：建画面、接操作、发牌、演先手，之后轮到玩家；对手先手时先退回它那一步再演。 | → [`closeMatch`](#u-48b7c774bf) [`tableHtml`](#u-f9c56f4552) [`warmArt`](#u-c3486b46a2) [`bindPointer`](#u-17110f05ee) [`syncTable`](#u-6e889fa899) [`finish`](#u-a9c3c44ccf) …+6<br>← [`openLesson`](#u-17199d56d7) [`enter`](#u-67f2d4b47c) |
| <a id="u-7f178e314b"></a>L267 | 回调 | ↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-62a560bdb0"></a>L273 | 回调 | ↳ `view.foe_hand.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-11b3dd9cd8"></a>L275 | 回调 | ↳ `view.foe_hand.sort(fn) callback(one, other)` | （内联小回调） |  |
| <a id="u-839928702c"></a>L284 | 回调 | ↳ `pushBack(fn) callback()` | （内联小回调） |  |
| <a id="u-9d4f98053c"></a>L289 | 函数 | ↳ `ready()` | 现在能不能操作。 |  |
| <a id="u-91815ae2e1"></a>L290 | 函数 | ↳ `picked()` | 选中的手牌位置。 |  |
| <a id="u-4de1d60cf3"></a>L297 | 函数 | ↳ `slots()` | 手里还剩哪些位置。 |  |
| <a id="u-fd17f0236d"></a>L297 | 回调 | 　↳ `mine.view.hand.map(fn) callback({ slot })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-416e4ae32e"></a>L299–302 | 回调 | ↳ `root.addEventListener('click') callback(event)` | 把对局画面里的按钮点击交给 `ACTIONS`。 |  |
| <a id="u-25cdaabe26"></a>L328–334 | 语句 | `onShow(fn)` | 切回来时和服务器核对，局面变了就重画。 | → [`serverDriver.current`](#u-5268a9599b) [`resync`](#u-e24580e72f) |
| <a id="u-2d137233b7"></a>L328–334 | 回调 | ↳ `async onShow(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e5bbf01119"></a>L331 | 回调 | 　↳ `serverDriver.current().catch(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/duel/js/piece.js` <a id="f-aeaf407ffa"></a>

> ⚠️（代码已改，这段说明待核对）一张牌的 HTML 和就地更新，手牌、棋子、牌组、头像和地形小棋盘共用。

- 类型 js · 52 行 · 2,692 字节 · blob `0662771588` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea)、[`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6)、[`public/_v024/minigames/pass/duel/js/home.js`](#f-c0bf814b64)、[`public/_v024/minigames/pass/duel/js/manual.js`](#f-bcf8614c43)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/pointer.js`](#f-56e8f587ec)、[`public/_v024/minigames/pass/duel/js/result.js`](#f-9e889e49ae)、[`public/_v024/minigames/pass/duel/js/table-motion.js`](#f-9bea383265)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-befdaeb294"></a>L2 | `../../play/icons.js?v=20261230-89` | `jobIcon` | [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) |
| <a id="u-bc9078b913"></a>L3 | `./data.js?v=20261230-89` | `bust, info` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |

**导出**：[`digit`](#u-3632bbc79f)、[`edgesHtml`](#u-816545cb19)、[`pieceHtml`](#u-87afe2c51c)、[`backHtml`](#u-d9c16657b6)、[`dressPiece`](#u-c6b42d09fb)、[`faceHtml`](#u-078a9cbff0)、[`terrainHtml`](#u-50e707db99)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3632bbc79f"></a>L6 | 函数 | `digit(edge)` | 点数的显示，10 写成 A。 | ← [`edgesHtml`](#u-816545cb19) [`say`](#u-42fec02cfc) [`dressPiece`](#u-c6b42d09fb) |
| <a id="u-0e87c1aa72"></a>L8 | const | `EDGES` | 四个方向的字，读屏用。 |  |
| <a id="u-816545cb19"></a>L10–15 | 函数 | `edgesHtml(edges, base = edges)` | 四边点数的 HTML，比牌面高变绿、低变红。 | → [`digit`](#u-3632bbc79f)<br>← [`pieceHtml`](#u-87afe2c51c) |
| <a id="u-9eab3d184e"></a>L11–14 | 回调 | ↳ `edges.map(fn) callback(edge, at)` | 一条边的点数和颜色。 |  |
| <a id="u-42fec02cfc"></a>L17 | 函数 | `say({ name, stars }, edges)` | 读屏软件念的内容：名字、星级和四边点数。 | → [`digit`](#u-3632bbc79f)<br>← [`pieceHtml`](#u-87afe2c51c) |
| <a id="u-e4ebde8042"></a>L17 | 回调 | ↳ `EDGES.map(fn) callback(word, at)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-87afe2c51c"></a>L20–28 | 函数 | `pieceHtml(key, { side = '', edges, more = '', attrs = '', tag = 'span' } = {})` | 一张牌的 HTML，可带归属、现在的点数、附加内容和标签名；星级只写给读屏。 | → [`info`](#u-dd15c3f8f7) [`say`](#u-42fec02cfc) [`bust`](#u-70964a42a8) [`edgesHtml`](#u-816545cb19) [`jobIcon`](#u-30185c2484)<br>← [`guardHtml`](#u-0406361bfe) [`rivalHtml`](#u-316bb33a4f) [`tileHtml`](#u-934915ba58) [`slotsHtml`](#u-9cd36429e9) [`demoHtml`](#u-d40a85d3f1) [`playDemo`](#u-aaa74b8487) …+7 |
| <a id="u-d9c16657b6"></a>L31–33 | 函数 | `backHtml(side = '', attrs = '')` | 盖着的牌的 HTML。 | ← [`rivalHtml`](#u-316bb33a4f) [`playDemo`](#u-aaa74b8487) [`handHtml`](#u-859854ab3d) |
| <a id="u-c6b42d09fb"></a>L36–46 | 函数 | `dressPiece(node, { side, edges })` | 就地改棋子的归属和点数，不重画图片。 | → [`info`](#u-dd15c3f8f7) [`digit`](#u-3632bbc79f)<br>← [`playDemo`](#u-aaa74b8487) [`flipOne`](#u-ed1ba4b1c6) [`boostPieces`](#u-524582bb6d) [`syncTable`](#u-6e889fa899) |
| <a id="u-078a9cbff0"></a>L49 | 函数 | `faceHtml(key)` | 方形小头像的 HTML。 | → [`bust`](#u-70964a42a8)<br>← [`resumeHtml`](#u-149b78db0f) [`starterHtml`](#u-69c540ee15) [`rowsHtml`](#u-438a14e1ff) |
| <a id="u-50e707db99"></a>L52 | 函数 | `terrainHtml(terrain)` | 标出地形的九格小图。 | → [`jobIcon`](#u-30185c2484)<br>← [`ruleRows`](#u-c26dc9c710) |
| <a id="u-55b659ce69"></a>L52 | 回调 | ↳ `terrain.map(fn) callback(job)` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/duel/js/pointer.js` <a id="f-56e8f587ec"></a>

> ⚠️（代码已改，这段说明待核对）对局的操作：点选、拖动、悬停预览和键盘，只判断意图，由 `match.js` 决定能不能做。

- 类型 js · 154 行 · 6,244 字节 · blob `e087aa4eb8` · 解析：acorn (module) · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)
- 引用：[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-64cc0fabc4"></a>L2 | `./piece.js?v=20261230-89` | `pieceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |

**导出**：[`bindPointer`](#u-17110f05ee)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c191d80bf9"></a>L5 | const | `DRAG_FROM` | 移动超过多少像素算拖动。 |  |
| <a id="u-86efdd8964"></a>L7 | const | `LIFT` | 手指拖动时牌抬高多少像素。 |  |
| <a id="u-1d82971b93"></a>L9 | 函数 | `slotOf(node)` | 元素属于自己的哪个手牌位。 | ← [`onDown`](#u-e908c6ed37) [`onClick`](#u-96588ca28f) |
| <a id="u-0885361e9c"></a>L10 | 函数 | `cellOf(node)` | 元素属于棋盘哪一格。 | ← [`target`](#u-f3db664599) [`onDown`](#u-e908c6ed37) [`onClick`](#u-96588ca28f) |
| <a id="u-17110f05ee"></a>L16–154 | 函数 | `bindPointer(table)` | 给对局画面接上全部操作，返回取消函数。 | → [`letGo`](#u-16dabbbc8f)<br>← [`openMatch`](#u-9be60b708a) |
| <a id="u-8f2af7be0f"></a>L21–30 | 函数 | ↳ `lift(event)` | 开始拖动：生成跟手的牌。 | → [`pieceHtml`](#u-87afe2c51c) [`follow`](#u-cc1e192327)<br>← [`onMove`](#u-24b31caed7) |
| <a id="u-cc1e192327"></a>L32–37 | 函数 | ↳ `follow({ clientX, clientY, pointerType })` | 让跟手的牌跟着指针走，触屏时抬高。 | ← [`lift`](#u-8f2af7be0f) [`onMove`](#u-24b31caed7) |
| <a id="u-f3db664599"></a>L40–43 | 函数 | ↳ `target(x, y)` | 指着的空格，没有返回 null。 | → [`cellOf`](#u-0885361e9c)<br>← [`onMove`](#u-24b31caed7) [`onUp`](#u-f721577159) |
| <a id="u-16dabbbc8f"></a>L45–50 | 函数 | ↳ `letGo()` | 结束按住，去掉跟手的牌。 | ← [`bindPointer`](#u-17110f05ee) [`onUp`](#u-f721577159) [`onCancel`](#u-f77de2c265) |
| <a id="u-e908c6ed37"></a>L52–69 | 函数 | ↳ `onDown(event)` | 按下：按手牌就选中，按空格就预览。 | → [`slotOf`](#u-1d82971b93) [`cellOf`](#u-0885361e9c) |
| <a id="u-24b31caed7"></a>L71–83 | 函数 | ↳ `onMove(event)` | 移动：没按住时鼠标悬停预览，按住时拖动或换预览的格子。 | → [`target`](#u-f3db664599) [`lift`](#u-8f2af7be0f) [`follow`](#u-cc1e192327) |
| <a id="u-f721577159"></a>L85–96 | 函数 | ↳ `onUp(event)` | 松手：停在空格就落子，点两次同一张就取消选中，否则收起预览。 | → [`target`](#u-f3db664599) [`letGo`](#u-16dabbbc8f) |
| <a id="u-f77de2c265"></a>L98–102 | 函数 | ↳ `onCancel()` | 触摸被打断时收起。 | → [`letGo`](#u-16dabbbc8f) |
| <a id="u-96588ca28f"></a>L105–111 | 函数 | ↳ `onClick(event)` | 读屏和键盘触发的点击，没有指针事件时走这里。 | → [`slotOf`](#u-1d82971b93) [`cellOf`](#u-0885361e9c) |
| <a id="u-790ae5cb77"></a>L116–131 | 函数 | ↳ `onKey(event)` | 键盘：1 到 5 选牌，方向键移动，回车落子；焦点在按钮上时回车留给按钮。 | → [`step`](#u-78a8784e6c) |
| <a id="u-78a8784e6c"></a>L134–144 | 函数 | ↳ `step(from, by)` | 光标往一个方向走到下一个空格。 | ← [`onKey`](#u-790ae5cb77) |
| <a id="u-3dfeb71f19"></a>L141 | 回调 | 　↳ `free.filter(fn) callback(at)` | （内联小回调） |  |
| <a id="u-6a5c3d5d11"></a>L150–153 | 回调 | ↳ `(returned fn)()` | 取消函数：收起拖动并去掉全局监听。 |  |

### `public/_v024/minigames/pass/duel/js/rank.js` <a id="f-4c0cbca9ca"></a>

> ⚠️（代码已改，这段说明待核对）榜单页：本周前 50 名，自己那一行贴在底部。

- 类型 js · 61 行 · 2,446 字节 · blob `e1f9806d35` · 解析：acorn (module) · 索引单元 12
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)
- 引用：[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9c8410b8d0"></a>L2 | `../../play/shell.js?v=20261230-89` | `api, esc, icon` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |

**导出**：[`rankPage`](#u-c269971a13)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3a7439982e"></a>L4 | let | `board` | 最近一次取到的榜单。 |  |
| <a id="u-f8cc52adb6"></a>L5 | let | `stage` | 页面挂载的主区域。 |  |
| <a id="u-d0054f30c0"></a>L8–11 | 函数 | `faceOf({ name, avatar })` | 榜上的头像，没传图用名字第一个字。 | ← [`rowHtml`](#u-abd68b741a) |
| <a id="u-abd68b741a"></a>L13–17 | 函数 | `rowHtml(row)` | 榜单的一行。 | → [`faceOf`](#u-d0054f30c0) |
| <a id="u-da4134c675"></a>L19–23 | 函数 | `mineHtml({ rank, points, wins, games })` | 底部自己的一行，没打过时写明。 | ← [`paint`](#u-aa884ad4f4) |
| <a id="u-aa884ad4f4"></a>L25–32 | 函数 | `paint()` | 画榜单和自己的一行，没人时给去擂台的按钮。 | → [`mineHtml`](#u-da4134c675)<br>← [`load`](#u-51cc79727a) [`rankPage.mount`](#u-ff1b3ba8d5) |
| <a id="u-51cc79727a"></a>L34–44 | 函数 | `async load()` | 取榜单，第一次就失败时留重试按钮。 | → [`paint`](#u-aa884ad4f4)<br>← [`rankPage.mount`](#u-ff1b3ba8d5) |
| <a id="u-c269971a13"></a>L46–61 | const | `rankPage` 键：`html` `mount` `actions` | 榜单页对象，供 `app.js` 使用。 |  |
| <a id="u-64ea557361"></a>L47–49 | 函数 | ↳ `rankPage.html()` | 榜单页的骨架。 |  |
| <a id="u-ff1b3ba8d5"></a>L51–55 | 函数 | ↳ `rankPage.mount(node)` | 先画上次的榜单，再重新取。 | → [`paint`](#u-aa884ad4f4) [`load`](#u-51cc79727a) |
| <a id="u-c9d3c63f6d"></a>L59 | 函数 | ↳ `rankPage.actions.fight(button, go)` | 榜上没人时点按钮去擂台页。 |  |

### `public/_v024/minigames/pass/duel/js/result.js` <a id="f-9e889e49ae"></a>

> ⚠️（代码已改，这段说明待核对）结算画面：胜负大字、比分、怎么赢的、台词、到账和去向按钮。

- 类型 js · 81 行 · 4,022 字节 · blob `902fecc9cf` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f1e2bcca96"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, isStill, pushBack, rollNumber, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-4f2101269c"></a>L3 | `./data.js?v=20261230-89` | `bust, nameOf, store` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-8a5e6b0abd"></a>L4 | `./piece.js?v=20261230-89` | `faceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |

**导出**：[`showResult`](#u-d94621b7e6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-524d3f609b"></a>L7 | 函数 | `reasonOf(reason, won)` | 不靠张数分胜负时的说明：谁最后翻子，或认输。 | ← [`showResult`](#u-d94621b7e6) |
| <a id="u-4904e4f682"></a>L8 | 函数 | `signed(value)` | 带正负号的数字，负号用全角减号。 | ← [`rowsHtml`](#u-438a14e1ff) |
| <a id="u-438a14e1ff"></a>L10–22 | 函数 | `rowsHtml({ outcome, coins, prize, points, unlocked })` | 到账的几行：缘元、上赛季奖励、积分、新对手；赢了但没有奖励时写已领过。 | → [`signed`](#u-4904e4f682) [`faceHtml`](#u-078a9cbff0) [`nameOf`](#u-d012830d22)<br>← [`showResult`](#u-d94621b7e6) |
| <a id="u-1fd99e09e3"></a>L18 | 回调 | ↳ `store.home.chapters.flatMap(fn) callback({ keepers })` | （内联小回调） |  |
| <a id="u-bc7db57ad9"></a>L18 | 回调 | ↳ `store.home.chapters.flatMap(({ keepers }) => keepers).find(…({ id })` | （内联小回调） |  |
| <a id="u-d94621b7e6"></a>L28–81 | 函数 | `showResult(view, { buttons, tip = '', leave })` | 盖上结算画面，播声音、滚动数字，可带一句指引；按钮和返回键都先收起结算。 | → [`bust`](#u-70964a42a8) [`reasonOf`](#u-524d3f609b) [`rowsHtml`](#u-438a14e1ff) [`close`](#u-dcabaa684d) [`rollNumber`](#u-b851db43ad) [`isStill`](#u-80e9b8f3e6)<br>← [`done`](#u-59f91bd690) |
| <a id="u-1712130de9"></a>L45–46 | 回调 | ↳ `buttons.map(fn) callback({ label, tone }, at)` | （内联小回调） |  |
| <a id="u-dcabaa684d"></a>L51–54 | 函数 | ↳ `close()` | 收起结算画面。 | ← [`showResult`](#u-d94621b7e6) |
| <a id="u-88f7e44c8e"></a>L55–58 | 回调 | ↳ `pushBack(fn) callback()` | 按返回键时收起结算并离开对局。 |  |
| <a id="u-a60c374aea"></a>L59–64 | 回调 | ↳ `root.querySelector('.du-result-go').addEventListener('click…(event)` | 点按钮时收起结算并执行它的去向。 |  |
| <a id="u-1949ea0670"></a>L68–80 | 回调 | ↳ `setTimeout(fn) callback()` | 大字落定后滚动缘元和积分。 |  |

### `public/_v024/minigames/pass/duel/js/rules.js` <a id="f-19d99fa81a"></a>

> 棋盘规则的前端版：预览和先演自己那一步用，结果和 `app/duel/rules.js` 一致。

- 类型 js · 97 行 · 4,588 字节 · blob `b2c8ce8f9f` · 解析：acorn (module) · 索引单元 28
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)
- 引用：[`app/duel/rules.js`](02-backend.md#f-85c4c7e626)、[`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2)

**导出**：[`NEIGHBORS`](#u-c580646737)、[`playOut`](#u-5b0aa255f3)、[`applyEvent`](#u-6441f822cc)、[`winnerOf`](#u-68722e7c72)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-766acd7bf8"></a>L1 | 注释 | `棋盘规则的前端版：落子前预览会翻哪几格，落子后不等服务器先演出来。和 app/duel/rules…` |  |  |
| <a id="u-ee94432449"></a>L2 | 注释 | `局面 view 就是接口里的 match：board 里的 edges 已经带加成，算之前用 in…` |  |  |
| <a id="u-b7bf939ce2"></a>L4 | const | `EDGE_MAX` | 一条边的点数上限。 |  |
| <a id="u-c580646737"></a>L6–11 | const | `NEIGHBORS` | 每格的相邻格和朝向。 |  |
| <a id="u-eb7ca1320b"></a>L6–11 | 回调 | ↳ `Array.from({ length: 9 }) callback(_, cell)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a6c0c362bf"></a>L13 | 函数 | `facing(dir)` | 相对的那条边的朝向。 | ← [`contactsOf`](#u-a6a73ab527) |
| <a id="u-9387b363b6"></a>L14 | 函数 | `clamp(value)` | 把点数限制在 1 到上限。 | ← [`edgesAt`](#u-79efad9360) |
| <a id="u-bf62302b82"></a>L17–26 | 函数 | `boostsOf(cells, rules, terrain)` | 每格的加成：地形对上加一、对不上减一，共鸣按同阵营枚数加。 | ← [`playOut`](#u-5b0aa255f3) |
| <a id="u-f295730ee4"></a>L20–25 | 回调 | ↳ `cells.map(fn) callback(piece, cell)` | 算一格棋子的地形和共鸣加成。 |  |
| <a id="u-0a71dc5c62"></a>L28–32 | 函数 | `beats(rules, a, b)` | 点数 a 能不能翻掉 b，考虑逆位和破王。 | ← [`wins`](#u-aade6be8c7) |
| <a id="u-5b0aa255f3"></a>L38–75 | 函数 | `playOut(view, side, key, cell, info)` | 推演一方把牌放到某格会发生的事件，格式和接口一样，不改局面。 | → [`boostsOf`](#u-bf62302b82) [`edgesAt`](#u-79efad9360) [`contactsOf`](#u-a6a73ab527) [`flip`](#u-783ac199c0)<br>← [`act`](#u-e31f618e98) [`aim`](#u-92498a622a) [`place`](#u-f22106c95c) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) |
| <a id="u-7386392fc1"></a>L40 | 回调 | ↳ `view.board.map(fn) callback(piece)` | （内联小回调） |  |
| <a id="u-79efad9360"></a>L44 | 函数 | ↳ `edgesAt(at)` | 某格棋子加成后的四边点数。 | → [`clamp`](#u-9387b363b6)<br>← [`playOut`](#u-5b0aa255f3) [`contactsOf`](#u-a6a73ab527) |
| <a id="u-125cb442ae"></a>L44 | 回调 | 　↳ `cells[at].edges.map(fn) callback(edge)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-999d5291d7"></a>L47 | 回调 | ↳ `boosts.flatMap(fn) callback(boost, at)` | （内联小回调） |  |
| <a id="u-a6a73ab527"></a>L50–52 | 函数 | ↳ `contactsOf(from)` | 某格和相邻棋子的接触：对方在哪、双方点数。 | → [`edgesAt`](#u-79efad9360) [`facing`](#u-a6c0c362bf)<br>← [`playOut`](#u-5b0aa255f3) |
| <a id="u-f65e85ba3f"></a>L50–52 | 回调 | 　↳ `NEIGHBORS[from].flatMap(fn) callback([dir, at])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-783ac199c0"></a>L53–58 | 函数 | ↳ `flip(reason, from, contacts)` | 翻掉接触里不属于自己的棋子，记一条事件并返回翻了哪几格。 | ← [`playOut`](#u-5b0aa255f3) |
| <a id="u-6eb0dfc447"></a>L54 | 回调 | 　↳ `contacts.map(fn) callback({ at })` | （内联小回调） |  |
| <a id="u-963c296be6"></a>L54 | 回调 | 　↳ `contacts.map(({ at }) => at).filter(fn) callback(at)` | （内联小回调） |  |
| <a id="u-aade6be8c7"></a>L59 | 函数 | ↳ `wins({ a, b })` | 这处接触按普通规则能不能翻。 | → [`beats`](#u-0a71dc5c62) |
| <a id="u-866bb1cb02"></a>L64 | 回调 | ↳ `contacts.filter(fn) callback({ a, b })` | （内联小回调） |  |
| <a id="u-7197c921e9"></a>L68 | 回调 | ↳ `contacts.filter(fn) callback(one)` | （内联小回调） |  |
| <a id="u-c8732d0d50"></a>L68 | 回调 | 　↳ `contacts.some(fn) callback(other)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d9d15de006"></a>L73 | 回调 | ↳ `queue.flatMap(fn) callback(from)` | （内联小回调） |  |
| <a id="u-6441f822cc"></a>L78–94 | 函数 | `applyEvent(view, event)` | 把一件事记进局面：棋盘、手牌、比分和同分归谁。 | ← [`act`](#u-e31f618e98) [`perform`](#u-2530e72b5f) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) |
| <a id="u-c03cad274e"></a>L83 | 回调 | ↳ `view[hand].filter(fn) callback({ slot })` | （内联小回调） |  |
| <a id="u-68722e7c72"></a>L97 | 函数 | `winnerOf({ score, tie })` | 下满后谁赢，张数一样看最后翻子的一方，练习局用。 | ← [`move`](#u-ceb77f2aea) [`test('前端推演和服务端逐步一致：翻面、连锁、加成、比分、同分归谁')`](10-deploy-meta.md#u-d1db0c62cb) |

### `public/_v024/minigames/pass/duel/js/table-motion.js` <a id="f-9bea383265"></a>

> ⚠️（代码已改，这段说明待核对）对局里的动画：发牌、落子、翻面、大字、比分拉锯和点数跳动，只动 transform、scale 和 opacity。

- 类型 js · 141 行 · 6,545 字节 · blob `1c8b732bb3` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)
- 引用：[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f773e9add5"></a>L2 | `../../play/shell.js?v=20261230-89` | `isStill, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-b2d441d80e"></a>L3 | `./piece.js?v=20261230-89` | `dressPiece, pieceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |
| <a id="u-18ff6d23f9"></a>L4 | `./table-view.js?v=20261230-89` | `paintScore` | [`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f) |

**导出**：[`sleep`](#u-94d94a3fe3)、[`deal`](#u-9680f01776)、[`shout`](#u-f83808462e)、[`dropPiece`](#u-6e24383deb)、[`flipWave`](#u-504d29d89a)、[`paintTug`](#u-45db0b791b)、[`boostPieces`](#u-524582bb6d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-94d94a3fe3"></a>L6 | 函数 | `sleep(ms)` | 等一段时间。 | ← [`place`](#u-f22106c95c) [`openMatch`](#u-9be60b708a) [`shout`](#u-f83808462e) [`flipWave`](#u-504d29d89a) [`boostPieces`](#u-524582bb6d) |
| <a id="u-e3baf966e2"></a>L6 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-adc63f26c6"></a>L7 | const | `OUT` | 默认的缓动曲线。 |  |
| <a id="u-aadb1ea214"></a>L10–13 | 函数 | `move(node, frames, options)` | 播一段动画并等它结束；减少动态效果或元素已不在时立即返回。 | → [`isStill`](#u-80e9b8f3e6)<br>← [`deal`](#u-9680f01776) [`shout`](#u-f83808462e) [`dropPiece`](#u-6e24383deb) [`flipOne`](#u-ed1ba4b1c6) [`paintTug`](#u-45db0b791b) [`boostPieces`](#u-524582bb6d) |
| <a id="u-28a5ed1cc9"></a>L12 | 回调 | ↳ `node.animate(frames, { easing: OUT, ...options }).finished.…()` | （内联小回调） |  |
| <a id="u-e5fd17c50e"></a>L16–23 | 函数 | `between(from, node)` | 从一个位置和大小移到元素现在的位置要用的位移和缩放。 | ← [`dropPiece`](#u-6e24383deb) |
| <a id="u-9680f01776"></a>L26–34 | 函数 | `deal(root)` | 开局发牌，双方的牌从各自一边依次滑入。 | → [`slots`](#u-8c772bc545) [`move`](#u-aadb1ea214)<br>← [`openMatch`](#u-9be60b708a) |
| <a id="u-8c772bc545"></a>L27 | 函数 | ↳ `slots(side)` | 某一方的手牌元素。 | ← [`deal`](#u-9680f01776) |
| <a id="u-0b6b6860d3"></a>L29–31 | 回调 | ↳ `slots(side).forEach(fn) callback(node, at)` | 让一张手牌错开时间滑入。 |  |
| <a id="u-f83808462e"></a>L37–51 | 函数 | `async shout(root, text, side, hold = 420)` | 在棋盘中间喊出大字，停留后淡出。 | → [`move`](#u-aadb1ea214) [`sleep`](#u-94d94a3fe3)<br>← [`openMatch`](#u-9be60b708a) [`flipWave`](#u-504d29d89a) |
| <a id="u-19c29752d2"></a>L48–50 | 回调 | ↳ `move(node.firstElementChild, [{ opacity: 1 }, { opacity: 0,…()` | 淡出后，若没有换成别的字就隐藏。 |  |
| <a id="u-6e24383deb"></a>L54–80 | 函数 | `async dropPiece(root, { side, slot, cell, key, edges }, origin)` | 落子：牌从手里或松手处飞到格子上压下，带光圈和棋盘一沉。 | → [`pieceHtml`](#u-87afe2c51c) [`between`](#u-e5fd17c50e) [`move`](#u-aadb1ea214)<br>← [`perform`](#u-2530e72b5f) |
| <a id="u-2133bfddea"></a>L78 | 回调 | ↳ `move(ring, [{ transform: 'scale(.9)', opacity: 0.9 }, { tra…()` | （内联小回调） |  |
| <a id="u-b58627558b"></a>L83–87 | 函数 | `axisOf(from, to)` | 按翻动方向选转轴和正反。 | ← [`flipOne`](#u-ed1ba4b1c6) |
| <a id="u-ed1ba4b1c6"></a>L89–104 | 函数 | `async flipOne(root, cell, from, piece)` | 一枚棋子的 3D 翻面，转到侧面时换归属和点数。 | → [`axisOf`](#u-b58627558b) [`move`](#u-aadb1ea214) [`dressPiece`](#u-c6b42d09fb)<br>← [`flipWave`](#u-504d29d89a) |
| <a id="u-4355a52c35"></a>L106 | const | `WORDS` 键：`same` `plus` `chain` | 同数、加算、连锁的大字。 |  |
| <a id="u-504d29d89a"></a>L109–117 | 函数 | `async flipWave(root, event, view)` | 演一批翻面：先喊大字、更新比分，再错开着翻。 | → [`shout`](#u-f83808462e) [`paintTug`](#u-45db0b791b) [`sleep`](#u-94d94a3fe3) [`isStill`](#u-80e9b8f3e6) [`flipOne`](#u-ed1ba4b1c6)<br>← [`perform`](#u-2530e72b5f) |
| <a id="u-687d9312a1"></a>L112–116 | 回调 | ↳ `async event.cells.map(fn) callback(cell, at)` | 等到自己的次序后翻一枚并播声音。 |  |
| <a id="u-45db0b791b"></a>L120–131 | 函数 | `paintTug(root, view)` | 更新比分条，数字弹一下，同分归谁易主时标记也弹一下。 | → [`paintScore`](#u-39782a0fff) [`move`](#u-aadb1ea214)<br>← [`flipWave`](#u-504d29d89a) |
| <a id="u-524582bb6d"></a>L134–141 | 函数 | `async boostPieces(root, event, view)` | 共鸣改了点数的棋子换上新数字并跳一下。 | → [`dressPiece`](#u-c6b42d09fb) [`move`](#u-aadb1ea214) [`sleep`](#u-94d94a3fe3) [`isStill`](#u-80e9b8f3e6)<br>← [`perform`](#u-2530e72b5f) |

### `public/_v024/minigames/pass/duel/js/table-view.js` <a id="f-2f0310f98f"></a>

> ⚠️（代码已改，这段说明待核对）对局画面的静态部分：骨架、手牌、棋盘、比分、提示条和按局面校准。

- 类型 js · 104 行 · 5,787 字节 · blob `41f130800e` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/table-motion.js`](#f-9bea383265)
- 引用：[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/table-motion.js`](#f-9bea383265)、[`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9fa166358e"></a>L2 | `../../play/icons.js?v=20261230-89` | `JOBS, jobIcon` | [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) |
| <a id="u-ee229b67f3"></a>L3 | `../../play/shell.js?v=20261230-89` | `esc, icon` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-9f577ba4e3"></a>L4 | `./data.js?v=20261230-89` | `bust, info, store` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-2cb44a8ef3"></a>L5 | `./piece.js?v=20261230-89` | `backHtml, dressPiece, pieceHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |

**导出**：[`foeFace`](#u-b6b01604a7)、[`ruleTags`](#u-22269b8909)、[`tableHtml`](#u-f9c56f4552)、[`paintScore`](#u-39782a0fff)、[`paintPrompt`](#u-1f79943244)、[`syncTable`](#u-6e889fa899)、[`warmArt`](#u-c3486b46a2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c0165c80e9"></a>L7 | const | `CELL_NAMES` | 九格的方位名，读屏用。 |  |
| <a id="u-859854ab3d"></a>L9–19 | 函数 | `handHtml(view, side)` | 一方五个手牌位的 HTML，盖着的画牌背，自己的暗手加角标。 | → [`backHtml`](#u-d9c16657b6) [`pieceHtml`](#u-87afe2c51c)<br>← [`tableHtml`](#u-f9c56f4552) [`syncTable`](#u-6e889fa899) |
| <a id="u-f4eaa66e3c"></a>L11–18 | 回调 | ↳ `Array.from({ length: 5 }) callback(_, slot)` | 一个手牌位：空位、牌背或牌面。 |  |
| <a id="u-6fdf848ebc"></a>L12 | 回调 | 　↳ `cards.find(fn) callback(one)` | （内联小回调） |  |
| <a id="u-f24c80dd11"></a>L21–27 | 函数 | `cellHtml(view, cell)` | 棋盘一格的 HTML：地形标记和棋子。 | → [`jobIcon`](#u-30185c2484) [`pieceHtml`](#u-87afe2c51c)<br>← [`tableHtml`](#u-f9c56f4552) |
| <a id="u-b6b01604a7"></a>L30–35 | 函数 | `foeFace({ avatar, key })` | 对手头像，真人传过图用图，否则用门面牌的半身像。 | → [`bust`](#u-70964a42a8)<br>← [`rivalHtml`](#u-316bb33a4f) [`tableHtml`](#u-f9c56f4552) |
| <a id="u-22269b8909"></a>L37 | 函数 | `ruleTags(rules)` | 规约名的标签。 | ← [`tableHtml`](#u-f9c56f4552) |
| <a id="u-d6d65bae87"></a>L37 | 回调 | ↳ `rules.map(fn) callback(code)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f9c56f4552"></a>L40–61 | 函数 | `tableHtml(view, { practice = false } = {})` | 整个对局画面的 HTML，练习局把认输换成跳过。 | → [`foeFace`](#u-b6b01604a7) [`ruleTags`](#u-22269b8909) [`handHtml`](#u-859854ab3d) [`cellHtml`](#u-f24c80dd11)<br>← [`openMatch`](#u-9be60b708a) |
| <a id="u-1892691265"></a>L58 | 回调 | ↳ `view.board.map(fn) callback(_, cell)` | （内联小回调） |  |
| <a id="u-39782a0fff"></a>L64–71 | 函数 | `paintScore(root, { score, tie })` | 更新拉锯条、双方数字和同分归谁。 | ← [`paintTug`](#u-45db0b791b) [`syncTable`](#u-6e889fa899) |
| <a id="u-1f79943244"></a>L74–79 | 函数 | `paintPrompt(root, text, tone = '', action = '')` | 更新提示条的字、颜色和可带的按钮，并在画面上记下轮到谁。 | ← [`paintTurn`](#u-17cdb9efdd) [`reach`](#u-8ce527dd12) [`place`](#u-f22106c95c) [`finish`](#u-a9c3c44ccf) [`openMatch`](#u-9be60b708a) |
| <a id="u-6e889fa899"></a>L82–98 | 函数 | `syncTable(root, view)` | 按局面补缺、删多、改错棋子和手牌，已经对上就不动。 | → [`pieceHtml`](#u-87afe2c51c) [`dressPiece`](#u-c6b42d09fb) [`handHtml`](#u-859854ab3d) [`paintScore`](#u-39782a0fff)<br>← [`resync`](#u-e24580e72f) [`place`](#u-f22106c95c) [`openMatch`](#u-9be60b708a) |
| <a id="u-6d05a173ea"></a>L94 | 回调 | ↳ `[...hand.querySelectorAll('.du-slot')].filter(fn) callback(slot)` | （内联小回调） |  |
| <a id="u-a8bdaabb4a"></a>L94 | 回调 | ↳ `[...hand.querySelectorAll('.du-slot')].filter((slot) => slo…(slot)` | （内联小回调） |  |
| <a id="u-428579fc2a"></a>L95 | 回调 | ↳ `cards.map(fn) callback({ slot })` | （内联小回调） |  |
| <a id="u-c3486b46a2"></a>L101–104 | 函数 | `warmArt(view)` | 预取这一局要用的半身像。 | → [`info`](#u-dd15c3f8f7) [`bust`](#u-70964a42a8)<br>← [`openMatch`](#u-9be60b708a) |
| <a id="u-f88d29a59b"></a>L102 | 回调 | ↳ `[...view.hand, ...view.foe_hand, ...view.board].filter(fn) …(one)` | （内联小回调） |  |
| <a id="u-bf568daeae"></a>L102 | 回调 | ↳ `[...view.hand, ...view.foe_hand, ...view.board].filter((one…({ key })` | （内联小回调） |  |

### `public/_v024/minigames/pass/duel/js/versus.js` <a id="f-1a8c1da923"></a>

> ⚠️（代码已改，这段说明待核对）开打前的弹层，以及开局、接着下、下完以后的去处和给新玩家的指引。

- 类型 js · 174 行 · 7,928 字节 · blob `54a04fe759` · 解析：acorn (module) · 索引单元 46
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)、[`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea)、[`public/_v024/minigames/pass/duel/js/home.js`](#f-c0bf814b64)
- 引用：[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)、[`public/_v024/minigames/pass/duel/js/auto-deck.js`](#f-713ad0bbfb)、[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/result.js`](#f-9e889e49ae)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d075b30400"></a>L2 | `../../play/shell.js?v=20261230-89` | `api, ask, closeSheets, esc, openSheet, run, setBalance, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-95deb63084"></a>L3 | `./auto-deck.js?v=20261230-89` | `autoDeck` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](#f-713ad0bbfb) |
| <a id="u-193afd3b3d"></a>L4 | `./data.js?v=20261230-89` | `bust, canBring, info, loadHome, nameOf, recall, remember, starterKeeper, store, usable` | [`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57) |
| <a id="u-7463985219"></a>L5 | `./match.js?v=20261230-89` | `openMatch, serverDriver` | [`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f) |
| <a id="u-05049760cc"></a>L6 | `./piece.js?v=20261230-89` | `pieceHtml, terrainHtml` | [`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa) |
| <a id="u-a8fb0db198"></a>L7 | `./result.js?v=20261230-89` | `showResult` | [`public/_v024/minigames/pass/duel/js/result.js`](#f-9e889e49ae) |

**导出**：[`nav`](#u-1bbf030e27)、[`deckChoices`](#u-72f3a8bd18)、[`lineHtml`](#u-fc03d4149d)、[`openVersus`](#u-1b5318ae46)、[`begin`](#u-afacf5e466)、[`keeperFoe`](#u-0c433cd517)、[`resume`](#u-a94d9fa425)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1bbf030e27"></a>L10 | const | `nav` 键：`go` `refresh` | 换页和刷新的入口，由 `app.js` 填上真正的函数。 |  |
| <a id="u-b2470551b7"></a>L10 | 函数 | ↳ `nav.go()` | 换页的占位，由 `app.js` 替换。 | ← [`actions.edit`](#u-9847ba9075) [`home`](#u-942dc0c700) [`nextFoe`](#u-e5ec073d93) |
| <a id="u-37155491c5"></a>L10 | 函数 | ↳ `nav.refresh()` | 刷新大厅的占位，由 `app.js` 替换。 | ← [`offerResume`](#u-f8f61947b9) [`begin`](#u-afacf5e466) [`onClose`](#u-0cf23a87cd) |
| <a id="u-72f3a8bd18"></a>L13–17 | 函数 | `deckChoices()` | 能选的牌组：存好的几套，一套都没有时给自动组的推荐牌组。 | → [`autoDeck`](#u-f7f39e897c) [`usable`](#u-504cb43e4f)<br>← [`openVersus`](#u-1b5318ae46) [`resume`](#u-a94d9fa425) |
| <a id="u-8f31dd8bce"></a>L14 | 回调 | ↳ `store.home.decks.flatMap(fn) callback(deck, slot)` | （内联小回调） |  |
| <a id="u-1193fbb200"></a>L14 | 回调 | 　↳ `deck.cards.map(fn) callback({ key })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fc03d4149d"></a>L20 | 函数 | `lineHtml(text)` | 把台词按标点切成小段，换行只落在段与段之间。 | ← [`posterHtml`](#u-541d064aae) [`openVersus`](#u-1b5318ae46) |
| <a id="u-c26dc9c710"></a>L22–25 | 函数 | `ruleRows(rules, terrain)` | 本局规约的名字和说明，有地形时附小棋盘。 | → [`terrainHtml`](#u-50e707db99)<br>← [`openVersus`](#u-1b5318ae46) |
| <a id="u-40ac1ff2f4"></a>L22–25 | 回调 | ↳ `rules.map(fn) callback(code)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-63922d1072"></a>L27–33 | 函数 | `deckHtml(choices, picked)` | 牌组页签、换牌链接和选中那套的五张小牌。 | → [`canBring`](#u-84e7a68125) [`pieceHtml`](#u-87afe2c51c)<br>← [`paint`](#u-35dd4e039f) |
| <a id="u-26e54c0292"></a>L28–29 | 回调 | ↳ `choices.map(fn) callback({ label }, at)` | （内联小回调） |  |
| <a id="u-79ee89db8f"></a>L30–31 | 回调 | ↳ `choices[picked].keys.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-f8f61947b9"></a>L36–40 | 函数 | `async offerResume({ key })` | 有一局没下完时，问要不要先接着下。 | → [`nameOf`](#u-d012830d22) [`resume`](#u-a94d9fa425) [`nav.refresh`](#u-37155491c5)<br>← [`openVersus`](#u-1b5318ae46) [`begin`](#u-afacf5e466) |
| <a id="u-1b5318ae46"></a>L45–78 | 函数 | `openVersus(foe)` | 打开开打弹层：对手海报、规约、牌组、奖励和开始按钮；有残局时改问要不要接着下。 | → [`offerResume`](#u-f8f61947b9) [`deckChoices`](#u-72f3a8bd18) [`recall`](#u-f1ce0a5e82) [`bust`](#u-70964a42a8) [`lineHtml`](#u-fc03d4149d) [`ruleRows`](#u-c26dc9c710) …+1<br>← [`lesson`](#u-cd7ab84f86) [`arenaPage.actions.fight`](#u-820ccf68e4) [`homePage.actions.today`](#u-3fc9080bb9) [`homePage.actions.keeper`](#u-8a5ca0388b) [`nextFoe`](#u-e5ec073d93) |
| <a id="u-330cac57ca"></a>L51 | 回调 | ↳ `choices.findIndex(fn) callback({ slot })` | （内联小回调） |  |
| <a id="u-35dd4e039f"></a>L52–55 | 函数 | ↳ `paint(sheet)` | 重画牌组部分，有带不了的牌时禁用开始。 | → [`deckHtml`](#u-63922d1072)<br>← [`openVersus`](#u-1b5318ae46) [`actions.deck`](#u-4d38b5b13d) |
| <a id="u-4d38b5b13d"></a>L65–69 | 函数 | ↳ `actions.deck(button, self)` | 换一套牌并记在本机。 | → [`remember`](#u-c05f98c69c) [`paint`](#u-35dd4e039f) |
| <a id="u-9847ba9075"></a>L70–73 | 函数 | ↳ `actions.edit(button, self)` | 关掉弹层去牌组页。 | → [`nav.go`](#u-b2470551b7) |
| <a id="u-72aa65f6b4"></a>L74 | 函数 | ↳ `actions.go(button, self)` | 用选中的牌组开局。 | → [`begin`](#u-afacf5e466) |
| <a id="u-afacf5e466"></a>L81–107 | 函数 | `async begin(foe, cards, button, sheet)` | 开局：成功就进棋盘，顺带提示到账的上赛季奖励；有没下完的一局时问要不要接着下。 | → [`run`](#u-1b32f01322) [`loadHome`](#u-ec1fe7f0cc) [`nav.refresh`](#u-37155491c5) [`offerResume`](#u-f8f61947b9) [`setBalance`](#u-ed0fb42357) [`enter`](#u-67f2d4b47c)<br>← [`actions.go`](#u-72aa65f6b4) [`again`](#u-154a3ed443) |
| <a id="u-59bbd11733"></a>L82–94 | 回调 | ↳ `async run(button) callback()` | 发开局请求；冲突时重取大厅，有残局就返回残局，没有就抛出原错误。 |  |
| <a id="u-09d49c5b5c"></a>L110 | 函数 | `needsStarter({ mode, result })` | 是不是第一章没打完就输了今日对局。 | → [`starterKeeper`](#u-4af73c93cd)<br>← [`afterwards`](#u-c8458bf42b) [`done`](#u-59f91bd690) |
| <a id="u-c8458bf42b"></a>L113–129 | 函数 | `afterwards(view, foe, cards, close)` | 结算按钮的安排，按擂台、输了今日对局的新玩家、解锁新对手和接着下的局分别给。 | → [`home`](#u-942dc0c700) [`needsStarter`](#u-09d49c5b5c)<br>← [`done`](#u-59f91bd690) |
| <a id="u-154a3ed443"></a>L114–117 | 函数 | ↳ `again()` | 同一个对手、同一套牌再来一局。 | → [`begin`](#u-afacf5e466) |
| <a id="u-942dc0c700"></a>L118–121 | 函数 | ↳ `home(page)` | 收起对局并去某一页。 | → [`nav.go`](#u-b2470551b7)<br>← [`afterwards`](#u-c8458bf42b) |
| <a id="u-586b19b338"></a>L118–121 | 回调 | 　↳ `(anonymous fn)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-51e3372de6"></a>L124 | 函数 | ↳ `next.run()` | 找下一位对手。 | → [`nextFoe`](#u-e5ec073d93) |
| <a id="u-1b32f01322"></a>L125 | 函数 | ↳ `run()` | 「去打守擂人」按钮：收起对局并打开下一位守擂人的弹层。 | → [`nextFoe`](#u-e5ec073d93)<br>← [`begin`](#u-afacf5e466) [`resume`](#u-a94d9fa425) |
| <a id="u-0c433cd517"></a>L132–136 | 函数 | `keeperFoe(keeper, chapter)` | 把守擂人的资料整理成开打弹层要的样子。 | ← [`lesson`](#u-cd7ab84f86) [`homePage.actions.keeper`](#u-8a5ca0388b) [`nextFoe`](#u-e5ec073d93) [`resume`](#u-a94d9fa425) |
| <a id="u-e5ec073d93"></a>L139–150 | 函数 | `async nextFoe(close)` | 打开下一位能打且本周没赢过的守擂人，都赢过就留在首页。 | → [`nav.go`](#u-b2470551b7) [`loadHome`](#u-ec1fe7f0cc) [`openVersus`](#u-1b5318ae46) [`keeperFoe`](#u-0c433cd517)<br>← [`next.run`](#u-51e3372de6) [`run`](#u-1b32f01322) |
| <a id="u-170972418e"></a>L142 | 回调 | ↳ `loadHome().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-786d6b50ca"></a>L144 | 回调 | ↳ `chapter.keepers.find(fn) callback({ open, beaten })` | （内联小回调） |  |
| <a id="u-67f2d4b47c"></a>L152–164 | 函数 | `enter(opening, foe, cards, resumed = false)` | 用正式接口打开对局，下完显示结算，收起后刷新大厅；进来时先清掉大厅里的残局标记。 | → [`openMatch`](#u-9be60b708a)<br>← [`begin`](#u-afacf5e466) [`resume`](#u-a94d9fa425) |
| <a id="u-59f91bd690"></a>L157–161 | 函数 | ↳ `done(view, close)` | 下完后显示结算画面，输了今日对局的新玩家多一句指引。 | → [`showResult`](#u-d94621b7e6) [`afterwards`](#u-c8458bf42b) [`needsStarter`](#u-09d49c5b5c) |
| <a id="u-0cf23a87cd"></a>L162 | 函数 | ↳ `onClose()` | 对局收起后刷新大厅。 | → [`nav.refresh`](#u-37155491c5) |
| <a id="u-a94d9fa425"></a>L167–174 | 函数 | `async resume(button = null)` | 取回没下完的局面接着下，找回守擂人资料，再来一局时用开局带的五张牌。 | → [`run`](#u-1b32f01322) [`keeperFoe`](#u-0c433cd517) [`enter`](#u-67f2d4b47c) [`deckChoices`](#u-72f3a8bd18)<br>← [`homePage.actions.resume`](#u-a4e7c43749) [`offerResume`](#u-f8f61947b9) |
| <a id="u-df83f90186"></a>L168 | 回调 | ↳ `run(button) callback()` | （内联小回调） |  |
| <a id="u-4a838cd74a"></a>L170 | 回调 | ↳ `store.home.chapters.find(fn) callback({ keepers })` | （内联小回调） |  |
| <a id="u-692d0a9ba1"></a>L170 | 回调 | 　↳ `keepers.some(fn) callback({ id })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c64d810854"></a>L171 | 回调 | ↳ `chapter?.keepers.find(fn) callback({ id })` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/app.js` <a id="f-4bfb0ae68c"></a>

> ⚠️（代码已改，这段说明待核对）远征页面的入口：管大厅、编队、局内之间的切换、返回键、发动作，以及进来和回来时的刷新。

- 类型 js · 201 行 · 6,536 字节 · blob `d2d5027159` · 解析：acorn (module) · 索引单元 56
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56)、[`public/_v024/minigames/pass/expedition/js/rules.js`](#f-c8b1615f5c)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9fcef98abc"></a>L2 | `../../play/shell.js?v=20261230-89` | `createTabs, icon as shellIcon, onHide, onShow, pushBack, run as guard, sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-dddeafc10c"></a>L3 | `./band.js?v=20261230-89` | `bandReward, showBands` | [`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653) |
| <a id="u-ff4fa13e93"></a>L4 | `./battle.js?v=20261230-89` | `closeBattle, openBattle, settleBattle` | [`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e) |
| <a id="u-ab39cdcc5f"></a>L5 | `./field.js?v=20261230-89` | `setField` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-fb7bb399d1"></a>L6 | `./fx.js?v=20261230-89` | `banner, useLayer` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-23e3cd94f1"></a>L7 | `./art.js?v=20261230-89` | `bossOf, faceOf` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-17268891ca"></a>L8 | `./hud.js?v=20261230-89` | `paintHud, setStep` | [`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7) |
| <a id="u-5e021dc0ed"></a>L9 | `./library.js?v=20261230-89` | `showCodex, showRank` | [`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc) |
| <a id="u-b65ef2e3b0"></a>L10 | `./lobby.js?v=20261230-89` | `showLobby` | [`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c) |
| <a id="u-a9c8079b27"></a>L11 | `./map.js?v=20261230-89` | `ACT_NAMES, showMap` | [`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc) |
| <a id="u-ee869d2a40"></a>L12 | `./minis.js?v=20261230-89` | `clearMinis` | [`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4) |
| <a id="u-9497bb4808"></a>L13 | `./offer.js?v=20261230-89` | `showReward` | [`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2) |
| <a id="u-7b1313903d"></a>L14 | `./result.js?v=20261230-89` | `showResult` | [`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1) |
| <a id="u-9472b2e2ea"></a>L15 | `./rooms.js?v=20261230-89` | `showRoom` | [`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1) |
| <a id="u-7f9cc5d6a2"></a>L16 | `./roster.js?v=20261230-89` | `getRoster` | [`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56) |
| <a id="u-37ead0bc74"></a>L17 | `./rules.js?v=20261230-89` | `showRules` | [`public/_v024/minigames/pass/expedition/js/rules.js`](#f-c8b1615f5c) |
| <a id="u-0571ce418b"></a>L18 | `./squad.js?v=20261230-89` | `showSquad` | [`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1) |
| <a id="u-e8aff978f8"></a>L19 | `./store.js?v=20261230-89` | `act, game, isStale, loadState, report` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9c8d1c7a97"></a>L21 | const | `{ body }` | 页面的 `body`，用来挂当前画面的 class。 |  |
| <a id="u-26452b86e5"></a>L22 | const | `foot` | 底部操作条。 |  |
| <a id="u-2c836c868a"></a>L23 | const | `layer` | 战斗以外用的特效层。 |  |
| <a id="u-832bb13290"></a>L24 | let | `tab` | 当前停在哪个分页：大厅、图录或榜单。 |  |
| <a id="u-48587584c2"></a>L26 | let | `place` | 现在在哪：分页、编队或局内。 |  |
| <a id="u-0184eabe75"></a>L27 | let | `release` | 注销当前这一处的返回登记。 |  |
| <a id="u-2be19dd85c"></a>L28 | let | `ready` | 第一次取到总览之前为假。 |  |
| <a id="u-f873b3279e"></a>L30 | const | `setTab` | 分页条的切换函数，点击时调 `openTab`。 | → [`createTabs`](#u-ca95e995af) |
| <a id="u-2d25eef795"></a>L31 | 语句 | `document.querySelector('#rules').innerHTML =` | 给规则按钮放上书本图标。 |  |
| <a id="u-bd608f053f"></a>L32 | 语句 | `document.querySelector('#rules').addEventListener('click')` | 点规则按钮打开规则弹层。 |  |
| <a id="u-c3dc1eeb84"></a>L35–49 | 函数 | `enter(next, onBack)` | ⚠️（代码已改，这段说明待核对）换到另一处：注销旧的返回登记、收起底部按钮、切 `body` 的 class；离开局内时关掉战斗和常驻条。 | → [`setField`](#u-d504d96c21) [`closeBattle`](#u-3fb872e87e)<br>← [`openTab`](#u-2376febddc) [`go`](#u-410a59cce0) |
| <a id="u-2376febddc"></a>L51–59 | 函数 | `openTab(name)` | 切到大厅、图录或榜单分页；已经在那里就不动。 | → [`enter`](#u-c3dc1eeb84) [`showCodex`](#u-e842a3141b) [`showRank`](#u-a529c806f5) [`showLobby`](#u-e985113852)<br>← [`openLobby`](#u-afeca1f2eb) |
| <a id="u-afeca1f2eb"></a>L61–65 | 函数 | `openLobby()` | 回大厅，并在后台重新取干员名单。 | → [`openTab`](#u-2376febddc) [`getRoster`](#u-f32adf3dc5)<br>← [`showRun`](#u-f61e3201b1) [`afterResult`](#u-2fcc82015e) |
| <a id="u-e90497998b"></a>L64 | 回调 | ↳ `getRoster({ fresh: true }).catch(fn) callback()` | （内联小回调） |  |
| <a id="u-410a59cce0"></a>L67–75 | 函数 | `go(where)` | 从大厅进入编队页或局内。 | → [`enter`](#u-c3dc1eeb84) [`showRun`](#u-f61e3201b1) [`showSquad`](#u-8e71105544)<br>← [`again`](#u-ba1547499a) |
| <a id="u-d16c7cb037"></a>L73 | 回调 | ↳ `showSquad(fn) callback()` | （内联小回调） |  |
| <a id="u-8cbabb82ee"></a>L73 | 回调 | ↳ `showSquad(() => go('run')).catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-e8df5a223b"></a>L77 | 注释 | `---------- 局内 ----------` |  |  |
| <a id="u-f61e3201b1"></a>L80–111 | 函数 | `showRun(events = [])` | ⚠️（代码已改，这段说明待核对）按这一局的 `screen` 换画面：战斗、路线图、奖励、房间或结算；没有局就回大厅。 | → [`openLobby`](#u-afeca1f2eb) [`clearMinis`](#u-6b24baee1b) [`closeBattle`](#u-3fb872e87e) [`useLayer`](#u-61f0770356) [`showResult`](#u-9babbb0a50) [`paintHud`](#u-44526d2fcd) …+9<br>← [`go`](#u-410a59cce0) [`onDone`](#u-3d0e5949c8) [`onLost`](#u-c2190ec9f2) [`arrive`](#u-0b8426b9aa) [`step`](#u-ebd99c0a1a) [`onShow(fn)`](#u-660d61763b) |
| <a id="u-3d0e5949c8"></a>L104 | 函数 | ↳ `onDone({ events: list })` | 战斗打完，带着最后一步的事件换到下一个画面。 | → [`showRun`](#u-f61e3201b1) |
| <a id="u-c2190ec9f2"></a>L104 | 函数 | ↳ `onLost()` | 进度对不上时按最新局面重画。 | → [`showRun`](#u-f61e3201b1) |
| <a id="u-7715b42a13"></a>L107 | 回调 | ↳ `events.find(fn) callback(event)` | （内联小回调） |  |
| <a id="u-0b8426b9aa"></a>L114–122 | 函数 | `arrive(reply, error)` | 地图上走一步之后：成功就换画面，出错就提示，进度不符时重画。 | → [`report`](#u-03cd02ea6d) [`isStale`](#u-494dd98821) [`showRun`](#u-f61e3201b1) |
| <a id="u-ebd99c0a1a"></a>L125–150 | 函数 | `async step(action, sfx)` | ⚠️（代码已改，这段说明待核对）房间、奖励等画面发动作的统一入口：按钮防连点、放音效、进度不符时重画，成功后换画面。 | → [`run`](#u-2bce4433bc) [`act`](#u-72739bbdeb) [`isStale`](#u-494dd98821) [`showRun`](#u-f61e3201b1) [`report`](#u-03cd02ea6d) [`paintHud`](#u-44526d2fcd) …+1 |
| <a id="u-986b988cc2"></a>L127–136 | 回调 | ↳ `async guard(null) callback()` | 执行动作；进度不符时重画并提示，其他错误交给外层。 |  |
| <a id="u-2fcc82015e"></a>L153–157 | 函数 | `async afterResult()` | 看完结算：清掉这一局、更新总览、回大厅。 | → [`loadState`](#u-6790104b5f) [`openLobby`](#u-afeca1f2eb)<br>← [`again`](#u-ba1547499a) |
| <a id="u-0dcbc3c069"></a>L155 | 回调 | ↳ `loadState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-ba1547499a"></a>L158–161 | 函数 | `async again()` | 看完结算直接去编队页再来一局。 | → [`afterResult`](#u-2fcc82015e) [`go`](#u-410a59cce0) |
| <a id="u-9932776c7b"></a>L163 | 语句 | `setStep(step)` | （待补） | → [`setStep`](#u-5ebe2891ac) |
| <a id="u-3b53cfaafc"></a>L166–170 | 语句 | `document.addEventListener('error')` | （待补） |  |
| <a id="u-ad977f23ba"></a>L166–170 | 回调 | ↳ `document.addEventListener('error') callback({ target })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-aea144de42"></a>L172 | 注释 | `---------- 进来和回来 ----------` |  |  |
| <a id="u-660d61763b"></a>L174–193 | 语句 | `onShow(fn)` | 页面进来或回来时更新总览：第一次画大厅；在局内且进度变了就重画；在大厅就原地刷新。 | → [`loadState`](#u-6790104b5f) [`failed`](#u-37634accf4) [`showLobby`](#u-e985113852) [`showRun`](#u-f61e3201b1) [`getRoster`](#u-f32adf3dc5) |
| <a id="u-18932c95e7"></a>L174–193 | 回调 | ↳ `async onShow(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-334b5cd5c6"></a>L190 | 回调 | 　↳ `getRoster({ fresh: true }).catch(fn) callback()` | （内联小回调） |  |
| <a id="u-df55549407"></a>L194 | 语句 | `onHide(settleBattle)` | 页面藏起来时让战斗动画直接播完。 |  |
| <a id="u-37634accf4"></a>L196–201 | 函数 | `failed(error)` | 第一次就没取到总览时显示错误和重试按钮。 | ← [`onShow(fn)`](#u-660d61763b) |
| <a id="u-39663c46dc"></a>L200 | 函数 | ↳ `stage.querySelector('.btn').onclick()` | 重试按钮：重新加载页面。 |  |

### `public/_v024/minigames/pass/expedition/js/art.js` <a id="f-5b24bbd4ff"></a>

> ⚠️（代码已改，这段说明待核对）干员图片的地址、三层首领名单和图片加载缓存。

- 类型 js · 38 行 · 1,864 字节 · blob `c2396283a6` · 解析：acorn (module) · 索引单元 12
- 被引用：[`design/play/make-font.py`](06-design-code.md#f-48e7ccd540)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/chest.js`](#f-24c8738661)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/gauges.js`](#f-9456bd96ab)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)
- 引用：[`public/_v024/minigames/pass/expedition/css/card.css`](05-frontend-css.md#f-7e9453b4ae)、[`public/_v024/minigames/pass/expedition/js/card-focus.js`](#f-8a59327135)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e61c3e3af1"></a>L2 | `./card-focus.js?v=20261230-89` | `FOCUS, USUAL` | [`public/_v024/minigames/pass/expedition/js/card-focus.js`](#f-8a59327135) |

**导出**：[`bust`](#u-82159cf128)、[`figure`](#u-3cc5bf6286)、[`modelOf`](#u-e8fa180dfc)、[`faceOf`](#u-7679470de3)、[`bossArt`](#u-d7c5930270)、[`bossOf`](#u-385d479128)、[`artImage`](#u-8cb49ed446)、[`cardArt`](#u-f64e9e6c45)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1e0dfafff0"></a>L4 | const | `MEDIA` | ⚠️（代码已改，这段说明待核对）图片目录的相对路径。 |  |
| <a id="u-f2c51079b6"></a>L5 | const | `STAMP` | ⚠️（代码已改，这段说明待核对）图片地址后面的版本号。 |  |
| <a id="u-d2569fa58b"></a>L7–10 | 函数 | `split(key)` | 把 `干员:阶段` 拆成编号和阶段数字。 | ← [`bust`](#u-82159cf128) [`figure`](#u-3cc5bf6286) |
| <a id="u-82159cf128"></a>L13–15 | 函数 | `bust(key, stage = split(key).stage)` | 半身像的地址，阶段最多到 2。 | → [`split`](#u-d2569fa58b)<br>← [`fitHtml`](#u-3e2c1cbff6) [`bidder`](#u-7afb2d9d9c) [`barter`](#u-023b8253a3) [`runPanel`](#u-a399be5c23) [`squadPanel`](#u-9e2f6365af) [`HANDLERS.play`](#u-6cd7f54f32) …+3 |
| <a id="u-3cc5bf6286"></a>L18 | 函数 | `figure(key)` | 全身立绘的地址，统一用第一阶段那张。 | → [`split`](#u-d2569fa58b)<br>← [`open`](#u-ccc1237311) [`HANDLERS.play`](#u-6cd7f54f32) [`setHtml`](#u-70530a1d12) [`heroHtml`](#u-97636d3571) |
| <a id="u-e8fa180dfc"></a>L21 | 函数 | `modelOf({ model })` | （待补） | ← [`faceOf`](#u-7679470de3) [`createCast`](#u-a5212cd06c) [`cast.summons`](#u-c12a330a83) [`cast.enter`](#u-904a0c234f) |
| <a id="u-7679470de3"></a>L23 | 函数 | `faceOf(data)` | （待补） | → [`modelOf`](#u-e8fa180dfc)<br>← [`showRun`](#u-f61e3201b1) [`foe.phase`](#u-099ed93aef) [`DRAW.enemies`](#u-7d360c4423) [`LOOK.enemies`](#u-b1b37e5de4) [`HANDLERS.battle_start`](#u-db928a7630) |
| <a id="u-d7c5930270"></a>L26 | 函数 | `bossArt({ id })` | （待补） | ← [`showMap`](#u-f675aa54c1) [`HANDLERS.battle_start`](#u-db928a7630) |
| <a id="u-385d479128"></a>L28 | 函数 | `bossOf(run)` | （待补） | ← [`showRun`](#u-f61e3201b1) [`showMap`](#u-f675aa54c1) |
| <a id="u-8cb49ed446"></a>L31–32 | 函数 | `artImage(folder, id)` | （待补） | ← [`cardArt`](#u-f64e9e6c45) [`bandMark`](#u-4bc0beea44) [`cardFace`](#u-0dcc74a5c9) [`picture`](#u-366c7bfb2e) [`paintStrip`](#u-44001b5652) [`HANDLERS.relic`](#u-aec46be1e6) …+4 |
| <a id="u-f64e9e6c45"></a>L35–38 | 函数 | `cardArt({ id })` | （待补） | → [`artImage`](#u-8cb49ed446)<br>← [`cardFace`](#u-0dcc74a5c9) [`one`](#u-dba338d333) [`HANDLERS.play`](#u-6cd7f54f32) [`faceArt`](#u-6022952e28) |

### `public/_v024/minigames/pass/expedition/js/band.js` <a id="f-184690c653"></a>

> （小结待补）

- 类型 js · 102 行 · 4,769 字节 · blob `51af6e37c0` · 解析：acorn (module) · 索引单元 30
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-be6d63c976"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, openSheet, sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-9a6caaaf2c"></a>L3 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-cd2f965c7a"></a>L4 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-88f624dc10"></a>L5 | `./tiles.js?v=20261230-89` | `faceTile` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |
| <a id="u-2bddc91ecb"></a>L6 | `./art.js?v=20261230-89` | `artImage, bust` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |

**导出**：[`bandMark`](#u-4bc0beea44)、[`showBands`](#u-108e52bc6f)、[`bandChip`](#u-20bc3bb6ee)、[`taskCount`](#u-82b1be1e21)、[`showBand`](#u-af2462fad9)、[`bandStep`](#u-6f947afe88)、[`bandReward`](#u-fa017ba948)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2df9cd4b9a"></a>L8 | const | `stage` | ⚠️（代码已改，这段说明待核对）页面主区域。 |  |
| <a id="u-ef2be1421b"></a>L9 | const | `foot` | ⚠️（代码已改，这段说明待核对）底部操作条。 |  |
| <a id="u-6bf1b0d71b"></a>L10 | 函数 | `send()` | ⚠️（代码已改，这段说明待核对）发动作的函数，打开页面时设定。 | ← [`foot.addEventListener('click')`](#u-46af87e102) |
| <a id="u-14eecb5a11"></a>L11 | let | `chosen` | （待补） |  |
| <a id="u-4bc0beea44"></a>L14 | 函数 | `bandMark({ id })` | （待补） | → [`artImage`](#u-8cb49ed446) [`icon`](#u-405ab1e4a6)<br>← [`cardHtml`](#u-89ab7b9bc1) [`bandChip`](#u-20bc3bb6ee) [`showBand`](#u-af2462fad9) |
| <a id="u-f3b36bb98d"></a>L17–20 | 函数 | `cardText({ locked, unlock, text, task })` | （待补） | → [`icon`](#u-405ab1e4a6) [`taskLine`](#u-547a044a8d)<br>← [`cardHtml`](#u-89ab7b9bc1) |
| <a id="u-547a044a8d"></a>L22 | 函数 | `taskLine({ text, steps })` | （待补） | ← [`cardText`](#u-f3b36bb98d) |
| <a id="u-3e2c1cbff6"></a>L25–28 | 函数 | `fitHtml({ suits, locked })` | （待补） | → [`bust`](#u-82159cf128)<br>← [`cardHtml`](#u-89ab7b9bc1) |
| <a id="u-c26b1d0740"></a>L26 | 回调 | ↳ `game.run.squad.filter(fn) callback({ profession })` | （内联小回调） |  |
| <a id="u-d159dfdc52"></a>L27 | 回调 | ↳ `fit.map(fn) callback({ key })` | （内联小回调） |  |
| <a id="u-89ab7b9bc1"></a>L30–31 | 函数 | `cardHtml(band)` | （待补） | → [`bandMark`](#u-4bc0beea44) [`fitHtml`](#u-3e2c1cbff6) [`cardText`](#u-f3b36bb98d) |
| <a id="u-37613fa1b7"></a>L33–36 | 函数 | `paintFoot()` | （待补） | ← [`stage.addEventListener('click')`](#u-2cd709d8db) [`showBands`](#u-108e52bc6f) |
| <a id="u-3db89e24d6"></a>L34 | 回调 | ↳ `game.run.bands.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-2cd709d8db"></a>L38–51 | 语句 | `stage.addEventListener('click')` | （待补） | → [`paintFoot`](#u-37613fa1b7) |
| <a id="u-9fcf5a02b1"></a>L38–51 | 回调 | ↳ `stage.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8c7acbad4c"></a>L41 | 回调 | 　↳ `game.run.bands.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-46af87e102"></a>L52–54 | 语句 | `foot.addEventListener('click')` | （待补） | → [`send`](#u-6bf1b0d71b) |
| <a id="u-3e5f4b598a"></a>L52–54 | 回调 | ↳ `foot.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-108e52bc6f"></a>L56–65 | 函数 | `showBands(act)` | （待补） | → [`paintFoot`](#u-37613fa1b7)<br>← [`showRun`](#u-f61e3201b1) |
| <a id="u-20bc3bb6ee"></a>L68–69 | 函数 | `bandChip(band)` | （待补） | → [`bandMark`](#u-4bc0beea44)<br>← [`paintHud`](#u-44526d2fcd) |
| <a id="u-82b1be1e21"></a>L72 | 函数 | `taskCount({ task } = {})` | （待补） | ← [`paintHud`](#u-44526d2fcd) |
| <a id="u-af2462fad9"></a>L74–82 | 函数 | `showBand(band)` | （待补） | → [`bandMark`](#u-4bc0beea44)<br>← [`ACTIONS.band`](#u-6742f11d75) |
| <a id="u-6f947afe88"></a>L85–90 | 函数 | `bandStep({ n, need })` | （待补） | ← [`HANDLERS.band_task`](#u-c3008c8f3f) |
| <a id="u-fa017ba948"></a>L93–102 | 函数 | `bandReward({ item })` | （待补） | → [`faceTile`](#u-4363129d0f)<br>← [`showRun`](#u-f61e3201b1) [`HANDLERS.band_reward`](#u-3b5d68333f) |
| <a id="u-8f59ef3c3d"></a>L101 | 回调 | ↳ `setTimeout(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/battle.js` <a id="f-79cca4592e"></a>

> ⚠️（代码已改，这段说明待核对）战斗画面：搭起各部分，处理点击、键盘和选牌，发动作并按服务器局面校准。

- 类型 js · 389 行 · 15,473 字节 · blob `e25ab7059b` · 解析：acorn (module) · 索引单元 76
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/coach.js`](#f-30b7069384)、[`public/_v024/minigames/pass/expedition/js/explain.js`](#f-06758d865a)、[`public/_v024/minigames/pass/expedition/js/field-art.js`](#f-bcac4ff385)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/gauges.js`](#f-9456bd96ab)、[`public/_v024/minigames/pass/expedition/js/hand.js`](#f-6d7bdca0c9)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/expedition/js/pick.js`](#f-2ad9c8565d)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tip.js`](#f-70e8b73f99)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3a409b0501"></a>L2 | `../../play/shell.js?v=20261230-89` | `sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-bb782038fd"></a>L3 | `./art.js?v=20261230-89` | `figure` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-8b48de4546"></a>L4 | `./board.js?v=20261230-89` | `createBoard` | [`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5) |
| <a id="u-66665b159a"></a>L5 | `./card.js?v=20261230-89` | `cardElement` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-4ea43877c9"></a>L6 | `./cast.js?v=20261230-89` | `createCast` | [`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868) |
| <a id="u-c7272e0fce"></a>L7 | `./coach.js?v=20261230-89` | `coach` | [`public/_v024/minigames/pass/expedition/js/coach.js`](#f-30b7069384) |
| <a id="u-35ebda068a"></a>L8 | `./explain.js?v=20261230-89` | `createExplain` | [`public/_v024/minigames/pass/expedition/js/explain.js`](#f-06758d865a) |
| <a id="u-90951b630b"></a>L9 | `./field.js?v=20261230-89` | `pointOf` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-a4c00c37b3"></a>L10 | `./foe.js?v=20261230-89` | `barHtml, createFoe, foeLines` | [`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca) |
| <a id="u-41041aa0dd"></a>L11 | `./fx.js?v=20261230-89` | `fly, forgetSpots, spotOf, useLayer` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-8ff2ee3695"></a>L12 | `./gauges.js?v=20261230-89` | `createGauges` | [`public/_v024/minigames/pass/expedition/js/gauges.js`](#f-9456bd96ab) |
| <a id="u-5b0134a05c"></a>L13 | `./hand.js?v=20261230-89` | `createHand` | [`public/_v024/minigames/pass/expedition/js/hand.js`](#f-6d7bdca0c9) |
| <a id="u-632f2be0dd"></a>L14 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-25a97dcc40"></a>L15 | `./field-art.js?v=20261230-89` | `fieldOf, fieldUrl` | [`public/_v024/minigames/pass/expedition/js/field-art.js`](#f-bcac4ff385) |
| <a id="u-fcd666faa0"></a>L16 | `./ops.js?v=20261230-89` | `idOf` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |
| <a id="u-e1e69d0720"></a>L17 | `./pick.js?v=20261230-89` | `createPicker` | [`public/_v024/minigames/pass/expedition/js/pick.js`](#f-2ad9c8565d) |
| <a id="u-3276faac4a"></a>L18 | `./player.js?v=20261230-89` | `createPlayer` | [`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7) |
| <a id="u-ec4933cf41"></a>L19 | `./store.js?v=20261230-89` | `act, game, isStale, report` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-9f821c1368"></a>L20 | `./tip.js?v=20261230-89` | `closeTip, showTip` | [`public/_v024/minigames/pass/expedition/js/tip.js`](#f-70e8b73f99) |
| <a id="u-8d9a546b1d"></a>L21 | `./views.js?v=20261230-89` | `showCards` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`closeBattle`](#u-3fb872e87e)、[`openBattle`](#u-d6eab7f4a5)、[`settleBattle`](#u-390bac62b7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3cf4140f58"></a>L23 | const | `root` | 战斗画面的容器。 |  |
| <a id="u-29853a2cd4"></a>L24 | 函数 | `pileHtml(name, label)` | 抽牌堆、弃牌堆按钮的 HTML。 | → [`icon`](#u-405ab1e4a6)<br>← [`FRAME`](#u-307a7ac67f) |
| <a id="u-307a7ac67f"></a>L27–45 | const | `FRAME` | （待补） | → [`barHtml`](#u-a8edc80343) [`pileHtml`](#u-29853a2cd4) |
| <a id="u-ee64721147"></a>L47 | let | `scene` | 正在进行的战斗画面，没有时为空。 |  |
| <a id="u-11bf947dca"></a>L50–375 | 函数 | `createScene({ onDone, onLost })` | ⚠️（代码已改，这段说明待核对）搭起一场战斗：建敌人、手牌、播放器，接好点击和键盘；返回打开、播完、关闭三个方法。 | → [`useLayer`](#u-61f0770356) [`$`](#u-f308ffb25f) [`battle`](#u-50bea488b7) [`fieldOf`](#u-ba97255444) [`fieldUrl`](#u-fd910fd450) [`createCast`](#u-a5212cd06c) …+6<br>← [`openBattle`](#u-d6eab7f4a5) |
| <a id="u-f308ffb25f"></a>L54 | 函数 | ↳ `$(selector)` | 在战斗容器里找元素。 | ← [`createScene`](#u-11bf947dca) [`guess`](#u-4d8c1cd2ab) [`throwCard`](#u-770f6ba37e) [`place`](#u-1241920055) [`addFoe`](#u-a92e84d2f4) [`paintRule`](#u-ca13302192) |
| <a id="u-50bea488b7"></a>L57 | 函数 | ↳ `battle()` | 这一局当前的战斗数据。 | ← [`createScene`](#u-11bf947dca) [`sync`](#u-ea5bb1a150) [`tryPlay`](#u-39e422e7ef) [`endTurn`](#u-2c42c5dc31) [`click`](#u-eb8ccb4a1c) [`key`](#u-bc7cf453ec) |
| <a id="u-332b4af58b"></a>L61 | 回调 | ↳ `first.enemies.map(fn) callback(foe)` | （内联小回调） |  |
| <a id="u-b2b83712ec"></a>L72 | 函数 | ↳ `alive()` | 还活着的敌人。 | ← [`alone`](#u-8bafc79c7a) [`foeAt`](#u-e237d8dbed) [`on.edge`](#u-161a1fd02b) [`throwCard`](#u-770f6ba37e) [`place`](#u-1241920055) [`key`](#u-bc7cf453ec) |
| <a id="u-a0f820623f"></a>L72 | 回调 | 　↳ `[...foes.values()].filter(fn) callback(foe)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8bafc79c7a"></a>L73 | 函数 | ↳ `alone()` | 只剩一名敌人时返回它的编号，否则为空。 | → [`alive`](#u-b2b83712ec) |
| <a id="u-e237d8dbed"></a>L75 | 函数 | ↳ `foeAt(x, y)` | ⚠️（代码已改，这段说明待核对）屏幕上的位置对应哪名敌人：在敌人区内取横向最近的一位。 | → [`alive`](#u-b2b83712ec)<br>← [`click`](#u-eb8ccb4a1c) |
| <a id="u-021bc472dc"></a>L75 | 回调 | 　↳ `alive().map(fn) callback(foe)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-bdfb5d8106"></a>L80 | 函数 | ↳ `launch(uid, target, auto)` | ⚠️（代码已改，这段说明待核对）播放出牌事件时，手牌里还有这张就把它扔出去。 | → [`throwCard`](#u-770f6ba37e) |
| <a id="u-4d8c1cd2ab"></a>L86–97 | 函数 | ↳ `guess(card)` | ⚠️（代码已改，这段说明待核对）选中一张牌时，在每名敌人身上预告会掉多少血、会不会倒下，并切换瞄准状态。 | → [`$`](#u-f308ffb25f) [`icon`](#u-405ab1e4a6) |
| <a id="u-8b6580426d"></a>L90 | 回调 | 　↳ `[list].flat().find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-6005fd8db2"></a>L99–106 | 函数 | ↳ `over(uid)` | ⚠️（代码已改，这段说明待核对）标出当前瞄准的敌人。 | ← [`commit`](#u-7c6beff002) [`key`](#u-bc7cf453ec) |
| <a id="u-ac32b815e6"></a>L110 | 函数 | ↳ `on.choose(uid)` | （待补） |  |
| <a id="u-161a1fd02b"></a>L111 | 函数 | ↳ `on.edge()` | （待补） | → [`alive`](#u-b2b83712ec) |
| <a id="u-bc2b582fb8"></a>L111 | 回调 | 　↳ `alive().map(fn) callback(foe)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3ddb19c25a"></a>L117 | 函数 | ↳ `send(action)` | ⚠️（代码已改，这段说明待核对）发一个动作并播放返回的事件：出牌后马上能接着出，结束回合要等播完；出错时回到服务器局面并提示。 | ← [`commit`](#u-7c6beff002) [`endTurn`](#u-2c42c5dc31) |
| <a id="u-5af74607f1"></a>L118 | 函数 | ↳ `where(id)` | （待补） | → [`idOf`](#u-9f39e5502b) |
| <a id="u-2b6ee6a9a9"></a>L118 | 回调 | 　↳ `[id, idOf(id)].filter(fn) callback(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2eb4515762"></a>L118 | 回调 | 　↳ `[id, idOf(id)].filter((one) => cast.has(one)).map(fn) callb…(one)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1bab846abc"></a>L119–122 | 函数 | ↳ `label(next)` | （待补） |  |
| <a id="u-770f6ba37e"></a>L126–137 | 函数 | ↳ `throwCard(uid, target)` | ⚠️（代码已改，这段说明待核对）从手里拿走一张牌，让它飞向目标、敌人区或我方头顶。 | → [`spotOf`](#u-93f2abb2e7) [`cardElement`](#u-a5ac360be8) [`$`](#u-f308ffb25f) [`alive`](#u-b2b83712ec) [`fly`](#u-da0ff4ee14)<br>← [`launch`](#u-bdfb5d8106) [`before`](#u-b13b9cc951) |
| <a id="u-1241920055"></a>L140–152 | 函数 | ↳ `place(plan)` | （待补） | → [`alive`](#u-b2b83712ec) [`$`](#u-f308ffb25f)<br>← [`open`](#u-ccc1237311) |
| <a id="u-099e6865cf"></a>L144–147 | 回调 | 　↳ `standing.map(fn) callback(foe)` | （待补） |  |
| <a id="u-a92e84d2f4"></a>L157–163 | 函数 | ↳ `addFoe(data)` | （待补） | → [`createFoe`](#u-ec4a4432a1) [`$`](#u-f308ffb25f)<br>← [`sync`](#u-ea5bb1a150) [`open`](#u-ccc1237311) |
| <a id="u-ca13302192"></a>L166–170 | 函数 | ↳ `paintRule({ turns, turn, label })` | （待补） | → [`$`](#u-f308ffb25f)<br>← [`sync`](#u-ea5bb1a150) |
| <a id="u-ea5bb1a150"></a>L173–206 | 函数 | ↳ `sync()` | ⚠️（代码已改，这段说明待核对）按服务器局面校准双方数值、状态、意图、牌堆和手牌，并清掉位置缓存。 | → [`battle`](#u-50bea488b7) [`addFoe`](#u-a92e84d2f4) [`paintRule`](#u-ca13302192) [`forgetSpots`](#u-b3bfb41d76)<br>← [`send`](#u-5ff7301b83) [`catchUp`](#u-df2849c3d4) [`open`](#u-ccc1237311) |
| <a id="u-150871d690"></a>L178 | 回调 | 　↳ `now.me.statuses.map(fn) callback({ id, n })` | （内联小回调） |  |
| <a id="u-11c637a518"></a>L182 | 回调 | 　↳ `now.gauges.findLast(fn) callback({ lifts })` | （内联小回调） |  |
| <a id="u-47fbe2cdb7"></a>L183 | 回调 | 　↳ `now.gauges.findLast(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-c5be119186"></a>L190 | 回调 | 　↳ `data.statuses.map(fn) callback({ id, n })` | （内联小回调） |  |
| <a id="u-5ff7301b83"></a>L208–238 | 函数 | ↳ `async send(action, { before } = {})` | ⚠️（代码已改，这段说明待核对）发一个动作并播放返回的事件：出牌后马上能接着出，结束回合要等播完；出错时回到服务器局面并提示。 | → [`before`](#u-b13b9cc951) [`act`](#u-72739bbdeb) [`isStale`](#u-494dd98821) [`sync`](#u-ea5bb1a150) [`report`](#u-03cd02ea6d) |
| <a id="u-39e422e7ef"></a>L240–253 | 函数 | ↳ `tryPlay(uid, target)` | ⚠️（代码已改，这段说明待核对）想打一张牌：打不出就说原因，要选牌的先进入选牌，否则直接发出。 | → [`battle`](#u-50bea488b7) [`catchUp`](#u-df2849c3d4) [`commit`](#u-7c6beff002)<br>← [`click`](#u-eb8ccb4a1c) [`key`](#u-bc7cf453ec) |
| <a id="u-4ee909d34d"></a>L242 | 回调 | 　↳ `battle()?.hand.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-7c6beff002"></a>L255–265 | 函数 | ↳ `commit(card, target)` | ⚠️（代码已改，这段说明待核对）发出牌动作，发之前先把牌扔出去并扣掉显示的费用。 | → [`over`](#u-6005fd8db2) [`send`](#u-3ddb19c25a)<br>← [`tryPlay`](#u-39e422e7ef) |
| <a id="u-b13b9cc951"></a>L258–263 | 函数 | 　↳ `before()` | ⚠️（代码已改，这段说明待核对）出牌动作发出前的画面：音效、牌飞走、费用先减。 | → [`throwCard`](#u-770f6ba37e)<br>← [`send`](#u-5ff7301b83) |
| <a id="u-df2849c3d4"></a>L268–271 | 函数 | ↳ `async catchUp()` | （待补） | → [`sync`](#u-ea5bb1a150)<br>← [`tryPlay`](#u-39e422e7ef) [`endTurn`](#u-2c42c5dc31) |
| <a id="u-2c42c5dc31"></a>L273–282 | 函数 | ↳ `endTurn()` | ⚠️（代码已改，这段说明待核对）结束回合：退出选牌、收起放大的牌，再发动作。 | → [`battle`](#u-50bea488b7) [`catchUp`](#u-df2849c3d4) [`send`](#u-3ddb19c25a)<br>← [`click`](#u-eb8ccb4a1c) [`key`](#u-bc7cf453ec) |
| <a id="u-9e11a7b19e"></a>L281 | 函数 | 　↳ `before()` | 动作发出前先切成敌人回合的样子。 |  |
| <a id="u-eb8ccb4a1c"></a>L286–315 | 函数 | ↳ `click(event)` | ⚠️（代码已改，这段说明待核对）战斗里的点击：给选中的牌挑目标、看状态和敌人说明、结束回合或取消选牌、翻牌堆，点空白处收起。 | → [`battle`](#u-50bea488b7) [`pointOf`](#u-14ec7ad659) [`foeAt`](#u-e237d8dbed) [`tryPlay`](#u-39e422e7ef) [`showTip`](#u-80fd681764) [`foeLines`](#u-37faa4e5ce) …+2 |
| <a id="u-05a00bd19e"></a>L289 | 回调 | 　↳ `battle()?.hand.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-ebbc853c4d"></a>L303 | 回调 | 　↳ `explain.status(status).catch(fn) callback(error)` | （内联小回调） |  |
| <a id="u-bc7cf453ec"></a>L318–337 | 函数 | ↳ `key(event)` | ⚠️（代码已改，这段说明待核对）键盘操作：数字选牌、回车打出、左右换目标、E 结束回合、Esc 取消。 | → [`battle`](#u-50bea488b7) [`alive`](#u-b2b83712ec) [`tryPlay`](#u-39e422e7ef) [`over`](#u-6005fd8db2) [`endTurn`](#u-2c42c5dc31) |
| <a id="u-e382643cc4"></a>L322 | 回调 | 　↳ `battle().hand.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-80b4bc2941"></a>L323 | 回调 | 　↳ `alive().map(fn) callback(foe)` | （内联小回调） |  |
| <a id="u-ccc1237311"></a>L343–362 | 函数 | ↳ `async open(events)` | ⚠️（代码已改，这段说明待核对）开场：按敌人数定立绘精度，建好敌人，播放事件并校准；头一场打开引导。 | → [`addFoe`](#u-a92e84d2f4) [`figure`](#u-3cc5bf6286) [`place`](#u-1241920055) [`sync`](#u-ea5bb1a150) [`coach`](#u-22ad7adde0) |
| <a id="u-eed3bc8506"></a>L349 | 回调 | 　↳ `unit.ready.then(fn) callback()` | （内联小回调） |  |
| <a id="u-b06f0d401f"></a>L363 | 函数 | ↳ `finish()` | 让剩下的动画立刻播完。 |  |
| <a id="u-20e8defd8a"></a>L364–373 | 函数 | ↳ `close()` | ⚠️（代码已改，这段说明待核对）关掉战斗：停定时器、键盘和播放器，注销选牌和说明，清空画面。 | → [`closeTip`](#u-46852d222e) |
| <a id="u-3fb872e87e"></a>L377–380 | 函数 | `closeBattle()` | 关掉当前战斗画面，没有就什么也不做。 | ← [`enter`](#u-c3dc1eeb84) [`showRun`](#u-f61e3201b1) [`openBattle`](#u-d6eab7f4a5) |
| <a id="u-d6eab7f4a5"></a>L382–386 | 函数 | `openBattle(events, callbacks)` | 关掉旧的，打开一场新的战斗画面。 | → [`closeBattle`](#u-3fb872e87e) [`createScene`](#u-11bf947dca)<br>← [`showRun`](#u-f61e3201b1) |
| <a id="u-390bac62b7"></a>L389 | 函数 | `settleBattle()` | 让当前战斗的动画直接播完，页面藏起来时用。 |  |

### `public/_v024/minigames/pass/expedition/js/board.js` <a id="f-08fe8835d5"></a>

> ⚠️（代码已改，这段说明待核对）战斗里我方血条、费用、牌堆和结束回合按钮的画法和小动画。

- 类型 js · 130 行 · 5,935 字节 · blob `d5349e7edd` · 解析：acorn (module) · 索引单元 35
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)
- 引用：[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2a1ea418e8"></a>L2 | `../../play/shell.js?v=20261230-89` | `isStill` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-3094799347"></a>L3 | `./foe.js?v=20261230-89` | `paintBar, statusHtml` | [`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca) |
| <a id="u-ca2fdeea15"></a>L4 | `./field.js?v=20261230-89` | `boxOf` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-35e13824e6"></a>L5 | `./fx.js?v=20261230-89` | `burst, move, pop, shake` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-ceb5e64149"></a>L6 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-101ef788dc"></a>L7 | `./ops.js?v=20261230-89` | `idOf` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |
| <a id="u-e38b34cf8b"></a>L8 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |

**导出**：[`createBoard`](#u-1914debabb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1914debabb"></a>L11–130 | 函数 | `createBoard({ root, cast, me, foes, piles, battle, gauges, launch })` | ⚠️（代码已改，这段说明待核对）战斗里我方、费用、牌堆这些固定部分的画法，返回给播放器和战斗画面共用。 | ← [`createScene`](#u-11bf947dca) |
| <a id="u-098d6a0d34"></a>L12 | 函数 | ↳ `$(selector)` | 在战斗容器里找元素。 | ← [`paintMe`](#u-c6f4b8be92) [`board.place`](#u-9b79b474bf) [`board.paintEnergy`](#u-5d71f8df3b) [`board.paintEnd`](#u-9b524a238d) [`board.hurt`](#u-2e886eff62) [`board.badge`](#u-e02a541b58) |
| <a id="u-64466c53b5"></a>L15 | 函数 | ↳ `loose()` | （待补） | ← [`auraHtml`](#u-9ddd9b99fb) |
| <a id="u-215157c6ed"></a>L15 | 回调 | 　↳ `(battle()?.auras \|\| []).filter(fn) callback({ owner })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9ddd9b99fb"></a>L16–17 | 函数 | ↳ `auraHtml()` | ⚠️（代码已改，这段说明待核对）本场生效的能力牌合成一个小标，写张数。 | → [`loose`](#u-64466c53b5) [`icon`](#u-405ab1e4a6)<br>← [`paintMe`](#u-c6f4b8be92) |
| <a id="u-c6f4b8be92"></a>L19–23 | 函数 | ↳ `paintMe()` | ⚠️（代码已改，这段说明待核对）画我方血条、护盾和状态，内容没变就不重写。 | → [`paintBar`](#u-5d6701b27c) [`$`](#u-098d6a0d34) [`statusHtml`](#u-6b0fc9903d) [`auraHtml`](#u-9ddd9b99fb)<br>← [`board.aura`](#u-44cbaa565b) |
| <a id="u-50a0c46882"></a>L21 | 回调 | 　↳ `[...me.status].filter(fn) callback([, n])` | （内联小回调） |  |
| <a id="u-172c3e94ae"></a>L26–30 | 函数 | ↳ `find(uid)` | ⚠️（代码已改，这段说明待核对）按编号在手牌、各牌堆和整副牌里找一张牌。 |  |
| <a id="u-c564c67389"></a>L29 | 回调 | 　↳ `[...lists, game.run.deck].flat().find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-44cbaa565b"></a>L36–40 | 函数 | ↳ `board.aura(uid)` | （待补） | → [`paintMe`](#u-c6f4b8be92) |
| <a id="u-e8f50cee65"></a>L37 | 回调 | 　↳ `battle()?.auras.find(fn) callback(aura)` | （内联小回调） |  |
| <a id="u-f1e7103bb1"></a>L41 | 函数 | ↳ `board.auraFire(uid)` | （待补） |  |
| <a id="u-9b79b474bf"></a>L44–46 | 函数 | ↳ `board.place({ mine })` | （待补） | → [`$`](#u-098d6a0d34) |
| <a id="u-5d71f8df3b"></a>L48–53 | 函数 | ↳ `board.paintEnergy()` | 写费用，变了就弹一下，用完时换样子。 | → [`$`](#u-098d6a0d34) [`move`](#u-75686fde60) |
| <a id="u-deb61cc7cc"></a>L54–57 | 函数 | ↳ `board.paintPiles()` | 写抽牌堆和弃牌堆的张数。 |  |
| <a id="u-9b524a238d"></a>L59–76 | 函数 | ↳ `board.paintEnd()` | ⚠️（代码已改，这段说明待核对）结束回合按钮的字：平时写还能打几张，从便宜的数起；选弃牌时写要做什么、点它取消。 | → [`$`](#u-098d6a0d34) |
| <a id="u-90637aa26e"></a>L63 | 回调 | 　↳ `(battle()?.hand \|\| []).filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-5a8c5b6607"></a>L63 | 回调 | 　↳ `(battle()?.hand \|\| []).filter((card) => card.playable).sort…(a, b)` | （内联小回调） |  |
| <a id="u-8bb0e012f1"></a>L78–81 | 函数 | ↳ `board.word(key, text)` | （待补） | → [`idOf`](#u-9f39e5502b) [`pop`](#u-2a3ba7b3f2) |
| <a id="u-bb8eaaee0e"></a>L83–88 | 函数 | ↳ `board.reshape(form)` | （待补） |  |
| <a id="u-99ffdfb7a4"></a>L84 | 回调 | 　↳ `battle()?.allies.find(fn) callback(ally)` | （内联小回调） |  |
| <a id="u-82293785f1"></a>L85 | 回调 | 　↳ `game.run.squad.find(fn) callback({ key })` | （内联小回调） |  |
| <a id="u-73ce87578b"></a>L90–96 | 函数 | ↳ `board.summoned({ uid })` | （待补） | → [`burst`](#u-d49282b91d) |
| <a id="u-9720051dcd"></a>L97–100 | 函数 | ↳ `board.turn(n)` | 回到我方回合并记下回合数。 |  |
| <a id="u-587d24b5d5"></a>L101–103 | 函数 | ↳ `board.foeTurn(on)` | 切换敌人回合的样子。 |  |
| <a id="u-2e886eff62"></a>L105–109 | 函数 | ↳ `board.hurt(lost)` | ⚠️（代码已改，这段说明待核对）我方挨打：血条晃动，真掉血时屏幕边缘闪红。 | → [`shake`](#u-b9cf762ab7) [`$`](#u-098d6a0d34) [`isStill`](#u-80e9b8f3e6) |
| <a id="u-e02a541b58"></a>L111–127 | 函数 | ↳ `board.badge(html, id)` | ⚠️（代码已改，这段说明待核对）收藏品或队伍加成生效时，在我方头顶弹出它的图标。 | → [`boxOf`](#u-d5b2db9e6e) [`move`](#u-75686fde60) [`$`](#u-098d6a0d34) |
| <a id="u-28d9cbf414"></a>L126 | 函数 | 　↳ `then()` | 动画放完后移除图标。 |  |

### `public/_v024/minigames/pass/expedition/js/boards-fates.js` <a id="f-5af2ad9379"></a>

> （小结待补）

- 类型 js · 90 行 · 6,745 字节 · blob `664378410e` · 解析：acorn (module) · 索引单元 37
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-9e557a1b9e"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-a8a1a7ea36"></a>L3 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-0038154325"></a>L4 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-e24c198dc1"></a>L5 | `./things.js?v=20261230-89` | `letter, prop, shades, stack` | [`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff) |
| <a id="u-0e5c1b7441"></a>L6 | `./tiles.js?v=20261230-89` | `faceTile, slotOf, small` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`plate`](#u-b5b18c3b78)、[`thing`](#u-98527c228d)、[`table`](#u-4ef85979d0)、[`after`](#u-8fe678ca86)、[`FATES`](#u-1f7d77e46c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-77e6efcff7"></a>L8 | 函数 | `isLoss(text)` | （待补） | ← [`plate`](#u-b5b18c3b78) |
| <a id="u-b5b18c3b78"></a>L11–12 | 函数 | `plate({ label, effects, hint, locked })` | （待补） | → [`isLoss`](#u-77e6efcff7)<br>← [`thing`](#u-98527c228d) [`lake`](#u-4cfdfc081b) [`mimic`](#u-c869ff0108) |
| <a id="u-a668115d2c"></a>L12 | 回调 | ↳ `effects.map(fn) callback(text)` | （内联小回调） |  |
| <a id="u-98527c228d"></a>L15–19 | 函数 | `thing(options, id, art, cls = '')` | （待补） | → [`plate`](#u-b5b18c3b78)<br>← [`loan`](#u-d4706cc601) [`collector`](#u-e0f6eec90c) [`pup`](#u-fdc6ae84e8) [`grown`](#u-1430b6b130) [`planter`](#u-6695c9dc28) [`paid`](#u-fcee170dd4) …+7 |
| <a id="u-a4fbf770fc"></a>L16 | 回调 | ↳ `options.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-4ef85979d0"></a>L21 | 函数 | `table(body, cls = '')` | （待补） | ← [`loan`](#u-d4706cc601) [`collector`](#u-e0f6eec90c) [`pup`](#u-fdc6ae84e8) [`grown`](#u-1430b6b130) [`planter`](#u-6695c9dc28) [`paid`](#u-fcee170dd4) …+5 |
| <a id="u-8fe678ca86"></a>L23 | 函数 | `after(art, cls = '')` | （待补） | ← [`loan`](#u-d4706cc601) [`collector`](#u-e0f6eec90c) [`pup`](#u-fdc6ae84e8) [`planter`](#u-6695c9dc28) [`paid`](#u-fcee170dd4) [`post`](#u-97cf9ad326) …+4 |
| <a id="u-64e7e58aaf"></a>L26 | const | `PILES` 键：`small` `big` | （待补） |  |
| <a id="u-c1d456d01e"></a>L27 | 函数 | `cash(n)` | （待补） | → [`prop`](#u-5805246069)<br>← [`loan`](#u-d4706cc601) [`collector`](#u-e0f6eec90c) |
| <a id="u-d4706cc601"></a>L28–31 | 函数 | `loan(board, options, { did, done })` | （待补） | → [`after`](#u-8fe678ca86) [`prop`](#u-5805246069) [`cash`](#u-c1d456d01e) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) |
| <a id="u-edf219e92c"></a>L30 | 回调 | ↳ `Object.entries(PILES).map(fn) callback([id, n])` | （内联小回调） |  |
| <a id="u-e0f6eec90c"></a>L33–38 | 函数 | `collector({ offers }, options, { did, done })` | （待补） | → [`after`](#u-8fe678ca86) [`prop`](#u-5805246069) [`faceTile`](#u-4363129d0f) [`slotOf`](#u-62f578b0dd) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) …+2 |
| <a id="u-f68a683f68"></a>L35 | 回调 | ↳ `options.some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-d2ff57dde1"></a>L36 | 回调 | ↳ `offers.map(fn) callback(face, index)` | （内联小回调） |  |
| <a id="u-e4c8158030"></a>L41 | 函数 | `pet(cls = '')` | （待补） | ← [`pup`](#u-fdc6ae84e8) [`grown`](#u-1430b6b130) |
| <a id="u-fdc6ae84e8"></a>L42–45 | 函数 | `pup(board, options, { did, done })` | （待补） | → [`pet`](#u-e4c8158030) [`after`](#u-8fe678ca86) [`prop`](#u-5805246069) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) |
| <a id="u-1430b6b130"></a>L46–49 | 函数 | `grown(board, options, { did, done })` | （待补） | → [`pet`](#u-e4c8158030) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) [`prop`](#u-5805246069) |
| <a id="u-6695c9dc28"></a>L51–54 | 函数 | `planter(board, options, { did, done })` | （待补） | → [`after`](#u-8fe678ca86) [`prop`](#u-5805246069) [`stack`](#u-725ad40630) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) [`icon`](#u-405ab1e4a6) |
| <a id="u-32165df2ca"></a>L55–58 | 函数 | `harvest({ offers }, options)` | （待补） | → [`stack`](#u-725ad40630) [`slotOf`](#u-62f578b0dd) [`cardHtml`](#u-ef59327f44) [`faceTile`](#u-4363129d0f) |
| <a id="u-a8f2e726b0"></a>L56–57 | 回调 | ↳ `offers.map(fn) callback(face, index)` | （内联小回调） |  |
| <a id="u-a159a37e6b"></a>L60 | const | `FOES` 键：`battle` `elite` | （待补） |  |
| <a id="u-1070cd5e2b"></a>L61–64 | 函数 | `bounty({ targets }, options, { did, done })` | （待补） | → [`slotOf`](#u-62f578b0dd) [`prop`](#u-5805246069) [`small`](#u-23fa8fee94) |
| <a id="u-ae36cb1944"></a>L62–63 | 回调 | ↳ `targets.map(fn) callback({ kind, reward }, index)` | （内联小回调） |  |
| <a id="u-fcee170dd4"></a>L65–66 | 函数 | `paid({ offers }, options, { done })` | （待补） | → [`after`](#u-8fe678ca86) [`prop`](#u-5805246069) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) [`faceTile`](#u-4363129d0f) |
| <a id="u-8c00bbb882"></a>L66 | 回调 | ↳ `offers.map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-97cf9ad326"></a>L68–71 | 函数 | `post(board, options, { did, done })` | （待补） | → [`after`](#u-8fe678ca86) [`letter`](#u-e2fedd93b1) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) |
| <a id="u-630e23d45d"></a>L73–78 | 函数 | `reply(board, options, { did, done })` | （待补） | → [`after`](#u-8fe678ca86) [`letter`](#u-e2fedd93b1) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) [`faceTile`](#u-4363129d0f) [`icon`](#u-405ab1e4a6) |
| <a id="u-56bf7f875c"></a>L80 | 函数 | `drawer(body, attrs, cls = '')` | （待补） | ← [`advance`](#u-1938a7b203) [`dues`](#u-04a9466636) |
| <a id="u-1938a7b203"></a>L81–86 | 函数 | `advance({ offers }, options, { did, done })` | （待补） | → [`drawer`](#u-56bf7f875c) [`faceTile`](#u-4363129d0f) [`slotOf`](#u-62f578b0dd) |
| <a id="u-5c3d16c2e7"></a>L82–85 | 回调 | ↳ `offers.map(fn) callback(face, index)` | （待补） |  |
| <a id="u-04a9466636"></a>L87–88 | 函数 | `dues(board, options, { did, done })` | （待补） | → [`drawer`](#u-56bf7f875c) [`table`](#u-4ef85979d0) [`thing`](#u-98527c228d) [`icon`](#u-405ab1e4a6) |
| <a id="u-1f7d77e46c"></a>L90 | const | `FATES` 键：`loan` `collector` `pup` `pup_grown` `planter` `harvest` `bounty` `bounty_done` `letter` `reply` `advance` `dues` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/boards-games.js` <a id="f-1f5619acd1"></a>

> （小结待补）

- 类型 js · 130 行 · 10,925 字节 · blob `34bab0fee8` · 解析：acorn (module) · 索引单元 50
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-877f104506"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-870a9d56dd"></a>L3 | `./art.js?v=20261230-89` | `bust` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-e4bed0fbf3"></a>L4 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-d7f716ad54"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-de25578c51"></a>L6 | `./things.js?v=20261230-89` | `prop, stack` | [`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff) |
| <a id="u-d4c8baf879"></a>L7 | `./tiles.js?v=20261230-89` | `faceArt, faceTile, offerRow, slotOf, small` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`SLICE`](#u-688d55ea1c)、[`GAMES`](#u-abec0d0de5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-688d55ea1c"></a>L10 | const | `SLICE` | （待补） |  |
| <a id="u-81c3ae4a75"></a>L12 | 函数 | `file(body, cls, attrs = 'disabled')` | （待补） | → [`stack`](#u-725ad40630)<br>← [`pairs`](#u-5156c6ff1d) |
| <a id="u-5156c6ff1d"></a>L13–17 | 函数 | `pairs({ cards }, options)` | （待补） | → [`file`](#u-81c3ae4a75) [`faceTile`](#u-4363129d0f) [`slotOf`](#u-62f578b0dd) |
| <a id="u-26dbfd9a61"></a>L14–16 | 回调 | ↳ `cards.map(fn) callback(card, index)` | ⚠️（代码已改，这段说明待核对）算一张专属牌的通关率。 |  |
| <a id="u-d6ab500111"></a>L19–28 | 函数 | `crates({ boxes, table, pocket, bombs, left }, options)` | （待补） | → [`faceTile`](#u-4363129d0f) [`slotOf`](#u-62f578b0dd) [`icon`](#u-405ab1e4a6) [`small`](#u-23fa8fee94) |
| <a id="u-2977db724a"></a>L20–22 | 函数 | ↳ `box({ open, face }, index)` | （待补） | → [`prop`](#u-5805246069) [`faceTile`](#u-4363129d0f) [`slotOf`](#u-62f578b0dd) |
| <a id="u-ea8211246a"></a>L23 | 回调 | ↳ `table.map(fn) callback(face, index)` | （内联小回调） |  |
| <a id="u-12a3c2e15d"></a>L30–46 | 函数 | `wheel({ slots, landed, price }, options)` | （待补） | → [`prop`](#u-5805246069) [`faceTile`](#u-4363129d0f) [`icon`](#u-405ab1e4a6) |
| <a id="u-618f6ef7a8"></a>L31–34 | 回调 | ↳ `slots.map(fn) callback({ bad, erased }, index)` | （待补） |  |
| <a id="u-caf54d7632"></a>L35–36 | 函数 | ↳ `label({ face, bad, erased }, index)` | （待补） | → [`slotOf`](#u-62f578b0dd) [`faceArt`](#u-6022952e28) |
| <a id="u-36df321f4e"></a>L37 | 回调 | ↳ `options.find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-0cb1541a77"></a>L38 | 回调 | ↳ `options.some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-5fda07717d"></a>L48 | const | `SIDES` | （待补） |  |
| <a id="u-b28d8070b1"></a>L49–59 | 函数 | `cups({ card, cups: list, mine }, options)` | （待补） |  |
| <a id="u-46e9d6c50f"></a>L50 | 回调 | ↳ `options.find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-baf4094533"></a>L51–56 | 函数 | ↳ `cup({ lifted, card: here }, index)` | （待补） | → [`slotOf`](#u-62f578b0dd) [`cardHtml`](#u-ef59327f44) [`prop`](#u-5805246069) |
| <a id="u-bc5220f92d"></a>L52 | 回调 | 　↳ `options.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-bd2dfea619"></a>L61 | const | `RESULTS` 键：`win` `lose` `tie` | （待补） |  |
| <a id="u-758fcfbfa3"></a>L62 | const | `NAMES` 键：`rock` `paper` `scissors` | （待补） |  |
| <a id="u-8182dc9681"></a>L64–73 | 函数 | `rps({ rounds, stake, mine, theirs, result }, options)` | （待补） | → [`prop`](#u-5805246069) [`hand`](#u-7fa9dc4c30) |
| <a id="u-7fa9dc4c30"></a>L66 | 函数 | ↳ `hand(id, side)` | （待补） | → [`prop`](#u-5805246069)<br>← [`rps`](#u-8182dc9681) |
| <a id="u-22b0b94741"></a>L67 | 回调 | ↳ `Array.from({ length: rounds }) callback(_, index)` | （内联小回调） |  |
| <a id="u-ebea27f00f"></a>L68–69 | 回调 | ↳ `Object.keys(NAMES).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-159bd57c4a"></a>L69 | 回调 | 　↳ `options.some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-c98ab9ddd4"></a>L75 | const | `TELLS` | （待补） |  |
| <a id="u-2a0582971e"></a>L76–82 | 函数 | `auction({ lot, lots, item, price, leading, bidders })` | （待补） | → [`cardHtml`](#u-ef59327f44) [`offerRow`](#u-0b672ccdec) [`prop`](#u-5805246069) |
| <a id="u-7afb2d9d9c"></a>L77–78 | 函数 | ↳ `bidder({ name, who, out, tell })` | （待补） | → [`prop`](#u-5805246069) [`bust`](#u-82159cf128) |
| <a id="u-fbefa76396"></a>L85–93 | 函数 | `seven({ target, sum, cards, left }, options, dial, { done, did })` | （待补） | → [`cardHtml`](#u-ef59327f44) [`prop`](#u-5805246069) |
| <a id="u-040779df32"></a>L88 | 回调 | ↳ `options.find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-723fb64f54"></a>L89 | 回调 | ↳ `Array.from({ length: target }) callback(_, index)` | （内联小回调） |  |
| <a id="u-341f4c2404"></a>L91 | 回调 | ↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-193ee6b34a"></a>L96–102 | 函数 | `rings(dial, length)` | （待补） | → [`prop`](#u-5805246069)<br>← [`vault`](#u-7c7b55962c) |
| <a id="u-55293b2c42"></a>L97–101 | 回调 | ↳ `Array.from({ length }) callback(_, index)` | （待补） |  |
| <a id="u-7c7b55962c"></a>L105–118 | 函数 | `vault({ symbols, length, guesses, alarm, alarm_max: max }, options, dial)` | （待补） | → [`key`](#u-193c4c1089) [`prop`](#u-5805246069) [`rings`](#u-193ee6b34a) |
| <a id="u-193c4c1089"></a>L106 | 函数 | ↳ `key(symbol)` | （待补） | ← [`vault`](#u-7c7b55962c) |
| <a id="u-46172ce634"></a>L108 | 回调 | ↳ `options.some(fn) callback(option)` | （内联小回调） |  |
| <a id="u-fa60096657"></a>L109 | 回调 | ↳ `guesses.map(fn) callback({ code, exact, near })` | （内联小回调） |  |
| <a id="u-8d782675c1"></a>L110 | 回调 | ↳ `Array.from({ length }) callback(_, index)` | （内联小回调） |  |
| <a id="u-eaf2b9edce"></a>L111 | 回调 | ↳ `Array.from({ length: symbols }) callback(_, symbol)` | （内联小回调） |  |
| <a id="u-38ce5363e0"></a>L112 | 回调 | ↳ `Array.from({ length: max }) callback(_, index)` | （内联小回调） |  |
| <a id="u-023b8253a3"></a>L120–128 | 函数 | `barter({ traders }, options)` | （待补） | → [`bust`](#u-82159cf128) [`faceTile`](#u-4363129d0f) |
| <a id="u-df874f4bc4"></a>L121–127 | 回调 | ↳ `traders.map(fn) callback({ name, who, wants, gives, used }, index)` | （待补） |  |
| <a id="u-a36327f2a4"></a>L122 | 回调 | 　↳ `options.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-abec0d0de5"></a>L130 | const | `GAMES` 键：`pairs` `crates` `wheel` `cups` `rps` `auction` `seven` `vault` `barter` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/boards-more.js` <a id="f-e989c9214f"></a>

> （小结待补）

- 类型 js · 119 行 · 8,960 字节 · blob `ee900feab2` · 解析：acorn (module) · 索引单元 47
- 被引用：[`public/_v024/minigames/pass/expedition/css/more.css`](05-frontend-css.md#f-22f47137bc)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)
- 引用：[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-56f20b855e"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-be4c9375df"></a>L3 | `./boards-fates.js?v=20261230-89` | `after, plate, table, thing` | [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379) |
| <a id="u-2a00c6c86c"></a>L4 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-0ccf85546f"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-a6f74ccf76"></a>L6 | `./things.js?v=20261230-89` | `prop, stack` | [`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff) |
| <a id="u-3d16163f12"></a>L7 | `./tiles.js?v=20261230-89` | `faceTile, slotOf, small` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`MORE`](#u-ee3052bce1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3fe9b9dae0"></a>L9 | 函数 | `optionOf(options, id)` | （待补） | ← [`furnace`](#u-0685f228f8) [`lake`](#u-4cfdfc081b) [`gate`](#u-cad39412db) [`mimic`](#u-c869ff0108) [`wreck`](#u-accb4952f7) [`lift`](#u-eaefed8c41) |
| <a id="u-7d7177452d"></a>L9 | 回调 | ↳ `options.find(fn) callback(option)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-b83707d592"></a>L10 | 函数 | `press(option)` | （待补） | ← [`furnace`](#u-0685f228f8) [`gate`](#u-cad39412db) [`mimic`](#u-c869ff0108) |
| <a id="u-179f43b7f3"></a>L12 | 注释 | `---------- 改造牌 ----------` |  |  |
| <a id="u-14dc26531b"></a>L14 | 函数 | `slot(face, text)` | （待补） | → [`cardHtml`](#u-ef59327f44)<br>← [`furnace`](#u-0685f228f8) |
| <a id="u-0685f228f8"></a>L15–23 | 函数 | `furnace({ offers, made }, options, { did, done })` | （待补） | → [`cardHtml`](#u-ef59327f44) [`after`](#u-8fe678ca86) [`stack`](#u-725ad40630) [`optionOf`](#u-3fe9b9dae0) [`slot`](#u-14dc26531b) [`press`](#u-b83707d592) …+1 |
| <a id="u-3a32a56852"></a>L25–29 | 函数 | `bench({ offers }, options, { did, done })` | （待补） | → [`chip`](#u-f23a8b7abc) [`table`](#u-4ef85979d0) [`slotOf`](#u-62f578b0dd) [`thing`](#u-98527c228d) |
| <a id="u-f23a8b7abc"></a>L26 | 函数 | ↳ `chip(face, attrs, cls = '')` | （待补） | → [`prop`](#u-5805246069) [`faceTile`](#u-4363129d0f)<br>← [`bench`](#u-3a32a56852) |
| <a id="u-bb56c74b08"></a>L27 | 回调 | ↳ `(did?.id === 'take' ? [offers[did.index]] : offers).map(fn)…(face)` | （内联小回调） |  |
| <a id="u-78c7ce8113"></a>L28 | 回调 | ↳ `offers.map(fn) callback(face, index)` | （内联小回调） |  |
| <a id="u-4cfdfc081b"></a>L31–36 | 函数 | `lake({ offers }, options, { did, done })` | （待补） | → [`cardHtml`](#u-ef59327f44) [`slotOf`](#u-62f578b0dd) [`optionOf`](#u-3fe9b9dae0) [`prop`](#u-5805246069) [`plate`](#u-b5b18c3b78) |
| <a id="u-7be3238cd7"></a>L32 | 回调 | ↳ `offers.map(fn) callback(face, index)` | （内联小回调） |  |
| <a id="u-9b55872cf6"></a>L38–43 | 函数 | `draft({ offers }, options, { done })` | （待补） | → [`cardHtml`](#u-ef59327f44) [`thing`](#u-98527c228d) [`prop`](#u-5805246069) |
| <a id="u-797de4999b"></a>L45 | const | `KIND_ICONS` 键：`attack` `skill` `power` | （待补） |  |
| <a id="u-969e8cd3a4"></a>L46–50 | 函数 | `scrap({ offers }, options, { done })` | （待补） | → [`thing`](#u-98527c228d) [`prop`](#u-5805246069) [`icon`](#u-405ab1e4a6) [`faceTile`](#u-4363129d0f) [`table`](#u-4ef85979d0) |
| <a id="u-cbb06af379"></a>L47 | 回调 | ↳ `Object.entries(KIND_ICONS).map(fn) callback([id, mark])` | （内联小回调） |  |
| <a id="u-5429a56ab3"></a>L48 | 回调 | ↳ `offers.map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-2c75e2f51a"></a>L52 | 注释 | `---------- 特殊作战：一个大场面，点它就开打 ----------` |  |  |
| <a id="u-e4d506e908"></a>L54–60 | const | `GATES` 键：`freefire` `doubling` `hush` `swap` | （待补） | → [`stack`](#u-725ad40630) [`prop`](#u-5805246069) |
| <a id="u-cad39412db"></a>L61–65 | 函数 | `gate(id)` | （待补） | → [`optionOf`](#u-3fe9b9dae0) [`press`](#u-b83707d592) [`small`](#u-23fa8fee94)<br>← [`gates`](#u-65e5975e35) |
| <a id="u-049b6b8add"></a>L61–65 | 回调 | ↳ `(anonymous fn)({ rule, reward }, options, { done })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c869ff0108"></a>L67–73 | 函数 | `mimic({ clues, offers }, options, { did, done })` | （待补） | → [`after`](#u-8fe678ca86) [`prop`](#u-5805246069) [`optionOf`](#u-3fe9b9dae0) [`press`](#u-b83707d592) [`small`](#u-23fa8fee94) [`plate`](#u-b5b18c3b78) |
| <a id="u-aad21ba881"></a>L69 | 回调 | ↳ `['poke', 'watch'].map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-a441cb7701"></a>L70 | 回调 | ↳ `clues.map(fn) callback(clue)` | （内联小回调） |  |
| <a id="u-ad49661f4e"></a>L72 | 回调 | ↳ `side.map(fn) callback(option)` | （内联小回调） |  |
| <a id="u-d42d539253"></a>L75 | 注释 | `---------- 一路往里走 ----------` |  |  |
| <a id="u-accb4952f7"></a>L78–93 | 函数 | `wreck({ steps, at, meter, bag, bag_max: room, found }, options)` | （待补） | → [`optionOf`](#u-3fe9b9dae0) [`faceTile`](#u-4363129d0f) [`slotOf`](#u-62f578b0dd) [`prop`](#u-5805246069) |
| <a id="u-1be5e6dfa4"></a>L81–86 | 函数 | ↳ `cabin(name, index)` | （待补） | → [`faceTile`](#u-4363129d0f) |
| <a id="u-6fddf894b6"></a>L87 | 回调 | ↳ `bag.map(fn) callback(face, index)` | （内联小回调） |  |
| <a id="u-cb46f43190"></a>L88 | 回调 | ↳ `Array.from({ length: room - bag.length }) callback()` | （内联小回调） |  |
| <a id="u-f913fe6525"></a>L95 | const | `SOUNDS` | （待补） |  |
| <a id="u-55eae10cb6"></a>L96 | const | `KNOWN` 键：`good` `empty` `bad` | （待补） |  |
| <a id="u-eaefed8c41"></a>L97–105 | 函数 | `lift({ steps, at, doors, bag }, options)` | （待补） | → [`optionOf`](#u-3fe9b9dae0) [`slotOf`](#u-62f578b0dd) [`icon`](#u-405ab1e4a6) [`prop`](#u-5805246069) [`small`](#u-23fa8fee94) |
| <a id="u-28b0ad7097"></a>L99 | 回调 | ↳ `steps.map(fn) callback(name, index)` | （内联小回调） |  |
| <a id="u-fa3a7c31b2"></a>L100–102 | 回调 | ↳ `doors.map(fn) callback({ sound, name, known }, index)` | （待补） |  |
| <a id="u-9962296f74"></a>L104 | 回调 | ↳ `door.effects.map(fn) callback(text, index)` | （内联小回调） |  |
| <a id="u-0edea23e5f"></a>L108–116 | 函数 | `snow({ steps, at, meter, found, bag }, options, { did, done })` | （待补） | → [`thing`](#u-98527c228d) [`icon`](#u-405ab1e4a6) [`faceTile`](#u-4363129d0f) [`prop`](#u-5805246069) [`after`](#u-8fe678ca86) [`small`](#u-23fa8fee94) |
| <a id="u-b4745ac0ab"></a>L111 | 函数 | ↳ `stop(name, index)` | （待补） |  |
| <a id="u-65e5975e35"></a>L118 | const | `gates` | （待补） | → [`gate`](#u-cad39412db) |
| <a id="u-deb613c27a"></a>L118 | 回调 | ↳ `Object.keys(GATES).map(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ee3052bce1"></a>L119 | const | `MORE` 键：`furnace` `bench` `lake` `draft` `scrap` `...gates` `mimic` `wreck` `lift` `snow` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/boards-tale.js` <a id="f-88f7668cdd"></a>

> （小结待补）

- 类型 js · 63 行 · 4,441 字节 · blob `f40661d1bf` · 解析：acorn (module) · 索引单元 30
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)
- 引用：[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-05a5748a4d"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-e615ce337a"></a>L3 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-9a466a5b9e"></a>L4 | `./tiles.js?v=20261230-89` | `faceTile, offerRow, pips, slotOf, small` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`TALES`](#u-aa5d25cde7)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-202c944141"></a>L6–10 | 函数 | `bottles({ bullets, bottles: list }, options)` | （待补） | → [`pips`](#u-5c0260a976) [`slotOf`](#u-62f578b0dd) [`faceTile`](#u-4363129d0f) |
| <a id="u-52fd4e9840"></a>L7–9 | 回调 | ↳ `list.map(fn) callback({ need, face, hit }, index)` | （待补） |  |
| <a id="u-b4113ad3d6"></a>L12 | const | `WIRES` 键：`red` `blue` `yellow` `white` | （待补） |  |
| <a id="u-47dd308838"></a>L13–19 | 函数 | `wires({ wires: list, lines }, options)` | （待补） | → [`slotOf`](#u-62f578b0dd) |
| <a id="u-34e877c58a"></a>L14 | 回调 | ↳ `options.find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-1e92311d15"></a>L15 | 回调 | ↳ `lines.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-d74a32b751"></a>L16–18 | 回调 | ↳ `list.map(fn) callback({ color, cut }, index)` | （待补） |  |
| <a id="u-593ecbb298"></a>L21–23 | 函数 | `punch({ at, punches })` | （待补） | → [`icon`](#u-405ab1e4a6) [`small`](#u-23fa8fee94) |
| <a id="u-3234f7a067"></a>L21–23 | 回调 | ↳ `punches.map(fn) callback({ name, pain, reward }, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ca3adce929"></a>L25–34 | 函数 | `seek({ size, asked, found, tries }, options)` | （待补） |  |
| <a id="u-bbb14a4f59"></a>L26 | 回调 | ↳ `asked.map(fn) callback({ at, near })` | （内联小回调） |  |
| <a id="u-a4fc95adf0"></a>L27–32 | 函数 | ↳ `cell(_, index)` | （待补） | → [`icon`](#u-405ab1e4a6) [`slotOf`](#u-62f578b0dd) |
| <a id="u-c67f5b9fcf"></a>L36–37 | 函数 | `pages({ total, at, page, taken, max })` | （待补） | → [`offerRow`](#u-0b672ccdec) [`small`](#u-23fa8fee94) |
| <a id="u-e947a96ac5"></a>L39–45 | 函数 | `acts({ acts: list, order, encore, total })` | （待补） |  |
| <a id="u-b2b80030c0"></a>L40–43 | 回调 | ↳ `Array.from({ length: total }) callback(_, index)` | （待补） |  |
| <a id="u-8858947e28"></a>L41 | 回调 | 　↳ `list.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1f52b5855f"></a>L48–53 | 函数 | `field({ size, cells }, options)` | （待补） | → [`row`](#u-38851ca233) [`faceTile`](#u-4363129d0f) [`col`](#u-32a8f714a9) |
| <a id="u-38851ca233"></a>L49 | 函数 | ↳ `row(index)` | （待补） | → [`slotOf`](#u-62f578b0dd) [`icon`](#u-405ab1e4a6)<br>← [`field`](#u-1f52b5855f) |
| <a id="u-32a8f714a9"></a>L50 | 函数 | ↳ `col(index)` | （待补） | → [`slotOf`](#u-62f578b0dd) [`icon`](#u-405ab1e4a6)<br>← [`field`](#u-1f52b5855f) |
| <a id="u-74f814f928"></a>L51 | 回调 | ↳ `cells.map(fn) callback({ face, cut }, index)` | （内联小回调） |  |
| <a id="u-28fa55bb0e"></a>L52 | 回调 | ↳ `Array.from({ length: size }) callback(_, index)` | （内联小回调） |  |
| <a id="u-bf51c0ef2c"></a>L55 | const | `KINDS` 键：`battle` `elite` | （待补） |  |
| <a id="u-4de19651b9"></a>L56–58 | 函数 | `bounty({ targets }, options)` | （待补） | → [`slotOf`](#u-62f578b0dd) [`icon`](#u-405ab1e4a6) [`small`](#u-23fa8fee94) |
| <a id="u-9d27aab924"></a>L56–58 | 回调 | ↳ `targets.map(fn) callback({ kind, reward }, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c2843e7e77"></a>L60–61 | 函数 | `mimic({ clues, offers })` | （待补） | → [`small`](#u-23fa8fee94) |
| <a id="u-676c90ac20"></a>L60 | 回调 | ↳ `clues.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-aa5d25cde7"></a>L63 | const | `TALES` 键：`bottles` `wires` `punch` `seek` `pages` `acts` `field` `bounty` `mimic` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/boards.js` <a id="f-2e66c2f77f"></a>

> （小结待补）

- 类型 js · 23 行 · 1,272 字节 · blob `a27b3c8704` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)
- 引用：[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/boards-tale.js`](#f-88f7668cdd)、[`public/_v024/minigames/pass/expedition/js/chest.js`](#f-24c8738661)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-c620794ce6"></a>L2 | `./boards-fates.js?v=20261230-89` | `FATES` | [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379) |
| <a id="u-3ad2fd45e1"></a>L3 | `./boards-games.js?v=20261230-89` | `GAMES` | [`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1) |
| <a id="u-9db869daef"></a>L4 | `./boards-more.js?v=20261230-89` | `MORE` | [`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f) |
| <a id="u-6768fa1336"></a>L5 | `./boards-tale.js?v=20261230-89` | `TALES` | [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](#f-88f7668cdd) |
| <a id="u-7633049df6"></a>L6 | `./chest.js?v=20261230-89` | `chest` | [`public/_v024/minigames/pass/expedition/js/chest.js`](#f-24c8738661) |
| <a id="u-fd369966ff"></a>L7 | `./tiles.js?v=20261230-89` | `offerRow` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`isShow`](#u-cc8fb71d40)、[`boardOf`](#u-4d24bea6e2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-08c224429d"></a>L9 | 函数 | `offers({ offers: list }, options)` | （待补） | → [`offerRow`](#u-0b672ccdec) |
| <a id="u-f40b348d97"></a>L12 | const | `BY_ID` 键：`...FATES` `...MORE` | （待补） |  |
| <a id="u-774a0b3bd5"></a>L13 | const | `KINDS` 键：`...GAMES` `chest` `cards` `choice` `...TALES` | （待补） |  |
| <a id="u-cc8fb71d40"></a>L16 | 函数 | `isShow({ id, kind })` | （待补） | ← [`layoutOf`](#u-ae23780b5c) |
| <a id="u-4d24bea6e2"></a>L19–23 | 函数 | `boardOf(event, dial)` | （待补） | ← [`pageHtml`](#u-a045c96b15) [`turnDial`](#u-ef2acd5d74) |

### `public/_v024/minigames/pass/expedition/js/card-focus.js` <a id="f-8a59327135"></a>

> （小结待补）

- 类型 js · 70 行 · 5,475 字节 · blob `1609b60237` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a)
- 引用：[`design/cards/README.md`](07-design-data.md#f-5a4ae27607)

**导出**：[`USUAL`](#u-50c5f56505)、[`FOCUS`](#u-570a9e13a7)、[`focusStyle`](#u-65f28b7417)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-50c5f56505"></a>L6 | const | `USUAL` | （待补） |  |
| <a id="u-65b9b577ff"></a>L8 | const | `SHAPE` | （待补） |  |
| <a id="u-570a9e13a7"></a>L10–57 | const | `FOCUS` 键：`mlyss_veil` `mlyss_shape` `mlyss_moist` `mlyss_couple` `mlyss_sip` `mlyss_press` `mlyss_splash` `mlyss_mirror` `mlyss_tide` `mlyss_aftertaste` `mlyss_spring` `mlyss_faces` … | （待补） |  |
| <a id="u-65f28b7417"></a>L63–70 | 函数 | `focusStyle(id, width, height)` | （待补） | ← [`test('牌面焦点：写的都是真牌，横条落在牌面里')`](10-deploy-meta.md#u-dc69992042) |

### `public/_v024/minigames/pass/expedition/js/card.js` <a id="f-496620ead1"></a>

> ⚠️（代码已改，这段说明待核对）牌面的 HTML，手牌、奖励、货架和图录共用。

- 类型 js · 51 行 · 3,378 字节 · blob `4dbd998112` · 解析：acorn (module) · 索引单元 15
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/hand.js`](#f-6d7bdca0c9)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/pick.js`](#f-2ad9c8565d)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)
- 引用：[`public/_v024/minigames/pass/expedition/css/card.css`](05-frontend-css.md#f-7e9453b4ae)、[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/expedition/js/words.js`](#f-18ee88e9f8)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-54b4dc4249"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-58e7a93572"></a>L3 | `./art.js?v=20261230-89` | `artImage, cardArt` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-151be78b03"></a>L4 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-b29261c9be"></a>L5 | `./ops.js?v=20261230-89` | `toneOf` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |
| <a id="u-9b152daf46"></a>L6 | `./words.js?v=20261230-89` | `amount, sentence, toneFor` | [`public/_v024/minigames/pass/expedition/js/words.js`](#f-18ee88e9f8) |

**导出**：[`cardFace`](#u-0dcc74a5c9)、[`cardHtml`](#u-ef59327f44)、[`cardElement`](#u-a5ac360be8)、[`refinedOf`](#u-fee77111fb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-09cb973946"></a>L9 | 函数 | `word(text)` | 包一段手牌里也不省略的字，空的不写。 | ← [`chips`](#u-5571f5f148) |
| <a id="u-34d67d1380"></a>L11 | 函数 | `plainName(card, item)` | （待补） | ← [`chips`](#u-5571f5f148) |
| <a id="u-5571f5f148"></a>L12–14 | 函数 | `chips(card)` | ⚠️（代码已改，这段说明待核对）小牌面要点的 HTML：时机、图标、对象、名称和数字，代价另加底色。 | → [`word`](#u-09cb973946) [`icon`](#u-405ab1e4a6) [`plainName`](#u-34d67d1380) [`toneFor`](#u-1936fbf614) [`amount`](#u-dc5cc2ea03)<br>← [`cardFace`](#u-0dcc74a5c9) |
| <a id="u-2dd2700d94"></a>L12–14 | 回调 | ↳ `(card.brief \|\| []).filter((item) => item.n !== null \|\| item…(item)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6f7a5951b8"></a>L12 | 回调 | ↳ `(card.brief \|\| []).filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0dcc74a5c9"></a>L17–32 | 函数 | `cardFace(card)` | ⚠️（代码已改，这段说明待核对）一张牌里面的内容：干员图、费用、牌名、要点和整句说明。 | → [`chips`](#u-5571f5f148) [`artImage`](#u-8cb49ed446) [`cardArt`](#u-f64e9e6c45) [`icon`](#u-405ab1e4a6) [`sentence`](#u-ab7e3e3d22)<br>← [`cardHtml`](#u-ef59327f44) [`fill`](#u-2d0d08ecbb) |
| <a id="u-2ba1a8f8fc"></a>L34–36 | 函数 | `classOf(card, more)` | ⚠️（代码已改，这段说明待核对）按种类、专属、精修拼出牌的 class。 | ← [`cardHtml`](#u-ef59327f44) |
| <a id="u-ef59327f44"></a>L39–42 | 函数 | `cardHtml(card, { tag = 'div', cls = '', attrs = '' } = {})` | ⚠️（代码已改，这段说明待核对）整张牌的 HTML，可以指定标签、附加 class 和属性。 | → [`classOf`](#u-2ba1a8f8fc) [`toneOf`](#u-8823e3a33b) [`cardFace`](#u-0dcc74a5c9)<br>← [`harvest`](#u-32165df2ca) [`cup`](#u-baf4094533) [`auction`](#u-2a0582971e) [`seven`](#u-fbefa76396) [`slot`](#u-14dc26531b) [`furnace`](#u-0685f228f8) …+22 |
| <a id="u-a5ac360be8"></a>L44–48 | 函数 | `cardElement(card, options)` | 把 `cardHtml` 变成元素。 | → [`cardHtml`](#u-ef59327f44)<br>← [`throwCard`](#u-770f6ba37e) [`add`](#u-ff1f704817) [`paintFocus`](#u-49a0b57f3d) |
| <a id="u-fee77111fb"></a>L51 | 函数 | `refinedOf(card)` | 这张牌精修后的样子，用来对比。 | ← [`zoomCard`](#u-af129d82d0) [`actions.pick`](#u-d847d97a2f) |

### `public/_v024/minigames/pass/expedition/js/cast.js` <a id="f-a7fa089868"></a>

> （小结待补）

- 类型 js · 255 行 · 11,180 字节 · blob `9eab52d967` · 解析：acorn (module) · 索引单元 60
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8a49c56740"></a>L2 | `../../play/shell.js?v=20261230-89` | `isStill` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-a36dfe645f"></a>L3 | `./art.js?v=20261230-89` | `modelOf` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-deaf5036a6"></a>L4 | `./field.js?v=20261230-89` | `boxOf, field, onField` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-877f5b69ae"></a>L5 | `./stage-plan.js?v=20261230-89` | `byFront, planStage` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e) |
| <a id="u-23d28bfa5e"></a>L6 | `./store.js?v=20261230-89` | `pace` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-6d1f67ca0c"></a>L7 | `./units/index.js?v=20261230-89` | `createUnits` | [`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f) |

**导出**：[`createCast`](#u-a5212cd06c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b2f8b7359e"></a>L10 | const | `CONTACT` | （待补） |  |
| <a id="u-a87e92f78f"></a>L11 | const | `FASTEST` | （待补） |  |
| <a id="u-3a9dc8f2c1"></a>L13 | const | `MELEE` | （待补） |  |
| <a id="u-a5212cd06c"></a>L17–255 | 函数 | `createCast({ view, canvas, squad, foes })` | （待补） | → [`createUnits`](#u-aeeba99d6f) [`measure`](#u-88c06d1052) [`byFront`](#u-6d627ab25f) [`add`](#u-e45361b553) [`modelOf`](#u-e8fa180dfc) [`onField`](#u-94c1e1c0e7)<br>← [`createScene`](#u-11bf947dca) |
| <a id="u-25df27850f"></a>L25 | 回调 | ↳ `foes.map(fn) callback(data)` | （内联小回调） |  |
| <a id="u-0857311983"></a>L26 | 回调 | ↳ `foes.find(fn) callback({ kind })` | （内联小回调） |  |
| <a id="u-88c06d1052"></a>L28–31 | 函数 | ↳ `measure()` | （待补） | → [`boxOf`](#u-d5b2db9e6e) [`planStage`](#u-bf048b5a7f)<br>← [`createCast`](#u-a5212cd06c) [`relayout`](#u-9a1bc56c9a) [`cast.summons`](#u-c12a330a83) [`cast.enter`](#u-904a0c234f) |
| <a id="u-1ceb0f5ceb"></a>L30 | 回调 | 　↳ `summonIds.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-22a6ed72f6"></a>L34–49 | 函数 | ↳ `fit(actor)` | （待补） | → [`place`](#u-1b848cfd5b)<br>← [`add`](#u-e45361b553) [`relayout`](#u-9a1bc56c9a) |
| <a id="u-1b848cfd5b"></a>L50 | 函数 | ↳ `place({ x, y })` | （待补） | ← [`fit`](#u-22a6ed72f6) [`cast.summons`](#u-c12a330a83) |
| <a id="u-e45361b553"></a>L52–58 | 函数 | ↳ `add(id, model, side, spot, { melee = false, size = 1, enter = false } = {})` | （待补） | → [`fit`](#u-22a6ed72f6)<br>← [`createCast`](#u-a5212cd06c) [`cast.summons`](#u-c12a330a83) [`cast.enter`](#u-904a0c234f) |
| <a id="u-ad2aa06f17"></a>L56 | 回调 | 　↳ `unit.ready.then(fn) callback()` | （内联小回调） |  |
| <a id="u-8841e46cb2"></a>L61 | 回调 | ↳ `byFront(squad).forEach(fn) callback(member, index)` | （内联小回调） |  |
| <a id="u-9d2062e020"></a>L62–64 | 回调 | ↳ `foes.forEach(fn) callback(data, index)` | （待补） |  |
| <a id="u-27d10ef75e"></a>L67 | 函数 | ↳ `raised(spot, aloft)` | （待补） | ← [`relayout`](#u-9a1bc56c9a) [`cast.float`](#u-0e808520c6) |
| <a id="u-9a1bc56c9a"></a>L69–85 | 函数 | ↳ `relayout()` | （待补） | → [`measure`](#u-88c06d1052) [`byFront`](#u-6d627ab25f) [`raised`](#u-27d10ef75e) [`fit`](#u-22a6ed72f6)<br>← [`cast.summons`](#u-c12a330a83) [`cast.enter`](#u-904a0c234f) |
| <a id="u-943fbf17c7"></a>L72–74 | 回调 | 　↳ `byFront(squad).forEach(fn) callback(member, index)` | （待补） |  |
| <a id="u-a7b4a379c0"></a>L75–79 | 回调 | 　↳ `line.forEach(fn) callback(uid, index)` | （待补） |  |
| <a id="u-bf5ffda60b"></a>L80–82 | 回调 | 　↳ `summonIds.forEach(fn) callback(id, index)` | （待补） |  |
| <a id="u-357b27aca4"></a>L87–90 | 函数 | ↳ `live(id)` | （待补） | ← [`cast.strike`](#u-3084cf51fe) [`cast.hurt`](#u-50c799182c) [`cast.hurtTeam`](#u-da9c3cd3b6) [`cast.die`](#u-168e14c07a) [`cast.rage`](#u-963b38be21) [`cast.float`](#u-0e808520c6) …+7 |
| <a id="u-bf770cfb7b"></a>L91 | 函数 | ↳ `fast(ms)` | （待补） | ← [`cast.strike`](#u-3084cf51fe) |
| <a id="u-a9dde6c187"></a>L94–101 | 函数 | ↳ `async dash(actor, reach, out, home)` | （待补） | ← [`cast.strike`](#u-3084cf51fe) [`cast.hurt`](#u-50c799182c) |
| <a id="u-6518576188"></a>L106–108 | 函数 | ↳ `cast.plan()` | （待补） |  |
| <a id="u-3084cf51fe"></a>L111–125 | 函数 | ↳ `cast.strike(id, { skill = false, still = false } = {})` | （待补） | → [`live`](#u-357b27aca4) [`fast`](#u-bf770cfb7b) [`isStill`](#u-80e9b8f3e6) [`dash`](#u-a9dde6c187) |
| <a id="u-50c799182c"></a>L128–133 | 函数 | ↳ `cast.hurt(id, kind = 'hit')` | （待补） | → [`live`](#u-357b27aca4) [`isStill`](#u-80e9b8f3e6) [`dash`](#u-a9dde6c187)<br>← [`cast.hurtTeam`](#u-da9c3cd3b6) |
| <a id="u-da9c3cd3b6"></a>L135–142 | 函数 | ↳ `cast.hurtTeam(kind)` | （待补） | → [`byFront`](#u-6d627ab25f) [`live`](#u-357b27aca4) [`cast.hurt`](#u-50c799182c) |
| <a id="u-774df2a64c"></a>L136–141 | 回调 | 　↳ `byFront(squad).forEach(fn) callback(member, index)` | （待补） |  |
| <a id="u-168e14c07a"></a>L143–151 | 函数 | ↳ `async cast.die(id)` | （待补） | → [`live`](#u-357b27aca4)<br>← [`cast.fall`](#u-8b1181273c) [`cast.summons`](#u-c12a330a83) |
| <a id="u-8b1181273c"></a>L153 | 函数 | ↳ `cast.fall()` | （待补） | → [`cast.die`](#u-168e14c07a) |
| <a id="u-247664ddbd"></a>L153 | 回调 | 　↳ `squad.map(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3cdf3e4ec7"></a>L153 | 回调 | 　↳ `[...squad.map((member) => member.id), ...summonIds].map(fn)…(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-963b38be21"></a>L156–159 | 函数 | ↳ `cast.rage(id, on)` | （待补） | → [`live`](#u-357b27aca4) |
| <a id="u-0e808520c6"></a>L161–167 | 函数 | ↳ `cast.float(id, on)` | （待补） | → [`live`](#u-357b27aca4) [`raised`](#u-27d10ef75e) [`isStill`](#u-80e9b8f3e6) |
| <a id="u-435cba027c"></a>L169–174 | 函数 | ↳ `cast.freeze(id, on)` | （待补） | → [`live`](#u-357b27aca4) |
| <a id="u-c2ad6abd9a"></a>L177–180 | 函数 | ↳ `cast.mark(id, on)` | （待补） | → [`live`](#u-357b27aca4) |
| <a id="u-c12a330a83"></a>L183–201 | 函数 | ↳ `cast.summons(list)` | （待补） | → [`cast.die`](#u-168e14c07a) [`measure`](#u-88c06d1052) [`live`](#u-357b27aca4) [`place`](#u-1b848cfd5b) [`add`](#u-e45361b553) [`modelOf`](#u-e8fa180dfc) …+1 |
| <a id="u-cfcfd525ad"></a>L184 | 回调 | 　↳ `list.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-3ede80eae7"></a>L190–199 | 回调 | 　↳ `list.forEach(fn) callback(item, index)` | ⚠️（代码已改，这段说明待核对）执行一条效果：先看胜负和 `when` 条件，再调用对应处理函数。 |  |
| <a id="u-fdb35292d5"></a>L203 | 函数 | ↳ `cast.stance(id, number)` | （待补） | → [`live`](#u-357b27aca4) |
| <a id="u-904a0c234f"></a>L206–211 | 函数 | ↳ `cast.enter(data)` | （待补） | → [`measure`](#u-88c06d1052) [`add`](#u-e45361b553) [`modelOf`](#u-e8fa180dfc) [`relayout`](#u-9a1bc56c9a) |
| <a id="u-f847ae6bc2"></a>L213 | 函数 | ↳ `cast.all()` | （待补） |  |
| <a id="u-7590fc98ed"></a>L215 | 函数 | ↳ `cast.spotOf(id)` | （待补） |  |
| <a id="u-fd6cc55896"></a>L217 | 函数 | ↳ `cast.head(id)` | （待补） | → [`live`](#u-357b27aca4) |
| <a id="u-b10a29dbda"></a>L218 | 函数 | ↳ `cast.feet(id)` | （待补） | → [`live`](#u-357b27aca4) |
| <a id="u-332ae316ec"></a>L220–224 | 函数 | ↳ `cast.mineAt(x, y)` | （待补） |  |
| <a id="u-6d34340f99"></a>L222 | 回调 | 　↳ `squad.map(fn) callback(member)` | （内联小回调） |  |
| <a id="u-7b9e901097"></a>L222 | 回调 | 　↳ `squad.map((member) => actors.get(member.id)).find(fn) callb…(actor)` | （内联小回调） |  |
| <a id="u-32bbe6978d"></a>L225 | 函数 | ↳ `cast.has(id)` | （待补） | → [`live`](#u-357b27aca4) |
| <a id="u-6f48ce231e"></a>L227–232 | 函数 | ↳ `cast.chest(id)` | （待补） |  |
| <a id="u-14d7f09450"></a>L234–237 | 函数 | ↳ `cast.team()` | （待补） |  |
| <a id="u-f4c678fdd7"></a>L239–246 | 函数 | ↳ `cast.foeAt(x, y, alive)` | （待补） |  |
| <a id="u-f5c15437aa"></a>L243 | 回调 | 　↳ `alive.filter(live).map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-3c6d2384f0"></a>L244 | 回调 | 　↳ `alive.filter(live).map((id) => ({ id, gap: Math.abs(actors.…(a, b)` | （内联小回调） |  |
| <a id="u-617f26da9d"></a>L247–251 | 函数 | ↳ `cast.destroy()` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/chest.js` <a id="f-24c8738661"></a>

> （小结待补）

- 类型 js · 10 行 · 655 字节 · blob `92aee74609` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-2bc6f1613c"></a>L2 | `./art.js?v=20261230-89` | `artImage` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-99c696d4c3"></a>L3 | `./tiles.js?v=20261230-89` | `offerRow` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`chest`](#u-bc7b70dea3)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-366c7bfb2e"></a>L5 | 函数 | `picture(name)` | （待补） | → [`artImage`](#u-8cb49ed446)<br>← [`chest`](#u-bc7b70dea3) |
| <a id="u-bc7b70dea3"></a>L7–10 | 函数 | `chest({ offers }, options)` | （待补） | → [`picture`](#u-366c7bfb2e) [`offerRow`](#u-0b672ccdec) |

### `public/_v024/minigames/pass/expedition/js/coach.js` <a id="f-30b7069384"></a>

> ⚠️（代码已改，这段说明待核对）第一场战斗的四步引导，每台设备只出现一次。

- 类型 js · 47 行 · 1,814 字节 · blob `63aa5a1c29` · 解析：acorn (module) · 索引单元 8
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)
- 引用：[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-59b410a644"></a>L2 | `../../play/shell.js?v=20261230-89` | `pushBack` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-7cd9b0e2bb"></a>L3 | `./field.js?v=20261230-89` | `boxOf, field` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |

**导出**：[`coach`](#u-22ad7adde0)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ae27e4bca7"></a>L5 | const | `KEY` | 本机存储里“已经看过引导”的键名。 |  |
| <a id="u-4592b0de40"></a>L6–11 | const | `STEPS` | 引导四步：指向哪个元素、说什么。 |  |
| <a id="u-22ad7adde0"></a>L13–47 | 函数 | `coach(root)` | ⚠️（代码已改，这段说明待核对）第一场战斗的引导，每台设备只出现一次；点一下走一步，可以跳过或按返回关掉。 | → [`show`](#u-93841b0a03)<br>← [`open`](#u-ccc1237311) |
| <a id="u-f341186c34"></a>L21–24 | 函数 | ↳ `done()` | 关掉引导并注销返回登记。 | ← [`show`](#u-93841b0a03) |
| <a id="u-93841b0a03"></a>L26–40 | 函数 | ↳ `show()` | ⚠️（代码已改，这段说明待核对）把亮框移到当前这一步的元素上，写好说明；没有下一步就结束。 | → [`done`](#u-f341186c34) [`boxOf`](#u-d5b2db9e6e)<br>← [`coach`](#u-22ad7adde0) |
| <a id="u-f3bd3a47db"></a>L41–44 | 回调 | ↳ `el.addEventListener('click') callback(event)` | 点跳过直接结束，点别处走到下一步。 |  |

### `public/_v024/minigames/pass/expedition/js/event-fx.js` <a id="f-6a49c63a5e"></a>

> （小结待补）

- 类型 js · 221 行 · 10,887 字节 · blob `fb03b04268` · 解析：acorn (module) · 索引单元 76
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)
- 引用：[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4ed8136a34"></a>L2 | `../../play/shell.js?v=20261230-89` | `sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-887026aa30"></a>L3 | `./boards-games.js?v=20261230-89` | `SLICE` | [`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1) |
| <a id="u-6fe591f869"></a>L4 | `./field.js?v=20261230-89` | `field` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-7a5f24ad08"></a>L5 | `./fx.js?v=20261230-89` | `move, shake` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-93efd75388"></a>L6 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-5f322514a5"></a>L7 | `./things.js?v=20261230-89` | `prop, stack` | [`public/_v024/minigames/pass/expedition/js/things.js`](#f-3644d2a7ff) |
| <a id="u-2ab3a5e2eb"></a>L8 | `./tiles.js?v=20261230-89` | `faceTile` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`playRoom`](#u-8cb9e65093)、[`haulOf`](#u-25b38849e6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7deaaf6b1e"></a>L10 | const | `FLIP` | （待补） |  |
| <a id="u-67e1750a6e"></a>L11 | const | `POP` | （待补） |  |
| <a id="u-ef7d7de0b8"></a>L12 | const | `RATTLE` | （待补） |  |
| <a id="u-356452410a"></a>L14 | 函数 | `cellOf(box, index)` | （待补） | ← [`flash`](#u-f2dfdafd56) [`openCrate`](#u-bea23a8c92) [`PLAYS.flip`](#u-2cc259ad50) [`PLAYS.match`](#u-84626d536d) [`PLAYS.lift`](#u-61dce3811a) [`PLAYS.shoot`](#u-39ad855e11) |
| <a id="u-f2dfdafd56"></a>L17–31 | 函数 | `flash(box, slots, faces)` | （待补） | → [`cellOf`](#u-356452410a) [`stack`](#u-725ad40630) [`faceTile`](#u-4363129d0f) [`move`](#u-75686fde60)<br>← [`PLAYS.miss`](#u-89a6a5c2b0) |
| <a id="u-785c7d020e"></a>L18–30 | 回调 | ↳ `slots.forEach(fn) callback(slot, order)` | （待补） |  |
| <a id="u-fa81a9aa8d"></a>L26–29 | 回调 | 　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-dd016b0c4b"></a>L33–41 | 函数 | `boom(box)` | （待补） | → [`shake`](#u-b9cf762ab7) [`prop`](#u-5805246069) [`move`](#u-75686fde60)<br>← [`PLAYS.cut`](#u-93514c41b7) |
| <a id="u-c28cc0ae5f"></a>L40 | 函数 | ↳ `then()` | ⚠️（代码已改，这段说明待核对）碎片飞完后移除。 |  |
| <a id="u-96cf808fd9"></a>L44–54 | 函数 | `shards(cell, tone = '#b98146')` | （待补） | → [`move`](#u-75686fde60)<br>← [`openCrate`](#u-bea23a8c92) [`PLAYS.shoot`](#u-39ad855e11) |
| <a id="u-54636e12ff"></a>L52 | 函数 | ↳ `then()` | （待补） |  |
| <a id="u-bea23a8c92"></a>L57–66 | 函数 | `openCrate(box, before, board)` | （待补） | → [`cellOf`](#u-356452410a) [`move`](#u-75686fde60) [`shards`](#u-96cf808fd9)<br>← [`playRoom`](#u-8cb9e65093) |
| <a id="u-d2eca690be"></a>L58 | 回调 | ↳ `board.boxes.findIndex(fn) callback({ open }, at)` | （内联小回调） |  |
| <a id="u-a7ae260d40"></a>L62–65 | 回调 | ↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-029fa4590c"></a>L69–81 | 函数 | `bids(box, events)` | （待补） | → [`move`](#u-75686fde60) [`pulse`](#u-1f802bb0ca)<br>← [`playRoom`](#u-8cb9e65093) |
| <a id="u-700d61f565"></a>L70 | 回调 | ↳ `events.filter(fn) callback({ what })` | （内联小回调） |  |
| <a id="u-140022fd59"></a>L72–79 | 回调 | ↳ `list.forEach(fn) callback({ who, price }, order)` | （待补） |  |
| <a id="u-fb7f2f31ee"></a>L73 | 回调 | 　↳ `nodes.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f3b0426ad4"></a>L84–95 | 函数 | `gavel(box)` | （待补） | → [`prop`](#u-5805246069) [`move`](#u-75686fde60) [`shake`](#u-b9cf762ab7) |
| <a id="u-e6ff916e33"></a>L90 | 函数 | ↳ `then()` | （待补） |  |
| <a id="u-b1934d1fe0"></a>L91–94 | 回调 | ↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-60fb954e3d"></a>L98–103 | 函数 | `shuffle(box)` | （待补） | → [`move`](#u-75686fde60)<br>← [`playRoom`](#u-8cb9e65093) |
| <a id="u-b1387935e1"></a>L102 | 回调 | ↳ `cups.forEach(fn) callback(cup, index)` | （内联小回调） |  |
| <a id="u-ad22dbcb49"></a>L102 | 回调 | 　↳ `ways[index].map(fn) callback(step)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-20816b634b"></a>L105–110 | 函数 | `spin(box, { index })` | （待补） | → [`move`](#u-75686fde60) |
| <a id="u-1f802bb0ca"></a>L112–114 | 函数 | `pulse(box, selector, frames = POP)` | （待补） | → [`move`](#u-75686fde60)<br>← [`bids`](#u-029fa4590c) [`door`](#u-45ec117d8d) [`PLAYS.found`](#u-0b1093f596) [`PLAYS.erase`](#u-c5ea72f6bd) [`PLAYS.pass`](#u-a2c5efadf4) [`PLAYS.draw`](#u-44f5dbcdc8) …+9 |
| <a id="u-45ec117d8d"></a>L117–126 | 函数 | `door(box, { index, result })` | （待补） | → [`move`](#u-75686fde60) [`shake`](#u-b9cf762ab7) [`pulse`](#u-1f802bb0ca) |
| <a id="u-54bc3ed24e"></a>L123 | 函数 | ↳ `then()` | （待补） |  |
| <a id="u-e0dbee15ef"></a>L128–191 | const | `PLAYS` 键：`flip` `match` `miss` `boom` `spin` `found` `erase` `pass` `sold` `lift` `hand` `draw` … | （待补） |  |
| <a id="u-2cc259ad50"></a>L129 | 函数 | ↳ `PLAYS.flip(box, { index })` | （待补） | → [`cellOf`](#u-356452410a) [`move`](#u-75686fde60) |
| <a id="u-84626d536d"></a>L130–133 | 函数 | ↳ `PLAYS.match(box, { slots })` | （待补） | → [`cellOf`](#u-356452410a) [`move`](#u-75686fde60) |
| <a id="u-89a6a5c2b0"></a>L134–136 | 函数 | ↳ `PLAYS.miss(box, { slots, face }, before)` | （待补） | → [`flash`](#u-f2dfdafd56) |
| <a id="u-0b1093f596"></a>L139 | 函数 | ↳ `PLAYS.found(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-c5ea72f6bd"></a>L140 | 函数 | ↳ `PLAYS.erase(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-a2c5efadf4"></a>L141 | 函数 | ↳ `PLAYS.pass(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-61dce3811a"></a>L143 | 函数 | ↳ `PLAYS.lift(box, { index })` | （待补） | → [`cellOf`](#u-356452410a) [`move`](#u-75686fde60) |
| <a id="u-71e5298d72"></a>L144–149 | 函数 | ↳ `PLAYS.hand(box)` | （待补） | → [`move`](#u-75686fde60) [`slam`](#u-a8c56418c5) |
| <a id="u-a8c56418c5"></a>L146 | 函数 | 　↳ `slam(far)` | （待补） | ← [`PLAYS.hand`](#u-71e5298d72) |
| <a id="u-44f5dbcdc8"></a>L150–153 | 函数 | ↳ `PLAYS.draw(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-6b273d1698"></a>L154–157 | 函数 | ↳ `PLAYS.guess(box, { exact })` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-39ad855e11"></a>L158–163 | 函数 | ↳ `PLAYS.shoot(box, { index })` | （待补） | → [`cellOf`](#u-356452410a) [`move`](#u-75686fde60) [`shards`](#u-96cf808fd9) |
| <a id="u-93514c41b7"></a>L164–167 | 函数 | ↳ `PLAYS.cut(box, { right })` | （待补） | → [`pulse`](#u-1f802bb0ca) [`boom`](#u-dd016b0c4b) |
| <a id="u-6bdc3b4f98"></a>L168–173 | 函数 | ↳ `PLAYS.punch(box)` | （待补） | → [`move`](#u-75686fde60) [`shake`](#u-b9cf762ab7) |
| <a id="u-54aec44cf6"></a>L174 | 函数 | ↳ `PLAYS.ring(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-5b9cd7c799"></a>L175–177 | 函数 | ↳ `PLAYS.swing(box, { cells })` | （待补） | → [`move`](#u-75686fde60) |
| <a id="u-e56632f7e6"></a>L178 | 函数 | ↳ `PLAYS.water(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-e3423bbd7e"></a>L180 | 函数 | ↳ `PLAYS.step(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-9eb9815bbf"></a>L181 | 函数 | ↳ `PLAYS.transform(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-a4e9540b2d"></a>L182–187 | 函数 | ↳ `PLAYS.fuse(box)` | （待补） | → [`shake`](#u-b9cf762ab7) |
| <a id="u-04cde202dd"></a>L183–186 | 回调 | 　↳ `[0, 180, 360].forEach(fn) callback(wait)` | （待补） |  |
| <a id="u-9c5c153756"></a>L183–186 | 回调 | 　　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cae788497e"></a>L188 | 函数 | ↳ `PLAYS.lost(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-0bad6f7e36"></a>L189 | 函数 | ↳ `PLAYS.page(box)` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-95bab116de"></a>L190 | 函数 | ↳ `PLAYS.trade(box, { index })` | （待补） | → [`pulse`](#u-1f802bb0ca) |
| <a id="u-8cb9e65093"></a>L193–199 | 函数 | `playRoom(box, events, before, { kind, board })` | （待补） | → [`bids`](#u-029fa4590c) [`openCrate`](#u-bea23a8c92) [`shuffle`](#u-60fb954e3d)<br>← [`showEvent`](#u-d858699e2b) |
| <a id="u-2804b84b4d"></a>L194 | 回调 | ↳ `events.filter(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-a043d76141"></a>L196 | 回调 | ↳ `told.some(fn) callback({ what })` | （内联小回调） |  |
| <a id="u-25b38849e6"></a>L202–221 | 函数 | `haulOf(events, run)` | （待补） | → [`signed`](#u-973c2cec48)<br>← [`showEvent`](#u-d858699e2b) |
| <a id="u-e76a8d07dc"></a>L203 | 回调 | ↳ `events.filter(fn) callback(event)` | （内联小回调） |  |
| <a id="u-30aa56d954"></a>L205 | 回调 | ↳ `told.filter(fn) callback({ what })` | （内联小回调） |  |
| <a id="u-13df2b1edd"></a>L206 | 回调 | ↳ `mine.flatMap(fn) callback({ face, faces: list })` | （内联小回调） |  |
| <a id="u-973c2cec48"></a>L207 | 函数 | ↳ `signed(n)` | （待补） | ← [`haulOf`](#u-25b38849e6) |
| <a id="u-d7067839fb"></a>L208–219 | 回调 | ↳ `events.flatMap(fn) callback(event)` | ⚠️（代码已改，这段说明待核对）把一条事件写成结果文字，与结果无关的跳过。 |  |
| <a id="u-c9e3166d8b"></a>L212 | 回调 | 　↳ `run.deck.find(fn) callback(card)` | （内联小回调） |  |
| <a id="u-4bd909d8b8"></a>L215 | 回调 | 　↳ `run.relics.find(fn) callback(relic)` | （内联小回调） |  |
| <a id="u-850e7a1ac8"></a>L216 | 回调 | 　↳ `run.chips.find(fn) callback(chip)` | （内联小回调） |  |
| <a id="u-add7c64312"></a>L217 | 回调 | 　↳ `run.deck.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0c598866da"></a>L220 | 回调 | ↳ `faces.filter(fn) callback(face)` | （内联小回调） |  |
| <a id="u-275c80bb51"></a>L220 | 回调 | 　↳ `extra.some(fn) callback(other)` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/expedition/js/event.js` <a id="f-9ccd48085e"></a>

> （小结待补）

- 类型 js · 187 行 · 8,890 字节 · blob `bcea739b41` · 解析：acorn (module) · 索引单元 54
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)
- 引用：[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/moments.js`](#f-6a69296bef)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e192868e5b"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, isStill, sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-b624e2c103"></a>L3 | `./boards.js?v=20261230-89` | `boardOf, isShow` | [`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f) |
| <a id="u-c8713bb0f8"></a>L4 | `./event-fx.js?v=20261230-89` | `playRoom, haulOf` | [`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e) |
| <a id="u-13b6224ebf"></a>L5 | `./minis.js?v=20261230-89` | `clearMinis, showMinis, showPet` | [`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4) |
| <a id="u-083e1e21f3"></a>L6 | `./moments.js?v=20261230-89` | `playMoment` | [`public/_v024/minigames/pass/expedition/js/moments.js`](#f-6a69296bef) |
| <a id="u-e71ecf8ec0"></a>L7 | `./ops.js?v=20261230-89` | `idTone` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |
| <a id="u-63f33e9063"></a>L8 | `./scenes.js?v=20261230-89` | `setHtml` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55) |
| <a id="u-6684a3492a"></a>L9 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-6b85d1f059"></a>L10 | `./tales.js?v=20261230-89` | `taleOf` | [`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53) |
| <a id="u-6ddd68db5f"></a>L11 | `./tales-kit.js?v=20261230-89` | `spotIn` | [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f) |
| <a id="u-4fbd66ec1d"></a>L12 | `./tiles.js?v=20261230-89` | `faceTile` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |
| <a id="u-89e985a7d9"></a>L13 | `./views.js?v=20261230-89` | `pickCards, pickThing` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`showEvent`](#u-d858699e2b)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-76695be2d3"></a>L15 | const | `stage` | ⚠️（代码已改，这段说明待核对）页面主区域。 |  |
| <a id="u-8b6d42376a"></a>L16 | 函数 | `send()` | ⚠️（代码已改，这段说明待核对）发动作的函数，打开页面时设定。 | ← [`choose`](#u-e7b842330f) |
| <a id="u-e10832b317"></a>L18 | let | `dial` | （待补） |  |
| <a id="u-fa28ae5d62"></a>L20 | let | `before` | （待补） |  |
| <a id="u-426a0d54cc"></a>L23 | let | `marks` | （待补） |  |
| <a id="u-fa9ddaafe9"></a>L24 | let | `sent` 键：`cards` `spots` `choice` | （待补） |  |
| <a id="u-a8db64f9a9"></a>L26 | 函数 | `room()` | （待补） | ← [`optionOf`](#u-7741127046) [`stockOf`](#u-4e2739f28b) [`choose`](#u-e7b842330f) [`turnDial`](#u-ef2acd5d74) [`mark`](#u-95cdfc873e) [`playTale`](#u-c13fc7f7f1) …+1 |
| <a id="u-7741127046"></a>L27 | 函数 | `optionOf(id)` | （待补） | → [`room`](#u-a8db64f9a9)<br>← [`choose`](#u-e7b842330f) [`turnDial`](#u-ef2acd5d74) |
| <a id="u-4fff77266a"></a>L27 | 回调 | ↳ `room().options.find(fn) callback(option)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-149d7c2057"></a>L29 | 注释 | `---------- 画面 ----------` |  |  |
| <a id="u-82c8c3779c"></a>L32 | const | `SIDE` | （待补） |  |
| <a id="u-ae23780b5c"></a>L33 | 函数 | `layoutOf(event)` | （待补） | → [`isShow`](#u-cc8fb71d40)<br>← [`showEvent`](#u-d858699e2b) |
| <a id="u-627681ba6f"></a>L35 | 函数 | `sceneHtml({ id, who, name, kind })` | （待补） | → [`setHtml`](#u-70530a1d12) [`idTone`](#u-a60fe1076d)<br>← [`pageHtml`](#u-a045c96b15) |
| <a id="u-17b2554e59"></a>L38–39 | 函数 | `effect(text)` | ⚠️（代码已改，这段说明待核对）选项里一条效果的 HTML，好坏用不同颜色。 |  |
| <a id="u-a6a601fe7a"></a>L41–44 | 函数 | `optionHtml({ id, label, effects, hint, locked })` | ⚠️（代码已改，这段说明待核对）际遇的一个选项：名字、效果或两种结果的概率，不满足条件时不能点。 |  |
| <a id="u-630072f1aa"></a>L47 | 函数 | `onBoard(html, id)` | （待补） | ← [`pageHtml`](#u-a045c96b15) |
| <a id="u-a045c96b15"></a>L49–60 | 函数 | `pageHtml(event, haul)` | （待补） | → [`taleOf`](#u-1ca6626fe8) [`boardOf`](#u-4d24bea6e2) [`onBoard`](#u-630072f1aa) [`faceTile`](#u-4363129d0f) [`sceneHtml`](#u-627681ba6f)<br>← [`showEvent`](#u-d858699e2b) |
| <a id="u-165ab51242"></a>L53 | 回调 | ↳ `options.filter(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-c347cc410c"></a>L56 | 回调 | ↳ `haul.map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-ff38001062"></a>L62 | 注释 | `---------- 点击 ----------` |  |  |
| <a id="u-4e2739f28b"></a>L65–68 | 函数 | `stockOf(id)` | （待补） | → [`room`](#u-a8db64f9a9)<br>← [`choose`](#u-e7b842330f) |
| <a id="u-e7b842330f"></a>L70–98 | 函数 | `async choose(id, slot)` | ⚠️（代码已改，这段说明待核对）选牌时点一张：选中或取消，点回原牌就放弃，选够了就出牌。 | → [`optionOf`](#u-7741127046) [`stockOf`](#u-4e2739f28b) [`pickThing`](#u-0d49af93cc) [`taleOf`](#u-1ca6626fe8) [`room`](#u-a8db64f9a9) [`spotIn`](#u-7e7f8b7fc9) …+2<br>← [`turnDial`](#u-ef2acd5d74) [`stage.addEventListener('click')`](#u-d4471a8d02) |
| <a id="u-5a910aded9"></a>L77 | 回调 | ↳ `option.slots.map(fn) callback(index)` | （内联小回调） |  |
| <a id="u-34f679d50b"></a>L87 | 回调 | ↳ `marks.map(fn) callback(uid)` | （内联小回调） |  |
| <a id="u-1ac1666d22"></a>L87 | 回调 | 　↳ `game.run.deck.find(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4dfb6ab4b9"></a>L88 | 回调 | ↳ `marks.map(fn) callback(uid)` | （内联小回调） |  |
| <a id="u-5797f08366"></a>L91 | 回调 | ↳ `game.run.deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-6654c72ded"></a>L93 | 回调 | ↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-ef2acd5d74"></a>L101–114 | 函数 | `turnDial({ dial: symbol, undo })` | （待补） | → [`room`](#u-a8db64f9a9) [`optionOf`](#u-7741127046) [`choose`](#u-e7b842330f) [`boardOf`](#u-4d24bea6e2)<br>← [`stage.addEventListener('click')`](#u-d4471a8d02) |
| <a id="u-d6f94f9293"></a>L103 | 回调 | ↳ `dial.filter(fn) callback(_, index)` | （内联小回调） |  |
| <a id="u-b49fd6e46a"></a>L106 | 回调 | ↳ `dial.reduce(fn) callback(sum, digit)` | （内联小回调） |  |
| <a id="u-95cdfc873e"></a>L117–125 | 函数 | `mark(node)` | （待补） | → [`room`](#u-a8db64f9a9) [`taleOf`](#u-1ca6626fe8)<br>← [`stage.addEventListener('click')`](#u-d4471a8d02) |
| <a id="u-f3f575b0e5"></a>L118 | 回调 | ↳ `room().options.find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-3caaf04d4b"></a>L120 | 回调 | ↳ `marks.filter(fn) callback(other)` | （内联小回调） |  |
| <a id="u-07efa27e1e"></a>L124 | 回调 | ↳ `marks.map(fn) callback(one)` | （内联小回调） |  |
| <a id="u-0538f8af87"></a>L124 | 回调 | 　↳ `game.run.deck.find(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c13fc7f7f1"></a>L128–134 | 函数 | `playTale(tale, events, haul)` | （待补） | → [`room`](#u-a8db64f9a9) [`playMoment`](#u-4c9b285580) [`isStill`](#u-80e9b8f3e6)<br>← [`showEvent`](#u-d858699e2b) |
| <a id="u-2e8ce6cb14"></a>L133 | 回调 | ↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-d4471a8d02"></a>L136–148 | 语句 | `stage.addEventListener('click')` | （待补） | → [`mark`](#u-95cdfc873e) [`turnDial`](#u-ef2acd5d74) [`choose`](#u-e7b842330f) |
| <a id="u-f90a035efa"></a>L136–148 | 回调 | ↳ `stage.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ddec91617e"></a>L151–156 | 函数 | `showCrowd()` | （待补） | → [`showMinis`](#u-3a1438ed6d)<br>← [`showEvent`](#u-d858699e2b) |
| <a id="u-d858699e2b"></a>L159–187 | 函数 | `showEvent(act, { fresh, events })` | （待补） | → [`haulOf`](#u-25b38849e6) [`clearMinis`](#u-6b24baee1b) [`pageHtml`](#u-a045c96b15) [`room`](#u-a8db64f9a9) [`taleOf`](#u-1ca6626fe8) [`layoutOf`](#u-ae23780b5c) …+6<br>← [`showRoom`](#u-558bf20f16) |

### `public/_v024/minigames/pass/expedition/js/explain.js` <a id="f-06758d865a"></a>

> （小结待补）

- 类型 js · 43 行 · 2,179 字节 · blob `20c67606c0` · 解析：acorn (module) · 索引单元 13
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)
- 引用：[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tip.js`](#f-70e8b73f99)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-c1804ac078"></a>L2 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-dfe3be4102"></a>L3 | `./foe.js?v=20261230-89` | `statusName` | [`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca) |
| <a id="u-788c21b5d1"></a>L4 | `./store.js?v=20261230-89` | `getGuide` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-b4e6329085"></a>L5 | `./tip.js?v=20261230-89` | `showTip` | [`public/_v024/minigames/pass/expedition/js/tip.js`](#f-70e8b73f99) |

**导出**：[`createExplain`](#u-4ce9f77c6a)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4ce9f77c6a"></a>L7–43 | 函数 | `createExplain({ battle, foes, gauges })` | （待补） | ← [`createScene`](#u-11bf947dca) |
| <a id="u-6214c85aba"></a>L9–15 | 函数 | ↳ `special(id, foe)` | （待补） | → [`icon`](#u-405ab1e4a6)<br>← [`status`](#u-f935285082) |
| <a id="u-60f00ec086"></a>L10 | 回调 | 　↳ `battle().auras.filter(fn) callback({ owner })` | （内联小回调） |  |
| <a id="u-07e603f9ea"></a>L10 | 回调 | 　↳ `battle().auras.filter(({ owner }) => !owner).map(fn) callba…(aura)` | （内联小回调） |  |
| <a id="u-d878ac74b7"></a>L12 | 回调 | 　↳ `foe.state.bombs.map(fn) callback({ n, left })` | （内联小回调） |  |
| <a id="u-f935285082"></a>L18–30 | 函数 | ↳ `async status(node)` | （待补） | → [`special`](#u-6214c85aba) [`showTip`](#u-80fd681764) [`getGuide`](#u-4e8ccdd847) [`statusName`](#u-fa99669ab9) [`icon`](#u-405ab1e4a6) |
| <a id="u-d9b1080a9b"></a>L27 | 回调 | 　↳ `statuses.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-0a1f6764e3"></a>L28 | 回调 | 　↳ `battle().enemies.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d2c9fd0f3a"></a>L33–41 | 函数 | ↳ `mine(target)` | （待补） | → [`showTip`](#u-80fd681764) |

### `public/_v024/minigames/pass/expedition/js/field-art.js` <a id="f-bcac4ff385"></a>

> （小结待补）

- 类型 js · 16 行 · 853 字节 · blob `772095ade0` · 解析：acorn (module) · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/expedition/css/battle.css`](05-frontend-css.md#f-afced17b5e)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1)
- 引用：[`design/scenes/fields.json`](07-design-data.md#f-6bc40b46e2)

**导出**：[`fieldOf`](#u-ba97255444)、[`fieldUrl`](#u-fd910fd450)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-91c13c6f2f"></a>L5 | const | `FIELDS` | （待补） |  |
| <a id="u-648aa758e0"></a>L8 | const | `BOSSES` | ⚠️（代码已改，这段说明待核对）三层首领的立绘 key 和名字，按层排列。 |  |
| <a id="u-ba97255444"></a>L11–14 | 函数 | `fieldOf({ act, floor = 0, foes = [] })` | （待补） | ← [`createScene`](#u-11bf947dca) [`test('作战背景：每层两张轮换，每位首领一张，不超过 120 KB')`](10-deploy-meta.md#u-4810b5c3e5) |
| <a id="u-83cc08730b"></a>L12 | 回调 | ↳ `foes.find(fn) callback(id)` | （内联小回调） |  |
| <a id="u-fd910fd450"></a>L16 | 函数 | `fieldUrl(name)` | （待补） | ← [`createScene`](#u-11bf947dca) |

### `public/_v024/minigames/pass/expedition/js/field.js` <a id="f-c46de08d39"></a>

> （小结待补）

- 类型 js · 115 行 · 4,867 字节 · blob `ac5595a3fb` · 解析：acorn (module) · 索引单元 32
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/coach.js`](#f-30b7069384)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/hand.js`](#f-6d7bdca0c9)、[`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tip.js`](#f-70e8b73f99)、[`test/expedition-field.test.mjs`](10-deploy-meta.md#f-a294dda721)、[`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d)
- 引用：[`public/_v024/minigames/pass/play/host.js`](#f-d538705158)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b0f709de0a"></a>L4 | `../../play/host.js?v=20261230-89` | `host` | [`public/_v024/minigames/pass/play/host.js`](#f-d538705158) |

**导出**：[`planField`](#u-817d737927)、[`pointIn`](#u-f6a24d3072)、[`boxIn`](#u-4a23dec05a)、[`edgesIn`](#u-9744af7344)、[`field`](#u-5100ad0eb3)、[`pointOf`](#u-14ec7ad659)、[`boxOf`](#u-d5b2db9e6e)、[`onField`](#u-94c1e1c0e7)、[`setField`](#u-d504d96c21)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8494e178fe"></a>L6 | const | `DESIGN` 键：`width` `height` | （待补） |  |
| <a id="u-59e3d4a1e2"></a>L8 | const | `SQUAREST` | （待补） |  |
| <a id="u-f826a569f3"></a>L10 | const | `ROOMY` | （待补） |  |
| <a id="u-7a51dfc7aa"></a>L12 | const | `GROWTH` | （待补） |  |
| <a id="u-817d737927"></a>L15–22 | 函数 | `planField({ width, height, touch })` | （待补） | ← [`apply`](#u-925161d03f) [`phone`](10-deploy-meta.md#u-e38cd6511c) [`test('竖着拿的触屏才转，长边变成宽')`](10-deploy-meta.md#u-b366bba851) [`test('真的转过手机以后，场地大小和竖着拿时一样，画面不用重排')`](10-deploy-meta.md#u-5a6e4a05d2) [`test('点和矩形换到场地里，再画回屏幕还在原处')`](10-deploy-meta.md#u-db7553d073) [`test('刘海在屏幕顶上，转过来就是场地左边')`](10-deploy-meta.md#u-03559160d4) …+2 |
| <a id="u-f6a24d3072"></a>L25 | 函数 | `pointIn(plan, x, y)` | （待补） | ← [`boxIn`](#u-4a23dec05a) [`pointOf`](#u-14ec7ad659) [`test('点和矩形换到场地里，再画回屏幕还在原处')`](10-deploy-meta.md#u-db7553d073) [`test('转过来：手指往屏幕下划是场地里往右，往左划是往下')`](10-deploy-meta.md#u-2e09bf5b78) |
| <a id="u-4a23dec05a"></a>L28–32 | 函数 | `boxIn(plan, { left, top, width, height })` | （待补） | → [`pointIn`](#u-f6a24d3072)<br>← [`boxOf`](#u-d5b2db9e6e) [`test('点和矩形换到场地里，再画回屏幕还在原处')`](10-deploy-meta.md#u-db7553d073) |
| <a id="u-9744af7344"></a>L35–36 | 函数 | `edgesIn(plan, { top, right, bottom, left })` | （待补） | ← [`apply`](#u-925161d03f) [`test('刘海在屏幕顶上，转过来就是场地左边')`](10-deploy-meta.md#u-03559160d4) |
| <a id="u-85c66f5a52"></a>L38 | const | `SIDES` | （待补） |  |
| <a id="u-b81f9ca1e9"></a>L39 | const | `NO_EDGES` | （待补） |  |
| <a id="u-7ecb136632"></a>L39 | 回调 | ↳ `SIDES.map(fn) callback(side)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1ce66cf2be"></a>L40 | const | `flat` 键：`turned` `width` `height` `top` `screen` `rem` | （待补） |  |
| <a id="u-b6ad835395"></a>L41 | const | `watchers` | （待补） |  |
| <a id="u-83fabf238e"></a>L42 | let | `plan` | （待补） |  |
| <a id="u-b959b89601"></a>L43 | let | `on` | （待补） |  |
| <a id="u-5100ad0eb3"></a>L46–60 | const | `field` 键：`width` `height` `unit` `turned` | （待补） |  |
| <a id="u-106303f4b2"></a>L47–49 | 函数 | ↳ `field.width()` | （待补） |  |
| <a id="u-2192cc8311"></a>L50–52 | 函数 | ↳ `field.height()` | （待补） |  |
| <a id="u-6f445fd245"></a>L54–56 | 函数 | ↳ `field.unit()` | （待补） |  |
| <a id="u-66e488bca1"></a>L57–59 | 函数 | ↳ `field.turned()` | （待补） |  |
| <a id="u-14ec7ad659"></a>L61 | 函数 | `pointOf(event)` | （待补） | → [`pointIn`](#u-f6a24d3072)<br>← [`click`](#u-eb8ccb4a1c) [`down`](#u-627062bd94) [`slide`](#u-28f59e8c7b) [`up`](#u-11e12d17bd) [`stage.addEventListener('pointerdown')`](#u-61948fbdc5) [`window.addEventListener('pointermove')`](#u-536b0530e9) |
| <a id="u-d5b2db9e6e"></a>L62 | 函数 | `boxOf(el)` | （待补） | → [`boxIn`](#u-4a23dec05a)<br>← [`board.badge`](#u-e02a541b58) [`measure`](#u-88c06d1052) [`show`](#u-93841b0a03) [`centerOf`](#u-5dd0ad7a34) [`measure`](#u-efc9b21f94) [`showMinis`](#u-3a1438ed6d) …+5 |
| <a id="u-94c1e1c0e7"></a>L65–68 | 函数 | `onField(run)` | （待补） | ← [`createCast`](#u-a5212cd06c) [`onField(forgetSpots)`](#u-7327980136) [`createHand`](#u-5168237f8c) |
| <a id="u-61d6143990"></a>L67 | 回调 | ↳ `(returned fn)()` | （内联小回调） |  |
| <a id="u-925161d03f"></a>L70–92 | 函数 | `apply()` | （待补） | → [`planField`](#u-817d737927) [`edgesIn`](#u-9744af7344)<br>← [`setField`](#u-d504d96c21) [`if (globalThis.window)`](#u-75a5fa08a0) |
| <a id="u-2d00b20f44"></a>L95–99 | 函数 | `lock()` | （待补） | ← [`setField`](#u-d504d96c21) |
| <a id="u-88f6aa0a5d"></a>L97 | 回调 | ↳ `screen.orientation.lock('landscape').catch(fn) callback()` | （内联小回调） |  |
| <a id="u-9df6719851"></a>L100–104 | 函数 | `unlock()` | （待补） | ← [`setField`](#u-d504d96c21) |
| <a id="u-d504d96c21"></a>L107–113 | 函数 | `setField(next)` | （待补） | → [`lock`](#u-2d00b20f44) [`unlock`](#u-9df6719851) [`apply`](#u-925161d03f)<br>← [`enter`](#u-c3dc1eeb84) |
| <a id="u-75a5fa08a0"></a>L115 | 语句 | `if (globalThis.window)` | （待补） | → [`apply`](#u-925161d03f) |
| <a id="u-f61ccbd1ca"></a>L115 | 回调 | ↳ `window.addEventListener('resize') callback()` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/expedition/js/foe.js` <a id="f-170b240aca"></a>

> ⚠️（代码已改，这段说明待核对）一名敌人：立绘、血条、意图、状态和它的全部动画。

- 类型 js · 148 行 · 7,349 字节 · blob `0970a77ca8` · 解析：acorn (module) · 索引单元 39
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/explain.js`](#f-06758d865a)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/words.js`](#f-18ee88e9f8)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ebf1ff6782"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-77d84c89da"></a>L3 | `./art.js?v=20261230-89` | `faceOf` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-7995fed701"></a>L4 | `./fx.js?v=20261230-89` | `banner, burst, move, pop` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-096784b176"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-65769e7e16"></a>L6 | `./words.js?v=20261230-89` | `STATUS_NAMES` | [`public/_v024/minigames/pass/expedition/js/words.js`](#f-18ee88e9f8) |

**导出**：[`intentText`](#u-d3f27f8b84)、[`statusHtml`](#u-6b0fc9903d)、[`barHtml`](#u-a8edc80343)、[`paintBar`](#u-5d6701b27c)、[`createFoe`](#u-ec4a4432a1)、[`foeLines`](#u-37faa4e5ce)、[`statusName`](#u-fa99669ab9)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3e123c283f"></a>L8 | const | `INTENT_ICON` 键：`attack` `block` `heal` `noise` `bound` | 意图种类对应的图标。 |  |
| <a id="u-d2ad164b8e"></a>L10 | 函数 | `iconOf(part)` | 意图里一项对应的图标，头顶和说明气泡共用。 | → [`icon`](#u-405ab1e4a6)<br>← [`intentHtml`](#u-5106c943b6) [`foeLines`](#u-37faa4e5ce) |
| <a id="u-5106c943b6"></a>L13–22 | 函数 | `intentHtml(intent)` | 敌人头顶的意图：攻击写数值和次数，其余写图标和数字。 | → [`icon`](#u-405ab1e4a6) [`iconOf`](#u-d2ad164b8e)<br>← [`foe.intent`](#u-8e22fda218) |
| <a id="u-8769a653cf"></a>L15–21 | 回调 | ↳ `intent.parts.map(fn) callback(part)` | 把意图里的一项变成 HTML。 |  |
| <a id="u-d3f27f8b84"></a>L25–37 | 函数 | `intentText(intent)` | 意图的完整文字，用在说明气泡里。 | ← [`foeLines`](#u-37faa4e5ce) |
| <a id="u-d47c9327fa"></a>L27 | 函数 | ↳ `all(part)` | 作用于全体时加上“全体”。 | ← [`block`](#u-7edac4f94e) [`heal`](#u-e41b920e22) [`buff`](#u-e8ecaff6d5) |
| <a id="u-85a66e4a64"></a>L28–36 | 回调 | ↳ `intent.parts.map(fn) callback(part)` | 把意图里的一项写成文字。 |  |
| <a id="u-597b6afc29"></a>L29 | 函数 | 　↳ `attack()` | 攻击：数值和次数。 |  |
| <a id="u-7edac4f94e"></a>L30 | 函数 | 　↳ `block()` | 护盾：加多少。 | → [`all`](#u-d47c9327fa) |
| <a id="u-e41b920e22"></a>L31 | 函数 | 　↳ `heal()` | 写回复类意图：回复多少生命，作用于全体时写明。 | → [`all`](#u-d47c9327fa) |
| <a id="u-e8ecaff6d5"></a>L32 | 函数 | 　↳ `buff()` | 给敌方自己加的状态。 | → [`all`](#u-d47c9327fa) |
| <a id="u-f43db1ada1"></a>L33 | 函数 | 　↳ `debuff()` | 给我方加的状态。 |  |
| <a id="u-42f2f4f495"></a>L34 | 函数 | 　↳ `noise()` | 塞入几张杂音。 |  |
| <a id="u-30b83f86d2"></a>L35 | 函数 | 　↳ `bound()` | 被束缚，这次不行动。 |  |
| <a id="u-6b0fc9903d"></a>L40–42 | 函数 | `statusHtml(statuses, extra = '')` | 一排状态小牌的 HTML，可以在后面接别的。 | → [`icon`](#u-405ab1e4a6)<br>← [`paintMe`](#u-c6f4b8be92) [`foe.paint`](#u-afab2d8e56) |
| <a id="u-a6a243d672"></a>L40–42 | 回调 | ↳ `statuses.map(fn) callback([id, n])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a8edc80343"></a>L45–46 | 函数 | `barHtml()` | ⚠️（代码已改，这段说明待核对）血条和护盾的空壳。 | → [`icon`](#u-405ab1e4a6)<br>← [`FRAME`](#u-307a7ac67f) [`createFoe`](#u-ec4a4432a1) |
| <a id="u-5d6701b27c"></a>L48–56 | 函数 | `paintBar(root, { hp, max, block })` | 更新血条比例、数字和护盾。 | ← [`paintMe`](#u-c6f4b8be92) [`foe.paint`](#u-afab2d8e56) |
| <a id="u-ec4a4432a1"></a>L59–137 | 函数 | `createFoe(data, cast)` | ⚠️（代码已改，这段说明待核对）建一名敌人：元素、残响立绘和它的全部动画方法。 | → [`barHtml`](#u-a8edc80343) [`foe.intent`](#u-8e22fda218) [`foe.paint`](#u-afab2d8e56)<br>← [`addFoe`](#u-a92e84d2f4) |
| <a id="u-c982552727"></a>L68 | 函数 | ↳ `$(selector)` | 在这名敌人里找元素。 | ← [`foe.paint`](#u-afab2d8e56) [`foe.intent`](#u-8e22fda218) [`foe.guess`](#u-eb95b968c1) |
| <a id="u-f8fe641fa7"></a>L71 | 回调 | ↳ `data.statuses.map(fn) callback({ id, n })` | （内联小回调） |  |
| <a id="u-94512a49a7"></a>L77 | 函数 | ↳ `foe.at()` | ⚠️（代码已改，这段说明待核对）特效落点：身体中间偏上。 | ← [`foe.hurt`](#u-725360a0aa) [`foe.word`](#u-29cbf956a7) |
| <a id="u-eec0181ba0"></a>L79–81 | 函数 | ↳ `foe.place({ x, y, tag }, body)` | （待补） |  |
| <a id="u-afab2d8e56"></a>L82–97 | 函数 | ↳ `foe.paint()` | ⚠️（代码已改，这段说明待核对）画血条、状态和被动计数。 | → [`paintBar`](#u-5d6701b27c) [`$`](#u-c982552727) [`icon`](#u-405ab1e4a6) [`statusHtml`](#u-6b0fc9903d)<br>← [`createFoe`](#u-ec4a4432a1) |
| <a id="u-71d6be05e0"></a>L92 | 回调 | 　↳ `state.bombs.map(fn) callback({ n, left })` | （内联小回调） |  |
| <a id="u-fa5982aa31"></a>L95 | 回调 | 　↳ `[...state.status].filter(fn) callback([, n])` | （内联小回调） |  |
| <a id="u-8e22fda218"></a>L98–105 | 函数 | ↳ `foe.intent(intent)` | 换头顶的意图，变了才重画并弹一下。 | → [`intentHtml`](#u-5106c943b6) [`$`](#u-c982552727) [`move`](#u-75686fde60)<br>← [`createFoe`](#u-ec4a4432a1) [`foe.die`](#u-c4951c157f) |
| <a id="u-eb95b968c1"></a>L107–113 | 函数 | ↳ `foe.guess(hit)` | 预告会掉多少血或被击倒，传空就清掉。 | → [`$`](#u-c982552727)<br>← [`foe.die`](#u-c4951c157f) |
| <a id="u-725360a0aa"></a>L114–117 | 函数 | ↳ `foe.hurt(kind = 'hit')` | ⚠️（代码已改，这段说明待核对）受击：爆点、晃动、白影一闪。 | → [`burst`](#u-d49282b91d) [`foe.at`](#u-94512a49a7) |
| <a id="u-099ed93aef"></a>L118–122 | 函数 | ↳ `foe.phase({ phase, name, line })` | ⚠️（代码已改，这段说明待核对）换阶段：换成更烫的颜色并放横幅，返回要停多久。 | → [`banner`](#u-041055ce55) [`faceOf`](#u-7679470de3) |
| <a id="u-c4951c157f"></a>L123–129 | 函数 | ↳ `foe.die()` | ⚠️（代码已改，这段说明待核对）倒下：清掉意图和预告，碎散消失；只执行一次。 | → [`foe.intent`](#u-8e22fda218) [`foe.guess`](#u-eb95b968c1) |
| <a id="u-29cbf956a7"></a>L130 | 函数 | ↳ `foe.word(text)` | 在敌人身上跳出一个词。 | → [`pop`](#u-2a3ba7b3f2) [`foe.at`](#u-94512a49a7) |
| <a id="u-37faa4e5ce"></a>L140–146 | 函数 | `foeLines({ data, state })` | ⚠️（代码已改，这段说明待核对）点敌人时气泡里的内容：下一步（图标和头顶的一样）、被动等。 | → [`intentText`](#u-d3f27f8b84) [`iconOf`](#u-d2ad164b8e) [`icon`](#u-405ab1e4a6)<br>← [`click`](#u-eb8ccb4a1c) |
| <a id="u-fa99669ab9"></a>L148 | 函数 | `statusName(id)` | 状态的中文名，没有就用代号。 | ← [`status`](#u-f935285082) [`HANDLERS.status`](#u-5ac0afb7a8) |

### `public/_v024/minigames/pass/expedition/js/fx.js` <a id="f-4f91244dc7"></a>

> ⚠️（代码已改，这段说明待核对）战斗特效的零件：动画封装、位置缓存、跳数字、爆点、晃动、飞牌和横幅。

- 类型 js · 147 行 · 6,504 字节 · blob `8971e47cdf` · 解析：acorn (module) · 索引单元 27
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/gauges.js`](#f-9456bd96ab)、[`public/_v024/minigames/pass/expedition/js/hand.js`](#f-6d7bdca0c9)、[`public/_v024/minigames/pass/expedition/js/moments.js`](#f-6a69296bef)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)
- 引用：[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-74a27ef399"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, isStill` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-575e444b2c"></a>L3 | `./field.js?v=20261230-89` | `boxOf, field, onField` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-55403e7bf1"></a>L4 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-8b721a5f19"></a>L5 | `./store.js?v=20261230-89` | `pace` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |

**导出**：[`span`](#u-7e12332b1c)、[`move`](#u-75686fde60)、[`centerOf`](#u-5dd0ad7a34)、[`spotOf`](#u-93f2abb2e7)、[`forgetSpots`](#u-b3bfb41d76)、[`useLayer`](#u-61f0770356)、[`pop`](#u-2a3ba7b3f2)、[`burst`](#u-d49282b91d)、[`shake`](#u-b9cf762ab7)、[`fly`](#u-da0ff4ee14)、[`powerBeat`](#u-005c020566)、[`banner`](#u-041055ce55)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-526aef32cb"></a>L7 | const | `EASE` | 动画的默认缓动曲线。 |  |
| <a id="u-7e12332b1c"></a>L9 | 函数 | `span(ms)` | 动画时长，快速战斗时减半。 | ← [`move`](#u-75686fde60) [`later`](#u-e7954671d3) [`playMoment`](#u-4c9b285580) [`wait`](#u-6983d58d33) |
| <a id="u-75686fde60"></a>L12–20 | 函数 | `move(el, frames, ms, { easing = EASE, then, fill = 'none', delay = 0 } = {})` | 播放一段元素动画；减少动态或元素不在页面上时直接执行收尾。 | → [`isStill`](#u-80e9b8f3e6) [`span`](#u-7e12332b1c)<br>← [`board.paintEnergy`](#u-5d71f8df3b) [`board.badge`](#u-e02a541b58) [`flash`](#u-f2dfdafd56) [`boom`](#u-dd016b0c4b) [`shards`](#u-96cf808fd9) [`openCrate`](#u-bea23a8c92) …+40 |
| <a id="u-5dd0ad7a34"></a>L23–26 | 函数 | `centerOf(el)` | ⚠️（代码已改，这段说明待核对）元素在屏幕上的中心和大小。 | → [`boxOf`](#u-d5b2db9e6e)<br>← [`spotOf`](#u-93f2abb2e7) [`drawAim`](#u-bc23aba46f) [`spot`](#u-dcb6c08af0) |
| <a id="u-1cd07deac4"></a>L28 | let | `spots` | 元素位置的缓存。 |  |
| <a id="u-93f2abb2e7"></a>L30–33 | 函数 | `spotOf(el)` | ⚠️（代码已改，这段说明待核对）取元素位置，量过一次就用缓存，返回副本。 | → [`centerOf`](#u-5dd0ad7a34)<br>← [`throwCard`](#u-770f6ba37e) [`HANDLERS.draw`](#u-3f080c6b7a) [`HANDLERS.discard`](#u-735ad84bcd) [`HANDLERS.exhaust`](#u-c7cd344bd3) [`HANDLERS.create`](#u-6fef953fed) |
| <a id="u-b3bfb41d76"></a>L35–37 | 函数 | `forgetSpots()` | 清空位置缓存，布局变了以后重新量。 | ← [`sync`](#u-ea5bb1a150) |
| <a id="u-7327980136"></a>L38 | 语句 | `onField(forgetSpots)` | （待补） | → [`onField`](#u-94c1e1c0e7) |
| <a id="u-0fb948ab6c"></a>L40 | let | `layer` | 当前的特效层。 |  |
| <a id="u-61f0770356"></a>L42–44 | 函数 | `useLayer(el)` | 指定特效画在哪一层。 | ← [`showRun`](#u-f61e3201b1) [`createScene`](#u-11bf947dca) |
| <a id="u-6737acdb27"></a>L46–54 | 函数 | `spawn(cls, html, { x, y })` | 在特效层的指定位置放一个元素。 | ← [`pop`](#u-2a3ba7b3f2) [`burst`](#u-d49282b91d) [`powerBeat`](#u-005c020566) |
| <a id="u-e7954671d3"></a>L55 | 函数 | `later(el, ms)` | 过一段时间移除元素。 | → [`span`](#u-7e12332b1c)<br>← [`pop`](#u-2a3ba7b3f2) [`burst`](#u-d49282b91d) [`powerBeat`](#u-005c020566) [`banner`](#u-041055ce55) |
| <a id="u-57ad8a98d8"></a>L55 | 回调 | ↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8e00be0d0c"></a>L57 | let | `drift` | 跳数字的错位计数。 |  |
| <a id="u-2a3ba7b3f2"></a>L59–71 | 函数 | `pop(at, text, kind = 'hit')` | ⚠️（代码已改，这段说明待核对）在一处跳出数字或词，连着跳时左右错开。 | → [`spawn`](#u-6737acdb27) [`icon`](#u-405ab1e4a6) [`move`](#u-75686fde60) [`later`](#u-e7954671d3)<br>← [`board.word`](#u-8bb0e012f1) [`foe.word`](#u-29cbf956a7) [`HANDLERS.hit`](#u-3c5e61b993) [`HANDLERS.lose`](#u-f4bf5a4a35) [`HANDLERS.block`](#u-58d107875b) [`HANDLERS.heal`](#u-fdbe6e157c) …+3 |
| <a id="u-d49282b91d"></a>L74–90 | 函数 | `burst(at, kind = 'hit')` | 击中的爆点：星形加斜条；减少动态时不放。 | → [`isStill`](#u-80e9b8f3e6) [`spawn`](#u-6737acdb27) [`move`](#u-75686fde60) [`later`](#u-e7954671d3)<br>← [`board.summoned`](#u-73ce87578b) [`foe.hurt`](#u-725360a0aa) |
| <a id="u-b9cf762ab7"></a>L92–95 | 函数 | `shake(el, size = 8)` | ⚠️（代码已改，这段说明待核对）让元素左右晃一下。 | → [`move`](#u-75686fde60)<br>← [`board.hurt`](#u-2e886eff62) [`boom`](#u-dd016b0c4b) [`gavel`](#u-f3b0426ad4) [`door`](#u-45ec117d8d) [`PLAYS.punch`](#u-6bdc3b4f98) [`PLAYS.fuse`](#u-a4e9540b2d) …+6 |
| <a id="u-bac545e58b"></a>L94 | 回调 | ↳ `[0, -far, far * 0.8, -far * 0.5, far * 0.3, 0].map(fn) call…(x)` | （内联小回调） |  |
| <a id="u-da0ff4ee14"></a>L98–110 | 函数 | `fly(el, from, to, { ms = 260, scale = 0.3, spin = 12, then } = {})` | 让一张牌从一处缩小飞到另一处，到了就移除。 | → [`move`](#u-75686fde60)<br>← [`throwCard`](#u-770f6ba37e) [`remove`](#u-51df410819) |
| <a id="u-4be964e2e2"></a>L102–105 | 函数 | ↳ `done()` | 飞到后移除元素并执行收尾。 |  |
| <a id="u-005c020566"></a>L113–129 | 函数 | `powerBeat({ name, line, owner, art, tone, onSkip }, ms = 1050)` | （待补） | → [`isStill`](#u-80e9b8f3e6) [`banner`](#u-041055ce55) [`spawn`](#u-6737acdb27) [`move`](#u-75686fde60) [`later`](#u-e7954671d3)<br>← [`HANDLERS.play`](#u-6cd7f54f32) |
| <a id="u-024a4819ed"></a>L118–121 | 回调 | ↳ `el.addEventListener('pointerdown') callback()` | （待补） |  |
| <a id="u-041055ce55"></a>L132–147 | 函数 | `banner({ stamp = '', title, line = '', art = '', cls = '' }, ms = 1100)` | 放一条横幅：印章、大字、台词和半身像，返回停留的毫秒数。 | → [`move`](#u-75686fde60) [`later`](#u-e7954671d3)<br>← [`showRun`](#u-f61e3201b1) [`foe.phase`](#u-099ed93aef) [`powerBeat`](#u-005c020566) [`HANDLERS.battle_start`](#u-db928a7630) [`HANDLERS.play`](#u-6cd7f54f32) |

### `public/_v024/minigames/pass/expedition/js/gauges.js` <a id="f-9456bd96ab"></a>

> （小结待补）

- 类型 js · 99 行 · 5,039 字节 · blob `77f7cd6623` · 解析：acorn (module) · 索引单元 39
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-93d65274b6"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-d43237dd0d"></a>L3 | `./art.js?v=20261230-89` | `cardArt` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-7d5ab764b1"></a>L4 | `./fx.js?v=20261230-89` | `move` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-ed8889bcbd"></a>L5 | `./ops.js?v=20261230-89` | `idOf, toneOf` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |

**导出**：[`createGauges`](#u-e9fb60378e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-3df7808827"></a>L8–9 | 函数 | `gaugeHtml({ id, name, n, max })` | （待补） |  |
| <a id="u-7126233fa5"></a>L12 | const | `AURAS` | （待补） |  |
| <a id="u-b13bbc5440"></a>L14–23 | 函数 | `auraHtml(list)` | （待补） | ← [`paint`](#u-4f59389e6e) |
| <a id="u-dba338d333"></a>L20 | 函数 | ↳ `one(same)` | （待补） | → [`cardArt`](#u-f64e9e6c45) |
| <a id="u-f423ffe2f5"></a>L20 | 回调 | 　↳ `same.map(fn) callback({ uid })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-84e97e965a"></a>L22 | 回调 | ↳ `rest.map(fn) callback({ uid })` | （内联小回调） |  |
| <a id="u-e9fb60378e"></a>L25–99 | 函数 | `createGauges({ root, cast, squad })` | （待补） | ← [`createScene`](#u-11bf947dca) |
| <a id="u-2d84352779"></a>L26 | 回调 | ↳ `squad.map(fn) callback(member)` | （内联小回调） |  |
| <a id="u-beaaabc4eb"></a>L31–36 | 函数 | ↳ `place()` | （待补） | ← [`paint`](#u-4f59389e6e) |
| <a id="u-4f59389e6e"></a>L38–49 | 函数 | ↳ `paint()` | （待补） | → [`idOf`](#u-9f39e5502b) [`toneOf`](#u-8823e3a33b) [`auraHtml`](#u-b13bbc5440) [`place`](#u-beaaabc4eb)<br>← [`sync`](#u-e43e27ee4f) [`gain`](#u-da9ea5bd27) [`set`](#u-77ae2097bb) [`ally`](#u-7077785f7f) |
| <a id="u-314e2dfcd4"></a>L39–41 | 回调 | 　↳ `[...codes.keys()].map(fn) callback(id)` | （待补） |  |
| <a id="u-72812d6de4"></a>L40 | 回调 | 　　↳ `gauges.filter(fn) callback({ key })` | （内联小回调） |  |
| <a id="u-12cbf0d5a8"></a>L40 | 回调 | 　　↳ `auras.filter(fn) callback({ owner })` | （内联小回调） |  |
| <a id="u-bff1931abf"></a>L41 | 回调 | 　↳ `[...codes.keys()].map((id) => ({ id, own: gauges.filter(({ …({ own, lasting })` | （内联小回调） |  |
| <a id="u-9b5d58dd15"></a>L42 | 回调 | 　↳ `people.map(fn) callback({ id, own, lasting })` | （内联小回调） |  |
| <a id="u-671e8d8122"></a>L43–45 | 回调 | 　↳ `allies.map(fn) callback({ uid, hp, max_hp: max, level })` | （待补） |  |
| <a id="u-21152c8b3b"></a>L51 | 函数 | ↳ `badge(uid)` | （待补） | ← [`gain`](#u-da9ea5bd27) [`fire`](#u-8fac07f103) |
| <a id="u-b38c41f199"></a>L51 | 回调 | 　↳ `[...root.querySelectorAll('[data-aura]')].find(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e43e27ee4f"></a>L56–62 | 函数 | ↳ `sync(next, lasting = auras)` | （待补） | → [`paint`](#u-4f59389e6e) |
| <a id="u-aeccaeea13"></a>L59 | 回调 | 　↳ `next.gauges.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-04e74f4d37"></a>L60 | 回调 | 　↳ `next.allies.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-da9ea5bd27"></a>L64–70 | 函数 | ↳ `gain(aura)` | （待补） | → [`paint`](#u-4f59389e6e) [`badge`](#u-21152c8b3b) [`move`](#u-75686fde60) |
| <a id="u-f2856bfccc"></a>L65 | 回调 | 　↳ `auras.some(fn) callback({ uid })` | （内联小回调） |  |
| <a id="u-8fac07f103"></a>L71–74 | 函数 | ↳ `fire(uid)` | （待补） | → [`badge`](#u-21152c8b3b) [`move`](#u-75686fde60) |
| <a id="u-b8bc426448"></a>L75 | 函数 | ↳ `auraLines(uids)` | （待补） |  |
| <a id="u-469671220d"></a>L75 | 回调 | 　↳ `auras.filter(fn) callback({ uid })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3e14ba8743"></a>L75 | 回调 | 　↳ `auras.filter(({ uid }) => uids.split(' ').includes(uid)).ma…({ name, text })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-77ae2097bb"></a>L77–84 | 函数 | ↳ `set(id, value)` | ⚠️（代码已改，这段说明待核对）加载立绘并画上去，换阶段时传真换成更烫的颜色。 | → [`paint`](#u-4f59389e6e) [`move`](#u-75686fde60) |
| <a id="u-e55b15f35d"></a>L78 | 回调 | 　↳ `gauges.find(fn) callback(gauge)` | （内联小回调） |  |
| <a id="u-7077785f7f"></a>L85–89 | 函数 | ↳ `ally(uid, change)` | （待补） | → [`paint`](#u-4f59389e6e) |
| <a id="u-d5bb36cb66"></a>L86 | 回调 | 　↳ `allies.find(fn) callback(one)` | （内联小回调） |  |
| <a id="u-f9c6185e82"></a>L90–93 | 函数 | ↳ `lines(id)` | （待补） |  |
| <a id="u-02a6ceeb63"></a>L91 | 回调 | 　↳ `gauges.find(fn) callback(gauge)` | （内联小回调） |  |
| <a id="u-d844ed4ac7"></a>L94–97 | 函数 | ↳ `allyLines(uid)` | （待补） |  |
| <a id="u-0238565346"></a>L95 | 回调 | 　↳ `allies.find(fn) callback(one)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/hand.js` <a id="f-6d7bdca0c9"></a>

> ⚠️（代码已改，这段说明待核对）手牌区：扇形排列、放大、滑动、拖拽瞄准和选牌的手势。

- 类型 js · 306 行 · 11,949 字节 · blob `8890fb7bc0` · 解析：acorn (module) · 索引单元 41
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a00a733ae5"></a>L2 | `../../play/shell.js?v=20261230-89` | `sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-3ee459f7eb"></a>L3 | `./card.js?v=20261230-89` | `cardElement, cardFace` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-5062196627"></a>L4 | `./field.js?v=20261230-89` | `boxOf, field, onField, pointOf` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-23a61341e8"></a>L5 | `./fx.js?v=20261230-89` | `centerOf, fly, move` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |

**导出**：[`createHand`](#u-5168237f8c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-02d4134fdb"></a>L8 | const | `LIFT` | ⚠️（代码已改，这段说明待核对）往上滑多远算拖出手牌。 |  |
| <a id="u-57c3b7991b"></a>L10 | const | `DWELL` | （待补） |  |
| <a id="u-f8778c1f9c"></a>L11 | const | `TAP` | ⚠️（代码已改，这段说明待核对）横向移动多少以内仍算点按。 |  |
| <a id="u-4edeabeda3"></a>L13 | const | `PICKED` | ⚠️（代码已改，这段说明待核对）选弃牌时那张牌拎起来的高度，再高会压住按钮。 |  |
| <a id="u-5168237f8c"></a>L19–306 | 函数 | `createHand({ root, focusBox, aim, on })` | ⚠️（代码已改，这段说明待核对）手牌区：扇形排列、点按放大、滑动换牌、上滑或拖到敌人打出，以及选牌；数值由外面对齐。 | → [`hover`](#u-10f5861ae3) [`onField`](#u-94c1e1c0e7) [`layout`](#u-0b2f6480df)<br>← [`createScene`](#u-11bf947dca) |
| <a id="u-efc9b21f94"></a>L31–38 | 函数 | ↳ `measure()` | ⚠️（代码已改，这段说明待核对）量手牌区和一张牌的大小并记住，窗口变了再量。 | → [`boxOf`](#u-d5b2db9e6e)<br>← [`place`](#u-952993c10a) [`add`](#u-ff1f704817) [`remove`](#u-51df410819) [`roomFor`](#u-77b4af2f74) [`under`](#u-f79cbae6b0) [`slide`](#u-28f59e8c7b) |
| <a id="u-a845a0aa54"></a>L40 | 函数 | ↳ `cardOf(uid)` | 按编号取牌的数据。 | ← [`paintFocus`](#u-49a0b57f3d) [`focus`](#u-da1380333c) [`aimWith`](#u-d80707834a) [`slide`](#u-28f59e8c7b) [`up`](#u-11e12d17bd) |
| <a id="u-952993c10a"></a>L42–48 | 函数 | ↳ `place(index, count)` | ⚠️（代码已改，这段说明待核对）第几张牌该在什么位置、转多少度，牌多时自动挤紧。 | → [`measure`](#u-efc9b21f94)<br>← [`layout`](#u-0b2f6480df) |
| <a id="u-1ab18d5dde"></a>L50 | 函数 | ↳ `shape({ x, y, turn })` | 把位置和角度写成 CSS 变换。 | ← [`layout`](#u-0b2f6480df) [`add`](#u-ff1f704817) |
| <a id="u-0b2f6480df"></a>L52–67 | 函数 | ↳ `layout()` | ⚠️（代码已改，这段说明待核对）重新排全部手牌，挤到互相盖住时改写要点。 | → [`place`](#u-952993c10a) [`shape`](#u-1ab18d5dde)<br>← [`createHand`](#u-5168237f8c) [`add`](#u-ff1f704817) [`remove`](#u-51df410819) [`sync`](#u-19165aefba) [`focus`](#u-da1380333c) [`pick`](#u-995b356850) |
| <a id="u-d9e3f6d15a"></a>L57–66 | 回调 | 　↳ `order.forEach(fn) callback(uid, index)` | ⚠️（代码已改，这段说明待核对）给一张牌定位、定层级，被选中的抬高。 |  |
| <a id="u-e257eebefa"></a>L71 | 函数 | ↳ `signature(card)` | ⚠️（代码已改，这段说明待核对）牌面会变的部分的摘要，用来判断要不要重画。 | ← [`fill`](#u-2d0d08ecbb) |
| <a id="u-2d0d08ecbb"></a>L73–80 | 函数 | ↳ `fill(item, card)` | 更新一张牌的数据，内容变了才重写牌面。 | → [`signature`](#u-e257eebefa) [`cardFace`](#u-0dcc74a5c9)<br>← [`add`](#u-ff1f704817) [`sync`](#u-19165aefba) |
| <a id="u-ff1f704817"></a>L83–98 | 函数 | ↳ `add(card, from)` | 加一张牌，给了起点就从那里飞进来。 | → [`cardElement`](#u-a5ac360be8) [`fill`](#u-2d0d08ecbb) [`layout`](#u-0b2f6480df) [`measure`](#u-efc9b21f94) [`move`](#u-75686fde60) [`shape`](#u-1ab18d5dde)<br>← [`sync`](#u-19165aefba) |
| <a id="u-51df410819"></a>L101–115 | 函数 | ↳ `remove(uid, to, options)` | 拿走一张牌，给了终点就飞过去，返回牌的数据。 | → [`focus`](#u-da1380333c) [`measure`](#u-efc9b21f94) [`fly`](#u-da0ff4ee14) [`layout`](#u-0b2f6480df)<br>← [`sync`](#u-19165aefba) |
| <a id="u-ec35aa0d7c"></a>L108 | 回调 | 　↳ `order.filter(fn) callback(other)` | （内联小回调） |  |
| <a id="u-19165aefba"></a>L118–128 | 函数 | ↳ `sync(cards)` | 按服务器给的手牌对齐：多的拿掉、少的补上、数值重写。 | → [`remove`](#u-51df410819) [`fill`](#u-2d0d08ecbb) [`add`](#u-ff1f704817) [`layout`](#u-0b2f6480df) [`paintFocus`](#u-49a0b57f3d) |
| <a id="u-cad806f730"></a>L119 | 回调 | 　↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-a4853bdd28"></a>L125 | 回调 | 　↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-49a0b57f3d"></a>L132–137 | 函数 | ↳ `paintFocus()` | 画放大的那张牌，打不出时写上原因。 | → [`cardOf`](#u-a845a0aa54) [`cardElement`](#u-a5ac360be8)<br>← [`sync`](#u-19165aefba) [`focus`](#u-da1380333c) |
| <a id="u-77b4af2f74"></a>L140–144 | 函数 | ↳ `roomFor(x)` | （待补） | → [`measure`](#u-efc9b21f94)<br>← [`focus`](#u-da1380333c) |
| <a id="u-da1380333c"></a>L147–162 | 函数 | ↳ `focus(uid, { quiet = false, hover = false } = {})` | ⚠️（代码已改，这段说明待核对）放大一张牌或收起；窄屏固定在正中，宽屏跟着牌的位置但不出边。 | → [`paintFocus`](#u-49a0b57f3d) [`roomFor`](#u-77b4af2f74) [`move`](#u-75686fde60) [`layout`](#u-0b2f6480df) [`cardOf`](#u-a845a0aa54)<br>← [`remove`](#u-51df410819) [`down`](#u-627062bd94) [`hover`](#u-10f5861ae3) [`aimWith`](#u-d80707834a) [`slide`](#u-28f59e8c7b) [`up`](#u-11e12d17bd) |
| <a id="u-bc23aba46f"></a>L166–175 | 函数 | ↳ `drawAim(x, y)` | ⚠️（代码已改，这段说明待核对）从放大的牌画一条弯线指到手指处，带箭头。 | → [`centerOf`](#u-5dd0ad7a34)<br>← [`slide`](#u-28f59e8c7b) |
| <a id="u-216b20a45f"></a>L177–182 | 函数 | ↳ `endDrag()` | 收起指向线和拖动状态。 | ← [`up`](#u-11e12d17bd) |
| <a id="u-f79cbae6b0"></a>L187–194 | 函数 | ↳ `under(x)` | 手指底下是第几张牌，叠着时看露出来的那一条。 | → [`measure`](#u-efc9b21f94)<br>← [`slide`](#u-28f59e8c7b) |
| <a id="u-627062bd94"></a>L196–211 | 函数 | ↳ `down(event)` | ⚠️（代码已改，这段说明待核对）按下：选牌时交给选牌，否则记下起点并放大这张。 | → [`pointOf`](#u-14ec7ad659) [`focus`](#u-da1380333c) |
| <a id="u-10f5861ae3"></a>L214–218 | 函数 | ↳ `hover(event)` | （待补） | → [`focus`](#u-da1380333c)<br>← [`createHand`](#u-5168237f8c) [`slide`](#u-28f59e8c7b) |
| <a id="u-d80707834a"></a>L221–227 | 函数 | ↳ `aimWith(uid)` | （待补） | → [`cardOf`](#u-a845a0aa54) [`focus`](#u-da1380333c)<br>← [`slide`](#u-28f59e8c7b) |
| <a id="u-28f59e8c7b"></a>L229–255 | 函数 | ↳ `slide(event)` | ⚠️（代码已改，这段说明待核对）移动：左右滑换看别的牌，往上拖出去后瞄准或跟手移动。 | → [`hover`](#u-10f5861ae3) [`pointOf`](#u-14ec7ad659) [`measure`](#u-efc9b21f94) [`aimWith`](#u-d80707834a) [`cardOf`](#u-a845a0aa54) [`drawAim`](#u-bc23aba46f) …+2 |
| <a id="u-11e12d17bd"></a>L257–275 | 函数 | ↳ `up(event)` | ⚠️（代码已改，这段说明待核对）松手：拖到位就打出；再点同一张时，不用挑目标的直接打出，其余收起。 | → [`pointOf`](#u-14ec7ad659) [`cardOf`](#u-a845a0aa54) [`endDrag`](#u-216b20a45f) [`focus`](#u-da1380333c) |
| <a id="u-f659bb0c77"></a>L283 | 回调 | ↳ `root.addEventListener('pointerleave') callback(event)` | （内联小回调） |  |
| <a id="u-d9133c3c1d"></a>L284–287 | 回调 | ↳ `onField(fn) callback()` | （待补） |  |
| <a id="u-fb6c61ee21"></a>L291 | 函数 | ↳ `has(uid)` | 手里有没有这张牌。 |  |
| <a id="u-326a7276d2"></a>L292–294 | 函数 | ↳ `focused()` | 正在放大的是哪张。 |  |
| <a id="u-9f30a19cf4"></a>L295 | 函数 | ↳ `order()` | 手牌的顺序。 |  |
| <a id="u-995b356850"></a>L297–301 | 函数 | ↳ `pick(next)` | 进入或退出选牌状态。 | → [`layout`](#u-0b2f6480df) |
| <a id="u-dcb6c08af0"></a>L303 | 函数 | ↳ `spot()` | 放大的那张牌的位置，没有就返回空。 | → [`centerOf`](#u-5dd0ad7a34) |

### `public/_v024/minigames/pass/expedition/js/hud.js` <a id="f-c2e82d87d7"></a>

> ⚠️（代码已改，这段说明待核对）局内顶部常驻条（生命、补给、收藏品、牌组）和菜单，菜单里能放弃这一局。

- 类型 js · 128 行 · 5,637 字节 · blob `a0deb25ca1` · 解析：acorn (module) · 索引单元 31
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/rules.js`](#f-c8b1615f5c)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-6233b8555d"></a>L2 | `../../play/shell.js?v=20261230-89` | `ask, back, icon as shellIcon, openSheet, rollNumber, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-1e3ef0576c"></a>L3 | `./art.js?v=20261230-89` | `artImage` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-b3c6cc0b62"></a>L4 | `./band.js?v=20261230-89` | `bandChip, showBand, taskCount` | [`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653) |
| <a id="u-153a284f42"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-75128eddb0"></a>L6 | `./rules.js?v=20261230-89` | `showRules` | [`public/_v024/minigames/pass/expedition/js/rules.js`](#f-c8b1615f5c) |
| <a id="u-237bde39c0"></a>L7 | `./store.js?v=20261230-89` | `game, pace` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-deb2d5fb00"></a>L8 | `./views.js?v=20261230-89` | `pickInstall, showCards, showRelics` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`setStep`](#u-5ebe2891ac)、[`paintHud`](#u-44526d2fcd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c3455db145"></a>L10 | const | `hud` | 局内常驻条的容器。 |  |
| <a id="u-337a7c1abd"></a>L11 | const | `KIND` 键：`battle` `elite` `boss` | 战斗种类的中文名。 |  |
| <a id="u-7b4bb5cca8"></a>L12 | const | `ACTS` | （待补） |  |
| <a id="u-126aa92ea3"></a>L13 | 函数 | `onStep()` | （待补） | ← [`actions.abandon`](#u-448694e032) [`ACTIONS.chips`](#u-bca768310b) |
| <a id="u-37c2e1ef92"></a>L15–16 | 函数 | `toggle(name, act, label, on)` | 菜单里一行开关的 HTML。 | → [`icon`](#u-405ab1e4a6)<br>← [`menuBody`](#u-20107e263a) |
| <a id="u-20107e263a"></a>L18–23 | 函数 | `menuBody()` | 菜单内容：快速战斗、声音、规则、回大厅。 | → [`toggle`](#u-37c2e1ef92) [`icon`](#u-405ab1e4a6)<br>← [`openMenu`](#u-9ef46cbc4e) [`actions.fast`](#u-3d5bdc8d4f) [`actions.sound`](#u-20366ed06e) |
| <a id="u-9ef46cbc4e"></a>L25–52 | 函数 | `openMenu()` | ⚠️（代码已改，这段说明待核对）打开局内菜单，底下有放弃按钮。 | → [`menuBody`](#u-20107e263a) |
| <a id="u-3d5bdc8d4f"></a>L32–35 | 函数 | ↳ `actions.fast(_, sheet)` | 切换快速战斗。 | → [`menuBody`](#u-20107e263a) |
| <a id="u-20366ed06e"></a>L36–39 | 函数 | ↳ `actions.sound(_, sheet)` | 切换声音，借用外壳的声音按钮。 | → [`menuBody`](#u-20107e263a) |
| <a id="u-817962b459"></a>L40 | 函数 | ↳ `actions.rules()` | 在菜单上面再打开规则弹层。 | → [`showRules`](#u-406b637f14) |
| <a id="u-4c13289b7b"></a>L41–44 | 函数 | ↳ `actions.home(_, sheet)` | 关掉菜单并回大厅。 |  |
| <a id="u-448694e032"></a>L45–49 | 函数 | ↳ `async actions.abandon(_, sheet)` | ⚠️（代码已改，这段说明待核对）确认后放弃这一局。 | → [`onStep`](#u-126aa92ea3) |
| <a id="u-be1e54a008"></a>L54–64 | const | `ACTIONS` 键：`back` `menu` `relics` `deck` `band` `chips` | ⚠️（代码已改，这段说明待核对）常驻条上各按钮对应的动作。 |  |
| <a id="u-bdf60422e2"></a>L57 | 函数 | ↳ `ACTIONS.relics()` | 打开收藏品列表。 | → [`showRelics`](#u-e02301dde3) |
| <a id="u-6003c75018"></a>L58 | 函数 | ↳ `ACTIONS.deck()` | 在弹层里打开这一局的整副牌组。 | → [`showCards`](#u-dac857cd08) |
| <a id="u-6742f11d75"></a>L59 | 函数 | ↳ `ACTIONS.band()` | （待补） | → [`showBand`](#u-af2462fad9) |
| <a id="u-bca768310b"></a>L60–63 | 函数 | ↳ `async ACTIONS.chips()` | （待补） | → [`pickInstall`](#u-c81dde452f) [`onStep`](#u-126aa92ea3) |
| <a id="u-6e6fec08fb"></a>L66–71 | 语句 | `hud.addEventListener('click')` | 点常驻条上的按钮，执行对应动作。 |  |
| <a id="u-45b72481f4"></a>L66–71 | 回调 | ↳ `hud.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5ebe2891ac"></a>L74–76 | 函数 | `setStep(run)` | （待补） | ← [`setStep(step)`](#u-9932776c7b) |
| <a id="u-44001b5652"></a>L79–87 | 函数 | `paintStrip(relics)` | （待补） | → [`artImage`](#u-8cb49ed446)<br>← [`paintHud`](#u-44526d2fcd) |
| <a id="u-ddcfe8aba8"></a>L81–83 | 回调 | ↳ `[...relics].reverse().map(fn) callback(relic)` | （待补） |  |
| <a id="u-cbe89bc69c"></a>L89 | let | `last` | 上次画的局面标识，没变就只更新数字。 |  |
| <a id="u-44526d2fcd"></a>L91–128 | 函数 | `paintHud()` | ⚠️（代码已改，这段说明待核对）画常驻条；同一局面里只让变了的数字滚过去并闪一下颜色。 | → [`icon`](#u-405ab1e4a6) [`bandChip`](#u-20bc3bb6ee) [`taskCount`](#u-82b1be1e21) [`paintStrip`](#u-44001b5652) [`rollNumber`](#u-b851db43ad)<br>← [`showRun`](#u-f61e3201b1) [`step`](#u-ebd99c0a1a) |

### `public/_v024/minigames/pass/expedition/js/icons.js` <a id="f-49164b62e0"></a>

> ⚠️（代码已改，这段说明待核对）远征自己的线条图标，没有的名字转用外壳的图标。

- 类型 js · 83 行 · 7,816 字节 · blob `18f60ea5ef` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/boards-tale.js`](#f-88f7668cdd)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)、[`public/_v024/minigames/pass/expedition/js/explain.js`](#f-06758d865a)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/rules.js`](#f-c8b1615f5c)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)
- 引用：[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4b61c946b4"></a>L2 | `../../play/shell.js?v=20261230-89` | `icon as shellIcon` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |

**导出**：[`icon`](#u-405ab1e4a6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-48fd1e70fb"></a>L4–79 | const | `PATHS` 键：`surge` `plate` `veil` `hit` `block` `heal` `heart` `energy` `draw` `discard` `exhaust` `cleanse` … | ⚠️（代码已改，这段说明待核对）远征自己的线条图标，按名字存 SVG 路径。 |  |
| <a id="u-405ab1e4a6"></a>L81–83 | 函数 | `icon(name)` | 取一个图标，远征没有的用外壳的。 | ← [`bandMark`](#u-4bc0beea44) [`cardText`](#u-f3b36bb98d) [`pileHtml`](#u-29853a2cd4) [`guess`](#u-4d8c1cd2ab) [`auraHtml`](#u-9ddd9b99fb) [`planter`](#u-6695c9dc28) …+57 |

### `public/_v024/minigames/pass/expedition/js/library.js` <a id="f-881e1c50cc"></a>

> ⚠️（代码已改，这段说明待核对）图录和榜单两个分页：画格子、点开详情、列出本周名次。

- 类型 js · 114 行 · 5,777 字节 · blob `fe0fb388f8` · 解析：acorn (module) · 索引单元 47
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-604396b60a"></a>L2 | `../../play/shell.js?v=20261230-89` | `api, esc, openSheet, run as guard` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-9a521f90f6"></a>L3 | `../../avatar.js?v=20261230-89` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-ec03ef5276"></a>L4 | `./art.js?v=20261230-89` | `faceOf` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-ca60cf9196"></a>L5 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-e9b3c8cffa"></a>L6 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-81c9fe2aa1"></a>L7 | `./roster.js?v=20261230-89` | `getRoster` | [`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56) |
| <a id="u-3ae7a85616"></a>L8 | `./store.js?v=20261230-89` | `getGuide` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-6bb0540ad3"></a>L9 | `./views.js?v=20261230-89` | `relicMark, zoomCard` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`showCodex`](#u-e842a3141b)、[`showRank`](#u-a529c806f5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-39512a73d9"></a>L11 | const | `stage` | 页面主区域。 |  |
| <a id="u-1e64f4c3dd"></a>L12 | const | `FOE_KIND` 键：`normal` `elite` `boss` | 敌人种类的中文名。 |  |
| <a id="u-7b7662ca1c"></a>L13 | const | `TABS` | 图录的三个分类。 |  |
| <a id="u-e35ec549ef"></a>L15–19 | const | `GROUP` 键：`cards` `relics` `enemies` | （待补） |  |
| <a id="u-920ee77eac"></a>L16 | 函数 | ↳ `GROUP.cards({ op, link })` | （待补） |  |
| <a id="u-dbe2b4b39f"></a>L17 | 函数 | ↳ `GROUP.relics({ boss }, index)` | （待补） |  |
| <a id="u-df474b13f5"></a>L18 | 函数 | ↳ `GROUP.enemies({ kind })` | （待补） |  |
| <a id="u-308cdbaefa"></a>L21 | const | `names` | （待补） |  |
| <a id="u-6316b0a513"></a>L23 | let | `schools` | （待补） |  |
| <a id="u-22e5c5ed99"></a>L24 | let | `book` | 取到的图录，切分页时留着。 |  |
| <a id="u-85ad691467"></a>L25 | let | `tab` | 正在看哪一类。 |  |
| <a id="u-de68354d27"></a>L27–37 | const | `DRAW` 键：`cards` `relics` `enemies` | ⚠️（代码已改，这段说明待核对）三类格子各自的画法。 |  |
| <a id="u-6e67f8e763"></a>L28–30 | 函数 | ↳ `DRAW.cards(card, index)` | 牌的格子，没见过的只剩问号和种类色。 | → [`cardHtml`](#u-ef59327f44) [`icon`](#u-405ab1e4a6) |
| <a id="u-08644f9f19"></a>L31–33 | 函数 | ↳ `DRAW.relics(relic, index)` | 收藏品的格子，没见过的只剩问号。 | → [`relicMark`](#u-3e9a4e1fce) [`icon`](#u-405ab1e4a6) |
| <a id="u-7d360c4423"></a>L34–36 | 函数 | ↳ `DRAW.enemies(foe, index)` | ⚠️（代码已改，这段说明待核对）敌人的格子，没见过的只剩问号。 | → [`faceOf`](#u-7679470de3) [`icon`](#u-405ab1e4a6) |
| <a id="u-afe234210c"></a>L38–46 | const | `LOOK` 键：`cards` `relics` `enemies` | ⚠️（代码已改，这段说明待核对）点开一格时看什么。 |  |
| <a id="u-ba73db8fc6"></a>L40 | 函数 | ↳ `LOOK.relics(relic)` | 弹出收藏品的图标和说明。 | → [`relicMark`](#u-3e9a4e1fce) |
| <a id="u-b1b37e5de4"></a>L41–45 | 函数 | ↳ `LOOK.enemies(foe)` | ⚠️（代码已改，这段说明待核对）弹出敌人的半身像、种类和招式名。 | → [`faceOf`](#u-7679470de3) |
| <a id="u-c06dbab5f1"></a>L44 | 回调 | 　↳ `foe.moves.map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-b050b22622"></a>L48–62 | 函数 | `paintBook()` | ⚠️（代码已改，这段说明待核对）画分类切换、见过的数量和格子，见过的排在前面。 | ← [`stage.addEventListener('click')`](#u-4f82c6e899) [`showCodex`](#u-e842a3141b) |
| <a id="u-a55e9090f7"></a>L50 | 回调 | ↳ `list.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-320aadf715"></a>L51–52 | 回调 | ↳ `TABS.map(fn) callback([id, name])` | （内联小回调） |  |
| <a id="u-25fb1d2cca"></a>L55 | 回调 | ↳ `list.map(fn) callback(item, index)` | （内联小回调） |  |
| <a id="u-7a6ecbb233"></a>L55 | 回调 | ↳ `Map.groupBy(list.map((item, index) => ({ item, inde…) callb…({ item, index })` | （内联小回调） |  |
| <a id="u-de0f903631"></a>L56–61 | 回调 | ↳ `[...groups].map(fn) callback([name, items])` | （待补） |  |
| <a id="u-0c2805a85b"></a>L57 | 回调 | 　↳ `items.filter(fn) callback({ item })` | （内联小回调） |  |
| <a id="u-2845e4e262"></a>L58 | 回调 | 　↳ `items.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-f51fd6ee64"></a>L60 | 回调 | 　↳ `items.map(fn) callback({ item, index })` | （内联小回调） |  |
| <a id="u-4f82c6e899"></a>L64–72 | 语句 | `stage.addEventListener('click')` | 图录里的点击：换分类或点开一格。 | → [`paintBook`](#u-b050b22622) |
| <a id="u-4c62e050eb"></a>L64–72 | 回调 | ↳ `stage.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-be4e6d50c9"></a>L74–77 | 函数 | `failed(retry)` | 没取到数据时显示重试按钮。 | → [`icon`](#u-405ab1e4a6)<br>← [`showCodex`](#u-e842a3141b) [`showRank`](#u-a529c806f5) |
| <a id="u-e842a3141b"></a>L79–93 | 函数 | `async showCodex()` | ⚠️（代码已改，这段说明待核对）打开图录：先画上次的，再取最新的。 | → [`paintBook`](#u-b050b22622) [`run`](#u-2bce4433bc) [`getRoster`](#u-f32adf3dc5) [`getGuide`](#u-4e8ccdd847) [`failed`](#u-be4e6d50c9)<br>← [`openTab`](#u-2376febddc) |
| <a id="u-1b92f4b987"></a>L84 | 回调 | ↳ `guard(null) callback()` | （内联小回调） |  |
| <a id="u-43c02f0331"></a>L85 | 回调 | ↳ `guide.relic_tags.map(fn) callback({ id, name })` | （内联小回调） |  |
| <a id="u-a7406780f6"></a>L86 | 回调 | ↳ `guide.relics.map(fn) callback({ tag })` | （内联小回调） |  |
| <a id="u-c8e589dc14"></a>L95–97 | 函数 | `rankRow(row)` | 榜单的一行：名次、头像、名字、深度和分数。 | → [`avatarHtml`](#u-a09ab1c6cc)<br>← [`showRank`](#u-a529c806f5) |
| <a id="u-a529c806f5"></a>L99–114 | 函数 | `async showRank()` | 打开本周榜单；自己不在榜上时另外列出，没有人时显示空状态。 | → [`run`](#u-2bce4433bc) [`failed`](#u-be4e6d50c9) [`rankRow`](#u-c8e589dc14) [`icon`](#u-405ab1e4a6)<br>← [`openTab`](#u-2376febddc) |
| <a id="u-0c6d81fde3"></a>L103 | 回调 | ↳ `guard(null) callback()` | （内联小回调） |  |
| <a id="u-99ac7c5182"></a>L110 | 回调 | ↳ `top.some(fn) callback(row)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/lobby.js` <a id="f-184579c33c"></a>

> ⚠️（代码已改，这段说明待核对）大厅分页：海报、深度、队伍和出发。

- 类型 js · 120 行 · 5,548 字节 · blob `edd4578605` · 解析：acorn (module) · 索引单元 31
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-438df8697e"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, run as guard, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-b05addc021"></a>L3 | `./art.js?v=20261230-89` | `bust` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-1a5ee94d42"></a>L4 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-76961653f4"></a>L5 | `./store.js?v=20261230-89` | `game, getGuide, startRun` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-2cd84ccad7"></a>L6 | `./roster.js?v=20261230-89` | `getRoster, savedSquad, SIZE` | [`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56) |

**导出**：[`currentDepth`](#u-ed737d843f)、[`showLobby`](#u-e985113852)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-7a64b88c39"></a>L8 | const | `stage` | 页面主区域。 |  |
| <a id="u-b4c6b7aaa9"></a>L9 | let | `depth` | 选中的深度，0 表示还没定。 |  |
| <a id="u-9c014eb29e"></a>L10 | let | `squad` | 这次出发的四位干员。 |  |
| <a id="u-d096a93127"></a>L11 | let | `texts` | 每级深度的说明。 |  |
| <a id="u-5af4977ef5"></a>L13–30 | 函数 | `poster()` | ⚠️（代码已改，这段说明待核对）大厅海报：标题、出发或继续按钮，以及本周最好、今日奖励已领几次和通关次数。 | ← [`paint`](#u-1fdf104c26) |
| <a id="u-55fa10c86f"></a>L32–37 | 函数 | `depthButtons()` | 深度按钮，标出选中、未解锁和本周首通已领。 | → [`icon`](#u-405ab1e4a6)<br>← [`depthPanel`](#u-0af49fed4b) |
| <a id="u-a79aeba1be"></a>L32–37 | 回调 | ↳ `Array.from({ length: game.progress.depth_max }) callback(_, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3029d87e27"></a>L40–43 | 函数 | `depthLine(n)` | 一级深度的说明；没解锁的写怎么解锁。 | ← [`depthPanel`](#u-0af49fed4b) [`pickDepth`](#u-5d28797773) |
| <a id="u-0af49fed4b"></a>L45–49 | 函数 | `depthPanel()` | 深度一栏：首通奖励、按钮和说明。 | → [`depthButtons`](#u-55fa10c86f) [`depthLine`](#u-3029d87e27)<br>← [`paint`](#u-1fdf104c26) [`pickDepth`](#u-5d28797773) [`showLobby`](#u-e985113852) |
| <a id="u-a399be5c23"></a>L52–57 | 函数 | `runPanel()` | 有进行中的局时显示那一局的队伍、牌数和收藏品数。 | → [`bust`](#u-82159cf128)<br>← [`paint`](#u-1fdf104c26) |
| <a id="u-e0ba28e18b"></a>L54–56 | 回调 | ↳ `game.run.squad.map(fn) callback(member)` | 进行中队伍里的一位干员。 |  |
| <a id="u-9e2f6365af"></a>L59–66 | 函数 | `squadPanel()` | ⚠️（代码已改，这段说明待核对）没有进行中的局时显示要出发的队伍，点了去编队。 | → [`bust`](#u-82159cf128) [`icon`](#u-405ab1e4a6)<br>← [`paint`](#u-1fdf104c26) [`showLobby`](#u-e985113852) |
| <a id="u-a1fa620d3a"></a>L61–65 | 回调 | ↳ `Array.from({ length: SIZE }) callback(_, index)` | （待补） |  |
| <a id="u-d9138ad865"></a>L68 | 函数 | `onGo()` | 离开大厅去别处时调用。 | ← [`start`](#u-091cd3ef63) [`stage.addEventListener('click')`](#u-262b4d5916) |
| <a id="u-1fdf104c26"></a>L70–74 | 函数 | `paint(fresh)` | 画整个大厅。 | → [`poster`](#u-5af4977ef5) [`runPanel`](#u-a399be5c23) [`depthPanel`](#u-0af49fed4b) [`squadPanel`](#u-9e2f6365af)<br>← [`showLobby`](#u-e985113852) |
| <a id="u-5d28797773"></a>L77–85 | 函数 | `pickDepth(n)` | 选深度；没解锁的只提示。 | → [`depthLine`](#u-3029d87e27) [`depthPanel`](#u-0af49fed4b)<br>← [`stage.addEventListener('click')`](#u-262b4d5916) |
| <a id="u-091cd3ef63"></a>L87–94 | 函数 | `async start(button)` | ⚠️（代码已改，这段说明待核对）出发：队伍不满先去编队，否则直接开局。 | → [`onGo`](#u-d9138ad865) [`run`](#u-2bce4433bc) [`startRun`](#u-5ceab8e32c)<br>← [`stage.addEventListener('click')`](#u-262b4d5916) |
| <a id="u-5aac9a65a5"></a>L92 | 回调 | ↳ `guard(button) callback()` | （内联小回调） |  |
| <a id="u-2658075c4e"></a>L92 | 回调 | 　↳ `squad.map(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-262b4d5916"></a>L96–103 | 语句 | `stage.addEventListener('click')` | 大厅里的点击：选深度、继续、编队或出发。 | → [`pickDepth`](#u-5d28797773) [`start`](#u-091cd3ef63) [`onGo`](#u-d9138ad865) |
| <a id="u-0142774a1e"></a>L96–103 | 回调 | ↳ `stage.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ed737d843f"></a>L106 | 函数 | `currentDepth()` | 当前选中的深度，编队页用。 | ← [`paintFoot`](#u-9fef0802bf) [`ACTIONS`](#u-8476377c19) |
| <a id="u-e985113852"></a>L108–120 | 函数 | `showLobby(go, { fresh = true } = {})` | 打开大厅，默认选已解锁的最高深度，再补上队伍和深度说明。 | → [`paint`](#u-1fdf104c26) [`getRoster`](#u-f32adf3dc5) [`getGuide`](#u-4e8ccdd847) [`savedSquad`](#u-356e754424) [`depthPanel`](#u-0af49fed4b) [`squadPanel`](#u-9e2f6365af)<br>← [`openTab`](#u-2376febddc) [`onShow(fn)`](#u-660d61763b) |
| <a id="u-2ed54ac116"></a>L113–119 | 回调 | ↳ `Promise.all([getRoster(), getGuide()]).then(fn) callback([roster, { depths }])` | 名单和说明到了以后，重画深度和队伍两栏。 |  |
| <a id="u-19bfbb54ad"></a>L115 | 回调 | 　↳ `depths.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-9993bb0a3d"></a>L119 | 回调 | ↳ `Promise.all([getRoster(), getGuide()]).then(([roster, { dep…(error)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/map.js` <a id="f-62595162cc"></a>

> ⚠️（代码已改，这段说明待核对）路线图：节点位置、连线和走一步。

- 类型 js · 124 行 · 6,175 字节 · blob `71b36eef85` · 解析：acorn (module) · 索引单元 45
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-57d231f44f"></a>L2 | `../../play/shell.js?v=20261230-89` | `sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-777d5ecc15"></a>L3 | `./art.js?v=20261230-89` | `bossArt, bossOf` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-85491e26c9"></a>L4 | `./field.js?v=20261230-89` | `field, pointOf` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-746fc8759a"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-83ad5a5d22"></a>L6 | `./store.js?v=20261230-89` | `act, game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |

**导出**：[`NODE_NAMES`](#u-1978617a64)、[`ACT_NAMES`](#u-a26d35cc69)、[`showMap`](#u-f675aa54c1)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e34a93be4f"></a>L8 | const | `stage` | 页面主区域。 |  |
| <a id="u-1978617a64"></a>L9 | const | `NODE_NAMES` 键：`battle` `elite` `event` `shop` `rest` `chest` `boss` | ⚠️（代码已改，这段说明待核对）节点种类的中文名。 |  |
| <a id="u-a26d35cc69"></a>L10 | const | `ACT_NAMES` | 三层的名字。 |  |
| <a id="u-6d9b678c42"></a>L11 | const | `LANES` | （待补） |  |
| <a id="u-3eee35c425"></a>L13 | const | `STEP` | （待补） |  |
| <a id="u-2efbaf01a8"></a>L14 | const | `PAD` 键：`top` `bottom` `left` `right` | （待补） |  |
| <a id="u-c971cc1a7e"></a>L16 | const | `EDGE` | ⚠️（代码已改，这段说明待核对）最下面一排离底边的距离。 |  |
| <a id="u-14268b1977"></a>L17 | 函数 | `onMove()` | 走完一步后调用。 | ← [`go`](#u-2e9091b296) |
| <a id="u-36787eddb9"></a>L18 | let | `moving` | 正在走，防止连点。 |  |
| <a id="u-3068a6f74e"></a>L21 | 函数 | `rowsOf(nodes)` | （待补） | ← [`showMap`](#u-f675aa54c1) |
| <a id="u-9aab0623e2"></a>L21 | 回调 | ↳ `nodes.filter(fn) callback(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8bfd3ff173"></a>L21 | 回调 | ↳ `nodes.filter((node) => node.kind !== 'boss').map(fn) callba…(node)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2ac07715b0"></a>L24–28 | 函数 | `spot({ row, col, kind }, rows)` | ⚠️（代码已改，这段说明待核对）一个节点画在哪：首领固定在顶上正中，其余按排和列算，再加一点由位置推出的固定错位，同一个节点每次都在同一处。 | ← [`edgesHtml`](#u-2250c16fcc) [`nodeHtml`](#u-7d7524bd9c) [`settle`](#u-4021bbe4ee) |
| <a id="u-2250c16fcc"></a>L30–41 | 函数 | `edgesHtml(nodes, rows)` | ⚠️（代码已改，这段说明待核对）节点之间的连线，标出走过的和现在能走的。 | → [`spot`](#u-2ac07715b0)<br>← [`showMap`](#u-f675aa54c1) |
| <a id="u-a33107749d"></a>L32 | 回调 | ↳ `path.slice(1).map(fn) callback(id, index)` | （内联小回调） |  |
| <a id="u-f5bf713962"></a>L33 | 回调 | ↳ `nodes.map(fn) callback(node)` | （内联小回调） |  |
| <a id="u-86d1b84e4f"></a>L34–40 | 回调 | ↳ `nodes.flatMap(fn) callback(node)` | ⚠️（代码已改，这段说明待核对）从一个节点出发的全部连线。 |  |
| <a id="u-3978ab65df"></a>L34–40 | 回调 | 　↳ `node.next.map(fn) callback(next)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7d7524bd9c"></a>L43–50 | 函数 | `nodeHtml(node, rows)` | ⚠️（代码已改，这段说明待核对）一个节点的按钮，标出能走、走过和所在位置。 | → [`spot`](#u-2ac07715b0) [`icon`](#u-405ab1e4a6)<br>← [`showMap`](#u-f675aa54c1) |
| <a id="u-2e9091b296"></a>L52–65 | 函数 | `async go(button)` | 走到点中的节点，出错时交给外面处理。 | → [`onMove`](#u-14268b1977) [`act`](#u-72739bbdeb)<br>← [`stage.addEventListener('click')`](#u-fa423f34e4) |
| <a id="u-558c61e5cc"></a>L67 | 注释 | `---------- 拖动：手指用浏览器自己的滚动，鼠标按住拖、滚轮横着走 ----------` |  |  |
| <a id="u-95d429e9b3"></a>L69 | let | `drag` | （待补） |  |
| <a id="u-03083ebbe2"></a>L70 | 函数 | `onMap()` | （待补） | ← [`stage.addEventListener('click')`](#u-fa423f34e4) [`stage.addEventListener('scroll')`](#u-052374629f) [`stage.addEventListener('pointerdown')`](#u-61948fbdc5) [`stage.addEventListener('wheel')`](#u-21c0ab4e39) |
| <a id="u-fa423f34e4"></a>L71–76 | 语句 | `stage.addEventListener('click')` | ⚠️（代码已改，这段说明待核对）点能走的节点或首领就出发。 | → [`onMap`](#u-03083ebbe2) [`go`](#u-2e9091b296) |
| <a id="u-71b1fd1d60"></a>L71–76 | 回调 | ↳ `stage.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-052374629f"></a>L77–79 | 语句 | `stage.addEventListener('scroll')` | （待补） | → [`onMap`](#u-03083ebbe2) |
| <a id="u-8988a4d91e"></a>L77–79 | 回调 | ↳ `stage.addEventListener('scroll') callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-61948fbdc5"></a>L80–82 | 语句 | `stage.addEventListener('pointerdown')` | （待补） | → [`onMap`](#u-03083ebbe2) [`pointOf`](#u-14ec7ad659) |
| <a id="u-8b0c00b206"></a>L80–82 | 回调 | ↳ `stage.addEventListener('pointerdown') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-536b0530e9"></a>L83–88 | 语句 | `window.addEventListener('pointermove')` | （待补） | → [`pointOf`](#u-14ec7ad659) |
| <a id="u-584fb085ff"></a>L83–88 | 回调 | ↳ `window.addEventListener('pointermove') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-21c0ab4e39"></a>L89–93 | 语句 | `stage.addEventListener('wheel')` | （待补） | → [`onMap`](#u-03083ebbe2) |
| <a id="u-e87c3fd8e9"></a>L89–93 | 回调 | ↳ `stage.addEventListener('wheel') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4021bbe4ee"></a>L96–100 | 函数 | `settle(rows)` | ⚠️（代码已改，这段说明待核对）把能走的节点滚到屏幕偏下，往上能看见后面的路。 | → [`spot`](#u-2ac07715b0)<br>← [`showMap`](#u-f675aa54c1) |
| <a id="u-d862970da2"></a>L98 | 回调 | ↳ `nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-f675aa54c1"></a>L102–124 | 函数 | `showMap(move)` | ⚠️（代码已改，这段说明待核对）画这一层的路线图：首领海报、连线和节点。 | → [`rowsOf`](#u-3068a6f74e) [`bossOf`](#u-385d479128) [`edgesHtml`](#u-2250c16fcc) [`nodeHtml`](#u-7d7524bd9c) [`bossArt`](#u-d7c5930270) [`icon`](#u-405ab1e4a6) …+1<br>← [`showRun`](#u-f61e3201b1) |
| <a id="u-ebfc533d2c"></a>L108 | 回调 | ↳ `map.nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-66e310710f"></a>L110 | 回调 | ↳ `map.nodes.find(fn) callback(node)` | （内联小回调） |  |
| <a id="u-d10f96eb58"></a>L117 | 回调 | ↳ `map.nodes.filter(fn) callback(node)` | （内联小回调） |  |
| <a id="u-2f3b10e5ae"></a>L117 | 回调 | ↳ `map.nodes.filter((node) => node !== bossNode).map(fn) callb…(node)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/minis.js` <a id="f-a67e6a86f4"></a>

> （小结待补）

- 类型 js · 63 行 · 2,448 字节 · blob `d2d9c6654f` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)
- 引用：[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a64ead0997"></a>L2 | `../../play/shell.js?v=20261230-89` | `isStill` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-1c76fbfc57"></a>L3 | `./field.js?v=20261230-89` | `boxOf, field` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-12d7822e90"></a>L4 | `./stage-plan.js?v=20261230-89` | `UNIT` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e) |
| <a id="u-e9033e4c21"></a>L5 | `./units/index.js?v=20261230-89` | `createUnits` | [`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f) |

**导出**：[`clearMinis`](#u-6b24baee1b)、[`showMinis`](#u-3a1438ed6d)、[`showPet`](#u-b18b3274ed)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b030d25ae7"></a>L7 | let | `live` | （待补） |  |
| <a id="u-6b24baee1b"></a>L10–13 | 函数 | `clearMinis()` | （待补） | ← [`showRun`](#u-f61e3201b1) [`showEvent`](#u-d858699e2b) [`showMinis`](#u-3a1438ed6d) [`showPet`](#u-b18b3274ed) [`showReward`](#u-ca6ae3f3da) [`showResult`](#u-9babbb0a50) |
| <a id="u-94deb5b611"></a>L16–22 | 函数 | `async hop(units, unit, y)` | （待补） | ← [`showMinis`](#u-3a1438ed6d) [`showPet`](#u-b18b3274ed) |
| <a id="u-3a1438ed6d"></a>L25–41 | 函数 | `showMinis(host, squad, { cheer = false } = {})` | （待补） | → [`clearMinis`](#u-6b24baee1b) [`createUnits`](#u-aeeba99d6f) [`boxOf`](#u-d5b2db9e6e) [`isStill`](#u-80e9b8f3e6) [`hop`](#u-94deb5b611)<br>← [`showCrowd`](#u-ddec91617e) [`showEvent`](#u-d858699e2b) [`showReward`](#u-ca6ae3f3da) [`showResult`](#u-9babbb0a50) |
| <a id="u-d8960a7bfe"></a>L34–40 | 回调 | ↳ `squad.forEach(fn) callback(member, index)` | （待补） |  |
| <a id="u-26177afee8"></a>L37–39 | 回调 | 　↳ `unit.ready.then(fn) callback()` | （待补） |  |
| <a id="u-241c210ba4"></a>L38 | 回调 | 　　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-b18b3274ed"></a>L44–63 | 函数 | `showPet(host, did)` | （待补） | → [`clearMinis`](#u-6b24baee1b) [`createUnits`](#u-aeeba99d6f) [`boxOf`](#u-d5b2db9e6e) [`isStill`](#u-80e9b8f3e6) [`hop`](#u-94deb5b611) [`alive`](#u-2d8d56bd90)<br>← [`showEvent`](#u-d858699e2b) |
| <a id="u-2d8d56bd90"></a>L53 | 函数 | ↳ `alive()` | （待补） | ← [`showPet`](#u-b18b3274ed) |
| <a id="u-cd7969f966"></a>L54–62 | 回调 | ↳ `async unit.ready.then(fn) callback()` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/moments.js` <a id="f-6a69296bef"></a>

> （小结待补）

- 类型 js · 87 行 · 5,087 字节 · blob `40ac8d6ca0` · 解析：acorn (module) · 索引单元 33
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)
- 引用：[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-02f4325795"></a>L2 | `../../play/shell.js?v=20261230-89` | `isStill, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-5082a095c0"></a>L3 | `./fx.js?v=20261230-89` | `move, shake, span` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-76891074ae"></a>L4 | `./store.js?v=20261230-89` | `pace` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-29a2dd4fd5"></a>L5 | `./tiles.js?v=20261230-89` | `faceTile` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`playMoment`](#u-4c9b285580)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2a0b315333"></a>L7 | const | `HANDS` 键：`win` `lose` `tie` | （待补） |  |
| <a id="u-f512de69f1"></a>L9 | const | `WAIT` 键：`spin` `lift` `boom` `found` `sold` `hand` `cut` `shoot` `draw` | （待补） |  |
| <a id="u-ed5d0bd1f7"></a>L10 | const | `BIG` | （待补） |  |
| <a id="u-527ab4f403"></a>L11 | const | `LOSS` | （待补） |  |
| <a id="u-9a2764d777"></a>L14–29 | const | `TITLES` 键：`furnace` `lake` `draft` `loan` `collector` `pup` `pup_grown` `planter` `bounty` `letter` `reply` `advance` … | （待补） |  |
| <a id="u-b9bfe0fdea"></a>L32–37 | const | `BY_ROOM` 键：`wheel` `cups` `vault` `snow` | （待补） |  |
| <a id="u-cab4fadf5b"></a>L33 | 函数 | ↳ `BY_ROOM.wheel({ slots, landed })` | （待补） |  |
| <a id="u-25990072c0"></a>L34 | 函数 | ↳ `BY_ROOM.cups({ cups, mine })` | （待补） |  |
| <a id="u-ac410f1551"></a>L34 | 回调 | 　↳ `cups.some(fn) callback({ card })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-17257b092c"></a>L35 | 函数 | ↳ `BY_ROOM.vault({ guesses, length, alarm, alarm_max: max })` | （待补） |  |
| <a id="u-873d15a249"></a>L36 | 函数 | ↳ `BY_ROOM.snow({ meter })` | （待补） |  |
| <a id="u-79767879d2"></a>L40–60 | 函数 | `verdict(events, haul, { id, board, did })` | （待补） | → [`has`](#u-22dd4feb86)<br>← [`playMoment`](#u-4c9b285580) |
| <a id="u-fc53af5b98"></a>L41 | 回调 | ↳ `events.some(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-d5d5acbdf0"></a>L43 | 回调 | ↳ `events.filter(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-22dd4feb86"></a>L46 | 函数 | ↳ `has(what)` | （待补） | ← [`verdict`](#u-79767879d2) |
| <a id="u-a999f5aaf7"></a>L46 | 回调 | 　↳ `told.findLast(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5be47a2e2e"></a>L51 | 回调 | ↳ `haul.some(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-ad917494cd"></a>L54 | 回调 | ↳ `haul.some(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-3a2c52710e"></a>L55 | 回调 | ↳ `haul.some(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-f144831e25"></a>L56 | 回调 | ↳ `haul.some(fn) callback({ type, n })` | （内联小回调） |  |
| <a id="u-a4dcbad56d"></a>L63 | 函数 | `hold(ms)` | （待补） | ← [`playMoment`](#u-4c9b285580) |
| <a id="u-75e5f3c235"></a>L64 | const | `RAYS` | （待补） |  |
| <a id="u-13d0e1b658"></a>L64 | 回调 | ↳ `Array.from({ length: 12 }) callback(_, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4c9b285580"></a>L66–87 | 函数 | `playMoment(stage, events, haul, room)` | （待补） | → [`verdict`](#u-79767879d2) [`isStill`](#u-80e9b8f3e6) [`faceTile`](#u-4363129d0f) [`shake`](#u-b9cf762ab7) [`move`](#u-75686fde60) [`hold`](#u-a4dcbad56d) …+1<br>← [`playTale`](#u-c13fc7f7f1) [`showEvent`](#u-d858699e2b) |
| <a id="u-3e155afa34"></a>L70 | 回调 | ↳ `events.filter(fn) callback({ type })` | （内联小回调） |  |
| <a id="u-d3f832535e"></a>L70 | 回调 | ↳ `events.filter(({ type }) => type === 'room').map(fn) callba…({ what })` | （内联小回调） |  |
| <a id="u-820a383143"></a>L71–86 | 回调 | ↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-95d2c8a2eb"></a>L79 | 回调 | 　↳ `haul.slice(0, 4).map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-3ce2c04b10"></a>L85 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/offer.js` <a id="f-fc6058f9d2"></a>

> ⚠️（代码已改，这段说明待核对）战斗后的奖励页：拿牌或拿收藏品。

- 类型 js · 91 行 · 4,448 字节 · blob `51c7da8fa9` · 解析：acorn (module) · 索引单元 32
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-616fe84b4f"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, openSheet, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-b0275dc621"></a>L3 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-bce693949b"></a>L4 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-cde343a322"></a>L5 | `./minis.js?v=20261230-89` | `clearMinis, showMinis` | [`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4) |
| <a id="u-78981125c5"></a>L6 | `./scenes.js?v=20261230-89` | `setHtml` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55) |
| <a id="u-53efb8722d"></a>L7 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-eb2e84bbb3"></a>L8 | `./views.js?v=20261230-89` | `chipMark, relicMark` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`showReward`](#u-ca6ae3f3da)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a0be919933"></a>L10 | const | `stage` | 页面主区域。 |  |
| <a id="u-9c0f099119"></a>L11 | const | `foot` | 底部操作条。 |  |
| <a id="u-6e4c8c83d4"></a>L12 | 函数 | `send()` | 发动作的函数，打开页面时设定。 | ← [`foot.addEventListener('click')`](#u-4ad847523e) |
| <a id="u-3a0460a3de"></a>L13 | let | `chosen` | 选中的是第几个。 |  |
| <a id="u-00835c7d22"></a>L15 | const | `TITLES` 键：`battle` `elite` `boss` | 三种战斗胜利后的标题。 |  |
| <a id="u-ce7f8e497f"></a>L17–23 | 函数 | `headHtml({ kind, supply, relic, chip })` | ⚠️（代码已改，这段说明待核对）战利品一行：标题、补给和掉落的收藏品。 | → [`setHtml`](#u-70530a1d12) [`icon`](#u-405ab1e4a6) [`chipMark`](#u-80b3157c06) [`relicMark`](#u-3e9a4e1fce)<br>← [`showReward`](#u-ca6ae3f3da) |
| <a id="u-c6c952a633"></a>L26 | const | `COMMON` | （待补） |  |
| <a id="u-06a3fdd84c"></a>L27 | 函数 | `themes({ brief = [] })` | （待补） | ← [`matesHtml`](#u-1c40519182) |
| <a id="u-478575d959"></a>L27 | 回调 | ↳ `brief.map(fn) callback({ id })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-01fd45f7a6"></a>L27 | 回调 | ↳ `brief.map(({ id }) => id).filter(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1c40519182"></a>L30–34 | 函数 | `matesHtml(card)` | （待补） | → [`themes`](#u-06a3fdd84c) [`icon`](#u-405ab1e4a6)<br>← [`big`](#u-24a4b76684) |
| <a id="u-45724fd5aa"></a>L32 | 回调 | ↳ `game.run.deck.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-bdc451f630"></a>L32 | 回调 | 　↳ `themes(item).some(fn) callback(id)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-21fa61be8a"></a>L36–40 | 函数 | `cardsHtml(cards)` | ⚠️（代码已改，这段说明待核对）可选的牌；窄屏上放大选中的那张，底下是小牌。 | ← [`showReward`](#u-ca6ae3f3da) |
| <a id="u-24a4b76684"></a>L37–38 | 函数 | ↳ `big(card, index)` | ⚠️（代码已改，这段说明待核对）一张可选的牌，选中的带标记。 | → [`cardHtml`](#u-ef59327f44) [`matesHtml`](#u-1c40519182) |
| <a id="u-47c0c7e4bb"></a>L42–44 | 函数 | `relicsHtml(relics)` | 首领战后可选的收藏品。 | → [`relicMark`](#u-3e9a4e1fce)<br>← [`showReward`](#u-ca6ae3f3da) |
| <a id="u-b6f427a0a1"></a>L42–44 | 回调 | ↳ `relics.map(fn) callback(relic, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6cee129fe0"></a>L47–52 | 函数 | `choose(index)` | 换选中的一项。 | ← [`stage.addEventListener('click')`](#u-6cb7471d95) |
| <a id="u-21df34c7db"></a>L54 | 函数 | `onScreen()` | 现在是不是奖励页。 | ← [`stage.addEventListener('click')`](#u-6cb7471d95) [`foot.addEventListener('click')`](#u-4ad847523e) |
| <a id="u-68ca57fb13"></a>L55 | 函数 | `taking()` | 这次拿的是牌还是收藏品。 | ← [`foot.addEventListener('click')`](#u-4ad847523e) |
| <a id="u-6cb7471d95"></a>L57–68 | 语句 | `stage.addEventListener('click')` | ⚠️（代码已改，这段说明待核对）点一项就选中，点掉落的收藏品看说明。 | → [`onScreen`](#u-21df34c7db) [`choose`](#u-6cee129fe0) [`chipMark`](#u-80b3157c06) [`relicMark`](#u-3e9a4e1fce) |
| <a id="u-d606a47e2f"></a>L57–68 | 回调 | ↳ `stage.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4ad847523e"></a>L69–74 | 语句 | `foot.addEventListener('click')` | 底部按钮：拿走选中的，或不要。 | → [`onScreen`](#u-21df34c7db) [`send`](#u-6e4c8c83d4) [`taking`](#u-68ca57fb13) |
| <a id="u-8ee34bca12"></a>L69–74 | 回调 | ↳ `foot.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ca6ae3f3da"></a>L76–91 | 函数 | `showReward(act)` | ⚠️（代码已改，这段说明待核对）打开奖励页，默认选第一个。 | → [`clearMinis`](#u-6b24baee1b) [`headHtml`](#u-ce7f8e497f) [`cardsHtml`](#u-21fa61be8a) [`relicsHtml`](#u-47c0c7e4bb) [`showMinis`](#u-3a1438ed6d)<br>← [`showRun`](#u-f61e3201b1) |

### `public/_v024/minigames/pass/expedition/js/ops.js` <a id="f-362f8e7d56"></a>

> （小结待补）

- 类型 js · 30 行 · 1,783 字节 · blob `d0b5c4521e` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/gauges.js`](#f-9456bd96ab)、[`public/_v024/minigames/pass/expedition/js/pick.js`](#f-2ad9c8565d)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)

**导出**：[`opOf`](#u-8347cffff3)、[`toneOf`](#u-8823e3a33b)、[`shortOf`](#u-36874fa9b6)、[`easeOf`](#u-082c0d03ba)、[`idOf`](#u-9f39e5502b)、[`idTone`](#u-a60fe1076d)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-da12968385"></a>L2–15 | const | `OPS` 键：`texas` `exusiai` `w` `chen` `hoshiguma` `surtr` `mlyss` `heyak` `sbell` `crow` `necras` `bluep` | （待补） |  |
| <a id="u-8347cffff3"></a>L17 | 函数 | `opOf(code)` | （待补） |  |
| <a id="u-8823e3a33b"></a>L18 | 函数 | `toneOf(code)` | （待补） | ← [`cardHtml`](#u-ef59327f44) [`paint`](#u-4f59389e6e) [`paintHero`](#u-0ed766397f) [`faceHtml`](#u-9085f46016) |
| <a id="u-36874fa9b6"></a>L20 | 函数 | `shortOf({ id, name })` | （待补） | ← [`faceHtml`](#u-9085f46016) |
| <a id="u-082c0d03ba"></a>L21 | 函数 | `easeOf(code)` | （待补） | ← [`heroHtml`](#u-97636d3571) |
| <a id="u-9f39e5502b"></a>L23 | 函数 | `idOf(key)` | （待补） | ← [`where`](#u-5af74607f1) [`board.word`](#u-8bb0e012f1) [`paint`](#u-4f59389e6e) [`person`](#u-c5d1fc5636) [`HANDLERS.play`](#u-6cd7f54f32) |
| <a id="u-b250e1b636"></a>L26 | const | `TONES` | （待补） |  |
| <a id="u-a60fe1076d"></a>L27–30 | 函数 | `idTone(who)` | （待补） | ← [`sceneHtml`](#u-627681ba6f) [`HANDLERS.play`](#u-6cd7f54f32) |
| <a id="u-0973263bed"></a>L28 | 回调 | ↳ `Object.values(OPS).find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-084cb4ab20"></a>L29 | 回调 | ↳ `[...who].reduce(fn) callback(sum, letter)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/pick.js` <a id="f-2ad9c8565d"></a>

> （小结待补）

- 类型 js · 100 行 · 4,111 字节 · blob `4eefa3c82e` · 解析：acorn (module) · 索引单元 27
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bfa1da3034"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-51cb005a76"></a>L3 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-a48c6ff590"></a>L4 | `./ops.js?v=20261230-89` | `idOf` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |
| <a id="u-237eb0b5d1"></a>L5 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |

**导出**：[`createPicker`](#u-ddec6b26fd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ddec6b26fd"></a>L8–100 | 函数 | `createPicker({ box, hand, send, label, where })` | （待补） | → [`toggle`](#u-e90b315cd8)<br>← [`createScene`](#u-11bf947dca) |
| <a id="u-614ca86ec3"></a>L12 | 函数 | ↳ `count()` | （待补） | ← [`ready`](#u-70c3aed70f) [`paint`](#u-40091730ef) [`toggle`](#u-e90b315cd8) |
| <a id="u-70c3aed70f"></a>L13 | 函数 | ↳ `ready()` | （待补） | → [`count`](#u-614ca86ec3)<br>← [`paint`](#u-40091730ef) [`confirm`](#u-2d0cbf917a) |
| <a id="u-6b6cf3ecee"></a>L15 | 函数 | ↳ `instant()` | （待补） | ← [`toggle`](#u-e90b315cd8) |
| <a id="u-40091730ef"></a>L17–22 | 函数 | ↳ `paint()` | （待补） | → [`count`](#u-614ca86ec3) [`ready`](#u-70c3aed70f)<br>← [`toggle`](#u-e90b315cd8) [`open`](#u-6d90d5fecf) |
| <a id="u-2d0cbf917a"></a>L24–31 | 函数 | ↳ `confirm()` | （待补） | → [`ready`](#u-70c3aed70f) [`close`](#u-c603b824ac)<br>← [`toggle`](#u-e90b315cd8) |
| <a id="u-e90b315cd8"></a>L33–40 | 函数 | ↳ `toggle(id)` | （待补） | → [`count`](#u-614ca86ec3) [`paint`](#u-40091730ef) [`instant`](#u-6b6cf3ecee) [`confirm`](#u-2d0cbf917a)<br>← [`createPicker`](#u-ddec6b26fd) [`card`](#u-271e7d9925) [`person`](#u-c5d1fc5636) |
| <a id="u-0cddd68864"></a>L36 | 回调 | 　↳ `chosen.filter(fn) callback(other)` | （内联小回调） |  |
| <a id="u-fdfee27077"></a>L42 | 函数 | ↳ `nameOf(id)` | （待补） | ← [`boxHtml`](#u-df60c24c00) |
| <a id="u-c40ff98944"></a>L42 | 回调 | 　↳ `game.run.battle.enemies.find(fn) callback({ uid })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-df60c24c00"></a>L44–57 | 函数 | ↳ `boxHtml()` | （待补） | → [`cardHtml`](#u-ef59327f44) [`nameOf`](#u-fdfee27077)<br>← [`open`](#u-6d90d5fecf) |
| <a id="u-b4b1194333"></a>L45 | 回调 | 　↳ `ask.cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-98f30bfc36"></a>L48 | 回调 | 　↳ `ask.options.map(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-dde3ffff5b"></a>L50–53 | 回调 | 　↳ `ask.options.map(fn) callback({ id, name }, index)` | （待补） |  |
| <a id="u-7f7868c02a"></a>L55–56 | 回调 | 　↳ `ask.options.map(fn) callback({ id, name = '', text })` | （内联小回调） |  |
| <a id="u-6d90d5fecf"></a>L59–66 | 函数 | ↳ `open(next)` | （待补） | → [`boxHtml`](#u-df60c24c00) [`paint`](#u-40091730ef)<br>← [`sync`](#u-2869ab3a25) |
| <a id="u-c603b824ac"></a>L68–75 | 函数 | ↳ `close()` | （待补） | ← [`confirm`](#u-2d0cbf917a) [`sync`](#u-2869ab3a25) |
| <a id="u-5d7d08d92c"></a>L77–80 | 回调 | ↳ `box.addEventListener('click') callback(event)` | （待补） |  |
| <a id="u-2869ab3a25"></a>L84–87 | 函数 | ↳ `sync(next)` | （待补） | → [`open`](#u-6d90d5fecf) [`close`](#u-c603b824ac) |
| <a id="u-271e7d9925"></a>L88 | 函数 | ↳ `card(uid)` | （待补） | → [`toggle`](#u-e90b315cd8) |
| <a id="u-c5d1fc5636"></a>L90–94 | 函数 | ↳ `person(uid, key)` | （待补） | → [`idOf`](#u-9f39e5502b) [`toggle`](#u-e90b315cd8) |
| <a id="u-0131e1224e"></a>L91 | 回调 | 　↳ `ask.options.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-64e16cb1b0"></a>L96–98 | 函数 | ↳ `open()` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/player.js` <a id="f-e1c0bb28c7"></a>

> ⚠️（代码已改，这段说明待核对）战斗事件播放器：把服务器返回的事件一件件演出来。

- 类型 js · 360 行 · 11,207 字节 · blob `2bde18f255` · 解析：acorn (module) · 索引单元 67
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bdb74c3390"></a>L2 | `../../play/shell.js?v=20261230-89` | `sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-446eddf031"></a>L3 | `./art.js?v=20261230-89` | `artImage, bossArt, bust, cardArt, faceOf, figure` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-5d3228df0f"></a>L4 | `./band.js?v=20261230-89` | `bandReward, bandStep` | [`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653) |
| <a id="u-a4b504fcf1"></a>L5 | `./fx.js?v=20261230-89` | `banner, move, pop, powerBeat, span, spotOf` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-51ab8afede"></a>L6 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-7acc7a80cb"></a>L7 | `./ops.js?v=20261230-89` | `idOf, idTone` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |
| <a id="u-7a7bf06550"></a>L8 | `./foe.js?v=20261230-89` | `statusName` | [`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca) |

**导出**：[`createPlayer`](#u-6e5eb2b75f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e4b0387b38"></a>L10 | const | `GOOD` | 对自己有利的状态，跳字用好的颜色。 |  |
| <a id="u-6e5eb2b75f"></a>L16–360 | 函数 | `createPlayer(board)` | ⚠️（代码已改，这段说明待核对）战斗事件播放器：按服务器给的事件一件件改画面，每件返回要停多久；可以快进或停掉。 | ← [`createScene`](#u-11bf947dca) |
| <a id="u-5663fcdedc"></a>L30–34 | 函数 | ↳ `play(name)` | 放音效，连着响的隔开一点，快进时不出声。 | ← [`HANDLERS.draw`](#u-3f080c6b7a) [`HANDLERS.shuffle`](#u-8049a1f6fd) [`HANDLERS.play`](#u-6cd7f54f32) [`HANDLERS.hit`](#u-3c5e61b993) [`HANDLERS.lose`](#u-f4bf5a4a35) [`HANDLERS.block`](#u-58d107875b) …+3 |
| <a id="u-6983d58d33"></a>L36–46 | 函数 | ↳ `wait(ms)` | 停一会儿；快进时立刻过去。 | → [`span`](#u-7e12332b1c)<br>← [`start`](#u-aab5ab3309) |
| <a id="u-b52a93305c"></a>L36–46 | 回调 | 　↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2f191017a1"></a>L42–45 | 函数 | 　　↳ `wake()` | 提前结束这次等待。 | ← [`onSkip`](#u-106857f141) [`finish`](#u-eaac0c950f) [`stop`](#u-eb403d8d9a) |
| <a id="u-25177ffba7"></a>L48 | 函数 | ↳ `unit(who)` | ⚠️（代码已改，这段说明待核对）事件里的对象是哪名敌人，我方返回空。 | ← [`spot`](#u-86e3f22598) [`note`](#u-1cf923b8a5) [`setStatus`](#u-b7da015241) [`repaint`](#u-fff5e1dca3) [`HANDLERS.hit`](#u-3c5e61b993) [`HANDLERS.lose`](#u-f4bf5a4a35) …+7 |
| <a id="u-669acc3ee1"></a>L50 | 函数 | ↳ `isAlly(who)` | （待补） | ← [`spot`](#u-86e3f22598) [`note`](#u-1cf923b8a5) [`HANDLERS.hit`](#u-3c5e61b993) [`HANDLERS.lose`](#u-f4bf5a4a35) [`HANDLERS.status`](#u-5ac0afb7a8) |
| <a id="u-86e3f22598"></a>L51 | 函数 | ↳ `spot(who)` | ⚠️（代码已改，这段说明待核对）特效该落在谁身上。 | → [`unit`](#u-25177ffba7) [`isAlly`](#u-669acc3ee1)<br>← [`HANDLERS.hit`](#u-3c5e61b993) [`HANDLERS.lose`](#u-f4bf5a4a35) [`HANDLERS.block`](#u-58d107875b) [`HANDLERS.heal`](#u-fdbe6e157c) [`HANDLERS.status`](#u-5ac0afb7a8) |
| <a id="u-1cf923b8a5"></a>L54–61 | 函数 | ↳ `note(who, change)` | （待补） | → [`isAlly`](#u-669acc3ee1) [`unit`](#u-25177ffba7) [`repaint`](#u-fff5e1dca3)<br>← [`HANDLERS.hit`](#u-3c5e61b993) [`HANDLERS.lose`](#u-f4bf5a4a35) [`HANDLERS.block`](#u-58d107875b) [`HANDLERS.heal`](#u-fdbe6e157c) |
| <a id="u-b7da015241"></a>L63–67 | 函数 | ↳ `setStatus(who, id, value)` | 改一项状态的层数，归零就去掉。 | → [`unit`](#u-25177ffba7)<br>← [`HANDLERS.status`](#u-5ac0afb7a8) |
| <a id="u-fff5e1dca3"></a>L68 | 函数 | ↳ `repaint(who)` | ⚠️（代码已改，这段说明待核对）重画我方或某名敌人。 | → [`unit`](#u-25177ffba7)<br>← [`note`](#u-1cf923b8a5) [`HANDLERS.status`](#u-5ac0afb7a8) |
| <a id="u-dab7904098"></a>L71–74 | 函数 | ↳ `strikesNext()` | （待补） | ← [`HANDLERS.play`](#u-6cd7f54f32) [`HANDLERS.summon_act`](#u-881afa64f3) [`HANDLERS.enemy_act`](#u-27654ce56b) |
| <a id="u-de13b5b619"></a>L72 | 回调 | 　↳ `rest.findIndex(fn) callback(event)` | （内联小回调） |  |
| <a id="u-684531e855"></a>L73 | 回调 | 　↳ `(end < 0 ? rest : rest.slice(0, end)).some(fn) callback(event)` | （内联小回调） |  |
| <a id="u-db928a7630"></a>L77–84 | 函数 | ↳ `HANDLERS.battle_start({ kind })` | ⚠️（代码已改，这段说明待核对）开场：强敌和首领放登场横幅。 | → [`banner`](#u-041055ce55) [`bossArt`](#u-d7c5930270) [`faceOf`](#u-7679470de3) |
| <a id="u-cd8ae21bc2"></a>L80 | 回调 | 　↳ `line.find(fn) callback(foe)` | （内联小回调） |  |
| <a id="u-11325f6207"></a>L85–88 | 函数 | ↳ `HANDLERS.turn({ n })` | 新的我方回合。 |  |
| <a id="u-180ce44678"></a>L89–92 | 函数 | ↳ `HANDLERS.turn_end()` | 我方回合结束，换成敌人回合。 |  |
| <a id="u-5f5ef82e88"></a>L93–97 | 函数 | ↳ `HANDLERS.energy({ value, n })` | 费用变化：改数字并重画，增加时稍停一下。 |  |
| <a id="u-3f080c6b7a"></a>L99–106 | 函数 | ↳ `HANDLERS.draw({ uid })` | 抽一张牌，从抽牌堆飞进手里。 | → [`spotOf`](#u-93f2abb2e7) [`play`](#u-5663fcdedc) |
| <a id="u-d01fef99ec"></a>L107–110 | 函数 | ↳ `HANDLERS.draw_stop()` | 这回合不再抽牌，提示一句。 |  |
| <a id="u-8049a1f6fd"></a>L111–118 | 函数 | ↳ `HANDLERS.shuffle({ count })` | 弃牌堆洗回抽牌堆。 | → [`move`](#u-75686fde60) [`play`](#u-5663fcdedc) |
| <a id="u-6cd7f54f32"></a>L120–151 | 函数 | ↳ `HANDLERS.play(event)` | ⚠️（代码已改，这段说明待核对）打出一张牌：扣费用、牌飞出去、主人头像跳一下，专属牌另有横幅。 | → [`strikesNext`](#u-dab7904098) [`idOf`](#u-9f39e5502b) [`play`](#u-5663fcdedc) [`powerBeat`](#u-005c020566) [`figure`](#u-3cc5bf6286) [`cardArt`](#u-f64e9e6c45) …+3 |
| <a id="u-106857f141"></a>L143 | 函数 | 　↳ `onSkip()` | （待补） | → [`wake`](#u-2f191017a1) |
| <a id="u-3c5e61b993"></a>L152–163 | 函数 | ↳ `HANDLERS.hit({ from, to, n, lost, hp, block, index, count })` | ⚠️（代码已改，这段说明待核对）攻击命中：改血量和护盾、跳数字、受击动画，多段时间隔缩短。 | → [`unit`](#u-25177ffba7) [`pop`](#u-2a3ba7b3f2) [`spot`](#u-86e3f22598) [`isAlly`](#u-669acc3ee1) [`note`](#u-1cf923b8a5) [`play`](#u-5663fcdedc) |
| <a id="u-f4bf5a4a35"></a>L165–173 | 函数 | ↳ `HANDLERS.lose({ who, n, hp, why })` | ⚠️（代码已改，这段说明待核对）不经护盾直接掉血，灼燃用自己的颜色。 | → [`unit`](#u-25177ffba7) [`pop`](#u-2a3ba7b3f2) [`spot`](#u-86e3f22598) [`isAlly`](#u-669acc3ee1) [`note`](#u-1cf923b8a5) [`play`](#u-5663fcdedc) |
| <a id="u-58d107875b"></a>L175–181 | 函数 | ↳ `HANDLERS.block({ who, n, value })` | ⚠️（代码已改，这段说明待核对）护盾变化，增加时跳数字。 | → [`note`](#u-1cf923b8a5) [`pop`](#u-2a3ba7b3f2) [`spot`](#u-86e3f22598) [`play`](#u-5663fcdedc) |
| <a id="u-fdbe6e157c"></a>L182–188 | 函数 | ↳ `HANDLERS.heal({ who, n, hp })` | ⚠️（代码已改，这段说明待核对）回复生命：改血量，真有回复时跳数字并出声。 | → [`note`](#u-1cf923b8a5) [`pop`](#u-2a3ba7b3f2) [`spot`](#u-86e3f22598) [`play`](#u-5663fcdedc) |
| <a id="u-5ac0afb7a8"></a>L190–198 | 函数 | ↳ `HANDLERS.status({ who, id, n, value })` | ⚠️（代码已改，这段说明待核对）状态层数变化，增加时跳出名字。 | → [`isAlly`](#u-669acc3ee1) [`setStatus`](#u-b7da015241) [`repaint`](#u-fff5e1dca3) [`pop`](#u-2a3ba7b3f2) [`spot`](#u-86e3f22598) [`statusName`](#u-fa99669ab9) |
| <a id="u-735ad84bcd"></a>L200–205 | 函数 | ↳ `HANDLERS.discard({ uid, why })` | 一张手牌进弃牌堆，回合结束时弃得更快。 | → [`spotOf`](#u-93f2abb2e7) |
| <a id="u-c7cd344bd3"></a>L206–211 | 函数 | ↳ `HANDLERS.exhaust({ uid })` | ⚠️（代码已改，这段说明待核对）一张牌被消耗，往上飘走。 | → [`spotOf`](#u-93f2abb2e7) |
| <a id="u-6fef953fed"></a>L213–225 | 函数 | ↳ `HANDLERS.create({ uid, to })` | （待补） | → [`pop`](#u-2a3ba7b3f2) [`spotOf`](#u-93f2abb2e7) |
| <a id="u-bbd2f53fc1"></a>L227–230 | 函数 | ↳ `HANDLERS.gauge({ id, value })` | （待补） |  |
| <a id="u-96de0edd68"></a>L231–237 | 函数 | ↳ `HANDLERS.bombs({ who, bombs })` | （待补） | → [`unit`](#u-25177ffba7) |
| <a id="u-7596f8e870"></a>L238–242 | 函数 | ↳ `HANDLERS.summon(event)` | （待补） | → [`play`](#u-5663fcdedc) |
| <a id="u-f2ecf3bebe"></a>L244–247 | 函数 | ↳ `HANDLERS.flow_form({ form })` | （待补） |  |
| <a id="u-112381d877"></a>L248–252 | 函数 | ↳ `HANDLERS.ally_level({ who, level })` | （待补） |  |
| <a id="u-881afa64f3"></a>L253 | 函数 | ↳ `HANDLERS.summon_act({ who })` | （待补） | → [`strikesNext`](#u-dab7904098) |
| <a id="u-1971a11709"></a>L254–257 | 函数 | ↳ `HANDLERS.talent({ key })` | （待补） |  |
| <a id="u-3fd4ec16b2"></a>L258–262 | 函数 | ↳ `HANDLERS.band()` | （待补） | → [`move`](#u-75686fde60) |
| <a id="u-c3008c8f3f"></a>L263–266 | 函数 | ↳ `HANDLERS.band_task(event)` | （待补） | → [`bandStep`](#u-6f947afe88) |
| <a id="u-3b5d68333f"></a>L267–270 | 函数 | ↳ `HANDLERS.band_reward(event)` | （待补） | → [`bandReward`](#u-fa017ba948) |
| <a id="u-d4400da822"></a>L271–274 | 函数 | ↳ `HANDLERS.stun({ who })` | （待补） | → [`unit`](#u-25177ffba7) |
| <a id="u-ff2b132dd7"></a>L276–279 | 函数 | ↳ `HANDLERS.aura({ uid })` | 能力牌生效，加进光环小标。 |  |
| <a id="u-3a00a16060"></a>L280–283 | 函数 | ↳ `HANDLERS.aura_fire({ uid })` | ⚠️（代码已改，这段说明待核对）光环触发，只停一小会儿。 |  |
| <a id="u-aec46be1e6"></a>L284–287 | 函数 | ↳ `HANDLERS.relic({ id })` | ⚠️（代码已改，这段说明待核对）收藏品触发，弹出它的图标。 | → [`artImage`](#u-8cb49ed446) |
| <a id="u-170a123975"></a>L289–292 | 函数 | ↳ `HANDLERS.passive({ who, name })` | 敌人被动触发，跳出名字。 | → [`unit`](#u-25177ffba7) |
| <a id="u-27654ce56b"></a>L294–298 | 函数 | ↳ `HANDLERS.enemy_act({ who })` | ⚠️（代码已改，这段说明待核对）敌人出手的动作，后面跟着攻击时等压过来再结算。 | → [`strikesNext`](#u-dab7904098) |
| <a id="u-03c245cc4a"></a>L299–303 | 函数 | ↳ `HANDLERS.bound({ who, name })` | ⚠️（代码已改，这段说明待核对）束缚生效：我方少费用，或敌人动弹不得。 | → [`pop`](#u-2a3ba7b3f2) [`unit`](#u-25177ffba7) |
| <a id="u-0b74156304"></a>L304 | 函数 | ↳ `HANDLERS.phase(event)` | 首领换阶段，等横幅放得差不多再继续。 | → [`unit`](#u-25177ffba7) |
| <a id="u-b61934e634"></a>L305–308 | 函数 | ↳ `HANDLERS.rage()` | 拖太久时全体敌人攻势上涨。 |  |
| <a id="u-f819f7d3be"></a>L309–312 | 函数 | ↳ `HANDLERS.intent({ who, intent })` | ⚠️（代码已改，这段说明待核对）换敌人头顶的意图。 | → [`unit`](#u-25177ffba7) |
| <a id="u-8e4c3bef9f"></a>L314–323 | 函数 | ↳ `HANDLERS.death({ who })` | ⚠️（代码已改，这段说明待核对）有人倒下，敌人碎散消失。 | → [`unit`](#u-25177ffba7) [`play`](#u-5663fcdedc) |
| <a id="u-bf264835ce"></a>L324 | 函数 | ↳ `HANDLERS.battle_end({ win })` | 战斗结束，停一下再换画面。 |  |
| <a id="u-aab5ab3309"></a>L327–334 | 函数 | ↳ `async start(events)` | ⚠️（代码已改，这段说明待核对）按顺序处理事件，被停掉就不再往下。 | → [`wait`](#u-6983d58d33)<br>← [`run`](#u-64d5e4f731) |
| <a id="u-64d5e4f731"></a>L338–343 | 函数 | ↳ `async run(events)` | 播放一串事件，播完才返回。 | → [`start`](#u-aab5ab3309) |
| <a id="u-eaac0c950f"></a>L345–349 | 函数 | ↳ `async finish()` | 快进到播完。 | → [`wake`](#u-2f191017a1) |
| <a id="u-eb403d8d9a"></a>L351–355 | 函数 | ↳ `stop()` | 画面要拆了，剩下的不播。 | → [`wake`](#u-2f191017a1) |
| <a id="u-a7ce0a9fa6"></a>L356–358 | 函数 | ↳ `busy()` | 是不是还在播。 |  |

### `public/_v024/minigames/pass/expedition/js/result.js` <a id="f-6ab5bb0ea1"></a>

> ⚠️（代码已改，这段说明待核对）结算页：得分明细、奖励和再来一次。

- 类型 js · 73 行 · 4,063 字节 · blob `4297a77398` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-01d79be7e3"></a>L2 | `../../play/shell.js?v=20261230-89` | `isStill, rollNumber, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-50a1db608d"></a>L3 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-8640110508"></a>L4 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-0f2f6b0ae9"></a>L5 | `./map.js?v=20261230-89` | `ACT_NAMES` | [`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc) |
| <a id="u-4fff945445"></a>L6 | `./minis.js?v=20261230-89` | `clearMinis, showMinis` | [`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4) |
| <a id="u-29af79bf3f"></a>L7 | `./scenes.js?v=20261230-89` | `setHtml` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55) |
| <a id="u-ed0da65edf"></a>L8 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-f011a8611f"></a>L9 | `./views.js?v=20261230-89` | `relicMark` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`showResult`](#u-9babbb0a50)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-19bc1bef40"></a>L11 | const | `stage` | 页面主区域。 |  |
| <a id="u-547dc22c23"></a>L12 | const | `foot` | 底部操作条。 |  |
| <a id="u-1e02efb58c"></a>L13–17 | const | `HEADS` 键：`win` `lose` `abandon` | 通关、倒下、放弃三种结局的标题和印章。 |  |
| <a id="u-de8e3c565c"></a>L19 | 函数 | `lineHtml({ name, count, score }, index)` | ⚠️（代码已改，这段说明待核对）得分明细的一行。 |  |
| <a id="u-1245af03ae"></a>L22–26 | 函数 | `coreOf(deck)` | （待补） | → [`weight`](#u-1fbc3c5468)<br>← [`showResult`](#u-9babbb0a50) |
| <a id="u-1fbc3c5468"></a>L23 | 函数 | ↳ `weight(card)` | （待补） | ← [`coreOf`](#u-1245af03ae) |
| <a id="u-d3376c9b94"></a>L24 | 回调 | ↳ `deck.filter(fn) callback({ kind })` | （内联小回调） |  |
| <a id="u-f9d36bf606"></a>L24 | 回调 | ↳ `deck.filter(({ kind }) => kind !== 'junk').map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-fc58f9ac74"></a>L25 | 回调 | ↳ `own.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-7d3786c224"></a>L28–36 | 函数 | `prizes({ settle })` | 这一局拿到的东西：缘元、新解锁的深度、本周最好。 | → [`icon`](#u-405ab1e4a6)<br>← [`showResult`](#u-9babbb0a50) |
| <a id="u-9babbb0a50"></a>L39–73 | 函数 | `showResult({ again, home })` | ⚠️（代码已改，这段说明待核对）打开结算页：海报上放队里星级最高的一位，写总分、明细和奖励。 | → [`icon`](#u-405ab1e4a6) [`clearMinis`](#u-6b24baee1b) [`setHtml`](#u-70530a1d12) [`prizes`](#u-7d3786c224) [`coreOf`](#u-1245af03ae) [`cardHtml`](#u-ef59327f44) …+3<br>← [`showRun`](#u-f61e3201b1) |
| <a id="u-542d46d849"></a>L43 | 回调 | ↳ `map.nodes.map(fn) callback(node)` | （内联小回调） |  |
| <a id="u-c50d6494e3"></a>L44 | 回调 | ↳ `map.path.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-0f98a7e9dd"></a>L53 | 回调 | ↳ `coreOf(deck).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-649bacb3b4"></a>L62 | 回调 | ↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-bed25abc89"></a>L66–72 | 函数 | ↳ `foot.onclick(event)` | 底部按钮：再来一次或回大厅，只响应一次。 |  |

### `public/_v024/minigames/pass/expedition/js/rooms.js` <a id="f-d838384eb1"></a>

> ⚠️（代码已改，这段说明待核对）行商、休整和际遇三种房间的页面和操作。

- 类型 js · 155 行 · 7,795 字节 · blob `97db54d1ce` · 解析：acorn (module) · 索引单元 54
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1e68526b22"></a>L2 | `../../play/shell.js?v=20261230-89` | `ask, esc, sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-547908f880"></a>L3 | `./art.js?v=20261230-89` | `bust` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-524a5d8511"></a>L4 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-1ec6b12660"></a>L5 | `./event.js?v=20261230-89` | `showEvent` | [`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e) |
| <a id="u-321ccf840b"></a>L6 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-e11621d764"></a>L7 | `./scenes.js?v=20261230-89` | `restScene, shopScene` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55) |
| <a id="u-5ec595eba6"></a>L8 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-f220a5e805"></a>L9 | `./tiles.js?v=20261230-89` | `bigTile` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |
| <a id="u-2c211640dc"></a>L10 | `./views.js?v=20261230-89` | `chipMark, confirmCard, pickCard, relicMark` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`showRoom`](#u-558bf20f16)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0d4aed81c3"></a>L12 | const | `stage` | 页面主区域。 |  |
| <a id="u-864a54d0ea"></a>L13 | 函数 | `send()` | 发动作的函数，打开房间时设定。 | ← [`buyCard`](#u-5cd304c41f) [`SHOP.relic`](#u-0bb0b90266) [`SHOP.chip`](#u-b5c10bd3d7) [`SHOP.sell`](#u-7b9743d7be) [`SHOP.refresh`](#u-5a1fcf0f94) [`SHOP.remove`](#u-ad3047395b) …+6 |
| <a id="u-2331c29804"></a>L15–19 | 函数 | `page(name, html, fresh)` | 换上某种房间的内容，新进来时回到顶部。 | ← [`showRoom`](#u-558bf20f16) |
| <a id="u-41fb99975e"></a>L20 | 函数 | `deckOf(uids)` | 按编号从牌组里挑出几张牌。 | ← [`SHOP.sell`](#u-7b9743d7be) [`REST.trim`](#u-f849c9acce) [`REST.refine`](#u-f861d6af34) |
| <a id="u-18f53a4c00"></a>L20 | 回调 | ↳ `game.run.deck.filter(fn) callback(card)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cc5ab09aa4"></a>L22 | 注释 | `---------- 行商 ----------` |  |  |
| <a id="u-19589a9aaf"></a>L24–25 | 函数 | `price(item)` | 价格标签，售出或买不起时换样子。 | → [`icon`](#u-405ab1e4a6)<br>← [`ware`](#u-38dc696871) [`service`](#u-dd59064a0e) [`shopHtml`](#u-cec57a9457) |
| <a id="u-33a7349619"></a>L27 | 函数 | `tag(item)` | （待补） | ← [`ware`](#u-38dc696871) [`shopHtml`](#u-cec57a9457) |
| <a id="u-38dc696871"></a>L30–31 | 函数 | `ware(kind, item, index)` | （待补） | → [`chipMark`](#u-80b3157c06) [`relicMark`](#u-3e9a4e1fce) [`price`](#u-19589a9aaf) [`tag`](#u-33a7349619)<br>← [`shopHtml`](#u-cec57a9457) |
| <a id="u-dd59064a0e"></a>L33–34 | 函数 | `service(kind, name, label, item)` | （待补） | → [`icon`](#u-405ab1e4a6) [`price`](#u-19589a9aaf)<br>← [`shopHtml`](#u-cec57a9457) |
| <a id="u-cec57a9457"></a>L36–47 | 函数 | `shopHtml()` | ⚠️（代码已改，这段说明待核对）行商页面：牌、收藏品和删牌服务。 | → [`cardHtml`](#u-ef59327f44) [`price`](#u-19589a9aaf) [`tag`](#u-33a7349619) [`shopScene`](#u-85b0f4b0db) [`ware`](#u-38dc696871) [`service`](#u-dd59064a0e) |
| <a id="u-c6c2d923b6"></a>L38–39 | 回调 | ↳ `cards.map(fn) callback(card, index)` | （内联小回调） |  |
| <a id="u-0acebba76a"></a>L42 | 回调 | ↳ `relics.map(fn) callback(relic, index)` | （内联小回调） |  |
| <a id="u-97dbaae150"></a>L42 | 回调 | ↳ `chips.map(fn) callback(chip, index)` | （内联小回调） |  |
| <a id="u-95f3641449"></a>L49–53 | 函数 | `short(item)` | 买不起就提示并返回真。 | ← [`buyCard`](#u-5cd304c41f) [`SHOP.relic`](#u-0bb0b90266) [`SHOP.chip`](#u-b5c10bd3d7) [`SHOP.remove`](#u-ad3047395b) |
| <a id="u-5cd304c41f"></a>L55–59 | 函数 | `async buyCard(index)` | 看清楚再买一张牌。 | → [`short`](#u-95f3641449) [`confirmCard`](#u-cfc79d8d1d) [`send`](#u-864a54d0ea)<br>← [`SHOP.card`](#u-4960c61fa4) |
| <a id="u-029369a4b5"></a>L61–86 | const | `SHOP` 键：`card` `relic` `chip` `sell` `refresh` `remove` | ⚠️（代码已改，这段说明待核对）行商里能做的事。 |  |
| <a id="u-4960c61fa4"></a>L62 | 函数 | ↳ `SHOP.card(index)` | 点货架上的一张牌，交给 `buyCard` 确认并购买。 | → [`buyCard`](#u-5cd304c41f) |
| <a id="u-0bb0b90266"></a>L63–67 | 函数 | ↳ `async SHOP.relic(index)` | 确认后买一件收藏品。 | → [`short`](#u-95f3641449) [`send`](#u-864a54d0ea) |
| <a id="u-b5c10bd3d7"></a>L68–72 | 函数 | ↳ `async SHOP.chip(index)` | （待补） | → [`short`](#u-95f3641449) [`send`](#u-864a54d0ea) |
| <a id="u-7b9743d7be"></a>L73–78 | 函数 | ↳ `async SHOP.sell()` | （待补） | → [`deckOf`](#u-41fb99975e) [`pickCard`](#u-1919612106) [`send`](#u-864a54d0ea) |
| <a id="u-08f4e99d09"></a>L75 | 回调 | 　↳ `sell.map(fn) callback({ uid })` | （内联小回调） |  |
| <a id="u-8cb17517f7"></a>L75 | 回调 | 　↳ `deckOf(sell.map(({ uid }) => uid)).map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-dd42e161f0"></a>L75 | 回调 | 　　↳ `sell.find(fn) callback({ uid })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-5fcbfb3755"></a>L76 | 函数 | 　↳ `ok(item)` | （待补） |  |
| <a id="u-5a1fcf0f94"></a>L79 | 函数 | ↳ `SHOP.refresh()` | （待补） | → [`send`](#u-864a54d0ea) |
| <a id="u-ad3047395b"></a>L80–85 | 函数 | ↳ `async SHOP.remove()` | 花补给删掉一张牌。 | → [`short`](#u-95f3641449) [`pickCard`](#u-1919612106) [`send`](#u-864a54d0ea) |
| <a id="u-1fa0aea829"></a>L88 | 注释 | `---------- 休整：五件事只做一样 ----------` |  |  |
| <a id="u-8191ecc02f"></a>L90–103 | 函数 | `restHtml()` | ⚠️（代码已改，这段说明待核对）休整页面：回血写实际能回多少，精修一张牌。 | → [`bigTile`](#u-1de6e05177) [`bust`](#u-82159cf128) [`restScene`](#u-ccdf633fbb) [`icon`](#u-405ab1e4a6) |
| <a id="u-8bd80558ae"></a>L93 | 回调 | ↳ `chips.map(fn) callback(chip, index)` | （内联小回调） |  |
| <a id="u-24a6007364"></a>L94–95 | 回调 | ↳ `talks.map(fn) callback({ key, name, line, boon }, index)` | （内联小回调） |  |
| <a id="u-76179ade40"></a>L105–117 | const | `REST` 键：`heal` `chip` `talk` `trim` `refine` | ⚠️（代码已改，这段说明待核对）休整时能做的事。 |  |
| <a id="u-37ec85d747"></a>L106 | 函数 | ↳ `REST.heal()` | 歇一会儿，回复生命。 | → [`send`](#u-864a54d0ea) |
| <a id="u-bab41a17f3"></a>L107 | 函数 | ↳ `REST.chip(index)` | （待补） | → [`send`](#u-864a54d0ea) |
| <a id="u-4b2aa9a2d7"></a>L108 | 函数 | ↳ `REST.talk(index)` | （待补） | → [`send`](#u-864a54d0ea) |
| <a id="u-f849c9acce"></a>L109–112 | 函数 | ↳ `async REST.trim()` | （待补） | → [`pickCard`](#u-1919612106) [`deckOf`](#u-41fb99975e) [`send`](#u-864a54d0ea) |
| <a id="u-f861d6af34"></a>L113–116 | 函数 | ↳ `async REST.refine()` | 挑一张牌精修。 | → [`pickCard`](#u-1919612106) [`deckOf`](#u-41fb99975e) [`send`](#u-864a54d0ea) |
| <a id="u-0b0f0e7752"></a>L119–122 | const | `ROOMS` 键：`shop` `rest` | ⚠️（代码已改，这段说明待核对）三种房间的画法、动作和离开按钮的字。 |  |
| <a id="u-274f1b839d"></a>L120 | 函数 | ↳ `ROOMS.shop.leave()` | 行商随时能离开。 |  |
| <a id="u-da27b6273f"></a>L121 | 函数 | ↳ `ROOMS.rest.leave()` | 休整没有离开按钮。 |  |
| <a id="u-00861fc2ac"></a>L125–129 | 函数 | `paintFoot(label)` | 底部放离开按钮，没有字就收起。 | ← [`showRoom`](#u-558bf20f16) |
| <a id="u-401e67b1a2"></a>L131–140 | 函数 | `handle(event)` | ⚠️（代码已改，这段说明待核对）房间里的点击：离开，或执行对应动作。 | → [`send`](#u-864a54d0ea) |
| <a id="u-fb8051acd8"></a>L141 | 语句 | `stage.addEventListener('click')` | 主区域的点击交给 `handle`。 |  |
| <a id="u-3fa09870dd"></a>L142 | 语句 | `document.querySelector('#go').addEventListener('click')` | 底部按钮的点击交给 `handle`。 |  |
| <a id="u-558bf20f16"></a>L145–155 | 函数 | `showRoom(act, { fresh = true, events = [] } = {})` | ⚠️（代码已改，这段说明待核对）打开或刷新一个房间，际遇带上这一步的结果。 | → [`showEvent`](#u-d858699e2b) [`paintFoot`](#u-00861fc2ac) [`page`](#u-2331c29804)<br>← [`showRun`](#u-f61e3201b1) [`step`](#u-ebd99c0a1a) |

### `public/_v024/minigames/pass/expedition/js/roster.js` <a id="f-e6da5e4a56"></a>

> ⚠️（代码已改，这段说明待核对）能带的干员名单、上次的队伍和自动编队。

- 类型 js · 30 行 · 1,169 字节 · blob `3305e47036` · 解析：acorn (module) · 索引单元 12
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)
- 引用：[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bb0b71f701"></a>L2 | `../../play/shell.js?v=20261230-89` | `api` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-72ebccc18e"></a>L3 | `./store.js?v=20261230-89` | `game` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |

**导出**：[`SIZE`](#u-72d414e48d)、[`getRoster`](#u-f32adf3dc5)、[`keepSquad`](#u-4439896a88)、[`savedSquad`](#u-356e754424)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-568641d7af"></a>L5 | const | `KEY` | 本机存储里上次队伍的键名。 |  |
| <a id="u-72d414e48d"></a>L6 | const | `SIZE` | ⚠️（代码已改，这段说明待核对）一支队伍的人数，固定四位。 |  |
| <a id="u-d1016a7ef9"></a>L7 | let | `cache` | 取过的干员名单。 |  |
| <a id="u-f32adf3dc5"></a>L10–13 | 函数 | `async getRoster({ fresh = false } = {})` | ⚠️（代码已改，这段说明待核对）能带的干员，自己的在前、借用的在后；默认用缓存，可要求重新取。 | ← [`openLobby`](#u-afeca1f2eb) [`onShow(fn)`](#u-660d61763b) [`showCodex`](#u-e842a3141b) [`showLobby`](#u-e985113852) [`showSquad`](#u-8e71105544) |
| <a id="u-02773b04e3"></a>L15–21 | 函数 | `remembered()` | 本机记下的上次队伍，读不出来就当没有。 | ← [`savedSquad`](#u-356e754424) |
| <a id="u-4439896a88"></a>L23 | 函数 | `keepSquad(members)` | 把队伍记到本机。 | ← [`refresh`](#u-8a07f86e68) |
| <a id="u-73089381ce"></a>L23 | 回调 | ↳ `members.map(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-356e754424"></a>L26–30 | 函数 | `savedSquad(roster)` | ⚠️（代码已改，这段说明待核对）上次的队伍，按干员认、不看阶段，已经没有的去掉；一位都没有就自动编好。 | → [`remembered`](#u-02773b04e3)<br>← [`showLobby`](#u-e985113852) [`showSquad`](#u-8e71105544) |
| <a id="u-7b288bd723"></a>L28 | 回调 | ↳ `keys.map(fn) callback(key)` | （内联小回调） |  |
| <a id="u-d4cd875cf9"></a>L28 | 回调 | 　↳ `roster.find(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/expedition/js/rules.js` <a id="f-c8b1615f5c"></a>

> ⚠️（代码已改，这段说明待核对）规则弹层：几条图标加一句话的说明，电脑上另有键盘操作。

- 类型 js · 22 行 · 1,167 字节 · blob `4dbeb75cf7` · 解析：acorn (module) · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)
- 引用：[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-947397b0b5"></a>L2 | `../../play/shell.js?v=20261230-89` | `openSheet` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-cbf2d8e5d2"></a>L3 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |

**导出**：[`showRules`](#u-406b637f14)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a4002dff0e"></a>L5–12 | const | `STEPS` | 规则的几条：图标、标题和一句说明。 |  |
| <a id="u-406b637f14"></a>L14–22 | 函数 | `showRules()` | ⚠️（代码已改，这段说明待核对）打开规则弹层：几条图标说明，末尾是共用样式 `.pl-keys` 的键盘操作，只在电脑上显示。 | → [`icon`](#u-405ab1e4a6)<br>← [`actions.rules`](#u-817962b459) |
| <a id="u-67b29f85ae"></a>L17–19 | 回调 | ↳ `STEPS.map(fn) callback([name, title, text])` | 规则的一条。 |  |

### `public/_v024/minigames/pass/expedition/js/scene-art.js` <a id="f-7b322578e9"></a>

> （小结待补）

- 类型 js · 38 行 · 2,411 字节 · blob `d286d0cceb` · 解析：acorn (module) · 索引单元 6
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55)、[`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1)
- 引用：[`design/scenes/scenes.json`](07-design-data.md#f-be198ba106)

**导出**：[`ROOM_SCENES`](#u-61af4d19bd)、[`PLACE_SCENES`](#u-237732f9e5)、[`sceneOf`](#u-e77fbcef80)、[`sceneUrl`](#u-c2769ace8a)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9316b42944"></a>L5 | const | `SCENES` | ⚠️（代码已改，这段说明待核对）每个际遇的场景：谁在场、色块颜色和姿势。 |  |
| <a id="u-61af4d19bd"></a>L8–24 | const | `ROOM_SCENES` 键：`pairs` `crates` `wheel` `auction` `cups` `rps` `seven` `vault` `barter` `furnace` `bench` `lake` … | （待补） |  |
| <a id="u-237732f9e5"></a>L27–30 | const | `PLACE_SCENES` 键：`shop` `rest` `chest` `pick` `win` `lose` | （待补） |  |
| <a id="u-e77fbcef80"></a>L33–36 | 函数 | `sceneOf(id, last = '')` | （待补） | ← [`backOf`](#u-eb9002ad2e) [`test('刚看过的场景不会连着出现，剧情房间除外')`](10-deploy-meta.md#u-3d196d2da1) |
| <a id="u-473a89fa29"></a>L35 | 回调 | ↳ `list.find(fn) callback(name)` | （内联小回调） |  |
| <a id="u-c2769ace8a"></a>L38 | 函数 | `sceneUrl(name)` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/scenes.js` <a id="f-26a0512c55"></a>

> ⚠️（代码已改，这段说明待核对）房间顶部的场景图：谁在场、什么颜色、什么姿势。

- 类型 js · 22 行 · 1,222 字节 · blob `528539bb26` · 解析：acorn (module) · 索引单元 8
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/scene-art.js`](#f-7b322578e9)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-29115d6a33"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-8cd70cc538"></a>L3 | `./art.js?v=20261230-89` | `artImage, figure` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-fde496ba76"></a>L4 | `./scene-art.js?v=20261230-89` | `sceneOf` | [`public/_v024/minigames/pass/expedition/js/scene-art.js`](#f-7b322578e9) |

**导出**：[`setHtml`](#u-70530a1d12)、[`shopScene`](#u-85b0f4b0db)、[`restScene`](#u-ccdf633fbb)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-44432896a1"></a>L7 | let | `seen` 键：`id` `name` | （待补） |  |
| <a id="u-eb9002ad2e"></a>L8–11 | 函数 | `backOf(id)` | （待补） | → [`sceneOf`](#u-e77fbcef80)<br>← [`setHtml`](#u-70530a1d12) |
| <a id="u-70530a1d12"></a>L14–19 | 函数 | `setHtml({ id, who = '', tone, title = '' })` | （待补） | → [`artImage`](#u-8cb49ed446) [`backOf`](#u-eb9002ad2e) [`figure`](#u-3cc5bf6286)<br>← [`sceneHtml`](#u-627681ba6f) [`headHtml`](#u-ce7f8e497f) [`showResult`](#u-9babbb0a50) [`shopScene`](#u-85b0f4b0db) [`restScene`](#u-ccdf633fbb) |
| <a id="u-85b0f4b0db"></a>L21 | 函数 | `shopScene()` | ⚠️（代码已改，这段说明待核对）行商的场景图。 | → [`setHtml`](#u-70530a1d12)<br>← [`shopHtml`](#u-cec57a9457) |
| <a id="u-ccdf633fbb"></a>L22 | 函数 | `restScene()` | ⚠️（代码已改，这段说明待核对）休整的场景图。 | → [`setHtml`](#u-70530a1d12)<br>← [`restHtml`](#u-8191ecc02f) |

### `public/_v024/minigames/pass/expedition/js/squad.js` <a id="f-346d0afca1"></a>

> ⚠️（代码已改，这段说明待核对）编队页：台上四位、可选干员、筛选和开局。

- 类型 js · 171 行 · 6,888 字节 · blob `f06d1ff2cf` · 解析：acorn (module) · 索引单元 55
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56)、[`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d7fd5dce8c"></a>L2 | `../../play/shell.js?v=20261230-89` | `api, esc, run as guard, sound, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-53018d5e79"></a>L3 | `./art.js?v=20261230-89` | `bust, figure` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-5ba6613bc7"></a>L4 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-676175d14a"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-d07e1cbda4"></a>L6 | `./lobby.js?v=20261230-89` | `currentDepth` | [`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c) |
| <a id="u-ffe7292164"></a>L7 | `./ops.js?v=20261230-89` | `easeOf, shortOf, toneOf` | [`public/_v024/minigames/pass/expedition/js/ops.js`](#f-362f8e7d56) |
| <a id="u-9573cd0a91"></a>L8 | `./roster.js?v=20261230-89` | `getRoster, keepSquad, savedSquad, SIZE` | [`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56) |
| <a id="u-28fd1db653"></a>L9 | `./store.js?v=20261230-89` | `getGuide, startRun` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-e056636694"></a>L10 | `./views.js?v=20261230-89` | `showCards, zoomCard` | [`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4) |

**导出**：[`showSquad`](#u-8e71105544)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-afbb50dd4e"></a>L12 | const | `stage` | 页面主区域。 |  |
| <a id="u-0963e5c3ad"></a>L13 | const | `foot` | ⚠️（代码已改，这段说明待核对）底部操作条。 |  |
| <a id="u-fddea62d21"></a>L14 | 函数 | `$(selector)` | 在主区域里找元素。 | ← [`paintHero`](#u-0ed766397f) [`paintFaces`](#u-4e4aa6eb87) [`paintLinks`](#u-725bb43ed0) [`paintFoot`](#u-9fef0802bf) [`refresh`](#u-8a07f86e68) |
| <a id="u-3bcd298ec8"></a>L15 | const | `EASE` | （待补） |  |
| <a id="u-594bc7c1fe"></a>L16 | let | `roster` | 能带的干员。 |  |
| <a id="u-449b875807"></a>L17 | let | `squad` | ⚠️（代码已改，这段说明待核对）这次出发的四位干员。 |  |
| <a id="u-67dd6572e2"></a>L18 | let | `seen` | （待补） |  |
| <a id="u-161d1c931b"></a>L19 | let | `preview` | 服务器算好的生命、牌组和加成。 |  |
| <a id="u-120ef430a1"></a>L20 | let | `asked` | 请求计数，只认最后一次的结果。 |  |
| <a id="u-52d3ab82b2"></a>L21 | 函数 | `onStart()` | 开局成功后调用。 | ← [`ACTIONS`](#u-8476377c19) |
| <a id="u-7c68700362"></a>L23 | 函数 | `isIn(member)` | （待补） | ← [`faceHtml`](#u-9085f46016) [`paintFoot`](#u-9fef0802bf) [`toggle`](#u-4f8183eeca) |
| <a id="u-dc26915185"></a>L24 | 函数 | `nameOf(code)` | （待补） |  |
| <a id="u-ee04d9e27c"></a>L24 | 回调 | ↳ `roster.find(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d771c0f7a4"></a>L26 | 注释 | `---------- 正在看的这一位 ----------` |  |  |
| <a id="u-0863ccd26c"></a>L29 | 函数 | `cardsOf({ aces, starting })` | （待补） | ← [`moreHtml`](#u-6380db4b31) [`ACTIONS`](#u-8476377c19) |
| <a id="u-97636d3571"></a>L31–37 | 函数 | `heroHtml(member)` | （待补） | → [`easeOf`](#u-082c0d03ba) [`figure`](#u-3cc5bf6286) [`icon`](#u-405ab1e4a6)<br>← [`paintHero`](#u-0ed766397f) |
| <a id="u-6380db4b31"></a>L39–46 | 函数 | `moreHtml(member)` | （待补） | → [`cardsOf`](#u-0863ccd26c) [`cardHtml`](#u-ef59327f44)<br>← [`paintHero`](#u-0ed766397f) |
| <a id="u-33e85ccd1a"></a>L44 | 回调 | ↳ `paths.map(fn) callback({ name, text })` | （内联小回调） |  |
| <a id="u-b95cf71c6f"></a>L45 | 回调 | ↳ `cardsOf(member).map(fn) callback(card, index)` | （内联小回调） |  |
| <a id="u-0ed766397f"></a>L48–53 | 函数 | `paintHero()` | （待补） | → [`$`](#u-fddea62d21) [`toneOf`](#u-8823e3a33b) [`heroHtml`](#u-97636d3571) [`moreHtml`](#u-6380db4b31)<br>← [`look`](#u-57dbf46f24) [`showSquad`](#u-8e71105544) |
| <a id="u-f54d149662"></a>L55 | 注释 | `---------- 能选的和选好的 ----------` |  |  |
| <a id="u-9085f46016"></a>L57–59 | 函数 | `faceHtml(member)` | （待补） | → [`isIn`](#u-7c68700362) [`toneOf`](#u-8823e3a33b) [`bust`](#u-82159cf128) [`shortOf`](#u-36874fa9b6) [`icon`](#u-405ab1e4a6) |
| <a id="u-4e4aa6eb87"></a>L61–63 | 函数 | `paintFaces()` | （待补） | → [`$`](#u-fddea62d21)<br>← [`look`](#u-57dbf46f24) [`toggle`](#u-4f8183eeca) [`showSquad`](#u-8e71105544) |
| <a id="u-725bb43ed0"></a>L66–71 | 函数 | `paintLinks()` | （待补） | → [`$`](#u-fddea62d21)<br>← [`refresh`](#u-8a07f86e68) |
| <a id="u-f0157483d1"></a>L69 | 回调 | ↳ `links.map(fn) callback({ ops, text, cards })` | （内联小回调） |  |
| <a id="u-115bfa429a"></a>L69 | 回调 | 　↳ `cards.map(fn) callback({ name })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6a36505928"></a>L74 | 函数 | `foeHtml({ foe_hp: rate })` | （待补） | ← [`paintFoot`](#u-9fef0802bf) |
| <a id="u-9fef0802bf"></a>L76–82 | 函数 | `paintFoot()` | （待补） | → [`isIn`](#u-7c68700362) [`currentDepth`](#u-ed737d843f) [`$`](#u-fddea62d21) [`icon`](#u-405ab1e4a6) [`foeHtml`](#u-6a36505928)<br>← [`refresh`](#u-8a07f86e68) [`look`](#u-57dbf46f24) |
| <a id="u-8a07f86e68"></a>L85–102 | 函数 | `async refresh()` | ⚠️（代码已改，这段说明待核对）队伍变了：记到本机、重画，再向服务器要合计；旧请求的结果丢掉。 | → [`keepSquad`](#u-4439896a88) [`paintLinks`](#u-725bb43ed0) [`paintFoot`](#u-9fef0802bf) [`$`](#u-fddea62d21)<br>← [`toggle`](#u-4f8183eeca) [`showSquad`](#u-8e71105544) |
| <a id="u-14dd216b3b"></a>L94 | 回调 | ↳ `squad.map(fn) callback(member)` | （内联小回调） |  |
| <a id="u-57dbf46f24"></a>L104–114 | 函数 | `look(member)` | （待补） | → [`toggle`](#u-4f8183eeca) [`paintHero`](#u-0ed766397f) [`paintFaces`](#u-4e4aa6eb87) [`paintFoot`](#u-9fef0802bf)<br>← [`ACTIONS`](#u-8476377c19) |
| <a id="u-4f8183eeca"></a>L116–126 | 函数 | `toggle()` | ⚠️（代码已改，这段说明待核对）点一位干员：在台上就下来，不在就站到选中的位置，再跳到下一个空位。 | → [`isIn`](#u-7c68700362) [`paintFaces`](#u-4e4aa6eb87) [`refresh`](#u-8a07f86e68)<br>← [`look`](#u-57dbf46f24) |
| <a id="u-8cf7fea821"></a>L117 | 回调 | ↳ `squad.filter(fn) callback(member)` | （内联小回调） |  |
| <a id="u-8476377c19"></a>L128–137 | const | `ACTIONS` | ⚠️（代码已改，这段说明待核对）编队页里按选择器分派的点击动作，从上到下匹配。 | → [`look`](#u-57dbf46f24) [`zoomCard`](#u-af129d82d0) [`cardsOf`](#u-0863ccd26c) [`showCards`](#u-dac857cd08) [`run`](#u-2bce4433bc) [`startRun`](#u-5ceab8e32c) …+2 |
| <a id="u-3db21bb20f"></a>L129 | 回调 | ↳ `(anonymous fn)(node)` | （内联小回调） |  |
| <a id="u-a036302c67"></a>L129 | 回调 | 　↳ `roster.find(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e2e218880d"></a>L130 | 回调 | ↳ `(anonymous fn)(node)` | （内联小回调） |  |
| <a id="u-3daaac19ce"></a>L131 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-f723f7e9ab"></a>L133–136 | 回调 | ↳ `async (anonymous fn)(node)` | ⚠️（代码已改，这段说明待核对）选中台上的一个位置。 |  |
| <a id="u-68c994f84a"></a>L134 | 回调 | 　↳ `guard(node) callback()` | （内联小回调） |  |
| <a id="u-e06f472fd1"></a>L134 | 回调 | 　　↳ `squad.map(fn) callback(member)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-4410ea651b"></a>L139–148 | 函数 | `handle(event)` | ⚠️（代码已改，这段说明待核对）编队页的点击：找到第一个匹配的动作执行。 |  |
| <a id="u-2cf61c194c"></a>L149 | 语句 | `stage.addEventListener('click')` | 主区域的点击交给 `handle`。 |  |
| <a id="u-c02b4dcfbe"></a>L150 | 语句 | `foot.addEventListener('click')` | （待补） |  |
| <a id="u-8e71105544"></a>L152–171 | 函数 | `async showSquad(start)` | ⚠️（代码已改，这段说明待核对）打开编队页：搭好骨架、取名单、放上上次的队伍并刷新合计。 | → [`getGuide`](#u-4e8ccdd847) [`getRoster`](#u-f32adf3dc5) [`savedSquad`](#u-356e754424) [`paintHero`](#u-0ed766397f) [`paintFaces`](#u-4e4aa6eb87) [`refresh`](#u-8a07f86e68)<br>← [`go`](#u-410a59cce0) |
| <a id="u-7db302faa7"></a>L163 | 回调 | ↳ `getGuide().catch(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/stage-plan.js` <a id="f-54e9e65e7e"></a>

> （小结待补）

- 类型 js · 81 行 · 4,566 字节 · blob `02923455ac` · 解析：acorn (module) · 索引单元 21
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d)
- 引用：[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)

**导出**：[`UNIT`](#u-30000cbbc6)、[`byFront`](#u-6d627ab25f)、[`planStage`](#u-bf048b5a7f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0752ea2ee6"></a>L1 | 注释 | `作战舞台的站位：一到三位干员在左、召唤物在他们前面、敌人在右，中间留出打击的空间。只做计算，画和摆…` |  |  |
| <a id="u-08f640c063"></a>L2 | 注释 | `width、height 是场地里去掉留边以后的大小，rem 是设计稿 100 像素现在有多大，返…` |  |  |
| <a id="u-1f449b2bb4"></a>L5 | const | `HAND` | （待补） |  |
| <a id="u-14422177f5"></a>L6 | const | `DESK` | （待补） |  |
| <a id="u-7357a6003d"></a>L7 | const | `HUD` | （待补） |  |
| <a id="u-192952df77"></a>L9 | const | `NAME` | （待补） |  |
| <a id="u-79950428ea"></a>L11 | const | `INTENT` | （待补） |  |
| <a id="u-30000cbbc6"></a>L13 | const | `UNIT` | （待补） |  |
| <a id="u-2bbfe6667a"></a>L16 | const | `FRONT` | （待补） |  |
| <a id="u-6d627ab25f"></a>L17 | 函数 | `byFront(squad)` | （待补） | ← [`createCast`](#u-a5212cd06c) [`relayout`](#u-9a1bc56c9a) [`cast.hurtTeam`](#u-da9c3cd3b6) [`test('重装和近卫站在前面')`](10-deploy-meta.md#u-b793171c87) |
| <a id="u-672c04636d"></a>L17 | 回调 | ↳ `[...squad].sort(fn) callback(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0eeecf11b5"></a>L20 | const | `CROWD` | （待补） |  |
| <a id="u-bf048b5a7f"></a>L27–81 | 函数 | `planStage({ width, height, rem, ops = 3, summons = [], foes = 1, boss = -1 })` | （待补） | ← [`measure`](#u-88c06d1052) [`plans`](10-deploy-meta.md#u-1c68c0d994) |
| <a id="u-1b3a477630"></a>L36 | 回调 | ↳ `summons.some(fn) callback(small)` | （内联小回调） |  |
| <a id="u-006aedacb9"></a>L41 | 回调 | ↳ `Array.from({ length: ops }) callback(_, index)` | （内联小回调） |  |
| <a id="u-d6212353e6"></a>L45–52 | 回调 | ↳ `summons.map(fn) callback(small)` | （待补） |  |
| <a id="u-aae7d207ea"></a>L59 | 回调 | ↳ `Array.from({ length: foes }) callback(_, index)` | （内联小回调） |  |
| <a id="u-5bd8eb30e0"></a>L60 | 回调 | ↳ `shares.reduce(fn) callback(sum, share)` | （内联小回调） |  |
| <a id="u-44b55d92d0"></a>L62 | 回调 | ↳ `shares.map(fn) callback(_, index)` | （内联小回调） |  |
| <a id="u-6cfbe1d8fa"></a>L62 | 回调 | ↳ `shares.map((_, index) => index).sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-7486f868d9"></a>L65–72 | 回调 | ↳ `order.forEach(fn) callback(index, seat)` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/store.js` <a id="f-d1251965d5"></a>

> ⚠️（代码已改，这段说明待核对）页面共用的状态和远征接口：取总览、开局、执行动作、错误提示和快速战斗开关。

- 类型 js · 91 行 · 3,081 字节 · blob `3327feada5` · 解析：acorn (module) · 索引单元 13
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/explain.js`](#f-06758d865a)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/moments.js`](#f-6a69296bef)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/pick.js`](#f-2ad9c8565d)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)
- 引用：[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-408b45139e"></a>L2 | `../../play/shell.js?v=20261230-89` | `api, requestId, setBalance, toast` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |

**导出**：[`game`](#u-365dee77e6)、[`getGuide`](#u-4e8ccdd847)、[`loadState`](#u-6790104b5f)、[`isStale`](#u-494dd98821)、[`startRun`](#u-5ceab8e32c)、[`report`](#u-03cd02ea6d)、[`act`](#u-72739bbdeb)、[`pace`](#u-3208fcc154)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-365dee77e6"></a>L5–13 | const | `game` 键：`progress` `daily` `weekCleared` `step` `run` `outdated` | ⚠️（代码已改，这段说明待核对）页面共用的状态：进度、奖励次数、本周首通、步数和这一局。 |  |
| <a id="u-a3d150ae9f"></a>L15 | let | `guide` | 规则数据的请求，成功后一直留着。 |  |
| <a id="u-4e8ccdd847"></a>L17–23 | 函数 | `getGuide()` | 取状态、深度等说明，只取一次；失败了下次重新取。 | ← [`status`](#u-f935285082) [`showCodex`](#u-e842a3141b) [`showLobby`](#u-e985113852) [`showSquad`](#u-8e71105544) [`keywordRows`](#u-fdbe3af8aa) |
| <a id="u-881f400c92"></a>L18–21 | 回调 | ↳ `api('expedition/guide').catch(fn) callback(error)` | 取失败就清掉缓存，再把错误抛出去。 |  |
| <a id="u-6790104b5f"></a>L26–32 | 函数 | `async loadState()` | ⚠️（代码已改，这段说明待核对）取总览并更新共用状态。 | ← [`afterResult`](#u-2fcc82015e) [`onShow(fn)`](#u-660d61763b) [`startRun`](#u-5ceab8e32c) [`act`](#u-72739bbdeb) |
| <a id="u-494dd98821"></a>L35 | 函数 | `isStale(error)` | 错误是不是“进度对不上”。 | ← [`arrive`](#u-0b8426b9aa) [`step`](#u-ebd99c0a1a) [`send`](#u-5ff7301b83) [`startRun`](#u-5ceab8e32c) [`report`](#u-03cd02ea6d) [`act`](#u-72739bbdeb) |
| <a id="u-5ceab8e32c"></a>L41–52 | 函数 | `async startRun(depth, squad)` | 开局，带请求编号；服务器说已有一局时取回那一局接着打。 | → [`isStale`](#u-494dd98821) [`loadState`](#u-6790104b5f)<br>← [`start`](#u-091cd3ef63) [`ACTIONS`](#u-8476377c19) |
| <a id="u-03cd02ea6d"></a>L55–59 | 函数 | `report(error)` | 统一的错误提示；登录失效不在这里提示，进度不符时说明已换成最新。 | → [`isStale`](#u-494dd98821)<br>← [`arrive`](#u-0b8426b9aa) [`step`](#u-ebd99c0a1a) [`send`](#u-5ff7301b83) |
| <a id="u-72739bbdeb"></a>L65–81 | 函数 | `async act(action)` | 执行一个动作并更新局面，可以放心重发；进度不符时先取回最新局面再抛错，结算时更新缘元和奖励次数。 | → [`isStale`](#u-494dd98821) [`loadState`](#u-6790104b5f) [`setBalance`](#u-ed0fb42357)<br>← [`step`](#u-ebd99c0a1a) [`send`](#u-5ff7301b83) [`go`](#u-2e9091b296) |
| <a id="u-06d801f04d"></a>L83 | const | `FAST_KEY` | 本机存储里“快速战斗”的键名。 |  |
| <a id="u-3208fcc154"></a>L85–91 | const | `pace` 键：`fast` `set` | 战斗动画快不快，记在这台设备上。 |  |
| <a id="u-db92529b7a"></a>L87–90 | 函数 | ↳ `pace.set(on)` | 切换快速战斗并记下来。 |  |

### `public/_v024/minigames/pass/expedition/js/tales-b.js` <a id="f-dc93f3fbf8"></a>

> （小结待补）

- 类型 js · 253 行 · 14,210 字节 · blob `e391574176` · 解析：acorn (module) · 索引单元 76
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3ff73737ff"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, isStill, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-34ec95593d"></a>L3 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-20ce3759ee"></a>L4 | `./field.js?v=20261230-89` | `boxOf` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-ae176df407"></a>L5 | `./fx.js?v=20261230-89` | `move, shake` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-5ce0136c5c"></a>L6 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-c5fffa0c0a"></a>L7 | `./stage-plan.js?v=20261230-89` | `UNIT` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](#f-54e9e65e7e) |
| <a id="u-3d53257408"></a>L8 | `./tales-kit.js?v=20261230-89` | `acts, burnTo, flash, flood, markCard, prop, react, scatter, spotIn, tagOf, weather` | [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f) |
| <a id="u-6ce844721c"></a>L9 | `./tiles.js?v=20261230-89` | `bigTile, slotOf` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |
| <a id="u-756b67697e"></a>L10 | `./units/index.js?v=20261230-89` | `createUnits` | [`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f) |

**导出**：[`MORE_TALES`](#u-9064564f17)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-6c7cffbd47"></a>L12 | 函数 | `told(events, what)` | （待补） | ← [`muelsyse.after`](#u-1ba93eab4c) [`muelsyse.play`](#u-173ea5b890) [`sbell.play`](#u-aa6490a7f3) [`crow.play`](#u-4dd45c1d5a) [`necras.play`](#u-2cc13c66bf) |
| <a id="u-d66837ae09"></a>L12 | 回调 | ↳ `events.filter(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-6ea706cc3e"></a>L14 | 注释 | `---------- 九个缪缪 ----------` |  |  |
| <a id="u-2cdb7dec41"></a>L16 | const | `MLYSS` | （待补） |  |
| <a id="u-5724cab66e"></a>L17 | let | `crowd` | （待补） |  |
| <a id="u-8a48b06b29"></a>L20–49 | 函数 | `standIn(pool, { asked, found }, melted)` | （待补） | → [`createUnits`](#u-aeeba99d6f) [`boxOf`](#u-d5b2db9e6e) [`spotIn`](#u-7e7f8b7fc9) [`isStill`](#u-80e9b8f3e6)<br>← [`muelsyse.after`](#u-1ba93eab4c) |
| <a id="u-9765034b05"></a>L29 | 回调 | ↳ `asked.map(fn) callback({ at })` | （内联小回调） |  |
| <a id="u-ce535df840"></a>L33–41 | 回调 | ↳ `cells.forEach(fn) callback(cell, index)` | （待补） |  |
| <a id="u-b1cb1cbb1b"></a>L40 | 回调 | 　↳ `unit.ready.then(fn) callback()` | （内联小回调） |  |
| <a id="u-7c6dd2ea21"></a>L40 | 回调 | 　　↳ `setTimeout(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a41b68a2f4"></a>L42–47 | 回调 | ↳ `setInterval(fn) callback()` | ⚠️（代码已改，这段说明待核对）空闲时每隔几秒让随机一名敌人闪动一下。 |  |
| <a id="u-41d355f593"></a>L51–84 | const | `muelsyse` 键：`board` `after` `play` | （待补） |  |
| <a id="u-dd0f15a56c"></a>L52–61 | 函数 | ↳ `muelsyse.board({ board, options })` | （待补） |  |
| <a id="u-83f0415ccc"></a>L53 | 回调 | 　↳ `board.asked.map(fn) callback({ at, near: steps })` | （内联小回调） |  |
| <a id="u-2337da3275"></a>L54–58 | 函数 | 　↳ `cell(_, index)` | （待补） | → [`slotOf`](#u-62f578b0dd) |
| <a id="u-1ba93eab4c"></a>L62–77 | 函数 | ↳ `muelsyse.after({ box, board, events })` | （待补） | → [`told`](#u-6c7cffbd47) [`standIn`](#u-8a48b06b29) [`scatter`](#u-c17b3f6052) [`spotIn`](#u-7e7f8b7fc9) |
| <a id="u-7292dc4315"></a>L65 | 回调 | 　↳ `[0, 1, 2, 3, 4, 5, 6, 7, 8].filter(fn) callback(index)` | （内联小回调） |  |
| <a id="u-d11febfc15"></a>L65 | 回调 | 　　↳ `board.asked.some(fn) callback({ at })` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f068680a42"></a>L68–76 | 回调 | 　↳ `melted.forEach(fn) callback(index, order)` | （待补） |  |
| <a id="u-edde84dc6f"></a>L71–75 | 回调 | 　　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-173ea5b890"></a>L78–83 | 函数 | ↳ `muelsyse.play({ stage, events })` | （待补） | → [`told`](#u-6c7cffbd47) [`react`](#u-5895690603) |
| <a id="u-8de1c63bf3"></a>L86 | 注释 | `---------- 只许带走两页 ----------` |  |  |
| <a id="u-03261287ae"></a>L88–117 | const | `holhaiya` 键：`board` `play` | （待补） |  |
| <a id="u-20f50f07a4"></a>L89–97 | 函数 | ↳ `holhaiya.board({ board, options, done })` | （待补） | → [`tagOf`](#u-b658c4a10c) [`weather`](#u-6cedf49c38) [`prop`](#u-913a1da4d4) [`cardHtml`](#u-ef59327f44) [`bigTile`](#u-1de6e05177) [`acts`](#u-46d2c00f5a) …+1 |
| <a id="u-4aa19fe992"></a>L91 | 回调 | 　↳ `Array.from({ length: max }) callback(_, index)` | （内联小回调） |  |
| <a id="u-ee38bf5ba2"></a>L98–116 | 函数 | ↳ `holhaiya.play({ box, stage, choice, before })` | （待补） | → [`cardHtml`](#u-ef59327f44) [`bigTile`](#u-1de6e05177) [`flash`](#u-fe40353955) [`prop`](#u-913a1da4d4) [`scatter`](#u-c17b3f6052) [`boxOf`](#u-d5b2db9e6e) …+1 |
| <a id="u-a2a75f7588"></a>L112 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-89f74d02ec"></a>L119 | 注释 | `---------- 三声铃 ----------` |  |  |
| <a id="u-a61ae8facd"></a>L121–157 | const | `sbell` 键：`board` `play` | （待补） |  |
| <a id="u-89738600f5"></a>L122–132 | 函数 | ↳ `sbell.board({ board, options })` | （待补） | → [`acts`](#u-46d2c00f5a) [`weather`](#u-6cedf49c38) |
| <a id="u-fee6df0ae2"></a>L125–129 | 函数 | 　↳ `bell(_, index)` | （待补） | → [`prop`](#u-913a1da4d4) |
| <a id="u-5f450707f4"></a>L126 | 回调 | 　　↳ `board.acts.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-da6e2668dd"></a>L130 | 回调 | 　↳ `board.acts.map(fn) callback({ id, name, text })` | （内联小回调） |  |
| <a id="u-aa6490a7f3"></a>L133–156 | 函数 | ↳ `sbell.play({ box, stage, events })` | （待补） | → [`told`](#u-6c7cffbd47) [`move`](#u-75686fde60) [`swing`](#u-d4db18180a) [`spotIn`](#u-7e7f8b7fc9) [`flash`](#u-fe40353955) [`shake`](#u-b9cf762ab7) |
| <a id="u-d4db18180a"></a>L138 | 函数 | 　↳ `swing(far)` | （待补） | ← [`sbell.play`](#u-aa6490a7f3) |
| <a id="u-c7bb169f58"></a>L138 | 回调 | 　　↳ `[0, far, -far * 0.8, far * 0.5, -far * 0.25, 0].map(fn) cal…(turn)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a583cf2ba2"></a>L139–154 | 回调 | 　↳ `rings.forEach(fn) callback(_, index)` | （待补） |  |
| <a id="u-c8829b0c04"></a>L140–153 | 回调 | 　　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-1dea2e7e1d"></a>L159 | 注释 | `---------- 一镰一排 ----------` |  |  |
| <a id="u-b3f30a244b"></a>L161–194 | const | `crow` 键：`board` `play` | （待补） |  |
| <a id="u-b73c70a4d5"></a>L162–168 | 函数 | ↳ `crow.board({ board, options })` | （待补） | → [`cut`](#u-30a536fdea) |
| <a id="u-30a536fdea"></a>L164 | 函数 | 　↳ `cut(index, down)` | （待补） | → [`slotOf`](#u-62f578b0dd) [`prop`](#u-913a1da4d4)<br>← [`crow.board`](#u-b73c70a4d5) |
| <a id="u-da6b81dbaf"></a>L165 | 函数 | 　↳ `cell({ face, cut: gone })` | （待补） | → [`prop`](#u-913a1da4d4) [`tagOf`](#u-b658c4a10c) |
| <a id="u-eb0e5133ec"></a>L166 | 回调 | 　↳ `Array.from({ length: size }) callback(_, row)` | （内联小回调） |  |
| <a id="u-4c363e5da1"></a>L167 | 回调 | 　↳ `[0, 1, 2].map(fn) callback(col)` | （内联小回调） |  |
| <a id="u-4dd45c1d5a"></a>L169–193 | 函数 | ↳ `crow.play({ box, stage, events, before })` | （待补） | → [`told`](#u-6c7cffbd47) [`spotIn`](#u-7e7f8b7fc9) [`flash`](#u-fe40353955) [`prop`](#u-913a1da4d4) [`react`](#u-5895690603) [`scatter`](#u-c17b3f6052) …+1 |
| <a id="u-8c0fd5c507"></a>L183–191 | 回调 | 　↳ `swing.cells.forEach(fn) callback(index, order)` | （待补） |  |
| <a id="u-98ef58c89e"></a>L186–190 | 回调 | 　　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-0cee36dfee"></a>L196 | 注释 | `---------- 点名册 ----------` |  |  |
| <a id="u-1a3c829f8f"></a>L198–225 | const | `necras` 键：`board` `marked` `play` | （待补） |  |
| <a id="u-92108f1714"></a>L199–207 | 函数 | ↳ `necras.board({ options, done }, run)` | （待补） | → [`markCard`](#u-5d255dff12) [`prop`](#u-913a1da4d4) |
| <a id="u-010ea1de5c"></a>L200 | 回调 | 　↳ `options.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-b7d90b5f90"></a>L202 | 回调 | 　↳ `(call?.effects \|\| []).map(fn) callback(text, index)` | （内联小回调） |  |
| <a id="u-8bf5a0b2e9"></a>L203 | 回调 | 　↳ `run.deck.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-60fc022273"></a>L204 | 回调 | 　↳ `Array.from({ length: 6 }) callback(_, index)` | （内联小回调） |  |
| <a id="u-2018fc4a51"></a>L208–214 | 函数 | ↳ `necras.marked(box, cards)` | （待补） | → [`move`](#u-75686fde60) |
| <a id="u-5cd3acde7a"></a>L209 | 回调 | 　↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-2cc13c66bf"></a>L215–224 | 函数 | ↳ `necras.play({ box, stage, events, sent, spots })` | （待补） | → [`told`](#u-6c7cffbd47) [`spotIn`](#u-7e7f8b7fc9) [`burnTo`](#u-4ae139de1d) [`move`](#u-75686fde60) [`flood`](#u-740f6edcc6) |
| <a id="u-d107cd5acf"></a>L219 | 回调 | 　↳ `sent.forEach(fn) callback(card, index)` | （内联小回调） |  |
| <a id="u-694dafad6b"></a>L221 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-b6070e609d"></a>L227 | 注释 | `---------- 没人碰的点心 ----------` |  |  |
| <a id="u-1087155dc6"></a>L229–251 | const | `bluep` 键：`board` `play` | （待补） |  |
| <a id="u-72cd45e024"></a>L230–236 | 函数 | ↳ `bluep.board({ options, done, did })` | （待补） | → [`acts`](#u-46d2c00f5a) [`prop`](#u-913a1da4d4) |
| <a id="u-2d2a3dea13"></a>L232 | 回调 | 　↳ `options.find(fn) callback({ id })` | （内联小回调） |  |
| <a id="u-a9d56f0ec2"></a>L237–250 | 函数 | ↳ `bluep.play({ stage, choice })` | （待补） | → [`react`](#u-5895690603) [`flash`](#u-fe40353955) [`flood`](#u-740f6edcc6) |
| <a id="u-f8286ae2ae"></a>L245–248 | 回调 | 　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-9064564f17"></a>L253 | const | `MORE_TALES` 键：`st_muelsyse` `st_holhaiya` `st_sbell2` `st_crow` `st_necras` `st_bluep` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/tales-kit.js` <a id="f-0ae4a9167f"></a>

> （小结待补）

- 类型 js · 97 行 · 4,968 字节 · blob `b3f89f3c39` · 解析：acorn (module) · 索引单元 22
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bde0e07222"></a>L2 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-75c6753c49"></a>L3 | `./field.js?v=20261230-89` | `boxOf` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |
| <a id="u-28864b00ab"></a>L4 | `./fx.js?v=20261230-89` | `move` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-5afc27ab53"></a>L5 | `./tiles.js?v=20261230-89` | `faceArt, toneOf` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |
| <a id="u-105c7633af"></a>L6 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |

**导出**：[`prop`](#u-913a1da4d4)、[`weather`](#u-6cedf49c38)、[`acts`](#u-46d2c00f5a)、[`markCard`](#u-5d255dff12)、[`tagOf`](#u-b658c4a10c)、[`wait`](#u-b266591fe2)、[`flash`](#u-fe40353955)、[`spotIn`](#u-7e7f8b7fc9)、[`scatter`](#u-c17b3f6052)、[`slice`](#u-70715794bf)、[`burnTo`](#u-4ae139de1d)、[`flood`](#u-740f6edcc6)、[`react`](#u-5895690603)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-913a1da4d4"></a>L8 | 函数 | `prop(name, cls = '')` | （待补） | ← [`holhaiya.board`](#u-20f50f07a4) [`holhaiya.play`](#u-ee38bf5ba2) [`bell`](#u-fee6df0ae2) [`cut`](#u-30a536fdea) [`cell`](#u-da6b81dbaf) [`crow.play`](#u-4dd45c1d5a) …+7 |
| <a id="u-6cedf49c38"></a>L11 | 函数 | `weather(kind)` | （待补） | ← [`holhaiya.board`](#u-20f50f07a4) [`sbell.board`](#u-89738600f5) [`texas.board`](#u-762dd960ef) [`exusiai.board`](#u-88404c69cc) [`surtr.board`](#u-86605963db) |
| <a id="u-46d2c00f5a"></a>L14–17 | 函数 | `acts(options, id)` | （待补） | ← [`holhaiya.board`](#u-20f50f07a4) [`sbell.board`](#u-89738600f5) [`bluep.board`](#u-72cd45e024) [`hoshiguma.board`](#u-5518c410f6) |
| <a id="u-8734fc883f"></a>L15 | 回调 | ↳ `options.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-5d255dff12"></a>L20 | 函数 | `markCard(card, able, cls = '')` | （待补） | → [`cardHtml`](#u-ef59327f44)<br>← [`necras.board`](#u-92108f1714) [`texas.board`](#u-762dd960ef) [`chen.board`](#u-4cfaa87ee3) |
| <a id="u-b658c4a10c"></a>L23 | 函数 | `tagOf(face)` | （待补） | → [`toneOf`](#u-59b013dc33) [`faceArt`](#u-6022952e28)<br>← [`holhaiya.board`](#u-20f50f07a4) [`cell`](#u-da6b81dbaf) [`crow.play`](#u-4dd45c1d5a) [`bottleHtml`](#u-01bc0d7f00) |
| <a id="u-b266591fe2"></a>L25–27 | 函数 | `wait(ms)` | （待补） |  |
| <a id="u-c04f8eafb0"></a>L25–27 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fe40353955"></a>L30–37 | 函数 | `flash(box, html, cls, frames, ms, options = {})` | （待补） | → [`move`](#u-75686fde60)<br>← [`holhaiya.play`](#u-ee38bf5ba2) [`sbell.play`](#u-aa6490a7f3) [`crow.play`](#u-4dd45c1d5a) [`bluep.play`](#u-a9d56f0ec2) [`scatter`](#u-c17b3f6052) [`slice`](#u-70715794bf) …+5 |
| <a id="u-eab2c3cfc3"></a>L35 | 函数 | ↳ `then()` | （待补） |  |
| <a id="u-7e7f8b7fc9"></a>L40–43 | 函数 | `spotIn(box, node)` | （待补） | → [`boxOf`](#u-d5b2db9e6e)<br>← [`choose`](#u-e7b842330f) [`standIn`](#u-8a48b06b29) [`muelsyse.after`](#u-1ba93eab4c) [`sbell.play`](#u-aa6490a7f3) [`crow.play`](#u-4dd45c1d5a) [`necras.play`](#u-2cc13c66bf) …+4 |
| <a id="u-c17b3f6052"></a>L46–56 | 函数 | `scatter(box, at, { tone = '#fff', count = 14, far = 1.6, ms = 700, cls = '' } = {})` | （待补） | → [`flash`](#u-fe40353955)<br>← [`muelsyse.after`](#u-1ba93eab4c) [`holhaiya.play`](#u-ee38bf5ba2) [`crow.play`](#u-4dd45c1d5a) [`exusiai.play`](#u-3c05e4d611) [`w.play`](#u-9d9bc383b2) [`surtr.play`](#u-c60719dadf) |
| <a id="u-70715794bf"></a>L59–69 | 函数 | `slice(box, card, at, delay = 0)` | （待补） | → [`flash`](#u-fe40353955) [`cardHtml`](#u-ef59327f44)<br>← [`texas.play`](#u-82a95d69e4) |
| <a id="u-4ae139de1d"></a>L72–79 | 函数 | `burnTo(box, card, from, to, delay = 0)` | （待补） | → [`flash`](#u-fe40353955) [`cardHtml`](#u-ef59327f44)<br>← [`necras.play`](#u-2cc13c66bf) |
| <a id="u-740f6edcc6"></a>L82–84 | 函数 | `flood(box, tone, ms = 500, peak = 1)` | （待补） | → [`flash`](#u-fe40353955)<br>← [`necras.play`](#u-2cc13c66bf) [`bluep.play`](#u-a9d56f0ec2) [`w.play`](#u-9d9bc383b2) [`chen.play`](#u-2b73a34fe4) [`hoshiguma.play`](#u-87826c4d7b) |
| <a id="u-5895690603"></a>L87–97 | 函数 | `react(stage, kind = 'nod')` | （待补） | → [`move`](#u-75686fde60)<br>← [`muelsyse.play`](#u-173ea5b890) [`holhaiya.play`](#u-ee38bf5ba2) [`crow.play`](#u-4dd45c1d5a) [`bluep.play`](#u-a9d56f0ec2) [`exusiai.play`](#u-3c05e4d611) [`w.play`](#u-9d9bc383b2) …+1 |
| <a id="u-cb3d807534"></a>L93 | 回调 | ↳ `[0, -1.5, 0, -1.5, 0, -1, 0].map(fn) callback(y)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/tales.js` <a id="f-23c6b08f53"></a>

> （小结待补）

- 类型 js · 195 行 · 10,773 字节 · blob `caf3d68a6e` · 解析：acorn (module) · 索引单元 58
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)
- 引用：[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-712d6e6569"></a>L3 | `../../play/shell.js?v=20261230-89` | `esc, sound` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-5dcf31b76b"></a>L4 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-ba2495477a"></a>L5 | `./fx.js?v=20261230-89` | `move, shake` | [`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7) |
| <a id="u-561d163130"></a>L6 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-aacc0cc4c6"></a>L7 | `./tales-b.js?v=20261230-89` | `MORE_TALES` | [`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8) |
| <a id="u-52e5e74dfe"></a>L8 | `./tales-kit.js?v=20261230-89` | `acts, flash, flood, markCard, prop, react, scatter, slice, spotIn, tagOf, weather` | [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f) |
| <a id="u-f4b6f4d485"></a>L9 | `./tiles.js?v=20261230-89` | `bigTile, pips, slotOf` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`taleOf`](#u-1ca6626fe8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fd37524fe6"></a>L11 | 函数 | `told(events, what)` | （待补） | ← [`texas.play`](#u-82a95d69e4) [`exusiai.play`](#u-3c05e4d611) [`w.play`](#u-9d9bc383b2) [`chen.after`](#u-03099b0c73) [`chen.play`](#u-2b73a34fe4) [`hoshiguma.play`](#u-87826c4d7b) |
| <a id="u-b60849130b"></a>L11 | 回调 | ↳ `events.find(fn) callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2ae26aa5ef"></a>L12 | 函数 | `canPick(options, id)` | （待补） | ← [`texas.board`](#u-762dd960ef) [`chen.board`](#u-4cfaa87ee3) |
| <a id="u-552e9b024d"></a>L12 | 回调 | ↳ `options.find(fn) callback(option)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-995c58cfce"></a>L14 | 注释 | `---------- 叙拉古的雨 ----------` |  |  |
| <a id="u-16644e05cc"></a>L16–30 | const | `texas` 键：`board` `play` | （待补） |  |
| <a id="u-762dd960ef"></a>L17–21 | 函数 | ↳ `texas.board({ board, options, done })` | （待补） | → [`canPick`](#u-2ae26aa5ef) [`weather`](#u-6cedf49c38) [`markCard`](#u-5d255dff12) |
| <a id="u-52087ac40b"></a>L20 | 回调 | 　↳ `board.offers.map(fn) callback({ card })` | （内联小回调） |  |
| <a id="u-82a95d69e4"></a>L22–29 | 函数 | ↳ `texas.play({ box, events, sent, spots })` | （待补） | → [`told`](#u-fd37524fe6) [`slice`](#u-70715794bf) [`move`](#u-75686fde60) |
| <a id="u-38f60bb18e"></a>L24 | 回调 | 　↳ `sent.forEach(fn) callback(card, index)` | （内联小回调） |  |
| <a id="u-7fec3b0c69"></a>L27 | 回调 | 　↳ `cards.forEach(fn) callback(card, index)` | （内联小回调） |  |
| <a id="u-b22763190e"></a>L32 | 注释 | `---------- 派对打瓶子 ----------` |  |  |
| <a id="u-764062de83"></a>L35 | const | `GLASS` 键：`1` `2` `3` `4` | （待补） |  |
| <a id="u-01bc0d7f00"></a>L36–37 | 函数 | `bottleHtml(options)` | （待补） | → [`slotOf`](#u-62f578b0dd) [`prop`](#u-913a1da4d4) [`tagOf`](#u-b658c4a10c)<br>← [`exusiai.board`](#u-88404c69cc) |
| <a id="u-30a126b9e0"></a>L36–37 | 回调 | ↳ `(anonymous fn)({ need, face, hit }, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c85fd02cbb"></a>L39–65 | const | `exusiai` 键：`board` `play` | （待补） |  |
| <a id="u-88404c69cc"></a>L40–41 | 函数 | ↳ `exusiai.board({ board, options })` | （待补） | → [`weather`](#u-6cedf49c38) [`bottleHtml`](#u-01bc0d7f00) [`pips`](#u-5c0260a976) |
| <a id="u-3c05e4d611"></a>L42–64 | 函数 | ↳ `exusiai.play({ box, stage, events })` | （待补） | → [`told`](#u-fd37524fe6) [`spotIn`](#u-7e7f8b7fc9) [`react`](#u-5895690603) [`flash`](#u-fe40353955) [`move`](#u-75686fde60) [`scatter`](#u-c17b3f6052) …+1 |
| <a id="u-eee98463ec"></a>L53–61 | 回调 | 　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-05022150f3"></a>L67 | 注释 | `---------- 剪哪根线 ----------` |  |  |
| <a id="u-8c1ca2695f"></a>L69–99 | const | `w` 键：`board` `play` | （待补） |  |
| <a id="u-1d43a42236"></a>L70–78 | 函数 | ↳ `w.board({ board, options, done, log })` | （待补） | → [`prop`](#u-913a1da4d4) |
| <a id="u-2fb2c6af16"></a>L71 | 回调 | 　↳ `board.wires.findIndex(fn) callback(wire)` | （内联小回调） |  |
| <a id="u-5b2f7dbc4e"></a>L73 | 函数 | 　↳ `wire({ color, cut: gone }, index)` | （待补） | → [`slotOf`](#u-62f578b0dd) |
| <a id="u-7873c343b6"></a>L77 | 回调 | 　↳ `board.lines.map(fn) callback(line, index)` | （内联小回调） |  |
| <a id="u-9d9bc383b2"></a>L79–98 | 函数 | ↳ `w.play({ box, stage, events })` | （待补） | → [`told`](#u-fd37524fe6) [`spotIn`](#u-7e7f8b7fc9) [`scatter`](#u-c17b3f6052) [`move`](#u-75686fde60) [`react`](#u-5895690603) [`flood`](#u-740f6edcc6) …+1 |
| <a id="u-9b1c849ffe"></a>L91–96 | 回调 | 　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-e042567e43"></a>L101 | 注释 | `---------- 交出去的警徽 ----------` |  |  |
| <a id="u-09e065d29a"></a>L103–139 | const | `chen` 键：`board` `after` `play` | （待补） |  |
| <a id="u-4cfaa87ee3"></a>L104–109 | 函数 | ↳ `chen.board({ board, options, done })` | （待补） | → [`canPick`](#u-2ae26aa5ef) [`prop`](#u-913a1da4d4) [`markCard`](#u-5d255dff12) |
| <a id="u-91c75bc875"></a>L107 | 回调 | 　↳ `board.offers.map(fn) callback({ card })` | （内联小回调） |  |
| <a id="u-03099b0c73"></a>L111–117 | 函数 | ↳ `chen.after({ box, events })` | （待补） | → [`told`](#u-fd37524fe6) [`cardHtml`](#u-ef59327f44) [`move`](#u-75686fde60) |
| <a id="u-2b73a34fe4"></a>L118–138 | 函数 | ↳ `chen.play({ box, stage, events, sent, spots })` | （待补） | → [`told`](#u-fd37524fe6) [`spotIn`](#u-7e7f8b7fc9) [`flash`](#u-fe40353955) [`cardHtml`](#u-ef59327f44) [`move`](#u-75686fde60) [`flood`](#u-740f6edcc6) …+1 |
| <a id="u-b06c0aa593"></a>L122–128 | 回调 | 　↳ `sent.forEach(fn) callback(card, index)` | （待补） |  |
| <a id="u-220d7b6a12"></a>L131–136 | 回调 | 　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-b119ba8f69"></a>L141 | 注释 | `---------- 再来一拳 ----------` |  |  |
| <a id="u-9e35afe157"></a>L143 | const | `CRACK` | （待补） |  |
| <a id="u-ca1b6ce5d9"></a>L145–173 | const | `hoshiguma` 键：`board` `play` | （待补） |  |
| <a id="u-5518c410f6"></a>L146–154 | 函数 | ↳ `hoshiguma.board({ board, options, done, did })` | （待补） | → [`bigTile`](#u-1de6e05177) [`acts`](#u-46d2c00f5a) [`prop`](#u-913a1da4d4) |
| <a id="u-ccf7910b5d"></a>L149 | 函数 | 　↳ `step({ name, pain, reward }, index)` | （待补） | → [`icon`](#u-405ab1e4a6) |
| <a id="u-bd9bb210e8"></a>L150 | 回调 | 　↳ `punches.at(-1).reward.map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-87826c4d7b"></a>L155–172 | 函数 | ↳ `hoshiguma.play({ box, stage, events })` | （待补） | → [`told`](#u-fd37524fe6) [`flash`](#u-fe40353955) [`prop`](#u-913a1da4d4) [`react`](#u-5895690603) [`flood`](#u-740f6edcc6) [`shake`](#u-b9cf762ab7) …+1 |
| <a id="u-7671da6ea1"></a>L165–170 | 回调 | 　↳ `setTimeout(fn) callback()` | （待补） |  |
| <a id="u-12b95d9191"></a>L175 | 注释 | `---------- 不属于我的记忆 ----------` |  |  |
| <a id="u-42ed1ca5dd"></a>L177–191 | const | `surtr` 键：`board` `play` | （待补） |  |
| <a id="u-86605963db"></a>L178–180 | 函数 | ↳ `surtr.board({ board, options, done, did })` | （待补） | → [`weather`](#u-6cedf49c38) [`cardHtml`](#u-ef59327f44) [`slotOf`](#u-62f578b0dd) |
| <a id="u-1a185ec75f"></a>L178–180 | 回调 | 　↳ `board.offers.map(fn) callback({ card }, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c60719dadf"></a>L181–190 | 函数 | ↳ `surtr.play({ box, choice })` | （待补） | → [`spotIn`](#u-7e7f8b7fc9) [`move`](#u-75686fde60) [`scatter`](#u-c17b3f6052) |
| <a id="u-6718b355bf"></a>L187 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-3caf2f7879"></a>L193 | const | `TALES` 键：`st_texas` `st_exusiai` `st_w` `st_chen` `st_hoshiguma` `st_surtr` `...MORE_TALES` | （待补） |  |
| <a id="u-1ca6626fe8"></a>L195 | 函数 | `taleOf(id)` | （待补） | ← [`pageHtml`](#u-a045c96b15) [`choose`](#u-e7b842330f) [`mark`](#u-95cdfc873e) [`showEvent`](#u-d858699e2b) |

### `public/_v024/minigames/pass/expedition/js/things.js` <a id="f-3644d2a7ff"></a>

> （小结待补）

- 类型 js · 18 行 · 1,070 字节 · blob `c4110600cd` · 解析：acorn (module) · 索引单元 7
- 被引用：[`public/_v024/minigames/pass/expedition/css/fates.css`](05-frontend-css.md#f-8077d082c0)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)

**导出**：[`prop`](#u-5805246069)、[`stack`](#u-725ad40630)、[`letter`](#u-e2fedd93b1)、[`shades`](#u-8bdd7d0281)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9356e021b6"></a>L2 | const | `PROPS` | （待补） |  |
| <a id="u-eff06d5d07"></a>L3 | const | `STAMP` | （待补） |  |
| <a id="u-5805246069"></a>L5 | 函数 | `prop(name, cls = '')` | （待补） | ← [`cash`](#u-c1d456d01e) [`loan`](#u-d4706cc601) [`collector`](#u-e0f6eec90c) [`pup`](#u-fdc6ae84e8) [`grown`](#u-1430b6b130) [`planter`](#u-6695c9dc28) …+26 |
| <a id="u-725ad40630"></a>L8 | 函数 | `stack(...names)` | （待补） | → [`prop`](#u-5805246069)<br>← [`planter`](#u-6695c9dc28) [`harvest`](#u-32165df2ca) [`file`](#u-81c3ae4a75) [`furnace`](#u-0685f228f8) [`GATES`](#u-e4d506e908) [`flash`](#u-f2dfdafd56) …+1 |
| <a id="u-da6254eaa2"></a>L8 | 回调 | ↳ `names.map(fn) callback(name)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-e2fedd93b1"></a>L11–15 | 函数 | `letter(state)` | （待补） | → [`stack`](#u-725ad40630)<br>← [`post`](#u-97cf9ad326) [`reply`](#u-630e23d45d) |
| <a id="u-8bdd7d0281"></a>L18 | 函数 | `shades()` | （待补） | → [`prop`](#u-5805246069)<br>← [`collector`](#u-e0f6eec90c) |

### `public/_v024/minigames/pass/expedition/js/tiles.js` <a id="f-06425e23ef"></a>

> （小结待补）

- 类型 js · 61 行 · 3,413 字节 · blob `df2d61b70b` · 解析：acorn (module) · 索引单元 22
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/boards-tale.js`](#f-88f7668cdd)、[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)、[`public/_v024/minigames/pass/expedition/js/chest.js`](#f-24c8738661)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/moments.js`](#f-6a69296bef)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/boards-tale.js`](#f-88f7668cdd)、[`public/_v024/minigames/pass/expedition/js/boards.js`](#f-2e66c2f77f)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d9d1b9e29d"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-690e08b56c"></a>L3 | `./art.js?v=20261230-89` | `artImage, bust, cardArt` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-55e76cc9d7"></a>L4 | `./card.js?v=20261230-89` | `cardHtml` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-c5390ce1f7"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |

**导出**：[`faceArt`](#u-6022952e28)、[`toneOf`](#u-59b013dc33)、[`faceTile`](#u-4363129d0f)、[`backTile`](#u-e652a150d2)、[`slotOf`](#u-62f578b0dd)、[`bigTile`](#u-1de6e05177)、[`offerRow`](#u-0b672ccdec)、[`small`](#u-23fa8fee94)、[`pips`](#u-5c0260a976)、[`head`](#u-93fddea34c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c5fff1009f"></a>L7 | const | `ICONS` 键：`supply` `heal` `hp` `maxHp` `noise` `bomb` `none` `chip` `relic` `refine` `remove` | （待补） |  |
| <a id="u-ee28ab0f19"></a>L9 | const | `FOLDERS` 键：`relic` `chip` | （待补） |  |
| <a id="u-ab8171aafd"></a>L10 | const | `BAD` | （待补） |  |
| <a id="u-6022952e28"></a>L13–17 | 函数 | `faceArt(face)` | （待补） | → [`icon`](#u-405ab1e4a6) [`cardArt`](#u-f64e9e6c45) [`artImage`](#u-8cb49ed446)<br>← [`label`](#u-caf54d7632) [`tagOf`](#u-b658c4a10c) [`faceTile`](#u-4363129d0f) |
| <a id="u-59b013dc33"></a>L19 | 函数 | `toneOf(face)` | （待补） | ← [`tagOf`](#u-b658c4a10c) [`faceTile`](#u-4363129d0f) |
| <a id="u-4363129d0f"></a>L22–24 | 函数 | `faceTile(face, { tag = 'span', cls = '', attrs = '' } = {})` | （待补） | → [`toneOf`](#u-59b013dc33) [`faceArt`](#u-6022952e28)<br>← [`bandReward`](#u-fa017ba948) [`collector`](#u-e0f6eec90c) [`harvest`](#u-32165df2ca) [`paid`](#u-fcee170dd4) [`reply`](#u-630e23d45d) [`advance`](#u-1938a7b203) …+17 |
| <a id="u-e652a150d2"></a>L27–29 | 函数 | `backTile({ mark = 'event', cls = '', attrs = '' } = {})` | （待补） | → [`icon`](#u-405ab1e4a6) |
| <a id="u-62f578b0dd"></a>L32–36 | 函数 | `slotOf(options, id, index)` | （待补） | ← [`collector`](#u-e0f6eec90c) [`harvest`](#u-32165df2ca) [`bounty`](#u-1070cd5e2b) [`advance`](#u-1938a7b203) [`pairs`](#u-5156c6ff1d) [`crates`](#u-d6ab500111) …+19 |
| <a id="u-3d727ba357"></a>L33 | 回调 | ↳ `options.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-1de6e05177"></a>L39–41 | 函数 | `bigTile(face, attrs = '', tag = 'button')` | （待补） | → [`faceTile`](#u-4363129d0f)<br>← [`restHtml`](#u-8191ecc02f) [`holhaiya.board`](#u-20f50f07a4) [`holhaiya.play`](#u-ee38bf5ba2) [`hoshiguma.board`](#u-5518c410f6) [`offerRow`](#u-0b672ccdec) [`pickThing`](#u-0d49af93cc) |
| <a id="u-0b672ccdec"></a>L44–53 | 函数 | `offerRow(offers, options = [])` | （待补） | → [`slotOf`](#u-62f578b0dd) [`cardHtml`](#u-ef59327f44) [`bigTile`](#u-1de6e05177)<br>← [`auction`](#u-2a0582971e) [`pages`](#u-c67f5b9fcf) [`offers`](#u-08c224429d) [`chest`](#u-bc7b70dea3) |
| <a id="u-2da545e2a6"></a>L45 | 回调 | ↳ `options.find(fn) callback(option)` | （内联小回调） |  |
| <a id="u-74059e4cef"></a>L46–52 | 回调 | ↳ `offers.map(fn) callback(face, index)` | （待补） |  |
| <a id="u-23fa8fee94"></a>L55–56 | 函数 | `small(faces, empty = '')` | （待补） | → [`faceTile`](#u-4363129d0f)<br>← [`bounty`](#u-1070cd5e2b) [`crates`](#u-d6ab500111) [`gate`](#u-cad39412db) [`mimic`](#u-c869ff0108) [`lift`](#u-eaefed8c41) [`snow`](#u-0edea23e5f) …+4 |
| <a id="u-e586cd56e2"></a>L56 | 回调 | ↳ `faces.map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-5c0260a976"></a>L59 | 函数 | `pips(n, max, cls = '')` | （待补） | ← [`bottles`](#u-202c944141) [`exusiai.board`](#u-88404c69cc) |
| <a id="u-ea0fe9a12d"></a>L59 | 回调 | ↳ `Array.from({ length: max }) callback(_, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-93fddea34c"></a>L61 | 函数 | `head(who, cls = '')` | （待补） | → [`bust`](#u-82159cf128) |

### `public/_v024/minigames/pass/expedition/js/tip.js` <a id="f-70e8b73f99"></a>

> ⚠️（代码已改，这段说明待核对）点状态、加成时弹出的说明气泡，再点或点别处收起。

- 类型 js · 37 行 · 1,522 字节 · blob `b2a90c058a` · 解析：acorn (module) · 索引单元 8
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/explain.js`](#f-06758d865a)
- 引用：[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-f77a4ef424"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, pushBack` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-a1945c6edd"></a>L3 | `./field.js?v=20261230-89` | `boxOf, field` | [`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39) |

**导出**：[`closeTip`](#u-46852d222e)、[`showTip`](#u-80fd681764)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-23f32a0c92"></a>L5 | let | `shown` | 正在显示的气泡，没有时为空。 |  |
| <a id="u-46852d222e"></a>L7–12 | 函数 | `closeTip()` | 收起气泡并注销返回登记。 | ← [`close`](#u-20e8defd8a) [`showTip`](#u-80fd681764) [`document.addEventListener('pointerdown')`](#u-d6087a0e86) |
| <a id="u-80fd681764"></a>L15–32 | 函数 | `showTip(anchor, lines, at = anchor)` | ⚠️（代码已改，这段说明待核对）点一处弹出说明，可以指定贴着另一处显示；再点同一个就收起，位置不出屏幕。 | → [`closeTip`](#u-46852d222e) [`boxOf`](#u-d5b2db9e6e)<br>← [`click`](#u-eb8ccb4a1c) [`status`](#u-f935285082) [`mine`](#u-d2c9fd0f3a) |
| <a id="u-4e36ab652f"></a>L22 | 回调 | ↳ `lines.map(fn) callback({ title, text, icon = '' })` | （内联小回调） |  |
| <a id="u-d6087a0e86"></a>L35–37 | 语句 | `document.addEventListener('pointerdown')` | 按在气泡来源以外的地方就收起。 | → [`closeTip`](#u-46852d222e) |
| <a id="u-6637e3e0da"></a>L35–37 | 回调 | ↳ `document.addEventListener('pointerdown') callback(event)` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/expedition/js/units/actor.js` <a id="f-7378c32a25"></a>

> （小结待补）

- 类型 js · 145 行 · 4,657 字节 · blob `3e6980f184` · 解析：acorn (module) · 索引单元 26
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)
- 引用：[`public/_v024/minigames/pass/expedition/js/units/pose.js`](#f-75aaed32ce)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0949af0e75"></a>L2 | `./pose.js?v=20261230-89` | `createPose` | [`public/_v024/minigames/pass/expedition/js/units/pose.js`](#f-75aaed32ce) |

**导出**：[`createActor`](#u-f6d93de232)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9138734774"></a>L5 | const | `EMPTY` 键：`seconds` `hits` | （待补） |  |
| <a id="u-f5fa20ed19"></a>L7 | const | `BRIEF` | （待补） |  |
| <a id="u-d0add96a5c"></a>L8 | const | `LOOPS` | （待补） |  |
| <a id="u-f6d93de232"></a>L10–145 | 函数 | `createActor(still)` | （待补） | ← [`add`](#u-307557552d) |
| <a id="u-644e25f676"></a>L18–23 | 函数 | ↳ `find(name)` | （待补） | → [`own`](#u-9639d2c902)<br>← [`rest`](#u-cc67b11558) [`begin`](#u-8aaadd0248) [`ready`](#u-367bbdc737) [`info`](#u-4693259ae7) |
| <a id="u-9639d2c902"></a>L20 | 函数 | 　↳ `own(one)` | （待补） | ← [`find`](#u-644e25f676) |
| <a id="u-d3c751c8f5"></a>L25–29 | 函数 | ↳ `settle(done)` | （待补） | ← [`ready`](#u-367bbdc737) [`play`](#u-6fb6af5f8f) [`leave`](#u-48c44b1078) |
| <a id="u-cc67b11558"></a>L31–34 | 函数 | ↳ `rest()` | （待补） | → [`find`](#u-644e25f676)<br>← [`ready`](#u-367bbdc737) [`stance`](#u-5b65a97c77) [`pass`](#u-da366cf120) |
| <a id="u-4db4994fae"></a>L37–42 | 函数 | ↳ `strike(one)` | （待补） | ← [`pass`](#u-da366cf120) |
| <a id="u-8aaadd0248"></a>L44–62 | 函数 | ↳ `begin({ name, onHit, speed, finish })` | （待补） | → [`find`](#u-644e25f676)<br>← [`ready`](#u-367bbdc737) [`play`](#u-6fb6af5f8f) |
| <a id="u-67676a169a"></a>L54 | 回调 | 　↳ `one.hits.map(fn) callback()` | （内联小回调） |  |
| <a id="u-5efd42741c"></a>L65 | 函数 | ↳ `model()` | （待补） |  |
| <a id="u-d5228da0c2"></a>L66 | 函数 | ↳ `pose()` | （待补） |  |
| <a id="u-dfbc287584"></a>L67 | 函数 | ↳ `box()` | （待补） |  |
| <a id="u-472750b715"></a>L68 | 函数 | ↳ `busy()` | （待补） |  |
| <a id="u-6e1585e1f9"></a>L69 | 函数 | ↳ `dead()` | （待补） |  |
| <a id="u-9b6b15400c"></a>L70 | 函数 | ↳ `seconds()` | （待补） |  |
| <a id="u-367bbdc737"></a>L72–82 | 函数 | ↳ `ready(next, entering)` | （待补） | → [`createPose`](#u-5758eaf373) [`rest`](#u-cc67b11558) [`settle`](#u-d3c751c8f5) [`begin`](#u-8aaadd0248) [`find`](#u-644e25f676) |
| <a id="u-6fb6af5f8f"></a>L84–95 | 函数 | ↳ `play(name, { onHit, speed = 1 } = {})` | ⚠️（代码已改，这段说明待核对）给手里塞一张指定的牌并打出。 | → [`settle`](#u-d3c751c8f5) [`begin`](#u-8aaadd0248) |
| <a id="u-c0738b7c1c"></a>L85–94 | 回调 | 　↳ `Promise(fn) callback(finish)` | （待补） |  |
| <a id="u-5b65a97c77"></a>L98–105 | 函数 | ↳ `stance(next)` | （待补） | → [`rest`](#u-cc67b11558) |
| <a id="u-4693259ae7"></a>L107–110 | 函数 | ↳ `info(name)` | （待补） | → [`find`](#u-644e25f676) |
| <a id="u-62ec86c0ec"></a>L109 | 回调 | 　↳ `clip.hits.map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-da366cf120"></a>L113–137 | 函数 | ↳ `pass(seconds)` | （待补） | → [`strike`](#u-4db4994fae) [`rest`](#u-cc67b11558) |
| <a id="u-48c44b1078"></a>L139–143 | 函数 | ↳ `leave()` | （待补） | → [`settle`](#u-d3c751c8f5) |

### `public/_v024/minigames/pass/expedition/js/units/cut.js` <a id="f-d773941a3d"></a>

> （小结待补）

- 类型 js · 54 行 · 2,218 字节 · blob `3b5a68e5d9` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/paint.js`](#f-8201409994)、[`public/_v024/minigames/pass/expedition/js/units/pose.js`](#f-75aaed32ce)

**导出**：[`STRIDE`](#u-12924f8c91)、[`shapesOf`](#u-bf19226535)、[`cutPart`](#u-05668413af)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-12924f8c91"></a>L2 | const | `STRIDE` | （待补） |  |
| <a id="u-bf19226535"></a>L5–13 | 函数 | `shapesOf({ triangles }, spots)` | （待补） | ← [`write`](#u-be98ffb715) |
| <a id="u-f71d06751a"></a>L8 | 回调 | ↳ `[0, 1, 2].map(fn) callback(n)` | （内联小回调） |  |
| <a id="u-f1aa2945b2"></a>L16–26 | 函数 | `cutEdge(points, a, b)` | （待补） | → [`side`](#u-ca33fe7fc3)<br>← [`cutPart`](#u-05668413af) |
| <a id="u-ca33fe7fc3"></a>L17 | 函数 | ↳ `side(p)` | （待补） | ← [`cutEdge`](#u-f1aa2945b2) |
| <a id="u-775eb7a3b3"></a>L19–24 | 回调 | ↳ `points.forEach(fn) callback(p, i)` | （待补） |  |
| <a id="u-ce9bf97e45"></a>L23 | 回调 | 　↳ `p.map(fn) callback(value, n)` | （内联小回调） |  |
| <a id="u-05668413af"></a>L28–40 | 函数 | `cutPart(mesh, { uv, triangles }, spots, color, shapes)` | （待补） | → [`cutEdge`](#u-f1aa2945b2) [`writeFan`](#u-192f30cf60)<br>← [`write`](#u-be98ffb715) |
| <a id="u-2e95a09252"></a>L30–33 | 回调 | ↳ `[0, 1, 2].map(fn) callback(n)` | （待补） |  |
| <a id="u-192f30cf60"></a>L42–54 | 函数 | `writeFan(mesh, points, color)` | （待补） | ← [`cutPart`](#u-05668413af) |
| <a id="u-9746179656"></a>L45–48 | 回调 | ↳ `points.forEach(fn) callback(point, i)` | （待补） |  |

### `public/_v024/minigames/pass/expedition/js/units/ghost.js` <a id="f-0757b42886"></a>

> （小结待补）

- 类型 js · 60 行 · 2,479 字节 · blob `9906db86f4` · 解析：acorn (module) · 索引单元 9
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)、[`public/_v024/minigames/pass/expedition/js/units/plain.js`](#f-07990e1ada)

**导出**：[`ghostModel`](#u-61d1d11e8e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-16728b12b0"></a>L1 | 注释 | `素材没下载成时的替身：干员用半身像的剪影，敌人和召唤物用一个简单的人形，不能空着。` |  |  |
| <a id="u-02aa9d4047"></a>L3 | const | `HIGH` | （待补） |  |
| <a id="u-637b38a440"></a>L4 | const | `MEDIA` | （待补） |  |
| <a id="u-41179f3385"></a>L6–11 | 函数 | `async bust(id)` | （待补） | ← [`silhouette`](#u-11b458cef3) |
| <a id="u-79a21adebe"></a>L13–22 | 函数 | `figure(pen, width, height)` | （待补） | ← [`silhouette`](#u-11b458cef3) |
| <a id="u-11b458cef3"></a>L24–39 | 函数 | `async silhouette(id)` | （待补） | → [`bust`](#u-41179f3385) [`figure`](#u-79a21adebe)<br>← [`ghostModel`](#u-61d1d11e8e) |
| <a id="u-19bfc275ce"></a>L29 | 回调 | ↳ `bust(id).catch(fn) callback()` | （内联小回调） |  |
| <a id="u-61d1d11e8e"></a>L42–60 | 函数 | `async ghostModel(id)` | （待补） | → [`still`](#u-e393ff6924) [`silhouette`](#u-11b458cef3)<br>← [`modelOf`](#u-911ccc0df1) [`dress`](#u-f64a792d30) [`drawPlain`](#u-a81f11ea52) |
| <a id="u-e393ff6924"></a>L44 | 函数 | ↳ `still(value)` | （待补） | ← [`ghostModel`](#u-61d1d11e8e) |

### `public/_v024/minigames/pass/expedition/js/units/index.js` <a id="f-70a8be768f"></a>

> （小结待补）

- 类型 js · 311 行 · 10,662 字节 · blob `8937ddc3fb` · 解析：acorn (module) · 索引单元 59
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)
- 引用：[`public/_v024/minigames/pass/expedition/js/units/actor.js`](#f-7378c32a25)、[`public/_v024/minigames/pass/expedition/js/units/ghost.js`](#f-0757b42886)、[`public/_v024/minigames/pass/expedition/js/units/model.js`](#f-32eef15d5f)、[`public/_v024/minigames/pass/expedition/js/units/paint.js`](#f-8201409994)、[`public/_v024/minigames/pass/expedition/js/units/plain.js`](#f-07990e1ada)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-fbd13faa7b"></a>L2 | `./actor.js?v=20261230-89` | `createActor` | [`public/_v024/minigames/pass/expedition/js/units/actor.js`](#f-7378c32a25) |
| <a id="u-1a6b3dc234"></a>L3 | `./ghost.js?v=20261230-89` | `ghostModel` | [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](#f-0757b42886) |
| <a id="u-c3a3090428"></a>L4 | `./model.js?v=20261230-89` | `loadModel` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](#f-32eef15d5f) |
| <a id="u-40f028cd11"></a>L5 | `./paint.js?v=20261230-89` | `createMesh, createPainter` | [`public/_v024/minigames/pass/expedition/js/units/paint.js`](#f-8201409994) |
| <a id="u-48bcad67cf"></a>L6 | `./plain.js?v=20261230-89` | `drawPlain` | [`public/_v024/minigames/pass/expedition/js/units/plain.js`](#f-07990e1ada) |

**导出**：[`createUnits`](#u-aeeba99d6f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5d72a57913"></a>L8 | const | `MEDIA` | （待补） |  |
| <a id="u-a3d3b36af7"></a>L10 | const | `UNIT` | （待补） |  |
| <a id="u-3051193d6c"></a>L11 | const | `FADE` | （待补） |  |
| <a id="u-6088c572c6"></a>L12 | const | `reduced` | （待补） |  |
| <a id="u-b875b068b1"></a>L14 | const | `models` | （待补） |  |
| <a id="u-911ccc0df1"></a>L16–24 | 函数 | `modelOf(id)` | （待补） | → [`loadModel`](#u-665b0be51e) [`ghostModel`](#u-61d1d11e8e)<br>← [`dress`](#u-f64a792d30) [`load`](#u-e96ef016b3) |
| <a id="u-80e8d9dc06"></a>L18–21 | 回调 | ↳ `` loadModel(`${MEDIA}${id}.bin?v=20261230-89`).catch(fn) call…() `` | （待补） |  |
| <a id="u-f2094f4616"></a>L27–31 | 函数 | `rgb(color)` | （待补） | ← [`flash`](#u-793d1663b7) [`tint`](#u-3c38a9fc58) |
| <a id="u-f16186f856"></a>L30 | 回调 | ↳ `[value >> 16 & 255, value >> 8 & 255, value & 255].map(fn) …(one)` | （内联小回调） |  |
| <a id="u-7ee0bc5380"></a>L32 | 函数 | `ease(t)` | （待补） | ← [`slide`](#u-cd09e62be6) |
| <a id="u-aeeba99d6f"></a>L34–311 | 函数 | `createUnits(canvas, { still = reduced.matches, shadow = true, maxRatio = 3 } = {})` | （待补） | → [`createMesh`](#u-49eb01903a) [`createPainter`](#u-a8b45c7535) [`resize`](#u-dc3de4a2d1)<br>← [`createCast`](#u-a5212cd06c) [`showMinis`](#u-3a1438ed6d) [`showPet`](#u-b18b3274ed) [`standIn`](#u-8a48b06b29) |
| <a id="u-dc3de4a2d1"></a>L47–59 | 函数 | ↳ `resize()` | （待补） | → [`paint`](#u-dfe6addd2b)<br>← [`createUnits`](#u-aeeba99d6f) |
| <a id="u-09f5b0cfdb"></a>L62–74 | 函数 | ↳ `async textureOf(model)` | （待补） | ← [`dress`](#u-f64a792d30) [`onRestored`](#u-b0bd950240) [`load`](#u-e96ef016b3) |
| <a id="u-de80c2fd55"></a>L65–71 | 回调 | 　↳ `async (IIFE)()` | （待补） |  |
| <a id="u-6b24db7fbb"></a>L71 | 回调 | 　↳ `(async () => { const picture = model.ghost ? model.picture …()` | （内联小回调） |  |
| <a id="u-f64a792d30"></a>L76–88 | 函数 | ↳ `async dress(unit)` | （待补） | → [`modelOf`](#u-911ccc0df1) [`textureOf`](#u-09f5b0cfdb) [`ghostModel`](#u-61d1d11e8e) [`wake`](#u-ea73889541)<br>← [`add`](#u-307557552d) |
| <a id="u-dfe6addd2b"></a>L90–126 | 函数 | ↳ `paint()` | （待补） | → [`drawPlain`](#u-a81f11ea52) [`visible`](#u-52f6b9d393) [`glowOf`](#u-89dc30dd86)<br>← [`resize`](#u-dc3de4a2d1) [`tick`](#u-fdc638cb7a) [`remove`](#u-b44e85d0b9) |
| <a id="u-4645d0616a"></a>L93 | 回调 | 　↳ `[...units].filter(fn) callback(unit)` | （内联小回调） |  |
| <a id="u-20cca742c7"></a>L93 | 回调 | 　↳ `[...units].filter((unit) => unit.actor.model).sort(fn) call…(a, b)` | （内联小回调） |  |
| <a id="u-52f6b9d393"></a>L129 | 函数 | ↳ `visible(unit, now)` | （待补） | ← [`paint`](#u-dfe6addd2b) |
| <a id="u-89dc30dd86"></a>L131–140 | 函数 | ↳ `glowOf(unit, now)` | （待补） | ← [`paint`](#u-dfe6addd2b) |
| <a id="u-cd09e62be6"></a>L142–152 | 函数 | ↳ `slide(unit, now)` | （待补） | → [`ease`](#u-7ee0bc5380)<br>← [`tick`](#u-fdc638cb7a) |
| <a id="u-fdc638cb7a"></a>L154–166 | 函数 | ↳ `tick(now)` | （待补） | → [`slide`](#u-cd09e62be6) [`paint`](#u-dfe6addd2b) [`wake`](#u-ea73889541) |
| <a id="u-ea73889541"></a>L168–171 | 函数 | ↳ `wake()` | （待补） | ← [`dress`](#u-f64a792d30) [`tick`](#u-fdc638cb7a) [`onVisible`](#u-99f04ca460) [`onRestored`](#u-b0bd950240) [`add`](#u-307557552d) [`resume`](#u-8accba598e) |
| <a id="u-354116b7a6"></a>L173–176 | 函数 | ↳ `rest()` | （待补） | ← [`onVisible`](#u-99f04ca460) [`pause`](#u-8a2973db4f) [`destroy`](#u-d01457be19) |
| <a id="u-99f04ca460"></a>L178–185 | 函数 | ↳ `onVisible()` | （待补） | → [`rest`](#u-354116b7a6) [`wake`](#u-ea73889541) |
| <a id="u-a4261cb6b4"></a>L188–192 | 函数 | ↳ `onLost(event)` | （待补） |  |
| <a id="u-b0bd950240"></a>L193–200 | 函数 | ↳ `async onRestored()` | （待补） | → [`textureOf`](#u-09f5b0cfdb) [`wake`](#u-ea73889541) |
| <a id="u-5bf4741d20"></a>L195–197 | 回调 | 　↳ `async [...units].filter((unit) => unit.actor.model).map(fn) callb…(unit)` | （待补） |  |
| <a id="u-26ae1d8df2"></a>L195 | 回调 | 　↳ `[...units].filter(fn) callback(unit)` | （内联小回调） |  |
| <a id="u-d09e53a46c"></a>L209–214 | 函数 | ↳ `boxOf(unit)` | （待补） | ← [`head`](#u-a040f32d96) [`at`](#u-cb905c754b) |
| <a id="u-e96ef016b3"></a>L219–221 | 函数 | ↳ `async load(ids)` | （待补） | → [`textureOf`](#u-09f5b0cfdb) [`modelOf`](#u-911ccc0df1) |
| <a id="u-ab8182251c"></a>L220 | 回调 | 　↳ `async ids.map(fn) callback(id)` | （内联小回调） |  |
| <a id="u-307557552d"></a>L222–231 | 函数 | ↳ `add(id, { x = 0, y = 0, scale = 1, flip = false, z, alpha = 1, enter = false } = {})` | （待补） | → [`createActor`](#u-f6d93de232) [`dress`](#u-f64a792d30) [`wake`](#u-ea73889541) |
| <a id="u-7ba4c51913"></a>L225 | 函数 | 　↳ `get()` | （待补） |  |
| <a id="u-d93744b01f"></a>L232 | 函数 | ↳ `play(unit, name, options)` | ⚠️（代码已改，这段说明待核对）自动打完一局，可选每步存取一遍。 |  |
| <a id="u-35f198aaf5"></a>L233 | 函数 | ↳ `stance(unit, number)` | （待补） |  |
| <a id="u-7221f5e276"></a>L234–237 | 函数 | ↳ `set(unit, values)` | （待补） |  |
| <a id="u-c30da877cb"></a>L238–250 | 函数 | ↳ `glide(unit, to, ms = 200)` | （待补） |  |
| <a id="u-72e0293444"></a>L246 | 回调 | 　↳ `Object.entries(to).map(fn) callback([key, value])` | （内联小回调） |  |
| <a id="u-1061c9f130"></a>L247–249 | 回调 | 　↳ `Promise(fn) callback(done)` | （待补） |  |
| <a id="u-793d1663b7"></a>L251–253 | 函数 | ↳ `flash(unit, { color = '#ffffff', ms = 160, strength = 0.8 } = {})` | （待补） | → [`rgb`](#u-f2094f4616) |
| <a id="u-3c38a9fc58"></a>L254–257 | 函数 | ↳ `tint(unit, color, amount = 0.6)` | （待补） | → [`rgb`](#u-f2094f4616) |
| <a id="u-b44e85d0b9"></a>L258–266 | 函数 | ↳ `async remove(unit, { ms = 0 } = {})` | （待补） | → [`paint`](#u-dfe6addd2b) |
| <a id="u-a040f32d96"></a>L267–270 | 函数 | ↳ `head(unit)` | （待补） | → [`boxOf`](#u-d09e53a46c) |
| <a id="u-33b613e877"></a>L271 | 函数 | ↳ `feet(unit)` | （待补） |  |
| <a id="u-cb905c754b"></a>L273–280 | 函数 | ↳ `at(x, y)` | （待补） | → [`boxOf`](#u-d09e53a46c) |
| <a id="u-c6d7fa043c"></a>L274–277 | 回调 | 　↳ `[...units].filter(fn) callback(unit)` | （待补） |  |
| <a id="u-3be7dc8100"></a>L279 | 回调 | 　↳ `hit.sort(fn) callback(a, b)` | （内联小回调） |  |
| <a id="u-be0f0dd1a9"></a>L281 | 函数 | ↳ `info(unit, name)` | （待补） |  |
| <a id="u-8a2973db4f"></a>L282–285 | 函数 | ↳ `pause()` | （待补） | → [`rest`](#u-354116b7a6) |
| <a id="u-8accba598e"></a>L286–291 | 函数 | ↳ `resume()` | （待补） | → [`wake`](#u-ea73889541) |
| <a id="u-d01457be19"></a>L292–309 | 函数 | ↳ `destroy()` | ⚠️（代码已改，这段说明待核对）停止监听尺寸。 | → [`rest`](#u-354116b7a6) |
| <a id="u-b4e7245fbe"></a>L305 | 回调 | 　↳ `one.then(fn) callback(texture)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/units/inflate.js` <a id="f-d05409bde8"></a>

> （小结待补）

- 类型 js · 121 行 · 4,031 字节 · blob `a536038536` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/model.js`](#f-32eef15d5f)、[`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742)

**导出**：[`inflateHere`](#u-259d78de7d)、[`inflate`](#u-f7ec08512e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-764c45c019"></a>L2 | const | `LENGTH_BASE` | （待补） |  |
| <a id="u-76b472475e"></a>L3 | const | `LENGTH_BITS` | （待补） |  |
| <a id="u-748a92ad7b"></a>L4–6 | const | `FAR_BASE` | （待补） |  |
| <a id="u-33f9ec6f33"></a>L7 | const | `CODE_ORDER` | （待补） |  |
| <a id="u-a5ca7bc21a"></a>L10–21 | 函数 | `table(lengths)` | （待补） | ← [`FIXED`](#u-1f6d6a93d9) [`readTables`](#u-d0de7f92dd) |
| <a id="u-1c209dad5c"></a>L17–19 | 回调 | ↳ `lengths.forEach(fn) callback(length, symbol)` | （待补） |  |
| <a id="u-1f6d6a93d9"></a>L23–26 | const | `FIXED` | （待补） | → [`table`](#u-a5ca7bc21a) |
| <a id="u-7a71a60430"></a>L24 | 回调 | ↳ `Array.from({ length: 288 }) callback(_, i)` | （内联小回调） |  |
| <a id="u-259d78de7d"></a>L28–112 | 函数 | `inflateHere(input)` | （待补） | → [`bits`](#u-fd765b0926) [`room`](#u-618ab1da8e) [`readTables`](#u-d0de7f92dd) [`symbol`](#u-8a028c51b3)<br>← [`inflate`](#u-f7ec08512e) [`test('自带的解压和系统的结果一样')`](10-deploy-meta.md#u-8994492160) |
| <a id="u-fd765b0926"></a>L35–44 | 函数 | ↳ `bits(count)` | （待补） | ← [`inflateHere`](#u-259d78de7d) [`symbol`](#u-8a028c51b3) [`readTables`](#u-d0de7f92dd) |
| <a id="u-8a028c51b3"></a>L45–58 | 函数 | ↳ `symbol({ counts, symbols })` | （待补） | → [`bits`](#u-fd765b0926)<br>← [`inflateHere`](#u-259d78de7d) [`readTables`](#u-d0de7f92dd) |
| <a id="u-618ab1da8e"></a>L59–64 | 函数 | ↳ `room(more)` | （待补） | ← [`inflateHere`](#u-259d78de7d) |
| <a id="u-d0de7f92dd"></a>L65–81 | 函数 | ↳ `readTables()` | （待补） | → [`bits`](#u-fd765b0926) [`table`](#u-a5ca7bc21a) [`symbol`](#u-8a028c51b3)<br>← [`inflateHere`](#u-259d78de7d) |
| <a id="u-f7ec08512e"></a>L114–121 | 函数 | `async inflate(bytes)` | （待补） | → [`inflateHere`](#u-259d78de7d)<br>← [`loadModel`](#u-665b0be51e) |

### `public/_v024/minigames/pass/expedition/js/units/model.js` <a id="f-32eef15d5f"></a>

> （小结待补）

- 类型 js · 184 行 · 6,755 字节 · blob `8618713f7f` · 解析：acorn (module) · 索引单元 29
- 被引用：[`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa)、[`design/units/still.html`](06-design-code.md#f-baf09d3b49)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)、[`public/_v024/minigames/pass/expedition/js/units/pose.js`](#f-75aaed32ce)、[`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742)
- 引用：[`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6)、[`public/_v024/minigames/pass/expedition/js/units/inflate.js`](#f-d05409bde8)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-adfe8e6540"></a>L2 | `./inflate.js?v=20261230-89` | `inflate` | [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](#f-d05409bde8) |

**导出**：[`FPS`](#u-0eb1e4dce8)、[`CHANNELS`](#u-8ae36b954b)、[`decode`](#u-68a5abcb48)、[`loadModel`](#u-665b0be51e)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0eb1e4dce8"></a>L4 | const | `FPS` | （待补） |  |
| <a id="u-8ae36b954b"></a>L5 | const | `CHANNELS` | （待补） |  |
| <a id="u-81d90901c8"></a>L6 | const | `VERSION` | （待补） |  |
| <a id="u-17db98ed06"></a>L7–10 | const | `MOVES` | （待补） |  |
| <a id="u-7a66b3ec71"></a>L11 | const | `[STATIC, GAPS, TURNS, PLACES, WARPS]` | （待补） |  |
| <a id="u-52b41b8607"></a>L12 | const | `XY` | （待补） |  |
| <a id="u-c261b74c1f"></a>L13 | const | `TURN` | （待补） |  |
| <a id="u-ba1784ed30"></a>L16–38 | 函数 | `openStreams(bytes)` | （待补） | ← [`decode`](#u-68a5abcb48) |
| <a id="u-055a78025b"></a>L19–37 | 回调 | ↳ `[0, 1, 2, 3, 4].map(fn) callback(i)` | （待补） |  |
| <a id="u-ea2ec2edea"></a>L22–31 | 函数 | 　↳ `u()` | （待补） | ← [`s`](#u-44ee52bfc8) |
| <a id="u-44ee52bfc8"></a>L32–35 | 函数 | 　↳ `s()` | （待补） | → [`u`](#u-ea2ec2edea) |
| <a id="u-ad0fa899bf"></a>L41–55 | 函数 | `readCurve(streams, stream, frames, start, grain)` | （待补） | ← [`readClip`](#u-3717c7a670) |
| <a id="u-47e352eea2"></a>L58–94 | 函数 | `readPart(base, size)` | （待补） | ← [`decode`](#u-68a5abcb48) |
| <a id="u-082016bf4e"></a>L97–106 | 函数 | `spread(streams, frames, count, read)` | （待补） | ← [`readClip`](#u-3717c7a670) |
| <a id="u-3717c7a670"></a>L108–147 | 函数 | `readClip(streams, { rest, bones, slots })` | （待补） | → [`readCurve`](#u-ad0fa899bf) [`spread`](#u-082016bf4e)<br>← [`decode`](#u-68a5abcb48) |
| <a id="u-943e1ef05a"></a>L111 | 回调 | ↳ `Array.from({ length: base.u() }) callback()` | （内联小回调） |  |
| <a id="u-cfaff119c4"></a>L128 | 回调 | ↳ `[0, 1, 2, 3].map(fn) callback(c)` | （内联小回调） |  |
| <a id="u-41ba331555"></a>L130–136 | 回调 | ↳ `spread(streams) callback()` | （待补） |  |
| <a id="u-bc89adab97"></a>L132–135 | 回调 | 　↳ `Uint16Array.from({ length: slots }) callback()` | （待补） |  |
| <a id="u-f2b14696d0"></a>L141–144 | 回调 | ↳ `Array.from({ length: base.u() }) callback()` | （待补） |  |
| <a id="u-68a5abcb48"></a>L149–167 | 函数 | `decode(bytes, size)` | （待补） | → [`openStreams`](#u-ba1784ed30) [`readPart`](#u-47e352eea2) [`readClip`](#u-3717c7a670)<br>← [`open`](06-design-code.md#u-c6d53a038e) [`loadModel`](#u-665b0be51e) [`open`](10-deploy-meta.md#u-06b3413442) |
| <a id="u-99fd55b5c5"></a>L154 | 回调 | ↳ `[1, 2, 3].map(fn) callback()` | （内联小回调） |  |
| <a id="u-5a87fa0db2"></a>L156 | 回调 | ↳ `Int16Array.from({ length: bones }) callback()` | （内联小回调） |  |
| <a id="u-ec63072156"></a>L157 | 回调 | ↳ `Float32Array.from({ length: bones * CHANNELS }) callback(_, i)` | （内联小回调） |  |
| <a id="u-a3e218359d"></a>L160 | 回调 | ↳ `Array.from({ length: base.u() }) callback()` | （内联小回调） |  |
| <a id="u-cc8777f6fa"></a>L170–173 | 函数 | `webpSize(bytes)` | （待补） | → [`three`](#u-3d91278dc6)<br>← [`loadModel`](#u-665b0be51e) |
| <a id="u-3d91278dc6"></a>L171 | 函数 | ↳ `three(at)` | （待补） | ← [`webpSize`](#u-cc8777f6fa) |
| <a id="u-665b0be51e"></a>L176–184 | 函数 | `async loadModel(url)` | （待补） | → [`inflate`](#u-f7ec08512e) [`decode`](#u-68a5abcb48) [`webpSize`](#u-cc8777f6fa)<br>← [`modelOf`](#u-911ccc0df1) |

### `public/_v024/minigames/pass/expedition/js/units/paint.js` <a id="f-8201409994"></a>

> （小结待补）

- 类型 js · 201 行 · 8,235 字节 · blob `8c3c701733` · 解析：acorn (module) · 索引单元 25
- 被引用：[`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa)、[`design/units/still.html`](06-design-code.md#f-baf09d3b49)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)
- 引用：[`public/_v024/minigames/pass/expedition/js/units/cut.js`](#f-d773941a3d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-0f64e4a9a9"></a>L2 | `./cut.js?v=20261230-89` | `STRIDE` | [`public/_v024/minigames/pass/expedition/js/units/cut.js`](#f-d773941a3d) |

**导出**：[`createMesh`](#u-49eb01903a)、[`createPainter`](#u-a8b45c7535)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-19ca994f6d"></a>L4–11 | const | `VERTEX` | （待补） |  |
| <a id="u-7018269ea9"></a>L13–23 | const | `FRAGMENT` | （待补） |  |
| <a id="u-b83534882d"></a>L24 | const | `CLEAR` | （待补） |  |
| <a id="u-49eb01903a"></a>L27–66 | 函数 | `createMesh()` | （待补） | ← [`createUnits`](#u-aeeba99d6f) |
| <a id="u-5100e111bb"></a>L35–49 | 函数 | ↳ `mesh.reserve(points, indices)` | （待补） | ← [`mesh.quad`](#u-3b9606e4fb) |
| <a id="u-3b9606e4fb"></a>L51–63 | 函数 | ↳ `mesh.quad(x, y, width, height, color = 0xffffffff, flip = false)` | （待补） | → [`mesh.reserve`](#u-5100e111bb) |
| <a id="u-9cbb98a021"></a>L54–58 | 回调 | 　↳ `[[0, 0], [1, 0], [1, 1], [0, 1]].forEach(fn) callback([u, v], i)` | （待补） |  |
| <a id="u-0122b1c067"></a>L69–81 | 函数 | `shadowPicture()` | （待补） | ← [`build`](#u-31705b5e92) |
| <a id="u-a8b45c7535"></a>L83–201 | 函数 | `createPainter(canvas)` | （待补） | → [`build`](#u-31705b5e92)<br>← [`createUnits`](#u-aeeba99d6f) |
| <a id="u-bec5dd2bc0"></a>L90–95 | 函数 | ↳ `shader(type, text)` | （待补） | ← [`build`](#u-31705b5e92) |
| <a id="u-31705b5e92"></a>L97–115 | 函数 | ↳ `build()` | （待补） | → [`shader`](#u-bec5dd2bc0) [`painter.texture`](#u-d8e9ea2580) [`shadowPicture`](#u-0122b1c067)<br>← [`createPainter`](#u-a8b45c7535) |
| <a id="u-864959fab2"></a>L101 | 回调 | 　↳ `['spot', 'uv', 'color'].forEach(fn) callback(name, i)` | （内联小回调） |  |
| <a id="u-1cc06f0484"></a>L104 | 回调 | 　↳ `['size', 'map', 'flash', 'tint', 'alpha'].map(fn) callback(name)` | （内联小回调） |  |
| <a id="u-1da6e5771e"></a>L107–110 | 回调 | 　↳ `[[2, gl.FLOAT, false, 0], [2, gl.FLOAT, false, 8], [4, gl.U…([count, type, whole, from], i)` | （待补） |  |
| <a id="u-706924a723"></a>L118–133 | 函数 | ↳ `layer()` | （待补） | → [`smooth`](#u-4691784127)<br>← [`painter.draw`](#u-f40e2b95b4) |
| <a id="u-4691784127"></a>L135–140 | 函数 | ↳ `smooth(small)` | （待补） | ← [`layer`](#u-706924a723) [`painter.texture`](#u-d8e9ea2580) |
| <a id="u-3d70d90fea"></a>L142–148 | 函数 | ↳ `strip({ texture, first, count, flash = CLEAR, tint = CLEAR, alpha = 1 })` | ⚠️（代码已改，这段说明待核对）只留效果种类和数值。 | ← [`painter.draw`](#u-f40e2b95b4) |
| <a id="u-a1eef8267d"></a>L152 | 函数 | ↳ `painter.lost()` | （待补） |  |
| <a id="u-13a1658c8d"></a>L153 | 函数 | ↳ `painter.shadow()` | （待补） |  |
| <a id="u-d8e9ea2580"></a>L156–165 | 函数 | ↳ `painter.texture(picture)` | （待补） | → [`smooth`](#u-4691784127)<br>← [`build`](#u-31705b5e92) |
| <a id="u-2e0881703c"></a>L166 | 函数 | ↳ `painter.drop(texture)` | （待补） |  |
| <a id="u-e336c7b2fe"></a>L168–174 | 函数 | ↳ `painter.destroy()` | （待补） |  |
| <a id="u-f40e2b95b4"></a>L177–197 | 函数 | ↳ `painter.draw(mesh, strips, width, height)` | （待补） | → [`layer`](#u-706924a723) [`strip`](#u-3d70d90fea) |
| <a id="u-b3371afd49"></a>L182 | 回调 | 　↳ `strips.some(fn) callback(one)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/units/plain.js` <a id="f-07990e1ada"></a>

> （小结待补）

- 类型 js · 27 行 · 1,049 字节 · blob `dd63aa8ebb` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/index.js`](#f-70a8be768f)
- 引用：[`public/_v024/minigames/pass/expedition/js/units/ghost.js`](#f-0757b42886)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1603c579b7"></a>L2 | `./ghost.js?v=20261230-89` | `ghostModel` | [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](#f-0757b42886) |

**导出**：[`drawPlain`](#u-a81f11ea52)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-88ca8d823c"></a>L4 | const | `pictures` | （待补） |  |
| <a id="u-a81f11ea52"></a>L6–27 | 函数 | `drawPlain(canvas, units, { width, height, unit: size })` | （待补） | → [`ghostModel`](#u-61d1d11e8e)<br>← [`paint`](#u-dfe6addd2b) |
| <a id="u-0b6fdfa2c6"></a>L15 | 回调 | ↳ `ghostModel(unit.id).then(fn) callback(model)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/units/pose.js` <a id="f-75aaed32ce"></a>

> （小结待补）

- 类型 js · 158 行 · 5,948 字节 · blob `6b985b7e45` · 解析：acorn (module) · 索引单元 17
- 被引用：[`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa)、[`design/units/still.html`](06-design-code.md#f-baf09d3b49)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/units/actor.js`](#f-7378c32a25)
- 引用：[`public/_v024/minigames/pass/expedition/js/units/cut.js`](#f-d773941a3d)、[`public/_v024/minigames/pass/expedition/js/units/model.js`](#f-32eef15d5f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ded42d72f1"></a>L2 | `./cut.js?v=20261230-89` | `cutPart, shapesOf, STRIDE` | [`public/_v024/minigames/pass/expedition/js/units/cut.js`](#f-d773941a3d) |
| <a id="u-f9ee7dbfb7"></a>L3 | `./model.js?v=20261230-89` | `CHANNELS, FPS` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](#f-32eef15d5f) |

**导出**：[`createPose`](#u-5758eaf373)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f4eb8b2fb3"></a>L5 | const | `LAP` | （待补） |  |
| <a id="u-fb08910ef5"></a>L8 | const | `BLEND` | （待补） |  |
| <a id="u-5758eaf373"></a>L10–158 | 函数 | `createPose(model)` | （待补） | ← [`seen`](06-design-code.md#u-d85ec560b2) [`ready`](#u-367bbdc737) |
| <a id="u-8c46e665d3"></a>L15 | 回调 | ↳ `parts.reduce(fn) callback(most, part)` | （内联小回调） |  |
| <a id="u-8c0499df85"></a>L21–36 | 函数 | ↳ `sample(seconds)` | （待补） | ← [`write`](#u-be98ffb715) |
| <a id="u-ee708b4078"></a>L38–60 | 函数 | ↳ `climb()` | （待补） | ← [`write`](#u-be98ffb715) |
| <a id="u-c5b60dab61"></a>L62 | 函数 | ↳ `colorAt(curve, low, high, part)` | （待补） | ← [`packColor`](#u-6f60797dde) [`byte`](#u-2fb7e2d70f) |
| <a id="u-6f60797dde"></a>L65–71 | 函数 | ↳ `packColor(slot, low, high, part)` | （待补） | → [`colorAt`](#u-c5b60dab61) [`byte`](#u-2fb7e2d70f)<br>← [`write`](#u-be98ffb715) |
| <a id="u-2fb7e2d70f"></a>L68 | 函数 | 　↳ `byte(curve)` | （待补） | → [`colorAt`](#u-c5b60dab61)<br>← [`packColor`](#u-6f60797dde) |
| <a id="u-6fe28c600e"></a>L75–81 | 函数 | ↳ `use(next, smooth)` | （待补） |  |
| <a id="u-e9c5547592"></a>L82–84 | 函数 | ↳ `pass(seconds)` | （待补） |  |
| <a id="u-c49377dfa9"></a>L85 | 函数 | ↳ `blending()` | （待补） |  |
| <a id="u-be98ffb715"></a>L88–113 | 函数 | ↳ `write(seconds, mesh, place)` | （待补） | → [`sample`](#u-8c0499df85) [`climb`](#u-ee708b4078) [`bend`](#u-41c9289eea) [`shapesOf`](#u-bf19226535) [`packColor`](#u-6f60797dde) [`cutPart`](#u-05668413af) …+1 |
| <a id="u-41c9289eea"></a>L117–142 | 函数 | ↳ `bend(index, low, high, mix, place)` | （待补） | ← [`write`](#u-be98ffb715) |
| <a id="u-9fc304bd44"></a>L144–157 | 函数 | ↳ `writePart(mesh, { uv, triangles, points }, color)` | （待补） | ← [`write`](#u-be98ffb715) |

### `public/_v024/minigames/pass/expedition/js/views.js` <a id="f-9f98a4fdd4"></a>

> ⚠️（代码已改，这段说明待核对）看牌、挑牌、确认买牌和收藏品列表这些弹层。

- 类型 js · 172 行 · 7,203 字节 · blob `fe3545fb92` · 解析：acorn (module) · 索引单元 47
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)
- 引用：[`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-23e44dca83"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc, openSheet` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |
| <a id="u-d099ae9cd2"></a>L3 | `./art.js?v=20261230-89` | `artImage` | [`public/_v024/minigames/pass/expedition/js/art.js`](#f-5b24bbd4ff) |
| <a id="u-3ce539299a"></a>L4 | `./card.js?v=20261230-89` | `cardHtml, refinedOf` | [`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1) |
| <a id="u-c0ae430acd"></a>L5 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0) |
| <a id="u-de6392acac"></a>L6 | `./store.js?v=20261230-89` | `getGuide` | [`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5) |
| <a id="u-6332d1f685"></a>L7 | `./tiles.js?v=20261230-89` | `bigTile` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef) |

**导出**：[`zoomCard`](#u-af129d82d0)、[`showCards`](#u-dac857cd08)、[`pickCards`](#u-a059d491f8)、[`pickThing`](#u-0d49af93cc)、[`pickInstall`](#u-c81dde452f)、[`pickCard`](#u-1919612106)、[`confirmCard`](#u-cfc79d8d1d)、[`relicMark`](#u-3e9a4e1fce)、[`chipMark`](#u-80b3157c06)、[`relicRow`](#u-04dce074c1)、[`showRelics`](#u-e02301dde3)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-fdbe3af8aa"></a>L10–15 | 函数 | `async keywordRows(text)` | 说明里提到的状态，各写一行解释。 | → [`getGuide`](#u-4e8ccdd847) [`icon`](#u-405ab1e4a6)<br>← [`zoomCard`](#u-af129d82d0) |
| <a id="u-b741252921"></a>L12–14 | 回调 | ↳ `statuses.filter(({ name }) => text.includes(name)).map(fn) …(status)` | 一个状态的解释行。 |  |
| <a id="u-59bf627073"></a>L12 | 回调 | ↳ `statuses.filter(fn) callback({ name })` | （内联小回调） |  |
| <a id="u-af129d82d0"></a>L18–28 | 函数 | `zoomCard(card)` | 放大看一张牌，能精修的并排显示精修后的样子，底下解释状态。 | → [`icon`](#u-405ab1e4a6) [`cardHtml`](#u-ef59327f44) [`refinedOf`](#u-fee77111fb) [`keywordRows`](#u-fdbe3af8aa)<br>← [`ACTIONS`](#u-8476377c19) [`actions.pick`](#u-a3a971014d) |
| <a id="u-e710d39970"></a>L25–27 | 回调 | ↳ `keywordRows(card.text).then(fn) callback #0(rows)` | 解释取到后放进弹层，取不到就算了。 |  |
| <a id="u-3d4627314d"></a>L27 | 回调 | ↳ `keywordRows(card.text).then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-529d06a053"></a>L30–32 | 函数 | `grid(cards, able = () => true)` | 一格格的牌，可以让一部分不能点。 | → [`cardHtml`](#u-ef59327f44)<br>← [`showCards`](#u-dac857cd08) [`pickCards`](#u-a059d491f8) [`pickCard`](#u-1919612106) |
| <a id="u-94a8433ce4"></a>L30–32 | 回调 | ↳ `cards.map(fn) callback(card, index)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fddce5d212"></a>L30 | 回调 | ↳ `(anonymous fn)()` | （内联小回调） |  |
| <a id="u-dac857cd08"></a>L35–43 | 函数 | `showCards(title, cards)` | 弹层里看一组牌，点一张放大。 | → [`grid`](#u-529d06a053) [`icon`](#u-405ab1e4a6)<br>← [`click`](#u-eb8ccb4a1c) [`ACTIONS.deck`](#u-6003c75018) [`ACTIONS`](#u-8476377c19) |
| <a id="u-a3a971014d"></a>L41 | 函数 | ↳ `actions.pick(button)` | 放大点中的牌。 | → [`zoomCard`](#u-af129d82d0) |
| <a id="u-a059d491f8"></a>L46–73 | 函数 | `pickCards({ title, cards, min, max })` | （待补） | → [`grid`](#u-529d06a053) [`foot`](#u-e0a5c2fef2)<br>← [`choose`](#u-e7b842330f) [`pickInstall`](#u-c81dde452f) |
| <a id="u-fa1e16c8c8"></a>L47–72 | 回调 | ↳ `Promise(fn) callback(resolve)` | ⚠️（代码已改，这段说明待核对）打开挑牌弹层，关掉时交出结果。 |  |
| <a id="u-e0a5c2fef2"></a>L50 | 函数 | 　↳ `foot()` | （待补） | ← [`pickCards`](#u-a059d491f8) [`actions.pick`](#u-bd458f3e63) |
| <a id="u-bd458f3e63"></a>L58–64 | 函数 | 　↳ `actions.pick(button, sheet)` | ⚠️（代码已改，这段说明待核对）点一张牌，弹出确认；精修时并排显示前后。 | → [`foot`](#u-e0a5c2fef2) |
| <a id="u-7eeb7d90d3"></a>L60 | 回调 | 　　↳ `chosen.filter(fn) callback(other)` | （内联小回调） |  |
| <a id="u-f67db3efd1"></a>L65–68 | 函数 | 　↳ `actions.ok(_, sheet)` | （待补） |  |
| <a id="u-89830b038c"></a>L70 | 函数 | 　↳ `onClose()` | （待补） |  |
| <a id="u-0d49af93cc"></a>L76–91 | 函数 | `pickThing(title, things)` | （待补） | → [`bigTile`](#u-1de6e05177)<br>← [`choose`](#u-e7b842330f) [`pickInstall`](#u-c81dde452f) |
| <a id="u-17df1e4e00"></a>L77–90 | 回调 | ↳ `Promise(fn) callback(resolve)` | （待补） |  |
| <a id="u-27e5ac313c"></a>L81 | 回调 | 　↳ `things.map(fn) callback({ index, face })` | （内联小回调） |  |
| <a id="u-63e2e47f0d"></a>L83–86 | 函数 | 　↳ `actions.take(button, sheet)` | （待补） |  |
| <a id="u-d2e1450065"></a>L88 | 函数 | 　↳ `onClose()` | （待补） |  |
| <a id="u-c81dde452f"></a>L94–101 | 函数 | `async pickInstall(chips, deck)` | （待补） | → [`pickThing`](#u-0d49af93cc) [`pickCards`](#u-a059d491f8)<br>← [`ACTIONS.chips`](#u-bca768310b) |
| <a id="u-666fb2d49f"></a>L95 | 回调 | ↳ `chips.map(fn) callback(chip, at)` | （内联小回调） |  |
| <a id="u-c20428ff08"></a>L98 | 回调 | ↳ `deck.filter(fn) callback(card)` | （内联小回调） |  |
| <a id="u-1919612106"></a>L104–134 | 函数 | `pickCard({ title, cards, ok, refine = false, danger = false })` | ⚠️（代码已改，这段说明待核对）让玩家从一组牌里挑一张，确认后返回这张牌，关掉就返回空。 | → [`grid`](#u-529d06a053)<br>← [`SHOP.sell`](#u-7b9743d7be) [`SHOP.remove`](#u-ad3047395b) [`REST.trim`](#u-f849c9acce) [`REST.refine`](#u-f861d6af34) |
| <a id="u-5edf2a07a4"></a>L105–133 | 回调 | ↳ `Promise(fn) callback(resolve)` | （待补） |  |
| <a id="u-d847d97a2f"></a>L113–129 | 函数 | 　↳ `actions.pick(button)` | （待补） | → [`cardHtml`](#u-ef59327f44) [`icon`](#u-405ab1e4a6) [`refinedOf`](#u-fee77111fb) |
| <a id="u-92cce4393f"></a>L122–126 | 函数 | 　　↳ `actions.ok(_, sheet)` | 确认就选这张，关掉两层弹层。 |  |
| <a id="u-b33e51d01e"></a>L131 | 函数 | 　↳ `onClose()` | 弹层关掉时交出选中的牌。 |  |
| <a id="u-cfc79d8d1d"></a>L137–154 | 函数 | `confirmCard(card, ok)` | 放大一张牌并请玩家确认，返回是否同意。 | → [`cardHtml`](#u-ef59327f44)<br>← [`buyCard`](#u-5cd304c41f) |
| <a id="u-4d5848931c"></a>L138–153 | 回调 | ↳ `Promise(fn) callback(resolve)` | 打开确认弹层，关掉时交出结果。 |  |
| <a id="u-7832978c69"></a>L146–149 | 函数 | 　↳ `actions.ok(_, sheet)` | 同意并关掉弹层。 |  |
| <a id="u-39e5f06200"></a>L151 | 函数 | 　↳ `onClose()` | 弹层关掉时交出是否同意。 |  |
| <a id="u-3e9a4e1fce"></a>L157 | 函数 | `relicMark(relic)` | ⚠️（代码已改，这段说明待核对）收藏品的图标块，首领掉的用另一种底色。 | → [`artImage`](#u-8cb49ed446) [`icon`](#u-405ab1e4a6)<br>← [`DRAW.relics`](#u-08644f9f19) [`LOOK.relics`](#u-ba73db8fc6) [`headHtml`](#u-ce7f8e497f) [`relicsHtml`](#u-47c0c7e4bb) [`stage.addEventListener('click')`](#u-6cb7471d95) [`ware`](#u-38dc696871) …+1 |
| <a id="u-80b3157c06"></a>L158 | 函数 | `chipMark(chip)` | （待补） | → [`artImage`](#u-8cb49ed446) [`icon`](#u-405ab1e4a6)<br>← [`headHtml`](#u-ce7f8e497f) [`stage.addEventListener('click')`](#u-6cb7471d95) [`ware`](#u-38dc696871) |
| <a id="u-04dce074c1"></a>L160–161 | 函数 | `relicRow(relic, end = '')` | 收藏品的一行：图标、名字和说明，右边可以放别的。 | → [`relicMark`](#u-3e9a4e1fce)<br>← [`showRelics`](#u-e02301dde3) |
| <a id="u-e02301dde3"></a>L163–172 | 函数 | `showRelics(relics)` | 弹层里看手上的收藏品。 | → [`relicRow`](#u-04dce074c1) [`count`](#u-bc59aa4489) [`icon`](#u-405ab1e4a6)<br>← [`ACTIONS.relics`](#u-bdf60422e2) |
| <a id="u-bc59aa4489"></a>L164 | 函数 | ↳ `count(relic)` | 收藏品自己的计数，没有就不写。 | ← [`showRelics`](#u-e02301dde3) |
| <a id="u-c7789e4f21"></a>L169 | 回调 | ↳ `relics.map(fn) callback(relic)` | （内联小回调） |  |

### `public/_v024/minigames/pass/expedition/js/words.js` <a id="f-18ee88e9f8"></a>

> ⚠️（代码已改，这段说明待核对）牌面上的字怎么写：整句说明、要点里的数字，以及变过的数字的颜色。

- 类型 js · 26 行 · 1,469 字节 · blob `5a58da5a9b` · 解析：acorn (module) · 索引单元 8
- 被引用：[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)
- 引用：[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-bbd1b1060b"></a>L2 | `../../play/shell.js?v=20261230-89` | `esc` | [`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab) |

**导出**：[`STATUS_NAMES`](#u-ba76c0d963)、[`sentence`](#u-ab7e3e3d22)、[`amount`](#u-dc5cc2ea03)、[`toneFor`](#u-1936fbf614)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ba76c0d963"></a>L5–8 | const | `STATUS_NAMES` 键：`vulnerable` `weak` `burn` `bind` `strength` `regen` `thorns` `venom` `afloat` `cold` `frozen` `dusk` … | ⚠️（代码已改，这段说明待核对）各种状态的中文名。 |  |
| <a id="u-ba119b7cde"></a>L10–14 | 函数 | `mark(part)` | 把说明里的一段变成文字，数值变过的加上箭头。 | ← [`sentence`](#u-ab7e3e3d22) |
| <a id="u-9a403427c0"></a>L15 | 函数 | `toneOf(arrow)` | 箭头对应的颜色 class。 | ← [`sentence`](#u-ab7e3e3d22) [`toneFor`](#u-1936fbf614) |
| <a id="u-ab7e3e3d22"></a>L18–20 | 函数 | `sentence(parts)` | 整句说明的 HTML，变过的数字带颜色。 | → [`toneOf`](#u-9a403427c0) [`mark`](#u-ba119b7cde)<br>← [`cardFace`](#u-0dcc74a5c9) |
| <a id="u-c39d96f207"></a>L18–20 | 回调 | ↳ `parts.map(fn) callback(part)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-dc5cc2ea03"></a>L23 | 函数 | `amount({ n, times = 1, plus = false, percent = false })` | ⚠️（代码已改，这段说明待核对）数字的写法：多段写成数值×次数，会随局面增加的带加号，没有数字的留空。 | ← [`chips`](#u-5571f5f148) |
| <a id="u-1936fbf614"></a>L26 | 函数 | `toneFor({ n, base })` | 数字比牌面高或低时用的颜色类名。 | → [`toneOf`](#u-9a403427c0)<br>← [`chips`](#u-5571f5f148) |

### `public/_v024/minigames/pass/farm/js/app.js` <a id="f-265954f7fd"></a>

> 农庄页的主程序：登录与接口、换页、弹窗、按钮操作、好友串门、定时同步、全屏和返回键，以及嵌在主页里时的显示与收起。

- 类型 js · 734 行 · 27,373 字节 · blob `2859a6e19f` · 解析：acorn (module) · 索引单元 99
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/farm/js/ui-live.js`](#f-763b79dd68)、[`public/_v024/minigames/pass/farm/js/ui-shared.js`](#f-3de28b8e31)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/farm/js/ui-live.js`](#f-763b79dd68)、[`public/_v024/minigames/pass/play-frame.js`](#f-cb834bdf79)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c741899292"></a>L6–734 | 语句 | `(IIFE)()` | 整页脚本的闭包：保存农庄状态和界面状态，定义全部函数，最后调用 init。 | → [`init`](#u-8fe33919f2) |
| <a id="u-1052ea0bd2"></a>L6–734 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c6c85031b7"></a>L28–30 | 函数 | 　↳ `nowMs()` | 返回按服务端校准过的当前时间，也挂成 window.YYZ_NOW 给各页用。 |  |
| <a id="u-c6fbf67da4"></a>L37–41 | 函数 | 　↳ `hashView()` | 从地址的 # 后面读出当前页面，旧的 pond 转到养殖页，认不出就回总览。 | ← [`go`](#u-8d8e04fe66) [`bindEvents`](#u-80fe46cf82) [`init`](#u-8fe33919f2) |
| <a id="u-6faeacd5b9"></a>L43–54 | 函数 | 　↳ `toast(message)` | 弹出一条提示，最多同时留 4 条，2.6 秒后淡出。 | ← [`applyActionPayload`](#u-f4fc814853) [`refreshState`](#u-8ce4ae3285) [`loadSocial`](#u-ce828c7d66) [`openInbox`](#u-73206125cd) [`runServerAction`](#u-f25140fed2) [`confirmed`](#u-0830af6104) …+5 |
| <a id="u-f0b6c675c5"></a>L50–53 | 回调 | 　　↳ `window.setTimeout(fn) callback()` | 到时间后让提示条淡出，再从页面移除。 |  |
| <a id="u-24eddb4e00"></a>L52 | 回调 | 　　　↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-2a9c9adde6"></a>L60–69 | 函数 | 　↳ `readCookieValue(name)` | 按名字读一个 Cookie 的值，读不到返回空字符串。 | ← [`ensureDeviceId`](#u-c5cb032ecf) |
| <a id="u-c5cb032ecf"></a>L71–93 | 函数 | 　↳ `ensureDeviceId()` | 取得设备号：先用本地存储，再用 Cookie，都没有就随机生成，并写回两处，和主站共用。 | → [`readCookieValue`](#u-2a9c9adde6) [`valid`](#u-714c83ef82)<br>← [`api`](#u-31ef95269d) |
| <a id="u-714c83ef82"></a>L76 | 函数 | 　　↳ `valid(value)` | 检查设备号是不是 32 到 128 位的小写十六进制。 | ← [`ensureDeviceId`](#u-c5cb032ecf) |
| <a id="u-8891200b8d"></a>L83 | 回调 | 　　↳ `[...bytes].map(fn) callback(b)` | （内联小回调） |  |
| <a id="u-94c6cd9ac4"></a>L95–98 | 函数 | 　↳ `leave()` | 离开农庄：嵌在主页里时交给主页收起，并带上最新的缘元；单独打开时跳回主站。 | ← [`goBack`](#u-2bac5854e7) [`bindEvents`](#u-80fe46cf82) |
| <a id="u-2bac5854e7"></a>L101–107 | 函数 | 　↳ `goBack()` | 安卓返回键的处理：依次关弹窗、退出串门、回总览、回主站，总是返回 true。 | → [`closeModal`](#u-94caa3d352) [`handleAction`](#u-eae276b5e1) [`go`](#u-8d8e04fe66) [`leave`](#u-94c6cd9ac4) |
| <a id="u-31ef95269d"></a>L109–140 | 函数 | 　↳ `async api(path, body)` | 向主站接口发 POST，带上设备号和玩家号；401 时让主页去登录（单独打开时跳回主站），其他错误抛出中文提示。 | → [`ensureDeviceId`](#u-c5cb032ecf)<br>← [`refreshState`](#u-8ce4ae3285) [`loadSocial`](#u-ce828c7d66) [`openInbox`](#u-73206125cd) [`runServerAction`](#u-f25140fed2) [`handleAction`](#u-eae276b5e1) [`poll`](#u-bcceb60018) …+1 |
| <a id="u-c1b229a07d"></a>L142–151 | 函数 | 　↳ `applyPayload(payload)` | 用接口返回更新时钟差、农庄状态、玩家号和未读数。 | ← [`applyActionPayload`](#u-f4fc814853) [`refreshState`](#u-8ce4ae3285) [`handleAction`](#u-eae276b5e1) [`poll`](#u-bcceb60018) [`start`](#u-aad4fc61c1) |
| <a id="u-c5746ea948"></a>L153–168 | 函数 | 　↳ `syncHeader()` | 刷新顶栏的余额（用 `U.money` 写成带分位的数）、仓库种类数和未读消息数。 | ← [`render`](#u-7fc7b61aab) [`refreshState`](#u-8ce4ae3285) [`openInbox`](#u-73206125cd) [`poll`](#u-bcceb60018) |
| <a id="u-ca945d508c"></a>L159–161 | 回调 | 　　↳ `Object.keys(state.inventory).filter(fn) callback(id)` | 只算有库存而且目录里有的货品。 |  |
| <a id="u-74d4a4cc6a"></a>L170–178 | 函数 | 　↳ `updateNav()` | 标出当前页面对应的导航按钮，并把页面序号写进 `--at`，让选中底色滑过去。 | ← [`render`](#u-7fc7b61aab) |
| <a id="u-0b99d1ec31"></a>L172–177 | 回调 | 　　↳ `document.querySelectorAll('.tab-link').forEach(fn) callback(btn)` | 给每个导航按钮标上或去掉选中状态，供读屏软件读出当前页。 |  |
| <a id="u-932691ff1f"></a>L180–187 | 函数 | 　↳ `renderView()` | 按当前页面调用对应的 U 函数，返回页面 HTML。 | ← [`render`](#u-7fc7b61aab) |
| <a id="u-83f0a9e5de"></a>L190–197 | 函数 | 　↳ `repaint(root, html)` | 换掉一块地方的内容，里面标了 `data-keep` 的横条和列表留在原来滚到的位置。由 `render` 和 `renderModal` 使用。 | ← [`render`](#u-7fc7b61aab) [`renderModal`](#u-6edaae10ab) |
| <a id="u-e30773d062"></a>L192 | 回调 | 　　↳ `root.querySelectorAll('[data-keep]').forEach(fn) callback(el)` | （内联小回调） |  |
| <a id="u-ccab12e1cd"></a>L194–196 | 回调 | 　　↳ `root.querySelectorAll('[data-keep]').forEach(fn) callback(el)` | 记下每个 `data-keep` 区域现在滚到哪里，重画后照着还原。 |  |
| <a id="u-7fc7b61aab"></a>L200–209 | 函数 | 　↳ `render()` | 重画顶栏、页面内容、导航选中态和进度条；换了页才带上 `is-fresh` 播入场动画；还没有农庄状态时不动。 | → [`syncHeader`](#u-c5746ea948) [`repaint`](#u-83f0a9e5de) [`renderView`](#u-932691ff1f) [`updateNav`](#u-74d4a4cc6a) [`updateLive`](#u-5230143cdc)<br>← [`go`](#u-8d8e04fe66) [`applyActionPayload`](#u-f4fc814853) [`refreshState`](#u-8ce4ae3285) [`loadSocial`](#u-ce828c7d66) [`openInbox`](#u-73206125cd) [`handleAction`](#u-eae276b5e1) …+3 |
| <a id="u-6edaae10ab"></a>L211–220 | 函数 | 　↳ `renderModal()` | 按当前弹窗名画出仓库、收件箱或玩法手册，没有弹窗就清空；已经开着的加上 `is-open`，重画时不再播打开的动画，滚动位置也不变。 | → [`repaint`](#u-83f0a9e5de)<br>← [`openModal`](#u-4b482bd03f) [`closeModal`](#u-94caa3d352) [`applyActionPayload`](#u-f4fc814853) [`handleAction`](#u-eae276b5e1) |
| <a id="u-4b482bd03f"></a>L222–225 | 函数 | 　↳ `openModal(name)` | 打开指定弹窗。 | → [`renderModal`](#u-6edaae10ab)<br>← [`openInbox`](#u-73206125cd) [`handleAction`](#u-eae276b5e1) |
| <a id="u-94caa3d352"></a>L227–231 | 函数 | 　↳ `closeModal()` | 关闭当前弹窗。 | → [`renderModal`](#u-6edaae10ab)<br>← [`goBack`](#u-2bac5854e7) [`go`](#u-8d8e04fe66) [`handleAction`](#u-eae276b5e1) [`bindEvents`](#u-80fe46cf82) [`awake`](#u-19c0d8c0a8) |
| <a id="u-8d8e04fe66"></a>L233–247 | 函数 | 　↳ `go(view)` | 切换页面：关掉弹窗后改地址的 #（嵌在主页里时不留历史记录）；已经在该页时直接重画并回到顶部，好友页会重新载入。 | → [`closeModal`](#u-94caa3d352) [`hashView`](#u-c6fbf67da4) [`loadSocial`](#u-ce828c7d66) [`render`](#u-7fc7b61aab)<br>← [`goBack`](#u-2bac5854e7) [`bindEvents`](#u-80fe46cf82) |
| <a id="u-b652e9eba8"></a>L249–255 | 函数 | 　↳ `resetScroll()` | 不带滚动动画地把正文滚回顶部。 | ← [`handleAction`](#u-eae276b5e1) [`bindEvents`](#u-80fe46cf82) [`start`](#u-aad4fc61c1) |
| <a id="u-f4fc814853"></a>L257–265 | 函数 | 　↳ `applyActionPayload(payload, keepModal)` | 处理操作结果：弹出提示和最多 3 条事件，更新状态并重画，需要时连弹窗一起刷新。 | → [`toast`](#u-6faeacd5b9) [`applyPayload`](#u-c1b229a07d) [`render`](#u-7fc7b61aab) [`renderModal`](#u-6edaae10ab)<br>← [`runServerAction`](#u-f25140fed2) |
| <a id="u-2065f4481d"></a>L260 | 回调 | 　　↳ `payload.events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-0ad6f19d03"></a>L267–270 | 函数 | 　↳ `readIndex(el)` | 读按钮上的 data-index，不是数字就返回 -1。 | ← [`handleAction`](#u-eae276b5e1) |
| <a id="u-8ce4ae3285"></a>L272–279 | 函数 | 　↳ `refreshState()` | 重新拉取农庄状态，操作失败后用来对齐；好友页只刷新顶栏。 | → [`api`](#u-31ef95269d) [`applyPayload`](#u-c1b229a07d) [`toast`](#u-6faeacd5b9) [`render`](#u-7fc7b61aab) [`syncHeader`](#u-c5746ea948)<br>← [`runServerAction`](#u-f25140fed2) |
| <a id="u-2c8e3419d9"></a>L273–278 | 回调 | 　　↳ `api('farm/state').then(fn) callback(payload)` | 套用拉到的状态，弹出最多 3 条事件，再重画页面。 |  |
| <a id="u-06e867ba03"></a>L275 | 回调 | 　　　↳ `payload.events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-ce828c7d66"></a>L281–292 | 函数 | 　↳ `async loadSocial()` | 载入好友、收到的申请和发出的申请，正在载入时不重复请求。 | → [`api`](#u-31ef95269d) [`toast`](#u-6faeacd5b9) [`render`](#u-7fc7b61aab)<br>← [`go`](#u-8d8e04fe66) [`bindEvents`](#u-80fe46cf82) [`start`](#u-aad4fc61c1) |
| <a id="u-73206125cd"></a>L294–310 | 函数 | 　↳ `async openInbox()` | 打开收件箱：请求已读接口，把未读清零，并同步好友页的数据。 | → [`api`](#u-31ef95269d) [`openModal`](#u-4b482bd03f) [`syncHeader`](#u-c5746ea948) [`render`](#u-7fc7b61aab) [`toast`](#u-6faeacd5b9)<br>← [`handleAction`](#u-eae276b5e1) |
| <a id="u-f25140fed2"></a>L312–326 | 函数 | 　↳ `async runServerAction(action, payload, el, keepModal)` | 提交一次农庄操作，期间禁用按钮并挡住重复点击；失败时提示并重新拉取状态。 | → [`api`](#u-31ef95269d) [`applyActionPayload`](#u-f4fc814853) [`toast`](#u-6faeacd5b9) [`refreshState`](#u-8ce4ae3285)<br>← [`handleAction`](#u-eae276b5e1) |
| <a id="u-f69edb67b0"></a>L321 | 回调 | 　　↳ `refreshState().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-0830af6104"></a>L336–343 | 函数 | 　↳ `confirmed(action, el)` | 清地、清栏、清塘和删好友要在 3 秒内对同一目标点两次才放行，第一次只提示。 | → [`toast`](#u-6faeacd5b9)<br>← [`handleAction`](#u-eae276b5e1) |
| <a id="u-eae276b5e1"></a>L345–491 | 函数 | 　↳ `async handleAction(action, el)` | 所有 data-action 按钮的入口：先处理弹窗、选种、好友、串门和摘菜，其余按对照表转成农庄操作提交；点鱼苗用 `stock-fry` 直接投进第一口空塘。 | → [`confirmed`](#u-0830af6104) [`openModal`](#u-4b482bd03f) [`openInbox`](#u-73206125cd) [`closeModal`](#u-94caa3d352) [`renderModal`](#u-6edaae10ab) [`render`](#u-7fc7b61aab) …+6<br>← [`goBack`](#u-2bac5854e7) [`bindEvents`](#u-80fe46cf82) |
| <a id="u-fdb7897176"></a>L455 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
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
| <a id="u-ee2053749b"></a>L475 | 回调 | 　　　↳ `state.ponds.findIndex(fn) callback(pond)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-94beb92c47"></a>L476 | 回调 | 　　↳ `(anonymous fn)()` | （内联小回调） |  |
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
| <a id="u-5230143cdc"></a>L494–499 | 函数 | 　↳ `updateLive()` | 每秒调用 `U.live` 更新当前页的倒计时和进度条，它说有到点的就提前同步一次，两次至少隔 1.5 秒；没显示时不做。 | → [`poll`](#u-bcceb60018)<br>← [`render`](#u-7fc7b61aab) [`poll`](#u-bcceb60018) [`awake`](#u-19c0d8c0a8) |
| <a id="u-70682f460f"></a>L498 | 回调 | 　　↳ `window.setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-2063a0f7ac"></a>L498 | 回调 | 　　　↳ `poll().catch(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-19c9c8c208"></a>L501–509 | 函数 | 　↳ `innLayoutSig(farm)` | 把客栈等级、各客位的客人和点单、营业批次拼成一串，用来判断客位布局有没有变。 | ← [`poll`](#u-bcceb60018) |
| <a id="u-22c6f4f364"></a>L506–508 | 回调 | 　　↳ `orders.map(fn) callback(o)` | 把一个客位的阶段、客人、点单数量和是否老饕拼成短串，空位用下划线。 |  |
| <a id="u-bcceb60018"></a>L511–551 | 函数 | 　↳ `async poll()` | 每 5 秒同步农庄：没显示、没登录好、页面隐藏或正在操作时跳过，有事件或客位变化才重画，串门时一并刷新对方农庄，有新来信就提示。 | → [`innLayoutSig`](#u-19c9c8c208) [`api`](#u-31ef95269d) [`applyPayload`](#u-c1b229a07d) [`toast`](#u-6faeacd5b9) [`render`](#u-7fc7b61aab) [`syncHeader`](#u-c5746ea948) …+1<br>← [`updateLive`](#u-5230143cdc) [`bindEvents`](#u-80fe46cf82) [`awake`](#u-19c0d8c0a8) |
| <a id="u-44375ecb27"></a>L524 | 回调 | 　　↳ `events.slice(0, 3).forEach(fn) callback(event)` | （内联小回调） |  |
| <a id="u-b045f75cf1"></a>L535–540 | 回调 | 　　↳ `api('farm/visit', { player: ui.visit.owner.id }).then(fn) c…(visit)` | 仍在串门时，用新的拜访数据重画。 |  |
| <a id="u-6af109bab1"></a>L540 | 回调 | 　　↳ `api('farm/visit', { player: ui.visit.owner.id }).then(funct…()` | （内联小回调） |  |
| <a id="u-0d955e0d0d"></a>L556–558 | 函数 | 　↳ `nativeFullscreenElement()` | 返回当前全屏元素，兼容 webkit 前缀。 | ← [`syncFullscreenUi`](#u-3941c6118b) [`enterImmersive`](#u-e77494f31b) [`toggleFullscreen`](#u-69b9436a2e) |
| <a id="u-3941c6118b"></a>L560–573 | 函数 | 　↳ `syncFullscreenUi()` | 按全屏或沉浸状态更新根节点类名和全屏按钮的文字。 | → [`nativeFullscreenElement`](#u-0d955e0d0d)<br>← [`enterImmersive`](#u-e77494f31b) [`exitImmersive`](#u-891e51d842) [`toggleFullscreen`](#u-69b9436a2e) [`bindEvents`](#u-80fe46cf82) |
| <a id="u-e77494f31b"></a>L575–580 | 函数 | 　↳ `enterImmersive()` | 浏览器不能全屏时改用沉浸模式，并提示怎么退出。 | → [`nativeFullscreenElement`](#u-0d955e0d0d) [`syncFullscreenUi`](#u-3941c6118b) [`toast`](#u-6faeacd5b9)<br>← [`toggleFullscreen`](#u-69b9436a2e) [`bindEvents`](#u-80fe46cf82) |
| <a id="u-891e51d842"></a>L582–585 | 函数 | 　↳ `exitImmersive()` | 退出沉浸模式并刷新按钮。 | → [`syncFullscreenUi`](#u-3941c6118b)<br>← [`toggleFullscreen`](#u-69b9436a2e) |
| <a id="u-69b9436a2e"></a>L587–613 | 函数 | 　↳ `async toggleFullscreen()` | 切换全屏：沉浸中就退出，不支持或被拒绝时改用沉浸模式，处理中忽略重复点击。 | → [`exitImmersive`](#u-891e51d842) [`nativeFullscreenElement`](#u-0d955e0d0d) [`enterImmersive`](#u-e77494f31b) [`toast`](#u-6faeacd5b9) [`syncFullscreenUi`](#u-3941c6118b) |
| <a id="u-80fe46cf82"></a>L615–673 | 函数 | 　↳ `bindEvents()` | 绑定全页点击、全屏、Esc、换页、切回前台、返回缓存和主题变化事件。 | → [`closeModal`](#u-94caa3d352) [`leave`](#u-94c6cd9ac4) [`go`](#u-8d8e04fe66) [`handleAction`](#u-eae276b5e1) [`enterImmersive`](#u-e77494f31b) [`syncFullscreenUi`](#u-3941c6118b) …+5<br>← [`init`](#u-8fe33919f2) |
| <a id="u-2a023d8f61"></a>L616–636 | 回调 | 　　↳ `document.addEventListener('click') callback(event)` | 点击总入口：点遮罩关弹窗，点导航换页，嵌在主页里时点返回主站的链接改为收起农庄，点带 data-action 的按钮执行操作。 |  |
| <a id="u-411a776ec8"></a>L642–644 | 回调 | 　　↳ `document.addEventListener('webkitfullscreenerror') callback(event)` | webkit 全屏失败时改用沉浸模式。 |  |
| <a id="u-8ec7fba71f"></a>L647–649 | 回调 | 　　↳ `document.addEventListener('keydown') callback(event)` | 按 Esc 关闭弹窗。 |  |
| <a id="u-043cbdbcca"></a>L651–660 | 回调 | 　　↳ `window.addEventListener('hashchange') callback()` | 地址的 # 变化时换页：关弹窗、清掉串门、需要时载入好友，再重画并回到顶部。 |  |
| <a id="u-668a521ccc"></a>L662–664 | 回调 | 　　↳ `document.addEventListener('visibilitychange') callback()` | 页面切回前台时立刻同步一次。 |  |
| <a id="u-1ccb464140"></a>L665–669 | 回调 | 　　↳ `window.addEventListener('pageshow') callback(event)` | 从浏览器缓存返回时重新套用主题并同步。 |  |
| <a id="u-35d79b6a49"></a>L670–672 | 回调 | 　　↳ `window.addEventListener('storage') callback(event)` | 别的标签页改了主题时跟着切换。 |  |
| <a id="u-8fe33919f2"></a>L675–690 | 函数 | 　↳ `async init()` | 启动农庄：接好事件；嵌在主页里时先套上留边、挂出 `window.arkFarm`；调用 `start` 载入，再开启每秒刷新和每 5 秒同步。 | → [`hashView`](#u-c6fbf67da4) [`bindEvents`](#u-80fe46cf82) [`start`](#u-aad4fc61c1)<br>← [`(IIFE)()`](#u-c741899292) |
| <a id="u-19c0d8c0a8"></a>L693–703 | 函数 | 　↳ `awake(on)` | 主页把农庄显示或收起时调用：收起就关掉弹窗、停止更新；显示就重套深浅色并同步，先前没载成的重新载入。 | → [`closeModal`](#u-94caa3d352) [`poll`](#u-bcceb60018) [`start`](#u-aad4fc61c1) [`updateLive`](#u-5230143cdc) |
| <a id="u-aad4fc61c1"></a>L706–731 | 函数 | 　↳ `async start()` | 取回存档并画出当前页，网址里带 visit 的直接去那位好友家；载入失败时给出返回链接。 | → [`api`](#u-31ef95269d) [`applyPayload`](#u-c1b229a07d) [`render`](#u-7fc7b61aab) [`loadSocial`](#u-ce828c7d66) [`resetScroll`](#u-b652e9eba8) [`toast`](#u-6faeacd5b9)<br>← [`init`](#u-8fe33919f2) [`awake`](#u-19c0d8c0a8) |

### `public/_v024/minigames/pass/farm/js/art-assets.js` <a id="f-940375dd4f"></a>

> 食材、菜品、动物、鱼和田里的植株各用哪张图；没有图的半成品画成印着字的小包装。

- 类型 js · 63 行 · 3,110 字节 · blob `e2bebc6257` · 解析：acorn (module) · 索引单元 13
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0110b05f73"></a>L4–63 | 语句 | `(IIFE)()` | 建立 `YYZ_ART` 取食材、菜品、动物、鱼和田里植株图的几个函数，图片地址由这个脚本的位置推出。 |  |
| <a id="u-4449a1c381"></a>L4–63 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-fa60a3bd00"></a>L11 | 函数 | 　↳ `pictureUrl(path)` | 拼出 `farm/assets/` 里一张 WebP 的完整地址，带上和本脚本相同的版本戳，换图后不会被浏览器缓存挡住。海报的立绘也用它。 | ← [`picture`](#u-47b0159a2e) [`A.plantUrl`](#u-884b655699) |
| <a id="u-47b0159a2e"></a>L19–21 | 函数 | 　↳ `picture(file, label, cls)` | 带名字说明的图片，外面套一层指定的 class。 | → [`pictureUrl`](#u-fa60a3bd00)<br>← [`A.token`](#u-fa37c4b239) [`A.plant`](#u-1c3403936b) [`A.soil`](#u-88c712c84e) [`A.dish`](#u-b4275f8e61) [`A.animalBadge`](#u-dfae5d1171) [`A.fishBadge`](#u-04e8b50563) |
| <a id="u-0a022d3f0d"></a>L30–35 | 函数 | 　↳ `pack(id, product, cls)` | 给没有图的半成品画一只小包装：酱、浆、蛋液和糖画成罐，其余画成袋，颜色用货品的颜色，标签上印一个字。 | ← [`A.token`](#u-fa37c4b239) |
| <a id="u-fa37c4b239"></a>L39–43 | 函数 | 　↳ `A.token(id, cls)` | 货品图：食材用图片，半成品用 `pack` 画包装，编号不认识时返回空。 | → [`picture`](#u-47b0159a2e) [`pack`](#u-0a022d3f0d) |
| <a id="u-3e7da4b08f"></a>L46 | 函数 | 　↳ `plantFile(id, share)` | 按 0–1 的进度选植株图：不到三成是共用的嫩芽，熟之前是植株，熟了是挂果的。 | ← [`A.plantUrl`](#u-884b655699) [`A.plant`](#u-1c3403936b) |
| <a id="u-884b655699"></a>L47 | 函数 | 　↳ `A.plantUrl(id, share)` | 某种作物在某个进度时的图片地址，实时更新时拿来比对。 | → [`pictureUrl`](#u-fa60a3bd00) [`plantFile`](#u-3e7da4b08f) |
| <a id="u-1c3403936b"></a>L48 | 函数 | 　↳ `A.plant(id, share, cls)` | 某种作物在某个进度时的图，带作物名。 | → [`picture`](#u-47b0159a2e) [`plantFile`](#u-3e7da4b08f) |
| <a id="u-88c712c84e"></a>L49 | 函数 | 　↳ `A.soil(cls)` | 还没种东西的一小堆土。 | → [`picture`](#u-47b0159a2e) |
| <a id="u-b4275f8e61"></a>L51–54 | 函数 | 　↳ `A.dish(id, cls)` | 菜品图，文件名就是菜的编号；没有这道菜时返回空。 | → [`picture`](#u-47b0159a2e) |
| <a id="u-dfae5d1171"></a>L56–58 | 函数 | 　↳ `A.animalBadge(id, cls)` | 动物图，说明文字取自数值表里的名字。 | → [`picture`](#u-47b0159a2e) |
| <a id="u-04e8b50563"></a>L60–62 | 函数 | 　↳ `A.fishBadge(id, cls)` | 鱼的图，说明文字用鱼的名字。 | → [`picture`](#u-47b0159a2e) |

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
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)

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

- 类型 js · 86 行 · 4,504 字节 · blob `13db6058a1` · 解析：acorn (module) · 索引单元 12
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-854c0947ac"></a>L4–86 | 语句 | `(IIFE)()` | 农场页的闭包，定义田块卡片、田块的倒计时文字和整页渲染。 |  |
| <a id="u-4628c105d8"></a>L4–86 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-ac7df157ce"></a>L17–22 | 函数 | 　↳ `blessing(plot)` | 田块上的祈福说明：这茬有朋友摘过菜，写访客人数和下一茬增产多少；否则写这一茬已有的增产；都没有返回空。 | ← [`plotCard`](#u-3e9a1bc151) |
| <a id="u-003e0fc318"></a>L19 | 回调 | 　　↳ `visitors.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-ecd2f27d60"></a>L25–32 | 函数 | 　↳ `U.plotTime(plot, now)` | 名字下面那行字：已成熟、几分几秒后成熟、出了毛病时已暂停还剩多久；`ui-live.js` 也用它。 | ← [`plotCard`](#u-3e9a1bc151) |
| <a id="u-3e9a1bc151"></a>L34–57 | 函数 | 　↳ `plotCard(plot, index, now, seed)` | 画一块田：空地画一堆土，写着会种下什么和播种价钱；种了的按进度画嫩芽、植株或挂果，按生长、出毛病、成熟给出倒计时、进度条和施肥、处理或收获按钮，右上角可以清理。 | → [`U.plotTime`](#u-ecd2f27d60) [`blessing`](#u-ac7df157ce)<br>← [`U.farm`](#u-f1110d4680) |
| <a id="u-9f3f2d5be8"></a>L46 | 函数 | 　　↳ `ready()` | 成熟的田给「收获」按钮。 |  |
| <a id="u-2f45b21677"></a>L47 | 函数 | 　　↳ `issue()` | 出了毛病的田给对应的除草、杀虫或浇水按钮。 |  |
| <a id="u-ef3ac8b269"></a>L48 | 函数 | 　　↳ `growing()` | 还在长的田给「施肥」按钮，这一茬施过就点不了。 |  |
| <a id="u-f1110d4680"></a>L59–85 | 函数 | 　↳ `U.farm(state, ui)` | 画农场页：海报、种子选择条、田垄网格（最后一格是扩建）和田地升级；选中的种子没解锁时换回第一种。 | → [`plotCard`](#u-3e9a1bc151) |
| <a id="u-b3788b0be4"></a>L66–72 | 回调 | 　　↳ `D.CROPS.map(fn) callback(crop)` | 画一张种子卡：图、名字、长多久和收几份、价钱；等级不够时写几级解锁并点不了。 |  |
| <a id="u-8347a51fed"></a>L74 | 回调 | 　　↳ `state.plots.map(fn) callback(plot, index)` | （内联小回调） |  |

### `public/_v024/minigames/pass/farm/js/ui-friends.js` <a id="f-3c971efc14"></a>

> 画好友页、串门摘菜页和收件箱，头像和名字都经过转义。

- 类型 js · 92 行 · 6,448 字节 · blob `9305958275` · 解析：acorn (module) · 索引单元 18
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/farm/js/ui-modals.js`](#f-e86196e316)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5af0b0e30b"></a>L4–92 | 语句 | `(IIFE)()` | 好友页、串门页和收件箱的闭包。 |  |
| <a id="u-5ca6ce50b5"></a>L4–92 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c0e1a747c3"></a>L13–17 | 函数 | 　↳ `avatar(name, token)` | 头像：先显示名字首字，有上传头像就盖在上面，图片坏了自动移除。 | ← [`friendRow`](#u-f5a1a9a4d0) [`U.inbox`](#u-a7ca59d991) |
| <a id="u-8e8d54ed9e"></a>L19 | 函数 | 　↳ `when(ms)` | 把时间写成「月/日 时:分」，没有时间返回空。 | ← [`U.inbox`](#u-a7ca59d991) |
| <a id="u-f5a1a9a4d0"></a>L21–29 | 函数 | 　↳ `friendRow({ id, label, avatar: token }, mode)` | 画一行好友或申请，按类型给出串门删除、同意拒绝或撤回按钮。 | → [`avatar`](#u-c0e1a747c3)<br>← [`list`](#u-8437db26cd) |
| <a id="u-d435b6e03f"></a>L22 | 函数 | 　　↳ `act(text, action, kind)` | 生成带对方玩家号的按钮。 | ← [`friend`](#u-67ea767b5f) [`incoming`](#u-9fc6165f6c) [`outgoing`](#u-af18deb4e7) |
| <a id="u-67ea767b5f"></a>L24 | 函数 | 　　↳ `friend()` | 好友：去串门、删除。 | → [`act`](#u-d435b6e03f) |
| <a id="u-9fc6165f6c"></a>L25 | 函数 | 　　↳ `incoming()` | 收到的申请：同意、拒绝。 | → [`act`](#u-d435b6e03f) |
| <a id="u-af18deb4e7"></a>L26 | 函数 | 　　↳ `outgoing()` | 发出的申请：写明等对方同意，可以撤回。 | → [`act`](#u-d435b6e03f) |
| <a id="u-76592266c7"></a>L32–47 | 函数 | 　↳ `visitCard(plot, owner, now)` | 画朋友田里的一块地，植株按剩余时间推算的进度画；成熟、没摘过、访客没满才有「摘」按钮，否则说明为什么摘不了。 | ← [`visitPage`](#u-149c9f94dc) |
| <a id="u-891aeedada"></a>L39 | 回调 | 　　↳ `visitors.some(fn) callback(item)` | （内联小回调） |  |
| <a id="u-149c9f94dc"></a>L49–58 | 函数 | 　↳ `visitPage({ owner, levels, plots })` | 画串门页：对方的名字和等级、田块网格和返回好友的按钮。 | → [`visitCard`](#u-76592266c7)<br>← [`U.friends`](#u-234bf17441) |
| <a id="u-a27a857fad"></a>L56 | 回调 | 　　↳ `plots.map(fn) callback(plot)` | （内联小回调） |  |
| <a id="u-234bf17441"></a>L60–77 | 函数 | 　↳ `U.friends(state, ui)` | 画好友页：我的农庄号和加好友、新申请、已发出、好友列表和摘菜记录入口；列表还没读到时写明；正在串门时改画 `visitPage`。 | → [`visitPage`](#u-149c9f94dc) [`list`](#u-8437db26cd) |
| <a id="u-8437db26cd"></a>L68 | 函数 | 　　↳ `list(title, rows, mode)` | 画一组好友或申请的面板，没有人就不画。 | → [`friendRow`](#u-f5a1a9a4d0)<br>← [`U.friends`](#u-234bf17441) |
| <a id="u-82d2fa7aaa"></a>L68 | 回调 | 　　　↳ `rows.map(fn) callback(row)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-a7ca59d991"></a>L79–91 | 函数 | 　↳ `U.inbox(state, ui)` | 画收件箱抽屉，列出谁摘了哪块田的什么、留下多少祈福；没有消息时显示空状态。 | → [`avatar`](#u-c0e1a747c3) [`when`](#u-8e8d54ed9e) |
| <a id="u-8912d52a7d"></a>L81–86 | 回调 | 　　↳ `items.map(fn) callback(item)` | 画收件箱的一条：头像、名字、内容、时间和摘走的份数，没读过的带标记。 |  |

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

### `public/_v024/minigames/pass/farm/js/ui-live.js` <a id="f-763b79dd68"></a>

> 农庄每一跳的实时更新：倒计时、进度条、田里植株的样子，有客人或加工到点就告诉 `app.js` 去同步。

- 类型 js · 89 行 · 3,387 字节 · blob `6da91fb177` · 解析：acorn (module) · 索引单元 16
- 被引用：[`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)、[`public/_v024/minigames/pass/farm/js/app.js`](#f-265954f7fd)
- 引用：[`public/_v024/minigames/pass/farm/js/app.js`](#f-265954f7fd)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-798339a5fb"></a>L4–89 | 语句 | `(IIFE)()` | 挂上 `U.live`，里面是各页分别更新哪些东西。 |  |
| <a id="u-ca806f9942"></a>L4–89 | 回调 | ↳ `(IIFE)()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-d4f99e9edb"></a>L15–18 | 函数 | 　↳ `text(root, name, value)` | 改写 `data-名字` 节点的文字，和原来一样就不动。 | ← [`PAGES.farm`](#u-fa33ae9db9) [`PAGES.ranch`](#u-03ccd441b1) [`PAGES.inn`](#u-92d0f8dbeb) [`PAGES.process`](#u-7022d008fe) |
| <a id="u-fa09a5b321"></a>L20–23 | 函数 | 　↳ `width(root, name, share)` | 按 0–1 的进度改 `data-名字` 进度条的宽度，超出范围的收回来。 | ← [`PAGES.farm`](#u-fa33ae9db9) [`PAGES.ranch`](#u-03ccd441b1) [`PAGES.inn`](#u-92d0f8dbeb) [`PAGES.process`](#u-7022d008fe) |
| <a id="u-571ecea440"></a>L26–31 | 函数 | 　↳ `each(root, kind, list, paint)` | 按 `data-种类-index` 找到一排格子卡，逐张交给 `paint`，空的和找不到的跳过。 | ← [`PAGES.farm`](#u-fa33ae9db9) [`PAGES.ranch`](#u-03ccd441b1) [`PAGES.inn`](#u-92d0f8dbeb) |
| <a id="u-cf704febb8"></a>L27–30 | 回调 | 　　↳ `list.forEach(fn) callback(item, index)` | 这一格有内容、页面上也找得到，就更新它。 |  |
| <a id="u-fa33ae9db9"></a>L34–43 | 函数 | 　↳ `PAGES.farm(root, state, now)` | 农场页：更新每块田的进度、倒计时和植株的图。 | → [`each`](#u-571ecea440) [`width`](#u-fa09a5b321) [`text`](#u-d4f99e9edb) |
| <a id="u-fd38dbe08b"></a>L35–42 | 回调 | 　　↳ `each(root) callback(card, plot)` | 种着东西的田：改进度条和倒计时；长到下一步时换成对应的图。 |  |
| <a id="u-03ccd441b1"></a>L45–58 | 函数 | 　↳ `PAGES.ranch(root, state, now)` | 养殖页：更新畜栏和鱼塘的进度与倒计时。 | → [`each`](#u-571ecea440) [`width`](#u-fa09a5b321) [`text`](#u-d4f99e9edb) |
| <a id="u-92d6fb7a0f"></a>L46–51 | 回调 | 　　↳ `each(root) callback(card, pen)` | 正在产出的动物：改进度条和剩余时间。 |  |
| <a id="u-ba411682eb"></a>L52–57 | 回调 | 　　↳ `each(root) callback(card, pond)` | 养着鱼的塘：改进度条和剩余时间，能收了显示「可起网」。 |  |
| <a id="u-92d0f8dbeb"></a>L60–71 | 函数 | 　↳ `PAGES.inn(root, state, now)` | 客栈页：更新每位客人的耐心或用餐进度，有人到点了返回 `true`。 | → [`each`](#u-571ecea440) [`width`](#u-fa09a5b321) [`text`](#u-d4f99e9edb) |
| <a id="u-05428681df"></a>L62–69 | 回调 | 　　↳ `each(root) callback(card, order)` | 按客人是在等菜还是在吃，改对应的进度条和时间，剩不到 `SOON` 毫秒就算到点。 |  |
| <a id="u-7022d008fe"></a>L73–80 | 函数 | 　↳ `PAGES.process(root, state, now)` | 加工页：更新正在做的那一件，快做完时返回 `true`。 | → [`width`](#u-fa09a5b321) [`text`](#u-d4f99e9edb) |
| <a id="u-e59646571c"></a>L84–88 | 函数 | 　↳ `U.live(root, state, view)` | 每一跳调用一次：更新所有 `data-due` 的到点时间，再更新当前这一页；返回要不要马上同步。 |  |
| <a id="u-67e057d96c"></a>L86 | 回调 | 　　↳ `root.querySelectorAll('[data-due]').forEach(fn) callback(node)` | （内联小回调） |  |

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

### `public/_v024/minigames/pass/foley-synth.js` <a id="f-1dfce29d65"></a>

> 音效合成器（ES module）：用 WebAudio 现场合成短音，没有音频文件。导出 `createFoley` 和 `jitter`，开盒音效 `foley.js` 和两个玩法的 `play/sound.js` 共用。

- 类型 js · 158 行 · 6,313 字节 · blob `b3cb789d11` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/play/sound.js`](#f-a0cf01c595)
- 引用：[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)

**导出**：[`jitter`](#u-78d1a04302)、[`createFoley`](#u-1f49bdc20a)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-26feb4810f"></a>L2 | const | `RATE` | 合成音效用的采样率 44100 Hz。 |  |
| <a id="u-dcc8d835ac"></a>L3 | 函数 | `frames(ms)` | 把毫秒换算成采样数。 | ← [`render`](#u-a57e2be5d0) [`band`](#u-67d32630f8) |
| <a id="u-78d1a04302"></a>L4 | 函数 | `jitter(amount)` | 返回正负 `amount` 之间的随机数，让每次声音略有不同。 | ← [`rub`](#u-adce7daa79) [`play`](#u-625537cfa9) [`score`](#u-d73ec6b974) |
| <a id="u-a57e2be5d0"></a>L7–85 | 函数 | `render(context, ms, score)` | 合成一个双声道音效缓冲：备好几种发声单元交给 `score` 往里写音，再加短回声、压限和收尾淡出。 | → [`frames`](#u-dcc8d835ac)<br>← [`make`](#u-c049b5108b) |
| <a id="u-67d32630f8"></a>L14–45 | 函数 | ↳ `band(at, length, hz, level, pan, q = 0, attack = 0.7)` | 基本发声单元：`q` 为 0 时生成衰减正弦，大于 0 时生成带通噪声，按左右位置混入两个声道。 | → [`frames`](#u-dcc8d835ac)<br>← [`tap`](#u-e72a9dbdb5) [`rub`](#u-adce7daa79) [`metal`](#u-7d290ec05e) [`glass`](#u-d524c890f3) |
| <a id="u-e72a9dbdb5"></a>L46–51 | 函数 | ↳ `tap(at, pitch, level, pan = 0)` | 敲击声：两层低频加两下短噪声。 | → [`band`](#u-67d32630f8) |
| <a id="u-adce7daa79"></a>L52–59 | 函数 | ↳ `rub(at, ms, level, from, to, pitch = 1)` | 摩擦声：两层带通噪声加一串随机细碎声，声像从 `from` 移到 `to`。 | → [`band`](#u-67d32630f8) [`jitter`](#u-78d1a04302) |
| <a id="u-7d290ec05e"></a>L60–65 | 函数 | ↳ `metal(at, pitch, level, pan, ms)` | 金属碰撞声：一下起音加三层泛音。 | → [`band`](#u-67d32630f8) |
| <a id="u-d524c890f3"></a>L66–72 | 函数 | ↳ `glass(at, pitch, level, pan, ms)` | 玻璃质感的和声音符，由基音、轻微失谐的副本和两个泛音组成，用来搭和弦。 | → [`band`](#u-67d32630f8) |
| <a id="u-1f49bdc20a"></a>L91–158 | 函数 | `createFoley({ lengths, score, tuned = [], varied = [], mutedKey, confirm })` | 建一组音效和它们的静音开关，返回 `muted`、`clock`、`unlock`、`rest`、`toggle`、`play`。合成好的缓冲会缓存，`varied` 里的每次重做。 | ← [`board`](#u-325f8c56a7) [`sound`](#u-71ef281292) |
| <a id="u-d2abe258c2"></a>L100–105 | 函数 | ↳ `stop(source)` | 停止并移除一个声源，已经停了也不报错。 | ← [`toggle`](#u-8c1658372c) [`play`](#u-625537cfa9) |
| <a id="u-510068cc0b"></a>L107–112 | 函数 | ↳ `bufferFor(name, position)` | 取某个音的缓冲，没合成过就合成并缓存；每次都要变化的不缓存。 | → [`make`](#u-c049b5108b)<br>← [`play`](#u-625537cfa9) |
| <a id="u-c049b5108b"></a>L108 | 函数 | 　↳ `make()` | 按这个音的时长和写法合成一次。 | → [`render`](#u-a57e2be5d0)<br>← [`bufferFor`](#u-510068cc0b) |
| <a id="u-c4e0965e86"></a>L108 | 回调 | 　　↳ `render(context) callback(units)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-af87952981"></a>L115–117 | 函数 | ↳ `muted()` | 现在是不是静音。 |  |
| <a id="u-32df018afc"></a>L119–121 | 函数 | ↳ `clock()` | 能出声时返回音频时钟的秒数，静音或还没解锁时是 `null`。 |  |
| <a id="u-1ed6456f69"></a>L123–129 | 函数 | ↳ `unlock()` | 在用户操作里调用：建好或恢复音频环境，之后才能出声；静音时什么也不做。 |  |
| <a id="u-7c19a3fea4"></a>L128 | 回调 | 　↳ `context.resume().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-fcdb0f8d92"></a>L131–133 | 函数 | ↳ `rest()` | 暂停音频环境省电，下次 `unlock` 再恢复。 |  |
| <a id="u-e083eac1a3"></a>L132 | 回调 | 　↳ `context?.suspend().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-8c1658372c"></a>L134–145 | 函数 | ↳ `toggle()` | 切换静音并存进 `localStorage`：关掉时停下所有声音，打开时试响一声。 | → [`stop`](#u-d2abe258c2) |
| <a id="u-625537cfa9"></a>L146–156 | 函数 | ↳ `play(name, position = 0.5)` | 播放一个音：没有固定音高的随机变一点调，同时最多响十个，超出时停掉最早的。 | → [`bufferFor`](#u-510068cc0b) [`jitter`](#u-78d1a04302) [`stop`](#u-d2abe258c2) |
| <a id="u-9526354868"></a>L152 | 函数 | 　↳ `source.onended()` | 声源播完后从集合里移除。 |  |

### `public/_v024/minigames/pass/foley.js` <a id="f-dd3658b1c8"></a>

> ⚠️（代码已改，这段说明待核对）开盒音效（ES module）：每个音怎么写在这里，合成和播放用 `foley-synth.js`，导出 `foley`。包括拿起、撕条、弹开、滑出、翻面等动作音和五档星级的揭晓音。静音设置存在 `localStorage`，由 `reveal.js` 的声音按钮切换；播放由 `reveal.js` 和 `unbox.js` 触发。

- 类型 js · 132 行 · 4,623 字节 · blob `b8be44f0a5` · 解析：acorn (module) · 索引单元 9
- 被引用：[`public/_v024/minigames/pass/foley-synth.js`](#f-1dfce29d65)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/foley-synth.js`](#f-1dfce29d65)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3f67189174"></a>L2 | `./foley-synth.js?v=20261230-89` | `createFoley, jitter` | [`public/_v024/minigames/pass/foley-synth.js`](#f-1dfce29d65) |

**导出**：[`foley`](#u-87355af405)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d56cfb3185"></a>L4–7 | const | `LENGTHS` 键：`lift` `grip` `fiber` `rip` `pop` `slide` `flip` `on` `common` `rare` `epic` `legendary` … | 各个音效的时长（毫秒），也用来判断音效名是否存在。 |  |
| <a id="u-d73ec6b974"></a>L10–107 | 函数 | `score(name, { band, tap, rub, metal, glass }, position)` | 按名字写出每个开盒音效由哪些发声单元组成。6 星的揭晓音在 5 星的上面再叠一层；`position` 只有撕封条的 `fiber` 用到。 | → [`jitter`](#u-78d1a04302) |
| <a id="u-325f8c56a7"></a>L109–116 | const | `board` | 用 `createFoley` 建好的开盒音效，开关存在 `ark-reveal-muted`。 | → [`createFoley`](#u-1f49bdc20a) |
| <a id="u-7f919bea14"></a>L117 | let | `tooth` | 撕封条已经响到第几格，防止同一格重复出声。 |  |
| <a id="u-7183d9ae1f"></a>L118 | let | `lastFiber` | 上一次纤维声的播放时间，用来限制间隔。 |  |
| <a id="u-086eac5d79"></a>L121–130 | 语句 | `board.tear =` | 给开盒音效加上撕封条的 `tear`。 |  |
| <a id="u-7ae7ceffe9"></a>L121–130 | 函数 | ↳ `board.tear(progress)` | 撕封条时按进度出声：每走过三十二分之一响一声纤维断裂，太密时跳过，进度退回时从头计。 |  |
| <a id="u-87355af405"></a>L132 | const | `foley` | 开盒音效的对外接口，比通用的多一个 `tear`，由 `reveal.js` 与 `unbox.js` 共用。 |  |

### `public/_v024/minigames/pass/fullscreen.js` <a id="f-6ad2326b61"></a>

> 全屏按钮：浏览器自带全屏，不行就用沉浸模式。从 `app.js` 拆出来。

- 类型 js · 75 行 · 2,611 字节 · blob `88f4bbc98f` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)

**导出**：[`createFullscreen`](#u-4e075bbf0f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f003a98e88"></a>L2 | const | `root` | 页面根元素，全屏的对象，也用来加减 `immersive` 和 `expanded-view`。 |  |
| <a id="u-361b956376"></a>L3 | 函数 | `current()` | 现在处于全屏的元素，没有就是 `null`，兼容 WebKit 的旧名字。 | ← [`sync`](#u-0347173df2) [`immerse`](#u-b3e6cbc299) [`toggle`](#u-01bd7578ef) [`leave`](#u-70b450ff08) |
| <a id="u-4e075bbf0f"></a>L6–75 | 函数 | `createFullscreen(button, showToast)` | 给切换按钮接上全屏：浏览器支持就用自带的，不支持或被拦下就用沉浸模式。返回 `quit` 和 `leave`。 | → [`immerse`](#u-b3e6cbc299) [`sync`](#u-0347173df2)<br>← [`boot`](#u-fd743ea647) |
| <a id="u-0347173df2"></a>L9–19 | 函数 | ↳ `sync()` | 按当前状态更新根元素的类和按钮的名称、提示、按下状态；进了浏览器全屏就取消沉浸模式。 | → [`current`](#u-361b956376)<br>← [`createFullscreen`](#u-4e075bbf0f) [`immerse`](#u-b3e6cbc299) [`quit`](#u-33e98d84f1) [`toggle`](#u-01bd7578ef) |
| <a id="u-b3e6cbc299"></a>L21–26 | 函数 | ↳ `immerse()` | 切到沉浸模式并提示怎么退出；已经全屏或已经沉浸的不动。 | → [`current`](#u-361b956376) [`sync`](#u-0347173df2)<br>← [`createFullscreen`](#u-4e075bbf0f) [`toggle`](#u-01bd7578ef) |
| <a id="u-33e98d84f1"></a>L28–33 | 函数 | ↳ `quit()` | 退出沉浸模式，返回刚才是不是开着。 | → [`sync`](#u-0347173df2)<br>← [`toggle`](#u-01bd7578ef) [`leave`](#u-70b450ff08) |
| <a id="u-3ce959a78f"></a>L35 | 函数 | ↳ `exitNative()` | 退出浏览器全屏，兼容 WebKit 的旧名字。 | ← [`toggle`](#u-01bd7578ef) [`leave`](#u-70b450ff08) |
| <a id="u-01bd7578ef"></a>L37–56 | 函数 | ↳ `async toggle()` | 按钮的动作：沉浸模式开着就先退出；否则进入或退出浏览器全屏，进不去就改用沉浸模式，退不出就提示用返回键。 | → [`quit`](#u-33e98d84f1) [`current`](#u-361b956376) [`immerse`](#u-b3e6cbc299) [`exitNative`](#u-3ce959a78f) [`sync`](#u-0347173df2) |
| <a id="u-947c047809"></a>L60–62 | 回调 | ↳ `document.addEventListener('webkitfullscreenerror') callback(event)` | `document` 的 `webkitfullscreenerror` 回调：出错目标是页面根元素或 `document` 时调用 `immerse()`，WebKit 拒绝全屏后自动换成沉浸模式。 |  |
| <a id="u-70b450ff08"></a>L67–73 | 函数 | ↳ `leave()` | 沉浸模式和浏览器全屏都退出，回登录界面时用；浏览器不肯退也不报错。 | → [`quit`](#u-33e98d84f1) [`current`](#u-361b956376) [`exitNative`](#u-3ce959a78f) |
| <a id="u-24c8cbed9f"></a>L71 | 回调 | 　↳ `Promise.resolve(exitNative()).catch(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/guide-content.js` <a id="f-68361be4dd"></a>

> ⚠️（代码已改，这段说明待核对）首页的固定内容：轮播 `GUIDE_SLIDES`、系统公告 `GUIDE_NOTICES` 和活动 `GUIDE_EVENTS`，只有文字和点开后的动作；由 `guide.js` 渲染。发新版时在这里加公告。

- 类型 js · 219 行 · 14,406 字节 · blob `a260e064f5` · 解析：acorn (module) · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/guide.js`](#f-13bbf6bcfa)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/play-art.js`](#f-ff979e0fa5)

**导出**：[`GUIDE_SLIDES`](#u-aaebe695c7)、[`GUIDE_NOTICES`](#u-20fbddd042)、[`GUIDE_EVENTS`](#u-02cb562427)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-206eb713f2"></a>L3–14 | const | `MODES_NOTICE` 键：`kind` `title` `date` `detail` | ⚠️（代码已改，这段说明待核对）1.33.0 两个新玩法上线的公告，排在系统公告最前，轮播第一张的按钮也打开它。 |  |
| <a id="u-e6a0b43679"></a>L17–29 | const | `EXPEDITION_NOTICE` 键：`kind` `title` `date` `detail` | （待补） |  |
| <a id="u-aaebe695c7"></a>L35–94 | const | `GUIDE_SLIDES` | ⚠️（代码已改，这段说明待核对）首页轮播的 7 张内容，新玩法的一张排最前，还在筹备的排最后。字段为 `badge`、`title`、`desc`、`cta`、底色 `coat`，可选人物图 `art`（`play-art.js` 里的名字）、深底白字 `dark`；点了以后按 `action`（去哪个页面）、`notice`（弹出哪条公告）、`detail`（弹窗说明）处理。由 `guide.js` 画出来。 |  |
| <a id="u-20fbddd042"></a>L97–196 | const | `GUIDE_NOTICES` | ⚠️（代码已改，这段说明待核对）首页「系统公告」的静态数据，字段 `kind`（公告/更新/活动，决定 `kind-*` 样式类）、`title`、`date`、`detail`，新的放最前。由 `guide.js` 画成列表、单条详情和「更多」弹窗。 |  |
| <a id="u-02cb562427"></a>L199–219 | const | `GUIDE_EVENTS` | 引导页「活动」卡片的 3 条静态数据，字段 `badge`、`title`、`period`、`detail` 和可选的 `action`。第一条「每日签到与低保」的 `action` 为 `welfare`，点击打开 `openWelfare`；其余点开只看说明，没有后端功能。`guide.js` 画成活动卡片，「更多」里的「活动」弹窗也读它。 |  |

### `public/_v024/minigames/pass/guide.js` <a id="f-13bbf6bcfa"></a>

> ⚠️（代码已改，这段说明待核对）首页的轮播、系统公告和活动（ES module），导出 `createGuide`。内容取自 `guide-content.js`，这里负责画出来、自动翻页、拖动翻页和点开详情。

- 类型 js · 191 行 · 8,247 字节 · blob `7044ca921b` · 解析：acorn (module) · 索引单元 32
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)
- 引用：[`public/_v024/minigames/pass/guide-content.js`](#f-68361be4dd)、[`public/_v024/minigames/pass/play-art.js`](#f-ff979e0fa5)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-7a999080a7"></a>L2 | `./guide-content.js?v=20261230-89` | `GUIDE_EVENTS, GUIDE_NOTICES, GUIDE_SLIDES` | [`public/_v024/minigames/pass/guide-content.js`](#f-68361be4dd) |
| <a id="u-29bb82c9eb"></a>L3 | `./play-art.js?v=20261230-89` | `castPicture` | [`public/_v024/minigames/pass/play-art.js`](#f-ff979e0fa5) |

**导出**：[`createGuide`](#u-b636ee15bf)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c1f111e552"></a>L5 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createGuide`](#u-b636ee15bf) |
| <a id="u-25b4291c03"></a>L6 | const | `AUTO_MS` | 轮播自动翻页的间隔，5500 毫秒。 |  |
| <a id="u-abc57a8c5f"></a>L7 | const | `NOTICE_KINDS` 键：`更新` `活动` | 公告类型的中文名对应的样式后缀。 |  |
| <a id="u-fea661a193"></a>L8 | 函数 | `kindClass(kind)` | 公告类型对应的样式后缀，认不出的当普通公告 `announce`。 | ← [`noticeItem`](#u-5528082ba0) [`render`](#u-af6cbbf123) |
| <a id="u-b636ee15bf"></a>L11–191 | 函数 | `createGuide({ esc, openModal, closeModal, openView, openWelfare, active })` | 找到首页的节点并绑好拖动、点击和自动翻页，返回 `render` 和 `reset`。换页、弹窗等能力由 `app.js` 传进来。 | → [`$`](#u-c1f111e552) [`endDrag`](#u-12b40986ce) [`openNotice`](#u-a100b7f8eb) [`openInfo`](#u-e3ee223815) [`openMore`](#u-12b2438242) [`showSlide`](#u-89fc50ef71)<br>← [`boot`](#u-fd743ea647) |
| <a id="u-e3ee223815"></a>L27–31 | 函数 | ↳ `openInfo(title, detail)` | 用通用弹窗显示一段说明，转义后保留换行。 | ← [`createGuide`](#u-b636ee15bf) [`openNotice`](#u-a100b7f8eb) |
| <a id="u-a100b7f8eb"></a>L33 | 函数 | ↳ `openNotice(notice)` | 用弹窗显示一条公告的类型、标题和正文。 | → [`openInfo`](#u-e3ee223815)<br>← [`createGuide`](#u-b636ee15bf) |
| <a id="u-12b2438242"></a>L35–38 | 函数 | ↳ `openMore(title, rows)` | 用通用弹窗显示完整的公告或活动列表。 | ← [`createGuide`](#u-b636ee15bf) |
| <a id="u-5528082ba0"></a>L40–48 | 函数 | ↳ `noticeItem(notice)` | 「更多公告」弹窗里一条公告的 HTML。 | → [`kindClass`](#u-fea661a193) |
| <a id="u-a65958d547"></a>L50–58 | 函数 | ↳ `eventItem(event)` | 「更多活动」弹窗里一个活动的 HTML。 |  |
| <a id="u-e9c1142035"></a>L61–63 | 函数 | ↳ `slidePicture({ art })` | 轮播一页右边的画面：有人物图就用 `castPicture` 放人物，再加斜纹，没有就印四道短杠。 | → [`castPicture`](#u-567f6ab3e5)<br>← [`slideHtml`](#u-b9559f6e38) |
| <a id="u-b9559f6e38"></a>L65–74 | 函数 | ↳ `slideHtml(slide, index)` | 轮播一页的 HTML：底色、画面、标签、标题、说明和按钮。 | → [`slidePicture`](#u-e9c1142035) |
| <a id="u-89fc50ef71"></a>L76–84 | 函数 | ↳ `showSlide(index)` | 翻到某一页（首尾相接），更新页码和圆点，并按这页的底色深浅、有没有人物切换轮播的样式类。 | ← [`createGuide`](#u-b636ee15bf) [`render`](#u-af6cbbf123) [`endDrag`](#u-12b40986ce) |
| <a id="u-a8b70786a7"></a>L83 | 回调 | 　↳ `[...refs.dots.children].forEach(fn) callback(dot, dotIndex)` | （内联小回调） |  |
| <a id="u-af6cbbf123"></a>L87–105 | 函数 | ↳ `render()` | 第一次进首页时画出轮播、圆点、公告和活动，之后只恢复当前页，图片不会闪。 | → [`kindClass`](#u-fea661a193) [`showSlide`](#u-89fc50ef71) |
| <a id="u-b648e986bd"></a>L91–96 | 回调 | 　↳ `GUIDE_NOTICES.map(fn) callback(notice, index)` | 首页公告列表的一行：类型标签、标题和日期，点开看详情。 |  |
| <a id="u-1a80185d30"></a>L97–102 | 回调 | 　↳ `GUIDE_EVENTS.map(fn) callback(event, index)` | 首页一张活动卡：徽标、标题和时间，点开看详情。 |  |
| <a id="u-12b40986ce"></a>L108–119 | 函数 | ↳ `endDrag(cancelled, event)` | 结束拖动：拖过页宽的 14%（至少 42 像素）就翻一页，否则弹回；拖过之后 6.5 秒内不自动翻页。 | → [`showSlide`](#u-89fc50ef71)<br>← [`createGuide`](#u-b636ee15bf) |
| <a id="u-da8a6d9b8b"></a>L121–133 | 回调 | ↳ `refs.viewport.addEventListener('pointerdown') callback(event)` | 在轮播上按下时记住起点，准备拖动；点在按钮上或不是鼠标左键时不算。 |  |
| <a id="u-db9a50b4f6"></a>L134–150 | 回调 | ↳ `window.addEventListener('pointermove') callback(event)` | 拖动轮播：先分清横竖，竖着滑就放弃，横着超过 6 像素才跟手移动。 |  |
| <a id="u-0647497e48"></a>L151–155 | 回调 | ↳ `window.addEventListener('pointerup') callback(event)` | 手指抬起时按最后位置结算拖动。 |  |
| <a id="u-6f02bd2176"></a>L156 | 回调 | ↳ `window.addEventListener('pointercancel') callback(event)` | （内联小回调） |  |
| <a id="u-fcc749c0ba"></a>L157 | 回调 | ↳ `window.addEventListener('blur') callback()` | （内联小回调） |  |
| <a id="u-aa3235ff87"></a>L159–165 | 回调 | ↳ `refs.track.addEventListener('click') callback(event)` | 点轮播按钮：有 `action` 就换到那个页面，有 `notice` 就弹出那条公告，都没有就弹出说明。 |  |
| <a id="u-6d51f44b58"></a>L166–169 | 回调 | ↳ `refs.notices.addEventListener('click') callback(event)` | 点一条公告弹出详情。 |  |
| <a id="u-f24874bf71"></a>L170–174 | 回调 | ↳ `refs.events.addEventListener('click') callback(event)` | 点一个活动：签到的打开签到弹窗，其他的弹出时间和说明。 |  |
| <a id="u-47eb49ea9e"></a>L175 | 回调 | ↳ `$('#noticeMore').addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-7a2b056c22"></a>L176 | 回调 | ↳ `$('#eventMore').addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-d80ea4b98d"></a>L178–182 | 回调 | ↳ `window.setInterval(fn) callback()` | 自动翻到下一页；不在首页、正在拖动、刚拖过或弹窗开着时跳过。 |  |
| <a id="u-20d47a02dc"></a>L187–189 | 函数 | ↳ `reset()` | 重新登录后从第一张开始。 |  |

### `public/_v024/minigames/pass/home-play.js` <a id="f-e0c1e64a67"></a>

> ⚠️（代码已改，这段说明待核对）首页「玩法」区（ES module）：画出九宫对弈和残响远征两张海报，并从 `play_summary` 接口取一行状态和红点。由 `home.js` 创建。

- 类型 js · 46 行 · 1,775 字节 · blob `d0ca3c0637` · 解析：acorn (module) · 索引单元 5
- 被引用：[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)
- 引用：[`public/_v024/minigames/pass/home.js`](#f-bb7b01695a)、[`public/_v024/minigames/pass/play-art.js`](#f-ff979e0fa5)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4114a32122"></a>L2 | `./play-art.js?v=20261230-89` | `castPicture` | [`public/_v024/minigames/pass/play-art.js`](#f-ff979e0fa5) |

**导出**：[`createPlayCards`](#u-0c1408303c)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-9160295d2d"></a>L4–18 | const | `CARDS` | 两张海报的名字、默认的一句话和印花。 |  |
| <a id="u-0c1408303c"></a>L20–46 | 函数 | `createPlayCards({ root, api, esc })` | 在给定节点里画好两张海报，返回 `refresh`。 | → [`castPicture`](#u-567f6ab3e5)<br>← [`createHomeView`](#u-797fa58a2f) |
| <a id="u-46244f67f4"></a>L21–27 | 回调 | ↳ `CARDS.map(fn) callback({ view, title, line, print })` | 一张海报的 HTML：印花、人物、名字和状态行，靠 `data-home-view` 打开对应玩法。 |  |
| <a id="u-82ecea334d"></a>L31–44 | 函数 | ↳ `async refresh()` | 取两个玩法的最新状态，更新状态行和红点；取不到就保留现在的。 |  |

### `public/_v024/minigames/pass/home.js` <a id="f-bb7b01695a"></a>

> ⚠️（代码已改，这段说明待核对）首页卡片脚本（ES module），由 `app.js` 导入 `createHomeView` 并注入接口与跳转能力。负责黄历、签到与低保、图鉴进度、行情摘要（每 15 秒刷新）和最近抽到的卡；「玩法」区交给 `home-play.js`，轮播、公告和活动在 `guide.js`。

- 类型 js · 181 行 · 7,591 字节 · blob `4e7323477b` · 解析：acorn (module) · 索引单元 36
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/home-play.js`](#f-e0c1e64a67)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/guide.js`](#f-13bbf6bcfa)、[`public/_v024/minigames/pass/home-play.js`](#f-e0c1e64a67)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-27bb36dd11"></a>L2 | `./home-play.js?v=20261230-89` | `createPlayCards` | [`public/_v024/minigames/pass/home-play.js`](#f-e0c1e64a67) |

**导出**：[`createHomeView`](#u-797fa58a2f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-77f1ae66f4"></a>L4 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createHomeView`](#u-797fa58a2f) |
| <a id="u-6a2f0de29b"></a>L5 | const | `POLL_MS` | 首页行情摘要的刷新间隔，15 秒。 |  |
| <a id="u-6574e8e9b3"></a>L6 | const | `DAY` | 一天的秒数。 |  |
| <a id="u-e0005e242c"></a>L7 | const | `INDEX_CODE` | 首页展示的大盘指数代码 `TERRA-ETF`。 |  |
| <a id="u-a725755c8b"></a>L8 | const | `WEEKDAYS` | 周几的中文字。 |  |
| <a id="u-9f7023d83e"></a>L10 | const | `GOOD` | 黄历「宜」的候选词。 |  |
| <a id="u-80ecf3860f"></a>L11 | const | `BAD` | 黄历「忌」的候选词。 |  |
| <a id="u-5d711312ae"></a>L13 | 函数 | `formatPercent(value)` | 把比例转成带正号、两位小数的百分比文字。 | ← [`renderMarket`](#u-18d88fec72) |
| <a id="u-c895c6acee"></a>L14 | 函数 | `toneOf(value)` | 按正负返回 `up`、`down` 或 `flat`，用于拼接 `mk-*` 颜色类。 | ← [`renderMarket`](#u-18d88fec72) |
| <a id="u-e47802bc3e"></a>L17–21 | 函数 | `pickTwo(list, seed)` | 按种子从列表里取两个不重复的词；同一天种子相同，所以所有人看到的黄历一样。 | ← [`renderAlmanac`](#u-51d9146a8a) |
| <a id="u-c4f6537342"></a>L23–31 | 函数 | `sparkline(bars, tone)` | 把 K 线收盘价画成一条带底色的 SVG 走势线，少于两根时返回空串。 | ← [`renderMarket`](#u-18d88fec72) |
| <a id="u-f9a5d1b829"></a>L25 | 回调 | ↳ `bars.map(fn) callback(bar)` | （内联小回调） |  |
| <a id="u-17eb4671b0"></a>L28 | 回调 | ↳ `closes.map(fn) callback(value, index)` | （内联小回调） |  |
| <a id="u-797fa58a2f"></a>L33–181 | 函数 | `createHomeView({ api, esc, showToast, onBalance, onAuthError, openMarket, openView, openCard, recentCards, codexPr…)` | 创建首页卡片控制器：黄历、签到与低保、图鉴进度、行情摘要和最近抽到，并创建「玩法」区的两张海报。所需能力由 `app.js` 注入，返回 `show`、`hide`、`refreshWelfare`。用 `token` 作废离开页面后才返回的请求。 | → [`$`](#u-77f1ae66f4) [`createPlayCards`](#u-0c1408303c) [`claim`](#u-b5112ea135)<br>← [`boot`](#u-fd743ea647) |
| <a id="u-51d9146a8a"></a>L51–58 | 函数 | ↳ `renderAlmanac()` | 按北京时间显示日期、周几和当天的宜忌。 | → [`pickTwo`](#u-e47802bc3e)<br>← [`show`](#u-e7278fbf72) |
| <a id="u-f586640cbd"></a>L57 | 回调 | 　↳ `[['宜', GOOD, seed * 31], ['忌', BAD, seed * 17]] .map(fn) ca…([label, list, key])` | （内联小回调） |  |
| <a id="u-d6fab03ef9"></a>L60–65 | 函数 | ↳ `renderWelfare({ checkin, relief })` | 渲染签到按钮（写明能领多少，已签到则禁用）；符合条件时才出现领低保按钮。 | ← [`loadWelfare`](#u-cb978c40b4) [`claim`](#u-b5112ea135) |
| <a id="u-408e791cf0"></a>L67–71 | 函数 | ↳ `renderCodex()` | 更新图鉴进度文字和进度条。 | ← [`show`](#u-e7278fbf72) |
| <a id="u-63a2624da5"></a>L73–78 | 函数 | ↳ `renderRecent()` | 渲染最近抽到的 10 张卡（中文名，类名用传入的 `tier`）；一张都没有时显示去抽卡的引导。 | ← [`show`](#u-e7278fbf72) |
| <a id="u-d5cf894e1c"></a>L76 | 回调 | 　↳ `cards.map(fn) callback(card)` | （内联小回调） |  |
| <a id="u-18d88fec72"></a>L80–97 | 函数 | ↳ `renderMarket(data)` | 渲染行情摘要：大盘指数价格与走势线、当日涨跌幅最大的 3 个标的，以及自己的持仓笔数和浮动盈亏。 | → [`toneOf`](#u-c895c6acee) [`formatPercent`](#u-5d711312ae) [`sparkline`](#u-c4f6537342)<br>← [`loadMarket`](#u-0e0f12d66a) |
| <a id="u-f02b1d02d7"></a>L81 | 回调 | 　↳ `data.symbols.find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-bfa8a1441b"></a>L82 | 回调 | 　↳ `data.symbols.filter(fn) callback(item)` | （内联小回调） |  |
| <a id="u-f209d30b33"></a>L83 | 回调 | 　↳ `data.symbols.filter((item) => item !== index) .sort(fn) cal…(a, b)` | （内联小回调） |  |
| <a id="u-045a38eafa"></a>L85 | 回调 | 　↳ `mine.reduce(fn) callback(sum, item)` | （内联小回调） |  |
| <a id="u-e9cef5a0d6"></a>L93–94 | 回调 | 　↳ `movers.map(fn) callback(item)` | （内联小回调） |  |
| <a id="u-cb978c40b4"></a>L99–108 | 函数 | ↳ `async loadWelfare()` | 请求 `welfare` 并渲染签到区；401 回登录页，其他错误直接显示在卡片里。 | → [`renderWelfare`](#u-d6fab03ef9)<br>← [`claim`](#u-b5112ea135) [`show`](#u-e7278fbf72) [`refreshWelfare`](#u-be300e018e) |
| <a id="u-0e0f12d66a"></a>L110–118 | 函数 | ↳ `async loadMarket()` | 请求 `market_snapshot` 取大盘指数最近一天的 15 分钟 K 线并渲染摘要；请求失败时在卡片里显示原因，401 不处理。 | → [`renderMarket`](#u-18d88fec72)<br>← [`schedule`](#u-f165878c90) [`show`](#u-e7278fbf72) |
| <a id="u-f165878c90"></a>L120–127 | 函数 | ↳ `schedule()` | 每 15 秒安排一次行情刷新，离开首页后停止。 | → [`loadMarket`](#u-0e0f12d66a)<br>← [`show`](#u-e7278fbf72) |
| <a id="u-925eece45a"></a>L123–126 | 回调 | 　↳ `async setTimeout(fn) callback()` | 定时回调：页面可见时刷新行情，再安排下一次。 |  |
| <a id="u-b5112ea135"></a>L129–147 | 函数 | ↳ `async claim(button)` | 领取签到或低保：防重复点击，成功后更新余额、提示并重绘按钮；失败时提示并重新拉取状态，401 回登录页。 | → [`renderWelfare`](#u-d6fab03ef9) [`loadWelfare`](#u-cb978c40b4)<br>← [`createHomeView`](#u-797fa58a2f) |
| <a id="u-78159e2159"></a>L149–157 | 回调 | ↳ `refs.root.addEventListener('click') callback(event)` | 首页点击委托：按 `data-*` 分发领取、打开某个标的、切换视图和查看卡片。 |  |
| <a id="u-e7278fbf72"></a>L160–170 | 函数 | ↳ `show()` | 进入首页：渲染黄历、最近抽到和图鉴进度，刷新两个玩法的状态，拉取签到状态与行情，并开始定时刷新。 | → [`renderAlmanac`](#u-51d9146a8a) [`renderRecent`](#u-63a2624da5) [`renderCodex`](#u-408e791cf0) [`loadWelfare`](#u-cb978c40b4) [`loadMarket`](#u-0e0f12d66a) [`schedule`](#u-f165878c90) |
| <a id="u-5c3ad705f9"></a>L171–175 | 函数 | ↳ `hide()` | 离开首页：作废未返回的请求并停止定时刷新。 |  |
| <a id="u-be300e018e"></a>L177–179 | 函数 | ↳ `refreshWelfare()` | 在弹窗里签到或领低保后，重新拉取首页的签到状态。 | → [`loadWelfare`](#u-cb978c40b4) |

### `public/_v024/minigames/pass/intro-scene.js` <a id="f-56d0e63707"></a>

> ⚠️（代码已改，这段说明待核对）入场画面的 WebGL2 画布：一块铺满的平面，人物位置和各种进度平滑地朝目标过去。导出 `createIntroScene`、上场干员 `CAST` 和取图地址的 `artOf`，由 `intro.js` 使用；着色器在 `intro-shader.js`。

- 类型 js · 152 行 · 6,473 字节 · blob `65a8f4bbc8` · 解析：acorn (module) · 索引单元 21
- 被引用：[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)、[`public/_v024/minigames/pass/update.js`](#f-3998f3fd8c)
- 引用：[`public/_v024/minigames/pass/intro-shader.js`](#f-283414aedd)、[`public/_v024/minigames/pass/intro.js`](#f-6cf7f00658)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1bff262afa"></a>L2 | `./intro-shader.js?v=20261230-89` | `INTRO_FRAGMENT, INTRO_VERTEX` | [`public/_v024/minigames/pass/intro-shader.js`](#f-283414aedd) |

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

> ⚠️（代码已改，这段说明待核对）入场画面：载入（剪影随进度灌满）、停在标题画面等人点、账号面板，以及化开进主页的过场。被导入时就把内容放进 `#entry`；导出 `createIntro`，由 `app.js` 的 `boot()` 创建。画布在 `intro-scene.js`，样式在 `intro.css`。

- 类型 js · 232 行 · 10,512 字节 · blob `7d4abb97f6` · 解析：acorn (module) · 索引单元 40
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed)、[`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707)、[`public/_v024/minigames/pass/intro-title.js`](#f-918bd933d6)、[`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a29ac88d89"></a>L3 | `./intro-scene.js?v=20261230-89` | `CAST, artOf, createIntroScene` | [`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707) |
| <a id="u-203b55ae70"></a>L4 | `./intro-title.js?v=20261230-89` | `BIG, SMALL` | [`public/_v024/minigames/pass/intro-title.js`](#f-918bd933d6) |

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
| <a id="u-4ad5baf737"></a>L84–232 | 函数 | `createIntro()` | 导出：创建入场画面的控制器，随机挑一位干员，返回 `{ start, progress, full, show, leave, setDark }`。没有 WebGL2 或着色器出错时给 `#entry` 加 `in-plain`，用静止立绘。登录、注册的逻辑在 `app.js`。 | → [`$`](#u-63006ab806) [`createIntroScene`](#u-1a92c00e97) [`artOf`](#u-2f672ad792) [`enter`](#u-91ac3d4cab) [`place`](#u-914a15be13)<br>← [`boot`](#u-fd743ea647) |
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
| <a id="u-330b8887ca"></a>L2–23 | 函数 | `async cleanupLegacyWorkers()` | 尽力清理旧版离线缓存残留：注销 scope 含 `/_v024/minigames/pass/` 的所有 Service Worker 注册，并删除名称匹配 `/pelican\|ri-pass/i` 的 Cache Storage 条目；两步各自 try/catch，失败静默。由 `app.js` 的 `boot()` 不等结果地调用。 | ← [`boot`](#u-fd743ea647) |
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

> ⚠️（代码已改，这段说明待核对）模拟股市页面脚本（ES module），由 `app.js` 导入 `createMarketView` 并注入 `api`、提示和弹窗等能力。负责每 2 秒轮询行情、行情列表（筛选、排序、自选、当日走势）、个股报价与消息、囤股和杠杆下单、持仓与历史、资讯和榜单；图表交给 `market-chart.js`。宽屏三栏，1100px 以下下单收进抽屉，760px 以下分列表和详情两级。周期、指标和自选存在本机。

- 类型 js · 914 行 · 41,906 字节 · blob `bdfa9c7079` · 解析：acorn (module) · 索引单元 162
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a190b6b418"></a>L8 | `./avatar.js?v=20261230-89` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-cfe09038eb"></a>L9 | `./market-chart.js?v=20261230-89` | `createChart, formatPercent, formatPrice, formatTime, formatVolume, pad2, toneOf` | [`public/_v024/minigames/pass/market-chart.js`](#f-c4e3dc4c2d) |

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
| <a id="u-94ef03f7dd"></a>L63–914 | 函数 | `createMarketView({ api, esc, requestId, showToast, openModal, closeModal, onBalance, onAuthError })` | 创建股市页面控制器：缓存节点、读取看盘偏好、维护状态 `V`、绑定全部事件，返回供 `app.js` 使用的 `show`、`select`、`back`、`hide`、`reset`、`redraw`。 | → [`$`](#u-9e6aaeb034) [`readPrefs`](#u-aff7d959fa) [`createChart`](#u-1902a66651) [`renderTools`](#u-ada15cc6e4) [`toggleSheet`](#u-90a9c52319) [`savePrefs`](#u-d0033c5299) …+4<br>← [`boot`](#u-fd743ea647) |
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
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/play-frame.js`](#f-cb834bdf79)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)

**导出**：[`glide`](#u-e6cf71f419)、[`createTabGlide`](#u-b23458d59f)、[`setSystemBars`](#u-ec9fb715c5)、[`coverSystemBars`](#u-77334cd7ea)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-702368cae3"></a>L3 | const | `root` | `<html>` 元素，过渡方向写在它的 `data-go` 上，由 `ui.css` 决定动画。 |  |
| <a id="u-c20e65275f"></a>L4 | const | `still` | 系统「减少动态效果」的媒体查询；命中时页面直接切换、导航滑块不动画。 |  |
| <a id="u-9ca50dce44"></a>L5 | let | `current` | 正在进行的那次过渡的标记，用来判断收尾时有没有被新的过渡顶替。 |  |
| <a id="u-e6cf71f419"></a>L8–28 | 函数 | `glide(update, go = 'fade')` | 带过渡地换页面内容。`update` 负责换内容，`go` 是方向（`next`、`prev`、`in`、`out`、`fade`）；支持 View Transitions 的浏览器先截下旧画面，新旧两张一起动，内容换得慢也不卡；不支持时只让新页面滑入。页面在后台或系统要求减少动态效果时直接换。 | ← [`setView`](#u-779fe9ed42) [`show`](#u-0cbcace4f6) |
| <a id="u-d1cdb149bd"></a>L16–18 | 函数 | ↳ `done()` | 过渡结束后去掉方向标记，被新的过渡顶替时不动。 |  |
| <a id="u-0517d872cb"></a>L22 | 回调 | ↳ `run.ready.catch(fn) callback()` | （内联小回调） |  |
| <a id="u-b23458d59f"></a>L31–59 | 函数 | `createTabGlide(bar)` | 给导航栏加一个跟着当前页滑动的底块 `.tab-glide`，返回一个函数，把当前页的按钮传给它就滑过去；导航栏尺寸变化时重新对位。 | → [`place`](#u-0f80f8e532)<br>← [`boot`](#u-fd743ea647) |
| <a id="u-0f80f8e532"></a>L38–43 | 函数 | ↳ `place()` | 把底块放到当前按钮的位置和宽度，按钮还没有宽度时跳过。 | ← [`createTabGlide`](#u-b23458d59f) |
| <a id="u-2e864e9184"></a>L45–58 | 回调 | ↳ `(returned fn)(next)` | 把底块滑到新的按钮下面：先直接就位，再从旧位置播一段动画，中途按距离拉长一点；第一次定位、位置没变或减少动态效果时不播。 |  |
| <a id="u-2a4649239a"></a>L52 | 回调 | 　↳ `glider.getAnimations().forEach(fn) callback(animation)` | （内联小回调） |  |
| <a id="u-b5e5f43f17"></a>L61 | 注释 | `---------- 系统栏 ----------` |  |  |
| <a id="u-be391b83a4"></a>L63 | let | `themeDark` | 当前主题是不是深色，由 `setSystemBars` 写入。 |  |
| <a id="u-88e924e47c"></a>L64 | let | `covered` | 是否有全屏深色画面盖着，由 `coverSystemBars` 写入。 |  |
| <a id="u-be4973176a"></a>L66–70 | 函数 | `paintBars()` | 按主题和是否被深色画面盖住，设置浏览器地址栏颜色（`theme-color`，跳过按系统明暗写死的那种）和安卓 APP 的系统栏。 | ← [`setSystemBars`](#u-ec9fb715c5) [`coverSystemBars`](#u-77334cd7ea) |
| <a id="u-ec9fb715c5"></a>L73–76 | 函数 | `setSystemBars(dark)` | 系统栏跟随主题，由 `app.js` 的 `applyTheme` 调用。 | → [`paintBars`](#u-be4973176a)<br>← [`applyTheme`](#u-438a62bf6e) |
| <a id="u-77334cd7ea"></a>L79–82 | 函数 | `coverSystemBars(on)` | 检视、开盒这类全屏深色画面打开时让系统栏也变深，关掉时传假换回来。 | → [`paintBars`](#u-be4973176a)<br>← [`openCardViewer`](#u-43fba33f63) [`close`](#u-c716e75dd7) [`playReveal`](#u-f3922c2074) |

### `public/_v024/minigames/pass/pass-art.js` <a id="f-fa313c4d41"></a>

> ⚠️（代码已改，这段说明待核对）做一张通行证两面的贴图：`composeArt` 决定画面要不要前后错开、字怎么排，卡面交给 `card-face.js`、`card-layers.js`，星星交给 `card-badge.js`，卡背交给 `pass-back.js`，伤痕也在这里画好；`flatFaces` 合出没有 3D 时用的正反面；另导出 `isLens`，和取 AI 放大立绘的 `composeFine`。不依赖 three.js、不碰页面，平时在后台线程 `pass-worker.js` 里跑，由 `pass-press.js` 调度。

- 类型 js · 86 行 · 4,476 字节 · blob `d390c18a82` · 解析：acorn (module) · 索引单元 13
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)、[`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-65bde4cb5a"></a>L2 | `./card-badge.js?v=20261230-89` | `badgeArt` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-2a3ad7afad"></a>L3 | `./card-face.js?v=20261230-89` | `fetchEarly, passFront` | [`public/_v024/minigames/pass/card-face.js`](#f-2ba62f7a15) |
| <a id="u-ffedee7843"></a>L4 | `./card-layers.js?v=20261230-89` | `depthUrl, passLayers, passPair, readFine, wholeFace` | [`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1) |
| <a id="u-504afce899"></a>L5 | `./card-words.js?v=20261230-89` | `stampBadge, stampWords` | [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) |
| <a id="u-c2fc49509b"></a>L6 | `./box-art.js?v=20261230-89` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-500a285f22"></a>L7 | `./pass-back.js?v=20261230-89` | `rearFlat, rearGround, rearInk` | [`public/_v024/minigames/pass/pass-back.js`](#f-0591177489) |
| <a id="u-60b36411ba"></a>L8 | `./pass-traits.js?v=20261230-89` | `colorOf, marksOf, rankOf, starCount` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`isLens`](#u-0797cbfe24)、[`composeArt`](#u-9d89b3512d)、[`composeFine`](#u-6d0b43f900)、[`flatFaces`](#u-d521dbc067)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-0797cbfe24"></a>L11 | 函数 | `isLens(tier, finish)` | 判断是不是光栅卡：稀有品质、`finish` 为 3。 | ← [`composeArt`](#u-9d89b3512d) [`composeFine`](#u-6d0b43f900) [`pictureOf`](#u-5b98929684) |
| <a id="u-ee6f8bb1ef"></a>L14 | 函数 | `otherArt(url)` | 由立绘地址得到同一位干员另一阶段（精一换精二，精二换精一）的立绘地址，光栅卡翻出来的另一张卡面用。 | ← [`composeArt`](#u-9d89b3512d) [`composeFine`](#u-6d0b43f900) |
| <a id="u-3c6e356979"></a>L14 | 回调 | ↳ `url?.replace(/_([12])\.webp/) callback(_, stage)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-9d89b3512d"></a>L21–67 | 函数 | `async composeArt(card)` | 导出：做好通行证两面的贴图，返回的图都是画布。`rear` 是卡背的底，`ink` 是印在上面的字。成品卡面都交给 `passLayers` 去掉文字栏、把字换成重新排的，星星用 `badgeArt` 按官方星级另画；`deep` 决定画面要不要前后错开：特殊款式（光栅除外）和大隐藏的所有款式才错开，其余是合好的一整张，最低一档不读深度图。排字用的 `text` 有英文名、精英几阶段（看图的地址）、第几期（卡面图文件名）和钢印号（没有就用文件名开头的样卡编号，`false` 就不印）。`marks` 是正反面的伤痕图，背面种子 +977。一开始就用 `fetchEarly` 同时取立绘和深度图。不碰页面，后台线程里也能跑。 | → [`colorOf`](#u-ccae5ee913) [`rankOf`](#u-7d2501a64b) [`isLens`](#u-0797cbfe24) [`depthUrl`](#u-4481f5fbe9) [`fetchEarly`](#u-2a37126e82) [`passFront`](#u-10eb2dcae2) …+9 |
| <a id="u-6d0b43f900"></a>L70–74 | 函数 | `async composeFine(card)` | 导出：取一张卡 AI 放大过的立绘 `figure`，光栅卡连另一阶段的 `pair` 一起取；没有的是 `null`。 | → [`isLens`](#u-0797cbfe24) [`rankOf`](#u-7d2501a64b) [`readFine`](#u-9a5b9dc6cf) [`otherArt`](#u-ee6f8bb1ef) |
| <a id="u-d521dbc067"></a>L77–86 | 函数 | `flatFaces({ front, rear, ink, layers, words, badge, prism })` | 导出：没有 3D 时用的平面正反面。分了层的先合成一张，再把字和星星直接印上去；卡背把底和字合成一张。只认页面里做的画布。 | → [`rearFlat`](#u-880ea44a18) [`surface`](#u-8cea797c85) [`wholeFace`](#u-2a6d5a7428) [`stampWords`](#u-e7b4aac8e5) [`stampBadge`](#u-f3af60c9f9) |

### `public/_v024/minigames/pass/pass-back.js` <a id="f-0591177489"></a>

> ⚠️（代码已改，这段说明待核对）通行证的背面、挂带和布标，全部用 canvas 现画，印着字的都画成两倍大。卡背分成底 `rearGround` 和字 `rearInk` 两张，字单独盖上去才一直清楚；`rearFlat` 合成一张给没有 3D 时用。由 `pass-art.js` 和 `pass-model.js` 导入，画笔来自 `box-art.js`。

- 类型 js · 96 行 · 3,682 字节 · blob `4b24c195ab` · 解析：acorn (module) · 索引单元 14
- 被引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5034150049"></a>L2 | `./box-art.js?v=20261230-89` | `INK, NARROW, PAPER, PRINT, hatch, surface, tower, type` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |

**导出**：[`strapArt`](#u-88cd74c0c2)、[`labelArt`](#u-f79267ff22)、[`rearGround`](#u-09d5b50051)、[`rearInk`](#u-77b3ce482c)、[`rearFlat`](#u-880ea44a18)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-57794715c8"></a>L5 | const | `FINE` | 印着字的画布比坐标大几倍（2 倍），凑近了看字也清楚。只由 `page` 使用。 |  |
| <a id="u-59807e71ab"></a>L8–12 | 函数 | `page(width, height, color)` | 按 `FINE` 倍大小开一块画布并放大坐标，之后照原来的尺寸写。`strapArt`、`labelArt`、`rearInk` 用。 | → [`surface`](#u-8cea797c85)<br>← [`strapArt`](#u-88cd74c0c2) [`labelArt`](#u-f79267ff22) [`rearInk`](#u-77b3ce482c) |
| <a id="u-461074f8a0"></a>L15–18 | 函数 | `once(draw)` | 包一层，让每张卡都一样的图只画一次，之后返回同一张画布。 | ← [`strapArt`](#u-88cd74c0c2) [`labelArt`](#u-f79267ff22) |
| <a id="u-a52d211b6a"></a>L17 | 回调 | ↳ `(returned fn)()` | （内联小回调） |  |
| <a id="u-88cd74c0c2"></a>L21–40 | const | `strapArt` | 导出：黑色挂带的贴图：平纹织带，中间一块斜纹，旁边竖排 RHODES ISLAND。只画一次。 | → [`once`](#u-461074f8a0) [`page`](#u-59807e71ab) [`hatch`](#u-d7f7c1b556) [`type`](#u-32a41c65be)<br>← [`makeStrap`](#u-96896c6c1e) |
| <a id="u-05c94976fc"></a>L21–40 | 回调 | ↳ `once(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-f79267ff22"></a>L43–53 | const | `labelArt` | 导出：缝在挂带侧面的米白布标的贴图，印着字和小图案。只画一次。 | → [`once`](#u-461074f8a0) [`page`](#u-59807e71ab) [`tower`](#u-8a32d1c8dc) [`type`](#u-32a41c65be)<br>← [`makeStrap`](#u-96896c6c1e) |
| <a id="u-e406407d51"></a>L43–53 | 回调 | ↳ `once(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-09d5b50051"></a>L56–64 | 函数 | `rearGround(color)` | 导出：卡背的底，700×1400：左侧浅灰一条，其余是星级颜色的色块和一排斜纹，不带字。由 `passArt` 调用。 | → [`surface`](#u-8cea797c85) [`hatch`](#u-d7f7c1b556)<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-77b3ce482c"></a>L67–88 | 函数 | `rearInk(card)` | 导出：印在卡背上的字、条码和罗德岛塔徽，其余透明，两倍大。单独一层，由印刷着色器按屏幕的分辨率盖上去才一直清楚。长名字在 THE 前面折成两行，再缩到放得下。`card` 用 `name`、`title`、`sub`。由 `composeArt` 调用。 | → [`page`](#u-59807e71ab) [`type`](#u-32a41c65be) [`tower`](#u-8a32d1c8dc)<br>← [`composeArt`](#u-9d89b3512d) |
| <a id="u-965f3d9404"></a>L83 | 回调 | ↳ `lines.map(fn) callback(line)` | （内联小回调） |  |
| <a id="u-974ba2d083"></a>L84 | 回调 | ↳ `lines.reverse().forEach(fn) callback(line, index)` | （内联小回调） |  |
| <a id="u-880ea44a18"></a>L91–96 | 函数 | `rearFlat(ground, ink)` | 导出：把卡背的底和字合成一张两倍大的画布，没有 3D 或卡面读不到时用。 | → [`surface`](#u-8cea797c85)<br>← [`composeArt`](#u-9d89b3512d) [`flatFaces`](#u-d521dbc067) |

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
| <a id="u-15a4883787"></a>L101–147 | 函数 | `makeGlow({ tier, finish, prism }, color)` | 按分档、款式和是否棱彩版建一组背景光，最低一档的素面卡返回 `null`。含一块光晕平面，第三档以上的特殊款式再加一群光点（第三档 52 个，再往上 120 个）；红色大隐藏的默认款式猩红也有 48 个橙红的火星慢慢往下落；棱彩版不带光点。返回 `group`、`tick`、`dispose`。由 `pass-inspect.js` 和 `unbox.js` 使用。 | → [`glowing`](#u-15d22216a5)<br>← [`Inspect.constructor`](#u-219216055d) [`warmPool`](#u-2768a7571a) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-b594c89c13) |
| <a id="u-15d22216a5"></a>L108–110 | 函数 | ↳ `glowing(vertexShader, fragmentShader, extra)` | 用给定着色器和 uniforms 造一个叠加混合、透明、不写深度的发光材质，颜色、时间、亮度、亮相进度共用同一份 uniforms，另带是否棱彩版的 `prism`。 | ← [`makeGlow`](#u-15a4883787) |
| <a id="u-e2b76d4563"></a>L134–138 | 函数 | ↳ `tick(now, level = 1, flash = 1)` | 每帧更新时间、亮度和亮相闪光的进度（1 表示放完）。 |  |
| <a id="u-3d4691bafe"></a>L139–145 | 函数 | ↳ `dispose()` | 从场景移除并释放几何和材质。 |  |

### `public/_v024/minigames/pass/pass-inspect.js` <a id="f-796b92f88c"></a>

> ⚠️（代码已改，这段说明待核对）检视用的 3D 舞台：`Inspect` 在 `Stage` 上实现借常驻的画布、准备好才露面、拖动旋转、翻面、缩放平移、对光、按画质档位定清晰度和帧数、「自动」时卡顿只降画面清晰度（字不降，不卡了再升回去）和分享用的拍照，背景光来自 `pass-glow.js`。导出 `createInspect`，只由 `card-viewer.js` 按需导入。

- 类型 js · 255 行 · 9,707 字节 · blob `2cd1ccde17` · 解析：acorn (module) · 索引单元 32
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/quality.js`](#f-de0470bd28)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d20dd79c68"></a>L2 | `./pass-model.js?v=20261230-89` | `Stage, clamp, ease, makePass` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-40ed161804"></a>L3 | `./pass-traits.js?v=20261230-89` | `LOW, ROOM` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-f32e34e1f6"></a>L4 | `./pass-glow.js?v=20261230-89` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-6b87f99186"></a>L5 | `./pass-pool.js?v=20261230-89` | `borrow` | [`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70) |
| <a id="u-b131e97cb2"></a>L6 | `./pass-print.js?v=20261230-89` | `sharpenFace` | [`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f) |
| <a id="u-b3bcdf991c"></a>L7 | `./quality.js?v=20261230-89` | `quality` | [`public/_v024/minigames/pass/quality.js`](#f-de0470bd28) |
| <a id="u-4ebf0fb8bc"></a>L8 | `./foley.js?v=20261230-89` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createInspect`](#u-b455554c28)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cbe207d0de"></a>L10 | const | `ZOOM_MAX` | 检视时放大倍数的上限。 |  |
| <a id="u-8ce35ed630"></a>L12 | const | `SLOW` | 两帧间隔超过这么多毫秒（45）就算卡，`Inspect.pace` 用它判断要不要降画面的清晰度；字不降。 |  |
| <a id="u-a069faff20"></a>L13 | const | `PICTURE_MIN` | 画面最低降到每个 CSS 像素几个点（0.75），`Inspect.pace` 按画布的倍率换算成 `detail` 的下限。 |  |
| <a id="u-52a9c24219"></a>L15 | const | `CALM` | 连着多少帧不卡（120 帧）就把画面的清晰度升回一档，`Inspect.pace` 用。 |  |
| <a id="u-65ed822cf6"></a>L16 | const | `still` | 系统「减少动态效果」的媒体查询；命中时不做待机摆动，静止后停止重绘。 |  |
| <a id="u-20fce4f16f"></a>L18–252 | 类 | `class Inspect extends Stage` | 检视舞台，继承 `Stage`：准备好才露面，拖动旋转、点按翻面、双指或滚轮放大后平移，可对光摆动和凑近看磨损，背后的光由 `makeGlow` 提供，清晰度、背景光和帧数按画质档位来，选「自动」时显卡跟不上会只降画面的清晰度、字不降，还能拍正面照给分享用。由 `createInspect` 创建。 | ← [`createInspect`](#u-b455554c28) |
| <a id="u-219216055d"></a>L19–45 | 方法 | ↳ `Inspect.constructor(stage, art, { color, onZoom, onReady, lost, fine })` | 用 `borrow` 借 `pass-pool.js` 备好的画布（没有就新开），读出画质档位 `level`，用 `held` 让卡先停住不动，初始化视角与缩放状态，记下画面能到的最高清晰度 `best`，用 `makePass` 摆出通行证，用 `makeGlow` 加上背景光（最低一档的素面卡和「流畅」画质没有），绑定滚轮缩放，先摆好一帧的位置，再调 `enter` 在后台准备。`color` 是星级颜色，`onZoom` 在放大/还原切换时回调，`onReady` 在能露面时回调，`fine` 是 AI 放大的立绘。 | → [`borrow`](#u-7cfdb0ccf2) [`quality`](#u-845e21ec1e) [`makePass`](#u-08d5ee7495) [`makeGlow`](#u-15a4883787) |
| <a id="u-eee37a0efb"></a>L39–42 | 函数 | 　↳ `stage.onwheel(event)` | 滚轮缩放：按 `deltaY` 指数调整目标倍数，并阻止页面滚动。 |  |
| <a id="u-b9c4ed9e0a"></a>L51–69 | 方法 | ↳ `async Inspect.enter(onReady, fine)` | 入场：先藏起卡背，等 `prime` 把看得见的都备好（期间关掉就停下），正对着不动地露面；等 `onReady` 把垫图撤干净，才播放音效、左右晃一下，1.3 秒收住。晃完再传卡背的贴图并露出来，选了 AI 超分的再用 `sharpenFace` 换上放大的立绘。 | → [`ease`](#u-85a8c5a263) [`sharpenFace`](#u-ff12328c0c) |
| <a id="u-c397f1eb4d"></a>L60–62 | 回调 | 　↳ `this.animate(1300) callback(t)` | 入场补间的每一帧：让角度按一个逐渐收小的正弦左右晃一次，开头先慢慢加上来，不会一下跳出去。 |  |
| <a id="u-61945e7b92"></a>L73–77 | 方法 | ↳ `Inspect.flip()` | 翻面：播放音效，目标角度对齐到整面后再转半圈。 |  |
| <a id="u-c0128778bb"></a>L80–85 | 方法 | ↳ `Inspect.light()` | 开关「对光」左右摆动，记录起始时间，返回现在是否开着。 |  |
| <a id="u-90c1ad9f95"></a>L88–93 | 方法 | ↳ `Inspect.closeUp()` | 未放大时放到 2.5 倍并对准右上角看磨损，已放大则退回；返回是否进入了近看。 |  |
| <a id="u-d89c49bab8"></a>L95–102 | 方法 | ↳ `Inspect.setZoom(value)` | 设置目标倍数（限制在 1 到 `ZOOM_MAX`，低于 1.05 归 1）并按新倍数收紧平移范围；跨过 1.2 倍阈值时调用 `onZoom`。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-64390a5d3b"></a>L104–108 | 方法 | ↳ `Inspect.pan(dx, dy)` | 按增量移动平移目标，可移范围随放大倍数增大，未放大时为零。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-b75648a178"></a>L112–120 | 方法 | ↳ `Inspect.down(event)` | 记录按下的指针（只认主键，最多两指；还停着没露完面时不理），解锁音频并重置拖动状态。 |  |
| <a id="u-63dfe279d8"></a>L122–146 | 方法 | ↳ `Inspect.move(event)` | 指针移动（超过 6px 才算拖动）：双指按间距缩放；放大超过 1.2 倍时单指平移；否则横向旋转、纵向俯仰。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-44a52d2927"></a>L148–159 | 方法 | ↳ `Inspect.up(event)` | 所有指针松开后：没拖动则翻面；未放大时顺着甩动方向停到最近的一面并回正俯仰。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-693bf1c37d"></a>L164–173 | 方法 | ↳ `Inspect.render(now)` | 覆盖 `Stage.render` 做限帧：没有补间也没有指针按着时按画质档位的 `frame` 限制帧数，拖动和入场时全速；选「自动」画质时把两帧间隔交给 `pace`。 |  |
| <a id="u-442bce2ccb"></a>L179–195 | 方法 | ↳ `Inspect.pace(gap)` | 两帧间隔超过 `SLOW` 就累计，攒够 6 次把场景的 `userData.detail`（画面的清晰度）乘 0.7，最低到 `PICTURE_MIN`；连着 `CALM` 帧不卡就升回一档，升上去又卡就把这一档当作最高，以后不再升。画布的分辨率从不改变，字、星级和边框始终清楚。 |  |
| <a id="u-c3efbd4487"></a>L197–220 | 方法 | ↳ `Inspect.draw(now, damping)` | 每帧让角度、俯仰、缩放、平移和摆幅平滑趋近目标，摆好通行证、更新光效时间和镜头距离；卡背还没备好就翻过去的，直接让它露面；始终返回真，一直画下去。还没露完面时不摆动，系统要求减少动态效果时只停卡的自动摆动，特效照常流动。 | → [`glide`](#u-c57553ba15) |
| <a id="u-c57553ba15"></a>L198–201 | 函数 | 　↳ `glide(key, goal)` | 把实例上的某个数值按阻尼趋近目标，差距小于 0.0005 时直接对齐。 | ← [`Inspect.draw`](#u-c3efbd4487) |
| <a id="u-b2c25d4ffe"></a>L222–227 | 方法 | ↳ `Inspect.dispose()` | 解除滚轮监听、释放光效的几何和材质，再走 `Stage.dispose`。 |  |
| <a id="u-d262173e21"></a>L230–251 | 方法 | ↳ `Inspect.snapshot(width, height)` | 拍一张给分享图用的正面照：把通行证摆正、临时改成指定大小、画面用最高清晰度渲染一帧，复制到透明底的画布返回，再恢复原来的尺寸和当前的清晰度。 |  |
| <a id="u-b455554c28"></a>L255 | 函数 | `createInspect(stage, art, on)` | 导出：建一个检视舞台 `Inspect`。第三个参数是 `{ color, onZoom, onReady, lost, fine }`，由 `card-viewer.js` 调用。 | → [`Inspect`](#u-20fce4f16f) |

### `public/_v024/minigames/pass/pass-letters.js` <a id="f-a442a0a5dc"></a>

> ⚠️（代码已改，这段说明待核对）印刷着色器里立体的字和星星的画法（GLSL 文本），导出 `CARVE`（函数）和 `WORDS`（`main` 里的一段），只由 `pass-print.js` 拼接使用。

- 类型 js · 124 行 · 8,716 字节 · blob `210d2245d7` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)
- 引用：[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a3b6a15214"></a>L2 | `./card-badge.js?v=20261230-89` | `PATCH` | [`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4) |
| <a id="u-88584fd177"></a>L3 | `./card-words.js?v=20261230-89` | `FINE, GROUPS, SHEET_HIGH` | [`public/_v024/minigames/pass/card-words.js`](#f-0b8303225a) |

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

> ⚠️（代码已改，这段说明待核对）通行证立体模型与公共 3D 工具：外形、挂带、资源释放（磨损图和画面贴图连同渲染目标一起释放）和画布舞台基类 `Stage`（画布始终按屏幕的原生分辨率，含后台编译 `compile` 和露面前上传贴图的 `prime`）。正反两面的印刷由 `pass-print.js` 贴上去，贴图由 `pass-press.js` 的 `passArt` 备好传进来。导出 `makePass`、`release`、`Stage` 及 `clamp` 等小工具，由 `unbox.js`、`pass-inspect.js` 和 `pass-still.js` 使用。

- 类型 js · 324 行 · 13,122 字节 · blob `cb69afa3d8` · 解析：acorn (module) · 索引单元 48
- 被引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)、[`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8)
- 引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-back.js`](#f-0591177489)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/quality.js`](#f-de0470bd28)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-5c77d70ff3"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-beff66965f"></a>L4 | `./pass-back.js?v=20261230-89` | `labelArt, strapArt` | [`public/_v024/minigames/pass/pass-back.js`](#f-0591177489) |
| <a id="u-052708e590"></a>L5 | `./quality.js?v=20261230-89` | `detailOf` | [`public/_v024/minigames/pass/quality.js`](#f-de0470bd28) |
| <a id="u-352ac83716"></a>L6 | `./pass-print.js?v=20261230-89` | `compilePictures, makeTarget, print` | [`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f) |

**导出**：[`clamp`](#u-2875158e5b)、[`ease`](#u-85a8c5a263)、[`textureOf`](#u-8616110220)、[`add`](#u-1e6ddb2874)、[`pivot`](#u-a8b6c25510)、[`block`](#u-6ad0cc42bc)、[`makePass`](#u-08d5ee7495)、[`release`](#u-a8399f01ce)、[`newRenderer`](#u-42b2f5b480)、[`light`](#u-ee1599e172)、[`Stage`](#u-7ed1edeb8f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-2875158e5b"></a>L8 | 函数 | `clamp(value, low = 0, high = 1)` | 导出：把数值限制在 `low` 到 `high` 之间，默认 0 到 1；动画进度、手势、缩放和像素比都用它。 | ← [`Inspect.setZoom`](#u-d89c49bab8) [`Inspect.pan`](#u-64390a5d3b) [`Inspect.move`](#u-63dfe279d8) [`Inspect.up`](#u-44a52d2927) [`ease`](#u-85a8c5a263) [`Stage.render`](#u-aa409b7b7f) …+7 |
| <a id="u-85a8c5a263"></a>L9–12 | 函数 | `ease(value)` | 导出的平滑缓动：先限制在 0 到 1，再按两端平缓的曲线映射。 | → [`clamp`](#u-2875158e5b)<br>← [`Inspect.enter`](#u-b9c4ed9e0a) [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.unseal`](#u-b618227a2a) [`Unbox.suspense`](#u-98820c9385) [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) …+4 |
| <a id="u-8616110220"></a>L14–18 | 函数 | `textureOf(canvas)` | 导出：把画布变成贴图，并开 8 倍各向异性过滤让斜看时更清楚。 | ← [`textile`](#u-031b72bbf7) [`foilMaterial`](#u-9d7b604103) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-1e6ddb2874"></a>L20–25 | 函数 | `add(parent, geometry, material, z = 0)` | 导出：建一个网格，设好前后位置 `z` 并加到父节点，返回网格。 | ← [`block`](#u-6ad0cc42bc) [`makeStrap`](#u-96896c6c1e) [`makePass`](#u-08d5ee7495) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-a8b6c25510"></a>L27–32 | 函数 | `pivot(parent, x, y, z)` | 导出：在 `parent` 下建一个位于 (x, y, z) 的空组并返回，当作转轴或挂点。 | ← [`makeStrap`](#u-96896c6c1e) [`makePass`](#u-08d5ee7495) [`makeBox`](#u-a67b7a8adc) [`lid`](#u-ac6007b54d) |
| <a id="u-6ad0cc42bc"></a>L34–36 | 函数 | `block(group, w, h, d, material)` | 导出：往组里加一个 w × h × d 的长方体网格并返回。 | → [`add`](#u-1e6ddb2874)<br>← [`makeStrap`](#u-96896c6c1e) [`makeBox`](#u-a67b7a8adc) |
| <a id="u-6dad87e331"></a>L38 | 注释 | `---------- 通行证 ----------` |  |  |
| <a id="u-f4fa4256f1"></a>L40–54 | 函数 | `roundedRect(width, height, radius)` | 生成圆角长方形的 three.js 外形。 | ← [`passShape`](#u-905de5bfef) |
| <a id="u-905de5bfef"></a>L56–66 | 函数 | `passShape()` | 生成通行证外形：圆角长方形，顶部开一条穿挂带的长孔，比挂带宽一圈；尺寸要和着色器里的 `rimOf` 一致。 | → [`roundedRect`](#u-f4fa4256f1)<br>← [`makePass`](#u-08d5ee7495) |
| <a id="u-96896c6c1e"></a>L69–104 | 函数 | `makeStrap(parent, wear)` | 搭出扣环、扣针、黑色挂带、侧面布标（`labelArt`）和顶上一道圆柱折边，加到 `parent`。挂带是前后两层贴着 `strapArt` 的织带，中间的芯到卡顶上面为止，两层夹着卡顶的横梁往下，在长孔里由半个圆筒兜个弯接上，花纹接着前面那层往下织。`wear` 越高织带和布标越发灰黄。由 `makePass` 调用。 | → [`pivot`](#u-a8b6c25510) [`add`](#u-1e6ddb2874) [`point`](#u-1c51bd4c58) [`block`](#u-6ad0cc42bc) [`textile`](#u-031b72bbf7) [`strapArt`](#u-88cd74c0c2) …+1<br>← [`makePass`](#u-08d5ee7495) |
| <a id="u-1c51bd4c58"></a>L72 | 函数 | ↳ `point([x, y])` | 把二维坐标变成曲线用的三维点。 | ← [`makeStrap`](#u-96896c6c1e) |
| <a id="u-031b72bbf7"></a>L79–83 | 函数 | ↳ `textile(canvas)` | 把画布做成双面布料材质（sRGB），按磨损程度向灰黄色调色；用于挂带和布标。 | → [`textureOf`](#u-8616110220)<br>← [`makeStrap`](#u-96896c6c1e) |
| <a id="u-08d5ee7495"></a>L107–119 | 函数 | `makePass(art)` | 导出：按 `passArt()` 的结果搭出带厚度倒角的通行证（机身随磨损发黄变糙）、正反印刷面（两面共用一张画面贴图）和挂带；`userData` 存 `art`、挂带转轴 `fitting` 、卡背 `back` 和两面画面的材质 `faces`。 | → [`passShape`](#u-905de5bfef) [`add`](#u-1e6ddb2874) [`makeTarget`](#u-bef65f3a4b) [`print`](#u-704414d78b) [`pivot`](#u-a8b6c25510) [`makeStrap`](#u-96896c6c1e)<br>← [`Inspect.constructor`](#u-219216055d) [`warmPool`](#u-2768a7571a) [`stillOf`](#u-69bb2a0b32) [`Unbox.hang`](#u-0fe6bd4f3c) [`Unbox.warm`](#u-b594c89c13) |
| <a id="u-012b8f0970"></a>L117 | 回调 | ↳ `[front, back].map(fn) callback(face)` | （内联小回调） |  |
| <a id="u-a8399f01ce"></a>L122–133 | 函数 | `release(group)` | 导出：把一个组从场景移除，并释放其中网格和它们带的画面（`userData.picture`）的几何体、普通贴图、着色器里的贴图（磨损图和画面贴图连同渲染目标）和材质；传空值时什么也不做。 | ← [`Stage.dispose`](#u-3d277db748) [`stillOf`](#u-69bb2a0b32) [`Unbox.clearOld`](#u-6ae8778b46) [`Unbox.present`](#u-652e22e1a6) [`Unbox.show`](#u-acb34f8d9c) [`Unbox.dispose`](#u-55cfd4c735) …+1 |
| <a id="u-729c472e37"></a>L124–132 | 回调 | ↳ `group?.traverse(fn) callback(object)` | 释放单个网格和它带的画面网格的几何体、`map` 贴图、uniforms 里的所有贴图（有渲染目标的释放渲染目标）和材质；非网格对象跳过。 |  |
| <a id="u-a8b67be776"></a>L135 | 注释 | `---------- 舞台 ----------` |  |  |
| <a id="u-a5b6cee0ba"></a>L138 | const | `UPLOAD` | 传贴图时一帧里最多占多久，6 毫秒，超过就留到下一帧。 |  |
| <a id="u-572a733a1c"></a>L141–147 | 函数 | `nextFrame()` | 等下一帧的 Promise；页面在后台时没有下一帧，最多等 100 毫秒。`Stage.prime` 用它把准备工作拆到各帧里。 | ← [`Stage.prime`](#u-f5d6e8ab6c) [`Stage.upload`](#u-26d771ebee) |
| <a id="u-b98231d42e"></a>L141–147 | 回调 | ↳ `Promise(fn) callback(resolve)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-80dc68f80d"></a>L143–146 | 回调 | 　↳ `requestAnimationFrame(fn) callback()` | 下一帧到了：取消 100 毫秒的兜底计时并放行。 |  |
| <a id="u-42b2f5b480"></a>L150–158 | 函数 | `newRenderer()` | 导出：新开一块透明画布和渲染器，没有 WebGL2 就报错。只在本机开发时检查着色器错误，手机上省去等编译结果的时间。 | ← [`Stage.constructor`](#u-368148f96e) [`warmPool`](#u-2768a7571a) |
| <a id="u-ee1599e172"></a>L161–166 | 函数 | `light(scene)` | 导出：给场景放上固定的一套灯光。灯的数量变了着色器就要重编，所以提前编译的 `pass-pool.js` 和舞台都用它。 | ← [`Stage.constructor`](#u-368148f96e) [`warmPool`](#u-2768a7571a) |
| <a id="u-7ed1edeb8f"></a>L169–324 | 类 | `class Stage` | 导出的 3D 舞台基类：管理画布、WebGL2 渲染器、镜头、灯光、单个补间、尺寸监听、按需绘制、后台编译（`compile`）、露面前的准备（`prime`）和指针事件，`Unbox`、`Showcase`、`Inspect` 都继承它。画布始终按屏幕的原生分辨率。子类实现 `draw(now, damping)`（返回真表示继续画）和 `down`/`move`/`up`；可以用借来的画布；不支持 WebGL2 时抛错。 |  |
| <a id="u-368148f96e"></a>L170–198 | 方法 | ↳ `Stage.constructor(stage, lost, kept = null)` | 在 `stage` 元素里建好场景、镜头、灯光和透明画布（`kept` 是借来的画布，不给就新开），绑定尺寸监听和指针事件；画布用屏幕的原生分辨率（最少 1.5 倍），卡面画面的清晰度 `scene.userData.detail` 按画质档位（`detailOf`）定。不支持 WebGL2 时抛错。画面丢失时先销毁自己再调 `lost()`。 | → [`newRenderer`](#u-42b2f5b480) [`detailOf`](#u-390e07cf7e) [`light`](#u-ee1599e172) |
| <a id="u-465720420c"></a>L182–187 | 函数 | 　↳ `this.onLost(event)` | 画面被浏览器收走时先销毁自己，再通知调用方。 |  |
| <a id="u-ade3bd0842"></a>L192 | 回调 | 　↳ `ResizeObserver(fn) callback()` | （内联小回调） |  |
| <a id="u-85d4fad852"></a>L195 | 函数 | 　↳ `stage.onpointerdown(event)` | 把按下事件交给 `down`。 |  |
| <a id="u-4c2eef7938"></a>L196 | 函数 | 　↳ `stage.onpointermove(event)` | 把移动事件交给 `move`。 |  |
| <a id="u-85957fc262"></a>L197 | 函数 | 　↳ `stage.onlostpointercapture(event)` | 抬起、取消和失去捕获都交给 `up`。 |  |
| <a id="u-a086089c3b"></a>L200–207 | 方法 | ↳ `Stage.resize()` | 按舞台元素当前大小更新画布尺寸和镜头宽高比，并请求重画；构造时调一次，之后由 ResizeObserver 触发。 |  |
| <a id="u-328a5f9bd3"></a>L210–213 | 方法 | ↳ `Stage.fit(width, height)` | 返回镜头要退到多远，才能在当前宽高比下完整看到 `width` × `height` 的范围；子类的 `draw` 用它定镜头距离。 |  |
| <a id="u-f032c618c7"></a>L216–221 | 方法 | ↳ `Stage.compile(...groups)` | 在后台编译还没摆进场景的几组东西，连同卡面上的画面（`compilePictures`），画面编译失败时不管。`Unbox.warm` 用。 | → [`compilePictures`](#u-bccd3187c5) |
| <a id="u-88c6c4428a"></a>L219 | 回调 | 　↳ `compilePictures(this.renderer, group, this.camera).catch(fn…()` | （内联小回调） |  |
| <a id="u-f5d6e8ab6c"></a>L227–243 | 方法 | ↳ `async Stage.prime()` | 露面前的准备：暂停绘制，在后台编译着色器（`compileAsync`，画面另用 `compilePictures`），用 `upload` 把看得见的东西的贴图传完，再空画一遍，之后动起来不会卡。都好了返回真，期间舞台被销毁返回假。 | → [`compilePictures`](#u-bccd3187c5) [`nextFrame`](#u-572a733a1c) |
| <a id="u-32cd9316b0"></a>L235 | 回调 | 　↳ `scene.traverseVisible(fn) callback(object)` | （内联小回调） |  |
| <a id="u-26d771ebee"></a>L246–266 | 方法 | ↳ `async Stage.upload(objects)` | 把一组东西用到的贴图分几帧传给显卡，每帧最多占 `UPLOAD` 毫秒；期间舞台被销毁返回假。由 `prime` 和 `Inspect.enter` 调用。 | → [`collect`](#u-4bff6c17b4) [`nextFrame`](#u-572a733a1c) |
| <a id="u-4bff6c17b4"></a>L248 | 函数 | 　↳ `collect(value)` | `prime` 里的小函数：是贴图、又不是渲染目标的才收进待上传的集合。 | ← [`Stage.upload`](#u-26d771ebee) |
| <a id="u-ad0e7f8dd5"></a>L268–270 | 方法 | ↳ `Stage.request()` | 请求下一帧绘制；已经排了一帧、已销毁或已暂停时不重复请求。 |  |
| <a id="u-22081fe11f"></a>L272–279 | 方法 | ↳ `Stage.animate(ms, update)` | 开始一段 `ms` 毫秒的补间，每帧用 0 到 1 的进度调用 `update`，播完或被打断都会兑现返回的 Promise。同时只有一段，新的会先停掉旧的；已销毁时直接兑现，不播放。 |  |
| <a id="u-85795a6b43"></a>L275–278 | 回调 | 　↳ `Promise(fn) callback(resolve)` | 记录补间参数并请求绘制，结束时由 `render` 或 `stop` 完成它。 |  |
| <a id="u-a7df633623"></a>L281–285 | 方法 | ↳ `Stage.stop()` | 中止当前补间并兑现它的 Promise，不会补调最后一次 `update`；没有补间时什么也不做。 |  |
| <a id="u-aa409b7b7f"></a>L287–305 | 方法 | ↳ `Stage.render(now)` | 每帧的绘制入口：推进补间，按帧间隔算出与帧率无关的阻尼系数，调用子类 `draw` 后渲染；还有补间或 `draw` 返回真就继续请求下一帧，否则停下来。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-3d277db748"></a>L307–323 | 方法 | ↳ `Stage.dispose()` | 销毁舞台：停掉补间、动画帧和尺寸监听，解绑指针事件，释放盒子和通行证，借来的画布还回去，自己开的销毁渲染器并移除画布；重复调用无效。画面丢失和 `reveal.js`、`draw-stage.js` 收尾时调用。 | → [`release`](#u-a8399f01ce) |

### `public/_v024/minigames/pass/pass-pool.js` <a id="f-80cebf9a70"></a>

> ⚠️（代码已改，这段说明待核对）检视用的常驻画布：趁页面空闲开好并编译三种着色器，关掉检视也不收走，之后每次打开直接借用。导出 `warmPool` 和 `borrow`，由 `card-viewer.js` 和 `pass-inspect.js` 使用。

- 类型 js · 84 行 · 3,175 字节 · blob `c2cd49e0d4` · 解析：acorn (module) · 索引单元 20
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-db51d2507b"></a>L5 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-d83e3a6422"></a>L6 | `./box-art.js?v=20261230-89` | `surface` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-1f26bd0539"></a>L7 | `./pass-glow.js?v=20261230-89` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-e2ea29ba55"></a>L8 | `./pass-model.js?v=20261230-89` | `light, makePass, newRenderer` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-b1a18cc0d5"></a>L9 | `./pass-print.js?v=20261230-89` | `compilePictures` | [`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f) |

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
| <a id="u-2768a7571a"></a>L36–68 | 函数 | `async warmPool()` | 导出：趁页面空闲开好画布，把三张样卡的着色器编译好，正反面各空画一遍；样卡的材质留着，着色器才不会被回收。可以重复调用；没有 WebGL2 就不做。由 `warmViewer` 调用。 | → [`newRenderer`](#u-42b2f5b480) [`shrink`](#u-3ad7fe8e27) [`drop`](#u-91ebca63ff) [`samples`](#u-8536503d20) [`idle`](#u-0cdc049017) [`makePass`](#u-08d5ee7495) …+3 |
| <a id="u-2929d11337"></a>L47 | 回调 | ↳ `renderer.domElement.addEventListener('webglcontextlost') ca…()` | （内联小回调） |  |
| <a id="u-f80bb18289"></a>L66 | 回调 | ↳ `pass.traverse(fn) callback({ material })` | （内联小回调） |  |
| <a id="u-7cfdb0ccf2"></a>L71–84 | 函数 | `borrow()` | 导出：借走常驻的画布，返回 `{ renderer, back }`；没备好或已经借出去了返回空，调用方自己新开。由 `Inspect` 使用。 | ← [`Inspect.constructor`](#u-219216055d) |
| <a id="u-f26b634d8b"></a>L77–82 | 函数 | ↳ `back()` | 还画布：从页面上摘下来并缩小留着；画面已经丢失的就丢掉。 | → [`drop`](#u-91ebca63ff) [`shrink`](#u-3ad7fe8e27) |

### `public/_v024/minigames/pass/pass-press.js` <a id="f-f263dd0d56"></a>

> ⚠️（代码已改，这段说明待核对）备卡的调度：把 `composeArt` 和 `composeFine` 交给后台线程 `pass-worker.js` 做，线程用不了就在页面里做。导出 `passArt`、`fineArt` 和 `openPress`。

- 类型 js · 56 行 · 2,083 字节 · blob `5634e964d3` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)、[`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8)
- 引用：[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-d4e2e5a8cc"></a>L2 | `./pass-art.js?v=20261230-89` | `composeArt, composeFine` | [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) |

**导出**：[`openPress`](#u-11e0170e86)、[`passArt`](#u-7061a52927)、[`fineArt`](#u-c97dfeb6e6)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-805c34855e"></a>L4 | const | `waiting` | 交给后台线程、还没做完的卡：编号到 `Promise` 两个回调的对照表。 |  |
| <a id="u-46a9a1b7ee"></a>L5 | let | `worker` | 备卡的后台线程；没启动过是未定义，用不了是空。 |  |
| <a id="u-6689d95f55"></a>L6 | let | `count` | 给每张交出去的卡编号，用来对上回来的结果。 |  |
| <a id="u-9bedaed350"></a>L9–14 | 函数 | `giveUp()` | 后台线程出错时调用：停掉线程，排队的都退回页面里做，以后也不再试。 |  |
| <a id="u-11e0170e86"></a>L17–34 | 函数 | `openPress()` | ⚠️（代码已改，这段说明待核对）导出：取后台线程，没有就启动；浏览器不支持返回空。`warmViewer` 提前调用一次，点开第一张卡就不用等它启动。 | ← [`press`](#u-5db9db22e9) |
| <a id="u-889bb92a52"></a>L27–32 | 函数 | ↳ `worker.onmessage({ data: { id, art, error } })` | 收到后台线程的结果，按编号交给等着的那一张；做失败的报错，由 `passArt` 改在页面里做。 |  |
| <a id="u-5db9db22e9"></a>L37–51 | 函数 | `async press(task, card, here)` | 把一件活交给后台线程做：`task` 是哪种活，`card` 是哪张卡；线程用不了或做失败，就在页面里跑 `here(card)`。 | → [`openPress`](#u-11e0170e86)<br>← [`passArt`](#u-7061a52927) [`fineArt`](#u-c97dfeb6e6) |
| <a id="u-d55188773a"></a>L41–45 | 回调 | ↳ `Promise(fn) callback(resolve, reject)` | 把一张卡和要做的活编号后交给后台线程，等 `worker.onmessage` 送回结果。 |  |
| <a id="u-7061a52927"></a>L54 | 函数 | `passArt(card)` | 导出：备一张通行证的贴图，内容见 `composeArt`。优先交给后台线程，图是像素数组；线程用不了或做失败就在页面里做，图是画布。由 `card-viewer.js`、`unbox.js` 和 `pass-still.js` 使用。 | → [`press`](#u-5db9db22e9)<br>← [`stillOf`](#u-69bb2a0b32) [`Unbox.prepare`](#u-3c2bbbe4b6) [`createUnbox`](#u-4b23db5451) |
| <a id="u-c97dfeb6e6"></a>L56 | 函数 | `fineArt(card)` | 导出：取一张卡的 AI 放大立绘，内容见 `composeFine`；服务器上没有时 `figure` 是空的。 | → [`press`](#u-5db9db22e9) |

### `public/_v024/minigames/pass/pass-print.js` <a id="f-435d179a9f"></a>

> ⚠️（代码已改，这段说明待核对）通行证正反两面的印刷，分两遍画：画面（`pass-shader.js`）先由 `shoot` 画进一张可以降清晰度的贴图，再铺到卡面上，盖上边框线、字、星级和磨损，这一遍始终按屏幕的原生分辨率，所以字不管什么情况都清楚。`sharpenFace` 给正面换上 AI 放大的立绘。导出 `print`、`makeTarget`、`compilePictures`、`sharpenFace`，由 `pass-model.js` 和 `pass-inspect.js` 使用。

- 类型 js · 245 行 · 11,898 字节 · blob `39385486c0` · 解析：acorn (module) · 索引单元 22
- 被引用：[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-pool.js`](#f-80cebf9a70)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)
- 引用：[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)、[`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d)、[`public/_v024/minigames/pass/pass-worker.js`](#f-0ad0eed93a)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8c1304e6cb"></a>L6 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-de0a3cf8ca"></a>L7 | `./pass-art.js?v=20261230-89` | `isLens` | [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) |
| <a id="u-463bcef7d9"></a>L8 | `./pass-effects.js?v=20261230-89` | `BASICS` | [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) |
| <a id="u-2bb7690380"></a>L9 | `./pass-letters.js?v=20261230-89` | `CARVE, WORDS` | [`public/_v024/minigames/pass/pass-letters.js`](#f-a442a0a5dc) |
| <a id="u-7e5008a686"></a>L10 | `./pass-shader.js?v=20261230-89` | `PICTURE_FRAGMENT, PRINT_VERTEX` | [`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7) |
| <a id="u-3f2feecae7"></a>L11 | `./pass-wear.js?v=20261230-89` | `bakeWear` | [`public/_v024/minigames/pass/pass-wear.js`](#f-7304e87d6d) |

**导出**：[`makeTarget`](#u-bef65f3a4b)、[`print`](#u-704414d78b)、[`sharpenFace`](#u-ff12328c0c)、[`compilePictures`](#u-bccd3187c5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ad3236b646"></a>L14–76 | const | `PRINT_FRAGMENT` | 通行证印刷面的片元着色器，铺在画面上面，始终按画布的原生分辨率画：先按屏幕位置从 `shot`（`shoot` 画好的画面贴图）取底色，第二档以上画一圈边框线（6 星红色大隐藏是红金色、棱彩版是彩虹渐变，特殊款式和大隐藏另有流动的光）；正面用 `pass-letters.js` 的 `WORDS` 画立体的字和星星，背面（宏 `REAR`）盖上 `ink` 里平印的字、条码和塔徽。最后按 `wear` 和 `seed` 画磨损：磨边、整块掉漆和积灰的分布取自 `worn`（`pass-wear.js` 预先算好的图），细颗粒仍逐像素算，划痕取自 `marks`；字褪色少，右上角的星级完全不褪色、不积灰，也不蒙扫过的光。磨掉的地方露出塑料底，字也跟着没了。 |  |
| <a id="u-738d62e3b1"></a>L79–90 | 函数 | `sheetOf(source, inked = false)` | 把一张图做成 three.js 贴图，没有图返回空。画布直接用；后台线程交来的像素（已经翻好、乘好浓淡）用 `DataTexture`，页面不用再转换。`inked` 表示透明底、颜色已乘过浓淡。 | ← [`pictureOf`](#u-5b98929684) [`print`](#u-704414d78b) [`sharpenFace`](#u-ff12328c0c) |
| <a id="u-176dee0d3c"></a>L93 | 函数 | `depthOf(tier, finish)` | 画面最前和最后之间的高低差：立体款式最高（1），6 星精二和大隐藏 0.95（大隐藏的默认款式也有），6 星精一 0.85，镭射和水纹 0.6；光栅、最低一档和其余默认款式为 0。 | ← [`pictureOf`](#u-5b98929684) |
| <a id="u-dba88203a5"></a>L96–105 | 函数 | `mapped(geometry, rear)` | 按卡面大小（1.8×3.6）给几何体铺贴图坐标；卡背左右翻转、调换三角形绕向。`pictureOf` 和 `print` 用。 | ← [`pictureOf`](#u-5b98929684) [`print`](#u-704414d78b) |
| <a id="u-5b98929684"></a>L108–144 | 函数 | `pictureOf(art, rear, grade, shared)` | 建好卡面上那幅画的独立场景，返回 `{ scene, mesh }`。平面比卡面大一圈，铺回去时边上取得到颜色。按 `art` 的分档、款式配好画面着色器：正面用 `passLayers` 的各层贴图、深度和光栅的另一张图，背面只有底；立绘和深度图在边上镜像延伸。棱彩版定义 `PRISM` 宏和白底亮度 `PAPER`、关掉金属感 `foil`，5 星以上定义 `HIGH`。`hd`、`fine`、`finePair` 先空着，等 `sharpenFace` 来填。`shared` 是和印刷着色器共用的几个数。 | → [`isLens`](#u-0797cbfe24) [`sheetOf`](#u-738d62e3b1) [`mapped`](#u-dba88203a5) [`depthOf`](#u-176dee0d3c)<br>← [`print`](#u-704414d78b) |
| <a id="u-af65219447"></a>L146 | const | `size` | `shoot` 反复用的二维向量，存当前画布或渲染目标的像素大小，免得每帧新建。 |  |
| <a id="u-8267f94aba"></a>L147 | const | `spot` | `shoot` 反复用的向量，存这一面在世界里的位置。 |  |
| <a id="u-010622eceb"></a>L148 | const | `eye` | `shoot` 反复用的向量，存从这一面指向镜头的方向。 |  |
| <a id="u-e73ecc19da"></a>L149 | const | `facing` | `shoot` 反复用的向量，存这一面朝哪边。 |  |
| <a id="u-4d8c7930f5"></a>L152–167 | 函数 | `shoot(renderer, camera, detail, face, { scene, mesh, target })` | 把画面画进贴图 `target`：大小是当前画布乘 `detail`，和卡面同一个姿势、同一个镜头，再换回原来的渲染目标，并把画布大小写进印刷着色器的 `span`。背对着镜头的一面不画。每次画这一面之前由 `print` 挂的 `onBeforeRender` 调用。 | ← [`face.onBeforeRender`](#u-a73820e057) |
| <a id="u-bef65f3a4b"></a>L170 | 函数 | `makeTarget()` | 导出：新建正反两面共用的画面贴图（渲染目标，不带深度缓冲），大小由 `shoot` 调整。`makePass` 用。 | ← [`makePass`](#u-08d5ee7495) |
| <a id="u-704414d78b"></a>L173–212 | 函数 | `print(parent, shape, art, target, rear = false)` | 导出：把一面印刷贴到通行证外形上，`rear` 为真时左右翻转、调换绕向并朝背面。先用 `pictureOf` 建好画面，再给这一面配印刷着色器：画面贴图、最上面一层的字 `art.words` 和星星 `art.badge`（只在正面，有的时候 `worded`、`badged` 为 1）、卡背的字 `art.ink` 和伤痕图（背面光效弱一档、种子错开，大隐藏的背面不降档）；棱彩版定义宏 `PRISM`，背面定义 `REAR`。磨损、种子、时间等和画面共用同一份参数。画面存在 `face.userData.picture`，伤痕图取 `art.marks` 里对应的一张；返回这一面，画面的材质从里面取。 | → [`pictureOf`](#u-5b98929684) [`sheetOf`](#u-738d62e3b1) [`mapped`](#u-dba88203a5)<br>← [`makePass`](#u-08d5ee7495) |
| <a id="u-a73820e057"></a>L207–210 | 函数 | ↳ `face.onBeforeRender(renderer, scene, camera)` | 画这一面之前：头一次用 `bakeWear` 算好磨损图放进 `worn`，再用 `shoot` 按场景的 `userData.detail` 把画面画进贴图。 | → [`bakeWear`](#u-0e87589012) [`shoot`](#u-4d8c7930f5) |
| <a id="u-ff12328c0c"></a>L218–232 | 函数 | `sharpenFace(renderer, { uniforms }, { figure, pair })` | 导出：给正面换上 AI 放大的立绘。先把新图传给显卡再换，画面不会断；分层的直接替换 `figure` 并放掉旧的，不分层的放进 `fine`、`finePair`，由着色器加细节；没取到就不动。 | → [`sheetOf`](#u-738d62e3b1)<br>← [`Inspect.enter`](#u-b9c4ed9e0a) |
| <a id="u-bccd3187c5"></a>L235–245 | 函数 | `compilePictures(renderer, group, camera)` | 导出：在后台编译一组东西里所有的画面着色器，返回 Promise。画面是画进贴图的，和画到屏幕上的不是同一份程序，要先切到它的渲染目标再编译，完了切回来。`Stage` 的 `compile` 和 `prime` 用。 | ← [`Stage.compile`](#u-f032c618c7) [`Stage.prime`](#u-f5d6e8ab6c) [`warmPool`](#u-2768a7571a) |
| <a id="u-df825c6e94"></a>L238–242 | 回调 | ↳ `group.traverse(fn) callback({ userData: { picture } })` | 遍历到带画面的网格就切到它的渲染目标，把编译它的 Promise 收进 `jobs`；没有画面的跳过。 |  |

### `public/_v024/minigames/pass/pass-shader.js` <a id="f-1e2d9ec4e7"></a>

> ⚠️（代码已改，这段说明待核对）卡面上那幅画的着色器：导出顶点着色器 `PRINT_VERTEX`（印刷那一遍也用）和片元着色器 `PICTURE_FRAGMENT`，后者拼入 `pass-effects.js` 的光效；分层错位、棱彩底色、光栅翻图和各款式的特效都在它的 `main` 里，字、星级、边框线和磨损不在这里。由 `pass-print.js` 使用。

- 类型 js · 201 行 · 14,358 字节 · blob `ecb458c069` · 解析：acorn (module) · 索引单元 3
- 被引用：[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)
- 引用：[`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb)、[`public/_v024/minigames/pass/card-layers.js`](#f-352a7c0ce1)、[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-ba65a39225"></a>L2 | `./pass-effects.js?v=20261230-89` | `EFFECTS` | [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) |

**导出**：[`PRINT_VERTEX`](#u-c458ed45f2)、[`PICTURE_FRAGMENT`](#u-7461d718c8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-c458ed45f2"></a>L4–6 | const | `PRINT_VERTEX` | 印刷面的顶点着色器：传出贴图坐标和法线。 |  |
| <a id="u-7461d718c8"></a>L20–201 | const | `PICTURE_FRAGMENT` | ⚠️（代码已改，这段说明待核对）导出：卡面上那幅画的片元着色器，从下往上是底图、立绘、不动的边框、特效；字、星级、边框线和磨损不在这里，由 `pass-print.js` 盖在上面。它最费显卡，画进一张可以降清晰度的贴图。分层时（`split`）用固定步数的对半查找，在 `heightAt` 给出的高度上找出错开到当前像素的画面，整幅立绘各处按深度图 `relief` 错开，从上到下都是立体的；所有的卡都不切画面，没有单独一块文字栏，下面也不压暗。取图的密度由深度图的坡度直接算出来，侧着看人物不发虚；取图都写明层级或密度，否则部分手机显卡会画出虚线；`hd` 为 1 时用上了 AI 放大的立绘，分层的已经换掉 `figure`，不分层的由 `extra` 取出它比原画多的细节加到卡面上（按透明度折算，轮廓外不会有黑点）；再按坡向加明暗和影子，远处略暗，立体款式在远处另蒙一层蓝雾。`cover`（边框）盖在前面不动。光栅卡（`lens`）向两侧转过一定角度后竖条纹翻到 `pair` 那张，没有就翻成银蓝单色。特效正面一直到卡底（背面到印字的地方为止，`low`），主要上在背景上，人物身上正看几乎不加光，倾斜时也只泛出很淡的一层，旧了的卡特效淡一些。`finish` 为 0 是默认款式，1–4 是特殊款式。着色器按宏分三份编译，每份只带自己用得到的款式，免得编译变慢。不带宏的一份给前三档：`simple`（流光、珠光、星点、柔晕）、`rare`（镭射和水纹；立体和光栅不加光）、`epic`（碎冰、极光、星河、棱镜）。`HIGH` 给第四档和红色大隐藏：日冕 `corona` 是人物背后的一轮太阳和往外流的光；流火 `flames` 是从下面烧上来、两侧窜得高的火和火星，热气让背景微微晃动，画面下半截可以烧到人物身前一点；虹彩 `iris` 是绕着人物转的彩光；日冕和流火还在人物朝光的一侧打一道光。红色大隐藏只有默认款式猩红，只在正面：背景按明暗换成从近黑到朱红的一套红，原画都看得见，`cascade` 给出一道道往下淌的红光、光幕之间的暗处和积在卡底的雾，歪过去时扫过一道红金色的光、背景亮处泛金，人物不盖，只在朝上的轮廓打一圈光；背景上另有 `bleed` 的血从卡顶渗出来，一股股往下淌，人物站在前面。两种大隐藏的人物按深度图绿色通道里的蒙版避开，从头到脚。棱彩版用宏 `PRISM` 编译：分层时从白纸开始放立绘，再乘上 `beams` 的彩光，空白处最浓、场景上淡一些，倾斜时两组光带往相反方向移动，背面的色块上也照一层；特殊款式只有幻晶，由 `prismatic` 给出颜色和浓淡，空白处先退成白色再上色，画了东西的地方减半。 |  |

### `public/_v024/minigames/pass/pass-still.js` <a id="f-4f54f8f418"></a>

> ⚠️（代码已改，这段说明待核对）一张卡正对着的静止画面，和点开的 3D 卡同一套画法：`stillOf` 画一张，`sharpen` 把显示得比小图大的图换成按屏幕分辨率现画的。由 `reveal.js`、`showcase.js` 按需导入，`tools/make-thumbs.html` 也用它画列表小图。

- 类型 js · 62 行 · 2,687 字节 · blob `ffde02855a` · 解析：acorn (module) · 索引单元 10
- 被引用：[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)
- 引用：[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)、[`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-53ff4572b8"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-3e0e133828"></a>L4 | `./pass-press.js?v=20261230-89` | `passArt` | [`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56) |
| <a id="u-07a070d283"></a>L5 | `./pass-model.js?v=20261230-89` | `makePass, release` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |

**导出**：[`THUMB_WIDTH`](#u-40ae6f3f16)、[`stillOf`](#u-69bb2a0b32)、[`sharpen`](#u-2eb44bb1a2)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-40ae6f3f16"></a>L8 | const | `THUMB_WIDTH` | 导出：列表小图有多宽（420 像素），高是两倍。仓库和图鉴里最宽显示约 139 个 CSS 像素，三倍屏正好够；`sharpen` 按它判断要不要现画，`tools/make-thumbs.html` 按它画小图。 |  |
| <a id="u-627370429a"></a>L10 | const | `IDLE` | 现画的舞台画完多久没再用就关掉（15 秒），`stillOf` 每画一张重新计时。 |  |
| <a id="u-c5dfb48b1a"></a>L12 | let | `studio` | 现画用的画布、渲染器和正交镜头，放在一起；没开或已经关掉时是空的。 |  |
| <a id="u-da41a3e4e3"></a>L14–22 | 函数 | `openStudio()` | 打开现画的舞台：建一块离屏画布、渲染器和正对着卡面的正交镜头，已经开着就直接返回。 | ← [`stillOf`](#u-69bb2a0b32) |
| <a id="u-e4604c4b0d"></a>L24–28 | 函数 | `closeStudio()` | 关掉现画的舞台，释放渲染器并主动交还 WebGL 上下文。 |  |
| <a id="u-69bb2a0b32"></a>L31–50 | 函数 | `async stillOf(card, width, time = 14)` | 导出：正对着画一张静止的卡，返回 `width × 2·width` 的画布，和点开的 3D 卡同一套画法。备贴图、搭模型、藏起挂带、把流动的光定在 `time` 秒，先画成两倍大再缩小，画完释放；圆角外和挂绳孔是透明的。`sharpen` 和 `tools/make-thumbs.html` 用。 | → [`passArt`](#u-7061a52927) [`openStudio`](#u-da41a3e4e3) [`makePass`](#u-08d5ee7495) [`release`](#u-a8399f01ce)<br>← [`sharpen`](#u-2eb44bb1a2) |
| <a id="u-2eb44bb1a2"></a>L53–62 | 函数 | `async sharpen(image, card)` | 导出：页面上的小图显示宽度乘屏幕倍率超过 `THUMB_WIDTH` 时，按屏幕的分辨率用 `stillOf` 现画一张换上去，最宽 1400；够清楚就不动，没有 WebGL 或原画读不到就留着小图。`reveal.js` 的放大亮相和 `showcase.js` 的大图用。 | → [`stillOf`](#u-69bb2a0b32) |

### `public/_v024/minigames/pass/pass-traits.js` <a id="f-ecaf34567e"></a>

> ⚠️（代码已改，这段说明待核对）通行证星级、分档与磨损的纯数据和绘制，不依赖 three.js：官方星级的文字和颜色（`starsOf`、`colorOf`）、阶段（`stageOf`）、抽取分档的名称和序号、各档的款式名和取款式的 `finishOf`（取消了的款式在这里换掉）、区分红色与棱彩大隐藏的 `toneOf` 和 `tierClass`、棱彩渐变色 `PRISM_TINTS`、检视时通行证的位置（`ROOM`、`LOW`、`seatOf`）、磨损等级、固定种子和划痕图。由 `app.js`、`card-viewer.js`、`pass-model.js`、`reveal.js`、`showcase.js` 等使用。

- 类型 js · 169 行 · 8,904 字节 · blob `d87c3e010b` · 解析：acorn (module) · 索引单元 36
- 被引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-badge.js`](#f-474d50e5f4)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-shader.js`](#f-1e2d9ec4e7)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`public/_v024/minigames/pass/showcase.js`](#f-eebb43dc84)、[`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e)、[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)
- 引用：[`app/catalog.js`](02-backend.md#f-46d4d69acf)、[`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-acc195ac1c"></a>L2 | `./sheet.js?v=20261230-89` | `sheet` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |

**导出**：[`TIERS`](#u-e301a73612)、[`TIER_NAME`](#u-70e0283a9b)、[`PRISM_TINTS`](#u-b2a4788372)、[`toneOf`](#u-c794813f47)、[`starCount`](#u-d78427c472)、[`starsOf`](#u-2e13de2598)、[`tierClass`](#u-19c7ad1fe8)、[`colorOf`](#u-ccae5ee913)、[`stageOf`](#u-201b2b797a)、[`rankOf`](#u-7d2501a64b)、[`FINISHES`](#u-213332f7e4)、[`finishOf`](#u-d9779b911c)、[`ROOM`](#u-40eb847f20)、[`LOW`](#u-c3d07a3bdc)、[`seatOf`](#u-f602866d80)、[`WEAR_GRADES`](#u-2a97c57469)、[`wearGrade`](#u-417da3340b)、[`seedOf`](#u-c5d9a70313)、[`marksOf`](#u-9d645f2274)、[`flatMarks`](#u-7737df74f8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-e301a73612"></a>L8 | const | `TIERS` | 导出：抽取分档的有序数组，由低到高；下标即档位。它决定概率、回收价和卡面款式，不是星级，和 `app/catalog.js` 的 `TIERS` 相同。 |  |
| <a id="u-70e0283a9b"></a>L9 | const | `TIER_NAME` 键：`common` `rare` `epic` `legendary` `ultimate` | 导出：分档到界面文字的映射（「5 星及以下 · 精一」「6 星 · 精二」「大隐藏」等），概率表和自动售卖规则用。 |  |
| <a id="u-a31f869757"></a>L11 | const | `STAR_COLOR` | 1–6 星的颜色，下标是星级减一；和 `make-stars.py` 印在卡面上的 `INK` 一致。只被 `colorOf` 使用。 |  |
| <a id="u-b2a4788372"></a>L13 | const | `PRISM_TINTS` | 棱彩版从粉到紫的六个颜色，检视器的星级标签（`--badge`）和分享图上的星级文字用它做渐变。 |  |
| <a id="u-c794813f47"></a>L15 | 函数 | `toneOf(card)` | 导出：查 `FINISHES` 用的键，棱彩版返回 `prism`，其余返回分档，没有卡时返回 `common`。 | ← [`passTile`](#u-9d2fe7d93f) [`warehouseDeps.finishOf`](#u-9873dc905f) [`renderCodexShowcase`](#u-3cd29cd67b) [`performDraw`](#u-bce94988f7) [`looksOf`](#u-bdf3854c8f) [`load`](#u-3649b6879f) |
| <a id="u-d78427c472"></a>L16 | 函数 | `starCount(card)` | 导出：干员的官方星级，取整并钳制到 1–6，缺省按 1 算。 | ← [`renderCollectionView`](#u-6714b84c03) [`performDraw`](#u-bce94988f7) [`composeArt`](#u-9d89b3512d) [`starsOf`](#u-2e13de2598) [`tierClass`](#u-19c7ad1fe8) [`colorOf`](#u-ccae5ee913) …+3 |
| <a id="u-2e13de2598"></a>L17 | 函数 | `starsOf(card)` | 导出：官方星级那么多颗「★」。 | → [`starCount`](#u-d78427c472)<br>← [`passTile`](#u-9d2fe7d93f) [`renderCodexShowcase`](#u-3cd29cd67b) [`showcaseOptionMarkup`](#u-60f83017ab) [`renderCollectionView`](#u-6714b84c03) [`openCardViewer`](#u-43fba33f63) [`captionOf`](#u-370c04d6a4) …+1 |
| <a id="u-19c7ad1fe8"></a>L19 | 函数 | `tierClass(card, rarity = card?.rarity \|\| 'common')` | 导出：一张卡的 CSS 类名 `r-<分档> s-<官方星级>`，棱彩版后面再加 `prism`：`r-` 管光效强弱，`s-` 管颜色，大隐藏和棱彩的颜色盖过星级；`rarity` 可以另给，缺省取卡的分档。 | → [`starCount`](#u-d78427c472)<br>← [`recentCards`](#u-0a4dbdc158) [`renderDrawShowcase`](#u-cbfaaa5810) [`passTile`](#u-9d2fe7d93f) [`renderCodexShowcase`](#u-3cd29cd67b) [`captionOf`](#u-370c04d6a4) [`reveal`](#u-163e1fa19b) …+5 |
| <a id="u-ccae5ee913"></a>L20 | 函数 | `colorOf(card, rarity = card?.rarity)` | 导出：一张卡的主色，棱彩版近白、红色大隐藏是红，其余按官方星级取 `STAR_COLOR`；检视、开盒的光和展示页用。 | → [`starCount`](#u-d78427c472)<br>← [`openCardViewer`](#u-43fba33f63) [`composeArt`](#u-9d89b3512d) [`build`](#u-5c25dad812) [`load`](#u-3649b6879f) |
| <a id="u-201b2b797a"></a>L22 | 函数 | `stageOf(card)` | 导出：阶段文字，阶段 1 是「精一」，其余（包括大隐藏）是「精二」。 | ← [`passTile`](#u-9d2fe7d93f) [`renderCodexShowcase`](#u-3cd29cd67b) [`showcaseOptionMarkup`](#u-60f83017ab) [`renderCollectionView`](#u-6714b84c03) [`performDraw`](#u-bce94988f7) [`factsOf`](#u-5c70eb7ccd) …+3 |
| <a id="u-7d2501a64b"></a>L23 | 函数 | `rankOf(rarity)` | 导出：返回品质序号，0 为普通、3 为传说，未知品质按 0。 | ← [`bestInstanceFor`](#u-5158988477) [`openShowcasePicker`](#u-a0a54b8e31) [`composeArt`](#u-9d89b3512d) [`composeFine`](#u-6d0b43f900) [`buzz`](#u-1988516d66) [`dealAll`](#u-200dbfe264) …+2 |
| <a id="u-213332f7e4"></a>L26–33 | const | `FINISHES` 键：`common` `rare` `epic` `legendary` `ultimate` `prism` | 各档的款式名，每档五个位置：第一个是默认款式（红色大隐藏叫猩红，棱彩大隐藏叫殿堂，其余叫素面），后面四个是特殊款式（`common`：流光、珠光、星点、柔晕；`rare`：镭射、立体、光栅、水纹；`epic`：碎冰、极光、星河、棱镜；`legendary`：日冕、空、流火、虹彩；`ultimate`：没有；`prism`：只有第 4 种幻晶），`null` 是取消了的款式。位置与 `pass-model.js`、`pass-glow.js` 着色器里 `finish` 的取值一致，也要和服务端 `catalog.js` 的 `FINISH_KINDS` 一致。 |  |
| <a id="u-c3966e0d6c"></a>L36 | const | `REPLACED` 键：`legendary` `ultimate` `prism` | 取消了的款式改成哪一种：`legendary` 的第 2 种改成日冕，`ultimate` 的四种特殊款式都改回默认的猩红，`prism` 的第 1–3 种改成幻晶。`finishOf` 用它换掉早先抽到的卡，存档不改。 |  |
| <a id="u-d9779b911c"></a>L42–48 | 函数 | `finishOf(tone, item, seed)` | 取一张通行证的款式序号：没有 `item`（图鉴预览）是默认款式；有 `item.finish` 就用它；早先抽到、没记款式的卡，`common` 是素面，其余按种子算，和当时看到的一样。取消了的款式再按 `REPLACED` 换掉，查不到名字的当默认款式。 | ← [`passTile`](#u-9d2fe7d93f) [`warehouseDeps.finishOf`](#u-9873dc905f) [`renderCodexShowcase`](#u-3cd29cd67b) [`performDraw`](#u-bce94988f7) [`looksOf`](#u-bdf3854c8f) [`load`](#u-3649b6879f) |
| <a id="u-40eb847f20"></a>L51 | const | `ROOM` | 检视时画面至少要容下的宽和高（舞台单位），`pass-inspect.js` 算镜头距离、`seatOf` 算垫图位置都用它。 |  |
| <a id="u-c3d07a3bdc"></a>L52 | const | `LOW` | 通行证中心比画面中心低多少（舞台单位，负数是往下），`pass-inspect.js` 和 `seatOf` 共用。 |  |
| <a id="u-f602866d80"></a>L54–57 | 函数 | `seatOf(width, height)` | 按舞台的像素宽高算出通行证正对着时的宽、高和上边位置，`card-viewer.js` 照着摆垫图，换成立体时看不出来。 | ← [`openCardViewer`](#u-43fba33f63) |
| <a id="u-a8bb9f274a"></a>L59 | 注释 | `---------- 磨损 ----------` |  |  |
| <a id="u-2a97c57469"></a>L62–69 | const | `WEAR_GRADES` | 导出：磨损等级表，`low` 为该级下限（磨损值 0–1，越小越新），从「崭新」到「战痕累累」共六级。 |  |
| <a id="u-417da3340b"></a>L70 | 函数 | `wearGrade(wear)` | 导出：按磨损值返回等级名，取下限不超过它的最高一级。 | ← [`passTile`](#u-9d2fe7d93f) [`renderCodexShowcase`](#u-3cd29cd67b) [`wearBlock`](#u-88d13a2604) [`share`](#u-3b5054e6d3) [`load`](#u-3649b6879f) [`openStack`](#u-631d7b983f) |
| <a id="u-a9aca46751"></a>L70 | 回调 | ↳ `WEAR_GRADES.filter(fn) callback(grade)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-c5d9a70313"></a>L73–77 | 函数 | `seedOf(text)` | 导出：对字符串做 FNV-1a 式散列并对 1000003 取模，得到固定的伤痕种子。 | ← [`passSeed`](#u-f63050f9f6) |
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
| <a id="u-7737df74f8"></a>L161–169 | 函数 | `flatMarks(seed, wear)` | 导出：生成透明底的浅色划痕画布，供没有 WebGL 时盖在平面卡面上。 | → [`blank`](#u-6724d969ca) [`drawMarks`](#u-1fea5c7d5f) [`stroke`](#u-a3b2ec3635)<br>← [`flatStage`](#u-3be5ff831d) |
| <a id="u-f653237a22"></a>L163–167 | 回调 | ↳ `drawMarks(seed) callback(kind, alpha, width, points)` | 用米白色画一笔划痕，不透明度按种类打折（深划痕最明显）。 |  |

### `public/_v024/minigames/pass/pass-wear.js` <a id="f-7304e87d6d"></a>

> ⚠️（代码已改，这段说明待核对）磨损的底子（磨边、掉漆、积灰的分布）：头一次画之前用显卡算好存成图，之后每帧直接取，不再逐像素反复算噪声。导出 `bakeWear`，由 `pass-print.js` 的 `print` 使用。

- 类型 js · 39 行 · 1,734 字节 · blob `a9f63ec965` · 解析：acorn (module) · 索引单元 7
- 被引用：[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)
- 引用：[`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-1d229a0a9a"></a>L5 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-d41b54405c"></a>L6 | `./pass-effects.js?v=20261230-89` | `NOISE` | [`public/_v024/minigames/pass/pass-effects.js`](#f-cc4d603bb4) |

**导出**：[`bakeWear`](#u-0e87589012)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-1374acc6bc"></a>L9–16 | const | `WEAR_FRAGMENT` | 算磨损图的片元着色器：r 是磨边的深浅，g 是离整块掉漆还差多少（在阈值附近放大四倍），b 是积灰。 |  |
| <a id="u-ec3d6ae6a0"></a>L18 | const | `camera` | 画磨损图用的空镜头，顶点着色器不用它的矩阵。 |  |
| <a id="u-e7f0dee6b6"></a>L19–25 | const | `sheet` | 铺满画面的一块平面，材质是 `WEAR_FRAGMENT`，所有卡共用。 |  |
| <a id="u-c6d0827207"></a>L26 | 语句 | `sheet.frustumCulled =` | 平面不参与视锥裁剪，总会被画。 |  |
| <a id="u-0e87589012"></a>L29–39 | 函数 | `bakeWear(renderer, wear, seed)` | 按磨损值和种子用显卡算出一面 700×1400、每通道 10 位的磨损图，画完恢复原来的渲染目标，返回贴图。 | ← [`face.onBeforeRender`](#u-a73820e057) |

### `public/_v024/minigames/pass/pass-worker.js` <a id="f-0ad0eed93a"></a>

> ⚠️（代码已改，这段说明待核对）后台线程：装好字体，用 `composeArt` 拆卡面、排字、画划痕，或用 `composeFine` 取 AI 放大的立绘，把结果换成像素数组交回页面，点开卡时界面不会卡住。由 `pass-press.js` 启动。

- 类型 js · 53 行 · 2,708 字节 · blob `7024d47832` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/pass-print.js`](#f-435d179a9f)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)
- 引用：[`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-b49503b0ae"></a>L2 | `./pass-art.js?v=20261230-89` | `composeArt, composeFine` | [`public/_v024/minigames/pass/pass-art.js`](#f-fa313c4d41) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-745994f316"></a>L5–7 | 语句 | `for (… of [['Pass Print', 'print-latin', '500 900…)` | ⚠️（代码已改，这段说明待核对）在后台线程里另外装一遍三款印刷字体，页面里声明的字体线程用不了。 |  |
| <a id="u-354a0a355e"></a>L10 | const | `INKED` | 透明底的几张图的名字，颜色要先乘上浓淡，缩小时边上才不会发黑。 |  |
| <a id="u-aac905a814"></a>L11 | const | `TASKS` 键：`art` `fine` | 后台线程会做的两种活：`art` 备整套贴图，`fine` 取 AI 放大的立绘。 |  |
| <a id="u-aa8c66324f"></a>L14–28 | 函数 | `pixelsOf(canvas, inked)` | 把画布变成一串像素，上下翻好，透明底的先乘好浓淡；页面拿到直接拷给显卡，比传位图快几倍。 | ← [`turn`](#u-2581d59776) |
| <a id="u-a75ee8d819"></a>L31–44 | 函数 | `pack(art, inked)` | 把结果里所有画布换成像素，并收集要移交的内存；分了层的不交整张的正面。`inked` 为真时每一张都按透明底处理。 | → [`turn`](#u-2581d59776)<br>← [`self.onmessage`](#u-499c26a403) |
| <a id="u-2581d59776"></a>L33–42 | 函数 | ↳ `turn(value, name)` | 逐层处理：画布换成像素，数组和对象往里走，其余原样。 | → [`pixelsOf`](#u-aa8c66324f)<br>← [`pack`](#u-a75ee8d819) |
| <a id="u-cec6ad1e32"></a>L39 | 回调 | 　↳ `value.map(fn) callback(part)` | （内联小回调） |  |
| <a id="u-2dba70c158"></a>L40 | 回调 | 　↳ `Object.entries(value).map(fn) callback([key, part])` | （内联小回调） |  |
| <a id="u-0b3e4e6959"></a>L46–53 | 语句 | `self.onmessage =` | 挂上后台线程收消息的入口。 |  |
| <a id="u-499c26a403"></a>L46–53 | 函数 | ↳ `async self.onmessage({ data: { id, task, card } })` | 按 `task` 做一张卡，把像素连同编号移交给页面；出错把原因送回去。 | → [`pack`](#u-a75ee8d819) |

### `public/_v024/minigames/pass/play-art.js` <a id="f-ff979e0fa5"></a>

> ⚠️（代码已改，这段说明待核对）首页海报和轮播共用的人物图（ES module），导出 `castPicture`；图在 `media/play/home/`，由 `design/play/make-posters.py` 裁好。

- 类型 js · 8 行 · 738 字节 · blob `453f81c536` · 解析：acorn (module) · 索引单元 3
- 被引用：[`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6)、[`public/_v024/minigames/pass/guide-content.js`](#f-68361be4dd)、[`public/_v024/minigames/pass/guide.js`](#f-13bbf6bcfa)、[`public/_v024/minigames/pass/home-play.js`](#f-e0c1e64a67)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6)、[`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3)

**导出**：[`castPicture`](#u-567f6ab3e5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b29c6838f6"></a>L2 | 函数 | `at(name, sizes)` | ⚠️（代码已改，这段说明待核对）拼出一张图各种屏幕倍率的 `srcset`。 | ← [`castPicture`](#u-567f6ab3e5) |
| <a id="u-c9effaba25"></a>L2 | 回调 | ↳ `sizes.map(fn) callback(size)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-567f6ab3e5"></a>L5–8 | 函数 | `castPicture(name)` | ⚠️（代码已改，这段说明待核对）一张人物图的 `<picture>`：宽 760 以内用手机那组，更宽用电脑那组，由浏览器按屏幕倍率挑一张下载。 | → [`at`](#u-b29c6838f6)<br>← [`slidePicture`](#u-e9c1142035) [`createPlayCards`](#u-0c1408303c) |

### `public/_v024/minigames/pass/play-frame.js` <a id="f-cb834bdf79"></a>

> ⚠️（代码已改，这段说明待核对）把农庄和两个新玩法的网页用 iframe 嵌在主页里（ES module），导出 `createFrames`。农庄提前整个载好；新玩法只预取文件，点开时先放外框，两个共用一个位置，同时只留一个。和里面网页的对接口是 `window.arkFarmHost`、`window.arkPlayHost`。

- 类型 js · 192 行 · 6,677 字节 · blob `cd796aa833` · 解析：acorn (module) · 索引单元 32
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/farm/js/app.js`](#f-265954f7fd)、[`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3)、[`public/_v024/minigames/pass/play/host.js`](#f-d538705158)、[`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276)
- 引用：[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-927426a628"></a>L4 | `./motion.js?v=20261230-89` | `glide` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |

**导出**：[`createFrames`](#u-2278f4dcc8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-95ecfce556"></a>L6 | const | `root` | 页面根元素，用来加减 `farm-open`。 |  |
| <a id="u-bf4571f8e1"></a>L8 | const | `EDGES` | 四条边的名字，量留边时逐条用。 |  |
| <a id="u-1e7cbdc0f1"></a>L10 | const | `FARM` 键：`farm` | 农庄的标题和网址。 |  |
| <a id="u-e52002eef0"></a>L11–14 | const | `PLAY` 键：`duel` `expedition` | 两个新玩法的标题和网址。 |  |
| <a id="u-b2708c15eb"></a>L16–24 | 函数 | `edges()` | 放一个看不见的元素量出刘海和手势条在四边各留多少，返回各边的像素值，农庄靠它把内容让开。 |  |
| <a id="u-f7aedc8538"></a>L18 | 回调 | ↳ `EDGES.map(fn) callback(side)` | （内联小回调） |  |
| <a id="u-b97fbe8f5e"></a>L21 | 回调 | ↳ `EDGES.map(fn) callback(side)` | （内联小回调） |  |
| <a id="u-41fcbfc040"></a>L27–38 | 函数 | `createCover(mode, title, onLeave)` | ⚠️（代码已改，这段说明待核对）做一个外框：顶栏加三块骨架，点顶栏左边可以退回主页。 | ← [`load`](#u-faa36d849c) |
| <a id="u-9bf0786639"></a>L44–139 | 函数 | `createSlot({ name, hostKey, pageKey, pages, covered = false, info = {}, onLeave, onExpired, onFail })` | 一个放网页的位置，同时只放一个 iframe。管载入、显示、收起、扔掉和返回键，并在 `window` 上挂好给里面网页用的对接口；农庄和新玩法各用一个。 | ← [`createFrames`](#u-2278f4dcc8) |
| <a id="u-a5caa720fb"></a>L51–57 | 函数 | ↳ `page()` | 取里面网页挂出来的 `awake`、`back`，还没载好或停在浏览器的出错页上时没有。 | ← [`show`](#u-0cbcace4f6) [`load`](#u-faa36d849c) [`back`](#u-0f95a11ac5) |
| <a id="u-0cbcace4f6"></a>L59–67 | 函数 | ↳ `show(on)` | 显示或收起：带换页动画切换根元素的 `*-open` 类，显示时把焦点交给里面，并告诉它现在是不是露着。 | → [`glide`](#u-e6cf71f419) [`page`](#u-a5caa720fb)<br>← [`load`](#u-faa36d849c) [`window[hostKey].leave`](#u-77eb3d66cc) [`open`](#u-4d41149cc8) [`back`](#u-0f95a11ac5) |
| <a id="u-a48f7a68a8"></a>L62–65 | 回调 | 　↳ `glide(fn) callback()` | 换页动画中间执行：切换 `*-open` 类，显示时让 iframe 拿到焦点。 |  |
| <a id="u-6a242421c6"></a>L69–73 | 函数 | ↳ `uncover()` | 撤掉外框，露出已经载好的网页。 | ← [`drop`](#u-45edc8bfca) |
| <a id="u-faa36d849c"></a>L76–98 | 函数 | ↳ `load(key = Object.keys(pages)[0])` | 载入指定的网页但不显示；已经是它就不动，是别的就先扔掉。需要外框的先放外框，载入失败时扔掉并提示。 | → [`drop`](#u-45edc8bfca) [`createCover`](#u-41fcbfc040) [`show`](#u-0cbcace4f6) [`page`](#u-a5caa720fb)<br>← [`open`](#u-4d41149cc8) |
| <a id="u-06fc16d0a5"></a>L87 | 回调 | 　↳ `createCover(key) callback()` | （内联小回调） |  |
| <a id="u-0338f8a032"></a>L89–94 | 回调 | 　↳ `next.addEventListener('load') callback()` | iframe 载完却没有挂出对接口，说明没打开：扔掉它，正显示着的话提示一句。 |  |
| <a id="u-45edc8bfca"></a>L101–107 | 函数 | ↳ `drop()` | 扔掉 iframe 和外框并取消显示，换账号或退出登录时用，下次重新载入。 | → [`uncover`](#u-6a242421c6)<br>← [`load`](#u-faa36d849c) [`window[hostKey].expired`](#u-95cdf4816e) |
| <a id="u-d2acecdde1"></a>L111 | 函数 | ↳ `window[hostKey].isOpen()` | 告诉里面的网页现在是不是显示着。 |  |
| <a id="u-77eb3d66cc"></a>L114–117 | 函数 | ↳ `window[hostKey].leave(balance)` | 里面的网页要回主页：收起它，并把最新的缘元交给主页。 | → [`show`](#u-0cbcace4f6) |
| <a id="u-95cdf4816e"></a>L118–121 | 函数 | ↳ `window[hostKey].expired()` | 里面发现登录过期：扔掉网页，由主页回到登录。 | → [`drop`](#u-45edc8bfca) |
| <a id="u-4d41149cc8"></a>L127–130 | 函数 | ↳ `open(key)` | 没载过就先载，然后显示指定的网页。 | → [`load`](#u-faa36d849c) [`show`](#u-0cbcace4f6) |
| <a id="u-0f95a11ac5"></a>L132–137 | 函数 | ↳ `back()` | 返回键：没显示时返回 `false`；显示着就交给里面的 `back`，还没载好就直接收起。 | → [`page`](#u-a5caa720fb) [`show`](#u-0cbcace4f6) |
| <a id="u-69c7e9c9e9"></a>L141 | let | `warmed` | 新玩法的文件是不是已经预取过。 |  |
| <a id="u-de887cc281"></a>L143–160 | 函数 | `async warm()` | 空闲时把两个新玩法的网页和它们引用的样式、脚本、预加载资源取一遍放进缓存；开了省流量就不取，失败了下次再试。 | → [`grab`](#u-8fe1f5e154) |
| <a id="u-8fe1f5e154"></a>L147 | 函数 | ↳ `async grab(url)` | 用低优先级取一个文件的内容。 | ← [`warm`](#u-de887cc281) |
| <a id="u-2278f4dcc8"></a>L166–192 | 函数 | `createFrames({ onLeave, onExpired, onFail, player, balance })` | 建好农庄和新玩法两个位置，返回 `open`、`prepare`、`drop`、`back`，由 `app.js` 使用。 | → [`createSlot`](#u-9bf0786639)<br>← [`boot`](#u-fd743ea647) |
| <a id="u-dd6dc80241"></a>L174–179 | 函数 | ↳ `open(view)` | 名字是农庄或新玩法就打开并返回 `true`，其他页面返回 `false`。 |  |
| <a id="u-9faf72b462"></a>L181–185 | 函数 | ↳ `prepare()` | 进主页后空闲时准备：农庄整个载好，新玩法只预取文件。 |  |
| <a id="u-21f1d2e8dc"></a>L183 | 回调 | 　↳ `(anonymous fn)(run)` | （内联小回调） |  |
| <a id="u-268e09bf5f"></a>L186–189 | 函数 | ↳ `drop()` | 农庄和新玩法都扔掉。 |  |
| <a id="u-a8cd208787"></a>L190 | 函数 | ↳ `back()` | 返回键先问农庄再问新玩法，都没显示时返回 `false`。 |  |

### `public/_v024/minigames/pass/play/host.js` <a id="f-d538705158"></a>

> 两个新玩法和主站的对接（ES module）：显示和隐藏、按级返回、刘海边距。平时嵌在主站里，由 `play-frame.js` 挂的 `arkPlayHost` 对接；单独打开网址时改用浏览器自己的返回。

- 类型 js · 109 行 · 3,192 字节 · blob `2e0d527934` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/field.js`](#f-c46de08d39)、[`public/_v024/minigames/pass/play/net.js`](#f-b4d7c39c26)、[`public/_v024/minigames/pass/play/sheet.js`](#f-f0ff7ba4a0)、[`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)
- 引用：[`public/_v024/minigames/pass/play-frame.js`](#f-cb834bdf79)

**导出**：[`host`](#u-e3f375ead1)、[`isAwake`](#u-3ce5da20b9)、[`onShow`](#u-57dde28018)、[`onHide`](#u-f742cddf03)、[`pushBack`](#u-65f939542e)、[`backDepth`](#u-f1fb6f8922)、[`leave`](#u-44418abc12)、[`back`](#u-a78e8e478e)、[`connect`](#u-161ee46e61)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-b9225b16cf"></a>L2–8 | 函数 | `findHost()` | 找主站给的对接口 `arkPlayHost`，单独打开或被别的网站嵌着时是 `null`。 | ← [`host`](#u-e3f375ead1) |
| <a id="u-e3f375ead1"></a>L11 | const | `host` | 主站给的对接口，单独打开时是 `null`。 | → [`findHost`](#u-b9225b16cf) |
| <a id="u-77d120aff9"></a>L12 | const | `layers` | 可以退的各级，后登记的先退。 |  |
| <a id="u-a3e277e78b"></a>L13 | const | `showing` | 每次显示出来时要执行的函数。 |  |
| <a id="u-79345ea85c"></a>L14 | const | `hiding` | 退回主站时要执行的函数。 |  |
| <a id="u-fc9ec58aee"></a>L15 | let | `awake` | 现在是不是显示着，单独打开时一直是。 |  |
| <a id="u-3ce5da20b9"></a>L18 | 函数 | `isAwake()` | 现在是不是显示着。 |  |
| <a id="u-57dde28018"></a>L21–25 | 函数 | `onShow(run)` | 登记显示时执行的函数，已经显示着就马上执行一次；返回取消函数。 | ← [`onShow(fn)`](#u-8b2687c366) |
| <a id="u-b66af02ebd"></a>L24 | 回调 | ↳ `(returned fn)()` | （内联小回调） |  |
| <a id="u-f742cddf03"></a>L28–31 | 函数 | `onHide(run)` | 登记退回主站时执行的函数，返回取消函数。 | ← [`onHide(closeSheets)`](#u-c55ef8419f) [`onHide(fn)`](#u-546ca68c80) |
| <a id="u-151313648c"></a>L30 | 回调 | ↳ `(returned fn)()` | （内联小回调） |  |
| <a id="u-1060e76303"></a>L33–36 | 函数 | `wake(on)` | 主站通知显示或收起时，依次执行登记过的函数。 |  |
| <a id="u-65f939542e"></a>L43–50 | 函数 | `pushBack(close)` | 登记一级可以退的东西，返回键按后进先出一级级退；返回撤掉登记的函数。 | ← [`openSheet`](#u-f0aedec5c5) |
| <a id="u-aaa811c5de"></a>L46–49 | 回调 | ↳ `(returned fn)()` | 撤掉这一级登记，已经退掉的不受影响。 |  |
| <a id="u-f1fb6f8922"></a>L53 | 函数 | `backDepth()` | 还能在玩法里退几级。 |  |
| <a id="u-31ddaf908c"></a>L55 | 函数 | `leaveWith()` | 回主站时带回去的缘元，由 `connect` 换成真正的取值函数。 | ← [`leave`](#u-44418abc12) |
| <a id="u-44418abc12"></a>L58–61 | 函数 | `leave()` | 回主站并带上最新的缘元；单独打开时跳到主站网址。 | → [`leaveWith`](#u-31ddaf908c)<br>← [`back`](#u-a78e8e478e) [`document.addEventListener('click')`](#u-62e44e5a0e) |
| <a id="u-a78e8e478e"></a>L64–75 | 函数 | `back()` | 退一级，`close` 返回 `false` 时保留这一级；没有可退的就回主站。 | → [`leave`](#u-44418abc12)<br>← [`catchBrowserBack`](#u-e5b9e7b9be) [`connect`](#u-161ee46e61) |
| <a id="u-e5b9e7b9be"></a>L78–92 | 函数 | `catchBrowserBack()` | 单独打开时让浏览器的返回键也按级退，靠垫一条历史记录。 | → [`back`](#u-a78e8e478e) [`arm`](#u-b8b3623d16)<br>← [`connect`](#u-161ee46e61) |
| <a id="u-b8b3623d16"></a>L80–84 | 函数 | ↳ `arm()` | 往浏览器历史里压一条记录，已经压过就跳过。 | ← [`catchBrowserBack`](#u-e5b9e7b9be) |
| <a id="u-f80fbb06f8"></a>L85–90 | 回调 | ↳ `window.addEventListener('popstate') callback()` | 浏览器后退时，有可退的就退一级并重新垫一条记录。 |  |
| <a id="u-97cf9a36d7"></a>L91 | 回调 | ↳ `document.addEventListener('click') callback()` | （内联小回调） |  |
| <a id="u-161ee46e61"></a>L95–109 | 函数 | `connect(balance)` | 接上主站：登记取余额的函数和 Esc，填好刘海边距，挂出 `arkPlay` 并通知主站可以撤外框；单独打开时改接浏览器返回键。 | → [`back`](#u-a78e8e478e) [`catchBrowserBack`](#u-e5b9e7b9be)<br>← [`connect(fn)`](#u-35790b1f16) |
| <a id="u-7b484fbe31"></a>L97–99 | 回调 | ↳ `document.addEventListener('keydown') callback(event)` | 按 Esc 退一级，没有可退的就不管。 |  |

### `public/_v024/minigames/pass/play/icons.js` <a id="f-aaf546d4c2"></a>

> 两个新玩法共用的线条图标（ES module）：`icon(名字)` 返回内联 SVG；八个职业的图标也在这里，另导出职业名 `JOBS` 和单独出现时带读屏名字的 `jobIcon`。

- 类型 js · 40 行 · 2,984 字节 · blob `65d1aa64b8` · 解析：acorn (module) · 索引单元 4
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6)、[`public/_v024/minigames/pass/duel/js/manual.js`](#f-bcf8614c43)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/piece.js`](#f-aeaf407ffa)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/play/sheet.js`](#f-f0ff7ba4a0)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导出**：[`JOBS`](#u-ed6e953340)、[`icon`](#u-009d5981cc)、[`jobIcon`](#u-30185c2484)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-5ff8d463ed"></a>L2–30 | const | `PATHS` 键：`back` `chevron` `close` `check` `plus` `sound` `mute` `book` `cards` `grid` `route` `gift` … | 各个图标的线条，24×24，最后八个是干员职业。 |  |
| <a id="u-ed6e953340"></a>L32–34 | const | `JOBS` 键：`pioneer` `warrior` `tank` `sniper` `caster` `medic` `support` `special` | 职业代号到中文名。 |  |
| <a id="u-009d5981cc"></a>L37 | 函数 | `icon(name)` | 按名字返回图标的 HTML，名字写错时返回空字符串。 | ← [`jobIcon`](#u-30185c2484) [`openSheet`](#u-f0aedec5c5) [`paintSound`](#u-9192e4ac07) |
| <a id="u-30185c2484"></a>L40 | 函数 | `jobIcon(job)` | 单独出现的职业图标，在 `icon` 的基础上让读屏念出职业名。 | → [`icon`](#u-009d5981cc)<br>← [`row`](#u-ca678b7fdb) [`demoHtml`](#u-d40a85d3f1) [`showRules`](#u-15eb2afbd0) [`pieceHtml`](#u-87afe2c51c) [`terrainHtml`](#u-50e707db99) [`cellHtml`](#u-f24c80dd11) |

### `public/_v024/minigames/pass/play/net.js` <a id="f-b4d7c39c26"></a>

> ⚠️（代码已改，这段说明待核对）两个新玩法请求接口用的模块（ES module），导出 `api`、`requestId`、`setPlayer`。带上设备号和玩家编号，把断网、超时和服务器错误换成能看懂的话，登录过期交给主站。

- 类型 js · 88 行 · 3,478 字节 · blob `a1e4fdce4f` · 解析：acorn (module) · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)
- 引用：[`public/_v024/minigames/pass/play/host.js`](#f-d538705158)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a10a7e6a14"></a>L2 | `./host.js?v=20261230-89` | `host` | [`public/_v024/minigames/pass/play/host.js`](#f-d538705158) |

**导出**：[`requestId`](#u-ac6a674683)、[`setPlayer`](#u-ce00d2b9a5)、[`api`](#u-e4613cb4b5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-8c8b6ad835"></a>L4 | const | `DEVICE_KEY` | 设备号在 `localStorage` 里的名字，和主站相同。 |  |
| <a id="u-37376d73f5"></a>L5 | const | `DEVICE_COOKIE` | 设备号在 cookie 里的名字，和主站相同。 |  |
| <a id="u-8b4a59d80c"></a>L6 | const | `TIMEOUT_MS` | 请求最多等 20 秒。 |  |
| <a id="u-f4d38575d2"></a>L7 | const | `VALID_DEVICE` | 设备号的格式：32 到 128 位十六进制。 |  |
| <a id="u-ea13e9eeb9"></a>L8 | let | `device` | 这次打开已经读到的设备号。 |  |
| <a id="u-9df5b0e6c1"></a>L9 | let | `player` | 单独打开时的玩家编号。 |  |
| <a id="u-5fa259da9b"></a>L11–12 | 函数 | `randomHex(bytes)` | 生成指定字节数的随机十六进制串。 | ← [`requestId`](#u-ac6a674683) [`deviceId`](#u-aa52649535) |
| <a id="u-a236bb929c"></a>L12 | 回调 | ↳ `[...crypto.getRandomValues(new Uint8Array(bytes))] .map(fn)…(byte)` | （内联小回调） |  |
| <a id="u-ac6a674683"></a>L15 | 函数 | `requestId()` | 生成一次操作的编号，服务器靠它保证只执行一次。 | → [`randomHex`](#u-5fa259da9b)<br>← [`api`](#u-e4613cb4b5) |
| <a id="u-aa52649535"></a>L18–34 | 函数 | `deviceId()` | 读取和主站共用的设备号，`localStorage` 和 cookie 两处互相补齐，都没有就新建。 | → [`randomHex`](#u-5fa259da9b)<br>← [`send`](#u-3b6ea0545b) |
| <a id="u-b3d2771344"></a>L20 | 回调 | ↳ `document.cookie.split('; ').find(fn) callback(item)` | （内联小回调） |  |
| <a id="u-d00090c23f"></a>L25 | 回调 | ↳ `[stored, cookie].find(fn) callback(id)` | （内联小回调） |  |
| <a id="u-ce00d2b9a5"></a>L37–39 | 函数 | `setPlayer(id)` | 单独打开时记下现在是哪个玩家。 | ← [`if (!host)`](#u-1b3be48cea) |
| <a id="u-6a5bc7aada"></a>L41–45 | 函数 | `problem(message, status)` | 做一个带状态码的错误，文字可以直接给玩家看。 | ← [`send`](#u-3b6ea0545b) [`api`](#u-e4613cb4b5) |
| <a id="u-3b6ea0545b"></a>L47–64 | 函数 | `async send(path, body)` | 向 `api/` 发一次 POST，带设备号和玩家编号；超时和断网换成中文错误，断网的另作标记。 | → [`deviceId`](#u-aa52649535) [`problem`](#u-6a5bc7aada)<br>← [`api`](#u-e4613cb4b5) |
| <a id="u-e4613cb4b5"></a>L70–88 | 函数 | `async api(path, body = {}, { once = false, retry = once } = {})` | 调接口，成功返回数据，失败抛带 `status` 的错误。`once` 自动加操作编号，`retry` 在断网时隔 0.7 秒原样重发一次；401 交给主站处理。 | → [`requestId`](#u-ac6a674683) [`send`](#u-3b6ea0545b) [`problem`](#u-6a5bc7aada)<br>← [`if (!host)`](#u-1b3be48cea) |
| <a id="u-588f0a7056"></a>L77 | 回调 | ↳ `Promise(fn) callback(resolve)` | （内联小回调） |  |
| <a id="u-d4e2778ed2"></a>L80 | 回调 | ↳ `response.json().catch(fn) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/play/sheet.js` <a id="f-f0ff7ba4a0"></a>

> ⚠️（代码已改，这段说明待核对）两个新玩法共用的弹层、确认框和提示条（ES module），导出 `openSheet`、`closeSheets`、`ask`、`toast`、`esc`。手机上从底下升起，电脑上居中。

- 类型 js · 141 行 · 5,223 字节 · blob `20bc62008e` · 解析：acorn (module) · 索引单元 24
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)
- 引用：[`public/_v024/minigames/pass/play/host.js`](#f-d538705158)、[`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-a31e9a6da6"></a>L2 | `./host.js?v=20261230-89` | `onHide, pushBack` | [`public/_v024/minigames/pass/play/host.js`](#f-d538705158) |
| <a id="u-a407eeaa04"></a>L3 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) |

**导出**：[`esc`](#u-f042cad2f9)、[`openSheet`](#u-f0aedec5c5)、[`closeSheets`](#u-7c2e81f46d)、[`ask`](#u-6909336988)、[`toast`](#u-a8055d8350)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-f042cad2f9"></a>L5–7 | 函数 | `esc(value)` | 转义 HTML 特殊字符，拼昵称等文字时用。 | ← [`openSheet`](#u-f0aedec5c5) [`ask`](#u-6909336988) |
| <a id="u-031c3ca50b"></a>L5–7 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(char)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-cee63f73cd"></a>L9 | const | `open` | 现在开着的弹层，最后一个在最上面。 |  |
| <a id="u-69bb44f032"></a>L10 | let | `toasts` | 放提示条的容器，第一次用到时才建。 |  |
| <a id="u-94fd90ca91"></a>L13–19 | 函数 | `guardFocus()` | 只让最上面的弹层能操作，其余内容设成 `inert`。 | ← [`openSheet`](#u-f0aedec5c5) [`sheet.close`](#u-bbb0902e0b) |
| <a id="u-5f14e1d70b"></a>L21–24 | 函数 | `fill(node, content)` | 把 HTML 或节点放进指定位置。 | ← [`openSheet`](#u-f0aedec5c5) [`sheet.update`](#u-9363d7260f) |
| <a id="u-f0aedec5c5"></a>L32–94 | 函数 | `openSheet({ title = '', note = '', body = '', foot = '', wide = false, locked = false, actions = {}, onClose …)` | 打开一个弹层并登记一级返回，返回 `{ el, body, close, update }`。按钮按 `data-act` 分发，`locked` 时只能走按钮关闭。 | → [`esc`](#u-f042cad2f9) [`icon`](#u-009d5981cc) [`pushBack`](#u-65f939542e) [`sheet.close`](#u-bbb0902e0b) [`fill`](#u-5f14e1d70b) [`guardFocus`](#u-94fd90ca91)<br>← [`ask`](#u-6909336988) |
| <a id="u-9363d7260f"></a>L51–56 | 函数 | ↳ `sheet.update(next)` | 换标题、备注、正文或底部，不重播动画。 | → [`fill`](#u-5f14e1d70b) |
| <a id="u-bbb0902e0b"></a>L58–69 | 函数 | ↳ `sheet.close(now = false)` | 关掉弹层：撤掉返回登记、把焦点还给原来的元素、播完收起动画后移除，再执行 `onClose`；只生效一次。 | → [`guardFocus`](#u-94fd90ca91) [`onClose`](#u-8b76343811)<br>← [`openSheet`](#u-f0aedec5c5) [`closeSheets`](#u-7c2e81f46d) [`actions.ok`](#u-0eb2bca440) |
| <a id="u-8030b4bb12"></a>L67 | 回调 | 　↳ `moving.map(fn) callback(animation)` | （内联小回调） |  |
| <a id="u-a3b4a6a696"></a>L67 | 回调 | 　↳ `Promise.allSettled(moving.map((animation) => animation.fini…()` | （内联小回调） |  |
| <a id="u-c090609aa0"></a>L71–75 | 回调 | ↳ `pushBack(fn) callback()` | 返回键关掉弹层，锁定的不关。 |  |
| <a id="u-7786c9264e"></a>L77–86 | 回调 | ↳ `el.addEventListener('click') callback(event)` | 点弹层外面关闭（锁定的除外），点带 `data-act` 的按钮执行对应动作。 |  |
| <a id="u-7c2e81f46d"></a>L97–99 | 函数 | `closeSheets()` | 从上往下直接关掉所有弹层，不播动画。 | → [`sheet.close`](#u-bbb0902e0b) |
| <a id="u-6909336988"></a>L102–119 | 函数 | `ask({ title, text = '', ok = '确定', cancel = '取消', danger = false })` | 弹出确认框，点确认得到 `true`，取消、点外面和返回都是 `false`。 | → [`openSheet`](#u-f0aedec5c5) [`esc`](#u-f042cad2f9) |
| <a id="u-d8f3619736"></a>L103–118 | 回调 | ↳ `Promise(fn) callback(resolve)` | 打开确认框，关掉时交出答案。 |  |
| <a id="u-0eb2bca440"></a>L111–114 | 函数 | 　↳ `actions.ok(button, sheet)` | 点了确认：记下答案并关掉。 | → [`sheet.close`](#u-bbb0902e0b) |
| <a id="u-8b76343811"></a>L116 | 函数 | 　↳ `onClose()` | 确认框关掉时把答案交出去。 | ← [`sheet.close`](#u-bbb0902e0b) |
| <a id="u-a8055d8350"></a>L122–139 | 函数 | `toast(message, tone = '')` | 弹一条提示，同时最多三条，两秒多后淡出。 | ← [`run`](#u-2bce4433bc) [`if (!host)`](#u-1b3be48cea) |
| <a id="u-a18a40cec8"></a>L135–138 | 回调 | ↳ `setTimeout(fn) callback()` | 时间到了淡出并移除这条提示。 |  |
| <a id="u-d367ac12da"></a>L137 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-c55ef8419f"></a>L141 | 语句 | `onHide(closeSheets)` | 退回主站时关掉所有弹层。 | → [`onHide`](#u-f742cddf03) |

### `public/_v024/minigames/pass/play/shell.js` <a id="f-7b533710ab"></a>

> ⚠️（代码已改，这段说明待核对）两个新玩法共用外壳的入口（ES module），玩法页面只引用它。汇总导出接口、弹层、返回、音效等功能，另有余额、防连点和导航；加载后自动接好顶栏按钮、声音、明暗和主站。

- 类型 js · 138 行 · 5,231 字节 · blob `8a9383828e` · 解析：acorn (module) · 索引单元 34
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/app.js`](#f-f2d5e29409)、[`public/_v024/minigames/pass/duel/js/arena.js`](#f-a80c8cd6ea)、[`public/_v024/minigames/pass/duel/js/data.js`](#f-5e1f724e57)、[`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6)、[`public/_v024/minigames/pass/duel/js/home.js`](#f-c0bf814b64)、[`public/_v024/minigames/pass/duel/js/lesson.js`](#f-98c0c5aa30)、[`public/_v024/minigames/pass/duel/js/manual.js`](#f-bcf8614c43)、[`public/_v024/minigames/pass/duel/js/match.js`](#f-28c1d46c8f)、[`public/_v024/minigames/pass/duel/js/rank.js`](#f-4c0cbca9ca)、[`public/_v024/minigames/pass/duel/js/result.js`](#f-9e889e49ae)、[`public/_v024/minigames/pass/duel/js/table-motion.js`](#f-9bea383265)、[`public/_v024/minigames/pass/duel/js/table-view.js`](#f-2f0310f98f)、[`public/_v024/minigames/pass/duel/js/versus.js`](#f-1a8c1da923)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/expedition/js/app.js`](#f-4bfb0ae68c)、[`public/_v024/minigames/pass/expedition/js/band.js`](#f-184690c653)、[`public/_v024/minigames/pass/expedition/js/battle.js`](#f-79cca4592e)、[`public/_v024/minigames/pass/expedition/js/board.js`](#f-08fe8835d5)、[`public/_v024/minigames/pass/expedition/js/boards-fates.js`](#f-5af2ad9379)、[`public/_v024/minigames/pass/expedition/js/boards-games.js`](#f-1f5619acd1)、[`public/_v024/minigames/pass/expedition/js/boards-more.js`](#f-e989c9214f)、[`public/_v024/minigames/pass/expedition/js/boards-tale.js`](#f-88f7668cdd)、[`public/_v024/minigames/pass/expedition/js/card.js`](#f-496620ead1)、[`public/_v024/minigames/pass/expedition/js/cast.js`](#f-a7fa089868)、[`public/_v024/minigames/pass/expedition/js/coach.js`](#f-30b7069384)、[`public/_v024/minigames/pass/expedition/js/event-fx.js`](#f-6a49c63a5e)、[`public/_v024/minigames/pass/expedition/js/event.js`](#f-9ccd48085e)、[`public/_v024/minigames/pass/expedition/js/foe.js`](#f-170b240aca)、[`public/_v024/minigames/pass/expedition/js/fx.js`](#f-4f91244dc7)、[`public/_v024/minigames/pass/expedition/js/gauges.js`](#f-9456bd96ab)、[`public/_v024/minigames/pass/expedition/js/hand.js`](#f-6d7bdca0c9)、[`public/_v024/minigames/pass/expedition/js/hud.js`](#f-c2e82d87d7)、[`public/_v024/minigames/pass/expedition/js/icons.js`](#f-49164b62e0)、[`public/_v024/minigames/pass/expedition/js/library.js`](#f-881e1c50cc)、[`public/_v024/minigames/pass/expedition/js/lobby.js`](#f-184579c33c)、[`public/_v024/minigames/pass/expedition/js/map.js`](#f-62595162cc)、[`public/_v024/minigames/pass/expedition/js/minis.js`](#f-a67e6a86f4)、[`public/_v024/minigames/pass/expedition/js/moments.js`](#f-6a69296bef)、[`public/_v024/minigames/pass/expedition/js/offer.js`](#f-fc6058f9d2)、[`public/_v024/minigames/pass/expedition/js/pick.js`](#f-2ad9c8565d)、[`public/_v024/minigames/pass/expedition/js/player.js`](#f-e1c0bb28c7)、[`public/_v024/minigames/pass/expedition/js/result.js`](#f-6ab5bb0ea1)、[`public/_v024/minigames/pass/expedition/js/rooms.js`](#f-d838384eb1)、[`public/_v024/minigames/pass/expedition/js/roster.js`](#f-e6da5e4a56)、[`public/_v024/minigames/pass/expedition/js/rules.js`](#f-c8b1615f5c)、[`public/_v024/minigames/pass/expedition/js/scenes.js`](#f-26a0512c55)、[`public/_v024/minigames/pass/expedition/js/squad.js`](#f-346d0afca1)、[`public/_v024/minigames/pass/expedition/js/store.js`](#f-d1251965d5)、[`public/_v024/minigames/pass/expedition/js/tales-b.js`](#f-dc93f3fbf8)、[`public/_v024/minigames/pass/expedition/js/tales-kit.js`](#f-0ae4a9167f)、[`public/_v024/minigames/pass/expedition/js/tales.js`](#f-23c6b08f53)、[`public/_v024/minigames/pass/expedition/js/tiles.js`](#f-06425e23ef)、[`public/_v024/minigames/pass/expedition/js/tip.js`](#f-70e8b73f99)、[`public/_v024/minigames/pass/expedition/js/views.js`](#f-9f98a4fdd4)、[`public/_v024/minigames/pass/expedition/js/words.js`](#f-18ee88e9f8)、[`public/_v024/minigames/pass/play/net.js`](#f-b4d7c39c26)、[`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- 引用：[`public/_v024/minigames/pass/play/host.js`](#f-d538705158)、[`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2)、[`public/_v024/minigames/pass/play/net.js`](#f-b4d7c39c26)、[`public/_v024/minigames/pass/play/sheet.js`](#f-f0ff7ba4a0)、[`public/_v024/minigames/pass/play/sound.js`](#f-a0cf01c595)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-3c83b0415b"></a>L2 | `./host.js?v=20261230-89` | `back, backDepth, connect, host, isAwake, leave, onHide, onShow, pushBack` | [`public/_v024/minigames/pass/play/host.js`](#f-d538705158) |
| <a id="u-3b046e4d8c"></a>L3 | `./icons.js?v=20261230-89` | `icon` | [`public/_v024/minigames/pass/play/icons.js`](#f-aaf546d4c2) |
| <a id="u-4769fe194b"></a>L4 | `./net.js?v=20261230-89` | `api, requestId, setPlayer` | [`public/_v024/minigames/pass/play/net.js`](#f-b4d7c39c26) |
| <a id="u-aa44cc95fa"></a>L5 | `./sheet.js?v=20261230-89` | `ask, closeSheets, esc, openSheet, toast` | [`public/_v024/minigames/pass/play/sheet.js`](#f-f0ff7ba4a0) |
| <a id="u-ce41493c15"></a>L6 | `./sound.js?v=20261230-89` | `sound` | [`public/_v024/minigames/pass/play/sound.js`](#f-a0cf01c595) |

**导出**：[`isStill`](#u-80e9b8f3e6)、[`money`](#u-b74f08f3cd)、[`rollNumber`](#u-b851db43ad)、[`setBalance`](#u-ed0fb42357)、[`getBalance`](#u-d2f61b451a)、[`run`](#u-2bce4433bc)、[`createTabs`](#u-ca95e995af)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-4f21555c30"></a>L8–10 | export | `{ api, ask, back, backDepth, closeSheets, esc, icon, isAwake, leave, onHide, on…` |  |  |
| <a id="u-2af02c47ee"></a>L12 | const | `still` | 系统「减少动态效果」设置的查询。 |  |
| <a id="u-80e9b8f3e6"></a>L14 | 函数 | `isStill()` | 玩家是不是要求减少动态效果。 | ← [`turn`](#u-fbd1b45e22) [`playDemo`](#u-aaa74b8487) [`loop`](#u-7b7ebe0d0b) [`showResult`](#u-d94621b7e6) [`move`](#u-aadb1ea214) [`flipWave`](#u-504d29d89a) …+14 |
| <a id="u-b74f08f3cd"></a>L17–23 | 函数 | `money(value)` | 数量的短写法，过万写成万、过亿写成亿，最多两位小数。 | → [`trim`](#u-a9fe8a5f7e) |
| <a id="u-a9fe8a5f7e"></a>L19 | 函数 | ↳ `trim(number)` | 保留两位小数并去掉末尾的零。 | ← [`money`](#u-b74f08f3cd) |
| <a id="u-4d01daf99c"></a>L25 | const | `rolls` | 每个数字节点现在滚到哪里，用来接着滚。 |  |
| <a id="u-b851db43ad"></a>L27–38 | 函数 | `rollNumber(node, to, { format = String, ms = 700 } = {})` | 让节点里的数字滚到新值，连着调用时从一半接着滚；要求减少动态效果时直接换。 | → [`step`](#u-8b0ce1fdb3)<br>← [`showResult`](#u-d94621b7e6) [`paintHud`](#u-44526d2fcd) [`showResult`](#u-9babbb0a50) [`setBalance`](#u-ed0fb42357) |
| <a id="u-8b0ce1fdb3"></a>L31–36 | 函数 | ↳ `step(time)` | 滚动的一帧：先快后慢算出现在的数，没到头就排下一帧。 | ← [`rollNumber`](#u-b851db43ad) |
| <a id="u-212f8991f9"></a>L40 | let | `balance` | 最新的缘元，回主站时带回去。 |  |
| <a id="u-ed0fb42357"></a>L42–49 | 函数 | `setBalance(next, { quiet = false } = {})` | 更新所有显示缘元的地方，`quiet` 时不滚动。 | → [`rollNumber`](#u-b851db43ad)<br>← [`arenaPage.actions.claim`](#u-c440fb3ee4) [`loadHome`](#u-ec1fe7f0cc) [`finish`](#u-a9c3c44ccf) [`begin`](#u-afacf5e466) [`act`](#u-72739bbdeb) [`onShow(fn)`](#u-8b2687c366) …+1 |
| <a id="u-d2f61b451a"></a>L50 | 函数 | `getBalance()` | 取最新的缘元，还不知道时是 `undefined`。 |  |
| <a id="u-52ca27307e"></a>L52 | let | `working` | 是不是有操作正在进行。 |  |
| <a id="u-2bce4433bc"></a>L57–77 | 函数 | `async run(button, task)` | 执行一次操作：整页同时只跑一个，按钮置灰，出错用提示条说明；成功返回结果，出错或被挡下返回 `undefined`。 | → [`toast`](#u-a8055d8350)<br>← [`arenaPage.actions.refresh`](#u-0721dc1668) [`arenaPage.actions.claim`](#u-c440fb3ee4) [`step`](#u-ebd99c0a1a) [`showCodex`](#u-e842a3141b) [`showRank`](#u-a529c806f5) [`start`](#u-091cd3ef63) …+1 |
| <a id="u-ca95e995af"></a>L80–98 | 函数 | `createTabs(nav, onPick)` | 接好底部导航的点击，返回切换高亮的函数。 | ← [`setTab`](#u-aaac7101ad) [`setTab`](#u-f873b3279e) |
| <a id="u-23f17f9d63"></a>L83–92 | 函数 | ↳ `set(name)` | 把高亮和滑块移到指定名字的按钮。 |  |
| <a id="u-34132fa464"></a>L84 | 回调 | 　↳ `tabs.findIndex(fn) callback(tab)` | （内联小回调） |  |
| <a id="u-0f7f147ac5"></a>L93–96 | 回调 | ↳ `nav.addEventListener('click') callback(event)` | 点导航按钮时把名字交给页面。 |  |
| <a id="u-9192e4ac07"></a>L100–106 | 函数 | `paintSound()` | 按是否静音更新声音按钮的图标和读屏文字。 | → [`icon`](#u-009d5981cc)<br>← [`document.addEventListener('click')`](#u-62e44e5a0e) [`onShow(fn)`](#u-8b2687c366) |
| <a id="u-62e44e5a0e"></a>L108–122 | 语句 | `document.addEventListener('click')` | 统一处理点击：`data-leave` 回主站，`data-sound` 开关声音，其余按钮按 `data-sfx` 出声。 | → [`leave`](#u-44418abc12) [`paintSound`](#u-9192e4ac07) |
| <a id="u-6c358c5115"></a>L108–122 | 回调 | ↳ `document.addEventListener('click') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-8b2687c366"></a>L124–128 | 语句 | `onShow(fn)` | 每次显示时对一遍明暗、声音按钮，并从主站取余额。 | → [`onShow`](#u-57dde28018) [`paintSound`](#u-9192e4ac07) [`setBalance`](#u-ed0fb42357) |
| <a id="u-3fa56a076a"></a>L124–128 | 回调 | ↳ `onShow(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-546ca68c80"></a>L129 | 语句 | `onHide(fn)` | 退回主站时让音频歇着。 | → [`onHide`](#u-f742cddf03) |
| <a id="u-f59146825b"></a>L129 | 回调 | ↳ `onHide(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-35790b1f16"></a>L130 | 语句 | `connect(fn)` | 接上主站，回去时带上最新的缘元。 | → [`connect`](#u-161ee46e61) |
| <a id="u-8f44e2496f"></a>L130 | 回调 | ↳ `connect(fn) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-1b3be48cea"></a>L133–138 | 语句 | `if (!host)` | 单独打开时自己取一次存档，得到玩家编号和余额。 | → [`api`](#u-e4613cb4b5) [`setPlayer`](#u-ce00d2b9a5) [`setBalance`](#u-ed0fb42357) [`toast`](#u-a8055d8350) |
| <a id="u-ffd4003de4"></a>L134–137 | 回调 | ↳ `api('state').then(fn) callback(state)` | 记下玩家编号，还没有余额时填上。 |  |
| <a id="u-e8167c7303"></a>L137 | 回调 | ↳ `api('state').then((state) => { setPlayer(state.player); if …(error)` | （内联小回调） |  |

### `public/_v024/minigames/pass/play/sound.js` <a id="f-a0cf01c595"></a>

> ⚠️（代码已改，这段说明待核对）两个新玩法共用的界面音效（ES module），导出 `sound`：点按、落子、翻面、抽牌、命中、格挡、到账、获胜、失败。用 `foley-synth.js` 合成，开关两个玩法共用。

- 类型 js · 68 行 · 2,250 字节 · blob `842b5d71af` · 解析：acorn (module) · 索引单元 6
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/play/shell.js`](#f-7b533710ab)
- 引用：[`public/_v024/minigames/pass/foley-synth.js`](#f-1dfce29d65)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-8836d7fb53"></a>L2 | `../foley-synth.js?v=20261230-89` | `createFoley` | [`public/_v024/minigames/pass/foley-synth.js`](#f-1dfce29d65) |

**导出**：[`sound`](#u-71ef281292)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cb11fa0db0"></a>L4 | const | `LENGTHS` 键：`tap` `place` `flip` `draw` `hit` `guard` `coin` `win` `lose` | 九个音各自的毫秒数。 |  |
| <a id="u-219fce1af6"></a>L6–55 | 函数 | `score(name, { band, tap, rub, metal, glass })` | 按名字写出每个音由哪些发声单元组成。 |  |
| <a id="u-71ef281292"></a>L57–63 | const | `sound` | 建好的一组音效，开关存在 `ark-play-muted`。 | → [`createFoley`](#u-1f49bdc20a) |
| <a id="u-d8ed7667ae"></a>L66–68 | 语句 | `for (… of ['pointerup', 'keydown'])` | 每次点按或按键都确认音频已解锁，从后台回来也能接着响。 |  |
| <a id="u-b790e8f0a8"></a>L67 | 回调 | ↳ `window.addEventListener(type) callback()` | （内联小回调） |  |

### `public/_v024/minigames/pass/play/theme.js` <a id="f-b3cab07ddb"></a>

> 放在 `<head>` 里直接执行的小脚本：样式出来之前定好明暗，免得闪一下；主站或系统换明暗时跟着换。规则和主站一致。

- 类型 js · 23 行 · 1,109 字节 · blob `1f694769a1` · 解析：acorn (module) · 索引单元 7
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-a867fa42f2"></a>L2–15 | 语句 | `window.applyPlayTheme =` | 挂出套用明暗的函数。 |  |
| <a id="u-aee6ce43f2"></a>L2–15 | 函数 | ↳ `window.applyPlayTheme()` | 按主站存的 `ark-theme` 套用明暗，没选过就跟随系统；同时更新浏览器顶栏颜色和 APP 的状态栏。 | ← [`window.applyPlayTheme()`](#u-6286a6ac70) [`window.addEventListener('storage')`](#u-59633bf38b) |
| <a id="u-6286a6ac70"></a>L16 | 语句 | `window.applyPlayTheme()` | 一加载就套用一次。 | → [`window.applyPlayTheme`](#u-aee6ce43f2) |
| <a id="u-852551579e"></a>L17 | 语句 | `document.documentElement.classList.toggle('in-host')` | 嵌在主站里打开时给根元素加上 `in-host`。 |  |
| <a id="u-59633bf38b"></a>L20–22 | 语句 | `window.addEventListener('storage')` | 主站换了明暗时跟着换。 | → [`window.applyPlayTheme`](#u-aee6ce43f2) |
| <a id="u-689e80ec94"></a>L20–22 | 回调 | ↳ `window.addEventListener('storage') callback(event)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-05b022e6b3"></a>L23 | 语句 | `matchMedia('(prefers-color-scheme: dark)').addEventListener('change')` | 系统换了明暗时重新套用。 |  |

### `public/_v024/minigames/pass/profile-edit.js` <a id="f-8dabb4dc91"></a>

> ⚠️（代码已改，这段说明待核对）「编辑资料」弹窗：在本机把图片裁成 256 像素的正方形再上传，并修改昵称。导出 `openProfileEditor`，由 `app.js` 在「我的」页调用；头像显示用 `avatar.js`，样式在 `ui.css` 的 `.pf-*`。

- 类型 js · 162 行 · 6,481 字节 · blob `ec63090f86` · 解析：acorn (module) · 索引单元 23
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-42356070a8"></a>L6 | `./avatar.js?v=20261230-89` | `avatarElement` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |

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
| <a id="u-1b1f7e4b0e"></a>L84–162 | 函数 | `openProfileEditor({ api, esc, openModal, closeModal, modalBody, state, glyph, onSaved })` | 打开「编辑资料」弹窗：选图裁剪、恢复默认、改昵称，保存时只提交改过的头像。接口、弹窗和提示由 `app.js` 注入，成功后调用 `onSaved`。 | → [`$`](#u-88300779d5) [`showFace`](#u-cc8ebc5e38) [`mountCropper`](#u-d019423b23) [`readPicture`](#u-884dac983a)<br>← [`openProfileModal`](#u-2e7bea8095) |
| <a id="u-88300779d5"></a>L103 | 函数 | ↳ `$(selector)` | 在弹窗内容里按选择器取元素。 | ← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-cc8ebc5e38"></a>L107 | 函数 | ↳ `showFace(avatar)` | 把头像框换回当前头像或默认的字。 | → [`avatarElement`](#u-03d8ab0c66)<br>← [`openProfileEditor`](#u-1b1f7e4b0e) |
| <a id="u-d972c95832"></a>L110–112 | 回调 | ↳ `face.addEventListener('zoom') callback(event)` | 画布上缩放后同步滑块的值。 |  |
| <a id="u-9fd60a97cd"></a>L113 | 回调 | ↳ `range.addEventListener('input') callback()` | （内联小回调） |  |
| <a id="u-82f98f86ae"></a>L114–120 | 回调 | ↳ `$('.pf-file').addEventListener('click') callback(event)` | 旧版安卓 APP（版本号低于 7）打不开选图界面，拦下点击并提示先更新；其他环境不拦。 |  |
| <a id="u-dce75decde"></a>L121–135 | 回调 | ↳ `async $('.pf-file').addEventListener('change') callback({ target })` | 选好图片后读入并换成裁剪画布，显示缩放滑块；打不开时提示换一张。 |  |
| <a id="u-f3bf3d800e"></a>L136–142 | 回调 | ↳ `$('.pf-clear').addEventListener('click') callback()` | 恢复默认头像：丢掉裁剪结果并记下要清除，保存时才生效。 |  |
| <a id="u-6ce49aa640"></a>L144–161 | 回调 | ↳ `async $('form').addEventListener('submit') callback(event)` | 保存资料：先查昵称字数，再调 `profile` 接口；换了图才传图，点过恢复默认传 `null`。成功关弹窗，失败把原因写在表单里并恢复按钮。 |  |

### `public/_v024/minigames/pass/quality.js` <a id="f-de0470bd28"></a>

> 卡片画质的档位和选择弹窗：自动、流畅、标准、精致、高清、AI 超分。只管画面，不管字和边框。

- 类型 js · 65 行 · 3,369 字节 · blob `e231f572e2` · 解析：acorn (module) · 索引单元 11
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/pass-inspect.js`](#f-796b92f88c)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)

**导出**：[`QUALITIES`](#u-039182c084)、[`qualityName`](#u-cbbd1b2391)、[`quality`](#u-845e21ec1e)、[`chooseQuality`](#u-9a466f8086)、[`detailOf`](#u-390e07cf7e)、[`paintQualityRow`](#u-db89a10931)、[`openQuality`](#u-7764eaa384)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-cc6a004c6f"></a>L3 | const | `MEMORY` | 画质选择在 localStorage 里的键名。 |  |
| <a id="u-039182c084"></a>L9–16 | const | `QUALITIES` 键：`auto` `smooth` `standard` `fine` `high` `ai` | 六档画质各自的名字、说明、画面清晰度上限、有没有背景光、没人碰时的帧间隔、会不会自动降、要不要换 AI 放大的立绘。 |  |
| <a id="u-cbbd1b2391"></a>L19–26 | 函数 | `qualityName()` | 读出玩家选的档位名，没选过、认不出或读不了存储时是 `auto`。 | ← [`quality`](#u-845e21ec1e) [`paint`](#u-5f1cccdafe) |
| <a id="u-845e21ec1e"></a>L28 | 函数 | `quality()` | 现在这一档的全部设置。 | → [`qualityName`](#u-cbbd1b2391)<br>← [`mount`](#u-d288566522) [`Inspect.constructor`](#u-219216055d) [`detailOf`](#u-390e07cf7e) [`paintQualityRow`](#u-db89a10931) |
| <a id="u-9a466f8086"></a>L30–35 | 函数 | `chooseQuality(name)` | 记住选择；选「自动」就删掉记录，存储不可用时忽略。 | ← [`openQuality`](#u-7764eaa384) |
| <a id="u-390e07cf7e"></a>L38 | 函数 | `detailOf(ratio, { px } = quality())` | 算画面这一遍占屏幕清晰度的几成，最多 1；`ratio` 是画布每个 CSS 像素有几个点。 | → [`quality`](#u-845e21ec1e)<br>← [`Stage.constructor`](#u-368148f96e) |
| <a id="u-db89a10931"></a>L41–46 | 函数 | `paintQualityRow(row)` | 画「我的」页里的那一行：图标、「卡片画质」、当前档位和箭头。 | → [`quality`](#u-845e21ec1e)<br>← [`renderMeView`](#u-b3a34a1f43) |
| <a id="u-7764eaa384"></a>L49–65 | 函数 | `openQuality(openModal, onPick)` | 打开选画质的弹窗，每档一行带一句说明，点了马上记住并调用 `onPick`。 | → [`paint`](#u-5f1cccdafe) [`chooseQuality`](#u-9a466f8086)<br>← [`initEvents`](#u-3c178aa249) |
| <a id="u-4f2fe09088"></a>L51–52 | 回调 | ↳ `Object.entries(QUALITIES).map(fn) callback([name, { name: label, note }])` | （内联小回调） |  |
| <a id="u-5f1cccdafe"></a>L54–56 | 函数 | ↳ `paint()` | 把当前档位那一行标成选中。 | → [`qualityName`](#u-cbbd1b2391)<br>← [`openQuality`](#u-7764eaa384) |
| <a id="u-6ea6a90531"></a>L58–64 | 回调 | ↳ `list.addEventListener('click') callback(event)` | 点了某一档：记住、更新选中状态、通知调用方。 |  |

### `public/_v024/minigames/pass/reveal.js` <a id="f-64eba894c7"></a>

> ⚠️（代码已改，这段说明待核对）开盒演出：撕一次封条后自动播放，单抽亮出一张，连抽一张张翻开，翻完或点跳过后在卡墙摊开全部结果；3D 部分按需加载 `unbox.js`，不可用时用平面版。只做展示。导出 `playReveal`、`preloadReveal`，由 `app.js` 调用。

- 类型 js · 441 行 · 17,323 字节 · blob `3892b287d1` · 解析：acorn (module) · 索引单元 81
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/motion.js`](#f-eb085def8e)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1)、[`public/_v024/minigames/pass/unbox.js`](#f-6db4a31dcd)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-4048df7a40"></a>L3 | `./box-art.js?v=20261230-89` | `raysUrl, wallPackUrls` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-9d2081b3f7"></a>L4 | `./sheet.js?v=20261230-89` | `artFonts` | [`public/_v024/minigames/pass/sheet.js`](#f-f813f699a1) |
| <a id="u-b3cea54341"></a>L5 | `./motion.js?v=20261230-89` | `coverSystemBars` | [`public/_v024/minigames/pass/motion.js`](#f-eb085def8e) |
| <a id="u-cffc27266b"></a>L6 | `./foley.js?v=20261230-89` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |
| <a id="u-86b1dd997b"></a>L7 | `./pass-traits.js?v=20261230-89` | `colorOf, rankOf, starCount, starsOf, tierClass` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

**导出**：[`preloadReveal`](#u-a23015e296)、[`playReveal`](#u-f3922c2074)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-93f307a76f"></a>L9 | const | `BOX_TIMEOUT` | 3D 开盒最多加载 8 秒，超时改用盒墙。 |  |
| <a id="u-dc2ed2614a"></a>L11–14 | const | `PACE` 键：`few` `many` | 连抽逐张翻开的节奏，按 `TIERS` 的五档排列：`speed` 是翻卡时长倍率，`charge` 是翻开前抖多久，`hold` 是亮相后停多久（毫秒）。十张以内用 `few`，更多用 `many`。 |  |
| <a id="u-5ddfbde75b"></a>L16 | 函数 | `loadBox()` | ⚠️（代码已改，这段说明待核对）按需导入 `unbox.js`，它会连带体积较大的 three.js。 | ← [`preloadReveal`](#u-a23015e296) [`build`](#u-5c25dad812) |
| <a id="u-a23015e296"></a>L19–21 | 函数 | `preloadReveal()` | 提前取回 3D 开盒的代码，由 `app.js` 在单抽确认框弹出时调用；失败不提示，正式播放时会再试。 | → [`loadBox`](#u-5ddfbde75b)<br>← [`openDrawConfirm`](#u-21dfcca76f) |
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
| <a id="u-7f6429f527"></a>L296–420 | 函数 | `async playWall(ui, cards, waiting)` | ⚠️（代码已改，这段说明待核对）卡墙流程：生成盒子和星级统计。`waiting` 为假时直接摊开全部结果；为真是没有 3D 时的平面版，等玩家横划或点按钮，再按顺序一盒盒拆。拆的过程中主按钮和跳过都会直接摊开全部；拆完可点卡面放大，关闭后返回并清定时器。 | → [`wallPackUrls`](#u-6f0c462782) [`fallBack`](#u-2c8f983ae7) [`ui.tally`](#u-f051e928db) [`ui.count`](#u-30056331fb) [`show`](#u-01521a98bb) [`openAll`](#u-4ac697770d) …+3<br>← [`playReveal`](#u-f3922c2074) |
| <a id="u-93053f8768"></a>L301 | 回调 | ↳ `wallPackUrls(ui.pool, few ? 400 : 150).forEach(fn) callback(url, index)` | （内联小回调） |  |
| <a id="u-2d2c84f073"></a>L302–308 | 回调 | ↳ `cards.map(fn) callback(card, index)` | 生成一个盒子的 HTML：光晕、卡面、盒身，盒面按序号在八张贴图里轮换；卡面都用小图，十连以内显示名称；新点亮的带「新」标，特殊款式带 ✦。这时还不加品质类，免得提前看出结果。 |  |
| <a id="u-48c4ca1760"></a>L316 | 函数 | ↳ `later(job, wait)` | 登记一个定时任务，便于跳过时统一取消。 | ← [`openAll`](#u-4ac697770d) |
| <a id="u-30913913a5"></a>L317–322 | 函数 | ↳ `halt()` | 取消全部定时任务，收起放大的卡片。 | ← [`playWall`](#u-7f6429f527) [`finish`](#u-5e1366a5de) |
| <a id="u-01521a98bb"></a>L328–338 | 函数 | ↳ `show(index, ms)` | ⚠️（代码已改，这段说明待核对）把一张卡的小图放大到中间；给了时长就自动收起，否则停留到再点一下，并用 `pass-still.js` 的 `sharpen` 换成按屏幕分辨率现画的，字才清楚。小图读不到时用备用图。 | → [`tierClass`](#u-19c7ad1fe8) [`captionOf`](#u-370c04d6a4) [`fallBack`](#u-2c8f983ae7)<br>← [`playWall`](#u-7f6429f527) [`openAll`](#u-4ac697770d) |
| <a id="u-13619a7a6a"></a>L336 | 回调 | 　↳ `setTimeout(fn) callback()` | （内联小回调） |  |
| <a id="u-c007c53237"></a>L337 | 回调 | 　↳ `import('./pass-still.js?v=20261230-89').then(fn) callback #0({ sharpen })` | （内联小回调） |  |
| <a id="u-d39a603d16"></a>L337 | 回调 | 　↳ `import('./pass-still.js?v=20261230-89').then(fn) callback #1()` | （内联小回调） |  |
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
| <a id="u-f3922c2074"></a>L427–441 | 函数 | `async playReveal(cards, { esc, pool })` | 导出：播放开盒动画，看完或跳过后返回。先用 `playBox` 撕盒子出卡，连抽结束或 3D 不可用时再交给 `playWall`。无卡或开启减少动态效果时直接返回；期间系统栏变深，结束时移除外壳并还原。由 `app.js` 调用。 | → [`createShell`](#u-4f9caf8023) [`coverSystemBars`](#u-77334cd7ea) [`playBox`](#u-2e56b54dca) [`playWall`](#u-7f6429f527)<br>← [`performDraw`](#u-bce94988f7) |

### `public/_v024/minigames/pass/share-card.js` <a id="f-584053fb2b"></a>

> ⚠️（代码已改，这段说明待核对）分享通行证：把当前这张画成 1800×2700 的图片，再走系统分享、保存或复制文字。只由 `card-viewer.js` 使用。

- 类型 js · 112 行 · 5,114 字节 · blob `1fcbfb04c2` · 解析：acorn (module) · 索引单元 17
- 被引用：[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)
- 引用：[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-863973ddfc"></a>L3 | `./copy.js?v=20261230-89` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |

**导出**：[`openShare`](#u-39432ea512)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-951bd1f483"></a>L5 | const | `WIDTH` | 分享图的宽度（像素）。 |  |
| <a id="u-20b99c2490"></a>L6 | const | `HEIGHT` | 分享图的高度（像素）。 |  |
| <a id="u-f0edc76da5"></a>L8 | const | `SCALE` | 分享图按排版尺寸的几倍画（2 倍，实际 1800×2700），放大看字才不糊。 |  |
| <a id="u-7d6d2bc3fa"></a>L9 | const | `NUMERALS` | 分享图上文字用的字体。 |  |
| <a id="u-3b455f36ea"></a>L12–50 | 函数 | `paint({ title, tier, color, tints, lines }, picture)` | 画分享图：画布是 `WIDTH × HEIGHT` 的 `SCALE` 倍，坐标照原尺寸写。深色底加品质色光晕，上方是 `picture` 给的同样倍数的卡片画面，下方渐暗后写品质与工艺（有 `tints` 时印成渐变色）、名字（太长会缩小）和一行左右两端的小字，返回画布。 | ← [`openShare`](#u-39432ea512) |
| <a id="u-951273baad"></a>L35 | 回调 | ↳ `tints.forEach(fn) callback(tint, index)` | （内联小回调） |  |
| <a id="u-39432ea512"></a>L56–112 | 函数 | `openShare(root, card, text, picture, { toast, onClose })` | 在 `root` 里弹出分享面板，返回关闭函数。先画预览，再按环境决定有哪些按钮：安卓 APP 走外壳的 `shareImage`、`saveImage`，浏览器支持分享文件时有「分享图片」，都能「保存图片」「复制文字」；旧版外壳或画图失败时只留复制。 | → [`paint`](#u-3b455f36ea) [`find`](#u-db5883e6a4) [`file`](#u-d500a4e388) [`close`](#u-700fcb6e5a) [`copyText`](#u-7a8eabff69)<br>← [`share`](#u-3b5054e6d3) |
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

> ⚠️（代码已改，这段说明待核对）展示页入口脚本：按地址参数 `u` 请求 `./api/public_showcase/<u>`，渲染展示卡片，支持复制链接，并调用 `card-viewer.js` 的 `openCardViewer` 打开 3D 检视（渲染后自动弹一次），关掉后用 `pass-still.js` 把大图换清楚；无导出。

- 类型 js · 107 行 · 4,425 字节 · blob `a7f316f359` · 解析：acorn (module) · 带 BOM · 索引单元 19
- 被引用：[`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047)、[`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72)、[`public/_v024/minigames/pass/copy.js`](#f-38d015bce4)、[`public/_v024/minigames/pass/pass-still.js`](#f-4f54f8f418)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-e60a7bd617"></a>L1 | `./card-viewer.js?v=20261230-89` | `openCardViewer, passSeed, warmViewer` | [`public/_v024/minigames/pass/card-viewer.js`](#f-c95f212e72) |
| <a id="u-d61a98de64"></a>L2 | `./pass-traits.js?v=20261230-89` | `FINISHES, colorOf, finishOf, stageOf, starsOf, toneOf, wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-317ce6bd6c"></a>L3 | `./avatar.js?v=20261230-89` | `avatarHtml` | [`public/_v024/minigames/pass/avatar.js`](#f-b0f5c85047) |
| <a id="u-502e830220"></a>L4 | `./copy.js?v=20261230-89` | `copyText` | [`public/_v024/minigames/pass/copy.js`](#f-38d015bce4) |

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-d07bb733ae"></a>L6 | const | `content` | 展示页主体容器，即 `showcase.html` 里的 `<section id="showcaseContent">`（初始内容是「正在读取展示…」）。`renderError` 和 `load` 通过改写它的 `innerHTML` 渲染错误提示或展示卡，两个按钮也从它内部查询。 |  |
| <a id="u-28c843804e"></a>L8–12 | 函数 | `esc(value)` | HTML 转义函数，与 `card-viewer.js` 的 `esc` 实现完全相同：把值转字符串（`null`/`undefined` 为空串）并转义 `& < > " '`。`renderError` 和 `load` 拼接 `innerHTML` 时对标题、钢印号、磨损、展示号、图片地址等都用它。 | ← [`renderError`](#u-9c4ba0c3a0) [`load`](#u-3649b6879f) |
| <a id="u-c8c807e3a6"></a>L9–11 | 回调 | ↳ `String(value ?? '').replace(/[&<>"']/g) callback(ch)` | `esc` 内 `replace` 的替换回调：把命中的字符 `ch` 查表换成对应的 HTML 实体（`&amp;`、`&lt;`、`&gt;`、`&quot;`、`&#39;`）。 |  |
| <a id="u-168f07deae"></a>L14–16 | 函数 | `pad(value, width = 4)` | 左补零工具：`String(value ?? '').padStart(width, '0')`，默认 4 位。展示页用 4 位显示 `item.serial_number`（`NO. 0042`），用 2 位显示期号 `card.issue \|\| card.number`。 | ← [`load`](#u-3649b6879f) |
| <a id="u-9c4ba0c3a0"></a>L18–20 | 函数 | `renderError(title, message)` | 把 `#showcaseContent` 的内容整体替换为错误提示块 `<div class="showcase-error"><strong>标题</strong>说明</div>`，`title` 与 `message` 均经 `esc` 转义。`load` 在缺少参数、网络失败、接口非 2xx、展示为空四种情况下调用。 | → [`esc`](#u-28c843804e)<br>← [`load`](#u-3649b6879f) |
| <a id="u-83635c53b2"></a>L22–34 | 函数 | `openShowcase(data, onClose)` | 用接口返回的 `data` 打开 3D 检视器：`data.card` 缺失时不做事，否则调用 `openCardViewer({ card, item, context, onClose })`，其中 `context` 固定为 `owned: true`、`boxLabel: '公开展示位'`、`note: '来自 <owner.label> 的公开分享'`（无 `owner.label` 时用 `PASS-OWNER`），`onClose` 是关掉检视器后要做的事。由 `load` 里的 `view` 调用。 | → [`openCardViewer`](#u-43fba33f63)<br>← [`view`](#u-d77291b3ea) |
| <a id="u-3649b6879f"></a>L36–104 | 函数 | `async load()` | ⚠️（代码已改，这段说明待核对）展示页主流程：从地址参数 `u` 请求 `./api/public_showcase/<u>`，缺参、网络错误、非 2xx、空展示分别显示错误提示；成功则渲染展示卡（小图、玩家头像与来源、中文名、官方星级、阶段与款式、磨损、钢印号、期数），点卡面或「查看 3D」用 `view` 打开检视器，「复制链接」复制当前地址，随后马上自动打开检视器。 | → [`renderError`](#u-9c4ba0c3a0) [`toneOf`](#u-c794813f47) [`passSeed`](#u-f63050f9f6) [`finishOf`](#u-d9779b911c) [`colorOf`](#u-ccae5ee913) [`esc`](#u-28c843804e) …+7<br>← [`load()`](#u-69422a33dd) |
| <a id="u-d021661706"></a>L50 | 回调 | ↳ `response.json().catch(fn) callback()` | （内联小回调） |  |
| <a id="u-d77291b3ea"></a>L80–96 | 函数 | ↳ `view()` | ⚠️（代码已改，这段说明待核对）`load` 里的小函数：打开检视器；关掉之后用 `sharpen` 把页面上的大图换成按屏幕分辨率现画的，只换一次。 | → [`openShowcase`](#u-83635c53b2)<br>← [`load`](#u-3649b6879f) |
| <a id="u-bf8dbb98d4"></a>L80–96 | 回调 | 　↳ `openShowcase(data) callback()` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-0fe871e0f9"></a>L81–95 | 回调 | 　　↳ `import('./pass-still.js?v=20261230-89').then(fn) callback #0({ sharpen })` | （待补） |  |
| <a id="u-7150646fd4"></a>L95 | 回调 | 　　↳ `import('./pass-still.js?v=20261230-89').then(fn) callback #1()` | （内联小回调） |  |
| <a id="u-c1ea9d9336"></a>L99–102 | 回调 | ↳ `async content.querySelector('#showcaseCopyLink').addEventListener…()` | 「复制链接」按钮的点击回调：用 `copyText` 复制当前页地址，再把按钮文字改成 `已复制链接` 或 `复制失败`，之后不会恢复原文案。 |  |
| <a id="u-187f56c348"></a>L106 | 语句 | `warmViewer()` | 页面一打开就提前备好看卡要用的模型代码和后台线程，和取展示数据同时进行。 | → [`warmViewer`](#u-9806a33e74) |
| <a id="u-69422a33dd"></a>L107 | 语句 | `load()` | 模块顶层的启动语句：脚本加载后立即调用一次 `load()`（未 `await`、未挂 `catch`），触发展示数据的拉取与渲染。由于 `showcase.html` 以 `type="module"` 引入，执行时 `#showcaseContent` 已在 DOM 中。 | → [`load`](#u-3649b6879f) |

### `public/_v024/minigames/pass/tile-window.js` <a id="f-ec87152afd"></a>

> 让几千张卡的仓库也滑得动：只保留屏幕附近几行的网格列表。

- 类型 js · 76 行 · 3,071 字节 · blob `fb9b09cf8a` · 解析：acorn (module) · 索引单元 9
- 被引用：[`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992)、[`public/_v024/minigames/pass/duel/js/deck.js`](#f-ce791b6bd6)、[`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f)、[`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787)、[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)

**导出**：[`createTileWindow`](#u-4ac1b27487)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-bbabe31425"></a>L3 | const | `SPARE` | 屏幕上下各多画几屏，1.2 屏。 |  |
| <a id="u-4ac1b27487"></a>L9–76 | 函数 | `createTileWindow({ list, scroller, draw })` | 只把屏幕附近几行放进页面的网格列表：滚动时补上靠近的行、去掉离远的，其余高度用上下留白撑开。返回 `reset(count)`。 | → [`measure`](#u-2483159a2e) [`later`](#u-acf09c7bfc)<br>← [`deckPage.mount`](#u-fd5ef36fef) [`createWarehouse`](#u-d0f3d452c5) |
| <a id="u-33dc33cc07"></a>L17 | 函数 | ↳ `html(start, end)` | 拼出从第几格到第几格的 HTML。 | ← [`place`](#u-8941b1d5b0) [`reset`](#u-9ce7eb419b) |
| <a id="u-e9bf96a8f0"></a>L17 | 回调 | 　↳ `Array.from({ length: Math.max(0, end - start) }) callback(_, n)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2483159a2e"></a>L20–27 | 函数 | ↳ `measure()` | 按已经画出来的第一格量出每行几格和行距，还没有高度时返回 `false`。 | ← [`createTileWindow`](#u-4ac1b27487) [`reset`](#u-9ce7eb419b) |
| <a id="u-8941b1d5b0"></a>L30–51 | 函数 | ↳ `place()` | 按滚到的位置算出该留哪几行，只增减两头的格子，再改上下留白；列表没显示时不动。 | → [`html`](#u-33dc33cc07)<br>← [`reset`](#u-9ce7eb419b) |
| <a id="u-acf09c7bfc"></a>L53–55 | 函数 | ↳ `later()` | 下一帧再重新安排，同一帧里只排一次。 | ← [`createTileWindow`](#u-4ac1b27487) |
| <a id="u-6bbd4e18ba"></a>L57–59 | 回调 | ↳ `ResizeObserver(fn) callback()` | 容器大小变了：重新量每行几格和行距，再安排一次。 |  |
| <a id="u-9ce7eb419b"></a>L62–74 | 函数 | ↳ `reset(next)` | 内容换了就从头画：先画最前面一批、量好尺寸、撑出总高度，恢复原来的滚动位置后再按位置安排。 | → [`html`](#u-33dc33cc07) [`measure`](#u-2483159a2e) [`place`](#u-8941b1d5b0) |

### `public/_v024/minigames/pass/unbox.js` <a id="f-6db4a31dcd"></a>

> ⚠️（代码已改，这段说明待核对）3D 盒子：单盒撕易撕条、自动开盖出卡，整盒撕开后逐张发卡翻面，以及抽卡页的待机盒子（`Showcase`）；舞台基类和通行证模型来自 `pass-model.js`，贴图由 `pass-press.js` 备好，背景光来自 `pass-glow.js`。导出 `createUnbox`（`reveal.js` 按需导入）和 `createShowcase`（`draw-stage.js` 按需导入）。

- 类型 js · 773 行 · 31,212 字节 · blob `4d3389b937` · 解析：acorn (module) · 索引单元 83
- 被引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/draw-stage.js`](#f-ee77c81558)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/reveal.js`](#f-64eba894c7)、[`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc)
- 引用：[`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401)、[`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8)、[`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954)、[`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8)、[`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56)、[`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-04acc3d34e"></a>L3 | `./vendor/three.module.min.js` | `THREE` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| <a id="u-947c5b463b"></a>L4 | `./box-art.js?v=20261230-89` | `CASE, PACK, TEAR, caseFront, caseInside, caseSide, caseTop, coatOf, innerFlap, packFront, packRear, packSide, packTop, toothAt` | [`public/_v024/minigames/pass/box-art.js`](#f-d0ed9ca401) |
| <a id="u-b0b02ffb13"></a>L5 | `./pass-model.js?v=20261230-89` | `Stage, add, block, clamp, ease, makePass, pivot, release, textureOf` | [`public/_v024/minigames/pass/pass-model.js`](#f-176f0e65b8) |
| <a id="u-9756828d05"></a>L6 | `./pass-press.js?v=20261230-89` | `passArt` | [`public/_v024/minigames/pass/pass-press.js`](#f-f263dd0d56) |
| <a id="u-57680af1fd"></a>L7 | `./pass-glow.js?v=20261230-89` | `makeGlow` | [`public/_v024/minigames/pass/pass-glow.js`](#f-cbf964e954) |
| <a id="u-6a0684e3e5"></a>L8 | `./foley.js?v=20261230-89` | `foley` | [`public/_v024/minigames/pass/foley.js`](#f-dd3658b1c8) |

**导出**：[`createUnbox`](#u-4b23db5451)、[`createShowcase`](#u-201b66deed)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-917611799e"></a>L10 | 函数 | `settle(value)` | 先快后慢的三次缓出曲线，输入会先限制在 0 到 1；盒子入场升起、待机盒子换期时用。 | → [`clamp`](#u-2875158e5b)<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.placePass`](#u-34a8b3496a) [`Showcase.setPool`](#u-f07e04cec6) |
| <a id="u-d709a45620"></a>L12–15 | 函数 | `spring(value)` | 带一点回弹的缓动：从 0 升到略超过 1 再落回 1，输入先限制在 0 到 1。盒盖和防尘翼弹开、通行证翻到正面时用。 | → [`clamp`](#u-2875158e5b)<br>← [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) [`Unbox.placeBox`](#u-abe6cb58aa) |
| <a id="u-adb19af6d4"></a>L17 | 函数 | `part(t, from, to)` | 取整段进度 `t` 中 `from` 到 `to` 这一截，换算成 0 到 1 的分段进度，超出部分截断；用来把一段补间拆成先后错开的几个动作。 | → [`clamp`](#u-2875158e5b)<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`Unbox.unseal`](#u-b618227a2a) [`Unbox.suspense`](#u-98820c9385) [`Unbox.present`](#u-652e22e1a6) [`Unbox.deal`](#u-ba8a089c93) [`Unbox.draw`](#u-39e264b977) …+2 |
| <a id="u-e2df1959cd"></a>L20–23 | const | `SHAPES` 键：`pack` `case` | 单盒 `pack` 和整盒 `case` 的外形参数：场景单位的宽高深、易撕条前后边位置 `tear`、齿数 `teeth` 和齿深 `reach`（与 `box-art.js` 的刀线一致）、防尘翼长 `flap`、俯身角 `lean`、初始偏转 `yaw`。`makeBox` 读取并存进 `userData`。 |  |
| <a id="u-e3cfbfd63b"></a>L25 | 注释 | `---------- 镭射纸 ----------` |  |  |
| <a id="u-1304df2277"></a>L27–36 | const | `FOIL_VERTEX` | 镭射纸的顶点着色器：把贴图坐标、视图空间里的法线、纸面横向和顶点位置传给 `FOIL_FRAGMENT` 算反光。 |  |
| <a id="u-99333913f7"></a>L39–79 | const | `FOIL_FRAGMENT` | 镭射纸的片元着色器：用三盏写死的灯和视线的半向量，沿纸面分量算出光栅虹彩、高光和细颗粒；画布透明处露出底色为 `base` 的镭射纸，有油墨处只留一点光泽，四边加亮成折痕。 |  |
| <a id="u-9d7b604103"></a>L81–94 | 函数 | `foilMaterial(canvas, base, width, height)` | 用盒面画布建镭射纸着色器材质：`base` 是 `#rrggbb` 底色，`width` / `height` 是这一面的场景尺寸，用来算颗粒和折痕的大小。贴图设为预乘透明度，避免缩小时标签四周出黑边。`makeBox` 的各印刷面都用它。 | → [`textureOf`](#u-8616110220)<br>← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-77cb450ab3"></a>L88 | 回调 | ↳ `[1, 3, 5].map(fn) callback(at)` | （内联小回调） |  |
| <a id="u-6b4f7ee3d1"></a>L96 | const | `GLOW_VERTEX` | 发光面的顶点着色器：只传贴图坐标并做常规投影，供 `glowMaterial` 的两种光共用。 |  |
| <a id="u-eb44f9b6cf"></a>L98–122 | 函数 | `glowMaterial(beam)` | 建发光面材质：`beam` 为真是从盒口往上散开、带光束纹理的光柱，否则是铺在盒口、边缘渐隐的一片光。加色混合、双面、不写深度；颜色由 `tint`、强度由 `power`（初始 0）控制，`Unbox` 逐帧改强度。 | ← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-6cd2fd4e07"></a>L124 | 注释 | `---------- 盒子 ----------` |  |  |
| <a id="u-8d0f644db8"></a>L127–148 | 函数 | `slab(width, depth, columns, from, to, rows = 1)` | 生成一片平躺盒顶的几何体：宽 `width`、盒深 `depth`，横向分 `columns` 格、前后分 `rows` 格，后边和前边由函数 `from(x)`、`to(x)`（0 到 1）给出，所以能切成齿形。坐标以盒顶中心为原点，贴图坐标按整张盒顶算，几片可共用一张图。 | ← [`makeBox`](#u-a67b7a8adc) |
| <a id="u-a67b7a8adc"></a>L151–230 | 函数 | `makeBox(kind, pool, slot)` | 照实物搭纸盒并返回组：四面镭射印刷加内衬、盒底、分成后片 / 易撕条 / 前片的盒顶、前片下的内层糊口、两片防尘翼，以及盒口漏光、盒内光和光柱；`kind` 为 `case` 时盒内再铺一张 `caseInside` 图。`pool`、`slot` 决定印刷和底色；可动部件与外形参数存进 `userData`，供 `Unbox`、`curlStrip` 使用。 | → [`coatOf`](#u-6f701bb39d) [`packSide`](#u-59e45986e0) [`caseSide`](#u-30c1cd9538) [`packFront`](#u-a4dbc330f2) [`caseFront`](#u-27bb68cf59) [`packRear`](#u-4fb1584c83) …+12<br>← [`Unbox.enter`](#u-1b8bd8e97a) [`swap`](#u-a1b757b8c4) |
| <a id="u-b31eae825d"></a>L179 | 函数 | ↳ `backLine(x)` | 盒顶后片与易撕条之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置（0 到 1），齿尖朝前。 | → [`toothAt`](#u-b5db2b899e) |
| <a id="u-e95af107c9"></a>L180 | 函数 | ↳ `frontLine(x)` | 易撕条与盒顶前片之间的齿形切线：给横向位置 x（0 到 1），返回前后方向的位置，齿尖朝后，与 `backLine` 相对。 | → [`toothAt`](#u-b5db2b899e) |
| <a id="u-ac6007b54d"></a>L181–188 | 函数 | ↳ `lid(geometry, z)` | 把一片盒顶几何体挂到盒子顶边、前后位置为 `z` 的转轴上，正面贴盒顶镭射纸，下方叠一层双面纸板，返回转轴；前后两片盒盖绕它翻开。 | → [`pivot`](#u-a8b6c25510) [`add`](#u-1e6ddb2874)<br>← [`makeBox`](#u-a67b7a8adc) |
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
| <a id="u-0fe6bd4f3c"></a>L277–287 | 方法 | ↳ `Unbox.hang(art)` | 换上一张通行证和它的背景光（颜色是 `passArt` 给的 `color`）（有 `warm` 提前搭好的就直接用），光先压暗，翻到正面再亮。 | → [`makePass`](#u-08d5ee7495) [`makeGlow`](#u-15a4883787) |
| <a id="u-a0690957bb"></a>L290–293 | 方法 | ↳ `Unbox.blaze()` | 翻到正面时让背景光亮起并开始闪光。 |  |
| <a id="u-225884b43b"></a>L296–300 | 方法 | ↳ `Unbox.rest()` | 动画放完停在正面，转入 `pass` 模式并继续绘制，光效才会一直流动。 |  |
| <a id="u-b594c89c13"></a>L303–308 | 方法 | ↳ `Unbox.warm(art)` | 趁玩家还没撕开，先搭好第一张通行证和一组最复杂的背景光，用 `Stage` 的 `compile` 编译好着色器（连同卡面画面的），出卡时不会卡一下。 | → [`makePass`](#u-08d5ee7495) [`makeGlow`](#u-15a4883787) |
| <a id="u-6ae8778b46"></a>L311–315 | 方法 | ↳ `Unbox.clearOld()` | 释放上一张通行证和它的背景光。 | → [`release`](#u-a8399f01ce) |
| <a id="u-1b8bd8e97a"></a>L320–334 | 方法 | ↳ `async Unbox.enter(pool)` | 放入纸盒（盒号随机取 1 到 8）并给三处光上色，播放从下方旋转升起、先给正面再俯身露出盒顶的入场动画；播完把模式改为 `sealed` 等玩家撕，中途被跳过则不改。 | → [`makeBox`](#u-a67b7a8adc) [`settle`](#u-917611799e) [`ease`](#u-85a8c5a263) [`part`](#u-adb19af6d4) |
| <a id="u-c704c7d5fa"></a>L326–329 | 回调 | 　↳ `this.animate(1500) callback(t)` | 入场动画的一帧：前半段盒子从下方升到位，后半段逐渐俯身，把盒顶转到眼前。 |  |
| <a id="u-b618227a2a"></a>L337–361 | 方法 | ↳ `async Unbox.unseal()` | 拆封：转回正面，把剩下的易撕条撕完，再播放条子飞走、盒盖和防尘翼弹开、盒内光亮起，沿途配音效。模式改为 `auto` 不再响应手势；撕完时若已被跳过就停止。 | → [`ease`](#u-85a8c5a263) [`part`](#u-adb19af6d4) |
| <a id="u-b2a0920b53"></a>L343–346 | 回调 | 　↳ `this.animate(120 + 420 * (1 - from)) callback(t)` | 自动撕完剩余部分的一帧：从松手时的比例推进到 1，并按进度播放撕纸声；剩得越多播得越久。 |  |
| <a id="u-65bcbb8234"></a>L352–360 | 回调 | 　↳ `this.animate(860) callback(t)` | 开盖动画的一帧：易撕条先飞走，稍后响一次弹开声，盒盖打开、光逐渐变亮。 |  |
| <a id="u-98820c9385"></a>L364–372 | 方法 | ↳ `async Unbox.suspense(rank)` | 出卡前的悬念：按品质等级 `rank`（0 到 4）让盒子抖动并加强光，2 级 460 毫秒、3 级 820 毫秒、4 级 1200 毫秒，0 和 1 级不播；不在 `auto` 模式时也直接返回，结束后抖动归零。 | → [`ease`](#u-85a8c5a263) [`part`](#u-adb19af6d4) |
| <a id="u-4eb4c5f805"></a>L367–370 | 回调 | 　↳ `this.animate(ms) callback(t)` | 悬念动画的一帧：抖动逐渐加强、临近结束时收住，光强从 1 升到 1.55。 |  |
| <a id="u-652e22e1a6"></a>L375–401 | 方法 | ↳ `async Unbox.present(art, onReveal)` | 出卡：用 `hang` 挂上通行证，让它背面朝外从盒里升出，盒子退场并释放，再凑近翻到正面，翻面途中调一次 `onReveal`，最后 `rest()`。`art` 是 `passArt` 备好的贴图；每段之前都检查模式，被跳过就停止。 | → [`ease`](#u-85a8c5a263) [`part`](#u-adb19af6d4) [`release`](#u-a8399f01ce) [`spring`](#u-d709a45620) |
| <a id="u-dfb77d39cc"></a>L381–385 | 回调 | 　↳ `this.animate(1050) callback(t)` | 升出动画的一帧：盒子从俯身转回直立，通行证抽出、盒子下沉，后半段光渐暗。 |  |
| <a id="u-ceb5a18219"></a>L390–399 | 回调 | 　↳ `this.animate(700) callback(t)` | 翻面动画的一帧：通行证凑近并带回弹地从背面转到正面，进度过 0.42 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-3c2bbbe4b6"></a>L404–406 | 方法 | ↳ `Unbox.prepare(card)` | 提前备好一张卡的贴图，交给 `present` 或 `deal`；卡背不印名字和编号，翻开前看不出是谁。 | → [`passArt`](#u-7061a52927) |
| <a id="u-ba8a089c93"></a>L412–443 | 方法 | ↳ `async Unbox.deal(art, { speed, charge }, onReveal)` | 连抽的下一张：上一张往下收走，新的背面朝外落下来，抖 `charge` 毫秒再翻开。`speed` 是时长倍率，翻面途中调一次 `onReveal`，最后 `rest()`。 | → [`ease`](#u-85a8c5a263) [`part`](#u-adb19af6d4) [`spring`](#u-d709a45620) |
| <a id="u-48b53788ce"></a>L421–423 | 回调 | 　↳ `this.animate(320 * speed) callback(t)` | 落下动画的一帧，新旧两张的位置都由 `drop` 决定。 |  |
| <a id="u-8af63f2f35"></a>L426–428 | 回调 | 　↳ `this.animate(charge) callback(t)` | 翻开前的抖动，越来越强，最后一小段停住。 |  |
| <a id="u-48ea6e7e21"></a>L433–441 | 回调 | 　↳ `this.animate(460 * speed) callback(t)` | 翻面动画的一帧：带回弹地转到正面，进度过 0.24 时亮起背景光、播放翻面声并调用一次 `onReveal`。 |  |
| <a id="u-b311ebb765"></a>L446–451 | 方法 | ↳ `Unbox.hasten()` | 把正在播的这一段动画剩下的时间缩到约三分之一。 |  |
| <a id="u-acb34f8d9c"></a>L454–468 | 方法 | ↳ `Unbox.show(art)` | 跳过时用：停掉当前动画、移除盒子，直接展示正面朝前的通行证（没有就用 `art` 现建）并亮起背景光，再用 360 毫秒凑近到位，模式改为 `pass`。 | → [`release`](#u-a8399f01ce) [`ease`](#u-85a8c5a263) |
| <a id="u-06a24b6d77"></a>L465–467 | 回调 | 　↳ `this.animate(360) callback(t)` | 跳过后凑近通行证的一帧：从当前的靠近程度缓动到 1。 |  |
| <a id="u-c19dc67dde"></a>L473–485 | 方法 | ↳ `Unbox.seam()` | 把易撕条左右两端投影成舞台里的像素坐标，返回 `{ left, right, reach }`，其中 `left`、`right` 各为 `{ x, y }`，`reach` 是上下可触发的距离（至少 46 像素）。`near` 用它判定手势，`draw` 等待时把它交给 `on.seam` 摆提示。 | → [`at`](#u-18a27ede1a) |
| <a id="u-18a27ede1a"></a>L479–482 | 函数 | 　↳ `at(x, depth)` | 把盒顶上一点（横向 -1 到 1、前后位置 `depth`）经盒子变换和镜头投影，换成舞台内的像素坐标 `{ x, y }`。 | ← [`Unbox.seam`](#u-c19dc67dde) |
| <a id="u-798710ba2e"></a>L488–498 | 方法 | ↳ `Unbox.near(event)` | 判断指针是否落在易撕条附近，左右可越界 60 像素，上下按 `seam` 的 `reach` 放宽；命中返回撕条的像素宽度 `{ width }`，否则或不在 `sealed` 模式时返回 `null`。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-0093d36ffe"></a>L500–508 | 方法 | ↳ `Unbox.down(event)` | 按下时决定手势：落在易撕条附近是撕（`tear`），其余是转动（`rotate`），记下起点并捕获指针，顺便解锁音效。补间播放中、入场和自动阶段、已有指针、非主指针或非左键都不响应。 |  |
| <a id="u-5bd4f59d0c"></a>L510–538 | 方法 | ↳ `Unbox.move(event)` | 处理拖动，移动超过 5 像素才算。撕：按横向距离增加撕开比例，只增不减，未撕开时由划动方向决定从哪头撕，到 0.97 就调 `on.open`；转动：改目标转角和俯仰，未拆封时左右限制在 0.7 弧度。没按下时只切换鼠标光标。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-70acc553be"></a>L540–558 | 方法 | ↳ `Unbox.up(event)` | 松手时结算：撕到 0.42 以上就调 `on.open` 自动拆完，不够则盒子转回正面、已撕部分保留；未拆封时的转动也回正；看通行证时吸附到最近一面，单抽轻点则翻面，连抽的轻点由 `reveal.js` 处理。 |  |
| <a id="u-8d21200915"></a>L560–564 | 方法 | ↳ `Unbox.flip()` | 把目标角度转到另一面并播放翻面声。 |  |
| <a id="u-39e264b977"></a>L568–596 | 方法 | ↳ `Unbox.draw(now, damping)` | 每帧让转角和俯仰趋近目标，等待撕条时让拉舌隔一会儿翘一下，摆好盒子和通行证、按阶段算镜头距离并回报撕条位置，更新卡面和背景光的时间。返回是否继续画：等待中、转动未停，或亮出的是稀有以上（有流动的光）。 | → [`ease`](#u-85a8c5a263) [`part`](#u-adb19af6d4) [`clamp`](#u-2875158e5b) |
| <a id="u-abe6cb58aa"></a>L598–624 | 方法 | ↳ `Unbox.placeBox(now)` | 按当前动画状态摆放盒子：整体位置、转角和抖动，易撕条的卷起与飞走，前后盒盖和防尘翼的开合，以及漏光、盒内光、光柱的强度；强度接近 0 的光会隐藏。 | → [`curlStrip`](#u-eeb4c5bfe7) [`spring`](#u-d709a45620) [`part`](#u-adb19af6d4) |
| <a id="u-34a8b3496a"></a>L627–652 | 方法 | ↳ `Unbox.placePass(now)` | 按当前动画状态摆放通行证：还有盒子时先跟着盒子走，抽出的后半程逐渐摆正，随 `close` 放大凑近，最后叠加翻面角度 `turn`；挂带在抽出时跟着升起并轻微摆动。连抽时新的一张按 `drop` 从上方落下，上一张缩小往下退场、光一起暗下去。 | → [`settle`](#u-917611799e) [`ease`](#u-85a8c5a263) [`part`](#u-adb19af6d4) |
| <a id="u-55cfd4c735"></a>L654–661 | 方法 | ↳ `Unbox.dispose()` | 释放整个舞台：先释放上一张、背景光和 `warm` 提前搭好的东西，再走 `Stage.dispose`。重复调用无效果。 | → [`release`](#u-a8399f01ce) |
| <a id="u-4b23db5451"></a>L665–668 | 函数 | `async createUnbox(stage, kind, color, on, card)` | 导出：建拆盒舞台并返回 `Unbox`。给了 `card`（单盒）时先用 `passArt`（`pass-press.js`）备好两面贴图，存进返回的 `Unbox` 的 `art`；`stage` 需已在页面上，不支持 WebGL2 时抛错。由 `reveal.js` 的 `playBox` 调用。 | → [`passArt`](#u-7061a52927) [`Unbox`](#u-a1875213f4) |
| <a id="u-24f1e04dc1"></a>L670 | 注释 | `---------- 抽卡页的待机盒子 ----------` |  |  |
| <a id="u-88a4223944"></a>L672 | const | `IDLE_FRAME` | 待机盒子的最短帧间隔（毫秒），约合每秒 30 帧；`Showcase.render` 用它限帧省电。 |  |
| <a id="u-f9218977f2"></a>L674–770 | 类 | `class Showcase extends Stage` | 抽卡页的待机盒子，继承 `Stage`：单盒慢慢左右摆，可拖着转，换期时转一圈换新盒，可暂停。由 `createShowcase` 创建，`draw-stage.js` 使用。 | ← [`createShowcase`](#u-201b66deed) |
| <a id="u-47073751cd"></a>L675–683 | 方法 | ↳ `Showcase.constructor(stage, lost)` | 调基类建舞台，并把转角、换期旋转、俯仰、升起和限帧时间等状态清零；盒子要等 `setPool` 才放进来。 |  |
| <a id="u-f07e04cec6"></a>L686–713 | 方法 | ↳ `async Showcase.setPool(pool)` | 换成 `pool` 这一期的单盒：首次显示时盒子从下方旋转升起，之后转一圈并在途中换上新盒，暂停时直接换。用 `ticket` 标记最近一次调用，过期的调用不会再换盒；动画被打断也会补换。 | → [`swap`](#u-a1b757b8c4) [`settle`](#u-917611799e) [`ease`](#u-85a8c5a263) |
| <a id="u-a1b757b8c4"></a>L688–693 | 函数 | 　↳ `swap()` | 释放旧盒子并放入这一期的新盒子（盒号固定为 1）；调用已过期或舞台已销毁时不做。 | → [`release`](#u-a8399f01ce) [`makeBox`](#u-a67b7a8adc)<br>← [`Showcase.setPool`](#u-f07e04cec6) |
| <a id="u-4fd46a3d9f"></a>L696–699 | 回调 | 　↳ `this.animate(this.paused ? 0 : 620) callback(t)` | 首次显示的一帧：盒子从下方升起并转到位；暂停时时长为 0。 |  |
| <a id="u-6ac74c3d1b"></a>L703–709 | 回调 | 　↳ `this.animate(560) callback(t)` | 换期动画的一帧：盒子转满一圈，进度过 0.42 时换上新盒，只换一次。 |  |
| <a id="u-6f13a0bea0"></a>L715–727 | 方法 | ↳ `Showcase.pause(value)` | 暂停或恢复待机盒子：暂停时取消动画帧、中止补间并复位换期旋转和升起，恢复时重新请求绘制；状态没变则不处理。`draw-stage.js` 在离开或回到抽卡页时调用。 |  |
| <a id="u-3409bb37a5"></a>L729–733 | 方法 | ↳ `Showcase.down(event)` | 按下时记录起点、当时的转角和是否触屏，并捕获指针；已有指针、非主指针或非左键不响应。 |  |
| <a id="u-c0d4be0efa"></a>L735–741 | 方法 | ↳ `Showcase.move(event)` | 拖动时按横向距离转动盒子；鼠标还能上下拖改俯仰，触屏不改。 | → [`clamp`](#u-2875158e5b) |
| <a id="u-7e2f9381cc"></a>L743–748 | 方法 | ↳ `Showcase.up(event)` | 松手时让俯仰回零，并把目标转角设为离当前最近的正面或背面，由 `draw` 平滑转过去。 |  |
| <a id="u-23333459fc"></a>L751–759 | 方法 | ↳ `Showcase.render(now)` | 覆盖基类的绘制入口：没有补间也没在拖动时限制在约 30 帧，间隔不够就跳过这一帧，否则交给 `Stage.render`。 |  |
| <a id="u-8aadc35087"></a>L761–769 | 方法 | ↳ `Showcase.draw(now, damping)` | 每帧给盒子叠加缓慢的左右摆动、点头和上下浮动，再加上拖动转角、换期旋转和升起偏移，并调好镜头距离；还没有盒子时返回假停止绘制，否则一直返回真。 |  |
| <a id="u-201b66deed"></a>L773 | 函数 | `createShowcase(stage, lost)` | 创建抽卡页的待机盒子并返回 `Showcase` 实例，`draw-stage.js` 用它的 `setPool`、`pause`、`dispose`；画面丢失时调 `lost()`，不支持 WebGL2 时抛错。 | → [`Showcase`](#u-f9218977f2) |

### `public/_v024/minigames/pass/update.js` <a id="f-3998f3fd8c"></a>

> ⚠️（代码已改，这段说明待核对）在线更新脚本（ES module），由 `app.js` 导入 `createUpdater`。负责安卓安装包的下载入口与新版提示、旧页面的刷新提示，以及和安卓外壳（`window.ArkApp`、`window.arkUpdate`）的配合。真正的下载安装由外壳的 `Updater` 完成。

- 类型 js · 172 行 · 7,208 字节 · blob `7b34012774` · 解析：acorn (module) · 索引单元 25
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707)、[`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-829e20edb3"></a>L2 | `./intro-scene.js?v=20261230-89` | `CAST, artOf` | [`public/_v024/minigames/pass/intro-scene.js`](#f-56d0e63707) |

**导出**：[`createUpdater`](#u-d17dc376a8)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ec4d4fc6d3"></a>L4 | const | `CHECK_GAP` | 两次自动检查的最短间隔，5 分钟。 |  |
| <a id="u-8b948d6dcd"></a>L5 | const | `LATER_MS` | 点「稍后」后不再弹出的时长，24 小时。 |  |
| <a id="u-28a9be7269"></a>L6 | const | `LATER_KEY` | `localStorage` 里记录「稍后」的键名，值是内容标识和时间。 |  |
| <a id="u-99b7bcee50"></a>L8–15 | const | `FAILURES` 键：`network` `blocked` `cancelled` `storage` `conflict` `install` | APP 回报的失败原因对应的提示文字：网络、未授权、取消、空间不足、签名冲突、安装失败。 |  |
| <a id="u-043924d401"></a>L18–25 | 函数 | `snoozed(id)` | 判断某个更新在 24 小时内是否点过「稍后」。 | ← [`check`](#u-c574be1027) |
| <a id="u-0203a5983c"></a>L27–29 | 函数 | `snooze(id)` | 记下某个更新点了「稍后」以及时间。 | ← [`prompt`](#u-666948ad95) |
| <a id="u-d17dc376a8"></a>L31–172 | 函数 | `createUpdater({ esc, showToast, openModal, closeModal, canPrompt })` | 创建更新控制器：控制登录页和「我的」页的下载入口，检查安装包和页面是否有新版并弹提示，处理 APP 回传的安装结果。返回 `check` 和 `open`。没有版本接口的 1.0.0 外壳按版本 1 处理。 | → [`check`](#u-c574be1027)<br>← [`boot`](#u-fd743ea647) |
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

> ⚠️（代码已改，这段说明待核对）仓库的纯计算部分：分类、筛选、归组、排序、哪些重复卡可以回收和总价，不碰页面；由 `warehouse.js` 使用，`test/recycle.test.mjs` 直接测试。

- 类型 js · 88 行 · 4,326 字节 · blob `b10ce45e48` · 解析：acorn (module) · 索引单元 37
- 被引用：[`public/_v024/minigames/pass/warehouse.js`](#f-78ef9aa21a)、[`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)
- 引用：[`app/recycle.js`](02-backend.md#f-1979374fe1)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-44a6766982"></a>L2 | `./pass-traits.js?v=20261230-89` | `starCount` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |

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
| <a id="u-6d446a8b87"></a>L26–32 | 函数 | `readShelf(instances, cardMap, finishOf)` | 给仓库里的每张卡配上图鉴资料，返回 `{ item, card, finish, group, kind }`；`kind` 相同（同一干员、同一阶段、同一款式）就是同款。 | → [`groupOf`](#u-d1c0fd1ddc)<br>← [`render`](#u-e1e07970e2) |
| <a id="u-2947521ab6"></a>L27–31 | 回调 | ↳ `instances.map(fn) callback(item)` | 给一张卡配上图鉴资料、款式、星级分类和同款标记。 |  |
| <a id="u-e9f98b5d4c"></a>L35–36 | 函数 | `fits({ card, finish }, { stage, finish: style })` | 是否符合阶段和款式条件；大隐藏算精二，也不算素面。 | ← [`filterShelf`](#u-e887e239c6) [`countGroups`](#u-31ecdcf842) |
| <a id="u-e887e239c6"></a>L38–40 | 函数 | `filterShelf(shelf, options)` | 按星级、阶段和款式筛选。 | → [`fits`](#u-e9f98b5d4c)<br>← [`renderList`](#u-f7c91a6918) [`openTidy`](#u-21c2a702be) |
| <a id="u-6cd88a0e85"></a>L39 | 回调 | ↳ `shelf.filter(fn) callback(entry)` | （内联小回调） |  |
| <a id="u-31ecdcf842"></a>L43–47 | 函数 | `countGroups(shelf, options)` | 在阶段和款式条件下，每一类星级各有多少张。 | → [`fits`](#u-e9f98b5d4c)<br>← [`renderBar`](#u-f37da1c95c) |
| <a id="u-bc5164bc81"></a>L44 | 回调 | ↳ `GROUPS.map(fn) callback(group)` | （内联小回调） |  |
| <a id="u-f7284f74c9"></a>L50–58 | 函数 | `stackShelf(entries, together = true)` | 把同款归成一摞，磨损最低的在最前；`together` 为假时每张自成一摞。 | → [`byWear`](#u-cc1ccbf4d1)<br>← [`spareOf`](#u-3a3ee701f2) [`renderList`](#u-f7c91a6918) |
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
| <a id="u-1e25261bcb"></a>L72 | 函数 | `sortStacks(stacks, sort)` | 给一摞摞卡排先后，分不出时最近获得的在前；不认识的方式按星级排。 | → [`newest`](#u-6e5cb2e034)<br>← [`renderList`](#u-f7c91a6918) |
| <a id="u-c0b9b32476"></a>L72 | 回调 | ↳ `[...stacks].sort(fn) callback(a, b)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-3a3ee701f2"></a>L78–86 | 函数 | `spareOf(entries, { shown = null, special = false } = {})` | 重复卡里可以回收的：每款留下磨损最低的一张，锁定、置顶和正在展示的也留着；`special` 为假时不动特殊款式和大隐藏。保证每款至少留一张，和 `app/recycle.js` 的规则一致。 | → [`stackShelf`](#u-f7284f74c9) [`idOf`](#u-725d661977)<br>← [`renderList`](#u-f7c91a6918) [`openTidy`](#u-21c2a702be) [`paint`](#u-8d867265d1) [`openStack`](#u-631d7b983f) |
| <a id="u-297861d6db"></a>L83 | 回调 | ↳ `stack.slice(1).filter(fn) callback({ item })` | （内联小回调） |  |
| <a id="u-c80c4afeff"></a>L88 | 函数 | `priceOf(entries)` | 一组卡的回收价总和，按每张抽到时定下的 `resale`。 | ← [`paint`](#u-8d867265d1) [`openStack`](#u-631d7b983f) |
| <a id="u-d3051398fe"></a>L88 | 回调 | ↳ `entries.reduce(fn) callback(sum, { item })` | （与所在语句同范围，说明见其上级） |  |

### `public/_v024/minigames/pass/warehouse.js` <a id="f-78ef9aa21a"></a>

> ⚠️（代码已改，这段说明待核对）仓库界面：按星级分类、筛选、排序，同款叠成一摞，一键回收重复的、只留磨损最低的；卡再多也只画屏幕附近的几行。导出 `createWarehouse`，由 `app.js` 的 `boot()` 创建；计算在 `warehouse-list.js`，样式在 `warehouse.css`。

- 类型 js · 202 行 · 10,298 字节 · blob `f6834802b5` · 解析：acorn (module) · 索引单元 47
- 被引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)
- 引用：[`public/_v024/minigames/pass/app.js`](#f-c21d574608)、[`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e)、[`public/_v024/minigames/pass/tile-window.js`](#f-ec87152afd)、[`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e)

**导入**

| 位置 | 模块 | 绑定 | 解析到 |
|---|---|---|---|
| <a id="u-06e6b248ec"></a>L2 | `./warehouse-list.js?v=20261230-89` | `DEFAULTS, GROUPS, SORTS, countGroups, filterShelf, priceOf, readShelf, sortStacks, spareOf, stackShelf` | [`public/_v024/minigames/pass/warehouse-list.js`](#f-41660e9e2e) |
| <a id="u-06157b2a27"></a>L3 | `./pass-traits.js?v=20261230-89` | `wearGrade` | [`public/_v024/minigames/pass/pass-traits.js`](#f-ecaf34567e) |
| <a id="u-7fd2568de5"></a>L4 | `./tile-window.js?v=20261230-89` | `createTileWindow` | [`public/_v024/minigames/pass/tile-window.js`](#f-ec87152afd) |

**导出**：[`createWarehouse`](#u-d0f3d452c5)

| 位置 | 类型 | 名称 | 说明 | 调用 → / 被调用 ← |
|---|---|---|---|---|
| <a id="u-ed5fdfcaf8"></a>L6 | 函数 | `$(selector)` | `document.querySelector` 的简写。 | ← [`createWarehouse`](#u-d0f3d452c5) [`openTidy`](#u-21c2a702be) [`openStack`](#u-631d7b983f) |
| <a id="u-39492613f1"></a>L7 | const | `MEMORY` | 本机存储里记住排序和叠放的键名。 |  |
| <a id="u-38ff3b99a7"></a>L8 | const | `STAGES` 键：`all` `1` `2` | 阶段下拉的选项。 |  |
| <a id="u-26c5ce3803"></a>L9 | const | `STYLES` 键：`all` `plain` `special` | 款式下拉的选项。 |  |
| <a id="u-7c1a64d3d4"></a>L11 | 函数 | `number(value)` | 数字加千位分隔。 | ← [`renderBar`](#u-f37da1c95c) [`renderList`](#u-f7c91a6918) [`render`](#u-e1e07970e2) [`submit`](#u-0fb1ecf4e8) [`paint`](#u-8d867265d1) [`openStack`](#u-631d7b983f) |
| <a id="u-03dacb6f42"></a>L12 | 函数 | `labelOf(group)` | 一类星级在界面上的名字。 | ← [`renderBar`](#u-f37da1c95c) [`paint`](#u-8d867265d1) |
| <a id="u-660436fb32"></a>L13 | 函数 | `toneOf(group)` | 一类星级的颜色类名。 | ← [`renderBar`](#u-f37da1c95c) [`paint`](#u-8d867265d1) |
| <a id="u-50df9bc496"></a>L14 | 函数 | `optionsOf(names, chosen)` | 生成下拉框的选项。 | ← [`picker`](#u-f1d412aff3) |
| <a id="u-536f1aaa76"></a>L14 | 回调 | ↳ `Object.entries(names).map(fn) callback([value, name])` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-7fc6248500"></a>L17–24 | 函数 | `recall()` | 取回上次选的排序和叠放；筛选条件不记，读不出时用默认值。 | ← [`createWarehouse`](#u-d0f3d452c5) |
| <a id="u-d0f3d452c5"></a>L30–202 | 函数 | `createWarehouse({ read, esc, passTile, finishOf, recycle, openCard, openModal, closeModal, showToast, onError })` | 导出：创建仓库界面，返回 `{ render }`。读存档、格子模板、弹窗、回收接口和打开检视器都由 `app.js` 的 `warehouseDeps` 传进来；事件只绑一次，列表由 `createTileWindow` 管，只画屏幕附近的几行。 | → [`$`](#u-ed5fdfcaf8) [`recall`](#u-7fc6248500) [`createTileWindow`](#u-4ac1b27487) [`change`](#u-03d8438b80) [`open`](#u-52fa6cdea4)<br>← [`boot`](#u-fd743ea647) |
| <a id="u-2a87ad2fd0"></a>L37 | 函数 | ↳ `nameOf({ card, item })` | 卡的中文名，图鉴里没有就用 key。 | ← [`openStack`](#u-631d7b983f) |
| <a id="u-3b4f157ff9"></a>L38 | 函数 | ↳ `narrowed()` | 当前有没有筛选条件。 | ← [`paint`](#u-8d867265d1) |
| <a id="u-1216326284"></a>L40–44 | 函数 | ↳ `remember()` | 把排序和叠放存到本机，存不了就算了。 | ← [`change`](#u-03d8438b80) |
| <a id="u-f37da1c95c"></a>L46–63 | 函数 | ↳ `renderBar()` | 画筛选条：各类星级和张数（没有的不能点）、阶段、款式、排序三个下拉和同款叠放按钮。 | → [`countGroups`](#u-31ecdcf842) [`toneOf`](#u-660436fb32) [`labelOf`](#u-03dacb6f42) [`number`](#u-7c1a64d3d4) [`picker`](#u-f1d412aff3)<br>← [`render`](#u-e1e07970e2) [`change`](#u-03d8438b80) |
| <a id="u-fd670170d7"></a>L48–53 | 回调 | 　↳ `['all', ...GROUPS].map(fn) callback(group)` | 画一类星级的按钮，带张数和是否选中。 |  |
| <a id="u-c6ff35a70a"></a>L49 | 回调 | 　　↳ `Object.values(counts).reduce(fn) callback(sum, value)` | （内联小回调） |  |
| <a id="u-f1d412aff3"></a>L54 | 函数 | 　↳ `picker(key, names, label)` | 画一个下拉框。 | → [`optionsOf`](#u-50df9bc496)<br>← [`renderBar`](#u-f37da1c95c) |
| <a id="u-65c04dbded"></a>L65–68 | 函数 | ↳ `tileOf(stack, index)` | 画一摞卡的格子，只显示最前面那张，角上写张数。画出来的都在屏幕附近，图马上取。 | ← [`draw`](#u-c87740f6bc) |
| <a id="u-c87740f6bc"></a>L70 | 函数 | ↳ `draw(index)` | `createTileWindow` 要某一格时画出那一摞。 | → [`tileOf`](#u-65c04dbded) |
| <a id="u-f7c91a6918"></a>L72–81 | 函数 | ↳ `renderList()` | 按条件筛选、归组、排序后交给 `shelfWindow` 从头画；没有卡或没有符合条件的显示提示；更新「整理重复」上的张数，没有可回收的就停用。 | → [`filterShelf`](#u-e887e239c6) [`sortStacks`](#u-1e25261bcb) [`stackShelf`](#u-f7284f74c9) [`spareOf`](#u-3a3ee701f2) [`number`](#u-7c1a64d3d4)<br>← [`render`](#u-e1e07970e2) [`change`](#u-03d8438b80) |
| <a id="u-e1e07970e2"></a>L83–91 | 函数 | ↳ `render()` | 从存档重新读一遍数据，更新摘要「已点亮 x / 总数 · 持有 n 张」、筛选条和列表。切到仓库或存档变化时由 `renderActiveView` 调用。 | → [`readShelf`](#u-6d446a8b87) [`number`](#u-7c1a64d3d4) [`renderBar`](#u-f37da1c95c) [`renderList`](#u-f7c91a6918) |
| <a id="u-03d8438b80"></a>L93–98 | 函数 | ↳ `change(patch)` | 改筛选、排序或叠放后重画。 | → [`remember`](#u-1216326284) [`renderBar`](#u-f37da1c95c) [`renderList`](#u-f7c91a6918)<br>← [`createWarehouse`](#u-d0f3d452c5) |
| <a id="u-0fb1ecf4e8"></a>L101–111 | 函数 | ↳ `async submit(entries, button)` | 提交回收：按钮先停用，成功后关弹窗并提示张数和缘元，出错时放开按钮并交给 `onError`。 | → [`number`](#u-7c1a64d3d4)<br>← [`paint`](#u-8d867265d1) [`openStack`](#u-631d7b983f) |
| <a id="u-8ed016f880"></a>L104 | 回调 | 　↳ `entries.map(fn) callback({ item })` | （内联小回调） |  |
| <a id="u-21c2a702be"></a>L114–140 | 函数 | ↳ `openTidy()` | 「整理重复」弹窗：只处理当前筛选出来的卡，列出每类星级回收几张、值多少，确认后才提交。特殊款式和大隐藏默认不动，可以勾选一起整理；只剩它们有重复时默认勾上。 | → [`filterShelf`](#u-e887e239c6) [`spareOf`](#u-3a3ee701f2) [`$`](#u-ed5fdfcaf8) [`paint`](#u-8d867265d1) |
| <a id="u-bb9ac6e203"></a>L116 | 回调 | 　↳ `spareOf(picked, { shown, special: true }).some(fn) callback({ card, finish })` | （内联小回调） |  |
| <a id="u-8d867265d1"></a>L121–138 | 函数 | 　↳ `paint()` | 按当前勾选重画弹窗内容并绑定按钮。 | → [`spareOf`](#u-3a3ee701f2) [`narrowed`](#u-3b4f157ff9) [`toneOf`](#u-660436fb32) [`labelOf`](#u-03dacb6f42) [`number`](#u-7c1a64d3d4) [`priceOf`](#u-c80c4afeff) …+1<br>← [`openTidy`](#u-21c2a702be) |
| <a id="u-89270c927f"></a>L123 | 回调 | 　　↳ `GROUPS.map(fn) callback(group)` | （内联小回调） |  |
| <a id="u-3265ba1ca4"></a>L123 | 回调 | 　　　↳ `spare.filter(fn) callback(entry)` | （与所在语句同范围，说明见其上级） |  |
| <a id="u-2358f68490"></a>L123 | 回调 | 　　↳ `GROUPS.map((group) => [group, spare.filter((entry) => entry…([, list])` | （内联小回调） |  |
| <a id="u-913d94e6a8"></a>L126 | 回调 | 　　↳ `rows.map(fn) callback([group, list])` | （内联小回调） |  |
| <a id="u-d809068ffd"></a>L133 | 回调 | 　　↳ `root.querySelector('[data-go]').addEventListener('click') c…(event)` | （内联小回调） |  |
| <a id="u-afa8f5c0fc"></a>L134–137 | 回调 | 　　↳ `root.querySelector('[data-special]')?.addEventListener('cha…(event)` | 勾选是否连特殊款式和大隐藏一起整理，然后重画。 |  |
| <a id="u-631d7b983f"></a>L143–171 | 函数 | ↳ `openStack(stack)` | 打开一摞的明细弹窗：每一张的钢印号、磨损、回收价，标出磨损最低和展示中的；可以只留磨损最低的，或点一张看 3D，看完回到明细。 | → [`spareOf`](#u-3a3ee701f2) [`wearGrade`](#u-417da3340b) [`number`](#u-7c1a64d3d4) [`nameOf`](#u-2a87ad2fd0) [`priceOf`](#u-c80c4afeff) [`$`](#u-ed5fdfcaf8) …+1<br>← [`open`](#u-52fa6cdea4) |
| <a id="u-68b0c21a7c"></a>L146–155 | 回调 | 　↳ `stack.map(fn) callback({ item }, index)` | 画明细里的一行。 |  |
| <a id="u-daf54eaaab"></a>L164 | 回调 | 　↳ `root.querySelector('[data-go]').addEventListener('click') c…(event)` | （内联小回调） |  |
| <a id="u-1c2d55e263"></a>L165–170 | 回调 | 　↳ `root.addEventListener('click') callback(event)` | 点明细里的一行：关掉弹窗打开检视器，关上检视器后再打开明细。 |  |
| <a id="u-c22026e0e0"></a>L169 | 回调 | 　　↳ `openCard(copy.dataset.copy) callback()` | （内联小回调） |  |
| <a id="u-52fa6cdea4"></a>L173–178 | 函数 | ↳ `open(tile)` | 点开一个格子：多张时打开明细，只有一张时直接打开检视器。 | → [`openStack`](#u-631d7b983f)<br>← [`createWarehouse`](#u-d0f3d452c5) |
| <a id="u-701e23e5ad"></a>L180–184 | 回调 | ↳ `refs.bar.addEventListener('click') callback(event)` | 点星级分类或同款叠放按钮。 |  |
| <a id="u-ca6f0c7c11"></a>L185–188 | 回调 | ↳ `refs.bar.addEventListener('change') callback(event)` | 改阶段、款式或排序的下拉框。 |  |
| <a id="u-a14c85c9f1"></a>L190–193 | 回调 | ↳ `refs.list.addEventListener('click') callback(event)` | 点仓库里的格子，按有几张打开明细或检视器。 |  |
| <a id="u-6cc4b22802"></a>L194–199 | 回调 | ↳ `refs.list.addEventListener('keydown') callback(event)` | 在格子上按回车或空格等于点击。 |  |

