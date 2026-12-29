# 交叉引用

按主题汇总的机械提取结果：每一行都带源码位置。

[← 返回索引首页](README.md)

## HTTP 路由

| 方法 | 路径 | 定义位置 | 处理中调用 | 前端调用点 |
|---|---|---|---|---|
| GET | `/healthz` | [`app/server.js`](02-backend.md#f-75230ab44c):93 | — | — |
| POST | `/api/state` | [`app/server.js`](02-backend.md#f-75230ab44c):98 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`stateForSession`](02-backend.md#u-bda76a4ebf) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1243（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1467（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1695（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1711（api()） |
| POST | `/api/guest` | [`app/server.js`](02-backend.md#f-75230ab44c):103 | [`checkRate`](02-backend.md#u-53478323f0) [`createGuest`](02-backend.md#u-ac08392931) [`setSessionCookie`](02-backend.md#u-2212628467) [`parseState`](02-backend.md#u-dd31a95096) [`publicState`](02-backend.md#u-081bed2479) [`applyDynamicState`](02-backend.md#u-7b55c6c3a8) [`nowSec`](02-backend.md#u-7ef54d3d0b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1347（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1370（api()） |
| POST | `/api/profile` | [`app/server.js`](02-backend.md#f-75230ab44c):116 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`saveProfile`](02-backend.md#u-065404bd39) | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):154（api()） |
| GET | `/api/avatar/:token` | [`app/server.js`](02-backend.md#f-75230ab44c):121 | [`sendAvatar`](02-backend.md#u-9b393dffc5) | — |
| POST | `/api/quotes` | [`app/server.js`](02-backend.md#f-75230ab44c):126 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) [`quoteKeysForSeries`](02-backend.md#u-5a298ca57c) [`nowSec`](02-backend.md#u-7ef54d3d0b) | — |
| GET | `/api/catalog` | [`app/server.js`](02-backend.md#f-75230ab44c):139 | [`getCatalogPayload`](02-backend.md#u-07c75f3369) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):326（fetch()） |
| GET | `/api/app_release` | [`app/server.js`](02-backend.md#f-75230ab44c):142 | [`releaseInfo`](02-backend.md#u-7ba1f01cee) | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):51（fetch()） |
| GET | `/api/app_download` | [`app/server.js`](02-backend.md#f-75230ab44c):143 | [`sendApk`](02-backend.md#u-94f33186a7) | — |
| POST | `/api/draw` | [`app/server.js`](02-backend.md#f-75230ab44c):145 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`draw`](02-backend.md#u-8ef6488261) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1488（api()） |
| POST | `/api/set_auto_sell` | [`app/server.js`](02-backend.md#f-75230ab44c):150 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setAutoSell`](02-backend.md#u-a99a05d5aa) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1606（api()） |
| POST | `/api/recycle` | [`app/server.js`](02-backend.md#f-75230ab44c):155 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`recycle`](02-backend.md#u-18f97aa3fd) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):783（api()） |
| POST | `/api/showcase` | [`app/server.js`](02-backend.md#f-75230ab44c):160 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setShowcase`](02-backend.md#u-0889fff0a8) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):892（api()） |
| GET | `/api/public_showcase/:player` | [`app/server.js`](02-backend.md#f-75230ab44c):165 | [`getPublicShowcase`](02-backend.md#u-5e4480a370) | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):44（fetch()） |
| POST | `/api/market_snapshot` | [`app/server.js`](02-backend.md#f-75230ab44c):168 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketSnapshot`](02-backend.md#u-ec307bbbea) | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):110（api()）<br>[`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):539（api()） |
| POST | `/api/market_open` | [`app/server.js`](02-backend.md#f-75230ab44c):173 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`openPosition`](02-backend.md#u-d351da34b9) | — |
| POST | `/api/market_spot` | [`app/server.js`](02-backend.md#f-75230ab44c):180 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`tradeSpot`](02-backend.md#u-fcb62c32c2) | — |
| POST | `/api/market_close` | [`app/server.js`](02-backend.md#f-75230ab44c):186 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`closePosition`](02-backend.md#u-f2f544da16) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):696（api()） |
| POST | `/api/market_protect` | [`app/server.js`](02-backend.md#f-75230ab44c):191 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`protectPosition`](02-backend.md#u-96cafb58a8) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):718（api()） |
| POST | `/api/market_rank` | [`app/server.js`](02-backend.md#f-75230ab44c):197 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketRank`](02-backend.md#u-68c256220a) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):567（api()） |
| POST | `/api/farm/state` | [`app/server.js`](02-backend.md#f-75230ab44c):208 | [`farmCall`](02-backend.md#u-a7701888ed) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):279（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):614（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):777（api()） |
| POST | `/api/farm/action` | [`app/server.js`](02-backend.md#f-75230ab44c):209 | [`farmCall`](02-backend.md#u-a7701888ed) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):323（api()） |
| POST | `/api/farm/social` | [`app/server.js`](02-backend.md#f-75230ab44c):210 | [`farmCall`](02-backend.md#u-a7701888ed) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):291（api()） |
| POST | `/api/farm/friend/request` | [`app/server.js`](02-backend.md#f-75230ab44c):211 | [`farmCall`](02-backend.md#u-a7701888ed) | — |
| POST | `/api/farm/friend/respond` | [`app/server.js`](02-backend.md#f-75230ab44c):212 | [`farmCall`](02-backend.md#u-a7701888ed) | — |
| POST | `/api/farm/friend/remove` | [`app/server.js`](02-backend.md#f-75230ab44c):213 | [`farmCall`](02-backend.md#u-a7701888ed) | — |
| POST | `/api/farm/visit` | [`app/server.js`](02-backend.md#f-75230ab44c):214 | [`farmCall`](02-backend.md#u-a7701888ed) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):429（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):453（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):632（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):787（api()） |
| POST | `/api/farm/steal` | [`app/server.js`](02-backend.md#f-75230ab44c):215 | [`farmCall`](02-backend.md#u-a7701888ed) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):445（api()） |
| POST | `/api/farm/inbox/read` | [`app/server.js`](02-backend.md#f-75230ab44c):216 | [`farmCall`](02-backend.md#u-a7701888ed) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):302（api()） |
| POST | `/api/welfare` | [`app/server.js`](02-backend.md#f-75230ab44c):219 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`welfareStatus`](02-backend.md#u-1a04e2d46b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1037（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):99（api()） |
| POST | `/api/welfare_checkin` | [`app/server.js`](02-backend.md#f-75230ab44c):224 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimCheckin`](02-backend.md#u-57bf8f416d) | — |
| POST | `/api/welfare_relief` | [`app/server.js`](02-backend.md#f-75230ab44c):229 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimRelief`](02-backend.md#u-4ee4f4afe7) | — |
| POST | `/api/session` | [`app/server.js`](02-backend.md#f-75230ab44c):237 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) [`checkPlayerHeader`](02-backend.md#u-16cbbbcbb3) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2171（api()） |
| POST | `/api/login` | [`app/server.js`](02-backend.md#f-75230ab44c):255 | [`checkRate`](02-backend.md#u-53478323f0) [`login`](02-backend.md#u-f53ca726ec) [`setSessionCookie`](02-backend.md#u-2212628467) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1344（api()） |
| POST | `/api/register` | [`app/server.js`](02-backend.md#f-75230ab44c):263 | [`checkRate`](02-backend.md#u-53478323f0) [`requireSession`](02-backend.md#u-c8483a0a2f) [`registerAccount`](02-backend.md#u-effdcde5fb) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1349（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1694（api()） |
| POST | `/api/delete_guest` | [`app/server.js`](02-backend.md#f-75230ab44c):270 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`deleteGuestAccount`](02-backend.md#u-e75bc83637) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1412（api()） |
| POST | `/api/logout` | [`app/server.js`](02-backend.md#f-75230ab44c):277 | [`logout`](02-backend.md#u-431889965b) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1435（api()） |
| POST | `/api/reset_password` | [`app/server.js`](02-backend.md#f-75230ab44c):283 | [`checkRate`](02-backend.md#u-53478323f0) [`resetPassword`](02-backend.md#u-a4d1f9b498) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1304（api()） |
| POST | `/api/broadcasts` | [`app/server.js`](02-backend.md#f-75230ab44c):291 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`broadcastsResponse`](02-backend.md#u-b79418cefd) | — |
| POST | `/api/system_stock` | [`app/server.js`](02-backend.md#f-75230ab44c):296 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`systemStockResponse`](02-backend.md#u-343a7e7631) | — |
| POST | `/api/app_portfolio_pulse` | [`app/server.js`](02-backend.md#f-75230ab44c):301 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`portfolioPulseResponse`](02-backend.md#u-323449d142) | — |
| POST | `/api/serial_lookup` | [`app/server.js`](02-backend.md#f-75230ab44c):306 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`serialLookupResponse`](02-backend.md#u-15c6cc2fa5) | — |
| POST | `/api/lungmen` | [`app/server.js`](02-backend.md#f-75230ab44c):313 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) | — |
| POST | `/api/:action` | [`app/server.js`](02-backend.md#f-75230ab44c):323 | [`HttpError`](02-backend.md#u-3d8d4af116) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1019（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):131（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):294（fetch()） |

> 运行时实际注册的路由表与上表逐条一致（见 [完整性证据](EVIDENCE.md) 的 C3）。GET 路由另由 Fastify 自动补出同路径的 HEAD。

## 前端发起的请求

| 位置 | 所在函数 | 方式 | 请求 | 命中的路由 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):783 | [`warehouseDeps.recycle`](03-frontend-js.md#u-250093c040) | api() | `recycle` | `POST /api/recycle` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):892 | [`saveShowcase`](03-frontend-js.md#u-54b0fcb27c) | api() | `showcase` | `POST /api/showcase` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1019 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-bb596350e5) | api() | `welfare_${button.dataset.welfare}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1037 | [`openWelfare`](03-frontend-js.md#u-f682533bd1) | api() | `welfare` | `POST /api/welfare` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1243 | [`loadSession`](03-frontend-js.md#u-1142ec8f8c) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1304 | [`form.addEventListener('submit') callback`](03-frontend-js.md#u-c5be1e32b8) | api() | `reset_password` | `POST /api/reset_password` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1344 | [`submitAuth`](03-frontend-js.md#u-2f344e1db2) | api() | `login` | `POST /api/login` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1347 | [`submitAuth`](03-frontend-js.md#u-2f344e1db2) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1349 | [`submitAuth`](03-frontend-js.md#u-2f344e1db2) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1370 | [`enterGuest`](03-frontend-js.md#u-00c98508b0) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1412 | [`confirm.addEventListener('click') callb…`](03-frontend-js.md#u-c912a0d7c0) | api() | `delete_guest` | `POST /api/delete_guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1435 | [`logout`](03-frontend-js.md#u-e53d410c59) | api() | `logout` | `POST /api/logout` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1467 | [`refreshState`](03-frontend-js.md#u-08970d4e6e) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1488 | [`performDraw`](03-frontend-js.md#u-08b6f6ab5b) | api() | `draw` | `POST /api/draw` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1606 | [`body.querySelector('#asSave').addEventL…`](03-frontend-js.md#u-ef02ad1071) | api() | `set_auto_sell` | `POST /api/set_auto_sell` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1694 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-370a94cf31) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1695 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-370a94cf31) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1711 | [`maybeReloadAfterError`](03-frontend-js.md#u-03ed25201b) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2171 | [`boot`](03-frontend-js.md#u-8b7f0773de) | api() | `session` | `POST /api/session` `POST /api/:action` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):279 | [`refreshState`](03-frontend-js.md#u-9cbba0532c) | api() | `farm/state` | `POST /api/farm/state` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):291 | [`loadSocial`](03-frontend-js.md#u-d223e1074a) | api() | `farm/social` | `POST /api/farm/social` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):302 | [`openInbox`](03-frontend-js.md#u-9886883a41) | api() | `farm/inbox/read` | `POST /api/farm/inbox/read` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):323 | [`runServerAction`](03-frontend-js.md#u-8e452555c1) | api() | `farm/action` | `POST /api/farm/action` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):416 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | api() | `path` | （动态路径） |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):429 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):445 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | api() | `farm/steal` | `POST /api/farm/steal` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):453 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):614 | [`poll`](03-frontend-js.md#u-67af847a55) | api() | `farm/state` | `POST /api/farm/state` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):632 | [`poll`](03-frontend-js.md#u-67af847a55) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):777 | [`init`](03-frontend-js.md#u-2534c6dfb2) | api() | `farm/state` | `POST /api/farm/state` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):787 | [`init`](03-frontend-js.md#u-2534c6dfb2) | api() | `farm/visit` | `POST /api/farm/visit` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):99 | [`loadWelfare`](03-frontend-js.md#u-eb32b50d00) | api() | `welfare` | `POST /api/welfare` `POST /api/:action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):110 | [`loadMarket`](03-frontend-js.md#u-1977e85fb6) | api() | `market_snapshot` | `POST /api/market_snapshot` `POST /api/:action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):131 | [`claim`](03-frontend-js.md#u-82b940600d) | api() | `welfare_${button.dataset.claim}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):539 | [`load`](03-frontend-js.md#u-f1d664cf7d) | api() | `market_snapshot` | `POST /api/market_snapshot` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):567 | [`loadRank`](03-frontend-js.md#u-3e6580471f) | api() | `market_rank` | `POST /api/market_rank` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):656 | [`placeOrder`](03-frontend-js.md#u-b4ce2edc72) | api() | `path` | （动态路径） |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):696 | [`closeOrder`](03-frontend-js.md#u-536fdbc3af) | api() | `market_close` | `POST /api/market_close` `POST /api/:action` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):718 | [`$('#marketProtect').addEventListener('s…`](03-frontend-js.md#u-a9d5821526) | api() | `market_protect` | `POST /api/market_protect` `POST /api/:action` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):154 | [`$('form').addEventListener('submit') ca…`](03-frontend-js.md#u-6ce49aa640) | api() | `profile` | `POST /api/profile` `POST /api/:action` |
| [`app/market-macro.js`](02-backend.md#f-eb4b31f808):46 | [`fetchMacro`](02-backend.md#u-68c5fdf878) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):7 | [`response`](06-design-code.md#u-9397e82dd6) | fetch() | `${apiBase}/api/catalog` | （动态路径） |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):17 | [`worker`](06-design-code.md#u-0809bf5097) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990):12 | [`ok`](06-design-code.md#u-f23298283a) | fetch() | `url` | （动态路径） |
| [`design/card3d-all/resolve-print.mjs`](06-design-code.md#f-2fdc0e1480):13 | [`ok`](06-design-code.md#u-1cc7f3ada3) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):294 | [`api`](03-frontend-js.md#u-7966ce43a3) | fetch() | `./api/${path}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):326 | [`loadCatalog`](03-frontend-js.md#u-2bca163ac4) | fetch() | `./api/catalog` | `GET /api/catalog` |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):31 | [`readBitmap`](03-frontend-js.md#u-3aca57f04c) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):113 | [`api`](03-frontend-js.md#u-6d1a9cc596) | fetch() | `'../api/' + path` | （动态路径） |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):70 | [`load`](03-frontend-js.md#u-8d0a19be60) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):44 | [`load`](03-frontend-js.md#u-3649b6879f) | fetch() | `./api/public_showcase/${encodeURIComponent(player)}` | `GET /api/public_showcase/:player` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):51 | [`loadRelease`](03-frontend-js.md#u-65b914411e) | fetch() | `./api/app_release` | `GET /api/app_release` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):60 | [`pageOutdated`](03-frontend-js.md#u-ff9833e4b0) | fetch() | `./` | （动态路径） |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):40 | [`openPage`](10-deploy-meta.md#u-8c343bad1b) | fetch() | `http://127.0.0.1:${port}/json/list` | （动态路径） |

## 服务端钩子与进程事件

| 位置 | 调用 | 参数 |
|---|---|---|
| [`app/server.js`](02-backend.md#f-75230ab44c):64 | `app.removeAllContentTypeParsers` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):65 | `app.addContentTypeParser` | `'application/json'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):78 | `app.addHook` | `'onSend'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):328 | `app.setNotFoundHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):332 | `app.setErrorHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):357 | `app.close` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):374 | `app.listen` | `{ host: config.host, port: config.port }` |
| [`app/server.js`](02-backend.md#f-75230ab44c):367 | `process.on` | `'SIGINT'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):368 | `process.on` | `'SIGTERM'` |

## 环境变量

| 变量 | .env.example | 代码读取位置 | 其它文件提及 |
|---|---|---|---|
| `ANDROID_HOME` | **未列出** | build.mjs:28 |  |
| `ARK_ART_HOST` | **未列出** | **代码未读取** | `README.md` `design/card3d-all/make-figure.py` |
| `ARK_BODY_LIMIT` | **未列出** | config.js:25 |  |
| `ARK_BROWSER` | **未列出** | browser.mjs:11 |  |
| `ARK_COOKIE_NAME` | **未列出** | config.js:16 |  |
| `ARK_DAILY_RESET_HOUR` | `4`（L7） | config.js:31 | `README.md` `deploy/bootstrap.sh` |
| `ARK_DATA_DIR` | **未列出** | config.js:5 |  |
| `ARK_DB_PATH` | `/opt/ark-game/data/ark-game.sqlite`（L5） | config.js:22 dev.js:30 dev.js:72 account.test.mjs:12 farm-engine.test.mjs:14 farm.test.mjs:12 market.test.mjs:11 recycle.test.mjs:11 upgrade.test.mjs:15 | `deploy/bootstrap.sh` `sql/README.md` |
| `ARK_DEV_HOST` | **未列出** | dev.js:92 | `README.md` |
| `ARK_DEV_PORT` | **未列出** | dev.js:92 | `README.md` |
| `ARK_FX_BASE_URL` | **未列出** | config.js:35 | `README.md` |
| `ARK_FX_ENABLED` | `true`（L13） | config.js:34 account.test.mjs:13 market.test.mjs:12 recycle.test.mjs:12 | `README.md` |
| `ARK_GUEST_RATE_LIMIT` | **未列出** | config.js:29 |  |
| `ARK_HOST` | `127.0.0.1`（L3） | config.js:14 dev.js:32 | `deploy/bootstrap.sh` |
| `ARK_KEYSTORE_PASSWORD` | **未列出** | build.mjs:20 | `README.md` |
| `ARK_LOG_LEVEL` | `info`（L8） | config.js:26 dev.js:31 | `deploy/bootstrap.sh` |
| `ARK_LOGIN_RATE_LIMIT` | **未列出** | config.js:27 |  |
| `ARK_LOGIN_RATE_WINDOW_SEC` | **未列出** | config.js:28 |  |
| `ARK_MARKET_ENABLED` | `true`（L10） | config.js:32 | `README.md` |
| `ARK_MARKET_POOL` | `50000`（L11） | market.test.mjs:13 config.js:33 | `README.md` |
| `ARK_PASS_API_BASE` | **未列出** | build-cards.mjs:6 | `README.md` |
| `ARK_PASS_PUBLIC_BASE` | **未列出** | resolve-art.mjs:8 | `README.md` |
| `ARK_PORT` | `3010`（L4） | config.js:15 | `README.md` `deploy/bootstrap.sh` |
| `ARK_RECOVERY_TTL_HOURS` | **未列出** | config.js:30 |  |
| `ARK_RELEASE_DIR` | **未列出** | config.js:23 release.test.mjs:13 | `README.md` |
| `ARK_SESSION_DAYS` | `30`（L6） | config.js:17 config.js:18 | `deploy/bootstrap.sh` |
| `ARK_TRUST_PROXY` | **未列出** | config.js:24 |  |
| `NODE_ENV` | `production`（L14） | config.js:13 | `deploy/bootstrap.sh` |
| `RENDER_HTML` | **未列出** | render-cards-fast.mjs:11 render-cards-print.mjs:11 render-cards-skip.mjs:11 render-cards.mjs:10 |  |
| `START_ISSUE` | **未列出** | render-cards-fast.mjs:9 render-cards-print.mjs:9 render-cards-skip.mjs:9 render-cards.mjs:9 |  |
| `WORKERS` | **未列出** | render-cards-fast.mjs:10 render-cards-print.mjs:10 render-cards-skip.mjs:10 |  |

## 数据库

### 表 ↔ 定义 ↔ 使用

| 表 | 定义于 | SQL 使用点（动词@位置） |
|---|---|---|
| `accounts` | 001_init.sql:5（5 列） sqlite-schema.sql:4（5 列） | SELECT@admin.js:23 SELECT@admin.js:78 SELECT@auth.js:73 SELECT@auth.js:246 SELECT@auth.js:297 INSERT@auth.js:303 SELECT@auth.js:368 UPDATE@auth.js:381 SELECT@auth.js:394 SELECT@upgrade.test.mjs:53 INSERT@upgrade.test.mjs:59 |
| `avatars` | sqlite-schema.sql:54（3 列） | DELETE@profile.js:68 INSERT@profile.js:70 SELECT@profile.js:84 |
| `device_perks` | sqlite-schema.sql:44（4 列） | SELECT@auth.js:215 INSERT@auth.js:218 INSERT@welfare.js:61 |
| `follows` | sqlite-schema.sql:115（3 列） | INSERT@upgrade.test.mjs:23 |
| `friend_requests` | sqlite-schema.sql:136（4 列） | SELECT@farm.js:369 SELECT@farm.js:375 DELETE@farm.js:385 INSERT@farm.js:422 UPDATE@farm.js:438 DELETE@farm.js:451 INSERT@farm.test.mjs:118 DROP@upgrade.test.mjs:21 SELECT@upgrade.test.mjs:36 DELETE@upgrade.test.mjs:40 SELECT@upgrade.test.mjs:45 |
| `friends` | sqlite-schema.sql:126（3 列） | SELECT@farm.js:360 SELECT@farm.js:375 INSERT@farm.js:384 DELETE@farm.js:450 DROP@upgrade.test.mjs:21 SELECT@upgrade.test.mjs:35 DELETE@upgrade.test.mjs:39 SELECT@upgrade.test.mjs:44 |
| `guest_devices` | 003_device_guest.sql:9（4 列） sqlite-schema.sql:36（4 列） | SELECT@auth.js:101 INSERT@auth.js:110 SELECT@auth.js:116 SELECT@auth.js:188 UPDATE@auth.js:200 DELETE@auth.js:211 INSERT@auth.js:225 DELETE@auth.js:321 DELETE@auth.js:345 |
| `idempotency` | 001_init.sql:60（7 列） sqlite-schema.sql:73（7 列） | DELETE@auth.js:344 SELECT@idempotent.js:22 INSERT@idempotent.js:45 DELETE@maintenance.js:14 INSERT@upgrade.test.mjs:51 SELECT@upgrade.test.mjs:57 |
| `market_candles` | sqlite-schema.sql:166（8 列） | INSERT@market.js:157 DELETE@market.js:236 UPDATE@market.js:473 DELETE@market.js:487 SELECT@market.js:837 SELECT@market.js:851 |
| `market_feed` | sqlite-schema.sql:261（7 列） | INSERT@market.js:173 UPDATE@market.js:479 DELETE@market.js:489 SELECT@market.js:881 SELECT@market.js:882 |
| `market_holdings` | sqlite-schema.sql:218（5 列） | SELECT@market.js:118 DELETE@market.js:406 UPDATE@market.js:409 INSERT@market.js:427 SELECT@market.js:434 SELECT@market.js:440 SELECT@market.js:454 UPDATE@market.js:478 SELECT@market.js:722 SELECT@market.js:738 SELECT@market.js:877 SELECT@market.js:969 SELECT@welfare.js:25 SELECT@market.test.mjs:44 UPDATE@market.test.mjs:265 |
| `market_meta` | sqlite-schema.sql:271（2 列） | INSERT@market.js:152 SELECT@market.js:242 |
| `market_pool` | sqlite-schema.sql:178（8 列） | SELECT@market.js:88 UPDATE@market.js:94 INSERT@market.js:228 SELECT@market.js:884 SELECT@market.js:967 SELECT@welfare.js:19 UPDATE@welfare.js:78 SELECT@market.test.mjs:34 SELECT@market.test.mjs:42 UPDATE@market.test.mjs:279 SELECT@market.test.mjs:282 SELECT@market.test.mjs:284 SELECT@market.test.mjs:290 SELECT@market.test.mjs:298 |
| `market_positions` | sqlite-schema.sql:189（22 列） | SELECT@market.js:117 UPDATE@market.js:342 SELECT@market.js:357 UPDATE@market.js:368 SELECT@market.js:454 UPDATE@market.js:475 DELETE@market.js:490 SELECT@market.js:599 SELECT@market.js:610 INSERT@market.js:633 SELECT@market.js:643 UPDATE@market.js:654 UPDATE@market.js:669 SELECT@market.js:737 SELECT@market.js:875 SELECT@market.js:876 SELECT@market.js:968 SELECT@welfare.js:25 SELECT@market.test.mjs:43 SELECT@market.test.mjs:202 UPDATE@market.test.mjs:264 |
| `market_spot_orders` | sqlite-schema.sql:227（14 列） | SELECT@market.js:119 SELECT@market.js:418 UPDATE@market.js:420 INSERT@market.js:446 DELETE@market.js:491 SELECT@market.js:692 SELECT@market.js:700 INSERT@market.js:726 SELECT@market.js:739 SELECT@market.js:878 SELECT@market.js:879 SELECT@welfare.js:25 SELECT@market.test.mjs:45 |
| `market_symbols` | sqlite-schema.sql:159（4 列） | INSERT@market.js:164 SELECT@market.js:231 SELECT@market.test.mjs:55 UPDATE@market.test.mjs:58 SELECT@market.test.mjs:260 UPDATE@market.test.mjs:263 |
| `market_traders` | sqlite-schema.sql:248（10 列） | INSERT@market.js:146 SELECT@market.js:147 UPDATE@market.js:313 SELECT@market.js:880 SELECT@market.js:949 SELECT@market.test.mjs:35 SELECT@market.test.mjs:220 SELECT@market.test.mjs:243 |
| `n` | **无建表语句** | WITH@account.test.mjs:223 |
| `pass_counters` | 002_draw.sql:9（2 列） sqlite-schema.sql:97（2 列） | INSERT@draw.js:185 SELECT@draw.js:186 UPDATE@draw.js:188 |
| `pass_serials` | 002_draw.sql:3（2 列） sqlite-schema.sql:85（2 列） | CREATE@account.test.mjs:267 INSERT@account.test.mjs:268 UPDATE@account.test.mjs:272 |
| `pass_stamps` | sqlite-schema.sql:91（2 列） | INSERT@draw.js:194 WITH@account.test.mjs:223 SELECT@account.test.mjs:225 SELECT@account.test.mjs:232 SELECT@account.test.mjs:270 |
| `players` | 001_init.sql:15（6 列） sqlite-schema.sql:12（6 列） | DELETE@admin.js:59 SELECT@admin.js:78 SELECT@auth.js:73 SELECT@auth.js:188 INSERT@auth.js:221 SELECT@auth.js:260 SELECT@auth.js:290 UPDATE@auth.js:313 SELECT@auth.js:332 DELETE@auth.js:347 DELETE@auth.js:384 SELECT@draw.js:329 UPDATE@draw.js:349 SELECT@farm.js:192 UPDATE@farm.js:210 SELECT@idempotent.js:15 UPDATE@idempotent.js:41 UPDATE@market.js:127 SELECT@market.js:138 SELECT@market.js:393 SELECT@market.js:885 SELECT@market.js:949 SELECT@profile.js:63 UPDATE@profile.js:73 SELECT@showcase.js:83 UPDATE@showcase.js:100 SELECT@showcase.js:111 SELECT@welfare.js:25 UPDATE@welfare.js:51 SELECT@account.test.mjs:36 UPDATE@account.test.mjs:37 UPDATE@account.test.mjs:178 UPDATE@account.test.mjs:219 SELECT@account.test.mjs:220 SELECT@account.test.mjs:247 SELECT@account.test.mjs:256 SELECT@farm.test.mjs:29 INSERT@farm.test.mjs:36 UPDATE@farm.test.mjs:43 SELECT@market.test.mjs:31 SELECT@market.test.mjs:36 INSERT@market.test.mjs:69 SELECT@market.test.mjs:223 INSERT@market.test.mjs:295 SELECT@recycle.test.mjs:75 UPDATE@recycle.test.mjs:76 UPDATE@recycle.test.mjs:85 INSERT@upgrade.test.mjs:22 SELECT@upgrade.test.mjs:55 SELECT@upgrade.test.mjs:63 |
| `recovery_codes` | 001_init.sql:44（7 列） sqlite-schema.sql:60（7 列） | UPDATE@admin.js:70 SELECT@auth.js:372 UPDATE@auth.js:382 UPDATE@auth.js:403 INSERT@auth.js:407 DELETE@maintenance.js:13 INSERT@upgrade.test.mjs:60 SELECT@upgrade.test.mjs:62 |
| `schema_migrations` | 001_init.sql:72（2 列） sqlite-schema.sql:102（2 列） | DROP@upgrade.test.mjs:21 |
| `sessions` | 001_init.sql:28（8 列） sqlite-schema.sql:21（9 列） | DELETE@admin.js:59 SELECT@auth.js:73 UPDATE@auth.js:125 INSERT@auth.js:155 DELETE@auth.js:268 UPDATE@auth.js:317 DELETE@auth.js:346 DELETE@auth.js:355 DELETE@auth.js:384 DELETE@maintenance.js:12 INSERT@upgrade.test.mjs:50 SELECT@upgrade.test.mjs:56 |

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
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):12 | [`runMaintenance`](02-backend.md#u-03382f3030) | DELETE | `sessions` | `DELETE FROM sessions WHERE expires_at <= ?` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):13 | [`runMaintenance`](02-backend.md#u-03382f3030) | DELETE | `recovery_codes` | `DELETE FROM recovery_codes WHERE used_at IS NOT NULL OR expires_at <= ?` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):14 | [`runMaintenance`](02-backend.md#u-03382f3030) | DELETE | `idempotency` | `DELETE FROM idempotency WHERE created_at < datetime(?, 'unixepoch', '-7 days')` |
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
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):63 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):68 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | DELETE | `avatars` | `DELETE FROM avatars WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):70 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | INSERT | `avatars` | `INSERT INTO avatars (player_id, token, data) VALUES (?, ?, ?)` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):73 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.profile', json(?)), version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):84 | [`sendAvatar`](02-backend.md#u-9b393dffc5) | SELECT | `avatars` | `SELECT data FROM avatars WHERE token = ?` |
| [`app/server.js`](02-backend.md#f-75230ab44c):371 | [`try`](02-backend.md#u-79a458005b) | SELECT |  | `SELECT 1` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):83 | [`withTransaction(fn) callback`](02-backend.md#u-03093de4eb) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1 FOR UPDATE` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):100 | [`withTransaction(fn) callback`](02-backend.md#u-03093de4eb) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):111 | [`getPublicShowcase`](02-backend.md#u-5e4480a370) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):19 | [`readBonus`](02-backend.md#u-223513a468) | SELECT | `market_pool` | `SELECT welfare FROM market_pool WHERE id = 1` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):25 | [`readStatus`](02-backend.md#u-5c1d544ef5) | SELECT | `market_positions` `market_holdings` `market_spot_orders` `players` | `SELECT json_extract(state_json, '$.balance') AS balance, json_extract(state_json, '$.checkin_day') AS checkin_day, json_extract(state_json, '$.relief_week') AS relief_week, EXISTS (SELECT 1 FROM mark…` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):51 | [`grant`](02-backend.md#u-1c82b5e86b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', COALESCE(json_extract(state_json, '$.balance'), 0) + CAST(? AS INTEGER), '$.${field}', ?), version = version + 1 WHERE player_id = ?` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):61 | [`grant`](02-backend.md#u-1c82b5e86b) | INSERT | `device_perks` | `INSERT INTO device_perks (device_hash, ${field}) VALUES (?, ?) ON CONFLICT (device_hash) DO UPDATE SET ${field} = excluded.${field}` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):78 | [`withTransaction(fn) callback`](02-backend.md#u-1d10eadd36) | UPDATE | `market_pool` | `UPDATE market_pool SET welfare = welfare - ?, welfare_paid = welfare_paid + ? WHERE id = 1` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):36 | [`stateOf`](10-deploy-meta.md#u-5e081a4dd1) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):37 | [`setBalance`](10-deploy-meta.md#u-9361e6517b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.balance', ?) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):178 | [`test('抽卡：每张都记下款式，特殊款式磨损不超过 50%，也不会被自动售卖…`](10-deploy-meta.md#u-9e8ae3916b) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):219 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | UPDATE | `players` | `UPDATE players SET state_json = json_set(state_json, '$.mixed_max_draws', 0) WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):220 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):223 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | WITH | `n` `pass_stamps` | `WITH RECURSIVE n(v) AS (SELECT 100 UNION ALL SELECT v + 1 FROM n WHERE v < 8999) INSERT OR IGNORE INTO pass_stamps SELECT json_each.value, v FROM n, json_each(?)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):225 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | SELECT | `pass_stamps` | `SELECT COUNT(*) AS n FROM pass_stamps` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):232 | [`test('钢印号：同一款不重复，发过的号和旧号都不再发，快发完时扩大范围')…`](10-deploy-meta.md#u-c9f5c00cf6) | SELECT | `pass_stamps` | `SELECT COUNT(*) AS n FROM pass_stamps` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):247 | [`test('手动发卡：可以发 0000，同一款的同一个号只能发一次') cal…`](10-deploy-meta.md#u-6bb90f7b70) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):256 | [`test('手动发卡：可以发 0000，同一款的同一个号只能发一次') cal…`](10-deploy-meta.md#u-6bb90f7b70) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ?` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):267 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-7a742377d9) | CREATE | `pass_serials` | `CREATE TABLE pass_serials (card_key TEXT NOT NULL PRIMARY KEY, last_serial INTEGER NOT NULL)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):268 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-7a742377d9) | INSERT | `pass_serials` | `INSERT INTO pass_serials VALUES ('a:1', 3), ('b:1', 1), ('c:1', 0)` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):270 | [`stamps`](10-deploy-meta.md#u-61837ed3f5) | SELECT | `pass_stamps` | `SELECT card_key \|\| '#' \|\| serial AS s FROM pass_stamps ORDER BY 1` |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):272 | [`test('钢印号：改成随机之前按顺序发的号只搬一次') callback`](10-deploy-meta.md#u-7a742377d9) | UPDATE | `pass_serials` | `UPDATE pass_serials SET last_serial = 9 WHERE card_key = 'b:1'` |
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
| [`app/limits.js`](02-backend.md#f-5a5c51a8c6):26 | [`checkRate`](02-backend.md#u-53478323f0) | `HttpError` | `429` `操作太频繁，请稍后重试。` |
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
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):29 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称格式不对。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):31 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称最多 ${NICKNAME_MAX} 个字。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):32 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称不能只有空白。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):33 | [`cleanNickname`](02-backend.md#u-9eac466d46) | `HttpError` | `400` `昵称里的符号太多了。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):51 | [`readAvatar`](02-backend.md#u-8a3c5b047d) | `HttpError` | `400` `头像图片太大了。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):54 | [`readAvatar`](02-backend.md#u-8a3c5b047d) | `HttpError` | `400` `头像图片格式不对，请换一张。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):64 | [`withTransaction(fn) callback`](02-backend.md#u-35dd47f767) | `HttpError` | `404` `玩家不存在。` |
| [`app/profile.js`](02-backend.md#f-cac0d9f37d):85 | [`sendAvatar`](02-backend.md#u-9b393dffc5) | `HttpError` | `404` `头像不存在。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):10 | [`wantedIds`](02-backend.md#u-8f6fb122c4) | `HttpError` | `400` `要回收的通行证参数错误。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):22 | [`recycleFrom`](02-backend.md#u-a16d3ef3de) | `HttpError` | `409` `仓库有变化，请刷新后再试。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):26 | [`recycleFrom`](02-backend.md#u-a16d3ef3de) | `HttpError` | `400` `锁定或正在展示的通行证不能回收。` |
| [`app/recycle.js`](02-backend.md#f-1979374fe1):31 | [`recycleFrom`](02-backend.md#u-a16d3ef3de) | `HttpError` | `400` `每一款至少要留一张。` |
| [`app/release.js`](02-backend.md#f-39429b437c):33 | [`sendApk`](02-backend.md#u-94f33186a7) | `HttpError` | `404` `安装包还没有发布。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):129 | [`app.post('/api/quotes') callback`](02-backend.md#u-a6456a1ab0) | `HttpError` | `400` `参数错误。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):131 | [`app.post('/api/quotes') callback`](02-backend.md#u-a6456a1ab0) | `HttpError` | `400` `期数不存在。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):318 | [`app.post('/api/lungmen') callback`](02-backend.md#u-84bc65b35a) | `HttpError` | `501` `街市功能尚未开放。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):325 | [`app.post('/api/:action') callback`](02-backend.md#u-7ff43e6fb8) | `HttpError` | `501` `该功能尚未开放。` |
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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):302 | [`api`](03-frontend-js.md#u-7966ce43a3) | `Error` | `网络连接失败，请稍后再试。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):316 | [`api`](03-frontend-js.md#u-7966ce43a3) | `Error` | `` data && data.error ? data.error : `请求失败（${response.status}）` `` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):328 | [`loadCatalog`](03-frontend-js.md#u-2bca163ac4) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):330 | [`loadCatalog`](03-frontend-js.md#u-2bca163ac4) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):121 | [`api`](03-frontend-js.md#u-6d1a9cc596) | `Error` | `网络开小差了，请稍后再试。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):128 | [`api`](03-frontend-js.md#u-6d1a9cc596) | `Error` | `登录已过期，请重新登录。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):133 | [`api`](03-frontend-js.md#u-6d1a9cc596) | `Error` | `(data && data.error) \|\| '操作失败，请稍后再试。'` |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):28 | [`compile`](03-frontend-js.md#u-53f228426e) | `Error` | `gl.getShaderInfoLog(shader) \|\| '着色器编译失败'` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):154 | [`Stage.constructor`](03-frontend-js.md#u-d3b5e865d2) | `Error` | `WebGL2 不可用` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):77 | [`readPicture`](03-frontend-js.md#u-884dac983a) | `Error` | `empty` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):257 | [`lost`](03-frontend-js.md#u-cd99274510) | `Error` | `画面丢失` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):264 | [`setTimeout(fn) callback`](03-frontend-js.md#u-bbdebb20ef) | `Error` | `加载超时` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):52 | [`loadRelease`](03-frontend-js.md#u-65b914411e) | `Error` | `暂时查不到新版本，请稍后再试。` |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):16 | [`test('单文件不超过 400 行，没有压缩排版') callback`](10-deploy-meta.md#u-b9ed982fed) | `Error` | `text` |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):35 | [`once(child, 'exit').then(fn) callback`](10-deploy-meta.md#u-bfeaad09b5) | `Error` | `没启动起来` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):19 | [`browserPath`](10-deploy-meta.md#u-07328fa082) | `Error` | `找不到 Edge 或 Chrome，用环境变量 ARK_BROWSER 指定。` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):36 | [`child.on('exit') callback`](10-deploy-meta.md#u-473857a11f) | `Error` | `浏览器没有启动：${text.slice(-400)}` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):44 | [`openPage`](10-deploy-meta.md#u-8c343bad1b) | `Error` | `网页没有打开。` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):64 | [`evaluate`](10-deploy-meta.md#u-aa947feae0) | `Error` | `exceptionDetails.exception?.description \|\| exceptionDetails.text` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):76 | [`untilReady`](10-deploy-meta.md#u-539e49fbf8) | `Error` | `网页没有加载好，检查脚本有没有语法错误。` |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):161 | [`scan`](10-deploy-meta.md#u-628ae878ec) | `Error` | `代码规范检查要在 git 仓库里运行，并且能用 git 命令。` |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):19 | [`if (!loaded.length)`](10-deploy-meta.md#u-f8d7ee0e8a) | `Error` | `没有读到卡面用的字体。` |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):63 | [`work`](10-deploy-meta.md#u-279f381294) | `Error` | `这个浏览器存不了 webp。` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):43 | [`serve`](10-deploy-meta.md#u-b2b3529f2f) | `Error` | `路径不对` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):69 | [`try`](10-deploy-meta.md#u-3f90b7aec4) | `Error` | `没有「${name}」，可选：${Object.keys(SAMPLES).join('、')}` |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):26 | [`dataJs`](10-deploy-meta.md#u-a41f48180a) | `Error` | `data.js 里找不到 DATA 那一段` |

## 事件绑定

| 位置 | 所在函数 | 操作 | 目标 | 事件 | 处理函数 |
|---|---|---|---|---|---|
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):60 | [`search.addEventListener('input')`](06-design-code.md#u-265ee783c2) | 监听 | `search` | `input` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):61 | [`issueSelect.addEventListener('change')`](06-design-code.md#u-dc0281ba01) | 监听 | `issueSelect` | `change` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):62 | [`stageSelect.addEventListener('change')`](06-design-code.md#u-8110d1d148) | 监听 | `stageSelect` | `change` | `render` |
| [`design/card3d-all/gallery.js`](06-design-code.md#f-c7e09e310e):63 | [`raritySelect.addEventListener('change')`](06-design-code.md#u-7ce4bc3c4d) | 监听 | `raritySelect` | `change` | `render` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):75 | [`Promise(fn) callback`](06-design-code.md#u-c3cf73b7f7) | 监听 | `img` | `load` | `resolve` |
| [`design/card3d-all/render.js`](06-design-code.md#f-105e9c53ee):76 | [`Promise(fn) callback`](06-design-code.md#u-c3cf73b7f7) | 监听 | `img` | `error` | `resolve` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):884 | [`openShowcasePicker`](03-frontend-js.md#u-756017481b) | 监听 | `refs.modalBody.querySelector('#showcaseAutoBtn')` | `click` | [`内联回调`](03-frontend-js.md#u-88b3ce984e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):886 | [`refs.modalBody.querySelectorAll('[data-…`](03-frontend-js.md#u-21a48e9931) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-72a81395ac) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):996 | [`openGuideInfo`](03-frontend-js.md#u-4f773ecca6) | 监听 | `refs.modalBody.querySelector('#guideInfoClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1016 | [`render`](03-frontend-js.md#u-6a49344972) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-bb596350e5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1045 | [`openGuideMore`](03-frontend-js.md#u-a6ee69c96e) | 监听 | `refs.modalBody.querySelector('#guideMoreClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1282 | [`openRecoverModal`](03-frontend-js.md#u-259bb1a0cb) | 监听 | `body.querySelector('#recoverCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1283 | [`openRecoverModal`](03-frontend-js.md#u-259bb1a0cb) | 监听 | `form` | `submit` | [`内联回调`](03-frontend-js.md#u-c5be1e32b8) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1404 | [`openDeleteGuestModal`](03-frontend-js.md#u-a52cc2527c) | 监听 | `cancel` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1405 | [`openDeleteGuestModal`](03-frontend-js.md#u-a52cc2527c) | 监听 | `confirm` | `click` | [`内联回调`](03-frontend-js.md#u-c912a0d7c0) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1580 | [`openAutoSellModal`](03-frontend-js.md#u-f60aabd618) | 监听 | `body.querySelector('#asCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1581 | [`openAutoSellModal`](03-frontend-js.md#u-f60aabd618) | 监听 | `body.querySelector('#asSave')` | `click` | [`内联回调`](03-frontend-js.md#u-ef02ad1071) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1649 | [`openOddsModal`](03-frontend-js.md#u-378ad3bb26) | 监听 | `refs.modalBody.querySelector('#oddsClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1671 | [`openBindModal`](03-frontend-js.md#u-e9aaca3e98) | 监听 | `body.querySelector('#bindCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1672 | [`openBindModal`](03-frontend-js.md#u-e9aaca3e98) | 监听 | `body.querySelector('#bindForm')` | `submit` | [`内联回调`](03-frontend-js.md#u-370a94cf31) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1828 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.authLoginTab` | `click` | [`内联回调`](03-frontend-js.md#u-c7e7c7ac7f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1829 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.authRegisterTab` | `click` | [`内联回调`](03-frontend-js.md#u-bc4b142ce1) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1830 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.authForm` | `submit` | `submitAuth` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1831 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.guestButton` | `click` | `enterGuest` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1832 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.recoverLink` | `click` | `openRecoverModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1834 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.fullscreenButton` | `click` | `toggleFullscreen` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1835 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `document` | `fullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1836 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `document` | `webkitfullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1837 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `document` | `webkitfullscreenerror` | [`内联回调`](03-frontend-js.md#u-79095536f2) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1856 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.drawWarehouseBtn` | `click` | [`内联回调`](03-frontend-js.md#u-a5e09d531f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1857 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.results` | `click` | [`内联回调`](03-frontend-js.md#u-72997d5eb5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1861 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.results` | `keydown` | [`内联回调`](03-frontend-js.md#u-ee35e1db5b) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1868 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.collectionGrid` | `click` | [`内联回调`](03-frontend-js.md#u-15475ba84c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1872 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.collectionShowcase` | `click` | [`内联回调`](03-frontend-js.md#u-bfa582ce8a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1883 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-f1afbec2aa) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1884 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.drawConfirmClose` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1885 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.drawConfirmCancel` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1886 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.drawConfirmOk` | `click` | `confirmPendingDraw` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1887 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.drawConfirm` | `click` | [`内联回调`](03-frontend-js.md#u-ec163c898e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1891 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.balanceButton` | `click` | [`内联回调`](03-frontend-js.md#u-555227e864) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1892 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.themeToggle` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1893 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.entryTheme` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1894 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `systemDark` | `change` | [`内联回调`](03-frontend-js.md#u-07d49f09da) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1897 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-f44185516b) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1902 | [`refs.navLinks.forEach(fn) callback`](03-frontend-js.md#u-944cedf8ba) | 监听 | `link` | `click` | [`内联回调`](03-frontend-js.md#u-6d9f824205) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1904 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.viewMe` | `click` | [`内联回调`](03-frontend-js.md#u-a8fdd8b074) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1927 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.guideViewport` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-0979f9dc70) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1940 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `window` | `pointermove` | [`内联回调`](03-frontend-js.md#u-075b39bbb7) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1958 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `window` | `pointerup` | [`内联回调`](03-frontend-js.md#u-48e709467d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1964 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `window` | `pointercancel` | [`内联回调`](03-frontend-js.md#u-739af01a55) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1967 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `window` | `blur` | [`内联回调`](03-frontend-js.md#u-a179291b0d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1970 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.guideTrack` | `click` | [`内联回调`](03-frontend-js.md#u-879067572b) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1978 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.noticeList` | `click` | [`内联回调`](03-frontend-js.md#u-ad7cb866dc) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1984 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.eventList` | `click` | [`内联回调`](03-frontend-js.md#u-15b42af848) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1991 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.noticeMore` | `click` | `openNoticeMore` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1992 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.eventMore` | `click` | `openEventMore` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2002 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.poolList` | `click` | [`内联回调`](03-frontend-js.md#u-6bd82e703d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2008 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.singleBtn` | `click` | [`内联回调`](03-frontend-js.md#u-ba7680d0be) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2009 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.tenBtn` | `click` | [`内联回调`](03-frontend-js.md#u-f240a8a3d5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2010 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.manyBtn` | `click` | [`内联回调`](03-frontend-js.md#u-1094da7dab) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2011 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.autoSellBtn` | `click` | `openAutoSellModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2012 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.oddsBtn` | `click` | `openOddsModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2013 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.drawResultsClose` | `click` | `closeDrawResults` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2014 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.drawCodexBtn` | `click` | [`内联回调`](03-frontend-js.md#u-02458d4e0f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2020 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.bindButton` | `click` | [`内联回调`](03-frontend-js.md#u-bc72076227) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2023 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.deleteGuestButton` | `click` | [`内联回调`](03-frontend-js.md#u-d270b06e5b) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2026 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.logoutButton` | `click` | `logout` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2028 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.collectionIssue` | `change` | [`内联回调`](03-frontend-js.md#u-c2df1b99bd) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2033 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.modalClose` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2034 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `refs.modal` | `click` | [`内联回调`](03-frontend-js.md#u-9747f2c1f8) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2037 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-2209d6a4cb) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2083 | [`catchBrowserBack`](03-frontend-js.md#u-ea27497b1b) | 监听 | `window` | `popstate` | [`内联回调`](03-frontend-js.md#u-a94ce5e8e2) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2088 | [`catchBrowserBack`](03-frontend-js.md#u-ea27497b1b) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-f249c68cb5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2164 | [`boot`](03-frontend-js.md#u-8b7f0773de) | 监听 | `window` | `pageshow` | [`内联回调`](03-frontend-js.md#u-e64360aba4) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):42 | [`flatStage`](03-frontend-js.md#u-caffdaa770) | 赋值 on* | `stage` | `click` | `flip` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):138 | [`openCardViewer`](03-frontend-js.md#u-86d1e6247a) | 监听 | `poster` | `error` | [`内联回调`](03-frontend-js.md#u-8247e4cbbb) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):158 | [`close`](03-frontend-js.md#u-690c92d3b3) | 移除 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):200 | [`openCardViewer`](03-frontend-js.md#u-86d1e6247a) | 监听 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):201 | [`openCardViewer`](03-frontend-js.md#u-86d1e6247a) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-3a02f20a9f) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):713 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-1f41626524) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):731 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `fsBtn` | `click` | `toggleFullscreen` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):732 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `document` | `fullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):733 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `document` | `webkitfullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):734 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `document` | `webkitfullscreenerror` | [`内联回调`](03-frontend-js.md#u-112392bf94) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):739 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-46638d88c7) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):743 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `window` | `hashchange` | [`内联回调`](03-frontend-js.md#u-f18c2099a2) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):754 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-ec73855e8f) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):757 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `window` | `pageshow` | [`内联回调`](03-frontend-js.md#u-05bab0a915) |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):762 | [`bindEvents`](03-frontend-js.md#u-563822a0d6) | 监听 | `window` | `storage` | [`内联回调`](03-frontend-js.md#u-878c9e6636) |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):241 | [`foley.play`](03-frontend-js.md#u-b180e54cc8) | 赋值 on* | `source` | `ended` | `(inline)` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):146 | [`createHomeView`](03-frontend-js.md#u-c3534b4ef9) | 监听 | `refs.root` | `click` | [`内联回调`](03-frontend-js.md#u-15056e5262) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):153 | [`createIntro`](03-frontend-js.md#u-4460a3eee4) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-7c433f46dc) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):159 | [`createIntro`](03-frontend-js.md#u-4460a3eee4) | 监听 | `root` | `pointermove` | [`内联回调`](03-frontend-js.md#u-18ee9685c8) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):162 | [`createIntro`](03-frontend-js.md#u-4460a3eee4) | 监听 | `window` | `resize` | [`内联回调`](03-frontend-js.md#u-68a9a11d82) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):163 | [`createIntro`](03-frontend-js.md#u-4460a3eee4) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-90c9d2a534) |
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
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):35 | [`Inspect.constructor`](03-frontend-js.md#u-159fee150f) | 赋值 on* | `stage` | `wheel` | `(inline)` |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):205 | [`Inspect.dispose`](03-frontend-js.md#u-7d886b64d8) | 赋值 on* | `this.stage` | `wheel` | `null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):160 | [`Stage.constructor`](03-frontend-js.md#u-d3b5e865d2) | 监听 | `canvas` | `webglcontextlost` | [`内联回调`](03-frontend-js.md#u-4278282d36) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):175 | [`Stage.constructor`](03-frontend-js.md#u-d3b5e865d2) | 赋值 on* | `stage` | `pointerdown` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):176 | [`Stage.constructor`](03-frontend-js.md#u-d3b5e865d2) | 赋值 on* | `stage` | `pointermove` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):177 | [`Stage.constructor`](03-frontend-js.md#u-d3b5e865d2) | 赋值 on* | `stage` | `pointerup` | `stage.onpointercancel = stage.onlostpointercaptur…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):177 | [`Stage.constructor`](03-frontend-js.md#u-d3b5e865d2) | 赋值 on* | `stage` | `pointercancel` | `stage.onlostpointercapture = (event) => this.up(e…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):177 | [`Stage.constructor`](03-frontend-js.md#u-d3b5e865d2) | 赋值 on* | `stage` | `lostpointercapture` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):281 | [`Stage.dispose`](03-frontend-js.md#u-98ce54ada2) | 赋值 on* | `this.stage` | `pointerdown` | `this.stage.onpointermove = this.stage.onpointerup…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):281 | [`Stage.dispose`](03-frontend-js.md#u-98ce54ada2) | 赋值 on* | `this.stage` | `pointermove` | `this.stage.onpointerup = this.stage.onpointercanc…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):281 | [`Stage.dispose`](03-frontend-js.md#u-98ce54ada2) | 赋值 on* | `this.stage` | `pointerup` | `this.stage.onpointercancel = this.stage.onlostpoi…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):281 | [`Stage.dispose`](03-frontend-js.md#u-98ce54ada2) | 赋值 on* | `this.stage` | `pointercancel` | `this.stage.onlostpointercapture = null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):281 | [`Stage.dispose`](03-frontend-js.md#u-98ce54ada2) | 赋值 on* | `this.stage` | `lostpointercapture` | `null` |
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
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):71 | [`createShell`](03-frontend-js.md#u-68afc30a35) | 监听 | `sound` | `click` | [`内联回调`](03-frontend-js.md#u-198253f752) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):75 | [`createShell`](03-frontend-js.md#u-68afc30a35) | 监听 | `root` | `keydown` | [`内联回调`](03-frontend-js.md#u-6e21a9abef) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):83 | [`fallBack`](03-frontend-js.md#u-54742680af) | 监听 | `image` | `error` | [`内联回调`](03-frontend-js.md#u-bebff6ddeb) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):228 | [`playBox`](03-frontend-js.md#u-ca4b106b75) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):235 | [`playBox`](03-frontend-js.md#u-ca4b106b75) | 监听 | `view` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-de30e0f8a9) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):238 | [`playBox`](03-frontend-js.md#u-ca4b106b75) | 监听 | `view` | `pointerup` | [`内联回调`](03-frontend-js.md#u-92b8c04908) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):242 | [`playBox`](03-frontend-js.md#u-ca4b106b75) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):379 | [`playWall`](03-frontend-js.md#u-e4d78fa6cd) | 监听 | `grid` | `click` | [`内联回调`](03-frontend-js.md#u-e6fc89ff0d) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):385 | [`playWall`](03-frontend-js.md#u-e4d78fa6cd) | 监听 | `grid` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-ba1666dcc9) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):388 | [`playWall`](03-frontend-js.md#u-e4d78fa6cd) | 监听 | `grid` | `pointermove` | [`内联回调`](03-frontend-js.md#u-35a70d5662) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):394 | [`playWall`](03-frontend-js.md#u-e4d78fa6cd) | 监听 | `grid` | `pointerup` | [`内联回调`](03-frontend-js.md#u-b8fa4b8a11) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):397 | [`playWall`](03-frontend-js.md#u-e4d78fa6cd) | 监听 | `spot` | `click` | [`内联回调`](03-frontend-js.md#u-efc3c517b3) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):401 | [`Promise(fn) callback`](03-frontend-js.md#u-88c6fe0419) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):407 | [`Promise(fn) callback`](03-frontend-js.md#u-88c6fe0419) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):91 | [`openShare`](03-frontend-js.md#u-39432ea512) | 监听 | `sheet` | `click` | [`内联回调`](03-frontend-js.md#u-61ba900628) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):97 | [`load`](03-frontend-js.md#u-3649b6879f) | 监听 | `content.querySelector('[data-open]')` | `click` | `view` |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):98 | [`load`](03-frontend-js.md#u-3649b6879f) | 监听 | `content.querySelector('#showcaseOpen3d')` | `click` | `view` |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):99 | [`load`](03-frontend-js.md#u-3649b6879f) | 监听 | `content.querySelector('#showcaseCopyLink')` | `click` | [`内联回调`](03-frontend-js.md#u-c1ea9d9336) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):73 | [`prompt`](03-frontend-js.md#u-a60279e048) | 监听 | `root.querySelector('[data-update="later"]')` | `click` | [`内联回调`](03-frontend-js.md#u-29f77f29fc) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):77 | [`prompt`](03-frontend-js.md#u-a60279e048) | 监听 | `root.querySelector('[data-update="now"]')` | `click` | [`内联回调`](03-frontend-js.md#u-e228301b26) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):133 | [`createUpdater`](03-frontend-js.md#u-63f95a6d4d) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-b6d52697ff) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):141 | [`paint`](03-frontend-js.md#u-fd646d57c1) | 监听 | `root.querySelector('[data-cancel]')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):142 | [`paint`](03-frontend-js.md#u-fd646d57c1) | 监听 | `root.querySelector('[data-go]')` | `click` | [`内联回调`](03-frontend-js.md#u-08a324e7cf) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):143 | [`paint`](03-frontend-js.md#u-fd646d57c1) | 监听 | `root.querySelector('[data-special]')` | `change` | [`内联回调`](03-frontend-js.md#u-b86a6ee4cd) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):172 | [`openStack`](03-frontend-js.md#u-234b3a8268) | 监听 | `root.querySelector('[data-cancel]')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):173 | [`openStack`](03-frontend-js.md#u-234b3a8268) | 监听 | `root.querySelector('[data-go]')` | `click` | [`内联回调`](03-frontend-js.md#u-90a9165ed2) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):174 | [`openStack`](03-frontend-js.md#u-234b3a8268) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-81bf4d2dd3) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):189 | [`createWarehouse`](03-frontend-js.md#u-39825a2103) | 监听 | `refs.bar` | `click` | [`内联回调`](03-frontend-js.md#u-5c238bb441) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):194 | [`createWarehouse`](03-frontend-js.md#u-39825a2103) | 监听 | `refs.bar` | `change` | [`内联回调`](03-frontend-js.md#u-bd8c4c87ae) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):198 | [`createWarehouse`](03-frontend-js.md#u-39825a2103) | 监听 | `refs.tidy` | `click` | `openTidy` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):199 | [`createWarehouse`](03-frontend-js.md#u-39825a2103) | 监听 | `refs.list` | `click` | [`内联回调`](03-frontend-js.md#u-6c06f27ebb) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):203 | [`createWarehouse`](03-frontend-js.md#u-39825a2103) | 监听 | `refs.list` | `keydown` | [`内联回调`](03-frontend-js.md#u-27326813b5) |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):47 | [`Promise(fn) callback`](10-deploy-meta.md#u-e499481f50) | 赋值 on* | `socket` | `open` | `resolve` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):48 | [`Promise(fn) callback`](10-deploy-meta.md#u-e499481f50) | 赋值 on* | `socket` | `error` | `reject` |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):52 | [`openPage`](10-deploy-meta.md#u-8c343bad1b) | 赋值 on* | `socket` | `message` | `(inline)` |

## 存储（localStorage / cookie）

| 位置 | 所在函数 | 对象 | 操作 | 键 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):247 | [`readCookieValue`](03-frontend-js.md#u-433fdc5472) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):261 | [`ensureDeviceId`](03-frontend-js.md#u-1027ed97ff) | `localStorage` | `getItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):266 | [`ensureDeviceId`](03-frontend-js.md#u-1027ed97ff) | `localStorage` | `setItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):270 | [`ensureDeviceId`](03-frontend-js.md#u-1027ed97ff) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):475 | [`chosenTheme`](03-frontend-js.md#u-7412bc1ad7) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):498 | [`applyTheme`](03-frontend-js.md#u-7965d4ecc3) | `localStorage` | `setItem` | `ark-theme` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):15 | [`window.applyFarmTheme`](04-frontend-html.md#u-7fadec9e70) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):62 | [`readCookieValue`](03-frontend-js.md#u-2a9c9adde6) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):74 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `localStorage` | `getItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):85 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `localStorage` | `setItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):89 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):195 | [`try`](03-frontend-js.md#u-2508c41465) | `localStorage` | `getItem` | `MUTED_KEY` |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):220 | [`foley.toggle`](03-frontend-js.md#u-d3ca6a4f0b) | `localStorage` | `setItem` | `MUTED_KEY` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):27 | [`(IIFE)`](04-frontend-html.md#u-28e0565b08) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):37 | [`window.arkLoaded`](04-frontend-html.md#u-034c0b5bf3) | `sessionStorage` | `removeItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):42 | [`window.arkLoadFailed`](04-frontend-html.md#u-6d9ec0d5a7) | `sessionStorage` | `getItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):43 | [`window.arkLoadFailed`](04-frontend-html.md#u-6d9ec0d5a7) | `sessionStorage` | `setItem` | `mark` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):44 | [`readPrefs`](03-frontend-js.md#u-aff7d959fa) | `localStorage` | `getItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):150 | [`savePrefs`](03-frontend-js.md#u-d0033c5299) | `localStorage` | `setItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):18 | [`snoozed`](03-frontend-js.md#u-4fcb35e800) | `localStorage` | `getItem` | `LATER_KEY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):26 | [`snooze`](03-frontend-js.md#u-bf6513cd69) | `localStorage` | `setItem` | `LATER_KEY` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):20 | [`recall`](03-frontend-js.md#u-1c96a49177) | `localStorage` | `getItem` | `MEMORY` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):44 | [`remember`](03-frontend-js.md#u-f05e959480) | `localStorage` | `setItem` | `MEMORY` |

## 定时器

| 位置 | 所在函数 | 调用 | 延时 |
|---|---|---|---|
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):21 | [`startMaintenance`](02-backend.md#u-e2fe4523ad) | `setInterval` | `EVERY_MS` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):26 | [`stopMaintenance`](02-backend.md#u-94b5418548) | `clearInterval` |  |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):267 | [`loop`](02-backend.md#u-80354e39d9) | `setTimeout` | `Math.max(50, TICK_SEC * 1000 - (Date.no…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):269 | [`startMarket`](02-backend.md#u-c2a22caf3c) | `setTimeout` | `TICK_SEC * 1000` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):274 | [`stopMarket`](02-backend.md#u-8d21b29e0a) | `clearTimeout` |  |
| [`app/util.js`](02-backend.md#f-232b5e880d):87 | [`Promise(fn) callback`](02-backend.md#u-3470a69b08) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):279 | [`showToast`](03-frontend-js.md#u-8a90f19258) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):282 | [`showToast`](03-frontend-js.md#u-8a90f19258) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):511 | [`animateThemeWash`](03-frontend-js.md#u-ddb767f29f) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):512 | [`animateThemeWash`](03-frontend-js.md#u-ddb767f29f) | `setTimeout` | `980` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1994 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | `setInterval` | `5500` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2000 | [`initEvents`](03-frontend-js.md#u-db6de9e298) | `setInterval` | `1000` |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):71 | [`Promise(fn) callback`](03-frontend-js.md#u-56d7f5423c) | `setTimeout` | `1500` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):13 | [`(anonymous fn)`](03-frontend-js.md#u-ed7212a30c) | `setTimeout` | `1500` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):146 | [`toast`](03-frontend-js.md#u-b656882d31) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):148 | [`toast`](03-frontend-js.md#u-b656882d31) | `setTimeout` | `1800` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):157 | [`close`](03-frontend-js.md#u-690c92d3b3) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):251 | [`onReady`](03-frontend-js.md#u-670dd9f6c0) | `setTimeout` | `320` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):257 | [`show(fn) callback`](03-frontend-js.md#u-906cfce57f) | `setTimeout` | `500` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):50 | [`toast`](03-frontend-js.md#u-6faeacd5b9) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):52 | [`window.setTimeout(fn) callback`](03-frontend-js.md#u-f0b6c675c5) | `setTimeout` | `280` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):594 | [`updateLive`](03-frontend-js.md#u-069c4648e0) | `setTimeout` | `120` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):795 | [`init`](03-frontend-js.md#u-2534c6dfb2) | `setInterval` | `1000` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):796 | [`init`](03-frontend-js.md#u-2534c6dfb2) | `setInterval` | `5000` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):118 | [`schedule`](03-frontend-js.md#u-84396700f8) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):120 | [`schedule`](03-frontend-js.md#u-84396700f8) | `setTimeout` | `POLL_MS` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):170 | [`hide`](03-frontend-js.md#u-a6981dab1e) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):46 | [`window.arkLoadFailed`](04-frontend-html.md#u-6d9ec0d5a7) | `setTimeout` | `1200 * (tries + 1)` |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):101 | [`step`](03-frontend-js.md#u-f47dbf30bd) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):139 | [`start`](03-frontend-js.md#u-2fa3d4d4b0) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):143 | [`stop`](03-frontend-js.md#u-eeb8e6ae77) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):9 | [`Promise(fn) callback`](03-frontend-js.md#u-e81de2166e) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):141 | [`tick`](03-frontend-js.md#u-e375efba1e) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):149 | [`sleep`](03-frontend-js.md#u-f012bac2a3) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):178 | [`start`](03-frontend-js.md#u-5bdd7fb6f4) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):225 | [`leave`](03-frontend-js.md#u-66ebe382d9) | `setTimeout` | `640` |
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
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):138 | [`Promise(fn) callback`](03-frontend-js.md#u-dff9749022) | `setTimeout` | `100` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):139 | [`Promise(fn) callback`](03-frontend-js.md#u-dff9749022) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):140 | [`requestAnimationFrame(fn) callback`](03-frontend-js.md#u-cba72cd726) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):209 | [`Stage.prime`](03-frontend-js.md#u-80d41f4bc1) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):237 | [`Stage.request`](03-frontend-js.md#u-f15a24bfcf) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):279 | [`Stage.dispose`](03-frontend-js.md#u-98ce54ada2) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):34 | [`stillOf`](03-frontend-js.md#u-69bb2a0b32) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):48 | [`stillOf`](03-frontend-js.md#u-69bb2a0b32) | `setTimeout` | `IDLE` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):142 | [`tick`](03-frontend-js.md#u-f33cac15b1) | `setTimeout` | `700` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):146 | [`advance`](03-frontend-js.md#u-3f11ea5fcf) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):150 | [`Promise(fn) callback`](03-frontend-js.md#u-46219b55b0) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):262 | [`Promise(fn) callback`](03-frontend-js.md#u-9af3df1fd5) | `setTimeout` | `BOX_TIMEOUT` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):317 | [`later`](03-frontend-js.md#u-a0f8c95f91) | `setTimeout` | `wait` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):321 | [`halt`](03-frontend-js.md#u-1cb2d6f318) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):336 | [`show`](03-frontend-js.md#u-191fe33e7d) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):337 | [`show`](03-frontend-js.md#u-191fe33e7d) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):105 | [`sheet.addEventListener('click') callback`](03-frontend-js.md#u-61ba900628) | `setTimeout` | `4000` |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):103 | [`load`](03-frontend-js.md#u-3649b6879f) | `setTimeout` | `120` |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):719 | [`Showcase.pause`](03-frontend-js.md#u-6f13a0bea0) | `cancelAnimationFrame` |  |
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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2120 | `window.arkBack` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):13 | `window.applyFarmTheme` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):31 | `window.YYZ_NOW` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):150 | `window.YYZ_PLAYER_LABEL` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):772 | `window.arkBack` |
| [`public/_v024/minigames/pass/farm/js/art-hero.js`](03-frontend-js.md#f-e5b5065e44):169 | `window.YYZ_ART` |
| [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90):53 | `window.YYZ_ART` |
| [`public/_v024/minigames/pass/farm/js/art-inn.js`](03-frontend-js.md#f-a4d88b093b):174 | `window.YYZ_ART` |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):1287 | `window.YYZ_DATA` |
| [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9):378 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4):244 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873):155 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd):138 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b):12 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b):817 | `window.YYZ_ENGINE` |
| [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14):9 | `window.YYZ_UI` |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31):9 | `window.YYZ_UI` |
| [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31):60 | `window.YYZ_UI` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):36 | `window.arkLoaded` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):39 | `window.arkLoadFailed` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):125 | `window.arkUpdate` |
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
| `app.js` | `selector`（非字面量） | `querySelector` | 17 |
| `app.js` | `#game` | `$` | 46 |
| `app.js` | `.content` | `$` | 47 |
| `app.js` | `#authLoginTab` | `$` | 48 |
| `app.js` | `#authRegisterTab` | `$` | 49 |
| `app.js` | `#authForm` | `$` | 50 |
| `app.js` | `#authEmail` | `$` | 51 |
| `app.js` | `#authPassword` | `$` | 52 |
| `app.js` | `#authConfirmWrap` | `$` | 53 |
| `app.js` | `#authConfirm` | `$` | 54 |
| `app.js` | `#authError` | `$` | 55 |
| `app.js` | `#authSubmit` | `$` | 56 |
| `app.js` | `#guestButton` | `$` | 57 |
| `app.js` | `#recoverLink` | `$` | 58 |
| `app.js` | `#balanceWrap` | `$` | 59 |
| `app.js` | `#balanceButton` | `$` | 60 |
| `app.js` | `#balance` | `$` | 61 |
| `app.js` | `#balancePopover` | `$` | 62 |
| `app.js` | `#balanceExact` | `$` | 63 |
| `app.js` | `#playerLine` | `$` | 64 |
| `app.js` | `#bindButton` | `$` | 65 |
| `app.js` | `#deleteGuestButton` | `$` | 66 |
| `app.js` | `#logoutButton` | `$` | 67 |
| `app.js` | `#meAvatar` | `$` | 68 |
| `app.js` | `#meName` | `$` | 69 |
| `app.js` | `#meStats` | `$` | 70 |
| `app.js` | `#meInventory` | `$` | 71 |
| `app.js` | `#meCollection` | `$` | 72 |
| `app.js` | `#meAutoSell` | `$` | 73 |
| `app.js` | `#fullscreenButton` | `$` | 74 |
| `app.js` | `#themeToggle` | `$` | 75 |
| `app.js` | `#entryTheme` | `$` | 76 |
| `app.js` | `#themeWash` | `$` | 77 |
| `app.js` | `.tab-link` | `querySelectorAll` | 78 |
| `app.js` | `#view-guide` | `$` | 79 |
| `app.js` | `#guideTrack` | `$` | 80 |
| `app.js` | `.guide-carousel` | `$` | 81 |
| `app.js` | `.guide-carousel-viewport` | `$` | 82 |
| `app.js` | `#guideDots` | `$` | 83 |
| `app.js` | `#guideCounter` | `$` | 84 |
| `app.js` | `#noticeList` | `$` | 85 |
| `app.js` | `#noticeMore` | `$` | 86 |
| `app.js` | `#eventList` | `$` | 87 |
| `app.js` | `#eventMore` | `$` | 88 |
| `app.js` | `#view-draw` | `$` | 89 |
| `app.js` | `#view-market` | `$` | 90 |
| `app.js` | `#view-inventory` | `$` | 91 |
| `app.js` | `#view-collection` | `$` | 92 |
| `app.js` | `#view-me` | `$` | 93 |
| `app.js` | `#poolList` | `$` | 94 |
| `app.js` | `#drawPoolNote` | `$` | 95 |
| `app.js` | `#drawTitle` | `$` | 96 |
| `app.js` | `#drawLede` | `$` | 97 |
| `app.js` | `#drawBox` | `$` | 98 |
| `app.js` | `#drawShowcase` | `$` | 99 |
| `app.js` | `#drawRoster` | `$` | 100 |
| `app.js` | `#drawRosterLit` | `$` | 101 |
| `app.js` | `#drawCodexBtn` | `$` | 102 |
| `app.js` | `#singleBtn` | `$` | 103 |
| `app.js` | `#tenBtn` | `$` | 104 |
| `app.js` | `#manyBtn` | `$` | 105 |
| `app.js` | `#drawWarehouseBtn` | `$` | 106 |
| `app.js` | `#autoSellBtn` | `$` | 107 |
| `app.js` | `#oddsBtn` | `$` | 108 |
| `app.js` | `#drawResultsPanel` | `$` | 109 |
| `app.js` | `#drawResultsClose` | `$` | 110 |
| `app.js` | `#resultSummary` | `$` | 111 |
| `app.js` | `#results` | `$` | 112 |
| `app.js` | `#collectionSummary` | `$` | 113 |
| `app.js` | `#collectionIssue` | `$` | 114 |
| `app.js` | `#collectionGrid` | `$` | 115 |
| `app.js` | `#collectionShowcase` | `$` | 116 |
| `app.js` | `#drawConfirm` | `$` | 117 |
| `app.js` | `#drawConfirmTitle` | `$` | 118 |
| `app.js` | `#drawConfirmPool` | `$` | 119 |
| `app.js` | `#drawConfirmCost` | `$` | 120 |
| `app.js` | `#drawConfirmLeft` | `$` | 121 |
| `app.js` | `#drawConfirmClose` | `$` | 122 |
| `app.js` | `#drawConfirmCancel` | `$` | 123 |
| `app.js` | `#drawConfirmOk` | `$` | 124 |
| `app.js` | `#modal` | `$` | 125 |
| `app.js` | `#modalTitle` | `$` | 126 |
| `app.js` | `#modalBody` | `$` | 127 |
| `app.js` | `#modalClose` | `$` | 128 |
| `app.js` | `#toast` | `$` | 129 |
| `app.js` | `[aria-selected="true"]` | `querySelector` | 630 |
| `app.js` | `b` | `querySelector` | 715 |
| `app.js` | `span` | `querySelector` | 719 |
| `app.js` | `#showcaseAutoBtn` | `querySelector` | 884 |
| `app.js` | `[data-showcase-instance]` | `querySelectorAll` | 885 |
| `app.js` | `#guideInfoClose` | `querySelector` | 996 |
| `app.js` | `[data-welfare]` | `querySelectorAll` | 1015 |
| `app.js` | `#guideMoreClose` | `querySelector` | 1045 |
| `app.js` | `.guide-dot` | `querySelectorAll` | 1083 |
| `app.js` | `#recoverForm` | `querySelector` | 1279 |
| `app.js` | `#recoverError` | `querySelector` | 1280 |
| `app.js` | `#recoverSubmit` | `querySelector` | 1281 |
| `app.js` | `#recoverCancel` | `querySelector` | 1282 |
| `app.js` | `#recoverEmail` | `querySelector` | 1286 |
| `app.js` | `#recoverCode` | `querySelector` | 1287 |
| `app.js` | `#recoverPassword` | `querySelector` | 1288 |
| `app.js` | `#recoverRepeat` | `querySelector` | 1289 |
| `app.js` | `#deleteGuestCancel` | `querySelector` | 1401 |
| `app.js` | `#deleteGuestConfirm` | `querySelector` | 1402 |
| `app.js` | `#deleteGuestError` | `querySelector` | 1403 |
| `app.js` | `#asCancel` | `querySelector` | 1580 |
| `app.js` | `#asSave` | `querySelector` | 1581 1603 |
| `app.js` | `#autoSellError` | `querySelector` | 1582 |
| `app.js` | `#asEnabled` | `querySelector` | 1585 |
| `app.js` | `#asSerial` | `querySelector` | 1587 |
| `app.js` | `#asHeavy` | `querySelector` | 1588 |
| `app.js` | `#asKeepLast` | `querySelector` | 1589 |
| `app.js` | `[data-as-enabled="${tier}"]` | `querySelector` | 1592 |
| `app.js` | `[data-as-keep="${tier}"]` | `querySelector` | 1593 |
| `app.js` | `#oddsClose` | `querySelector` | 1649 |
| `app.js` | `#bindCancel` | `querySelector` | 1671 |
| `app.js` | `#bindForm` | `querySelector` | 1672 |
| `app.js` | `#bindEmail` | `querySelector` | 1674 |
| `app.js` | `#bindPassword` | `querySelector` | 1675 |
| `app.js` | `#bindConfirm` | `querySelector` | 1676 |
| `app.js` | `#bindError` | `querySelector` | 1677 |
| `app.js` | `#bindSubmit` | `querySelector` | 1691 |
| `app.js` | `.pass-tile` | `closest` | 1858 1863 |
| `app.js` | `.dex-form` | `closest` | 1869 |
| `app.js` | `[data-showcase-action]` | `closest` | 1873 |
| `app.js` | `[data-sub-back]` | `querySelectorAll` | 1883 |
| `app.js` | `button` | `closest` | 1905 |
| `app.js` | `button, a` | `closest` | 1930 |
| `app.js` | `[data-slide-index]` | `closest` | 1971 |
| `app.js` | `[data-notice-index]` | `closest` | 1979 |
| `app.js` | `[data-event-index]` | `closest` | 1985 |
| `app.js` | `button[data-series]` | `closest` | 2003 |
| `app.js` | `.rv` | `querySelector` | 2060 2159 |
| `app.js` | `.rv-skip` | `querySelector` | 2063 |
| `app.js` | `.tab-bar` | `querySelector` | 2125 |
| `card-viewer.js` | `selector`（非字面量） | `querySelector` | 131 |
| `card-viewer.js` | `button:not(:disabled, [hidden])` | `querySelectorAll` | 192 |
| `card-viewer.js` | `.cv-share` | `querySelector` | 192 |
| `card-viewer.js` | `button` | `closest` | 202 |
| `card-viewer.js` | `.cv-share` | `closest` | 203 |
| `card-viewer.js` | `[data-tool]` | `querySelectorAll` | 262 |
| `index.html` | `meta[name="theme-color"]` | `querySelector` | 22 |
| `app.js` | `workspace` | `getElementById` | 33 |
| `app.js` | `modalRoot` | `getElementById` | 34 |
| `app.js` | `toastRoot` | `getElementById` | 35 |
| `app.js` | `[data-icon]` | `querySelectorAll` | 156 |
| `app.js` | `topCoin` | `getElementById` | 163 |
| `app.js` | `.topbar-center .top-weather` | `querySelector` | 165 |
| `app.js` | `topBag` | `getElementById` | 171 |
| `app.js` | `topInbox` | `getElementById` | 177 |
| `app.js` | `topProfile` | `getElementById` | 182 |
| `app.js` | `b` | `querySelector` | 185 |
| `app.js` | `small` | `querySelector` | 186 |
| `app.js` | `.rail-item` | `querySelectorAll` | 194 |
| `app.js` | `friendCode` | `getElementById` | 403 |
| `app.js` | `'[data-plot-index="' + index + '"]'`（非字面量） | `querySelector` | 511 |
| `app.js` | `[data-plot-bar]` | `querySelector` | 513 |
| `app.js` | `[data-plot-time]` | `querySelector` | 515 |
| `app.js` | `'[data-pen-index="' + index + '"]'`（非字面量） | `querySelector` | 527 |
| `app.js` | `[data-pen-bar]` | `querySelector` | 532 |
| `app.js` | `[data-pen-time]` | `querySelector` | 534 |
| `app.js` | `'[data-pond-index="' + index + '"]'`（非字面量） | `querySelector` | 542 |
| `app.js` | `[data-pond-bar]` | `querySelector` | 547 |
| `app.js` | `[data-pond-time]` | `querySelector` | 549 |
| `app.js` | `[data-water-bar]` | `querySelector` | 551 |
| `app.js` | `'[data-slot-index="' + index + '"]'`（非字面量） | `querySelector` | 558 |
| `app.js` | `[data-patience-bar]` | `querySelector` | 561 |
| `app.js` | `[data-patience-time]` | `querySelector` | 563 |
| `app.js` | `[data-eat-bar]` | `querySelector` | 567 |
| `app.js` | `[data-eat-time]` | `querySelector` | 569 |
| `app.js` | `[data-process-bar]` | `querySelector` | 584 |
| `app.js` | `[data-process-time]` | `querySelector` | 586 |
| `app.js` | `fullscreenButton` | `getElementById` | 665 730 |
| `app.js` | `[data-close-scrim]` | `closest` | 714 |
| `app.js` | `[data-nav]` | `closest` | 719 |
| `app.js` | `[data-action]` | `closest` | 725 |
| `home.js` | `selector`（非字面量） | `querySelector` | 2 |
| `home.js` | `#view-guide` | `$` | 33 |
| `home.js` | `#almanacDay` | `$` | 34 |
| `home.js` | `#almanacMonth` | `$` | 35 |
| `home.js` | `#almanacLines` | `$` | 36 |
| `home.js` | `#homeWelfare` | `$` | 37 |
| `home.js` | `#homeMarket` | `$` | 38 |
| `home.js` | `#homeRecent` | `$` | 39 |
| `home.js` | `#homeCodex` | `$` | 40 |
| `home.js` | `#homeCodexBar` | `$` | 41 |
| `home.js` | `button` | `closest` | 147 |
| `index.html` | `.boot-note` | `querySelector` | 50 |
| `index.html` | `#bootRetry` | `querySelector` | 51 |
| `intro.js` | `selector`（非字面量） | `querySelector` | 7 |
| `intro.js` | `#entry` | `$` | 57 91 |
| `intro.js` | `.in-view` | `querySelector` | 93 |
| `intro.js` | `.in-count b` | `querySelector` | 93 |
| `intro.js` | `.in-bar i` | `querySelector` | 93 |
| `intro.js` | `.in-note` | `querySelector` | 94 |
| `intro.js` | `.entry-card` | `querySelector` | 94 |
| `intro.js` | `.entry-theme, .entry-card` | `closest` | 154 |
| `intro.js` | `#boot` | `$` | 173 |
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
| `reveal.js` | `selector`（非字面量） | `querySelector` | 44 |
| `reveal.js` | `.rv-view` | `querySelector` | 109 |
| `reveal.js` | `.rv-aura` | `querySelector` | 110 |
| `reveal.js` | `.rv-hint` | `querySelector` | 111 |
| `reveal.js` | `.hb-face img` | `querySelectorAll` | 310 |
| `reveal.js` | `.rv-wall` | `querySelector` | 311 |
| `reveal.js` | `.rv-spot` | `querySelector` | 312 |
| `reveal.js` | `img` | `querySelector` | 332 |
| `reveal.js` | `.hb` | `closest` | 380 |
| `share-card.js` | `selector`（非字面量） | `querySelector` | 70 |
| `share-card.js` | `button` | `closest` | 93 |
| `showcase.js` | `#showcaseContent` | `querySelector` | 6 |
| `showcase.js` | `.showcase-art img` | `querySelector` | 81 |
| `showcase.js` | `[data-open]` | `querySelector` | 97 |
| `showcase.js` | `#showcaseOpen3d` | `querySelector` | 98 |
| `showcase.js` | `#showcaseCopyLink` | `querySelector` | 99 101 |
| `update.js` | `#meApp` | `querySelector` | 33 |
| `update.js` | `#entryApp` | `querySelector` | 34 |
| `update.js` | `span` | `querySelector` | 46 |
| `update.js` | `.me-value` | `querySelector` | 47 |
| `update.js` | `script[src*="app.js"]` | `querySelector` | 59 |
| `update.js` | `#modalBody` | `querySelector` | 72 |
| `update.js` | `[data-update="later"]` | `querySelector` | 73 |
| `update.js` | `[data-update="now"]` | `querySelector` | 77 127 |
| `warehouse.js` | `selector`（非字面量） | `querySelector` | 5 |
| `warehouse.js` | `#inventorySummary` | `$` | 32 |
| `warehouse.js` | `#warehouseBar` | `$` | 32 |
| `warehouse.js` | `#inventoryList` | `$` | 32 |
| `warehouse.js` | `#warehouseTidy` | `$` | 32 |
| `warehouse.js` | `span` | `querySelector` | 89 |
| `warehouse.js` | `#whTidy` | `$` | 128 |
| `warehouse.js` | `[data-cancel]` | `querySelector` | 141 172 |
| `warehouse.js` | `[data-go]` | `querySelector` | 142 173 |
| `warehouse.js` | `[data-special]` | `querySelector` | 143 |
| `warehouse.js` | `#whStack` | `$` | 171 |
| `warehouse.js` | `[data-copy]` | `closest` | 175 |
| `warehouse.js` | `[data-star]` | `closest` | 190 |
| `warehouse.js` | `[data-stack]` | `closest` | 192 |
| `warehouse.js` | `.pass-tile` | `closest` | 200 204 |
| `warehouse.js` | `#warehouseEnd` | `$` | 209 |

## HTML id 索引

| 作用域 | id | HTML 中定义 | JS 模板中创建 | CSS 引用 | JS 引用 |
|---|---|---|---|---|---|
| `pass` | `almanacDay` | index.html:138 |  |  | home.js:34 |
| `pass` | `almanacLines` | index.html:139 |  |  | home.js:36 |
| `pass` | `almanacMonth` | index.html:138 |  |  | home.js:35 |
| `pass` | `asCancel` |  | app.js:1558 |  |  |
| `pass` | `asEnabled` |  | app.js:1558 |  |  |
| `pass` | `asHeavy` |  | app.js:1558 |  |  |
| `pass` | `asKeepLast` |  | app.js:1558 |  |  |
| `pass` | `asSave` |  | app.js:1558 |  |  |
| `pass` | `asSerial` |  | app.js:1558 |  |  |
| `pass` | `authConfirm` |  | intro.js:34 |  |  |
| `pass` | `authConfirmWrap` |  | intro.js:34 |  |  |
| `pass` | `authEmail` |  | intro.js:34 |  |  |
| `pass` | `authError` |  | intro.js:34 |  |  |
| `pass` | `authForm` |  | intro.js:34 | intro.css:151 intro.css:156 intro.css:157 | app.js:50 |
| `pass` | `authLoginTab` |  | intro.js:34 |  |  |
| `pass` | `authPassword` |  | intro.js:34 |  |  |
| `pass` | `authRegisterTab` |  | intro.js:34 |  |  |
| `pass` | `authSubmit` |  | intro.js:34 |  |  |
| `pass` | `autoSellBtn` | index.html:203 |  |  | app.js:107 |
| `pass` | `autoSellError` |  | app.js:1558 |  |  |
| `pass` | `balance` | index.html:100 |  | style.css:235 style.css:562 style.css:576 style.css:760 style.css:770 ui.css:35 | app.js:61 |
| `pass` | `balanceButton` | index.html:98 |  |  | app.js:60 |
| `pass` | `balanceExact` | index.html:104 |  |  | app.js:63 |
| `pass` | `balancePopover` | index.html:102 |  |  | app.js:62 |
| `pass` | `balanceWrap` | index.html:97 |  |  | app.js:59 |
| `pass` | `bindButton` | index.html:400 |  |  | app.js:65 |
| `pass` | `bindCancel` |  | app.js:1654 |  |  |
| `pass` | `bindConfirm` |  | app.js:1654 |  |  |
| `pass` | `bindEmail` |  | app.js:1654 |  |  |
| `pass` | `bindError` |  | app.js:1654 |  |  |
| `pass` | `bindForm` |  | app.js:1654 |  |  |
| `pass` | `bindPassword` |  | app.js:1654 |  |  |
| `pass` | `bindSubmit` |  | app.js:1654 |  |  |
| `pass` | `boot` | index.html:75 |  |  | intro.js:173 |
| `pass` | `bootRetry` | index.html:79 |  |  | index.html:51 |
| `pass` | `collectionGrid` | index.html:387 |  | style.css:963 style.css:966 | app.js:115 |
| `pass` | `collectionIssue` | index.html:383 |  |  | app.js:114 |
| `pass` | `collectionShowcase` | index.html:386 |  |  | app.js:116 |
| `pass` | `collectionSummary` | index.html:380 |  |  | app.js:113 |
| `pass` | `deleteGuestButton` | index.html:420 |  |  | app.js:66 |
| `pass` | `deleteGuestCancel` |  | app.js:1387 |  |  |
| `pass` | `deleteGuestConfirm` |  | app.js:1387 |  |  |
| `pass` | `deleteGuestError` |  | app.js:1387 |  |  |
| `pass` | `drawBox` | index.html:194 |  |  | app.js:98 |
| `pass` | `drawCodexBtn` | index.html:195 |  |  | app.js:102 |
| `pass` | `drawConfirm` | index.html:436 |  |  | app.js:117 |
| `pass` | `drawConfirmCancel` | index.html:448 |  |  | app.js:123 |
| `pass` | `drawConfirmClose` | index.html:440 |  |  | app.js:122 |
| `pass` | `drawConfirmCost` | index.html:444 |  |  | app.js:120 |
| `pass` | `drawConfirmLeft` | index.html:445 |  |  | app.js:121 |
| `pass` | `drawConfirmOk` | index.html:449 |  |  | app.js:124 |
| `pass` | `drawConfirmPool` | index.html:443 |  |  | app.js:119 |
| `pass` | `drawConfirmTitle` | index.html:439 |  |  | app.js:118 |
| `pass` | `drawLede` | index.html:191 |  | draw.css:120 | app.js:97 |
| `pass` | `drawPoolNote` | index.html:192 |  |  | app.js:95 |
| `pass` | `drawResultsClose` | index.html:218 |  |  | app.js:110 |
| `pass` | `drawResultsPanel` | index.html:212 |  |  | app.js:109 |
| `pass` | `drawRoster` | index.html:197 |  |  | app.js:100 |
| `pass` | `drawRosterLit` | index.html:197 |  |  | app.js:101 |
| `pass` | `drawShowcase` | index.html:196 |  |  | app.js:99 |
| `pass` | `drawTitle` | index.html:190 |  |  | app.js:96 |
| `pass` | `drawWarehouseBtn` | index.html:204 |  |  | app.js:106 |
| `pass` | `entry` | index.html:82 |  |  | intro.js:57 intro.js:91 |
| `pass` | `entryApp` |  | intro.js:34 |  |  |
| `pass` | `entryTheme` |  | intro.js:57 |  |  |
| `pass` | `entryTitle` |  | intro.js:34 |  |  |
| `pass` | `eventList` | index.html:181 |  |  | app.js:87 |
| `pass` | `eventMore` | index.html:179 |  |  | app.js:88 |
| `pass` | `friendCode` |  | ui-friends.js:154 |  | app.js:403 |
| `pass` | `fullscreenButton` | index.html:77 index.html:107 |  |  | app.js:74 app.js:665 app.js:730 |
| `pass` | `game` | index.html:84 |  |  | app.js:46 |
| `pass` | `guestButton` |  | intro.js:34 |  |  |
| `pass` | `guideCounter` | index.html:132 |  |  | app.js:84 |
| `pass` | `guideDots` | index.html:131 |  |  | app.js:83 |
| `pass` | `guideInfoClose` |  | app.js:995 |  |  |
| `pass` | `guideMoreClose` |  | app.js:1044 |  |  |
| `pass` | `guideTrack` | index.html:128 |  |  | app.js:80 |
| `pass` | `hero` | index.html:188 |  |  |  |
| `pass` | `hHillA` |  | art-hero.js:7 |  |  |
| `pass` | `hHillB` |  | art-hero.js:7 |  |  |
| `pass` | `hInnGlow` |  | art-hero.js:7 |  |  |
| `pass` | `hLamp` |  | art-hero.js:7 |  |  |
| `pass` | `hMoon` |  | art-hero.js:7 |  |  |
| `pass` | `homeCodex` | index.html:142 |  |  | home.js:40 |
| `pass` | `homeCodexBar` | index.html:143 |  |  | home.js:41 |
| `pass` | `homeMarket` | index.html:153 |  |  | home.js:38 |
| `pass` | `homeRecent` | index.html:161 |  |  | home.js:39 |
| `pass` | `homeWelfare` | index.html:145 |  |  | home.js:37 |
| `pass` | `hRows` |  | art-hero.js:7 |  |  |
| `pass` | `hRowsGreen` |  | art-hero.js:7 |  |  |
| `pass` | `hSky` |  | art-hero.js:7 |  |  |
| `pass` | `hVignette` |  | art-hero.js:7 |  |  |
| `pass` | `hWater` |  | art-hero.js:7 |  |  |
| `pass` | `hWindow` |  | art-hero.js:7 |  |  |
| `pass` | `i-book` | index.html:62 |  |  |  |
| `pass` | `i-box` | index.html:61 |  |  |  |
| `pass` | `i-chevron` | index.html:73 |  |  |  |
| `pass` | `i-download` | index.html:72 |  |  |  |
| `pass` | `i-draw` | index.html:57 |  |  |  |
| `pass` | `i-edit` | index.html:64 |  |  |  |
| `pass` | `i-exit` | index.html:71 |  |  |  |
| `pass` | `i-farm` | index.html:58 |  |  |  |
| `pass` | `i-gift` | index.html:63 |  |  |  |
| `pass` | `i-home` | index.html:56 |  |  |  |
| `pass` | `i-lock` | index.html:70 |  |  |  |
| `pass` | `i-mail` | index.html:69 |  |  |  |
| `pass` | `i-market` | index.html:59 |  |  |  |
| `pass` | `i-me` | index.html:60 |  |  |  |
| `pass` | `i-moon` | index.html:67 |  |  |  |
| `pass` | `i-odds` | index.html:66 |  |  |  |
| `pass` | `i-sell` | index.html:65 |  |  |  |
| `pass` | `i-sun` | index.html:68 |  |  |  |
| `pass` | `iArch` |  | art-inn.js:7 |  |  |
| `pass` | `iBlur` |  | art-inn.js:7 |  |  |
| `pass` | `iCounter` |  | art-inn.js:7 |  |  |
| `pass` | `iCounterFront` |  | art-inn.js:7 |  |  |
| `pass` | `iHill` |  | art-inn.js:7 |  |  |
| `pass` | `iLampGlow` |  | art-inn.js:7 |  |  |
| `pass` | `iMoonGlow` |  | art-inn.js:7 |  |  |
| `pass` | `inBig` |  | intro.js:17 |  |  |
| `pass` | `inLower` |  | intro.js:17 |  |  |
| `pass` | `inUpper` |  | intro.js:17 |  |  |
| `pass` | `inventoryList` | index.html:367 |  |  | warehouse.js:32 |
| `pass` | `inventorySummary` | index.html:362 |  |  | warehouse.js:32 |
| `pass` | `iSky` |  | art-inn.js:7 |  |  |
| `pass` | `iVignette` |  | art-inn.js:7 |  |  |
| `pass` | `iWood` |  | art-inn.js:7 |  |  |
| `pass` | `logoutButton` | index.html:419 |  |  | app.js:67 |
| `pass` | `manyBtn` | index.html:209 |  |  | app.js:105 |
| `pass` | `marketAccount` | index.html:346 |  |  | market.js:104 |
| `pass` | `marketActions` | index.html:289 |  |  | market.js:89 |
| `pass` | `marketAmount` | index.html:295 |  |  | market.js:92 |
| `pass` | `marketBrief` | index.html:227 |  |  | market.js:68 |
| `pass` | `marketBuy` | index.html:305 |  |  | market.js:94 |
| `pass` | `marketBuyBox` | index.html:293 |  |  | market.js:90 |
| `pass` | `marketChange` | index.html:254 |  |  | market.js:76 |
| `pass` | `marketChart` | index.html:264 |  |  | market.js:81 |
| `pass` | `marketCode` | index.html:250 |  |  | market.js:73 |
| `pass` | `marketCrowdBar` | index.html:268 |  |  | market.js:85 |
| `pass` | `marketEstimate` | index.html:329 |  |  | market.js:101 |
| `pass` | `marketFilters` | index.html:229 |  |  | market.js:69 |
| `pass` | `marketFlash` | index.html:351 |  |  | market.js:108 |
| `pass` | `marketForm` | index.html:307 |  |  | market.js:95 |
| `pass` | `marketFrames` | index.html:259 |  |  | market.js:79 |
| `pass` | `marketIndicators` | index.html:260 |  |  | market.js:80 |
| `pass` | `marketLegend` | index.html:263 |  |  | market.js:141 |
| `pass` | `marketLeverages` | index.html:321 |  |  | market.js:98 |
| `pass` | `marketLong` | index.html:268 |  |  | market.js:83 |
| `pass` | `marketMargin` | index.html:313 |  |  | market.js:97 |
| `pass` | `marketMine` | index.html:269 |  |  | market.js:86 |
| `pass` | `marketModes` | index.html:284 |  |  | market.js:87 |
| `pass` | `marketName` | index.html:249 |  |  | market.js:72 |
| `pass` | `marketPanel` | index.html:348 |  |  | market.js:106 |
| `pass` | `marketPrice` | index.html:254 |  |  | market.js:75 |
| `pass` | `marketProtect` |  | market.js:707 |  |  |
| `pass` | `marketReadout` | index.html:266 |  |  | market.js:82 |
| `pass` | `marketRules` | index.html:343 |  |  | market.js:107 |
| `pass` | `marketSellBox` | index.html:303 |  |  | market.js:91 |
| `pass` | `marketSheetTitle` | index.html:281 |  |  | market.js:67 |
| `pass` | `marketShort` | index.html:268 |  |  | market.js:84 |
| `pass` | `marketSides` | index.html:308 |  |  | market.js:96 |
| `pass` | `marketSl` | index.html:326 |  |  | market.js:100 |
| `pass` | `marketSort` | index.html:236 |  |  | market.js:70 |
| `pass` | `marketSpotEstimate` | index.html:304 |  |  | market.js:93 |
| `pass` | `marketSpotForm` | index.html:288 |  |  | market.js:88 |
| `pass` | `marketStar` | index.html:251 |  |  | market.js:74 |
| `pass` | `marketStats` | index.html:255 |  |  | market.js:77 |
| `pass` | `marketSubmit` | index.html:330 |  |  | market.js:102 |
| `pass` | `marketSubs` | index.html:347 |  |  | market.js:105 |
| `pass` | `marketSymbols` | index.html:242 |  |  | market.js:71 |
| `pass` | `marketTabs` | index.html:337 |  |  | market.js:103 |
| `pass` | `marketTicker` | index.html:257 |  |  | market.js:78 |
| `pass` | `marketTip` | index.html:265 |  |  | market.js:141 |
| `pass` | `marketTp` | index.html:325 |  |  | market.js:99 |
| `pass` | `meApp` | index.html:416 |  |  | update.js:33 |
| `pass` | `meAutoSell` | index.html:407 |  |  | app.js:73 |
| `pass` | `meAvatar` | index.html:394 |  |  | app.js:68 |
| `pass` | `meCollection` | index.html:405 |  |  | app.js:72 |
| `pass` | `meInventory` | index.html:404 |  |  | app.js:71 |
| `pass` | `meName` | index.html:396 |  |  | app.js:69 |
| `pass` | `meStats` | index.html:401 |  |  | app.js:70 |
| `pass` | `modal` | index.html:426 |  |  | app.js:125 |
| `pass` | `modalBody` | index.html:432 |  |  | app.js:127 update.js:72 |
| `pass` | `modalClose` | index.html:430 |  |  | app.js:128 |
| `pass` | `modalRoot` | index.html:127 |  |  | app.js:34 |
| `pass` | `modalTitle` | index.html:429 |  |  | app.js:126 |
| `pass` | `myFarmId` |  | ui-friends.js:148 |  |  |
| `pass` | `noticeList` | index.html:171 |  |  | app.js:85 |
| `pass` | `noticeMore` | index.html:169 |  |  | app.js:86 |
| `pass` | `oddsBtn` | index.html:202 |  |  | app.js:108 |
| `pass` | `oddsClose` |  | app.js:1636 |  |  |
| `pass` | `playerLine` | index.html:397 |  |  | app.js:64 |
| `pass` | `poolList` | index.html:186 |  |  | app.js:94 |
| `pass` | `protectSl` |  | market.js:707 |  |  |
| `pass` | `protectTp` |  | market.js:707 |  |  |
| `pass` | `recoverCancel` |  | app.js:1262 |  |  |
| `pass` | `recoverCode` |  | app.js:1262 |  |  |
| `pass` | `recoverEmail` |  | app.js:1262 |  |  |
| `pass` | `recoverError` |  | app.js:1262 |  |  |
| `pass` | `recoverForm` |  | app.js:1262 |  |  |
| `pass` | `recoverLink` |  | intro.js:34 |  |  |
| `pass` | `recoverPassword` |  | app.js:1262 |  |  |
| `pass` | `recoverRepeat` |  | app.js:1262 |  |  |
| `pass` | `recoverSubmit` |  | app.js:1262 |  |  |
| `pass` | `results` | index.html:220 |  |  | app.js:112 |
| `pass` | `resultSummary` | index.html:216 |  |  | app.js:111 |
| `pass` | `showcaseAutoBtn` |  | app.js:877 |  |  |
| `pass` | `showcaseContent` | showcase.html:19 |  |  | showcase.js:6 |
| `pass` | `showcaseCopyLink` |  | showcase.js:68 |  |  |
| `pass` | `showcaseOpen3d` |  | showcase.js:68 |  |  |
| `pass` | `singleBtn` | index.html:207 |  |  | app.js:103 |
| `pass` | `tenBtn` | index.html:208 |  |  | app.js:104 |
| `pass` | `themeToggle` | index.html:412 |  |  | app.js:75 |
| `pass` | `themeWash` | index.html:456 |  |  | app.js:77 |
| `pass` | `toast` | index.html:454 |  |  | app.js:129 |
| `pass` | `toastRoot` | index.html:128 |  |  | app.js:35 |
| `pass` | `topBag` | index.html:66 |  |  | app.js:171 |
| `pass` | `topCoin` | index.html:61 |  |  | app.js:163 |
| `pass` | `topInbox` | index.html:75 |  |  | app.js:177 |
| `pass` | `topProfile` | index.html:84 |  |  | app.js:182 |
| `pass` | `view-collection` | index.html:372 |  |  | app.js:92 |
| `pass` | `view-draw` | index.html:185 |  |  | app.js:89 |
| `pass` | `view-guide` | index.html:125 |  |  | app.js:79 home.js:33 |
| `pass` | `view-inventory` | index.html:354 |  | warehouse.css:44 | app.js:91 |
| `pass` | `view-market` | index.html:224 |  |  | app.js:90 market.js:65 market.js:66 |
| `pass` | `view-me` | index.html:391 |  |  | app.js:93 |
| `pass` | `warehouseBar` | index.html:366 |  |  | warehouse.js:32 |
| `pass` | `warehouseEnd` | index.html:368 |  |  | warehouse.js:209 |
| `pass` | `warehouseTidy` | index.html:364 |  |  | warehouse.js:32 |
| `pass` | `whStack` |  | warehouse.js:165 |  |  |
| `pass` | `whTidy` |  | warehouse.js:127 |  |  |
| `pass` | `workspace` | index.html:125 |  |  | app.js:33 |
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
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):59 | `span` | `data-icon` | `coin` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):63 | `button` | `data-action` | `open-warehouse` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):64 | `span` | `data-icon` | `warehouse` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):68 | `button` | `data-action` | `open-guide` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):69 | `span` | `data-icon` | `book` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):72 | `button` | `data-action` | `open-inbox` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):73 | `span` | `data-icon` | `mail` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):78 | `span` | `data-icon` | `fullscreen` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):81 | `span` | `data-icon` | `arrow` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):93 | `button` | `data-nav` | `overview` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):94 | `span` | `data-icon` | `overview` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):97 | `button` | `data-nav` | `farm` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):98 | `span` | `data-icon` | `farm` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):101 | `button` | `data-nav` | `ranch` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):102 | `span` | `data-icon` | `ranch` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):105 | `button` | `data-nav` | `process` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):106 | `span` | `data-icon` | `spark` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):109 | `button` | `data-nav` | `inn` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):110 | `span` | `data-icon` | `inn` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):113 | `button` | `data-nav` | `friends` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):114 | `span` | `data-icon` | `users` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):117 | `button` | `data-view` | `guide` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):118 | `button` | `data-view` | `draw` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):119 | `button` | `data-view` | `farm` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):120 | `button` | `data-view` | `market` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):121 | `button` | `data-view` | `me` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):141 | `button` | `data-home-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):151 | `button` | `data-home-symbol` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):159 | `button` | `data-home-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):230 | `button` | `data-filter` | `all` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):231 | `button` | `data-filter` | `star` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):232 | `button` | `data-filter` | `futures` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):233 | `button` | `data-filter` | `equity` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):237 | `button` | `data-sort` | `name` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):239 | `button` | `data-sort` | `price` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):240 | `button` | `data-sort` | `change` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):248 | `button` | `data-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):257 | `button#marketTicker` | `data-open-feed` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):273 | `button` | `data-sheet` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):274 | `button` | `data-sheet` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):276 | `div` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):282 | `button` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):285 | `button` | `data-mode` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):286 | `button` | `data-mode` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):290 | `button` | `data-action` | `buy` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):291 | `button` | `data-action` | `sell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):294 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):297 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):298 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):299 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):300 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):309 | `button` | `data-side` | `long` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):310 | `button` | `data-side` | `short` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):312 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):315 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):316 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):317 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):318 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):338 | `button` | `data-tab` | `quotes` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):339 | `button` | `data-tab` | `positions` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):340 | `button` | `data-tab` | `feed` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):341 | `button` | `data-tab` | `rank` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):356 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):374 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):393 | `button` | `data-action` | `profile` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):404 | `button` | `data-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):405 | `button` | `data-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):406 | `button` | `data-action` | `welfare` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):407 | `button` | `data-action` | `autosell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):408 | `button` | `data-action` | `odds` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):416 | `button#meApp` | `data-action` | `app` |

## JS 字符串 / 模板里的 data-* 属性

| 文件 | 属性 | 出现的值 | 行 |
|---|---|---|---|
| `render.js` | `data-key` | `${esc(card.key)}` | 16 |
| `render.js` | `data-serial` | `${esc(card.serial)}` | 16 |
| `render.js` | `data-name` |  | 16 |
| `app.js` | `data-series` | `${number}` | 628 |
| `app.js` | `data-result-index` | `${index}` | 762 |
| `app.js` | `data-showcase-action` | `draw` `view` `pick` `share` `reset` | 818 832 841 |
| `app.js` | `data-showcase-instance` | `${esc(item.instance_id)}` | 853 |
| `app.js` | `data-card-key` | `${esc(card.key)}` | 964 |
| `app.js` | `data-source` | `${issue.number}` | 975 |
| `app.js` | `data-welfare` | `checkin` `relief` | 1006 |
| `app.js` | `data-slide-index` | `${index}` | 1094 |
| `app.js` | `data-guide-dot` | `${index}` | 1107 |
| `app.js` | `data-notice-index` | `${index}` | 1110 |
| `app.js` | `data-event-index` | `${index}` | 1118 |
| `app.js` | `data-as-enabled` | `${tier}` | 1553 1592 |
| `app.js` | `data-as-keep` | `${tier}` | 1553 1593 |
| `card-viewer.js` | `data-close` |  | 103 |
| `card-viewer.js` | `data-share` |  | 103 |
| `card-viewer.js` | `data-tool` | `flip` `light` `close` `${tool}` | 103 152 238 |
| `app.js` | `data-plot-index` |  | 511 |
| `app.js` | `data-pen-index` |  | 527 |
| `app.js` | `data-pond-index` |  | 542 |
| `app.js` | `data-slot-index` |  | 558 |
| `ui-farm.js` | `data-plot-index` |  | 34 63 |
| `ui-farm.js` | `data-action` | `plant-plot` `harvest-plot` `fix-plot` `fertilize-plot` `clear-plot` `select-seed` `farm-expand` `upgrade-start` | 38 51 53 55 68 86 104 117 138 139 |
| `ui-farm.js` | `data-index` |  | 38 51 53 55 68 |
| `ui-farm.js` | `data-plot-bar` |  | 67 |
| `ui-farm.js` | `data-plot-time` |  | 67 |
| `ui-farm.js` | `data-seed` |  | 86 |
| `ui-farm.js` | `data-kind` | `plot` `field` | 104 117 |
| `ui-friends.js` | `data-action` | `friend-visit` `friend-remove` `friend-accept` `friend-reject` `steal-plot` `friend-back` `copy-farm-id` `friend-request` | 48 49 51 52 55 84 103 148 154 159 186 |
| `ui-friends.js` | `data-player` |  | 48 49 51 52 55 84 |
| `ui-friends.js` | `data-index` |  | 84 |
| `ui-friends.js` | `data-close-scrim` | `1` | 182 |
| `ui-inn.js` | `data-action` | `serve-dish` `start-batch` `upgrade-start` | 79 140 183 |
| `ui-inn.js` | `data-index` |  | 79 |
| `ui-inn.js` | `data-dish` |  | 79 |
| `ui-inn.js` | `data-slot-index` |  | 100 |
| `ui-inn.js` | `data-eat-bar` |  | 114 |
| `ui-inn.js` | `data-eat-time` |  | 114 |
| `ui-inn.js` | `data-patience-bar` |  | 128 |
| `ui-inn.js` | `data-patience-time` |  | 128 |
| `ui-inn.js` | `data-kind` | `inn` | 183 |
| `ui-modals.js` | `data-action` | `sell-product` `merchant-sell` `filter-bag` `close-modal` | 28 29 52 53 81 95 142 149 |
| `ui-modals.js` | `data-id` |  | 28 29 52 53 |
| `ui-modals.js` | `data-all` | `1` | 29 |
| `ui-modals.js` | `data-count` |  | 53 |
| `ui-modals.js` | `data-filter` |  | 81 |
| `ui-modals.js` | `data-close-scrim` | `1` | 91 138 |
| `ui-modals.js` | `data-nav` | `process` | 101 |
| `ui-overview.js` | `data-action` | `claim-task` `claim-daily` | 100 132 |
| `ui-overview.js` | `data-task` |  | 100 |
| `ui-overview.js` | `data-nav` |  | 139 146 |
| `ui-process.js` | `data-process-head` |  | 43 |
| `ui-process.js` | `data-process-bar` |  | 50 |
| `ui-process.js` | `data-process-time` |  | 51 |
| `ui-process.js` | `data-action` | `process-item` `process-all` | 90 91 92 127 |
| `ui-process.js` | `data-id` |  | 90 91 92 |
| `ui-process.js` | `data-count` | `1` | 90 91 92 |
| `ui-ranch.js` | `data-action` | `farm-expand` `ranch-collect` `ranch-feed` `ranch-clean` `clear-pen` `stock-pond` `pond-harvest` `pond-feed` | 25 46 47 55 65 73 74 80 94 101 113 114 |
| `ui-ranch.js` | `data-kind` |  | 25 |
| `ui-ranch.js` | `data-pen-index` |  | 35 50 |
| `ui-ranch.js` | `data-index` |  | 46 47 55 65 73 74 80 |
| `ui-ranch.js` | `data-pen-bar` |  | 53 |
| `ui-ranch.js` | `data-pen-time` |  | 53 |
| `ui-ranch.js` | `data-pond-index` |  | 62 75 |
| `ui-ranch.js` | `data-pond-bar` |  | 78 |
| `ui-ranch.js` | `data-pond-time` |  | 78 |
| `ui-ranch.js` | `data-animal` |  | 94 |
| `ui-ranch.js` | `data-fry` |  | 101 |
| `home.js` | `data-claim` | `checkin` `relief` | 59 61 |
| `home.js` | `data-instance-id` | `${esc(card.id)}` | 73 |
| `home.js` | `data-home-view` | `draw` | 74 |
| `home.js` | `data-home-symbol` | `${esc(index.code)}` `${esc(item.code)}` | 83 90 |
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
| `reveal.js` | `data-index` | `${index}` | 303 |
| `reveal.js` | `data-fallback` | `${esc(card.fallback)}` | 303 |
| `share-card.js` | `data-send` |  | 61 |
| `share-card.js` | `data-save` |  | 61 |
| `share-card.js` | `data-copy` |  | 61 |
| `share-card.js` | `data-leave` |  | 61 |
| `showcase.js` | `data-open` |  | 68 |
| `update.js` | `data-update` | `later` `now` | 67 73 77 127 |
| `warehouse.js` | `data-star` | `${group}` | 54 |
| `warehouse.js` | `data-pick` | `${key}` | 56 |
| `warehouse.js` | `data-stack` |  | 57 |
| `warehouse.js` | `data-stack-index` | `${index}` | 69 |
| `warehouse.js` | `data-cancel` |  | 133 165 |
| `warehouse.js` | `data-go` |  | 133 165 |
| `warehouse.js` | `data-special` |  | 136 |
| `warehouse.js` | `data-copy` | `${esc(item.instance_id)}` | 158 |
| `browser.mjs` | `data-dir` |  | 26 |
| `sync-farm.mjs` | `data-theme` | `light` | 34 75 |

## JS 中读写的 dataset 键

| 位置 | 所在函数 | 对象 | 键 |
|---|---|---|---|
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):154 | [`document.body.dataset.mode =`](06-design-code.md#u-76a872ecc8) | `document.body` | `mode` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):886 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-72a81395ac) | `button` | `showcaseInstance` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1019 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-bb596350e5) | `button` | `welfare` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1149 | [`refs.navLinks.findIndex(fn) callback`](03-frontend-js.md#u-957d874019) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1153 | [`setView`](03-frontend-js.md#u-eae33a7488) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1859 | [`refs.results.addEventListener('click') …`](03-frontend-js.md#u-72997d5eb5) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1866 | [`refs.results.addEventListener('keydown'…`](03-frontend-js.md#u-ee35e1db5b) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1870 | [`refs.collectionGrid.addEventListener('c…`](03-frontend-js.md#u-15475ba84c) | `form` | `cardKey` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1875 | [`refs.collectionShowcase.addEventListene…`](03-frontend-js.md#u-bfa582ce8a) | `button` | `showcaseAction` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1902 | [`link.addEventListener('click') callback`](03-frontend-js.md#u-6d9f824205) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1973 | [`refs.guideTrack.addEventListener('click…`](03-frontend-js.md#u-879067572b) | `button` | `slideIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1981 | [`refs.noticeList.addEventListener('click…`](03-frontend-js.md#u-ad7cb866dc) | `button` | `noticeIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1987 | [`refs.eventList.addEventListener('click'…`](03-frontend-js.md#u-15b42af848) | `button` | `eventIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2005 | [`refs.poolList.addEventListener('click')…`](03-frontend-js.md#u-6bd82e703d) | `button` | `series` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):21 | [`window.applyFarmTheme`](04-frontend-html.md#u-7fadec9e70) | `document.documentElement` | `theme` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):157 | [`root.querySelectorAll('[data-icon]').fo…`](03-frontend-js.md#u-ab1f982e39) | `el` | `icon` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):195 | [`document.querySelectorAll('.rail-item')…`](03-frontend-js.md#u-bdcd14c077) | `btn` | `nav` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):274 | [`readIndex`](03-frontend-js.md#u-a385441f5e) | `el` | `index` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):344 | [`confirmed`](03-frontend-js.md#u-85b7c64d68) | `el` | `index` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):344 | [`confirmed`](03-frontend-js.md#u-85b7c64d68) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):370 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | `el` | `filter` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):375 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | `el` | `seed` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):380 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | `el` | `fry` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):404 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):407 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):426 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):439 | [`handleAction`](03-frontend-js.md#u-13c2482a86) | `el` | `player` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):466 | [`(anonymous fn)`](03-frontend-js.md#u-e575338f91) | `el` | `id` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):466 | [`(anonymous fn)`](03-frontend-js.md#u-e575338f91) | `el` | `all` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):467 | [`(anonymous fn)`](03-frontend-js.md#u-39b26958d5) | `el` | `id` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):467 | [`(anonymous fn)`](03-frontend-js.md#u-39b26958d5) | `el` | `count` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):467 | [`(anonymous fn)`](03-frontend-js.md#u-39b26958d5) | `el` | `count` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):468 | [`(anonymous fn)`](03-frontend-js.md#u-09daa7a004) | `el` | `id` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):468 | [`(anonymous fn)`](03-frontend-js.md#u-09daa7a004) | `el` | `count` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):478 | [`(anonymous fn)`](03-frontend-js.md#u-28eedc8d8a) | `el` | `kind` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):479 | [`(anonymous fn)`](03-frontend-js.md#u-caf39c2fb3) | `el` | `kind` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):485 | [`(anonymous fn)`](03-frontend-js.md#u-06af8ab3d3) | `el` | `animal` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):491 | [`(anonymous fn)`](03-frontend-js.md#u-f0628e65d6) | `el` | `dish` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):494 | [`(anonymous fn)`](03-frontend-js.md#u-0ea9cf1412) | `el` | `task` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):722 | [`document.addEventListener('click') call…`](03-frontend-js.md#u-1f41626524) | `navEl` | `nav` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):727 | [`document.addEventListener('click') call…`](03-frontend-js.md#u-1f41626524) | `actionEl` | `action` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):131 | [`claim`](03-frontend-js.md#u-82b940600d) | `button` | `claim` |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):124 | [`enter`](03-frontend-js.md#u-7bdc1c20cd) | `root` | `phase` |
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
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):60 | [`ui.phase`](03-frontend-js.md#u-75df314db9) | `root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):101 | [`playBox`](03-frontend-js.md#u-ca4b106b75) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):207 | [`open`](03-frontend-js.md#u-d66a7aa30d) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):244 | [`ui.skip.onclick`](03-frontend-js.md#u-8abd258551) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):300 | [`playWall`](03-frontend-js.md#u-e4d78fa6cd) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):310 | [`playWall`](03-frontend-js.md#u-e4d78fa6cd) | `image` | `fallback` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):381 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-e6fc89ff0d) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):381 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-e6fc89ff0d) | `box` | `index` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):390 | [`grid.addEventListener('pointermove') ca…`](03-frontend-js.md#u-35a70d5662) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):408 | [`ui.skip.onclick`](03-frontend-js.md#u-8de217e561) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):178 | [`root.addEventListener('click') callback`](03-frontend-js.md#u-81bf4d2dd3) | `copy` | `copy` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):183 | [`open`](03-frontend-js.md#u-67118c643a) | `tile` | `stackIndex` |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):191 | [`refs.bar.addEventListener('click') call…`](03-frontend-js.md#u-5c238bb441) | `chip` | `star` |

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
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):63 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):68 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):72 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):77 | button | `button` |  | `fullscreenButton` |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):93 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):97 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):101 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):105 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):109 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):113 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):79 | button | `button` |  | `bootRetry` | 重新加载 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):98 | button | `button` |  | `balanceButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):107 | button | `button` |  | `fullscreenButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):117 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):118 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):119 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):120 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):121 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):141 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):151 | button | `button` |  |  | 去股市 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):159 | button | `button` |  |  | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):169 | button | `button` |  | `noticeMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):179 | button | `button` |  | `eventMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):195 | button | `button` |  | `drawCodexBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):202 | button | `button` |  | `oddsBtn` | 概率 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):203 | button | `button` |  | `autoSellBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):204 | button | `button` |  | `drawWarehouseBtn` | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):207 | button | `button` |  | `singleBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):208 | button | `button` |  | `tenBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):209 | button | `button` |  | `manyBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):218 | button | `button` |  | `drawResultsClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):227 | button | `button` |  | `marketBrief` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):230 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):231 | button | `button` |  |  | 自选 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):232 | button | `button` |  |  | 期货 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):233 | button | `button` |  |  | 股票 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):237 | button | `button` |  |  | 名称 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):239 | button | `button` |  |  | 最新价 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):240 | button | `button` |  |  | 涨跌幅 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):248 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):251 | button | `button` |  | `marketStar` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):257 | button | `button` |  | `marketTicker` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):273 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):274 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):282 | button | `button` |  |  | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):285 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):286 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):290 | button | `button` |  |  | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):291 | button | `button` |  |  | 卖出 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):295 | input | `number` |  | `marketAmount` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):297 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):298 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):299 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):300 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):305 | button | `submit` |  | `marketBuy` | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):309 | button | `button` |  |  | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):310 | button | `button` |  |  | 做空 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):313 | input | `number` |  | `marketMargin` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):315 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):316 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):317 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):318 | button | `button` |  |  | 梭哈 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):325 | input | `number` |  | `marketTp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):326 | input | `number` |  | `marketSl` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):330 | button | `submit` |  | `marketSubmit` | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):338 | button | `button` |  |  | 行情 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):339 | button | `button` |  |  | 持仓 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):340 | button | `button` |  |  | 资讯 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):341 | button | `button` |  |  | 榜单 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):343 | button | `button` |  | `marketRules` | 规则 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):356 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):364 | button | `button` |  | `warehouseTidy` | 整理重复 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):374 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):383 | select |  |  | `collectionIssue` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):393 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):400 | button | `button` |  | `bindButton` | 绑定账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):404 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):405 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):406 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):407 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):408 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):412 | button | `button` |  | `themeToggle` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):416 | button | `button` |  | `meApp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):419 | button | `button` |  | `logoutButton` | 退出账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):420 | button | `button` |  | `deleteGuestButton` | 注销游客账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):430 | button | `button` |  | `modalClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):440 | button | `button` |  | `drawConfirmClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):448 | button | `button` |  | `drawConfirmCancel` | 取消 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):449 | button | `button` |  | `drawConfirmOk` | 确认抽卡 |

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
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):2 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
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
| [`app/server.js`](02-backend.md#f-75230ab44c):8 | `./farm.js` | [`app/farm.js`](02-backend.md#f-91f4013c4d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):19 | `./maintenance.js` | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) |
| [`app/server.js`](02-backend.md#f-75230ab44c):20 | `./market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`app/server.js`](02-backend.md#f-75230ab44c):30 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):31 | `./recycle.js` | [`app/recycle.js`](02-backend.md#f-1979374fe1) |
| [`app/server.js`](02-backend.md#f-75230ab44c):32 | `./release.js` | [`app/release.js`](02-backend.md#f-39429b437c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):33 | `./showcase.js` | [`app/showcase.js`](02-backend.md#f-0bc54b6e4c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):34 | `./auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/server.js`](02-backend.md#f-75230ab44c):47 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/server.js`](02-backend.md#f-75230ab44c):48 | `./stubs.js` | [`app/stubs.js`](02-backend.md#f-1b08db705e) |
| [`app/server.js`](02-backend.md#f-75230ab44c):54 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):55 | `./welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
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
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):12 | `node:fs` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):13 | `node:os` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):14 | `node:path` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):15 | `node:url` | 外部模块 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):16 | `../../tools/browser.mjs` | [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):8 | `import math` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):9 | `import sys` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):10 | `from pathlib import Path` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):12 | `from fontTools.pens.svgPathPen import SVGPathPen` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):13 | `from fontTools.pens.transformPen import TransformPen` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):14 | `from fontTools.ttLib import TTFont` | 外部模块 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):15 | `from fontTools.varLib.instancer import instantiateVariableFont` | 外部模块 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1 | `./card-viewer.js?v=20261229-83` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2 | `./market.js?v=20261229-83` | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):3 | `./home.js?v=20261229-83` | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):4 | `./intro.js?v=20261229-83` | [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):5 | `./guide-content.js?v=20261229-83` | [`public/_v024/minigames/pass/guide-content.js`](03-frontend-js.md#f-68361be4dd) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):6 | `./warehouse.js?v=20261229-83` | [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):7 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):8 | `./draw-stage.js?v=20261229-83` | [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):9 | `./reveal.js?v=20261229-83` | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):10 | `./update.js?v=20261229-83` | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):11 | `./avatar.js?v=20261229-83` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):12 | `./profile-edit.js?v=20261229-83` | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):13 | `./copy.js?v=20261229-83` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):14 | `./motion.js?v=20261229-83` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):15 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):2 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):2 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):3 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):4 | `./card-badge.js?v=20261229-83` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):5 | `./card-face.js?v=20261229-83` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):6 | `./card-words.js?v=20261229-83` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):7 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):8 | `./motion.js?v=20261229-83` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):9 | `./share-card.js?v=20261229-83` | [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):2 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):3 | `./card-badge.js?v=20261229-83` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):4 | `./card-face.js?v=20261229-83` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):3 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):2 | `./intro-shader.js?v=20261229-83` | [`public/_v024/minigames/pass/intro-shader.js`](03-frontend-js.md#f-283414aedd) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):3 | `./motion.js?v=20261229-83` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):4 | `./intro-scene.js?v=20261229-83` | [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):5 | `./intro-title.js?v=20261229-83` | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):8 | `./avatar.js?v=20261229-83` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):9 | `./market-chart.js?v=20261229-83` | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):2 | `./card-badge.js?v=20261229-83` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):3 | `./card-face.js?v=20261229-83` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):4 | `./card-layers.js?v=20261229-83` | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):5 | `./card-words.js?v=20261229-83` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):6 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):7 | `./pass-back.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):8 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489):2 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):2 | `./pass-model.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):3 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):4 | `./pass-glow.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):5 | `./foley.js?v=20261229-83` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):2 | `./card-badge.js?v=20261229-83` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):3 | `./card-words.js?v=20261229-83` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):4 | `./pass-back.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):5 | `./pass-print.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):6 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):7 | `./pass-art.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):8 | `./pass-effects.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):9 | `./pass-letters.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):10 | `./pass-shader.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):11 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):12 | `./pass-wear.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):2 | `./pass-effects.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):4 | `./pass-art.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):5 | `./pass-model.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d):5 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d):6 | `./pass-effects.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):6 | `./avatar.js?v=20261229-83` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):3 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):4 | `./motion.js?v=20261229-83` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):5 | `./foley.js?v=20261229-83` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):6 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):3 | `./copy.js?v=20261229-83` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):1 | `./card-viewer.js?v=20261229-83` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):2 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):3 | `./avatar.js?v=20261229-83` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):4 | `./copy.js?v=20261229-83` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):4 | `./box-art.js?v=20261229-83` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):5 | `./pass-model.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):6 | `./pass-art.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):7 | `./pass-glow.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):8 | `./foley.js?v=20261229-83` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e):2 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):2 | `./warehouse-list.js?v=20261229-83` | [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e) |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):3 | `./pass-traits.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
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
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):11 | `node:fs` | 外部模块 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):12 | `node:path` | 外部模块 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):13 | `node:url` | 外部模块 |

