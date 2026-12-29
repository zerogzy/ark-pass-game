# 交叉引用

按主题汇总的机械提取结果：每一行都带源码位置。

[← 返回索引首页](README.md)

## HTTP 路由

| 方法 | 路径 | 定义位置 | 处理中调用 | 前端调用点 |
|---|---|---|---|---|
| GET | `/healthz` | [`app/server.js`](02-backend.md#f-75230ab44c):92 | — | — |
| POST | `/api/state` | [`app/server.js`](02-backend.md#f-75230ab44c):97 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`stateForSession`](02-backend.md#u-f1bf4c71fc) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1372（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1595（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1823（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1839（api()） |
| POST | `/api/guest` | [`app/server.js`](02-backend.md#f-75230ab44c):102 | [`checkRate`](02-backend.md#u-53478323f0) [`createGuest`](02-backend.md#u-ac08392931) [`setSessionCookie`](02-backend.md#u-2212628467) [`parseState`](02-backend.md#u-dd31a95096) [`publicState`](02-backend.md#u-081bed2479) [`applyDynamicState`](02-backend.md#u-7b55c6c3a8) [`nowSec`](02-backend.md#u-7ef54d3d0b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1475（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1498（api()） |
| POST | `/api/profile` | [`app/server.js`](02-backend.md#f-75230ab44c):115 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`saveProfile`](02-backend.md#u-065404bd39) | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):154（api()） |
| GET | `/api/avatar/:token` | [`app/server.js`](02-backend.md#f-75230ab44c):120 | [`sendAvatar`](02-backend.md#u-9b393dffc5) | — |
| POST | `/api/quotes` | [`app/server.js`](02-backend.md#f-75230ab44c):125 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) [`quoteKeysForSeries`](02-backend.md#u-5a298ca57c) [`nowSec`](02-backend.md#u-7ef54d3d0b) | — |
| GET | `/api/catalog` | [`app/server.js`](02-backend.md#f-75230ab44c):138 | [`getCatalogPayload`](02-backend.md#u-07c75f3369) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):455（fetch()） |
| GET | `/api/app_release` | [`app/server.js`](02-backend.md#f-75230ab44c):141 | [`releaseInfo`](02-backend.md#u-7ba1f01cee) | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):51（fetch()） |
| GET | `/api/app_download` | [`app/server.js`](02-backend.md#f-75230ab44c):142 | [`sendApk`](02-backend.md#u-94f33186a7) | — |
| POST | `/api/draw` | [`app/server.js`](02-backend.md#f-75230ab44c):144 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`draw`](02-backend.md#u-60fb0d6947) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1616（api()） |
| POST | `/api/set_auto_sell` | [`app/server.js`](02-backend.md#f-75230ab44c):149 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setAutoSell`](02-backend.md#u-634cd9b72e) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1734（api()） |
| POST | `/api/showcase` | [`app/server.js`](02-backend.md#f-75230ab44c):154 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`setShowcase`](02-backend.md#u-5671114a8e) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1021（api()） |
| GET | `/api/public_showcase/:player` | [`app/server.js`](02-backend.md#f-75230ab44c):159 | [`getPublicShowcase`](02-backend.md#u-c7826a4e30) | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):43（fetch()） |
| POST | `/api/market_snapshot` | [`app/server.js`](02-backend.md#f-75230ab44c):162 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketSnapshot`](02-backend.md#u-ec307bbbea) | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):110（api()）<br>[`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):539（api()） |
| POST | `/api/market_open` | [`app/server.js`](02-backend.md#f-75230ab44c):167 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`openPosition`](02-backend.md#u-d351da34b9) | — |
| POST | `/api/market_spot` | [`app/server.js`](02-backend.md#f-75230ab44c):174 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`tradeSpot`](02-backend.md#u-fcb62c32c2) | — |
| POST | `/api/market_close` | [`app/server.js`](02-backend.md#f-75230ab44c):180 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`closePosition`](02-backend.md#u-f2f544da16) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):696（api()） |
| POST | `/api/market_protect` | [`app/server.js`](02-backend.md#f-75230ab44c):185 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`checkRate`](02-backend.md#u-53478323f0) [`protectPosition`](02-backend.md#u-96cafb58a8) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):718（api()） |
| POST | `/api/market_rank` | [`app/server.js`](02-backend.md#f-75230ab44c):191 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`marketRank`](02-backend.md#u-68c256220a) | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):567（api()） |
| POST | `/api/farm/state` | [`app/server.js`](02-backend.md#f-75230ab44c):202 | [`farmCall`](02-backend.md#u-77241b3126) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):279（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):614（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):777（api()） |
| POST | `/api/farm/action` | [`app/server.js`](02-backend.md#f-75230ab44c):203 | [`farmCall`](02-backend.md#u-77241b3126) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):323（api()） |
| POST | `/api/farm/social` | [`app/server.js`](02-backend.md#f-75230ab44c):204 | [`farmCall`](02-backend.md#u-77241b3126) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):291（api()） |
| POST | `/api/farm/friend/request` | [`app/server.js`](02-backend.md#f-75230ab44c):205 | [`farmCall`](02-backend.md#u-77241b3126) | — |
| POST | `/api/farm/friend/respond` | [`app/server.js`](02-backend.md#f-75230ab44c):206 | [`farmCall`](02-backend.md#u-77241b3126) | — |
| POST | `/api/farm/friend/remove` | [`app/server.js`](02-backend.md#f-75230ab44c):207 | [`farmCall`](02-backend.md#u-77241b3126) | — |
| POST | `/api/farm/visit` | [`app/server.js`](02-backend.md#f-75230ab44c):208 | [`farmCall`](02-backend.md#u-77241b3126) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):429（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):453（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):632（api()）<br>[`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):787（api()） |
| POST | `/api/farm/steal` | [`app/server.js`](02-backend.md#f-75230ab44c):209 | [`farmCall`](02-backend.md#u-77241b3126) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):445（api()） |
| POST | `/api/farm/inbox/read` | [`app/server.js`](02-backend.md#f-75230ab44c):210 | [`farmCall`](02-backend.md#u-77241b3126) | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):302（api()） |
| POST | `/api/welfare` | [`app/server.js`](02-backend.md#f-75230ab44c):213 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`welfareStatus`](02-backend.md#u-1a04e2d46b) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1166（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):99（api()） |
| POST | `/api/welfare_checkin` | [`app/server.js`](02-backend.md#f-75230ab44c):218 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimCheckin`](02-backend.md#u-57bf8f416d) | — |
| POST | `/api/welfare_relief` | [`app/server.js`](02-backend.md#f-75230ab44c):223 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`claimRelief`](02-backend.md#u-4ee4f4afe7) | — |
| POST | `/api/session` | [`app/server.js`](02-backend.md#f-75230ab44c):231 | [`getSessionDetailed`](02-backend.md#u-3f4e269678) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) [`checkPlayerHeader`](02-backend.md#u-16cbbbcbb3) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2307（api()） |
| POST | `/api/login` | [`app/server.js`](02-backend.md#f-75230ab44c):249 | [`checkRate`](02-backend.md#u-53478323f0) [`login`](02-backend.md#u-f53ca726ec) [`setSessionCookie`](02-backend.md#u-2212628467) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1472（api()） |
| POST | `/api/register` | [`app/server.js`](02-backend.md#f-75230ab44c):257 | [`checkRate`](02-backend.md#u-53478323f0) [`requireSession`](02-backend.md#u-c8483a0a2f) [`registerAccount`](02-backend.md#u-effdcde5fb) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1477（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1822（api()） |
| POST | `/api/delete_guest` | [`app/server.js`](02-backend.md#f-75230ab44c):264 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`deleteGuestAccount`](02-backend.md#u-e75bc83637) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1540（api()） |
| POST | `/api/logout` | [`app/server.js`](02-backend.md#f-75230ab44c):271 | [`logout`](02-backend.md#u-431889965b) [`clearSessionCookie`](02-backend.md#u-74a0ec9646) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1563（api()） |
| POST | `/api/reset_password` | [`app/server.js`](02-backend.md#f-75230ab44c):277 | [`checkRate`](02-backend.md#u-53478323f0) [`resetPassword`](02-backend.md#u-a4d1f9b498) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1432（api()） |
| POST | `/api/broadcasts` | [`app/server.js`](02-backend.md#f-75230ab44c):285 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`broadcastsResponse`](02-backend.md#u-b79418cefd) | — |
| POST | `/api/system_stock` | [`app/server.js`](02-backend.md#f-75230ab44c):290 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`systemStockResponse`](02-backend.md#u-343a7e7631) | — |
| POST | `/api/app_portfolio_pulse` | [`app/server.js`](02-backend.md#f-75230ab44c):295 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`portfolioPulseResponse`](02-backend.md#u-323449d142) | — |
| POST | `/api/serial_lookup` | [`app/server.js`](02-backend.md#f-75230ab44c):300 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`serialLookupResponse`](02-backend.md#u-15c6cc2fa5) | — |
| POST | `/api/lungmen` | [`app/server.js`](02-backend.md#f-75230ab44c):307 | [`requireSession`](02-backend.md#u-c8483a0a2f) [`HttpError`](02-backend.md#u-3d8d4af116) | — |
| POST | `/api/:action` | [`app/server.js`](02-backend.md#f-75230ab44c):317 | [`HttpError`](02-backend.md#u-3d8d4af116) | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1148（api()）<br>[`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):131（api()）<br>[`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):423（fetch()） |

> 运行时实际注册的路由表与上表逐条一致（见 [完整性证据](EVIDENCE.md) 的 C3）。GET 路由另由 Fastify 自动补出同路径的 HEAD。

## 前端发起的请求

| 位置 | 所在函数 | 方式 | 请求 | 命中的路由 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1021 | [`saveShowcase`](03-frontend-js.md#u-aeec287430) | api() | `showcase` | `POST /api/showcase` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1148 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-4c155adb9d) | api() | `welfare_${button.dataset.welfare}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1166 | [`openWelfare`](03-frontend-js.md#u-62e7867b2a) | api() | `welfare` | `POST /api/welfare` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1372 | [`loadSession`](03-frontend-js.md#u-74a2211724) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1432 | [`form.addEventListener('submit') callback`](03-frontend-js.md#u-b8a24983d0) | api() | `reset_password` | `POST /api/reset_password` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1472 | [`submitAuth`](03-frontend-js.md#u-2ffdaeee9a) | api() | `login` | `POST /api/login` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1475 | [`submitAuth`](03-frontend-js.md#u-2ffdaeee9a) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1477 | [`submitAuth`](03-frontend-js.md#u-2ffdaeee9a) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1498 | [`enterGuest`](03-frontend-js.md#u-3926c92b71) | api() | `guest` | `POST /api/guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1540 | [`confirm.addEventListener('click') callb…`](03-frontend-js.md#u-4ed6351c49) | api() | `delete_guest` | `POST /api/delete_guest` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1563 | [`logout`](03-frontend-js.md#u-3e1799d6d1) | api() | `logout` | `POST /api/logout` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1595 | [`refreshState`](03-frontend-js.md#u-000a2863c8) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1616 | [`performDraw`](03-frontend-js.md#u-bebfea4343) | api() | `draw` | `POST /api/draw` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1734 | [`body.querySelector('#asSave').addEventL…`](03-frontend-js.md#u-a23ef2f7e4) | api() | `set_auto_sell` | `POST /api/set_auto_sell` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1822 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-7250e8c895) | api() | `register` | `POST /api/register` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1823 | [`body.querySelector('#bindForm').addEven…`](03-frontend-js.md#u-7250e8c895) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1839 | [`maybeReloadAfterError`](03-frontend-js.md#u-cda0e82268) | api() | `state` | `POST /api/state` `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2307 | [`boot`](03-frontend-js.md#u-73d34ceb8b) | api() | `session` | `POST /api/session` `POST /api/:action` |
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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):423 | [`api`](03-frontend-js.md#u-d6d843ec8e) | fetch() | `./api/${path}` | `POST /api/:action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):455 | [`loadCatalog`](03-frontend-js.md#u-7d8638e18d) | fetch() | `./api/catalog` | `GET /api/catalog` |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):31 | [`readBitmap`](03-frontend-js.md#u-3aca57f04c) | fetch() | `url` | （动态路径） |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):113 | [`api`](03-frontend-js.md#u-6d1a9cc596) | fetch() | `'../api/' + path` | （动态路径） |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):43 | [`load`](03-frontend-js.md#u-b5f37e92d0) | fetch() | `./api/public_showcase/${encodeURIComponent(player)}` | `GET /api/public_showcase/:player` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):51 | [`loadRelease`](03-frontend-js.md#u-65b914411e) | fetch() | `./api/app_release` | `GET /api/app_release` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):60 | [`pageOutdated`](03-frontend-js.md#u-ff9833e4b0) | fetch() | `./` | （动态路径） |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):84 | [`openPage`](10-deploy-meta.md#u-71459c98e3) | fetch() | `http://127.0.0.1:${port}/json/list` | （动态路径） |

## 服务端钩子与进程事件

| 位置 | 调用 | 参数 |
|---|---|---|
| [`app/server.js`](02-backend.md#f-75230ab44c):63 | `app.removeAllContentTypeParsers` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):64 | `app.addContentTypeParser` | `'application/json'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):77 | `app.addHook` | `'onSend'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):322 | `app.setNotFoundHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):326 | `app.setErrorHandler` | `fn` |
| [`app/server.js`](02-backend.md#f-75230ab44c):351 | `app.close` |  |
| [`app/server.js`](02-backend.md#f-75230ab44c):368 | `app.listen` | `{ host: config.host, port: config.port }` |
| [`app/server.js`](02-backend.md#f-75230ab44c):361 | `process.on` | `'SIGINT'` |
| [`app/server.js`](02-backend.md#f-75230ab44c):362 | `process.on` | `'SIGTERM'` |

## 环境变量

| 变量 | .env.example | 代码读取位置 | 其它文件提及 |
|---|---|---|---|
| `ANDROID_HOME` | **未列出** | build.mjs:28 |  |
| `ARK_ART_HOST` | **未列出** | **代码未读取** | `README.md` `design/card3d-all/make-figure.py` |
| `ARK_BODY_LIMIT` | **未列出** | config.js:25 |  |
| `ARK_BROWSER` | **未列出** | shader-bench.mjs:55 |  |
| `ARK_COOKIE_NAME` | **未列出** | config.js:16 |  |
| `ARK_DAILY_RESET_HOUR` | `4`（L7） | config.js:31 | `README.md` `deploy/bootstrap.sh` |
| `ARK_DATA_DIR` | **未列出** | config.js:5 |  |
| `ARK_DB_PATH` | `/opt/ark-game/data/ark-game.sqlite`（L5） | config.js:22 dev.js:30 dev.js:72 account.test.mjs:12 farm-engine.test.mjs:14 farm.test.mjs:12 market.test.mjs:11 upgrade.test.mjs:15 | `deploy/bootstrap.sh` `sql/README.md` |
| `ARK_DEV_HOST` | **未列出** | dev.js:92 | `README.md` |
| `ARK_DEV_PORT` | **未列出** | dev.js:92 | `README.md` |
| `ARK_FX_BASE_URL` | **未列出** | config.js:35 | `README.md` |
| `ARK_FX_ENABLED` | `true`（L13） | config.js:34 account.test.mjs:13 market.test.mjs:12 | `README.md` |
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
| `idempotency` | 001_init.sql:60（7 列） sqlite-schema.sql:73（7 列） | DELETE@auth.js:344 SELECT@draw.js:223 INSERT@draw.js:246 DELETE@maintenance.js:14 INSERT@upgrade.test.mjs:51 SELECT@upgrade.test.mjs:57 |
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
| `pass_counters` | 002_draw.sql:9（2 列） sqlite-schema.sql:97（2 列） | INSERT@draw.js:186 SELECT@draw.js:187 UPDATE@draw.js:189 |
| `pass_serials` | 002_draw.sql:3（2 列） sqlite-schema.sql:85（2 列） | CREATE@account.test.mjs:267 INSERT@account.test.mjs:268 UPDATE@account.test.mjs:272 |
| `pass_stamps` | sqlite-schema.sql:91（2 列） | INSERT@draw.js:195 WITH@account.test.mjs:223 SELECT@account.test.mjs:225 SELECT@account.test.mjs:232 SELECT@account.test.mjs:270 |
| `players` | 001_init.sql:15（6 列） sqlite-schema.sql:12（6 列） | DELETE@admin.js:59 SELECT@admin.js:78 SELECT@auth.js:73 SELECT@auth.js:188 INSERT@auth.js:221 SELECT@auth.js:260 SELECT@auth.js:290 UPDATE@auth.js:313 SELECT@auth.js:332 DELETE@auth.js:347 DELETE@auth.js:384 SELECT@draw.js:216 UPDATE@draw.js:242 SELECT@draw.js:375 UPDATE@draw.js:395 SELECT@farm.js:192 UPDATE@farm.js:210 UPDATE@market.js:127 SELECT@market.js:138 SELECT@market.js:393 SELECT@market.js:885 SELECT@market.js:949 SELECT@profile.js:63 UPDATE@profile.js:73 SELECT@showcase.js:82 UPDATE@showcase.js:99 SELECT@showcase.js:110 SELECT@welfare.js:25 UPDATE@welfare.js:51 SELECT@account.test.mjs:36 UPDATE@account.test.mjs:37 UPDATE@account.test.mjs:178 UPDATE@account.test.mjs:219 SELECT@account.test.mjs:220 SELECT@account.test.mjs:247 SELECT@account.test.mjs:256 SELECT@farm.test.mjs:29 INSERT@farm.test.mjs:36 UPDATE@farm.test.mjs:43 SELECT@market.test.mjs:31 SELECT@market.test.mjs:36 INSERT@market.test.mjs:69 SELECT@market.test.mjs:223 INSERT@market.test.mjs:295 INSERT@upgrade.test.mjs:22 SELECT@upgrade.test.mjs:55 SELECT@upgrade.test.mjs:63 |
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
| [`app/draw.js`](02-backend.md#f-4d730287a9):186 | [`allocateInstanceIds`](02-backend.md#u-1ec444bd13) | INSERT | `pass_counters` | `INSERT IGNORE INTO pass_counters (name, value) VALUES ('instance', 0)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):187 | [`allocateInstanceIds`](02-backend.md#u-1ec444bd13) | SELECT | `pass_counters` | `SELECT value FROM pass_counters WHERE name = 'instance' FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):189 | [`allocateInstanceIds`](02-backend.md#u-1ec444bd13) | UPDATE | `pass_counters` | `UPDATE pass_counters SET value = value + ? WHERE name = 'instance'` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):195 | [`claimSerial`](02-backend.md#u-aec29b657a) | INSERT | `pass_stamps` | `INSERT IGNORE INTO pass_stamps (card_key, serial) VALUES (?, ?)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):216 | [`withTransaction(fn) callback`](02-backend.md#u-bc6d8b04e2) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):223 | [`withTransaction(fn) callback`](02-backend.md#u-bc6d8b04e2) | SELECT | `idempotency` | `SELECT request_hash, response_json FROM idempotency WHERE player_id = ? AND request_id = ? LIMIT 1` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):242 | [`withTransaction(fn) callback`](02-backend.md#u-bc6d8b04e2) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):246 | [`withTransaction(fn) callback`](02-backend.md#u-bc6d8b04e2) | INSERT | `idempotency` | `INSERT INTO idempotency (player_id, request_id, action, request_hash, status, response_json) VALUES (?, ?, ?, ?, 'done', ?)` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):375 | [`withTransaction(fn) callback`](02-backend.md#u-9ac44db0ea) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? FOR UPDATE` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):395 | [`withTransaction(fn) callback`](02-backend.md#u-9ac44db0ea) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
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
| [`app/server.js`](02-backend.md#f-75230ab44c):365 | [`try`](02-backend.md#u-ef15a97f56) | SELECT |  | `SELECT 1` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):82 | [`withTransaction(fn) callback`](02-backend.md#u-174c9f40a0) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1 FOR UPDATE` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):99 | [`withTransaction(fn) callback`](02-backend.md#u-174c9f40a0) | UPDATE | `players` | `UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):110 | [`getPublicShowcase`](02-backend.md#u-c7826a4e30) | SELECT | `players` | `SELECT state_json FROM players WHERE player_id = ? LIMIT 1` |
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
| [`app/draw.js`](02-backend.md#f-4d730287a9):83 | [`buildPool`](02-backend.md#u-b5fa815637) | `HttpError` | `400` `这个卡池不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):94 | [`buildPool`](02-backend.md#u-b5fa815637) | `HttpError` | `500` `卡池概率数据不完整。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):112 | [`pickFromPool`](02-backend.md#u-f13b31fa4d) | `HttpError` | `500` `卡池没有可用通行证。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):211 | [`runIdempotent`](02-backend.md#u-041b54ca7a) | `HttpError` | `400` `缺少请求编号。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):219 | [`withTransaction(fn) callback`](02-backend.md#u-bc6d8b04e2) | `HttpError` | `404` `玩家不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):228 | [`withTransaction(fn) callback`](02-backend.md#u-bc6d8b04e2) | `HttpError` | `409` `请求编号与内容不一致，请刷新后重试。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):230 | [`withTransaction(fn) callback`](02-backend.md#u-bc6d8b04e2) | `HttpError` | `409` `请求正在处理，请稍后重试。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):256 | [`drawCore`](02-backend.md#u-91f854442e) | `HttpError` | `400` `卡池参数错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):259 | [`drawCore`](02-backend.md#u-91f854442e) | `HttpError` | `400` `这个卡池暂未开放。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):263 | [`drawCore`](02-backend.md#u-91f854442e) | `HttpError` | `400` `抽卡方式错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):270 | [`drawCore`](02-backend.md#u-91f854442e) | `HttpError` | `400` `连抽数量错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):276 | [`drawCore`](02-backend.md#u-91f854442e) | `HttpError` | `500` `卡池价格配置错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):279 | [`drawCore`](02-backend.md#u-91f854442e) | `HttpError` | `400` `缘元不足，需要 ${totalCost}，当前 ${balance}。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):285 | [`drawCore`](02-backend.md#u-91f854442e) | `HttpError` | `400` `混盒池本次最多还能抽 ${Math.max(0, max - done)} 抽。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):370 | [`givePass`](02-backend.md#u-e0dbfafb9b) | `HttpError` | `400` `没有这款卡。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):371 | [`givePass`](02-backend.md#u-e0dbfafb9b) | `HttpError` | `400` `钢印号错误。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):373 | [`givePass`](02-backend.md#u-e0dbfafb9b) | `HttpError` | `400` `这款卡的款式只能是 ${kinds.join('、')}。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):376 | [`withTransaction(fn) callback`](02-backend.md#u-9ac44db0ea) | `HttpError` | `404` `玩家不存在。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):377 | [`withTransaction(fn) callback`](02-backend.md#u-9ac44db0ea) | `HttpError` | `409` `这款卡的这个钢印号已经发过了。` |
| [`app/draw.js`](02-backend.md#f-4d730287a9):404 | [`runIdempotent(session) callback`](02-backend.md#u-3e8891b645) | `HttpError` | `400` `至少要选一类自动回收。` |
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
| [`app/release.js`](02-backend.md#f-39429b437c):33 | [`sendApk`](02-backend.md#u-94f33186a7) | `HttpError` | `404` `安装包还没有发布。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):128 | [`app.post('/api/quotes') callback`](02-backend.md#u-a7186186bc) | `HttpError` | `400` `参数错误。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):130 | [`app.post('/api/quotes') callback`](02-backend.md#u-a7186186bc) | `HttpError` | `400` `期数不存在。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):312 | [`app.post('/api/lungmen') callback`](02-backend.md#u-bd7c39e7cd) | `HttpError` | `501` `街市功能尚未开放。` |
| [`app/server.js`](02-backend.md#f-75230ab44c):319 | [`app.post('/api/:action') callback`](02-backend.md#u-81e10742ed) | `HttpError` | `501` `该功能尚未开放。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):85 | [`withTransaction(fn) callback`](02-backend.md#u-174c9f40a0) | `HttpError` | `404` `玩家存档不存在。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):93 | [`withTransaction(fn) callback`](02-backend.md#u-174c9f40a0) | `HttpError` | `400` `展示通行证参数错误。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):95 | [`withTransaction(fn) callback`](02-backend.md#u-174c9f40a0) | `HttpError` | `404` `没有找到这张通行证，请刷新仓库后重试。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):108 | [`getPublicShowcase`](02-backend.md#u-c7826a4e30) | `HttpError` | `404` `没有找到这个展示。` |
| [`app/showcase.js`](02-backend.md#f-0bc54b6e4c):111 | [`getPublicShowcase`](02-backend.md#u-c7826a4e30) | `HttpError` | `404` `没有找到这个展示。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):34 | [`readStatus`](02-backend.md#u-5c1d544ef5) | `HttpError` | `404` `玩家不存在。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):74 | [`withTransaction(fn) callback`](02-backend.md#u-1d10eadd36) | `HttpError` | `409` `今天已经签到过了。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):90 | [`withTransaction(fn) callback`](02-backend.md#u-f1051b530f) | `HttpError` | `409` `本周低保已经领过了。` |
| [`app/welfare.js`](02-backend.md#f-3d3e3342a2):91 | [`withTransaction(fn) callback`](02-backend.md#u-f1051b530f) | `HttpError` | `400` `余额低于 ${RELIEF_LINE} 缘元，且没有持仓和囤股时才能领取。` |
| [`design/card3d-all/build-cards.mjs`](06-design-code.md#f-9302ab176e):8 | [`if (!response.ok)`](06-design-code.md#u-b99ba370a2) | `Error` | `catalog ${response.status}` |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):18 | [`worker`](06-design-code.md#u-0809bf5097) | `Error` | `String(r.status)` |
| [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639):20 | [`worker`](06-design-code.md#u-0809bf5097) | `Error` | `empty` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):431 | [`api`](03-frontend-js.md#u-d6d843ec8e) | `Error` | `网络连接失败，请稍后再试。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):445 | [`api`](03-frontend-js.md#u-d6d843ec8e) | `Error` | `` data && data.error ? data.error : `请求失败（${response.status}）` `` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):457 | [`loadCatalog`](03-frontend-js.md#u-7d8638e18d) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):459 | [`loadCatalog`](03-frontend-js.md#u-7d8638e18d) | `Error` | `卡池资料加载失败。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):121 | [`api`](03-frontend-js.md#u-6d1a9cc596) | `Error` | `网络开小差了，请稍后再试。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):128 | [`api`](03-frontend-js.md#u-6d1a9cc596) | `Error` | `登录已过期，请重新登录。` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):133 | [`api`](03-frontend-js.md#u-6d1a9cc596) | `Error` | `(data && data.error) \|\| '操作失败，请稍后再试。'` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):221 | [`Stage.constructor`](03-frontend-js.md#u-40e6a1e125) | `Error` | `WebGL2 不可用` |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):77 | [`readPicture`](03-frontend-js.md#u-884dac983a) | `Error` | `empty` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):253 | [`lost`](03-frontend-js.md#u-c6c231d28a) | `Error` | `画面丢失` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):260 | [`setTimeout(fn) callback`](03-frontend-js.md#u-e4506ce287) | `Error` | `加载超时` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):52 | [`loadRelease`](03-frontend-js.md#u-65b914411e) | `Error` | `暂时查不到新版本，请稍后再试。` |
| [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4):16 | [`test('单文件不超过 400 行，没有压缩排版') callback`](10-deploy-meta.md#u-b9ed982fed) | `Error` | `text` |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):35 | [`once(child, 'exit').then(fn) callback`](10-deploy-meta.md#u-bfeaad09b5) | `Error` | `没启动起来` |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):161 | [`scan`](10-deploy-meta.md#u-628ae878ec) | `Error` | `代码规范检查要在 git 仓库里运行，并且能用 git 命令。` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):44 | [`serve`](10-deploy-meta.md#u-51c03a34c3) | `Error` | `路径不对` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):63 | [`browserPath`](10-deploy-meta.md#u-a227a8c38b) | `Error` | `找不到 Edge 或 Chrome，用环境变量 ARK_BROWSER 指定。` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):80 | [`child.on('exit') callback`](10-deploy-meta.md#u-b1b38eed6d) | `Error` | `浏览器没有启动：${text.slice(-400)}` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):88 | [`openPage`](10-deploy-meta.md#u-71459c98e3) | `Error` | `测速页没有打开。` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):108 | [`evaluate`](10-deploy-meta.md#u-5e0989a29b) | `Error` | `exceptionDetails.exception?.description \|\| exceptionDetails.text` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):131 | [`try`](10-deploy-meta.md#u-c1828e8982) | `Error` | `测速页没有加载好，检查脚本有没有语法错误。` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):137 | [`try`](10-deploy-meta.md#u-c1828e8982) | `Error` | `没有「${name}」，可选：${Object.keys(SAMPLES).join('、')}` |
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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1013 | [`openShowcasePicker`](03-frontend-js.md#u-8495a29d45) | 监听 | `refs.modalBody.querySelector('#showcaseAutoBtn')` | `click` | [`内联回调`](03-frontend-js.md#u-9f284795af) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1015 | [`refs.modalBody.querySelectorAll('[data-…`](03-frontend-js.md#u-e6495eee15) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-0e980b4f20) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1125 | [`openGuideInfo`](03-frontend-js.md#u-9bcd2b8fab) | 监听 | `refs.modalBody.querySelector('#guideInfoClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1145 | [`render`](03-frontend-js.md#u-0b629b8dd2) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-4c155adb9d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1174 | [`openGuideMore`](03-frontend-js.md#u-6b0dfcf978) | 监听 | `refs.modalBody.querySelector('#guideMoreClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1410 | [`openRecoverModal`](03-frontend-js.md#u-06a8fc9f3c) | 监听 | `body.querySelector('#recoverCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1411 | [`openRecoverModal`](03-frontend-js.md#u-06a8fc9f3c) | 监听 | `form` | `submit` | [`内联回调`](03-frontend-js.md#u-b8a24983d0) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1532 | [`openDeleteGuestModal`](03-frontend-js.md#u-7d4c9c43fa) | 监听 | `cancel` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1533 | [`openDeleteGuestModal`](03-frontend-js.md#u-7d4c9c43fa) | 监听 | `confirm` | `click` | [`内联回调`](03-frontend-js.md#u-4ed6351c49) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1708 | [`openAutoSellModal`](03-frontend-js.md#u-3875a1a14f) | 监听 | `body.querySelector('#asCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1709 | [`openAutoSellModal`](03-frontend-js.md#u-3875a1a14f) | 监听 | `body.querySelector('#asSave')` | `click` | [`内联回调`](03-frontend-js.md#u-a23ef2f7e4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1777 | [`openOddsModal`](03-frontend-js.md#u-9d0a29fe96) | 监听 | `refs.modalBody.querySelector('#oddsClose')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1799 | [`openBindModal`](03-frontend-js.md#u-d1f21e7051) | 监听 | `body.querySelector('#bindCancel')` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1800 | [`openBindModal`](03-frontend-js.md#u-d1f21e7051) | 监听 | `body.querySelector('#bindForm')` | `submit` | [`内联回调`](03-frontend-js.md#u-7250e8c895) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1956 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.authLoginTab` | `click` | [`内联回调`](03-frontend-js.md#u-67a3799bcb) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1957 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.authRegisterTab` | `click` | [`内联回调`](03-frontend-js.md#u-a44ae3327e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1958 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.authForm` | `submit` | `submitAuth` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1959 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.guestButton` | `click` | `enterGuest` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1960 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.recoverLink` | `click` | `openRecoverModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1962 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.fullscreenButton` | `click` | `toggleFullscreen` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1963 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `document` | `fullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1964 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `document` | `webkitfullscreenchange` | `syncFullscreenUi` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1965 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `document` | `webkitfullscreenerror` | [`内联回调`](03-frontend-js.md#u-b6d6b9e3fb) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1984 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.drawWarehouseBtn` | `click` | [`内联回调`](03-frontend-js.md#u-efa0162cdb) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1985 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.results` | `click` | [`内联回调`](03-frontend-js.md#u-0279762c99) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1989 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.results` | `keydown` | [`内联回调`](03-frontend-js.md#u-e7666f4466) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1996 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.inventoryList` | `click` | [`内联回调`](03-frontend-js.md#u-88889ad0ea) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2000 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.inventoryList` | `keydown` | [`内联回调`](03-frontend-js.md#u-b91581b0ac) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2007 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.collectionGrid` | `click` | [`内联回调`](03-frontend-js.md#u-6e731c7efa) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2011 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.collectionShowcase` | `click` | [`内联回调`](03-frontend-js.md#u-55ead063d2) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2022 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `button` | `click` | [`内联回调`](03-frontend-js.md#u-9f414b7ba4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2023 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.drawConfirmClose` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2024 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.drawConfirmCancel` | `click` | `closeDrawConfirm` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2025 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.drawConfirmOk` | `click` | `confirmPendingDraw` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2026 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.drawConfirm` | `click` | [`内联回调`](03-frontend-js.md#u-3b8461e063) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2030 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.balanceButton` | `click` | [`内联回调`](03-frontend-js.md#u-bee92ceb59) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2031 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.themeToggle` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2032 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.entryTheme` | `click` | `toggleTheme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2033 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `systemDark` | `change` | [`内联回调`](03-frontend-js.md#u-d5d55032d5) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2036 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-d36d87b258) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2041 | [`refs.navLinks.forEach(fn) callback`](03-frontend-js.md#u-97ed571fd3) | 监听 | `link` | `click` | [`内联回调`](03-frontend-js.md#u-5fdbbd7ed2) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2043 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.viewMe` | `click` | [`内联回调`](03-frontend-js.md#u-ea084776fa) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2066 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.guideViewport` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-142b6cfe18) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2079 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `window` | `pointermove` | [`内联回调`](03-frontend-js.md#u-0f9f586249) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2097 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `window` | `pointerup` | [`内联回调`](03-frontend-js.md#u-654d1615ef) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2103 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `window` | `pointercancel` | [`内联回调`](03-frontend-js.md#u-dd3e464812) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2106 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `window` | `blur` | [`内联回调`](03-frontend-js.md#u-d52a0cd877) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2109 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.guideTrack` | `click` | [`内联回调`](03-frontend-js.md#u-e5e129d2e1) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2117 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.noticeList` | `click` | [`内联回调`](03-frontend-js.md#u-4ca92d335f) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2123 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.eventList` | `click` | [`内联回调`](03-frontend-js.md#u-22ec635cf1) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2130 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.noticeMore` | `click` | `openNoticeMore` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2131 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.eventMore` | `click` | `openEventMore` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2141 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.poolList` | `click` | [`内联回调`](03-frontend-js.md#u-86ce2e15eb) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2147 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.singleBtn` | `click` | [`内联回调`](03-frontend-js.md#u-1512b4eb78) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2148 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.tenBtn` | `click` | [`内联回调`](03-frontend-js.md#u-14a73d0f74) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2149 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.manyBtn` | `click` | [`内联回调`](03-frontend-js.md#u-087ac917b9) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2150 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.autoSellBtn` | `click` | `openAutoSellModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2151 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.oddsBtn` | `click` | `openOddsModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2152 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.drawResultsClose` | `click` | `closeDrawResults` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2153 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.drawCodexBtn` | `click` | [`内联回调`](03-frontend-js.md#u-a17ffe5810) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2159 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.bindButton` | `click` | [`内联回调`](03-frontend-js.md#u-4c25375e8c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2162 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.deleteGuestButton` | `click` | [`内联回调`](03-frontend-js.md#u-8ddb602eae) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2165 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.logoutButton` | `click` | `logout` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2167 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.collectionIssue` | `change` | [`内联回调`](03-frontend-js.md#u-39f95e35f1) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2172 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.modalClose` | `click` | `closeModal` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2173 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `refs.modal` | `click` | [`内联回调`](03-frontend-js.md#u-5215b6a0fa) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2176 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | 监听 | `document` | `keydown` | [`内联回调`](03-frontend-js.md#u-9eca155b86) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2222 | [`catchBrowserBack`](03-frontend-js.md#u-a82465d50c) | 监听 | `window` | `popstate` | [`内联回调`](03-frontend-js.md#u-07fc0ad184) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2227 | [`catchBrowserBack`](03-frontend-js.md#u-a82465d50c) | 监听 | `document` | `click` | [`内联回调`](03-frontend-js.md#u-cd8b475264) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2300 | [`boot`](03-frontend-js.md#u-73d34ceb8b) | 监听 | `window` | `pageshow` | [`内联回调`](03-frontend-js.md#u-4e6ffcda0b) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):43 | [`flatStage`](03-frontend-js.md#u-caffdaa770) | 赋值 on* | `stage` | `click` | `flip` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):139 | [`openCardViewer`](03-frontend-js.md#u-8d5f76ace0) | 监听 | `poster` | `error` | [`内联回调`](03-frontend-js.md#u-6e03b8506b) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):159 | [`close`](03-frontend-js.md#u-2d7ae86330) | 移除 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):201 | [`openCardViewer`](03-frontend-js.md#u-8d5f76ace0) | 监听 | `document` | `keydown` | `onKey` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):202 | [`openCardViewer`](03-frontend-js.md#u-8d5f76ace0) | 监听 | `root` | `click` | [`内联回调`](03-frontend-js.md#u-bbcfee4f44) |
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
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):33 | [`Inspect.constructor`](03-frontend-js.md#u-62e9cc355a) | 赋值 on* | `stage` | `wheel` | `(inline)` |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):190 | [`Inspect.dispose`](03-frontend-js.md#u-87c2793145) | 赋值 on* | `this.stage` | `wheel` | `null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):225 | [`Stage.constructor`](03-frontend-js.md#u-40e6a1e125) | 监听 | `canvas` | `webglcontextlost` | [`内联回调`](03-frontend-js.md#u-06089185d6) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):240 | [`Stage.constructor`](03-frontend-js.md#u-40e6a1e125) | 赋值 on* | `stage` | `pointerdown` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):241 | [`Stage.constructor`](03-frontend-js.md#u-40e6a1e125) | 赋值 on* | `stage` | `pointermove` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):242 | [`Stage.constructor`](03-frontend-js.md#u-40e6a1e125) | 赋值 on* | `stage` | `pointerup` | `stage.onpointercancel = stage.onlostpointercaptur…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):242 | [`Stage.constructor`](03-frontend-js.md#u-40e6a1e125) | 赋值 on* | `stage` | `pointercancel` | `stage.onlostpointercapture = (event) => this.up(e…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):242 | [`Stage.constructor`](03-frontend-js.md#u-40e6a1e125) | 赋值 on* | `stage` | `lostpointercapture` | `(inline)` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):336 | [`Stage.dispose`](03-frontend-js.md#u-82523392b2) | 赋值 on* | `this.stage` | `pointerdown` | `this.stage.onpointermove = this.stage.onpointerup…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):336 | [`Stage.dispose`](03-frontend-js.md#u-82523392b2) | 赋值 on* | `this.stage` | `pointermove` | `this.stage.onpointerup = this.stage.onpointercanc…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):336 | [`Stage.dispose`](03-frontend-js.md#u-82523392b2) | 赋值 on* | `this.stage` | `pointerup` | `this.stage.onpointercancel = this.stage.onlostpoi…` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):336 | [`Stage.dispose`](03-frontend-js.md#u-82523392b2) | 赋值 on* | `this.stage` | `pointercancel` | `this.stage.onlostpointercapture = null` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):336 | [`Stage.dispose`](03-frontend-js.md#u-82523392b2) | 赋值 on* | `this.stage` | `lostpointercapture` | `null` |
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
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):224 | [`playBox`](03-frontend-js.md#u-380dc45078) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):231 | [`playBox`](03-frontend-js.md#u-380dc45078) | 监听 | `view` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-dbd7dbb810) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):234 | [`playBox`](03-frontend-js.md#u-380dc45078) | 监听 | `view` | `pointerup` | [`内联回调`](03-frontend-js.md#u-78815b23db) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):238 | [`playBox`](03-frontend-js.md#u-380dc45078) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):307 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `image` | `error` | [`内联回调`](03-frontend-js.md#u-2f28f33ce6) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):332 | [`show`](03-frontend-js.md#u-191fe33e7d) | 监听 | `spot.querySelector('img')` | `error` | [`内联回调`](03-frontend-js.md#u-809e2c237d) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):379 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `click` | [`内联回调`](03-frontend-js.md#u-e6fc89ff0d) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):385 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `pointerdown` | [`内联回调`](03-frontend-js.md#u-ba1666dcc9) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):388 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `pointermove` | [`内联回调`](03-frontend-js.md#u-35a70d5662) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):394 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `grid` | `pointerup` | [`内联回调`](03-frontend-js.md#u-b8fa4b8a11) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):397 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | 监听 | `spot` | `click` | [`内联回调`](03-frontend-js.md#u-efc3c517b3) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):401 | [`Promise(fn) callback`](03-frontend-js.md#u-88c6fe0419) | 赋值 on* | `ui.next` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):407 | [`Promise(fn) callback`](03-frontend-js.md#u-88c6fe0419) | 赋值 on* | `ui.skip` | `click` | `(inline)` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):88 | [`openShare`](03-frontend-js.md#u-a90ba77157) | 监听 | `sheet` | `click` | [`内联回调`](03-frontend-js.md#u-adea358d52) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):75 | [`load`](03-frontend-js.md#u-b5f37e92d0) | 监听 | `content.querySelector('[data-open]')` | `click` | [`内联回调`](03-frontend-js.md#u-decb756582) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):76 | [`load`](03-frontend-js.md#u-b5f37e92d0) | 监听 | `content.querySelector('#showcaseOpen3d')` | `click` | [`内联回调`](03-frontend-js.md#u-1c41673499) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):77 | [`load`](03-frontend-js.md#u-b5f37e92d0) | 监听 | `content.querySelector('#showcaseCopyLink')` | `click` | [`内联回调`](03-frontend-js.md#u-7baa0071c3) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):73 | [`prompt`](03-frontend-js.md#u-a60279e048) | 监听 | `root.querySelector('[data-update="later"]')` | `click` | [`内联回调`](03-frontend-js.md#u-29f77f29fc) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):77 | [`prompt`](03-frontend-js.md#u-a60279e048) | 监听 | `root.querySelector('[data-update="now"]')` | `click` | [`内联回调`](03-frontend-js.md#u-e228301b26) |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):133 | [`createUpdater`](03-frontend-js.md#u-63f95a6d4d) | 监听 | `document` | `visibilitychange` | [`内联回调`](03-frontend-js.md#u-b6d52697ff) |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):91 | [`Promise(fn) callback`](10-deploy-meta.md#u-b6c8d94f8e) | 赋值 on* | `socket` | `open` | `resolve` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):92 | [`Promise(fn) callback`](10-deploy-meta.md#u-b6c8d94f8e) | 赋值 on* | `socket` | `error` | `reject` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):96 | [`openPage`](10-deploy-meta.md#u-71459c98e3) | 赋值 on* | `socket` | `message` | `(inline)` |

## 存储（localStorage / cookie）

| 位置 | 所在函数 | 对象 | 操作 | 键 |
|---|---|---|---|---|
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):376 | [`readCookieValue`](03-frontend-js.md#u-79b6c3af85) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):390 | [`ensureDeviceId`](03-frontend-js.md#u-3766369d13) | `localStorage` | `getItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):395 | [`ensureDeviceId`](03-frontend-js.md#u-3766369d13) | `localStorage` | `setItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):399 | [`ensureDeviceId`](03-frontend-js.md#u-3766369d13) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):603 | [`chosenTheme`](03-frontend-js.md#u-5c53738fe1) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):625 | [`applyTheme`](03-frontend-js.md#u-aaba1b8aad) | `localStorage` | `setItem` | `ark-theme` |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):15 | [`window.applyFarmTheme`](04-frontend-html.md#u-7fadec9e70) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):62 | [`readCookieValue`](03-frontend-js.md#u-2a9c9adde6) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):74 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `localStorage` | `getItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):85 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `localStorage` | `setItem` | `DEVICE_STORAGE_KEY` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):89 | [`ensureDeviceId`](03-frontend-js.md#u-c5cb032ecf) | `document.cookie` | `access` |  |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):195 | [`try`](03-frontend-js.md#u-2508c41465) | `localStorage` | `getItem` | `MUTED_KEY` |
| [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8):220 | [`foley.toggle`](03-frontend-js.md#u-d3ca6a4f0b) | `localStorage` | `setItem` | `MUTED_KEY` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):24 | [`(IIFE)`](04-frontend-html.md#u-98dbd6d5f0) | `localStorage` | `getItem` | `ark-theme` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):34 | [`window.arkLoaded`](04-frontend-html.md#u-8403309865) | `sessionStorage` | `removeItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):39 | [`window.arkLoadFailed`](04-frontend-html.md#u-f6a1103224) | `sessionStorage` | `getItem` | `mark` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):40 | [`window.arkLoadFailed`](04-frontend-html.md#u-f6a1103224) | `sessionStorage` | `setItem` | `mark` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):44 | [`readPrefs`](03-frontend-js.md#u-aff7d959fa) | `localStorage` | `getItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):150 | [`savePrefs`](03-frontend-js.md#u-d0033c5299) | `localStorage` | `setItem` | `PREFS_KEY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):18 | [`snoozed`](03-frontend-js.md#u-4fcb35e800) | `localStorage` | `getItem` | `LATER_KEY` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):26 | [`snooze`](03-frontend-js.md#u-bf6513cd69) | `localStorage` | `setItem` | `LATER_KEY` |

## 定时器

| 位置 | 所在函数 | 调用 | 延时 |
|---|---|---|---|
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):21 | [`startMaintenance`](02-backend.md#u-e2fe4523ad) | `setInterval` | `EVERY_MS` |
| [`app/maintenance.js`](02-backend.md#f-c4bfdd8fc2):26 | [`stopMaintenance`](02-backend.md#u-94b5418548) | `clearInterval` |  |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):267 | [`loop`](02-backend.md#u-80354e39d9) | `setTimeout` | `Math.max(50, TICK_SEC * 1000 - (Date.no…` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):269 | [`startMarket`](02-backend.md#u-c2a22caf3c) | `setTimeout` | `TICK_SEC * 1000` |
| [`app/market.js`](02-backend.md#f-e2b32bc91f):274 | [`stopMarket`](02-backend.md#u-8d21b29e0a) | `clearTimeout` |  |
| [`app/util.js`](02-backend.md#f-232b5e880d):87 | [`Promise(fn) callback`](02-backend.md#u-3470a69b08) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):408 | [`showToast`](03-frontend-js.md#u-1beeae432e) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):411 | [`showToast`](03-frontend-js.md#u-1beeae432e) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):638 | [`animateThemeWash`](03-frontend-js.md#u-5ce491fddf) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):639 | [`animateThemeWash`](03-frontend-js.md#u-5ce491fddf) | `setTimeout` | `980` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2133 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | `setInterval` | `5500` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2139 | [`initEvents`](03-frontend-js.md#u-735051ee1c) | `setInterval` | `1000` |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):71 | [`Promise(fn) callback`](03-frontend-js.md#u-56d7f5423c) | `setTimeout` | `1500` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):13 | [`(anonymous fn)`](03-frontend-js.md#u-ed7212a30c) | `setTimeout` | `1500` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):147 | [`toast`](03-frontend-js.md#u-5c0fc28814) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):149 | [`toast`](03-frontend-js.md#u-5c0fc28814) | `setTimeout` | `1800` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):158 | [`close`](03-frontend-js.md#u-2d7ae86330) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):252 | [`onReady`](03-frontend-js.md#u-1905bc5a41) | `setTimeout` | `320` |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):258 | [`show(fn) callback`](03-frontend-js.md#u-b0343fdf36) | `setTimeout` | `500` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):50 | [`toast`](03-frontend-js.md#u-6faeacd5b9) | `setTimeout` | `2600` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):52 | [`window.setTimeout(fn) callback`](03-frontend-js.md#u-f0b6c675c5) | `setTimeout` | `280` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):594 | [`updateLive`](03-frontend-js.md#u-069c4648e0) | `setTimeout` | `120` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):795 | [`init`](03-frontend-js.md#u-2534c6dfb2) | `setInterval` | `1000` |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):796 | [`init`](03-frontend-js.md#u-2534c6dfb2) | `setInterval` | `5000` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):118 | [`schedule`](03-frontend-js.md#u-84396700f8) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):120 | [`schedule`](03-frontend-js.md#u-84396700f8) | `setTimeout` | `POLL_MS` |
| [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a):170 | [`hide`](03-frontend-js.md#u-a6981dab1e) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):43 | [`window.arkLoadFailed`](04-frontend-html.md#u-f6a1103224) | `setTimeout` | `1200 * (tries + 1)` |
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
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):205 | [`Promise(fn) callback`](03-frontend-js.md#u-9c245d9f5e) | `setTimeout` | `100` |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):206 | [`Promise(fn) callback`](03-frontend-js.md#u-9c245d9f5e) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):207 | [`requestAnimationFrame(fn) callback`](03-frontend-js.md#u-bbcb00cff8) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):266 | [`Stage.prime`](03-frontend-js.md#u-3e5ceb5a53) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):292 | [`Stage.request`](03-frontend-js.md#u-6f23384461) | `requestAnimationFrame` |  |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):334 | [`Stage.dispose`](03-frontend-js.md#u-82523392b2) | `cancelAnimationFrame` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):138 | [`tick`](03-frontend-js.md#u-187a75affb) | `setTimeout` | `700` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):142 | [`advance`](03-frontend-js.md#u-fff1258f06) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):146 | [`Promise(fn) callback`](03-frontend-js.md#u-42627874d6) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):258 | [`Promise(fn) callback`](03-frontend-js.md#u-15930c6dda) | `setTimeout` | `BOX_TIMEOUT` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):317 | [`later`](03-frontend-js.md#u-a0f8c95f91) | `setTimeout` | `wait` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):321 | [`halt`](03-frontend-js.md#u-1cb2d6f318) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):337 | [`show`](03-frontend-js.md#u-191fe33e7d) | `clearTimeout` |  |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):338 | [`show`](03-frontend-js.md#u-191fe33e7d) | `setTimeout` | `ms` |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):102 | [`sheet.addEventListener('click') callback`](03-frontend-js.md#u-adea358d52) | `setTimeout` | `4000` |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):81 | [`load`](03-frontend-js.md#u-b5f37e92d0) | `setTimeout` | `120` |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):719 | [`Showcase.pause`](03-frontend-js.md#u-6f13a0bea0) | `cancelAnimationFrame` |  |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):86 | [`Promise(fn) callback`](10-deploy-meta.md#u-e1ca59875d) | `setTimeout` | `100` |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):132 | [`Promise(fn) callback`](10-deploy-meta.md#u-564f32ebeb) | `setTimeout` | `100` |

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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2259 | `window.arkBack` |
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
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):33 | `window.arkLoaded` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):36 | `window.arkLoadFailed` |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):125 | `window.arkUpdate` |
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
| `app.js` | `selector`（非字面量） | `querySelector` | 14 |
| `app.js` | `#boot` | `$` | 173 |
| `app.js` | `#entry` | `$` | 174 |
| `app.js` | `#game` | `$` | 175 |
| `app.js` | `.content` | `$` | 176 |
| `app.js` | `#authLoginTab` | `$` | 177 |
| `app.js` | `#authRegisterTab` | `$` | 178 |
| `app.js` | `#authForm` | `$` | 179 |
| `app.js` | `#authEmail` | `$` | 180 |
| `app.js` | `#authPassword` | `$` | 181 |
| `app.js` | `#authConfirmWrap` | `$` | 182 |
| `app.js` | `#authConfirm` | `$` | 183 |
| `app.js` | `#authError` | `$` | 184 |
| `app.js` | `#authSubmit` | `$` | 185 |
| `app.js` | `#guestButton` | `$` | 186 |
| `app.js` | `#recoverLink` | `$` | 187 |
| `app.js` | `#balanceWrap` | `$` | 188 |
| `app.js` | `#balanceButton` | `$` | 189 |
| `app.js` | `#balance` | `$` | 190 |
| `app.js` | `#balancePopover` | `$` | 191 |
| `app.js` | `#balanceExact` | `$` | 192 |
| `app.js` | `#playerLine` | `$` | 193 |
| `app.js` | `#bindButton` | `$` | 194 |
| `app.js` | `#deleteGuestButton` | `$` | 195 |
| `app.js` | `#logoutButton` | `$` | 196 |
| `app.js` | `#meAvatar` | `$` | 197 |
| `app.js` | `#meName` | `$` | 198 |
| `app.js` | `#meStats` | `$` | 199 |
| `app.js` | `#meInventory` | `$` | 200 |
| `app.js` | `#meCollection` | `$` | 201 |
| `app.js` | `#meAutoSell` | `$` | 202 |
| `app.js` | `#fullscreenButton` | `$` | 203 |
| `app.js` | `#themeToggle` | `$` | 204 |
| `app.js` | `#entryTheme` | `$` | 205 |
| `app.js` | `#themeWash` | `$` | 206 |
| `app.js` | `.tab-link` | `querySelectorAll` | 207 |
| `app.js` | `#view-guide` | `$` | 208 |
| `app.js` | `#guideTrack` | `$` | 209 |
| `app.js` | `.guide-carousel` | `$` | 210 |
| `app.js` | `.guide-carousel-viewport` | `$` | 211 |
| `app.js` | `#guideDots` | `$` | 212 |
| `app.js` | `#guideCounter` | `$` | 213 |
| `app.js` | `#noticeList` | `$` | 214 |
| `app.js` | `#noticeMore` | `$` | 215 |
| `app.js` | `#eventList` | `$` | 216 |
| `app.js` | `#eventMore` | `$` | 217 |
| `app.js` | `#view-draw` | `$` | 218 |
| `app.js` | `#view-market` | `$` | 219 |
| `app.js` | `#view-inventory` | `$` | 220 |
| `app.js` | `#view-collection` | `$` | 221 |
| `app.js` | `#view-me` | `$` | 222 |
| `app.js` | `#poolList` | `$` | 223 |
| `app.js` | `#drawPoolNote` | `$` | 224 |
| `app.js` | `#drawTitle` | `$` | 225 |
| `app.js` | `#drawLede` | `$` | 226 |
| `app.js` | `#drawBox` | `$` | 227 |
| `app.js` | `#drawShowcase` | `$` | 228 |
| `app.js` | `#drawRoster` | `$` | 229 |
| `app.js` | `#drawRosterLit` | `$` | 230 |
| `app.js` | `#drawCodexBtn` | `$` | 231 |
| `app.js` | `#singleBtn` | `$` | 232 |
| `app.js` | `#tenBtn` | `$` | 233 |
| `app.js` | `#manyBtn` | `$` | 234 |
| `app.js` | `#drawWarehouseBtn` | `$` | 235 |
| `app.js` | `#autoSellBtn` | `$` | 236 |
| `app.js` | `#oddsBtn` | `$` | 237 |
| `app.js` | `#drawResultsPanel` | `$` | 238 |
| `app.js` | `#drawResultsClose` | `$` | 239 |
| `app.js` | `#resultSummary` | `$` | 240 |
| `app.js` | `#results` | `$` | 241 |
| `app.js` | `#inventorySummary` | `$` | 242 |
| `app.js` | `#inventoryList` | `$` | 243 |
| `app.js` | `#collectionSummary` | `$` | 244 |
| `app.js` | `#collectionIssue` | `$` | 245 |
| `app.js` | `#collectionGrid` | `$` | 246 |
| `app.js` | `#collectionShowcase` | `$` | 247 |
| `app.js` | `#drawConfirm` | `$` | 248 |
| `app.js` | `#drawConfirmTitle` | `$` | 249 |
| `app.js` | `#drawConfirmPool` | `$` | 250 |
| `app.js` | `#drawConfirmCost` | `$` | 251 |
| `app.js` | `#drawConfirmLeft` | `$` | 252 |
| `app.js` | `#drawConfirmClose` | `$` | 253 |
| `app.js` | `#drawConfirmCancel` | `$` | 254 |
| `app.js` | `#drawConfirmOk` | `$` | 255 |
| `app.js` | `#modal` | `$` | 256 |
| `app.js` | `#modalTitle` | `$` | 257 |
| `app.js` | `#modalBody` | `$` | 258 |
| `app.js` | `#modalClose` | `$` | 259 |
| `app.js` | `#toast` | `$` | 260 |
| `app.js` | `[aria-selected="true"]` | `querySelector` | 757 |
| `app.js` | `b` | `querySelector` | 842 |
| `app.js` | `span` | `querySelector` | 846 |
| `app.js` | `#showcaseAutoBtn` | `querySelector` | 1013 |
| `app.js` | `[data-showcase-instance]` | `querySelectorAll` | 1014 |
| `app.js` | `#guideInfoClose` | `querySelector` | 1125 |
| `app.js` | `[data-welfare]` | `querySelectorAll` | 1144 |
| `app.js` | `#guideMoreClose` | `querySelector` | 1174 |
| `app.js` | `.guide-dot` | `querySelectorAll` | 1212 |
| `app.js` | `#recoverForm` | `querySelector` | 1407 |
| `app.js` | `#recoverError` | `querySelector` | 1408 |
| `app.js` | `#recoverSubmit` | `querySelector` | 1409 |
| `app.js` | `#recoverCancel` | `querySelector` | 1410 |
| `app.js` | `#recoverEmail` | `querySelector` | 1414 |
| `app.js` | `#recoverCode` | `querySelector` | 1415 |
| `app.js` | `#recoverPassword` | `querySelector` | 1416 |
| `app.js` | `#recoverRepeat` | `querySelector` | 1417 |
| `app.js` | `#deleteGuestCancel` | `querySelector` | 1529 |
| `app.js` | `#deleteGuestConfirm` | `querySelector` | 1530 |
| `app.js` | `#deleteGuestError` | `querySelector` | 1531 |
| `app.js` | `#asCancel` | `querySelector` | 1708 |
| `app.js` | `#asSave` | `querySelector` | 1709 1731 |
| `app.js` | `#autoSellError` | `querySelector` | 1710 |
| `app.js` | `#asEnabled` | `querySelector` | 1713 |
| `app.js` | `#asSerial` | `querySelector` | 1715 |
| `app.js` | `#asHeavy` | `querySelector` | 1716 |
| `app.js` | `#asKeepLast` | `querySelector` | 1717 |
| `app.js` | `[data-as-enabled="${tier}"]` | `querySelector` | 1720 |
| `app.js` | `[data-as-keep="${tier}"]` | `querySelector` | 1721 |
| `app.js` | `#oddsClose` | `querySelector` | 1777 |
| `app.js` | `#bindCancel` | `querySelector` | 1799 |
| `app.js` | `#bindForm` | `querySelector` | 1800 |
| `app.js` | `#bindEmail` | `querySelector` | 1802 |
| `app.js` | `#bindPassword` | `querySelector` | 1803 |
| `app.js` | `#bindConfirm` | `querySelector` | 1804 |
| `app.js` | `#bindError` | `querySelector` | 1805 |
| `app.js` | `#bindSubmit` | `querySelector` | 1819 |
| `app.js` | `.pass-tile` | `closest` | 1986 1991 1997 2002 |
| `app.js` | `.dex-form` | `closest` | 2008 |
| `app.js` | `[data-showcase-action]` | `closest` | 2012 |
| `app.js` | `[data-sub-back]` | `querySelectorAll` | 2022 |
| `app.js` | `button` | `closest` | 2044 |
| `app.js` | `button, a` | `closest` | 2069 |
| `app.js` | `[data-slide-index]` | `closest` | 2110 |
| `app.js` | `[data-notice-index]` | `closest` | 2118 |
| `app.js` | `[data-event-index]` | `closest` | 2124 |
| `app.js` | `button[data-series]` | `closest` | 2142 |
| `app.js` | `.rv` | `querySelector` | 2199 2295 |
| `app.js` | `.rv-skip` | `querySelector` | 2202 |
| `app.js` | `.tab-bar` | `querySelector` | 2262 |
| `card-viewer.js` | `selector`（非字面量） | `querySelector` | 132 |
| `card-viewer.js` | `button:not(:disabled, [hidden])` | `querySelectorAll` | 193 |
| `card-viewer.js` | `.cv-share` | `querySelector` | 193 |
| `card-viewer.js` | `button` | `closest` | 203 |
| `card-viewer.js` | `.cv-share` | `closest` | 204 |
| `card-viewer.js` | `[data-tool]` | `querySelectorAll` | 263 |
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
| `index.html` | `.boot-note` | `querySelector` | 47 |
| `index.html` | `#bootRetry` | `querySelector` | 48 |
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
| `reveal.js` | `.rv-view` | `querySelector` | 105 |
| `reveal.js` | `.rv-aura` | `querySelector` | 106 |
| `reveal.js` | `.rv-hint` | `querySelector` | 107 |
| `reveal.js` | `.hb-face img` | `querySelectorAll` | 306 |
| `reveal.js` | `.rv-wall` | `querySelector` | 311 |
| `reveal.js` | `.rv-spot` | `querySelector` | 312 |
| `reveal.js` | `img` | `querySelector` | 332 |
| `reveal.js` | `.hb` | `closest` | 380 |
| `share-card.js` | `selector`（非字面量） | `querySelector` | 67 |
| `share-card.js` | `button` | `closest` | 90 |
| `showcase.js` | `#showcaseContent` | `querySelector` | 6 |
| `showcase.js` | `[data-open]` | `querySelector` | 75 |
| `showcase.js` | `#showcaseOpen3d` | `querySelector` | 76 |
| `showcase.js` | `#showcaseCopyLink` | `querySelector` | 77 79 |
| `update.js` | `#meApp` | `querySelector` | 33 |
| `update.js` | `#entryApp` | `querySelector` | 34 |
| `update.js` | `span` | `querySelector` | 46 |
| `update.js` | `.me-value` | `querySelector` | 47 |
| `update.js` | `script[src*="app.js"]` | `querySelector` | 59 |
| `update.js` | `#modalBody` | `querySelector` | 72 |
| `update.js` | `[data-update="later"]` | `querySelector` | 73 |
| `update.js` | `[data-update="now"]` | `querySelector` | 77 127 |

## HTML id 索引

| 作用域 | id | HTML 中定义 | JS 模板中创建 | CSS 引用 | JS 引用 |
|---|---|---|---|---|---|
| `pass` | `almanacDay` | index.html:164 |  |  | home.js:34 |
| `pass` | `almanacLines` | index.html:165 |  |  | home.js:36 |
| `pass` | `almanacMonth` | index.html:164 |  |  | home.js:35 |
| `pass` | `asCancel` |  | app.js:1686 |  |  |
| `pass` | `asEnabled` |  | app.js:1686 |  |  |
| `pass` | `asHeavy` |  | app.js:1686 |  |  |
| `pass` | `asKeepLast` |  | app.js:1686 |  |  |
| `pass` | `asSave` |  | app.js:1686 |  |  |
| `pass` | `asSerial` |  | app.js:1686 |  |  |
| `pass` | `authConfirm` | index.html:96 |  |  | app.js:183 |
| `pass` | `authConfirmWrap` | index.html:96 |  |  | app.js:182 |
| `pass` | `authEmail` | index.html:94 |  |  | app.js:180 |
| `pass` | `authError` | index.html:97 |  |  | app.js:184 |
| `pass` | `authForm` | index.html:93 |  | ui.css:123 ui.css:124 ui.css:125 ui.css:126 | app.js:179 |
| `pass` | `authLoginTab` | index.html:89 |  |  | app.js:177 |
| `pass` | `authPassword` | index.html:95 |  |  | app.js:181 |
| `pass` | `authRegisterTab` | index.html:90 |  | ui.css:115 | app.js:178 |
| `pass` | `authSubmit` | index.html:98 |  |  | app.js:185 |
| `pass` | `autoSellBtn` | index.html:229 |  |  | app.js:236 |
| `pass` | `autoSellError` |  | app.js:1686 |  |  |
| `pass` | `balance` | index.html:126 |  | style.css:235 style.css:562 style.css:576 style.css:760 style.css:770 ui.css:36 | app.js:190 |
| `pass` | `balanceButton` | index.html:124 |  |  | app.js:189 |
| `pass` | `balanceExact` | index.html:130 |  |  | app.js:192 |
| `pass` | `balancePopover` | index.html:128 |  |  | app.js:191 |
| `pass` | `balanceWrap` | index.html:123 |  |  | app.js:188 |
| `pass` | `bindButton` | index.html:423 |  |  | app.js:194 |
| `pass` | `bindCancel` |  | app.js:1782 |  |  |
| `pass` | `bindConfirm` |  | app.js:1782 |  |  |
| `pass` | `bindEmail` |  | app.js:1782 |  |  |
| `pass` | `bindError` |  | app.js:1782 |  |  |
| `pass` | `bindForm` |  | app.js:1782 |  |  |
| `pass` | `bindPassword` |  | app.js:1782 |  |  |
| `pass` | `bindSubmit` |  | app.js:1782 |  |  |
| `pass` | `boot` | index.html:72 |  |  | app.js:173 |
| `pass` | `bootRetry` | index.html:76 |  |  | index.html:48 |
| `pass` | `collectionGrid` | index.html:410 |  | style.css:963 style.css:966 | app.js:246 |
| `pass` | `collectionIssue` | index.html:406 |  |  | app.js:245 |
| `pass` | `collectionShowcase` | index.html:409 |  |  | app.js:247 |
| `pass` | `collectionSummary` | index.html:403 |  |  | app.js:244 |
| `pass` | `deleteGuestButton` | index.html:443 |  |  | app.js:195 |
| `pass` | `deleteGuestCancel` |  | app.js:1515 |  |  |
| `pass` | `deleteGuestConfirm` |  | app.js:1515 |  |  |
| `pass` | `deleteGuestError` |  | app.js:1515 |  |  |
| `pass` | `drawBox` | index.html:220 |  |  | app.js:227 |
| `pass` | `drawCodexBtn` | index.html:221 |  |  | app.js:231 |
| `pass` | `drawConfirm` | index.html:459 |  |  | app.js:248 |
| `pass` | `drawConfirmCancel` | index.html:471 |  |  | app.js:254 |
| `pass` | `drawConfirmClose` | index.html:463 |  |  | app.js:253 |
| `pass` | `drawConfirmCost` | index.html:467 |  |  | app.js:251 |
| `pass` | `drawConfirmLeft` | index.html:468 |  |  | app.js:252 |
| `pass` | `drawConfirmOk` | index.html:472 |  |  | app.js:255 |
| `pass` | `drawConfirmPool` | index.html:466 |  |  | app.js:250 |
| `pass` | `drawConfirmTitle` | index.html:462 |  |  | app.js:249 |
| `pass` | `drawLede` | index.html:217 |  | draw.css:120 | app.js:226 |
| `pass` | `drawPoolNote` | index.html:218 |  |  | app.js:224 |
| `pass` | `drawResultsClose` | index.html:244 |  |  | app.js:239 |
| `pass` | `drawResultsPanel` | index.html:238 |  |  | app.js:238 |
| `pass` | `drawRoster` | index.html:223 |  |  | app.js:229 |
| `pass` | `drawRosterLit` | index.html:223 |  |  | app.js:230 |
| `pass` | `drawShowcase` | index.html:222 |  |  | app.js:228 |
| `pass` | `drawTitle` | index.html:216 |  |  | app.js:225 |
| `pass` | `drawWarehouseBtn` | index.html:230 |  |  | app.js:235 |
| `pass` | `entry` | index.html:79 |  |  | app.js:174 |
| `pass` | `entryApp` | index.html:104 |  |  | update.js:34 |
| `pass` | `entryTheme` | index.html:80 |  |  | app.js:205 |
| `pass` | `entryTitle` | index.html:85 |  |  |  |
| `pass` | `eventList` | index.html:207 |  |  | app.js:216 |
| `pass` | `eventMore` | index.html:205 |  |  | app.js:217 |
| `pass` | `friendCode` |  | ui-friends.js:154 |  | app.js:403 |
| `pass` | `fullscreenButton` | index.html:77 index.html:133 |  |  | app.js:203 app.js:665 app.js:730 |
| `pass` | `game` | index.html:110 |  |  | app.js:175 |
| `pass` | `guestButton` | index.html:101 |  |  | app.js:186 |
| `pass` | `guideCounter` | index.html:158 |  |  | app.js:213 |
| `pass` | `guideDots` | index.html:157 |  |  | app.js:212 |
| `pass` | `guideInfoClose` |  | app.js:1124 |  |  |
| `pass` | `guideMoreClose` |  | app.js:1173 |  |  |
| `pass` | `guideTrack` | index.html:154 |  |  | app.js:209 |
| `pass` | `hero` | index.html:214 |  |  |  |
| `pass` | `hHillA` |  | art-hero.js:7 |  |  |
| `pass` | `hHillB` |  | art-hero.js:7 |  |  |
| `pass` | `hInnGlow` |  | art-hero.js:7 |  |  |
| `pass` | `hLamp` |  | art-hero.js:7 |  |  |
| `pass` | `hMoon` |  | art-hero.js:7 |  |  |
| `pass` | `homeCodex` | index.html:168 |  |  | home.js:40 |
| `pass` | `homeCodexBar` | index.html:169 |  |  | home.js:41 |
| `pass` | `homeMarket` | index.html:179 |  |  | home.js:38 |
| `pass` | `homeRecent` | index.html:187 |  |  | home.js:39 |
| `pass` | `homeWelfare` | index.html:171 |  |  | home.js:37 |
| `pass` | `hRows` |  | art-hero.js:7 |  |  |
| `pass` | `hRowsGreen` |  | art-hero.js:7 |  |  |
| `pass` | `hSky` |  | art-hero.js:7 |  |  |
| `pass` | `hVignette` |  | art-hero.js:7 |  |  |
| `pass` | `hWater` |  | art-hero.js:7 |  |  |
| `pass` | `hWindow` |  | art-hero.js:7 |  |  |
| `pass` | `i-book` | index.html:59 |  |  |  |
| `pass` | `i-box` | index.html:58 |  |  |  |
| `pass` | `i-chevron` | index.html:70 |  |  |  |
| `pass` | `i-download` | index.html:69 |  |  |  |
| `pass` | `i-draw` | index.html:54 |  |  |  |
| `pass` | `i-edit` | index.html:61 |  |  |  |
| `pass` | `i-exit` | index.html:68 |  |  |  |
| `pass` | `i-farm` | index.html:55 |  |  |  |
| `pass` | `i-gift` | index.html:60 |  |  |  |
| `pass` | `i-home` | index.html:53 |  |  |  |
| `pass` | `i-lock` | index.html:67 |  |  |  |
| `pass` | `i-mail` | index.html:66 |  |  |  |
| `pass` | `i-market` | index.html:56 |  |  |  |
| `pass` | `i-me` | index.html:57 |  |  |  |
| `pass` | `i-moon` | index.html:64 |  |  |  |
| `pass` | `i-odds` | index.html:63 |  |  |  |
| `pass` | `i-sell` | index.html:62 |  |  |  |
| `pass` | `i-sun` | index.html:65 |  |  |  |
| `pass` | `iArch` |  | art-inn.js:7 |  |  |
| `pass` | `iBlur` |  | art-inn.js:7 |  |  |
| `pass` | `iCounter` |  | art-inn.js:7 |  |  |
| `pass` | `iCounterFront` |  | art-inn.js:7 |  |  |
| `pass` | `iHill` |  | art-inn.js:7 |  |  |
| `pass` | `iLampGlow` |  | art-inn.js:7 |  |  |
| `pass` | `iMoonGlow` |  | art-inn.js:7 |  |  |
| `pass` | `inventoryList` | index.html:391 |  |  | app.js:243 |
| `pass` | `inventorySummary` | index.html:388 |  |  | app.js:242 |
| `pass` | `iSky` |  | art-inn.js:7 |  |  |
| `pass` | `iVignette` |  | art-inn.js:7 |  |  |
| `pass` | `iWood` |  | art-inn.js:7 |  |  |
| `pass` | `logoutButton` | index.html:442 |  |  | app.js:196 |
| `pass` | `manyBtn` | index.html:235 |  |  | app.js:234 |
| `pass` | `marketAccount` | index.html:372 |  |  | market.js:104 |
| `pass` | `marketActions` | index.html:315 |  |  | market.js:89 |
| `pass` | `marketAmount` | index.html:321 |  |  | market.js:92 |
| `pass` | `marketBrief` | index.html:253 |  |  | market.js:68 |
| `pass` | `marketBuy` | index.html:331 |  |  | market.js:94 |
| `pass` | `marketBuyBox` | index.html:319 |  |  | market.js:90 |
| `pass` | `marketChange` | index.html:280 |  |  | market.js:76 |
| `pass` | `marketChart` | index.html:290 |  |  | market.js:81 |
| `pass` | `marketCode` | index.html:276 |  |  | market.js:73 |
| `pass` | `marketCrowdBar` | index.html:294 |  |  | market.js:85 |
| `pass` | `marketEstimate` | index.html:355 |  |  | market.js:101 |
| `pass` | `marketFilters` | index.html:255 |  |  | market.js:69 |
| `pass` | `marketFlash` | index.html:377 |  |  | market.js:108 |
| `pass` | `marketForm` | index.html:333 |  |  | market.js:95 |
| `pass` | `marketFrames` | index.html:285 |  |  | market.js:79 |
| `pass` | `marketIndicators` | index.html:286 |  |  | market.js:80 |
| `pass` | `marketLegend` | index.html:289 |  |  | market.js:141 |
| `pass` | `marketLeverages` | index.html:347 |  |  | market.js:98 |
| `pass` | `marketLong` | index.html:294 |  |  | market.js:83 |
| `pass` | `marketMargin` | index.html:339 |  |  | market.js:97 |
| `pass` | `marketMine` | index.html:295 |  |  | market.js:86 |
| `pass` | `marketModes` | index.html:310 |  |  | market.js:87 |
| `pass` | `marketName` | index.html:275 |  |  | market.js:72 |
| `pass` | `marketPanel` | index.html:374 |  |  | market.js:106 |
| `pass` | `marketPrice` | index.html:280 |  |  | market.js:75 |
| `pass` | `marketProtect` |  | market.js:707 |  |  |
| `pass` | `marketReadout` | index.html:292 |  |  | market.js:82 |
| `pass` | `marketRules` | index.html:369 |  |  | market.js:107 |
| `pass` | `marketSellBox` | index.html:329 |  |  | market.js:91 |
| `pass` | `marketSheetTitle` | index.html:307 |  |  | market.js:67 |
| `pass` | `marketShort` | index.html:294 |  |  | market.js:84 |
| `pass` | `marketSides` | index.html:334 |  |  | market.js:96 |
| `pass` | `marketSl` | index.html:352 |  |  | market.js:100 |
| `pass` | `marketSort` | index.html:262 |  |  | market.js:70 |
| `pass` | `marketSpotEstimate` | index.html:330 |  |  | market.js:93 |
| `pass` | `marketSpotForm` | index.html:314 |  |  | market.js:88 |
| `pass` | `marketStar` | index.html:277 |  |  | market.js:74 |
| `pass` | `marketStats` | index.html:281 |  |  | market.js:77 |
| `pass` | `marketSubmit` | index.html:356 |  |  | market.js:102 |
| `pass` | `marketSubs` | index.html:373 |  |  | market.js:105 |
| `pass` | `marketSymbols` | index.html:268 |  |  | market.js:71 |
| `pass` | `marketTabs` | index.html:363 |  |  | market.js:103 |
| `pass` | `marketTicker` | index.html:283 |  |  | market.js:78 |
| `pass` | `marketTip` | index.html:291 |  |  | market.js:141 |
| `pass` | `marketTp` | index.html:351 |  |  | market.js:99 |
| `pass` | `meApp` | index.html:439 |  |  | update.js:33 |
| `pass` | `meAutoSell` | index.html:430 |  |  | app.js:202 |
| `pass` | `meAvatar` | index.html:417 |  |  | app.js:197 |
| `pass` | `meCollection` | index.html:428 |  |  | app.js:201 |
| `pass` | `meInventory` | index.html:427 |  |  | app.js:200 |
| `pass` | `meName` | index.html:419 |  |  | app.js:198 |
| `pass` | `meStats` | index.html:424 |  |  | app.js:199 |
| `pass` | `modal` | index.html:449 |  |  | app.js:256 |
| `pass` | `modalBody` | index.html:455 |  |  | app.js:258 update.js:72 |
| `pass` | `modalClose` | index.html:453 |  |  | app.js:259 |
| `pass` | `modalRoot` | index.html:127 |  |  | app.js:34 |
| `pass` | `modalTitle` | index.html:452 |  |  | app.js:257 |
| `pass` | `myFarmId` |  | ui-friends.js:148 |  |  |
| `pass` | `noticeList` | index.html:197 |  |  | app.js:214 |
| `pass` | `noticeMore` | index.html:195 |  |  | app.js:215 |
| `pass` | `oddsBtn` | index.html:228 |  |  | app.js:237 |
| `pass` | `oddsClose` |  | app.js:1764 |  |  |
| `pass` | `playerLine` | index.html:420 |  |  | app.js:193 |
| `pass` | `poolList` | index.html:212 |  |  | app.js:223 |
| `pass` | `protectSl` |  | market.js:707 |  |  |
| `pass` | `protectTp` |  | market.js:707 |  |  |
| `pass` | `recoverCancel` |  | app.js:1390 |  |  |
| `pass` | `recoverCode` |  | app.js:1390 |  |  |
| `pass` | `recoverEmail` |  | app.js:1390 |  |  |
| `pass` | `recoverError` |  | app.js:1390 |  |  |
| `pass` | `recoverForm` |  | app.js:1390 |  |  |
| `pass` | `recoverLink` | index.html:103 |  |  | app.js:187 |
| `pass` | `recoverPassword` |  | app.js:1390 |  |  |
| `pass` | `recoverRepeat` |  | app.js:1390 |  |  |
| `pass` | `recoverSubmit` |  | app.js:1390 |  |  |
| `pass` | `results` | index.html:246 |  |  | app.js:241 |
| `pass` | `resultSummary` | index.html:242 |  |  | app.js:240 |
| `pass` | `showcaseAutoBtn` |  | app.js:1006 |  |  |
| `pass` | `showcaseContent` | showcase.html:19 |  |  | showcase.js:6 |
| `pass` | `showcaseCopyLink` |  | showcase.js:65 |  |  |
| `pass` | `showcaseOpen3d` |  | showcase.js:65 |  |  |
| `pass` | `singleBtn` | index.html:233 |  |  | app.js:232 |
| `pass` | `tenBtn` | index.html:234 |  |  | app.js:233 |
| `pass` | `themeToggle` | index.html:435 |  |  | app.js:204 |
| `pass` | `themeWash` | index.html:479 |  |  | app.js:206 |
| `pass` | `toast` | index.html:477 |  |  | app.js:260 |
| `pass` | `toastRoot` | index.html:128 |  |  | app.js:35 |
| `pass` | `topBag` | index.html:66 |  |  | app.js:171 |
| `pass` | `topCoin` | index.html:61 |  |  | app.js:163 |
| `pass` | `topInbox` | index.html:75 |  |  | app.js:177 |
| `pass` | `topProfile` | index.html:84 |  |  | app.js:182 |
| `pass` | `view-collection` | index.html:395 |  |  | app.js:221 |
| `pass` | `view-draw` | index.html:211 |  |  | app.js:218 |
| `pass` | `view-guide` | index.html:151 |  |  | app.js:208 home.js:33 |
| `pass` | `view-inventory` | index.html:380 |  |  | app.js:220 |
| `pass` | `view-market` | index.html:250 |  |  | app.js:219 market.js:65 market.js:66 |
| `pass` | `view-me` | index.html:414 |  |  | app.js:222 |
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
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):143 | `button` | `data-view` | `guide` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):144 | `button` | `data-view` | `draw` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):145 | `button` | `data-view` | `farm` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):146 | `button` | `data-view` | `market` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):147 | `button` | `data-view` | `me` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):167 | `button` | `data-home-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):177 | `button` | `data-home-symbol` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):185 | `button` | `data-home-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):256 | `button` | `data-filter` | `all` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):257 | `button` | `data-filter` | `star` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):258 | `button` | `data-filter` | `futures` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):259 | `button` | `data-filter` | `equity` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):263 | `button` | `data-sort` | `name` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):265 | `button` | `data-sort` | `price` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):266 | `button` | `data-sort` | `change` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):274 | `button` | `data-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):283 | `button#marketTicker` | `data-open-feed` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):299 | `button` | `data-sheet` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):300 | `button` | `data-sheet` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):302 | `div` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):308 | `button` | `data-sheet-close` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):311 | `button` | `data-mode` | `spot` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):312 | `button` | `data-mode` | `lever` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):316 | `button` | `data-action` | `buy` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):317 | `button` | `data-action` | `sell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):320 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):323 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):324 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):325 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):326 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):335 | `button` | `data-side` | `long` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):336 | `button` | `data-side` | `short` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):338 | `span` | `data-available` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):341 | `button` | `data-share` | `0.1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):342 | `button` | `data-share` | `0.25` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):343 | `button` | `data-share` | `0.5` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):344 | `button` | `data-share` | `1` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):364 | `button` | `data-tab` | `quotes` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):365 | `button` | `data-tab` | `positions` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):366 | `button` | `data-tab` | `feed` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):367 | `button` | `data-tab` | `rank` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):382 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):397 | `button` | `data-sub-back` | `` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):416 | `button` | `data-action` | `profile` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):427 | `button` | `data-view` | `inventory` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):428 | `button` | `data-view` | `collection` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):429 | `button` | `data-action` | `welfare` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):430 | `button` | `data-action` | `autosell` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):431 | `button` | `data-action` | `odds` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | `button#meApp` | `data-action` | `app` |

## JS 字符串 / 模板里的 data-* 属性

| 文件 | 属性 | 出现的值 | 行 |
|---|---|---|---|
| `render.js` | `data-key` | `${esc(card.key)}` | 16 |
| `render.js` | `data-serial` | `${esc(card.serial)}` | 16 |
| `render.js` | `data-name` |  | 16 |
| `app.js` | `data-series` | `${number}` | 755 |
| `app.js` | `data-result-index` | `${index}` | 889 |
| `app.js` | `data-instance-id` | `${esc(item.instance_id)}` | 917 |
| `app.js` | `data-showcase-action` | `draw` `view` `pick` `share` `reset` | 947 961 970 |
| `app.js` | `data-showcase-instance` | `${esc(item.instance_id)}` | 982 |
| `app.js` | `data-card-key` | `${esc(card.key)}` | 1093 |
| `app.js` | `data-source` | `${issue.number}` | 1104 |
| `app.js` | `data-welfare` | `checkin` `relief` | 1135 |
| `app.js` | `data-slide-index` | `${index}` | 1223 |
| `app.js` | `data-guide-dot` | `${index}` | 1236 |
| `app.js` | `data-notice-index` | `${index}` | 1239 |
| `app.js` | `data-event-index` | `${index}` | 1247 |
| `app.js` | `data-as-enabled` | `${tier}` | 1681 1720 |
| `app.js` | `data-as-keep` | `${tier}` | 1681 1721 |
| `card-viewer.js` | `data-close` |  | 104 |
| `card-viewer.js` | `data-share` |  | 104 |
| `card-viewer.js` | `data-tool` | `flip` `light` `close` `${tool}` | 104 153 239 |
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
| `reveal.js` | `data-index` | `${index}` | 299 |
| `reveal.js` | `data-fallback` | `${esc(card.fallback)}` | 299 |
| `share-card.js` | `data-send` |  | 58 |
| `share-card.js` | `data-save` |  | 58 |
| `share-card.js` | `data-copy` |  | 58 |
| `share-card.js` | `data-leave` |  | 58 |
| `showcase.js` | `data-open` |  | 65 |
| `update.js` | `data-update` | `later` `now` | 67 73 77 127 |
| `shader-bench.mjs` | `data-dir` |  | 70 |
| `sync-farm.mjs` | `data-theme` | `light` | 34 75 |

## JS 中读写的 dataset 键

| 位置 | 所在函数 | 对象 | 键 |
|---|---|---|---|
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):154 | [`document.body.dataset.mode =`](06-design-code.md#u-76a872ecc8) | `document.body` | `mode` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`design/card3d/index.html`](06-design-code.md#f-2820f42f84):164 | [`document.querySelectorAll('.dock-btn').…`](06-design-code.md#u-76f4a825f0) | `button` | `action` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1015 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-0e980b4f20) | `button` | `showcaseInstance` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1148 | [`button.addEventListener('click') callba…`](03-frontend-js.md#u-4c155adb9d) | `button` | `welfare` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1278 | [`refs.navLinks.findIndex(fn) callback`](03-frontend-js.md#u-ce2038765d) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1282 | [`setView`](03-frontend-js.md#u-1c1c1931eb) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1987 | [`refs.results.addEventListener('click') …`](03-frontend-js.md#u-0279762c99) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1994 | [`refs.results.addEventListener('keydown'…`](03-frontend-js.md#u-e7666f4466) | `card` | `resultIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1998 | [`refs.inventoryList.addEventListener('cl…`](03-frontend-js.md#u-88889ad0ea) | `card` | `instanceId` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2005 | [`refs.inventoryList.addEventListener('ke…`](03-frontend-js.md#u-b91581b0ac) | `card` | `instanceId` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2009 | [`refs.collectionGrid.addEventListener('c…`](03-frontend-js.md#u-6e731c7efa) | `form` | `cardKey` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2014 | [`refs.collectionShowcase.addEventListene…`](03-frontend-js.md#u-55ead063d2) | `button` | `showcaseAction` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2041 | [`link.addEventListener('click') callback`](03-frontend-js.md#u-5fdbbd7ed2) | `link` | `view` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2112 | [`refs.guideTrack.addEventListener('click…`](03-frontend-js.md#u-e5e129d2e1) | `button` | `slideIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2120 | [`refs.noticeList.addEventListener('click…`](03-frontend-js.md#u-4ca92d335f) | `button` | `noticeIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2126 | [`refs.eventList.addEventListener('click'…`](03-frontend-js.md#u-22ec635cf1) | `button` | `eventIndex` |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2144 | [`refs.poolList.addEventListener('click')…`](03-frontend-js.md#u-86ce2e15eb) | `button` | `series` |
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
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):97 | [`playBox`](03-frontend-js.md#u-380dc45078) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):203 | [`open`](03-frontend-js.md#u-7ede349384) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):240 | [`ui.skip.onclick`](03-frontend-js.md#u-ee879dca17) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):296 | [`playWall`](03-frontend-js.md#u-698bdf2a87) | `ui.root` | `kind` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):308 | [`image.addEventListener('error') callback`](03-frontend-js.md#u-2f28f33ce6) | `image` | `fallback` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):381 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-e6fc89ff0d) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):381 | [`grid.addEventListener('click') callback`](03-frontend-js.md#u-e6fc89ff0d) | `box` | `index` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):390 | [`grid.addEventListener('pointermove') ca…`](03-frontend-js.md#u-35a70d5662) | `ui.root` | `phase` |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):408 | [`ui.skip.onclick`](03-frontend-js.md#u-8de217e561) | `ui.root` | `phase` |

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
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):76 | button | `button` |  | `bootRetry` | 重新加载 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):80 | button | `button` |  | `entryTheme` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):89 | button | `button` |  | `authLoginTab` | 登录 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):90 | button | `button` |  | `authRegisterTab` | 注册 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):94 | input | `email` |  | `authEmail` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):95 | input | `password` |  | `authPassword` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):96 | input | `password` |  | `authConfirm` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):98 | button | `submit` |  | `authSubmit` | 登录 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):101 | button | `button` |  | `guestButton` | 先逛逛，游客进入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):103 | button | `button` |  | `recoverLink` | 找回密码 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):124 | button | `button` |  | `balanceButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):133 | button | `button` |  | `fullscreenButton` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):143 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):144 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):145 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):146 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):147 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):167 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):177 | button | `button` |  |  | 去股市 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):185 | button | `button` |  |  | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):195 | button | `button` |  | `noticeMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):205 | button | `button` |  | `eventMore` | 更多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):221 | button | `button` |  | `drawCodexBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):228 | button | `button` |  | `oddsBtn` | 概率 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):229 | button | `button` |  | `autoSellBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):230 | button | `button` |  | `drawWarehouseBtn` | 仓库 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):233 | button | `button` |  | `singleBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):234 | button | `button` |  | `tenBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):235 | button | `button` |  | `manyBtn` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):244 | button | `button` |  | `drawResultsClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):253 | button | `button` |  | `marketBrief` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):256 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):257 | button | `button` |  |  | 自选 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):258 | button | `button` |  |  | 期货 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):259 | button | `button` |  |  | 股票 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):263 | button | `button` |  |  | 名称 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):265 | button | `button` |  |  | 最新价 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):266 | button | `button` |  |  | 涨跌幅 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):274 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):277 | button | `button` |  | `marketStar` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):283 | button | `button` |  | `marketTicker` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):299 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):300 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):308 | button | `button` |  |  | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):311 | button | `button` |  |  | 囤股 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):312 | button | `button` |  |  | 杠杆 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):316 | button | `button` |  |  | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):317 | button | `button` |  |  | 卖出 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):321 | input | `number` |  | `marketAmount` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):323 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):324 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):325 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):326 | button | `button` |  |  | 全部 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):331 | button | `submit` |  | `marketBuy` | 买入 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):335 | button | `button` |  |  | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):336 | button | `button` |  |  | 做空 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):339 | input | `number` |  | `marketMargin` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):341 | button | `button` |  |  | 10% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):342 | button | `button` |  |  | 25% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):343 | button | `button` |  |  | 50% |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):344 | button | `button` |  |  | 梭哈 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):351 | input | `number` |  | `marketTp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):352 | input | `number` |  | `marketSl` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):356 | button | `submit` |  | `marketSubmit` | 做多 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):364 | button | `button` |  |  | 行情 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):365 | button | `button` |  |  | 持仓 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):366 | button | `button` |  |  | 资讯 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):367 | button | `button` |  |  | 榜单 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):369 | button | `button` |  | `marketRules` | 规则 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):382 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):397 | button | `button` |  |  | 返回 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):406 | select |  |  | `collectionIssue` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):416 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):423 | button | `button` |  | `bindButton` | 绑定账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):427 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):428 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):429 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):430 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):431 | button | `button` |  |  |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):435 | button | `button` |  | `themeToggle` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | button | `button` |  | `meApp` |  |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):442 | button | `button` |  | `logoutButton` | 退出账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):443 | button | `button` |  | `deleteGuestButton` | 注销游客账号 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):453 | button | `button` |  | `modalClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):463 | button | `button` |  | `drawConfirmClose` | × |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):471 | button | `button` |  | `drawConfirmCancel` | 取消 |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):472 | button | `button` |  | `drawConfirmOk` | 确认抽卡 |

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
| [`app/draw.js`](02-backend.md#f-4d730287a9):8 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/draw.js`](02-backend.md#f-4d730287a9):9 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):8 | `node:crypto` | 外部模块 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):9 | `node:fs` | 外部模块 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):10 | `node:vm` | 外部模块 |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):11 | `./db.js` | [`app/db.js`](02-backend.md#f-c18ecdc614) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):12 | `./errors.js` | [`app/errors.js`](02-backend.md#f-e9332ddcda) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):13 | `./profile.js` | [`app/profile.js`](02-backend.md#f-cac0d9f37d) |
| [`app/farm.js`](02-backend.md#f-91f4013c4d):14 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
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
| [`app/server.js`](02-backend.md#f-75230ab44c):31 | `./release.js` | [`app/release.js`](02-backend.md#f-39429b437c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):32 | `./showcase.js` | [`app/showcase.js`](02-backend.md#f-0bc54b6e4c) |
| [`app/server.js`](02-backend.md#f-75230ab44c):33 | `./auth.js` | [`app/auth.js`](02-backend.md#f-e8a50a699f) |
| [`app/server.js`](02-backend.md#f-75230ab44c):46 | `./state.js` | [`app/state.js`](02-backend.md#f-607e749407) |
| [`app/server.js`](02-backend.md#f-75230ab44c):47 | `./stubs.js` | [`app/stubs.js`](02-backend.md#f-1b08db705e) |
| [`app/server.js`](02-backend.md#f-75230ab44c):53 | `./util.js` | [`app/util.js`](02-backend.md#f-232b5e880d) |
| [`app/server.js`](02-backend.md#f-75230ab44c):54 | `./welfare.js` | [`app/welfare.js`](02-backend.md#f-3d3e3342a2) |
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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1 | `./card-viewer.js?v=20261229-79` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):2 | `./market.js?v=20261229-79` | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):3 | `./home.js?v=20261229-79` | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):4 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):5 | `./draw-stage.js?v=20261229-79` | [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):6 | `./reveal.js?v=20261229-79` | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):7 | `./update.js?v=20261229-79` | [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):8 | `./avatar.js?v=20261229-79` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):9 | `./profile-edit.js?v=20261229-79` | [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):10 | `./copy.js?v=20261229-79` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):11 | `./motion.js?v=20261229-79` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):12 | `./pass-traits.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):2 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):2 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):3 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):4 | `./card-badge.js?v=20261229-79` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):5 | `./card-face.js?v=20261229-79` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):6 | `./card-words.js?v=20261229-79` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):7 | `./pass-traits.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):8 | `./motion.js?v=20261229-79` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):9 | `./share-card.js?v=20261229-79` | [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):2 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):3 | `./card-badge.js?v=20261229-79` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a):4 | `./card-face.js?v=20261229-79` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):3 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):8 | `./avatar.js?v=20261229-79` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):9 | `./market-chart.js?v=20261229-79` | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):2 | `./card-badge.js?v=20261229-79` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):3 | `./card-face.js?v=20261229-79` | [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):4 | `./card-layers.js?v=20261229-79` | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):5 | `./card-words.js?v=20261229-79` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):6 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):7 | `./pass-traits.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):2 | `./pass-model.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):3 | `./pass-traits.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):4 | `./pass-glow.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):5 | `./foley.js?v=20261229-79` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):2 | `./card-badge.js?v=20261229-79` | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):3 | `./card-words.js?v=20261229-79` | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):4 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):5 | `./pass-art.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):6 | `./pass-shader.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):7 | `./pass-traits.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):8 | `./pass-wear.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):2 | `./pass-effects.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):3 | `./pass-letters.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) |
| [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d):5 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d):6 | `./pass-effects.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) |
| [`public/_v024/minigames/pass/profile-edit.js`](03-frontend-js.md#f-8dabb4dc91):6 | `./avatar.js?v=20261229-79` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):3 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):4 | `./motion.js?v=20261229-79` | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):5 | `./foley.js?v=20261229-79` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):6 | `./pass-traits.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/share-card.js`](03-frontend-js.md#f-584053fb2b):3 | `./copy.js?v=20261229-79` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):1 | `./card-viewer.js?v=20261229-79` | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):2 | `./pass-traits.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):3 | `./avatar.js?v=20261229-79` | [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047) |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):4 | `./copy.js?v=20261229-79` | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):3 | `./vendor/three.module.min.js` | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):4 | `./box-art.js?v=20261229-79` | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):5 | `./pass-model.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):6 | `./pass-art.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):7 | `./pass-glow.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):8 | `./foley.js?v=20261229-79` | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) |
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
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):9 | `node:child_process` | 外部模块 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):10 | `node:fs` | 外部模块 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):11 | `node:path` | 外部模块 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):12 | `node:url` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):10 | `node:child_process` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):11 | `node:fs` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):12 | `node:http` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):13 | `node:os` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):14 | `node:path` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):15 | `node:url` | 外部模块 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):16 | `../app/catalog.js` | [`app/catalog.js`](02-backend.md#f-46d4d69acf) |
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
| `from functools import cache` | `design/card3d-all/make-stars.py` |
| `from pathlib import Path` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import argparse` | `design/card3d-all/make-cards.py` |
| `import cv2` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import hashlib` | `design/card3d-all/make-cards.py` |
| `import importlib` | `design/card3d-all/make-cards.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import io` | `design/card3d-all/make-figure.py` |
| `import json, os` | `design/card3d-all/crop-print-sheets.py` |
| `import json` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import numpy as np` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import onnxruntime as ort` | `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-people.py` |
| `import os` | `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `import re` | `design/card3d-all/make-cards.py` |
| `import shutil` | `design/card3d-all/make-cards.py` |
| `import subprocess` | `design/card3d-all/make-cards.py` |
| `import sys` | `design/card3d-all/make-cards.py` `design/card3d-all/make-cutout.py` `design/card3d-all/make-depth.py` `design/card3d-all/make-figure.py` `design/card3d-all/make-people.py` `design/card3d-all/make-stars.py` |
| `import urllib.error` | `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `import urllib.parse` | `design/card3d-all/make-figure.py` |
| `import urllib.request` | `design/card3d-all/make-cards.py` `design/card3d-all/make-figure.py` |
| `node:assert/strict` | `test/account.test.mjs` `test/code-style.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` |
| `node:child_process` | `android/build.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/upgrade.test.mjs` `tools/code-style.mjs` `tools/shader-bench.mjs` |
| `node:crypto` | `app/draw.js` `app/farm.js` `app/market-engine.js` `app/password.js` `app/util.js` |
| `node:events` | `test/dev.test.mjs` `test/upgrade.test.mjs` |
| `node:fs` | `android/build.mjs` `app/catalog.js` `app/db.js` `app/dev.js` `app/farm.js` `app/state.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/code-style.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:fs/promises` | `app/release.js` |
| `node:http` | `app/dev.js` `test/dev.test.mjs` `tools/shader-bench.mjs` |
| `node:net` | `test/dev.test.mjs` |
| `node:os` | `android/build.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/shader-bench.mjs` |
| `node:path` | `android/build.mjs` `app/catalog.js` `app/config.js` `app/db.js` `app/dev.js` `app/release.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/render-print-sheets.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `test/account.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` `tools/code-style.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
| `node:test` | `test/account.test.mjs` `test/code-style.test.mjs` `test/dev.test.mjs` `test/farm-engine.test.mjs` `test/farm.test.mjs` `test/market-engine.test.mjs` `test/market.test.mjs` `test/release.test.mjs` `test/upgrade.test.mjs` |
| `node:url` | `android/build.mjs` `app/config.js` `app/db.js` `app/dev.js` `design/card3d-all/build-cards.mjs` `design/card3d-all/download-print-art.mjs` `design/card3d-all/render-cards-fast.mjs` `design/card3d-all/render-cards-print.mjs` `design/card3d-all/render-cards-skip.mjs` `design/card3d-all/render-cards.mjs` `design/card3d-all/resolve-art.mjs` `design/card3d-all/resolve-print.mjs` `test/code-style.test.mjs` `test/farm-engine.test.mjs` `tools/code-style.mjs` `tools/shader-bench.mjs` `tools/sync-farm.mjs` |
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
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):9 | `<link href>` | `../favicon.svg` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):28 | `<link href>` | `css/base.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):29 | `<link href>` | `css/overview.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/overview.css`](05-frontend-css.md#f-69fe19e06c) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):30 | `<link href>` | `css/farm.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/farm.css`](05-frontend-css.md#f-95ce087537) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):31 | `<link href>` | `css/ranch.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/ranch.css`](05-frontend-css.md#f-61f80bc776) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):32 | `<link href>` | `css/inn.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/inn.css`](05-frontend-css.md#f-8123613e2f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):33 | `<link href>` | `css/overlays.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/overlays.css`](05-frontend-css.md#f-0c27bd146c) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):34 | `<link href>` | `css/friends.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/friends.css`](05-frontend-css.md#f-9344542fe9) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):35 | `<link href>` | `css/process.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/process.css`](05-frontend-css.md#f-907c28e674) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):36 | `<link href>` | `css/responsive.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/responsive.css`](05-frontend-css.md#f-ea88775ab2) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):37 | `<link href>` | `css/farm-compact.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):38 | `<link href>` | `css/ui-refresh.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):39 | `<link href>` | `css/light.css?v=20261229-79` | [`public/_v024/minigames/pass/farm/css/light.css`](05-frontend-css.md#f-93d8930022) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):43 | `<a href>` | `../` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):80 | `<a href>` | `../` | **仓库内不存在** |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):132 | `<script src>` | `js/data.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/data.js`](03-frontend-js.md#f-3e5e698b92) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):133 | `<script src>` | `js/engine-state.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/engine-state.js`](03-frontend-js.md#f-ecb0ed234b) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):134 | `<script src>` | `js/engine-farm.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/engine-farm.js`](03-frontend-js.md#f-1f5f7807f9) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):135 | `<script src>` | `js/engine-ranch.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/engine-ranch.js`](03-frontend-js.md#f-ebb9d9d8fd) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):136 | `<script src>` | `js/engine-pond.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/engine-pond.js`](03-frontend-js.md#f-8c94478873) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):137 | `<script src>` | `js/engine-inn.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/engine-inn.js`](03-frontend-js.md#f-81ee7900c4) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):138 | `<script src>` | `js/art-icons.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):139 | `<script src>` | `js/art-creatures.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/art-creatures.js`](03-frontend-js.md#f-d89bc04ea5) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):140 | `<script src>` | `js/art-assets.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):141 | `<script src>` | `js/art-hero.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/art-hero.js`](03-frontend-js.md#f-e5b5065e44) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):142 | `<script src>` | `js/art-inn.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/art-inn.js`](03-frontend-js.md#f-a4d88b093b) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):143 | `<script src>` | `js/ui-shared.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-shared.js`](03-frontend-js.md#f-3de28b8e31) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):144 | `<script src>` | `js/ui-overview.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):145 | `<script src>` | `js/ui-farm.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):146 | `<script src>` | `js/ui-ranch.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):147 | `<script src>` | `js/ui-process.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):148 | `<script src>` | `js/ui-inn.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):149 | `<script src>` | `js/ui-modals.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):150 | `<script src>` | `js/ui-friends.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) |
| [`public/_v024/minigames/pass/farm/index.html`](04-frontend-html.md#f-9b1cdd7149):151 | `<script src>` | `js/app.js?v=20261229-79` | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):9 | `<link href>` | `./favicon.svg?v=20261229-79` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):10 | `<link href>` | `./icon-180.png?v=20261229-79` | [`public/_v024/minigames/pass/icon-180.png`](12-assets-list.md#f-3a7188fc90) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):11 | `<link href>` | `./manifest.webmanifest?v=20261229-79` | [`public/_v024/minigames/pass/manifest.webmanifest`](04-frontend-html.md#f-496277817a) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):12 | `<link href>` | `./style.css?v=20261229-79` | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):13 | `<link href>` | `./market.css?v=20261229-79` | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):14 | `<link href>` | `./ui.css?v=20261229-79` | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):15 | `<link href>` | `./draw.css?v=20261229-79` | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):16 | `<link href>` | `./reveal.css?v=20261229-79` | [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):17 | `<link href>` | `./card-viewer.css?v=20261229-79` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):73 | `<img src>` | `./favicon.svg?v=20261229-79` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):80 | `<use href>` | `#i-moon` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):80 | `<use href>` | `#i-sun` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | `<img src>` | `./media/thumbs/char_010_chen_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_010_chen_2.jpg`](12-assets-list.md#f-bf170d4056) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | `<img src>` | `./media/thumbs/char_4247_oxi_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_4247_oxi_2.jpg`](12-assets-list.md#f-67d90690fa) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | `<img src>` | `./media/thumbs/char_113_cqbw_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_113_cqbw_2.jpg`](12-assets-list.md#f-a57b065712) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | `<img src>` | `./media/thumbs/char_400_weedy_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_400_weedy_2.jpg`](12-assets-list.md#f-67a9f0b4ad) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):81 | `<img src>` | `./media/thumbs/char_002_amiya_2.jpg` | [`public/_v024/minigames/pass/media/thumbs/char_002_amiya_2.jpg`](12-assets-list.md#f-fcd27b87c6) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):84 | `<img src>` | `./favicon.svg?v=20261229-79` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):94 | `<use href>` | `#i-mail` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):95 | `<use href>` | `#i-lock` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):96 | `<use href>` | `#i-lock` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):104 | `<a href>` | `./api/app_download` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):114 | `<img src>` | `./favicon.svg?v=20261229-79` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):143 | `<use href>` | `#i-home` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):144 | `<use href>` | `#i-draw` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):145 | `<use href>` | `#i-farm` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):146 | `<use href>` | `#i-market` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):147 | `<use href>` | `#i-me` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):228 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):229 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):230 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):419 | `<use href>` | `#i-edit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):427 | `<use href>` | `#i-box` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):427 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):428 | `<use href>` | `#i-book` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):428 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):429 | `<use href>` | `#i-gift` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):429 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):430 | `<use href>` | `#i-sell` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):430 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):431 | `<use href>` | `#i-odds` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):431 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):434 | `<use href>` | `#i-moon` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | `<use href>` | `#i-download` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):439 | `<use href>` | `#i-chevron` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):442 | `<use href>` | `#i-exit` | **仓库内不存在** |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):481 | `<script src>` | `./app.js?v=20261229-79` | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):9 | `<link href>` | `./favicon.svg?v=20261229-79` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):10 | `<link href>` | `./showcase.css?v=20261229-79` | [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):11 | `<link href>` | `./card-viewer.css?v=20261229-79` | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):16 | `<img src>` | `./favicon.svg?v=20261229-79` | [`public/_v024/minigames/pass/favicon.svg`](04-frontend-html.md#f-6aa6de3e21) |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):17 | `<a href>` | `./` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906):23 | `<script src>` | `./showcase.js?v=20261229-79` | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):6 | `<base href>` | `/new/` | **仓库内不存在** |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):2 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):3 | `url() in src` | `./fonts/print-latin.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):4 | `url() in src` | `./fonts/print-sc.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a):5 | `url() in src` | `./fonts/print-narrow.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):7 | `url() in src` | `./fonts/yyz-serif.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/yyz-serif.woff2`](04-frontend-html.md#f-7398ebf86a) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):13 | `url() in src` | `./fonts/print-latin.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/print-latin.woff2`](04-frontend-html.md#f-2b6f18994a) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):19 | `url() in src` | `./fonts/print-sc.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/print-sc.woff2`](04-frontend-html.md#f-81ecbd5067) |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):25 | `url() in src` | `./fonts/print-narrow.woff2?v=20261229-79` | [`public/_v024/minigames/pass/fonts/print-narrow.woff2`](04-frontend-html.md#f-4dd4c61e8b) |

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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):1032 | `./showcase.html` | [`public/_v024/minigames/pass/showcase.html`](04-frontend-html.md#f-10efc68906) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):11 | `./pass-inspect.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c) |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):11 | `./pass-art.js?v=20261229-79` | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) |
| [`public/_v024/minigames/pass/draw-stage.js`](03-frontend-js.md#f-ee77c81558):35 | `./unbox.js?v=20261229-79` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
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
| [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7):15 | `./unbox.js?v=20261229-79` | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) |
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
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):12 | `/old/vendor/three.module.min.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):13 | `/new/vendor/three.module.min.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):16 | `/old/pass-model.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):17 | `/new/pass-model.js` | 运行时路径 / 仓库内不存在 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):43 | `tools/shader-bench.html` | [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8) |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):45 | `.js` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):27 | `farm-catalog.json` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):107 | `index.html` | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):107 | `light.css` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):108 | `base.css` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):117 | `data.js` | 运行时路径 / 仓库内不存在 |
| [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802):121 | `light.css` | 运行时路径 / 仓库内不存在 |
| [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd):799 | `../`（html-in-js:href） | 运行时路径 / 仓库内不存在 |

### JS 中拼接的路径模板

| 位置 | 模板 | 命中的仓库文件数 |
|---|---|---|
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):62 | `src/app/arkpass/${name}` | — |
| [`android/build.mjs`](10-deploy-meta.md#f-d790f97635):63 | `classes/app/arkpass/${name}` | — |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):78 | `./media/thumbs/${operator.id}_${stage}.jpg` | 1062 |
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
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):423 | `./api/${path}` | — |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):503 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/avatar.js`](03-frontend-js.md#f-b0f5c85047):16 | `./api/avatar/${avatar}` | — |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):675 | `url("${ctx.canvas.toDataURL('image/png')}")` | — |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):140 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72):230 | `./media/cards/${card.id}.jpg` | 407 |
| [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84):43 | `./api/public_showcase/${encodeURIComponent(player)}` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):56 | `${HOME}media/thumbs/char_002_amiya_1.jpg?v=7` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):67 | `${HOME}farm/${url}` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):68 | `${HOME}farm/assets/customers/yifeng.webp` | 0 |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):73 | `${HOME}api/catalog` | — |
| [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70):76 | `${HOME}api/${name}` | — |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):20 | `/${side}/pass-art.js` | 0 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):45 | `${base}:${site}/${file}` | — |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):84 | `http://127.0.0.1:${port}/json/list` | — |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):128 | `http://127.0.0.1:${server.address().port}/bench` | — |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):146 | `${name}-${view}-${side}.png` | 0 |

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
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):21 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`app/catalog.js`](02-backend.md#f-46d4d69acf):30 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 文件名 |
| [`app/config.js`](02-backend.md#f-ac5176d362):20 | [`data/seed-state.json`](08-data.md#f-8b7f2f70cc) | 文件名 |
| [`app/config.js`](02-backend.md#f-ac5176d362):21 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 文件名 |
| [`app/db.js`](02-backend.md#f-c18ecdc614):8 | [`sql/sqlite-schema.sql`](09-sql.md#f-3869af7563) | 文件名 |
| [`app/dev.js`](02-backend.md#f-533c6ec596):3 | [`deploy/ark-game.nginx.conf`](10-deploy-meta.md#f-7899303cbe) | 完整路径 |
| [`app/draw.js`](02-backend.md#f-4d730287a9):55 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 文件名 |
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
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):3 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):27 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):27 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):86 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):104 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):171 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):173 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):176 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):182 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):184 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):200 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):202 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):203 | [`design/card3d-all/make-cutout.py`](06-design-code.md#f-c17ab7df34) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):204 | [`design/card3d-all/make-figure.py`](06-design-code.md#f-c82105049c) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):205 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):206 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):207 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):208 | [`app/catalog.js`](02-backend.md#f-46d4d69acf) | 完整路径 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):208 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 文件名 |
| [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378):226 | [`design/card3d-all/requirements.txt`](07-design-data.md#f-47abd9913c) | 完整路径 |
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
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):32 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):35 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):206 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):286 | [`data/catalog.json`](08-data.md#f-1ae6b22425) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):288 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):335 | [`data/card-assets.json`](08-data.md#f-38644af639) | 完整路径 |
| [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f):335 | [`design/card3d-all/card-assets.json`](07-design-data.md#f-0189182de6) | 完整路径 |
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
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):10 | [`app/server.js`](02-backend.md#f-75230ab44c) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):11 | [`app/dev.js`](02-backend.md#f-533c6ec596) | 完整路径 |
| [`package.json`](10-deploy-meta.md#f-7030d0b2f7):12 | [`app/admin.js`](02-backend.md#f-fefad14ecf) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):482 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 文件名 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):575 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 完整路径 |
| [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608):689 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 完整路径 |
| [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401):3 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):1 | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) | 文件名 |
| [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4):18 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):1 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):1 | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) | 文件名 |
| [`public/_v024/minigames/pass/card-face.js`](03-frontend-js.md#f-2ba62f7a15):1 | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | 文件名 |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):1 | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) | 文件名 |
| [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1):2 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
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
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):21 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d):2 | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | 文件名 |
| [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41):1 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):1 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):2 | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) | 文件名 |
| [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4):165 | [`design/card3d-all/make-stars.py`](06-design-code.md#f-65bb56b07f) | 文件名 |
| [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954):1 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-inspect.js`](03-frontend-js.md#f-796b92f88c):1 | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/card-words.js`](03-frontend-js.md#f-0b8303225a) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):1 | [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7) | 文件名 |
| [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc):87 | [`public/_v024/minigames/pass/card-badge.js`](03-frontend-js.md#f-474d50e5f4) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | 文件名 |
| [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8):2 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):1 | [`public/_v024/minigames/pass/pass-effects.js`](03-frontend-js.md#f-cc4d603bb4) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):1 | [`public/_v024/minigames/pass/pass-letters.js`](03-frontend-js.md#f-a442a0a5dc) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):9 | [`public/_v024/minigames/pass/pass-traits.js`](03-frontend-js.md#f-ecaf34567e) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):16 | [`public/_v024/minigames/pass/card-layers.js`](03-frontend-js.md#f-352a7c0ce1) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):90 | [`design/card3d-all/make-depth.py`](06-design-code.md#f-2c3ea336fb) | 文件名 |
| [`public/_v024/minigames/pass/pass-shader.js`](03-frontend-js.md#f-1e2d9ec4e7):160 | [`public/_v024/minigames/pass/pass-wear.js`](03-frontend-js.md#f-7304e87d6d) | 文件名 |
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
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):175 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276):225 | [`public/_v024/minigames/pass/motion.js`](03-frontend-js.md#f-eb085def8e) | 文件名 |
| [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd):19 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):57 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):59 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
| [`public/_v024/minigames/pass/update.js`](03-frontend-js.md#f-3998f3fd8c):63 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 文件名 |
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
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):6 | [`app/draw.js`](02-backend.md#f-4d730287a9) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):7 | [`app/errors.js`](02-backend.md#f-e9332ddcda) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):8 | [`app/farm-engine/engine-farm.js`](02-backend.md#f-47338bda5b) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):9 | [`app/farm-engine/engine-state.js`](02-backend.md#f-8630b70415) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):10 | [`app/farm.js`](02-backend.md#f-91f4013c4d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):11 | [`app/market.js`](02-backend.md#f-e2b32bc91f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):12 | [`app/profile.js`](02-backend.md#f-cac0d9f37d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):26 | [`design/card3d-all/cards-resolved-print.js`](07-design-data.md#f-c5a9674f84) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):27 | [`design/card3d-all/cards-resolved.js`](07-design-data.md#f-452fde6c62) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):28 | [`design/card3d-all/crop-print-sheets.py`](06-design-code.md#f-464fe36cd2) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):29 | [`design/card3d-all/download-print-art.mjs`](06-design-code.md#f-c276006639) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):30 | [`design/card3d-all/gallery.css`](06-design-code.md#f-f86a247b9a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):31 | [`design/card3d-all/make-cards.py`](06-design-code.md#f-3f3bcfa378) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):32 | [`design/card3d-all/make-people.py`](06-design-code.md#f-7deb328357) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):33 | [`design/card3d-all/render-cards-fast.mjs`](06-design-code.md#f-1567f6a653) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):34 | [`design/card3d-all/render-cards-print.mjs`](06-design-code.md#f-6456f9a6ca) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):35 | [`design/card3d-all/render-cards-skip.mjs`](06-design-code.md#f-8ab3360f2f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):36 | [`design/card3d-all/render-cards.mjs`](06-design-code.md#f-7ce67e8e54) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):37 | [`design/card3d-all/render-print-sheets.mjs`](06-design-code.md#f-d590e967f6) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):38 | [`design/card3d-all/render.css`](06-design-code.md#f-dc122beb8d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):39 | [`design/card3d-all/viewer.css`](06-design-code.md#f-5f1175c25a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):40 | [`design/card3d/index.html`](06-design-code.md#f-2820f42f84) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):41 | [`design/card3d/viewer.css`](06-design-code.md#f-2e05c654fb) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):42 | [`public/_v024/minigames/pass/app.js`](03-frontend-js.md#f-c21d574608) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):43 | [`public/_v024/minigames/pass/box-art.js`](03-frontend-js.md#f-d0ed9ca401) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):44 | [`public/_v024/minigames/pass/card-viewer.css`](05-frontend-css.md#f-1199764fdd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):45 | [`public/_v024/minigames/pass/card-viewer.js`](03-frontend-js.md#f-c95f212e72) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):46 | [`public/_v024/minigames/pass/copy.js`](03-frontend-js.md#f-38d015bce4) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):47 | [`public/_v024/minigames/pass/draw.css`](05-frontend-css.md#f-900fc6774e) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):48 | [`public/_v024/minigames/pass/farm/css/base.css`](05-frontend-css.md#f-54cda42fda) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):49 | [`public/_v024/minigames/pass/farm/css/farm-compact.css`](05-frontend-css.md#f-8787db2a5a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):50 | [`public/_v024/minigames/pass/farm/css/farm.css`](05-frontend-css.md#f-95ce087537) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):51 | [`public/_v024/minigames/pass/farm/css/friends.css`](05-frontend-css.md#f-9344542fe9) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):52 | [`public/_v024/minigames/pass/farm/css/inn.css`](05-frontend-css.md#f-8123613e2f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):53 | [`public/_v024/minigames/pass/farm/css/overlays.css`](05-frontend-css.md#f-0c27bd146c) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):54 | [`public/_v024/minigames/pass/farm/css/overview.css`](05-frontend-css.md#f-69fe19e06c) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):55 | [`public/_v024/minigames/pass/farm/css/process.css`](05-frontend-css.md#f-907c28e674) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):56 | [`public/_v024/minigames/pass/farm/css/ranch.css`](05-frontend-css.md#f-61f80bc776) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):57 | [`public/_v024/minigames/pass/farm/css/responsive.css`](05-frontend-css.md#f-ea88775ab2) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):58 | [`public/_v024/minigames/pass/farm/css/ui-refresh.css`](05-frontend-css.md#f-b549fb529d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):59 | [`public/_v024/minigames/pass/farm/js/app.js`](03-frontend-js.md#f-265954f7fd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):60 | [`public/_v024/minigames/pass/farm/js/art-assets.js`](03-frontend-js.md#f-940375dd4f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):61 | [`public/_v024/minigames/pass/farm/js/art-creatures.js`](03-frontend-js.md#f-d89bc04ea5) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):62 | [`public/_v024/minigames/pass/farm/js/art-hero.js`](03-frontend-js.md#f-e5b5065e44) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):63 | [`public/_v024/minigames/pass/farm/js/art-icons.js`](03-frontend-js.md#f-1b5b007c90) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):64 | [`public/_v024/minigames/pass/farm/js/ui-farm.js`](03-frontend-js.md#f-bdf962131f) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):65 | [`public/_v024/minigames/pass/farm/js/ui-friends.js`](03-frontend-js.md#f-3c971efc14) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):66 | [`public/_v024/minigames/pass/farm/js/ui-inn.js`](03-frontend-js.md#f-a36b20c172) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):67 | [`public/_v024/minigames/pass/farm/js/ui-modals.js`](03-frontend-js.md#f-e86196e316) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):68 | [`public/_v024/minigames/pass/farm/js/ui-overview.js`](03-frontend-js.md#f-f1fca7abfe) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):69 | [`public/_v024/minigames/pass/farm/js/ui-process.js`](03-frontend-js.md#f-e39a12c103) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):70 | [`public/_v024/minigames/pass/farm/js/ui-ranch.js`](03-frontend-js.md#f-c6698cbf1d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):71 | [`public/_v024/minigames/pass/foley.js`](03-frontend-js.md#f-dd3658b1c8) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):72 | [`public/_v024/minigames/pass/home.js`](03-frontend-js.md#f-bb7b01695a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):73 | [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):74 | [`public/_v024/minigames/pass/market-chart.js`](03-frontend-js.md#f-c4e3dc4c2d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):75 | [`public/_v024/minigames/pass/market.css`](05-frontend-css.md#f-dfdbc2d1e1) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):76 | [`public/_v024/minigames/pass/market.js`](03-frontend-js.md#f-010ff28e7d) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):77 | [`public/_v024/minigames/pass/pass-glow.js`](03-frontend-js.md#f-cbf964e954) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):78 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):79 | [`public/_v024/minigames/pass/reveal.css`](05-frontend-css.md#f-b22b48b1ea) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):80 | [`public/_v024/minigames/pass/reveal.js`](03-frontend-js.md#f-64eba894c7) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):81 | [`public/_v024/minigames/pass/showcase.css`](05-frontend-css.md#f-3ebf5c792a) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):82 | [`public/_v024/minigames/pass/showcase.js`](03-frontend-js.md#f-eebb43dc84) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):83 | [`public/_v024/minigames/pass/style.css`](05-frontend-css.md#f-a56c69a095) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):84 | [`public/_v024/minigames/pass/ui.css`](05-frontend-css.md#f-bcb1fd8276) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):85 | [`public/_v024/minigames/pass/unbox.js`](03-frontend-js.md#f-6db4a31dcd) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):86 | [`public/_v024/minigames/pass/vendor/three.core.min.js`](04-frontend-html.md#f-35a5a5bf60) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):87 | [`public/_v024/minigames/pass/vendor/three.module.min.js`](04-frontend-html.md#f-dca4886b94) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):88 | [`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):89 | [`test/dev.test.mjs`](10-deploy-meta.md#f-74e3acff70) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):90 | [`test/farm-engine.test.mjs`](10-deploy-meta.md#f-03ffc72a11) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):91 | [`test/farm.test.mjs`](10-deploy-meta.md#f-2992658507) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):92 | [`test/market.test.mjs`](10-deploy-meta.md#f-0e40c5d9ad) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):93 | [`test/seeded.mjs`](10-deploy-meta.md#f-c3eaed9d23) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):94 | [`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7) | 完整路径 |
| [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc):95 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):4 | [`test/code-style.test.mjs`](10-deploy-meta.md#f-3020246dc4) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):6 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):23 | [`tools/code-style-baseline.json`](10-deploy-meta.md#f-e52031e5cc) | 完整路径 |
| [`tools/code-style.mjs`](10-deploy-meta.md#f-3cfa920ff2):25 | [`tools/sync-farm.mjs`](10-deploy-meta.md#f-d3c24d9802) | 完整路径 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):10 | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 完整路径 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):19 | [`public/_v024/minigames/pass/pass-art.js`](03-frontend-js.md#f-fa313c4d41) | 文件名 |
| [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8):19 | [`public/_v024/minigames/pass/pass-model.js`](03-frontend-js.md#f-176f0e65b8) | 文件名 |
| [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828):43 | [`tools/shader-bench.html`](10-deploy-meta.md#f-d116798ec8) | 完整路径 |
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
| `public/_v024/minigames/pass/manifest.webmanifest` | `$.icons[].src` | 3 | 3 | 3 | 0 | 0 | 0 |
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
| `127.0.0.1` | [`tools/shader-bench.mjs`](10-deploy-meta.md#f-98f9a24828) | 2 | L84 | `` http://127.0.0.1:${port}/json/list` `` |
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
| `schemas.android.com` | [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0) | 2 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a) | 2 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1) | 2 | L3 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/drawable/splash.xml`](10-deploy-meta.md#f-0fd546d69a) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `schemas.android.com` | [`android/res/mipmap-anydpi-v26/icon.xml`](10-deploy-meta.md#f-26bffa6725) | 1 | L2 | `http://schemas.android.com/apk/res/android` |
| `scripts.sil.org` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L13 | `http://scripts.sil.org/OFL` |
| `www.adobe.com` | [`public/_v024/minigames/pass/fonts/OFL.txt`](04-frontend-html.md#f-15f4e6ff82) | 1 | L4 | `http://www.adobe.com/` |
| `www.patreon.com` | [`package-lock.json`](10-deploy-meta.md#f-fa288d1472) | 6 | L246 | `https://www.patreon.com/feross` |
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
| [`design/card3d-all/render-local.html`](06-design-code.md#f-c2a2bda315):12 | `html:script[src]` | `./cards-render-local.js` |
| [`public/_v024/minigames/pass/index.html`](04-frontend-html.md#f-25dac52eed):104 | `html:a[href]` | `./api/app_download` |

## 没有被其它文件引用的非图片文件

指仓库内没有任何 import / 资源引用 / 文本提及指向它。入口文件、说明文档、手动运行的脚本出现在这里是正常的。

- [`.env.example`](10-deploy-meta.md#f-d4dae00d11)
- [`.gitignore`](10-deploy-meta.md#f-a5cc2925ca)
- [`CLAUDE.md`](10-deploy-meta.md#f-2d5d10cfc5)
- [`NOTICE.md`](10-deploy-meta.md#f-392074a183)
- [`README.md`](10-deploy-meta.md#f-8ec9a00bfd)
- [`android/res/drawable/icon_back.xml`](10-deploy-meta.md#f-18ee9117c0)
- [`android/res/drawable/icon_card.xml`](10-deploy-meta.md#f-7310c85b4a)
- [`android/res/drawable/icon_mono.xml`](10-deploy-meta.md#f-cc2f4c56a1)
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
- [`test/release.test.mjs`](10-deploy-meta.md#f-bf40e70210)

## 预览压缩包分卷

- 分卷：[`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-00`](07-design-data.md#f-39f2b7eb54) + [`design/card3d-all/ark-pass-card-v6.1-previews.zip.part-01`](07-design-data.md#f-c2cf671d37)
- 合并后 175,647,105 字节，SHA-256 `205413556660495ffbc3ab6ca1cf33ec3095a4b29979fbcc2c4721239120975b`
- 压缩包内 791 个文件（中央目录声明 791 条），解压后共 175,487,603 字节
- 按扩展名：html×1、css×1、js×2、csv×1、json×1、txt×1、jpg×784
- 按目录：`ark-pass-card-v6.1-previews`×7、`ark-pass-card-v6.1-previews/cards`×784
- 首尾条目：`ark-pass-card-v6.1-previews/gallery.html` `ark-pass-card-v6.1-previews/gallery.css` `ark-pass-card-v6.1-previews/gallery.js` `ark-pass-card-v6.1-previews/cards-resolved-print.js` `ark-pass-card-v6.1-previews/cards/0783_issue-56_herdbells_e1.jpg` `ark-pass-card-v6.1-previews/cards/0784_issue-56_herdbells_e2.jpg`
- 完整条目列表：`code-index/data/zip-entries.json`

