# 交叉引用

按主题汇总的机械提取结果：每一行都带源码位置。

[← 返回索引首页](README.md)

## HTTP 路由

| 方法 | 路径 | 定义位置 | 处理中调用 | 前端调用点 |
|---|---|---|---|---|
| GET | `/api/duel/cards` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):42 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | — |
| POST | `/api/duel/home` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):43 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):51（api()） |
| POST | `/api/duel/deck` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):44 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):147（api()） |
| POST | `/api/duel/defense` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):45 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):262（api()） |
| POST | `/api/duel/arena` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):46 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):61（api()） |
| POST | `/api/duel/rank` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):47 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/rank.js`](03-frontend-js.md#f-4c0cbca9ca):36（api()） |
| POST | `/api/duel/claim` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):48 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):97（api()） |
| POST | `/api/duel/start` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):49 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):84（api()） |
| POST | `/api/duel/match` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):50 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):20（api()） |
| POST | `/api/duel/move` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):51 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):19（api()） |
| POST | `/api/duel/forfeit` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8):52 | [`warmUp`](02-backend.md#u-a2d4eb83fd) [`duelCall`](02-backend.md#u-97ef956395) | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):21（api()） |
| POST | `/api/expedition/state` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):19 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):27（api()） |
| POST | `/api/expedition/guide` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):20 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):18（api()） |
| POST | `/api/expedition/roster` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):21 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56):11（api()） |
| POST | `/api/expedition/preview` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):22 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):94（api()） |
| POST | `/api/expedition/start` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):23 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):43（api()） |
| POST | `/api/expedition/action` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):24 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):69（api()） |
| POST | `/api/expedition/rank` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):25 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):103（api()） |
| POST | `/api/expedition/codex` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):26 | [`call`](02-backend.md#u-601ee18652) | [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):84（api()） |
| POST | `/api/play_summary` | [`app/play/routes.js`](02-backend.md#f-d25a189084):39 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-db0b8d9eb8) [`playSummary`](02-backend.md#u-33c4db22be) | [`public/_v024/minigames/pass/home-play.js`](03-frontend-js.md#f-e0c1e64a67):34（api()） |
| GET | `/healthz` | [`app/server.js`](02-backend.md#f-75230ab44c):96 | — | — |
| POST | `/api/state` | [`app/server.js`](02-backend.md#f-75230ab44c):101 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`stateForSession`](02-backend.md#u-22b89fac6a) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1139（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1366（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1594（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1610（api()）<br>[`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):134（api()） |
| POST | `/api/guest` | [`app/server.js`](02-backend.md#f-75230ab44c):106 | [`checkRate`](02-backend.md#u-db0b8d9eb8) [`createGuest`](02-backend.md#u-ac08392931) [`setSessionCookie`](02-backend.md#u-2212628467) [`parseState`](02-backend.md#u-dd31a95096) [`publicState`](02-backend.md#u-081bed2479) [`applyDynamicState`](02-backend.md#u-7b55c6c3a8) [`nowSec`](02-backend.md#u-7ef54d3d0b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1246（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1269（api()） |
| POST | `/api/profile` | [`app/server.js`](02-backend.md#f-75230ab44c):119 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-db0b8d9eb8) [`saveProfile`](02-backend.md#u-e7cb676cc6) | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):154（api()） |
| GET | `/api/avatar/:token` | [`app/server.js`](02-backend.md#f-75230ab44c):124 | [`sendAvatar`](02-backend.md#u-c178273780) | — |
| POST | `/api/quotes` | [`app/server.js`](02-backend.md#f-75230ab44c):129 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) [`quoteKeysForSeries`](02-backend.md#u-5a298ca57c) [`nowSec`](02-backend.md#u-7ef54d3d0b) | — |
| GET | `/api/catalog` | [`app/server.js`](02-backend.md#f-75230ab44c):142 | [`getCatalogPayload`](02-backend.md#u-07c75f3369) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):321（fetch()） |
| GET | `/api/app_release` | [`app/server.js`](02-backend.md#f-75230ab44c):145 | [`releaseInfo`](02-backend.md#u-7ba1f01cee) | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):53（fetch()） |
| GET | `/api/app_download` | [`app/server.js`](02-backend.md#f-75230ab44c):146 | [`sendApk`](02-backend.md#u-94f33186a7) | — |
| POST | `/api/draw` | [`app/server.js`](02-backend.md#f-75230ab44c):148 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`draw`](02-backend.md#u-8ef6488261) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1387（api()） |
| POST | `/api/set_auto_sell` | [`app/server.js`](02-backend.md#f-75230ab44c):153 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setAutoSell`](02-backend.md#u-a99a05d5aa) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1505（api()） |
| POST | `/api/recycle` | [`app/server.js`](02-backend.md#f-75230ab44c):158 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`recycle`](02-backend.md#u-18f97aa3fd) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):779（api()） |
| POST | `/api/showcase` | [`app/server.js`](02-backend.md#f-75230ab44c):163 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setShowcase`](02-backend.md#u-0889fff0a8) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):888（api()） |
| GET | `/api/public_showcase/:player` | [`app/server.js`](02-backend.md#f-75230ab44c):168 | [`getPublicShowcase`](02-backend.md#u-5e4480a370) | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):44（fetch()） |
| POST | `/api/market_snapshot` | [`app/server.js`](02-backend.md#f-75230ab44c):171 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketSnapshot`](02-backend.md#u-ec307bbbea) | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):113（api()）<br>[`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):539（api()） |
| POST | `/api/market_open` | [`app/server.js`](02-backend.md#f-75230ab44c):176 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-db0b8d9eb8) [`openPosition`](02-backend.md#u-d351da34b9) | — |
| POST | `/api/market_spot` | [`app/server.js`](02-backend.md#f-75230ab44c):183 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-db0b8d9eb8) [`tradeSpot`](02-backend.md#u-fcb62c32c2) | — |
| POST | `/api/market_close` | [`app/server.js`](02-backend.md#f-75230ab44c):189 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`closePosition`](02-backend.md#u-f2f544da16) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):696（api()） |
| POST | `/api/market_protect` | [`app/server.js`](02-backend.md#f-75230ab44c):194 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-db0b8d9eb8) [`protectPosition`](02-backend.md#u-96cafb58a8) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):718（api()） |
| POST | `/api/market_rank` | [`app/server.js`](02-backend.md#f-75230ab44c):200 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketRank`](02-backend.md#u-68c256220a) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):567（api()） |
| POST | `/api/farm/state` | [`app/server.js`](02-backend.md#f-75230ab44c):211 | [`farmCall`](02-backend.md#u-b96db7125f) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):273（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):517（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):708（api()） |
| POST | `/api/farm/action` | [`app/server.js`](02-backend.md#f-75230ab44c):212 | [`farmCall`](02-backend.md#u-b96db7125f) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):317（api()） |
| POST | `/api/farm/social` | [`app/server.js`](02-backend.md#f-75230ab44c):213 | [`farmCall`](02-backend.md#u-b96db7125f) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):285（api()） |
| POST | `/api/farm/friend/request` | [`app/server.js`](02-backend.md#f-75230ab44c):214 | [`farmCall`](02-backend.md#u-b96db7125f) | — |
| POST | `/api/farm/friend/respond` | [`app/server.js`](02-backend.md#f-75230ab44c):215 | [`farmCall`](02-backend.md#u-b96db7125f) | — |
| POST | `/api/farm/friend/remove` | [`app/server.js`](02-backend.md#f-75230ab44c):216 | [`farmCall`](02-backend.md#u-b96db7125f) | — |
| POST | `/api/farm/visit` | [`app/server.js`](02-backend.md#f-75230ab44c):217 | [`farmCall`](02-backend.md#u-b96db7125f) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):418（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):442（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):535（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):718（api()） |
| POST | `/api/farm/steal` | [`app/server.js`](02-backend.md#f-75230ab44c):218 | [`farmCall`](02-backend.md#u-b96db7125f) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):434（api()） |
| POST | `/api/farm/inbox/read` | [`app/server.js`](02-backend.md#f-75230ab44c):219 | [`farmCall`](02-backend.md#u-b96db7125f) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):296（api()） |
| POST | `/api/welfare` | [`app/server.js`](02-backend.md#f-75230ab44c):227 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`welfareStatus`](02-backend.md#u-1a04e2d46b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1021（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):102（api()） |
| POST | `/api/welfare_checkin` | [`app/server.js`](02-backend.md#f-75230ab44c):232 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimCheckin`](02-backend.md#u-57bf8f416d) | — |
| POST | `/api/welfare_relief` | [`app/server.js`](02-backend.md#f-75230ab44c):237 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimRelief`](02-backend.md#u-4ee4f4afe7) | — |
| POST | `/api/session` | [`app/server.js`](02-backend.md#f-75230ab44c):245 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) [`checkPlayerHeader`](02-backend.md#u-16cbbbcbb3) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1903（api()） |
| POST | `/api/login` | [`app/server.js`](02-backend.md#f-75230ab44c):263 | [`checkRate`](02-backend.md#u-db0b8d9eb8) [`login`](02-backend.md#u-f53ca726ec) [`setSessionCookie`](02-backend.md#u-2212628467) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1243（api()） |
| POST | `/api/register` | [`app/server.js`](02-backend.md#f-75230ab44c):271 | [`checkRate`](02-backend.md#u-db0b8d9eb8) [`requireSession`](02-backend.md#u-c8483a0a2f) [`registerAccount`](02-backend.md#u-effdcde5fb) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1248（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1593（api()） |
| POST | `/api/delete_guest` | [`app/server.js`](02-backend.md#f-75230ab44c):278 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`deleteGuestAccount`](02-backend.md#u-e75bc83637) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1311（api()） |
| POST | `/api/logout` | [`app/server.js`](02-backend.md#f-75230ab44c):285 | [`logout`](02-backend.md#u-431889965b) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1334（api()） |
| POST | `/api/reset_password` | [`app/server.js`](02-backend.md#f-75230ab44c):291 | [`checkRate`](02-backend.md#u-db0b8d9eb8) [`resetPassword`](02-backend.md#u-a4d1f9b498) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1203（api()） |
| POST | `/api/broadcasts` | [`app/server.js`](02-backend.md#f-75230ab44c):299 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`broadcastsResponse`](02-backend.md#u-b79418cefd) | — |
| POST | `/api/system_stock` | [`app/server.js`](02-backend.md#f-75230ab44c):304 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`systemStockResponse`](02-backend.md#u-343a7e7631) | — |
| POST | `/api/app_portfolio_pulse` | [`app/server.js`](02-backend.md#f-75230ab44c):309 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`portfolioPulseResponse`](02-backend.md#u-323449d142) | — |
| POST | `/api/serial_lookup` | [`app/server.js`](02-backend.md#f-75230ab44c):314 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`serialLookupResponse`](02-backend.md#u-15c6cc2fa5) | — |
| POST | `/api/lungmen` | [`app/server.js`](02-backend.md#f-75230ab44c):321 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) | — |
| POST | `/api/:action` | [`app/server.js`](02-backend.md#f-75230ab44c):331 | [`HttpError`](02-backend.md#u-3d8d4af116) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1003（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):134（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):289（fetch()） |

> 运行时实际注册的路由表与上表逐条一致（见 [完整性证据](EVIDENCE.md) 的 C3）。GET 路由另由 Fastify 自动补出同路径的 HEAD。

## 前端发起的请求

| 位置 | 所在函数 | 方式 | 请求 | 命中的路由 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):779 | [`warehouseDeps.recycle`](03-frontend-js.md#u-0b0a159791) | api() | `recycle` | `POST /api/recycle` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):888 | [`saveShowcase`](03-frontend-js.md#u-77bd610dea) | api() | `showcase` | `POST /api/showcase` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1003 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-9c46d9c30c) | api() | `welfare_${button.dataset.welfare}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1021 | [`openWelfare`](03-frontend-js.md#u-4b2d87cfee) | api() | `welfare` | `POST /api/welfare` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1139 | [`loadSession`](03-frontend-js.md#u-9cd6608e1b) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1203 | [`form.addEventListener('submit') callback`](03-frontend-js.md#u-a8ca01e62e) | api() | `reset_password` | `POST /api/reset_password` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1243 | [`submitAuth`](03-frontend-js.md#u-bbbd3ed538) | api() | `login` | `POST /api/login` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1246 | [`submitAuth`](03-frontend-js.md#u-bbbd3ed538) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1248 | [`submitAuth`](03-frontend-js.md#u-bbbd3ed538) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1269 | [`enterGuest`](03-frontend-js.md#u-d68a8e914d) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1311 | [`confirm.addEventListener('click') callb…`](03-frontend-js.md#u-6fb8c02f18) | api() | `delete_guest` | `POST /api/delete_guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1334 | [`logout`](03-frontend-js.md#u-808e0bce51) | api() | `logout` | `POST /api/logout` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1366 | [`refreshState`](03-frontend-js.md#u-4aa4daa378) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1387 | [`performDraw`](03-frontend-js.md#u-bce94988f7) | api() | `draw` | `POST /api/draw` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1505 | [`body.querySelector('#asSave').addEventL…`](03-frontend-js.md#u-8c44b9f40f) | api() | `set_auto_sell` | `POST /api/set_auto_sell` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1593 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-62837579eb) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1594 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-62837579eb) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1610 | [`maybeReloadAfterError`](03-frontend-js.md#u-5eb8ef97b1) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1903 | [`boot`](03-frontend-js.md#u-fd743ea647) | api() | `session` | `POST /api/session` `POST /api/:action` |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):61 | [`loadOffers`](03-frontend-js.md#u-29922b769d) | api() | `duel/arena` | `POST /api/duel/arena` |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):97 | [`run(button) callback`](03-frontend-js.md#u-211d29100b) | api() | `duel/claim` | `POST /api/duel/claim` |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):51 | [`loadHome`](03-frontend-js.md#u-ec1fe7f0cc) | api() | `duel/home` | `POST /api/duel/home` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):147 | [`save`](03-frontend-js.md#u-763c7fee70) | api() | `duel/deck` | `POST /api/duel/deck` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):262 | [`deckPage.actions.guard`](03-frontend-js.md#u-66ed47436d) | api() | `duel/defense` | `POST /api/duel/defense` |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):19 | [`serverDriver.move`](03-frontend-js.md#u-672c57e901) | api() | `duel/move` | `POST /api/duel/move` |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):20 | [`serverDriver.current`](03-frontend-js.md#u-5268a9599b) | api() | `duel/match` | `POST /api/duel/match` |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):21 | [`serverDriver.forfeit`](03-frontend-js.md#u-f2d124b761) | api() | `duel/forfeit` | `POST /api/duel/forfeit` |
| [`public/_v024/minigames/pass/duel/js/rank.js`](03-frontend-js.md#f-4c0cbca9ca):36 | [`load`](03-frontend-js.md#u-51cc79727a) | api() | `duel/rank` | `POST /api/duel/rank` |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):84 | [`run(button) callback`](03-frontend-js.md#u-59bbd11733) | api() | `duel/start` | `POST /api/duel/start` |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):84 | [`guard(null) callback`](03-frontend-js.md#u-1b92f4b987) | api() | `expedition/codex` | `POST /api/expedition/codex` |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):103 | [`guard(null) callback`](03-frontend-js.md#u-0c6d81fde3) | api() | `expedition/rank` | `POST /api/expedition/rank` |
| [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56):11 | [`getRoster`](03-frontend-js.md#u-f32adf3dc5) | api() | `expedition/roster` | `POST /api/expedition/roster` |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):94 | [`refresh`](03-frontend-js.md#u-8a07f86e68) | api() | `expedition/preview` | `POST /api/expedition/preview` |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):18 | [`getGuide`](03-frontend-js.md#u-4e8ccdd847) | api() | `expedition/guide` | `POST /api/expedition/guide` |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):27 | [`loadState`](03-frontend-js.md#u-6790104b5f) | api() | `expedition/state` | `POST /api/expedition/state` |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):43 | [`startRun`](03-frontend-js.md#u-5ceab8e32c) | api() | `expedition/start` | `POST /api/expedition/start` |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):69 | [`act`](03-frontend-js.md#u-72739bbdeb) | api() | `expedition/action` | `POST /api/expedition/action` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):273 | [`refreshState`](03-frontend-js.md#u-8ce4ae3285) | api() | `farm/state` | `POST /api/farm/state` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):285 | [`loadSocial`](03-frontend-js.md#u-ce828c7d66) | api() | `farm/social` | `POST /api/farm/social` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):296 | [`openInbox`](03-frontend-js.md#u-73206125cd) | api() | `farm/inbox/read` | `POST /api/farm/inbox/read` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):317 | [`runServerAction`](03-frontend-js.md#u-f25140fed2) | api() | `farm/action` | `POST /api/farm/action` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):405 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | api() | `path` | （动态路径） |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):418 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):434 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | api() | `farm/steal` | `POST /api/farm/steal` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):442 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):517 | [`poll`](03-frontend-js.md#u-bcceb60018) | api() | `farm/state` | `POST /api/farm/state` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):535 | [`poll`](03-frontend-js.md#u-bcceb60018) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):708 | [`start`](03-frontend-js.md#u-aad4fc61c1) | api() | `farm/state` | `POST /api/farm/state` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):718 | [`start`](03-frontend-js.md#u-aad4fc61c1) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/home-play.js`](03-frontend-js.md#f-e0c1e64a67):34 | [`refresh`](03-frontend-js.md#u-82ecea334d) | api() | `play_summary` | `POST /api/play_summary` `POST /api/:action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):102 | [`loadWelfare`](03-frontend-js.md#u-cb978c40b4) | api() | `welfare` | `POST /api/welfare` `POST /api/:action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):113 | [`loadMarket`](03-frontend-js.md#u-0e0f12d66a) | api() | `market_snapshot` | `POST /api/market_snapshot` `POST /api/:action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):134 | [`claim`](03-frontend-js.md#u-b5112ea135) | api() | `welfare_${button.dataset.claim}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):539 | [`load`](03-frontend-js.md#u-f1d664cf7d) | api() | `market_snapshot` | `POST /api/market_snapshot` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):567 | [`loadRank`](03-frontend-js.md#u-3e6580471f) | api() | `market_rank` | `POST /api/market_rank` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):656 | [`placeOrder`](03-frontend-js.md#u-b4ce2edc72) | api() | `path` | （动态路径） |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):696 | [`closeOrder`](03-frontend-js.md#u-536fdbc3af) | api() | `market_close` | `POST /api/market_close` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):718 | [`$('#marketProtect').addEventListener('s…`](03-frontend-js.md#u-a9d5821526) | api() | `market_protect` | `POST /api/market_protect` `POST /api/:action` |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):134 | [`if (!host)`](03-frontend-js.md#u-1b3be48cea) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):154 | [`$('form').addEventListener('submit') ca…`](03-frontend-js.md#u-6ce49aa640) | api() | `profile` | `POST /api/profile` `POST /api/:action` |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):46 | [`fetchMacro`](02-backend.md#u-68c5fdf878) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):7 | [`response`](06-design-code.md#u-9397e82dd6) | fetch() | `${apiBase}/api/catalog` | （动态路径） |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):17 | [`worker`](06-design-code.md#u-0809bf5097) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):12 | [`ok`](06-design-code.md#u-f23298283a) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):13 | [`ok`](06-design-code.md#u-1cc7f3ada3) | fetch() | `url` | （动态路径） |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):36 | [`addressOf`](06-design-code.md#u-ec89059149) | fetch() | `` ${WIKI}${encodeURIComponent(`文件:${place.slice(5)…} `` | （动态路径） |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):46 | [`take`](06-design-code.md#u-8d7854f560) | fetch() | `await addressOf(name)` | （动态路径） |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):68 | [`for (… of Object.entries(SETS[asked.get…`](06-design-code.md#u-b84c2bbd6e) | fetch() | `/save?name=${name}` | （动态路径） |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):73 | [`fetch('/done')`](06-design-code.md#u-2d08a79f1d) | fetch() | `/done` | （动态路径） |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):18 | [`get`](06-design-code.md#u-7fdd115897) | fetch() | `url` | （动态路径） |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):70 | [`draw`](06-design-code.md#u-6956cf5ba7) | fetch() | `/save?name=${encodeURIComponent(job.out)}&root=${1024 - box[0]},${1700 - box[1]}` | （动态路径） |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):74 | [`jobs`](06-design-code.md#u-af56b66ee0) | fetch() | `/jobs` | （动态路径） |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):80 | [`fetch('/done')`](06-design-code.md#u-e088780ff2) | fetch() | `/done` | （动态路径） |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):289 | [`api`](03-frontend-js.md#u-aed439d6f5) | fetch() | `./api/${path}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):321 | [`loadCatalog`](03-frontend-js.md#u-63c3d5b2f4) | fetch() | `./api/catalog` | `GET /api/catalog` |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):25 | [`fetchBlob`](03-frontend-js.md#u-204edeb9ee) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):28 | [`read`](03-frontend-js.md#u-3d8b29e59f) | fetch() | `../api/${path}` | （动态路径） |
| [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f):177 | [`loadModel`](03-frontend-js.md#u-665b0be51e) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):114 | [`api`](03-frontend-js.md#u-31ef95269d) | fetch() | `'../api/' + path` | （动态路径） |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):70 | [`load`](03-frontend-js.md#u-8d0a19be60) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):147 | [`grab`](03-frontend-js.md#u-8fe1f5e154) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):52 | [`send`](03-frontend-js.md#u-3b6ea0545b) | fetch() | `` new URL(`../api/${path}`, import.meta.url) `` | （动态路径） |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):44 | [`load`](03-frontend-js.md#u-3649b6879f) | fetch() | `./api/public_showcase/${encodeURIComponent(player)}` | `GET /api/public_showcase/:player` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):53 | [`loadRelease`](03-frontend-js.md#u-3e14ac4343) | fetch() | `./api/app_release` | `GET /api/app_release` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):62 | [`pageOutdated`](03-frontend-js.md#u-52bf2b0379) | fetch() | `./` | （动态路径） |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):45 | [`startServer`](10-deploy-meta.md#u-07e7e7a902) | fetch() | `http://127.0.0.1:${port}/healthz` | （动态路径） |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):74 | [`post`](10-deploy-meta.md#u-fdb6f470b1) | fetch() | `http://127.0.0.1:${port}/api/${url}` | （动态路径） |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):40 | [`openPage`](10-deploy-meta.md#u-8c343bad1b) | fetch() | `http://127.0.0.1:${port}/json/list` | （动态路径） |

## 服务端钩子与进程事件

| 位置 | 调用 | 参数 |
|---|---|---|
| [`app/server.js`](02-backend.md#f-75230ab44c):67 | `app.removeAllContentTypeParsers` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):68 | `app.addContentTypeParser` | `'application/json'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):81 | `app.addHook` | `'onSend'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):336 | `app.setNotFoundHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):340 | `app.setErrorHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):365 | `app.close` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):382 | `app.listen` | `{ host: config.host, port: config.port }` |
| [`app/server.js`](02-backend.md#f-75230ab44c):375 | `process.on` | `'SIGINT'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):376 | `process.on` | `'SIGTERM'` |

## 环境变量

| 变量 | .env.example | 代码读取位置 | 其它文件提及 |
|---|---|---|---|
| `ANDROID_HOME` | **未列出** | build.mjs:28 |  |
| `ARK_ART_HOST` | **未列出** | **代码未读取** | `README.md` `design/card3d-all/make-figure.py` |
| `ARK_BODY_LIMIT` | **未列出** | config.js:41 |  |
| `ARK_BROWSER` | **未列出** | browser.mjs:11 |  |
| `ARK_COOKIE_NAME` | **未列出** | config.js:31 |  |
| `ARK_DAILY_RESET_HOUR` | `4`（L7） | config.js:47 | `README.md` `deploy/bootstrap.sh` |
| `ARK_DATA_DIR` | **未列出** | config.js:5 |  |
| `ARK_DB_PATH` | `/opt/ark-game/data/ark-game.sqlite`（L5） | config.js:37 dev.js:30 dev.js:72 account.test.mjs:12 duel-lab.mjs:7 expedition-api.test.mjs:9 expedition-save.test.mjs:9 expedition-upgrade.test.mjs:9 farm-engine.test.mjs:14 farm.test.mjs:12 market.test.mjs:11 play.test.mjs:11 recycle.test.mjs:11 upgrade.test.mjs:15 | `deploy/bootstrap.sh` `sql/README.md` |
| `ARK_DEV_HOST` | **未列出** | dev.js:93 | `README.md` |
| `ARK_DEV_PORT` | **未列出** | dev.js:93 | `README.md` |
| `ARK_FX_BASE_URL` | **未列出** | config.js:51 | `README.md` |
| `ARK_FX_ENABLED` | `true`（L17） | config.js:50 account.test.mjs:13 duel-lab.mjs:8 market.test.mjs:12 recycle.test.mjs:12 | `README.md` |
| `ARK_GUEST_RATE_LIMIT` | **未列出** | config.js:45 |  |
| `ARK_HOST` | `127.0.0.1`（L3） | config.js:29 dev.js:32 | `deploy/bootstrap.sh` |
| `ARK_KEYSTORE_PASSWORD` | **未列出** | build.mjs:20 | `README.md` |
| `ARK_LOG_LEVEL` | `info`（L8） | config.js:42 dev.js:31 | `deploy/bootstrap.sh` |
| `ARK_LOGIN_RATE_LIMIT` | **未列出** | config.js:43 |  |
| `ARK_LOGIN_RATE_WINDOW_SEC` | **未列出** | config.js:44 |  |
| `ARK_MARKET_ENABLED` | `true`（L14） | config.js:48 | `README.md` |
| `ARK_MARKET_POOL` | `50000`（L15） | market.test.mjs:13 config.js:49 | `README.md` |
| `ARK_PASS_API_BASE` | **未列出** | build-cards.mjs:6 | `README.md` |
| `ARK_PASS_PUBLIC_BASE` | **未列出** | resolve-art.mjs:8 | `README.md` |
| `ARK_PORT` | `3010`（L4） | config.js:30 | `README.md` `deploy/bootstrap.sh` |
| `ARK_PORTRAIT_HOST` | **未列出** | **代码未读取** | `design/bust/align.py` |
| `ARK_RECOVERY_TTL_HOURS` | **未列出** | config.js:46 |  |
| `ARK_RELEASE_DIR` | **未列出** | config.js:38 release.test.mjs:13 | `README.md` |
| `ARK_SESSION_DAYS` | `30`（L6） | config.js:32 config.js:33 | `deploy/bootstrap.sh` |
| `ARK_TRUST_PROXY` | `1`（L12） | config.js:25 | `README.md` `deploy/ark-game.nginx.conf` `deploy/bootstrap.sh` |
| `NODE_ENV` | `production`（L18） | config.js:28 | `deploy/bootstrap.sh` |
| `RENDER_HTML` | **未列出** | render-cards-fast.mjs:11 render-cards-print.mjs:11 render-cards-skip.mjs:11 render-cards.mjs:10 |  |
| `START_ISSUE` | **未列出** | render-cards-fast.mjs:9 render-cards-print.mjs:9 render-cards-skip.mjs:9 render-cards.mjs:9 |  |
| `WORKERS` | **未列出** | render-cards-fast.mjs:10 render-cards-print.mjs:10 render-cards-skip.mjs:10 |  |

## 数据库

### 表 ↔ 定义 ↔ 使用

| 表 | 定义于 | SQL 使用点（动词@位置） |
|---|---|---|
| `accounts` | 001_init.sql:5（5 列） sqlite-schema.sql:4（5 列） | SELECT@admin.js:23 SELECT@admin.js:78 SELECT@auth.js:73 SELECT@auth.js:246 SELECT@auth.js:297 INSERT@auth.js:303 SELECT@auth.js:368 UPDATE@auth.js:381 SELECT@auth.js:394 INSERT@expedition-api.test.mjs:245 SELECT@upgrade.test.mjs:53 INSERT@upgrade.test.mjs:59 |
| `avatars` | sqlite-schema.sql:54（3 列） | DELETE@profile.js:103 INSERT@profile.js:105 SELECT@profile.js:121 |
| `device_perks` | sqlite-schema.sql:44（4 列） | SELECT@auth.js:215 INSERT@auth.js:218 INSERT@welfare.js:61 |
| `duel_matches` | sqlite-schema.sql:322（8 列） | SELECT@play.js:242 SELECT@store.js:64 INSERT@store.js:79 SELECT@duel-lab.mjs:45 UPDATE@duel-lab.mjs:56 SELECT@duel-play.test.mjs:170 SELECT@duel-play.test.mjs:227 UPDATE@duel-play.test.mjs:250 |
| `duel_players` | sqlite-schema.sql:302（15 列） | SELECT@arena.js:27 SELECT@arena.js:48 UPDATE@arena.js:130 SELECT@arena.js:159 SELECT@arena.js:169 SELECT@play.js:242 UPDATE@store.js:12 INSERT@store.js:38 SELECT@store.js:41 UPDATE@store.js:47 SELECT@duel-arena.test.mjs:24 UPDATE@duel-arena.test.mjs:25 UPDATE@duel-arena.test.mjs:168 UPDATE@duel-arena.test.mjs:179 UPDATE@duel-arena.test.mjs:230 UPDATE@duel-arena.test.mjs:248 UPDATE@duel-play.test.mjs:60 UPDATE@duel-play.test.mjs:166 SELECT@duel-play.test.mjs:226 SELECT@duel-play.test.mjs:236 INSERT@play.test.mjs:99 |
| `expedition_progress` | sqlite-schema.sql:335（10 列） | SELECT@store.js:46 INSERT@store.js:120 UPDATE@store.js:147 SELECT@store.js:192 SELECT@store.js:197 INSERT@play.test.mjs:100 |
| `expedition_runs` | sqlite-schema.sql:349（9 列） | SELECT@store.js:33 SELECT@store.js:41 INSERT@store.js:88 SELECT@expedition-api.test.mjs:45 UPDATE@expedition-api.test.mjs:48 SELECT@expedition-save.test.mjs:25 UPDATE@expedition-save.test.mjs:27 |
| `follows` | sqlite-schema.sql:115（3 列） | INSERT@upgrade.test.mjs:23 |
| `friend_requests` | sqlite-schema.sql:136（4 列） | SELECT@farm.js:369 SELECT@farm.js:375 DELETE@farm.js:385 INSERT@farm.js:422 UPDATE@farm.js:438 DELETE@farm.js:451 INSERT@farm.test.mjs:118 DROP@upgrade.test.mjs:21 SELECT@upgrade.test.mjs:36 DELETE@upgrade.test.mjs:40 SELECT@upgrade.test.mjs:45 |
| `friends` | sqlite-schema.sql:126（3 列） | SELECT@farm.js:360 SELECT@farm.js:375 INSERT@farm.js:384 DELETE@farm.js:450 DROP@upgrade.test.mjs:21 SELECT@upgrade.test.mjs:35 DELETE@upgrade.test.mjs:39 SELECT@upgrade.test.mjs:44 |
| `guest_devices` | 003_device_guest.sql:9（4 列） sqlite-schema.sql:36（4 列） | SELECT@auth.js:101 INSERT@auth.js:110 SELECT@auth.js:116 SELECT@auth.js:188 UPDATE@auth.js:200 DELETE@auth.js:211 INSERT@auth.js:225 DELETE@auth.js:321 DELETE@auth.js:345 |
| `idempotency` | 001_init.sql:60（7 列） sqlite-schema.sql:73（7 列） | DELETE@auth.js:344 SELECT@idempotent.js:22 INSERT@idempotent.js:45 DELETE@maintenance.js:16 INSERT@upgrade.test.mjs:51 SELECT@upgrade.test.mjs:57 |
| `market_candles` | sqlite-schema.sql:166（8 列） | INSERT@market.js:157 DELETE@market.js:236 UPDATE@market.js:473 DELETE@market.js:487 SELECT@market.js:837 SELECT@market.js:851 |
| `market_feed` | sqlite-schema.sql:261（7 列） | INSERT@market.js:173 UPDATE@market.js:479 DELETE@market.js:489 SELECT@market.js:881 SELECT@market.js:882 |
| `market_holdings` | sqlite-schema.sql:218（5 列） | SELECT@market.js:118 DELETE@market.js:406 UPDATE@market.js:409 INSERT@market.js:427 SELECT@market.js:434 SELECT@market.js:440 SELECT@market.js:454 UPDATE@market.js:478 SELECT@market.js:722 SELECT@market.js:738 SELECT@market.js:877 SELECT@market.js:969 SELECT@welfare.js:25 SELECT@market.test.mjs:44 UPDATE@market.test.mjs:265 |
| `market_meta` | sqlite-schema.sql:271（2 列） | INSERT@market.js:152 SELECT@market.js:242 |
| `market_pool` | sqlite-schema.sql:178（8 列） | SELECT@market.js:88 UPDATE@market.js:94 INSERT@market.js:228 SELECT@market.js:884 SELECT@market.js:967 SELECT@welfare.js:19 UPDATE@welfare.js:78 SELECT@market.test.mjs:34 SELECT@market.test.mjs:42 UPDATE@market.test.mjs:279 SELECT@market.test.mjs:282 SELECT@market.test.mjs:284 SELECT@market.test.mjs:290 SELECT@market.test.mjs:298 |
| `market_positions` | sqlite-schema.sql:189（22 列） | SELECT@market.js:117 UPDATE@market.js:342 SELECT@market.js:357 UPDATE@market.js:368 SELECT@market.js:454 UPDATE@market.js:475 DELETE@market.js:490 SELECT@market.js:599 SELECT@market.js:610 INSERT@market.js:633 SELECT@market.js:643 UPDATE@market.js:654 UPDATE@market.js:669 SELECT@market.js:737 SELECT@market.js:875 SELECT@market.js:876 SELECT@market.js:968 SELECT@welfare.js:25 SELECT@market.test.mjs:43 SELECT@market.test.mjs:202 UPDATE@market.test.mjs:264 |
| `market_spot_orders` | sqlite-schema.sql:227（14 列） | SELECT@market.js:119 SELECT@market.js:418 UPDATE@market.js:420 INSERT@market.js:446 DELETE@market.js:491 SELECT@market.js:692 SELECT@market.js:700 INSERT@market.js:726 SELECT@market.js:739 SELECT@market.js:878 SELECT@market.js:879 SELECT@welfare.js:25 SELECT@market.test.mjs:45 |
| `market_symbols` | sqlite-schema.sql:159（4 列） | INSERT@market.js:164 SELECT@market.js:231 SELECT@market.test.mjs:55 UPDATE@market.test.mjs:58 SELECT@market.test.mjs:260 UPDATE@market.test.mjs:263 |
| `market_traders` | sqlite-schema.sql:248（10 列） | INSERT@market.js:146 SELECT@market.js:147 UPDATE@market.js:313 SELECT@market.js:880 SELECT@market.js:949 SELECT@market.test.mjs:35 SELECT@market.test.mjs:220 SELECT@market.test.mjs:243 |
| `n` | **无建表语句** | WITH@account.test.mjs:224 |
| `pass_counters` | 002_draw.sql:9（2 列） sqlite-schema.sql:97（2 列） | INSERT@draw.js:185 SELECT@draw.js:186 UPDATE@draw.js:188 |
| `pass_serials` | 002_draw.sql:3（2 列） sqlite-schema.sql:85（2 列） | CREATE@account.test.mjs:268 INSERT@account.test.mjs:269 UPDATE@account.test.mjs:273 |
| `pass_stamps` | sqlite-schema.sql:91（2 列） | INSERT@draw.js:194 WITH@account.test.mjs:224 SELECT@account.test.mjs:226 SELECT@account.test.mjs:233 SELECT@account.test.mjs:271 |
| `play_rewards` | sqlite-schema.sql:289（6 列） | DELETE@maintenance.js:17 SELECT@rewards.js:19 INSERT@rewards.js:41 DELETE@duel-arena.test.mjs:20 DELETE@play.test.mjs:78 INSERT@play.test.mjs:82 |
| `players` | 001_init.sql:15（6 列） sqlite-schema.sql:12（6 列） | DELETE@admin.js:59 SELECT@admin.js:78 SELECT@auth.js:73 SELECT@auth.js:188 INSERT@auth.js:221 SELECT@auth.js:260 SELECT@auth.js:290 UPDATE@auth.js:313 SELECT@auth.js:332 DELETE@auth.js:347 DELETE@auth.js:384 SELECT@draw.js:329 UPDATE@draw.js:349 SELECT@decks.js:8 SELECT@play.js:242 SELECT@store.js:27 SELECT@farm.js:192 UPDATE@farm.js:210 SELECT@idempotent.js:15 UPDATE@idempotent.js:41 UPDATE@market.js:127 SELECT@market.js:138 SELECT@market.js:393 SELECT@market.js:885 SELECT@market.js:949 UPDATE@rewards.js:48 SELECT@rewards.js:61 SELECT@profile.js:50 SELECT@profile.js:98 UPDATE@profile.js:108 SELECT@showcase.js:83 UPDATE@showcase.js:100 SELECT@showcase.js:111 SELECT@welfare.js:25 UPDATE@welfare.js:51 SELECT@account.test.mjs:36 UPDATE@account.test.mjs:37 UPDATE@account.test.mjs:178 UPDATE@account.test.mjs:219 SELECT@account.test.mjs:220 SELECT@account.test.mjs:248 SELECT@account.test.mjs:257 DELETE@duel-arena.test.mjs:19 DELETE@duel-arena.test.mjs:122 UPDATE@duel-arena.test.mjs:231 UPDATE@duel-arena.test.mjs:232 UPDATE@duel-arena.test.mjs:269 INSERT@duel-lab.mjs:28 SELECT@duel-lab.mjs:33 UPDATE@duel-play.test.mjs:156 DELETE@duel-play.test.mjs:225 INSERT@expedition-api.test.mjs:34 SELECT@expedition-api.test.mjs:37 UPDATE@expedition-api.test.mjs:101 UPDATE@expedition-api.test.mjs:247 INSERT@expedition-save.test.mjs:32 SELECT@farm.test.mjs:29 INSERT@farm.test.mjs:36 UPDATE@farm.test.mjs:43 SELECT@market.test.mjs:31 SELECT@market.test.mjs:36 INSERT@market.test.mjs:69 SELECT@market.test.mjs:223 INSERT@market.test.mjs:295 SELECT@recycle.test.mjs:75 UPDATE@recycle.test.mjs:76 UPDATE@recycle.test.mjs:85 INSERT@upgrade.test.mjs:22 SELECT@upgrade.test.mjs:55 SELECT@upgrade.test.mjs:63 |
| `READY` | **无建表语句** | UPDATE@update.js:116 |
| `recovery_codes` | 001_init.sql:44（7 列） sqlite-schema.sql:60（7 列） | UPDATE@admin.js:70 SELECT@auth.js:372 UPDATE@auth.js:382 UPDATE@auth.js:403 INSERT@auth.js:407 DELETE@maintenance.js:15 INSERT@upgrade.test.mjs:60 SELECT@upgrade.test.mjs:62 |
| `schema_migrations` | 001_init.sql:72（2 列） sqlite-schema.sql:102（2 列） | DROP@upgrade.test.mjs:21 |
| `sessions` | 001_init.sql:28（8 列） sqlite-schema.sql:21（9 列） | DELETE@admin.js:59 SELECT@auth.js:73 UPDATE@auth.js:125 INSERT@auth.js:155 DELETE@auth.js:268 UPDATE@auth.js:317 DELETE@auth.js:346 DELETE@auth.js:355 DELETE@auth.js:384 DELETE@maintenance.js:14 INSERT@expedition-api.test.mjs:250 INSERT@upgrade.test.mjs:50 SELECT@upgrade.test.mjs:56 |

### 代码中的全部 SQL 语句

| 位置 | 所在函数 | 动词 | 表 | 语句 |
|---|---|---|---|---|
| [`app/admin.js`](02-backend.md#f-fefad14ecf):23 | [`findAccount`](02-backend.md#u-89fcf03381) | SELECT | `accounts` | `SELECT id, email FROM accounts WHERE email = ? LIMIT 1` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):59 | [`try`](02-backend.md#u-64e9367b24) | DELETE | `sessions` `players` | `DELETE FROM sessions WHERE player_id IN (SELECT player_id FROM players WHERE account_id = ?)` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):70 | [`try`](02-backend.md#u-64e9367b24) | UPDATE | `recovery_codes` | `UPDATE recovery_codes SET used_at = ? WHERE account_id = ? AND used_at IS NULL` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):78 | [`try`](02-backend.md#u-64e9367b24) | SELECT | `accounts` `players` | `SELECT a.id AS account_id, a.email, a.created_at, p.player_id, p.version, p.updated_at FROM accounts a LEFT JOIN players p ON p.account_id = a.id ORDER BY a.id DESC LIMIT 100` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):73 | [`sessionByToken`](02-backend.md#u-f9bdcb70cb) | SELECT | `sessions` `players` `accounts` | `SELECT s.token_hash, s.player_id, s.expires_at, s.device_hash, p.state_json, p.version, p.account_id, a.email FROM sessions s JOIN players p ON p.player_id = s.player_id LEFT JOIN accounts a ON a.id …` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):101 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | SELECT | `guest_devices` | `SELECT player_id FROM guest_devices WHERE device_hash = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):110 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | INSERT | `guest_devices` | `INSERT INTO guest_devices (device_hash, player_id) VALUES (?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):116 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | SELECT | `guest_devices` | `SELECT player_id FROM guest_devices WHERE device_hash = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):125 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) | UPDATE | `sessions` | `UPDATE sessions SET device_hash = ? WHERE token_hash = ? AND device_hash IS NULL` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):155 | [`createSession`](02-backend.md#u-c28c16e364) | INSERT | `sessions` | `INSERT INTO sessions (token_hash, player_id, account_id, device_hash, expires_at, last_seen, ip, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):188 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | SELECT | `guest_devices` `players` | `SELECT g.player_id, p.account_id, p.state_json FROM guest_devices g JOIN players p ON p.player_id = g.player_id WHERE g.device_hash = ? FOR UPDATE` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):200 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | UPDATE | `guest_devices` | `UPDATE guest_devices SET last_seen_at = NOW() WHERE device_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):211 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | DELETE | `guest_devices` | `DELETE FROM guest_devices WHERE device_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):215 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | SELECT | `device_perks` | `SELECT checkin_day, relief_week FROM device_perks WHERE device_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):218 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | INSERT | `device_perks` | `INSERT INTO device_perks (device_hash) VALUES (?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):221 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | INSERT | `players` | `INSERT INTO players (player_id, state_json, version) VALUES (?, ?, 1)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):225 | [`withTransaction(fn) callback`](02-backend.md#u-b20e942f47) | INSERT | `guest_devices` | `INSERT INTO guest_devices (device_hash, player_id) VALUES (?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):246 | [`login`](02-backend.md#u-f53ca726ec) | SELECT | `accounts` | `SELECT id, email, password_hash FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):260 | [`login`](02-backend.md#u-f53ca726ec) | SELECT | `players` | `SELECT player_id FROM players WHERE account_id = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):268 | [`withTransaction(fn) callback`](02-backend.md#u-862d836b5e) | DELETE | `sessions` | `DELETE FROM sessions WHERE token_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):290 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | SELECT | `players` | `SELECT player_id, account_id FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):297 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | SELECT | `accounts` | `SELECT id FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):303 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | INSERT | `accounts` | `INSERT INTO accounts (email, password_hash) VALUES (?, ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):313 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | UPDATE | `players` | `UPDATE players SET account_id = ? WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):317 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | UPDATE | `sessions` | `UPDATE sessions SET account_id = ? WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):321 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | DELETE | `guest_devices` | `DELETE FROM guest_devices WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):332 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | SELECT | `players` | `SELECT account_id FROM players WHERE player_id = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):344 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `idempotency` | `DELETE FROM idempotency WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):345 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `guest_devices` | `DELETE FROM guest_devices WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):346 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `sessions` | `DELETE FROM sessions WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):347 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | DELETE | `players` | `DELETE FROM players WHERE player_id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):355 | [`logout`](02-backend.md#u-431889965b) | DELETE | `sessions` | `DELETE FROM sessions WHERE token_hash = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):368 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | SELECT | `accounts` | `SELECT id, email FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):372 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | SELECT | `recovery_codes` | `SELECT id FROM recovery_codes WHERE account_id = ? AND code_hash = ? AND used_at IS NULL AND expires_at > ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):381 | [`withTransaction(fn) callback`](02-backend.md#u-59be6fc09d) | UPDATE | `accounts` | `UPDATE accounts SET password_hash = ? WHERE id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):382 | [`withTransaction(fn) callback`](02-backend.md#u-59be6fc09d) | UPDATE | `recovery_codes` | `UPDATE recovery_codes SET used_at = ? WHERE id = ?` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):384 | [`withTransaction(fn) callback`](02-backend.md#u-59be6fc09d) | DELETE | `sessions` `players` | `DELETE FROM sessions WHERE player_id IN (SELECT player_id FROM players WHERE account_id = ?)` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):394 | [`issueRecoveryCode`](02-backend.md#u-c4b14c6ac0) | SELECT | `accounts` | `SELECT id, email FROM accounts WHERE email = ? LIMIT 1` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):403 | [`withTransaction(fn) callback`](02-backend.md#u-d428d20b53) | UPDATE | `recovery_codes` | `UPDATE recovery_codes SET used_at = ? WHERE account_id = ? AND used_at IS NULL` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):407 | [`withTransaction(fn) callback`](02-backend.md#u-d428d20b53) | INSERT | `recovery_codes` | `INSERT INTO recovery_codes (account_id, code_hash, expires_at, used_at, created_at, created_by) VALUES (?, ?, ?, NULL, NOW(), ?)` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):37 | [`adaptSql`](02-backend.md#u-452ee5ee12) | INSERT |  | `INSERT OR IGNORE INTO` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):74 | [`enqueue(fn) callback`](02-backend.md#u-bcd7e7a9d6) | BEGIN |  | `BEGIN IMMEDIATE` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):80 | [`enqueue(fn) callback`](02-backend.md#u-bcd7e7a9d6) | COMMIT |  | `COMMIT` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):83 | [`enqueue(fn) callback`](02-backend.md#u-bcd7e7a9d6) | ROLLBACK |  | `ROLLBACK` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):185 | [`allocateInstanceIds`](02-backend.md#u-cd217ae452) | INSERT | `pass_counters` | `INSERT IGNORE INTO pass_counters (name, value) VALUES ('instance', 0)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):186 | [`allocateInstanceIds`](02-backend.md#u-cd217ae452) | SELECT | `pass_counters` | `SELECT value FROM pass_counters WHERE name = 'instance' FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):188 | [`allocateInstanceIds`](02-backend.md#u-cd217ae452) | UPDATE | `pass_counters` | `UPDATE pass_counters SET value = value + ? WHERE name = 'instance'` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):194 | [`claimSerial`](02-backend.md#u-8240f70eaa) | INSERT | `pass_stamps` | `INSERT IGNORE INTO pass_stamps (card_key, serial) VALUES (?, ?)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):329 | [`withTransaction(fn) callback`](02-backend.md#u-b9826160f6) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):349 | [`withTransaction(fn) callback`](02-backend.md#u-b9826160f6) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):27 | [`drawOffers`](02-backend.md#u-a27f9a514c) | SELECT | `duel_players` | `SELECT player_id FROM duel_players WHERE defense IS NOT NULL AND player_id <> ? ORDER BY ABS(points - ?) LIMIT 60` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):48 | [`rivalOf`](02-backend.md#u-673d6dbadd) | SELECT | `duel_players` | `SELECT points, json_extract(decks_json, '$[' \|\| defense \|\| ']') AS deck FROM duel_players WHERE player_id = ? AND defense IS NOT NULL` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):130 | [`settleArena`](02-backend.md#u-91b25b25e8) | UPDATE | `duel_players` | `UPDATE duel_players SET points = MAX(0, points + ?), ${column} = ${column} + 1 WHERE player_id = ?` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):159 | [`arenaStanding`](02-backend.md#u-9298ade2d5) | SELECT | `duel_players` | `SELECT COUNT(*) AS count FROM duel_players WHERE season_games > 0 AND (points > ? OR (points = ? AND (season_wins > ? OR (season_wins = ? AND player_id < ?))))` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):169 | [`arenaRank`](02-backend.md#u-a6fbf61e0b) | SELECT | `duel_players` | `SELECT player_id, points, season_wins AS wins, season_games AS games FROM duel_players WHERE season_games > 0 ORDER BY points DESC, season_wins DESC, player_id LIMIT ?` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):8 | [`holdings`](02-backend.md#u-c1b3a66f62) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):242 | [`withTransaction(fn) callback`](02-backend.md#u-d7f5295e71) | SELECT | `players` `duel_players` `duel_matches` | `SELECT d.keepers_json, d.season, d.season_games, d.last_season, m.active, json_extract(m.state_json, '$.created_at') AS opened FROM players p LEFT JOIN duel_players d ON d.player_id = p.player_id LEF…` |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):12 | [`rollSeason`](02-backend.md#u-4428b4ec28) | UPDATE | `duel_players` | `UPDATE duel_players SET last_season = CASE WHEN season_games > 0 THEN season ELSE last_season END, last_points = CASE WHEN season_games > 0 THEN points ELSE last_points END, points = CAST(? + CAST((p…` |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):38 | [`loadPlayer`](02-backend.md#u-dbad5bb69a) | INSERT | `duel_players` | `INSERT OR IGNORE INTO duel_players (player_id, points, season) VALUES (?, ?, ?)` |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):41 | [`loadPlayer`](02-backend.md#u-dbad5bb69a) | SELECT | `duel_players` | `SELECT * FROM duel_players WHERE player_id = ?` |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):47 | [`savePlayer`](02-backend.md#u-c25ec00482) | UPDATE | `duel_players` | `UPDATE duel_players SET decks_json = ?, defense = ?, points = ?, season_games = ?, season_wins = ?, last_season = ?, last_points = ?, keepers_json = ?, arena_json = ?, wins = ?, losses = ? WHERE play…` |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):64 | [`loadMatch`](02-backend.md#u-297d066c85) | SELECT | `duel_matches` | `SELECT * FROM duel_matches WHERE player_id = ?` |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):79 | [`saveMatch`](02-backend.md#u-7e409ef72f) | INSERT | `duel_matches` | `INSERT INTO duel_matches (player_id, match_id, request_id, request_hash, active, state_json, last_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (player_id) DO UPDATE SET match_id = ex…` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):27 | [`loadState`](02-backend.md#u-fc7f2cf22f) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):33 | [`loadRow`](02-backend.md#u-09f6331cea) | SELECT | `expedition_runs` | `SELECT * FROM expedition_runs WHERE player_id = ?` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):41 | [`hasOldRun`](02-backend.md#u-b0fe15fec8) | SELECT | `expedition_runs` | `SELECT over, json_extract(state_json, '$.v') AS v FROM expedition_runs WHERE player_id = ?` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):46 | [`loadProgress`](02-backend.md#u-0835e2e2f3) | SELECT | `expedition_progress` | `SELECT * FROM expedition_progress WHERE player_id = ?` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):88 | [`saveRow`](02-backend.md#u-e7c7cb4311) | INSERT | `expedition_runs` | `INSERT INTO expedition_runs (player_id, run_id, request_id, step, over, state_json, request_hash, response_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (player_id) DO UPDATE SET r…` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):120 | [`withTransaction(fn) callback`](02-backend.md#u-367a1e6a9e) | INSERT | `expedition_progress` | `INSERT INTO expedition_progress (player_id, runs, stats_json) VALUES (?, 1, ?) ON CONFLICT (player_id) DO UPDATE SET runs = runs + 1, stats_json = excluded.stats_json` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):147 | [`settleRun`](02-backend.md#u-6086a76c9f) | UPDATE | `expedition_progress` | `UPDATE expedition_progress SET depth = ?, wins = wins + ?, best_score = MAX(best_score, ?), stats_json = ?, week = ?, week_score = ?, week_depth = ?, week_at = CASE WHEN ? THEN ? ELSE week_at END WHE…` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):192 | [`withTransaction(fn) callback`](02-backend.md#u-0dd07bc947) | SELECT | `expedition_progress` | `SELECT player_id, week_score, week_depth FROM expedition_progress WHERE week = ? AND week_score > 0 ORDER BY week_score DESC, week_at, player_id LIMIT ${RANK_SIZE}` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):197 | [`withTransaction(fn) callback`](02-backend.md#u-0dd07bc947) | SELECT | `expedition_progress` | `SELECT e.player_id, e.week_score, e.week_depth, (SELECT COUNT(*) FROM expedition_progress o WHERE o.week = e.week AND (o.week_score > e.week_score OR (o.week_score = e.week_score AND (o.week_at, o.pl…` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):192 | [`load`](02-backend.md#u-f55bd1dad9) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):210 | [`save`](02-backend.md#u-9c4b7a4684) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):360 | [`areFriends`](02-backend.md#u-bb06dc9e60) | SELECT | `friends` | `SELECT 1 FROM friends WHERE player_a = ? AND player_b = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):369 | [`requestStatus`](02-backend.md#u-947aa31b16) | SELECT | `friend_requests` | `SELECT status FROM friend_requests WHERE from_id = ? AND to_id = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):375 | [`requireRoom`](02-backend.md#u-ba65bca6cc) | SELECT | `friends` `friend_requests` | `SELECT (SELECT COUNT(*) FROM friends WHERE player_a = ? OR player_b = ?) + (SELECT COUNT(*) FROM friend_requests WHERE from_id = ? AND status = 'pending') AS total` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):384 | [`befriend`](02-backend.md#u-e88df8a52b) | INSERT | `friends` | `INSERT OR IGNORE INTO friends (player_a, player_b) VALUES (?, ?)` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):385 | [`befriend`](02-backend.md#u-e88df8a52b) | DELETE | `friend_requests` | `DELETE FROM friend_requests WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):390 | [`people`](02-backend.md#u-b19b2652f7) | SELECT |  | `SELECT p.player_id AS id, ${profileColumns('p')} FROM ${sql}` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):422 | [`withTransaction(fn) callback`](02-backend.md#u-ae7c89193b) | INSERT | `friend_requests` | `INSERT OR REPLACE INTO friend_requests (from_id, to_id, status) VALUES (?, ?, 'pending')` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):438 | [`withTransaction(fn) callback`](02-backend.md#u-c0c3163222) | UPDATE | `friend_requests` | `UPDATE friend_requests SET status = 'rejected' WHERE from_id = ? AND to_id = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):450 | [`withTransaction(fn) callback`](02-backend.md#u-5a3209c3cd) | DELETE | `friends` | `DELETE FROM friends WHERE player_a = ? AND player_b = ?` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):451 | [`withTransaction(fn) callback`](02-backend.md#u-5a3209c3cd) | DELETE | `friend_requests` | `DELETE FROM friend_requests WHERE from_id = ? AND to_id = ? AND status = 'pending'` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):15 | [`withTransaction(fn) callback`](02-backend.md#u-e707af26b2) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):22 | [`withTransaction(fn) callback`](02-backend.md#u-e707af26b2) | SELECT | `idempotency` | `SELECT request_hash, response_json FROM idempotency WHERE player_id = ? AND request_id = ? LIMIT 1` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):41 | [`withTransaction(fn) callback`](02-backend.md#u-e707af26b2) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):45 | [`withTransaction(fn) callback`](02-backend.md#u-e707af26b2) | INSERT | `idempotency` | `INSERT INTO idempotency (player_id, request_id, action, request_hash, status, response_json) VALUES (?, ?, ?, ?, 'done', ?)` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):14 | [`runMaintenance`](02-backend.md#u-28387ee79e) | DELETE | `sessions` | `DELETE FROM sessions WHERE expires_at <= ?` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):15 | [`runMaintenance`](02-backend.md#u-28387ee79e) | DELETE | `recovery_codes` | `DELETE FROM recovery_codes WHERE used_at IS NOT NULL OR expires_at <= ?` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):16 | [`runMaintenance`](02-backend.md#u-28387ee79e) | DELETE | `idempotency` | `DELETE FROM idempotency WHERE created_at < datetime(?, 'unixepoch', '-7 days')` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):17 | [`runMaintenance`](02-backend.md#u-28387ee79e) | DELETE | `play_rewards` | `DELETE FROM play_rewards WHERE period <> 'once' AND updated_at < ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):88 | [`loadPool`](02-backend.md#u-3d0b3a6019) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):94 | [`savePool`](02-backend.md#u-538f1777b4) | UPDATE | `market_pool` | `UPDATE market_pool SET balance = ?, escrow = ?, reserved = ?, burned = ?, welfare = ? WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):117 | [`lockedReserve`](02-backend.md#u-b12cf41790) | SELECT | `market_positions` | `SELECT COALESCE(SUM(reserve), 0) AS total FROM market_positions WHERE status IN ('pending', 'open') ${own}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):118 | [`lockedReserve`](02-backend.md#u-b12cf41790) | SELECT | `market_holdings` | `SELECT COALESCE(SUM(cost), 0) AS total FROM market_holdings WHERE 1 = 1 ${own}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):119 | [`lockedReserve`](02-backend.md#u-b12cf41790) | SELECT | `market_spot_orders` | `SELECT COALESCE(SUM(amount), 0) AS total FROM market_spot_orders WHERE status = 'pending' AND action = 'buy' ${own}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):127 | [`addBalance`](02-backend.md#u-1686b14def) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER)), version = version + 1 WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):138 | [`readBalance`](02-backend.md#u-8e3ec56312) | SELECT | `players` | `SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):146 | [`loadTrader`](02-backend.md#u-55f5523c34) | INSERT | `market_traders` | `INSERT OR IGNORE INTO market_traders (player_id) VALUES (?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):147 | [`loadTrader`](02-backend.md#u-55f5523c34) | SELECT | `market_traders` | `SELECT * FROM market_traders WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):152 | [`saveMeta`](02-backend.md#u-0dffee392a) | INSERT | `market_meta` | `INSERT OR REPLACE INTO market_meta (name, value) VALUES (?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):157 | [`saveCandle`](02-backend.md#u-5d33b688c0) | INSERT | `market_candles` | `INSERT OR REPLACE INTO market_candles (code, tf, t, o, h, l, c, v) VALUES (?, ?, ?, ?, ?, ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):164 | [`saveSymbol`](02-backend.md#u-a7cdb13f08) | INSERT | `market_symbols` | `INSERT OR REPLACE INTO market_symbols (code, price, state_json, updated_at) VALUES (?, ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):173 | [`addFeed`](02-backend.md#u-9994312a85) | INSERT | `market_feed` | `INSERT INTO market_feed (t, kind, code, tone, text, price) VALUES (?, ?, ?, ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):228 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | INSERT | `market_pool` | `INSERT OR IGNORE INTO market_pool (id, seed, balance, escrow, reserved, burned) VALUES (1, ?, ?, 0, 0, 0)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):231 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | SELECT | `market_symbols` | `SELECT code, state_json FROM market_symbols` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):236 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | DELETE | `market_candles` | `DELETE FROM market_candles` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):242 | [`withTransaction(fn) callback`](02-backend.md#u-a83e1d3fea) | SELECT | `market_meta` | `SELECT name, value FROM market_meta` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):313 | [`payOut`](02-backend.md#u-e899dd5b05) | UPDATE | `market_traders` | `UPDATE market_traders SET realized = ?, dust = ?, peak = ?, trades = ?, wins = ?, liquidations = ?, week = ?, week_pnl = ?, week_trades = ? WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):342 | [`settle`](02-backend.md#u-756b2647ac) | UPDATE | `market_positions` | `UPDATE market_positions SET status = 'closed', exit_price = ?, reason = ?, payout = ?, closed_at = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):357 | [`processPositions`](02-backend.md#u-f0e7e42518) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE status IN ('pending', 'open') ORDER BY id` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):368 | [`processPositions`](02-backend.md#u-f0e7e42518) | UPDATE | `market_positions` | `UPDATE market_positions SET status = 'open', entry = ?, open_tick = ?, opened_at = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):393 | [`nameOf`](02-backend.md#u-4a6c293a87) | SELECT | `players` | `SELECT ${profileColumns('p')} FROM players p WHERE p.player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):406 | [`sellHolding`](02-backend.md#u-795068ec94) | DELETE | `market_holdings` | `DELETE FROM market_holdings WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):409 | [`sellHolding`](02-backend.md#u-795068ec94) | UPDATE | `market_holdings` | `UPDATE market_holdings SET shares = ?, cost = ? WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):418 | [`processSpot`](02-backend.md#u-b1a13bb030) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE status = 'pending' ORDER BY id` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):420 | [`finish`](02-backend.md#u-6aa00386bd) | UPDATE | `market_spot_orders` | `UPDATE market_spot_orders SET status = 'done', price = ?, cost = ?, payout = ?, reason = ?, done_at = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):427 | [`processSpot`](02-backend.md#u-b1a13bb030) | INSERT | `market_holdings` | `INSERT INTO market_holdings (player_id, code, shares, cost, opened_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (player_id, code) DO UPDATE SET shares = shares + excluded.shares, cost = cost + excluded.cost` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):434 | [`processSpot`](02-backend.md#u-b1a13bb030) | SELECT | `market_holdings` | `SELECT * FROM market_holdings WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):440 | [`processSpot`](02-backend.md#u-b1a13bb030) | SELECT | `market_holdings` | `SELECT * FROM market_holdings` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):446 | [`processSpot`](02-backend.md#u-b1a13bb030) | INSERT | `market_spot_orders` | `INSERT INTO market_spot_orders (player_id, request_id, code, action, amount, fee_rate, status, created_at, price, cost, payout, reason, done_at) VALUES (?, ?, ?, 'sell', 100, 0, 'done', ?, ?, ?, ?, '…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):454 | [`CROWD_SQL`](02-backend.md#u-57d684e2db) | SELECT | `market_positions` `market_holdings` | `SELECT code, SUM(long) AS long, SUM(short) AS short FROM ( SELECT code, CASE WHEN side > 0 THEN margin ELSE 0 END AS long, CASE WHEN side < 0 THEN margin ELSE 0 END AS short FROM market_positions WHE…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):473 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_candles` | `UPDATE market_candles SET o = o * ?, h = h * ?, l = l * ?, c = c * ? WHERE code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):475 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_positions` | `UPDATE market_positions SET entry = entry * ?, tp = tp * ?, sl = sl * ? WHERE code = ? AND status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):478 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_holdings` | `UPDATE market_holdings SET shares = shares / ? WHERE code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):479 | [`splitIfNeeded`](02-backend.md#u-628de5f66d) | UPDATE | `market_feed` | `UPDATE market_feed SET price = price * ? WHERE code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):487 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_candles` | `DELETE FROM market_candles WHERE tf = ? AND t < ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):489 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_feed` | `DELETE FROM market_feed WHERE id <= (SELECT MAX(id) FROM market_feed) - 400` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):490 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_positions` | `DELETE FROM market_positions WHERE status = 'closed' AND closed_at < ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):491 | [`prune`](02-backend.md#u-01ccb23d2b) | DELETE | `market_spot_orders` | `DELETE FROM market_spot_orders WHERE status = 'done' AND done_at < ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):599 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE player_id = ? AND request_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):610 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | SELECT | `market_positions` | `SELECT COUNT(*) AS count FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):633 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | INSERT | `market_positions` | `INSERT INTO market_positions (player_id, request_id, code, side, margin, leverage, reserve, fee_rate, cut_rate, status, tp, sl, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):643 | [`ownActivePosition`](02-backend.md#u-222f671abb) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE id = ? AND player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):654 | [`withTransaction(fn) callback`](02-backend.md#u-75818426f6) | UPDATE | `market_positions` | `UPDATE market_positions SET close_req = 1 WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):669 | [`withTransaction(fn) callback`](02-backend.md#u-222002b26c) | UPDATE | `market_positions` | `UPDATE market_positions SET tp = ?, sl = ? WHERE id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):692 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE player_id = ? AND request_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):700 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | SELECT | `market_spot_orders` | `SELECT id FROM market_spot_orders WHERE player_id = ? AND code = ? AND status = 'pending'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):722 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | SELECT | `market_holdings` | `SELECT code FROM market_holdings WHERE player_id = ? AND code = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):726 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | INSERT | `market_spot_orders` | `INSERT INTO market_spot_orders (player_id, request_id, code, action, amount, fee_rate, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):737 | [`forfeitPositions`](02-backend.md#u-9fd9d277f7) | SELECT | `market_positions` | `SELECT COALESCE(SUM(margin), 0) AS total FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):738 | [`forfeitPositions`](02-backend.md#u-9fd9d277f7) | SELECT | `market_holdings` | `SELECT COALESCE(SUM(cost), 0) AS total FROM market_holdings WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):739 | [`forfeitPositions`](02-backend.md#u-9fd9d277f7) | SELECT | `market_spot_orders` | `SELECT COALESCE(SUM(amount), 0) AS total FROM market_spot_orders WHERE player_id = ? AND status = 'pending' AND action = 'buy'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):837 | [`marketBars`](02-backend.md#u-0a050d4552) | SELECT | `market_candles` | `SELECT t, o, h, l, c, v FROM market_candles WHERE code = ? AND tf = ? AND t >= ? ORDER BY t DESC LIMIT ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):851 | [`marketTrends`](02-backend.md#u-e1e2c18d3a) | SELECT | `market_candles` | `SELECT code, c FROM market_candles WHERE code IN (${codes.map(() => '?').join(',')}) AND tf = 300 AND t >= ? ORDER BY code, t` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):875 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE player_id = ? AND status IN ('pending', 'open') ORDER BY id DESC` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):876 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_positions` | `SELECT * FROM market_positions WHERE player_id = ? AND status = 'closed' ORDER BY closed_at DESC, id DESC LIMIT 20` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):877 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_holdings` | `SELECT * FROM market_holdings WHERE player_id = ? ORDER BY opened_at DESC` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):878 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE player_id = ? AND status = 'pending' ORDER BY id DESC` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):879 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_spot_orders` | `SELECT * FROM market_spot_orders WHERE player_id = ? AND status = 'done' AND payout IS NOT NULL ORDER BY id DESC LIMIT 20` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):880 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_traders` | `SELECT * FROM market_traders WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):881 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_feed` | `SELECT id, t, kind, code AS symbol, tone, text FROM market_feed ORDER BY id DESC LIMIT 80` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):882 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_feed` | `SELECT t, tone, text, price FROM market_feed WHERE code = ? AND kind = 'review' ORDER BY id DESC LIMIT 30` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):884 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):885 | [`marketSnapshot`](02-backend.md#u-ec307bbbea) | SELECT | `players` | `SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):949 | [`marketRank`](02-backend.md#u-68c256220a) | SELECT | `market_traders` `players` | `SELECT t.player_id, t.week_pnl, t.week_trades, ${profileColumns('p')} FROM market_traders t JOIN players p ON p.player_id = t.player_id` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):967 | [`marketStatus`](02-backend.md#u-875c363df1) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):968 | [`marketStatus`](02-backend.md#u-875c363df1) | SELECT | `market_positions` | `SELECT COUNT(*) AS count FROM market_positions WHERE status IN ('pending', 'open')` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):969 | [`marketStatus`](02-backend.md#u-875c363df1) | SELECT | `market_holdings` | `SELECT COUNT(*) AS count FROM market_holdings` |
| [`app/play/rewards.js`](02-backend.md#f-64c2f9da22):19 | [`rewardUsed`](02-backend.md#u-e41f0b8cfb) | SELECT | `play_rewards` | `SELECT count, coins FROM play_rewards WHERE mode = ? AND period = ? AND owner IN (${owners.map(() => '?').join(', ')})` |
| [`app/play/rewards.js`](02-backend.md#f-64c2f9da22):41 | [`payReward`](02-backend.md#u-b80d19140c) | INSERT | `play_rewards` | `INSERT INTO play_rewards (owner, mode, period, count, coins, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (owner, mode, period) DO UPDATE SET count = excluded.count, coins = excluded.coins, upda…` |
| [`app/play/rewards.js`](02-backend.md#f-64c2f9da22):48 | [`payReward`](02-backend.md#u-b80d19140c) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER)), version = version + 1 WHERE player_id = ?` |
| [`app/play/rewards.js`](02-backend.md#f-64c2f9da22):61 | [`balanceOf`](02-backend.md#u-5189604ee6) | SELECT | `players` | `SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):40 | [`profilesOf`](02-backend.md#u-2f851023d3) | PRAGMA |  | `PRAGMA data_version` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):50 | [`profilesOf`](02-backend.md#u-2f851023d3) | SELECT | `players` | `SELECT p.player_id, ${profileColumns('p')} FROM players p WHERE p.player_id IN (${missing.map(() => '?').join(', ')})` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):98 | [`withTransaction(fn) callback`](02-backend.md#u-216434777c) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):103 | [`withTransaction(fn) callback`](02-backend.md#u-216434777c) | DELETE | `avatars` | `DELETE FROM avatars WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):105 | [`withTransaction(fn) callback`](02-backend.md#u-216434777c) | INSERT | `avatars` | `INSERT INTO avatars (player_id, token, data) VALUES (?, ?, ?)` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):108 | [`withTransaction(fn) callback`](02-backend.md#u-216434777c) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.profile', json(?)), version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):121 | [`sendAvatar`](02-backend.md#u-c178273780) | SELECT | `avatars` | `SELECT data FROM avatars WHERE token = ?` |
| [`app/server.js`](02-backend.md#f-75230ab44c):379 | [`try`](02-backend.md#u-67edfbbb55) | SELECT |  | `SELECT 1` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):83 | [`withTransaction(fn) callback`](02-backend.md#u-03093de4eb) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1 FOR UPDATE` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):100 | [`withTransaction(fn) callback`](02-backend.md#u-03093de4eb) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):111 | [`getPublicShowcase`](02-backend.md#u-5e4480a370) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):19 | [`readBonus`](02-backend.md#u-223513a468) | SELECT | `market_pool` | `SELECT welfare FROM market_pool WHERE id = 1` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):25 | [`readStatus`](02-backend.md#u-5c1d544ef5) | SELECT | `market_positions` `market_holdings` `market_spot_orders` `players` | `SELECT json_extract(state_json, '$.balance') AS balance, json_extract(state_json, '$.checkin_day') AS checkin_day, json_extract(state_json, '$.relief_week') AS relief_week, EXISTS (SELECT 1 FROM mark…` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):51 | [`grant`](02-backend.md#u-1c82b5e86b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER), '$.${field}', ?), version = version + 1 WHERE player_id = ?` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):61 | [`grant`](02-backend.md#u-1c82b5e86b) | INSERT | `device_perks` | `INSERT INTO device_perks (device_hash, ${field}) VALUES (?, ?) ON CONFLICT (device_hash) DO UPDATE SET ${field} = excluded.${field}` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):78 | [`withTransaction(fn) callback`](02-backend.md#u-1d10eadd36) | UPDATE | `market_pool` | `UPDATE market_pool SET welfare = welfare - ?, welfare_paid = welfare_paid + ? WHERE id = 1` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):116 | [`promptPage`](03-frontend-js.md#u-b8e08be3d8) | UPDATE | `READY` | `UPDATE READY` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):36 | [`stateOf`](10-deploy-meta.md#u-5e081a4dd1) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):37 | [`setBalance`](10-deploy-meta.md#u-9361e6517b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', ?) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):178 | [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖…`](10-deploy-meta.md#u-9e8ae3916b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):219 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):220 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):224 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | WITH | `n` `pass_stamps` | `WITH RECURSIVE n(v) AS (SELECT 100 UNION ALL SELECT v + 1 FROM n WHERE v < 8999) INSERT OR IGNORE INTO pass_stamps SELECT json_each.value, v FROM n, json_each(?)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):226 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | SELECT | `pass_stamps` | `SELECT COUNT(*) AS n FROM pass_stamps` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):233 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | SELECT | `pass_stamps` | `SELECT COUNT(*) AS n FROM pass_stamps` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):248 | [`test('手动发卡：可以发 0000，同一款的同一个号只能发一次') cal…`](10-deploy-meta.md#u-05a50895da) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):257 | [`test('手动发卡：可以发 0000，同一款的同一个号只能发一次') cal…`](10-deploy-meta.md#u-05a50895da) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):268 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-3842c85263) | CREATE | `pass_serials` | `CREATE TABLE pass_serials (card_key TEXT NOT NULL PRIMARY KEY, last_serial INTEGER NOT NULL)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):269 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-3842c85263) | INSERT | `pass_serials` | `INSERT INTO pass_serials VALUES ('a:1', 3), ('b:1', 1), ('c:1', 0)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):271 | [`stamps`](10-deploy-meta.md#u-578af411fb) | SELECT | `pass_stamps` | `SELECT card_key \|\| '#' \|\| serial AS s FROM pass_stamps ORDER BY 1` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):273 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-3842c85263) | UPDATE | `pass_serials` | `UPDATE pass_serials SET last_serial = 9 WHERE card_key = 'b:1'` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):19 | [`beforeEach(fn) callback`](10-deploy-meta.md#u-a5fbde9ae7) | DELETE | `players` | `DELETE FROM players` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):20 | [`beforeEach(fn) callback`](10-deploy-meta.md#u-a5fbde9ae7) | DELETE | `play_rewards` | `DELETE FROM play_rewards` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):24 | [`pointsOf`](10-deploy-meta.md#u-16c45e9447) | SELECT | `duel_players` | `SELECT points FROM duel_players WHERE player_id = ?` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):25 | [`setPoints`](10-deploy-meta.md#u-d024152491) | UPDATE | `duel_players` | `UPDATE duel_players SET points = ? WHERE player_id = ?` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):122 | [`test('对手撤了守阵或注销后换一批；开打以后不受影响') callback`](10-deploy-meta.md#u-ef611368cf) | DELETE | `players` | `DELETE FROM players WHERE player_id = 'RI-DEF'` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):168 | [`test('赛季奖励没领就开打，会先自动发；隔几周再来也还在；同一设备只发一次…`](10-deploy-meta.md#u-a09a5de602) | UPDATE | `duel_players` | `UPDATE duel_players SET last_season = '2027-02-01', last_points = 1400 WHERE player_id = 'RI-ALT'` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):179 | [`test('榜单：只列打过的，前 50 加自己的名次') callback`](10-deploy-meta.md#u-40d7fbf025) | UPDATE | `duel_players` | `UPDATE duel_players SET points = ?, season_games = 1 WHERE player_id = ?` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):230 | [`test('大厅不读别人的存档；换对手和榜单热了以后也不读') callback`](10-deploy-meta.md#u-db85249831) | UPDATE | `duel_players` | `UPDATE duel_players SET season_games = 1 WHERE player_id LIKE 'RI-D%'` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):231 | [`breakSaves`](10-deploy-meta.md#u-cd39889ce9) | UPDATE | `players` | `UPDATE players SET state_json = 'x' \|\| state_json WHERE player_id LIKE 'RI-D%'` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):232 | [`mend`](10-deploy-meta.md#u-20c43b6d91) | UPDATE | `players` | `UPDATE players SET state_json = substr(state_json, 2) WHERE player_id LIKE 'RI-D%'` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):248 | [`test('改昵称、运维在另一个进程清掉昵称、注销，榜单和对手马上跟着变') …`](10-deploy-meta.md#u-6dcd715eb7) | UPDATE | `duel_players` | `UPDATE duel_players SET season_games = 1 WHERE player_id = 'RI-FOE'` |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):269 | [`test('守阵里的牌没了：不标成借用，也不能拿来开局') callback`](10-deploy-meta.md#u-d0354b1f6c) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.instances', json('[]'))` |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):28 | [`addPlayer`](10-deploy-meta.md#u-7b26920f63) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):33 | [`balanceOf`](10-deploy-meta.md#u-c82fdd9cfe) | SELECT | `players` | `SELECT json_extract(state_json, '$.balance') AS balance FROM players WHERE player_id = ?` |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):45 | [`lastMove`](10-deploy-meta.md#u-96b3628242) | SELECT | `duel_matches` | `SELECT state_json FROM duel_matches WHERE player_id = ?` |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):56 | [`lastMove`](10-deploy-meta.md#u-96b3628242) | UPDATE | `duel_matches` | `UPDATE duel_matches SET state_json = ? WHERE player_id = ?` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):60 | [`test('事件：只照着事件一件件播，盘面和服务端给的完全一样') callb…`](10-deploy-meta.md#u-7921e747ed) | UPDATE | `duel_players` | `UPDATE duel_players SET keepers_json = ? WHERE player_id = ?` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):156 | [`test('开局核对卡：没有的不行；开局后卡没了照样下') callback`](10-deploy-meta.md#u-4bfb233f78) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.instances', json('[]')) WHERE player_id = 'RI-OWNER'` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):166 | [`test('暗手：对手盖着的牌打出来之前，任何返回里都没有') callback`](10-deploy-meta.md#u-9f880bd599) | UPDATE | `duel_players` | `UPDATE duel_players SET keepers_json = ? WHERE player_id = ?` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):170 | [`test('暗手：对手盖着的牌打出来之前，任何返回里都没有') callback`](10-deploy-meta.md#u-9f880bd599) | SELECT | `duel_matches` | `SELECT state_json FROM duel_matches WHERE player_id = ?` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):225 | [`test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能…`](10-deploy-meta.md#u-5509043dfe) | DELETE | `players` | `DELETE FROM players WHERE player_id = 'RI-TODAY'` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):226 | [`test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能…`](10-deploy-meta.md#u-5509043dfe) | SELECT | `duel_players` | `SELECT COUNT(*) AS n FROM duel_players WHERE player_id = 'RI-TODAY'` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):227 | [`test('今日对局：每天首胜 40；跨零点下完算原来那天；同一设备换存档不能…`](10-deploy-meta.md#u-5509043dfe) | SELECT | `duel_matches` | `SELECT COUNT(*) AS n FROM duel_matches WHERE player_id = 'RI-TODAY'` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):236 | [`test('一行字：没玩过不建存档，有残局时提醒') callback`](10-deploy-meta.md#u-4a27fbddbf) | SELECT | `duel_players` | `SELECT * FROM duel_players WHERE player_id = 'RI-LINE'` |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):250 | [`test('接着下的局带着原来那五张牌，打出去、被翻走都还在；旧局没有就是 n…`](10-deploy-meta.md#u-0b68799b32) | UPDATE | `duel_matches` | `UPDATE duel_matches SET state_json = json_remove(state_json, '$.deck') WHERE player_id = 'RI-DECK'` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):34 | [`addPlayer`](10-deploy-meta.md#u-78f0294d89) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):37 | [`balance`](10-deploy-meta.md#u-283f8ca9ab) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):45 | [`patchRun`](10-deploy-meta.md#u-d7e5b9b48b) | SELECT | `expedition_runs` | `SELECT state_json FROM expedition_runs WHERE player_id = ?` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):48 | [`patchRun`](10-deploy-meta.md#u-d7e5b9b48b) | UPDATE | `expedition_runs` | `UPDATE expedition_runs SET state_json = ? WHERE player_id = ?` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):101 | [`test('同一个开局请求重发，拿到的是同一局；卡被回收了也能接着打') ca…`](10-deploy-meta.md#u-6d546af6f9) | UPDATE | `players` | `UPDATE players SET state_json = ? WHERE player_id = ?` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):245 | [`test('路由都要登录，登录后能用') callback`](10-deploy-meta.md#u-feae22dc6e) | INSERT | `accounts` | `INSERT INTO accounts (email, password_hash) VALUES (?, ?)` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):247 | [`test('路由都要登录，登录后能用') callback`](10-deploy-meta.md#u-feae22dc6e) | UPDATE | `players` | `UPDATE players SET account_id = 1 WHERE player_id = ?` |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):250 | [`test('路由都要登录，登录后能用') callback`](10-deploy-meta.md#u-feae22dc6e) | INSERT | `sessions` | `INSERT INTO sessions (token_hash, player_id, account_id, expires_at, last_seen) VALUES (?, ?, 1, ?, ?)` |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):25 | [`patchRun`](10-deploy-meta.md#u-23cbf0bec9) | SELECT | `expedition_runs` | `SELECT state_json FROM expedition_runs WHERE player_id = ?` |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):27 | [`patchRun`](10-deploy-meta.md#u-23cbf0bec9) | UPDATE | `expedition_runs` | `UPDATE expedition_runs SET state_json = ? WHERE player_id = ?` |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):32 | [`test('开局 → 存盘 → 读回 → 接着打：每一步读回来的都和刚才返回的…`](10-deploy-meta.md#u-74be0bd916) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):24 | [`insert`](10-deploy-meta.md#u-6b2ca7c41a) | INSERT |  | `INSERT INTO ${table} (${Object.keys(row).join(', ')}) VALUES (${Object.keys(row).map(() => '?').join(',…})` |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):29 | [`stateOf`](10-deploy-meta.md#u-a0af9986ed) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):36 | [`addPlayer`](10-deploy-meta.md#u-22915a65f3) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):43 | [`patchFarm`](10-deploy-meta.md#u-05a7bfa42a) | UPDATE | `players` | `UPDATE players SET state_json = ? WHERE player_id = ?` |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):118 | [`test('好友和申请合计有上限') callback`](10-deploy-meta.md#u-fb2cab385e) | INSERT | `friend_requests` | `INSERT INTO friend_requests (from_id, to_id) VALUES (?, ?)` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):31 | [`balanceOf`](10-deploy-meta.md#u-2f8c2ddf87) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):34 | [`totalMilli`](10-deploy-meta.md#u-340cbf5221) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):35 | [`totalMilli`](10-deploy-meta.md#u-340cbf5221) | SELECT | `market_traders` | `SELECT COALESCE(SUM(dust), 0) AS dust FROM market_traders` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):36 | [`totalMilli`](10-deploy-meta.md#u-340cbf5221) | SELECT | `players` | `SELECT SUM(json_extract(state_json, '$.balance')) AS total FROM players` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):42 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):43 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_positions` | `SELECT COALESCE(SUM(margin), 0) * 1000 AS cost, COALESCE(SUM(reserve), 0) AS reserve FROM market_positions WHERE status IN ('pending', 'open')` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):44 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_holdings` | `SELECT COALESCE(SUM(cost), 0) AS cost FROM market_holdings` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):45 | [`assertLedger`](10-deploy-meta.md#u-e1632810fb) | SELECT | `market_spot_orders` | `SELECT COALESCE(SUM(amount), 0) * 1000 AS cost FROM market_spot_orders WHERE status = 'pending' AND action = 'buy'` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):55 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-cebfc3cb82) | SELECT | `market_symbols` | `SELECT state_json FROM market_symbols WHERE code = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):58 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-cebfc3cb82) | UPDATE | `market_symbols` | `UPDATE market_symbols SET state_json = ? WHERE code = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):69 | [`test('初始化：补历史 K 线，重复启动不重置行情') callback`](10-deploy-meta.md#u-449a579af5) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):202 | [`test('随机交易 6000 跳，账目始终守恒且池子付得起') callba…`](10-deploy-meta.md#u-49676dd2be) | SELECT | `market_positions` | `SELECT id, player_id FROM market_positions WHERE status = 'open' AND player_id <> ? ORDER BY id LIMIT 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):220 | [`test('随机交易 6000 跳，账目始终守恒且池子付得起') callba…`](10-deploy-meta.md#u-49676dd2be) | SELECT | `market_traders` | `SELECT * FROM market_traders WHERE trades > 5` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):223 | [`test('随机交易 6000 跳，账目始终守恒且池子付得起') callba…`](10-deploy-meta.md#u-49676dd2be) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):243 | [`test('注销游客时没收未了结保证金，账目不破') callback`](10-deploy-meta.md#u-5849fd80bf) | SELECT | `market_traders` | `SELECT dust FROM market_traders WHERE player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):260 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | SELECT | `market_symbols` | `SELECT state_json FROM market_symbols WHERE code = 'KARLAN'` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):263 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | UPDATE | `market_symbols` | `UPDATE market_symbols SET state_json = ? WHERE code = 'KARLAN'` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):264 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | UPDATE | `market_positions` | `UPDATE market_positions SET entry = ? WHERE id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):265 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-bc1f7b4b55) | UPDATE | `market_holdings` | `UPDATE market_holdings SET shares = cost / 1000.0 / ? WHERE code = 'KARLAN' AND player_id = ?` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):279 | [`withTransaction(fn) callback`](10-deploy-meta.md#u-aff53bde69) | UPDATE | `market_pool` | `UPDATE market_pool SET balance = seed + 10000000, burned = burned - 10000000 WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):282 | [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') c…`](10-deploy-meta.md#u-ef0e8b4817) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):284 | [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') c…`](10-deploy-meta.md#u-ef0e8b4817) | SELECT | `market_pool` | `SELECT * FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):290 | [`test('每周结算：超出初始资金的部分 80% 销毁，其余进返还基金') c…`](10-deploy-meta.md#u-ef0e8b4817) | SELECT | `market_pool` | `SELECT burned FROM market_pool WHERE id = 1` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):295 | [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人') c…`](10-deploy-meta.md#u-5812995092) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, ?)` |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):298 | [`test('签到每天一次，加成从返还基金出；低保只给破产且没有持仓的人') c…`](10-deploy-meta.md#u-5812995092) | SELECT | `market_pool` | `SELECT welfare FROM market_pool WHERE id = 1` |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):78 | [`test('清理：45 天前按天按周的次数删掉，只发一次的和近期的留着') c…`](10-deploy-meta.md#u-2c75cd9b96) | DELETE | `play_rewards` | `DELETE FROM play_rewards` |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):82 | [`add`](10-deploy-meta.md#u-494f6ba643) | INSERT | `play_rewards` | `INSERT INTO play_rewards (owner, mode, period, count, coins, updated_at) VALUES (?, ?, ?, 1, 10, ?)` |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):99 | [`test('同一个人在两个榜上，改了昵称两边都立刻是新名字') callback`](10-deploy-meta.md#u-0daf196259) | INSERT | `duel_players` | `INSERT INTO duel_players (player_id, points, season, season_games) VALUES (?, 1200, ?, 1)` |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):100 | [`test('同一个人在两个榜上，改了昵称两边都立刻是新名字') callback`](10-deploy-meta.md#u-0daf196259) | INSERT | `expedition_progress` | `INSERT INTO expedition_progress (player_id, week, week_score, week_depth, week_at) VALUES (?, ?, 90, 1, ?)` |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):75 | [`test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得'…`](10-deploy-meta.md#u-4790b3d333) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):76 | [`test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得'…`](10-deploy-meta.md#u-4790b3d333) | UPDATE | `players` | `UPDATE players SET state_json = ? WHERE player_id = ?` |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):85 | [`test('回收接口：按定好的单价入账，图鉴记录不变，重发同一个请求不会多得'…`](10-deploy-meta.md#u-4790b3d333) | UPDATE | `players` | `UPDATE players SET state_json = json_remove(state_json, '$.showcase') WHERE player_id = ?` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):21 | [`old.exec('DROP TABLE friends; DROP TABL…`](10-deploy-meta.md#u-2f8b4d61c7) | DROP | `friends` `friend_requests` `schema_migrations` | `DROP TABLE friends; DROP TABLE friend_requests; DELETE FROM schema_migrations WHERE version = '007_farm_friends';` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):22 | [`for (… of ['RI-A', 'RI-B', 'RI-C', 'RI-…`](10-deploy-meta.md#u-6871493dba) | INSERT | `players` | `INSERT INTO players (player_id, state_json) VALUES (?, '{}')` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):23 | [`for (… of [['RI-B', 'RI-A'], ['RI-A', '…`](10-deploy-meta.md#u-626882aaf5) | INSERT | `follows` | `INSERT INTO follows (follower_id, followee_id) VALUES (?, ?)` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):35 | [`test('互相关注变成好友，单向关注变成待处理的申请，只搬一次') call…`](10-deploy-meta.md#u-c949108ba6) | SELECT | `friends` | `SELECT player_a, player_b FROM friends` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):36 | [`test('互相关注变成好友，单向关注变成待处理的申请，只搬一次') call…`](10-deploy-meta.md#u-c949108ba6) | SELECT | `friend_requests` | `SELECT from_id, to_id FROM friend_requests WHERE status = 'pending' ORDER BY from_id` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):39 | [`test('互相关注变成好友，单向关注变成待处理的申请，只搬一次') call…`](10-deploy-meta.md#u-c949108ba6) | DELETE | `friends` | `DELETE FROM friends` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):40 | [`test('互相关注变成好友，单向关注变成待处理的申请，只搬一次') call…`](10-deploy-meta.md#u-c949108ba6) | DELETE | `friend_requests` | `DELETE FROM friend_requests` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):44 | [`test('互相关注变成好友，单向关注变成待处理的申请，只搬一次') call…`](10-deploy-meta.md#u-c949108ba6) | SELECT | `friends` | `SELECT * FROM friends` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):45 | [`test('互相关注变成好友，单向关注变成待处理的申请，只搬一次') call…`](10-deploy-meta.md#u-c949108ba6) | SELECT | `friend_requests` | `SELECT * FROM friend_requests` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):50 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | INSERT | `sessions` | `INSERT INTO sessions (token_hash, player_id, expires_at, last_seen) VALUES ('old', 'RI-A', ?, 0), ('live', 'RI-A', ?, 0)` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):51 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | INSERT | `idempotency` | `INSERT INTO idempotency (player_id, request_id, action, request_hash, created_at) VALUES ('RI-A', 'old', 'draw', '', datetime('now', '-8 days')), ('RI-A', 'mid', 'draw', '', datetime('now', '-6 days'…` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):53 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | SELECT | `accounts` | `SELECT id FROM accounts` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):55 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | SELECT | `players` | `SELECT player_id FROM players` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):56 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | SELECT | `sessions` | `SELECT token_hash FROM sessions` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):57 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | SELECT | `idempotency` | `SELECT request_id FROM idempotency ORDER BY request_id` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):59 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | INSERT | `accounts` | `INSERT INTO accounts (id, email, password_hash) VALUES (1, 'a@example.com', '')` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):60 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | INSERT | `recovery_codes` | `INSERT INTO recovery_codes (account_id, code_hash, expires_at, used_at) VALUES (1, 'used', ?, ?), (1, 'late', ?, NULL), (1, 'good', ?, NULL)` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):62 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | SELECT | `recovery_codes` | `SELECT code_hash FROM recovery_codes` |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):63 | [`test('定时清理只清过期的登录、找回码和去重记录，不碰玩家') callb…`](10-deploy-meta.md#u-42893fd5b0) | SELECT | `players` | `SELECT player_id FROM players` |

## 抛出的错误

| 位置 | 所在函数 | 构造器 | 参数 |
|---|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):26 | [`if (!['http:', 'https:'].includes(url.p…`](10-deploy-meta.md#u-3e94ccd8bf) | `Error` | `游戏网址要以 http:// 或 https:// 开头` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):57 | [`try`](02-backend.md#u-64e9367b24) | `Error` | `account not found` |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):68 | [`try`](02-backend.md#u-64e9367b24) | `Error` | `account not found` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):57 | [`checkPlayerHeader`](02-backend.md#u-16cbbbcbb3) | `HttpError` | `412` `当前存档已切换。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):145 | [`requireSession`](02-backend.md#u-c8483a0a2f) | `HttpError` | `401` `message` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):181 | [`createGuest`](02-backend.md#u-ac08392931) | `HttpError` | `400` `无法识别当前设备，请刷新页面后重试。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):236 | [`createGuest`](02-backend.md#u-ac08392931) | `Error` | `无法生成唯一的玩家编号` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):242 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `400` `请填写邮箱和密码。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):253 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `401` `邮箱或密码错误。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):256 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `401` `邮箱或密码错误。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):263 | [`login`](02-backend.md#u-f53ca726ec) | `HttpError` | `500` `账号没有绑定存档。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):281 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `400` `请填写有效的邮箱地址。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):282 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `400` `密码需要 8 至 128 个字符。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):283 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `412` `当前存档已切换。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):284 | [`registerAccount`](02-backend.md#u-effdcde5fb) | `HttpError` | `409` `当前存档已经绑定账号。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):294 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `401` `存档不存在。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):295 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `409` `当前存档已经绑定账号。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):298 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `409` `该邮箱已注册。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):308 | [`withTransaction(fn) callback`](02-backend.md#u-d7f6a0ba1a) | `HttpError` | `409` `该邮箱已注册。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):329 | [`deleteGuestAccount`](02-backend.md#u-e75bc83637) | `HttpError` | `409` `正式账号不支持自助注销。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):336 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | `HttpError` | `404` `游客存档不存在或已注销。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):338 | [`withTransaction(fn) callback`](02-backend.md#u-d835be6f7b) | `HttpError` | `409` `正式账号不支持自助注销。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):364 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `请填写有效的邮箱地址。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):365 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `请填写完整的恢复码。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):366 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `密码需要 8 至 128 个字符。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):369 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `邮箱或恢复码无效。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):377 | [`resetPassword`](02-backend.md#u-a4d1f9b498) | `HttpError` | `400` `恢复码无效或已过期。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):393 | [`issueRecoveryCode`](02-backend.md#u-c4b14c6ac0) | `HttpError` | `400` `请填写有效的邮箱地址。` |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):395 | [`issueRecoveryCode`](02-backend.md#u-c4b14c6ac0) | `HttpError` | `404` `账号不存在。` |
| [`app/config.js`](02-backend.md#f-ac5176d362):22 | [`proxyHops`](02-backend.md#u-7c07976af6) | `Error` | `ARK_TRUST_PROXY 只能填 0 到 9 的层数、true 或 false，现在是「${value}」` |
| [`app/db.js`](02-backend.md#f-c18ecdc614):54 | [`executeNow`](02-backend.md#u-e5459c38d3) | `Error` | `error.message` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):82 | [`buildPool`](02-backend.md#u-33b528eac4) | `HttpError` | `400` `这个卡池不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):93 | [`buildPool`](02-backend.md#u-33b528eac4) | `HttpError` | `500` `卡池概率数据不完整。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):111 | [`pickFromPool`](02-backend.md#u-1af42d16d4) | `HttpError` | `500` `卡池没有可用通行证。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):210 | [`drawCore`](02-backend.md#u-7307c07bd6) | `HttpError` | `400` `卡池参数错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):213 | [`drawCore`](02-backend.md#u-7307c07bd6) | `HttpError` | `400` `这个卡池暂未开放。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):217 | [`drawCore`](02-backend.md#u-7307c07bd6) | `HttpError` | `400` `抽卡方式错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):224 | [`drawCore`](02-backend.md#u-7307c07bd6) | `HttpError` | `400` `连抽数量错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):230 | [`drawCore`](02-backend.md#u-7307c07bd6) | `HttpError` | `500` `卡池价格配置错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):233 | [`drawCore`](02-backend.md#u-7307c07bd6) | `HttpError` | `400` `缘元不足，需要 ${totalCost}，当前 ${balance}。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):239 | [`drawCore`](02-backend.md#u-7307c07bd6) | `HttpError` | `400` `混盒池本次最多还能抽 ${Math.max(0, max - done)} 抽。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):324 | [`givePass`](02-backend.md#u-1cdbeeb278) | `HttpError` | `400` `没有这款卡。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):325 | [`givePass`](02-backend.md#u-1cdbeeb278) | `HttpError` | `400` `钢印号错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):327 | [`givePass`](02-backend.md#u-1cdbeeb278) | `HttpError` | `400` `这款卡的款式只能是 ${kinds.join('、')}。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):330 | [`withTransaction(fn) callback`](02-backend.md#u-b9826160f6) | `HttpError` | `404` `玩家不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):331 | [`withTransaction(fn) callback`](02-backend.md#u-b9826160f6) | `HttpError` | `409` `这款卡的这个钢印号已经发过了。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):358 | [`runIdempotent(session) callback`](02-backend.md#u-7d9408fd51) | `HttpError` | `400` `至少要选一类自动回收。` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):98 | [`pickRival`](02-backend.md#u-d7c4c8510d) | `HttpError` | `409` `对手换了一批，重新挑一位吧。` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):99 | [`pickRival`](02-backend.md#u-d7c4c8510d) | `HttpError` | `409` `同一位对手一天只能打 ${ARENA.tries} 次。` |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):101 | [`pickRival`](02-backend.md#u-d7c4c8510d) | `HttpError` | `409` `这位对手撤了守阵，换一位吧。` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):17 | [`checkDeck`](02-backend.md#u-0c2529c22e) | `HttpError` | `400` `要选满 ${HAND_SIZE} 张牌。` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):19 | [`checkDeck`](02-backend.md#u-0c2529c22e) | `HttpError` | `400` `牌组里有不认识的牌。` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):20 | [`checkDeck`](02-backend.md#u-0c2529c22e) | `HttpError` | `400` `同一位干员只能带一张。` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):21 | [`checkDeck`](02-backend.md#u-0c2529c22e) | `HttpError` | `400` `费用超了，最多 ${BUDGET}。` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):24 | [`checkDeck`](02-backend.md#u-0c2529c22e) | `HttpError` | `409` `有的牌你还没有，换一张吧。` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):29 | [`readSlot`](02-backend.md#u-8e56814392) | `HttpError` | `400` `没有这套牌组。` |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):52 | [`setDefense`](02-backend.md#u-8dec0ff8c0) | `HttpError` | `400` `这套牌组还是空的。` |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4):96 | [`takeTurn`](02-backend.md#u-0c23c20ea4) | `HttpError` | `400` `这张牌已经打出去了。` |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4):97 | [`takeTurn`](02-backend.md#u-0c23c20ea4) | `HttpError` | `400` `这一格不能落子。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):102 | [`withPlayer(session) callback`](02-backend.md#u-bb482ce655) | `HttpError` | `409` `没有可以领的赛季奖励。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):110 | [`findFoe`](02-backend.md#u-c3b39e1289) | `HttpError` | `400` `没有这种对局。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):113 | [`findFoe`](02-backend.md#u-c3b39e1289) | `HttpError` | `400` `没有这位对手。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):114 | [`findFoe`](02-backend.md#u-c3b39e1289) | `HttpError` | `409` `先赢下前一位守擂人。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):121 | [`readRequestId`](02-backend.md#u-e0843dc140) | `HttpError` | `400` `缺少请求编号。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):133 | [`withTransaction(fn) callback`](02-backend.md#u-4775bbd871) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):136 | [`withTransaction(fn) callback`](02-backend.md#u-4775bbd871) | `HttpError` | `409` `还有一局没下完。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):200 | [`openSaved`](02-backend.md#u-3869a9bcc0) | `HttpError` | `409` `这一局已经不在了，回大厅看看吧。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):202 | [`openSaved`](02-backend.md#u-3869a9bcc0) | `HttpError` | `409` `这一局已经下完了。` |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):221 | [`withTransaction(fn) callback`](02-backend.md#u-9ced63d7aa) | `HttpError` | `409` `局面已经变了，重新进来看看。` |
| [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27):7 | [`choice`](02-backend.md#u-10081744aa) | `HttpError` | `400` `message` |
| [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27):13 | [`deckCard`](02-backend.md#u-3301f8cca0) | `HttpError` | `400` `这张牌不能选。` |
| [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27):18 | [`pay`](02-backend.md#u-42054f7d38) | `HttpError` | `400` `补给不够。` |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209):80 | [`answerAsk`](02-backend.md#u-a1efa56894) | `HttpError` | `400` `现在不用选。` |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209):87 | [`answerAsk`](02-backend.md#u-a1efa56894) | `HttpError` | `400` `请先选好。` |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7):33 | [`chooseBand`](02-backend.md#u-8230b50b75) | `HttpError` | `400` `没有这支分队。` |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7):34 | [`chooseBand`](02-backend.md#u-8230b50b75) | `HttpError` | `400` `这支分队还没解锁。` |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):200 | [`mustPick`](02-backend.md#u-30bb56dcd9) | `HttpError` | `400` `请先选好要处理的手牌。` |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):207 | [`playCard`](02-backend.md#u-b6ff5a5e45) | `HttpError` | `400` `这张牌不在手里。` |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):209 | [`playCard`](02-backend.md#u-b6ff5a5e45) | `HttpError` | `400` `reason` |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):214 | [`playCard`](02-backend.md#u-b6ff5a5e45) | `HttpError` | `400` `请选择一名敌人。` |
| [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3):9 | [`installChip`](02-backend.md#u-ae4a8f1f92) | `HttpError` | `400` `没有这枚芯片。` |
| [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3):11 | [`installChip`](02-backend.md#u-ae4a8f1f92) | `HttpError` | `400` `这张牌装不了芯片。` |
| [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3):12 | [`installChip`](02-backend.md#u-ae4a8f1f92) | `HttpError` | `400` `这张牌已经装了一样的芯片。` |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):40 | [`REST_ACTIONS.talk`](02-backend.md#u-b4998ad35f) | `HttpError` | `400` `现在没法和 TA 谈。` |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):49 | [`pickedCards`](02-backend.md#u-68fd589fc2) | `HttpError` | `400` `这几张牌不能选。` |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):52 | [`pickedCards`](02-backend.md#u-68fd589fc2) | `HttpError` | `400` `wrong` |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):57 | [`chooseRoom`](02-backend.md#u-db10d316c9) | `HttpError` | `400` `这里已经没什么可做的了。` |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):59 | [`chooseRoom`](02-backend.md#u-db10d316c9) | `HttpError` | `400` `没有这个选项。` |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):60 | [`chooseRoom`](02-backend.md#u-db10d316c9) | `HttpError` | `400` `${option.locked}。` |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):61 | [`chooseRoom`](02-backend.md#u-db10d316c9) | `HttpError` | `400` `这一格不能选。` |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):73 | [`leaveRoom`](02-backend.md#u-380de906c4) | `HttpError` | `400` `先做个选择。` |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):139 | [`move`](02-backend.md#u-9159f82206) | `HttpError` | `400` `走不到那里。` |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):278 | [`perform`](02-backend.md#u-c7699946a5) | `HttpError` | `409` `这一局已经结束了。` |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):288 | [`perform`](02-backend.md#u-c7699946a5) | `HttpError` | `400` `现在不能这样做。` |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):47 | [`buy`](02-backend.md#u-905792cd6d) | `HttpError` | `400` `已经卖出去了。` |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):64 | [`SHOP_ACTIONS.buy_remove`](02-backend.md#u-0f355e65fa) | `HttpError` | `400` `这里只能删一张。` |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):75 | [`SHOP_ACTIONS.sell`](02-backend.md#u-1b25d8198c) | `HttpError` | `400` `这位行商不收牌。` |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):83 | [`SHOP_ACTIONS.refresh`](02-backend.md#u-9b5cedecf6) | `HttpError` | `400` `没有别的货了。` |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):86 | [`checkSquad`](02-backend.md#u-aa816d9aae) | `HttpError` | `400` `请选 ${SQUAD_MIN} 到 ${SQUAD_MAX} 位干员。` |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):89 | [`list.map(fn) callback`](02-backend.md#u-ef3228b2ce) | `HttpError` | `400` `这位干员还不能参加远征。` |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):92 | [`checkSquad`](02-backend.md#u-aa816d9aae) | `HttpError` | `400` `同一位干员只能带一次。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):28 | [`loadState`](02-backend.md#u-fc7f2cf22f) | `HttpError` | `404` `玩家不存在。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):100 | [`startRun`](02-backend.md#u-70401e5aa5) | `HttpError` | `400` `缺少请求编号。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):104 | [`withTransaction(fn) callback`](02-backend.md#u-367a1e6a9e) | `HttpError` | `409` `还有一局远征没打完。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):108 | [`withTransaction(fn) callback`](02-backend.md#u-367a1e6a9e) | `HttpError` | `400` `没有这个深度。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):109 | [`withTransaction(fn) callback`](02-backend.md#u-367a1e6a9e) | `HttpError` | `400` `先打通上一级深度。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):170 | [`act`](02-backend.md#u-08f1dbc7da) | `HttpError` | `400` `参数错误。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):174 | [`withTransaction(fn) callback`](02-backend.md#u-c1ac8f5d34) | `HttpError` | `409` `这一局已经不在了，请刷新。` |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):176 | [`withTransaction(fn) callback`](02-backend.md#u-c1ac8f5d34) | `HttpError` | `409` `进度有变化，请刷新。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):193 | [`load`](02-backend.md#u-f55bd1dad9) | `HttpError` | `404` `没有找到这个农庄号。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):207 | [`save`](02-backend.md#u-9c4b7a4684) | `Error` | `农庄算出的缘元不是数字` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):334 | [`farmAction`](02-backend.md#u-0c3eaa7253) | `HttpError` | `400` `未知的农场操作。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):338 | [`withTransaction(fn) callback`](02-backend.md#u-a9e699214e) | `HttpError` | `400` `result.message` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):351 | [`targetOf`](02-backend.md#u-be0c45d1c3) | `HttpError` | `400` `请填写农庄号。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):352 | [`targetOf`](02-backend.md#u-be0c45d1c3) | `HttpError` | `400` `这是你自己的农庄。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):365 | [`requireFriend`](02-backend.md#u-e7de9ae5d5) | `HttpError` | `403` `只有好友才能串门。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):379 | [`requireRoom`](02-backend.md#u-ba65bca6cc) | `HttpError` | `400` `message` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):414 | [`withTransaction(fn) callback`](02-backend.md#u-ae7c89193b) | `HttpError` | `400` `你们已经是好友了。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):416 | [`withTransaction(fn) callback`](02-backend.md#u-ae7c89193b) | `HttpError` | `400` `已经发送过好友申请，等待对方处理。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):419 | [`withTransaction(fn) callback`](02-backend.md#u-ae7c89193b) | `HttpError` | `400` `对方拒绝过你的申请，要由对方来加你。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):431 | [`respondFriendRequest`](02-backend.md#u-e9ad8e93d9) | `HttpError` | `400` `处理方式无效。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):433 | [`withTransaction(fn) callback`](02-backend.md#u-c0c3163222) | `HttpError` | `404` `没有找到待处理的好友申请。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):497 | [`withTransaction(fn) callback`](02-backend.md#u-d88ab56952) | `HttpError` | `400` `这块地还没有作物。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):498 | [`withTransaction(fn) callback`](02-backend.md#u-d88ab56952) | `HttpError` | `400` `主人在忙，这块地暂时不能摘。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):499 | [`withTransaction(fn) callback`](02-backend.md#u-d88ab56952) | `HttpError` | `400` `这块作物还没有成熟。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):500 | [`withTransaction(fn) callback`](02-backend.md#u-d88ab56952) | `HttpError` | `409` `这块地本轮已经摘过了，等主人家收完再来吧。` |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):501 | [`withTransaction(fn) callback`](02-backend.md#u-d88ab56952) | `HttpError` | `409` `这片作物所剩无几，给主人留点吧～` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):10 | [`runIdempotent`](02-backend.md#u-6032346e3c) | `HttpError` | `400` `缺少请求编号。` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):18 | [`withTransaction(fn) callback`](02-backend.md#u-e707af26b2) | `HttpError` | `404` `玩家不存在。` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):27 | [`withTransaction(fn) callback`](02-backend.md#u-e707af26b2) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):29 | [`withTransaction(fn) callback`](02-backend.md#u-e707af26b2) | `HttpError` | `409` `请求正在处理，请稍后重试。` |
| [`app/limits.js`](02-backend.md#f-5a5c51a8c6):28 | [`checkRate`](02-backend.md#u-db0b8d9eb8) | `HttpError` | `429` `操作太频繁，请稍后重试。` |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):47 | [`fetchMacro`](02-backend.md#u-68c5fdf878) | `Error` | `汇率接口返回 ${response.status}` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):141 | [`readBalance`](02-backend.md#u-8e3ec56312) | `HttpError` | `404` `玩家不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):553 | [`requireMarket`](02-backend.md#u-0d7d1a6f53) | `HttpError` | `503` `股市暂时休市，请稍后再试。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):559 | [`optionalPrice`](02-backend.md#u-13ca09dc65) | `HttpError` | `400` `止盈止损价格无效。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):564 | [`checkProtection`](02-backend.md#u-aade3d4dfc) | `HttpError` | `400` `side > 0 ? '做多的止盈价要高于现价。' : '做空的止盈价要低于现价。'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):565 | [`checkProtection`](02-backend.md#u-aade3d4dfc) | `HttpError` | `400` `side > 0 ? '做多的止损价要低于现价。' : '做空的止损价要高于现价。'` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):570 | [`requireRequestId`](02-backend.md#u-2f35ab6fd5) | `HttpError` | `400` `缺少请求编号。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):587 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `标的不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):589 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `请选择做多或做空。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):591 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `杠杆倍数无效。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):593 | [`openPosition`](02-backend.md#u-d351da34b9) | `HttpError` | `400` `保证金至少 ${MIN_MARGIN} 缘元，且必须是整数。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):603 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):613 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `400` `最多同时持有 ${MAX_POSITIONS} 笔。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):615 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `400` `缘元不足，需要 ${margin}，当前 ${balance}。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):623 | [`withTransaction(fn) callback`](02-backend.md#u-cf7a102b65) | `HttpError` | `400` `` limit >= MIN_MARGIN ? `市场容量有限，这笔保证金最多 ${limit} 缘元。` : '市场容量已满，请等其他持仓了结后再试。' `` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):644 | [`ownActivePosition`](02-backend.md#u-222f671abb) | `HttpError` | `404` `持仓不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):667 | [`withTransaction(fn) callback`](02-backend.md#u-222002b26c) | `HttpError` | `409` `这笔持仓已经了结。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):682 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `标的不存在。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):686 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `买入金额至少 ${MIN_MARGIN} 缘元，且必须是整数。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):687 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `请选择买入或卖出。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):688 | [`tradeSpot`](02-backend.md#u-fcb62c32c2) | `HttpError` | `400` `卖出比例无效。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):695 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):703 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `409` `上一笔还没成交，请稍等两秒。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):708 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `400` `缘元不足，需要 ${amount}，当前 ${balance}。` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):714 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `400` `` limit >= MIN_MARGIN ? `市场容量有限，这次最多买入 ${limit} 缘元。` : '市场容量已满，请卖出一些或等其他人了结后再试。' `` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):723 | [`withTransaction(fn) callback`](02-backend.md#u-6ee54e5c72) | `HttpError` | `400` `你没有囤 ${def.name}。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):64 | [`cleanNickname`](02-backend.md#u-e22fe21204) | `HttpError` | `400` `昵称格式不对。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):66 | [`cleanNickname`](02-backend.md#u-e22fe21204) | `HttpError` | `400` `昵称最多 ${NICKNAME_MAX} 个字。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):67 | [`cleanNickname`](02-backend.md#u-e22fe21204) | `HttpError` | `400` `昵称不能只有空白。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):68 | [`cleanNickname`](02-backend.md#u-e22fe21204) | `HttpError` | `400` `昵称里的符号太多了。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):86 | [`readAvatar`](02-backend.md#u-ad20806b3e) | `HttpError` | `400` `头像图片太大了。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):89 | [`readAvatar`](02-backend.md#u-ad20806b3e) | `HttpError` | `400` `头像图片格式不对，请换一张。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):99 | [`withTransaction(fn) callback`](02-backend.md#u-216434777c) | `HttpError` | `404` `玩家不存在。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):122 | [`sendAvatar`](02-backend.md#u-c178273780) | `HttpError` | `404` `头像不存在。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):10 | [`wantedIds`](02-backend.md#u-8f6fb122c4) | `HttpError` | `400` `要回收的通行证参数错误。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):22 | [`recycleFrom`](02-backend.md#u-a16d3ef3de) | `HttpError` | `409` `仓库有变化，请刷新后再试。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):26 | [`recycleFrom`](02-backend.md#u-a16d3ef3de) | `HttpError` | `400` `锁定或正在展示的通行证不能回收。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):31 | [`recycleFrom`](02-backend.md#u-a16d3ef3de) | `HttpError` | `400` `每一款至少要留一张。` |
| [`app/release.js`](02-backend.md#f-39429b437c):33 | [`sendApk`](02-backend.md#u-94f33186a7) | `HttpError` | `404` `安装包还没有发布。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):132 | [`app.post('/api/quotes') callback`](02-backend.md#u-ab9ff3c9f4) | `HttpError` | `400` `参数错误。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):134 | [`app.post('/api/quotes') callback`](02-backend.md#u-ab9ff3c9f4) | `HttpError` | `400` `期数不存在。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):326 | [`app.post('/api/lungmen') callback`](02-backend.md#u-a987baf5c6) | `HttpError` | `501` `街市功能尚未开放。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):333 | [`app.post('/api/:action') callback`](02-backend.md#u-f4ec11e508) | `HttpError` | `501` `该功能尚未开放。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):86 | [`withTransaction(fn) callback`](02-backend.md#u-03093de4eb) | `HttpError` | `404` `玩家存档不存在。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):94 | [`withTransaction(fn) callback`](02-backend.md#u-03093de4eb) | `HttpError` | `400` `展示通行证参数错误。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):96 | [`withTransaction(fn) callback`](02-backend.md#u-03093de4eb) | `HttpError` | `404` `没有找到这张通行证，请刷新仓库后重试。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):109 | [`getPublicShowcase`](02-backend.md#u-5e4480a370) | `HttpError` | `404` `没有找到这个展示。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):112 | [`getPublicShowcase`](02-backend.md#u-5e4480a370) | `HttpError` | `404` `没有找到这个展示。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):34 | [`readStatus`](02-backend.md#u-5c1d544ef5) | `HttpError` | `404` `玩家不存在。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):74 | [`withTransaction(fn) callback`](02-backend.md#u-1d10eadd36) | `HttpError` | `409` `今天已经签到过了。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):90 | [`withTransaction(fn) callback`](02-backend.md#u-f1051b530f) | `HttpError` | `409` `本周低保已经领过了。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):91 | [`withTransaction(fn) callback`](02-backend.md#u-f1051b530f) | `HttpError` | `400` `余额低于 ${RELIEF_LINE} 缘元，且没有持仓和囤股时才能领取。` |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):8 | [`if (!response.ok)`](06-design-code.md#u-b99ba370a2) | `Error` | `catalog ${response.status}` |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):18 | [`worker`](06-design-code.md#u-0809bf5097) | `Error` | `String(r.status)` |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):20 | [`worker`](06-design-code.md#u-0809bf5097) | `Error` | `empty` |
| [`design/units/bytes.mjs`](06-design-code.md#f-59b02179b5):10 | [`Bytes.u`](06-design-code.md#u-51fae37698) | `Error` | `不是无符号整数：${value}` |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):24 | [`get`](06-design-code.md#u-7fdd115897) | `Error` | `取不到 ${url}` |
| [`design/units/moves.mjs`](06-design-code.md#f-3645087bd9):12 | [`text.split(' ').map(fn) callback`](06-design-code.md#u-97855719b4) | `Error` | `${where} 没有动画 ${names}，有的是 ${data.animations.map((one) => one.name).…}` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):297 | [`api`](03-frontend-js.md#u-aed439d6f5) | `Error` | `网络连接失败，请稍后再试。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):311 | [`api`](03-frontend-js.md#u-aed439d6f5) | `Error` | `` data && data.error ? data.error : `请求失败（${response.status}）` `` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):323 | [`loadCatalog`](03-frontend-js.md#u-63c3d5b2f4) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):325 | [`loadCatalog`](03-frontend-js.md#u-63c3d5b2f4) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):25 | [`fetch(url).then(fn) callback`](03-frontend-js.md#u-e146fb0575) | `Error` | `url` |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):29 | [`read`](03-frontend-js.md#u-3d8b29e59f) | `Error` | `服务器忙不过来，稍后再试。` |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):37 | [`offline`](03-frontend-js.md#u-c1d1143744) | `Error` | `网络断了，连上再试。` |
| [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](03-frontend-js.md#f-d05409bde8):57 | [`symbol`](03-frontend-js.md#u-8a028c51b3) | `Error` | `小人素材坏了` |
| [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f):152 | [`decode`](03-frontend-js.md#u-68a5abcb48) | `Error` | `小人素材的版本对不上` |
| [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f):178 | [`loadModel`](03-frontend-js.md#u-665b0be51e) | `Error` | `小人素材 ${response.status}` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):122 | [`api`](03-frontend-js.md#u-31ef95269d) | `Error` | `网络开小差了，请稍后再试。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):130 | [`api`](03-frontend-js.md#u-31ef95269d) | `Error` | `登录已过期，请重新登录。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):135 | [`api`](03-frontend-js.md#u-31ef95269d) | `Error` | `(data && data.error) \|\| '操作失败，请稍后再试。'` |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):28 | [`compile`](03-frontend-js.md#u-53f228426e) | `Error` | `gl.getShaderInfoLog(shader) \|\| '着色器编译失败'` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):153 | [`newRenderer`](03-frontend-js.md#u-42b2f5b480) | `Error` | `WebGL2 不可用` |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):12 | [`giveUp`](03-frontend-js.md#u-9bedaed350) | `Error` | `后台线程不可用` |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):30 | [`worker.onmessage`](03-frontend-js.md#u-889bb92a52) | `Error` | `error` |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):42 | [`problem`](03-frontend-js.md#u-6a5bc7aada) | `Error` | `message` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):77 | [`readPicture`](03-frontend-js.md#u-884dac983a) | `Error` | `empty` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):256 | [`lost`](03-frontend-js.md#u-c834b6540c) | `Error` | `画面丢失` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):263 | [`setTimeout(fn) callback`](03-frontend-js.md#u-0e64711bf7) | `Error` | `加载超时` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):54 | [`loadRelease`](03-frontend-js.md#u-3e14ac4343) | `Error` | `暂时查不到新版本，请稍后再试。` |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):16 | [`test('单文件不超过 400 行，没有压缩排版') callback`](10-deploy-meta.md#u-b9ed982fed) | `Error` | `text` |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):35 | [`once(child, 'exit').then(fn) callback`](10-deploy-meta.md#u-bfeaad09b5) | `Error` | `没启动起来` |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):28 | [`refuse`](10-deploy-meta.md#u-d4aa97f5a2) | `Error` | `还有一局远征没打完。` |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):52 | [`sources.expedition`](10-deploy-meta.md#u-8cd0e87438) | `Error` | `坏了` |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):49 | [`startServer`](10-deploy-meta.md#u-07e7e7a902) | `Error` | `服务没起来` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):19 | [`browserPath`](10-deploy-meta.md#u-07328fa082) | `Error` | `找不到 Edge 或 Chrome，用环境变量 ARK_BROWSER 指定。` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):36 | [`child.on('exit') callback`](10-deploy-meta.md#u-473857a11f) | `Error` | `浏览器没有启动：${text.slice(-400)}` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):44 | [`openPage`](10-deploy-meta.md#u-8c343bad1b) | `Error` | `网页没有打开。` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):64 | [`evaluate`](10-deploy-meta.md#u-aa947feae0) | `Error` | `exceptionDetails.exception?.description \|\| exceptionDetails.text` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):76 | [`untilReady`](10-deploy-meta.md#u-539e49fbf8) | `Error` | `网页没有加载好，检查脚本有没有语法错误。` |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):161 | [`scan`](10-deploy-meta.md#u-628ae878ec) | `Error` | `代码规范检查要在 git 仓库里运行，并且能用 git 命令。` |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):203 | [`roomAction`](10-deploy-meta.md#u-29fd181614) | `Error` | `房间 ${run.event.id} 没有能走的选项` |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):157 | [`child.once('exit') callback`](10-deploy-meta.md#u-dcfc7c1148) | `Error` | `子进程出错` |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):211 | [`child.once('exit') callback`](10-deploy-meta.md#u-d17b952a5d) | `Error` | `子进程出错` |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):19 | [`if (!loaded.length)`](10-deploy-meta.md#u-f8d7ee0e8a) | `Error` | `没有读到卡面用的字体。` |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):63 | [`work`](10-deploy-meta.md#u-279f381294) | `Error` | `这个浏览器存不了 webp。` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):43 | [`serve`](10-deploy-meta.md#u-b2b3529f2f) | `Error` | `路径不对` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):69 | [`try`](10-deploy-meta.md#u-3f90b7aec4) | `Error` | `没有「${name}」，可选：${Object.keys(SAMPLES).join('、')}` |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):24 | [`dataJs`](10-deploy-meta.md#u-544bed75a9) | `Error` | `data.js 里找不到 DATA 那一段` |

## 事件绑定

| 位置 | 所在函数 | 操作 | 目标 | 事件 | 处理函数 |
|---|---|---|---|---|---|
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):60 | [`search.addEventListener('input')`](06-design-code.md#u-265ee783c2) | 监听 | `search` | `input` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):61 | [`issueSelect.addEventListener('change')`](06-design-code.md#u-dc0281ba01) | 监听 | `issueSelect` | `change` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):62 | [`stageSelect.addEventListener('change')`](06-design-code.md#u-8110d1d148) | 监听 | `stageSelect` | `change` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):63 | [`raritySelect.addEventListener('change')`](06-design-code.md#u-7ce4bc3c4d) | 监听 | `raritySelect` | `change` | `render` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):75 | [`Promise(fn) callback`](06-design-code.md#u-c3cf73b7f7) | 监听 | `img` | `load` | `resolve` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):76 | [`Promise(fn) callback`](06-design-code.md#u-c3cf73b7f7) | 监听 | `img` | `error` | `resolve` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):880 | [`openShowcasePicker`](03-frontend-js.md#u-a0a54b8e31) | 监听 | `refs.modalBody.querySelector('#showcaseAutoBtn')` | `click` | [`内联回调`](03-frontend-js.md#u-49912180f8) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):882 | [`refs.modalBody.querySelectorAll('[data-…`](03-frontend-js.md#u-70462f37af) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-e500b9ec39) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1000 | [`render`](03-frontend-js.md#u-c5d2d555eb) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-9c46d9c30c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1181 | [`openRecoverModal`](03-frontend-js.md#u-e0e4146180) | 监听 | `body.querySelector('#recoverCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1182 | [`openRecoverModal`](03-frontend-js.md#u-e0e4146180) | 监听 | `form` | `submit` | [`内联回调`](03-frontend-js.md#u-a8ca01e62e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1303 | [`openDeleteGuestModal`](03-frontend-js.md#u-0ff9ccd64e) | 监听 | `cancel` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1304 | [`openDeleteGuestModal`](03-frontend-js.md#u-0ff9ccd64e) | 监听 | `confirm` | `click` | [`内联回调`](03-frontend-js.md#u-6fb8c02f18) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1479 | [`openAutoSellModal`](03-frontend-js.md#u-164ed7a1df) | 监听 | `body.querySelector('#asCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1480 | [`openAutoSellModal`](03-frontend-js.md#u-164ed7a1df) | 监听 | `body.querySelector('#asSave')` | `click` | [`内联回调`](03-frontend-js.md#u-8c44b9f40f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1548 | [`openOddsModal`](03-frontend-js.md#u-2071bc9c1d) | 监听 | `refs.modalBody.querySelector('#oddsClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1570 | [`openBindModal`](03-frontend-js.md#u-7cee25f7fe) | 监听 | `body.querySelector('#bindCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1571 | [`openBindModal`](03-frontend-js.md#u-7cee25f7fe) | 监听 | `body.querySelector('#bindForm')` | `submit` | [`内联回调`](03-frontend-js.md#u-62837579eb) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1655 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.authLoginTab` | `click` | [`内联回调`](03-frontend-js.md#u-d07fca1f22) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1656 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.authRegisterTab` | `click` | [`内联回调`](03-frontend-js.md#u-8a2a7c6dcd) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1657 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.authForm` | `submit` | `submitAuth` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1658 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.guestButton` | `click` | `enterGuest` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1659 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.recoverLink` | `click` | `openRecoverModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1681 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.drawWarehouseBtn` | `click` | [`内联回调`](03-frontend-js.md#u-ff1b14d08d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1682 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.results` | `click` | [`内联回调`](03-frontend-js.md#u-ed2940916f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1686 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.results` | `keydown` | [`内联回调`](03-frontend-js.md#u-413a6124cf) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1693 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.collectionGrid` | `click` | [`内联回调`](03-frontend-js.md#u-9eb211ae45) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1697 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.collectionShowcase` | `click` | [`内联回调`](03-frontend-js.md#u-7ed62cd3f5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1708 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-309b4fb8d3) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1709 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.drawConfirmClose` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1710 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.drawConfirmCancel` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1711 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.drawConfirmOk` | `click` | `confirmPendingDraw` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1712 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.drawConfirm` | `click` | [`内联回调`](03-frontend-js.md#u-4806aa2a8c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1716 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.balanceButton` | `click` | [`内联回调`](03-frontend-js.md#u-0c3e526ae8) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1717 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.themeToggle` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1718 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.entryTheme` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1719 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `systemDark` | `change` | [`内联回调`](03-frontend-js.md#u-269d8bf20c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1722 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-48030be5f3) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1727 | [`refs.navLinks.forEach(fn) callback`](03-frontend-js.md#u-b6f6218f93) | 监听 | `link` | `click` | [`内联回调`](03-frontend-js.md#u-010318fe15) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1729 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.viewMe` | `click` | [`内联回调`](03-frontend-js.md#u-a712c487fd) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1742 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.poolList` | `click` | [`内联回调`](03-frontend-js.md#u-bc14d97f89) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1748 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.singleBtn` | `click` | [`内联回调`](03-frontend-js.md#u-d44fa9c0c5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1749 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.tenBtn` | `click` | [`内联回调`](03-frontend-js.md#u-38efe521dc) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1750 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.manyBtn` | `click` | [`内联回调`](03-frontend-js.md#u-6a5d25d684) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1751 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.autoSellBtn` | `click` | `openAutoSellModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1752 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.oddsBtn` | `click` | `openOddsModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1753 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.drawResultsClose` | `click` | `closeDrawResults` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1754 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.drawCodexBtn` | `click` | [`内联回调`](03-frontend-js.md#u-9dba01004e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1760 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.bindButton` | `click` | [`内联回调`](03-frontend-js.md#u-fa0f8ce039) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1763 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.deleteGuestButton` | `click` | [`内联回调`](03-frontend-js.md#u-6993d8a4b2) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1766 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.logoutButton` | `click` | `logout` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1768 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.collectionIssue` | `change` | [`内联回调`](03-frontend-js.md#u-5a9193af8a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1773 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.modalClose` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1774 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `refs.modal` | `click` | [`内联回调`](03-frontend-js.md#u-54758016f5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1777 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-827454288f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1819 | [`catchBrowserBack`](03-frontend-js.md#u-f2522545ee) | 监听 | `window` | `popstate` | [`内联回调`](03-frontend-js.md#u-20d72237a0) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1824 | [`catchBrowserBack`](03-frontend-js.md#u-f2522545ee) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-6909103b9d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1896 | [`boot`](03-frontend-js.md#u-fd743ea647) | 监听 | `window` | `pageshow` | [`内联回调`](03-frontend-js.md#u-36135f54ce) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):83 | [`readyOnPress`](03-frontend-js.md#u-7e3a6431ce) | 监听 | `document` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-38631c4208) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):95 | [`readyOnPress`](03-frontend-js.md#u-7e3a6431ce) | 监听 | `document` | `type` | `cancel` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):111 | [`flatStage`](03-frontend-js.md#u-3be5ff831d) | 赋值 on* | `stage` | `click` | `flip` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):201 | [`openCardViewer`](03-frontend-js.md#u-43fba33f63) | 监听 | `cover` | `error` | [`内联回调`](03-frontend-js.md#u-3a24b74d53) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):221 | [`close`](03-frontend-js.md#u-c716e75dd7) | 移除 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):263 | [`openCardViewer`](03-frontend-js.md#u-43fba33f63) | 监听 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):264 | [`openCardViewer`](03-frontend-js.md#u-43fba33f63) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-9a3f6bd7ef) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):77 | [`stage.addEventListener('click')`](03-frontend-js.md#u-71b0b8f640) | 监听 | `stage` | `click` | [`内联回调`](03-frontend-js.md#u-186bc7cdb5) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):83 | [`document.querySelector('[data-manual]')…`](03-frontend-js.md#u-439e5d1544) | 监听 | `document.querySelector('[data-manual]')` | `click` | [`内联回调`](03-frontend-js.md#u-dea64735e2) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):299 | [`openMatch`](03-frontend-js.md#u-9be60b708a) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-416e4ae32e) |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):146 | [`bindPointer`](03-frontend-js.md#u-17110f05ee) | 监听 | `root` | `pointerdown` | `onDown` |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):147 | [`bindPointer`](03-frontend-js.md#u-17110f05ee) | 监听 | `root` | `click` | `onClick` |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):149 | [`bindPointer`](03-frontend-js.md#u-17110f05ee) | 监听 | `window` | `type` | `run` |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):152 | [`(returned fn)`](03-frontend-js.md#u-6a5c3d5d11) | 移除 | `window` | `type` | `run` |
| [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae):59 | [`showResult`](03-frontend-js.md#u-d94621b7e6) | 监听 | `root.querySelector('.du-result-go')` | `click` | [`内联回调`](03-frontend-js.md#u-a60c374aea) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):32 | [`document.querySelector('#rules').addEve…`](03-frontend-js.md#u-bd608f053f) | 监听 | `document.querySelector('#rules')` | `click` | `showRules` |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):40 | [`enter`](03-frontend-js.md#u-c3dc1eeb84) | 赋值 on* | `foot` | `click` | `null` |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):87 | [`showRun`](03-frontend-js.md#u-f61e3201b1) | 赋值 on* | `foot` | `click` | `null` |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):166 | [`document.addEventListener('error')`](03-frontend-js.md#u-3b53cfaafc) | 监听 | `document` | `error` | [`内联回调`](03-frontend-js.md#u-ad977f23ba) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):200 | [`failed`](03-frontend-js.md#u-37634accf4) | 赋值 on* | `stage.querySelector('.btn')` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):38 | [`stage.addEventListener('click')`](03-frontend-js.md#u-2cd709d8db) | 监听 | `stage` | `click` | [`内联回调`](03-frontend-js.md#u-9fcf5a02b1) |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):52 | [`foot.addEventListener('click')`](03-frontend-js.md#u-46af87e102) | 监听 | `foot` | `click` | [`内联回调`](03-frontend-js.md#u-3e5f4b598a) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):339 | [`createScene`](03-frontend-js.md#u-11bf947dca) | 赋值 on* | `root` | `click` | `click` |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):340 | [`createScene`](03-frontend-js.md#u-11bf947dca) | 监听 | `window` | `keydown` | `key` |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):366 | [`close`](03-frontend-js.md#u-20e8defd8a) | 移除 | `window` | `keydown` | `key` |
| [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384):41 | [`coach`](03-frontend-js.md#u-22ad7adde0) | 监听 | `el` | `click` | [`内联回调`](03-frontend-js.md#u-f3bd3a47db) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):136 | [`stage.addEventListener('click')`](03-frontend-js.md#u-d4471a8d02) | 监听 | `stage` | `click` | [`内联回调`](03-frontend-js.md#u-f90a035efa) |
| [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39):115 | [`if (globalThis.window)`](03-frontend-js.md#u-75a5fa08a0) | 监听 | `window` | `resize` | [`内联回调`](03-frontend-js.md#u-f61ccbd1ca) |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7):118 | [`powerBeat`](03-frontend-js.md#u-005c020566) | 监听 | `el` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-024a4819ed) |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):278 | [`createHand`](03-frontend-js.md#u-5168237f8c) | 监听 | `node` | `pointerdown` | `down` |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):279 | [`createHand`](03-frontend-js.md#u-5168237f8c) | 监听 | `node` | `pointermove` | `slide` |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):280 | [`createHand`](03-frontend-js.md#u-5168237f8c) | 监听 | `node` | `pointerup` | `up` |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):281 | [`createHand`](03-frontend-js.md#u-5168237f8c) | 监听 | `node` | `pointercancel` | `up` |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):283 | [`createHand`](03-frontend-js.md#u-5168237f8c) | 监听 | `root` | `pointerleave` | [`内联回调`](03-frontend-js.md#u-f659bb0c77) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):66 | [`hud.addEventListener('click')`](03-frontend-js.md#u-6e6fec08fb) | 监听 | `hud` | `click` | [`内联回调`](03-frontend-js.md#u-45b72481f4) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):64 | [`stage.addEventListener('click')`](03-frontend-js.md#u-4f82c6e899) | 监听 | `stage` | `click` | [`内联回调`](03-frontend-js.md#u-4c62e050eb) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):76 | [`failed`](03-frontend-js.md#u-be4e6d50c9) | 赋值 on* | `stage.querySelector('.btn')` | `click` | `retry` |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):96 | [`stage.addEventListener('click')`](03-frontend-js.md#u-262b4d5916) | 监听 | `stage` | `click` | [`内联回调`](03-frontend-js.md#u-0142774a1e) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):71 | [`stage.addEventListener('click')`](03-frontend-js.md#u-fa423f34e4) | 监听 | `stage` | `click` | [`内联回调`](03-frontend-js.md#u-71b1fd1d60) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):77 | [`stage.addEventListener('scroll')`](03-frontend-js.md#u-052374629f) | 监听 | `stage` | `scroll` | [`内联回调`](03-frontend-js.md#u-8988a4d91e) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):80 | [`stage.addEventListener('pointerdown')`](03-frontend-js.md#u-61948fbdc5) | 监听 | `stage` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-8b0c00b206) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):83 | [`window.addEventListener('pointermove')`](03-frontend-js.md#u-536b0530e9) | 监听 | `window` | `pointermove` | [`内联回调`](03-frontend-js.md#u-584fb085ff) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):89 | [`stage.addEventListener('wheel')`](03-frontend-js.md#u-21c0ab4e39) | 监听 | `stage` | `wheel` | [`内联回调`](03-frontend-js.md#u-e87c3fd8e9) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):57 | [`stage.addEventListener('click')`](03-frontend-js.md#u-6cb7471d95) | 监听 | `stage` | `click` | [`内联回调`](03-frontend-js.md#u-d606a47e2f) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):69 | [`foot.addEventListener('click')`](03-frontend-js.md#u-4ad847523e) | 监听 | `foot` | `click` | [`内联回调`](03-frontend-js.md#u-8ee34bca12) |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d):77 | [`createPicker`](03-frontend-js.md#u-ddec6b26fd) | 监听 | `box` | `click` | [`内联回调`](03-frontend-js.md#u-5d7d08d92c) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):66 | [`showResult`](03-frontend-js.md#u-9babbb0a50) | 赋值 on* | `foot` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):69 | [`foot.onclick`](03-frontend-js.md#u-bed25abc89) | 赋值 on* | `foot` | `click` | `null` |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):141 | [`stage.addEventListener('click')`](03-frontend-js.md#u-fb8051acd8) | 监听 | `stage` | `click` | `handle` |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):142 | [`document.querySelector('#go').addEventL…`](03-frontend-js.md#u-3fa09870dd) | 监听 | `document.querySelector('#go')` | `click` | `handle` |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):149 | [`stage.addEventListener('click')`](03-frontend-js.md#u-2cf61c194c) | 监听 | `stage` | `click` | `handle` |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):150 | [`foot.addEventListener('click')`](03-frontend-js.md#u-c02b4dcfbe) | 监听 | `foot` | `click` | `handle` |
| [`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99):35 | [`document.addEventListener('pointerdown')`](03-frontend-js.md#u-d6087a0e86) | 监听 | `document` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-6637e3e0da) |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):204 | [`createUnits`](03-frontend-js.md#u-aeeba99d6f) | 监听 | `document` | `visibilitychange` | `onVisible` |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):205 | [`createUnits`](03-frontend-js.md#u-aeeba99d6f) | 监听 | `canvas` | `webglcontextlost` | `onLost` |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):206 | [`createUnits`](03-frontend-js.md#u-aeeba99d6f) | 监听 | `canvas` | `webglcontextrestored` | `onRestored` |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):297 | [`destroy`](03-frontend-js.md#u-d01457be19) | 移除 | `document` | `visibilitychange` | `onVisible` |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):298 | [`destroy`](03-frontend-js.md#u-d01457be19) | 移除 | `canvas` | `webglcontextlost` | `onLost` |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):299 | [`destroy`](03-frontend-js.md#u-d01457be19) | 移除 | `canvas` | `webglcontextrestored` | `onRestored` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):616 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-2a023d8f61) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):639 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `fsBtn` | `click` | `toggleFullscreen` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):640 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `document` | `fullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):641 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `document` | `webkitfullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):642 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `document` | `webkitfullscreenerror` | [`内联回调`](03-frontend-js.md#u-411a776ec8) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):647 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-8ec7fba71f) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):651 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `window` | `hashchange` | [`内联回调`](03-frontend-js.md#u-043cbdbcca) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):662 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-668a521ccc) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):665 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `window` | `pageshow` | [`内联回调`](03-frontend-js.md#u-1ccb464140) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):670 | [`bindEvents`](03-frontend-js.md#u-80fe46cf82) | 监听 | `window` | `storage` | [`内联回调`](03-frontend-js.md#u-35d79b6a49) |
| [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65):152 | [`play`](03-frontend-js.md#u-625537cfa9) | 赋值 on* | `source` | `ended` | `(inline)` |
| [`public/_v024/minigames/pass/fullscreen.js`](03-frontend-js.md#f-6ad2326b61):58 | [`createFullscreen`](03-frontend-js.md#u-4e075bbf0f) | 监听 | `button` | `click` | `toggle` |
| [`public/_v024/minigames/pass/fullscreen.js`](03-frontend-js.md#f-6ad2326b61):59 | [`createFullscreen`](03-frontend-js.md#u-4e075bbf0f) | 监听 | `document` | `type` | `sync` |
| [`public/_v024/minigames/pass/fullscreen.js`](03-frontend-js.md#f-6ad2326b61):60 | [`createFullscreen`](03-frontend-js.md#u-4e075bbf0f) | 监听 | `document` | `webkitfullscreenerror` | [`内联回调`](03-frontend-js.md#u-947c047809) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):30 | [`openInfo`](03-frontend-js.md#u-e3ee223815) | 监听 | `refs.modalBody.querySelector('#guideInfoClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):37 | [`openMore`](03-frontend-js.md#u-12b2438242) | 监听 | `refs.modalBody.querySelector('#guideMoreClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):121 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `refs.viewport` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-da8a6d9b8b) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):134 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `window` | `pointermove` | [`内联回调`](03-frontend-js.md#u-db9a50b4f6) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):151 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `window` | `pointerup` | [`内联回调`](03-frontend-js.md#u-0647497e48) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):156 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `window` | `pointercancel` | [`内联回调`](03-frontend-js.md#u-6f02bd2176) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):157 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `window` | `blur` | [`内联回调`](03-frontend-js.md#u-fcc749c0ba) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):159 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `refs.track` | `click` | [`内联回调`](03-frontend-js.md#u-aa3235ff87) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):166 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `refs.notices` | `click` | [`内联回调`](03-frontend-js.md#u-6d51f44b58) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):170 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `refs.events` | `click` | [`内联回调`](03-frontend-js.md#u-f24874bf71) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):175 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `$('#noticeMore')` | `click` | [`内联回调`](03-frontend-js.md#u-47eb49ea9e) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):176 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | 监听 | `$('#eventMore')` | `click` | [`内联回调`](03-frontend-js.md#u-7a2b056c22) |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):149 | [`createHomeView`](03-frontend-js.md#u-797fa58a2f) | 监听 | `refs.root` | `click` | [`内联回调`](03-frontend-js.md#u-78159e2159) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):147 | [`createIntro`](03-frontend-js.md#u-4ad5baf737) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-ec2f3ce82e) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):154 | [`createIntro`](03-frontend-js.md#u-4ad5baf737) | 监听 | `root` | `pointermove` | [`内联回调`](03-frontend-js.md#u-88fafe967d) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):157 | [`createIntro`](03-frontend-js.md#u-4ad5baf737) | 监听 | `window` | `resize` | [`内联回调`](03-frontend-js.md#u-4637f0b2b8) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):158 | [`createIntro`](03-frontend-js.md#u-4ad5baf737) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-fbcb391c7e) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):577 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `wheel` | [`内联回调`](03-frontend-js.md#u-9553e7e1dc) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):582 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-8a3160255f) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):602 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointermove` | [`内联回调`](03-frontend-js.md#u-c8a351e6d2) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):636 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointerup` | [`内联回调`](03-frontend-js.md#u-3f5f282514) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):637 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointercancel` | [`内联回调`](03-frontend-js.md#u-75060fec5a) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):638 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `pointerleave` | [`内联回调`](03-frontend-js.md#u-48293ff741) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):644 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `touchmove` | [`内联回调`](03-frontend-js.md#u-00556641f7) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):646 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `keydown` | [`内联回调`](03-frontend-js.md#u-e82ce7db5b) |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):666 | [`createChart`](03-frontend-js.md#u-1902a66651) | 监听 | `canvas` | `blur` | [`内联回调`](03-frontend-js.md#u-aea9623903) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):715 | [`openProtect`](03-frontend-js.md#u-3c86d2d6d9) | 监听 | `$('#marketProtect')` | `submit` | [`内联回调`](03-frontend-js.md#u-a9d5821526) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):753 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.root` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-2f993a904c) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):755 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `window` | `name` | [`内联回调`](03-frontend-js.md#u-30cf1ca9f7) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):850 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.root` | `click` | [`内联回调`](03-frontend-js.md#u-ef0ac34142) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):860 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.star` | `click` | [`内联回调`](03-frontend-js.md#u-f49bb25963) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):869 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.margin` | `input` | `renderEstimate` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):870 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.amount` | `input` | `renderEstimate` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):871 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.form` | `submit` | `submitOrder` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):872 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.spotForm` | `submit` | `submitSpot` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):873 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `refs.rules` | `click` | `openRules` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):874 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `phone` | `change` | [`内联回调`](03-frontend-js.md#u-9ac6cce094) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):875 | [`createMarketView`](03-frontend-js.md#u-94ef03f7dd) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-f4a06a82da) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):39 | [`Inspect.constructor`](03-frontend-js.md#u-219216055d) | 赋值 on* | `stage` | `wheel` | `(inline)` |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):224 | [`Inspect.dispose`](03-frontend-js.md#u-b2c25d4ffe) | 赋值 on* | `this.stage` | `wheel` | `null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):188 | [`Stage.constructor`](03-frontend-js.md#u-368148f96e) | 监听 | `canvas` | `webglcontextlost` | `this.onLost` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):195 | [`Stage.constructor`](03-frontend-js.md#u-368148f96e) | 赋值 on* | `stage` | `pointerdown` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):196 | [`Stage.constructor`](03-frontend-js.md#u-368148f96e) | 赋值 on* | `stage` | `pointermove` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):197 | [`Stage.constructor`](03-frontend-js.md#u-368148f96e) | 赋值 on* | `stage` | `pointerup` | `stage.onpointercancel = stage.onlostpointercaptur…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):197 | [`Stage.constructor`](03-frontend-js.md#u-368148f96e) | 赋值 on* | `stage` | `pointercancel` | `stage.onlostpointercapture = (event) => this.up(e…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):197 | [`Stage.constructor`](03-frontend-js.md#u-368148f96e) | 赋值 on* | `stage` | `lostpointercapture` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):313 | [`Stage.dispose`](03-frontend-js.md#u-3d277db748) | 赋值 on* | `this.stage` | `pointerdown` | `this.stage.onpointermove = this.stage.onpointerup…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):313 | [`Stage.dispose`](03-frontend-js.md#u-3d277db748) | 赋值 on* | `this.stage` | `pointermove` | `this.stage.onpointerup = this.stage.onpointercanc…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):313 | [`Stage.dispose`](03-frontend-js.md#u-3d277db748) | 赋值 on* | `this.stage` | `pointerup` | `this.stage.onpointercancel = this.stage.onlostpoi…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):313 | [`Stage.dispose`](03-frontend-js.md#u-3d277db748) | 赋值 on* | `this.stage` | `pointercancel` | `this.stage.onlostpointercapture = null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):313 | [`Stage.dispose`](03-frontend-js.md#u-3d277db748) | 赋值 on* | `this.stage` | `lostpointercapture` | `null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):316 | [`Stage.dispose`](03-frontend-js.md#u-3d277db748) | 移除 | `this.renderer.domElement` | `webglcontextlost` | `this.onLost` |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70):47 | [`warmPool`](03-frontend-js.md#u-2768a7571a) | 监听 | `renderer.domElement` | `webglcontextlost` | [`内联回调`](03-frontend-js.md#u-2929d11337) |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):26 | [`openPress`](03-frontend-js.md#u-11e0170e86) | 赋值 on* | `worker` | `error` | `giveUp` |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):27 | [`openPress`](03-frontend-js.md#u-11e0170e86) | 赋值 on* | `worker` | `message` | `(inline)` |
| [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a):46 | [`self.onmessage =`](03-frontend-js.md#u-0b3e4e6959) | 赋值 on* | `self` | `message` | `(inline)` |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):36 | [`createCover`](03-frontend-js.md#u-41fcbfc040) | 监听 | `cover.querySelector('button')` | `click` | `onLeave` |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):89 | [`load`](03-frontend-js.md#u-faa36d849c) | 监听 | `next` | `load` | [`内联回调`](03-frontend-js.md#u-0338f8a032) |
| [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158):85 | [`catchBrowserBack`](03-frontend-js.md#u-e5b9e7b9be) | 监听 | `window` | `popstate` | [`内联回调`](03-frontend-js.md#u-f80fbb06f8) |
| [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158):91 | [`catchBrowserBack`](03-frontend-js.md#u-e5b9e7b9be) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-97cf9a36d7) |
| [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158):97 | [`connect`](03-frontend-js.md#u-161ee46e61) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-7b484fbe31) |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0):77 | [`openSheet`](03-frontend-js.md#u-f0aedec5c5) | 监听 | `el` | `click` | [`内联回调`](03-frontend-js.md#u-7786c9264e) |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):93 | [`createTabs`](03-frontend-js.md#u-ca95e995af) | 监听 | `nav` | `click` | [`内联回调`](03-frontend-js.md#u-0f7f147ac5) |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):108 | [`document.addEventListener('click')`](03-frontend-js.md#u-62e44e5a0e) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-6c358c5115) |
| [`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595):67 | [`for (… of ['pointerup', 'keydown'])`](03-frontend-js.md#u-d8ed7667ae) | 监听 | `window` | `type` | [`内联回调`](03-frontend-js.md#u-b790e8f0a8) |
| [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb):20 | [`window.addEventListener('storage')`](03-frontend-js.md#u-59633bf38b) | 监听 | `window` | `storage` | [`内联回调`](03-frontend-js.md#u-689e80ec94) |
| [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb):23 | [`matchMedia('(prefers-color-scheme: dark…`](03-frontend-js.md#u-05b022e6b3) | 监听 | `matchMedia('(prefers-color-scheme: dark)')` | `change` | `window.applyPlayTheme` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):47 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-2bb7d537e2) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):51 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `pointermove` | [`内联回调`](03-frontend-js.md#u-5dd01328c3) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):62 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `type` | [`内联回调`](03-frontend-js.md#u-94d692578b) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):63 | [`mountCropper`](03-frontend-js.md#u-d019423b23) | 监听 | `canvas` | `wheel` | [`内联回调`](03-frontend-js.md#u-f7c8123011) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):110 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `face` | `zoom` | [`内联回调`](03-frontend-js.md#u-d972c95832) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):113 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `range` | `input` | [`内联回调`](03-frontend-js.md#u-9fd60a97cd) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):114 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-file')` | `click` | [`内联回调`](03-frontend-js.md#u-82f98f86ae) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):121 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-file')` | `change` | [`内联回调`](03-frontend-js.md#u-dce75decde) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):136 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-clear')` | `click` | [`内联回调`](03-frontend-js.md#u-f3bf3d800e) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):143 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('.pf-cancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):144 | [`openProfileEditor`](03-frontend-js.md#u-1b1f7e4b0e) | 监听 | `$('form')` | `submit` | [`内联回调`](03-frontend-js.md#u-6ce49aa640) |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):58 | [`openQuality`](03-frontend-js.md#u-7764eaa384) | 监听 | `list` | `click` | [`内联回调`](03-frontend-js.md#u-6ea6a90531) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):70 | [`createShell`](03-frontend-js.md#u-4f9caf8023) | 监听 | `sound` | `click` | [`内联回调`](03-frontend-js.md#u-18e9146333) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):74 | [`createShell`](03-frontend-js.md#u-4f9caf8023) | 监听 | `root` | `keydown` | [`内联回调`](03-frontend-js.md#u-cbe571db56) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):82 | [`fallBack`](03-frontend-js.md#u-2c8f983ae7) | 监听 | `image` | `error` | [`内联回调`](03-frontend-js.md#u-1eba180b84) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):227 | [`playBox`](03-frontend-js.md#u-2e56b54dca) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):234 | [`playBox`](03-frontend-js.md#u-2e56b54dca) | 监听 | `view` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-791ede4df1) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):237 | [`playBox`](03-frontend-js.md#u-2e56b54dca) | 监听 | `view` | `pointerup` | [`内联回调`](03-frontend-js.md#u-cda2faf44f) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):241 | [`playBox`](03-frontend-js.md#u-2e56b54dca) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):378 | [`playWall`](03-frontend-js.md#u-7f6429f527) | 监听 | `grid` | `click` | [`内联回调`](03-frontend-js.md#u-25b1732e2f) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):384 | [`playWall`](03-frontend-js.md#u-7f6429f527) | 监听 | `grid` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-d3cadbf476) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):387 | [`playWall`](03-frontend-js.md#u-7f6429f527) | 监听 | `grid` | `pointermove` | [`内联回调`](03-frontend-js.md#u-4dd07f1d10) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):393 | [`playWall`](03-frontend-js.md#u-7f6429f527) | 监听 | `grid` | `pointerup` | [`内联回调`](03-frontend-js.md#u-7f380558b0) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):396 | [`playWall`](03-frontend-js.md#u-7f6429f527) | 监听 | `spot` | `click` | [`内联回调`](03-frontend-js.md#u-520c870933) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):400 | [`Promise(fn) callback`](03-frontend-js.md#u-a0b50d9af7) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):406 | [`Promise(fn) callback`](03-frontend-js.md#u-a0b50d9af7) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):91 | [`openShare`](03-frontend-js.md#u-39432ea512) | 监听 | `sheet` | `click` | [`内联回调`](03-frontend-js.md#u-61ba900628) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):97 | [`load`](03-frontend-js.md#u-3649b6879f) | 监听 | `content.querySelector('[data-open]')` | `click` | `view` |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):98 | [`load`](03-frontend-js.md#u-3649b6879f) | 监听 | `content.querySelector('#showcaseOpen3d')` | `click` | `view` |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):99 | [`load`](03-frontend-js.md#u-3649b6879f) | 监听 | `content.querySelector('#showcaseCopyLink')` | `click` | [`内联回调`](03-frontend-js.md#u-c1ea9d9336) |
| [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd):56 | [`createTileWindow`](03-frontend-js.md#u-4ac1b27487) | 监听 | `scroller` | `scroll` | `later` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):84 | [`prompt`](03-frontend-js.md#u-666948ad95) | 监听 | `root.querySelector('[data-update="later"]')` | `click` | [`内联回调`](03-frontend-js.md#u-596f2f2117) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):88 | [`prompt`](03-frontend-js.md#u-666948ad95) | 监听 | `root.querySelector('[data-update="now"]')` | `click` | [`内联回调`](03-frontend-js.md#u-610b05a657) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):150 | [`createUpdater`](03-frontend-js.md#u-d17dc376a8) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-56daf54107) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):132 | [`paint`](03-frontend-js.md#u-8d867265d1) | 监听 | `root.querySelector('[data-cancel]')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):133 | [`paint`](03-frontend-js.md#u-8d867265d1) | 监听 | `root.querySelector('[data-go]')` | `click` | [`内联回调`](03-frontend-js.md#u-d809068ffd) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):134 | [`paint`](03-frontend-js.md#u-8d867265d1) | 监听 | `root.querySelector('[data-special]')` | `change` | [`内联回调`](03-frontend-js.md#u-afa8f5c0fc) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):163 | [`openStack`](03-frontend-js.md#u-631d7b983f) | 监听 | `root.querySelector('[data-cancel]')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):164 | [`openStack`](03-frontend-js.md#u-631d7b983f) | 监听 | `root.querySelector('[data-go]')` | `click` | [`内联回调`](03-frontend-js.md#u-daf54eaaab) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):165 | [`openStack`](03-frontend-js.md#u-631d7b983f) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-1c2d55e263) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):180 | [`createWarehouse`](03-frontend-js.md#u-d0f3d452c5) | 监听 | `refs.bar` | `click` | [`内联回调`](03-frontend-js.md#u-701e23e5ad) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):185 | [`createWarehouse`](03-frontend-js.md#u-d0f3d452c5) | 监听 | `refs.bar` | `change` | [`内联回调`](03-frontend-js.md#u-ca6f0c7c11) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):189 | [`createWarehouse`](03-frontend-js.md#u-d0f3d452c5) | 监听 | `refs.tidy` | `click` | `openTidy` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):190 | [`createWarehouse`](03-frontend-js.md#u-d0f3d452c5) | 监听 | `refs.list` | `click` | [`内联回调`](03-frontend-js.md#u-a14c85c9f1) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):194 | [`createWarehouse`](03-frontend-js.md#u-d0f3d452c5) | 监听 | `refs.list` | `keydown` | [`内联回调`](03-frontend-js.md#u-6cc4b22802) |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):47 | [`Promise(fn) callback`](10-deploy-meta.md#u-e499481f50) | 赋值 on* | `socket` | `open` | `resolve` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):48 | [`Promise(fn) callback`](10-deploy-meta.md#u-e499481f50) | 赋值 on* | `socket` | `error` | `reject` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):52 | [`openPage`](10-deploy-meta.md#u-8c343bad1b) | 赋值 on* | `socket` | `message` | `(inline)` |

## 存储（localStorage / cookie）

| 位置 | 所在函数 | 对象 | 操作 | 键 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):242 | [`readCookieValue`](03-frontend-js.md#u-968e0af7e8) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):256 | [`ensureDeviceId`](03-frontend-js.md#u-29a4e6ae48) | `localStorage` | `getItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):261 | [`ensureDeviceId`](03-frontend-js.md#u-29a4e6ae48) | `localStorage` | `setItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):265 | [`ensureDeviceId`](03-frontend-js.md#u-29a4e6ae48) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):470 | [`chosenTheme`](03-frontend-js.md#u-2506b0cc86) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):493 | [`applyTheme`](03-frontend-js.md#u-438a62bf6e) | `localStorage` | `setItem` | `ark-theme` |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):70 | [`recall`](03-frontend-js.md#u-f1ce0a5e82) | `localStorage` | `getItem` | `ark-duel-${name}` |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):78 | [`remember`](03-frontend-js.md#u-c05f98c69c) | `localStorage` | `setItem` | `ark-duel-${name}` |
| [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384):14 | [`coach`](03-frontend-js.md#u-22ad7adde0) | `localStorage` | `getItem` | `KEY` |
| [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384):15 | [`coach`](03-frontend-js.md#u-22ad7adde0) | `localStorage` | `setItem` | `KEY` |
| [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56):17 | [`remembered`](03-frontend-js.md#u-02773b04e3) | `localStorage` | `getItem` | `KEY` |
| [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56):23 | [`keepSquad`](03-frontend-js.md#u-4439896a88) | `localStorage` | `setItem` | `KEY` |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):86 | [`pace`](03-frontend-js.md#u-3208fcc154) | `localStorage` | `getItem` | `FAST_KEY` |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):89 | [`pace.set`](03-frontend-js.md#u-db92529b7a) | `localStorage` | `setItem` | `FAST_KEY` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):15 | [`window.applyFarmTheme`](04-frontend-html.md#u-7fadec9e70) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):62 | [`readCookieValue`](03-frontend-js.md#u-2a9c9adde6) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):74 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `localStorage` | `getItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):85 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `localStorage` | `setItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):89 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65):97 | [`createFoley`](03-frontend-js.md#u-1f49bdc20a) | `localStorage` | `getItem` | `mutedKey` |
| [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65):137 | [`toggle`](03-frontend-js.md#u-8c1658372c) | `localStorage` | `setItem` | `mutedKey` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):30 | [`(IIFE)`](04-frontend-html.md#u-6476890f13) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):40 | [`window.arkLoaded`](04-frontend-html.md#u-9fd2d1fa19) | `sessionStorage` | `removeItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):45 | [`window.arkLoadFailed`](04-frontend-html.md#u-f8e857dbaf) | `sessionStorage` | `getItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):46 | [`window.arkLoadFailed`](04-frontend-html.md#u-f8e857dbaf) | `sessionStorage` | `setItem` | `mark` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):44 | [`readPrefs`](03-frontend-js.md#u-aff7d959fa) | `localStorage` | `getItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):150 | [`savePrefs`](03-frontend-js.md#u-d0033c5299) | `localStorage` | `setItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):20 | [`deviceId`](03-frontend-js.md#u-aa52649535) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):23 | [`deviceId`](03-frontend-js.md#u-aa52649535) | `localStorage` | `getItem` | `DEVICE_KEY` |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):27 | [`deviceId`](03-frontend-js.md#u-aa52649535) | `localStorage` | `setItem` | `DEVICE_KEY` |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):31 | [`deviceId`](03-frontend-js.md#u-aa52649535) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb):5 | [`window.applyPlayTheme`](03-frontend-js.md#u-aee6ce43f2) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):21 | [`qualityName`](03-frontend-js.md#u-cbbd1b2391) | `localStorage` | `getItem` | `MEMORY` |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):32 | [`chooseQuality`](03-frontend-js.md#u-9a466f8086) | `localStorage` | `removeItem` | `MEMORY` |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):33 | [`chooseQuality`](03-frontend-js.md#u-9a466f8086) | `localStorage` | `setItem` | `MEMORY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):20 | [`snoozed`](03-frontend-js.md#u-043924d401) | `localStorage` | `getItem` | `LATER_KEY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):28 | [`snooze`](03-frontend-js.md#u-0203a5983c) | `localStorage` | `setItem` | `LATER_KEY` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):19 | [`recall`](03-frontend-js.md#u-7fc6248500) | `localStorage` | `getItem` | `MEMORY` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):42 | [`remember`](03-frontend-js.md#u-1216326284) | `localStorage` | `setItem` | `MEMORY` |

## 定时器

| 位置 | 所在函数 | 调用 | 延时 |
|---|---|---|---|
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):24 | [`startMaintenance`](02-backend.md#u-deaef2903a) | `setInterval` | `EVERY_MS` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):29 | [`stopMaintenance`](02-backend.md#u-14287062e9) | `clearInterval` |  |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):267 | [`loop`](02-backend.md#u-80354e39d9) | `setTimeout` | `Math.max(50, TICK_SEC * 1000 - (Date.no…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):269 | [`startMarket`](02-backend.md#u-c2a22caf3c) | `setTimeout` | `TICK_SEC * 1000` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):274 | [`stopMarket`](02-backend.md#u-8d21b29e0a) | `clearTimeout` |  |
| [`app/util.js`](02-backend.md#f-232b5e880d):87 | [`Promise(fn) callback`](02-backend.md#u-3470a69b08) | `setTimeout` | `ms` |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):22 | [`Promise(fn) callback`](06-design-code.md#u-ddae875b69) | `setTimeout` | `ms` |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):12 | [`Promise(fn) callback`](06-design-code.md#u-b12cd8518a) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):274 | [`showToast`](03-frontend-js.md#u-739c39877b) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):277 | [`showToast`](03-frontend-js.md#u-739c39877b) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):506 | [`animateThemeWash`](03-frontend-js.md#u-0bcd9502b6) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):507 | [`animateThemeWash`](03-frontend-js.md#u-0bcd9502b6) | `setTimeout` | `980` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1157 | [`loadSession`](03-frontend-js.md#u-9cd6608e1b) | `setTimeout` | `1200` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1740 | [`initEvents`](03-frontend-js.md#u-3c178aa249) | `setInterval` | `1000` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):82 | [`cancel`](03-frontend-js.md#u-1cb5fb5be9) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):87 | [`document.addEventListener('pointerdown'…`](03-frontend-js.md#u-38631c4208) | `setTimeout` | `30` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):209 | [`toast`](03-frontend-js.md#u-296e91ae41) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):211 | [`toast`](03-frontend-js.md#u-296e91ae41) | `setTimeout` | `1800` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):220 | [`close`](03-frontend-js.md#u-c716e75dd7) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):296 | [`Promise(fn) callback`](03-frontend-js.md#u-db61e95ced) | `setTimeout` | `200` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):303 | [`lost`](03-frontend-js.md#u-f67ba73bef) | `setTimeout` | `500` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):168 | [`refuse`](03-frontend-js.md#u-416cc2997d) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):169 | [`refuse`](03-frontend-js.md#u-416cc2997d) | `setTimeout` | `1800` |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):138 | [`Promise(fn) callback`](03-frontend-js.md#u-b394e343e6) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae):68 | [`showResult`](03-frontend-js.md#u-d94621b7e6) | `setTimeout` | `isStill() ? 0 : 620` |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265):6 | [`Promise(fn) callback`](03-frontend-js.md#u-e3baf966e2) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):101 | [`bandReward`](03-frontend-js.md#u-fa017ba948) | `setTimeout` | `1900` |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):26 | [`slots.forEach(fn) callback`](03-frontend-js.md#u-785c7d020e) | `setTimeout` | `950` |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):62 | [`openCrate`](03-frontend-js.md#u-bea23a8c92) | `setTimeout` | `200` |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):91 | [`gavel`](03-frontend-js.md#u-f3b0426ad4) | `setTimeout` | `480` |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):183 | [`[0, 180, 360].forEach(fn) callback`](03-frontend-js.md#u-04cde202dd) | `setTimeout` | `wait` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):133 | [`playTale`](03-frontend-js.md#u-c13fc7f7f1) | `setTimeout` | `isStill() ? 0 : ms` |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7):55 | [`later`](03-frontend-js.md#u-e7954671d3) | `setTimeout` | `span(ms)` |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4):38 | [`unit.ready.then(fn) callback`](03-frontend-js.md#u-26177afee8) | `setTimeout` | `350 + index * 140` |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef):71 | [`playMoment`](03-frontend-js.md#u-4c9b285580) | `setTimeout` | `isStill() ? 0 : span(wait)` |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef):85 | [`setTimeout(fn) callback`](03-frontend-js.md#u-820a383143) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):41 | [`Promise(fn) callback`](03-frontend-js.md#u-b52a93305c) | `setTimeout` | `span(ms)` |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):43 | [`wake`](03-frontend-js.md#u-2f191017a1) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):62 | [`showResult`](03-frontend-js.md#u-9babbb0a50) | `setTimeout` | `isStill() ? 0 : 300` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):40 | [`unit.ready.then(fn) callback`](03-frontend-js.md#u-b1cb1cbb1b) | `setTimeout` | `index * 420` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):42 | [`standIn`](03-frontend-js.md#u-8a48b06b29) | `setInterval` | `500` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):44 | [`setInterval(fn) callback`](03-frontend-js.md#u-a41b68a2f4) | `clearInterval` |  |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):71 | [`melted.forEach(fn) callback`](03-frontend-js.md#u-f068680a42) | `setTimeout` | `260 + order * 40` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):112 | [`holhaiya.play`](03-frontend-js.md#u-ee38bf5ba2) | `setTimeout` | `420` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):140 | [`rings.forEach(fn) callback`](03-frontend-js.md#u-a583cf2ba2) | `setTimeout` | `index * 620` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):186 | [`swing.cells.forEach(fn) callback`](03-frontend-js.md#u-8c0fd5c507) | `setTimeout` | `150 + order * 120` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):221 | [`necras.play`](03-frontend-js.md#u-2cc13c66bf) | `setTimeout` | `1000` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):245 | [`bluep.play`](03-frontend-js.md#u-a9d56f0ec2) | `setTimeout` | `720` |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):26 | [`Promise(fn) callback`](03-frontend-js.md#u-c04f8eafb0) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):53 | [`exusiai.play`](03-frontend-js.md#u-3c05e4d611) | `setTimeout` | `i * 170` |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):91 | [`w.play`](03-frontend-js.md#u-9d9bc383b2) | `setTimeout` | `620` |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):131 | [`chen.play`](03-frontend-js.md#u-2b73a34fe4) | `setTimeout` | `760` |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):165 | [`hoshiguma.play`](03-frontend-js.md#u-87826c4d7b) | `setTimeout` | `560` |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):187 | [`surtr.play`](03-frontend-js.md#u-c60719dadf) | `setTimeout` | `300` |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):170 | [`wake`](03-frontend-js.md#u-ea73889541) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):174 | [`rest`](03-frontend-js.md#u-354116b7a6) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):50 | [`toast`](03-frontend-js.md#u-6faeacd5b9) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):52 | [`window.setTimeout(fn) callback`](03-frontend-js.md#u-f0b6c675c5) | `setTimeout` | `280` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):498 | [`updateLive`](03-frontend-js.md#u-5230143cdc) | `setTimeout` | `120` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):688 | [`init`](03-frontend-js.md#u-8fe33919f2) | `setInterval` | `1000` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):689 | [`init`](03-frontend-js.md#u-8fe33919f2) | `setInterval` | `5000` |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):178 | [`createGuide`](03-frontend-js.md#u-b636ee15bf) | `setInterval` | `AUTO_MS` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):121 | [`schedule`](03-frontend-js.md#u-f165878c90) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):123 | [`schedule`](03-frontend-js.md#u-f165878c90) | `setTimeout` | `POLL_MS` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):174 | [`hide`](03-frontend-js.md#u-5c3ad705f9) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):49 | [`window.arkLoadFailed`](04-frontend-html.md#u-f8e857dbaf) | `setTimeout` | `1200 * (tries + 1)` |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):101 | [`step`](03-frontend-js.md#u-f47dbf30bd) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):140 | [`start`](03-frontend-js.md#u-abc998f5f5) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):144 | [`stop`](03-frontend-js.md#u-f58a9f6aa1) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):8 | [`Promise(fn) callback`](03-frontend-js.md#u-8b97e4e6e4) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):135 | [`tick`](03-frontend-js.md#u-adc7b99797) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):143 | [`sleep`](03-frontend-js.md#u-cff0375a87) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):171 | [`start`](03-frontend-js.md#u-5bf8529ffb) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):218 | [`Promise(fn) callback`](03-frontend-js.md#u-8210674aa7) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):218 | [`requestAnimationFrame(fn) callback`](03-frontend-js.md#u-77e3e1d9ed) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):534 | [`glide`](03-frontend-js.md#u-812f2d3148) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):545 | [`move`](03-frontend-js.md#u-521dee82d6) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):547 | [`glide`](03-frontend-js.md#u-812f2d3148) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):586 | [`canvas.addEventListener('pointerdown') …`](03-frontend-js.md#u-8a3160255f) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):594 | [`canvas.addEventListener('pointerdown') …`](03-frontend-js.md#u-8a3160255f) | `setTimeout` | `260` |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):616 | [`canvas.addEventListener('pointermove') …`](03-frontend-js.md#u-c8a351e6d2) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):628 | [`release`](03-frontend-js.md#u-8d0649e7e4) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d):693 | [`reset`](03-frontend-js.md#u-7381308589) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):575 | [`schedule`](03-frontend-js.md#u-0a4ba00620) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):577 | [`schedule`](03-frontend-js.md#u-0a4ba00620) | `setTimeout` | `POLL_MS` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):755 | [`window.addEventListener(name) callback`](03-frontend-js.md#u-30cf1ca9f7) | `setTimeout` | `0` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):901 | [`hide`](03-frontend-js.md#u-74e7dd28cb) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e):27 | [`glide`](03-frontend-js.md#u-e6cf71f419) | `setTimeout` | `340` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):142 | [`Promise(fn) callback`](03-frontend-js.md#u-b98231d42e) | `setTimeout` | `100` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):143 | [`Promise(fn) callback`](03-frontend-js.md#u-b98231d42e) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):144 | [`requestAnimationFrame(fn) callback`](03-frontend-js.md#u-80dc68f80d) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):229 | [`Stage.prime`](03-frontend-js.md#u-f5d6e8ab6c) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):269 | [`Stage.request`](03-frontend-js.md#u-ad0e7f8dd5) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):311 | [`Stage.dispose`](03-frontend-js.md#u-3d277db748) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70):15 | [`(anonymous fn)`](03-frontend-js.md#u-9c1defd19b) | `setTimeout` | `60` |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):34 | [`stillOf`](03-frontend-js.md#u-69bb2a0b32) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):48 | [`stillOf`](03-frontend-js.md#u-69bb2a0b32) | `setTimeout` | `IDLE` |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):183 | [`(anonymous fn)`](03-frontend-js.md#u-21f1d2e8dc) | `setTimeout` | `1500` |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):77 | [`Promise(fn) callback`](03-frontend-js.md#u-588f0a7056) | `setTimeout` | `700` |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0):135 | [`toast`](03-frontend-js.md#u-a8055d8350) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0):137 | [`setTimeout(fn) callback`](03-frontend-js.md#u-a18a40cec8) | `setTimeout` | `260` |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):29 | [`rollNumber`](03-frontend-js.md#u-b851db43ad) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):35 | [`step`](03-frontend-js.md#u-8b0ce1fdb3) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):141 | [`tick`](03-frontend-js.md#u-1d3b093bb7) | `setTimeout` | `700` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):145 | [`advance`](03-frontend-js.md#u-f32f7a8d8d) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):149 | [`Promise(fn) callback`](03-frontend-js.md#u-56851c2ac9) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):261 | [`Promise(fn) callback`](03-frontend-js.md#u-34d0ab1d97) | `setTimeout` | `BOX_TIMEOUT` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):316 | [`later`](03-frontend-js.md#u-48c4ca1760) | `setTimeout` | `wait` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):320 | [`halt`](03-frontend-js.md#u-30913913a5) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):335 | [`show`](03-frontend-js.md#u-01521a98bb) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):336 | [`show`](03-frontend-js.md#u-01521a98bb) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):105 | [`sheet.addEventListener('click') callback`](03-frontend-js.md#u-61ba900628) | `setTimeout` | `4000` |
| [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1):18 | [`Promise(fn) callback`](03-frontend-js.md#u-e6370366db) | `setTimeout` | `1500` |
| [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd):54 | [`later`](03-frontend-js.md#u-acf09c7bfc) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):719 | [`Showcase.pause`](03-frontend-js.md#u-6f13a0bea0) | `cancelAnimationFrame` |  |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):47 | [`Promise(fn) callback`](10-deploy-meta.md#u-826fbed754) | `setTimeout` | `100` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):42 | [`Promise(fn) callback`](10-deploy-meta.md#u-4ee7a846d3) | `setTimeout` | `100` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):77 | [`Promise(fn) callback`](10-deploy-meta.md#u-bc3b4a550d) | `setTimeout` | `100` |

## 挂到全局对象上的名字

| 位置 | 名字 |
|---|---|
| [`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b):378 | `window.YYZ_ENGINE` |
| [`app/farm-engine/engine-inn.js`](02-backend.md#f-84177ca8d6):244 | `window.YYZ_ENGINE` |
| [`app/farm-engine/engine-pond.js`](02-backend.md#f-08cf591515):155 | `window.YYZ_ENGINE` |
| [`app/farm-engine/engine-ranch.js`](02-backend.md#f-17c9d52cc8):138 | `window.YYZ_ENGINE` |
| [`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415):12 | `window.YYZ_ENGINE` |
| [`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415):817 | `window.YYZ_ENGINE` |
| [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84):1 | `window.CARDS` |
| [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62):1 | `window.CARDS` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):80 | `window.__cardsReady` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1833 | `window.arkBack` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):13 | `window.applyFarmTheme` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):31 | `window.YYZ_NOW` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):680 | `window.arkBack` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):685 | `window.arkFarm` |
| [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90):38 | `window.YYZ_ART` |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):1287 | `window.YYZ_DATA` |
| [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9):378 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4):244 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873):155 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd):138 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b):12 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b):817 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31):10 | `window.YYZ_UI` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):39 | `window.arkLoaded` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):42 | `window.arkLoadFailed` |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):109 | `window[hostKey]` |
| [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158):101 | `window.arkBack` |
| [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158):107 | `window.arkPlay` |
| [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb):2 | `window.applyPlayTheme` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):141 | `window.arkUpdate` |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):22 | `globalThis.fakeShell` |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):23 | `globalThis.localStorage` |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):16 | `window.shoot` |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):93 | `window.run` |

## DOM 选择器使用

同一文件内按选择器归并。

| 文件 | 选择器 | 调用方式 | 行 |
|---|---|---|---|
| `gallery.js` | `#grid` | `querySelector` | 21 |
| `gallery.js` | `#search` | `querySelector` | 22 |
| `gallery.js` | `#issue` | `querySelector` | 23 |
| `gallery.js` | `#stage` | `querySelector` | 24 |
| `gallery.js` | `#rarity` | `querySelector` | 25 |
| `gallery.js` | `#countLabel` | `querySelector` | 26 |
| `render.js` | `.render-card [data-name]` | `querySelectorAll` | 47 |
| `render.js` | `#grid` | `querySelector` | 69 |
| `render.js` | `.render-card img` | `querySelectorAll` | 72 |
| `index.html` | `#modeLabel` | `querySelector` | 161 |
| `index.html` | `#stateChip` | `querySelector` | 162 |
| `index.html` | `.dock-btn` | `querySelectorAll` | 163 |
| `app.js` | `selector`（非字面量） | `querySelector` | 21 |
| `app.js` | `#game` | `$` | 50 |
| `app.js` | `.content` | `$` | 51 |
| `app.js` | `#authLoginTab` | `$` | 52 |
| `app.js` | `#authRegisterTab` | `$` | 53 |
| `app.js` | `#authForm` | `$` | 54 |
| `app.js` | `#authEmail` | `$` | 55 |
| `app.js` | `#authPassword` | `$` | 56 |
| `app.js` | `#authConfirmWrap` | `$` | 57 |
| `app.js` | `#authConfirm` | `$` | 58 |
| `app.js` | `#authError` | `$` | 59 |
| `app.js` | `#authSubmit` | `$` | 60 |
| `app.js` | `#guestButton` | `$` | 61 |
| `app.js` | `#recoverLink` | `$` | 62 |
| `app.js` | `#balanceWrap` | `$` | 63 |
| `app.js` | `#balanceButton` | `$` | 64 |
| `app.js` | `#balance` | `$` | 65 |
| `app.js` | `#balancePopover` | `$` | 66 |
| `app.js` | `#balanceExact` | `$` | 67 |
| `app.js` | `#playerLine` | `$` | 68 |
| `app.js` | `#bindButton` | `$` | 69 |
| `app.js` | `#deleteGuestButton` | `$` | 70 |
| `app.js` | `#logoutButton` | `$` | 71 |
| `app.js` | `#meAvatar` | `$` | 72 |
| `app.js` | `#meName` | `$` | 73 |
| `app.js` | `#meStats` | `$` | 74 |
| `app.js` | `#meInventory` | `$` | 75 |
| `app.js` | `#meCollection` | `$` | 76 |
| `app.js` | `#meAutoSell` | `$` | 77 |
| `app.js` | `#meQuality` | `$` | 78 |
| `app.js` | `#fullscreenButton` | `$` | 79 |
| `app.js` | `#themeToggle` | `$` | 80 |
| `app.js` | `#entryTheme` | `$` | 81 |
| `app.js` | `#themeWash` | `$` | 82 |
| `app.js` | `.tab-link` | `querySelectorAll` | 83 |
| `app.js` | `#view-guide` | `$` | 84 |
| `app.js` | `#view-draw` | `$` | 85 |
| `app.js` | `#view-market` | `$` | 86 |
| `app.js` | `#view-inventory` | `$` | 87 |
| `app.js` | `#view-collection` | `$` | 88 |
| `app.js` | `#view-me` | `$` | 89 |
| `app.js` | `#poolList` | `$` | 90 |
| `app.js` | `#drawPoolNote` | `$` | 91 |
| `app.js` | `#drawTitle` | `$` | 92 |
| `app.js` | `#drawLede` | `$` | 93 |
| `app.js` | `#drawBox` | `$` | 94 |
| `app.js` | `#drawShowcase` | `$` | 95 |
| `app.js` | `#drawRoster` | `$` | 96 |
| `app.js` | `#drawRosterLit` | `$` | 97 |
| `app.js` | `#drawCodexBtn` | `$` | 98 |
| `app.js` | `#singleBtn` | `$` | 99 |
| `app.js` | `#tenBtn` | `$` | 100 |
| `app.js` | `#manyBtn` | `$` | 101 |
| `app.js` | `#drawWarehouseBtn` | `$` | 102 |
| `app.js` | `#autoSellBtn` | `$` | 103 |
| `app.js` | `#oddsBtn` | `$` | 104 |
| `app.js` | `#drawResultsPanel` | `$` | 105 |
| `app.js` | `#drawResultsClose` | `$` | 106 |
| `app.js` | `#resultSummary` | `$` | 107 |
| `app.js` | `#results` | `$` | 108 |
| `app.js` | `#collectionSummary` | `$` | 109 |
| `app.js` | `#collectionIssue` | `$` | 110 |
| `app.js` | `#collectionGrid` | `$` | 111 |
| `app.js` | `#collectionShowcase` | `$` | 112 |
| `app.js` | `#drawConfirm` | `$` | 113 |
| `app.js` | `#drawConfirmTitle` | `$` | 114 |
| `app.js` | `#drawConfirmPool` | `$` | 115 |
| `app.js` | `#drawConfirmCost` | `$` | 116 |
| `app.js` | `#drawConfirmLeft` | `$` | 117 |
| `app.js` | `#drawConfirmClose` | `$` | 118 |
| `app.js` | `#drawConfirmCancel` | `$` | 119 |
| `app.js` | `#drawConfirmOk` | `$` | 120 |
| `app.js` | `#modal` | `$` | 121 |
| `app.js` | `#modalTitle` | `$` | 122 |
| `app.js` | `#modalBody` | `$` | 123 |
| `app.js` | `#modalClose` | `$` | 124 |
| `app.js` | `#toast` | `$` | 125 |
| `app.js` | `[aria-selected="true"]` | `querySelector` | 626 |
| `app.js` | `b` | `querySelector` | 711 |
| `app.js` | `span` | `querySelector` | 715 |
| `app.js` | `#showcaseAutoBtn` | `querySelector` | 880 |
| `app.js` | `[data-showcase-instance]` | `querySelectorAll` | 881 |
| `app.js` | `[data-welfare]` | `querySelectorAll` | 999 |
| `app.js` | `#recoverForm` | `querySelector` | 1178 |
| `app.js` | `#recoverError` | `querySelector` | 1179 |
| `app.js` | `#recoverSubmit` | `querySelector` | 1180 |
| `app.js` | `#recoverCancel` | `querySelector` | 1181 |
| `app.js` | `#recoverEmail` | `querySelector` | 1185 |
| `app.js` | `#recoverCode` | `querySelector` | 1186 |
| `app.js` | `#recoverPassword` | `querySelector` | 1187 |
| `app.js` | `#recoverRepeat` | `querySelector` | 1188 |
| `app.js` | `#deleteGuestCancel` | `querySelector` | 1300 |
| `app.js` | `#deleteGuestConfirm` | `querySelector` | 1301 |
| `app.js` | `#deleteGuestError` | `querySelector` | 1302 |
| `app.js` | `#asCancel` | `querySelector` | 1479 |
| `app.js` | `#asSave` | `querySelector` | 1480 1502 |
| `app.js` | `#autoSellError` | `querySelector` | 1481 |
| `app.js` | `#asEnabled` | `querySelector` | 1484 |
| `app.js` | `#asSerial` | `querySelector` | 1486 |
| `app.js` | `#asHeavy` | `querySelector` | 1487 |
| `app.js` | `#asKeepLast` | `querySelector` | 1488 |
| `app.js` | `[data-as-enabled="${tier}"]` | `querySelector` | 1491 |
| `app.js` | `[data-as-keep="${tier}"]` | `querySelector` | 1492 |
| `app.js` | `#oddsClose` | `querySelector` | 1548 |
| `app.js` | `#bindCancel` | `querySelector` | 1570 |
| `app.js` | `#bindForm` | `querySelector` | 1571 |
| `app.js` | `#bindEmail` | `querySelector` | 1573 |
| `app.js` | `#bindPassword` | `querySelector` | 1574 |
| `app.js` | `#bindConfirm` | `querySelector` | 1575 |
| `app.js` | `#bindError` | `querySelector` | 1576 |
| `app.js` | `#bindSubmit` | `querySelector` | 1590 |
| `app.js` | `[data-instance-id], [data-copy]` | `closest` | 1663 |
| `app.js` | `.pass-tile` | `closest` | 1683 1688 |
| `app.js` | `.dex-form` | `closest` | 1694 |
| `app.js` | `[data-showcase-action]` | `closest` | 1698 |
| `app.js` | `[data-sub-back]` | `querySelectorAll` | 1708 |
| `app.js` | `button` | `closest` | 1730 |
| `app.js` | `button[data-series]` | `closest` | 1743 |
| `app.js` | `.rv` | `querySelector` | 1796 1891 |
| `app.js` | `.rv-skip` | `querySelector` | 1799 |
| `app.js` | `.tab-bar` | `querySelector` | 1849 |
| `card-viewer.js` | `selector`（非字面量） | `querySelector` | 194 |
| `card-viewer.js` | `button:not(:disabled, [hidden])` | `querySelectorAll` | 255 |
| `card-viewer.js` | `.cv-share` | `querySelector` | 255 |
| `card-viewer.js` | `button` | `closest` | 265 |
| `card-viewer.js` | `.cv-share` | `closest` | 266 |
| `card-viewer.js` | `[data-tool]` | `querySelectorAll` | 315 |
| `app.js` | `#stage` | `querySelector` | 16 |
| `app.js` | `.pl-tabs` | `querySelector` | 17 |
| `app.js` | `[data-do]` | `closest` | 78 |
| `app.js` | `[data-manual]` | `querySelector` | 83 |
| `arena.js` | `.du-rivals` | `querySelector` | 53 66 |
| `deck.js` | `[data-status]` | `querySelector` | 84 165 |
| `deck.js` | `.du-places` | `querySelector` | 94 |
| `deck.js` | `[data-cost]` | `querySelector` | 95 |
| `deck.js` | `.pl-bar` | `querySelector` | 96 |
| `deck.js` | `[data-do="slot"]` | `querySelectorAll` | 98 |
| `deck.js` | `[data-do="guard"]` | `querySelector` | 99 |
| `deck.js` | `.du-guard-mark` | `querySelectorAll` | 103 |
| `deck.js` | `.du-tile` | `querySelectorAll` | 108 |
| `deck.js` | `.du-why` | `querySelector` | 114 |
| `deck.js` | `[data-do="filter"]` | `querySelectorAll` | 119 |
| `deck.js` | `.du-none` | `querySelector` | 129 |
| `deck.js` | `[data-count]` | `querySelector` | 130 |
| `deck.js` | `.du-grid` | `querySelector` | 239 |
| `manual.js` | `.du-edge` | `querySelectorAll` | 56 |
| `manual.js` | `[data-demo]` | `querySelectorAll` | 142 |
| `match.js` | `selector`（非字面量） | `querySelector` | 24 |
| `match.js` | `.is-aimed, .will-flip` | `querySelectorAll` | 33 |
| `match.js` | `.du-hand.is-mine .du-slot` | `querySelectorAll` | 58 |
| `match.js` | `.du-cell` | `querySelectorAll` | 63 |
| `match.js` | `.is-picked, .is-hinted` | `querySelectorAll` | 156 |
| `match.js` | `[data-do]` | `closest` | 300 |
| `piece.js` | `.du-edge` | `querySelectorAll` | 40 |
| `pointer.js` | `.du-hand.is-mine .du-piece` | `closest` | 9 |
| `pointer.js` | `.du-cell` | `closest` | 10 |
| `pointer.js` | `.du-slot` | `closest` | 57 |
| `pointer.js` | `.du-cell[data-cell="${cell}"]` | `querySelector` | 91 |
| `pointer.js` | `.pl-scrim` | `querySelector` | 117 |
| `pointer.js` | `[data-do]` | `closest` | 127 |
| `rank.js` | `.du-ranks` | `querySelector` | 26 28 39 |
| `rank.js` | `.du-mine-box` | `querySelector` | 31 |
| `result.js` | `.du-result-go` | `querySelector` | 59 |
| `result.js` | `[data-at]` | `closest` | 60 |
| `result.js` | `.btn` | `querySelector` | 65 |
| `result.js` | `[data-coins]` | `querySelector` | 69 |
| `result.js` | `[data-points]` | `querySelector` | 70 |
| `table-motion.js` | `.du-hand.${side} .du-piece` | `querySelectorAll` | 27 |
| `table-motion.js` | `.du-shout` | `querySelector` | 38 |
| `table-motion.js` | `.du-hand.${side === 'me' ? 'is-mine' : 'is-foe'} .du-slot[data-slot="${slot}"]` | `querySelector` | 55 |
| `table-motion.js` | `.du-cell[data-cell="${cell}"]` | `querySelector` | 57 |
| `table-motion.js` | `.is-ghost` | `querySelector` | 59 |
| `table-motion.js` | `.du-board` | `querySelector` | 79 |
| `table-motion.js` | `.du-cell[data-cell="${cell}"] .du-piece:not(.is-ghost)` | `querySelector` | 90 136 |
| `table-motion.js` | `.du-tie` | `querySelector` | 121 |
| `table-motion.js` | `.du-count` | `querySelectorAll` | 124 |
| `table-motion.js` | `.du-edge` | `querySelectorAll` | 138 |
| `table-view.js` | `.du-tug-me` | `querySelector` | 65 |
| `table-view.js` | `.du-count.is-me` | `querySelector` | 66 |
| `table-view.js` | `.du-count.is-foe` | `querySelector` | 67 |
| `table-view.js` | `.du-tie` | `querySelector` | 68 |
| `table-view.js` | `.du-prompt` | `querySelector` | 75 |
| `table-view.js` | `.du-cell` | `querySelectorAll` | 83 |
| `table-view.js` | `.du-piece:not(.is-ghost)` | `querySelector` | 85 |
| `table-view.js` | `.du-hand.${side}` | `querySelector` | 93 |
| `table-view.js` | `.du-slot` | `querySelectorAll` | 94 |
| `versus.js` | `[data-decks]` | `querySelector` | 53 |
| `versus.js` | `[data-act="go"]` | `querySelector` | 54 |
| `app.js` | `#go` | `querySelector` | 22 |
| `app.js` | `#layer` | `querySelector` | 23 |
| `app.js` | `#tabs` | `querySelector` | 30 |
| `app.js` | `#rules` | `querySelector` | 31 32 |
| `app.js` | `#hud` | `querySelector` | 47 96 |
| `app.js` | `img[data-art]` | `matches` | 167 |
| `app.js` | `#stage` | `querySelector` | 198 |
| `app.js` | `.btn` | `querySelector` | 200 |
| `band.js` | `#stage` | `querySelector` | 8 |
| `band.js` | `#go` | `querySelector` | 9 |
| `band.js` | `[data-band-id]` | `closest` | 39 |
| `band.js` | `[data-band-id]` | `querySelectorAll` | 48 |
| `band.js` | `[data-band-ok]` | `closest` | 53 |
| `band.js` | `.ex-band-row` | `querySelector` | 62 |
| `band.js` | `.ex-hud-band [data-n]` | `querySelector` | 86 |
| `battle.js` | `#battle` | `querySelector` | 23 |
| `battle.js` | `selector`（非字面量） | `querySelector` | 54 |
| `battle.js` | `.ex-layer` | `$` | 55 |
| `battle.js` | `.ex-ground` | `$` | 62 |
| `battle.js` | `.ex-view` | `$` | 63 |
| `battle.js` | `.ex-units` | `$` | 63 |
| `battle.js` | `[data-pile="draw"]` | `$` | 67 |
| `battle.js` | `[data-pile="discard"]` | `$` | 67 |
| `battle.js` | `.ex-gauges` | `$` | 77 |
| `battle.js` | `.ex-peek` | `$` | 96 |
| `battle.js` | `.ex-hand` | `$` | 109 133 |
| `battle.js` | `.ex-focus` | `$` | 109 |
| `battle.js` | `.ex-aim` | `$` | 109 |
| `battle.js` | `.ex-ask` | `$` | 117 |
| `battle.js` | `.ex-halos` | `$` | 144 |
| `battle.js` | `.ex-foes` | `$` | 160 |
| `battle.js` | `.ex-turns` | `$` | 167 |
| `battle.js` | `[data-status]` | `closest` | 287 |
| `battle.js` | `[data-foe]` | `closest` | 288 |
| `battle.js` | `.ex-view` | `closest` | 290 |
| `battle.js` | `[data-aura]` | `closest` | 292 |
| `battle.js` | `.ex-view, .ex-ground` | `closest` | 298 |
| `battle.js` | `.ex-intent` | `querySelector` | 304 |
| `battle.js` | `[data-end]` | `closest` | 305 |
| `battle.js` | `[data-pile]` | `closest` | 309 310 |
| `battle.js` | `.ex-hand, .ex-focus` | `closest` | 312 |
| `battle.js` | `.pl-scrim` | `querySelector` | 319 |
| `board.js` | `selector`（非字面量） | `querySelector` | 12 |
| `board.js` | `.ex-mine` | `$` | 20 45 |
| `board.js` | `.ex-mine .ex-statuses` | `$` | 22 22 |
| `board.js` | `.ex-energy` | `$` | 49 |
| `board.js` | `b` | `querySelector` | 55 56 |
| `board.js` | `.ex-end` | `$` | 68 |
| `board.js` | `.ex-view` | `$` | 107 |
| `board.js` | `.ex-edge` | `$` | 108 |
| `board.js` | `.ex-strip [data-relic="${id}"]` | `querySelector` | 112 |
| `board.js` | `.ex-layer` | `$` | 123 |
| `coach.js` | `STEPS[index]?.[0]`（非字面量） | `querySelector` | 27 |
| `coach.js` | `b` | `querySelector` | 35 |
| `event-fx.js` | `.ex-cells > *, .ex-bottles > *, .ex-wires > *, .ex-square > *, .ex-cups > *` | `querySelectorAll` | 14 |
| `event-fx.js` | `.ex-auction li` | `querySelectorAll` | 71 |
| `event-fx.js` | `.ex-paddle` | `querySelector` | 74 |
| `event-fx.js` | `b` | `querySelector` | 76 |
| `event-fx.js` | `.ex-block` | `querySelector` | 88 |
| `event-fx.js` | `.ex-cups > :not(.ex-stake)` | `querySelectorAll` | 99 |
| `event-fx.js` | `.ex-wheel > div` | `querySelector` | 106 |
| `event-fx.js` | `selector`（非字面量） | `querySelectorAll` | 113 |
| `event-fx.js` | `.ex-gates > *` | `querySelectorAll` | 118 |
| `event-fx.js` | `.ex-fist` | `querySelectorAll` | 145 |
| `event-fx.js` | `.ex-set-cast` | `querySelector` | 169 |
| `event-fx.js` | `.ex-field > .ex-tile` | `querySelectorAll` | 176 176 |
| `event.js` | `#stage` | `querySelector` | 15 |
| `event.js` | `.ex-board` | `querySelector` | 88 113 124 129 173 185 |
| `event.js` | `[data-mark="${uid}"]` | `querySelector` | 88 |
| `event.js` | `[data-mark]` | `querySelectorAll` | 122 |
| `event.js` | `[data-choose="${id}"] b` | `querySelector` | 123 |
| `event.js` | `[data-mark]` | `closest` | 138 |
| `event.js` | `[data-opt], [data-choose], [data-dial], [data-undo]` | `closest` | 143 |
| `event.js` | `.ex-set` | `querySelector` | 154 |
| `event.js` | `[data-pet]` | `querySelector` | 175 |
| `event.js` | `[data-crowd]` | `querySelector` | 176 |
| `explain.js` | `[data-foe]` | `closest` | 20 |
| `explain.js` | `[data-gauge]` | `closest` | 34 |
| `explain.js` | `[data-ally]` | `closest` | 35 |
| `explain.js` | `[data-aura]` | `closest` | 36 |
| `foe.js` | `.ex-hp` | `querySelector` | 49 |
| `foe.js` | `b` | `querySelector` | 51 54 |
| `foe.js` | `.ex-shield` | `querySelector` | 52 |
| `foe.js` | `selector`（非字面量） | `querySelector` | 68 |
| `foe.js` | `.ex-under` | `$` | 83 |
| `foe.js` | `.ex-hp` | `$` | 85 111 |
| `foe.js` | `.ex-statuses` | `$` | 96 96 |
| `foe.js` | `.ex-intent` | `$` | 101 |
| `foe.js` | `.ex-guess` | `$` | 108 |
| `fx.js` | `.ex-power` | `querySelector` | 115 |
| `fx.js` | `.ex-banner` | `querySelector` | 133 |
| `gauges.js` | `[data-aura]` | `querySelectorAll` | 51 |
| `gauges.js` | `[data-gauge="${id}"]` | `querySelector` | 82 |
| `hand.js` | `[data-uid]` | `closest` | 198 216 |
| `hud.js` | `#hud` | `querySelector` | 10 |
| `hud.js` | `[data-sound]` | `querySelector` | 37 |
| `hud.js` | `[data-hud]` | `closest` | 67 |
| `hud.js` | `.ex-strip` | `querySelector` | 80 |
| `hud.js` | `[data-hud="chips"]` | `querySelector` | 112 |
| `hud.js` | `[data-n]` | `querySelectorAll` | 114 |
| `library.js` | `#stage` | `querySelector` | 11 |
| `library.js` | `.ex-seg` | `querySelector` | 51 |
| `library.js` | `.ex-shelf` | `querySelector` | 53 |
| `library.js` | `[data-book]` | `closest` | 66 |
| `library.js` | `[data-look]` | `closest` | 67 |
| `library.js` | `.btn` | `querySelector` | 76 |
| `lobby.js` | `#stage` | `querySelector` | 8 |
| `lobby.js` | `.ex-depth` | `querySelector` | 83 117 |
| `lobby.js` | `.ex-poster .pl-stamp` | `querySelector` | 84 |
| `lobby.js` | `[data-go], [data-depth]` | `closest` | 98 |
| `lobby.js` | `.ex-team` | `querySelector` | 118 |
| `map.js` | `#stage` | `querySelector` | 8 |
| `map.js` | `.ex-node.is-open, .ex-boss.is-open` | `closest` | 73 |
| `map.js` | `.ex-ahead` | `closest` | 75 |
| `moments.js` | `.ex-moment` | `querySelector` | 75 |
| `moments.js` | `.ex-set` | `querySelector` | 81 |
| `moments.js` | `strong` | `querySelector` | 82 |
| `offer.js` | `#stage` | `querySelector` | 10 |
| `offer.js` | `#go` | `querySelector` | 11 |
| `offer.js` | `[data-pick]` | `querySelectorAll` | 51 |
| `offer.js` | `[data-pick]` | `closest` | 59 |
| `offer.js` | `[data-chip]` | `closest` | 61 |
| `offer.js` | `[data-relic]` | `closest` | 64 |
| `offer.js` | `[data-take]` | `closest` | 70 |
| `offer.js` | `.ex-set` | `querySelector` | 86 |
| `pick.js` | `[data-choice]` | `querySelectorAll` | 20 |
| `pick.js` | `.ex-person` | `querySelector` | 64 |
| `pick.js` | `[data-choice]` | `closest` | 78 |
| `player.js` | `.ex-hud [data-band]` | `querySelector` | 259 |
| `result.js` | `#stage` | `querySelector` | 11 |
| `result.js` | `#go` | `querySelector` | 12 |
| `result.js` | `.ex-set` | `querySelector` | 58 |
| `result.js` | `.ex-total` | `querySelector` | 60 |
| `result.js` | `[data-end-go]` | `closest` | 67 |
| `rooms.js` | `#stage` | `querySelector` | 12 |
| `rooms.js` | `#go` | `querySelector` | 126 142 |
| `rooms.js` | `[data-room]` | `closest` | 132 |
| `squad.js` | `#stage` | `querySelector` | 12 |
| `squad.js` | `#go` | `querySelector` | 13 |
| `squad.js` | `selector`（非字面量） | `querySelector` | 14 |
| `squad.js` | `.ex-hero` | `$` | 49 |
| `squad.js` | `.ex-more` | `$` | 52 |
| `squad.js` | `.ex-faces` | `$` | 62 |
| `squad.js` | `.ex-pairs` | `$` | 68 95 |
| `squad.js` | `.ex-totals` | `$` | 81 |
| `squad.js` | `selector`（非字面量） | `closest` | 142 |
| `tales-b.js` | `button` | `querySelectorAll` | 31 73 |
| `tales-b.js` | `.ta-pool` | `querySelector` | 66 |
| `tales-b.js` | `.ta-book` | `querySelector` | 100 |
| `tales-b.js` | `.ta-bells .is-rung` | `querySelectorAll` | 136 |
| `tales-b.js` | `.ta-prop` | `querySelectorAll` | 137 |
| `tales-b.js` | `.ex-set` | `querySelector` | 150 |
| `tales-b.js` | `.ta-land` | `querySelector` | 172 |
| `tales-b.js` | `.ta-wheat` | `querySelectorAll` | 173 |
| `tales-b.js` | `.ta-roll ul` | `querySelector` | 209 |
| `tales-b.js` | `[data-tier]` | `querySelectorAll` | 210 |
| `tales-b.js` | `.ta-coffin` | `querySelector` | 211 218 |
| `tales-b.js` | `.is-pen` | `querySelector` | 212 |
| `tales-b.js` | `.ta-coffin b` | `querySelector` | 220 |
| `tales-kit.js` | `.ex-set-cast` | `querySelector` | 88 |
| `tales.js` | `.ta-hood .ex-card` | `querySelectorAll` | 26 |
| `tales.js` | `.ta-range button` | `querySelectorAll` | 45 |
| `tales.js` | `.ta-prop` | `querySelector` | 47 |
| `tales.js` | `.is-cut` | `querySelector` | 82 |
| `tales.js` | `.ta-bomb > div` | `querySelector` | 87 |
| `tales.js` | `.ex-set` | `querySelector` | 93 134 167 |
| `tales.js` | `.ta-bomb` | `querySelector` | 94 |
| `tales.js` | `.ta-row` | `querySelector` | 114 |
| `tales.js` | `.ta-badge` | `querySelector` | 121 |
| `tales.js` | `.ta-sword .ta-prop` | `querySelector` | 129 |
| `tales.js` | `.ta-street svg` | `querySelector` | 168 |
| `tales.js` | `.ta-memories > div` | `querySelectorAll` | 182 |
| `tales.js` | `.ex-card` | `querySelector` | 185 |
| `views.js` | `.ex-words` | `querySelector` | 26 |
| `views.js` | `[data-index]` | `querySelectorAll` | 62 |
| `index.html` | `meta[name="theme-color"]` | `querySelector` | 22 |
| `app.js` | `workspace` | `getElementById` | 33 |
| `app.js` | `modalRoot` | `getElementById` | 34 |
| `app.js` | `toastRoot` | `getElementById` | 35 |
| `app.js` | `topCoin` | `getElementById` | 155 |
| `app.js` | `topBag` | `getElementById` | 157 |
| `app.js` | `topInbox` | `getElementById` | 163 |
| `app.js` | `.tab-bar` | `querySelector` | 171 |
| `app.js` | `.tab-link` | `querySelectorAll` | 172 |
| `app.js` | `[data-keep]` | `querySelectorAll` | 192 194 |
| `app.js` | `friendCode` | `getElementById` | 392 |
| `app.js` | `fullscreenButton` | `getElementById` | 568 638 |
| `app.js` | `[data-close-scrim]` | `closest` | 617 |
| `app.js` | `a[href="../"]` | `closest` | 622 |
| `app.js` | `[data-nav]` | `closest` | 627 |
| `app.js` | `[data-action]` | `closest` | 633 |
| `ui-live.js` | `[data-${name}]` | `querySelector` | 16 21 |
| `ui-live.js` | `[data-${kind}-index="${index}"]` | `querySelector` | 28 |
| `ui-live.js` | `.unit-art img` | `querySelector` | 40 |
| `ui-live.js` | `[data-due]` | `querySelectorAll` | 86 |
| `guide.js` | `selector`（非字面量） | `querySelector` | 5 |
| `guide.js` | `#guideTrack` | `$` | 13 |
| `guide.js` | `.guide-carousel` | `$` | 14 |
| `guide.js` | `.guide-carousel-viewport` | `$` | 15 |
| `guide.js` | `#guideDots` | `$` | 16 |
| `guide.js` | `#guideCounter` | `$` | 17 |
| `guide.js` | `#noticeList` | `$` | 18 |
| `guide.js` | `#eventList` | `$` | 19 |
| `guide.js` | `#modal` | `$` | 20 |
| `guide.js` | `#modalBody` | `$` | 21 |
| `guide.js` | `#guideInfoClose` | `querySelector` | 30 |
| `guide.js` | `#guideMoreClose` | `querySelector` | 37 |
| `guide.js` | `button, a` | `closest` | 124 |
| `guide.js` | `[data-slide-index]` | `closest` | 160 |
| `guide.js` | `[data-notice-index]` | `closest` | 167 |
| `guide.js` | `[data-event-index]` | `closest` | 171 |
| `guide.js` | `#noticeMore` | `$` | 175 |
| `guide.js` | `#eventMore` | `$` | 176 |
| `home-play.js` | `[data-home-view="${view}"]` | `querySelector` | 40 |
| `home-play.js` | `.play-card-line` | `querySelector` | 41 |
| `home.js` | `selector`（非字面量） | `querySelector` | 4 |
| `home.js` | `#view-guide` | `$` | 35 |
| `home.js` | `#almanacDay` | `$` | 36 |
| `home.js` | `#almanacMonth` | `$` | 37 |
| `home.js` | `#almanacLines` | `$` | 38 |
| `home.js` | `#homeWelfare` | `$` | 39 |
| `home.js` | `#homeMarket` | `$` | 40 |
| `home.js` | `#homeRecent` | `$` | 41 |
| `home.js` | `#homeCodex` | `$` | 42 |
| `home.js` | `#homeCodexBar` | `$` | 43 |
| `home.js` | `#homePlay` | `$` | 45 |
| `home.js` | `button` | `closest` | 150 |
| `index.html` | `.in-note` | `querySelector` | 53 |
| `index.html` | `.in-skip` | `querySelector` | 54 |
| `index.html` | `#bootRetry` | `querySelector` | 55 |
| `intro.js` | `selector`（非字面量） | `querySelector` | 6 |
| `intro.js` | `#entry .in-view` | `$` | 59 |
| `intro.js` | `#entry` | `$` | 66 85 |
| `intro.js` | `.in-view` | `querySelector` | 87 |
| `intro.js` | `.in-count b` | `querySelector` | 87 |
| `intro.js` | `.in-bar i` | `querySelector` | 87 |
| `intro.js` | `.in-note` | `querySelector` | 88 |
| `intro.js` | `.entry-card` | `querySelector` | 88 |
| `intro.js` | `.entry-theme, .entry-card` | `closest` | 148 |
| `intro.js` | `#game` | `$` | 203 |
| `market.js` | `selector`（非字面量） | `querySelector` | 36 |
| `market.js` | `#view-market` | `$` | 65 |
| `market.js` | `#view-market .mk-main` | `$` | 66 |
| `market.js` | `#marketSheetTitle` | `$` | 67 |
| `market.js` | `#marketBrief` | `$` | 68 |
| `market.js` | `#marketFilters` | `$` | 69 |
| `market.js` | `#marketSort` | `$` | 70 |
| `market.js` | `#marketSymbols` | `$` | 71 |
| `market.js` | `#marketName` | `$` | 72 |
| `market.js` | `#marketCode` | `$` | 73 |
| `market.js` | `#marketStar` | `$` | 74 |
| `market.js` | `#marketPrice` | `$` | 75 |
| `market.js` | `#marketChange` | `$` | 76 |
| `market.js` | `#marketStats` | `$` | 77 |
| `market.js` | `#marketTicker` | `$` | 78 |
| `market.js` | `#marketFrames` | `$` | 79 |
| `market.js` | `#marketIndicators` | `$` | 80 |
| `market.js` | `#marketChart` | `$` | 81 |
| `market.js` | `#marketReadout` | `$` | 82 |
| `market.js` | `#marketLong` | `$` | 83 |
| `market.js` | `#marketShort` | `$` | 84 |
| `market.js` | `#marketCrowdBar` | `$` | 85 |
| `market.js` | `#marketMine` | `$` | 86 |
| `market.js` | `#marketModes` | `$` | 87 |
| `market.js` | `#marketSpotForm` | `$` | 88 |
| `market.js` | `#marketActions` | `$` | 89 |
| `market.js` | `#marketBuyBox` | `$` | 90 |
| `market.js` | `#marketSellBox` | `$` | 91 |
| `market.js` | `#marketAmount` | `$` | 92 |
| `market.js` | `#marketSpotEstimate` | `$` | 93 |
| `market.js` | `#marketBuy` | `$` | 94 |
| `market.js` | `#marketForm` | `$` | 95 |
| `market.js` | `#marketSides` | `$` | 96 |
| `market.js` | `#marketMargin` | `$` | 97 |
| `market.js` | `#marketLeverages` | `$` | 98 |
| `market.js` | `#marketTp` | `$` | 99 |
| `market.js` | `#marketSl` | `$` | 100 |
| `market.js` | `#marketEstimate` | `$` | 101 |
| `market.js` | `#marketSubmit` | `$` | 102 |
| `market.js` | `#marketTabs` | `$` | 103 |
| `market.js` | `#marketAccount` | `$` | 104 |
| `market.js` | `#marketSubs` | `$` | 105 |
| `market.js` | `#marketPanel` | `$` | 106 |
| `market.js` | `#marketRules` | `$` | 107 |
| `market.js` | `#marketFlash` | `$` | 108 |
| `market.js` | `#marketLegend` | `$` | 141 |
| `market.js` | `#marketTip` | `$` | 141 |
| `market.js` | `[data-${key}]` | `querySelectorAll` | 146 |
| `market.js` | `.mk-symbol` | `querySelectorAll` | 192 |
| `market.js` | `svg` | `querySelector` | 193 |
| `market.js` | `button` | `querySelectorAll` | 195 482 |
| `market.js` | `[data-available]` | `querySelectorAll` | 344 |
| `market.js` | `[data-overlay]` | `querySelectorAll` | 587 |
| `market.js` | `.content` | `closest` | 610 |
| `market.js` | `[data-max]` | `querySelector` | 629 |
| `market.js` | `#marketProtect` | `$` | 715 |
| `market.js` | `#protectTp` | `$` | 718 |
| `market.js` | `#protectSl` | `$` | 718 |
| `market.js` | `[data-sheet-close]` | `closest` | 851 |
| `market.js` | `button` | `closest` | 855 |
| `motion.js` | `meta[name="theme-color"]:not([media])` | `querySelector` | 68 |
| `play-frame.js` | `button` | `querySelector` | 36 |
| `play-frame.js` | `link[rel="stylesheet"], link[rel="modulepreload"], link[rel="preload"], script[src]` | `querySelectorAll` | 152 |
| `sheet.js` | `script, .pl-toasts` | `matches` | 16 |
| `sheet.js` | `.pl-sheet-body` | `querySelector` | 42 |
| `sheet.js` | `.pl-sheet-foot` | `querySelector` | 43 |
| `sheet.js` | `h2` | `querySelector` | 52 |
| `sheet.js` | `.pl-sheet-head span` | `querySelector` | 53 |
| `sheet.js` | `[data-act]` | `closest` | 82 |
| `shell.js` | `[data-balance]` | `querySelectorAll` | 45 |
| `shell.js` | `[data-tab]` | `querySelectorAll` | 81 |
| `shell.js` | `[data-tab]` | `closest` | 94 |
| `shell.js` | `[data-sound]` | `querySelectorAll` | 101 |
| `shell.js` | `[data-leave]` | `closest` | 109 |
| `shell.js` | `[data-sound]` | `closest` | 114 |
| `shell.js` | `[data-sfx], .btn, .pl-tab, .pl-top-btn` | `closest` | 120 |
| `theme.js` | `meta[name="theme-color"]` | `querySelector` | 13 |
| `profile-edit.js` | `selector`（非字面量） | `querySelector` | 103 |
| `profile-edit.js` | `.pf-face` | `$` | 104 |
| `profile-edit.js` | `.pf-zoom input` | `$` | 105 |
| `profile-edit.js` | `.form-error` | `$` | 106 |
| `profile-edit.js` | `.pf-file` | `$` | 114 121 |
| `profile-edit.js` | `.pf-zoom` | `$` | 130 140 |
| `profile-edit.js` | `.pf-clear` | `$` | 131 136 141 |
| `profile-edit.js` | `.pf-cancel` | `$` | 143 |
| `profile-edit.js` | `form` | `$` | 144 |
| `profile-edit.js` | `[name=nickname]` | `$` | 146 |
| `profile-edit.js` | `[type=submit]` | `$` | 151 |
| `quality.js` | `.quality-list` | `querySelector` | 53 |
| `quality.js` | `[data-quality]` | `closest` | 59 |
| `reveal.js` | `selector`（非字面量） | `querySelector` | 45 |
| `reveal.js` | `.rv-view` | `querySelector` | 108 |
| `reveal.js` | `.rv-aura` | `querySelector` | 109 |
| `reveal.js` | `.rv-hint` | `querySelector` | 110 |
| `reveal.js` | `.hb-face img` | `querySelectorAll` | 309 |
| `reveal.js` | `.rv-wall` | `querySelector` | 310 |
| `reveal.js` | `.rv-spot` | `querySelector` | 311 |
| `reveal.js` | `img` | `querySelector` | 331 |
| `reveal.js` | `.hb` | `closest` | 379 |
| `share-card.js` | `selector`（非字面量） | `querySelector` | 70 |
| `share-card.js` | `button` | `closest` | 93 |
| `showcase.js` | `#showcaseContent` | `querySelector` | 6 |
| `showcase.js` | `.showcase-art img` | `querySelector` | 81 |
| `showcase.js` | `[data-open]` | `querySelector` | 97 |
| `showcase.js` | `#showcaseOpen3d` | `querySelector` | 98 |
| `showcase.js` | `#showcaseCopyLink` | `querySelector` | 99 101 |
| `update.js` | `#meApp` | `querySelector` | 35 |
| `update.js` | `#entryApp` | `querySelector` | 36 |
| `update.js` | `span` | `querySelector` | 48 |
| `update.js` | `.me-value` | `querySelector` | 49 |
| `update.js` | `script[src*="app.js"]` | `querySelector` | 61 |
| `update.js` | `#modalBody` | `querySelector` | 83 |
| `update.js` | `[data-update="later"]` | `querySelector` | 84 |
| `update.js` | `[data-update="now"]` | `querySelector` | 88 143 |
| `warehouse.js` | `selector`（非字面量） | `querySelector` | 6 |
| `warehouse.js` | `#inventorySummary` | `$` | 31 |
| `warehouse.js` | `#warehouseBar` | `$` | 31 |
| `warehouse.js` | `#inventoryList` | `$` | 31 |
| `warehouse.js` | `#warehouseTidy` | `$` | 31 |
| `warehouse.js` | `.content` | `$` | 70 |
| `warehouse.js` | `span` | `querySelector` | 80 |
| `warehouse.js` | `#whTidy` | `$` | 119 |
| `warehouse.js` | `[data-cancel]` | `querySelector` | 132 163 |
| `warehouse.js` | `[data-go]` | `querySelector` | 133 164 |
| `warehouse.js` | `[data-special]` | `querySelector` | 134 |
| `warehouse.js` | `#whStack` | `$` | 162 |
| `warehouse.js` | `[data-copy]` | `closest` | 166 |
| `warehouse.js` | `[data-star]` | `closest` | 181 |
| `warehouse.js` | `[data-stack]` | `closest` | 183 |
| `warehouse.js` | `.pass-tile` | `closest` | 191 195 |

## HTML id 索引

| 作用域 | id | HTML 中定义 | JS 模板中创建 | CSS 引用 | JS 引用 |
|---|---|---|---|---|---|
| `pass` | `almanacDay` | index.html:149 |  |  | home.js:36 |
| `pass` | `almanacLines` | index.html:150 |  |  | home.js:38 |
| `pass` | `almanacMonth` | index.html:149 |  |  | home.js:37 |
| `pass` | `asCancel` |  | app.js:1457 |  |  |
| `pass` | `asEnabled` |  | app.js:1457 |  |  |
| `pass` | `asHeavy` |  | app.js:1457 |  |  |
| `pass` | `asKeepLast` |  | app.js:1457 |  |  |
| `pass` | `asSave` |  | app.js:1457 |  |  |
| `pass` | `asSerial` |  | app.js:1457 |  |  |
| `pass` | `authConfirm` |  | intro.js:36 |  |  |
| `pass` | `authConfirmWrap` |  | intro.js:36 |  |  |
| `pass` | `authEmail` |  | intro.js:36 |  |  |
| `pass` | `authError` |  | intro.js:36 |  |  |
| `pass` | `authForm` |  | intro.js:36 | intro.css:151 intro.css:156 intro.css:157 | app.js:54 |
| `pass` | `authLoginTab` |  | intro.js:36 |  |  |
| `pass` | `authPassword` |  | intro.js:36 |  |  |
| `pass` | `authRegisterTab` |  | intro.js:36 |  |  |
| `pass` | `authSubmit` |  | intro.js:36 |  |  |
| `pass` | `autoSellBtn` | index.html:210 |  |  | app.js:103 |
| `pass` | `autoSellError` |  | app.js:1457 |  |  |
| `pass` | `balance` | index.html:109 |  | style.css:149 style.css:476 style.css:490 style.css:645 style.css:655 ui.css:9 | app.js:65 |
| `pass` | `balanceButton` | index.html:107 |  |  | app.js:64 |
| `pass` | `balanceExact` | index.html:113 |  |  | app.js:67 |
| `pass` | `balancePopover` | index.html:111 |  |  | app.js:66 |
| `pass` | `balanceWrap` | index.html:106 |  |  | app.js:63 |
| `pass` | `battle` | index.html:130 |  |  | battle.js:23 |
| `pass` | `bindButton` | index.html:406 |  |  | app.js:69 |
| `pass` | `bindCancel` |  | app.js:1553 |  |  |
| `pass` | `bindConfirm` |  | app.js:1553 |  |  |
| `pass` | `bindEmail` |  | app.js:1553 |  |  |
| `pass` | `bindError` |  | app.js:1553 |  |  |
| `pass` | `bindForm` |  | app.js:1553 |  |  |
| `pass` | `bindPassword` |  | app.js:1553 |  |  |
| `pass` | `bindSubmit` |  | app.js:1553 |  |  |
| `pass` | `bootRetry` | index.html:88 |  |  | index.html:55 |
| `pass` | `collectionGrid` | index.html:393 |  | style.css:848 style.css:851 | app.js:111 |
| `pass` | `collectionIssue` | index.html:389 |  |  | app.js:110 |
| `pass` | `collectionShowcase` | index.html:392 |  |  | app.js:112 |
| `pass` | `collectionSummary` | index.html:386 |  |  | app.js:109 |
| `pass` | `deleteGuestButton` | index.html:427 |  |  | app.js:70 |
| `pass` | `deleteGuestCancel` |  | app.js:1286 |  |  |
| `pass` | `deleteGuestConfirm` |  | app.js:1286 |  |  |
| `pass` | `deleteGuestError` |  | app.js:1286 |  |  |
| `pass` | `drawBox` | index.html:201 |  |  | app.js:94 |
| `pass` | `drawCodexBtn` | index.html:202 |  |  | app.js:98 |
| `pass` | `drawConfirm` | index.html:443 |  |  | app.js:113 |
| `pass` | `drawConfirmCancel` | index.html:455 |  |  | app.js:119 |
| `pass` | `drawConfirmClose` | index.html:447 |  |  | app.js:118 |
| `pass` | `drawConfirmCost` | index.html:451 |  |  | app.js:116 |
| `pass` | `drawConfirmLeft` | index.html:452 |  |  | app.js:117 |
| `pass` | `drawConfirmOk` | index.html:456 |  |  | app.js:120 |
| `pass` | `drawConfirmPool` | index.html:450 |  |  | app.js:115 |
| `pass` | `drawConfirmTitle` | index.html:446 |  |  | app.js:114 |
| `pass` | `drawLede` | index.html:198 |  | draw.css:120 | app.js:93 |
| `pass` | `drawPoolNote` | index.html:199 |  |  | app.js:91 |
| `pass` | `drawResultsClose` | index.html:225 |  |  | app.js:106 |
| `pass` | `drawResultsPanel` | index.html:219 |  |  | app.js:105 |
| `pass` | `drawRoster` | index.html:204 |  |  | app.js:96 |
| `pass` | `drawRosterLit` | index.html:204 |  |  | app.js:97 |
| `pass` | `drawShowcase` | index.html:203 |  |  | app.js:95 |
| `pass` | `drawTitle` | index.html:197 |  |  | app.js:92 |
| `pass` | `drawWarehouseBtn` | index.html:211 |  |  | app.js:102 |
| `pass` | `entry` | index.html:80 |  |  | intro.js:59 intro.js:66 intro.js:85 |
| `pass` | `entryApp` |  | intro.js:36 |  |  |
| `pass` | `entryTheme` |  | intro.js:59 |  |  |
| `pass` | `entryTitle` |  | intro.js:36 |  |  |
| `pass` | `eventList` | index.html:188 |  |  | guide.js:19 |
| `pass` | `eventMore` | index.html:186 |  |  | guide.js:176 |
| `pass` | `friendCode` |  | ui-friends.js:71 |  | app.js:392 |
| `pass` | `fullscreenButton` | index.html:107 index.html:116 |  |  | app.js:79 app.js:568 app.js:638 |
| `pass` | `g-back` | index.html:38 |  |  |  |
| `pass` | `g-book` | index.html:50 |  |  |  |
| `pass` | `g-farm` | index.html:63 |  |  |  |
| `pass` | `g-fullscreen` | index.html:54 |  |  |  |
| `pass` | `g-inn` | index.html:80 |  |  |  |
| `pass` | `g-mail` | index.html:46 |  |  |  |
| `pass` | `g-overview` | index.html:57 |  |  |  |
| `pass` | `g-paw` | index.html:69 |  |  |  |
| `pass` | `g-process` | index.html:76 |  |  |  |
| `pass` | `g-users` | index.html:86 |  |  |  |
| `pass` | `g-warehouse` | index.html:41 |  |  |  |
| `pass` | `game` | index.html:93 |  | home-play.css:107 ui.css:326 | app.js:50 intro.js:203 |
| `pass` | `go` | index.html:131 |  | loot.css:57 loot.css:58 | app.js:22 band.js:9 offer.js:11 result.js:12 rooms.js:126 rooms.js:142 squad.js:13 |
| `pass` | `guestButton` |  | intro.js:36 |  |  |
| `pass` | `guideCounter` | index.html:141 |  |  | guide.js:17 |
| `pass` | `guideDots` | index.html:140 |  |  | guide.js:16 |
| `pass` | `guideInfoClose` |  | guide.js:29 |  |  |
| `pass` | `guideMoreClose` |  | guide.js:36 |  |  |
| `pass` | `guideTrack` | index.html:137 |  |  | guide.js:13 |
| `pass` | `hero` | index.html:195 |  |  |  |
| `pass` | `homeCodex` | index.html:153 |  |  | home.js:42 |
| `pass` | `homeCodexBar` | index.html:154 |  |  | home.js:43 |
| `pass` | `homeMarket` | index.html:164 |  |  | home.js:40 |
| `pass` | `homePlay` | index.html:145 |  |  | home.js:45 |
| `pass` | `homeRecent` | index.html:172 |  |  | home.js:41 |
| `pass` | `homeWelfare` | index.html:156 |  |  | home.js:39 |
| `pass` | `hud` | index.html:123 |  |  | app.js:47 app.js:96 hud.js:10 |
| `pass` | `i-book` | index.html:66 |  |  |  |
| `pass` | `i-box` | index.html:65 |  |  |  |
| `pass` | `i-chevron` | index.html:77 |  |  | quality.js:42 |
| `pass` | `i-download` | index.html:76 |  |  |  |
| `pass` | `i-draw` | index.html:61 |  |  |  |
| `pass` | `i-edit` | index.html:68 |  |  |  |
| `pass` | `i-exit` | index.html:75 |  |  |  |
| `pass` | `i-farm` | index.html:62 |  |  |  |
| `pass` | `i-gift` | index.html:67 |  |  |  |
| `pass` | `i-home` | index.html:60 |  |  |  |
| `pass` | `i-lock` | index.html:74 |  |  |  |
| `pass` | `i-mail` | index.html:73 |  |  |  |
| `pass` | `i-market` | index.html:63 |  |  |  |
| `pass` | `i-me` | index.html:64 |  |  |  |
| `pass` | `i-moon` | index.html:71 |  |  |  |
| `pass` | `i-odds` | index.html:70 |  |  |  |
| `pass` | `i-sell` | index.html:69 |  |  |  |
| `pass` | `i-sun` | index.html:72 |  |  |  |
| `pass` | `inBig` |  | intro.js:19 |  |  |
| `pass` | `inLower` |  | intro.js:19 |  |  |
| `pass` | `inUpper` |  | intro.js:19 |  |  |
| `pass` | `inventoryList` | index.html:374 |  |  | warehouse.js:31 |
| `pass` | `inventorySummary` | index.html:369 |  |  | warehouse.js:31 |
| `pass` | `layer` | index.html:132 |  |  | app.js:23 |
| `pass` | `logoutButton` | index.html:426 |  |  | app.js:71 |
| `pass` | `manyBtn` | index.html:216 |  |  | app.js:101 |
| `pass` | `marketAccount` | index.html:353 |  |  | market.js:104 |
| `pass` | `marketActions` | index.html:296 |  |  | market.js:89 |
| `pass` | `marketAmount` | index.html:302 |  |  | market.js:92 |
| `pass` | `marketBrief` | index.html:234 |  |  | market.js:68 |
| `pass` | `marketBuy` | index.html:312 |  |  | market.js:94 |
| `pass` | `marketBuyBox` | index.html:300 |  |  | market.js:90 |
| `pass` | `marketChange` | index.html:261 |  |  | market.js:76 |
| `pass` | `marketChart` | index.html:271 |  |  | market.js:81 |
| `pass` | `marketCode` | index.html:257 |  |  | market.js:73 |
| `pass` | `marketCrowdBar` | index.html:275 |  |  | market.js:85 |
| `pass` | `marketEstimate` | index.html:336 |  |  | market.js:101 |
| `pass` | `marketFilters` | index.html:236 |  |  | market.js:69 |
| `pass` | `marketFlash` | index.html:358 |  |  | market.js:108 |
| `pass` | `marketForm` | index.html:314 |  |  | market.js:95 |
| `pass` | `marketFrames` | index.html:266 |  |  | market.js:79 |
| `pass` | `marketIndicators` | index.html:267 |  |  | market.js:80 |
| `pass` | `marketLegend` | index.html:270 |  |  | market.js:141 |
| `pass` | `marketLeverages` | index.html:328 |  |  | market.js:98 |
| `pass` | `marketLong` | index.html:275 |  |  | market.js:83 |
| `pass` | `marketMargin` | index.html:320 |  |  | market.js:97 |
| `pass` | `marketMine` | index.html:276 |  |  | market.js:86 |
| `pass` | `marketModes` | index.html:291 |  |  | market.js:87 |
| `pass` | `marketName` | index.html:256 |  |  | market.js:72 |
| `pass` | `marketPanel` | index.html:355 |  |  | market.js:106 |
| `pass` | `marketPrice` | index.html:261 |  |  | market.js:75 |
| `pass` | `marketProtect` |  | market.js:707 |  |  |
| `pass` | `marketReadout` | index.html:273 |  |  | market.js:82 |
| `pass` | `marketRules` | index.html:350 |  |  | market.js:107 |
| `pass` | `marketSellBox` | index.html:310 |  |  | market.js:91 |
| `pass` | `marketSheetTitle` | index.html:288 |  |  | market.js:67 |
| `pass` | `marketShort` | index.html:275 |  |  | market.js:84 |
| `pass` | `marketSides` | index.html:315 |  |  | market.js:96 |
| `pass` | `marketSl` | index.html:333 |  |  | market.js:100 |
| `pass` | `marketSort` | index.html:243 |  |  | market.js:70 |
| `pass` | `marketSpotEstimate` | index.html:311 |  |  | market.js:93 |
| `pass` | `marketSpotForm` | index.html:295 |  |  | market.js:88 |
| `pass` | `marketStar` | index.html:258 |  |  | market.js:74 |
| `pass` | `marketStats` | index.html:262 |  |  | market.js:77 |
| `pass` | `marketSubmit` | index.html:337 |  |  | market.js:102 |
| `pass` | `marketSubs` | index.html:354 |  |  | market.js:105 |
| `pass` | `marketSymbols` | index.html:249 |  |  | market.js:71 |
| `pass` | `marketTabs` | index.html:344 |  |  | market.js:103 |
| `pass` | `marketTicker` | index.html:264 |  |  | market.js:78 |
| `pass` | `marketTip` | index.html:272 |  |  | market.js:141 |
| `pass` | `marketTp` | index.html:332 |  |  | market.js:99 |
| `pass` | `meApp` | index.html:423 |  |  | update.js:35 |
| `pass` | `meAutoSell` | index.html:413 |  |  | app.js:77 |
| `pass` | `meAvatar` | index.html:400 |  |  | app.js:72 |
| `pass` | `meCollection` | index.html:411 |  |  | app.js:76 |
| `pass` | `meInventory` | index.html:410 |  |  | app.js:75 |
| `pass` | `meName` | index.html:402 |  |  | app.js:73 |
| `pass` | `meQuality` | index.html:417 |  |  | app.js:78 |
| `pass` | `meStats` | index.html:407 |  |  | app.js:74 |
| `pass` | `modal` | index.html:433 |  |  | app.js:121 guide.js:20 |
| `pass` | `modalBody` | index.html:439 |  |  | app.js:123 guide.js:21 update.js:83 |
| `pass` | `modalClose` | index.html:437 |  | update.css:6 | app.js:124 |
| `pass` | `modalRoot` | index.html:125 |  |  | app.js:34 |
| `pass` | `modalTitle` | index.html:436 |  |  | app.js:122 |
| `pass` | `myFarmId` |  | ui-friends.js:71 |  |  |
| `pass` | `noticeList` | index.html:180 |  |  | guide.js:18 |
| `pass` | `noticeMore` | index.html:178 |  |  | guide.js:175 |
| `pass` | `oddsBtn` | index.html:209 |  |  | app.js:104 |
| `pass` | `oddsClose` |  | app.js:1535 |  |  |
| `pass` | `playerLine` | index.html:403 |  |  | app.js:68 |
| `pass` | `poolList` | index.html:193 |  |  | app.js:90 |
| `pass` | `protectSl` |  | market.js:707 |  |  |
| `pass` | `protectTp` |  | market.js:707 |  |  |
| `pass` | `recoverCancel` |  | app.js:1161 |  |  |
| `pass` | `recoverCode` |  | app.js:1161 |  |  |
| `pass` | `recoverEmail` |  | app.js:1161 |  |  |
| `pass` | `recoverError` |  | app.js:1161 |  |  |
| `pass` | `recoverForm` |  | app.js:1161 |  |  |
| `pass` | `recoverLink` |  | intro.js:36 |  |  |
| `pass` | `recoverPassword` |  | app.js:1161 |  |  |
| `pass` | `recoverRepeat` |  | app.js:1161 |  |  |
| `pass` | `recoverSubmit` |  | app.js:1161 |  |  |
| `pass` | `results` | index.html:227 |  |  | app.js:108 |
| `pass` | `resultSummary` | index.html:223 |  |  | app.js:107 |
| `pass` | `rules` | index.html:118 |  |  | app.js:31 app.js:32 |
| `pass` | `showcaseAutoBtn` |  | app.js:873 |  |  |
| `pass` | `showcaseContent` | showcase.html:19 |  |  | showcase.js:6 |
| `pass` | `showcaseCopyLink` |  | showcase.js:68 |  |  |
| `pass` | `showcaseOpen3d` |  | showcase.js:68 |  |  |
| `pass` | `singleBtn` | index.html:214 |  |  | app.js:99 |
| `pass` | `stage` | index.html:61 index.html:125 |  |  | app.js:16 app.js:198 band.js:8 event.js:15 library.js:11 lobby.js:8 map.js:8 offer.js:10 …+3 |
| `pass` | `tabs` | index.html:134 |  |  | app.js:30 |
| `pass` | `tenBtn` | index.html:215 |  |  | app.js:100 |
| `pass` | `themeToggle` | index.html:419 |  |  | app.js:80 |
| `pass` | `themeWash` | index.html:463 |  |  | app.js:82 |
| `pass` | `toast` | index.html:461 |  |  | app.js:125 |
| `pass` | `toastRoot` | index.html:126 |  |  | app.js:35 |
| `pass` | `topBag` | index.html:101 |  |  | app.js:157 |
| `pass` | `topCoin` | index.html:99 |  |  | app.js:155 |
| `pass` | `topInbox` | index.html:104 |  |  | app.js:163 |
| `pass` | `view-collection` | index.html:378 |  |  | app.js:88 |
| `pass` | `view-draw` | index.html:192 |  |  | app.js:85 |
| `pass` | `view-guide` | index.html:134 |  |  | app.js:84 home.js:35 |
| `pass` | `view-inventory` | index.html:361 |  | warehouse.css:44 | app.js:87 |
| `pass` | `view-market` | index.html:231 |  |  | app.js:86 market.js:65 market.js:66 |
| `pass` | `view-me` | index.html:397 |  |  | app.js:89 |
| `pass` | `warehouseBar` | index.html:373 |  |  | warehouse.js:31 |
| `pass` | `warehouseTidy` | index.html:371 |  |  | warehouse.js:31 |
| `pass` | `whStack` |  | warehouse.js:156 |  |  |
| `pass` | `whTidy` |  | warehouse.js:118 |  |  |
| `pass` | `workspace` | index.html:113 |  |  | app.js:33 |
| `card3d-all` | `countLabel` | gallery.html:14 |  |  | gallery.js:26 |
| `card3d-all` | `grid` | gallery.html:33 render-local.html:11 render-print-sheet.html:14 render-print.html:11 render.html:11 |  |  | gallery.js:21 render.js:69 |
| `card3d-all` | `issue` | gallery.html:18 |  |  | gallery.js:23 |
| `card3d-all` | `rarity` | gallery.html:24 |  |  | gallery.js:25 |
| `card3d-all` | `search` | gallery.html:17 |  |  | gallery.js:22 |
| `card3d-all` | `stage` | gallery.html:19 |  |  | gallery.js:24 |
| `card3d` | `modeLabel` | index.html:21 |  |  | index.html:161 |
| `card3d` | `stateChip` | index.html:97 |  |  | index.html:162 |

## HTML 中的 data-* 属性

| 位置 | 元素 | 属性 | 值 |
|---|---|---|---|
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):9 | `body` | `data-mode` | `front` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):135 | `button` | `data-action` | `flip` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):139 | `button` | `data-action` | `holo` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):143 | `button` | `data-action` | `share` |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):2 | `html` | `data-mode` | `duel` |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):47 | `a` | `data-leave` | `` |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):53 | `b` | `data-balance` | `` |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):54 | `button` | `data-manual` | `` |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):57 | `button` | `data-sound` | `` |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):2 | `html` | `data-mode` | `expedition` |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):111 | `a` | `data-leave` | `` |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):117 | `b` | `data-balance` | `` |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):119 | `button` | `data-sound` | `` |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):136 | `button` | `data-tab` | `lobby` |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):137 | `button` | `data-tab` | `codex` |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):138 | `button` | `data-tab` | `rank` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):100 | `button` | `data-action` | `open-warehouse` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):103 | `button` | `data-action` | `open-inbox` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):106 | `button` | `data-action` | `open-guide` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):117 | `button` | `data-nav` | `overview` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):118 | `button` | `data-nav` | `farm` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):119 | `button` | `data-nav` | `ranch` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):120 | `button` | `data-nav` | `process` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):121 | `button` | `data-nav` | `inn` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):122 | `button` | `data-nav` | `friends` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):80 | `section#entry` | `data-phase` | `load` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):126 | `button` | `data-view` | `guide` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):127 | `button` | `data-view` | `draw` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):128 | `button` | `data-view` | `farm` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):129 | `button` | `data-view` | `market` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):130 | `button` | `data-view` | `me` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):152 | `button` | `data-home-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):162 | `button` | `data-home-symbol` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):170 | `button` | `data-home-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):237 | `button` | `data-filter` | `all` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):238 | `button` | `data-filter` | `star` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):239 | `button` | `data-filter` | `futures` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):240 | `button` | `data-filter` | `equity` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):244 | `button` | `data-sort` | `name` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):246 | `button` | `data-sort` | `price` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):247 | `button` | `data-sort` | `change` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):255 | `button` | `data-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):264 | `button#marketTicker` | `data-open-feed` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):280 | `button` | `data-sheet` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):281 | `button` | `data-sheet` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):283 | `div` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):289 | `button` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):292 | `button` | `data-mode` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):293 | `button` | `data-mode` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):297 | `button` | `data-action` | `buy` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):298 | `button` | `data-action` | `sell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):301 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):304 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):305 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):306 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):307 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):316 | `button` | `data-side` | `long` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):317 | `button` | `data-side` | `short` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):319 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):322 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):323 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):324 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):325 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):345 | `button` | `data-tab` | `quotes` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):346 | `button` | `data-tab` | `positions` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):347 | `button` | `data-tab` | `feed` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):348 | `button` | `data-tab` | `rank` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):363 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):380 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):399 | `button` | `data-action` | `profile` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):410 | `button` | `data-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):411 | `button` | `data-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):412 | `button` | `data-action` | `welfare` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):413 | `button` | `data-action` | `autosell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):414 | `button` | `data-action` | `odds` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):417 | `button#meQuality` | `data-action` | `quality` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):423 | `button#meApp` | `data-action` | `app` |

## JS 字符串 / 模板里的 data-* 属性

| 文件 | 属性 | 出现的值 | 行 |
|---|---|---|---|
| `render.js` | `data-key` | `${esc(card.key)}` | 16 |
| `render.js` | `data-serial` | `${esc(card.serial)}` | 16 |
| `render.js` | `data-name` |  | 16 |
| `render.mjs` | `data-dir` |  | 54 |
| `still.mjs` | `data-dir` |  | 54 |
| `app.js` | `data-series` | `${number}` | 624 |
| `app.js` | `data-instance-id` | `${…} aria-label=` `${esc(item.instance_id)}` | 727 |
| `app.js` | `data-result-index` | `${index}` | 758 |
| `app.js` | `data-showcase-action` | `draw` `view` `pick` `share` `reset` | 814 828 837 |
| `app.js` | `data-showcase-instance` | `${esc(item.instance_id)}` | 849 |
| `app.js` | `data-card-key` | `${esc(card.key)}` | 960 |
| `app.js` | `data-source` | `${issue.number}` | 971 |
| `app.js` | `data-welfare` | `checkin` `relief` | 990 |
| `app.js` | `data-as-enabled` | `${tier}` | 1452 1491 |
| `app.js` | `data-as-keep` | `${tier}` | 1452 1492 |
| `card-viewer.js` | `data-close` |  | 166 |
| `card-viewer.js` | `data-share` |  | 166 |
| `card-viewer.js` | `data-tool` | `flip` `light` `close` `${tool}` | 166 215 290 |
| `app.js` | `data-tab` | `${name}` | 19 |
| `app.js` | `data-do` | `reload` | 48 |
| `arena.js` | `data-do` | `claim` `guard` `fight` `retry` `refresh` | 15 32 35 43 68 77 |
| `arena.js` | `data-id` | `${id}` | 43 |
| `deck.js` | `data-do` | `toggle` `slot` `guard` `filter` `auto` | 65 75 98 99 119 213 215 216 |
| `deck.js` | `data-key` | `${card.key}` `${key}` | 65 75 |
| `deck.js` | `data-sfx` | `none` `tap` | 65 75 213 215 |
| `deck.js` | `data-act` | `pick` | 194 |
| `deck.js` | `data-value` | `${value}` | 194 |
| `deck.js` | `data-slot` | `${at}` | 213 |
| `deck.js` | `data-name` | `${name}` | 215 |
| `deck.js` | `data-cost` |  | 216 |
| `deck.js` | `data-status` |  | 216 |
| `deck.js` | `data-count` |  | 216 |
| `home.js` | `data-do` | `resume` `today` `keeper` | 10 32 37 40 52 |
| `home.js` | `data-sfx` | `tap` | 10 37 52 |
| `home.js` | `data-long` |  | 16 |
| `home.js` | `data-id` | `${keeper.id}` `${id}` | 40 52 |
| `lesson.js` | `data-act` | `close` | 87 |
| `manual.js` | `data-demo` | `${code}` | 51 |
| `manual.js` | `data-act` | `lesson` | 125 |
| `match.js` | `data-cell` | `${cell}` `${at}` | 44 49 |
| `match.js` | `data-do` | `retry` | 118 |
| `piece.js` | `data-at` | `${at}` | 13 |
| `piece.js` | `data-key` | `${key}` | 23 |
| `pointer.js` | `data-cell` | `${cell}` | 91 |
| `rank.js` | `data-do` | `fight` `retry` | 30 41 |
| `result.js` | `data-coins` |  | 12 |
| `result.js` | `data-points` |  | 15 |
| `result.js` | `data-at` | `${at}` | 46 |
| `table-motion.js` | `data-slot` | `${slot}` | 55 |
| `table-motion.js` | `data-cell` | `${cell}` | 57 90 136 |
| `table-view.js` | `data-slot` | `${slot}` | 13 14 17 |
| `table-view.js` | `data-cell` | `${cell}` | 25 |
| `table-view.js` | `data-do` | `skip` `forfeit` `leave` `rules` | 43 44 45 49 |
| `table-view.js` | `data-sfx` | `tap` | 49 |
| `versus.js` | `data-act` | `deck` `edit` `go` | 29 32 54 63 |
| `versus.js` | `data-at` | `${at}` | 29 |
| `versus.js` | `data-decks` |  | 59 |
| `art.js` | `data-art` |  | 32 |
| `band.js` | `data-band-id` | `${band.id}` | 30 |
| `band.js` | `data-band-ok` |  | 35 |
| `band.js` | `data-hud` | `band` | 69 |
| `band.js` | `data-band` |  | 69 |
| `band.js` | `data-n` | `task` | 69 |
| `battle.js` | `data-pile` | `${name}` `draw` `discard` | 24 67 |
| `battle.js` | `data-end` |  | 27 |
| `battle.js` | `data-sfx` | `none` | 27 |
| `board.js` | `data-status` | `aura` | 17 |
| `board.js` | `data-relic` | `${id}` | 112 |
| `boards-fates.js` | `data-choo` |  | 18 |
| `boards-fates.js` | `data-claims` | `${id}` | 18 |
| `boards-fates.js` | `data-choose` | `${id}` | 18 |
| `boards-fates.js` | `data-pet` | `enemy_1007_slime` | 41 |
| `boards-games.js` | `data-choose` | `spin` `${again.id}` `stake` `${id}` `draw` `${option…} data-claims=` `${option.id}` | 39 42 53 58 69 89 92 124 |
| `boards-games.js` | `data-claims` | `spin` `${again.id}` `stake` `${id}` `draw` `guess` | 39 53 58 69 89 115 |
| `boards-games.js` | `data-who` | `${who}` | 77 |
| `boards-games.js` | `data-undo` | `${index}` | 110 |
| `boards-games.js` | `data-dial` | `${symbol}` | 111 |
| `boards-games.js` | `data-cl` |  | 113 |
| `boards-more.js` | `data-choose` | `${option.id}` `lay` `copy` `pack` `down` | 10 19 35 83 84 |
| `boards-more.js` | `data-claims` | `lay` `weld` `copy` `fight` `open` `${option.id}` `pack` `down` | 19 35 63 70 72 83 84 |
| `boards-more.js` | `data-crowd` |  | 59 |
| `chest.js` | `data-choose` | `open` | 8 |
| `chest.js` | `data-claims` | `open` | 8 |
| `event.js` | `data-choose` | `${id}` | 43 123 |
| `event.js` | `data-opt` | `${id}` | 47 |
| `event.js` | `data-claims` | `${id}` | 47 |
| `event.js` | `data-mark` | `${uid}` | 88 |
| `foe.js` | `data-status` | `${id}` `passive` `bomb` `lift` | 41 90 91 92 94 |
| `foe.js` | `data-n` | `${n}` | 41 92 |
| `gauges.js` | `data-gauge` | `${id}` | 8 82 |
| `gauges.js` | `data-aura` |  | 20 22 |
| `gauges.js` | `data-op` | `${id}` | 42 |
| `gauges.js` | `data-ally` | `${uid}` | 44 |
| `hand.js` | `data-uid` | `${card.uid}` | 85 |
| `hud.js` | `data-act` | `${act}` `rules` `home` `abandon` | 15 18 30 |
| `hud.js` | `data-relic` | `${relic.id}` | 82 |
| `hud.js` | `data-n` | `hp` `max` `supply` `chips` `deck` | 102 103 |
| `hud.js` | `data-hud` | `back` `relics` `chips` `deck` `menu` | 103 112 |
| `library.js` | `data-look` | `${index}` | 29 32 35 |
| `library.js` | `data-book` | `${id}` | 52 |
| `lobby.js` | `data-go` | `${run ?` `squad` | 16 59 |
| `lobby.js` | `data-depth` | `${n}` | 36 |
| `map.js` | `data-node` | `${node.id}` `${bossNode.id}` | 48 115 |
| `offer.js` | `data-chip` |  | 18 20 |
| `offer.js` | `data-rel` |  | 18 |
| `offer.js` | `data-relic` |  | 21 |
| `offer.js` | `data-pick` | `${index}` | 38 43 |
| `offer.js` | `data-take` | `skip` `take` | 89 |
| `pick.js` | `data-choice` | `${card.uid}` `${esc(id)}` | 45 52 56 |
| `result.js` | `data-end-go` | `home` `again` | 65 |
| `rooms.js` | `data-room` | `${kind}` `card` `chip` `talk` `heal` `refine` `trim` `leave` | 30 33 39 93 94 96 128 |
| `rooms.js` | `data-index` | `${index}` | 30 39 93 94 |
| `squad.js` | `data-card` | `${index}` | 45 |
| `squad.js` | `data-op` | `${member.id}` | 57 |
| `squad.js` | `data-toggle` |  | 79 |
| `squad.js` | `data-start` |  | 79 |
| `squad.js` | `data-deck` |  | 81 |
| `tales-b.js` | `data-tier` | `${index + 1}` | 202 |
| `tales-kit.js` | `data-choose` | `${id}` | 16 |
| `tales-kit.js` | `data-claims` | `${id}` | 16 |
| `tales-kit.js` | `data-mark` | `${card.uid}` | 20 |
| `tiles.js` | `data-opt` | `${id}` | 35 |
| `tiles.js` | `data-slot` | `${index}` | 35 |
| `views.js` | `data-act` | `pick` `ok` `take` `close` | 31 50 81 119 144 |
| `views.js` | `data-index` | `${index}` | 31 81 |
| `ui-farm.js` | `data-plot-index` | `${index}` | 36 |
| `ui-farm.js` | `data-plot-time` |  | 54 |
| `ui-farm.js` | `data-action` | `select-seed` | 68 |
| `ui-farm.js` | `data-seed` | `${crop.id}` | 68 |
| `ui-farm.js` | `data-keep` | `seeds` | 80 |
| `ui-inn.js` | `data-action` | `serve-dish` | 26 |
| `ui-inn.js` | `data-index` | `${index}` | 26 |
| `ui-inn.js` | `data-dish` | `${dish.id}` | 26 |
| `ui-inn.js` | `data-keep` | `guest${index}` | 38 |
| `ui-inn.js` | `data-slot-index` | `${index}` | 43 |
| `ui-inn.js` | `data-eat-bar` |  | 49 |
| `ui-inn.js` | `data-eat-time` |  | 49 |
| `ui-inn.js` | `data-patience-bar` |  | 54 |
| `ui-inn.js` | `data-patience-time` |  | 54 |
| `ui-modals.js` | `data-close-scrim` | `1` | 13 |
| `ui-modals.js` | `data-action` | `close-modal` `filter-bag` | 13 53 |
| `ui-modals.js` | `data-keep` | `sheet` | 13 |
| `ui-modals.js` | `data-filter` | `${id}` | 53 |
| `ui-overview.js` | `data-due` | `${due}` | 72 |
| `ui-overview.js` | `data-page` | `${nav}` | 76 |
| `ui-overview.js` | `data-nav` | `${nav}` | 76 |
| `ui-process.js` | `data-process-time` |  | 25 |
| `ui-ranch.js` | `data-pen-index` | `${index}` | 14 |
| `ui-ranch.js` | `data-pen-time` |  | 28 |
| `ui-ranch.js` | `data-pond-index` | `${index}` | 35 |
| `ui-ranch.js` | `data-pond-time` |  | 43 |
| `ui-ranch.js` | `data-action` | `${action}` | 51 |
| `ui-ranch.js` | `data-animal` | `${animal.id}` | 63 |
| `ui-ranch.js` | `data-fry` | `${fish.id}` | 66 |
| `ui-ranch.js` | `data-keep` | `young` | 78 |
| `ui-shared.js` | `data-action` | `${action}` `${clear.action}` `farm-expand` | 47 82 98 |
| `ui-shared.js` | `data-nav` | `${view}` | 50 |
| `ui-shared.js` | `data-page` | `${page}` | 53 |
| `ui-shared.js` | `data-index` | `${index}` | 82 |
| `ui-shared.js` | `data-kind` | `${kind}` | 98 |
| `ui-shared.js` | `data-due` | `${up.busyUntil}` | 121 |
| `guide.js` | `data-slide-index` | `${index}` | 65 |
| `guide.js` | `data-notice-index` | `${index}` | 91 |
| `guide.js` | `data-event-index` | `${index}` | 97 |
| `home-play.js` | `data-home-view` | `${view}` | 21 40 |
| `home.js` | `data-claim` | `checkin` `relief` | 62 64 |
| `home.js` | `data-instance-id` | `${esc(card.id)}` | 76 |
| `home.js` | `data-home-view` | `draw` | 77 |
| `home.js` | `data-home-symbol` | `${esc(index.code)}` `${esc(item.code)}` | 86 93 |
| `market.js` | `data-symbol` | `${esc(item.code)}` `${esc(item.symbol)}` | 185 383 440 |
| `market.js` | `data-percent` | `${percent}` | 317 |
| `market.js` | `data-leverage` | `${value}` | 370 |
| `market.js` | `data-sell` | `100` | 390 |
| `market.js` | `data-sell-symbol` | `${esc(item.symbol)}` | 390 |
| `market.js` | `data-close` | `${item.id}` | 401 |
| `market.js` | `data-protect` | `${item.id}` | 405 |
| `market.js` | `data-sub` | `${key}` | 489 |
| `market.js` | `data-frame` | `${key}` | 747 |
| `market.js` | `data-max` |  | 748 |
| `market.js` | `data-overlay` | `${key}` | 748 |
| `market.js` | `data-study` | `${key}` | 748 |
| `market.js` | `data-zoom` | `${key}` | 749 |
| `sheet.js` | `data-act` | `close` `ok` | 37 108 |
| `quality.js` | `data-quality` | `${name}` | 51 |
| `reveal.js` | `data-index` | `${index}` | 302 |
| `reveal.js` | `data-fallback` | `${esc(card.fallback)}` | 302 |
| `share-card.js` | `data-send` |  | 61 |
| `share-card.js` | `data-save` |  | 61 |
| `share-card.js` | `data-copy` |  | 61 |
| `share-card.js` | `data-leave` |  | 61 |
| `showcase.js` | `data-open` |  | 68 |
| `update.js` | `data-update` | `${action ?` `later` `now` | 71 78 84 88 143 |
| `warehouse.js` | `data-star` | `${group}` | 52 |
| `warehouse.js` | `data-pick` | `${key}` | 54 |
| `warehouse.js` | `data-stack` |  | 55 |
| `warehouse.js` | `data-stack-index` | `${index}` | 67 |
| `warehouse.js` | `data-cancel` |  | 124 156 |
| `warehouse.js` | `data-go` |  | 124 156 |
| `warehouse.js` | `data-special` |  | 127 |
| `warehouse.js` | `data-copy` | `${esc(item.instance_id)}` | 149 |
| `browser.mjs` | `data-dir` |  | 26 |

## JS 中读写的 dataset 键

| 位置 | 所在函数 | 对象 | 键 |
|---|---|---|---|
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):154 | [`document.body.dataset.mode =`](06-design-code.md#u-76a872ecc8) | `document.body` | `mode` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):882 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-e500b9ec39) | `button` | `showcaseInstance` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1003 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-9c46d9c30c) | `button` | `welfare` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1044 | [`refs.navLinks.findIndex(fn) callback`](03-frontend-js.md#u-092aa3acf0) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1048 | [`setView`](03-frontend-js.md#u-779fe9ed42) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1684 | [`refs.results.addEventListener('click') …`](03-frontend-js.md#u-ed2940916f) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1691 | [`refs.results.addEventListener('keydown'…`](03-frontend-js.md#u-413a6124cf) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1695 | [`refs.collectionGrid.addEventListener('c…`](03-frontend-js.md#u-9eb211ae45) | `form` | `cardKey` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1700 | [`refs.collectionShowcase.addEventListene…`](03-frontend-js.md#u-7ed62cd3f5) | `button` | `showcaseAction` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1727 | [`link.addEventListener('click') callback`](03-frontend-js.md#u-010318fe15) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1745 | [`refs.poolList.addEventListener('click')…`](03-frontend-js.md#u-bc14d97f89) | `button` | `series` |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):27 | [`paint`](03-frontend-js.md#u-e902a655ac) | `stage` | `page` |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):80 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-186bc7cdb5) | `button` | `do` |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):81 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-186bc7cdb5) | `button` | `do` |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):106 | [`offers.find(fn) callback`](03-frontend-js.md#u-e6fb3399c0) | `button` | `id` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):98 | [`paintDeck`](03-frontend-js.md#u-bae61bed37) | `tab` | `slot` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):103 | [`paintDeck`](03-frontend-js.md#u-bae61bed37) | `tab` | `slot` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):109 | [`paintTiles`](03-frontend-js.md#u-e451795d31) | `tile` | `key` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):120 | [`paintFilters`](03-frontend-js.md#u-63405d716f) | `button` | `name` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):121 | [`paintFilters`](03-frontend-js.md#u-63405d716f) | `button` | `name` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):201 | [`actions.pick`](03-frontend-js.md#u-bf63704660) | `button` | `value` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):247 | [`deckPage.actions.slot`](03-frontend-js.md#u-3a4bc114dc) | `button` | `slot` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):252 | [`deckPage.actions.toggle`](03-frontend-js.md#u-9f2e944186) | `button` | `key` |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):253 | [`deckPage.actions.filter`](03-frontend-js.md#u-70b40c728b) | `button` | `name` |
| [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64):85 | [`keepers.some(fn) callback`](03-frontend-js.md#u-6eb0b838f1) | `button` | `id` |
| [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64):86 | [`chapter.keepers.find(fn) callback`](03-frontend-js.md#u-3b6689b859) | `button` | `id` |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):57 | [`tint`](03-frontend-js.md#u-be1dd8ad24) | `mark` | `at` |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):77 | [`playDemo`](03-frontend-js.md#u-aaa74b8487) | `box` | `demo` |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):143 | [`openManual`](03-frontend-js.md#u-3f4ca83e69) | `box` | `demo` |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):59 | [`paintTurn`](03-frontend-js.md#u-17cdb9efdd) | `slot` | `slot` |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):64 | [`paintTurn`](03-frontend-js.md#u-17cdb9efdd) | `cell` | `cell` |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):301 | [`root.addEventListener('click') callback`](03-frontend-js.md#u-416e4ae32e) | `button` | `do` |
| [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa):39 | [`dressPiece`](03-frontend-js.md#u-c6b42d09fb) | `node` | `key` |
| [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa):41 | [`dressPiece`](03-frontend-js.md#u-c6b42d09fb) | `mark` | `at` |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):9 | [`slotOf`](03-frontend-js.md#u-1d82971b93) | `node?.closest('.du-hand.is-mine .du-pie…` | `slot` |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):10 | [`cellOf`](03-frontend-js.md#u-0885361e9c) | `node?.closest('.du-cell')` | `cell` |
| [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae):63 | [`root.querySelector('.du-result-go').add…`](03-frontend-js.md#u-a60c374aea) | `button` | `at` |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265):40 | [`shout`](03-frontend-js.md#u-f83808462e) | `node` | `side` |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265):76 | [`dropPiece`](03-frontend-js.md#u-6e24383deb) | `ring` | `side` |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265):122 | [`paintTug`](03-frontend-js.md#u-45db0b791b) | `mark` | `side` |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):70 | [`paintScore`](03-frontend-js.md#u-39782a0fff) | `mark` | `side` |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):77 | [`paintPrompt`](03-frontend-js.md#u-1f79943244) | `node` | `tone` |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):78 | [`paintPrompt`](03-frontend-js.md#u-1f79943244) | `root` | `turn` |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):84 | [`syncTable`](03-frontend-js.md#u-6e889fa899) | `cell` | `cell` |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):87 | [`syncTable`](03-frontend-js.md#u-6e889fa899) | `node` | `key` |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):94 | [`[...hand.querySelectorAll('.du-slot')].…`](03-frontend-js.md#u-a8bdaabb4a) | `slot` | `slot` |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):66 | [`actions.deck`](03-frontend-js.md#u-4d38b5b13d) | `button` | `at` |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):41 | [`game.run.bands.find(fn) callback`](03-frontend-js.md#u-8c7acbad4c) | `node` | `bandId` |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):59 | [`createScene`](03-frontend-js.md#u-11bf947dca) | `root` | `act` |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):60 | [`createScene`](03-frontend-js.md#u-11bf947dca) | `root` | `kind` |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):288 | [`click`](03-frontend-js.md#u-eb8ccb4a1c) | `event.target.closest('[data-foe]')` | `foe` |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):310 | [`click`](03-frontend-js.md#u-eb8ccb4a1c) | `event.target.closest('[data-pile]')` | `pile` |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):99 | [`board.turn`](03-frontend-js.md#u-9720051dcd) | `root` | `turn` |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):73 | [`nodes.find(fn) callback`](03-frontend-js.md#u-fb7f2f31ee) | `item` | `who` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):119 | [`mark`](03-frontend-js.md#u-95cdfc873e) | `node` | `mark` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):122 | [`mark`](03-frontend-js.md#u-95cdfc873e) | `card` | `mark` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):145 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-f90a035efa) | `node` | `dial` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):145 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-f90a035efa) | `node` | `undo` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):146 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-f90a035efa) | `node` | `opt` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):146 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-f90a035efa) | `node` | `opt` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):146 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-f90a035efa) | `node` | `slot` |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):147 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-f90a035efa) | `node` | `choose` |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):19 | [`status`](03-frontend-js.md#u-f935285082) | `node` | `status` |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):20 | [`status`](03-frontend-js.md#u-f935285082) | `node.closest('[data-foe]')` | `foe` |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):29 | [`status`](03-frontend-js.md#u-f935285082) | `node` | `n` |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):37 | [`mine`](03-frontend-js.md#u-d2c9fd0f3a) | `aura` | `aura` |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):38 | [`mine`](03-frontend-js.md#u-d2c9fd0f3a) | `gauge` | `gauge` |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):39 | [`mine`](03-frontend-js.md#u-d2c9fd0f3a) | `ally` | `ally` |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca):62 | [`createFoe`](03-frontend-js.md#u-ec4a4432a1) | `el` | `foe` |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):33 | [`place`](03-frontend-js.md#u-beaaabc4eb) | `node` | `ally` |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):33 | [`place`](03-frontend-js.md#u-beaaabc4eb) | `node` | `ally` |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):33 | [`place`](03-frontend-js.md#u-beaaabc4eb) | `node` | `op` |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):51 | [`[...root.querySelectorAll('[data-aura]'…`](03-frontend-js.md#u-b38c41f199) | `node` | `aura` |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):199 | [`down`](03-frontend-js.md#u-627062bd94) | `el` | `uid` |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):217 | [`hover`](03-frontend-js.md#u-10f5861ae3) | `over` | `uid` |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):70 | [`hud.addEventListener('click') callback`](03-frontend-js.md#u-45b72481f4) | `button` | `hud` |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):84 | [`paintStrip`](03-frontend-js.md#u-44001b5652) | `strip` | `html` |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):85 | [`paintStrip`](03-frontend-js.md#u-44001b5652) | `strip` | `html` |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):115 | [`paintHud`](03-frontend-js.md#u-44526d2fcd) | `node` | `n` |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):119 | [`paintHud`](03-frontend-js.md#u-44526d2fcd) | `node` | `n` |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):124 | [`paintHud`](03-frontend-js.md#u-44526d2fcd) | `node` | `n` |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):69 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-4c62e050eb) | `pick` | `book` |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):71 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-4c62e050eb) | `look` | `look` |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):100 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-0142774a1e) | `button` | `depth` |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):100 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-0142774a1e) | `button` | `depth` |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):101 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-0142774a1e) | `button` | `go` |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):102 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-0142774a1e) | `button` | `go` |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):102 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-0142774a1e) | `button` | `go` |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):58 | [`go`](03-frontend-js.md#u-2e9091b296) | `button` | `node` |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):114 | [`showMap`](03-frontend-js.md#u-f675aa54c1) | `stage` | `act` |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4):52 | [`showPet`](03-frontend-js.md#u-b18b3274ed) | `host` | `pet` |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):51 | [`choose`](03-frontend-js.md#u-6cee129fe0) | `node` | `pick` |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):60 | [`stage.addEventListener('click') callback`](03-frontend-js.md#u-d606a47e2f) | `pick` | `pick` |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):72 | [`foot.addEventListener('click') callback`](03-frontend-js.md#u-8ee34bca12) | `button` | `take` |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d):20 | [`paint`](03-frontend-js.md#u-40091730ef) | `node` | `choice` |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d):79 | [`box.addEventListener('click') callback`](03-frontend-js.md#u-5d7d08d92c) | `node` | `choice` |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):70 | [`foot.onclick`](03-frontend-js.md#u-bed25abc89) | `button` | `endGo` |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):134 | [`handle`](03-frontend-js.md#u-401e67b1a2) | `button` | `room` |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):139 | [`handle`](03-frontend-js.md#u-401e67b1a2) | `button` | `room` |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):139 | [`handle`](03-frontend-js.md#u-401e67b1a2) | `button` | `index` |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):129 | [`roster.find(fn) callback`](03-frontend-js.md#u-a036302c67) | `node` | `op` |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):130 | [`(anonymous fn)`](03-frontend-js.md#u-e2e218880d) | `node` | `card` |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):210 | [`necras.marked`](03-frontend-js.md#u-2018fc4a51) | `node` | `tier` |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):41 | [`actions.pick`](03-frontend-js.md#u-a3a971014d) | `button` | `index` |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):59 | [`actions.pick`](03-frontend-js.md#u-bd458f3e63) | `button` | `index` |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):62 | [`actions.pick`](03-frontend-js.md#u-bd458f3e63) | `node` | `index` |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):84 | [`actions.take`](03-frontend-js.md#u-63e2e47f0d) | `button` | `index` |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):114 | [`actions.pick`](03-frontend-js.md#u-d847d97a2f) | `button` | `index` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):21 | [`window.applyFarmTheme`](04-frontend-html.md#u-7fadec9e70) | `document.documentElement` | `theme` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):173 | [`document.querySelectorAll('.tab-link').…`](03-frontend-js.md#u-0b99d1ec31) | `btn` | `nav` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):192 | [`root.querySelectorAll('[data-keep]').fo…`](03-frontend-js.md#u-e30773d062) | `el` | `keep` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):195 | [`root.querySelectorAll('[data-keep]').fo…`](03-frontend-js.md#u-ccab12e1cd) | `el` | `keep` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):195 | [`root.querySelectorAll('[data-keep]').fo…`](03-frontend-js.md#u-ccab12e1cd) | `el` | `keep` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):268 | [`readIndex`](03-frontend-js.md#u-0ad6f19d03) | `el` | `index` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):338 | [`confirmed`](03-frontend-js.md#u-0830af6104) | `el` | `index` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):338 | [`confirmed`](03-frontend-js.md#u-0830af6104) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):364 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | `el` | `filter` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):369 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | `el` | `seed` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):393 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):396 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):415 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):428 | [`handleAction`](03-frontend-js.md#u-eae276b5e1) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):455 | [`(anonymous fn)`](03-frontend-js.md#u-fdb7897176) | `el` | `id` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):455 | [`(anonymous fn)`](03-frontend-js.md#u-fdb7897176) | `el` | `all` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):456 | [`(anonymous fn)`](03-frontend-js.md#u-4d1942c519) | `el` | `id` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):456 | [`(anonymous fn)`](03-frontend-js.md#u-4d1942c519) | `el` | `count` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):456 | [`(anonymous fn)`](03-frontend-js.md#u-4d1942c519) | `el` | `count` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):457 | [`(anonymous fn)`](03-frontend-js.md#u-57ee9a78f2) | `el` | `id` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):457 | [`(anonymous fn)`](03-frontend-js.md#u-57ee9a78f2) | `el` | `count` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):467 | [`(anonymous fn)`](03-frontend-js.md#u-39b26958d5) | `el` | `kind` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):468 | [`(anonymous fn)`](03-frontend-js.md#u-09daa7a004) | `el` | `kind` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):474 | [`(anonymous fn)`](03-frontend-js.md#u-745b599c0e) | `el` | `animal` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):475 | [`(anonymous fn)`](03-frontend-js.md#u-c0a19c2857) | `el` | `fry` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):480 | [`(anonymous fn)`](03-frontend-js.md#u-434d6865ad) | `el` | `dish` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):483 | [`(anonymous fn)`](03-frontend-js.md#u-28ea0f0e0e) | `el` | `task` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):630 | [`document.addEventListener('click') call…`](03-frontend-js.md#u-2a023d8f61) | `navEl` | `nav` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):635 | [`document.addEventListener('click') call…`](03-frontend-js.md#u-2a023d8f61) | `actionEl` | `action` |
| [`public/_v024/minigames/pass/farm/js/ui-live.js`](03-frontend-js.md#f-763b79dd68):86 | [`root.querySelectorAll('[data-due]').for…`](03-frontend-js.md#u-67e057d96c) | `node` | `due` |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):160 | [`refs.track.addEventListener('click') ca…`](03-frontend-js.md#u-aa3235ff87) | `event.target.closest('[data-slide-index…` | `slideIndex` |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):167 | [`refs.notices.addEventListener('click') …`](03-frontend-js.md#u-6d51f44b58) | `event.target.closest('[data-notice-inde…` | `noticeIndex` |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):171 | [`refs.events.addEventListener('click') c…`](03-frontend-js.md#u-f24874bf71) | `event.target.closest('[data-event-index…` | `eventIndex` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):134 | [`claim`](03-frontend-js.md#u-b5112ea135) | `button` | `claim` |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):118 | [`enter`](03-frontend-js.md#u-91ac3d4cab) | `root` | `phase` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):165 | [`renderBrief`](03-frontend-js.md#u-c7ff9d6733) | `refs.brief` | `symbol` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):193 | [`buildSymbols`](03-frontend-js.md#u-5c325da676) | `row` | `symbol` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):196 | [`buildSymbols`](03-frontend-js.md#u-5c325da676) | `button` | `sort` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):197 | [`buildSymbols`](03-frontend-js.md#u-5c325da676) | `button` | `dir` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):210 | [`patchSymbols`](03-frontend-js.md#u-f5ff22e6c4) | `parts.row` | `tone` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):483 | [`renderPanel`](03-frontend-js.md#u-43ea30d4a6) | `button` | `tab` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):484 | [`renderPanel`](03-frontend-js.md#u-43ea30d4a6) | `button` | `tab` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):762 | [`actions.sell`](03-frontend-js.md#u-8beb96e644) | `button` | `sellSymbol` |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e):13 | [`glide`](03-frontend-js.md#u-e6cf71f419) | `root` | `go` |
| [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e):17 | [`done`](03-frontend-js.md#u-d1cdb149bd) | `root` | `go` |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):30 | [`createCover`](03-frontend-js.md#u-41fcbfc040) | `cover` | `mode` |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0):84 | [`el.addEventListener('click') callback`](03-frontend-js.md#u-7786c9264e) | `button` | `act` |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0):85 | [`el.addEventListener('click') callback`](03-frontend-js.md#u-7786c9264e) | `button` | `act` |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):84 | [`tabs.findIndex(fn) callback`](03-frontend-js.md#u-34132fa464) | `tab` | `tab` |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):95 | [`nav.addEventListener('click') callback`](03-frontend-js.md#u-0f7f147ac5) | `tab` | `tab` |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):121 | [`document.addEventListener('click') call…`](03-frontend-js.md#u-6c358c5115) | `button` | `sfx` |
| [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb):12 | [`window.applyPlayTheme`](03-frontend-js.md#u-aee6ce43f2) | `document.documentElement` | `theme` |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):55 | [`paint`](03-frontend-js.md#u-5f1cccdafe) | `row` | `quality` |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):61 | [`list.addEventListener('click') callback`](03-frontend-js.md#u-6ea6a90531) | `row` | `quality` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):59 | [`ui.phase`](03-frontend-js.md#u-86632db376) | `root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):100 | [`playBox`](03-frontend-js.md#u-2e56b54dca) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):206 | [`open`](03-frontend-js.md#u-e9ae9a00f9) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):243 | [`ui.skip.onclick`](03-frontend-js.md#u-5f1bf3cd2d) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):299 | [`playWall`](03-frontend-js.md#u-7f6429f527) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):309 | [`playWall`](03-frontend-js.md#u-7f6429f527) | `image` | `fallback` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):380 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-25b1732e2f) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):380 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-25b1732e2f) | `box` | `index` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):389 | [`grid.addEventListener('pointermove') ca…`](03-frontend-js.md#u-4dd07f1d10) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):407 | [`ui.skip.onclick`](03-frontend-js.md#u-ee6fdb6477) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):169 | [`root.addEventListener('click') callback`](03-frontend-js.md#u-1c2d55e263) | `copy` | `copy` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):174 | [`open`](03-frontend-js.md#u-52fa6cdea4) | `tile` | `stackIndex` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):182 | [`refs.bar.addEventListener('click') call…`](03-frontend-js.md#u-701e23e5ad) | `chip` | `star` |

## 表单控件与按钮

| 位置 | 标签 | type | name | id | 文字 |
|---|---|---|---|---|---|
| [`android/assets/offline.html`](10-deploy-meta.md#f-80750b0a06):19 | button | `button` |  |  | 重新连接 |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):17 | input | `search` |  | `search` |  |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):18 | select |  |  | `issue` |  |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):19 | select |  |  | `stage` |  |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):24 | select |  |  | `rarity` |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):17 | button | `button` |  |  |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):26 | button | `button` |  |  | × |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):135 | button | `button` |  |  |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):139 | button | `button` |  |  |  |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):143 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):54 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):57 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):118 | button | `button` |  | `rules` |  |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):119 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):136 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):137 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):138 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):100 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):103 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):106 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):107 | button | `button` |  | `fullscreenButton` |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):117 | button | `button` |  |  | 总览 |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):118 | button | `button` |  |  | 农场 |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):119 | button | `button` |  |  | 养殖 |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):120 | button | `button` |  |  | 加工 |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):121 | button | `button` |  |  | 客栈 |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):122 | button | `button` |  |  | 好友 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):88 | button | `button` |  | `bootRetry` | 重新加载 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):107 | button | `button` |  | `balanceButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):116 | button | `button` |  | `fullscreenButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):126 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):127 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):128 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):129 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):130 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):152 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):162 | button | `button` |  |  | 去股市 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):170 | button | `button` |  |  | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):178 | button | `button` |  | `noticeMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):186 | button | `button` |  | `eventMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):202 | button | `button` |  | `drawCodexBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):209 | button | `button` |  | `oddsBtn` | 概率 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):210 | button | `button` |  | `autoSellBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):211 | button | `button` |  | `drawWarehouseBtn` | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):214 | button | `button` |  | `singleBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):215 | button | `button` |  | `tenBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):216 | button | `button` |  | `manyBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):225 | button | `button` |  | `drawResultsClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):234 | button | `button` |  | `marketBrief` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):237 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):238 | button | `button` |  |  | 自选 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):239 | button | `button` |  |  | 期货 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):240 | button | `button` |  |  | 股票 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):244 | button | `button` |  |  | 名称 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):246 | button | `button` |  |  | 最新价 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):247 | button | `button` |  |  | 涨跌幅 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):255 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):258 | button | `button` |  | `marketStar` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):264 | button | `button` |  | `marketTicker` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):280 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):281 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):289 | button | `button` |  |  | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):292 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):293 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):297 | button | `button` |  |  | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):298 | button | `button` |  |  | 卖出 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):302 | input | `number` |  | `marketAmount` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):304 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):305 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):306 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):307 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):312 | button | `submit` |  | `marketBuy` | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):316 | button | `button` |  |  | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):317 | button | `button` |  |  | 做空 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):320 | input | `number` |  | `marketMargin` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):322 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):323 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):324 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):325 | button | `button` |  |  | 梭哈 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):332 | input | `number` |  | `marketTp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):333 | input | `number` |  | `marketSl` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):337 | button | `submit` |  | `marketSubmit` | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):345 | button | `button` |  |  | 行情 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):346 | button | `button` |  |  | 持仓 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):347 | button | `button` |  |  | 资讯 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):348 | button | `button` |  |  | 榜单 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):350 | button | `button` |  | `marketRules` | 规则 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):363 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):371 | button | `button` |  | `warehouseTidy` | 整理重复 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):380 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):389 | select |  |  | `collectionIssue` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):399 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):406 | button | `button` |  | `bindButton` | 绑定账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):410 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):411 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):412 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):413 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):414 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):417 | button | `button` |  | `meQuality` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):419 | button | `button` |  | `themeToggle` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):423 | button | `button` |  | `meApp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):426 | button | `button` |  | `logoutButton` | 退出账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):427 | button | `button` |  | `deleteGuestButton` | 注销游客账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):437 | button | `button` |  | `modalClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):447 | button | `button` |  | `drawConfirmClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):455 | button | `button` |  | `drawConfirmCancel` | 取消 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):456 | button | `button` |  | `drawConfirmOk` | 确认抽卡 |

## 文件依赖

### 模块导入

| 文件 | 导入 | 解析到 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):7 | `node:child_process` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):8 | `node:fs` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):9 | `node:os` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):10 | `node:path` | 外部模块 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):11 | `node:url` | 外部模块 |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):2 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):3 | `./auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):4 | `./draw.js` | [`app/draw.js`](02-backend.md#f-4d730287a9) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):5 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):6 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/admin.js`](02-backend.md#f-fefad14ecf):7 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):1 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):2 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):3 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):4 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):14 | `./password.js` | [`app/password.js`](02-backend.md#f-f02d9e2d0f) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):21 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/auth.js`](02-backend.md#f-e8a50a699f):22 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):1 | `node:fs` | 外部模块 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):2 | `node:path` | 外部模块 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):3 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/config.js`](02-backend.md#f-ac5176d362):1 | `node:path` | 外部模块 |
| [`app/config.js`](02-backend.md#f-ac5176d362):2 | `node:url` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):1 | `node:fs` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):2 | `node:path` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):3 | `node:url` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):4 | `better-sqlite3` | 外部模块 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):5 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/dev.js`](02-backend.md#f-533c6ec596):9 | `node:fs` | 外部模块 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):10 | `node:http` | 外部模块 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):11 | `node:path` | 外部模块 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):12 | `node:url` | 外部模块 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):1 | `node:crypto` | 外部模块 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):2 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):3 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):4 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):8 | `./idempotent.js` | [`app/idempotent.js`](02-backend.md#f-3d5222ed76) |
| [`app/duel/ai.js`](02-backend.md#f-f4f068864b):7 | `./rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):2 | `../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):3 | `../play/rewards.js` | [`app/play/rewards.js`](02-backend.md#f-64c2f9da22) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):4 | `../profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):5 | `../util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):6 | `./keepers.js` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):7 | `./points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):8 | `./seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`app/duel/arena.js`](02-backend.md#f-1c919fc4be):9 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/duel/builder.js`](02-backend.md#f-0b847ac357):2 | `./points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`app/duel/builder.js`](02-backend.md#f-0b847ac357):3 | `./seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`app/duel/builder.js`](02-backend.md#f-0b847ac357):4 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):2 | `../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):3 | `./points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd):4 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8):2 | `../auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8):3 | `../limits.js` | [`app/limits.js`](02-backend.md#f-5a5c51a8c6) |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8):4 | `./ai.js` | [`app/duel/ai.js`](02-backend.md#f-f4f068864b) |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8):5 | `./play.js` | [`app/duel/play.js`](02-backend.md#f-104ee3933e) |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8):8 | `./points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8):9 | `./rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`app/duel/index.js`](02-backend.md#f-12e541d2b8):10 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9):2 | `../catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9):3 | `./builder.js` | [`app/duel/builder.js`](02-backend.md#f-0b847ac357) |
| [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9):4 | `./points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9):5 | `./rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9):6 | `./seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9):7 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4):7 | `../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4):8 | `./ai.js` | [`app/duel/ai.js`](02-backend.md#f-f4f068864b) |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4):9 | `./points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4):10 | `./rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`app/duel/match.js`](02-backend.md#f-722e6539c4):11 | `./seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):2 | `../db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):3 | `../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):4 | `../market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):5 | `../play/rewards.js` | [`app/play/rewards.js`](02-backend.md#f-64c2f9da22) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):6 | `../util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):7 | `./arena.js` | [`app/duel/arena.js`](02-backend.md#f-1c919fc4be) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):8 | `./decks.js` | [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):9 | `./keepers.js` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):10 | `./match.js` | [`app/duel/match.js`](02-backend.md#f-722e6539c4) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):11 | `./store.js` | [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc) |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):12 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/duel/points.js`](02-backend.md#f-5132f7d3b1):5 | `../catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/duel/points.js`](02-backend.md#f-5132f7d3b1):6 | `./seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`app/duel/points.js`](02-backend.md#f-5132f7d3b1):7 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):5 | `../market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):6 | `../play/rewards.js` | [`app/play/rewards.js`](02-backend.md#f-64c2f9da22) |
| [`app/duel/store.js`](02-backend.md#f-0b95c1e1bc):7 | `./values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a):2 | `./content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a):3 | `./content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a):4 | `./content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a):5 | `./content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a):6 | `./engine/describe.js` | [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd) |
| [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a):7 | `./engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc):2 | `./cards-room.js` | [`app/expedition/content/cards-room.js`](02-backend.md#f-4578f40d38) |
| [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc):3 | `./fuse.js` | [`app/expedition/content/fuse.js`](02-backend.md#f-939f649dd3) |
| [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc):4 | `./links.js` | [`app/expedition/content/links.js`](02-backend.md#f-1973fdc5f1) |
| [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc):5 | `./neutral.js` | [`app/expedition/content/neutral.js`](02-backend.md#f-b58af194a4) |
| [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc):6 | `./ops/index.js` | [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525) |
| [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5):2 | `./enemies-normal.js` | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) |
| [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5):3 | `./enemies-room.js` | [`app/expedition/content/enemies-room.js`](02-backend.md#f-bed2bbb693) |
| [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5):4 | `./enemies-strong.js` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| [`app/expedition/content/events-craft.js`](02-backend.md#f-e203d3e07f):2 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-craft.js`](02-backend.md#f-e203d3e07f):3 | `../engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`app/expedition/content/events-craft.js`](02-backend.md#f-e203d3e07f):4 | `./cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/content/events-craft.js`](02-backend.md#f-e203d3e07f):5 | `./chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`app/expedition/content/events-craft.js`](02-backend.md#f-e203d3e07f):6 | `./fuse.js` | [`app/expedition/content/fuse.js`](02-backend.md#f-939f649dd3) |
| [`app/expedition/content/events-fates.js`](02-backend.md#f-f1b64068bd):2 | `../engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`app/expedition/content/events-fates.js`](02-backend.md#f-f1b64068bd):3 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-fates.js`](02-backend.md#f-f1b64068bd):4 | `../engine/loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`app/expedition/content/events-fights.js`](02-backend.md#f-6aec735c97):2 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-fights.js`](02-backend.md#f-6aec735c97):3 | `../engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`app/expedition/content/events-games.js`](02-backend.md#f-df07cb0bb6):2 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-paths.js`](02-backend.md#f-432c110bc6):2 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-paths.js`](02-backend.md#f-432c110bc6):3 | `../engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76):2 | `../engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76):3 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76):4 | `../engine/run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76):5 | `../engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76):6 | `../engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76):7 | `./cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/content/events-story.js`](02-backend.md#f-30cf45ad75):2 | `../engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`app/expedition/content/events-story.js`](02-backend.md#f-30cf45ad75):3 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-story2.js`](02-backend.md#f-981f9fbdf8):2 | `../engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`app/expedition/content/events-story2.js`](02-backend.md#f-981f9fbdf8):3 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-story2.js`](02-backend.md#f-981f9fbdf8):4 | `../engine/run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/content/events-visits.js`](02-backend.md#f-4064dfa6b7):5 | `../engine/room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/content/events-visits.js`](02-backend.md#f-4064dfa6b7):6 | `../engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):8 | `./events-craft.js` | [`app/expedition/content/events-craft.js`](02-backend.md#f-e203d3e07f) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):9 | `./events-fates.js` | [`app/expedition/content/events-fates.js`](02-backend.md#f-f1b64068bd) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):10 | `./events-fights.js` | [`app/expedition/content/events-fights.js`](02-backend.md#f-6aec735c97) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):11 | `./events-games.js` | [`app/expedition/content/events-games.js`](02-backend.md#f-df07cb0bb6) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):12 | `./events-paths.js` | [`app/expedition/content/events-paths.js`](02-backend.md#f-432c110bc6) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):13 | `./events-puzzles.js` | [`app/expedition/content/events-puzzles.js`](02-backend.md#f-71fa55cc76) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):14 | `./events-story.js` | [`app/expedition/content/events-story.js`](02-backend.md#f-30cf45ad75) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):15 | `./events-story2.js` | [`app/expedition/content/events-story2.js`](02-backend.md#f-981f9fbdf8) |
| [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd):16 | `./events-visits.js` | [`app/expedition/content/events-visits.js`](02-backend.md#f-4064dfa6b7) |
| [`app/expedition/content/links-b.js`](02-backend.md#f-6775119e70):2 | `./ops/kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/links.js`](02-backend.md#f-1973fdc5f1):2 | `./ops/kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/links.js`](02-backend.md#f-1973fdc5f1):3 | `./links-b.js` | [`app/expedition/content/links-b.js`](02-backend.md#f-6775119e70) |
| [`app/expedition/content/neutral.js`](02-backend.md#f-b58af194a4):2 | `./ops/kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/bluep.js`](02-backend.md#f-70c45d6051):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/chen.js`](02-backend.md#f-50e34130cd):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/crow.js`](02-backend.md#f-a2c6aeae63):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/exusiai.js`](02-backend.md#f-bfd0b95178):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/heyak.js`](02-backend.md#f-404775b808):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/hoshiguma.js`](02-backend.md#f-5568a738ed):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):2 | `./chen.js` | [`app/expedition/content/ops/chen.js`](02-backend.md#f-50e34130cd) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):3 | `./exusiai.js` | [`app/expedition/content/ops/exusiai.js`](02-backend.md#f-bfd0b95178) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):4 | `./hoshiguma.js` | [`app/expedition/content/ops/hoshiguma.js`](02-backend.md#f-5568a738ed) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):5 | `./surtr.js` | [`app/expedition/content/ops/surtr.js`](02-backend.md#f-f3b8c398f1) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):6 | `./texas.js` | [`app/expedition/content/ops/texas.js`](02-backend.md#f-70a40a5bee) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):7 | `./w.js` | [`app/expedition/content/ops/w.js`](02-backend.md#f-a9b4bd9f23) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):8 | `./mlyss.js` | [`app/expedition/content/ops/mlyss.js`](02-backend.md#f-cb470add3a) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):9 | `./heyak.js` | [`app/expedition/content/ops/heyak.js`](02-backend.md#f-404775b808) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):10 | `./sbell.js` | [`app/expedition/content/ops/sbell.js`](02-backend.md#f-ab29231c29) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):11 | `./crow.js` | [`app/expedition/content/ops/crow.js`](02-backend.md#f-a2c6aeae63) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):12 | `./necras.js` | [`app/expedition/content/ops/necras.js`](02-backend.md#f-882cd56e19) |
| [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525):13 | `./bluep.js` | [`app/expedition/content/ops/bluep.js`](02-backend.md#f-70c45d6051) |
| [`app/expedition/content/ops/mlyss.js`](02-backend.md#f-cb470add3a):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/necras.js`](02-backend.md#f-882cd56e19):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/sbell.js`](02-backend.md#f-ab29231c29):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/surtr.js`](02-backend.md#f-f3b8c398f1):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/texas.js`](02-backend.md#f-70a40a5bee):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/ops/w.js`](02-backend.md#f-a9b4bd9f23):2 | `./kit.js` | [`app/expedition/content/ops/kit.js`](02-backend.md#f-14a7e67d04) |
| [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19):8 | `./relics-boss.js` | [`app/expedition/content/relics-boss.js`](02-backend.md#f-44375be1d2) |
| [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19):9 | `./relics-front.js` | [`app/expedition/content/relics-front.js`](02-backend.md#f-073cf45ee5) |
| [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19):10 | `./relics-middle.js` | [`app/expedition/content/relics-middle.js`](02-backend.md#f-5f326a0239) |
| [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19):11 | `./relics-room.js` | [`app/expedition/content/relics-room.js`](02-backend.md#f-37711bc8dc) |
| [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d):2 | `./ops/index.js` | [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525) |
| [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27):2 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27):3 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209):6 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209):7 | `./effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209):8 | `./hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209):9 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209):10 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7):2 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7):3 | `../content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7):4 | `./items.js` | [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7):5 | `./notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7):6 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):2 | `./ops/load.js` | [`app/expedition/engine/ops/load.js`](02-backend.md#f-9e4cd1bb9e) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):3 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):4 | `../content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):5 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):6 | `./ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):7 | `./effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):8 | `./fork.js` | [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):9 | `./hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):10 | `./intent.js` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):11 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):12 | `./ops/hold.js` | [`app/expedition/engine/ops/hold.js`](02-backend.md#f-7f6046c022) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):13 | `./play.js` | [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):14 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):15 | `./spawn.js` | [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):16 | `./summons.js` | [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):17 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):18 | `./triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):19 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c):7 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c):8 | `../content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c):9 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c):10 | `./statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c):11 | `./text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c):12 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c):13 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/chips.js`](02-backend.md#f-a527527fd6):5 | `../content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd):2 | `../content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd):3 | `../content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd):4 | `./bands.js` | [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7) |
| [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd):5 | `./outside.js` | [`app/expedition/engine/outside.js`](02-backend.md#f-408fb75f19) |
| [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd):6 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd):7 | `./text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):9 | `./ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):10 | `./hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):11 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):12 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):13 | `./spawn.js` | [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):14 | `./statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):15 | `./summons.js` | [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):16 | `./triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f):17 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0):5 | `../content/cards-room.js` | [`app/expedition/content/cards-room.js`](02-backend.md#f-4578f40d38) |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0):6 | `./effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0):7 | `./notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0):8 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0):9 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0):10 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0):11 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7):2 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7):3 | `./triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):2 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):3 | `./effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):4 | `./play.js` | [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):5 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):6 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):7 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):8 | `./triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054):9 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3):2 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3):3 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323):2 | `../content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323):3 | `./ops/hold.js` | [`app/expedition/engine/ops/hold.js`](02-backend.md#f-7f6046c022) |
| [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323):4 | `./statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323):5 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c):5 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c):6 | `../content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c):7 | `./loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c):8 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c):9 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c):10 | `./describe.js` | [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd) |
| [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c):11 | `./view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962):2 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962):3 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962):4 | `../content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962):5 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962):6 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1):5 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102):20 | `./statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9):2 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9):3 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9):4 | `../rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9):5 | `../statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9):6 | `../triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9):7 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/chen.js`](02-backend.md#f-ae88ee7e1c):2 | `../gauges.js` | [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7) |
| [`app/expedition/engine/ops/chen.js`](02-backend.md#f-ae88ee7e1c):3 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/chen.js`](02-backend.md#f-ae88ee7e1c):4 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd):5 | `../../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd):6 | `../../content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd):7 | `../chips.js` | [`app/expedition/engine/chips.js`](02-backend.md#f-a527527fd6) |
| [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd):8 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd):9 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd):10 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/common.js`](02-backend.md#f-1e8a4ee25d):2 | `../fates.js` | [`app/expedition/engine/fates.js`](02-backend.md#f-e763bfcfa0) |
| [`app/expedition/engine/ops/common.js`](02-backend.md#f-1e8a4ee25d):3 | `./chips.js` | [`app/expedition/engine/ops/chips.js`](02-backend.md#f-316842a1cd) |
| [`app/expedition/engine/ops/common.js`](02-backend.md#f-1e8a4ee25d):4 | `./relics.js` | [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728) |
| [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973):2 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973):3 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973):4 | `../rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973):5 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):2 | `../../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):3 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):4 | `../gauges.js` | [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):5 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):6 | `../play.js` | [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):7 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):8 | `../triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87):9 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):2 | `../../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):3 | `../ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):4 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):5 | `../gauges.js` | [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):6 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):7 | `../rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):8 | `../play.js` | [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):9 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):10 | `../triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):11 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):12 | `./hold.js` | [`app/expedition/engine/ops/hold.js`](02-backend.md#f-7f6046c022) |
| [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f):13 | `./mlyss.js` | [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343) |
| [`app/expedition/engine/ops/hoshiguma.js`](02-backend.md#f-b888c18c5e):2 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/hoshiguma.js`](02-backend.md#f-b888c18c5e):3 | `../rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/ops/hoshiguma.js`](02-backend.md#f-b888c18c5e):4 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/hoshiguma.js`](02-backend.md#f-b888c18c5e):5 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):2 | `./chen.js` | [`app/expedition/engine/ops/chen.js`](02-backend.md#f-ae88ee7e1c) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):3 | `./exusiai.js` | [`app/expedition/engine/ops/exusiai.js`](02-backend.md#f-ccbeaccf87) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):4 | `./hoshiguma.js` | [`app/expedition/engine/ops/hoshiguma.js`](02-backend.md#f-b888c18c5e) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):5 | `./surtr.js` | [`app/expedition/engine/ops/surtr.js`](02-backend.md#f-267d9e1b51) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):6 | `./texas.js` | [`app/expedition/engine/ops/texas.js`](02-backend.md#f-bdb1e8a092) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):7 | `./w.js` | [`app/expedition/engine/ops/w.js`](02-backend.md#f-c8995d998d) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):8 | `./mlyss.js` | [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):9 | `./heyak.js` | [`app/expedition/engine/ops/heyak.js`](02-backend.md#f-00870cfb1f) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):10 | `./sbell.js` | [`app/expedition/engine/ops/sbell.js`](02-backend.md#f-c0f95b6fbf) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):11 | `./crow.js` | [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):12 | `./necras.js` | [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e) |
| [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca):13 | `./bluep.js` | [`app/expedition/engine/ops/bluep.js`](02-backend.md#f-a7ff367ee9) |
| [`app/expedition/engine/ops/load.js`](02-backend.md#f-9e4cd1bb9e):2 | `../mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/ops/load.js`](02-backend.md#f-9e4cd1bb9e):3 | `./common.js` | [`app/expedition/engine/ops/common.js`](02-backend.md#f-1e8a4ee25d) |
| [`app/expedition/engine/ops/load.js`](02-backend.md#f-9e4cd1bb9e):4 | `./index.js` | [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):5 | `../../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):6 | `../ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):7 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):8 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):9 | `../intent.js` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):10 | `../rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):11 | `../summons.js` | [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):12 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/mlyss.js`](02-backend.md#f-aeba1ff343):13 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e):2 | `../ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e):3 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e):4 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e):5 | `../summons.js` | [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98) |
| [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e):6 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/necras.js`](02-backend.md#f-a0cc2eeb8e):7 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728):5 | `../../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728):6 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728):7 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728):8 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728):9 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/sbell.js`](02-backend.md#f-c0f95b6fbf):2 | `../../content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/engine/ops/sbell.js`](02-backend.md#f-c0f95b6fbf):3 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/sbell.js`](02-backend.md#f-c0f95b6fbf):4 | `../gauges.js` | [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7) |
| [`app/expedition/engine/ops/sbell.js`](02-backend.md#f-c0f95b6fbf):5 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/sbell.js`](02-backend.md#f-c0f95b6fbf):6 | `./hold.js` | [`app/expedition/engine/ops/hold.js`](02-backend.md#f-7f6046c022) |
| [`app/expedition/engine/ops/surtr.js`](02-backend.md#f-267d9e1b51):2 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/surtr.js`](02-backend.md#f-267d9e1b51):3 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/texas.js`](02-backend.md#f-bdb1e8a092):2 | `../hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/ops/texas.js`](02-backend.md#f-bdb1e8a092):3 | `../traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/ops/texas.js`](02-backend.md#f-bdb1e8a092):4 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/ops/w.js`](02-backend.md#f-c8995d998d):2 | `../effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/ops/w.js`](02-backend.md#f-c8995d998d):3 | `../rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/ops/w.js`](02-backend.md#f-c8995d998d):4 | `../triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/ops/w.js`](02-backend.md#f-c8995d998d):5 | `../values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/outside.js`](02-backend.md#f-408fb75f19):2 | `../content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`app/expedition/engine/outside.js`](02-backend.md#f-408fb75f19):3 | `./notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`app/expedition/engine/outside.js`](02-backend.md#f-408fb75f19):4 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):2 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):3 | `./effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):4 | `./hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):5 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):6 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):7 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):8 | `./triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d):9 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):2 | `../../catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):3 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):4 | `../content/enemies-normal.js` | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):5 | `../content/enemies-strong.js` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):6 | `../content/keywords.js` | [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):7 | `../content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):8 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):9 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e):10 | `./squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0):2 | `./battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0):3 | `./fork.js` | [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) |
| [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0):4 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0):5 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):2 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):3 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):4 | `../content/depths.js` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):5 | `../content/talks.js` | [`app/expedition/content/talks.js`](02-backend.md#f-2b40f2bd24) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):6 | `./actions.js` | [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):7 | `./items.js` | [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):8 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):9 | `./text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578):10 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86):5 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86):6 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86):7 | `./battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86):8 | `./items.js` | [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86):9 | `./loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86):10 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86):11 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):6 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):7 | `../content/events.js` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):8 | `./room-kit.js` | [`app/expedition/engine/room-kit.js`](02-backend.md#f-3d750d1e86) |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):9 | `./items.js` | [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) |
| [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d):10 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75):6 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75):7 | `../content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75):8 | `../content/keywords.js` | [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) |
| [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75):9 | `./loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75):10 | `./notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75):11 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):5 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):6 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):7 | `../content/depths.js` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):8 | `../content/enemies-normal.js` | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):9 | `../content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):10 | `../content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):11 | `../content/enemies-strong.js` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):12 | `./actions.js` | [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):13 | `./bands.js` | [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):14 | `./battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):15 | `./install.js` | [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):16 | `./items.js` | [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):17 | `./loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):18 | `./map.js` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):19 | `./rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):20 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):21 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):22 | `./score.js` | [`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):23 | `./rest.js` | [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):24 | `./shop.js` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):25 | `./notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):26 | `./squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):27 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037):28 | `./visits.js` | [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57) |
| [`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302):2 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):2 | `../../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):3 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):4 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):5 | `./actions.js` | [`app/expedition/engine/actions.js`](02-backend.md#f-71f13f1b27) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):6 | `./items.js` | [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):7 | `./loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):8 | `./notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):9 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):10 | `./run-effects.js` | [`app/expedition/engine/run-effects.js`](02-backend.md#f-71544aec75) |
| [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc):11 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894):2 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894):3 | `../content/depths.js` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894):4 | `../content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894):5 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/spawn.js`](02-backend.md#f-7c9fb50894):6 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3):2 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3):3 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3):4 | `../content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837):2 | `../content/keywords.js` | [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) |
| [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98):6 | `../content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98):7 | `./effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98):8 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98):9 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98):10 | `./triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/summons.js`](02-backend.md#f-6f9b209d98):11 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):6 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):7 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):8 | `../content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):9 | `./hand.js` | [`app/expedition/engine/hand.js`](02-backend.md#f-e4799de054) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):10 | `./ops/load.js` | [`app/expedition/engine/ops/load.js`](02-backend.md#f-9e4cd1bb9e) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):11 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):12 | `./statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):13 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b):14 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600):2 | `../content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600):3 | `./chips.js` | [`app/expedition/engine/chips.js`](02-backend.md#f-a527527fd6) |
| [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600):4 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600):5 | `./intent.js` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600):6 | `./rules.js` | [`app/expedition/engine/rules.js`](02-backend.md#f-cda8f7bd00) |
| [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600):7 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec):10 | `../content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec):11 | `../content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec):12 | `../content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec):13 | `../content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec):14 | `./effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec):15 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec):16 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450):2 | `../content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450):3 | `./statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450):4 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450):5 | `../content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450):6 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):5 | `../../catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):6 | `../content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):7 | `../content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):8 | `../content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):9 | `../content/events.js` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):10 | `./ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):11 | `./battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):12 | `./brief.js` | [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):13 | `./describe.js` | [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):14 | `./items.js` | [`app/expedition/engine/items.js`](02-backend.md#f-96d660690c) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):15 | `./map.js` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):16 | `./mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):17 | `./preview.js` | [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):18 | `./rest.js` | [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):19 | `./rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):20 | `./shop.js` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):21 | `./text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):22 | `./play.js` | [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):23 | `./traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):24 | `./triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98):25 | `./values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57):5 | `../content/events.js` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57):6 | `./rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57):7 | `./rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):2 | `../catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):3 | `../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):4 | `./content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):5 | `./content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):6 | `./content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):7 | `./content/depths.js` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):8 | `./content/keywords.js` | [`app/expedition/content/keywords.js`](02-backend.md#f-f02e1cb421) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):9 | `./content/pairs.js` | [`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):10 | `./content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):11 | `./content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):12 | `./engine/mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):13 | `./engine/squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):14 | `./engine/statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):15 | `./engine/text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):16 | `./engine/describe.js` | [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd) |
| [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144):17 | `./engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):2 | `../auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):3 | `../limits.js` | [`app/limits.js`](02-backend.md#f-5a5c51a8c6) |
| [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):4 | `./guide.js` | [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144) |
| [`app/expedition/index.js`](02-backend.md#f-dc8fba2760):5 | `./store.js` | [`app/expedition/store.js`](02-backend.md#f-c3196939e1) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):6 | `node:crypto` | 外部模块 |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):7 | `../db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):8 | `../errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):9 | `../market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):10 | `../play/rewards.js` | [`app/play/rewards.js`](02-backend.md#f-64c2f9da22) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):11 | `../profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):12 | `../util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):13 | `./codex.js` | [`app/expedition/codex.js`](02-backend.md#f-752f4ee66a) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):14 | `./content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):15 | `./content/depths.js` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):16 | `./engine/bands.js` | [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):17 | `./engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):18 | `./engine/score.js` | [`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):19 | `./engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`app/expedition/store.js`](02-backend.md#f-c3196939e1):20 | `./guide.js` | [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):8 | `node:crypto` | 外部模块 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):9 | `node:fs` | 外部模块 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):10 | `node:vm` | 外部模块 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):11 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):12 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):13 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):14 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):2 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):3 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):4 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/idempotent.js`](02-backend.md#f-3d5222ed76):5 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/limits.js`](02-backend.md#f-5a5c51a8c6):1 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):1 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):2 | `./play/rewards.js` | [`app/play/rewards.js`](02-backend.md#f-64c2f9da22) |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):3 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa):10 | `node:crypto` | 外部模块 |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):6 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/market-story.js`](02-backend.md#f-d7244098bc):7 | `./market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):10 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):11 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):12 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):13 | `./market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):35 | `./market-macro.js` | [`app/market-macro.js`](02-backend.md#f-eb4b31f808) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):36 | `./market-story.js` | [`app/market-story.js`](02-backend.md#f-d7244098bc) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):48 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):49 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/password.js`](02-backend.md#f-f02d9e2d0f):1 | `node:crypto` | 外部模块 |
| [`app/password.js`](02-backend.md#f-f02d9e2d0f):2 | `node:util` | 外部模块 |
| [`app/play/routes.js`](02-backend.md#f-d25a189084):4 | `../auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/play/routes.js`](02-backend.md#f-d25a189084):5 | `../duel/index.js` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8) |
| [`app/play/routes.js`](02-backend.md#f-d25a189084):6 | `../expedition/index.js` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760) |
| [`app/play/routes.js`](02-backend.md#f-d25a189084):7 | `../limits.js` | [`app/limits.js`](02-backend.md#f-5a5c51a8c6) |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):7 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):8 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):9 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):2 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):3 | `./idempotent.js` | [`app/idempotent.js`](02-backend.md#f-3d5222ed76) |
| [`app/release.js`](02-backend.md#f-39429b437c):5 | `node:fs/promises` | 外部模块 |
| [`app/release.js`](02-backend.md#f-39429b437c):6 | `node:path` | 外部模块 |
| [`app/release.js`](02-backend.md#f-39429b437c):7 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/release.js`](02-backend.md#f-39429b437c):8 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/server.js`](02-backend.md#f-75230ab44c):1 | `fastify` | 外部模块 |
| [`app/server.js`](02-backend.md#f-75230ab44c):2 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/server.js`](02-backend.md#f-75230ab44c):3 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/server.js`](02-backend.md#f-75230ab44c):4 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/server.js`](02-backend.md#f-75230ab44c):5 | `./limits.js` | [`app/limits.js`](02-backend.md#f-5a5c51a8c6) |
| [`app/server.js`](02-backend.md#f-75230ab44c):6 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/server.js`](02-backend.md#f-75230ab44c):7 | `./draw.js` | [`app/draw.js`](02-backend.md#f-4d730287a9) |
| [`app/server.js`](02-backend.md#f-75230ab44c):8 | `./duel/index.js` | [`app/duel/index.js`](02-backend.md#f-12e541d2b8) |
| [`app/server.js`](02-backend.md#f-75230ab44c):9 | `./farm.js` | [`app/farm.js`](02-backend.md#f-91f4013c4d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):20 | `./expedition/index.js` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760) |
| [`app/server.js`](02-backend.md#f-75230ab44c):21 | `./maintenance.js` | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) |
| [`app/server.js`](02-backend.md#f-75230ab44c):22 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/server.js`](02-backend.md#f-75230ab44c):32 | `./play/routes.js` | [`app/play/routes.js`](02-backend.md#f-d25a189084) |
| [`app/server.js`](02-backend.md#f-75230ab44c):33 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):34 | `./recycle.js` | [`app/recycle.js`](02-backend.md#f-1979374fe1) |
| [`app/server.js`](02-backend.md#f-75230ab44c):35 | `./release.js` | [`app/release.js`](02-backend.md#f-39429b437c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):36 | `./showcase.js` | [`app/showcase.js`](02-backend.md#f-0bc54b6e4c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):37 | `./auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/server.js`](02-backend.md#f-75230ab44c):50 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/server.js`](02-backend.md#f-75230ab44c):51 | `./stubs.js` | [`app/stubs.js`](02-backend.md#f-1b08db705e) |
| [`app/server.js`](02-backend.md#f-75230ab44c):57 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):58 | `./welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):1 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):2 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):3 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):4 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):5 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/state.js`](02-backend.md#f-607e749407):1 | `node:fs` | 外部模块 |
| [`app/state.js`](02-backend.md#f-607e749407):2 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/state.js`](02-backend.md#f-607e749407):3 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/stubs.js`](02-backend.md#f-1b08db705e):7 | `./catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`app/util.js`](02-backend.md#f-232b5e880d):1 | `node:crypto` | 外部模块 |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):7 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):8 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):9 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):10 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):6 | `import os` | 外部模块 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):7 | `import urllib.parse` | 外部模块 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):8 | `import urllib.request` | 外部模块 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):9 | `from pathlib import Path` | 外部模块 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):11 | `import cv2` | 外部模块 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):12 | `import numpy as np` | 外部模块 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):13 | `from PIL import Image` | 外部模块 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):14 | `import argparse` | 外部模块 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):15 | `import io` | 外部模块 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):16 | `import json` | 外部模块 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):17 | `from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor` | 外部模块 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):18 | `from pathlib import Path` | 外部模块 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):20 | `from PIL import Image, ImageDraw, ImageFilter, ImageFont` | 外部模块 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):22 | `from align import CASCADE, CASCADE_URL, WIDE, download, fetch, locate,` | 外部模块 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):2 | `node:path` | 外部模块 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):3 | `node:url` | 外部模块 |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2):1 | `import json, os` | 外部模块 |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2):2 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):2 | `node:path` | 外部模块 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):3 | `node:url` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):11 | `import argparse` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):12 | `import hashlib` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):13 | `import importlib` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):14 | `import json` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):15 | `import os` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):16 | `import re` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):17 | `import shutil` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):18 | `import subprocess` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):19 | `import sys` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):20 | `import urllib.error` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):21 | `import urllib.request` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):22 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):100 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):123 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):16 | `import json` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):17 | `import sys` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):18 | `from concurrent.futures import ThreadPoolExecutor` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):19 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):21 | `import cv2` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):22 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):23 | `import onnxruntime as ort` | 外部模块 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):24 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):11 | `import json` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):12 | `import sys` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):13 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):15 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):16 | `import onnxruntime as ort` | 外部模块 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):17 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):12 | `import io` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):13 | `import json` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):14 | `import os` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):15 | `import sys` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):16 | `import urllib.error` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):17 | `import urllib.parse` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):18 | `import urllib.request` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):19 | `from concurrent.futures import ThreadPoolExecutor` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):20 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):22 | `import cv2` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):23 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):24 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):9 | `import sys` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):10 | `import time` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):11 | `from concurrent.futures import ThreadPoolExecutor` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):12 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):14 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):15 | `import torch` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):16 | `from PIL import Image` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):17 | `from spandrel import ModelLoader` | 外部模块 |
| [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634):18 | `from torch.nn import functional as F` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):11 | `import importlib` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):12 | `import json` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):13 | `import sys` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):14 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):16 | `import cv2` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):17 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):18 | `import onnxruntime as ort` | 外部模块 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):19 | `from PIL import Image, ImageDraw` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):15 | `import importlib` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):16 | `import json` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):17 | `import sys` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):18 | `from concurrent.futures import ThreadPoolExecutor` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):19 | `from functools import cache` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):20 | `from pathlib import Path` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):22 | `import cv2` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):23 | `import numpy as np` | 外部模块 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):24 | `from PIL import Image, ImageDraw` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):3 | `node:path` | 外部模块 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):4 | `node:url` | 外部模块 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):1 | `playwright` | 外部模块 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):2 | `node:fs` | 外部模块 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):3 | `node:path` | 外部模块 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):2 | `node:path` | 外部模块 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):3 | `node:url` | 外部模块 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):1 | `node:fs` | 外部模块 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):2 | `node:path` | 外部模块 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):3 | `node:url` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):7 | `import hashlib` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):8 | `import io` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):9 | `import json` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):10 | `import random` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):11 | `import sys` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):12 | `from concurrent.futures import ProcessPoolExecutor` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):13 | `from pathlib import Path` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):15 | `import numpy as np` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):16 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):18 | `from effects import EFFECTS, PAINTINGS` | 外部模块 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):19 | `from pieces import HIGH, WIDE, Store, emblem, enlarge, halo, place` | 外部模块 |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):6 | `node:fs` | 外部模块 |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):7 | `node:url` | 外部模块 |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):8 | `node:path` | 外部模块 |
| [`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6):2 | `import math` | 外部模块 |
| [`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6):4 | `import numpy as np` | 外部模块 |
| [`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6):5 | `from PIL import Image, ImageDraw, ImageFilter` | 外部模块 |
| [`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6):7 | `from pieces import HIGH, WIDE` | 外部模块 |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):8 | `node:fs` | 外部模块 |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):9 | `node:path` | 外部模块 |
| [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f):2 | `import hashlib` | 外部模块 |
| [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f):3 | `import subprocess` | 外部模块 |
| [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f):4 | `from pathlib import Path` | 外部模块 |
| [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f):6 | `import numpy as np` | 外部模块 |
| [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f):7 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f):8 | `from scipy import ndimage` | 外部模块 |
| [`design/farm/cut-art.py`](06-design-code.md#f-123440f382):9 | `import sys` | 外部模块 |
| [`design/farm/cut-art.py`](06-design-code.md#f-123440f382):10 | `from pathlib import Path` | 外部模块 |
| [`design/farm/cut-art.py`](06-design-code.md#f-123440f382):12 | `import numpy as np` | 外部模块 |
| [`design/farm/cut-art.py`](06-design-code.md#f-123440f382):13 | `import onnxruntime as ort` | 外部模块 |
| [`design/farm/cut-art.py`](06-design-code.md#f-123440f382):14 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c):10 | `import gc` | 外部模块 |
| [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c):11 | `import sys` | 外部模块 |
| [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c):12 | `from pathlib import Path` | 外部模块 |
| [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c):14 | `import torch` | 外部模块 |
| [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c):15 | `from diffusers import GGUFQuantizationConfig, ZImagePipeline, ZImageTr` | 外部模块 |
| [`design/icon/make-face.py`](06-design-code.md#f-cf0edae3f3):10 | `import sys` | 外部模块 |
| [`design/icon/make-face.py`](06-design-code.md#f-cf0edae3f3):11 | `from pathlib import Path` | 外部模块 |
| [`design/icon/make-face.py`](06-design-code.md#f-cf0edae3f3):13 | `import numpy as np` | 外部模块 |
| [`design/icon/make-face.py`](06-design-code.md#f-cf0edae3f3):14 | `import onnxruntime as ort` | 外部模块 |
| [`design/icon/make-face.py`](06-design-code.md#f-cf0edae3f3):15 | `from PIL import Image` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):12 | `node:fs` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):13 | `node:os` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):14 | `node:path` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):15 | `node:url` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):16 | `../../tools/browser.mjs` | [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):17 | `../../public/_v024/minigames/pass/intro-title.js` | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):8 | `import math` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):9 | `import sys` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):10 | `from pathlib import Path` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):12 | `from fontTools.pens.svgPathPen import SVGPathPen` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):13 | `from fontTools.pens.transformPen import TransformPen` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):14 | `from fontTools.ttLib import TTFont` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):15 | `from fontTools.varLib.instancer import instantiateVariableFont` | 外部模块 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):7 | `import json` | 外部模块 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):8 | `import sys` | 外部模块 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):9 | `from pathlib import Path` | 外部模块 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):11 | `import numpy as np` | 外部模块 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):12 | `from PIL import Image, ImageChops, ImageDraw, ImageFilter` | 外部模块 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):14 | `from chips import GLYPHS, chip` | 外部模块 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):15 | `from touch import touch` | 外部模块 |
| [`design/icons/chips.py`](06-design-code.md#f-d392585357):2 | `import math` | 外部模块 |
| [`design/icons/chips.py`](06-design-code.md#f-d392585357):4 | `from PIL import Image, ImageChops, ImageDraw, ImageFilter` | 外部模块 |
| [`design/icons/touch.py`](06-design-code.md#f-8ffb0a09e5):2 | `import numpy as np` | 外部模块 |
| [`design/icons/touch.py`](06-design-code.md#f-8ffb0a09e5):3 | `from PIL import Image, ImageDraw, ImageFilter` | 外部模块 |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540):6 | `import re` | 外部模块 |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540):7 | `from pathlib import Path` | 外部模块 |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540):9 | `from fontTools import subset` | 外部模块 |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540):10 | `from fontTools.ttLib import TTFont` | 外部模块 |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540):11 | `from fontTools.varLib import instancer` | 外部模块 |
| [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6):5 | `from concurrent.futures import ThreadPoolExecutor` | 外部模块 |
| [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6):6 | `from pathlib import Path` | 外部模块 |
| [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6):8 | `from PIL import Image, ImageDraw` | 外部模块 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):6 | `import json` | 外部模块 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):7 | `import shutil` | 外部模块 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):8 | `import subprocess` | 外部模块 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):9 | `import sys` | 外部模块 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):10 | `from pathlib import Path` | 外部模块 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):12 | `import numpy as np` | 外部模块 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):13 | `from PIL import Image` | 外部模块 |
| [`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2):2 | `three` | 外部模块 |
| [`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2):3 | `./kit.js` | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) |
| [`design/props/gear.js`](06-design-code.md#f-6fa7152dff):2 | `three` | 外部模块 |
| [`design/props/gear.js`](06-design-code.md#f-6fa7152dff):3 | `./kit.js` | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) |
| [`design/props/keepsakes.js`](06-design-code.md#f-689a888eaa):2 | `three` | 外部模块 |
| [`design/props/keepsakes.js`](06-design-code.md#f-689a888eaa):3 | `./furniture.js` | [`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2) |
| [`design/props/keepsakes.js`](06-design-code.md#f-689a888eaa):4 | `./kit.js` | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) |
| [`design/props/kit.js`](06-design-code.md#f-2687ab19b3):2 | `three` | 外部模块 |
| [`design/props/kit.js`](06-design-code.md#f-2687ab19b3):3 | `three/addons/geometries/RoundedBoxGeometry.js` | 外部模块 |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):2 | `three` | 外部模块 |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):3 | `three/addons/environments/RoomEnvironment.js` | 外部模块 |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):4 | `./furniture.js` | [`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2) |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):5 | `./gear.js` | [`design/props/gear.js`](06-design-code.md#f-6fa7152dff) |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):6 | `./keepsakes.js` | [`design/props/keepsakes.js`](06-design-code.md#f-689a888eaa) |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):7 | `./rooms-a.js` | [`design/props/rooms-a.js`](06-design-code.md#f-c56615c310) |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):8 | `./rooms-b.js` | [`design/props/rooms-b.js`](06-design-code.md#f-a2f8e5b5f8) |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):9 | `./rooms-c.js` | [`design/props/rooms-c.js`](06-design-code.md#f-1d591464a8) |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):10 | `./trinkets.js` | [`design/props/trinkets.js`](06-design-code.md#f-f34c8c6b53) |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):7 | `node:child_process` | 外部模块 |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):8 | `node:fs` | 外部模块 |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):9 | `node:http` | 外部模块 |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):10 | `node:path` | 外部模块 |
| [`design/props/rooms-a.js`](06-design-code.md#f-c56615c310):2 | `three` | 外部模块 |
| [`design/props/rooms-a.js`](06-design-code.md#f-c56615c310):3 | `./furniture.js` | [`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2) |
| [`design/props/rooms-a.js`](06-design-code.md#f-c56615c310):4 | `./kit.js` | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) |
| [`design/props/rooms-b.js`](06-design-code.md#f-a2f8e5b5f8):2 | `three` | 外部模块 |
| [`design/props/rooms-b.js`](06-design-code.md#f-a2f8e5b5f8):3 | `./kit.js` | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) |
| [`design/props/rooms-c.js`](06-design-code.md#f-1d591464a8):2 | `three` | 外部模块 |
| [`design/props/rooms-c.js`](06-design-code.md#f-1d591464a8):3 | `./kit.js` | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) |
| [`design/props/shadow.py`](06-design-code.md#f-52a2cccf63):6 | `import sys` | 外部模块 |
| [`design/props/shadow.py`](06-design-code.md#f-52a2cccf63):7 | `from pathlib import Path` | 外部模块 |
| [`design/props/shadow.py`](06-design-code.md#f-52a2cccf63):9 | `import numpy as np` | 外部模块 |
| [`design/props/shadow.py`](06-design-code.md#f-52a2cccf63):10 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/props/sheet.py`](06-design-code.md#f-9c23037375):2 | `import sys` | 外部模块 |
| [`design/props/sheet.py`](06-design-code.md#f-9c23037375):3 | `from pathlib import Path` | 外部模块 |
| [`design/props/sheet.py`](06-design-code.md#f-9c23037375):5 | `from PIL import Image, ImageDraw` | 外部模块 |
| [`design/props/trinkets.js`](06-design-code.md#f-f34c8c6b53):2 | `three` | 外部模块 |
| [`design/props/trinkets.js`](06-design-code.md#f-f34c8c6b53):3 | `./kit.js` | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):7 | `import json` | 外部模块 |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):8 | `import shutil` | 外部模块 |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):9 | `import subprocess` | 外部模块 |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):10 | `import sys` | 外部模块 |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):11 | `from pathlib import Path` | 外部模块 |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):13 | `import numpy as np` | 外部模块 |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):14 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):5 | `import json` | 外部模块 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):6 | `import shutil` | 外部模块 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):7 | `import subprocess` | 外部模块 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):8 | `import sys` | 外部模块 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):9 | `from pathlib import Path` | 外部模块 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):11 | `import numpy as np` | 外部模块 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):12 | `from PIL import Image` | 外部模块 |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559):7 | `import json` | 外部模块 |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559):8 | `import sys` | 外部模块 |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559):9 | `from pathlib import Path` | 外部模块 |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559):11 | `import numpy as np` | 外部模块 |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559):12 | `from PIL import Image, ImageFilter` | 外部模块 |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559):14 | `from bake import SIZE, enlarge, save` | 外部模块 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):5 | `node:fs` | 外部模块 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):6 | `node:path` | 外部模块 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):7 | `node:zlib` | 外部模块 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):8 | `./encode.mjs` | [`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6) |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):9 | `./moves.mjs` | [`design/units/moves.mjs`](06-design-code.md#f-3645087bd9) |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):10 | `./roster.mjs` | [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f) |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):11 | `./sample.mjs` | [`design/units/sample.mjs`](06-design-code.md#f-5f89cc4c25) |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):12 | `./spine.mjs` | [`design/units/spine.mjs`](06-design-code.md#f-0666531aca) |
| [`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6):2 | `./bytes.mjs` | [`design/units/bytes.mjs`](06-design-code.md#f-59b02179b5) |
| [`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6):3 | `./sample.mjs` | [`design/units/sample.mjs`](06-design-code.md#f-5f89cc4c25) |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc):6 | `import json` | 外部模块 |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc):7 | `import sys` | 外部模块 |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc):8 | `from pathlib import Path` | 外部模块 |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc):10 | `import numpy as np` | 外部模块 |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc):11 | `from PIL import Image` | 外部模块 |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):3 | `node:fs` | 外部模块 |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):4 | `node:path` | 外部模块 |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):5 | `./roster.mjs` | [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f) |
| [`design/units/moves.mjs`](06-design-code.md#f-3645087bd9):3 | `node:fs` | 外部模块 |
| [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f):2 | `node:fs` | 外部模块 |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa):6 | `node:fs` | 外部模块 |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa):7 | `node:url` | 外部模块 |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa):8 | `node:zlib` | 外部模块 |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa):9 | `../../public/_v024/minigames/pass/expedition/js/units/model.js` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa):10 | `../../public/_v024/minigames/pass/expedition/js/units/pose.js` | [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce) |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa):11 | `./roster.mjs` | [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f) |
| [`design/units/spine.mjs`](06-design-code.md#f-0666531aca):2 | `node:fs` | 外部模块 |
| [`design/units/spine.mjs`](06-design-code.md#f-0666531aca):3 | `node:vm` | 外部模块 |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):7 | `node:child_process` | 外部模块 |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):8 | `node:fs` | 外部模块 |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):9 | `node:http` | 外部模块 |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):10 | `node:path` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):7 | `import json` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):8 | `import subprocess` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):9 | `import sys` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):10 | `from pathlib import Path` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):12 | `import numpy as np` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):13 | `from PIL import Image` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):14 | `from scipy import ndimage` | 外部模块 |
| [`design/units/texture.py`](06-design-code.md#f-6128f99536):139 | `from concurrent.futures import ProcessPoolExecutor` | 外部模块 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1 | `./card-viewer.js?v=20261230-89` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2 | `./market.js?v=20261230-89` | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):3 | `./home.js?v=20261230-89` | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):4 | `./intro.js?v=20261230-89` | [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):5 | `./legacy.js?v=20261230-89` | [`public/_v024/minigames/pass/legacy.js`](03-frontend-js.md#f-c443eb6210) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):6 | `./guide.js?v=20261230-89` | [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):7 | `./warehouse.js?v=20261230-89` | [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):8 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):9 | `./draw-stage.js?v=20261230-89` | [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):10 | `./reveal.js?v=20261230-89` | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):11 | `./update.js?v=20261230-89` | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):12 | `./avatar.js?v=20261230-89` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):13 | `./profile-edit.js?v=20261230-89` | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):14 | `./copy.js?v=20261230-89` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):15 | `./play-frame.js?v=20261230-89` | [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):16 | `./fullscreen.js?v=20261230-89` | [`public/_v024/minigames/pass/fullscreen.js`](03-frontend-js.md#f-6ad2326b61) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):17 | `./motion.js?v=20261230-89` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):18 | `./quality.js?v=20261230-89` | [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):19 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):4 | `./sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1) |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):2 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):2 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):3 | `./sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):3 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):4 | `./card-badge.js?v=20261230-89` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):5 | `./card-face.js?v=20261230-89` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):6 | `./card-words.js?v=20261230-89` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):7 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):8 | `./motion.js?v=20261230-89` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):9 | `./share-card.js?v=20261230-89` | [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):10 | `./quality.js?v=20261230-89` | [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):2 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):3 | `./card-badge.js?v=20261230-89` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):4 | `./card-face.js?v=20261230-89` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):3 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):4 | `./sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):3 | `./arena.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):4 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):5 | `./deck.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):6 | `./home.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):7 | `./lesson.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):8 | `./manual.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):9 | `./match.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):10 | `./rank.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/rank.js`](03-frontend-js.md#f-4c0cbca9ca) |
| [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409):11 | `./versus.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923) |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):3 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):4 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):5 | `./table-view.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f) |
| [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea):6 | `./versus.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923) |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):2 | `../../play/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):3 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):4 | `../../tile-window.js?v=20261230-89` | [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd) |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):5 | `./auto-deck.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):6 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6):7 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64):3 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64):4 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64):5 | `./versus.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923) |
| [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30):3 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30):4 | `./match.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) |
| [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30):5 | `./rules.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a) |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):2 | `../../play/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):3 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):4 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43):5 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):3 | `../../play/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):4 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):5 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):6 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):7 | `./pointer.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):8 | `./rules.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):9 | `./table-motion.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265) |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):10 | `./table-view.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f) |
| [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa):2 | `../../play/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa):3 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):2 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/rank.js`](03-frontend-js.md#f-4c0cbca9ca):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae):3 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae):4 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265):3 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265):4 | `./table-view.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f) |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):2 | `../../play/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):3 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):4 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):5 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):3 | `./auto-deck.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):4 | `./data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):5 | `./match.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):6 | `./piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):7 | `./result.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):3 | `./band.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):4 | `./battle.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):5 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):6 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):7 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):8 | `./hud.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):9 | `./library.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):10 | `./lobby.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):11 | `./map.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):12 | `./minis.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):13 | `./offer.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):14 | `./result.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):15 | `./rooms.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):16 | `./roster.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):17 | `./rules.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/rules.js`](03-frontend-js.md#f-c8b1615f5c) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):18 | `./squad.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1) |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):19 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff):2 | `./card-focus.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135) |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):3 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):4 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):5 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):6 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):4 | `./board.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):5 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):6 | `./cast.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):7 | `./coach.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):8 | `./explain.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):9 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):10 | `./foe.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):11 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):12 | `./gauges.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):13 | `./hand.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):14 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):15 | `./field-art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):16 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):17 | `./pick.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):18 | `./player.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):19 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):20 | `./tip.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99) |
| [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e):21 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):3 | `./foe.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca) |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):4 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):5 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):6 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):7 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5):8 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379):3 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379):4 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379):5 | `./things.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/things.js`](03-frontend-js.md#f-3644d2a7ff) |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379):6 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1):4 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1):6 | `./things.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/things.js`](03-frontend-js.md#f-3644d2a7ff) |
| [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1):7 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):3 | `./boards-fates.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379) |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):4 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):6 | `./things.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/things.js`](03-frontend-js.md#f-3644d2a7ff) |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):7 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd):3 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd):4 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):2 | `./boards-fates.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379) |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):3 | `./boards-games.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1) |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):4 | `./boards-more.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f) |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):5 | `./boards-tale.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd) |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):6 | `./chest.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/chest.js`](03-frontend-js.md#f-24c8738661) |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):7 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1):4 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1):5 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1):6 | `./words.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/words.js`](03-frontend-js.md#f-18ee88e9f8) |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868):4 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868):5 | `./stage-plan.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868):6 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868):7 | `./units/index.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f) |
| [`public/_v024/minigames/pass/expedition/js/chest.js`](03-frontend-js.md#f-24c8738661):2 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/chest.js`](03-frontend-js.md#f-24c8738661):3 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384):3 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):3 | `./boards-games.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1) |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):4 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):5 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):6 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):7 | `./things.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/things.js`](03-frontend-js.md#f-3644d2a7ff) |
| [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e):8 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):3 | `./boards.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):4 | `./event-fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):5 | `./minis.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):6 | `./moments.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):7 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):8 | `./scenes.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):9 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):10 | `./tales.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):11 | `./tales-kit.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):12 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):13 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):2 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):3 | `./foe.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca) |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):4 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a):5 | `./tip.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99) |
| [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39):4 | `../../play/host.js?v=20261230-89` | [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca):4 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca):6 | `./words.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/words.js`](03-frontend-js.md#f-18ee88e9f8) |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7):3 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7):4 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7):5 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):4 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab):5 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):3 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):4 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9):5 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):4 | `./band.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):6 | `./rules.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/rules.js`](03-frontend-js.md#f-c8b1615f5c) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):7 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7):8 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):3 | `../../avatar.js?v=20261230-89` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):4 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):5 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):6 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):7 | `./roster.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):8 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc):9 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):4 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):5 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):6 | `./roster.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):4 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc):6 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4):3 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4):4 | `./stage-plan.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) |
| [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4):5 | `./units/index.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f) |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef):3 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef):4 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef):5 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):3 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):4 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):5 | `./minis.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):6 | `./scenes.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):7 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2):8 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d):3 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d):4 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d):5 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):4 | `./band.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653) |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):5 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):6 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):7 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):8 | `./foe.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):3 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):4 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):5 | `./map.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):6 | `./minis.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):7 | `./scenes.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):8 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1):9 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):4 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):5 | `./event.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):6 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):7 | `./scenes.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):8 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):9 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1):10 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56):3 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/rules.js`](03-frontend-js.md#f-c8b1615f5c):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/rules.js`](03-frontend-js.md#f-c8b1615f5c):3 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55):4 | `./scene-art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):4 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):6 | `./lobby.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):7 | `./ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):8 | `./roster.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):9 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1):10 | `./views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):3 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):4 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):5 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):6 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):7 | `./stage-plan.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):8 | `./tales-kit.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):9 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):10 | `./units/index.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f) |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):2 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):3 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):4 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):5 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):6 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):3 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):4 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):5 | `./fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):6 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):7 | `./tales-b.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8) |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):8 | `./tales-kit.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f) |
| [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53):9 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef):4 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99):3 | `./field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/js/units/actor.js`](03-frontend-js.md#f-7378c32a25):2 | `./pose.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce) |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):2 | `./actor.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/actor.js`](03-frontend-js.md#f-7378c32a25) |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):3 | `./ghost.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](03-frontend-js.md#f-0757b42886) |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):4 | `./model.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):5 | `./paint.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994) |
| [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f):6 | `./plain.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/plain.js`](03-frontend-js.md#f-07990e1ada) |
| [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f):2 | `./inflate.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](03-frontend-js.md#f-d05409bde8) |
| [`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994):2 | `./cut.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/cut.js`](03-frontend-js.md#f-d773941a3d) |
| [`public/_v024/minigames/pass/expedition/js/units/plain.js`](03-frontend-js.md#f-07990e1ada):2 | `./ghost.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](03-frontend-js.md#f-0757b42886) |
| [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce):2 | `./cut.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/cut.js`](03-frontend-js.md#f-d773941a3d) |
| [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce):3 | `./model.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):3 | `./art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):4 | `./card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):5 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):6 | `./store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4):7 | `./tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/js/words.js`](03-frontend-js.md#f-18ee88e9f8):2 | `../../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):2 | `./foley-synth.js?v=20261230-89` | [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):2 | `./guide-content.js?v=20261230-89` | [`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd) |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):3 | `./play-art.js?v=20261230-89` | [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) |
| [`public/_v024/minigames/pass/home-play.js`](03-frontend-js.md#f-e0c1e64a67):2 | `./play-art.js?v=20261230-89` | [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):2 | `./home-play.js?v=20261230-89` | [`public/_v024/minigames/pass/home-play.js`](03-frontend-js.md#f-e0c1e64a67) |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):2 | `./intro-shader.js?v=20261230-89` | [`public/_v024/minigames/pass/intro-shader.js`](03-frontend-js.md#f-283414aedd) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):3 | `./intro-scene.js?v=20261230-89` | [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):4 | `./intro-title.js?v=20261230-89` | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):8 | `./avatar.js?v=20261230-89` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):9 | `./market-chart.js?v=20261230-89` | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):2 | `./card-badge.js?v=20261230-89` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):3 | `./card-face.js?v=20261230-89` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):4 | `./card-layers.js?v=20261230-89` | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):5 | `./card-words.js?v=20261230-89` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):6 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):7 | `./pass-back.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):8 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489):2 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):2 | `./pass-model.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):3 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):4 | `./pass-glow.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):5 | `./pass-pool.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):6 | `./pass-print.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):7 | `./quality.js?v=20261230-89` | [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):8 | `./foley.js?v=20261230-89` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):2 | `./card-badge.js?v=20261230-89` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):3 | `./card-words.js?v=20261230-89` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):4 | `./pass-back.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):5 | `./quality.js?v=20261230-89` | [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):6 | `./pass-print.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70):5 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70):6 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70):7 | `./pass-glow.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70):8 | `./pass-model.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70):9 | `./pass-print.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):2 | `./pass-art.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):6 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):7 | `./pass-art.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):8 | `./pass-effects.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):9 | `./pass-letters.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):10 | `./pass-shader.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):11 | `./pass-wear.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):2 | `./pass-effects.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):4 | `./pass-press.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):5 | `./pass-model.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e):2 | `./sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1) |
| [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d):5 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d):6 | `./pass-effects.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a):2 | `./pass-art.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):4 | `./motion.js?v=20261230-89` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):2 | `./host.js?v=20261230-89` | [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0):2 | `./host.js?v=20261230-89` | [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) |
| [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0):3 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):2 | `./host.js?v=20261230-89` | [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):3 | `./icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):4 | `./net.js?v=20261230-89` | [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26) |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):5 | `./sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0) |
| [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab):6 | `./sound.js?v=20261230-89` | [`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595) |
| [`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595):2 | `../foley-synth.js?v=20261230-89` | [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):6 | `./avatar.js?v=20261230-89` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):3 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):4 | `./sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):5 | `./motion.js?v=20261230-89` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):6 | `./foley.js?v=20261230-89` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):7 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):3 | `./copy.js?v=20261230-89` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):1 | `./card-viewer.js?v=20261230-89` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):2 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):3 | `./avatar.js?v=20261230-89` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):4 | `./copy.js?v=20261230-89` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):4 | `./box-art.js?v=20261230-89` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):5 | `./pass-model.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):6 | `./pass-press.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):7 | `./pass-glow.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):8 | `./foley.js?v=20261230-89` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):2 | `./intro-scene.js?v=20261230-89` | [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707) |
| [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e):2 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):2 | `./warehouse-list.js?v=20261230-89` | [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):3 | `./pass-traits.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):4 | `./tile-window.js?v=20261230-89` | [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):4 | `node:assert/strict` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):5 | `node:fs` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):6 | `node:os` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):7 | `node:path` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):8 | `node:test` | 外部模块 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):9 | `better-sqlite3` | 外部模块 |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):4 | `node:assert/strict` | 外部模块 |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):5 | `node:test` | 外部模块 |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):6 | `node:url` | 外部模块 |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):7 | `../tools/code-style.mjs` | [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2) |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):4 | `node:assert/strict` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):5 | `node:child_process` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):6 | `node:events` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):7 | `node:fs` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):8 | `node:http` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):9 | `node:net` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):10 | `node:os` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):11 | `node:path` | 外部模块 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):12 | `node:test` | 外部模块 |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):4 | `node:assert/strict` | 外部模块 |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):5 | `node:child_process` | 外部模块 |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):6 | `node:test` | 外部模块 |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):7 | `node:url` | 外部模块 |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):8 | `./duel-lab.mjs` | [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870) |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):2 | `node:fs` | 外部模块 |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):3 | `node:os` | 外部模块 |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):4 | `node:path` | 外部模块 |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):4 | `node:assert/strict` | 外部模块 |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):5 | `node:test` | 外部模块 |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):6 | `./duel-lab.mjs` | [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):4 | `node:assert/strict` | 外部模块 |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):5 | `node:test` | 外部模块 |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):6 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):7 | `../app/duel/builder.js` | [`app/duel/builder.js`](02-backend.md#f-0b847ac357) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):8 | `../app/duel/decks.js` | [`app/duel/decks.js`](02-backend.md#f-f0cabccdfd) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):9 | `../app/duel/keepers.js` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):10 | `../app/duel/points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):11 | `../app/duel/rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):12 | `../app/duel/seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da):13 | `../app/duel/values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97):4 | `node:assert/strict` | 外部模块 |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97):5 | `node:test` | 外部模块 |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97):6 | `../app/duel/ai.js` | [`app/duel/ai.js`](02-backend.md#f-f4f068864b) |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97):7 | `../app/duel/builder.js` | [`app/duel/builder.js`](02-backend.md#f-0b847ac357) |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97):8 | `../app/duel/points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97):9 | `../app/duel/rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97):10 | `../app/duel/seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):4 | `node:assert/strict` | 外部模块 |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):5 | `node:test` | 外部模块 |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):6 | `../app/duel/match.js` | [`app/duel/match.js`](02-backend.md#f-722e6539c4) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):7 | `../app/duel/points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):8 | `../app/duel/rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):9 | `../app/duel/seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):10 | `../app/duel/values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):11 | `../public/_v024/minigames/pass/duel/js/auto-deck.js` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):12 | `../public/_v024/minigames/pass/duel/js/rules.js` | [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a) |
| [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2):13 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):3 | `node:fs` | 外部模块 |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):4 | `node:os` | 外部模块 |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):5 | `node:path` | 外部模块 |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):6 | `node:test` | 外部模块 |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):3 | `node:crypto` | 外部模块 |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):4 | `node:fs` | 外部模块 |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):5 | `node:test` | 外部模块 |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):6 | `../app/expedition/content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):7 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):8 | `../app/expedition/content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):9 | `../app/expedition/content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):10 | `../public/_v024/minigames/pass/expedition/js/card-focus.js` | [`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):3 | `node:test` | 外部模块 |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):4 | `../app/expedition/content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):5 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):6 | `../app/expedition/content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):7 | `../app/expedition/engine/bands.js` | [`app/expedition/engine/bands.js`](02-backend.md#f-b581b5a5c7) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):8 | `../app/expedition/engine/notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):9 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):10 | `../app/expedition/engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):11 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):12 | `../app/expedition/guide.js` | [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144) |
| [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973):13 | `./expedition-rooms-kit.mjs` | [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442):3 | `node:test` | 外部模块 |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442):4 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442):5 | `../app/expedition/engine/statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442):6 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442):7 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442):8 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):3 | `node:test` | 外部模块 |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):4 | `../app/expedition/content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):5 | `../app/expedition/engine/fork.js` | [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):6 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):7 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):8 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):9 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd):10 | `./expedition-rooms-kit.mjs` | [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):3 | `node:test` | 外部模块 |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):4 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):5 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):6 | `../app/expedition/content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):7 | `../app/expedition/content/pairs.js` | [`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):8 | `../app/expedition/content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):9 | `../app/expedition/engine/loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):10 | `../app/expedition/engine/text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):11 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):12 | `../app/expedition/engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e):13 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):3 | `node:test` | 外部模块 |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):4 | `../app/expedition/content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):5 | `../app/expedition/content/depths.js` | [`app/expedition/content/depths.js`](02-backend.md#f-1b49fec616) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):6 | `../app/expedition/content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):7 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):8 | `../app/expedition/engine/intent.js` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):9 | `../app/expedition/engine/preview.js` | [`app/expedition/engine/preview.js`](02-backend.md#f-bfe9a9e0b0) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):10 | `../app/expedition/engine/score.js` | [`app/expedition/engine/score.js`](02-backend.md#f-d5bbcdb302) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):11 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05):12 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):3 | `node:test` | 外部模块 |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):4 | `../app/expedition/content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):5 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):6 | `../app/expedition/content/enemies-strong.js` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):7 | `../app/expedition/content/enemies-normal.js` | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):8 | `../app/expedition/content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):9 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):10 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):11 | `../tools/expedition-loops.mjs` | [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):12 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698):13 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/expedition-field.test.mjs`](10-deploy-meta.md#f-a294dda721):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-field.test.mjs`](10-deploy-meta.md#f-a294dda721):3 | `node:test` | 外部模块 |
| [`test/expedition-field.test.mjs`](10-deploy-meta.md#f-a294dda721):4 | `../public/_v024/minigames/pass/expedition/js/field.js` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):3 | `node:module` | 外部模块 |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):4 | `node:test` | 外部模块 |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):5 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):6 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):7 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):2 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):3 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):4 | `../app/expedition/content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):5 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):6 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):7 | `../app/expedition/engine/squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):8 | `../app/expedition/engine/statuses.js` | [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):9 | `../app/expedition/engine/play.js` | [`app/expedition/engine/play.js`](02-backend.md#f-f48eeb588d) |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):10 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):3 | `node:test` | 外部模块 |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):4 | `../app/expedition/content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):5 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):6 | `../app/expedition/engine/effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):7 | `../app/expedition/engine/intent.js` | [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323) |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):8 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71):9 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):3 | `node:test` | 外部模块 |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):4 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):5 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):6 | `../app/expedition/content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):7 | `../app/expedition/content/ops/index.js` | [`app/expedition/content/ops/index.js`](02-backend.md#f-b5ae77f525) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):8 | `../app/expedition/content/pairs.js` | [`app/expedition/content/pairs.js`](02-backend.md#f-2a7d2f0ac2) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):9 | `../app/expedition/engine/ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):10 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):11 | `../app/expedition/engine/brief.js` | [`app/expedition/engine/brief.js`](02-backend.md#f-1e2c74173c) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):12 | `../app/expedition/engine/ops/index.js` | [`app/expedition/engine/ops/index.js`](02-backend.md#f-0683f40bca) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):13 | `../app/expedition/engine/ops/crow.js` | [`app/expedition/engine/ops/crow.js`](02-backend.md#f-60994a9973) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):14 | `../app/expedition/engine/squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580):15 | `../app/expedition/engine/text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):3 | `node:test` | 外部模块 |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):4 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):5 | `../app/expedition/content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):6 | `../app/expedition/content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):7 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):8 | `../app/expedition/engine/describe.js` | [`app/expedition/engine/describe.js`](02-backend.md#f-8d90f04bfd) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):9 | `../app/expedition/engine/effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):10 | `../app/expedition/engine/gauges.js` | [`app/expedition/engine/gauges.js`](02-backend.md#f-b954dc61e7) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):11 | `../app/expedition/engine/loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):12 | `../app/expedition/engine/notes.js` | [`app/expedition/engine/notes.js`](02-backend.md#f-45a9e4c2f1) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):13 | `../app/expedition/engine/ops/relics.js` | [`app/expedition/engine/ops/relics.js`](02-backend.md#f-5dcd3d5728) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):14 | `../app/expedition/engine/rest.js` | [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):15 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):16 | `../app/expedition/engine/shop.js` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):17 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):18 | `../app/expedition/engine/triggers.js` | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):19 | `../app/expedition/engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):20 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69):21 | `./expedition-rooms-kit.mjs` | [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb):2 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb):3 | `../app/expedition/content/events.js` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb):4 | `../app/expedition/content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb):5 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb):6 | `../app/expedition/engine/rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb):7 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb):8 | `../app/expedition/engine/squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):5 | `node:assert/strict` | 外部模块 |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):6 | `node:test` | 外部模块 |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):7 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):8 | `../app/expedition/content/events.js` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):9 | `../app/expedition/engine/rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):10 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):11 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):12 | `../app/expedition/engine/visits.js` | [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):13 | `../tools/expedition-bot.mjs` | [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710) |
| [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8):14 | `./expedition-rooms-kit.mjs` | [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):3 | `node:test` | 外部模块 |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):4 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):5 | `../app/expedition/content/cards-room.js` | [`app/expedition/content/cards-room.js`](02-backend.md#f-4578f40d38) |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):6 | `../app/expedition/engine/rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):7 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):8 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):9 | `./expedition-rooms-kit.mjs` | [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):3 | `node:test` | 外部模块 |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):4 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):5 | `../app/expedition/content/relics-room.js` | [`app/expedition/content/relics-room.js`](02-backend.md#f-37711bc8dc) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):6 | `../app/expedition/content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):7 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):8 | `../app/expedition/engine/loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):9 | `../app/expedition/engine/pool.js` | [`app/expedition/engine/pool.js`](02-backend.md#f-0f7eba784e) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):10 | `../app/expedition/engine/rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):11 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):12 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):13 | `../app/expedition/engine/visits.js` | [`app/expedition/engine/visits.js`](02-backend.md#f-d52b9b8c57) |
| [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b):14 | `./expedition-rooms-kit.mjs` | [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):3 | `node:test` | 外部模块 |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):4 | `../app/expedition/content/enemies-strong.js` | [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64) |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):5 | `../app/expedition/engine/map.js` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):6 | `../app/expedition/engine/loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):7 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):8 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6):9 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):3 | `node:fs` | 外部模块 |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):4 | `node:os` | 外部模块 |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):5 | `node:path` | 外部模块 |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):6 | `node:test` | 外部模块 |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):3 | `node:fs` | 外部模块 |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):4 | `node:test` | 外部模块 |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):5 | `../app/expedition/content/enemies.js` | [`app/expedition/content/enemies.js`](02-backend.md#f-ed556a16a5) |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):6 | `../app/expedition/content/events.js` | [`app/expedition/content/events.js`](02-backend.md#f-8a80339ccd) |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):7 | `../public/_v024/minigames/pass/expedition/js/field-art.js` | [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385) |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):8 | `../public/_v024/minigames/pass/expedition/js/scene-art.js` | [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):3 | `node:test` | 外部模块 |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):4 | `../app/expedition/content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):5 | `../app/expedition/content/talks.js` | [`app/expedition/content/talks.js`](02-backend.md#f-2b40f2bd24) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):6 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):7 | `../app/expedition/engine/rest.js` | [`app/expedition/engine/rest.js`](02-backend.md#f-95aa163578) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):8 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):9 | `../app/expedition/engine/shop.js` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):10 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c):11 | `./expedition-rooms-kit.mjs` | [`test/expedition-rooms-kit.mjs`](10-deploy-meta.md#f-5b8281dbdb) |
| [`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d):3 | `node:test` | 外部模块 |
| [`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d):4 | `../public/_v024/minigames/pass/expedition/js/field.js` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d):5 | `../public/_v024/minigames/pass/expedition/js/stage-plan.js` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):3 | `node:test` | 外部模块 |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):4 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):5 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):6 | `../app/expedition/engine/effects.js` | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):7 | `../app/expedition/engine/text.js` | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):8 | `../app/expedition/engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):9 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):4 | `node:assert/strict` | 外部模块 |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):5 | `node:fs` | 外部模块 |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):6 | `node:test` | 外部模块 |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):7 | `node:zlib` | 外部模块 |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):8 | `../design/units/roster.mjs` | [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f) |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):9 | `../design/units/seen.mjs` | [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa) |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):10 | `../public/_v024/minigames/pass/expedition/js/units/inflate.js` | [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](03-frontend-js.md#f-d05409bde8) |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):11 | `../public/_v024/minigames/pass/expedition/js/units/model.js` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):3 | `node:fs` | 外部模块 |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):4 | `node:os` | 外部模块 |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):5 | `node:path` | 外部模块 |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):6 | `node:test` | 外部模块 |
| [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3):2 | `node:assert/strict` | 外部模块 |
| [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3):3 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3):4 | `../app/expedition/engine/view.js` | [`app/expedition/engine/view.js`](02-backend.md#f-f7631add98) |
| [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3):5 | `../tools/expedition-bot.mjs` | [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710) |
| [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3):6 | `./expedition-kit.mjs` | [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0) |
| [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3):7 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/expedition-whole1.test.mjs`](10-deploy-meta.md#f-f97ad486ef):2 | `node:test` | 外部模块 |
| [`test/expedition-whole1.test.mjs`](10-deploy-meta.md#f-f97ad486ef):3 | `./expedition-whole-kit.mjs` | [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3) |
| [`test/expedition-whole2.test.mjs`](10-deploy-meta.md#f-4b6269fb0c):2 | `node:test` | 外部模块 |
| [`test/expedition-whole2.test.mjs`](10-deploy-meta.md#f-4b6269fb0c):3 | `./expedition-whole-kit.mjs` | [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3) |
| [`test/expedition-whole3.test.mjs`](10-deploy-meta.md#f-d8a9d0a401):2 | `node:test` | 外部模块 |
| [`test/expedition-whole3.test.mjs`](10-deploy-meta.md#f-d8a9d0a401):3 | `./expedition-whole-kit.mjs` | [`test/expedition-whole-kit.mjs`](10-deploy-meta.md#f-55f1633ac3) |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):5 | `node:assert/strict` | 外部模块 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):6 | `node:child_process` | 外部模块 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):7 | `node:fs` | 外部模块 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):8 | `node:os` | 外部模块 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):9 | `node:path` | 外部模块 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):10 | `node:test` | 外部模块 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):11 | `node:url` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):5 | `node:assert/strict` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):6 | `node:fs` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):7 | `node:os` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):8 | `node:path` | 外部模块 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):9 | `node:test` | 外部模块 |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):2 | `node:assert/strict` | 外部模块 |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):3 | `node:test` | 外部模块 |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):4 | `../app/market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):5 | `../app/market-macro.js` | [`app/market-macro.js`](02-backend.md#f-eb4b31f808) |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):6 | `../app/market-story.js` | [`app/market-story.js`](02-backend.md#f-d7244098bc) |
| [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26):7 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):4 | `node:assert/strict` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):5 | `node:fs` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):6 | `node:os` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):7 | `node:path` | 外部模块 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):8 | `node:test` | 外部模块 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):4 | `node:assert/strict` | 外部模块 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):5 | `node:fs` | 外部模块 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):6 | `node:os` | 外部模块 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):7 | `node:path` | 外部模块 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):8 | `node:test` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):4 | `node:assert/strict` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):5 | `node:child_process` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):6 | `node:events` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):7 | `node:fs` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):8 | `node:http` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):9 | `node:net` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):10 | `node:os` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):11 | `node:path` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):12 | `node:test` | 外部模块 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):13 | `../app/config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):4 | `node:assert/strict` | 外部模块 |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):5 | `node:fs` | 外部模块 |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):6 | `node:os` | 外部模块 |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):7 | `node:path` | 外部模块 |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):8 | `node:test` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):4 | `node:assert/strict` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):5 | `node:fs` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):6 | `node:os` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):7 | `node:path` | 外部模块 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):8 | `node:test` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):4 | `node:assert/strict` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):5 | `node:child_process` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):6 | `node:events` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):7 | `node:fs` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):8 | `node:os` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):9 | `node:path` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):10 | `node:test` | 外部模块 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):11 | `better-sqlite3` | 外部模块 |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):2 | `node:child_process` | 外部模块 |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):3 | `node:fs` | 外部模块 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):9 | `node:child_process` | 外部模块 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):10 | `node:fs` | 外部模块 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):11 | `node:path` | 外部模块 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):12 | `node:url` | 外部模块 |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):6 | `../app/duel/ai.js` | [`app/duel/ai.js`](02-backend.md#f-f4f068864b) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):7 | `../app/duel/builder.js` | [`app/duel/builder.js`](02-backend.md#f-0b847ac357) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):8 | `../app/duel/points.js` | [`app/duel/points.js`](02-backend.md#f-5132f7d3b1) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):9 | `../app/duel/rules.js` | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):10 | `../app/duel/seed.js` | [`app/duel/seed.js`](02-backend.md#f-8755817912) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):11 | `../app/duel/values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):12 | `../public/_v024/minigames/pass/duel/js/auto-deck.js` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):5 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):6 | `../app/expedition/engine/ask.js` | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):7 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):8 | `../app/expedition/engine/install.js` | [`app/expedition/engine/install.js`](02-backend.md#f-be435228e3) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):9 | `../app/expedition/engine/map.js` | [`app/expedition/engine/map.js`](02-backend.md#f-1023a5afa1) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):10 | `../app/expedition/engine/mechs.js` | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):11 | `../app/expedition/engine/fork.js` | [`app/expedition/engine/fork.js`](02-backend.md#f-b202a58866) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):12 | `../app/expedition/engine/rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):13 | `../app/expedition/engine/shop.js` | [`app/expedition/engine/shop.js`](02-backend.md#f-5c8921e2cc) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):14 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):15 | `../app/expedition/engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):7 | `node:child_process` | 外部模块 |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):8 | `node:os` | 外部模块 |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):9 | `node:url` | 外部模块 |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):10 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):11 | `../app/expedition/content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):12 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):13 | `../app/expedition/content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):14 | `../app/expedition/content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):15 | `../app/expedition/content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):16 | `../app/expedition/engine/battle.js` | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):17 | `../app/expedition/engine/rng.js` | [`app/expedition/engine/rng.js`](02-backend.md#f-dc88c14d12) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):18 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):19 | `../app/expedition/engine/squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):20 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):21 | `../app/expedition/engine/values.js` | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):22 | `./expedition-bot.mjs` | [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):12 | `node:child_process` | 外部模块 |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):13 | `node:os` | 外部模块 |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):14 | `node:url` | 外部模块 |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):15 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):16 | `../app/expedition/content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):17 | `../app/expedition/content/bands.js` | [`app/expedition/content/bands.js`](02-backend.md#f-ecf71c9102) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):18 | `../app/expedition/content/chips.js` | [`app/expedition/content/chips.js`](02-backend.md#f-075f8e9b21) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):19 | `../app/expedition/content/cards.js` | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):20 | `../app/expedition/content/relics.js` | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):21 | `../app/expedition/content/roster.js` | [`app/expedition/content/roster.js`](02-backend.md#f-24afa6116d) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):22 | `../app/expedition/engine/loot.js` | [`app/expedition/engine/loot.js`](02-backend.md#f-b70a5bb962) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):23 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):24 | `../app/expedition/engine/squad.js` | [`app/expedition/engine/squad.js`](02-backend.md#f-6050f11ec3) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):25 | `../app/expedition/engine/traits.js` | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) |
| [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9):26 | `./expedition-bot.mjs` | [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710) |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):13 | `/site/pass-still.js` | **未解析** |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):10 | `node:fs` | 外部模块 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):11 | `node:http` | 外部模块 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):12 | `node:os` | 外部模块 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):13 | `node:path` | 外部模块 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):14 | `node:url` | 外部模块 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):15 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):16 | `./browser.mjs` | [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):10 | `node:child_process` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):11 | `node:fs` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):12 | `node:http` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):13 | `node:os` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):14 | `node:path` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):15 | `node:url` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):16 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):17 | `./browser.mjs` | [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):10 | `node:fs` | 外部模块 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):11 | `node:path` | 外部模块 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):12 | `node:url` | 外部模块 |

### 外部模块

| 模块 | 使用它的文件 |
|---|---|
| `better-sqlite3` | `app/db.js` `test/account.test.mjs` `test/upgrade.test.mjs` |
| `fastify` | `app/server.js` |
| `from PIL import Image, ImageChops, ImageDraw, ImageFilter` | `design/icons/bake.py` `design/icons/chips.py` |
| `from PIL import Image, ImageDraw, ImageFilter, ImageFont` | `design/bust/make-bust.py` |
| `from PIL import Image, ImageDraw, ImageFilter` | `design/cards/effects.py` `design/icons/touch.py` |
| `from PIL import Image, ImageDraw` | `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` `design/play/make-posters.py` `design/props/sheet.py` |
| `from PIL import Image, ImageFilter` | `design/card3d-all/make-depth.py` `design/cards/bake.py` `design/cards/pieces.py` `design/farm/cut-art.py` `design/props/shadow.py` `design/scenes/bake.py` `design/scenes/field.py` |
| `from PIL import Image` | `design/bust/align.py` `design/card3d-all/crop-print-sheets.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-hd.py` `design/icon/make-face.py` `design/props/bake.py` `design/scenes/boss.py` `design/units/face.py` `design/units/texture.py` |
| `from align import CASCADE, CASCADE_URL, WIDE, download, fetch, locate,` | `design/bust/make-bust.py` |
| `from bake import SIZE, enlarge, save` | `design/scenes/field.py` |
| `from chips import GLYPHS, chip` | `design/icons/bake.py` |
| `from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor` | `design/bust/make-bust.py` |
| `from concurrent.futures import ProcessPoolExecutor` | `design/cards/bake.py` `design/units/texture.py` |
| `from concurrent.futures import ThreadPoolExecutor` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-hd.py` `design/card3d-all/make-stars.py` `design/play/make-posters.py` |
| `from diffusers import GGUFQuantizationConfig, ZImagePipeline, ZImageTr` | `design/farm/draw-art.py` |
| `from effects import EFFECTS, PAINTINGS` | `design/cards/bake.py` |
| `from fontTools import subset` | `design/play/make-font.py` |
| `from fontTools.pens.svgPathPen import SVGPathPen` | `design/icon/make-title.py` |
| `from fontTools.pens.transformPen import TransformPen` | `design/icon/make-title.py` |
| `from fontTools.ttLib import TTFont` | `design/icon/make-title.py` `design/play/make-font.py` |
| `from fontTools.varLib import instancer` | `design/play/make-font.py` |
| `from fontTools.varLib.instancer import instantiateVariableFont` | `design/icon/make-title.py` |
| `from functools import cache` | `design/card3d-all/make-stars.py` |
| `from pathlib import Path` | `design/bust/align.py` `design/bust/make-bust.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-hd.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` `design/cards/bake.py` `design/cards/pieces.py` `design/farm/cut-art.py` `design/farm/draw-art.py` `design/icon/make-face.py` `design/icon/make-title.py` `design/icons/bake.py` `design/play/make-font.py` `design/play/make-posters.py` `design/props/bake.py` `design/props/shadow.py` `design/props/sheet.py` `design/scenes/bake.py` `design/scenes/boss.py` `design/scenes/field.py` `design/units/face.py` `design/units/texture.py` |
| `from pieces import HIGH, WIDE, Store, emblem, enlarge, halo, place` | `design/cards/bake.py` |
| `from pieces import HIGH, WIDE` | `design/cards/effects.py` |
| `from scipy import ndimage` | `design/cards/pieces.py` `design/units/texture.py` |
| `from spandrel import ModelLoader` | `design/card3d-all/make-hd.py` |
| `from torch.nn import functional as F` | `design/card3d-all/make-hd.py` |
| `from touch import touch` | `design/icons/bake.py` |
| `import argparse` | `design/bust/make-bust.py` `design/card3d-all/make-cards.py` |
| `import cv2` | `design/bust/align.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import gc` | `design/farm/draw-art.py` |
| `import hashlib` | `design/card3d-all/make-cards.py` `design/cards/bake.py` `design/cards/pieces.py` |
| `import importlib` | `design/card3d-all/make-cards.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import io` | `design/bust/make-bust.py` `design/card3d-all/make-figure.py` `design/cards/bake.py` |
| `import json, os` | `design/card3d-all/crop-print-sheets.py` |
| `import json` | `design/bust/make-bust.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` `design/cards/bake.py` `design/icons/bake.py` `design/props/bake.py` `design/scenes/bake.py` `design/scenes/boss.py` `design/scenes/field.py` `design/units/face.py` `design/units/texture.py` |
| `import math` | `design/cards/effects.py` `design/icon/make-title.py` `design/icons/chips.py` |
| `import numpy as np` | `design/bust/align.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-hd.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` `design/cards/bake.py` `design/cards/effects.py` `design/cards/pieces.py` `design/farm/cut-art.py` `design/icon/make-face.py` `design/icons/bake.py` `design/icons/touch.py` `design/props/bake.py` `design/props/shadow.py` `design/scenes/bake.py` `design/scenes/boss.py` `design/scenes/field.py` `design/units/face.py` `design/units/texture.py` |
| `import onnxruntime as ort` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` `design/farm/cut-art.py` `design/icon/make-face.py` |
| `import os` | `design/bust/align.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `import random` | `design/cards/bake.py` |
| `import re` | `design/card3d-all/make-cards.py` `design/play/make-font.py` |
| `import shutil` | `design/card3d-all/make-cards.py` `design/props/bake.py` `design/scenes/bake.py` `design/scenes/boss.py` |
| `import subprocess` | `design/card3d-all/make-cards.py` `design/cards/pieces.py` `design/props/bake.py` `design/scenes/bake.py` `design/scenes/boss.py` `design/units/texture.py` |
| `import sys` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-hd.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` `design/cards/bake.py` `design/farm/cut-art.py` `design/farm/draw-art.py` `design/icon/make-face.py` `design/icon/make-title.py` `design/icons/bake.py` `design/props/bake.py` `design/props/shadow.py` `design/props/sheet.py` `design/scenes/bake.py` `design/scenes/boss.py` `design/scenes/field.py` `design/units/face.py` `design/units/texture.py` |
| `import time` | `design/card3d-all/make-hd.py` |
| `import torch` | `design/card3d-all/make-hd.py` `design/farm/draw-art.py` |
| `import urllib.error` | `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `import urllib.parse` | `design/bust/align.py` `design/card3d-all/make-figure.py` |
| `import urllib.request` | `design/bust/align.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `node:assert/strict` | `test/account.test.mjs` `test/code-style.test.mjs` `test/dev.test.mjs` `test/duel-arena.test.mjs` `test/duel-play.test.mjs` `test/duel-points.test.mjs` `test/duel-rules.test.mjs` `test/duel-ui.test.mjs` `test/expedition-api.test.mjs` `test/expedition-art.test.mjs` `test/expedition-bands.test.mjs` `test/expedition-brief.test.mjs` `test/expedition-chips.test.mjs` `test/expedition-content.test.mjs` `test/expedition-engine.test.mjs` `test/expedition-fair.test.mjs` `test/expedition-field.test.mjs` `test/expedition-front.test.mjs` `test/expedition-ops.test.mjs` `test/expedition-ops2.test.mjs` `test/expedition-relics.test.mjs` `test/expedition-rooms.test.mjs` `test/expedition-rooms2.test.mjs` `test/expedition-rooms3.test.mjs` `test/expedition-run.test.mjs` `test/expedition-save.test.mjs` `test/expedition-scenes.test.mjs` `test/expedition-shop.test.mjs` `test/expedition-stage-plan.test.mjs` `test/expedition-triggers.test.mjs` `test/expedition-units.test.mjs` `test/expedition-upgrade.test.mjs` `test/expedition-whole-kit.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/play.test.mjs` `test/proxy.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` |
| `node:child_process` | `android/build.mjs` `design/props/render.mjs` `design/units/still.mjs` `test/dev.test.mjs` `test/duel-arena.test.mjs` `test/farm-engine.test.mjs` `test/proxy.test.mjs` `test/upgrade.test.mjs` `tools/browser.mjs` `tools/code-style.mjs` `tools/expedition-loops.mjs` `tools/expedition-sim.mjs` `tools/shader-bench.mjs` |
| `node:crypto` | `app/draw.js` `app/expedition/store.js` `app/farm.js` `app/market-engine.js` `app/password.js` `app/util.js` `test/expedition-art.test.mjs` |
| `node:events` | `test/dev.test.mjs` `test/proxy.test.mjs` `test/upgrade.test.mjs` |
| `node:fs` | `android/build.mjs` `app/catalog.js` `app/db.js` `app/dev.js` `app/farm.js` `app/state.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `design/cards/check.mjs` `design/cards/fetch.mjs` `design/icon/make-icon.mjs` `design/props/render.mjs` `design/units/bake.mjs` `design/units/fetch.mjs` `design/units/moves.mjs` `design/units/roster.mjs` `design/units/seen.mjs` `design/units/spine.mjs` `design/units/still.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/duel-lab.mjs` `test/expedition-api.test.mjs` `test/expedition-art.test.mjs` `test/expedition-save.test.mjs` `test/expedition-scenes.test.mjs` `test/expedition-units.test.mjs` `test/expedition-upgrade.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/play.test.mjs` `test/proxy.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/browser.mjs` `tools/code-style.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:fs/promises` | `app/release.js` |
| `node:http` | `app/dev.js` `design/props/render.mjs` `design/units/still.mjs` `test/dev.test.mjs` `test/proxy.test.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` |
| `node:module` | `test/expedition-front.test.mjs` |
| `node:net` | `test/dev.test.mjs` `test/proxy.test.mjs` |
| `node:os` | `android/build.mjs` `design/icon/make-icon.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/duel-lab.mjs` `test/expedition-api.test.mjs` `test/expedition-save.test.mjs` `test/expedition-upgrade.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/play.test.mjs` `test/proxy.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/expedition-loops.mjs` `tools/expedition-sim.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` |
| `node:path` | `android/build.mjs` `app/catalog.js` `app/config.js` `app/db.js` `app/dev.js` `app/release.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `design/cards/check.mjs` `design/cards/fetch.mjs` `design/icon/make-icon.mjs` `design/props/render.mjs` `design/units/bake.mjs` `design/units/fetch.mjs` `design/units/still.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/duel-lab.mjs` `test/expedition-api.test.mjs` `test/expedition-save.test.mjs` `test/expedition-upgrade.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/play.test.mjs` `test/proxy.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/code-style.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:test` | `test/account.test.mjs` `test/code-style.test.mjs` `test/dev.test.mjs` `test/duel-arena.test.mjs` `test/duel-play.test.mjs` `test/duel-points.test.mjs` `test/duel-rules.test.mjs` `test/duel-ui.test.mjs` `test/expedition-api.test.mjs` `test/expedition-art.test.mjs` `test/expedition-bands.test.mjs` `test/expedition-brief.test.mjs` `test/expedition-chips.test.mjs` `test/expedition-content.test.mjs` `test/expedition-engine.test.mjs` `test/expedition-fair.test.mjs` `test/expedition-field.test.mjs` `test/expedition-front.test.mjs` `test/expedition-ops.test.mjs` `test/expedition-ops2.test.mjs` `test/expedition-relics.test.mjs` `test/expedition-rooms.test.mjs` `test/expedition-rooms2.test.mjs` `test/expedition-rooms3.test.mjs` `test/expedition-run.test.mjs` `test/expedition-save.test.mjs` `test/expedition-scenes.test.mjs` `test/expedition-shop.test.mjs` `test/expedition-stage-plan.test.mjs` `test/expedition-triggers.test.mjs` `test/expedition-units.test.mjs` `test/expedition-upgrade.test.mjs` `test/expedition-whole1.test.mjs` `test/expedition-whole2.test.mjs` `test/expedition-whole3.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/play.test.mjs` `test/proxy.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` |
| `node:url` | `android/build.mjs` `app/config.js` `app/db.js` `app/dev.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `design/cards/check.mjs` `design/icon/make-icon.mjs` `design/units/seen.mjs` `test/code-style.test.mjs` `test/duel-arena.test.mjs` `test/farm-engine.test.mjs` `tools/code-style.mjs` `tools/expedition-loops.mjs` `tools/expedition-sim.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:util` | `app/password.js` |
| `node:vm` | `app/farm.js` `design/units/spine.mjs` |
| `node:zlib` | `design/units/bake.mjs` `design/units/seen.mjs` `test/expedition-units.test.mjs` |
| `playwright` | `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` |
| `three` | `design/props/furniture.js` `design/props/gear.js` `design/props/keepsakes.js` `design/props/kit.js` `design/props/page.js` `design/props/rooms-a.js` `design/props/rooms-b.js` `design/props/rooms-c.js` `design/props/trinkets.js` |
| `three/addons/environments/RoomEnvironment.js` | `design/props/page.js` |
| `three/addons/geometries/RoundedBoxGeometry.js` | `design/props/kit.js` |

### HTML / CSS 引用的资源

| 位置 | 方式 | 地址 | 解析到 |
|---|---|---|---|
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):7 | `<link href>` | `./gallery.css` | [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):34 | `<script src>` | `./cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534):35 | `<script src>` | `./gallery.js` | [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e) |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):12 | `<script src>` | `./cards-render-local.js` | **仓库内不存在** |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):13 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):15 | `<script src>` | `./cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459):16 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):12 | `<script src>` | `./cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935):13 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):7 | `<link href>` | `./viewer.css` | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):8 | `<link href>` | `./render.css` | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):12 | `<script src>` | `./cards-resolved.js` | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) |
| [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18):13 | `<script src>` | `./render.js` | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):7 | `<link href>` | `./viewer.css` | [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):11 | `<img src>` | `./assets/backdrop-desktop.png` | [`design/card3d/assets/backdrop-desktop.png`](12-assets-list.md#f-88031396d5) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):12 | `<img src>` | `./assets/backdrop-mobile.png` | [`design/card3d/assets/backdrop-mobile.png`](12-assets-list.md#f-d43f78fe5d) |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):53 | `<img src>` | `./assets/amiya_hd.webp` | [`design/card3d/assets/amiya_hd.webp`](12-assets-list.md#f-c983bb9f8d) |
| [`design/props/page.html`](06-design-code.md#f-130ff5724a):9 | `<script src>` | `/page.js` | **仓库内不存在** |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):9 | `<link href>` | `../favicon.png?v=20261230-89` | [`public/_v024/minigames/pass/favicon.png`](12-assets-list.md#f-632ac7ff71) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):11 | `<script src>` | `../play/theme.js?v=20261230-89` | [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):12 | `<link href>` | `../theme.css?v=20261230-89` | [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):13 | `<link href>` | `../play/shell.css?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):14 | `<link href>` | `../play/parts.css?v=20261230-89` | [`public/_v024/minigames/pass/play/parts.css`](05-frontend-css.md#f-9778f930b7) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):15 | `<link href>` | `css/piece.css?v=20261230-89` | [`public/_v024/minigames/pass/duel/css/piece.css`](05-frontend-css.md#f-f89de94bc9) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):16 | `<link href>` | `css/pages.css?v=20261230-89` | [`public/_v024/minigames/pass/duel/css/pages.css`](05-frontend-css.md#f-b78b3eb230) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):17 | `<link href>` | `css/match.css?v=20261230-89` | [`public/_v024/minigames/pass/duel/css/match.css`](05-frontend-css.md#f-2d5e01e200) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):18 | `<link href>` | `css/deck.css?v=20261230-89` | [`public/_v024/minigames/pass/duel/css/deck.css`](05-frontend-css.md#f-adc9df6746) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):19 | `<link href>` | `../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):20 | `<link href>` | `../play/host.js?v=20261230-89` | [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):21 | `<link href>` | `../play/net.js?v=20261230-89` | [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):22 | `<link href>` | `../play/sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):23 | `<link href>` | `../play/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):24 | `<link href>` | `../play/sound.js?v=20261230-89` | [`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):25 | `<link href>` | `../foley-synth.js?v=20261230-89` | [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):26 | `<link href>` | `../tile-window.js?v=20261230-89` | [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):27 | `<link href>` | `js/app.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):28 | `<link href>` | `js/arena.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/arena.js`](03-frontend-js.md#f-a80c8cd6ea) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):29 | `<link href>` | `js/auto-deck.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/auto-deck.js`](03-frontend-js.md#f-713ad0bbfb) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):30 | `<link href>` | `js/data.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):31 | `<link href>` | `js/deck.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/deck.js`](03-frontend-js.md#f-ce791b6bd6) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):32 | `<link href>` | `js/home.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/home.js`](03-frontend-js.md#f-c0bf814b64) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):33 | `<link href>` | `js/lesson.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):34 | `<link href>` | `js/manual.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/manual.js`](03-frontend-js.md#f-bcf8614c43) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):35 | `<link href>` | `js/match.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):36 | `<link href>` | `js/piece.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/piece.js`](03-frontend-js.md#f-aeaf407ffa) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):37 | `<link href>` | `js/pointer.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):38 | `<link href>` | `js/rank.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/rank.js`](03-frontend-js.md#f-4c0cbca9ca) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):39 | `<link href>` | `js/result.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/result.js`](03-frontend-js.md#f-9e889e49ae) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):40 | `<link href>` | `js/rules.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):41 | `<link href>` | `js/table-motion.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):42 | `<link href>` | `js/table-view.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):43 | `<link href>` | `js/versus.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):47 | `<a href>` | `../` | **仓库内不存在** |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):49 | `<img src>` | `../face.webp?v=20261230-89` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992):69 | `<script src>` | `js/app.js?v=20261230-89` | [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):9 | `<link href>` | `../favicon.png?v=20261230-89` | [`public/_v024/minigames/pass/favicon.png`](12-assets-list.md#f-632ac7ff71) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):11 | `<script src>` | `../play/theme.js?v=20261230-89` | [`public/_v024/minigames/pass/play/theme.js`](03-frontend-js.md#f-b3cab07ddb) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):12 | `<link href>` | `../theme.css?v=20261230-89` | [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):13 | `<link href>` | `../play/shell.css?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):14 | `<link href>` | `../play/parts.css?v=20261230-89` | [`public/_v024/minigames/pass/play/parts.css`](05-frontend-css.md#f-9778f930b7) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):15 | `<link href>` | `css/frame.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):16 | `<link href>` | `css/run.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/run.css`](05-frontend-css.md#f-107ea84fa7) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):17 | `<link href>` | `css/card.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/card.css`](05-frontend-css.md#f-7e9453b4ae) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):18 | `<link href>` | `css/lobby.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/lobby.css`](05-frontend-css.md#f-bece14dc21) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):19 | `<link href>` | `css/squad.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/squad.css`](05-frontend-css.md#f-375f492232) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):20 | `<link href>` | `css/map.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/map.css`](05-frontend-css.md#f-037b72ff20) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):21 | `<link href>` | `css/battle.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/battle.css`](05-frontend-css.md#f-afced17b5e) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):22 | `<link href>` | `css/battle-fx.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/battle-fx.css`](05-frontend-css.md#f-303b6b645f) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):23 | `<link href>` | `css/rooms.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/rooms.css`](05-frontend-css.md#f-d9aa573b69) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):24 | `<link href>` | `css/event.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/event.css`](05-frontend-css.md#f-d5f60668eb) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):25 | `<link href>` | `css/set.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/set.css`](05-frontend-css.md#f-d9128202e5) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):26 | `<link href>` | `css/games.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/games.css`](05-frontend-css.md#f-3e11bfb1f7) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):27 | `<link href>` | `css/games-two.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/games-two.css`](05-frontend-css.md#f-676cfeee93) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):28 | `<link href>` | `css/fates.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/fates.css`](05-frontend-css.md#f-8077d082c0) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):29 | `<link href>` | `css/more.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/more.css`](05-frontend-css.md#f-22f47137bc) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):30 | `<link href>` | `css/loot.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/loot.css`](05-frontend-css.md#f-5a8f29141c) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):31 | `<link href>` | `css/tales.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/tales.css`](05-frontend-css.md#f-aa11468bc9) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):32 | `<link href>` | `css/tales-two.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/tales-two.css`](05-frontend-css.md#f-9b754c1775) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):33 | `<link href>` | `css/band.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/band.css`](05-frontend-css.md#f-f14b00ad3a) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):34 | `<link href>` | `css/library.css?v=20261230-89` | [`public/_v024/minigames/pass/expedition/css/library.css`](05-frontend-css.md#f-79f8dc3251) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):35 | `<link href>` | `../fonts/expedition-sc.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](04-frontend-html.md#f-67bffa9f37) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):36 | `<link href>` | `../media/play/expedition.webp?v=20261230-89` | [`public/_v024/minigames/pass/media/play/expedition.webp`](12-assets-list.md#f-91ce9c0816) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):37 | `<link href>` | `../play/shell.js?v=20261230-89` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):38 | `<link href>` | `../play/host.js?v=20261230-89` | [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):39 | `<link href>` | `../play/net.js?v=20261230-89` | [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):40 | `<link href>` | `../play/sheet.js?v=20261230-89` | [`public/_v024/minigames/pass/play/sheet.js`](03-frontend-js.md#f-f0ff7ba4a0) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):41 | `<link href>` | `../play/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/play/icons.js`](03-frontend-js.md#f-aaf546d4c2) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):42 | `<link href>` | `../play/sound.js?v=20261230-89` | [`public/_v024/minigames/pass/play/sound.js`](03-frontend-js.md#f-a0cf01c595) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):43 | `<link href>` | `../foley-synth.js?v=20261230-89` | [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):44 | `<link href>` | `../avatar.js?v=20261230-89` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):45 | `<link href>` | `../tile-window.js?v=20261230-89` | [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):46 | `<link href>` | `js/app.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):47 | `<link href>` | `js/art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):48 | `<link href>` | `js/card-focus.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):49 | `<link href>` | `js/scene-art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):50 | `<link href>` | `js/band.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):51 | `<link href>` | `js/battle.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):52 | `<link href>` | `js/board.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/board.js`](03-frontend-js.md#f-08fe8835d5) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):53 | `<link href>` | `js/boards.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):54 | `<link href>` | `js/boards-fates.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):55 | `<link href>` | `js/boards-games.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):56 | `<link href>` | `js/boards-more.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):57 | `<link href>` | `js/chest.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/chest.js`](03-frontend-js.md#f-24c8738661) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):58 | `<link href>` | `js/boards-tale.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):59 | `<link href>` | `js/tales.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):60 | `<link href>` | `js/tales-b.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):61 | `<link href>` | `js/tales-kit.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):62 | `<link href>` | `js/card.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):63 | `<link href>` | `js/cast.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):64 | `<link href>` | `js/coach.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/coach.js`](03-frontend-js.md#f-30b7069384) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):65 | `<link href>` | `js/event.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):66 | `<link href>` | `js/event-fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):67 | `<link href>` | `js/explain.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/explain.js`](03-frontend-js.md#f-06758d865a) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):68 | `<link href>` | `js/field.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):69 | `<link href>` | `js/foe.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):70 | `<link href>` | `js/fx.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/fx.js`](03-frontend-js.md#f-4f91244dc7) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):71 | `<link href>` | `js/field-art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):72 | `<link href>` | `js/gauges.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/gauges.js`](03-frontend-js.md#f-9456bd96ab) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):73 | `<link href>` | `js/hand.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/hand.js`](03-frontend-js.md#f-6d7bdca0c9) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):74 | `<link href>` | `js/hud.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/hud.js`](03-frontend-js.md#f-c2e82d87d7) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):75 | `<link href>` | `js/icons.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/icons.js`](03-frontend-js.md#f-49164b62e0) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):76 | `<link href>` | `js/library.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/library.js`](03-frontend-js.md#f-881e1c50cc) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):77 | `<link href>` | `js/lobby.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):78 | `<link href>` | `js/minis.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/minis.js`](03-frontend-js.md#f-a67e6a86f4) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):79 | `<link href>` | `js/moments.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/moments.js`](03-frontend-js.md#f-6a69296bef) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):80 | `<link href>` | `js/map.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/map.js`](03-frontend-js.md#f-62595162cc) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):81 | `<link href>` | `js/ops.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/ops.js`](03-frontend-js.md#f-362f8e7d56) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):82 | `<link href>` | `js/pick.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/pick.js`](03-frontend-js.md#f-2ad9c8565d) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):83 | `<link href>` | `js/offer.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/offer.js`](03-frontend-js.md#f-fc6058f9d2) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):84 | `<link href>` | `js/player.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):85 | `<link href>` | `js/result.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/result.js`](03-frontend-js.md#f-6ab5bb0ea1) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):86 | `<link href>` | `js/rooms.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/rooms.js`](03-frontend-js.md#f-d838384eb1) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):87 | `<link href>` | `js/roster.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/roster.js`](03-frontend-js.md#f-e6da5e4a56) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):88 | `<link href>` | `js/rules.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/rules.js`](03-frontend-js.md#f-c8b1615f5c) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):89 | `<link href>` | `js/scene-art.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):90 | `<link href>` | `js/scenes.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):91 | `<link href>` | `js/squad.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/squad.js`](03-frontend-js.md#f-346d0afca1) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):92 | `<link href>` | `js/stage-plan.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):93 | `<link href>` | `js/store.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/store.js`](03-frontend-js.md#f-d1251965d5) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):94 | `<link href>` | `js/things.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/things.js`](03-frontend-js.md#f-3644d2a7ff) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):95 | `<link href>` | `js/tip.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tip.js`](03-frontend-js.md#f-70e8b73f99) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):96 | `<link href>` | `js/tiles.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):97 | `<link href>` | `js/units/actor.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/actor.js`](03-frontend-js.md#f-7378c32a25) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):98 | `<link href>` | `js/units/cut.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/cut.js`](03-frontend-js.md#f-d773941a3d) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):99 | `<link href>` | `js/units/ghost.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](03-frontend-js.md#f-0757b42886) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):100 | `<link href>` | `js/units/index.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/index.js`](03-frontend-js.md#f-70a8be768f) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):101 | `<link href>` | `js/units/inflate.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/inflate.js`](03-frontend-js.md#f-d05409bde8) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):102 | `<link href>` | `js/units/model.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):103 | `<link href>` | `js/units/paint.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):104 | `<link href>` | `js/units/plain.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/plain.js`](03-frontend-js.md#f-07990e1ada) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):105 | `<link href>` | `js/units/pose.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):106 | `<link href>` | `js/views.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/views.js`](03-frontend-js.md#f-9f98a4fdd4) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):107 | `<link href>` | `js/words.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/words.js`](03-frontend-js.md#f-18ee88e9f8) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):111 | `<a href>` | `../` | **仓库内不存在** |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):113 | `<img src>` | `../face.webp?v=20261230-89` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f):142 | `<script src>` | `js/app.js?v=20261230-89` | [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):9 | `<link href>` | `../favicon.png?v=20261230-89` | [`public/_v024/minigames/pass/favicon.png`](12-assets-list.md#f-632ac7ff71) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):29 | `<link href>` | `../theme.css?v=20261230-89` | [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):30 | `<link href>` | `css/frame.css?v=20261230-89` | [`public/_v024/minigames/pass/farm/css/frame.css`](05-frontend-css.md#f-8d7306e5d2) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):31 | `<link href>` | `css/parts.css?v=20261230-89` | [`public/_v024/minigames/pass/farm/css/parts.css`](05-frontend-css.md#f-31f1da38ff) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):32 | `<link href>` | `css/pages.css?v=20261230-89` | [`public/_v024/minigames/pass/farm/css/pages.css`](05-frontend-css.md#f-ab212943ff) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):33 | `<link href>` | `css/sheets.css?v=20261230-89` | [`public/_v024/minigames/pass/farm/css/sheets.css`](05-frontend-css.md#f-4d800814a5) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):93 | `<a href>` | `../` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):94 | `<use href>` | `#g-back` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):95 | `<img src>` | `../face.webp?v=20261230-89` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):101 | `<use href>` | `#g-warehouse` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):104 | `<use href>` | `#g-mail` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):106 | `<use href>` | `#g-book` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):108 | `<use href>` | `#g-fullscreen` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):117 | `<use href>` | `#g-overview` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):118 | `<use href>` | `#g-farm` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):119 | `<use href>` | `#g-paw` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):120 | `<use href>` | `#g-process` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):121 | `<use href>` | `#g-inn` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):122 | `<use href>` | `#g-users` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):130 | `<script src>` | `js/data.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):131 | `<script src>` | `js/engine-state.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):132 | `<script src>` | `js/engine-farm.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):133 | `<script src>` | `js/engine-ranch.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):134 | `<script src>` | `js/engine-pond.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):135 | `<script src>` | `js/engine-inn.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):136 | `<script src>` | `js/art-icons.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):137 | `<script src>` | `js/art-assets.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):138 | `<script src>` | `js/ui-shared.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):139 | `<script src>` | `js/ui-overview.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):140 | `<script src>` | `js/ui-farm.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):141 | `<script src>` | `js/ui-ranch.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):142 | `<script src>` | `js/ui-process.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):143 | `<script src>` | `js/ui-inn.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):144 | `<script src>` | `js/ui-modals.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):145 | `<script src>` | `js/ui-friends.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):146 | `<script src>` | `js/ui-live.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/ui-live.js`](03-frontend-js.md#f-763b79dd68) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):147 | `<script src>` | `js/app.js?v=20261230-89` | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):9 | `<link href>` | `./favicon.png?v=20261230-89` | [`public/_v024/minigames/pass/favicon.png`](12-assets-list.md#f-632ac7ff71) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):10 | `<link href>` | `./icon-180.png?v=20261230-89` | [`public/_v024/minigames/pass/icon-180.png`](12-assets-list.md#f-3a7188fc90) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):11 | `<link href>` | `./manifest.webmanifest?v=20261230-89` | [`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):12 | `<link href>` | `./theme.css?v=20261230-89` | [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):13 | `<link href>` | `./style.css?v=20261230-89` | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):14 | `<link href>` | `./market.css?v=20261230-89` | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):15 | `<link href>` | `./ui.css?v=20261230-89` | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):16 | `<link href>` | `./home-play.css?v=20261230-89` | [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):17 | `<link href>` | `./draw.css?v=20261230-89` | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):18 | `<link href>` | `./warehouse.css?v=20261230-89` | [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):19 | `<link href>` | `./reveal.css?v=20261230-89` | [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):20 | `<link href>` | `./card-viewer.css?v=20261230-89` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):21 | `<link href>` | `./intro.css?v=20261230-89` | [`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):22 | `<link href>` | `./update.css?v=20261230-89` | [`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):23 | `<link href>` | `./fonts/print-narrow.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):97 | `<img src>` | `./face.webp?v=20261230-89` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):126 | `<use href>` | `#i-home` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):127 | `<use href>` | `#i-draw` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):128 | `<use href>` | `#i-farm` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):129 | `<use href>` | `#i-market` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):130 | `<use href>` | `#i-me` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):209 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):210 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):211 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):402 | `<use href>` | `#i-edit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):410 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):410 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):411 | `<use href>` | `#i-book` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):411 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):412 | `<use href>` | `#i-gift` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):412 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):413 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):413 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):414 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):414 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):418 | `<use href>` | `#i-moon` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):423 | `<use href>` | `#i-download` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):423 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):426 | `<use href>` | `#i-exit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):465 | `<script src>` | `./app.js?v=20261230-89` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):9 | `<link href>` | `./favicon.png?v=20261230-89` | [`public/_v024/minigames/pass/favicon.png`](12-assets-list.md#f-632ac7ff71) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):10 | `<link href>` | `./showcase.css?v=20261230-89` | [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):11 | `<link href>` | `./card-viewer.css?v=20261230-89` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<img src>` | `./face.webp?v=20261230-89` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):17 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):23 | `<script src>` | `./showcase.js?v=20261230-89` | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):6 | `<base href>` | `/site/` | **仓库内不存在** |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):8 | `<link href>` | `./theme.css` | [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):6 | `<base href>` | `/new/` | **仓库内不存在** |
| [`public/_v024/minigames/pass/expedition/css/fates.css`](05-frontend-css.md#f-8077d082c0):71 | `url() in background` | `../../media/expedition/props/card_back.webp?v=20261230-89` | [`public/_v024/minigames/pass/media/expedition/props/card_back.webp`](12-assets-list.md#f-ad9552feab) |
| [`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa):7 | `url() in src` | `../../fonts/expedition-sc.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](04-frontend-html.md#f-67bffa9f37) |
| [`public/_v024/minigames/pass/expedition/css/library.css`](05-frontend-css.md#f-79f8dc3251):32 | `url() in background` | `../../face.webp?v=20261230-89` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):2 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):3 | `url() in src` | `./fonts/print-latin.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):4 | `url() in src` | `./fonts/print-sc.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):5 | `url() in src` | `./fonts/print-narrow.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |
| [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5):6 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5):12 | `url() in src` | `./fonts/print-latin.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5):18 | `url() in src` | `./fonts/print-sc.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5):24 | `url() in src` | `./fonts/print-narrow.woff2?v=20261230-89` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |
| [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5):30 | `url() in background` | `./coin.svg?v=20261230-89` | [`public/_v024/minigames/pass/coin.svg`](04-frontend-html.md#f-837682bcdb) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):370 | `url() in background` | `./face.webp?v=20261230-89` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |

### JS 字符串中出现的文件路径

| 位置 | 字符串 | 解析到 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):56 | `res.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):57 | `gen.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):60 | `res.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):60 | `gen.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):79 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):8 | `card-assets.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):35 | `seed-state.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):36 | `catalog.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):37 | `ark-game.sqlite` | 运行时路径 / 仓库内不存在 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):8 | `sqlite-schema.sql` | 运行时路径 / 仓库内不存在 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):30 | `dev.sqlite` | 运行时路径 / 仓库内不存在 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):54 | `index.html` | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) |
| [`app/dev.js`](02-backend.md#f-533c6ec596):59 | `index.html` | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) |
| [`app/dev.js`](02-backend.md#f-533c6ec596):73 | `./config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`app/dev.js`](02-backend.md#f-533c6ec596):75 | `./server.js` | [`app/server.js`](02-backend.md#f-75230ab44c) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):16 | `../data/farm-catalog.json` | [`data/farm-catalog.json`](08-data.md#f-06002241b1) |
| [`app/release.js`](02-backend.md#f-39429b437c):13 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):21 | `cards.json` | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):5 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):31 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):32 | `cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):11 | `render.html` | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):72 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):8 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):11 | `render-print.html` | [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):45 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):11 | `render.html` | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):48 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):10 | `render.html` | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):28 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):90 | `manifest.csv` | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):91 | `manifest.json` | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):92 | `.jpg` | 运行时路径 / 仓库内不存在 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):5 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):6 | `cards.json` | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):54 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):55 | `cards-resolved.js` | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):8 | `cards-resolved.json` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):42 | `cards-resolved-print.json` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):43 | `cards-resolved-print.js` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):16 | `cards.js` | 运行时路径 / 仓库内不存在 |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):18 | `.webp` | 运行时路径 / 仓库内不存在 |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):21 | `arts.json` | [`design/cards/arts.json`](07-design-data.md#f-b9de90548b) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):23 | `texas.webp` | [`design/icon/texas.webp`](12-assets-list.md#f-9101a17cc6) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):84 | `icon-180.png` | [`public/_v024/minigames/pass/icon-180.png`](12-assets-list.md#f-3a7188fc90) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):85 | `icon-512.png` | [`public/_v024/minigames/pass/icon-512.png`](12-assets-list.md#f-086248ed94) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):86 | `icon-mask-512.png` | [`public/_v024/minigames/pass/icon-mask-512.png`](12-assets-list.md#f-10b9e3f092) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):87 | `favicon.png` | [`public/_v024/minigames/pass/favicon.png`](12-assets-list.md#f-632ac7ff71) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):88 | `face.webp` | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):89 | `drawable-xxxhdpi/icon_front.webp` | 运行时路径 / 仓库内不存在 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):90 | `drawable-xxxhdpi/icon_mono.webp` | 运行时路径 / 仓库内不存在 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):99 | `.png` | 运行时路径 / 仓库内不存在 |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):25 | `page.html` | [`design/props/page.html`](06-design-code.md#f-130ff5724a) |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):47 | `.html` | 运行时路径 / 仓库内不存在 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):41 | `model.png` | 运行时路径 / 仓库内不存在 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):96 | `index.json` | 运行时路径 / 仓库内不存在 |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):40 | `meta.json` | 运行时路径 / 仓库内不存在 |
| [`design/units/moves.mjs`](06-design-code.md#f-3645087bd9):5 | `./moves.json` | [`design/units/moves.json`](07-design-data.md#f-9909ef3fb0) |
| [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f):6 | `./roster.json` | [`design/units/roster.json`](07-design-data.md#f-cce9ea1f3f) |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):12 | `model.js` | 运行时路径 / 仓库内不存在 |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):12 | `pose.js` | 运行时路径 / 仓库内不存在 |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):12 | `paint.js` | 运行时路径 / 仓库内不存在 |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):36 | `roots.json` | 运行时路径 / 仓库内不存在 |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):44 | `still.html` | [`design/units/still.html`](06-design-code.md#f-baf09d3b49) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):899 | `./showcase.html` | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):12 | `./pass-inspect.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):12 | `./pass-press.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):18 | `./pass-pool.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):286 | `./pass-art.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):36 | `./unbox.js?v=20261230-89` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):663 | `./assets/customers/yifeng.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):669 | `./assets/customers/peilika.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):675 | `./assets/customers/laiwanting.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):22 | `./pass-worker.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):16 | `./unbox.js?v=20261230-89` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):337 | `./pass-still.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):81 | `./pass-still.js?v=20261230-89` | [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):65 | `app.js` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):12 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):15 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):16 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):17 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):18 | `../app/draw.js` | [`app/draw.js`](02-backend.md#f-4d730287a9) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):19 | `../app/market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):20 | `../app/profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):21 | `../app/welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):22 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):265 | `old.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):266 | `../sql/sqlite-schema.sql` | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):11 | `a.js` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):24 | `app/dev.js` | [`app/dev.js`](02-backend.md#f-533c6ec596) |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):25 | `dev.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):67 | `showcase.html` | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):119 | `/../package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):119 | `/%2e%2e/package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):119 | `/..%5cpackage.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):119 | `/_v024/../../package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):119 | `//package.json` | 外部地址 |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):12 | `../app/duel/arena.js` | [`app/duel/arena.js`](02-backend.md#f-1c919fc4be) |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):13 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):14 | `../app/maintenance.js` | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):15 | `../app/profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e):257 | `../app/admin.js` | [`app/admin.js`](02-backend.md#f-fefad14ecf) |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):7 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):10 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):11 | `../app/duel/play.js` | [`app/duel/play.js`](02-backend.md#f-104ee3933e) |
| [`test/duel-lab.mjs`](10-deploy-meta.md#f-a28a634870):12 | `../app/duel/values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):10 | `../app/duel/keepers.js` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f):11 | `../app/duel/values.js` | [`app/duel/values.js`](02-backend.md#f-04ba689abb) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):9 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):11 | `../app/expedition/store.js` | [`app/expedition/store.js`](02-backend.md#f-c3196939e1) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):12 | `../app/expedition/index.js` | [`app/expedition/index.js`](02-backend.md#f-dc8fba2760) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):13 | `../app/expedition/content/balance.js` | [`app/expedition/content/balance.js`](02-backend.md#f-d1490a89ef) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):14 | `../app/expedition/guide.js` | [`app/expedition/guide.js`](02-backend.md#f-b0a4bf4144) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):15 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):16 | `../app/util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):248 | `../app/config.js` | [`app/config.js`](02-backend.md#f-ac5176d362) |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):18 | `.webp` | 运行时路径 / 仓库内不存在 |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):9 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):11 | `../app/expedition/store.js` | [`app/expedition/store.js`](02-backend.md#f-c3196939e1) |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):12 | `../app/expedition/engine/run.js` | [`app/expedition/engine/run.js`](02-backend.md#f-6cbced2037) |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):13 | `../app/expedition/engine/rooms.js` | [`app/expedition/engine/rooms.js`](02-backend.md#f-b9c4fc908d) |
| [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870):14 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):11 | `.webp` | 运行时路径 / 仓库内不存在 |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):43 | `index.json` | 运行时路径 / 仓库内不存在 |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):9 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):11 | `../app/expedition/store.js` | [`app/expedition/store.js`](02-backend.md#f-c3196939e1) |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):12 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d):13 | `./fixtures/expedition-1.33.1.json` | [`test/fixtures/expedition-1.33.1.json`](10-deploy-meta.md#f-42faae4fd2) |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):14 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):16 | `../app/farm.js` | [`app/farm.js`](02-backend.md#f-91f4013c4d) |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):17 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):38 | `../tools/sync-farm.mjs` | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):12 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):14 | `../app/farm.js` | [`app/farm.js`](02-backend.md#f-91f4013c4d) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):15 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):16 | `../app/state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):17 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):19 | `./fixtures/farm-v1-saves.json` | [`test/fixtures/farm-v1-saves.json`](10-deploy-meta.md#f-0b96e445b8) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):11 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):15 | `../app/market-engine.js` | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):16 | `../app/market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):17 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):18 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):19 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad):20 | `../app/welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):11 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):13 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):14 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):15 | `../app/duel/play.js` | [`app/duel/play.js`](02-backend.md#f-104ee3933e) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):16 | `../app/expedition/store.js` | [`app/expedition/store.js`](02-backend.md#f-c3196939e1) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):17 | `../app/maintenance.js` | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):18 | `../app/market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):19 | `../app/play/rewards.js` | [`app/play/rewards.js`](02-backend.md#f-64c2f9da22) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):20 | `../app/play/routes.js` | [`app/play/routes.js`](02-backend.md#f-d25a189084) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):21 | `../app/profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):116 | `../deploy/ark-game.nginx.conf` | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):121 | `showcase.html` | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):121 | `farm/index.html` | [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):121 | `duel/index.html` | [`public/_v024/minigames/pass/duel/index.html`](04-frontend-html.md#f-30b325e992) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):121 | `expedition/index.html` | [`public/_v024/minigames/pass/expedition/index.html`](04-frontend-html.md#f-91ca19ca5f) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):124 | `app.js` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):124 | `farm/js/app.js` | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):124 | `play/shell.js` | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):124 | `play/shell.css` | [`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):124 | `duel/js/app.js` | [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):124 | `expedition/css/map.css` | [`public/_v024/minigames/pass/expedition/css/map.css`](05-frontend-css.md#f-037b72ff20) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):127 | `other/app.js` | 运行时路径 / 仓库内不存在 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):132 | `play-art.js` | [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):133 | `guide-content.js` | [`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd) |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):144 | `-wide-3x.webp` | 运行时路径 / 仓库内不存在 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):39 | `app/server.js` | [`app/server.js`](02-backend.md#f-75230ab44c) |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):122 | `.js` | 运行时路径 / 仓库内不存在 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):122 | `dev.js` | 运行时路径 / 仓库内不存在 |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):11 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):14 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):15 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):16 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):17 | `../app/recycle.js` | [`app/recycle.js`](02-backend.md#f-1979374fe1) |
| [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4):20 | `../public/_v024/minigames/pass/warehouse-list.js` | [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e) |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):15 | `../app/release.js` | [`app/release.js`](02-backend.md#f-39429b437c) |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):19 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210):57 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):14 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):16 | `../sql/sqlite-schema.sql` | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):26 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):27 | `../app/maintenance.js` | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):69 | `../app/server.js` | [`app/server.js`](02-backend.md#f-75230ab44c) |
| [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7):73 | `server.sqlite` | 运行时路径 / 仓库内不存在 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):23 | `tools/code-style-baseline.json` | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):88 | `../app/duel/keepers.js` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):119 | `../app/duel/keepers.js` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2):127 | `../app/duel/keepers.js` | [`app/duel/keepers.js`](02-backend.md#f-76e8e363b9) |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):34 | `tools/make-thumbs.html` | [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a) |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):12 | `/old/vendor/three.module.min.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):13 | `/new/vendor/three.module.min.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):16 | `/old/pass-model.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):17 | `/new/pass-model.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):42 | `tools/shader-bench.html` | [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8) |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):44 | `.js` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):25 | `farm-catalog.json` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):31 | `data.js` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/expedition/js/lobby.js`](03-frontend-js.md#f-184579c33c):16 | `../media/play/expedition.webp?v=20261230-89`（html-in-js:src） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):622 | `../`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):728 | `../`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):19 | `#inBig`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):19 | `#inBig`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):36 | `./api/app_download`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79):31 | `./face.webp?v=20261230-89`（html-in-js:src） | [`public/_v024/minigames/pass/face.webp`](12-assets-list.md#f-935997d85e) |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):42 | `#i-chevron`（html-in-js:href） | 运行时路径 / 仓库内不存在 |

### JS 中拼接的路径模板

| 位置 | 模板 | 命中的仓库文件数 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):62 | `src/app/arkpass/${name}` | — |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):63 | `classes/app/arkpass/${name}` | — |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):78 | `./media/thumbs/${operator.id}_${stage}.webp` | 1062 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):86 | `${HOME}favicon.png` | 0 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):49 | `./farm-engine/engine-${name}.js` | 5 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):50 | `engine-${name}.js` | 0 |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):45 | `${config.fxBaseUrl}/v2/rates?base=usd&quotes=${quotes}&from=${from}` | — |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):7 | `${apiBase}/api/catalog` | — |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):51 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):30 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):34 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):52 | `file://${root}/${RENDER_HTML}?issue=${issue}` | — |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):14 | `file://${root}/render-print-sheet.html?issue=${issue}` | — |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):19 | `issue-${suffix}.png` | 0 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):20 | `issue-${suffix}.json` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):20 | `${source}/_v024/minigames/pass/full/${card.id}_${card.stage}.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):26 | `${source}/_v024/minigames/pass/full/${card.id}_1.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):27 | `${source}/_v024/minigames/pass/full/${card.id}_1.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):30 | `${source}/assets/char/portrait/${card.id}_1.webp` | 0 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):35 | `${publicBase}/media/cards/${card.id}.jpg` | 0 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):25 | `${source}/_v024/minigames/pass/print/${card.id}_${card.stage}.webp` | 0 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):27 | `${source}/_v024/minigames/pass/print/${card.id}_2.webp` | 0 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):28 | `${source}/_v024/minigames/pass/print/${card.id}_2.webp` | 0 |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):27 | `${id}.webp` | 1 |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):33 | `${STORE}${FOLDERS[kind]}${rest.map(encodeURIComponent).join('/')}.png` | 4 |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):35 | `${STORE}arts/characters/${place.split('/').map(encodeURIComponent…}` | — |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):41 | `${name}.png` | 4 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):66 | `data:image/svg+xml,${encodeURIComponent(source.replace('<svg…}` | — |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):33 | `${path.basename(url.searchParams.get('nam…}.png` | 4 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):42 | `${unit.id}.regions.json` | 0 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):70 | `${unit.id}.atlas.json` | 0 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):80 | `${unit.id}.webp` | 1 |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):41 | `${SITE}/${kind}/${id}/meta.json` | 0 |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):45 | `${SITE}/${kind}/${id}/${model.file}` | — |
| [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b):52 | `${REPO}/${key}/${path.parse(models[key].assetList['.skel…}` | — |
| [`design/units/spine.mjs`](06-design-code.md#f-0666531aca):20 | `${base}.png` | 4 |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):23 | `/_v024/minigames/pass/media/units/${id}.bin` | — |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):29 | `${name}.png` | 4 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):289 | `./api/${path}` | — |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):370 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047):16 | `./api/avatar/${avatar}` | — |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):600 | `url("${ctx.canvas.toDataURL('image/png')}")` | — |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):54 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):202 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/duel/js/data.js`](03-frontend-js.md#f-5e1f724e57):28 | `../api/${path}` | — |
| [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff):18 | `${MEDIA}/card-art/${split(key).id}_1.webp${STAMP}` | — |
| [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff):23 | `${MEDIA}/units/face/${modelOf(data)}.webp${STAMP}` | — |
| [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff):26 | `${MEDIA}/expedition/bosses/${id}.webp${STAMP}` | — |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):72 | `${task.n}/${task.need}` | — |
| [`public/_v024/minigames/pass/expedition/js/band.js`](03-frontend-js.md#f-184690c653):88 | `${n}/${need}` | — |
| [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385):16 | `${FIELDS}${name}.webp` | 1 |
| [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9):38 | `${SCENES}${name}.webp` | 1 |
| [`public/_v024/minigames/pass/expedition/js/units/ghost.js`](03-frontend-js.md#f-0757b42886):8 | `${MEDIA}bust/${id}_1.webp?v=20261230-89` | 0 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):11 | `../assets/${path}.webp${SELF.search}` | — |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):20 | `art/${file}` | — |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):42 | `ingredients/${id}` | — |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):53 | `dishes/${id}` | — |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):57 | `creatures/${id}` | — |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):61 | `creatures/${id}` | — |
| [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172):27 | `<small>${used}/${cap}</small>` | — |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31):55 | `cast/${page}` | — |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):13 | `./media/card-art/${id}_1.webp` | 407 |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):13 | `./media/card-depth/${id}_1.webp` | 135 |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):13 | `./media/card-art/${id}_2.webp` | 377 |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):52 | `../api/${path}` | — |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):44 | `./api/public_showcase/${encodeURIComponent(player)}` | — |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):89 | `./media/cards/${card.id}.jpg` | 407 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):56 | `${HOME}media/thumbs/char_002_amiya_1.webp?v=7` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):64 | `${HOME}favicon.png` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):72 | `${HOME}manifest.webmanifest` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):86 | `${HOME}farm/${url}` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):87 | `${HOME}farm/assets/customers/yifeng.webp` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):102 | `${HOME}api/catalog` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):105 | `${HOME}api/${name}` | — |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):243 | `/api/expedition/${name}` | — |
| [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a):24 | `${id}.webp` | 1 |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):17 | `data:text/javascript,${encodeURIComponent(code)}` | — |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):25 | `${FRONT}/store.js` | 0 |
| [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37):26 | `${FRONT}/card.js` | 0 |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):37 | `换的赢面应当过半：${switched}/30` | — |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):115 | `${opened}/30` | — |
| [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209):280 | `${right}/${total}` | — |
| [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1):12 | `${folder}/${name}.webp` | 0 |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):52 | `${id}.webp` | 1 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):119 | `/_v024/minigames/pass/${file}` | — |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):35 | `${name}.sqlite` | — |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):45 | `http://127.0.0.1:${port}/healthz` | — |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):74 | `http://127.0.0.1:${port}/api/${url}` | — |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):40 | `http://127.0.0.1:${port}/json/list` | — |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):22 | `${card.id}_${card.stage}.webp` | 0 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):47 | `./media/cards/${card.id}.jpg` | 407 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):58 | `http://127.0.0.1:${server.address().port}/thumbs` | — |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):20 | `/${side}/pass-press.js` | 0 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):20 | `/${side}/pass-art.js` | 0 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):44 | `${base}:${site}/${file}` | — |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):63 | `http://127.0.0.1:${server.address().port}/bench` | — |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):78 | `${name}-${view}-${side}.png` | 1 |

### 文本中提到的其它文件

| 位置 | 提到 | 匹配方式 |
|---|---|---|
| [`NOTICE.md`](10-deploy-meta.md#f-392074a183):7 | [`design/props/official.json`](07-design-data.md#f-7b9e1f3a8a) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):12 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):51 | [`app/auth.js`](02-backend.md#f-e8a50a699f) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):51 | [`app/db.js`](02-backend.md#f-c18ecdc614) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):51 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):52 | [`app/state.js`](02-backend.md#f-607e749407) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):53 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):55 | [`app/farm.js`](02-backend.md#f-91f4013c4d) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):59 | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):60 | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):61 | [`app/release.js`](02-backend.md#f-39429b437c) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):74 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):75 | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):76 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):76 | [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):95 | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):98 | [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):111 | [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):117 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):118 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):119 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):119 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):119 | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):151 | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):170 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):173 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):185 | [`app/duel/ai.js`](02-backend.md#f-f4f068864b) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):188 | [`tools/duel-sim.mjs`](10-deploy-meta.md#f-8daede52f2) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):206 | [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):207 | [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):210 | [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):217 | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):226 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):251 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):259 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):260 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):261 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):262 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):263 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):264 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):265 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):271 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):273 | [`design/bust/make-bust.py`](06-design-code.md#f-a962737481) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):275 | [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):278 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):279 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):284 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):284 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):289 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):289 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):295 | [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):300 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):303 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):304 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):312 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):313 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):315 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):317 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):317 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):317 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):317 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):317 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):324 | [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):331 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):338 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):340 | [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | 完整路径 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):36 | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 文件名 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):58 | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 文件名 |
| [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0):2 | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 完整路径 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):21 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):30 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 文件名 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):45 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`app/config.js`](02-backend.md#f-ac5176d362):35 | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | 文件名 |
| [`app/config.js`](02-backend.md#f-ac5176d362):36 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 文件名 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):8 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 文件名 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):3 | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 完整路径 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):54 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 文件名 |
| [`app/duel/play.js`](02-backend.md#f-104ee3933e):1 | [`app/duel/match.js`](02-backend.md#f-722e6539c4) | 文件名 |
| [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc):14 | [`app/expedition/content/fuse.js`](02-backend.md#f-939f649dd3) | 文件名 |
| [`app/expedition/content/enemies-room.js`](02-backend.md#f-bed2bbb693):1 | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) | 文件名 |
| [`app/expedition/content/enemies-strong.js`](02-backend.md#f-299e3d7e64):2 | [`app/expedition/content/enemies-normal.js`](02-backend.md#f-28cb458892) | 文件名 |
| [`app/expedition/content/links-b.js`](02-backend.md#f-6775119e70):1 | [`app/expedition/content/links.js`](02-backend.md#f-1973fdc5f1) | 文件名 |
| [`app/expedition/content/relics-boss.js`](02-backend.md#f-44375be1d2):1 | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) | 文件名 |
| [`app/expedition/content/relics-front.js`](02-backend.md#f-073cf45ee5):1 | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) | 文件名 |
| [`app/expedition/content/relics-middle.js`](02-backend.md#f-5f326a0239):1 | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) | 文件名 |
| [`app/expedition/content/relics-room.js`](02-backend.md#f-37711bc8dc):1 | [`app/expedition/content/relics.js`](02-backend.md#f-6473fb1d19) | 文件名 |
| [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc):1 | [`app/expedition/engine/effects.js`](02-backend.md#f-91219afc6f) | 文件名 |
| [`app/expedition/engine/chips.js`](02-backend.md#f-a527527fd6):2 | [`app/expedition/engine/traits.js`](02-backend.md#f-8e0c5b0600) | 文件名 |
| [`app/expedition/engine/intent.js`](02-backend.md#f-27a8e20323):1 | [`app/expedition/engine/battle.js`](02-backend.md#f-5e647e68cc) | 文件名 |
| [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102):7 | [`app/expedition/engine/triggers.js`](02-backend.md#f-e5794311ec) | 文件名 |
| [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102):10 | [`app/expedition/engine/values.js`](02-backend.md#f-962c38c450) | 文件名 |
| [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102):15 | [`app/expedition/engine/ask.js`](02-backend.md#f-13fc36b209) | 文件名 |
| [`app/expedition/engine/ops/load.js`](02-backend.md#f-9e4cd1bb9e):1 | [`app/expedition/engine/text.js`](02-backend.md#f-278ebd6f9b) | 文件名 |
| [`app/expedition/engine/statuses.js`](02-backend.md#f-ef1327e837):1 | [`app/expedition/engine/mechs.js`](02-backend.md#f-efc6f52102) | 文件名 |
| [`app/play/rewards.js`](02-backend.md#f-64c2f9da22):7 | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) | 文件名 |
| [`app/release.js`](02-backend.md#f-39429b437c):2 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):37 | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | 完整路径 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):54 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):55 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):59 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):1 | [`design/bust/make-bust.py`](06-design-code.md#f-a962737481) | 文件名 |
| [`design/bust/align.py`](06-design-code.md#f-4353120e3e):46 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 完整路径 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):4 | [`design/bust/align.py`](06-design-code.md#f-4353120e3e) | 文件名 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):6 | [`design/bust/requirements.txt`](07-design-data.md#f-4eebe9715b) | 完整路径 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):10 | [`design/bust/fixes.json`](07-design-data.md#f-67c89ccf13) | 文件名 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):10 | [`design/bust/spots.json`](07-design-data.md#f-93ba20fbbc) | 文件名 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):26 | [`design/bust/spots.json`](07-design-data.md#f-93ba20fbbc) | 文件名 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):28 | [`design/bust/fixes.json`](07-design-data.md#f-67c89ccf13) | 文件名 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):44 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):55 | [`design/bust/spots.json`](07-design-data.md#f-93ba20fbbc) | 文件名 |
| [`design/bust/make-bust.py`](06-design-code.md#f-a962737481):160 | [`design/bust/fixes.json`](07-design-data.md#f-67c89ccf13) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):9 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):10 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):10 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):11 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3):32 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):19 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):19 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):19 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):29 | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):29 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):29 | [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):30 | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):31 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):32 | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):32 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):33 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):33 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):34 | [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):35 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):35 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):35 | [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/render-print-sheet.html`](06-design-code.md#f-957bb1a459) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):36 | [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):37 | [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):37 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):37 | [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):45 | [`design/card3d-all/gallery.html`](06-design-code.md#f-e963d66534) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):46 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):46 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):47 | [`design/card3d-all/PREVIEW-README.txt`](07-design-data.md#f-f311b32ff3) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):52 | [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):53 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):53 | [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | 文件名 |
| [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589):54 | [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | 文件名 |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):21 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2):4 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):5 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):31 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):32 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):1 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):3 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):27 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):27 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):86 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):104 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):170 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):172 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):175 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):181 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):183 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):185 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):201 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):203 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):204 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):205 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):206 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):207 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):208 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):209 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):210 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):210 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):228 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):3 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):5 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):6 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):7 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):14 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):14 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):36 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34):37 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):4 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):9 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):22 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):31 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb):32 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):3 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):5 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 文件名 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):5 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):5 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):6 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):9 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):10 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c):105 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):1 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):4 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):6 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):8 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357):115 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):3 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):4 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):5 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):5 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):8 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):12 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):13 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):13 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):13 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):13 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):32 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):35 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):201 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):280 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):282 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):328 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):328 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 完整路径 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653):11 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):8 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca):11 | [`design/card3d-all/render-print.html`](06-design-code.md#f-b1acc66935) | 文件名 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f):11 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):10 | [`design/card3d-all/render.html`](06-design-code.md#f-7783149c18) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):90 | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 文件名 |
| [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54):91 | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 文件名 |
| [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6):5 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):6 | [`design/card3d-all/cards.json`](07-design-data.md#f-51a3e31ac8) | 文件名 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):54 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):55 | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 文件名 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):8 | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 文件名 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):42 | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 文件名 |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):43 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 文件名 |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc):30 | [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | 文件名 |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc):46 | [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | 文件名 |
| [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc):46 | [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) | 文件名 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):16 | [`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6) | 文件名 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):20 | [`design/cards/arts.json`](07-design-data.md#f-b9de90548b) | 文件名 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):20 | [`design/cards/poses.json`](07-design-data.md#f-0262de9d78) | 文件名 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):27 | [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b) | 完整路径 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):28 | [`design/cards/poses.json`](07-design-data.md#f-0262de9d78) | 完整路径 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):28 | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 完整路径 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):29 | [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1) | 完整路径 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):30 | [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108) | 完整路径 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):33 | [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1) | 文件名 |
| [`design/cards/README.md`](07-design-data.md#f-5a4ae27607):33 | [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108) | 文件名 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):135 | [`design/cards/effects.py`](06-design-code.md#f-d7d8ab7da6) | 文件名 |
| [`design/cards/bake.py`](06-design-code.md#f-1c90ae9fe1):135 | [`design/cards/pieces.py`](06-design-code.md#f-827593ec4f) | 文件名 |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):3 | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) | 文件名 |
| [`design/cards/check.mjs`](06-design-code.md#f-fb8923e108):16 | [`app/expedition/content/cards.js`](02-backend.md#f-605a9c88bc) | 文件名 |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):5 | [`design/cards/arts.json`](07-design-data.md#f-b9de90548b) | 文件名 |
| [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b):21 | [`design/cards/arts.json`](07-design-data.md#f-b9de90548b) | 文件名 |
| [`design/farm/cut-art.py`](06-design-code.md#f-123440f382):1 | [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c) | 文件名 |
| [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c):8 | [`design/farm/cut-art.py`](06-design-code.md#f-123440f382) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):4 | [`design/icon/make-face.py`](06-design-code.md#f-cf0edae3f3) | 文件名 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):1 | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) | 完整路径 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):17 | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) | 完整路径 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb):5 | [`design/icons/icons.json`](07-design-data.md#f-63c356f954) | 文件名 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb):5 | [`design/icons/mask.json`](07-design-data.md#f-ebb5c3db44) | 文件名 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb):7 | [`design/icons/chips.py`](06-design-code.md#f-d392585357) | 文件名 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb):10 | [`design/icons/bake.py`](06-design-code.md#f-941d577f67) | 完整路径 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb):13 | [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b) | 完整路径 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb):13 | [`design/icons/icons.json`](07-design-data.md#f-63c356f954) | 文件名 |
| [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb):13 | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 完整路径 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):4 | [`design/icons/chips.py`](06-design-code.md#f-d392585357) | 文件名 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):4 | [`design/icons/icons.json`](07-design-data.md#f-63c356f954) | 文件名 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):4 | [`design/icons/mask.json`](07-design-data.md#f-ebb5c3db44) | 文件名 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):18 | [`design/icons/mask.json`](07-design-data.md#f-ebb5c3db44) | 文件名 |
| [`design/icons/bake.py`](06-design-code.md#f-941d577f67):83 | [`design/icons/icons.json`](07-design-data.md#f-63c356f954) | 文件名 |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540):15 | [`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](04-frontend-html.md#f-67bffa9f37) | 完整路径 |
| [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540):28 | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) | 完整路径 |
| [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6):3 | [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) | 文件名 |
| [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6):24 | [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3) | 文件名 |
| [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6):30 | [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/furniture.js`](06-design-code.md#f-5f802f1cd2) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/gear.js`](06-design-code.md#f-6fa7152dff) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/keepsakes.js`](06-design-code.md#f-689a888eaa) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/kit.js`](06-design-code.md#f-2687ab19b3) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/rooms-a.js`](06-design-code.md#f-c56615c310) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/rooms-b.js`](06-design-code.md#f-a2f8e5b5f8) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/rooms-c.js`](06-design-code.md#f-1d591464a8) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):5 | [`design/props/trinkets.js`](06-design-code.md#f-f34c8c6b53) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):7 | [`design/props/shadow.py`](06-design-code.md#f-52a2cccf63) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):8 | [`design/props/official.json`](07-design-data.md#f-7b9e1f3a8a) | 文件名 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):15 | [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4) | 完整路径 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):16 | [`design/props/sheet.py`](06-design-code.md#f-9c23037375) | 完整路径 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):17 | [`design/props/bake.py`](06-design-code.md#f-4b0f279e09) | 完整路径 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):19 | [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4) | 完整路径 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):22 | [`design/icons/bake.py`](06-design-code.md#f-941d577f67) | 完整路径 |
| [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2):22 | [`design/props/bake.py`](06-design-code.md#f-4b0f279e09) | 文件名 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):2 | [`design/props/official.json`](07-design-data.md#f-7b9e1f3a8a) | 文件名 |
| [`design/props/bake.py`](06-design-code.md#f-4b0f279e09):56 | [`design/props/official.json`](07-design-data.md#f-7b9e1f3a8a) | 文件名 |
| [`design/props/page.js`](06-design-code.md#f-eba893d339):1 | [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4) | 文件名 |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):4 | [`design/props/bake.py`](06-design-code.md#f-4b0f279e09) | 文件名 |
| [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4):25 | [`design/props/page.html`](06-design-code.md#f-130ff5724a) | 文件名 |
| [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686):76 | [`design/scenes/scenes.json`](07-design-data.md#f-be198ba106) | 文件名 |
| [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80):42 | [`design/scenes/bosses.json`](07-design-data.md#f-da2966d367) | 文件名 |
| [`design/scenes/field.py`](06-design-code.md#f-191dedd559):53 | [`design/scenes/fields.json`](07-design-data.md#f-6bc40b46e2) | 文件名 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):13 | [`design/units/roster.json`](07-design-data.md#f-cce9ea1f3f) | 文件名 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):14 | [`design/units/moves.json`](07-design-data.md#f-9909ef3fb0) | 文件名 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):18 | [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b) | 完整路径 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):19 | [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c) | 完整路径 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):20 | [`design/units/texture.py`](06-design-code.md#f-6128f99536) | 完整路径 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):21 | [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c) | 完整路径 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):34 | [`design/units/faces.json`](07-design-data.md#f-178ca0c435) | 完整路径 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):34 | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 完整路径 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):35 | [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc) | 完整路径 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):38 | [`design/units/face.json`](07-design-data.md#f-0e6bb6dab3) | 文件名 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):38 | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 文件名 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):42 | [`design/units/moves.json`](07-design-data.md#f-9909ef3fb0) | 文件名 |
| [`design/units/README.md`](07-design-data.md#f-68e9500b30):54 | [`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6) | 文件名 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):1 | [`design/units/texture.py`](06-design-code.md#f-6128f99536) | 文件名 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):3 | [`design/units/texture.py`](06-design-code.md#f-6128f99536) | 完整路径 |
| [`design/units/bake.mjs`](06-design-code.md#f-56f39c379c):96 | [`public/_v024/minigames/pass/media/units/index.json`](10-deploy-meta.md#f-746751d881) | 文件名 |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc):3 | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 文件名 |
| [`design/units/face.py`](06-design-code.md#f-8fbac5b4bc):15 | [`design/units/face.json`](07-design-data.md#f-0e6bb6dab3) | 文件名 |
| [`design/units/roster.mjs`](06-design-code.md#f-e81525df9f):1 | [`design/units/roster.json`](07-design-data.md#f-cce9ea1f3f) | 文件名 |
| [`design/units/seen.mjs`](06-design-code.md#f-862ab9fcaa):23 | [`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994) | 文件名 |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):9 | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 文件名 |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):12 | [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f) | 文件名 |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):12 | [`public/_v024/minigames/pass/expedition/js/units/paint.js`](03-frontend-js.md#f-8201409994) | 文件名 |
| [`design/units/still.html`](06-design-code.md#f-baf09d3b49):12 | [`public/_v024/minigames/pass/expedition/js/units/pose.js`](03-frontend-js.md#f-75aaed32ce) | 文件名 |
| [`design/units/still.mjs`](06-design-code.md#f-778af1707a):44 | [`design/units/still.html`](06-design-code.md#f-baf09d3b49) | 文件名 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):10 | [`app/server.js`](02-backend.md#f-75230ab44c) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):11 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):12 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):348 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):364 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):442 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):557 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):769 | [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a) | 文件名 |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):1 | [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489) | 文件名 |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):3 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):1 | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) | 文件名 |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):6 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):17 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):1 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):1 | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) | 文件名 |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):1 | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | 文件名 |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):1 | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) | 文件名 |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):2 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):11 | [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634) | 完整路径 |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):30 | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | 文件名 |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):4 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):19 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/duel/css/pages.css`](05-frontend-css.md#f-b78b3eb230):1 | [`public/_v024/minigames/pass/duel/css/deck.css`](05-frontend-css.md#f-adc9df6746) | 文件名 |
| [`public/_v024/minigames/pass/duel/css/pages.css`](05-frontend-css.md#f-b78b3eb230):1 | [`public/_v024/minigames/pass/duel/css/match.css`](05-frontend-css.md#f-2d5e01e200) | 文件名 |
| [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30):42 | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) | 文件名 |
| [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f):2 | [`public/_v024/minigames/pass/duel/js/lesson.js`](03-frontend-js.md#f-98c0c5aa30) | 文件名 |
| [`public/_v024/minigames/pass/duel/js/pointer.js`](03-frontend-js.md#f-56e8f587ec):1 | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) | 文件名 |
| [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a):1 | [`app/duel/rules.js`](02-backend.md#f-85c4c7e626) | 完整路径 |
| [`public/_v024/minigames/pass/duel/js/rules.js`](03-frontend-js.md#f-19d99fa81a):1 | [`test/duel-ui.test.mjs`](10-deploy-meta.md#f-38cb8475f2) | 完整路径 |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):1 | [`public/_v024/minigames/pass/duel/js/match.js`](03-frontend-js.md#f-28c1d46c8f) | 文件名 |
| [`public/_v024/minigames/pass/duel/js/table-view.js`](03-frontend-js.md#f-2f0310f98f):1 | [`public/_v024/minigames/pass/duel/js/table-motion.js`](03-frontend-js.md#f-9bea383265) | 文件名 |
| [`public/_v024/minigames/pass/duel/js/versus.js`](03-frontend-js.md#f-1a8c1da923):9 | [`public/_v024/minigames/pass/duel/js/app.js`](03-frontend-js.md#f-f2d5e29409) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/battle.css`](05-frontend-css.md#f-afced17b5e):1 | [`public/_v024/minigames/pass/expedition/css/battle-fx.css`](05-frontend-css.md#f-303b6b645f) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/battle.css`](05-frontend-css.md#f-afced17b5e):5 | [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/event.css`](05-frontend-css.md#f-d5f60668eb):1 | [`public/_v024/minigames/pass/expedition/css/set.css`](05-frontend-css.md#f-d9128202e5) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/fates.css`](05-frontend-css.md#f-8077d082c0):1 | [`public/_v024/minigames/pass/expedition/css/games.css`](05-frontend-css.md#f-3e11bfb1f7) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/fates.css`](05-frontend-css.md#f-8077d082c0):1 | [`public/_v024/minigames/pass/expedition/js/things.js`](03-frontend-js.md#f-3644d2a7ff) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa):1 | [`public/_v024/minigames/pass/expedition/css/run.css`](05-frontend-css.md#f-107ea84fa7) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/frame.css`](05-frontend-css.md#f-a513db9ffa):4 | [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540) | 完整路径 |
| [`public/_v024/minigames/pass/expedition/css/games-two.css`](05-frontend-css.md#f-676cfeee93):1 | [`public/_v024/minigames/pass/expedition/css/games.css`](05-frontend-css.md#f-3e11bfb1f7) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/lobby.css`](05-frontend-css.md#f-bece14dc21):1 | [`public/_v024/minigames/pass/expedition/css/rooms.css`](05-frontend-css.md#f-d9aa573b69) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/loot.css`](05-frontend-css.md#f-5a8f29141c):1 | [`public/_v024/minigames/pass/expedition/css/set.css`](05-frontend-css.md#f-d9128202e5) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/more.css`](05-frontend-css.md#f-22f47137bc):1 | [`public/_v024/minigames/pass/expedition/css/fates.css`](05-frontend-css.md#f-8077d082c0) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/more.css`](05-frontend-css.md#f-22f47137bc):1 | [`public/_v024/minigames/pass/expedition/css/games.css`](05-frontend-css.md#f-3e11bfb1f7) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/more.css`](05-frontend-css.md#f-22f47137bc):1 | [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/tales-two.css`](05-frontend-css.md#f-9b754c1775):1 | [`public/_v024/minigames/pass/expedition/css/tales.css`](05-frontend-css.md#f-aa11468bc9) | 文件名 |
| [`public/_v024/minigames/pass/expedition/css/tales.css`](05-frontend-css.md#f-aa11468bc9):1 | [`public/_v024/minigames/pass/expedition/css/tales-two.css`](05-frontend-css.md#f-9b754c1775) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/app.js`](03-frontend-js.md#f-4bfb0ae68c):165 | [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/art.js`](03-frontend-js.md#f-5b24bbd4ff):34 | [`public/_v024/minigames/pass/expedition/css/card.css`](05-frontend-css.md#f-7e9453b4ae) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379):40 | [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):1 | [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f):58 | [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):1 | [`public/_v024/minigames/pass/expedition/js/boards-fates.js`](03-frontend-js.md#f-5af2ad9379) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):1 | [`public/_v024/minigames/pass/expedition/js/boards-games.js`](03-frontend-js.md#f-1f5619acd1) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):1 | [`public/_v024/minigames/pass/expedition/js/boards-more.js`](03-frontend-js.md#f-e989c9214f) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f):1 | [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/card-focus.js`](03-frontend-js.md#f-8a59327135):4 | [`design/cards/README.md`](07-design-data.md#f-5a4ae27607) | 完整路径 |
| [`public/_v024/minigames/pass/expedition/js/card.js`](03-frontend-js.md#f-496620ead1):1 | [`public/_v024/minigames/pass/expedition/css/card.css`](05-frontend-css.md#f-7e9453b4ae) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868):1 | [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):1 | [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):1 | [`public/_v024/minigames/pass/expedition/js/event-fx.js`](03-frontend-js.md#f-6a49c63a5e) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/event.js`](03-frontend-js.md#f-9ccd48085e):31 | [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/field-art.js`](03-frontend-js.md#f-bcac4ff385):3 | [`design/scenes/fields.json`](07-design-data.md#f-6bc40b46e2) | 完整路径 |
| [`public/_v024/minigames/pass/expedition/js/foe.js`](03-frontend-js.md#f-170b240aca):1 | [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):1 | [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/player.js`](03-frontend-js.md#f-e1c0bb28c7):13 | [`public/_v024/minigames/pass/expedition/js/battle.js`](03-frontend-js.md#f-79cca4592e) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9):3 | [`design/scenes/scenes.json`](07-design-data.md#f-be198ba106) | 完整路径 |
| [`public/_v024/minigames/pass/expedition/js/scenes.js`](03-frontend-js.md#f-26a0512c55):13 | [`public/_v024/minigames/pass/expedition/js/scene-art.js`](03-frontend-js.md#f-7b322578e9) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/stage-plan.js`](03-frontend-js.md#f-54e9e65e7e):1 | [`public/_v024/minigames/pass/expedition/js/cast.js`](03-frontend-js.md#f-a7fa089868) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8):1 | [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):1 | [`public/_v024/minigames/pass/expedition/js/tales-b.js`](03-frontend-js.md#f-dc93f3fbf8) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/tales-kit.js`](03-frontend-js.md#f-0ae4a9167f):1 | [`public/_v024/minigames/pass/expedition/js/tales.js`](03-frontend-js.md#f-23c6b08f53) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef):1 | [`public/_v024/minigames/pass/expedition/js/boards-tale.js`](03-frontend-js.md#f-88f7668cdd) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/tiles.js`](03-frontend-js.md#f-06425e23ef):1 | [`public/_v024/minigames/pass/expedition/js/boards.js`](03-frontend-js.md#f-2e66c2f77f) | 文件名 |
| [`public/_v024/minigames/pass/expedition/js/units/model.js`](03-frontend-js.md#f-32eef15d5f):1 | [`design/units/encode.mjs`](06-design-code.md#f-aa39d868f6) | 完整路径 |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):4 | [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79) | 文件名 |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):493 | [`public/_v024/minigames/pass/farm/js/ui-live.js`](03-frontend-js.md#f-763b79dd68) | 文件名 |
| [`public/_v024/minigames/pass/farm/js/ui-live.js`](03-frontend-js.md#f-763b79dd68):2 | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) | 文件名 |
| [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316):2 | [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) | 文件名 |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31):78 | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) | 文件名 |
| [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65):1 | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) | 文件名 |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):1 | [`public/_v024/minigames/pass/foley-synth.js`](03-frontend-js.md#f-1dfce29d65) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):2 | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):3 | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):4 | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):5 | [`design/play/make-font.py`](06-design-code.md#f-48e7ccd540) | 完整路径 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):5 | [`public/_v024/minigames/pass/fonts/expedition-sc.woff2`](04-frontend-html.md#f-67bffa9f37) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):6 | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) | 文件名 |
| [`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd):32 | [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) | 文件名 |
| [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa):1 | [`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd) | 文件名 |
| [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3):1 | [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79) | 文件名 |
| [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3):50 | [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6) | 文件名 |
| [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3):103 | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | 文件名 |
| [`public/_v024/minigames/pass/home-play.js`](03-frontend-js.md#f-e0c1e64a67):1 | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) | 文件名 |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):1 | [`public/_v024/minigames/pass/guide.js`](03-frontend-js.md#f-13bbf6bcfa) | 文件名 |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):1 | [`public/_v024/minigames/pass/home-play.js`](03-frontend-js.md#f-e0c1e64a67) | 文件名 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):27 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):79 | [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658) | 文件名 |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):1 | [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658) | 文件名 |
| [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6):1 | [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a) | 完整路径 |
| [`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b):2 | [`public/_v024/minigames/pass/intro-shader.js`](03-frontend-js.md#f-283414aedd) | 文件名 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):2 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):2 | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | 文件名 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):11 | [`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b) | 文件名 |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):2 | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | 文件名 |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):1 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):1 | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) | 文件名 |
| [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489):1 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):1 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):2 | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):199 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):1 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):1 | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | 文件名 |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):254 | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):110 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):1 | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):168 | [`public/_v024/minigames/pass/pass-pool.js`](03-frontend-js.md#f-80cebf9a70) | 文件名 |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):1 | [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a) | 文件名 |
| [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56):36 | [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a) | 文件名 |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):3 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):52 | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) | 文件名 |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):78 | [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a) | 文件名 |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):215 | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):1 | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):1 | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):9 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):16 | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):65 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):1 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e):5 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e):10 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e):25 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 文件名 |
| [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a):1 | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) | 文件名 |
| [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a):1 | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) | 文件名 |
| [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a):4 | [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) | 文件名 |
| [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5):1 | [`design/play/make-posters.py`](06-design-code.md#f-bdd6eae0b6) | 完整路径 |
| [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5):4 | [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3) | 文件名 |
| [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158):1 | [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79) | 文件名 |
| [`public/_v024/minigames/pass/play/net.js`](03-frontend-js.md#f-b4d7c39c26):36 | [`public/_v024/minigames/pass/play/shell.js`](03-frontend-js.md#f-7b533710ab) | 文件名 |
| [`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513):1 | [`public/_v024/minigames/pass/play/parts.css`](05-frontend-css.md#f-9778f930b7) | 文件名 |
| [`public/_v024/minigames/pass/play/shell.css`](05-frontend-css.md#f-2198290513):6 | [`public/_v024/minigames/pass/play/host.js`](03-frontend-js.md#f-d538705158) | 文件名 |
| [`public/_v024/minigames/pass/quality.js`](03-frontend-js.md#f-de0470bd28):48 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea):99 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):2 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):10 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/sheet.js`](03-frontend-js.md#f-f813f699a1):1 | [`public/_v024/minigames/pass/pass-worker.js`](03-frontend-js.md#f-0ad0eed93a) | 文件名 |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):1 | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/theme.css`](05-frontend-css.md#f-d9d5bc57e5) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):51 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):101 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):323 | [`public/_v024/minigames/pass/home-play.css`](05-frontend-css.md#f-ac2ecb6ca3) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):323 | [`public/_v024/minigames/pass/play-frame.js`](03-frontend-js.md#f-cb834bdf79) | 文件名 |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):19 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741):1 | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):1 | [`public/_v024/minigames/pass/update.css`](05-frontend-css.md#f-05ce4d0741) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):59 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):61 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):65 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e):76 | [`app/recycle.js`](02-backend.md#f-1979374fe1) | 完整路径 |
| [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787):1 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 文件名 |
| [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787):1 | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | 文件名 |
| [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787):52 | [`public/_v024/minigames/pass/tile-window.js`](03-frontend-js.md#f-ec87152afd) | 文件名 |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):1 | [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e) | 文件名 |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):27 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):3 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/001_init.sql`](09-sql.md#f-1bf4e21b16) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/002_draw.sql`](09-sql.md#f-8398799e54) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/003_device_guest.sql`](09-sql.md#f-e04b197218) | 文件名 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):2 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):24 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):67 | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) | 文件名 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):72 | [`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a) | 文件名 |
| [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1):51 | [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973) | 文件名 |
| [`test/expedition-field.test.mjs`](10-deploy-meta.md#f-a294dda721):8 | [`public/_v024/minigames/pass/expedition/js/field.js`](03-frontend-js.md#f-c46de08d39) | 文件名 |
| [`test/expedition-kit.mjs`](10-deploy-meta.md#f-9b5e6780b0):18 | [`test/expedition-bands.test.mjs`](10-deploy-meta.md#f-2fceee4973) | 文件名 |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):1 | [`test/expedition-relics.test.mjs`](10-deploy-meta.md#f-fca3152f69) | 文件名 |
| [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b):54 | [`test/expedition-ops2.test.mjs`](10-deploy-meta.md#f-777a1df580) | 文件名 |
| [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742):43 | [`public/_v024/minigames/pass/media/units/index.json`](10-deploy-meta.md#f-746751d881) | 文件名 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):3 | [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507) | 文件名 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):39 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):3 | [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11) | 文件名 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):121 | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) | 文件名 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):132 | [`public/_v024/minigames/pass/play-art.js`](03-frontend-js.md#f-ff979e0fa5) | 文件名 |
| [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89):133 | [`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd) | 文件名 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):39 | [`app/server.js`](02-backend.md#f-75230ab44c) | 完整路径 |
| [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136):122 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 文件名 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):2 | [`android/assets/offline.html`](10-deploy-meta.md#f-80750b0a06) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):3 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):4 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):5 | [`app/auth.js`](02-backend.md#f-e8a50a699f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):6 | [`app/errors.js`](02-backend.md#f-e9332ddcda) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):7 | [`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):8 | [`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):9 | [`app/farm.js`](02-backend.md#f-91f4013c4d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):10 | [`app/market.js`](02-backend.md#f-e2b32bc91f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):11 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):25 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):26 | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):27 | [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):28 | [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):29 | [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):30 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):31 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):32 | [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):33 | [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):34 | [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):35 | [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):36 | [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):37 | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):38 | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):39 | [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):40 | [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):41 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):42 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):43 | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):44 | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):45 | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):46 | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):47 | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):48 | [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):49 | [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):50 | [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):51 | [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):52 | [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):53 | [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):54 | [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):55 | [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):56 | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):57 | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):58 | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):59 | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):60 | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):61 | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):62 | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):63 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):64 | [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):65 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):66 | [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):67 | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):68 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):69 | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):70 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):71 | [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):72 | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):73 | [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):74 | [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):75 | [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):76 | [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):77 | [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):78 | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):79 | [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):4 | [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):6 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):23 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):25 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`tools/expedition-bot.mjs`](10-deploy-meta.md#f-3e24959710):3 | [`tools/expedition-sim.mjs`](10-deploy-meta.md#f-a5cb5674d9) | 完整路径 |
| [`tools/expedition-loops.mjs`](10-deploy-meta.md#f-859036633c):4 | [`test/expedition-fair.test.mjs`](10-deploy-meta.md#f-9186dd5698) | 完整路径 |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):12 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):4 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):34 | [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a) | 完整路径 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):10 | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 完整路径 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):19 | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) | 文件名 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):19 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):19 | [`public/_v024/minigames/pass/pass-press.js`](03-frontend-js.md#f-f263dd0d56) | 文件名 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):42 | [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8) | 完整路径 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):6 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 完整路径 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):25 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 文件名 |

## 数据文件里的路径型字段

| 数据文件 | 字段 | 总数 | 指向仓库内文件 | 不同目标 | 仓库内有同名文件 | 外部地址 | 仓库内找不到 |
|---|---|---|---|---|---|---|---|
| `data/card-assets.json` | `$.*.face` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `data/card-assets.json` | `$.*.art` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `data/farm-catalog.json` | `$.*[].img` | 3 | 0 | 0 | 3（在 `public/_v024/minigames/pass/farm/assets/customers`） | 0 | 0 |
| `design/card3d-all/card-assets.json` | `$.*.face` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `design/card3d-all/card-assets.json` | `$.*.art` | 1062 | 1062 | 1062 | 0 | 0 | 0 |
| `design/card3d-all/cards-print.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-print.json` | `$[].printArt` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.js` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.js` | `$[].printArt` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved-print.json` | `$[].printArt` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved.js` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/cards-resolved.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/card3d-all/manifest.json` | `$[].filename` | 784 | 0 | 0 | 784（在 `public/_v024/minigames/pass/media/card-faces`） | 0 | 0 |
| `design/card3d-all/manifest.json` | `$[].art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |
| `design/cards/arts.json` | `$.*` | 45 | 0 | 0 | 0 | 0 | 45（如 `char_010_chen/char_010_chen_1.png` `char_010_chen/char_010_chen_2.png` `char_010_chen/char_010_chen_nian#2.png`） |
| `design/icons/mask.json` | `$.mask_oni.from` | 1 | 0 | 0 | 0 | 0 | 1（如 `art/hoshiguma_nian.png`） |
| `design/icons/mask.json` | `$.mask_gas.from` | 1 | 0 | 0 | 0 | 0 | 1（如 `pose/chief.png`） |
| `design/scenes/bosses.json` | `$.skullshatterer` | 1 | 0 | 0 | 0 | 0 | 1（如 `Avg_char_1500_skulsr.png`） |
| `design/scenes/bosses.json` | `$.crownslayer` | 1 | 0 | 0 | 0 | 0 | 1（如 `Avg_char_1502_crowns.png`） |
| `design/scenes/bosses.json` | `$.frostnova` | 1 | 0 | 0 | 0 | 0 | 1（如 `Avg_char_1505_frstar_1.png`） |
| `design/scenes/bosses.json` | `$.patriot` | 1 | 0 | 0 | 0 | 0 | 1（如 `Avg_avg_npc_025_1.png`） |
| `design/scenes/bosses.json` | `$.talulah` | 1 | 0 | 0 | 0 | 0 | 1（如 `立绘_塔露拉_1.png`） |
| `design/scenes/bosses.json` | `$.blacksnake` | 1 | 0 | 0 | 0 | 0 | 1（如 `Avg_avg_npc_415_1-1$1.png`） |
| `public/_v024/minigames/pass/manifest.webmanifest` | `$.icons[].src` | 3 | 3 | 3 | 0 | 0 | 0 |
| `design/card3d-all/manifest.csv` | `列 filename` | 784 | 0 | 0 | 784（在 `public/_v024/minigames/pass/media/card-faces`） | 0 | 0 |
| `design/card3d-all/manifest.csv` | `列 art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |

## 出现的外部域名

| 域名 | 文件 | 次数 | 首次出现 | 示例 |
|---|---|---|---|---|
| `127.0.0.1` | [`app/dev.js`](02-backend.md#f-533c6ec596) | 1 | L94 | `http://127.0.0.1:${web.address(` |
| `127.0.0.1` | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 2 | L33 | `http://127.0.0.1:3010/api/;` |
| `127.0.0.1` | [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | 1 | L6 | `http://127.0.0.1:3010` |
| `127.0.0.1` | [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | 1 | L8 | `http://127.0.0.1/_v024/minigames/pass` |
| `127.0.0.1` | [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4) | 1 | L55 | `http://127.0.0.1:${server.address(` |
| `127.0.0.1` | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 1 | L55 | `http://127.0.0.1:${server.address(` |
| `127.0.0.1` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 3 | L133 | `` http://127.0.0.1:8080/`，点游客进入就能玩。第一次启动要先生成一周的行情，约十几秒。存档在 `` |
| `127.0.0.1` | [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136) | 2 | L45 | `` http://127.0.0.1:${port}/healthz` `` |
| `127.0.0.1` | [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) | 1 | L40 | `` http://127.0.0.1:${port}/json/list` `` |
| `127.0.0.1` | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 1 | L58 | `http://127.0.0.1:${server.address(` |
| `127.0.0.1` | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 1 | L63 | `http://127.0.0.1:${server.address(` |
| `api.frankfurter.dev` | [`app/config.js`](02-backend.md#f-ac5176d362) | 1 | L51 | `https://api.frankfurter.dev` |
| `api.frankfurter.dev` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L158 | `` https://api.frankfurter.dev` `` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-print.json`](07-design-data.md#f-95590cf659) | 1568 | L18 | `https://ark.rainfall.asia/_v024/minigames/pass/full/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 1568 | L1 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved-print.json`](07-design-data.md#f-c98537b68b) | 1568 | L18 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 784 | L1 | `https://ark.rainfall.asia/_v024/minigames/pass/full/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/cards-resolved.json`](07-design-data.md#f-eac0e4846e) | 784 | L18 | `https://ark.rainfall.asia/_v024/minigames/pass/full/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/manifest.csv`](07-design-data.md#f-8804eb764f) | 784 | L2 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/manifest.json`](07-design-data.md#f-561339371f) | 784 | L13 | `https://ark.rainfall.asia/_v024/minigames/pass/print/char_002_amiya_1.webp` |
| `ark.rainfall.asia` | [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589) | 3 | L58 | `` https://ark.rainfall.asia/_v024/minigames/pass/print/` `` |
| `ark.rainfall.asia` | [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | 1 | L7 | `https://ark.rainfall.asia` |
| `ark.rainfall.asia` | [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480) | 1 | L9 | `https://ark.rainfall.asia` |
| `cdn.jsdelivr.net` | [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b) | 1 | L9 | `https://cdn.jsdelivr.net/gh/isHarryh/Ark-Models@main/models_enemies` |
| `dev` | [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70) | 2 | L66 | `` http://dev${from}` `` |
| `example.com` | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 1 | L3 | `https://example.com/_v024/minigames/pass/` |
| `feross.org` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 6 | L250 | `https://feross.org/support` |
| `fonts.google.com` | [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a) | 1 | L5 | `https://fonts.google.com/noto/specimen/Noto+Sans+SC` |
| `frankfurter.dev` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L157 | `https://frankfurter.dev/` |
| `github.com` | [`design/card3d-all/make-hd.py`](06-design-code.md#f-1390dad634) | 1 | L4 | `https://github.com/xinntao/Real-ESRGAN` |
| `github.com` | [`design/units/README.md`](07-design-data.md#f-68e9500b30) | 1 | L8 | `https://github.com/isHarryh/Ark-Models` |
| `github.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 27 | L25 | `https://github.com/sponsors/fastify` |
| `github.com` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L2 | `https://github.com/Outfitio/Outfit-Fonts` |
| `github.com` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L88 | `https://github.com/zerogzy/ark-pass-game.git` |
| `huggingface.co` | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 1 | L49 | `https://huggingface.co` |
| `huggingface.co` | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 1 | L8 | `https://huggingface.co/skytnt/anime-seg` |
| `huggingface.co` | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 1 | L5 | `https://huggingface.co/onnx-community/depth-anything-v2-small` |
| `huggingface.co` | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 1 | L5 | `https://huggingface.co/onnx-community/sam2.1-hiera-large-ONNX` |
| `huggingface.co` | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 1 | L5 | `https://huggingface.co/skytnt/anime-seg` |
| `huggingface.co` | [`design/farm/cut-art.py`](06-design-code.md#f-123440f382) | 1 | L4 | `https://huggingface.co/onnx-community/BiRefNet-ONNX` |
| `huggingface.co` | [`design/farm/draw-art.py`](06-design-code.md#f-fcc787861c) | 1 | L5 | `https://huggingface.co/Tongyi-MAI/Z-Image-Turbo` |
| `localhost` | [`design/props/render.mjs`](06-design-code.md#f-54f8fbfdf4) | 1 | L31 | `http://localhost` |
| `localhost` | [`design/units/still.mjs`](06-design-code.md#f-778af1707a) | 1 | L26 | `http://localhost` |
| `opencollective.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 18 | L29 | `https://opencollective.com/fastify` |
| `prts.wiki` | [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b) | 1 | L14 | `https://prts.wiki/api.php?action=query&prop=imageinfo&iiprop=url&format=json&titles=` |
| `raw.githubusercontent.com` | [`design/bust/align.py`](06-design-code.md#f-4353120e3e) | 2 | L19 | `https://raw.githubusercontent.com/yuanyan3060/ArknightsGameResource/main/portrait` |
| `raw.githubusercontent.com` | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 1 | L29 | `https://raw.githubusercontent.com/yuanyan3060/ArknightsGameResource/main/skin` |
| `raw.githubusercontent.com` | [`design/cards/fetch.mjs`](06-design-code.md#f-60314b0d9b) | 1 | L13 | `https://raw.githubusercontent.com/ArknightsAssets/ArknightsAssets/cn/assets/torappu/dynamicassets/` |
| `registry.npmjs.org` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 85 | L20 | `https://registry.npmjs.org/@fastify/ajv-compiler/-/ajv-compiler-4.0.9.tgz` |
| `schemas.android.com` | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | 1 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 1 | L56 | `http://schemas.android.com/apk/res/android` |
| `scripts.sil.org` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L14 | `http://scripts.sil.org/OFL` |
| `torappu.prts.wiki` | [`design/units/fetch.mjs`](06-design-code.md#f-e0a7b5257b) | 1 | L8 | `https://torappu.prts.wiki/assets` |
| `www.adobe.com` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L4 | `http://www.adobe.com/` |
| `www.patreon.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 6 | L246 | `https://www.patreon.com/feross` |
| `www.w3.org` | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 1 | L50 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/coin.svg`](04-frontend-html.md#f-837682bcdb) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | 1 | L6 | `http://www.w3.org/1999/xhtml` |
| `your-domain.example` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 2 | L104 | `http://your-domain.example/_v024/minigames/pass/` |

## 内容完全相同的非图片文件

| 字节 | 文件 |
|---|---|
| 16,673 | [`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b) ＝ [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9) |
| 11,159 | [`app/farm-engine/engine-inn.js`](02-backend.md#f-84177ca8d6) ＝ [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4) |
| 6,720 | [`app/farm-engine/engine-pond.js`](02-backend.md#f-08cf591515) ＝ [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873) |
| 5,885 | [`app/farm-engine/engine-ranch.js`](02-backend.md#f-17c9d52cc8) ＝ [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd) |
| 32,947 | [`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415) ＝ [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b) |
| 212,646 | [`data/card-assets.json`](08-data.md#f-38644af639) ＝ [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) |
| 33,463 | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) ＝ [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) |

## 引用了但仓库里不存在的文件

| 位置 | 方式 | 地址 |
|---|---|---|
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):13 | `import` | `/site/pass-still.js` |
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):12 | `html:script[src]` | `./cards-render-local.js` |
| [`design/props/page.html`](06-design-code.md#f-130ff5724a):9 | `html:script[src]` | `/page.js` |

## 没有被其它文件引用的非图片文件

指仓库内没有任何 import / 资源引用 / 文本提及指向它。入口文件、说明文档、手动运行的脚本出现在这里是正常的。

- [`.env.example`](10-deploy-meta.md#f-d4dae00d11)
- [`.gitignore`](10-deploy-meta.md#f-a5cc2925ca)
- [`CLAUDE.md`](10-deploy-meta.md#f-2d5d10cfc5)
- [`NOTICE.md`](10-deploy-meta.md#f-392074a183)
- [`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- [`TODO.md`](10-deploy-meta.md#f-b5b096f958)
- [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0)
- [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725)
- [`android/res/values-night/app.xml`](10-deploy-meta.md#f-342f13911d)
- [`android/res/values-v31/app.xml`](10-deploy-meta.md#f-6787c25368)
- [`android/res/values/app.xml`](10-deploy-meta.md#f-4df54152c2)
- [`android/src/app/arkpass/MainActivity.java`](10-deploy-meta.md#f-ce7a1418fa)
- [`android/src/app/arkpass/ShareProvider.java`](10-deploy-meta.md#f-ab6fbcb9a8)
- [`android/src/app/arkpass/Updater.java`](10-deploy-meta.md#f-bf98112844)
- [`app/farm-engine/engine-inn.js`](02-backend.md#f-84177ca8d6)
- [`app/farm-engine/engine-pond.js`](02-backend.md#f-08cf591515)
- [`app/farm-engine/engine-ranch.js`](02-backend.md#f-17c9d52cc8)
- [`design/card3d-all/art-list.txt`](07-design-data.md#f-7ff3a37f97)
- [`design/card3d-all/cards-print.json`](07-design-data.md#f-95590cf659)
- [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315)
- [`design/card3d/README.md`](07-design-data.md#f-dad68a20dc)
- [`design/cards/recipes/any.json`](07-design-data.md#f-addf0c71c9)
- [`design/cards/recipes/bluep.json`](07-design-data.md#f-f55d65c841)
- [`design/cards/recipes/chen.json`](07-design-data.md#f-bc65b9a43d)
- [`design/cards/recipes/crow.json`](07-design-data.md#f-3962838e10)
- [`design/cards/recipes/exusiai.json`](07-design-data.md#f-1430b4e775)
- [`design/cards/recipes/foe.json`](07-design-data.md#f-74b28932f1)
- [`design/cards/recipes/heyak.json`](07-design-data.md#f-7f82978037)
- [`design/cards/recipes/hoshiguma.json`](07-design-data.md#f-10468ee444)
- [`design/cards/recipes/link.json`](07-design-data.md#f-50199ad041)
- [`design/cards/recipes/mlyss.json`](07-design-data.md#f-d742f6f4f0)
- [`design/cards/recipes/necras.json`](07-design-data.md#f-9e9748c3f2)
- [`design/cards/recipes/sbell.json`](07-design-data.md#f-4ff740dc68)
- [`design/cards/recipes/surtr.json`](07-design-data.md#f-6ac6622cd8)
- [`design/cards/recipes/texas.json`](07-design-data.md#f-acf08d2834)
- [`design/cards/recipes/w.json`](07-design-data.md#f-55e9c99ebb)
- [`design/icons/README.md`](07-design-data.md#f-c9ec7623fb)
- [`design/icons/touch.py`](06-design-code.md#f-8ffb0a09e5)
- [`design/props/README.md`](07-design-data.md#f-5a6c6b68f2)
- [`design/props/page.js`](06-design-code.md#f-eba893d339)
- [`design/scenes/bake.py`](06-design-code.md#f-d67dc63686)
- [`design/scenes/boss.py`](06-design-code.md#f-e5188f1d80)
- [`design/scenes/field.py`](06-design-code.md#f-191dedd559)
- [`design/units/README.md`](07-design-data.md#f-68e9500b30)
- [`package-lock.json`](10-deploy-meta.md#f-fa288d1472)
- [`package.json`](10-deploy-meta.md#f-7030d0b2f7)
- [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82)
- [`public/_v024/minigames/pass/media/units/char_002_amiya.bin`](10-deploy-meta.md#f-1a3699f1f8)
- [`public/_v024/minigames/pass/media/units/char_003_kalts.bin`](10-deploy-meta.md#f-2a3acaea4b)
- [`public/_v024/minigames/pass/media/units/char_010_chen.bin`](10-deploy-meta.md#f-4a0199bd4e)
- [`public/_v024/minigames/pass/media/units/char_1028_texas2.bin`](10-deploy-meta.md#f-e3ba3bf268)
- [`public/_v024/minigames/pass/media/units/char_103_angel.bin`](10-deploy-meta.md#f-3adbc4aa91)
- [`public/_v024/minigames/pass/media/units/char_1046_sbell2.bin`](10-deploy-meta.md#f-a3f4141df6)
- [`public/_v024/minigames/pass/media/units/char_113_cqbw.bin`](10-deploy-meta.md#f-3a7ab4a4b8)
- [`public/_v024/minigames/pass/media/units/char_129_bluep.bin`](10-deploy-meta.md#f-8059336b7a)
- [`public/_v024/minigames/pass/media/units/char_136_hsguma.bin`](10-deploy-meta.md#f-d20e65959f)
- [`public/_v024/minigames/pass/media/units/char_180_amgoat.bin`](10-deploy-meta.md#f-6bddd2cc0e)
- [`public/_v024/minigames/pass/media/units/char_222_bpipe.bin`](10-deploy-meta.md#f-24afda19ce)
- [`public/_v024/minigames/pass/media/units/char_249_mlyss.bin`](10-deploy-meta.md#f-4b6ca75ca2)
- [`public/_v024/minigames/pass/media/units/char_250_phatom.bin`](10-deploy-meta.md#f-0f3990349e)
- [`public/_v024/minigames/pass/media/units/char_350_surtr.bin`](10-deploy-meta.md#f-b91691f815)
- [`public/_v024/minigames/pass/media/units/char_358_lisa.bin`](10-deploy-meta.md#f-6e74149bd2)
- [`public/_v024/minigames/pass/media/units/char_4027_heyak.bin`](10-deploy-meta.md#f-d484e17d90)
- [`public/_v024/minigames/pass/media/units/char_421_crow.bin`](10-deploy-meta.md#f-cbc4670ef3)
- [`public/_v024/minigames/pass/media/units/char_450_necras.bin`](10-deploy-meta.md#f-5cd5891c85)
- [`public/_v024/minigames/pass/media/units/enemy_1000_gopro.bin`](10-deploy-meta.md#f-2f111e5523)
- [`public/_v024/minigames/pass/media/units/enemy_1001_bigbo.bin`](10-deploy-meta.md#f-080813f201)
- [`public/_v024/minigames/pass/media/units/enemy_1002_nsabr.bin`](10-deploy-meta.md#f-4c53062eea)
- [`public/_v024/minigames/pass/media/units/enemy_1003_ncbow.bin`](10-deploy-meta.md#f-8d0cd8797e)
- [`public/_v024/minigames/pass/media/units/enemy_1006_shield.bin`](10-deploy-meta.md#f-1e8e39273d)
- [`public/_v024/minigames/pass/media/units/enemy_1007_slime.bin`](10-deploy-meta.md#f-b61ae87d99)
- [`public/_v024/minigames/pass/media/units/enemy_1010_demon.bin`](10-deploy-meta.md#f-d7af3cf6cf)
- [`public/_v024/minigames/pass/media/units/enemy_1011_wizard.bin`](10-deploy-meta.md#f-de41e676ec)
- [`public/_v024/minigames/pass/media/units/enemy_1012_dcross.bin`](10-deploy-meta.md#f-214f4a1d3c)
- [`public/_v024/minigames/pass/media/units/enemy_1015_litamr.bin`](10-deploy-meta.md#f-9d284b3712)
- [`public/_v024/minigames/pass/media/units/enemy_1016_diaman.bin`](10-deploy-meta.md#f-59f2d2c8eb)
- [`public/_v024/minigames/pass/media/units/enemy_1019_jshoot.bin`](10-deploy-meta.md#f-dad487177a)
- [`public/_v024/minigames/pass/media/units/enemy_1021_bslime.bin`](10-deploy-meta.md#f-3dcc2d7b3b)
- [`public/_v024/minigames/pass/media/units/enemy_1022_dmage.bin`](10-deploy-meta.md#f-d637c79b68)
- [`public/_v024/minigames/pass/media/units/enemy_1025_reveng.bin`](10-deploy-meta.md#f-5fa5a5aa26)
- [`public/_v024/minigames/pass/media/units/enemy_1027_mob.bin`](10-deploy-meta.md#f-4405330f78)
- [`public/_v024/minigames/pass/media/units/enemy_1041_lazerd.bin`](10-deploy-meta.md#f-23edf3ade8)
- [`public/_v024/minigames/pass/media/units/enemy_1043_zomsbr.bin`](10-deploy-meta.md#f-cb91be958b)
- [`public/_v024/minigames/pass/media/units/enemy_1044_zomstr_2.bin`](10-deploy-meta.md#f-1f97014a1d)
- [`public/_v024/minigames/pass/media/units/enemy_1062_rager_2.bin`](10-deploy-meta.md#f-2b01cbecdc)
- [`public/_v024/minigames/pass/media/units/enemy_1063_rageth.bin`](10-deploy-meta.md#f-7c8c7072cb)
- [`public/_v024/minigames/pass/media/units/enemy_1064_snsbr.bin`](10-deploy-meta.md#f-3f782f9591)
- [`public/_v024/minigames/pass/media/units/enemy_1066_snbow.bin`](10-deploy-meta.md#f-bfcd91d319)
- [`public/_v024/minigames/pass/media/units/enemy_1067_snslime.bin`](10-deploy-meta.md#f-8ceaf8906c)
- [`public/_v024/minigames/pass/media/units/enemy_1068_snmage.bin`](10-deploy-meta.md#f-7d640f5a90)
- [`public/_v024/minigames/pass/media/units/enemy_1069_icebrk.bin`](10-deploy-meta.md#f-55929f1f7a)
- [`public/_v024/minigames/pass/media/units/enemy_1072_dlancer.bin`](10-deploy-meta.md#f-fb069cab2c)
- [`public/_v024/minigames/pass/media/units/enemy_1074_dbskar_2.bin`](10-deploy-meta.md#f-db6ae51a18)
- [`public/_v024/minigames/pass/media/units/enemy_1075_dmgswd.bin`](10-deploy-meta.md#f-9f731ce215)
- [`public/_v024/minigames/pass/media/units/enemy_1078_sotisc.bin`](10-deploy-meta.md#f-7c6ac3815d)
- [`public/_v024/minigames/pass/media/units/enemy_1080_sotidp.bin`](10-deploy-meta.md#f-86ec62759f)
- [`public/_v024/minigames/pass/media/units/enemy_1081_sotisd_2.bin`](10-deploy-meta.md#f-e9068984e0)
- [`public/_v024/minigames/pass/media/units/enemy_1090_mdsnpr.bin`](10-deploy-meta.md#f-d1f0848e8c)
- [`public/_v024/minigames/pass/media/units/enemy_1091_mdhmmr.bin`](10-deploy-meta.md#f-e54cedafc0)
- [`public/_v024/minigames/pass/media/units/enemy_1092_mdgint.bin`](10-deploy-meta.md#f-18646b8769)
- [`public/_v024/minigames/pass/media/units/enemy_1111_ucommd.bin`](10-deploy-meta.md#f-ed6ae77f11)
- [`public/_v024/minigames/pass/media/units/enemy_1500_skulsr.bin`](10-deploy-meta.md#f-28da115b5f)
- [`public/_v024/minigames/pass/media/units/enemy_1501_demonk.bin`](10-deploy-meta.md#f-96b998ba72)
- [`public/_v024/minigames/pass/media/units/enemy_1502_crowns.bin`](10-deploy-meta.md#f-02c635ceee)
- [`public/_v024/minigames/pass/media/units/enemy_1503_talula.bin`](10-deploy-meta.md#f-a53eb0b4e9)
- [`public/_v024/minigames/pass/media/units/enemy_1505_frstar.bin`](10-deploy-meta.md#f-859de075bb)
- [`public/_v024/minigames/pass/media/units/enemy_1506_patrt.bin`](10-deploy-meta.md#f-071be0c984)
- [`public/_v024/minigames/pass/media/units/enemy_1507_mephi.bin`](10-deploy-meta.md#f-2b8d99fb47)
- [`public/_v024/minigames/pass/media/units/enemy_1508_faust.bin`](10-deploy-meta.md#f-d1c57f4f6c)
- [`public/_v024/minigames/pass/media/units/enemy_1515_bsnake.bin`](10-deploy-meta.md#f-98fb3bc3e2)
- [`public/_v024/minigames/pass/media/units/token_10002_kalts_mon3tr.bin`](10-deploy-meta.md#f-1f92a8f73f)
- [`public/_v024/minigames/pass/media/units/token_10030_mlyss_wtrman.bin`](10-deploy-meta.md#f-0194e37bbb)
- [`public/_v024/minigames/pass/media/units/token_10043_necras_skeltn.bin`](10-deploy-meta.md#f-637785a63a)
- [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](04-frontend-html.md#f-fceed44257)
- [`sql/README.md`](09-sql.md#f-fca6a46d45)
- [`test/duel-arena.test.mjs`](10-deploy-meta.md#f-979e29991e)
- [`test/duel-play.test.mjs`](10-deploy-meta.md#f-5e1b83127f)
- [`test/duel-points.test.mjs`](10-deploy-meta.md#f-7d5a80c6da)
- [`test/duel-rules.test.mjs`](10-deploy-meta.md#f-a14eb4aa97)
- [`test/expedition-api.test.mjs`](10-deploy-meta.md#f-01c3c02bc1)
- [`test/expedition-art.test.mjs`](10-deploy-meta.md#f-4f6ce0d59a)
- [`test/expedition-brief.test.mjs`](10-deploy-meta.md#f-2f29d8e442)
- [`test/expedition-chips.test.mjs`](10-deploy-meta.md#f-889b7935dd)
- [`test/expedition-content.test.mjs`](10-deploy-meta.md#f-158212eb1e)
- [`test/expedition-engine.test.mjs`](10-deploy-meta.md#f-1a3672fe05)
- [`test/expedition-field.test.mjs`](10-deploy-meta.md#f-a294dda721)
- [`test/expedition-front.test.mjs`](10-deploy-meta.md#f-8a652ccc37)
- [`test/expedition-ops.test.mjs`](10-deploy-meta.md#f-b4a50bdc71)
- [`test/expedition-rooms.test.mjs`](10-deploy-meta.md#f-441b978ea8)
- [`test/expedition-rooms2.test.mjs`](10-deploy-meta.md#f-1f873f3209)
- [`test/expedition-rooms3.test.mjs`](10-deploy-meta.md#f-b59767a71b)
- [`test/expedition-run.test.mjs`](10-deploy-meta.md#f-161a20d8f6)
- [`test/expedition-save.test.mjs`](10-deploy-meta.md#f-e319e47870)
- [`test/expedition-scenes.test.mjs`](10-deploy-meta.md#f-904f6bb4f1)
- [`test/expedition-shop.test.mjs`](10-deploy-meta.md#f-e09471292c)
- [`test/expedition-stage-plan.test.mjs`](10-deploy-meta.md#f-86242ecf7d)
- [`test/expedition-triggers.test.mjs`](10-deploy-meta.md#f-4c4f43a98b)
- [`test/expedition-units.test.mjs`](10-deploy-meta.md#f-cf64b8f742)
- [`test/expedition-upgrade.test.mjs`](10-deploy-meta.md#f-0a2c98c07d)
- [`test/expedition-whole1.test.mjs`](10-deploy-meta.md#f-f97ad486ef)
- [`test/expedition-whole2.test.mjs`](10-deploy-meta.md#f-4b6269fb0c)
- [`test/expedition-whole3.test.mjs`](10-deploy-meta.md#f-d8a9d0a401)
- [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)
- [`test/play.test.mjs`](10-deploy-meta.md#f-8b8f642c89)
- [`test/proxy.test.mjs`](10-deploy-meta.md#f-a79de7d136)
- [`test/recycle.test.mjs`](10-deploy-meta.md#f-b949e3efa4)
- [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210)

## 预览压缩包分卷

- 分卷：[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) + [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37)
- 合并后 175,647,105 字节，SHA-256 `205413556660495ffbc3ab6ca1cf33ec3095a4b29979fbcc2c4721239120975b`
- 压缩包内 791 个文件（中央目录声明 791 条），解压后共 175,487,603 字节
- 按扩展名：html×1、css×1、js×2、csv×1、json×1、txt×1、jpg×784
- 按目录：`ark-pass-card-v6.1-previews`×7、`ark-pass-card-v6.1-previews/cards`×784
- 首尾条目：`ark-pass-card-v6.1-previews/gallery.html` `ark-pass-card-v6.1-previews/gallery.css` `ark-pass-card-v6.1-previews/gallery.js` `ark-pass-card-v6.1-previews/cards-resolved-print.js` `ark-pass-card-v6.1-previews/cards/0783_issue-56_herdbells_e1.jpg` `ark-pass-card-v6.1-previews/cards/0784_issue-56_herdbells_e2.jpg`
- 完整条目列表：`code-index/data/zip-entries.json`