### 外部模块

| 模块 | 使用它的文件 |
|---|---|
| `better-sqlite3` | `app/db.js` `test/account.test.mjs` `test/upgrade.test.mjs` |
| `fastify` | `app/server.js` |
| `from PIL import Image, ImageDraw` | `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `from PIL import Image, ImageFilter` | `design/card3d-all/make-depth.py` |
| `from PIL import Image` | `design/card3d-all/crop-print-sheets.py` `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-figure.py` |
| `from concurrent.futures import ThreadPoolExecutor` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-stars.py` |
| `from fontTools.pens.svgPathPen import SVGPathPen` | `design/icon/make-title.py` |
| `from fontTools.pens.transformPen import TransformPen` | `design/icon/make-title.py` |
| `from fontTools.ttLib import TTFont` | `design/icon/make-title.py` |
| `from fontTools.varLib.instancer import instantiateVariableFont` | `design/icon/make-title.py` |
| `from functools import cache` | `design/card3d-all/make-stars.py` |
| `from pathlib import Path` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` `design/icon/make-title.py` |
| `import argparse` | `design/card3d-all/make-cards.py` |
| `import cv2` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import hashlib` | `design/card3d-all/make-cards.py` |
| `import importlib` | `design/card3d-all/make-cards.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import io` | `design/card3d-all/make-figure.py` |
| `import json, os` | `design/card3d-all/crop-print-sheets.py` |
| `import json` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import math` | `design/icon/make-title.py` |
| `import numpy as np` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import onnxruntime as ort` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` |
| `import os` | `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `import re` | `design/card3d-all/make-cards.py` |
| `import shutil` | `design/card3d-all/make-cards.py` |
| `import subprocess` | `design/card3d-all/make-cards.py` |
| `import sys` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` `design/icon/make-title.py` |
| `import urllib.error` | `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `import urllib.parse` | `design/card3d-all/make-figure.py` |
| `import urllib.request` | `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `node:assert/strict` | `test/account.test.mjs` `test/code-style.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` |
| `node:child_process` | `android/build.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/upgrade.test.mjs` `tools/browser.mjs` `tools/code-style.mjs` `tools/shader-bench.mjs` |
| `node:crypto` | `app/draw.js` `app/farm.js` `app/market-engine.js` `app/password.js` `app/util.js` |
| `node:events` | `test/dev.test.mjs` `test/upgrade.test.mjs` |
| `node:fs` | `android/build.mjs` `app/catalog.js` `app/db.js` `app/dev.js` `app/farm.js` `app/state.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `design/icon/make-icon.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/browser.mjs` `tools/code-style.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:fs/promises` | `app/release.js` |
| `node:http` | `app/dev.js` `test/dev.test.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` |
| `node:net` | `test/dev.test.mjs` |
| `node:os` | `android/build.mjs` `design/icon/make-icon.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` |
| `node:path` | `android/build.mjs` `app/catalog.js` `app/config.js` `app/db.js` `app/dev.js` `app/release.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `design/icon/make-icon.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/code-style.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:test` | `test/account.test.mjs` `test/code-style.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/recycle.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` |
| `node:url` | `android/build.mjs` `app/config.js` `app/db.js` `app/dev.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `design/icon/make-icon.mjs` `test/code-style.test.mjs` `test/farm-engine.test.mjs` `tools/code-style.mjs` `tools/make-thumbs.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:util` | `app/password.js` |
| `node:vm` | `app/farm.js` |
| `playwright` | `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` |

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
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):9 | `<link href>` | `../favicon.svg?v=20261229-83` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):28 | `<link href>` | `css/base.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):29 | `<link href>` | `css/overview.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/overview.css`](05-frontend-css.md#f-69fe19e06c) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):30 | `<link href>` | `css/farm.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/farm.css`](05-frontend-css.md#f-95ce087537) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):31 | `<link href>` | `css/ranch.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/ranch.css`](05-frontend-css.md#f-61f80bc776) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):32 | `<link href>` | `css/inn.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/inn.css`](05-frontend-css.md#f-8123613e2f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):33 | `<link href>` | `css/overlays.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/overlays.css`](05-frontend-css.md#f-0c27bd146c) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):34 | `<link href>` | `css/friends.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/friends.css`](05-frontend-css.md#f-9344542fe9) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):35 | `<link href>` | `css/process.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/process.css`](05-frontend-css.md#f-907c28e674) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):36 | `<link href>` | `css/responsive.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/responsive.css`](05-frontend-css.md#f-ea88775ab2) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):37 | `<link href>` | `css/farm-compact.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):38 | `<link href>` | `css/ui-refresh.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):39 | `<link href>` | `css/light.css?v=20261229-83` | [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):43 | `<a href>` | `../` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):44 | `<img src>` | `../favicon.svg?v=20261229-83` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):80 | `<a href>` | `../` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):132 | `<script src>` | `js/data.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):133 | `<script src>` | `js/engine-state.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):134 | `<script src>` | `js/engine-farm.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):135 | `<script src>` | `js/engine-ranch.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):136 | `<script src>` | `js/engine-pond.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):137 | `<script src>` | `js/engine-inn.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):138 | `<script src>` | `js/art-icons.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):139 | `<script src>` | `js/art-creatures.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/art-creatures.js`](03-frontend-js.md#f-d89bc04ea5) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):140 | `<script src>` | `js/art-assets.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):141 | `<script src>` | `js/art-hero.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/art-hero.js`](03-frontend-js.md#f-e5b5065e44) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):142 | `<script src>` | `js/art-inn.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/art-inn.js`](03-frontend-js.md#f-a4d88b093b) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):143 | `<script src>` | `js/ui-shared.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):144 | `<script src>` | `js/ui-overview.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):145 | `<script src>` | `js/ui-farm.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):146 | `<script src>` | `js/ui-ranch.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):147 | `<script src>` | `js/ui-process.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):148 | `<script src>` | `js/ui-inn.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):149 | `<script src>` | `js/ui-modals.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):150 | `<script src>` | `js/ui-friends.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):151 | `<script src>` | `js/app.js?v=20261229-83` | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):9 | `<link href>` | `./favicon.svg?v=20261229-83` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):10 | `<link href>` | `./icon-180.png?v=20261229-83` | [`public/_v024/minigames/pass/icon-180.png`](12-assets-list.md#f-3a7188fc90) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):11 | `<link href>` | `./manifest.webmanifest?v=20261229-83` | [`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):12 | `<link href>` | `./style.css?v=20261229-83` | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):13 | `<link href>` | `./market.css?v=20261229-83` | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):14 | `<link href>` | `./ui.css?v=20261229-83` | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):15 | `<link href>` | `./draw.css?v=20261229-83` | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):16 | `<link href>` | `./warehouse.css?v=20261229-83` | [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):17 | `<link href>` | `./reveal.css?v=20261229-83` | [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):18 | `<link href>` | `./card-viewer.css?v=20261229-83` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):19 | `<link href>` | `./intro.css?v=20261229-83` | [`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):20 | `<link href>` | `./emblem.svg?v=20261229-83` | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):76 | `<img src>` | `./favicon.svg?v=20261229-83` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):88 | `<img src>` | `./favicon.svg?v=20261229-83` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):117 | `<use href>` | `#i-home` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):118 | `<use href>` | `#i-draw` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):119 | `<use href>` | `#i-farm` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):120 | `<use href>` | `#i-market` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):121 | `<use href>` | `#i-me` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):202 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):203 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):204 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):396 | `<use href>` | `#i-edit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):404 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):404 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):405 | `<use href>` | `#i-book` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):405 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):406 | `<use href>` | `#i-gift` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):406 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):407 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):407 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):408 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):408 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):411 | `<use href>` | `#i-moon` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):416 | `<use href>` | `#i-download` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):416 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):419 | `<use href>` | `#i-exit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):458 | `<script src>` | `./app.js?v=20261229-83` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):9 | `<link href>` | `./favicon.svg?v=20261229-83` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):10 | `<link href>` | `./showcase.css?v=20261229-83` | [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):11 | `<link href>` | `./card-viewer.css?v=20261229-83` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<img src>` | `./favicon.svg?v=20261229-83` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):17 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):23 | `<script src>` | `./showcase.js?v=20261229-83` | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):6 | `<base href>` | `/site/` | **仓库内不存在** |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):8 | `<link href>` | `./ui.css` | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):6 | `<base href>` | `/new/` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):2 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):3 | `url() in src` | `./fonts/print-latin.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):4 | `url() in src` | `./fonts/print-sc.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):5 | `url() in src` | `./fonts/print-narrow.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):7 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):13 | `url() in src` | `./fonts/print-latin.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):19 | `url() in src` | `./fonts/print-sc.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):25 | `url() in src` | `./fonts/print-narrow.woff2?v=20261229-83` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):374 | `url() in background` | `./emblem.svg?v=20261229-83` | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) |

### JS 字符串中出现的文件路径

| 位置 | 字符串 | 解析到 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):56 | `res.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):57 | `gen.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):60 | `res.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):60 | `gen.zip` | 运行时路径 / 仓库内不存在 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):79 | `release.json` | 运行时路径 / 仓库内不存在 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):8 | `card-assets.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):20 | `seed-state.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):21 | `catalog.json` | 运行时路径 / 仓库内不存在 |
| [`app/config.js`](02-backend.md#f-ac5176d362):22 | `ark-game.sqlite` | 运行时路径 / 仓库内不存在 |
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
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):124 | `favicon.svg` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):125 | `emblem.svg` | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):903 | `./showcase.html` | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):11 | `./pass-inspect.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):11 | `./pass-art.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):35 | `./unbox.js?v=20261229-83` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):19 | `ingredients/nuomi.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):20 | `ingredients/tomato.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):21 | `ingredients/cane.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):22 | `ingredients/corn.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):23 | `ingredients/potato.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):24 | `ingredients/gourd.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):25 | `ingredients/chili.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):26 | `ingredients/rice.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):27 | `ingredients/ginseng.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):28 | `ingredients/egg.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):29 | `ingredients/milk.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):30 | `ingredients/wool.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):31 | `ingredients/honey.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):32 | `ingredients/scale.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):33 | `ingredients/pearl.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):37 | `dishes/nuomilianggao.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):38 | `dishes/cornjuice.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):39 | `dishes/canejuice.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):40 | `dishes/fanqiechaodan.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):41 | `dishes/hongjiaotudou.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):42 | `dishes/xiangjianlinrou.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):43 | `dishes/shouganmian.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):44 | `dishes/shouzhuafan.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):45 | `dishes/linroushuijiao.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):46 | `dishes/suanlatang.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):47 | `dishes/baiguawanzi.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):48 | `dishes/zhenzhulianggao.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):52 | `creatures/hen.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):53 | `creatures/cow.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):54 | `creatures/sheep.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):55 | `creatures/bee.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):56 | `creatures/carp.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):57 | `creatures/perch.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f):58 | `creatures/koi.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):663 | `./assets/customers/yifeng.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):669 | `./assets/customers/peilika.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92):675 | `./assets/customers/laiwanting.webp` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):15 | `./unbox.js?v=20261229-83` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):338 | `./pass-still.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):81 | `./pass-still.js?v=20261229-83` | [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):63 | `app.js` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):12 | `test.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):15 | `../app/auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):16 | `../app/db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):17 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):18 | `../app/draw.js` | [`app/draw.js`](02-backend.md#f-4d730287a9) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):19 | `../app/market.js` | [`app/market.js`](02-backend.md#f-e2b32bc91f) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):20 | `../app/profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):21 | `../app/welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):22 | `./seeded.mjs` | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):264 | `old.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c):265 | `../sql/sqlite-schema.sql` | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):11 | `a.js` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):24 | `app/dev.js` | [`app/dev.js`](02-backend.md#f-533c6ec596) |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):25 | `dev.sqlite` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):85 | `/../package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):85 | `/%2e%2e/package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):85 | `/..%5cpackage.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):85 | `/_v024/../../package.json` | 运行时路径 / 仓库内不存在 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):85 | `//package.json` | 外部地址 |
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
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):34 | `tools/make-thumbs.html` | [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a) |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):12 | `/old/vendor/three.module.min.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):13 | `/new/vendor/three.module.min.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):16 | `/old/pass-model.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):17 | `/new/pass-model.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):42 | `tools/shader-bench.html` | [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8) |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):44 | `.js` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):27 | `farm-catalog.json` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):107 | `index.html` | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):107 | `light.css` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):108 | `base.css` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):117 | `data.js` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):121 | `light.css` | 运行时路径 / 仓库内不存在 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):115 | `data:image/svg+xml,`（html-in-js:src） | 外部地址 |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):799 | `../`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):17 | `#inBig`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):17 | `#inBig`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):34 | `./api/app_download`（html-in-js:href） | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):57 | `./emblem.svg?v=20261229-83`（html-in-js:src） | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):214 | `./emblem.svg?v=20261229-83`（html-in-js:src） | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) |

### JS 中拼接的路径模板

| 位置 | 模板 | 命中的仓库文件数 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):62 | `src/app/arkpass/${name}` | — |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):63 | `classes/app/arkpass/${name}` | — |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):78 | `./media/thumbs/${operator.id}_${stage}.webp` | 1062 |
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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):294 | `./api/${path}` | — |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):375 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047):16 | `./api/avatar/${avatar}` | — |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):611 | `url("${ctx.canvas.toDataURL('image/png')}")` | — |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):139 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):229 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):13 | `./media/card-art/${id}_1.webp` | 407 |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):13 | `./media/card-depth/${id}_1.webp` | 135 |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):13 | `./media/card-art/${id}_2.webp` | 377 |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):44 | `./api/public_showcase/${encodeURIComponent(player)}` | — |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):89 | `./media/cards/${card.id}.jpg` | 407 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):56 | `${HOME}media/thumbs/char_002_amiya_1.webp?v=7` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):67 | `${HOME}farm/${url}` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):68 | `${HOME}farm/assets/customers/yifeng.webp` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):73 | `${HOME}api/catalog` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):76 | `${HOME}api/${name}` | — |
| [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9):40 | `http://127.0.0.1:${port}/json/list` | — |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):22 | `${card.id}_${card.stage}.webp` | 0 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):47 | `./media/cards/${card.id}.jpg` | 407 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):58 | `http://127.0.0.1:${server.address().port}/thumbs` | — |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):20 | `/${side}/pass-art.js` | 0 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):44 | `${base}:${site}/${file}` | — |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):63 | `http://127.0.0.1:${server.address().port}/bench` | — |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):78 | `${name}-${view}-${side}.png` | 1 |

### 文本中提到的其它文件

| 位置 | 提到 | 匹配方式 |
|---|---|---|
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):12 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):49 | [`app/auth.js`](02-backend.md#f-e8a50a699f) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):49 | [`app/db.js`](02-backend.md#f-c18ecdc614) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):49 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):50 | [`app/state.js`](02-backend.md#f-607e749407) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):51 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):53 | [`app/farm.js`](02-backend.md#f-91f4013c4d) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):54 | [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):55 | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):56 | [`app/release.js`](02-backend.md#f-39429b437c) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):67 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):68 | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):69 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):69 | [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):88 | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):91 | [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):104 | [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):110 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):111 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):112 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):112 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):112 | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):143 | [`app/market-engine.js`](02-backend.md#f-f47d7fe5fa) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):162 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):165 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):173 | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):182 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):207 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):215 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):216 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):217 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):218 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):219 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):220 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):221 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):227 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):228 | [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):231 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):232 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):237 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):237 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):242 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):242 | [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):248 | [`design/card3d-all/README.md`](07-design-data.md#f-f173d66589) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):253 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):256 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):257 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):265 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):266 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):268 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):270 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):270 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):270 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):270 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):270 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):274 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):281 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`README.md`](10-deploy-meta.md#f-8ec9a00bfd):283 | [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | 完整路径 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):36 | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 文件名 |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):58 | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 文件名 |
| [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0):2 | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 完整路径 |
| [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a):2 | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 完整路径 |
| [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1):2 | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 完整路径 |
| [`android/res/drawable/splash_icon.xml`](10-deploy-meta.md#f-3aa1ee5a2c):2 | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 完整路径 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):21 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):30 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 文件名 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):45 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`app/config.js`](02-backend.md#f-ac5176d362):20 | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | 文件名 |
| [`app/config.js`](02-backend.md#f-ac5176d362):21 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 文件名 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):8 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 文件名 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):3 | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 完整路径 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):54 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 文件名 |
| [`app/release.js`](02-backend.md#f-39429b437c):2 | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 完整路径 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):36 | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | 完整路径 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):53 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):54 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
| [`deploy/bootstrap.sh`](10-deploy-meta.md#f-f6fa93b13c):58 | [`deploy/ark-game.service`](10-deploy-meta.md#f-d0262d13f3) | 文件名 |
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
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):7 | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):7 | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):9 | [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):9 | [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):9 | [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):9 | [`android/res/drawable/splash_icon.xml`](10-deploy-meta.md#f-3aa1ee5a2c) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):107 | [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):108 | [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):109 | [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):110 | [`android/res/drawable/splash_icon.xml`](10-deploy-meta.md#f-3aa1ee5a2c) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):124 | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) | 文件名 |
| [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3):125 | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) | 文件名 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):1 | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) | 完整路径 |
| [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a):17 | [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):10 | [`app/server.js`](02-backend.md#f-75230ab44c) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):11 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):12 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):353 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):369 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):447 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):562 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):773 | [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a) | 文件名 |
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
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):17 | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | 文件名 |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):4 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):18 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):1 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):2 | [`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):78 | [`public/_v024/minigames/pass/farm/css/overview.css`](05-frontend-css.md#f-69fe19e06c) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):126 | [`public/_v024/minigames/pass/farm/css/farm.css`](05-frontend-css.md#f-95ce087537) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):161 | [`public/_v024/minigames/pass/farm/css/ranch.css`](05-frontend-css.md#f-61f80bc776) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):193 | [`public/_v024/minigames/pass/farm/css/inn.css`](05-frontend-css.md#f-8123613e2f) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):228 | [`public/_v024/minigames/pass/farm/css/overlays.css`](05-frontend-css.md#f-0c27bd146c) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):270 | [`public/_v024/minigames/pass/farm/css/friends.css`](05-frontend-css.md#f-9344542fe9) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):284 | [`public/_v024/minigames/pass/farm/css/process.css`](05-frontend-css.md#f-907c28e674) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):322 | [`public/_v024/minigames/pass/farm/css/responsive.css`](05-frontend-css.md#f-ea88775ab2) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):326 | [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022):327 | [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d):6 | [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) | 文件名 |
| [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d):9 | [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):2 | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):3 | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):4 | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) | 文件名 |
| [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82):5 | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) | 文件名 |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):1 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):24 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/intro-scene.js`](03-frontend-js.md#f-56d0e63707):1 | [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658) | 文件名 |
| [`public/_v024/minigames/pass/intro-title.js`](03-frontend-js.md#f-918bd933d6):1 | [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a) | 完整路径 |
| [`public/_v024/minigames/pass/intro.css`](05-frontend-css.md#f-5b7147c47b):2 | [`public/_v024/minigames/pass/intro-shader.js`](03-frontend-js.md#f-283414aedd) | 文件名 |
| [`public/_v024/minigames/pass/intro.js`](03-frontend-js.md#f-6cf7f00658):2 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):2 | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | 文件名 |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):1 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`public/_v024/minigames/pass/pass-back.js`](03-frontend-js.md#f-0591177489):1 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):1 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):2 | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):199 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):1 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):1 | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):110 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):1 | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):3 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
| [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f):53 | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):1 | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):1 | [`public/_v024/minigames/pass/pass-print.js`](03-frontend-js.md#f-435d179a9f) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):9 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):16 | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):55 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`public/_v024/minigames/pass/pass-still.js`](03-frontend-js.md#f-4f54f8f418):1 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e):3 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e):8 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e):23 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 文件名 |
| [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea):99 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):2 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):9 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):1 | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):2 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):86 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):136 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):19 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):57 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):59 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):63 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e):76 | [`app/recycle.js`](02-backend.md#f-1979374fe1) | 完整路径 |
| [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787):1 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 文件名 |
| [`public/_v024/minigames/pass/warehouse.css`](05-frontend-css.md#f-d4eac4d787):1 | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | 文件名 |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):1 | [`public/_v024/minigames/pass/warehouse-list.js`](03-frontend-js.md#f-41660e9e2e) | 文件名 |
| [`public/_v024/minigames/pass/warehouse.js`](03-frontend-js.md#f-78ef9aa21a):28 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):3 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/001_init.sql`](09-sql.md#f-1bf4e21b16) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/002_draw.sql`](09-sql.md#f-8398799e54) | 文件名 |
| [`sql/README.md`](09-sql.md#f-fca6a46d45):6 | [`sql/003_device_guest.sql`](09-sql.md#f-e04b197218) | 文件名 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):2 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):24 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):3 | [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507) | 文件名 |
| [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11):39 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507):3 | [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11) | 文件名 |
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
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):47 | [`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):48 | [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):49 | [`public/_v024/minigames/pass/farm/css/farm.css`](05-frontend-css.md#f-95ce087537) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):50 | [`public/_v024/minigames/pass/farm/css/friends.css`](05-frontend-css.md#f-9344542fe9) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):51 | [`public/_v024/minigames/pass/farm/css/inn.css`](05-frontend-css.md#f-8123613e2f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):52 | [`public/_v024/minigames/pass/farm/css/overlays.css`](05-frontend-css.md#f-0c27bd146c) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):53 | [`public/_v024/minigames/pass/farm/css/overview.css`](05-frontend-css.md#f-69fe19e06c) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):54 | [`public/_v024/minigames/pass/farm/css/process.css`](05-frontend-css.md#f-907c28e674) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):55 | [`public/_v024/minigames/pass/farm/css/ranch.css`](05-frontend-css.md#f-61f80bc776) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):56 | [`public/_v024/minigames/pass/farm/css/responsive.css`](05-frontend-css.md#f-ea88775ab2) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):57 | [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):58 | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):59 | [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):60 | [`public/_v024/minigames/pass/farm/js/art-creatures.js`](03-frontend-js.md#f-d89bc04ea5) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):61 | [`public/_v024/minigames/pass/farm/js/art-hero.js`](03-frontend-js.md#f-e5b5065e44) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):62 | [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):63 | [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):64 | [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):65 | [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):66 | [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):67 | [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):68 | [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):69 | [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):70 | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):71 | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):72 | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):73 | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):74 | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):75 | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):76 | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):77 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):78 | [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):79 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):80 | [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):81 | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):82 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):83 | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):84 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):85 | [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):86 | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):87 | [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):88 | [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):89 | [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):90 | [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):91 | [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):92 | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):93 | [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):94 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):4 | [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):6 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):23 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):25 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a):12 | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 完整路径 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):4 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43):34 | [`tools/make-thumbs.html`](10-deploy-meta.md#f-a48917567a) | 完整路径 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):10 | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 完整路径 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):19 | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) | 文件名 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):19 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):42 | [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8) | 完整路径 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):6 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 完整路径 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):26 | [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92) | 文件名 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):27 | [`data/farm-catalog.json`](08-data.md#f-06002241b1) | 文件名 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):107 | [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022) | 文件名 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):108 | [`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda) | 文件名 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):117 | [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92) | 文件名 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):121 | [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022) | 文件名 |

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
| `public/_v024/minigames/pass/manifest.webmanifest` | `$.icons[].src` | 4 | 4 | 4 | 0 | 0 | 0 |
| `design/card3d-all/manifest.csv` | `列 filename` | 784 | 0 | 0 | 784（在 `public/_v024/minigames/pass/media/card-faces`） | 0 | 0 |
| `design/card3d-all/manifest.csv` | `列 art` | 784 | 0 | 0 | 0 | 784（`ark.rainfall.asia`） | 0 |

## 出现的外部域名

| 域名 | 文件 | 次数 | 首次出现 | 示例 |
|---|---|---|---|---|
| `127.0.0.1` | [`app/dev.js`](02-backend.md#f-533c6ec596) | 1 | L93 | `http://127.0.0.1:${web.address(` |
| `127.0.0.1` | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 2 | L25 | `http://127.0.0.1:3010/api/;` |
| `127.0.0.1` | [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e) | 1 | L6 | `http://127.0.0.1:3010` |
| `127.0.0.1` | [`design/card3d-all/resolve-art.mjs`](06-design-code.md#f-4a03fda990) | 1 | L8 | `http://127.0.0.1/_v024/minigames/pass` |
| `127.0.0.1` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 3 | L125 | `` http://127.0.0.1:8080/`，点游客进入就能玩。第一次启动要先生成一周的行情，约十几秒。存档在 `` |
| `127.0.0.1` | [`tools/browser.mjs`](10-deploy-meta.md#f-82ba74ceb9) | 1 | L40 | `` http://127.0.0.1:${port}/json/list` `` |
| `127.0.0.1` | [`tools/make-thumbs.mjs`](10-deploy-meta.md#f-b48060cc43) | 1 | L58 | `http://127.0.0.1:${server.address(` |
| `127.0.0.1` | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 1 | L63 | `http://127.0.0.1:${server.address(` |
| `api.frankfurter.dev` | [`app/config.js`](02-backend.md#f-ac5176d362) | 1 | L35 | `https://api.frankfurter.dev` |
| `api.frankfurter.dev` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L150 | `` https://api.frankfurter.dev` `` |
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
| `example.com` | [`android/build.mjs`](10-deploy-meta.md#f-d790f97635) | 1 | L3 | `https://example.com/_v024/minigames/pass/` |
| `feross.org` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 6 | L250 | `https://feross.org/support` |
| `fonts.google.com` | [`design/icon/make-title.py`](06-design-code.md#f-228b098c1a) | 1 | L5 | `https://fonts.google.com/noto/specimen/Noto+Sans+SC` |
| `frankfurter.dev` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L149 | `https://frankfurter.dev/` |
| `github.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 27 | L25 | `https://github.com/sponsors/fastify` |
| `github.com` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L2 | `https://github.com/Outfitio/Outfit-Fonts` |
| `github.com` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 1 | L81 | `https://github.com/zerogzy/ark-pass-game.git` |
| `huggingface.co` | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 1 | L49 | `https://huggingface.co` |
| `huggingface.co` | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 1 | L8 | `https://huggingface.co/skytnt/anime-seg` |
| `huggingface.co` | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 1 | L5 | `https://huggingface.co/onnx-community/depth-anything-v2-small` |
| `huggingface.co` | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 1 | L5 | `https://huggingface.co/onnx-community/sam2.1-hiera-large-ONNX` |
| `huggingface.co` | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 1 | L5 | `https://huggingface.co/skytnt/anime-seg` |
| `opencollective.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 18 | L29 | `https://opencollective.com/fastify` |
| `raw.githubusercontent.com` | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 1 | L29 | `https://raw.githubusercontent.com/yuanyan3060/ArknightsGameResource/main/skin` |
| `registry.npmjs.org` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 85 | L20 | `https://registry.npmjs.org/@fastify/ajv-compiler/-/ajv-compiler-4.0.9.tgz` |
| `schemas.android.com` | [`android/AndroidManifest.xml`](10-deploy-meta.md#f-b6e80bbb65) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | 1 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a) | 1 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1) | 1 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/splash_icon.xml`](10-deploy-meta.md#f-3aa1ee5a2c) | 1 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/splash.xml`](10-deploy-meta.md#f-0fd546d69a) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 1 | L90 | `http://schemas.android.com/apk/res/android` |
| `scripts.sil.org` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L13 | `http://scripts.sil.org/OFL` |
| `www.adobe.com` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L4 | `http://www.adobe.com/` |
| `www.patreon.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 6 | L246 | `https://www.patreon.com/feross` |
| `www.w3.org` | [`design/icon/make-icon.mjs`](06-design-code.md#f-2cafe55db3) | 1 | L81 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/emblem.svg`](04-frontend-html.md#f-19b1035925) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) | 1 | L1 | `http://www.w3.org/2000/svg` |
| `www.w3.org` | [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | 1 | L6 | `http://www.w3.org/1999/xhtml` |
| `your-domain.example` | [`README.md`](10-deploy-meta.md#f-8ec9a00bfd) | 2 | L97 | `http://your-domain.example/_v024/minigames/pass/` |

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

## 没有被其它文件引用的非图片文件

指仓库内没有任何 import / 资源引用 / 文本提及指向它。入口文件、说明文档、手动运行的脚本出现在这里是正常的。

- [`.env.example`](10-deploy-meta.md#f-d4dae00d11)
- [`.gitignore`](10-deploy-meta.md#f-a5cc2925ca)
- [`CLAUDE.md`](10-deploy-meta.md#f-2d5d10cfc5)
- [`NOTICE.md`](10-deploy-meta.md#f-392074a183)
- [`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- [`android/res/drawable/splash.xml`](10-deploy-meta.md#f-0fd546d69a)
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
- [`package-lock.json`](10-deploy-meta.md#f-fa288d1472)
- [`package.json`](10-deploy-meta.md#f-7030d0b2f7)
- [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149)
- [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82)
- [`public/_v024/minigames/pass/vendor/three.LICENSE.txt`](04-frontend-html.md#f-fceed44257)
- [`sql/README.md`](09-sql.md#f-fca6a46d45)
- [`test/market-engine.test.mjs`](10-deploy-meta.md#f-ee7c61ab26)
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

